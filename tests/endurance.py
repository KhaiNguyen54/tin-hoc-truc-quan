"""Optional long run on the static site. This limits V8 old space, not phone RAM."""
import argparse
import json
import os
import time
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--minutes", type=float, default=15)
parser.add_argument("--interval", type=float, default=1.25, help="Minimum seconds on each lesson")
parser.add_argument("--cpu", action="store_true")
parser.add_argument("--desktop", action="store_true", help="Exercise laptop-size boards at native scale")
parser.add_argument("--light", action="store_true", help="Request lightweight graphics")
parser.add_argument("--mixed", action="store_true", help="Include the six tracks and both drawing surfaces")
args = parser.parse_args()
url = os.environ.get("BOOK_URL", "http://127.0.0.1:3000/")
# One heavier board and one recent workshop per subject.
lessons = [468, 387, 353, 245, 219, 65, 150, 527, 534, 541, 546, 558, 567, 571]
if args.mixed:
    lessons += [16, 17, 290, 577, 597, 605, 607, 637, 648, 673, 679, 685, 691, 738, 729, 753, 151]

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium", args=[
        "--no-sandbox", "--js-flags=--max-old-space-size=128",
        "--disable-webgl" if args.cpu else "--enable-unsafe-swiftshader"])
    sizes = ((1366, 768), (1440, 900)) if args.desktop else ((390, 844), (844, 390))
    page = browser.new_page(is_mobile=not args.desktop, has_touch=not args.desktop,
                            device_scale_factor=1 if args.desktop else 3,
                            viewport={"width": sizes[0][0], "height": sizes[0][1]},
                            reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_default_timeout(20000)
    if args.light:
        page.add_init_script("""localStorage.setItem('tinhoc3d.v1',JSON.stringify({quality:'light'}))""")
    page.goto(url + "#bai-571")
    page.wait_for_function("!!studio && !!L")
    ev = page.evaluate
    assert ev("!!studio.renderer") != args.cpu
    client = page.context.new_cdp_session(page)
    ev("document.fonts.ready")
    ev("""window.originalCanvas=studio.canvas
          window.flatCanvas=null
          window.dropped=0
          studio.canvas.addEventListener('webglcontextlost',()=>window.dropped++)""")
    start = time.monotonic()
    cycles = visits = 0
    while True:
        w, h = sizes[cycles % len(sizes)]
        page.set_viewport_size(dict(width=w, height=h))
        for lesson in lessons:
            began = time.monotonic()
            ok = ev("""async id=>{
                await go(id)
                if(index!==id || panel.open)throw Error("bad load "+id)
                $('zoom').click()
                studio.tools.jump(Math.floor(frames.length/2))
                if(L.flat){
                    flatCanvas??=studio.canvas
                    studio.canvas.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}))
                }else studio.zoom(1.35)
                await new Promise(requestAnimationFrame)
                const visible=el=>{
                    const r=el.getBoundingClientRect()
                    return r.top>=-1&&r.bottom<=innerHeight+1&&r.width>0&&r.left>=-1&&r.right<=innerWidth+1
                }
                if(![studio.canvas,$('playback'),$('readScene'),$('zoom')].every(visible))
                    throw Error('viewport '+id+' '+innerWidth)
                studio.reset()
                $('zoom').click()
                $('readScene').click()
                if(!panel.open || !$('readerSeek'))throw Error("no reader "+id)
                $('readerNext').click()
                if(+$('readerSeek').value!==pos)throw Error("step mismatch "+id)
                panel.close()
                if(!L.flat)studio.nudge('ArrowLeft')
                const view=JSON.stringify(studio.viewState())
                const saved=JSON.stringify(values),step=pos
                $('challenge').click()
                all('.reviewAnswers button',content)[L.review.answer].click()
                content.querySelector('.reviewLaunch').click()
                if(pos!==L.review.step||$('reviewWalk').hidden)throw Error('exercise '+id)
                $('reviewWalk').querySelector('.reviewPart').click()
                await new Promise(requestAnimationFrame)
                if(!L.flat)studio.zoom(1.5)
                $('reviewWalk').querySelector('.walkRestore').click()
                if(JSON.stringify(studio.viewState())!==view)throw Error('camera '+id)
                if(!$('reviewWalk').hidden||pos!==step||JSON.stringify(values)!==saved)
                    throw Error('return from exercise '+id)
                studio.tools.jump(frames.length-1)
                return index===id && !big.open && (L.flat?flatCanvas:originalCanvas)===studio.canvas &&
                    studio.canvas.isConnected && pos===frames.length-1 &&
                    !!$('code').querySelector('.lit') && all('#graphic canvas').length===1 &&
                    !dropped && !studio.renderer?.getContext()?.isContextLost()
            }""", lesson)
            assert ok and not errors, (lesson, errors)
            visits += 1
            page.wait_for_timeout(max(0, args.interval - (time.monotonic()-began)) * 1000)
        cycles += 1
        # Sample at the same step, after a complete cycle through all subjects.
        client.send("HeapProfiler.collectGarbage")
        heap = client.send("Runtime.getHeapUsage")
        dom = client.send("Memory.getDOMCounters")
        print(json.dumps({
            "seconds": round(time.monotonic()-start, 1), "visits": visits, "cycles": cycles,
            "heapMiB": round(heap["usedSize"]/1048576, 2),
            "backingMiB": round(heap.get("backingStorageSize", 0)/1048576, 2),
            "nodes": dom["nodes"], "listeners": dom["jsEventListeners"],
            "width": w, "light": ev("studio.status().lightMode"),
            "lost": ev("dropped"), "errors": errors, "gl": ev("studio.renderer?.info.memory")
        }), flush=True)
        if time.monotonic()-start >= 60*args.minutes:
            break
    assert not errors and ev("dropped") == 0
    browser.close()
