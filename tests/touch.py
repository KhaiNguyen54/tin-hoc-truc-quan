"""Drive real touch events through Chromium's input and Three.js ray casting."""
import os
from playwright.sync_api import sync_playwright

url = os.environ.get("BOOK_URL", "http://127.0.0.1:3000/")
lessons = [521, 528, 535, 542, 552, 559, 568]


def exercise(browser, gpu):
    page = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True,
                            is_mobile=True, device_scale_factor=3, reduced_motion="reduce")
    cdp = page.context.new_cdp_session(page)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_default_timeout(12000)
    page.goto(url + "#bai-521")
    page.wait_for_function("index===521&&!!studio")
    ev, wait = page.evaluate, page.wait_for_function
    assert ev("!!studio.renderer") == gpu

    def touch(event, *points):
        cdp.send("Input.dispatchTouchEvent", {
            "type": "touch" + event,
            "touchPoints": [{"id": i, "x": p[0], "y": p[1]} for i, p in enumerate(points)]
        })

    def knob():
        return ev("""()=>{
          const d=studio.objects.find(o=>o.userData.id==='dial')
          const v=d.localToWorld(new THREE.Vector3(0,.2,0)).project(studio.camera)
          const box=studio.canvas.getBoundingClientRect()
          return [box.x+(1+v.x)*box.width/2,box.y+(1-v.y)*box.height/2]
        }""")

    for lesson in lessons:
        ev("id=>go(id)", lesson)
        assert ev("index") == lesson
        ev("studio.canvas.scrollIntoView({block:'center',behavior:'instant'})")
        rect = page.locator("#graphic canvas").first.bounding_box()
        x, y, w, h = [rect[key] for key in ("x", "y", "width", "height")]
        mid_x, mid_y = x + w / 2, y + h / 2
        before, width, values = ev("[studio.camera.position.x,studio.camera.right,values]")
        touch("Start", knob())
        touch("Cancel")
        assert ev("values") == values, lesson
        # A second finger cancels a pending tap, then moves and zooms the camera.
        touch("Start", (mid_x - 35, mid_y), (mid_x + 35, mid_y))
        touch("Move", (mid_x - 45, mid_y + 12), (mid_x + 90, mid_y + 12))
        touch("End")
        wait("w=>studio.camera.right<w*.75", arg=width)
        assert abs(ev("studio.camera.position.x") - before) > .01
        assert ev("values") == values, lesson
        ev("studio.reset()")
        touch("Start", (x + 18, y + 12))
        touch("Move", (x + 80, y + 15))
        touch("End")
        wait("x=>Math.abs(studio.camera.position.x-x)>1", arg=before)
        ev("studio.reset()")
        kx, ky = knob()
        # Switching apps can hide a tab before the OS sends pointerup.
        touch("Start", (kx, ky))
        touch("Move", (kx + .18 * w, ky))
        ev("""window.dispatchEvent(new Event('pagehide'))
              window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))""")
        touch("End")
        assert ev("values") == values and ev("pos===0 && !run"), (lesson, "pagehide")
        assert abs(ev("studio.camera.position.x") - before) < .01
        assert abs(knob()[0] - kx) < .5, (lesson, "revert drag")
        touch("Start", (kx, ky))
        touch("Move", (kx + (-.32 if kx > mid_x + 20 else .32) * w, ky))
        touch("End")
        assert ev("values") != values, (lesson, "drag")
        after = ev("values")
        page.touchscreen.tap(*knob())
        assert ev("values") != after, (lesson, "tap")
        assert ev("index") == lesson
        assert ev("studio.canvas.width*studio.canvas.height") <= (1250000 if gpu else 420000)
        assert ev("document.body.scrollWidth===innerWidth")
    page.tap("#zoom")
    wait("big.open")
    for width, height in [(320, 640), (360, 740), (390, 844), (560, 760), (768, 1024), (844, 390)]:
        page.set_viewport_size({"width": width, "height": height})
        wait("big.scrollWidth<=big.clientWidth+1")
        assert ev("""()=>{
          const controls=all('#cam button')
          return controls.every(btn=>{
            const r=btn.getBoundingClientRect()
            return btn.scrollWidth<=btn.clientWidth+2 && controls.every(other=>{
              if(other===btn)return true
              const o=other.getBoundingClientRect()
              return r.bottom<=o.top||o.bottom<=r.top||r.right<=o.left||o.right<=r.left
            })
          })
        }"""), (width, "camera controls")
        page.tap("#homeView")
    wait("big.scrollWidth<=big.clientWidth+1")
    page.tap("#zoom")
    wait("!big.open && $('lab').parentElement.matches('.spread')")
    assert ev("index") == lessons[-1]
    # Pinch at an off-centre point in the KV board, then interrupt an actual
    # object drag by rotating the viewport or backgrounding the app.
    ev("go(571)")
    wait("index===571")
    page.set_viewport_size({"width": 390, "height": 844})
    ev("studio.tools.set({tokens:7,mode:2});studio.tools.jump(2)")
    page.tap('#zoom')
    wait("big.open && studio.canvas.clientWidth>300")
    rect = page.locator("#graphic canvas").first.bounding_box()
    x, y, w, h = [rect[key] for key in ("x", "y", "width", "height")]
    px, py = x + w * .68, y + h * .39
    width = ev("studio.camera.right")
    original = ev("studio.canvas.width")
    ev("window.anchor=new THREE.Vector3(.36,.22,0).unproject(studio.camera)")
    touch("Start", (px - 38, py), (px + 38, py))
    touch("Move", (px - 50, py), (px + 50, py))
    wait("w=>studio.camera.right<w*.85", arg=width)
    assert ev("studio.canvas.width") < original
    touch("End")
    wait("w=>studio.canvas.width===w", arg=original)
    dx, dy, _ = ev("anchor.clone().project(studio.camera).toArray()")
    assert abs(dx - .36) < .016 and abs(dy - .22) < .016, (dx, dy)
    view = ev('studio.viewState()')
    kx, ky = knob()
    assert x <= kx <= x+w and y <= ky <= y+h
    touch('Start', (kx, ky))
    touch('Move', (kx - 60, ky))
    page.set_viewport_size({"width": 844, "height": 390})
    wait("studio.canvas.clientWidth>400")
    ev("window.dispatchEvent(new Event('pagehide'))")
    ev("window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))")
    touch('End')
    assert ev("values.tokens===7 && values.mode===2 && pos===2 && big.open")
    assert ev("studio.viewState()") == view
    kx, ky = knob()
    touch('Start', (kx, ky))
    touch('Move', (kx - 70, ky))
    ev("window.dispatchEvent(new Event('pagehide'))")
    ev("window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))")
    touch('End')
    assert ev("studio.viewState()") == view and ev("values.tokens===7&&pos===2")
    page.reload()
    wait("!!studio && index===571")
    assert ev("studio.viewState()") == view and ev("values.tokens===7&&pos===2")
    page.tap("#homeView")
    assert ev("studio.viewState()===undefined")
    page.tap('#prefs')
    page.check('#scrollScene')
    page.tap('#close')
    page.set_viewport_size({"width": 390, "height": 844})
    ev("studio.canvas.scrollIntoView({block:'center',behavior:'instant'})")
    kx, ky = knob()
    touch('Start', (kx, ky))
    touch('Move', (kx - 90, ky))
    touch('End')
    assert ev("values.tokens===7 && studio.viewState()===undefined")
    page.touchscreen.tap(*knob())
    assert ev('values.tokens!==7')
    assert not errors, errors
    page.close()
    print("Touch, pinch, pan, cancel, rotate, drag, tap, landscape", "GPU" if gpu else "CPU", flush=True)


with sync_playwright() as pw:
    for gpu in (False, True):
        browser = pw.chromium.launch(executable_path="/usr/bin/chromium", args=[
            "--no-sandbox", "--enable-unsafe-swiftshader" if gpu else "--disable-webgl"])
        exercise(browser, gpu)
        browser.close()
