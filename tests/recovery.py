"""Public edition under storage, graphics and network failures."""
import os
from playwright.sync_api import sync_playwright

url = os.getenv('BOOK_URL', 'http://127.0.0.1:3000/')
errors = []


def mobile(browser):
    p = browser.new_page(reduced_motion='reduce', has_touch=True, is_mobile=True,
                         viewport={'width': 320, 'height': 568})
    p.set_default_timeout(20000)
    p.on('pageerror', lambda e: errors.append(str(e)))
    return p


def unavailable(browser):
    p = mobile(browser)
    ev, wait = p.evaluate, p.wait_for_function
    p.add_init_script("""(()=>{
      for(const key of ['localStorage','sessionStorage'])Object.defineProperty(window,key,{
        get(){throw new DOMException('Unavailable','SecurityError')}})
      Object.defineProperty(window,'crypto',{value:undefined})
      HTMLCanvasElement.prototype.getContext=function(){
        throw new DOMException('No drawing surface','NotSupportedError')
      }
    })()""")
    p.goto(url+'#chuyen-de-nlp/bai-673')
    wait('!!studio && !!L && L.flat')
    assert ev("!canStore && !!document.querySelector('#graphic .noDrawing')")
    p.focus('#graphic canvas')
    p.keyboard.press('End')
    p.keyboard.press('Enter')
    p.click('#readerNext')
    assert ev("pos===1 && values.x===1024 && !!content.querySelector('.objectNotes').innerText")
    p.keyboard.press('Escape')
    p.click('#mark')
    p.click('#more')
    p.click('[data-related="151"]')
    wait('!!L && index===151 && !panel.open')
    p.click('#backToStudy')
    wait('index===673 && pos===1 && values.x===1024')
    assert ev('prefs.marks.includes(673)')
    ev("location.hash='phong-toan'")
    wait("!!$('mathChart') && $('mathChart').hidden")
    assert ev("document.querySelector('.mathOutput details').open")
    for i in range(6):
        p.select_option('#experiment',str(i))
        assert p.inner_text('#mathDescription') and p.inner_text('#mathWork')
    ev("location.hash='phong-anh'")
    p.wait_for_selector('.photoRoom .roomTable')
    assert '8 × 8' in p.inner_text('#fileNote')
    assert not p.query_selector('#photoFile')
    modes = p.locator('#photoMode option').evaluate_all('els=>els.map(el=>el.value)')
    assert len(modes)==25
    for mode in modes:
        p.select_option('#photoMode',mode)
        assert p.locator('.roomTable tbody tr').count()==16, mode
        assert ev("$('workroom').scrollWidth<=$('workroom').clientWidth+1"), mode
    ev("location.hash='phong-an-toan'")
    p.wait_for_selector('#roomBody [role=alert]')
    assert 'Web Crypto' in p.inner_text('#roomBody') and not p.query_selector('#signMessage')
    p.click('.roomLesson[href$="bai-753"]')
    wait('index===753 && !visit')
    assert ev("!!L.flat && !$('workroom').open")
    assert not errors, errors
    p.context.close()
    print('Storage denied, no Canvas or Web Crypto, reader, six numerical experiments and 25 RGB tables OK',flush=True)


def retry(browser):
    p = mobile(browser)
    ev, wait = p.evaluate, p.wait_for_function
    def once(route):
        route.abort()
    p.route('**/room-nlp-*.js',once,times=1)
    p.route('**/*.wasm',once,times=1)
    p.goto(url+'#chuyen-de')
    p.wait_for_selector('.topicGrid')
    p.click('a[href="#phong-nlp"]')
    p.wait_for_selector('#roomBody [role=alert]')
    p.click('#roomBody button')
    p.wait_for_selector('#query')
    p.fill('#query','Dòng này chỉ xuất hiện một lần')
    p.go_back()
    wait("location.hash==='#chuyen-de' && panel.open && !visit")
    p.go_forward()
    p.wait_for_selector('#query')
    assert p.input_value('#query')!='Dòng này chỉ xuất hiện một lần'
    p.keyboard.press('Escape')
    wait("location.hash==='#chuyen-de' && panel.open && !visit")
    for slug,ready in [('toan','mathAnswer'),('anh','photoMode'),('an-toan','signMessage'),
                       ('cloud','writeNode'),('sql','statement')]:
        p.locator('.topicGrid a[href="#phong-'+slug+'"]').press('Enter')
        wait("id=>!!$(id)&&$('workroom').open",arg=ready)
        if slug=='sql':
            wait("$('sqlStatus').dataset.state==='error'")
            assert p.is_disabled('#execute')
            p.click('#newDatabase')
            wait("!$('execute').disabled")
            p.click('#execute')
            wait("$('sqlStatus').dataset.state==='result'")
        p.keyboard.press('Escape')
        wait("location.hash==='#chuyen-de' && panel.open && !visit")
        assert ev("!$('workroom').open && !$('roomBody').childElementCount")
    assert not ev('!!globalThis.THREE')
    p.click('[data-topic="cloud"]')
    p.click('.roomActions [data-lesson="691"]')
    wait("index===691 && !!studio && !panel.open && activeTrack.slug==='cloud'")
    p.click('#next')
    p.click('#progress')
    p.click('.roomActions a.roomLink')
    p.wait_for_selector('#writeNode')
    p.click('#exitRoom')
    wait("location.hash==='#chuyen-de-cloud'&&panel.open&&!visit")
    p.keyboard.press('Escape')
    wait("location.hash==='#chuyen-de-cloud/bai-691' && !panel.open && pos===1")
    assert not errors, errors
    p.context.close()
    print('Room script and SQL WASM retry, Back/Forward, six rooms and Raft detour OK',flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        with pw.chromium.launch(executable_path='/usr/bin/chromium',
                                args=['--no-sandbox','--disable-webgl']) as browser:
            unavailable(browser)
            retry(browser)
