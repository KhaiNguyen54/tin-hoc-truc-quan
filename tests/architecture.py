"""Browser checks for both editions. BOOK_URL can point to the portable HTML."""
import os
from playwright.sync_api import sync_playwright

url = os.environ.get("BOOK_URL", "http://127.0.0.1:3000/")
standalone = url.endswith(".html")


def check(browser, gpu):
    page = browser.new_page(viewport={"width": 1366 if gpu else 360, "height": 768 if gpu else 740},
                            reduced_motion="reduce")
    page.set_default_timeout(18000)
    ev, click, wait = page.evaluate, page.click, page.wait_for_function
    errors, requests = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda req: requests.append(req.url))
    page.goto(url + "#kien-truc-may-tinh-nhap-mon")
    page.wait_for_selector(".routeItem")
    assert ev("!!studio.renderer") == gpu
    assert ev("index===428 && courses[0].length===100 && archGroups.length===21")
    assert ev("all('.routeItem').length===7 && $('prev').disabled")
    if not standalone:
        assert ev("!!lessons[1].sim && !lessons[3].sim && !lessons[6].sim")
        assert len([r for r in requests if "arch-" in r and r.endswith(".js")]) == 1
        assert not any("ai-lab-" in r for r in requests)
    page.locator(".routeItem").first.click()
    click('#lesson .term:text-is("CPU")')
    assert page.locator(".lexicon dt").all_text_contents() == ["CPU"]
    page.fill(".lexicon input", "thanh ghi")
    assert "thanh ghi" in page.locator(".lexicon dt").all_text_contents()
    click("#close")
    for target in [1, 446, 2, 3, 4, 5]:
        ev("$('choices').children[L.quiz[2]].click()")
        click(".continueNet")
        wait(f"index==={target}")
    ev("$('choices').children[L.quiz[2]].click()")
    click(".continueNet")
    assert "7 / 7" in page.inner_text(".routeCount")
    click(".fullCourse")
    assert ev("all('.lessons h4').length===21 && all('.lessons .tocBtn').length===100")
    page.fill(".search", "giai thua")
    page.locator(".lessons button").first.click()
    wait("index===472")

    def goto(i):
        ev("i=>go(i)", i)
        assert ev("index") == i

    def compare(i, rows, select, trace=False):
        goto(i)
        click("#counter" if trace else "#more")
        click(".osBench summary")
        page.wait_for_selector(".osBench button")
        assert ev("panel.scrollWidth <= panel.clientWidth+1")
        actual = ev("all('.osBench button').map(b=>all('.opMeter',b).map(n=>n.textContent))")
        assert actual == rows, (i, actual)
        page.locator(".osBench button").nth(select).click()
        wait("!panel.open && pos===frames.length-1")

    def point(key, y):
        page.locator("#graphic").scroll_into_view_if_needed()
        return ev("""([key,y])=>{
          const obj=studio.objects.find(o=>o.userData.id===key||o.userData.name===key)
          const v=obj.localToWorld(new THREE.Vector3(0,y,0)).project(studio.camera)
          const r=studio.canvas.getBoundingClientRect()
          return [r.x+(1+v.x)*r.width/2,r.y+(1-v.y)*r.height/2]
        }""", [key, y])

    def drag(x, y, dx):
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x+dx, y, steps=5)
        page.mouse.up()

    # Exercise a long function, stack restoration and manual stepping in the editor.
    ev("studio.tools.jump(20)")
    assert ev("frames[pos].state.regs[2]") == 976
    ev("studio.tools.jump(frames.length-1)")
    assert ev("frames[pos].state.regs[10]===6 && frames[pos].state.regs[2]===1024")
    click("#editRV")
    assert page.locator(".rvCells:not(.memory) span").count() == 32
    assert ev("panel.scrollWidth<=panel.clientWidth+1")
    invalid = ["add x32, x0, x1", "foo x7", "bne x1,x2,noLabel", "li x5,2048", "j 2"]
    for text in invalid:
        page.fill("#rvSource", text)
        click("#rvRun")
        assert ev("panel.open && $('rvError').textContent.includes('Dòng 1') && pos===38")
    page.fill("#rvSource", "li t0, 4\nli t1, 0\nloop:\nadd t1,t1,t0\naddi t0,t0,-1\nbne t0,x0,loop\nsw t1,0(zero)")
    click("#rvRun")
    ev("studio.tools.jump(frames.length-1)")
    assert ev("values.source && frames[pos].state.mem[0]===10 && pos===15")
    click("#editRV")
    status = page.inner_text(".rvStatus")
    assert "0x114" in status and "PC sau bước 0x118" in status
    assert "00 00 00 00 → 0A 00 00 00" in status
    assert "LW = 10" in page.inner_text(".memory .changed")
    click("#close")
    click("#counter")
    assert "sw t1" in page.locator(".trace").last.inner_text()
    page.locator(".trace").nth(3).click()
    assert ev("pos===3 && $('code').querySelector('.lit').textContent.includes('add t1')")
    click('#code button[data-line="2"]')
    assert ev("pos===6 && frames[pos].state.regs[6]===7")
    click("#editRV")
    assert "x6 (t1) 4 → 7" in page.inner_text(".rvStatus")
    click("#close")
    click("#zoom")
    line = page.locator('#labCode button[data-line="2"]')
    for key, expected in [("Enter", 9), ("Space", 12), ("Enter", 3)]:
        line.press(key)
        assert ev("pos") == expected
        assert ev("!run && document.activeElement.closest('.lit')")
    click("#zoom")
    click("#editRV")
    page.fill("#rvSource", "again: j again")
    click("#rvRun")
    ev("studio.tools.jump(10000)")
    assert ev("pos===192 && frames[pos].state.stopReason.includes('giới hạn')")
    click("#preset")
    assert ev("!values.source && pos===0 && frames.length===39")

    compare(36, [["9", "1"], ["12", "4"]], 1)
    assert ev("values.bypass===1 && pos===12")
    compare(37, [["0", "8"], ["6", "2"], ["6", "2"]], 1, True)
    assert ev("values.way===1 && frames[pos].state.hits===6")
    compare(512, [["2", "62"], ["8", "122"], ["8", "122"]], 2)
    assert ev("frames[pos].state.sum===36 && frames[pos].state.stride===64")
    assert "addi x5, x5, 64" in page.inner_text("#code")
    goto(508)
    page.select_option('[name="plain"]', "1")
    assert "sw t0" in page.inner_text("#code")
    page.select_option('[name="plain"]', "0")
    assert "sc.w" in page.inner_text("#code")
    goto(517)
    page.select_option('[name="layout"]', "1")
    assert "đặt b" in page.inner_text("#code .lit")

    # Test real ray casting, rotation, zoom and a draggable control on each renderer.
    goto(1)
    page.mouse.click(*point("v0", .55))
    assert ev("values.v") == 12
    drag(*point("dial", .1), 60)
    assert ev("values.v") > 12
    before = ev("studio.camera.position.toArray()")
    rect = page.locator("#graphic canvas").bounding_box()
    drag(rect["x"]+55, rect["y"]+12, 54)
    wait("v=>studio.camera.position.x!==v", arg=before[0])
    width = ev("studio.camera.right")
    click("#plus")
    wait("w=>studio.camera.right<w", arg=width)
    click("#homeView")
    click("#zoom")
    assert ev("big.open && big.contains(studio.canvas)")
    click("#zoom")

    if not gpu:
        checked = ev("""async ()=>{
          let labs=0,tables=0
          const check=(ok,area)=>{if(!ok)throw Error(index+' : '+area)}
          for(const id of courses[0]){
           await go(id)
           const wide=()=>panel.scrollWidth>panel.clientWidth+1
           $('more').click()
           const tabs=all('.readingbar button')
           for(const tab of tabs){tab.click();check(!wide(),tab.textContent)}
           tabs[0].click()
           const bench=content.querySelector('.osBench')
           if(bench){
            bench.open=true
            await new Promise(done=>bench.addEventListener('toggle',done,{once:true}))
            await Promise.resolve()
            check(bench.querySelector('button')&&!wide(),'comparison table')
            tables++
           }
           content.querySelector('.netTrial button').click()
           const [key,v]=L.trial
           check(values[key]===v && pos===0 && !panel.open,'trial')
           $('counter').click()
           check(content.querySelector('.compare')&&!wide(),'comparison')
           all('.trace').at(-1).click()
           check(pos===frames.length-1 && document.body.scrollWidth<=innerWidth,'last')
           if(L.edit){
            $('editRV').click()
            check(!wide() && $('rvSource').value===frames[0].program.source,'editor')
            panel.close()
            labs++
           }
           check(studio.objects.some(o=>o.userData.drop),'drag target')
          }
          return [labs,tables]
        }""")
        assert checked == [21, 21], checked
        assert ev("!lessons[6].sim && !lessons[403].sim") or standalone
        for old, target in [(1, 1), (6, 36), (7, 37), (8, 6), (427, 178)]:
            page.goto(url + "#lesson-" + str(old))
            wait(f"index==={target}")
        page.goto(url + "#bai-428")
        wait("index===428")
        click("#forward")
        wait("index===1")
        click("#prev")
        wait("index===428")
    assert not errors, errors
    print("Architecture passed", "WebGL" if gpu else "software / mobile", flush=True)
    page.close()


with sync_playwright() as pw:
    for gpu in (False, True):
        browser = pw.chromium.launch(executable_path="/usr/bin/chromium",
            args=["--no-sandbox", "--enable-unsafe-swiftshader" if gpu else "--disable-webgl"])
        check(browser, gpu)
        browser.close()
