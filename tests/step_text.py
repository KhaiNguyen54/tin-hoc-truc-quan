"""Compare the live mobile listing, figure and measurements at each default step."""
import argparse
import os
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--small', action='store_true', help='Repeat the checks at 320 × 568 instead of 390 × 664')
args = parser.parse_args()
size = dict(width=320, height=568) if args.small else dict(width=390, height=664)
url = os.environ.get('BOOK_URL', 'http://127.0.0.1:3000/')
errors = []
with sync_playwright() as p, p.chromium.launch(
        executable_path='/usr/bin/chromium', args=['--no-sandbox','--disable-webgl']) as browser:
    page = browser.new_page(viewport=size, is_mobile=True, has_touch=True,
                            device_scale_factor=2, reduced_motion='reduce')
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url+'#bai-17')
    page.wait_for_function('!!L && !!studio && studio.canvas.width>1')
    page.evaluate('document.fonts.ready')
    count = steps = 0
    for chapter, lessons in enumerate(page.evaluate('courses'),1):
        for lesson in lessons:
            results = page.evaluate("""async id=>{
             await go(id,false)
             if(index!==id||panel.open)throw Error('Failed to open '+id)
             $('lab').scrollIntoView({block:'start',behavior:'instant'})
             const issues=new Set()
             const caption=$('caption'),spoken=$('spokenStep'),explanation=$('explanation')
             if(caption.getAttribute('aria-live')!=='polite'||caption.getAttribute('aria-atomic')!=='true'||
                explanation.getAttribute('aria-hidden')!=='true'||spoken.closest('[aria-hidden=true]'))
              issues.add('live region')
             const counter=$('counter').firstChild
             for(let i=0;i<frames.length;i++){
              if(i)studio.tools.jump(i)
              const frame=frames[i],line=currentCode()[frame.line].trim()
              if(pos!==i||$('activeLine').hidden||$('lineNumber').textContent!=='Dòng '+(frame.line+1)||
                 $('instruction').textContent!==line||!$('code').children[frame.line]?.classList.contains('lit'))
               issues.add('instruction '+i)
              if(explanation.textContent!==frame.msg||!explanation.getClientRects().length||
                 spoken.textContent!=='Bước '+i+'. '+spokenMath(frame.msg))
               issues.add('caption '+i)
              if($('counter').firstChild!==counter||counter.data!=='Bước '+i+' / '+(frames.length-1)||
                 $('counter').title!=='Xem phép tính từng bước'||
                 $('counter').getAttribute('aria-label')!==counter.data+' · '+$('counter').title)
               issues.add('counter '+i)
              const values=all('#stats>span').map(s=>s.textContent)
              if(JSON.stringify(values)!==JSON.stringify(visibleStats(frame).map(String)))issues.add('values '+i)
              const [figure,code,play]=[studio.canvas,$('activeLine'),$('playback')].map(n=>n.getBoundingClientRect())
              if(figure.top< -1||figure.height<100||figure.bottom>code.top+1||
                 code.height<24||code.bottom>play.top+1||play.height<42||play.bottom>innerHeight+1)
               issues.add('model/code/playback '+i)
              if(document.documentElement.scrollWidth>innerWidth+1)issues.add('horizontal overflow '+i)
              if($('instruction').scrollHeight>$('instruction').clientHeight+1)issues.add('long line '+i)
              for(const name of ['stats','caption','instruction']){
               const node=$(name)
               if(node.scrollWidth>node.clientWidth+1)issues.add('clipped '+name+' '+i)
              }
             }
             return {count:frames.length,issues:[...issues]}
            }""",lesson)
            count += 1
            steps += results['count']
            if results['issues']:
                errors.append((lesson, results['issues']))
                print(lesson,results['issues'][:5],flush=True)
        print('Chapter',chapter,'cumulative lessons',count,'steps',steps,flush=True)
    assert count == 768 and not errors, errors
    print('Mobile default steps passed', steps, size, flush=True)
