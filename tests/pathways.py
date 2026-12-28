"""Run against public/ or Mo-phong.html. Tests links, progress and guided experiments."""
import os
from playwright.sync_api import sync_playwright

url = os.environ.get("BOOK_URL", "http://127.0.0.1:3000/")
portable = url.endswith(".html")
errors = []


def browser_page(browser, width, height):
    page = browser.new_page(viewport={"width": width, "height": height},
                            reduced_motion="reduce", has_touch=width < 600, is_mobile=width < 600)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(15000)
    return page


def follow_paths(browser, width, height):
    page = browser_page(browser, width, height)
    page.goto(url + "#lo-trinh")
    page.wait_for_selector(".roadResume")
    if portable:
        page.context.set_offline(True)
    ev, click = page.evaluate, page.click
    assert ev("all('.roadSubject').length===courses.length && !prefs.last")
    click(".roadResume")
    assert ev("location.hash===guides[0].hash && all('.routeItem').length===7")
    click(".openCourseMap")
    routes = ev("courseRoutes.map((_,i)=>courseHash(i))")
    assert len(set(routes)) == ev('courses.length')
    for at, route in enumerate(routes):
        click(".allPaths")
        page.locator(".roadSubject").nth(at).click()
        assert page.url.endswith(route)
        assert ev("panel.scrollWidth<=panel.clientWidth+1")
        assert ev("all('.stage').length===4 && all('.milestone').length===4")
        assert ev("all('.stage[open]').length===1")
        assert ev("""c=>all('.roadLesson',content.querySelector('.stages'))
          .map(el=>+el.dataset.go).join(',')===courses[c].join(',')""", at)
        # These are real keyboard- and touch-accessible shortcuts, not anchors
        # that leave a target hidden inside a collapsed section.
        for i in [3, 1, 2, 0]:
            page.locator(".stageTabs button").nth(i).click()
            page.wait_for_function("""i=>all('.stage')[i].open &&
                all('.stageTabs button')[i].getAttribute('aria-pressed')==='true'""", arg=i)
            assert ev("all('.stage[open]').length===1 && panel.scrollWidth<=panel.clientWidth+1")
        click(".stage[open] .milestone summary")
        assert page.locator(".stage[open] .milestone details p").is_visible()
        click(".quickPath")
        assert ev("c=>location.hash===guides[c].hash", at)
        assert page.locator(".routeItem").count() == 7
        first, second = ev("c=>guides[c].path.slice(0,2).map(([id])=>id)", at)
        page.locator(".routeItem").first.click()
        page.wait_for_function("id=>index===id&&!panel.open&&!!L.sim", arg=first)
        assert ev("quickCourse") == at
        correct = ev("L.quiz[2]")
        page.locator("#choices button").nth((correct + 1) % 3).click()
        assert not ev("prefs.passed.includes(index)")
        click("#try")
        page.locator("#choices button").nth(correct).click()
        assert ev("prefs.passed.includes(index)")
        click(".continueNet")
        page.wait_for_function("id=>index===id&&!panel.open", arg=second)
        click("#more")
        click(".termsOpen")
        assert page.locator(".lexicon dt").count() > 5
        click(".termsOpen")
        click(".netTrial .primary")
        click("#counter")
        assert page.locator(".compare div").count() == 2
        click(".firstDiff")
        assert ev("!panel.open && values[trialFor(index)[0]]===trialFor(index)[1]")
        click("#menu")
        click(".routeShortcut")
        assert ev("c=>+content.querySelector('.roadHero button').dataset.go===prefs.recent[c]", at)
        assert ev("content.querySelector('.roadHero progress').value") == 1
    assert set(ev("prefs.passed")) == set(ev("Object.values(guides).map(g=>g.path[0][0])"))
    if portable:
        page.context.set_offline(False)
    page.reload()
    page.wait_for_selector(".roadHero")
    assert ev("prefs.passed.length===courses.length && prefs.recent.every(id=>id>0)")
    click(".allPaths")
    click(".roadResume")
    page.wait_for_function("!panel.open&&index===prefs.last")
    assert ev("location.hash==='#bai-'+index")
    click("#paths")
    page.keyboard.press("Escape")
    page.wait_for_function("!panel.open&&location.hash==='#bai-'+index")
    for route in routes:
        page.goto(url + route)
        page.wait_for_selector(".roadHero")
        assert ev("panel.scrollWidth<=panel.clientWidth+1")
        assert ev("content.querySelector('.roadHero progress').value") == 1
        click("#close")
        page.wait_for_function("!panel.open && !isStudyLink(location.hash)")
    # Select a different stage or unit before the initial toggle event runs.
    # On a fast tap the default group used to close the learner's selection.
    assert ev("""async()=>{
      for(let at=0;at<courses.length;at++){
        for(const level of ['stage','unit']){
          showRoadmap(at,false)
          const current=content.querySelector('.stage[open]')
          const other=content.querySelector('.stage:not([open])')
          const stage=level==='stage'?other:current
          const unit=stage.querySelector('.unit:not([open])')
          if(!unit)continue
          stage.open=true
          unit.open=true
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
          if(!unit.open||!stage.open||all('.stage[open]').length!==1||
             all('.unit[open]',stage).length!==1||!unit.querySelector('.roadLesson').getClientRects().length)
            throw Error('Lost selection '+at+' '+level)
        }
      }
      panel.close()
      return true
    }""")
    assert not errors, errors
    print(len(routes), "paths,", 4 * len(routes), "milestones, quick selection and saved progress", width, flush=True)
    page.close()


