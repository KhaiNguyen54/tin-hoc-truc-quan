"""Two tabs, a portable progress file and a device with storage disabled."""
import json
import os
from playwright.sync_api import sync_playwright

url = os.getenv("BOOK_URL", "http://127.0.0.1:3000/")
engine = os.getenv("BROWSER", "chromium")
errors = []


def open_book(context, lesson):
    page = context.new_page()
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.set_default_timeout(20000)
    page.goto(url + "#bai-" + str(lesson))
    page.wait_for_function("id=>!!studio&&index===id", arg=lesson)
    return page


def choose(page, data):
    with page.expect_file_chooser() as pick:
        page.click("#chooseProgress")
    pick.value.set_files({"name": "tien-do.json", "mimeType": "application/json", "buffer": data})


def win(page):
    page.click("#mark")
    page.evaluate("$('choices').children[L.quiz[2]].click();panel.close()")


with sync_playwright() as pw:
    kind = getattr(pw, engine)
    config = {}
    if engine == "chromium":
        config = dict(executable_path="/usr/bin/chromium", args=["--no-sandbox", "--disable-webgl"])
    elif engine == "webkit":
        config["executable_path"] = kind.executable_path
    browser = kind.launch(**config)
    mobile = dict(viewport=dict(width=320, height=640), has_touch=True, reduced_motion="reduce",
                  is_mobile=engine != "firefox")
    context = browser.new_context(**mobile)
    a, b = open_book(context, 571), open_book(context, 468)
    win(a)
    b.wait_for_function("prefs.passed.includes(571)")
    win(b)
    a.wait_for_function("prefs.passed.includes(468)&&prefs.marks.includes(468)")
    a.click("#mark")
    b.wait_for_function("!prefs.marks.includes(571)")
    b.click("#prefs")
    b.check("#readWords")
    a.wait_for_function("prefs.words")
    # Tune glass on one tab and keep an already-open settings dialog in sync.
    a.click("#prefs")
    b.check("#opaque")
    a.wait_for_function("prefs.opaque && $('opaque').checked && document.body.classList.contains('opaque')")
    a.uncheck("#opaque")
    b.wait_for_function("!prefs.opaque && !$('opaque').checked && !document.body.classList.contains('opaque')")
    a.click("#close")
    b.check("#opaque")
    a.wait_for_function("prefs.opaque")
    b.click(".progressTools summary")
    assert b.evaluate("panel.scrollWidth<=panel.clientWidth+1")
    with b.expect_download() as info:
        b.click("#downloadProgress")
    payload = info.value.path().read_bytes()
    data = json.loads(payload)
    assert set(data) == {"format", "version", "marks", "passed", "last"}
    assert set(data["passed"]) == {571, 468} and data["marks"] == [468]
    assert data["last"] == 468
    context.close()

    dest = browser.new_context(**mobile)
    page = open_book(dest, 17)
    win(page)
    page.click("#prefs")
    page.click(".progressTools summary")
    for raw in (b'{', b'1' * 32769, json.dumps({**data, "marks": [0, 10000]}).encode(),
                json.dumps({**data, "passed": ["<img src=x>"]}).encode(),
                json.dumps({**data, "version": 999}).encode()):
        choose(page, raw)
        page.wait_for_function("$('progressNotice').textContent.includes('Không đọc')")
        assert page.is_hidden("#combineProgress")
    choose(page, payload)
    page.wait_for_selector("#combineProgress")
    assert page.evaluate("prefs.passed.length===1 && prefs.marks.length===1")
    assert "2 câu đúng" in page.inner_text("#progressNotice")
    page.click("#combineProgress")
    assert "Đã gộp" in page.inner_text("#progressNotice")
    assert page.evaluate("!prefs.words && !prefs.opaque && prefs.last===17")
    assert set(page.evaluate("prefs.passed")) == {17, 468, 571}
    assert set(page.evaluate("prefs.marks")) == {17, 468}
    choose(page, payload)
    page.wait_for_function("$('progressNotice').textContent.includes('đều đã có')")
    assert page.is_hidden("#combineProgress")
    page.click("#openLastLesson")
    page.wait_for_function("!panel.open && index===468")
    page.reload()
    page.wait_for_function("!!studio && index===468")
    assert page.evaluate("prefs.passed.length===3 && $('mark').getAttribute('aria-pressed')==='true'")
    dest.close()

    denied = browser.new_context(**mobile)
    denied.add_init_script("""Object.defineProperty(window,'localStorage',{
       get(){throw new DOMException('Unavailable','SecurityError')}})""")
    limited = open_book(denied, 17)
    limited.click("#prefs")
    limited.wait_for_selector("#chooseProgress")
    choose(limited, payload)
    limited.click("#combineProgress")
    assert "chỉ giữ" in limited.inner_text("#progressNotice")
    assert set(limited.evaluate("prefs.passed")) == {468, 571}
    assert not errors, errors
    print(engine, "two tabs, export, checked merge, duplicates, blocked storage OK")
    browser.close()
