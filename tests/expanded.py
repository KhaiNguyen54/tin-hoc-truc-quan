"""Check desktop simulation dialogs, including the bottom edge of the controls."""
import argparse
import os
from playwright.sync_api import sync_playwright


url = os.environ.get('BOOK_URL', 'http://127.0.0.1:3000/')
engine = os.environ.get('BROWSER', 'chromium')
parser = argparse.ArgumentParser()
parser.add_argument('--width', type=int, default=1366)
parser.add_argument('--height', type=int, default=768)
parser.add_argument('--sample', action='store_true', help='Try selected lessons from all ten chapters')
parser.add_argument('--large', action='store_true', help='Use the large text preference')
args = parser.parse_args()
if args.width < 941 or args.height < 551:
    parser.error('For mobile and landscape phone layouts, use handheld.py instead.')
# Include long names, editable programs, tall forms, 2D lessons and 3D scenes.
sample = {468, 387, 353, 245, 219, 65, 150, 527, 534, 541, 546, 558, 567, 571,
          16, 17, 290, 577, 597, 605, 607, 637, 648, 673, 679, 685, 691, 738, 729, 753, 151}

probe = """async id=>{
    await go(id,false)
    if(index!==id || panel.open)throw Error('failed to open '+id)
    $('zoom').click()
    await new Promise(requestAnimationFrame)
    const issues=new Set(),details=$('labDetails'),listing=$('labCode')
    const rect=n=>n.getBoundingClientRect()
    const inside=(node,box)=>{
        const r=rect(node)
        return r.width>0&&r.height>0&&r.top>=box.top-1&&r.left>=box.left-1&&
               r.bottom<=box.bottom+1&&r.right<=box.right+1
    }
    function controls(){
        const bounds=rect(big)
        if(!big.open||bounds.top< -1||bounds.bottom>innerHeight+1||
           bounds.left< -1||bounds.right>innerWidth+1||
           big.scrollHeight>big.clientHeight+1||big.scrollWidth>big.clientWidth+1)
            issues.add('dialog overflow')
        for(const el of [studio.canvas,$('playback'),$('zoom'),$('counter'),$('challenge'),$('readScene'),
                         ...all('#playback button,#cam button').filter(b=>b.offsetWidth)]){
            if(!inside(el,bounds))issues.add('outside dialog '+(el.id||el.tagName))
            if(el.tagName!=='BUTTON')continue
            const r=rect(el)
            if(r.width<35.9||r.height<35.9)issues.add('small button '+el.id)
            if(!el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))
                issues.add('covered button '+el.id)
        }
        if(details.tabIndex!==0 || details.getAttribute('role')!=='region'||
           details.scrollWidth>details.clientWidth+1||details.clientHeight<90||!inside(details,bounds))
            issues.add('details')
        if(rect($('cam')).top<rect(studio.canvas).bottom-1)issues.add('camera overlap')
        if(rect(details).bottom>rect($('playback')).top+1)issues.add('playback overlap')
    }
    controls()
    const canScroll=details.scrollHeight>details.clientHeight+1
    details.scrollTop=details.scrollHeight
    if(canScroll && details.scrollTop<1)issues.add('cannot scroll')
    controls()
    // The active instruction should remain visible when Playback advances
    // even in a long listing. Test the last line without scrolling to it.
    for(const i of new Set([Math.floor(frames.length/2),frames.length-1])){
        studio.tools.jump(i)
        const line=listing.querySelector('.lit')
        if(!line||line.textContent.trim()!==currentCode()[frames[pos].line].trim())
            issues.add('wrong instruction '+i)
        else if(!inside(line,rect(listing))||!inside(line,rect(details)))
            issues.add('hidden instruction '+i)
        if(pos!==i||details.scrollTop>1)issues.add('lost position '+i)
        controls()
    }
    $('zoom').click()
    if(big.open || details.hasAttribute('tabindex') || !document.querySelector('.spread #lab'))
        issues.add('restore')
    return {issues:[...issues],canScroll}
}"""

def keyboard(page):
    """On a short window the text scrolls while the controls stay still."""
    page.focus('#zoom')
    page.keyboard.press('Enter')
    page.wait_for_selector('#big[open] #playback')
    page.wait_for_function("$('labDetails').scrollHeight>$('labDetails').clientHeight")
    page.focus('#labDetails')
    page.keyboard.press('End')
    page.wait_for_function("$('labDetails').scrollTop>0")
    assert page.evaluate("big.scrollTop===0 && $('playback').getBoundingClientRect().bottom<=innerHeight")
    page.focus('#next')
    page.keyboard.press('Enter')
    page.wait_for_function("pos===1 && $('labDetails').scrollTop===0")
    assert page.evaluate('index===597 && big.open')
    page.keyboard.press('Escape')
    page.wait_for_function("!big.open && !!document.querySelector('.spread #lab')")
    assert page.evaluate("document.activeElement===$('zoom') && pos===1")
    print(engine, 'scroll, step, Escape, focus restored', flush=True)


with sync_playwright() as pw:
    config = dict(executable_path='/usr/bin/chromium', args=['--no-sandbox', '--disable-webgl']) if engine=='chromium' else {}
    with getattr(pw,engine).launch(**config) as browser:
        page = browser.new_page(viewport=dict(width=args.width,height=args.height),reduced_motion='reduce')
        errors = []
        page.on('pageerror',lambda exc:errors.append(str(exc)))
        if args.large:
            page.add_init_script("localStorage.setItem('tinhoc3d.v1',JSON.stringify({large:true}))")
        page.goto(url+'#bai-597')
        page.wait_for_function('!!studio && !!L && studio.canvas.width>1')
        page.evaluate('document.fonts.ready')
        assert page.evaluate("document.body.classList.contains('large')")==args.large
        if args.sample and args.height == 551:
            keyboard(page)
        count = scrolled = 0
        for chapter, lessons in enumerate(page.evaluate('courses'), 1):
            for lesson in lessons:
                if args.sample and lesson not in sample:
                    continue
                result = page.evaluate(probe, lesson)
                if result['issues']:
                    errors.append((lesson,result['issues']))
                    print('ISSUE', lesson, result['issues'], flush=True)
                count += 1
                scrolled += result['canScroll']
            print(engine, args.width, args.height, 'chapter', chapter, 'lessons', count, flush=True)
        assert count == (len(sample) if args.sample else 768)
        assert not errors, errors[:10]
        print('Expanded controls OK', count, 'lessons,', scrolled, 'with scrolling details', flush=True)
