"""Exercise the operating systems study path, trials and cross-lesson comparisons."""
import os
from playwright.sync_api import sync_playwright

url = os.environ.get('BOOK_URL', 'http://127.0.0.1:3000/')
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--disable-webgl'])
    page = browser.new_page(viewport={'width':360,'height':740}, reduced_motion='reduce')
    errors = []
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.set_default_timeout(15000)
    ev = page.evaluate
    page.goto(url+'#he-dieu-hanh-nhap-mon')
    page.wait_for_selector('.routeItem')
    assert page.locator('.routeItem').count()==7
    page.locator('.routeItem').first.click()
    assert page.url.endswith('#bai-403')
    assert ev('index===403 && courses[1].length===80 && osGroups.length===21')
    assert ev('!!lessons[403].sim && !lessons[411].sim && !lessons[355].sim')
    page.click('#lesson .term:text-is("nhân")')
    assert page.locator('.lexicon dt').all_text_contents()==['nhân']
    page.click('#close')
    page.click('#lesson .term:text-is("CPU")')
    assert page.locator('.lexicon dt').first.inner_text()=='CPU'
    page.fill('.lexicon input','mlfq')
    assert 'MLFQ' in page.locator('.lexicon dt').all_text_contents()
    page.click('#close')
    for step in [6,411,8,10,405,426]:
        ev("$('choices').children[L.quiz[2]].click()")
        if step==411:
            assert 'ngữ cảnh' in page.locator('.continueCourse').inner_text()
        page.click('.continueNet')
        page.wait_for_function('index==='+str(step))
    ev("$('choices').children[L.quiz[2]].click()")
    page.click('.continueNet')
    assert '7 / 7' in page.locator('.routeCount').inner_text()
    page.click('.fullCourse')
    assert page.locator('.lessons h4').count()==21
    page.fill('.search','HRRN')
    page.locator('.lessons button').first.click()
    page.wait_for_function('index===415')

    def compare(count, trace=False):
        page.click('#counter' if trace else '#more')
        page.click('.osBench summary')
        page.wait_for_selector('.osBench button')
        assert page.locator('.osBench button').count()==count
        assert ev('panel.scrollWidth<=panel.clientWidth+1')
        return ev("all('.osBench button').map(b=>all('.opMeter',b).map(s=>s.textContent))")

    def choose(row, target):
        page.locator('.osBench button').nth(row).click()
        page.wait_for_function('index==='+str(target)+' && !panel.open && pos===frames.length-1')

    assert compare(8)[:3]==[['4','4'],['3,33','3,33'],['1,67','0']]
    choose(2,38)
    assert ev('values.policy===0 && frames.at(-1).state.waits.join()==="4,1,0"')
    ev("studio.tools.set('burst',8)")
    compare(8,True)
    choose(3,427)
    assert ev('values.burst===8 && values.q===2 && values.cost===0')
    ev('()=>go(387)')
    assert [int(x[0]) for x in compare(6)]==[305,125,145,185,125,155]
    choose(2,389)
    ev('studio.tools.set({head:15,q:2,dir:1})')
    compare(6,True)
    choose(5,392)
    assert ev('values.head===15 && values.q===2 && values.dir===1')
    ev('()=>go(39)')
    assert compare(3)[0]==['9','3']
    choose(1,39)
    assert ev('values.algo===1 && values.size===3')
    ev('()=>go(420)')
    assert compare(2)==[['3','1'],['4','0']]
    choose(1,421)
    for i in ev('courses[1]'):
        result=ev("""async id=>{
            await go(id)
            $('more').click()
            const wide=()=>panel.scrollWidth>panel.clientWidth+1
            const tabs=all('.readingbar button')
            for(const t of tabs){t.click();if(wide())return t.textContent}
            tabs[0].click()
            content.querySelector('.netTrial button').click()
            const [key,v]=L.trial
            if(values[key]!==v||pos!==0||panel.open)return 'trial'
            $('counter').click()
            if(!content.querySelector('.compare')||wide())return 'comparison'
            all('.trace').at(-1).click()
            if(pos!==frames.length-1||document.body.scrollWidth>innerWidth)return 'last'
            return true
        }""",i)
        assert result is True,(i,result)
    assert ev('!lessons[56].sim && !lessons[342].sim')
    assert not errors,errors
    print('80 OS lessons, 7-step path, glossary, 4 comparison tables and 80 trials passed.')
    browser.close()
