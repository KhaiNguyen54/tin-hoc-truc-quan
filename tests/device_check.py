"""Try the optional field test, including cancellation and the JSON download."""
import hashlib
import json
import math
import os
import re
from pathlib import Path
from statistics import median
from playwright.sync_api import sync_playwright

engine = os.getenv('BROWSER','chromium')
url = os.getenv('PROBE_URL',Path('Do-do-muot.html').resolve().as_uri())
book = Path(os.getenv('PROBE_BOOK','Mo-phong.html'))
digest = hashlib.sha256(book.read_bytes()).hexdigest()
axe = os.getenv('AXE_PATH')
errors, requests = [], []


def only_document(route):
    req = route.request
    if not requests and req.resource_type=='document' and req.url.split('#')[0]==url:
        requests.append(req.url)
        route.continue_()
    else:
        errors.append('unexpected request '+req.url[:100])
        route.abort()


def validate_report(page,mode):
    page.wait_for_selector('#deviceResults:visible')
    assert page.inner_text('#deviceNote') == ''
    assert page.evaluate("""()=>{
        const dialog=document.getElementById('deviceReport')
        return dialog.scrollWidth<=dialog.clientWidth+1 &&
          document.documentElement.scrollWidth<=innerWidth+1
    }""")
    with page.expect_download() as event:
        page.click('#deviceSave')
    download=event.value
    kind='tu-chay' if mode=='automatic' else 'tu-bam'
    assert download.suggested_filename==f'bai-17-{digest[:10]}-{kind}.json'
    assert page.inner_text('#deviceEdition').endswith(digest[:10])
    data=json.loads(download.path().read_text())
    assert data['bookSHA256']==digest and data['mode']==mode
    assert data['summary']['peak']==max((t[1] for r in data['readings'] for t in r['tasks'] or []),default=None)
    assert data['viewport'][:2]==[390,664] and data['opening']['ready']>0
    assert set(data)=={'bookSHA256','mode','viewport','renderer','reducedMotion','units','opening','summary','readings'}
    unsupported=data['opening']['tasks'] is None
    if unsupported:
        assert page.inner_text('#openPeak')==page.inner_text('#stepPeak')=='Chưa hỗ trợ'
    readings=data['readings']
    page.click('#deviceBreakdown summary')
    rows=page.locator('#deviceBreakdown tbody tr')
    assert rows.count()==len(readings)
    for i,record in enumerate(readings):
        fields=('median','p95') if mode=='automatic' else ('handler','twoFrames')
        numbers=[float(s.replace(',','.')) for s in rows.nth(i).locator('td').all_inner_texts()]
        assert numbers==[record[field] for field in fields]
    assert page.evaluate("$('deviceReport').scrollWidth<=$('deviceReport').clientWidth+1")
    page.click('#deviceBreakdown summary')
    for record in readings:
        assert record['start']<record['end'] and (record['tasks'] is None)==unsupported
        assert all(record['start']<=start<=record['end'] and duration>=50
                   for start,duration in record['tasks'] or [])
    summary=data['summary']
    if mode=='manual':
        assert [r['step'] for r in readings]==list(range(1,9))
        assert all(0<=r['handler']<=r['twoFrames'] for r in readings)
        for key in ('handler','twoFrames'):
            assert abs(summary[key]-median(r[key] for r in readings))<.1
    else:
        assert len(readings)==3
        for record in readings:
            values=sorted(record['intervals'])
            assert record['steps']==8 and len(values)>=8 and min(values)>=0
            assert abs(record['median']-median(values))<.11
            assert record['p95']==values[math.ceil(len(values)*.95)-1]
        for key in ('median','p95'):
            assert summary[key]==median(r[key] for r in readings)
    return data


