"""Check each room from a fresh public or disconnected file:// deep link.
BROWSER=webkit,firefox supported one at a time. ROOMS=toan,nlp for a subset.
"""
import os
import re
from playwright.sync_api import sync_playwright

url = os.getenv("BOOK_URL", "http://127.0.0.1:3000/")
offline = url.startswith("file:")
engine = os.getenv("BROWSER", "chromium")
width = int(os.getenv('WIDTH', '360'))
height = int(os.getenv('HEIGHT', '740'))


def fits(p):
    info = p.evaluate("""()=>{const d=$('workroom'),h=$('exitRoom').getBoundingClientRect()
        return {width:d.clientWidth,scroll:d.scrollWidth,display:d.open,
                x:h.x+h.width,y:h.y+h.height,title:$('roomTitle').textContent}}""")
    assert info['display'] and info['scroll'] <= info['width'] + 1, info
    assert 0 < info['x'] <= p.viewport_size['width'] + 1, info
    assert 0 < info['y'] <= p.viewport_size['height'] + 1, info


def math_room(p):
    p.wait_for_selector('#mathChart')
    switch = lambda n: p.select_option('#experiment', str(n))
    answer = lambda: p.inner_text('#mathAnswer')
    assert 'Sai' in answer()
    p.select_option('#mathField1', '1')
    assert 'Đúng' in answer()
    for n in range(6):
        switch(n)
        assert p.inner_text('#mathWork') and p.text_content('#mathDescription')
        assert p.locator('#mathChart').get_attribute('aria-label')
        fits(p)
    assert '68,2689%' in answer(), answer()
    p.click('[data-preset="1"]')
    assert '95,45%' in answer()
    p.click('[data-preset="2"]')
    assert '0%' in answer()
    p.locator('#mathField0').press("End")
    assert 'lớn hơn' in answer()
    switch(1)
    assert '(3; 0)' in answer()
    p.click('[data-preset="1"]')
    assert 'Thiếu hướng' in answer()
    switch(2)
    assert '(−1; 2)' in answer()
    p.click('[data-preset="1"]')
    assert '(3; 0)' in answer() and 'Hạng 1' in p.inner_text('#mathWork')
    switch(3)
    p.click('[data-preset="1"]')
    assert 'góc = 2' in answer()
    switch(4)
    p.click('[data-preset="2"]')
    assert 'Hàm tăng' in p.inner_text('#mathWork')
    assert not p.evaluate("!!L||!!studio")


def nlp_room(p):
    p.wait_for_selector('#query')
    scores = lambda: p.locator('[data-rank]').all_inner_texts()
    before = scores()
    assert p.inner_text('.wordTiles >> nth=0') == 'học_máy' and len(before) == 3
    p.fill('#dictionary', 'máy tính, tin học')
    assert scores() != before and 'học_máy' not in p.inner_text('#textResult')
    p.fill('#query', '')
    assert all(x == 'Không xác định' for x in scores())
    p.fill('#query', 'từvắng')
    assert 'Véc-tơ bằng 0' in p.inner_text('#textStatus')
    p.fill('#documents', '')
    assert 'ít nhất' in p.inner_text('#textStatus')
    p.fill('#documents', '\n'.join(['bài']*13))
    assert 'tối đa 12' in p.inner_text('#textStatus')
    p.fill('#documents', 'THỬ\n<h3>văn bản</h3>\n'+'x'*500)
    assert p.locator('#textResult h3').count() == 2
    fits(p)
    p.click('#resetText')
    p.click('[data-task="compare"]')
    assert p.inner_text('#rouge') == '0,75'
    assert p.inner_text('#wer') == '25%'
    assert p.inner_text('#bleu') == '0,5'
    p.click('#omit')
    assert p.inner_text('#wer') == '25%' and 'Thiếu' in p.inner_text('#textResult')
    p.click('#same')
    assert p.inner_text('#wer') == '0%' and p.inner_text('#bleu') == '1'
    p.fill('#candidate', '')
    assert p.inner_text('#wer') == '100%' and p.inner_text('#bleu') == 'Không xác định'
    p.fill('#reference', '')
    assert p.inner_text('#rouge') == p.inner_text('#wer') == 'Không xác định'
    p.fill('#candidate', 'a '*201)
    assert 'vượt 200' in p.inner_text('#textStatus')
    p.click('#resetText')
    fits(p)


