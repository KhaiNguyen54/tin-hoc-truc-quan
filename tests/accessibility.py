"""Run WCAG A/AA checks with a local axe-core bundle (see README).
AXE_VIEWPORTS=360x740 to target a single size. No external scripts are fetched.
"""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

url = os.getenv('BOOK_URL', 'http://127.0.0.1:3000/')
path = Path(os.getenv('AXE_PATH', 'node_modules/axe-core/axe.min.js'))
if not path.is_file():
    raise SystemExit('Supply the local axe.min.js with AXE_PATH')
viewports = os.getenv('AXE_VIEWPORTS','320x400,360x740,390x844,480x320,768x1024,1366x768')
problems, errors = {}, []
states = 0


def check(p, size):
    global states
    ev = p.evaluate
    p.on('pageerror',lambda exc:errors.append(str(exc)))
    p.set_default_timeout(20000)
    p.goto(url)
    p.wait_for_selector('#beginBook')
    ev('document.fonts.ready')
    p.add_script_tag(path=str(path))

    def scan(name):
        global states
        found = ev("""async()=>{
          await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
          const tags=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']
          const report=await axe.run(document,{runOnly:{type:'tag',values:tags},resultTypes:['violations']})
          return report.violations.map(v=>[v.id,v.nodes.map(n=>[n.target.join(' '),n.failureSummary])])
        }""")
        states+=1
        for rule,nodes in found:
            for element,why in nodes:
                key=(rule,element)
                if key not in problems:
                    print('FAIL',size,name,rule,element,why,flush=True)
                problems.setdefault(key,[]).append([size,name])

    def scan_expanded(name):
        ev("$('zoom').click()")
        p.wait_for_selector('#big[open] #lab')
        scan('expanded-'+name)
        ev("$('zoom').click()")
        p.wait_for_selector('.spread #lab')

    scan('start')
    p.click('#findLesson')
    scan('first search')
    p.click('#close')
    ev("location.hash='bai-577'")
    p.wait_for_function("!!L && index===577")
    scan('2D')
    scan_expanded('2D')
    ev("$('readScene').click()")
    scan('reader')
    ev("panel.close();$('more').click()")
    scan('theory')
    ev("content.querySelector('.readNext').click()")
    scan('worked')
    ev("panel.close();$('topics').click()")
    scan('topics')
    for t in ev('tracks.map(t=>t.slug)'):
        ev('slug=>showTrack(trackBySlug(slug))',t)
        scan('map-'+t)
    ev('panel.close()')
    for i in (597,637,675,691,729,753):
        ev('async i=>{await go(i);studio.tools.jump(frames.length-1)}',i)
        scan('lesson-'+str(i))
        if i == 597:
            scan_expanded('tall-form')
    ev("$('challenge').click();all('.reviewAnswers button',content)[L.review.answer].click()")
    scan('solutions')
    ev("content.querySelector('.reviewLaunch').click()")
    scan('explanation')
    ev("$('menu').click()")
    scan('catalog')
    p.fill('.search','nhị phân')
    scan('search')
    p.fill('.search','zzzxzz')
    scan('no-match')
    ev("panel.close();$('prefs').click()")
    scan('preferences')
    ev('panel.close()')
    for slug,ready in [('toan','mathChart'),('nlp','query'),('cloud','writeNode'),('an-toan','signMessage'),('sql','execute'),('anh','photoResult')]:
        ev("s=>{location.hash='phong-'+s}",slug)
        p.wait_for_function("key=>!!$(key)&&!$(key).disabled",arg=ready)
        scan(slug)
        ev({
            'toan':"$('experiment').value='2';$('experiment').onchange()",
            'nlp':"document.querySelector('[data-task=compare]').click()",
            'cloud':"$('loss').value='after';$('loss').dispatchEvent(new Event('change'));$('writeNode').click()",
            'an-toan':"$('sealDemo').click()",
            'sql':"$('execute').click()",
            'anh':"$('photoMode').value='threshold';$('photoMode').onchange();$('histogram').open=true"
        }[slug])
        if slug=='sql':
            p.wait_for_function("$('sqlStatus').dataset.state==='result'")
        scan('action-'+slug)
    ev("location.hash='bai-17'")
    p.wait_for_function("!visit && index===17 && !L.flat")
    scan('3D')
    scan_expanded('3D')
    ev("prefs.opaque=true;setPrefs()")
    scan('opaque')
    ev("prefs.opaque=false;setPrefs();termDialog()")
    scan('dictionary')
    ev("panel.close();location.hash='phong-ai'")
    p.wait_for_selector('#alSurface canvas')
    scan('AI')
    p.click('#alModel')
    p.wait_for_selector('[data-model=small]')
    scan('AI options')
    p.click('[data-model=small]')
    scan('AI confirmation')
    p.click('#alClose')
    p.click('#alAll')
    scan('AI gallery')
    ev("location.hash=''")
    p.wait_for_selector('#continueBook')
    scan('continue')
    ev("location.hash='bai-468'")
    p.wait_for_function("!!L && index===468 && !!L.edit && !panel.open")
    ev('studio.tools.jump(frames.length-1)')
    scan_expanded('editable')
    print(size,'axe',ev('axe.version'),states,'states so far,',len(problems),'distinct issues',flush=True)


with sync_playwright() as pw:
    with pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--disable-webgl']) as browser:
        for size in viewports.split(','):
            w,h=map(int,size.split('x'))
            page=browser.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce',
                                  is_mobile=w<900,has_touch=w<900)
            check(page,size)
            page.context.close()
assert not errors, errors
assert not problems, list(problems.keys())
