"""Smoke-test a static release at its real URL prefix. Set PAGES_SHA after publication."""
import json
import os
import re
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

base = os.getenv('BOOK_URL','http://127.0.0.1:3000/')
revision = os.getenv('PAGES_SHA','')
assert base.endswith('/') and urlsplit(base).scheme in ['http','https']
fixture = json.loads(Path('tests/fixtures/catalog-576.json').read_text())
chapters = [468,697,691,17,648,707,675,607,729,768]
rooms = {
    'toan':'#mathChart', 'anh':'#photoMode', 'nlp':'#query',
    'sql':'#sqlStatus[data-state=ready]', 'cloud':'#writeNode',
    'an-toan':'#verification[data-result=ready]',
}

with sync_playwright() as p:
    with p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-webgl']) as browser:
        context = browser.new_context(viewport=dict(width=360,height=740),reduced_motion='reduce',
                                      is_mobile=True,has_touch=True,service_workers='block')
        if revision:
            assert re.fullmatch('[a-f0-9]{40}',revision),'Pass the full published SHA'
            response = context.request.get(base+'revision.txt',headers={'Cache-Control':'no-cache'})
            assert response.ok and response.text().strip()==revision,(response.status,response.text()[:80])
            print('Verified revision.txt',revision,flush=True)
        else:
            print('Static build only, no published revision requested',flush=True)

        errors, requests = [], []
        context.on('request',lambda req:requests.append(req.url))
        context.on('response',lambda res:errors.append((res.status,res.url)) if res.status>=400 else None)

        def open_page(path):
            # A new document for each route, even if only the hash changes.
            page = context.new_page()
            page.set_default_timeout(25000)
            page.on('pageerror',lambda exc:errors.append(str(exc)))
            page.goto(base+path)
            return page

        for chapter,number in enumerate(chapters):
            page = open_page('#bai-'+str(number))
            page.wait_for_function('n=>!!studio && index===n && L===lessons[n]',arg=number)
            assert page.evaluate('[chapter,total,courses.length,tracks.length]')==[chapter,768,10,6]
            assert page.evaluate('studio.canvas.isConnected && frames.length>1')
            if chapter==0:
                ids = page.evaluate('order')
                assert sorted(ids)==list(range(1,769))
                assert page.evaluate('courses.map(c=>c.length)')==[107,97,93,77,107,100,79,48,36,24]
            page.close()
        for old in [1,521,576]:
            suffix = '?via=public#lesson-'+str(old)
            page = open_page('public/'+suffix)
            dest = fixture['aliases'][old-1]
            page.wait_for_function('n=>!!studio && index===n',arg=dest)
            assert page.url==base+suffix and page.evaluate('L.title')==fixture['lessons'][str(dest)]
            page.close()
        page = open_page('#thu-suc-768')
        page.wait_for_selector('#panel.challengeDialog[open]')
        assert page.evaluate("index===768 && content.textContent.includes(L.review.question)")
        page.close()
        for slug,selector in rooms.items():
            page = open_page('#phong-'+slug)
            page.wait_for_selector('#workroom[open] '+selector)
            assert page.evaluate("$('workroom').dataset.slug") == slug
            page.close()
        page = open_page('cpu/#phong-sql')
        page.wait_for_selector(rooms['sql'])
        assert page.evaluate("document.documentElement.hasAttribute('data-cpu')")
        assert 'SQLite 3.' in page.inner_text('#sqlVersion')
        page.close()
        page = open_page('Mo-phong.html#chuyen-de-nlp/bai-673')
        page.wait_for_function("!!studio && index===673 && activeTrack?.slug==='nlp'")
        page.close()
        assert not errors,errors
        misplaced = [u for u in requests if u.startswith(('http:','https:')) and not u.startswith(base)]
        assert not misplaced,misplaced
        assert any(u.endswith('.wasm') for u in requests)
        print('10 chapters, 6 rooms, 3 legacy redirects, exercise, CPU SQL and HTML deep link OK')
