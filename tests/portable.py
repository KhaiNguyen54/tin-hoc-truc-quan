"""Open a single standalone file in a fresh browser profile with no other requests."""
import json
import os
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

engine = os.getenv('BROWSER', 'chromium')
url = os.getenv('BOOK_URL', Path('Mo-phong.html').resolve().as_uri())
assert url.endswith('.html'), 'Use a standalone file or an HTTP URL ending in Mo-phong.html'
fixture = json.loads(Path('tests/fixtures/catalog-576.json').read_text())
blocked, errors, network = [], [], []


def document_only(route):
    req = route.request
    if req.resource_type == 'document' and req.url.split('#')[0] == url and not network:
        network.append(req.url)
        route.continue_()
    else:
        blocked.append(req.url)
        route.abort()


def check(browser):
    context = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True,
                                  is_mobile=engine != 'firefox', reduced_motion='reduce',
                                  service_workers='block')
    context.route(re.compile(r'^https?://'), document_only)
    page = context.new_page()
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.set_default_timeout(25000)
    ev, wait = page.evaluate, page.wait_for_function

    def lesson(link, number):
        ev('hash=>{location.hash=hash}',link)
        wait('n=>!!L && index===n && L===lessons[n] && !!studio && !panel.open && !labOpened',arg=number)

    # WebKit emulates disconnected file: as well. Block HTTP(S) before
    # navigation, then enable its offline mode after opening the HTML.
    if url.startswith('file:') and engine!='webkit':
        context.set_offline(True)
    page.goto(url+'#bai-577')
    context.set_offline(True)
    wait('!!L && !!studio && index===577')
    ev('document.fonts.ready')
    assert ev("total===768 && courses.length===10 && Object.keys(roomFactories).length===6")
    for i in [1, 17, 520, 521, 576]:
        expected = fixture['aliases'][i-1]
        lesson('#lesson-'+str(i),expected)
        assert ev('L.title')==fixture['lessons'][str(expected)]
    for chapter, number in enumerate([468,697,691,17,648,707,675,607,729,768]):
        lesson('#bai-'+str(number),number)
        assert ev('chapter')==chapter
        ev("studio.tools.jump(1);$('readScene').click()")
        wait("panel.open && $('readerNext')")
        page.click('#readerNext')
        assert ev("pos===2 && +$('readerSeek').value===pos")
        page.keyboard.press('Escape')
        page.click('#challenge')
        ev("all('.reviewAnswers button',content)[L.review.answer].click()")
        page.click('.reviewLaunch')
        wait("!$('reviewWalk').hidden && pos===L.review.step")
        page.click('#reviewWalk .walkRestore')
        assert ev("pos===2 && $('reviewWalk').hidden")
    lesson('#chuyen-de-nlp/bai-673',673)
    ev("studio.tools.set({x:1024});studio.tools.jump(2);$('mark').click()")
    page.click('.labLink')
    wait("labOpened && !!$('alSurface')?.firstChild")
    assert 'A*' in page.inner_text('#alTitle')
    page.click('#alNext')
    assert '1 / ' in page.inner_text('#alCount')
    page.click('#alBook')
    wait("!labOpened && location.hash==='#chuyen-de-nlp/bai-673' && index===673")
    assert ev('values.x===1024 && pos===2 && prefs.marks.includes(673)')
    assert not errors and not blocked, (errors,blocked)
    assert len(network)==int(not url.startswith('file:')), network
    print(engine, url.split(':')[0], 'standalone, 10 chapters, old aliases, offline AI example, no extra HTTP(S) requests OK')
    context.close()


with sync_playwright() as p:
    config = dict(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-webgl']) if engine=='chromium' else {}
    with getattr(p, engine).launch(**config) as browser:
        check(browser)
