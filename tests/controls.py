"""Exercise touch targets, keyboard focus, button states and rendering preferences."""
import os
from playwright.sync_api import sync_playwright

url = os.environ.get('BOOK_URL', 'http://127.0.0.1:3000/')
engine = os.getenv('BROWSER','chromium')
sizes = [(320,568),(360,740),(390,844),(480,320),(768,1024),(941,768),(1366,768)]
errors = []


def check_sizes(page):
    for width,height in sizes:
        page.set_viewport_size(dict(width=width,height=height))
        issues = page.evaluate("""async()=>{
          await document.fonts.ready
          await new Promise(requestAnimationFrame)
          const selector='header button,header a,nav button,#challenge,#cam button,#zoom,#playback button,#params button'
          const keys=all(selector).filter(el=>el.offsetWidth)
          const small=innerWidth<=940, issues=[]
          for(const el of keys){
            const r=el.getBoundingClientRect(),id=el.id||el.className
            if(r.x<-.5||r.right>innerWidth+.5||el.scrollWidth>el.clientWidth+1)
              issues.push([id,'overflow'])
            if(r.height<(small?43.5:23.5)||r.width<(small?35:23.5))issues.push([id,'size',r.width,r.height])
            if(el.closest('#cam,#playback')&&parseFloat(getComputedStyle(el).borderRadius)<r.height/2-1)
              issues.push([id,'shape'])
            for(const other of keys){
              if(el===other)continue
              const b=other.getBoundingClientRect()
              if(Math.min(r.right,b.right)-Math.max(r.left,b.left)>.5&&
                 Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top)>.5)issues.push([id,'overlap',other.id])
            }
          }
          if(small&&$('random').offsetTop!==$('params').querySelector('[type=submit]').offsetTop)issues.push('shuffle')
          if(document.documentElement.scrollWidth>innerWidth+1)issues.push('document')
          return issues
        }""")
        assert not issues,(engine,width,height,issues)


def check(page):
    page.set_default_timeout(16000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    ev,wait=page.evaluate,page.wait_for_function
    page.goto(url+'#bai-17')
    wait('!!L && index===17 && !!studio')
    ev('document.fonts.ready')
    assert ev("""!$('opening').offsetWidth && !document.querySelector('.shell').inert &&
           $('back').disabled && $('sound').getAttribute('aria-pressed')==='false'""")
    assert ev("""['play','menu','forward','challenge','readScene'].every(id=>
                 getComputedStyle($(id)).backgroundImage.includes('gradient'))""")
    # The canvas and its controls should not have to blur every simulated frame.
    assert ev("""all('#cam button,#playback button,#graphic canvas').every(b=>
        !((getComputedStyle(b).backdropFilter||'').includes('blur')))""")
    check_sizes(page)
    page.set_viewport_size(dict(width=360,height=740))
    page.tap('#sound')
    assert ev("$('sound').getAttribute('aria-pressed')==='true' && prefs.voice")
    page.tap('#sound')
    page.tap('#next')
    assert ev("pos===1 && !$('back').disabled")
    page.tap('#arrows')
    page.tap('#panView')
    assert ev("$('arrows').getAttribute('aria-expanded')==='true'&&$('panView').getAttribute('aria-pressed')==='true'")
    page.tap('#arrows')
    page.keyboard.press('Tab')
    page.focus('#prefs')
    assert ev("""$('prefs').matches(':focus-visible')&&parseInt(getComputedStyle($('prefs')).outlineWidth)>=2""")
    page.keyboard.press('Enter')
    wait('panel.open')
    page.get_by_role('checkbox',name='Giảm độ trong suốt').check()
    page.check('#reduce')
    page.keyboard.press('Escape')
    wait("!panel.open && prefs.opaque && prefs.reduced")
    flat="""()=>['menu','paths','play','forward','readScene','challenge'].every(id=>{
        const s=getComputedStyle($(id))
        return !s.backgroundImage.includes('gradient') && !((s.backdropFilter||s.webkitBackdropFilter||'').includes('blur'))
    })"""
    assert ev(flat)
    assert ev("getComputedStyle($('next')).transitionDuration==='0s' && pos===1")
    page.reload()
    wait("!!L && prefs.opaque && pos===1")
    assert ev(flat)
    page.tap('#prefs')
    assert page.is_checked('#opaque')
    page.uncheck('#opaque')
    page.uncheck('#reduce')
    page.tap('#close')
    assert not ev(flat)
    if engine=='chromium':
        session=page.context.new_cdp_session(page)
        for name,value in [('prefers-reduced-transparency','reduce'),('prefers-contrast','more'),('forced-colors','active')]:
            session.send('Emulation.setEmulatedMedia',{'features':[{'name':name,'value':value}]})
            if ev("feature=>matchMedia(feature).matches",f'({name}:{value})'):
                assert ev(flat),name
                if name=='forced-colors':
                    assert ev("getComputedStyle($('next')).outlineStyle!=='none'")
        session.send('Emulation.setEmulatedMedia',{'features':[]})
    assert not errors,errors
    print(engine,len(sizes),'sizes, focus, touch, states and reduced transparency OK',flush=True)


with sync_playwright() as pw:
    settings=dict(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-webgl']) if engine=='chromium' else {}
    with getattr(pw,engine).launch(**settings) as browser:
        check(browser.new_page(viewport=dict(width=360,height=740),reduced_motion='reduce',has_touch=True,
                               is_mobile=engine!='firefox'))
