"""Check the two moving page faces, header clearance and reduced motion."""
import os

from playwright.sync_api import sync_playwright


url = os.getenv('BOOK_URL', 'http://127.0.0.1:3000/')
engine = os.getenv('BROWSER', 'chromium')
sizes = [(1366, 768), (1440, 900), (1280, 720), (1024, 768), (1920, 1080), (941, 551)]
errors = []

# Sample the actual CSS animation synchronously. A screenshot or a timeout
# can miss the brief point when the page passes the book's spine.
measure = """async direction=>{
    const before=index, destination=studyNext(direction)
    await go(destination)
    const turn=document.querySelector('.turn'), sheet=turn?.querySelector('.sheet')
    if(!sheet || before===index || index!==destination)throw Error('Missing turn')
    const animation=sheet.getAnimations().find(a=>a.animationName==='turn')
    if(!animation || turn.getAttribute('aria-hidden')!=='true' ||
       turn.querySelector('[id]') || turn.querySelectorAll('.leaf[inert]').length!==3)
        throw Error('Unexpected page copies')
    const title=document.querySelector('.brand').getBoundingClientRect()
    const nav=$('forward').getBoundingClientRect()
    const box=turn.getBoundingClientRect()
    animation.pause()
    const duration=animation.effect.getTiming().duration
    let top=Infinity,bottom=0,width=Infinity
    for(let i=0;i<=20;i++){
        // Stop just before animationend removes the sheet.
        animation.currentTime=duration*Math.min(i/20,.999)
        const r=sheet.getBoundingClientRect()
        top=Math.min(top,r.top)
        bottom=Math.max(bottom,r.bottom)
        width=Math.min(width,r.width)
        if(r.left<box.left-1 || r.right>box.right+1)throw Error('Page outside book')
    }
    return {index,above:top-title.bottom,below:nav.top-bottom,narrowest:width/box.width}
}"""

with sync_playwright() as pw:
    config = {}
    if engine == 'chromium':
        config = dict(executable_path='/usr/bin/chromium', args=['--no-sandbox', '--disable-webgl'])
    with getattr(pw, engine).launch(**config) as browser:
        page = browser.new_page(reduced_motion='no-preference')
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(url+'#bai-17')
        page.wait_for_function("!!studio && studio.canvas.width>1 && index===17")
        page.evaluate("document.fonts.ready")
        for w, h in sizes:
            page.set_viewport_size(dict(width=w, height=h))
            page.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
            for direction, expected in [(1, 289), (-1, 17)]:
                result = page.evaluate(measure, direction)
                print(engine, w, h, direction, result, flush=True)
                assert result['index'] == expected
                assert min(result['above'], result['below']) >= 0, (w, h, result)
                assert result['narrowest'] < .1, 'The page must actually turn'
            page.wait_for_function("!document.querySelector('.turn')")
        page.emulate_media(reduced_motion='reduce')
        page.wait_for_function("reduced()")
        assert page.evaluate("""async()=>{
            await go(studyNext(1))
            return index===289 && !document.querySelector('.turn')
        }""")
        assert not errors, errors
        print(engine, 'both directions at six desktop sizes and reduced motion OK')
