"""Walk all introductory stops, then take the bubble-sort exercise."""
import os
from playwright.sync_api import sync_playwright

url = os.getenv("BOOK_URL", "http://127.0.0.1:3000/")
errors = []


def follow(page):
    ev, wait, tap = page.evaluate, page.wait_for_function, page.tap
    page.goto(url + "#lo-trinh")
    wait("!!studio && !!content.querySelector('.roadSubject')")
    ids = ev('Object.values(guides).map(g=>g.path.map(([id])=>id))')
    for c, route in enumerate(ids):
        if c:
            tap('#paths')
        page.locator('.roadSubject').nth(c).tap()
        tap('.sourceGuide summary')
        assert ev("""c=>panel.scrollWidth<=panel.clientWidth+1 &&
          all('.sourceLesson').map(b=>+b.dataset.go).join()===syllabi[c][3].join() &&
          content.querySelector('.sourceGuide a').href===syllabi[c][1]""", c)
        tap('.quickPath')
        assert len(route) == 7
        tap('.routeItem')
        for i, lesson in enumerate(route):
            wait('id=>index===id&&!panel.open', arg=lesson)
            assert ev("c=>quickCourse===c && document.body.scrollWidth<=innerWidth+1", c)
            assert ev("([a,b])=>(studyNext(-1)??null)===a && (studyNext(1)??null)===b",
                      [route[i-1] if i else None, route[i+1] if i+1<len(route) else None])
            assert 'Nhập môn' in page.inner_text('#progress')
            if not i:
                tap('#jump')
                assert ev('document.activeElement===studio.canvas')
                tap('#next')
                assert ev('pos===1')
                tap('#readScene')
                assert ev("!!content.querySelector('.objectChoices button')")
                tap('#close')
            page.locator('#choices button').nth(ev("L.quiz[2]")).tap()
            assert ev("panel.open && prefs.passed.includes(index)")
            if i == 0:
                tap('.studyQuestion summary')
                page.fill('.studyQuestion input[name=term]', 'Thuật ngữ ' + str(c))
                page.fill('.studyQuestion textarea', 'Vì sao bước này đổi? <b>Chỉ là chữ.</b>')
                tap('.saveNote')
                assert ev('readNotes()[index].step===1 && panel.scrollWidth<=panel.clientWidth+1')
            tap(".continueNet")
        wait("!!content.querySelector('.finishIntro')")
        assert '7 / 7' in page.inner_text('.routeCount')
        assert not errors, errors
        print(c + 1, route, 'intro, simulation, notes and quiz OK', flush=True)
        if c + 1 < len(ids):
            tap('#close')
    tap('.finishIntro')
    wait("index===17 && panel.open && !!content.querySelector('.reviewAnswers')")
    page.locator('.reviewAnswers button').nth(ev('L.review.answer')).tap()
    tap('.reviewLaunch')
    wait("pos===L.review.step&&!$('reviewWalk').hidden")
    for i in range(3):
        page.locator('#reviewWalk .reviewPart').nth(i).tap()
        assert ev('i=>pos===L.review.solution[i][0]', i)
    tap('.walkRestore')
    assert ev("prefs.passed.length===7*courses.length && $('reviewWalk').hidden")
    page.reload()
    wait("!!studio && index===17")
    tap("#prefs")
    tap(".noteLibrary summary")
    assert ev('Object.keys(readNotes()).length===courses.length')
    wait("all('.noteLibrary section').length===courses.length")
    assert not page.locator('.noteLibrary section b').count()
    assert ev("!JSON.stringify(progressFile()).includes('Thuật ngữ')")
    with page.expect_download() as download:
        tap(".noteLibrary .primary")
    raw = download.value.path().read_text()
    assert raw.count('Bước 1') == len(ids) and raw.count('Thuật ngữ — ') == len(ids)
    page.once("dialog", lambda d: d.accept())
    page.locator('.noteLibrary section button').nth(1).tap()
    assert ev("Object.keys(readNotes()).length===courses.length-1")
    tap("#close")
    print(7*len(ids), "lessons, bubble-sort exercise, separate plain-text notes and deletion OK", flush=True)
    for lesson, data, expected in [(554, {'easy': 80}, '82 − 72 = 10'),
                                   (567, {'alpha': .05}, 'ít nhất 19 mẫu'),
                                   (572, {'factor': 4, 'mask': 1}, '20/6')]:
        ev("async ([id,p])=>{await go(id);studio.tools.set(p)}", [lesson, data])
        tap('#more')
        page.locator('.scopeGuide summary').first.tap()
        assert expected in page.locator('.scopeGuide details p').inner_text()
        tap('.scopeGuide .primary')
        assert ev('!panel.open && pos===frames.length-1 && document.activeElement===$("counter")')
    print("Applicability checks use the current values for lessons 554, 567 and 572")


def private_notes(browser):
    page = browser.new_page(viewport=dict(width=360, height=740), reduced_motion="reduce")
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.add_init_script("""Object.defineProperty(window,'localStorage',{
        get(){throw new DOMException('blocked', 'SecurityError')}
    })""")
    page.goto(url + "#bai-17")
    page.wait_for_function("!!studio && index===17")
    page.click('#readScene')
    page.click('.studyQuestion summary')
    page.click('#readerNext')
    page.click('.currentStep')
    page.fill('.studyQuestion textarea', 'Vì sao đổi chỗ?')
    page.click('.saveNote')
    assert 'trong tab' in page.inner_text('.noteFeedback')
    assert page.evaluate("readNotes()[17].step===1")
    page.click('#close')
    page.click('#prefs')
    page.click('.noteLibrary summary')
    assert 'Vì sao đổi chỗ?' in page.inner_text('.noteLibrary section')
    assert page.evaluate("!JSON.stringify(progressFile()).includes('đổi chỗ')")
    page.reload()
    page.wait_for_function("!!studio && index===17")
    assert page.evaluate("!readNotes()[17]")
    page.close()
    print('Blocked storage keeps notes in the tab only, outside exported progress')


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium',
                                 args=['--no-sandbox', '--disable-webgl'])
    page = browser.new_page(viewport=dict(width=320, height=640), is_mobile=True,
                            has_touch=True, reduced_motion="reduce")
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_default_timeout(15000)
    follow(page)
    private_notes(browser)
    assert not errors, errors
    browser.close()
