"""Reload a single mobile tab, including discarded changes and invalid storage."""
import os
from playwright.sync_api import sync_playwright

url = os.getenv("BOOK_URL", "http://127.0.0.1:3000/")
engine = os.getenv("BROWSER", "chromium")

with sync_playwright() as pw:
    kind = getattr(pw, engine)
    config = {}
    if engine == "chromium":
        config = dict(executable_path="/usr/bin/chromium", args=["--no-sandbox", "--disable-webgl"])
    elif engine == "webkit":
        config["executable_path"] = kind.executable_path
    browser = kind.launch(**config)
    ctx = browser.new_context(viewport=dict(width=390, height=844), has_touch=True,
                              reduced_motion="reduce", is_mobile=engine != "firefox")
    ctx.set_default_timeout(18000)
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(url + "#bai-571")
    ev, wait, click = page.evaluate, page.wait_for_function, page.click
    wait("!!studio && index===571")
    ev("studio.tools.set({tokens:7,mode:2});studio.tools.jump(2)")
    state = ev("[index,pos,values,frames[pos].msg]")
    page.reload()
    wait("!!studio && index===571")
    assert ev("[index,pos,values,frames[pos].msg]") == state, ev("[index,pos,values]")
    assert ev("!run && sessionStorage.getItem(resumeKey)===null && location.hash==='#bai-571'")
    # A fresh link in another tab should start from the published sample.
    other = ctx.new_page()
    other.goto(page.url)
    other.wait_for_function("!!studio && index===571")
    assert other.evaluate("pos===0 && values.tokens===5")
    other.close()
    page.bring_to_front()
    click("#play")
    ev("window.dispatchEvent(new Event('pagehide'))")
    assert ev("!run && pos===3")
    ev("window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))")
    assert ev("!run && pos===3 && studio.canvas.isConnected")
    ev("go(17)")
    wait("index===17")
    ev("studio.tools.set('a','2 1 3 5 4');studio.tools.jump(3)")
    page.reload()
    wait("!!studio&&index===17")
    assert ev("pos===3 && values.a==='2, 1, 3, 5, 4'")
    # Edits through scene objects are numeric even when there is no form field.
    for lesson, edits in [(22, {"goal": 0, "walls": 0}), (35, {"flips0": 41}),
                          (26, {"mask0": 15}), (31, {"x1": 0, "b": -1})]:
        ev("async ([id,edits])=>{await go(id);studio.tools.set(edits);studio.tools.jump(2)}",
           [lesson, edits])
        state = ev("[values,pos,frames[pos].msg]")
        page.reload()
        wait("id=>!!studio&&index===id", arg=lesson)
        assert ev("[values,pos,frames[pos].msg]") == state
    ev("go(468)")
    wait("index===468")
    # Custom source must never be serialized.
    ev("values.source='PRIVATE TEXT';saveResume()")
    assert ev("sessionStorage.getItem(resumeKey)===null")
    ev("defaults();studio.tools.jump(1)")
    click("#prefs")
    page.uncheck("#resumeStep")
    click("#close")
    page.reload()
    wait("!!studio&&index===468")
    assert ev("pos===0 && !prefs.resume")
    ev("prefs.resume=true;save();studio.tools.jump(1)")
    # Simulate an out-of-range value from a previous version of the site.
    page.add_init_script("""const key='tinhoc3d.v1.resume'
        const saved=JSON.parse(sessionStorage.getItem(key))
        if(saved){saved.data={n:999999};sessionStorage.setItem(key,JSON.stringify(saved))}""")
    page.reload()
    wait("!!studio && index===468")
    assert ev("pos===0 && values.n===3 && sessionStorage.getItem(resumeKey)===null")
    page.close()
    limited = ctx.new_page()
    limited.on("pageerror", lambda e: errors.append(str(e)))
    limited.add_init_script("""for(const k of ['localStorage','sessionStorage']){
        Object.defineProperty(window,k,{get(){throw new Error('storage disabled')}})
    }""")
    limited.goto(url + "#bai-571")
    limited.wait_for_function("!!studio&&index===571")
    limited.click("#next")
    limited.evaluate("saveResume()")
    assert limited.evaluate("pos===1")
    assert not errors, errors
    print(engine, "resume, default shared link, object edits, private code, invalid or blocked storage OK", flush=True)
    browser.close()