def check_comparison(browser,manual,automatic):
    """Replay the two real downloads, then exercise the comparison boundaries."""
    page=browser.new_page(viewport={'width':320,'height':568})
    page.on('pageerror',lambda e: errors.append(str(e)))
    def block_requests(route):
        errors.append('unexpected request '+route.request.url[:100])
        route.abort()

    # Playwright's offline mode also blocks local File.text() in WebKit.
    # Block and report any HTTP(S) requests even when reading a local file.
    page.route(re.compile(r'^https?://'),block_requests)
    doc=Path('Doi-chieu-do-muot.html')
    if engine=='chromium':
        page.set_content(doc.read_text())
    else:
        page.goto(doc.resolve().as_uri())
    if engine!='webkit':
        page.context.set_offline(True)
    page.set_default_timeout(20000)
    if axe:
        page.add_script_tag(path=axe)

    def select(field,data):
        raw=data if isinstance(data,bytes) else json.dumps(data).encode()
        page.locator('#'+field).set_input_files(dict(name='bai-17.json',mimeType='application/json',buffer=raw))
        page.wait_for_selector('#status:not(:has-text("Đang đọc"))')
        return page.inner_text('#status')

    def result(count):
        assert page.is_visible('#results'),page.inner_text('main')
        assert page.locator('#totals tr').count()==5
        assert page.locator('#breakdown tr').count()==count
        page.click('summary')
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if axe:
            violations=page.evaluate("""async()=>(await axe.run(document,{
                runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},
                resultTypes:['violations']})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])""")
            assert not violations,violations

    def other(data):
        # A new book identifier allows replay without inventing another measurement.
        digest=data['bookSHA256']
        return dict(data,bookSHA256=('0' if digest[0]!='0' else '1')+digest[1:])

    assert 'bản sau' in select('before',manual)
    assert 'cùng một lượt' in select('after',manual)
    assert 'Khác cách đo' in select('after',automatic)
    assert page.is_hidden('#results')
    select('after',other(manual))
    result(8)
    assert 'Đến khung thứ hai' in page.inner_text('#totals')
    assert '0,0'==page.locator('#totals tr').first.locator('td').last.inner_text()
    assert 'đánh dấu' in select('after',b'{bad')
    assert page.is_hidden('#results') and not page.locator('#totals tr').count()
    assert 'đánh dấu' in select('after',Path('docs/trai-nghiem/so-do.json').read_bytes())
    assert 'báo cáo web' in page.inner_text('#afterInfo')
    assert 'đánh dấu' in select('after',dict(manual,readings=manual['readings'][:-1]))
    assert 'đánh dấu' in select('after',dict(manual,bookSHA256='<b>invalid</b>'))
    assert 'màn hình' in select('after',dict(manual,viewport=[320,568,1]))
    assert 'đồ họa' in select('after',dict(manual,renderer=dict(manual['renderer'],webgl=not manual['renderer']['webgl'])))
    assert 'giảm chuyển động' in select('after',dict(manual,reducedMotion=not manual['reducedMotion']))
    assert page.is_hidden('#results')
    select('before',automatic)
    select('after',other(automatic))
    result(3)
    assert 'p95 khung hình' in page.inner_text('#totals')

    # Force support, no entries and lack of browser support independently of engine.
    def sample(data,p95,tasks):
        runs=[dict(r,intervals=[p95]*8,median=p95,p95=p95,tasks=tasks) for r in data['readings']]
        return dict(data,readings=runs,summary={'p95':p95,'median':p95,'peak':None},
                    opening=dict(data['opening'],tasks=tasks))
    before=sample(automatic,50,None)
    after=sample(other(automatic),49.9,[])
    after['opening']['tasks']=[[0,200]]
    select('before',before)
    select('after',after)
    result(3)
    assert 'đạt mục tiêu' in page.inner_text('#finding') and 'Chưa ghi nhận' in page.inner_text('#finding')
    assert page.locator('#totals tr').first.locator('td').all_inner_texts()==['50,0','49,9','-0,1']
    assert page.locator('#totals tr').nth(2).locator('td').all_inner_texts()==['Chưa hỗ trợ','Không ghi nhận','—']
    page.click('#swap')
    page.wait_for_selector('#totals tr:first-child td:last-child:has-text("+0,1")')
    assert 'chưa đạt mục tiêu' in page.inner_text('#finding')
    assert 'chưa hỗ trợ' in page.inner_text('#finding')
    # After swapping, the original first input is the new version.
    newer=sample(automatic,50,[])
    newer['opening']['tasks']=[[0,201]]
    select('before',newer)
    assert 'có tác vụ trên 200' in page.inner_text('#finding')
    page.click('#clear')
    assert page.is_hidden('#results') and page.evaluate("document.activeElement.id==='before'")
    assert page.evaluate("[...document.querySelectorAll('input')].every(i=>!i.files.length)")
    page.close()
    print(engine,'JSON comparison OK')


