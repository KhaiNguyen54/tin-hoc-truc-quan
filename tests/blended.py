"""Exercise one live WebGL context across 3D, Canvas, the AI lab and URL changes."""
import os
from playwright.sync_api import sync_playwright

url = os.getenv("BOOK_URL", "http://127.0.0.1:3000/")


def recovered_offscreen(page):
    ev, wait = page.evaluate, page.wait_for_function
    ev("""async()=>{
      await go(691)
      window.lossExt=studio.renderer.getContext().getExtension('WEBGL_lose_context')
      window.restored=false
      studio.canvas.addEventListener('webglcontextrestored',()=>window.restored=true,{once:true})
      lossExt.loseContext()
    }""")
    wait("all('#graphic canvas').length===2")
    ev("""async()=>{
      await go(673)
      studio.tools.set({x:1024})
      studio.tools.jump(2)
      lossExt.restoreContext()
    }""")
    wait('window.restored')
    ev('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
    assert ev("""L.flat&&index===673&&studio.canvas.isConnected&&!spatialStudio.canvas.isConnected&&
        values.x===1024&&pos===2&&$('graphic').firstChild===studio.canvas"""), "3D took over a 2D lesson"
    ev("go(691)")
    wait("index===691&&studio.renderer.info.render.calls>0")
    assert ev("studio.status().webgl&&studio.status().losses===1")


def transition_loop(page, gpu):
    ev = page.evaluate
    ids = [673,151,577,597,589,607,616,648,625,679,681,691,675,729,
           738,468,753,387,710,353,705,245,663,65,750,150,673]
    ev("""()=>{
      window.seenCanvases=new Set()
      window.errors3d=0
      spatialStudio.canvas.addEventListener('webglcontextlost',()=>errors3d++)
    }""")
    client = page.context.new_cdp_session(page)
    counters = []
    for cycle in range(3):
        for i in range(0, len(ids), 3):
            ev("""async ids=>{
              for(const id of ids){
               await go(id,false)
               if(index!==id||panel.open||!studio.canvas.isConnected)throw Error('visit '+id)
               seenCanvases.add(studio.canvas)
               if(seenCanvases.size>2)throw Error('extra canvas')
               if(!!L.flat!==(studio===diagramStudio))throw Error('surface '+id)
               const other=L.flat?spatialStudio:diagramStudio
               if(other.canvas.isConnected||other.canvas.width>1||other.canvas.height>1)
                throw Error('unreleased surface '+id)
               if(L.flat&&spatialStudio.scene.children.some(o=>o.isInstancedMesh))throw Error('batch retained')
               studio.tools.jump(1)
               if(!L.flat)studio.nudge('ArrowLeft')
               $('readScene').click()
               if(!panel.open||!$('readerSeek'))throw Error('reader '+id)
               if(!content.querySelector('.objectChoices button'))throw Error('choices '+id)
               $('readerNext').click()
               if(pos!==2||Number($('readerSeek').value)!==pos)throw Error('step '+id)
               panel.close()
               await new Promise(requestAnimationFrame)
               if(!studio.objects.length||all('#graphic canvas').length!==1||errors3d)throw Error('drawing '+id)
              }
            }""", ids[i:i+3])
        client.send("HeapProfiler.collectGarbage")
        dom = client.send("Memory.getDOMCounters")
        counters.append((dom['nodes'],dom['jsEventListeners']))
    # Compare equal start/end points after the first pass has loaded the packs.
    assert counters[-1][1] <= counters[0][1] + 5, counters
    assert counters[-1][0] <= counters[0][0] + 35, counters
    assert ev("seenCanvases.size===2 && !errors3d")
    print("WebGL" if gpu else "CPU", "3 × 27 visits, DOM and listeners", counters, flush=True)


def exercise(browser, gpu):
    page = browser.new_page(reduced_motion='reduce', viewport={'width':390,'height':844},
                            is_mobile=True,has_touch=True)
    page.set_default_timeout(20000)
    errors, requests = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request',lambda req: requests.append(req.url))
    page.goto(url+'#chuyen-de-nlp/bai-673')
    ev,wait=page.evaluate,page.wait_for_function
    wait("!!studio && index===673 && !!L.flat")
    assert not ev("!!globalThis.THREE") and not errors
    scripts=[u.split("/")[-1] for u in requests if u.endswith('.js')]
    # This 2D chapter needs one glossary, and no unrelated packs or renderer.
    assert len(scripts)==3 and scripts[0].startswith('book-'),scripts
    assert sorted(scripts[1:])==sorted(ev("[assetsByLesson[673].pack,termURLs[6]].map(url=>url.split('/').at(-1))")),scripts
    assert ev("Object.values(guides).filter(g=>g.terms).length===1 && !!guides[6].terms[focusTerms[673]]")
    assert not any('.wasm' in u for u in requests)
    page.focus('#graphic canvas')
    page.keyboard.press('End')
    assert ev('values.x===1024&&index===673')
    page.keyboard.press('Enter')
    assert ev("panel.open && $('panelTitle').textContent.includes('2D')")
    page.keyboard.press('Escape')
    ev('studio.tools.jump(2)')
    page.click('#more')
    page.click('#content .roomLink')
    wait("!!$('query') && $('workroom').open")
    assert not ev("!!globalThis.THREE")
    page.keyboard.press('Escape')
    wait("!visit && !panel.open && activeTrack?.slug==='nlp' && location.hash.endsWith('/bai-673')")
    assert ev("values.x===1024&&pos===2")
    page.click('.labLink')
    wait("labOpened&&!!$('alSurface').firstChild")
    assert ev("!!spatialStudio.renderer") == gpu
    page.click('#alBook')
    wait("!labOpened && L.flat && studio===diagramStudio && location.hash==='#chuyen-de-nlp/bai-673'")
    assert ev("values.x===1024&&pos===2&&activeTrack.slug==='nlp'")
    ev("prefs.quality='light';setPrefs()")
    ev('go(597)')
    wait("index===597 && studio.status().lightMode")
    if gpu:
        recovered_offscreen(page)
    transition_loop(page,gpu)
    dictionaries=[u for u in requests if '/terms-' in u]
    assert len(dictionaries)==len(set(dictionaries)),dictionaries
    libraries = [u for u in requests if '/three-' in u]
    assert len(libraries)==1 and ('/three-cpu-' in libraries[0]) == (not gpu), libraries
    assert ev("!!THREE.WebGLRenderer") == gpu
    assert ev("!bookSurface.pending")
    assert not any('.wasm' in u for u in requests)
    assert not errors, errors
    page.context.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        for gpu in (False, True):
            flag='--enable-unsafe-swiftshader' if gpu else '--disable-webgl'
            with pw.chromium.launch(executable_path='/usr/bin/chromium',
                                    args=['--no-sandbox',flag]) as b:
                exercise(b, gpu)
