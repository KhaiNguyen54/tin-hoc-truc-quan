"""Slow and interrupted loads must leave a usable way out of each route."""
import os
from pathlib import PurePosixPath
from playwright.sync_api import sync_playwright

url = os.environ.get('BOOK_URL','http://127.0.0.1:3000/')
engine = os.getenv('BROWSER','chromium')
errors = []


def mobile(browser,javascript=True):
    page=browser.new_page(viewport=dict(width=320,height=568),reduced_motion='reduce',has_touch=True,
                          is_mobile=engine!='firefox',java_script_enabled=javascript)
    page.set_default_timeout(20000)
    page.on('pageerror',lambda err:errors.append(str(err)))
    return page


def delayed(page):
    # Hold the core while allowing the browser's preloader to work.
    pending,files=[],[]
    page.on('request',lambda r:files.append(PurePosixPath(r.url).name) if r.url.endswith('.js') else None)
    page.route('**/book-*.js',lambda r:pending.append(r))
    page.goto(url+'#bai-616',wait_until='commit')
    page.wait_for_selector('#opening')
    page.wait_for_function('document.readyState!=="loading"')
    assert pending and page.is_hidden('#menu') and page.locator('.shell').get_attribute('inert') is not None
    page.keyboard.press('Tab')
    assert page.evaluate("!document.activeElement.closest('.shell')")
    pending[0].continue_()
    wait,ev=page.wait_for_function,page.evaluate
    wait("!!window.openRoute && !!L && index===616 && !!studio")
    assert ev("!document.querySelector('.shell').inert && !$('opening').offsetWidth && L.flat")
    assert not any(f.startswith('three-') for f in files),files
    assert sum(f.startswith('math-stats-') for f in files)==1,files
    assert sum(f.startswith('terms-7-') for f in files)==1,files
    page.click('#next')
    # Only the new chapter dictionary fails. Keep the old frame and retry
    # the one missing file after the lesson itself has finished loading.
    page.route('**/terms-9-*.js',lambda r:r.abort(),times=1)
    page.evaluate('go(753)')
    page.wait_for_selector('#panel .reloadPage')
    wait('!!lessonReady(753) && !fetching.size')
    assert ev('index===616 && pos===1 && !guides[9].pattern')
    before=len(files)
    page.click('#content .primary')
    wait('index===753 && !panel.open && !!guides[9].pattern')
    assert len(files)==before+1 and files[-1].startswith('terms-9-'),files
    assert ev("!!guides[9].terms[focusTerms[753]] && !globalThis.THREE")
    page.context.close()
    print(engine,'inert cover, first paint, 2D assets, dictionary retry OK',flush=True)


def cover_navigation(page):
    pending=[]
    page.route('**/three-*.js',lambda r:pending.append(r))
    page.goto(url)
    page.click('#beginBook')
    page.wait_for_function('!!fetching.size')
    page.click('#findLesson')
    page.fill('.search','sap xep noi bot')
    page.wait_for_selector('[data-open="17"]')
    assert pending
    for route in pending:
        route.continue_()
    page.wait_for_function('!!globalThis.THREE && !fetching.size')
    assert page.evaluate("!L && !prefs.last && !$('startBook').hidden && panel.open")
    page.click('[data-open="17"]')
    page.wait_for_function("!!L && index===17 && !panel.open && prefs.last===17")
    assert page.evaluate("quickCourse===-1 && !prefs.lastPath")
    page.context.close()
    print(engine,'a pending first lesson did not take over search on the cover',flush=True)


def rapid_navigation(page):
    # A deep link from the cover must supersede an unfinished AI lab load.
    pending=[]
    page.route('**/ai-lab-*.js',lambda route:pending.append(route))
    page.goto(url)
    page.evaluate("location.hash='#phong-ai'")
    page.wait_for_function("!!globalThis.THREE && fetching.has(labURL)")
    page.evaluate("location.hash='#lo-trinh'")
    page.wait_for_selector('#panel[open] .roadSubject')
    assert len(pending)==1
    pending[0].continue_()
    page.wait_for_function("!!aiLab && !fetching.size")
    assert page.evaluate("!labOpened && panel.open && location.hash==='#lo-trinh' && !$('startBook').hidden")
    page.evaluate("location.hash='#bai-616'")
    page.wait_for_function("!!L && index===616 && !panel.open")
    page.evaluate("location.hash=''")
    page.wait_for_function("!$('startBook').hidden")
    assert page.evaluate("!run && !visit && !labOpened && !document.querySelector('.turn')")
    page.context.close()
    print(engine,'late AI lab did not override roadmap, lesson or cover',flush=True)


def cancelled(page):
    pending=[]
    page.route('**/room-toan-*.js',lambda r:pending.append(r))
    page.goto(url+'#phong-toan',wait_until='commit')
    page.wait_for_selector('#workroom[open] #roomBody [role=status]')
    assert pending and page.is_hidden('#opening')
    page.keyboard.press('Escape')
    page.wait_for_function("!visit && !$('workroom').open && location.hash==='#chuyen-de-toan'")
    for route in pending:
        route.continue_()
    page.wait_for_function('!!roomFactories.toan && !fetching.size && !!L && panel.open')
    assert page.evaluate("!visit && !$('mathChart') && !$('opening').offsetWidth")
    page.click('a.roomLink[href="#phong-toan"]')
    page.wait_for_selector('#mathChart')
    page.click('#exitRoom')
    page.wait_for_function("!visit && !document.querySelector('.shell').inert && panel.open")
    page.context.close()
    print(engine,'cancelled room never took over, reopening OK',flush=True)


def blocked_webgl(page):
    # Some browsers expose the constructor but block context creation.
    page.add_init_script("""{
      const original=HTMLCanvasElement.prototype.getContext
      window.attempts=0
      HTMLCanvasElement.prototype.getContext=function(type, ...args){
        if(type.startsWith('webgl')){
          window.attempts++
          window.probedCanvas=this
          throw new DOMException('Graphics disabled','NotSupportedError')
        }
        return original.call(this,type,...args)
      }
    }""")
    files=[]
    page.on('request',lambda r:files.append(PurePosixPath(r.url).name) if '/three-' in r.url else None)
    page.goto(url+'#bai-17')
    page.wait_for_function("!!studio && !!L && studio.canvas.width>1")
    assert page.evaluate("""attempts===1 && studio.canvas===probedCanvas && !bookSurface.pending &&
       !studio.renderer && !THREE.WebGLRenderer && THREE.REVISION==='160'""")
    assert len(files)==1 and files[0].startswith('three-cpu-'),files
    page.click('#next')
    assert page.evaluate('pos===1 && attempts===1')
    page.context.close()
    print(engine,'one CPU bundle, no duplicate canvas with blocked WebGL',flush=True)


with sync_playwright() as pw:
    settings=dict(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-webgl']) if engine=='chromium' else {}
    with getattr(pw,engine).launch(**settings) as browser:
        delayed(mobile(browser))
        cover_navigation(mobile(browser))
        rapid_navigation(mobile(browser))
        cancelled(mobile(browser))
        blocked_webgl(mobile(browser))
        page=mobile(browser,False)
        page.goto(url)
        assert page.is_visible('#noScripts') and page.is_hidden('#opening') and page.is_hidden('#menu')
        assert not errors,errors
        print(engine,'no-script message OK',flush=True)
