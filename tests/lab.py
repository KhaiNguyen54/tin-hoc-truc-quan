"""Exercise the real lab viewer, keyboard, pointer, local saves and error recovery.
Run after serving public. No inference model is downloaded by these tests.
"""
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

url = os.environ.get("BOOK_URL", "http://127.0.0.1:3000/")
offline = url.endswith(".html")


def check(browser, gpu):
    page = browser.new_page(viewport={"width": 1366, "height": 790},
                            has_touch=True, reduced_motion="reduce")
    page.set_default_timeout(18000)
    errors, requests = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda request: requests.append(request.url))
    ev, click, wait = page.evaluate, page.click, page.wait_for_function
    get = lambda name: page.locator('#al' + name)
    value = lambda name: get(name).inner_text()

    def run(query):
        get("Query").fill(query)
        click("#alSubmit")

    def move_to(name):
        ev("id=>location.hash='phong-ai/'+id", name)
        wait("id=>location.hash.endsWith('/'+id)&&$('alSurface').firstChild&&document.title.startsWith($('alTitle').textContent)", arg=name)
        page.wait_for_timeout(100)

    def project(key, y=.12):
        return ev("""([id,y])=>{
          const g=studio.objects.find(o=>o.userData.id===id||o.userData.name===id)
          if(!g)throw Error(id+' not found')
          const p=g.localToWorld(new THREE.Vector3(0,y,0)).project(studio.camera)
          const b=studio.canvas.getBoundingClientRect()
          return [b.left+(p.x+1)*b.width/2,b.top+(1-p.y)*b.height/2]
         }""", [key, y])

    def drag(pt, delta):
        x, y = pt
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x + delta[0], y + delta[1], steps=5)
        page.mouse.up()
        page.wait_for_timeout(70)

    page.goto(url + "#bai-17")
    page.wait_for_selector('#graphic canvas', state="attached")
    assert bool(ev("!!studio.renderer")) == gpu
    assert not any("ai-lab-" in r for r in requests)
    ev("window.originalCanvas=studio.canvas")
    click(".labLink")
    page.wait_for_selector("#alSurface canvas")
    assert "A*" in value("Title") and ev("studio.canvas===originalCanvas")
    assert len([r for r in requests if "ai-lab-" in r]) == int(not offline)
    assert "0 / " in value("Count")
    click("#alNext")
    assert "1 / " in value("Count")
    click("#alBack")
    click("#alRun")
    wait("$('alRun').textContent==='Dừng'")
    click("#alRun")
    click("#alStart")
    base = ev("studio.camera.position.toArray()")
    box = get("Surface").bounding_box()
    drag([box["x"]+18, box["y"]+25], [48, 22])
    assert ev("studio.camera.position.toArray()") != base
    click("#alHome")
    page.locator("#alSurface canvas").press("ArrowRight")
    assert ev("studio.camera.position.toArray()") != base
    click("#alHome")
    initial_width = ev("studio.camera.right")
    click("#alPlus")
    wait("w=>studio.camera.right<w", arg=initial_width)
    click("#alHome")
    click("#alExpand")
    assert ev("$('alRight').classList.contains('alWide')")
    page.keyboard.press("Escape")
    assert not ev("$('alRight').classList.contains('alWide')")
    map_before = ev("$('alTitle').innerText")
    page.mouse.click(*project("cell4", .14))
    click('[data-tab=data]')
    assert get("Field0").input_value().splitlines()[0] == "...##...."
    click("#alSample")
    assert value("Title") == map_before
    run("Dijkstra 6 đỉnh từ A đến F")
    assert value("Title") == "Dijkstra"
    old = project("vertex1", .4)
    drag(old, [38, 14])
    assert abs(project("vertex1", .4)[0]-old[0]) > 25
    click("#alHome")
    page.mouse.click(*project("Đổi trọng số A–B", .06))
    get("Weight").fill("9")
    get("Weight").press("Enter")
    click('[data-tab=data]')
    assert "A B 9" in get("Field3").input_value()
    click("#alConfig")
    assert '"algorithm": "dijkstra"' in get("Editor").input_value()
    click("#alExecute")
    run('{"algorithm":"bellman-ford","nodes":3,"edges":[["A","B",1],["B","C",-1]]}')
    click("#alEnd")
    assert "chi phí 0" in value("Message")
    page.mouse.click(*project("Đổi trọng số B → C", .06))
    assert get("Weight").get_attribute("min") == "-99"
    get("Weight").fill("-4")
    get("Weight").press("Enter")
    click("#alEnd")
    assert "chi phí -3" in value("Message")
    page.mouse.click(*project("vertex2", .5))
    get("Neighbor").select_option("1")
    get("Weight").fill("1")
    get("Weight").press("Enter")
    click("#alEnd")
    assert "−∞" in value("Message")
    run('{"algorithm":"kahn","nodes":3,"edges":[[1,2],[2,3],[3,1]]}')
    click("#alEnd")
    assert "chu trình" in value("Message")
    run('{"algorithm":"__proto__"}')
    assert value("ModalError")
    click("#alClose")
    run("Pancake Sort [6,2,8,3,5]")
    assert "Pancake" in value("Title")
    drag(project("roda:6:0", .95), [80, 0])
    click('[data-tab=data]')
    assert get('Field0').input_value() == "2, 6, 8, 3, 5", get('Field0').input_value()
    click('[data-tab=learn]')
    page.mouse.click(*project("roda:6:0", 1))
    get("ValueInput").fill("10")
    get("ValueInput").press("Enter")
    click("#alEnd")
    assert "[2, 3, 5, 8, 10]" in value("Message")
    click("#alStart")
    get("Source").locator("button:not([disabled])").nth(3).click()
    assert int(get("Seek").input_value()) > 0
    get("Seek").press("ArrowRight")
    page.wait_for_timeout(110)
    click("#alWhy")
    assert value("Answer")
    click("[data-ask=cost]")
    assert "O(" in value("Answer")
    get("AskInput").fill("Biến a")
    click('#alReply')
    assert '[' in value("Answer")
    click("[data-tab=learn]")
    click("#alTheory")
    click("#alSeeAll")
    page.locator("[data-step]").nth(1).click()
    click("#alQuiz")
    for b in page.locator("[data-choice]").all():
        b.click()
        if "Đúng" in value("Feedback"):
            break
    assert "Đúng" in value("Feedback")
    click("#alJumpAnswer")
    click("#alSave")
    step = get('Seek').input_value()
    get("SaveName").fill('Test <img src=x onerror=alert(1)>')
    get("SaveName").press("Enter")
    run("so sánh AdamW với Adam")
    page.wait_for_selector("#alTwin canvas")
    click("#alTwinRun")
    click("#alTwinEnd")
    assert "1,513" in value("PairMsg0") and "2,303" in value("PairMsg1")
    get("Other").select_option("gd")
    click("#alTwinNext")
    click("#alSolo1")
    assert value("Title") == "Gradient Descent" and ev("studio.canvas===originalCanvas")
    click("#alSaved")
    assert not ev("!!$('alContent').querySelector('img')")
    click("[data-run]")
    assert get("Seek").input_value() == step
    assert "Pancake" in value("Title")
    click("#alSaved")
    click("[data-delete]")
    click("[data-delete]")
    assert get('SaveNow').is_visible()
    click('#alClose')
    run("Mô phỏng một thuật toán mới do sinh viên đặt tên Xyz123")
    assert get("Generate").is_visible()
    click("#alPaste")
    get("Editor").fill("import os")
    click("#alExecute")
    assert "Dòng 1" in value("ModalError")
    get("Editor").fill("while True:\n    pass")
    click("#alExecute")
    assert "1.200" in value("ModalError")
    get("Editor").fill('# <img onerror=alert(1)>\na = [3, 4, 5, 8]\nprint(sum(x**2 for x in a if x%2 != 0))')
    click("#alExecute")
    click("#alEnd")
    click('#alInspect')
    assert '34' in value('Content')
    click('#alPrevState')
    click('#alNextState')
    click('#alClose')
    click('#alWhy')
    get("AskInput").fill("Giải thích cách tính với các số 3 và 5")
    click("#alReply")
    assert "9 + 25 = 34" in value("Answer")
    assert "34" in value("Message") and not ev("!!$('aiScreen').querySelector('img')")
    click('[data-tab=data]')
    get('Field0').fill("[2, 3, 5, 7]")
    click('#alInputForm [type=submit]')
    click('#alEnd')
    assert "83" in value("Message")
    run('a = [[1,2], [-4,5]]\na[0][1] += 9\nprint(a)')
    click('#alExecute')
    click('#alEnd')
    assert "[1, 11]" in value("Message")
    click("#alByAI")
    get("Format").select_option("story")
    click("#alPaste")
    click("#alSampleCode")
    click("#alExecute")
    assert "Kahn" in value("Title")
    click('#alEnd')
    assert "A, B, C, D" in value("Message")
    click('#alEdit')
    assert "nodes" in get('Editor').input_value()
    click('#alClose')
    click('#alAll')
    ids = ev("all('#alMatches [data-id]').map(b=>b.dataset.id)")
    assert len(ids) >= 60
    get("Filter").fill('K-Medoids')
    click('#alMatches [data-id=kmedoids]')
    drag(project("pt0", .12), [40, -2])
    click('[data-tab=data]')
    assert get("Field0").input_value().startswith('2 1'), get("Field0").input_value()
    click("#alBook")
    page.wait_for_selector("#graphic canvas", state="attached")
    assert ev("index===17&&studio.canvas===originalCanvas&&!labOpened")
    assert not errors, errors
    print("Viewer OK", "WebGL" if gpu else "software", flush=True)
    if not gpu:
        click('#menu')
        page.locator('#content input[type=search]').fill('Pancake Sort [3, 1, 2]')
        page.locator('#content .lessons .tocBtn').first.click()
        page.wait_for_selector("#alSurface canvas")
        assert 'Pancake' in value('Title')
        click('#alEnd')
        assert "[1, 2, 3]" in value("Message")
        for width, height in [(320, 720), (390, 844), (760, 960), (1024, 768)]:
            page.set_viewport_size(dict(width=width, height=height))
            click('#alCompare')
            click('#alTwinNext')
            assert ev("$('alDialog').scrollWidth <= $('alDialog').clientWidth+1"), width
            click('#alClose')
            assert ev('document.body.scrollWidth <= innerWidth+1'), width
            assert ev('studio.canvas.height > 0')
        page.set_viewport_size(dict(width=360, height=780))
        for name in ids:
            move_to(name)
            get('End').evaluate('b=>b.click()')
            assert ev("!$('alDialog').open&&$('alEnd').disabled&&$('alSurface').firstChild===originalCanvas"), name
            assert ev("document.body.scrollWidth<=innerWidth+1"), name
            assert ev("!!$('alSource').querySelector('[aria-current=true]')"), name
            assert not errors, (name, errors)
        print(len(ids), "deep links and phone layouts OK", flush=True)
    assert not [r for r in requests if urlsplit(r).netloc not in ('', urlsplit(url).netloc)], requests
    assert not errors, errors
    page.close()


