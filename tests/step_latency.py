"""Time the click handler and the following two frames for a full bubble sort.

These timings have different boundaries from the rAF intervals in
interaction_performance.py. They are for diagnosis, not a replacement for p95.
"""
import argparse
from collections import Counter
import json
import os
from statistics import median

from playwright.sync_api import sync_playwright


def collect(browser, url):
    errors = []
    with browser.new_context(viewport=dict(width=390, height=664), device_scale_factor=2,
                             is_mobile=True, has_touch=True, reduced_motion='no-preference') as context:
        page = context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        context.new_cdp_session(page).send('Emulation.setCPUThrottlingRate', {'rate': 4})
        page.goto(url + '#bai-17', wait_until='domcontentloaded')
        page.wait_for_function('!!studio && index===17 && !!L && studio.canvas.width>1')
        page.evaluate('document.fonts.ready')
        assert page.evaluate('!studio.renderer && !reduced() && pos===0 && frames.length===28')
        page.evaluate("""()=>{
            $('lab').scrollIntoView({block:'start',behavior:'instant'})
            // The original controls sit below the fold. Bring them into
            // view before the measurement on either version.
            const nextRect=$('next').getBoundingClientRect()
            if(nextRect.bottom>innerHeight)$('next').scrollIntoView({block:'end',behavior:'instant'})
            window.measures=[]
            const button=$('next')
            let sample
            button.addEventListener('click',()=>{
                sample={start:performance.now(),previous:pos}
            },{capture:true})
            button.addEventListener('click',()=>{
                const row=sample
                row.handler=performance.now()-row.start
                row.step=pos
                requestAnimationFrame(()=>requestAnimationFrame(()=>{
                    row.twoFrames=performance.now()-row.start
                    measures.push(row)
                }))
            })
        }""")
        page.wait_for_timeout(300)
        for step in range(1, 28):
            rect = page.locator('#next').bounding_box()
            if rect and rect['y'] + rect['height'] > 665:
                page.evaluate("$('next').scrollIntoView({block:'end',behavior:'instant'})")
                rect = page.locator('#next').bounding_box()
            assert rect and rect['y'] >= 0 and rect['y'] + rect['height'] <= 665, (step, rect)
            page.touchscreen.tap(rect['x'] + rect['width']/2, rect['y'] + rect['height']/2)
            page.wait_for_function('n=>measures.length===n', arg=step, timeout=5000)
            page.wait_for_timeout(160)
        samples = page.evaluate("""()=>measures.map(({previous,step,handler,twoFrames})=>{
            const a=frames[previous],b=frames[step]
            const kind=a.state.writes!==b.state.writes?'swap':
                       a.state.comparisons!==b.state.comparisons?'compare':'move'
            if(previous+1!==step || (kind==='compare')!==(a.i===b.i && a.mode===b.mode &&
               a.end===b.end && a.a.every((v,i)=>v===b.a[i])))throw Error('unexpected frame '+step)
            return {step,kind,handler:+handler.toFixed(1),twoFrames:+twoFrames.toFixed(1)}
        })""")
        assert page.evaluate("pos===27 && $('next').disabled && frames[pos].state.sorted.join()==='1,2,4,5,8'")
        assert [s['step'] for s in samples] == list(range(1, 28))
        assert Counter(s['kind'] for s in samples) == dict(swap=4, compare=10, move=13)
        assert not errors, errors
        return samples


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--baseline', help='Old book URL including trailing slash')
    parser.add_argument('--repeats', type=int, default=3)
    args = parser.parse_args()
    if args.repeats < 1:
        parser.error('--repeats must be positive')
    roots = [('after', os.environ.get('BOOK_URL', 'http://127.0.0.1:3000/'))]
    if args.baseline:
        roots.insert(0, ('before', args.baseline))
    rows = {name: [] for name, _ in roots}
    with sync_playwright() as p, p.chromium.launch(
            executable_path='/usr/bin/chromium', args=['--no-sandbox', '--disable-webgl']) as browser:
        print('Chromium', browser.version, '390×664 touch, CPU 4×, software drawing')
        for i in range(args.repeats):
            for name, url in (reversed(roots) if i % 2 else roots):
                samples = collect(browser, url)
                rows[name].extend(samples)
                print('RUN', name, i + 1, json.dumps(samples), flush=True)
    for name, samples in rows.items():
        for kind in ('compare', 'swap', 'move'):
            selected = [s for s in samples if s['kind'] == kind]
            print('MEDIAN', name, kind, len(selected), json.dumps({
                field: round(median(s[field] for s in selected), 1) for field in ('handler', 'twoFrames')
            }))


if __name__ == '__main__':
    main()