def recover(browser):
    page = browser_page(browser, 360, 740)
    page.route("**/ml-audit-*.js", lambda route: route.abort(), times=1)
    page.goto(url + "#thu-suc-562")
    page.wait_for_selector(".reloadPage")
    page.click("#content .primary")
    page.wait_for_function("index===562&&!!L&&panel.open&&!!content.querySelector('.reviewAnswers')")
    assert page.evaluate("content.textContent.includes(L.review.question)")
    page.click("#close")
    page.wait_for_function("!panel.open&&location.hash==='#bai-562'")
    ev = page.evaluate
    assert ev("!document.querySelector('.shell').inert")
    assert ev("lessons[563].family && fetching.size===0")
    page.route("**/ai-evidence-*.js", lambda route: route.abort(), times=1)
    ev("go(558)")
    page.wait_for_selector(".reloadPage")
    assert ev("index===562 && !fetching.size")
    page.click("#content .primary")
    page.wait_for_function("index===558&&!panel.open")
    assert ev("lessons[552].sim!==undefined")
    # A delayed module cannot overwrite a more recent navigation.
    requests = []
    page.on("request", lambda r: requests.append(r.url) if "dl-inference-" in r.url else None)
    ev("async()=>{await Promise.all([go(568),go(569),go(571),go(562)])}")
    assert len(requests) == 1 and ev("index===562 && !fetching.size")
    page.close()
    page = browser_page(browser, 320, 640)
    page.route("**/three-*.js", lambda route: route.abort(), times=1)
    page.goto(url + "#bai-558")
    page.wait_for_selector("#retryPage")
    with page.expect_navigation(wait_until="domcontentloaded"):
        page.click("#content .primary")
    page.wait_for_function("index===558 && !!studio")
    page.close()
    page = browser_page(browser, 320, 640)
    page.route("**/book-*.js", lambda route: route.abort(), times=1)
    page.goto(url + "#bai-17")
    page.wait_for_selector("#retryBook")
    assert page.evaluate("document.querySelector('.shell').inert")
    with page.expect_navigation(wait_until="domcontentloaded"):
        page.click("#retryBook")
    page.wait_for_function("index===17 && !!studio")
    page.route("**/ml-audit-*.js", lambda route: route.abort(), times=1)
    page.evaluate("go(567)")
    page.wait_for_selector(".reloadPage")
    assert page.evaluate("index===17")
    with page.expect_navigation(wait_until="domcontentloaded"):
        page.click(".reloadPage")
    page.wait_for_function("location.hash==='#bai-567' && index===567 && !!studio")
    assert not errors, errors
    print("Recovered interrupted script, first load, navigation, retired module and 3D library", flush=True)
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium",
                                 args=["--no-sandbox", "--disable-webgl"])
    for viewport in [(360, 740), (1366, 768)]:
        follow_paths(browser, *viewport)
    if not portable:
        recover(browser)
    browser.close()
    assert not errors, errors