def check_recovery(browser):
    """Deliberately break a lazy import, then test a mocked browser model.
    The offline program editor must still work if AI support or storage fails.
    """
    pg = browser.new_page(reduced_motion="reduce")
    pg.set_default_timeout(12000)
    errors = []
    pg.on("pageerror", lambda error: errors.append(str(error)))
    if not offline:
        pg.route("**/ai-lab-*.js", lambda route: route.abort(), times=1)
    pg.add_init_script("""{
        const model={
          availability:async()=> 'available',
          create:async()=>({
            clone:async()=>({
              prompt:async q=>{
                window.calls=(window.calls||0)+1
                if(q.includes('Chờ hủy'))return new Promise(resolve=>window.finishAI=resolve)
                if(q.includes('Pick the best algorithm'))return '{"algorithm":"dijkstra","n":2}'
                if(q.includes('Fix this'))return 'a = [2, 5]\\nprint(sum(a))'
                if(q.includes('JSON object'))return JSON.stringify({
                  title:'Thẻ', steps:[{text:'Đầu',values:['b','a']},{text:'Cuối',values:['a','b']}]})
                return 'import os'
              },destroy(){}
            }),
            destroy(){window.modelClosed=true}
          })
        }
        Object.defineProperty(globalThis,'LanguageModel',{value:model,configurable:true})
    }""")
    pg.goto(url + "#phong-ai/avl")
    c = pg.click
    if not offline:
        pg.wait_for_selector("#panel[open] .primary")
        c("#panel .primary")
    pg.wait_for_selector("#alSurface canvas")
    assert "AVL" in pg.title()
    pg.fill("#alQuery", "Hãy cộng 2 và 5 bằng một thuật toán tùy chỉnh")
    c("#alSubmit")
    c("#alGenerate")
    c("[data-model=native]")
    pg.wait_for_selector("#alRepair")
    assert "Dòng 1" in pg.inner_text("#alModalError")
    c("#alRepair")
    pg.wait_for_selector("#alDraft")
    assert '7' in pg.inner_text("#alDraft")
    c("#alExecute")
    c("#alEnd")
    assert "7" in pg.inner_text("#alMessage")
    c("#alByAI")
    pg.fill("#alRequest", "Đổi thẻ b và a")
    pg.select_option("#alFormat","story")
    c("#alGenerate")
    pg.wait_for_selector("#alDraft")
    c("#alExecute")
    assert pg.inner_text('#alTitle') == "Thẻ"
    c("#alByAI")
    query = "Tìm đường ngắn nhất trên đồ thị 5 đỉnh từ B đến E"
    pg.fill("#alRequest", query)
    pg.select_option("#alFormat", "plan")
    c("#alGenerate")
    pg.wait_for_selector("#alDraft")
    assert '"n": 5' in pg.input_value("#alEditor")
    c("#alExecute")
    c("#alEnd")
    assert "B → C → E" in pg.inner_text('#alMessage')
    c("#alByAI")
    pg.fill("#alRequest", "Chờ hủy")
    pg.select_option("#alFormat", "python")
    c("#alGenerate")
    pg.wait_for_function("typeof finishAI==='function'")
    c("#alAbort")
    pg.evaluate("finishAI('print(0)')")
    pg.wait_for_selector('#alFormat')
    assert not pg.query_selector('#alEditor')
    c("#alClose")
    c("#alBook")
    pg.wait_for_function('!!window.modelClosed && !labOpened')
    pg.goto(url + "#phong-ai")
    pg.reload()
    pg.wait_for_selector("#alQuery")
    pg.fill("#alQuery",query)
    c("#alSubmit")
    pg.wait_for_selector("#alReuse")
    assert not pg.evaluate("window.calls")
    c("#alClose")
    pg.fill("#alQuery",query.replace('5', '6'))
    c("#alSubmit")
    pg.wait_for_selector("#alGenerate")
    c("#alClose")
    c("#alModel")
    c("#alRemember")
    assert not pg.evaluate("localStorage.getItem('tin-hoc.lab.drafts.v1')")
    c("#alClose")
    pg.fill("#alQuery",query)
    c("#alSubmit")
    pg.wait_for_selector("#alGenerate")
    c("#alClose")
    if not offline and pg.evaluate("!crossOriginIsolated && navigator.hardwareConcurrency>2 && !!navigator.serviceWorker"):
        c("#alNext")
        step=pg.input_value("#alSeek")
        c("#alModel")
        c("#alAdvanced summary")
        c("#alMulti")
        pg.wait_for_url("**/cpu/#**")
        pg.wait_for_selector("#alModels button")
        assert pg.evaluate("crossOriginIsolated && typeof SharedArrayBuffer==='function'")
        assert pg.input_value("#alDevice")=="cpu"
        assert pg.input_value("#alSeek")==step
        c("#alClose")
        c("#alBook")
        pg.wait_for_function("!labOpened && !!L")
        pg.goto(url+"#phong-ai")
        pg.wait_for_selector("#alQuery")
        assert pg.evaluate("!crossOriginIsolated && !navigator.serviceWorker.controller")
    assert not errors, errors
    pg.close()
    print("Recovery, simulated AI draft and local review OK", flush=True)


with sync_playwright() as pw:
    for use_gpu in (False, True):
        app = pw.chromium.launch(executable_path='/usr/bin/chromium', args=[
            '--no-sandbox', '--enable-unsafe-swiftshader' if use_gpu else '--disable-webgl'])
        if not use_gpu:
            check_recovery(app)
        check(app, use_gpu)
        app.close()
