"""Verify every relative link in the optional offline index against the book."""
import os
import re
from pathlib import Path
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright

engine = os.getenv('BROWSER', 'chromium')
book = os.getenv('BOOK_URL', Path('Mo-phong.html').resolve().as_uri())
assert book.endswith('/Mo-phong.html'), 'Use a URL ending in /Mo-phong.html'
catalog = urljoin(book,'Muc-luc.html')
blocked, errors = [], []


def documents_only(route):
    request = route.request
    if request.resource_type=='document' and request.url.split('#')[0] in (book,catalog):
        route.continue_()
    else:
        blocked.append(request.url)
        route.abort()


with sync_playwright() as pw:
    cfg = dict(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-webgl']) if engine=='chromium' else {}
    with getattr(pw,engine).launch(**cfg) as browser:
        page = browser.new_page(viewport=dict(width=320,height=568),reduced_motion='reduce',
                                is_mobile=engine!='firefox',has_touch=True,service_workers='block')
        page.set_default_timeout(30000)
        page.context.route(re.compile(r'^https?://'),documents_only)
        page.on('pageerror',lambda e:errors.append(str(e)))
        if book.startswith('file:') and engine!='webkit':
            page.context.set_offline(True)
        page.goto(catalog)
        ev = page.evaluate
        ev('document.fonts.ready')
        assert ev("!!document.querySelector('#query').offsetWidth")
        links = ev("Array.from(document.links,a=>a.getAttribute('href'))")
        assert all(href.startswith(('Mo-phong.html','#')) for href in links)
        ids = ev("Array.from(document.querySelectorAll('li'),li=>+li.dataset.id)")
        assert sorted(ids)==list(range(1,769))
        for prefix in ('bai-','thu-suc-'):
            assert [int(href.split('-')[-1]) for href in links if href.startswith('Mo-phong.html#'+prefix)]==ids
        for w,h in [(1366,768),(768,1024),(480,320),(360,740),(320,568)]:
            page.set_viewport_size(dict(width=w,height=h))
            ev("document.querySelectorAll('details').forEach(n=>n.open=true)")
            assert ev('document.documentElement.scrollWidth<=innerWidth+1'),w
        ev("document.querySelectorAll('details').forEach((n,i)=>n.open=i===1)")
        page.fill('#query','khong tim thay bai 987654')
        assert page.is_visible('#empty')
        page.fill('#query','cua so ngu canh')
        assert page.is_visible('[data-id="673"]')
        page.fill('#query','Cửa sổ ngữ cảnh')
        assert page.is_visible('[data-id="673"]')
        assert page.inner_text('[data-id="673"] .identity')=='Mã #bai-673'
        page.fill('#query','#673')
        assert page.inner_text('output')=='1 bài'
        page.fill('#query','')
        assert ev("Array.from(document.querySelectorAll('details')).map(n=>n.open)")==[False,True]+[False]*8
        if os.getenv('AXE_PATH'):
            page.add_script_tag(path=os.environ['AXE_PATH'])
            violations = ev("""async()=> (await axe.run(document, {
              runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},
              resultTypes:['violations']})).violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])""")
            assert not violations, violations
        page.fill('#query','#thu-suc-673')
        assert page.inner_text('output')=='1 bài'
        page.locator('[data-id="673"] a.quiz').click()
        page.wait_for_selector('#panel.challengeDialog[open]')
        assert page.url==book+'#thu-suc-673' and ev('index===673')
        assert ev('order')==ids
        routes = ev("""[...tracks.flatMap(t=>[roomHash(t),trackHash(t)]),
             ...courses.flatMap((_,i)=>[courseHash(i),guides[i].hash]),lessonHash(691,trackOf(691))]""")
        for path in routes:
            assert 'Mo-phong.html'+path in links,path
        assert not errors and not blocked,(errors,blocked)
        print(engine,book.split(':')[0],'768 relative lesson and exercise pairs, search and local routes OK')
