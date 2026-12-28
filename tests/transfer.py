"""Round-trip real backups between isolated WebKit and Chromium profiles.

Set BASE_BOOK_URL to a second build of 8739ea0 for a full 576-ID import.
"""
import json
import os
from playwright.sync_api import sync_playwright

url = os.getenv('BOOK_URL', 'http://127.0.0.1:3000/')
errors = []


def device(browser, phone, lesson, source=url):
    context = browser.new_context(is_mobile=phone, has_touch=phone, reduced_motion='reduce',
                                  viewport=dict(width=360, height=740) if phone else
                                  dict(width=1366, height=768))
    page = context.new_page()
    page.set_default_timeout(20000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(source + '#bai-' + str(lesson))
    page.wait_for_function('id=>!!studio&&index===id', arg=lesson)
    page.click('#mark')
    page.evaluate("studio.tools.jump(2);$('choices').children[L.quiz[2]].click();panel.close()")
    page.click('#prefs')
    page.click('.progressTools>summary')
    return page


def download(page):
    with page.expect_download() as result:
        page.click('#downloadProgress')
    data = result.value.path().read_bytes()
    assert set(json.loads(data)) == {'format', 'version', 'marks', 'passed', 'last'}
    return data


def merge(page, payload, added):
    incoming = json.loads(payload)
    previous = page.evaluate('progressFile()')

    def choose():
        with page.expect_file_chooser() as pick:
            page.click('#chooseProgress')
        pick.value.set_files(dict(name='backup.json', mimeType='application/json', buffer=payload))

    choose()
    page.wait_for_selector('#combineProgress')
    assert page.evaluate('progressFile()') == previous
    assert page.evaluate('id=>$("progressPreview").innerText.includes(lessons[id].title)', added)
    assert page.evaluate('panel.scrollWidth<=panel.clientWidth+1')
    page.click('#combineProgress')
    saved = page.evaluate('progressFile()')
    assert saved['last'] == previous['last']
    for key in ['marks', 'passed']:
        assert set(saved[key]) == set(previous[key]) | set(incoming[key])
        assert len(saved[key]) == len(set(saved[key]))
    choose()
    page.wait_for_function("$('progressNotice').textContent.includes('đều đã có')")
    assert page.is_hidden('#combineProgress') and page.evaluate('progressFile()') == saved


with sync_playwright() as pw:
    chrome = pw.chromium.launch(executable_path='/usr/bin/chromium',
                                args=['--no-sandbox', '--disable-webgl'])
    webkit = pw.webkit.launch(executable_path=pw.webkit.executable_path)
    phone, desktop = device(webkit, True, 571), device(chrome, False, 17)
    phone.check('#readWords')
    data = download(phone)
    merge(desktop, data, 571)
    assert not desktop.evaluate('prefs.words')
    merge(phone, download(desktop), 17)
    assert phone.evaluate('prefs.words')
    for p in (phone, desktop):
        p.reload()
        p.wait_for_function('!!studio && prefs.passed.length===2 && prefs.marks.length===2')
    target = device(chrome, True, 567)
    for p in (desktop, target):
        if not p.evaluate('panel.open'):
            p.click('#prefs')
            p.click('.progressTools>summary')
        p.click('.transferText summary')
        p.evaluate("""Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
             writeText:async()=>{throw Error('blocked')}}})""")
    desktop.click('#copyProgress')
    desktop.wait_for_function("$('progressText').selectionEnd>0")
    text = desktop.input_value('#progressText')
    assert json.loads(text) == desktop.evaluate('progressFile()')
    target.fill('#progressText', text)
    target.click('#previewProgress')
    target.wait_for_selector('#combineProgress')
    target.fill('#progressText', '{"version":10}')
    assert target.is_hidden('#combineProgress')
    target.click('#previewProgress')
    assert 'Không đọc' in target.inner_text('#progressNotice')
    assert target.evaluate('prefs.passed') == [567]
    target.fill('#progressText', text)
    target.click('#previewProgress')
    target.click('#combineProgress')
    assert set(target.evaluate('prefs.passed')) == {17, 567, 571}
    assert target.input_value('#progressText') == ''
    math = device(webkit, True, 577)
    sql = device(chrome, False, 729)
    security = device(webkit, True, 768)
    merge(sql, download(math), 577)
    merge(security, download(sql), 729)
    merge(sql, download(security), 768)
    for p in (sql, security):
        p.reload()
        p.wait_for_function('!!studio && prefs.passed.length===3 && prefs.marks.length===3')
        assert set(p.evaluate('prefs.passed')) == {577, 729, 768}
    print('WebKit ↔ Chromium, all three new chapters and repeated merges OK')
    base_url = os.getenv('BASE_BOOK_URL')
    if base_url:
        legacy = device(chrome, False, 576, base_url)
        assert legacy.evaluate('total===576 && prefs.last===576')
        # Generate synthetic, complete progress through the old exporter.
        legacy.evaluate('prefs.marks=order.slice();prefs.passed=order.slice();save()')
        backup = download(legacy)
        security.click('#prefs')
        security.click('.progressTools>summary')
        merge(security, backup, 576)
        security.click('#openLastLesson')
        security.wait_for_function('index===576 && L===lessons[576] && !panel.open')
        security.reload()
        security.wait_for_function('!!studio && index===576')
        for key in ['passed', 'marks']:
            assert set(security.evaluate('prefs.' + key)) == set(range(1, 578)) | {729, 768}
        print('Baseline 576-ID backup → expanded book, repeat, open last and reload OK')
    assert not errors, errors
    print('WebKit phone ↔ Chromium desktop, two imports each, clipboard fallback and validation OK')
    chrome.close()
    webkit.close()
