"""Collect rAF intervals and main-thread tasks on #bai-17 in CPU-only Chromium.

Keep this separate from geometry counts and first-load/network measurements.
For comparison use --baseline with a second server. Profiling perturbs timings,
so use --profile and --trace-dir for diagnosis in a separate run.
"""
import argparse
from collections import Counter
import json
import math
import os
from pathlib import Path
from statistics import median
from tempfile import mkdtemp

from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--baseline', help='URL of the earlier book including trailing slash')
parser.add_argument('--repeats', type=int, default=3)
parser.add_argument('--device', choices=['desktop', 'phone', 'both'], default='both')
parser.add_argument('--no-shadow', action='store_true', help='disable the two CSS drop shadows')
parser.add_argument('--profile', action='store_true')
parser.add_argument('--trace-dir', type=Path, help='save a DevTools Performance recording for each run')
args = parser.parse_args()
if args.repeats < 1:
    parser.error('--repeats must be positive')
recordings = None
if args.trace_dir:
    args.trace_dir.mkdir(parents=True, exist_ok=True)
    recordings = Path(mkdtemp(prefix='book-', dir=args.trace_dir))
url = os.environ.get('BOOK_URL', 'http://127.0.0.1:3000/')
devices = ['desktop', 'phone'] if args.device == 'both' else [args.device]
roots = [('after', url)]
if args.baseline:
    roots.insert(0, ('before', args.baseline))

observe = """{
 const tasks=[],frames=[],phases=[]
 let current
 const watch=(type,fn)=>{
    if(PerformanceObserver.supportedEntryTypes.includes(type))
      new PerformanceObserver(batch=>batch.getEntries().forEach(fn)).observe({type,buffered:true})
 }
 watch('longtask',e=>tasks.push([Math.round(e.startTime),Math.round(e.duration)]))
 watch('long-animation-frame',e=>frames.push([Math.round(e.startTime),Math.round(e.duration),
   e.scripts.map(s=>[s.sourceFunctionName||s.invoker,Math.round(s.duration),Math.round(s.forcedStyleAndLayoutDuration)])]))
 window.measureBook={
  begin(name){current={name,start:performance.now(),samples:[]};phases.push(current)},
  end(){current.end=performance.now();current=null},
  data(){return {phases,tasks,frames}}
 }
 function tick(t){if(current)current.samples.push(t);requestAnimationFrame(tick)}
 requestAnimationFrame(tick)
}"""


# User Timing ranges in the DevTools Performance panel. Only instrument a
# diagnostic run. The measured rAF intervals never depend on trace events.
trace_marks = """{
 const {begin,end}=measureBook
 let label
 measureBook.begin=name=>{
    label='book:'+name
    performance.mark(label+':start')
    begin(name)
 }
 measureBook.end=()=>{
    end()
    performance.measure(label,label+':start')
 }
}"""


