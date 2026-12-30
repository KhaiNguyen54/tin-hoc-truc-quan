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
        page.wait_for_function("!!studio && !!L && studio.canvas.width>1")
        ev = page.evaluate
        assert ev("!!studio.renderer") == gpu
        assert ev("prefs.marks") == [21] and ev("prefs.passed") == []
        assert ev("prefs.recent") == [None, None, None, None, 217, 68, None, None, None, None]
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
        if gpu:
            # Auto mode reduces draw cost after a GPU reset. A second reset
            # must reuse the original controls and must not stack overlays.
            page.wait_for_function("studio.status().losses===1 && studio.status().lightMode")
            ev("studio.nudge('ArrowRight');studio.zoom(1.2)")
            start = ev("[index,pos,values,studio.viewState()]")
            ev("window.ext=studio.renderer.getContext().getExtension('WEBGL_lose_context');ext.loseContext()")
            page.wait_for_function("studio.status().losses===2 && all('#graphic canvas').length===2")
            ev("ext.restoreContext()")
            page.wait_for_function("studio.status().webgl && all('#graphic canvas').length===1")
            assert ev("[index,pos,values,studio.viewState()]") == start
            assert ev("studio.renderer.info.memory.geometries<230")
        else:
            # A tab at the browser's canvas allocation limit can still use the
            # same text reader, variables and object actions as any other tab.
            low = browser.new_page(viewport={"width":320,"height":568}, has_touch=True, is_mobile=True)
            low.set_default_timeout(15000)
            low.on("pageerror", lambda err: errors.append(str(err)))
            low.add_init_script("HTMLCanvasElement.prototype.getContext=()=>null")
            low.goto(url+"#bai-571")
            low.wait_for_function("!!studio && index===571 && !!$('graphic').querySelector('.noDrawing')")
            low.click("#readScene")
            low.click("#readerNext")
            assert low.evaluate("pos===1 && $('readerSeek').value==='1'")
            low.click(".objectChoices button")
            assert low.evaluate("values.tokens!==5 && !!content.querySelector('.sceneStatus').textContent")
            low.close()
            # A successful context lookup can still be followed by a failed
            # buffer allocation. Simulate the failure and recovery separately.
            ev("""()=>{
              const proto=CanvasRenderingContext2D.prototype
              window.allocate=proto.createImageData
              proto.createImageData=()=>{throw new RangeError('out of memory')}
              studio.canvas.dispatchEvent(new Event('contextlost'))
              studio.tools.jump(1)
              studio.paint()
            }""")
            assert ev("pos===1 && all('#graphic .noDrawing').length===1")
            page.click("#readScene")
            page.click("#readerNext")
            assert ev("pos===2 && $('readerSeek').value==='2'")
            page.click("#close")
            ev("""()=>{
              CanvasRenderingContext2D.prototype.createImageData=allocate
              studio.canvas.dispatchEvent(new Event('contextrestored'))
            }""")
            assert ev("pos===2 && !all('#graphic .noDrawing').length")
            assert ev("""()=>{
              const c=studio.canvas
              return c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(n=>n)
            }""")
            # The software stand cache must preserve occlusion, including after
            # a camera change, viewport rotation and reuse of a sorting board.
            page.emulate_media(reduced_motion='reduce')
            for width,height in [(390,664),(664,390),(1366,768)]:
                page.set_viewport_size(dict(width=width,height=height))
                ev("""async()=>{
                  for(const id of [17,16,290,17]){
                    await go(id,false)
                    if(index!==id)throw Error('Wrong board')
                    const {canvas}=studio
                    studio.resize()
                    const read=()=>{
                      studio.paint()
                      return new Uint32Array(canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data.buffer)
                    }
                    for(const view of [null,[38,42,1.1,0,2,0],[-82,68,1.8,.5,1,.6]]){
                      studio.reset()
                      if(view)studio.restoreView(view)
                      studio.tools.jump(1)
                      studio.tools.jump(Math.floor(frames.length/2))
                      const cached=read()
                      studio.release()
                      studio.build()
                      studio.resize()
                      if(view)studio.restoreView(view)
                      const fresh=read()
                      if(!cached.some(Boolean)||cached.length!==fresh.length||cached.some((x,i)=>x!==fresh[i]))
                        throw Error('Changed pixels on '+id+' at '+innerWidth+' view '+view)
                    }
                  }
                }""")
            print("36 cached and fresh sorting views match pixel for pixel",flush=True)
            # Auto quality is chosen at startup. Exercise a real mobile layout
            # rather than resizing a studio created for a high-DPI desktop.
            phone = browser.new_page(viewport={"width":390, "height":664}, is_mobile=True,
                                     has_touch=True, device_scale_factor=2, reduced_motion='reduce')
            desktop = browser.new_page(viewport={"width":1366, "height":768}, reduced_motion='reduce')
            compare_steps = """async light=>{
              await document.fonts.ready
              const {canvas}=studio,ctx=canvas.getContext('2d')
              if(studio.status().lightMode!==light)throw Error('Wrong quality')
              if(!light&&(canvas.width*canvas.height<=270000||canvas.width*canvas.height>524288))
                throw Error('Desktop test must exercise the larger stand cache')
              let reused=0,checked=0,paints=0
              const put=ctx.putImageData
              ctx.putImageData=function(...args){paints++;return put.apply(this,args)}
              const read=()=>new Uint32Array(ctx.getImageData(0,0,canvas.width,canvas.height).data.buffer)
              const equal=(a,b)=>a.length===b.length&&a.every((v,j)=>v===b[j])
              for(const id of [17,16,289,290]){
                await go(id,false)
                studio.resize()
                for(let i=1;i<frames.length;i++){
                  paints=0
                  studio.tools.jump(i)
                  if(!paints)reused++
                  if($('instruction').textContent!==currentCode()[frames[i].line].trim())
                    throw Error('Stale instruction on '+id+' step '+i)
                  const actual=read()
                  studio.release()
                  studio.build()
                  studio.resize()
                  if(!equal(actual,read()))throw Error('Stale drawing on '+id+' step '+i)
                  checked++
                }
              }
              await go(17,false)
              studio.resize()
              const before=read()
              paints=0
              studio.tools.jump(1)
              if(paints||!equal(before,read()))throw Error('Unnecessary comparison redraw')
              studio.tools.set('a','9, 3, 7, 4, 2')
              if(!paints||equal(before,read()))throw Error('Stale drawing after input change')
              ctx.putImageData=put
              return {reused,checked}
            }"""
            for label, surface, light in [('Laptop', desktop, False), ('Mobile', phone, True)]:
                surface.on('pageerror', lambda exc: errors.append(str(exc)))
                surface.goto(url+"#bai-17")
                surface.wait_for_function("!!studio && !!L && studio.canvas.width>1")
                if not light:
                    surface.evaluate("prefs.quality='detail';studio.quality();studio.resize()")
                checks = surface.evaluate(compare_steps, light)
                assert checks['reused'] > 0 and checks['checked'] > 50, checks
                print(label, "sorting steps checked against fresh renders", checks, flush=True)
            # Jump past a swap and immediately compare the next pair. A
            # pending animation must never leave a stale intermediate image.
            desktop.emulate_media(reduced_motion='no-preference')
            desktop.evaluate("""()=>{
              studio.tools.set('a','5, 1, 4, 2, 8')
              studio.tools.jump(0)
              for(let i=1;i<=4;i++)studio.tools.jump(i)
            }""")
            desktop.wait_for_timeout(600)
            assert desktop.evaluate("""()=>{
              const image=()=>studio.canvas.toDataURL()
              const actual=image()
              studio.release();studio.build();studio.resize()
              return pos===4&&actual===image()
            }""")
            desktop.close()
            phone.emulate_media(reduced_motion='no-preference')
            for width in [320,390]:
                phone.set_viewport_size({"width":width,"height":664})
                phone.evaluate("""async()=>{
                  for(const id of [18,17]){
                    $('lab').scrollIntoView({behavior:'instant'})
                    if(scrollY<1)throw Error('Not at the model')
                    await go(id,false)
                    const [motion]=document.querySelector('.spread').getAnimations()
                    if(!motion||index!==id)throw Error('Skipped mobile turn')
                    motion.pause()
                    for(const fraction of [0,.25,.5,.75,1]){
                      motion.currentTime=motion.effect.getTiming().duration*fraction
                      if(document.documentElement.scrollWidth>innerWidth+1||scrollY>1)
                        throw Error('Page beyond viewport at '+fraction)
                    }
                    motion.finish()
                  }
                }""")
            phone.emulate_media(reduced_motion='reduce')
            phone.evaluate('go(18,false)')
            assert phone.evaluate("!document.querySelector('.spread').getAnimations().length")
            print('Mobile turns, scroll position and reduced motion OK',flush=True)
            phone.close()
        assert not errors, errors
        print("WebGL recovery passed" if gpu else "Software rendering passed",flush=True)
        browser.close()
