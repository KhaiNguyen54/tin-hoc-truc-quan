"""Exercise rapid navigation, bad stored settings, redraws and WebGL recovery."""
import os
from playwright.sync_api import sync_playwright

url = os.environ.get("BOOK_URL", "http://127.0.0.1:3000/")
with sync_playwright() as pw:
    for gpu in [False, True]:
        browser = pw.chromium.launch(
            executable_path="/usr/bin/chromium",
            args=["--no-sandbox", "--enable-unsafe-swiftshader" if gpu else "--disable-webgl"]
        )
        page = browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.set_default_timeout(15000)
        page.add_init_script("""
            localStorage.setItem('tinhoc3d.v1',JSON.stringify({
              marks:[21,21,9999,false,"4"], passed:{}, voice:"bad", large:0,
              recent:[21,550,9999,null,21,68,"31"], last:9999
            }))
        """)
        page.goto(url + "#bai-217")
        ev = page.evaluate
        assert ev("!!studio.renderer") == gpu
        assert ev("prefs.marks") == [21] and ev("prefs.passed") == []
        assert ev("prefs.recent") == [None, None, None, None, 217, 68, None]
        assert ev("prefs.last") == 217
        assert not ev("prefs.voice")
        assert ev("""()=>{
            for (const i of [218,217,219,217]) go(i)
            const ids=all('[id]').map(el=>el.id)
            return new Set(ids).size===ids.length && all('.turn').length===1
        }""")
        ev("$('zoom').click()")
        assert ev("$('lab').parentNode===big")
        assert ev("studio.canvas.width*studio.canvas.height") <= (2500000 if gpu else 760000)
        ev("location.hash='#bai-228'")
        page.wait_for_function("index===228&&!big.open&&$('lab').parentNode.matches('.spread')")
        ev("for(let i=0;i<3;i++)$('zoom').click()")
        page.wait_for_timeout(80)
        assert ev("big.open&&big.contains(studio.canvas)")
        ev("$('zoom').click()")
        assert ev("""async()=>{
            const sim=L.sim
            let calls=0
            L.sim=p=>{calls++;return sim(p)}
            const input=$('params').querySelector('input')
            for(let n=0;n<=100;n+=5){
                input.value=n
                input.dispatchEvent(new Event('input',{bubbles:true}))
            }
            await new Promise(requestAnimationFrame)
            L.sim=sim
            return calls===1 && values.prob===100
        }""")
        ev("$('play').click()")
        assert ev("run")
        ev("go(217)")
        assert ev("!run && pos===0")
        if gpu:
            ev("""()=>{
              window.ext=studio.renderer.getContext().getExtension('WEBGL_lose_context')
              studio.canvas.addEventListener('webglcontextrestored',()=>window.restored=true,{once:true})
              $('play').click()
              ext.loseContext()
            }""")
            page.wait_for_function("!run&&studio.renderer.getContext().isContextLost()")
            page.wait_for_function("all('#graphic canvas').length===2")
            ev("go(558)")
            page.wait_for_function("index===558 && !run")
            ev("$('next').click()")
            assert ev("""()=>{
              const backup=$('graphic').lastElementChild
              const data=backup.getContext('2d').getImageData(0,0,backup.width,backup.height)
              return pos===1 && data.data.some(c=>c>0) &&
                  backup.style.pointerEvents==='none' && studio.canvas.style.opacity==='0'
            }""")
            before = ev("pos")
            ev("ext.restoreContext()")
            page.wait_for_function("""window.restored && !studio.renderer.getContext().isContextLost()
                && studio.renderer.info.render.calls>0 && all('#graphic canvas').length===1
                && studio.canvas.style.opacity===''""")
            assert ev("pos") == before
            ev("$('next').click()")
            assert ev("pos") == before+1
        else:
            assert ev("""()=>{
              const fn=CanvasRenderingContext2D.prototype.createImageData
              let allocated=0
              CanvasRenderingContext2D.prototype.createImageData=function(...args){
                allocated++;return fn.apply(this,args)
              }
              for(let n=0;n<6;n++)studio.paint()
              CanvasRenderingContext2D.prototype.createImageData=fn
              return allocated===0
            }""")
        page.set_viewport_size({"width":360,"height":740})
        assert ev("""()=>{
            for (const id of [218,221,230,231]) go(id)
            return !document.querySelector('.turn') && document.querySelector('.spread').getAnimations().length<=1
        }""")
        page.emulate_media(reduced_motion="reduce")
        ev("go(205)")
        assert ev("!document.querySelector('.turn')&&studio.canvas.isConnected")
        assert not errors, errors
        print("WebGL recovery passed" if gpu else "Software rendering passed",flush=True)
        browser.close()
