"""Check each room from a fresh public or disconnected file:// deep link.
BROWSER=webkit,firefox supported one at a time. ROOMS=toan,nlp for a subset.
"""
import os
import re
from playwright.sync_api import sync_playwright

url = os.getenv("BOOK_URL", "http://127.0.0.1:3000/")
offline = url.endswith(".html")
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


def menu_widths(p):
    # WebKit can propagate the selected option's text width beyond its
    # control. Rotating after the last sample misses the longer labels.
    issues = p.evaluate("""()=>{
        const room=$('workroom'),errors=[]
        const classes=document.body.classList,initial=classes.contains('large')
        for(const large of [false,true]){
            classes.toggle('large',large)
            for(const select of room.querySelectorAll('select')){
                const before=select.selectedIndex
                // Only exercise layout, leaving each room's data unchanged.
                for(let i=0;i<select.options.length;i++){
                    select.selectedIndex=i
                    if(room.scrollWidth>room.clientWidth+1){
                        errors.push([select.id,i+1,large,room.scrollWidth,room.clientWidth])
                    }
                }
                select.selectedIndex=before
            }
        }
        classes.toggle('large',initial)
        return errors
    }""")
    assert not issues, issues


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


def sql_room(p):
    def wait(state='result'):
        p.wait_for_selector('#sqlStatus[data-state="'+state+'"]')
        return p.locator('#sqlResults table').evaluate_all("""tables=>tables.map(t=>
            Array.from(t.tBodies[0].rows,r=>Array.from(r.cells,c=>c.textContent)))""")
    wait('ready')
    assert 'SQLite 3.' in p.inner_text('#sqlVersion')
    assert p.locator('#sqlSample option').count() == 15
    expected = [
        [[['An','Toán','8'],['An','Thuật toán','6'],['Bình','Toán','9'],['Chi','Thuật toán','7']]],
        [[['A','2','8.5']]],
        [[['An','2','2'],['Bình','1','1'],['Chi','1','1'],['Dũng','0','1']]],
        [[['An'],['Bình'],['Chi']]],
        [[['1']]],
        [[['An']]],
        [[['9','1','1'],['8','2','2'],['8','2','2'],['7','4','3'],['6','5','4']]],
        [[['A'],['B']]],
        None,
        [[['10']],[['8']]],
        [[['2']],[['4']]],
        [],
        [[['An'],['Bình'],['Chi']]],
        [[['5','4']]],
        [[['1','A','8'],['1','B','6'],['2','A','9'],['3','B','7'],['4','C','8']]],
    ]
    for i, example in enumerate(expected):
        p.select_option('#sqlSample', str(i))
        p.click('#execute')
        rows = wait('error' if i == 11 else 'result')
        if i == 8:
            assert len(rows) == 2 and 'mon_diem' in str(rows[1]), rows
        else:
            assert rows == example, (i, rows, example)
        if i == 11:
            assert 'FOREIGN KEY' in p.inner_text('#sqlStatus')
        fits(p)
    p.click('#execute')
    wait('error')
    assert 'UNIQUE' in p.inner_text('#sqlStatus')
    p.click('#newDatabase')
    wait('ready')
    p.click('#viewTables')
    assert list(map(len,wait())) == [4,3,4]
    p.fill('#statement', 'SELECT ten FROM absent')
    p.locator('#statement').press('Control+Enter')
    wait('error')
    p.fill('#statement', '')
    p.click('#execute')
    wait('error')
    p.fill('#statement', "SELECT NULL, '<h3>thử</h3>'; SELECT * FROM sinh_vien WHERE 0;")
    p.click('#execute')
    assert wait() == [[['NULL', '<h3>thử</h3>']],[]]
    assert p.locator('#sqlResults h3').count() == 0
    p.fill('#statement', 'WITH RECURSIVE seq(x) AS (VALUES(0) UNION ALL SELECT x+1 FROM seq WHERE x<99) SELECT x FROM seq;')
    p.click('#execute')
    assert len(wait()[0]) == 80
    assert 'một phần' in p.inner_text('#sqlStatus')
    p.fill('#statement', 'WITH RECURSIVE seq(x) AS (VALUES(0) UNION ALL SELECT x+1 FROM seq) SELECT max(x) FROM seq;')
    p.click('#execute')
    wait('running')
    p.click('#cancelQuery')
    wait('ready')
    if os.getenv("CHECK_TIMEOUT"):
        p.click('#execute')
        wait('error')
        assert '4 giây' in p.inner_text('#sqlStatus')
        p.click('#newDatabase')
        wait('ready')
    p.click('#viewTables')
    assert list(map(len,wait())) == [4,3,4]


