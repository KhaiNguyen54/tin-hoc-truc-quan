"""Keyboard, touch and screen-reader semantics on the static or portable book."""
import os
from playwright.sync_api import sync_playwright

url = os.environ.get("BOOK_URL", "http://127.0.0.1:3000/")
engine = os.environ.get("BROWSER", "chromium")
gpu = os.environ.get("GPU", "") == "1"


def check(browser, narrow):
    width, height = (360, 740) if narrow else (1366, 768)
    page = browser.new_page(viewport={"width": width, "height": height},
                            has_touch=narrow, is_mobile=narrow and engine != "firefox",
                            reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.set_default_timeout(18000)
    page.goto(url + "#bai-468")
    ev, wait, click = page.evaluate, page.wait_for_function, page.click
    wait("!!studio&&index===468")
    if url.endswith(".html"):
        page.context.set_offline(True)
    mode = ev("studio.renderer?'WebGL':'CPU'")
    click("#more")
    page.get_by_text("Đọc công thức bằng lời", exact=True).click()
    assert ev("content.querySelector('.formulaWords p').textContent===L.reading")
    assert "bốn byte" in page.locator(".formulaWords").inner_text()
    click("#close")
    click("#prefs")
    page.get_by_label("Luôn mở phần đọc công thức bằng lời").check()
    click("#close")
    click("#more")
    assert ev("content.querySelector('.formulaWords').open")
    click(".readNext")
    assert ev("content.querySelector('.formulaWords').open")
    click("#close")
    ev("go(571)")
    wait("index===571")
    page.locator("#graphic canvas").first.press("Enter")
    assert page.get_by_role("dialog", name="Đọc mô hình").is_visible()
    assert ev("panel.scrollWidth<=panel.clientWidth+1")
    assert ev("$('readerSeek').max==frames.length-1")
    page.get_by_role("button", name="Tiến", exact=True).press("Enter")
    assert ev("pos===1 && document.activeElement===$('readerNext')")
    page.keyboard.press("ArrowRight")
    assert ev("pos===2 && +$('readerSeek').value===pos")
    page.get_by_role("slider", name="Chọn bước").press("End")
    wait("pos===frames.length-1")
    assert ev("content.querySelector('[role=status]').textContent.includes(frames[pos].msg)")
    assert ev("content.querySelector('.sceneCode code').textContent===currentCode()[frames[pos].line].trim()")
    click(".sceneFields summary")
    field = page.locator("#readerInputs input").first
    field.fill("3")
    click("#readerInputs [type=submit]")
    assert ev("""pos===frames.length-1 && +$('params').querySelector('input').value===3
        && !content.querySelector('.sceneFields').open""")
    button = page.locator(".objectChoices button").first
    button.press("Enter")
    assert ev("""+$('params').querySelector('input').value===4 &&
        +$('readerInputs').querySelector('input').value===4 &&
        document.activeElement===content.querySelector('.objectChoices button')""")
    click("#readerTrace")
    click(".firstDiff")
    assert ev("!panel.open && studio.canvas.isConnected")
    click("#zoom")
    wait("big.open")
    (page.tap if narrow else click)("#readScene")
    wait("panel.open")
    page.set_viewport_size({"width": height, "height": width})
    wait("panel.scrollWidth<=panel.clientWidth+1")
    page.keyboard.press("Escape")
    wait("!panel.open && big.open")
    click("#zoom")
    wait("!big.open")
    page.set_viewport_size({"width": width, "height": height})

    # These boards originally only supported dragging.
    for lesson in (126, 129, 130, 172):
        ev("id=>go(id)", lesson)
        click("#readScene")
        value = ev("values")
        page.locator(".objectChoices button").first.press("Enter")
        assert ev("values") != value, lesson
        click("#close")
    ev("go(17)")
    # Check both forms of the comparison. Assistive technology should
    # receive the complete sentence once, with the operator spoken aloud.
    page.locator("#next").press("Enter")
    wait("pos===1")
    assert page.get_by_role("button", name="Bước 1 / 27 · Xem phép tính từng bước", exact=True).is_visible()
    assert page.locator("#explanation").inner_text() == "5 > 1 nên cần đổi chỗ hai số."
    caption = page.locator("#caption").aria_snapshot()
    assert "Bước 1. 5 lớn hơn 1 nên cần đổi chỗ hai số." in caption, caption
    assert caption.count("nên cần đổi chỗ") == 1, caption
    page.locator("#back").press("Enter")
    wait("pos===0")
    assert "Bước 0. Bắt đầu với cặp 5 và 1." in page.locator("#caption").aria_snapshot()
    click("#readScene")
    click(".sceneFields summary")
    field = page.locator("#readerInputs input").first
    initial = ev("values.a")
    field.fill("x")
    click("#readerInputs [type=submit]")
    wait("!!$('readerError').textContent")
    assert ev("values.a") == initial and field.get_attribute("aria-invalid") == "true"
    field.fill("2, 4, 1, 3, 5")
    click("#readerInputs [type=submit]")
    wait("values.a==='2, 4, 1, 3, 5' && !$('readerError').textContent")
    click("#close")
    if narrow:
        for lesson in (527, 534, 536, 543, 554, 567, 572):
            ev("async id=>{await go(id);study(1)}", lesson)
            if lesson == 567:
                term = page.locator(".formulaWords .term", has_text="độ phủ biên")
                term.press("Enter")
                wait("content.querySelector('.wordMeaning').textContent.includes('Xác suất')")
                assert term.get_attribute("aria-expanded") == "true"
                term.press("Enter")
                assert page.locator(".wordMeaning").text_content() == ""
            click(".reviewCase summary")
            answers = page.locator(".reviewAnswers button")
            correct = ev("L.review.answer")
            answers.nth((correct + 1) % 3).click()
            assert "Đáp án đúng" in page.locator(".reviewResult").text_content()
            answers.nth(correct).press("Enter")
            assert "Chính xác" in page.locator(".reviewResult").text_content()
            assert ev("all('.reviewAnswers [aria-pressed=true]').length===1")
            assert ev("panel.scrollWidth<=panel.clientWidth+1")
            page.tap(".reviewLaunch")
            assert ev("""!panel.open && pos===L.review.step &&
               Object.entries(L.review.inputs).every(([k,v])=>values[k]===v)"""), lesson
        # The RAM chip has to work even for direct CPU copies without an IRQ.
        ev("async()=>{await go(505);studio.tools.set('cpu',1)}")
        click("#readScene")
        page.locator(".objectChoices button", has_text="Tìm RAM").first.click()
        assert ev("pos===frames.length-1 && frames[pos].state.bytes===values.size")
        click("#close")
        wait("!content.querySelector('.sceneReader')")
    ev("location.hash='#phong-ai'")
    wait("labOpened&&!!$('alSurface').firstChild")
    page.locator("#alSurface canvas").first.press("Enter")
    wait("$('alDialog').open")
    click("#alContent .objectReader summary")
    page.locator("#alContent .objectChoices button").first.press("Enter")
    wait("$('alDialog').open&&$('alContent').querySelector('.objectReader[open]')")
    assert ev("$('alDialog').scrollWidth<=$('alDialog').clientWidth+1")
    assert not errors, errors
    print(engine, browser.version, mode, width, "reader, input, keyboard, lab OK", flush=True)
    page.close()


with sync_playwright() as pw:
    kind = getattr(pw, engine)
    config = {}
    if engine == "chromium":
        config.update(executable_path="/usr/bin/chromium", args=[
            "--no-sandbox", "--enable-unsafe-swiftshader" if gpu else "--disable-webgl"])
    if engine == "webkit":
        config["executable_path"] = kind.executable_path
    browser = kind.launch(**config)
    for narrow in (True, False):
        check(browser, narrow)
    browser.close()
