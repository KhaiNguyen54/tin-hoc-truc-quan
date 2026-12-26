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
    assert not errors, errors
    page.close()
    print("Touch, pinch, pan, cancel, rotate, drag, tap, landscape", "GPU" if gpu else "CPU", flush=True)


with sync_playwright() as pw:
    for gpu in (False, True):
        browser = pw.chromium.launch(executable_path="/usr/bin/chromium", args=[
            "--no-sandbox", "--enable-unsafe-swiftshader" if gpu else "--disable-webgl"])
        exercise(browser, gpu)
        browser.close()