def photo_room(p):
    import zlib
    from struct import pack

    def chunk(label, data):
        return pack('>I', len(data))+label+data+pack('>I', zlib.crc32(label+data))

    def upload(rgb):
        header = b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR', pack('>IIBBBBB', 8, 8, 8, 2, 0, 0, 0))
        raw = (b'\0'+bytes(rgb)*8)*8
        png = header+chunk(b'IDAT', zlib.compress(raw))+chunk(b'IEND', b'')
        p.set_input_files('#photoFile', dict(name='mau.png', mimeType='image/png', buffer=png))
        p.wait_for_function("rgb=>$('photoSource').width===8&&$('photoSource').getContext('2d').getImageData(0,0,1,1).data[0]===rgb", arg=rgb[0])
        frame()

    def frame():
        p.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")

    def pixel(x=0, y=0):
        return p.evaluate("([x,y])=>Array.from($('photoResult').getContext('2d').getImageData(x,y,1,1).data.slice(0,3))", [x,y])

    p.wait_for_selector('#photoResult')
    assert p.locator('#photoMode option').count() == 25
    p.locator('#wipe').press('Home')
    assert p.input_value('#wipe') == '0' and p.is_hidden('#photoLine')
    p.locator('#wipe').press('ArrowRight')
    assert p.input_value('#wipe') == '1'
    surface = p.locator('#photoSurface')
    surface.evaluate("el=>el.scrollIntoView({block:'center'})")
    frame()
    area = surface.bounding_box()
    x = lambda t: area['x']+area['width']*t
    y = lambda t: area['y']+area['height']*t
    if width < 750:
        p.touchscreen.tap(x(.25), y(.45))
        assert 23 <= int(p.input_value('#wipe')) <= 27
    p.mouse.move(x(.15), y(.5))
    p.mouse.down()
    p.mouse.move(x(.7), y(.5), steps=3)
    p.mouse.up()
    assert 68 <= int(p.input_value('#wipe')) <= 72
    assert 150 < area['width'] <= p.viewport_size['width']
    if offline and engine == 'webkit':
        # Playwright's WPE offline emulation also blocks local file reads in
        # FileReader, Blob.arrayBuffer and createImageBitmap. Keep the HTTP(S)
        # deny rule active, and assert below that no network request is made.
        p.context.set_offline(False)
    for mode, color, expected in [('gray',(0,36,12),23), ('cb',(97,97,94),127), ('cr',(0,159,159),49)]:
        upload(color)
        p.select_option('#photoMode',mode)
        frame()
        assert pixel() == [expected]*3, (mode,pixel())
    upload((145,145,145))
    p.select_option('#photoMode', 'dct')
    frame()
    assert pixel() == [146]*3
    p.locator('#filter0').press('ArrowRight')
    p.locator('#filter0').press('ArrowRight')
    frame()
    assert pixel() == [144]*3
    upload((255,0,0))
    for mode in p.locator('#photoMode option').evaluate_all('opts=>opts.map(o=>o.value)'):
        p.select_option('#photoMode',mode)
        frame()
        assert 'roomError' not in p.locator('#filterState').get_attribute('class'), mode
        fits(p)
    p.select_option('#photoMode','gray')
    frame()
    assert pixel() == [76]*3
    p.click('button[data-tool=select]')
    assert p.locator('button[data-tool=select]').get_attribute('aria-pressed') == 'true'
    assert not p.locator('#photoSurface').get_attribute('aria-pressed')
    surface.evaluate("el=>el.scrollIntoView({block:'center'})")
    frame()
    area = surface.bounding_box()
    p.mouse.move(x(.07),y(.07))
    p.mouse.down()
    p.mouse.move(x(.43),y(.43),steps=4)
    p.mouse.up()
    frame()
    assert '4 × 4' in p.inner_text('#regionText'), p.inner_text('#regionText')
    assert pixel() == [76]*3 and pixel(6,6) == [255,0,0]
    p.click('#histogram summary')
    p.wait_for_selector('#histTable table')
    assert p.evaluate("all('#histTable tbody td:nth-child(2)').reduce((n,e)=>n+Number(e.textContent),0)") == 16
    p.click('.photoRegion summary')
    for i,v in enumerate([1,1,1,1,1,1]):
        p.fill('#point'+str(i),str(v))
    p.click('#photoCoords button')
    frame()
    assert pixel() == [255,0,0] and pixel(1,1) == [76]*3
    p.click('#fullPhoto')
    p.select_option('#photoMode','contrast')
    p.locator('#filter0').press('End')
    frame()
    assert 'Mốc đen' in p.inner_text('#filterState')
    p.select_option('#photoMode','threshold')
    p.evaluate("""()=>{const r=$('filter0')
        for(let i=0;i<500;i++){r.value=i%256;r.dispatchEvent(new Event('input',{bubbles:true}))}}""")
    frame()
    assert pixel() == [0]*3
    p.set_input_files('#photoFile', dict(name='loi.png', mimeType='image/png', buffer=b'loi'))
    p.wait_for_selector('#fileNote.roomError')
    assert p.evaluate("$('photoSource').width===8") and pixel() == [0]*3
    p.click('#photoReset')
    frame()
    assert p.evaluate("$('photoSource').width===480&&$('photoMode').value==='gray'")
    if offline:
        p.context.set_offline(True)


