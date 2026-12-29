"""Regression for shared progress, detours, reload and cross-chapter paths."""
import os
import re
from playwright.sync_api import sync_playwright

url = os.getenv('BOOK_URL', 'http://127.0.0.1:3000/')
engine = os.getenv('BROWSER', 'chromium')


def check(browser, width, height):
    errors, files = [], []
    touch = width < 600
    page = browser.new_page(viewport=dict(width=width, height=height), reduced_motion='reduce',
                            has_touch=touch)
    if url.startswith('file:'):
        page.context.route(re.compile(r'^https?://'), lambda route: route.abort())
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.on('request', lambda req: files.append(req.url))
    page.set_default_timeout(9000)
    ev = page.evaluate

    def click(selector, nth=None):
        # A touch-capable context still sends mouse events for locator.click().
        button = page.locator(selector)
        if nth is not None:
            button = button.nth(nth)
        if touch:
            button.tap()
        else:
            button.click()

    def wait_lesson(number, topic=None):
        page.wait_for_function("""([n,t])=>index===n&&L===lessons[n]&&!panel.open&&
            (activeTrack?.slug??null)===t&&lessonHash(n,activeTrack)===location.hash""",
            arg=[number, topic])

    page.goto(url + '#chuyen-de')
    page.wait_for_selector('.topicCard')
    assert ev("all('.topicCard').length===6&&panel.scrollWidth<=panel.clientWidth+1")
    assert not any('/three-' in req for req in files)
    topics = ev("tracks.map(t=>t.slug)")
    for slug in topics:
        click('[data-topic="' + slug + '"]')
        assert page.url.endswith('#chuyen-de-' + slug)
        assert ev("""s=>{const t=trackBySlug(s)
            all('.topicGroup').forEach(d=>d.open=true)
            return panel.scrollWidth<=panel.clientWidth+1&&
              all('.topicGroup [data-lesson]').map(b=>b.dataset.lesson).join()===t.ids.join()&&
              content.querySelector('.roomLink').hash===roomHash(t)}""", slug)
        first, second = ev("s=>trackBySlug(s).ids.slice(0,2)", slug)
        click('.topicGroup [data-lesson="' + str(first) + '"]')
        wait_lesson(first, slug)
        assert ev("$('prev').disabled && !$('forward').disabled")
        click('#forward')
        wait_lesson(second, slug)
        click('#prev')
        wait_lesson(first, slug)
        click('#progress')
        click('.allTopics')
    page.keyboard.press('Escape')
    page.wait_for_function('!panel.open')
    click('#topics')
    click('[data-topic="nlp"]')
    click('.topicGroup summary', 2)
    click('[data-lesson="673"]')
    wait_lesson(673, 'nlp')
    click('#mark')
    page.locator('#params input').first.press('End')
    page.wait_for_function("values.x===1024")
    click('#next')
    before = ev('[values,pos]')
    assert before[1] == 1
    click('#more')
    assert ev("all('[data-related]').length===6 && !!content.querySelector('.further a')")
    click('[data-related="151"]')
    wait_lesson(151, 'nlp')
    assert ev('!$("backToStudy").hidden && studyNext(1)===674')
    click('#choices button', ev('L.quiz[2]'))
    click('.continueNet')
    wait_lesson(674, 'nlp')
    page.reload()
    wait_lesson(674, 'nlp')
    assert ev('prefs.marks.includes(673)&&prefs.passed.includes(151)')
    page.keyboard.press('ArrowLeft')
    wait_lesson(151, 'nlp')
    click('#backToStudy')
    wait_lesson(673, 'nlp')
    assert ev('[values,pos]') == before
    assert ev("$('backToStudy').hidden && $('mark').getAttribute('aria-pressed')==='true'")
    click('#progress')
    click('.leaveTrack')
    wait_lesson(673)
    assert ev("studyNext(1)===order[order.indexOf(673)+1]")
    click('#more')
    click('[data-related="570"]')
    wait_lesson(570)
    page.go_back()
    wait_lesson(673)
    assert ev('[values,pos]') == before
    page.go_forward()
    wait_lesson(570)
    click('#backToStudy')
    wait_lesson(673)
    assert ev('[values,pos]') == before
    click('#menu')
    assert ev("all('.subjects .tocBtn').length===11 && panel.scrollWidth<=panel.clientWidth+1")
    click('.topicShortcut')
    page.wait_for_selector('.topicCard')
    page.keyboard.press('Escape')
    page.wait_for_function("location.hash==='#bai-673'")
    assert ev("document.documentElement.scrollWidth<=innerWidth && all('#tabs button').length===10")
    assert not errors, errors
    page.close()
    print(engine, width, 'touch' if touch else 'mouse', 'six tracks, linked readings, BERT → BLEU → reload → return, history OK', flush=True)


with sync_playwright() as p:
    opts = dict(executable_path='/usr/bin/chromium', args=['--no-sandbox', '--disable-webgl']) if engine == 'chromium' else {}
    with getattr(p, engine).launch(**opts) as browser:
        for dims in [(1366, 768), (320, 640)]:
            check(browser, *dims)