def cloud_room(p):
    p.wait_for_selector('#writeNode')
    status = lambda: p.locator('#clientReply').get_attribute('data-status')
    versions = lambda: p.locator('.nodeValue').all_text_contents()
    for mask in range(8):
        p.click('#resetCluster')
        for i in range(3):
            if mask & (1 << i):
                p.locator('[data-node]').nth(i).press('Space')
        p.click('#writeNode')
        online = 3 - mask.bit_count()
        assert status() == ('refused' if not online else 'wait' if online < 2 else 'written')
        assert versions().count('v1') == (2 if online >= 2 else 0)
        p.click('#readNode')
        assert status() == ('refused' if not online else 'wait' if online < 2 else 'read')
        fits(p)
    for fault in ('before', 'after'):
        p.click('#resetCluster')
        p.select_option('#loss', fault)
        p.click('#writeNode')
        assert status() == 'timeout'
        assert versions().count('v1') == (2 if fault == 'after' else 0)
        p.click('#retryNode')
        assert status() == ('cached' if fault == 'after' else 'written')
        assert versions() == ['v1', 'v1', 'v0']
        p.click('#undoCluster')
        assert status() == 'timeout'
        p.click('#redoCluster')
        assert versions() == ['v1', 'v1', 'v0']
    p.select_option('#readCount', '1')
    p.select_option('#firstNode', '2')
    p.click('#readNode')
    assert 'bản cũ' in p.inner_text('#clientReply')
    p.click('#syncNodes')
    assert versions() == ['v1'] * 3
    p.click('[data-node="1"]')
    p.select_option('#writeCount', '3')
    p.click('#writeNode')
    assert status() == 'wait' and versions() == ['v1'] * 3
    p.click('[data-node="1"]')
    p.click('#retryNode')
    assert versions() == ['v2'] * 3
    assert p.locator('.roomLesson').last.get_attribute('href') == '#chuyen-de-cloud/bai-691'


def signature_room(p):
    wait = lambda status: p.wait_for_selector('#verification[data-result="'+status+'"]')
    wait('ready')
    sample = p.input_value('#message')
    p.click('#signMessage')
    wait('signed')
    assert len(p.inner_text('#signatureHex')) == 128
    p.click('#verifyMessage')
    wait('valid')
    assert 'Chưa đủ căn cứ' in p.inner_text('#verification')
    p.check('#trusted')
    wait('trusted')
    p.fill('#message', sample + '!')
    p.click('#verifyMessage')
    wait('invalid')
    p.click('#sampleMessage')
    p.select_option('#checkKey', '1')
    assert not p.is_checked('#trusted')
    p.click('#verifyMessage')
    wait('invalid')
    p.select_option('#checkKey', '0')
    p.click('#verifyMessage')
    wait('valid')
    fits(p)
    p.click('#sealDemo')
    p.click('#seal')
    wait('sealed')
    old = p.inner_text('#sealedHex')
    p.click('#seal')
    p.wait_for_function("s=>$('sealedHex').textContent!==s", arg=old)
    p.fill('#message', 'Đổi nội dung sau khi mã hóa')
    p.click('#unseal')
    wait('opened')
    assert sample in p.inner_text('#verification')
    p.fill('#message', '')
    p.click('#seal')
    wait('sealed')
    assert len(p.inner_text('#sealedHex')) == 32
    p.click('#unseal')
    wait('opened')
    p.click('#resetKeys')
    wait('ready')
    assert p.is_disabled('#unseal')
    p.click('#signDemo')
    assert p.is_disabled('#verifyMessage')
    fits(p)


checks = {'toan': math_room, 'nlp': nlp_room, 'cloud': cloud_room, 'an-toan': signature_room}


def run(browser, slug):
    errors, requests = [], []
    page = browser.new_page(viewport={'width': width, 'height': height},
                            reduced_motion='reduce', has_touch=width < 750,
                            is_mobile=width < 750 and engine != 'firefox')
    if offline:
        # WebKit's offline flag blocks even the initial file: navigation.
        # Deny every HTTP(S) request from the outset, then switch it off.
        page.context.route(re.compile(r'^https?://'), lambda route: route.abort())
        if engine != 'webkit':
            page.context.set_offline(True)
    page.set_default_timeout(12000)
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('request', lambda req: requests.append(req.url))
    page.goto(url + '#phong-' + slug)
    if offline:
        page.context.set_offline(True)
    page.wait_for_selector('#workroom[open]')
    page.evaluate('document.fonts.ready')
    assert page.evaluate("document.activeElement===$('exitRoom')")
    checks[slug](page)
    assert not page.evaluate("!!L||!!studio")
    for w, h in [(320, 568), (390, 844), (480, 320), (1366, 768), (width, height)]:
        page.set_viewport_size(dict(width=w, height=h))
        page.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
        fits(page)
    assert not errors, errors
    if offline:
        assert not any(u.startswith(('http:', 'https:')) for u in requests), requests
    else:
        assert not any('/three-' in u or '/ai-lab-' in u for u in requests), requests
        assert sum('/room-' in u for u in requests) == 1, requests
        assert any('.wasm' in u for u in requests) == (slug == 'sql'), requests
    page.keyboard.press('Escape')
    page.wait_for_function("s=>!visit&&!$('workroom').open&&panel.open&&location.hash==='#chuyen-de-'+s", arg=slug)
    assert not errors, errors
    page.context.close()
    print(engine, 'file' if offline else 'web', width, slug, 'OK', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        kind = getattr(pw, engine)
        args = dict(executable_path='/usr/bin/chromium', args=['--no-sandbox', '--disable-webgl']) if engine == 'chromium' else dict(executable_path=kind.executable_path)
        with kind.launch(**args) as browser:
            for name in os.getenv("ROOMS", ','.join(checks)).split(','):
                run(browser, name)