def run(browser, base, phone, recording=None):
    size = dict(width=390, height=664) if phone else dict(width=1366, height=768)
    with browser.new_context(viewport=size, device_scale_factor=2 if phone else 1,
                             is_mobile=phone, has_touch=phone, reduced_motion='no-preference') as ctx:
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda exc: errors.append(str(exc)))
        cdp = ctx.new_cdp_session(page)
        if phone:
            cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4})
        if recording:
            browser.start_tracing(page=page, path=recording, screenshots=False, categories=[
                'devtools.timeline', 'v8', 'blink.user_timing', 'disabled-by-default-devtools.timeline'
            ])
        page.add_init_script(observe + (trace_marks if recording else ''))
        if args.profile:
            cdp.send('Profiler.enable')
            cdp.send('Profiler.start')
        ev = page.evaluate
        page.goto(base + '#bai-17')
        page.wait_for_function('!!studio && index===17 && !!L && frames.length>1 && studio.canvas.width>1')
        if args.no_shadow:
            page.add_style_tag(content='.spread,#graphic canvas{filter:none!important}')
        ev('document.fonts.ready')
        assert ev('!studio.renderer && !reduced()')
        # Wait for the initial paint outside the sample window.
        ev("document.getElementById('lab').scrollIntoView({block:'start',behavior:'instant'})")
        page.wait_for_timeout(250)
        def begin(name):
            ev('name=>measureBook.begin(name)', name)
        def end():
            page.wait_for_timeout(80)
            ev('measureBook.end()')
        begin('step')
        for _ in range(8):
            page.locator('#next').click()
            page.wait_for_timeout(165)
        end()
        assert ev('pos') == 8
        page.wait_for_timeout(400)
        ev("$('lab').scrollIntoView({block:'start',behavior:'instant'})")
        page.wait_for_timeout(150)
        canvas = page.locator('#graphic canvas').bounding_box()
        x, y = canvas['x'] + canvas['width'] * .1, canvas['y'] + canvas['height'] * .16
        before = ev('studio.viewState()')
        page.mouse.move(x, y)
        begin('rotate')
        page.mouse.down()
        page.mouse.move(x + canvas['width'] * .48, y + canvas['height'] * .21, steps=42)
        page.mouse.up()
        end()
        assert ev('studio.viewState()') != before, 'Drag must really move the camera'
        page.wait_for_timeout(150)
        # Arrows rotate a focused canvas. Move focus back to the book first.
        ev("$('forward').focus({preventScroll:true})")
        next_lesson = ev('studyNext(1)')
        begin('turn')
        for key, lesson in [('ArrowRight', next_lesson), ('ArrowLeft', 17)]:
            page.keyboard.press(key)
            page.wait_for_function('n=>index===n && L===lessons[n]', arg=lesson)
            page.wait_for_timeout(780 if not phone else 470)
        end()
        page.wait_for_timeout(200)
        notes = ev('measureBook.data()')
        if recording:
            browser.stop_tracing()
            print('TRACE', recording, flush=True)
        assert not errors, errors
        if args.profile:
            profile = cdp.send('Profiler.stop')['profile']
            by_id = {node['id']: node['callFrame']['functionName'] for node in profile['nodes']}
            notes['hot'] = Counter(by_id[n] for n in profile['samples']).most_common(18)
        result = {}
        for phase in notes['phases']:
            times = phase['samples']
            longest = max((duration for start,duration in notes['tasks']
                           if phase['start'] <= start < phase['end']), default=0)
            intervals = sorted(b-a for a,b in zip(times,times[1:]))
            assert intervals, (phase['name'], times)
            result[phase['name']] = dict(count=len(intervals), median=round(median(intervals),1),
                p95=round(intervals[math.ceil(len(intervals)*.95)-1],1), slow=sum(t>=50 for t in intervals),
                maxLongTask=longest)
        # Long Tasks API reports main-thread work from 50 ms upwards.
        # Separate startup, active interactions and the complete visit.
        result['startupMax'] = max((duration for start,duration in notes['tasks']
                                    if start < notes['phases'][0]['start']), default=0)
        result['maxTask'] = max((duration for start,duration in notes['tasks']), default=0)
        result['tasks'] = notes['tasks']
        if args.profile:
            result['hot'] = notes['hot']
            result['slowFrames'] = sorted(notes['frames'], key=lambda f:-f[1])[:8]
        return result


rows = {}
with sync_playwright() as pw, pw.chromium.launch(executable_path='/usr/bin/chromium',
        args=['--no-sandbox', '--disable-webgl']) as browser:
    print('Chromium', browser.version, 'software, normal motion, mouse, 1366x768 or 390x664 at 4× CPU slowdown')
    for i in range(args.repeats):
        for device in devices:
            for version, root in (reversed(roots) if i%2 else roots):
                recording = recordings / f'{version}-{device}-{i+1}.json' if recordings else None
                row = run(browser, root, device=='phone', recording)
                print('RUN',version,device,i+1,json.dumps(row),flush=True)
                rows.setdefault((version,device),[]).append(row)
for (version,device), reports in rows.items():
    values={k:{field:round(median(r[k][field] for r in reports),1) for field in ('median','p95')}
            for k in ('step','rotate','turn')}
    for k in ('step','rotate','turn'):
        values[k]['maxLongTask']=max(r[k]['maxLongTask'] for r in reports)
    values['startupMax']=max(r['startupMax'] for r in reports)
    values['medianMaxTask']=round(median(r['maxTask'] for r in reports),1)
    values['maxTask']=max(r['maxTask'] for r in reports)
    print('SUMMARY',version,device,json.dumps(values))
