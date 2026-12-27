"""Check the introductory path, glossary, changed inputs and on-demand loading."""
import os
from playwright.sync_api import sync_playwright

url = os.environ.get('BOOK_URL', 'http://127.0.0.1:3000/')
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--disable-webgl'])
    page = browser.new_page(viewport={'width':360,'height':740}, reduced_motion='reduce')
    errors = []
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.set_default_timeout(12000)
    ev = page.evaluate
    page.goto(url+'#mang-nhap-mon')
    page.wait_for_selector('.routeItem')
    page.locator('.routeItem').first.click()
    assert page.url.endswith('#bai-11')
    assert ev('index===11 && courses[2].length===93 && netGroups.length===21')
    assert ev('!!lessons[11].sim && !lessons[342].sim && !lessons[56].sim')
    page.click('#lesson .term:text-is("TCP")')
    assert page.locator('.lexicon dt').first.inner_text()=='TCP'
    page.fill('.lexicon input','rtt')
    assert 'RTT' in page.locator('.lexicon dt').all_text_contents()
    page.click('#close')
    page.click('.routeOpen')
    assert page.locator('.routeItem').count()==7
    page.locator('.routeItem').first.click()
    ev("$('choices').children[L.quiz[2]].click()")
    page.click('.continueNet')
    page.wait_for_function('index===336')
    page.click('.routeOpen')
    assert '1 / 7' in page.locator('.routeCount').inner_text()
    page.click('.fullCourse')
    assert page.locator('.lessons h4').count()==21
    page.fill('.search','go-back-n')
    page.locator('.lessons button').first.click()
    assert ev('index===341')
    page.click('#more')
    page.click('.netTrial button')
    assert ev('pos===0 && values.loss===1 && frames.at(-1).state.sent===8')
    page.click('#counter')
    assert '7' in page.locator('.compare').inner_text()
    page.locator('.trace').last.click()
    page.click('#preset')
    assert ev('pos===0 && values.loss===2')
    # Loading multiple chapters consecutively must leave the last choice active.
    ev('async()=>{await Promise.all([go(306),go(335),go(314),go(11)])}')
    assert ev('index===11 && !fetching.size')
    loads=ev("performance.getEntriesByType('resource').filter(r=>r.name.includes('/internet-')).length")
    assert loads==1
    for i in ev('courses[2]'):
        result=ev("""async id=>{
            await go(id)
            $('more').click()
            const wide=()=>panel.scrollWidth>panel.clientWidth+1
            const tabs=all('.readingbar button')
            for (const t of tabs){t.click();if(wide())return t.textContent}
            tabs[0].click()
            content.querySelector('.netTrial button').click()
            const [key,v]=trialFor(index)
            if(values[key]!==v||pos!==0||panel.open)return 'trial'
            $('counter').click()
            if(!content.querySelector('.compare')||wide())return 'comparison'
            all('.trace').at(-1).click()
            if(pos!==frames.length-1||document.body.scrollWidth>innerWidth)return 'last'
            return true
        }""",i)
        assert result is True,(i,result)
    assert ev('!lessons[56].sim')
    # Recover after a failed first request for a different subject.
    page.route('**/assets/ml-*.js', lambda route:route.abort(), times=1)
    ev('()=>go(56)')
    assert ev('panel.open && index===courses[2].at(-1)')
    page.click('#content .primary')
    page.wait_for_function('index===56 && !panel.open')
    assert not errors,errors
    print('Network lessons, 7-step path, glossary, changed scenarios, loading and retry passed.')
    browser.close()