with sync_playwright() as p:
    opts=dict(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-webgl']) if engine=='chromium' else {}
    with getattr(p,engine).launch(**opts) as browser:
        page=browser.new_page(viewport={'width':390,'height':664},is_mobile=engine!='firefox',
                              has_touch=True, reduced_motion='reduce')
        page.set_default_timeout(35000)
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.route(re.compile(r'^https?://'),only_document)
        page.add_init_script("""{
          window.storageCalls=[]
          for(const method of ['getItem','setItem','removeItem','clear']){
            const original=Storage.prototype[method]
            Storage.prototype[method]=function(...args){
              storageCalls.push(method)
              return original.apply(this,args)
            }
          }
        }""")
        page.goto(url)
        page.wait_for_selector('#deviceReport[open]')
        assert page.inner_text('#deviceNote')==''
        if engine!='webkit' or not url.startswith('file:'):
            page.context.set_offline(True)
        if axe:
            page.add_script_tag(path=axe)

        def check_dialog():
            assert page.evaluate("document.activeElement===$('deviceTitle')")
            assert page.evaluate("$('deviceReport').scrollWidth<=$('deviceReport').clientWidth+1")
            if axe:
                issues=page.evaluate("""async()=>(await axe.run(document,{
                 runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},
                 resultTypes:['violations']})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])""")
                assert not issues, issues

        check_dialog()
        page.tap('#autoCheck')
        page.wait_for_selector('#counter:not([aria-label^="Bước 0 /"])')
        page.tap('#challenge')
        page.wait_for_selector('#deviceReport[open]')
        assert 'Đã dừng đo' in page.inner_text('#deviceNote')
        assert not page.is_visible('#deviceResults')
        page.tap('#tapCheck')
        page.wait_for_selector('#deviceReport', state='hidden')
        page.keyboard.press('Escape')
        page.wait_for_selector('#deviceReport[open]')
        assert 'Đã dừng đo' in page.inner_text('#deviceNote')
        page.tap('#tapCheck')
        page.wait_for_selector('#deviceReport', state='hidden')
        page.set_viewport_size({'width':320,'height':568})
        page.wait_for_selector('#deviceReport[open] #deviceNote:has-text("Chiều rộng")')
        check_dialog()
        page.set_viewport_size({'width':390,'height':664})
        page.tap('#tapCheck')
        page.wait_for_selector('#deviceReport', state='hidden')
        page.wait_for_selector('#counter[aria-label^="Bước 0 /"]')
        for step in range(1,9):
            page.tap('#next')
            page.wait_for_selector(f'#counter[aria-label^="Bước {step} /"]')
            page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))))')
        check_dialog()
        manual=validate_report(page,'manual')
        page.tap('#autoCheck')
        page.wait_for_selector('#deviceReport', state='hidden')
        page.wait_for_selector('#deviceReport[open]', timeout=90000)
        check_dialog()
        automatic=validate_report(page,'automatic')
        assert automatic['opening']==manual['opening']
        assert page.evaluate('storageCalls')==[]
        check_comparison(browser,manual,automatic)
        assert not errors and len(requests)==int(not url.startswith('file:')),(errors,requests)
        print(engine,browser.version,'single document, isolated storage, cancel, resize, 8 taps, 3 × 8 steps, JSON OK',
              'axe OK' if axe else '')
