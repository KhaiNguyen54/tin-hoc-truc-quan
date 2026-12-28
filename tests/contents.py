"""Keep the 768-lesson table of contents usable by touch and keyboard."""
import os
from playwright.sync_api import sync_playwright

url = os.getenv('BOOK_URL','http://127.0.0.1:3000/')
engine = os.getenv('BROWSER','chromium')
sizes = [(320,568),(390,844),(480,320),(1366,768)]


def check(page):
    errors,requests=[],[]
    page.set_default_timeout(18000)
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.on('request',lambda req:requests.append(req.url) if req.resource_type=='script' else None)
    ev,wait=page.evaluate,page.wait_for_function
    page.goto(url+'#bai-17')
    wait('!!L && index===17 && !!studio')
    ev('document.fonts.ready')
    assert ev('!normalizedCatalog')
    requests.clear()
    search=page.get_by_role('searchbox',name='Tìm trong 768 bài')
    rows=page.locator('#tocResults [data-open]')
    for width,height in sizes:
        page.set_viewport_size(dict(width=width,height=height))
        page.tap('#menu')
        wait('panel.open')
        ev('document.fonts.ready')
        assert ev("all('.subjects .tocBtn').length===11 && !!$('tocResults').querySelector('[aria-current=true]')")
        field=search.element_handle()
        top=search.bounding_box()['y']
        for q,expected in [('a','order'),('OS','courses[1]'),('ai','courses[4]'),('sort','sortIds')]:
            search.fill(q)
            assert rows.evaluate_all('els=>els.map(el=>Number(el.dataset.open))')==ev(expected),(width,q)
            assert ev("""()=>{
                const r=$('tocResults').querySelector('button').getBoundingClientRect()
                return panel.scrollWidth<=panel.clientWidth+1 && r.y>0 && r.bottom<=panel.getBoundingClientRect().bottom &&
                    $('tocHeading').innerText===all('#tocResults button').length+' kết quả'
            }"""),(width,q)
        search.fill('nhị phân')
        ids=rows.evaluate_all('els=>els.map(el=>el.dataset.open)')
        search.fill('  NHI   PHAN  ')
        assert len(ids)>1 and rows.evaluate_all('els=>els.map(el=>el.dataset.open)')==ids
        search.press('ArrowDown')
        assert ev("document.activeElement===$('tocResults').querySelector('button')")
        for link in ('#17','bai-17','#bai-17','https://example.org/book/#bai-17'):
            search.fill(link)
            assert rows.count()==1 and rows.first.get_attribute('data-open')=='17',link
        search.fill('#bai-769')
        assert rows.count()==0
        search.fill('zzzxzz')
        assert rows.count()==0 and page.is_visible('#tocResults [data-lab]')
        assert abs(search.bounding_box()['y']-top)<2,width
        page.tap('#clearSearch')
        assert field.evaluate("el=>el.isConnected && !el.value && el===document.activeElement")
        search.fill('MCTS')
        assert rows.count()==1
        search.press('Escape')
        assert ev('panel.open && !document.querySelector(".search").value')
        page.tap('.subjects > .tocBtn:nth-of-type(6)')
        assert ev("""()=>{
            const r=$('tocHeading').getBoundingClientRect(),d=panel.getBoundingClientRect()
            return r.top>=d.top && r.bottom<d.bottom && $('tocHeading').innerText.startsWith('Chương 06') &&
                document.activeElement===(small.matches?$('tocHeading'):content.querySelector('.subjects [aria-current=true]'))
        }"""),width
        page.select_option('.groupSelect','3')
        assert ev("""()=>{
            const el=all('#tocResults h4')[3].getBoundingClientRect()
            return el.y>0 && el.bottom<=panel.getBoundingClientRect().bottom && $('tocResults').scrollTop>0
        }"""),width
        search.fill('mcts')
        assert page.input_value('.groupSelect')==''
        search.press('Escape')
        search.press('Escape')
        wait('!panel.open')
        print(engine,width,'contents, search, reset, chapter and group OK',flush=True)
    assert not requests,requests
    page.click('#menu')
    search.fill('MCTS')
    search.press('Enter')
    wait('index===219 && !panel.open')
    for link in ('https://example.org/book/#thu-suc-17','#thu-suc-17'):
        page.click('#menu')
        search.fill(link)
        assert 'Thử sức' in rows.first.inner_text()
        search.press('Enter')
        page.wait_for_selector('.challengeDialog[open]')
        assert ev("index===17 && location.hash==='#thu-suc-17'")
        page.click('#close')
    assert not errors,errors
    print(engine,'one-match navigation, local search, pasted exercise links OK',flush=True)


with sync_playwright() as pw:
    settings=dict(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-webgl']) if engine=='chromium' else {}
    with getattr(pw,engine).launch(**settings) as browser:
        check(browser.new_page(viewport=dict(width=320,height=568),reduced_motion='reduce',has_touch=True,
                               is_mobile=engine!='firefox'))
