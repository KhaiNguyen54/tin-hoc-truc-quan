"""Check the numerical notebook, navigation, and 2D and 3D control wiring in the built book."""
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path='/usr/bin/chromium',
        args=['--no-sandbox', '--disable-webgl']
    )
    page = browser.new_page(viewport={'width': 1280, 'height': 800}, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    url = os.environ.get("BOOK_URL", "http://127.0.0.1:3000/")
    page.goto(url + '#lesson-91')
    assert page.evaluate('index') == 31
    page.goto(url + '#lesson-55')
    page.wait_for_function('index === 60')
    page.goto(url + '#lesson-132')
    page.wait_for_function('index === 48')
    page.click('#menu')
    page.select_option('.groupSelect','9')
    assert 'Học tăng cường sâu' in page.locator('.lessons h4').nth(9).inner_text()
    assert 'Đánh giá văn bản sinh' in page.locator('.lessons h4').last.inner_text()
    page.click('#close')
    page.goto(url + '#lesson-180')
    page.wait_for_function('index === 178')
    page.goto(url + '#bai-21')
    page.wait_for_function('index === 21')
    page.click('#menu')
    page.select_option('.groupSelect', '10')
    assert 'đa tác tử' in page.locator('.lessons h4').nth(10).inner_text()
    page.select_option('.groupSelect', '11')
    assert 'bằng chứng' in page.locator('.lessons h4').nth(11).inner_text()
    assert 'cú pháp và thực thể' in page.locator('.lessons h4').last.inner_text()
    page.fill('.search','AI')
    assert page.locator('.lessons button').count() == page.evaluate('courses[4].length')
    page.fill('.search','MCTS')
    page.click('.lessons button')
    page.wait_for_function('index === 219')
    page.goto(url + '#lesson-231')
    page.wait_for_function('index === 178')
    ids = page.evaluate('order')
    for lesson_id in ids:
        checks = page.evaluate("""async id=>{
          await go(id)
          $('more').click()
          const theory=!!content.querySelector('.mathBlock')
          let costs=true
          if(chapter===3){
            content.querySelector('.costLink').click()
            costs=all('.costs dd').length===2
            if(sortIds.includes(index))costs=costs&&all('.benchRows button').length===sortIds.length
          }
          all('.readingbar button')[1].click()
          const example=all('.worked li').length===3
          content.querySelector('.primary').click()
          const trace=all('.trace').length===frames.length
          all('.trace').at(-1).click()
          const end=pos===frames.length-1
          const drag=studio.objects.some(o=>L.flat?o.draggable:o.userData.drop)
          const field=$('params').querySelector('input[type=range],select')
          let compare=true
          if(field){
            if(field.tagName==='SELECT')field.selectedIndex=field.selectedIndex?0:1
            else field.value=field.value===field.min?field.max:field.min
            field.dispatchEvent(new Event('input',{bubbles:true}))
            field.dispatchEvent(new Event('change',{bubbles:true}))
            $('counter').click()
            compare=!!content.querySelector('.compare')&&pos===frames.length-1
            panel.close()
          }
          return {theory,example,trace,end,drag,compare,costs}
        }""", lesson_id)
        assert all(checks.values()), (lesson_id, checks)
    page.goto(url + '#bai-132')
    page.wait_for_function('index === 132')
    page.set_viewport_size({'width': 360, 'height': 740})
    page.click('#more')
    page.click('.readingbar button:nth-child(2)')
    assert page.evaluate('panel.scrollWidth<=panel.clientWidth+1')
    assert not errors, errors
    print(len(ids), 'lessons checked across ten subjects')
    browser.close()
