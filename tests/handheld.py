"""Test the two field scenarios in VIEC-CAN-TIEP-TUC without claiming device coverage."""
import os
from playwright.sync_api import sync_playwright

url = os.getenv("BOOK_URL", "http://127.0.0.1:3000/")
engine = os.getenv("BROWSER", "chromium")
gpu = os.getenv("GPU") == "1"
errors = []
phone = dict(width=390, height=844)


def framing(page):
    page.wait_for_function("""()=>{
      const bounds=element=>{
       const r=element.getBoundingClientRect()
       return r.width>=35&&r.height>=35&&r.x>=-1&&r.y>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1
      }
      return big.open && big.scrollWidth<=big.clientWidth+1 &&
       big.scrollHeight<=big.clientHeight+1 && $('labDetails').clientHeight>=70 &&
       $('labDetails').tabIndex===0 &&
       $('labDetails').scrollWidth<=$('labDetails').clientWidth+1 &&
       [studio.canvas,$('zoom'),$('counter'),...all('#cam button,#playback button')
        .filter(b=>b.offsetWidth)].every(bounds)
    }""")


def camera(page):
    ev, wait, tap = page.evaluate, page.wait_for_function, page.tap
    page.goto(url + '#bai-571')
    wait('!!studio && index===571')
    ev("document.fonts.ready")
    ev("studio.tools.set({tokens:7,mode:2});studio.tools.jump(2)")
    tap('#zoom')
    framing(page)
    assert ev("document.activeElement===$('zoom')")
    tap('#plus')
    tap('#arrows')
    before = ev('studio.viewState()')
    page.locator('#arrows').press('ArrowRight')
    assert ev('studio.viewState()') != before and ev('index===571 && pos===2')
    tap('#panView')
    tap('[data-view=Up]')
    state = ev("[values,pos,studio.viewState()]")
    assert state[0]['tokens'] == 7 and state[1] == 2 and state[2][2] > 1
    for w, h in [(320, 400), (320, 568), (360, 740), (480, 320), (512, 320),
                 (568, 256), (568, 320), (667, 375),
                 (844, 390), (932, 430), (768, 1024), (390, 844)]:
        page.set_viewport_size(dict(width=w, height=h))
        framing(page)
        assert ev("[values,pos,studio.viewState()]") == state
        assert ev("all('#cam button').every(b=>!b.offsetWidth||b.scrollWidth<=b.clientWidth+1)")
    page.locator('[data-view=Up]').press('Escape')
    assert ev("big.open && $('viewPad').hidden && document.activeElement===$('arrows')")
    tap('#readScene')
    wait('panel.open')
    page.keyboard.press('Escape')
    wait("!panel.open && big.open && document.activeElement===$('readScene')")
    tap('#zoom')
    wait("!big.open && document.activeElement===$('zoom')")
    tap('#prefs')
    for mode in ['light', 'detail', 'auto', 'light']:
        page.select_option('#quality', mode)
        if mode != 'auto':
            assert ev('studio.status().lightMode') == (mode == 'light')
        assert ev("[values,pos,studio.viewState()]") == state
        assert ev("!!$('qualityHint').textContent")
    page.check('#scrollScene')
    page.check('#reduce')
    tap('#close')
    assert ev("getComputedStyle(studio.canvas).touchAction.includes('pan-y')")
    page.reload()
    wait("!!studio&&index===571")
    assert ev("[values,pos,studio.viewState()]") == state
    assert ev("prefs.scrollScene && prefs.reduced && prefs.quality==='light'")
    page.locator('#graphic canvas').first.press('Shift+ArrowLeft')
    assert ev('studio.viewState()') != state[2]
    page.locator('#graphic canvas').first.press('0')
    assert ev('studio.viewState()===undefined')
    ev('defaults();studio.nudge("ArrowLeft")')
    view = ev('studio.viewState()')
    page.reload()
    wait("!!studio && index===571")
    assert ev('studio.viewState()') == view and ev('pos') == 0
    ev('studio.restoreView([0,0,0,1e14,1e14,1e14]);studio.restoreView([{},2,3,4,5,6])')
    assert ev('studio.viewState()') == view
    tap('#homeView')
    # At unit zoom, horizontal rotation must not cut off the front corners.
    ev("""()=>{for(let i=0;i<6;i++){
       studio.nudge('ArrowRight')
       for(const x of [-5.91,5.91])for(const z of [-3.01,3.01]){
        const p=new THREE.Vector3(x,-.71,z).project(studio.camera)
        if(Math.max(Math.abs(p.x),Math.abs(p.y))>1.001)throw Error('clipped corner '+i)
       }
    }}""")
    old = ev("[studio.viewState(),values,pos]")
    tap('.labLink')
    wait("labOpened&&!!$('alSurface')?.firstChild")
    tap('#alExpand')
    page.set_viewport_size(dict(width=480, height=320))
    wait("""()=>$('alDetails').tabIndex===0 &&
       [$('alSurface'),$('alReadScene'),$('alNext'),$('alExpand')].every(node=>{
        const r=node.getBoundingClientRect()
        return r.width>30&&r.x>=-1&&r.bottom<=innerHeight+1&&r.right<=innerWidth+1
    })""")
    tap('#arrows')
    tap('[data-view=Left]')
    before = ev("[$('alCount').textContent,studio.viewState()]")
    page.locator('#arrows').press('ArrowRight')
    assert ev("$('alCount').textContent") == before[0] and ev("studio.viewState()") != before[1]
    tap('#arrows')
    tap('#alReadScene')
    wait("$('alDialog').open")
    page.locator('#alNextState').press('Enter')
    assert ev("document.activeElement===$('alNextState') && !!$('alStateSummary').textContent")
    page.locator('#alPrevState').press('Enter')
    assert ev("document.activeElement===$('alNextState') && $('alPrevState').disabled")
    page.keyboard.press('Escape')
    wait("!$('alDialog').open")
    tap('#alExpand')
    assert ev("!$('alDetails').hasAttribute('tabindex')")
    tap('#alBook')
    wait("!labOpened && index===571 && $('cam').contains($('arrows'))")
    assert ev("[studio.viewState(),values,pos]") == old
    page.set_viewport_size(phone)
    print(engine, "KV step 2, portrait/landscape, one-hand controls, focus, settings and reload OK", flush=True)