checks = {'toan': math_room, 'nlp': nlp_room, 'cloud': cloud_room, 'an-toan': signature_room, 'sql': sql_room, 'anh': photo_room}


def run(browser, slug):
    errors, requests = [], []
    page = browser.new_page(viewport={'width': width, 'height': height},
                            reduced_motion='reduce', has_touch=width < 750,
                            is_mobile=width < 750 and engine != 'firefox')
    if offline:
        # WebKit's offline flag blocks even the initial file: navigation.
        # Deny every HTTP(S) request from the outset, then switch it off.
        def only_document(route):
            if route.request.resource_type == 'document' and route.request.url.split('#')[0] == url:
                return route.continue_()
            return route.abort()
        page.context.route(re.compile(r'^https?://'), only_document)
        if url.startswith('file:') and engine != 'webkit':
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
        if w == 320:
            menu_widths(page)
    assert not errors, errors
    if offline:
        assert not any(u.startswith(('http:', 'https:')) and u.split('#')[0] != url for u in requests), requests
    else:
        assert not any('/three-' in u or '/ai-lab-' in u for u in requests), requests
        assert sum('/room-' in u for u in requests) == 1, requests
        assert any('.wasm' in u for u in requests) == (slug == 'sql'), requests
    page.keyboard.press('Escape')
    page.wait_for_function("s=>!visit&&!$('workroom').open&&panel.open&&location.hash==='#chuyen-de-'+s", arg=slug)
    assert not errors, errors
    page.context.close()
    print(engine, 'file' if url.startswith('file:') else 'HTML' if offline else 'web', width, slug, 'OK', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        kind = getattr(pw, engine)
        args = dict(executable_path='/usr/bin/chromium', args=['--no-sandbox', '--disable-webgl']) if engine == 'chromium' else dict(executable_path=kind.executable_path)
        with kind.launch(**args) as browser:
            for name in os.getenv("ROOMS", ','.join(checks)).split(','):
                run(browser, name)
