"""Compare sort traces, preserve user data, and check the mobile study view."""
from playwright.sync_api import sync_playwright
import os

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium",
                                 args=["--no-sandbox", "--disable-webgl"])
    page = browser.new_page(viewport={"width": 1366, "height": 768}, reduced_motion="reduce")
    page.set_default_timeout(12000)
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    ev = page.evaluate
    page.goto(os.environ.get("BOOK_URL", "http://127.0.0.1:3000/") + "#bai-17")
    page.click("#menu")
    assert page.locator(".lessons button").count() == ev("courses[3].length")
    page.fill(".search", "sort")
    assert page.locator(".lessons button").count() == ev("sortIds.length")
    page.click("#close")
    page.click("#more")
    page.click(".costLink")
    page.get_by_role("button", name="Khóa trùng", exact=True).click()
    selection = page.locator(".benchRows button").filter(has_text="Sắp xếp chọn")
    assert "1C 2B 2A 3D 4E" in selection.inner_text()
    selection.click()
    assert ev("index") == 232
    field = page.locator("#params input[name=a]")
    assert field.input_value() == "2, 2, 1, 3, 4"
    page.click("#counter")
    assert page.locator(".compare").count() == 1
    page.locator(".trace").last.click()
    assert ev("frames[pos].state.ids") == [2, 1, 0, 3, 4]
    field.fill("3 1 1 4")
    page.click("#params [type=submit]")
    assert ev("values.a") == "2, 2, 1, 3, 4"
    field.fill("3 1 1 4 9")
    page.click("#params [type=submit]")
    assert ev("pos") == 0
    page.click("#more")
    page.click(".costLink")
    page.locator(".benchRows button").filter(has_text="Sắp xếp trộn").click()
    assert ev("index") == 49
    assert field.input_value() == "3 1 1 4 9"
    assert ev("frames.at(-1).state.ids") == [1, 2, 0, 3, 4]
    page.set_viewport_size({"width":360, "height":740})
    for lesson_id in ev("courses[3]"):
        problems = ev("""async id=>{
            await go(id)
            $('more').click()
            let errors=[]
            for(const tab of all('.readingbar button')){
                tab.click()
                if(panel.scrollWidth > panel.clientWidth+1)errors.push(tab.textContent)
            }
            panel.close()
            return errors
        }""", lesson_id)
        assert not problems, (lesson_id, problems)
    assert not errors, errors
    print("Sort comparison, reload and all algorithm study tabs passed")
    browser.close()