def reading(page):
    ev, wait = page.evaluate, page.wait_for_function

    def enter(selector):
        page.locator(selector).first.press('Enter')

    ev("go(567)")
    wait('index===567')
    enter('#prefs')
    page.check('#readWords')
    enter('#close')
    enter('#more')
    assert ev("content.querySelector('.formulaWords').open")
    term = page.locator(".formulaWords .term", has_text="độ phủ biên")
    term.press("Enter")
    assert term.get_attribute('aria-expanded') == 'true'
    assert 'Xác suất' in page.inner_text('.wordMeaning')
    enter('#close')
    enter('#readScene')
    enter('.sceneFields summary')
    page.fill('#readerInputs input[name=alpha]', '0.1')
    enter('#readerInputs button[type=submit]')
    assert ev("values.alpha===0.1")
    enter('#readerNext')
    assert ev("pos===1 && document.activeElement===$('readerNext')")
    assert 'làm tròn lên' in page.locator('.sceneStatus').aria_snapshot()
    enter('#readerPrev')
    enter('.objectChoices button')
    assert ev("document.activeElement===content.querySelector('.objectChoices button')")
    page.locator('#readerSeek').press('End')
    saved = ev('[values,pos,studio.viewState()]')
    enter('#readerChallenge')
    wait('!!content.querySelector(".reviewAnswers")')
    choices=page.locator('.reviewAnswers button')
    answer=ev('L.review.answer')
    assert not page.locator('.reviewRead').count()
    choices.nth((answer+1)%3).press('Enter')
    assert 'Đáp án đúng' in page.inner_text('.reviewResult [role=status]')
    choices.nth(answer).press('Enter')
    assert 'Chính xác' in page.inner_text('.reviewResult [role=status]')
    enter('.reviewRead')
    wait("!!$('readerReview') && !$('readerReview').hidden")
    assert ev("document.activeElement===$('readerReview').querySelector('.reviewPart')")
    for i in [0,1,2,1]:
        page.locator('#readerReview .reviewPart').nth(i).press('Enter')
        assert ev("""i=>{
         const [step,why]=L.review.solution[i],walk=$('readerReview')
         return pos===step && +$('readerSeek').value===step && walk.lastChild.innerText===why &&
         walk.querySelector('[aria-current=step]')===document.activeElement &&
         $('reviewWalk').lastChild.innerText===why && content.querySelectorAll('[role=status]').length===1
        }""", i), i
    enter('#readerReview .walkRestore')
    wait("!panel.open && document.activeElement===$('counter')")
    assert ev('[values,pos,studio.viewState()]') == saved
    assert ev("!reviewReturn && $('reviewWalk').hidden && document.body.scrollWidth<=innerWidth+1")
    print(engine, "spoken formula and term, object, corrected answer, three checkpoints, focus and return OK")


with sync_playwright() as pw:
    kind = getattr(pw, engine)
    config = {'executable_path': kind.executable_path}
    if engine == 'chromium':
        config = dict(executable_path='/usr/bin/chromium',
                      args=['--no-sandbox', '--enable-unsafe-swiftshader' if gpu else '--disable-webgl'])
    browser = kind.launch(**config)
    page = browser.new_page(viewport=phone, device_scale_factor=3, is_mobile=engine != 'firefox',
                            has_touch=True, reduced_motion='reduce')
    page.set_default_timeout(20000)
    page.on("pageerror", lambda e: errors.append(str(e)))
    camera(page)
    reading(page)
    assert not errors, errors
    browser.close()
