"""Visit every new prerequisite and return to an edited lesson with reload memory off."""
import os
from playwright.sync_api import sync_playwright

url = os.getenv('BOOK_URL', 'http://127.0.0.1:3000/')
browser_name = os.getenv('BROWSER', 'chromium')
ids = [int(i) for i in os.getenv('LESSONS', '').split(',') if i] or list(range(577,769))

# Use a fresh tab per group. WebKit limits the rate of pushState calls per page.
def exercise(browser, group):
    errors = []
    page = browser.new_page(viewport=dict(width=320, height=568), reduced_motion='reduce',
                            has_touch=True, is_mobile=browser_name != 'firefox')
    page.set_default_timeout(25000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    ev, wait = page.evaluate, page.wait_for_function
    page.goto(url + '#bai-' + str(group[0]))
    wait('n=>!!studio && index===n',arg=group[0])
    page.click('#prefs')
    page.uncheck('#resumeStep')
    page.click('#close')
    assert ev('!prefs.resume')
    count = 0
    snapshot = 'JSON.stringify([index,location.hash,values,pos,frames[pos].msg,studio.viewState()])'
    for source in group:
        targets = ev("""async id=>{
          await go(id,true,trackOf(id))
          const [key,changed]=L.trial
          $('more').click()
          content.querySelector('.netTrial button').click()
          if(values[key]!==changed||panel.open)throw Error('trial '+id)
          studio.tools.jump(1)
          if(!L.flat)studio.nudge('ArrowLeft')
          return L.needs
        }""",source)
        before = ev(snapshot)
        for target in targets:
            ev("""n=>{
              $('more').click()
              content.querySelector('[data-related="'+n+'"]').click()
            }""",target)
            wait('n=>index===n && L===lessons[n] && !panel.open',arg=target)
            assert ev("""id=>!$('backToStudy').hidden && studyBack.at(-1).id===id &&
                location.hash===lessonHash(index,activeTrack) &&
                !!activeTrack===trackOf(id).ids.includes(index) &&
                document.documentElement.scrollWidth<=innerWidth+1""",source), (source,target)
            # Simulate a backgrounded tab while reading the other lesson.
            assert ev("""()=>{
              saveResume()
              return !sessionStorage.getItem(resumeKey) && !sessionStorage.getItem(storeKey+'.study')
            }""")
            ev("$('backToStudy').click()")
            wait("n=>index===n && $('backToStudy').hidden && !panel.open",arg=source)
            after = ev(snapshot)
            assert before == after, (source,target,before,after)
            assert not errors, (source,target,errors)
            count += 1
    page.reload()
    wait('n=>!!studio && index===n',arg=group[-1])
    assert ev("""!prefs.resume && pos===0 && !studyStates.size &&
        L.params.every(p=>values[p.name]===p.value)""")
    assert not errors, errors
    page.context.close()
    return count


with sync_playwright() as p:
    options = dict(executable_path='/usr/bin/chromium', args=['--no-sandbox','--disable-webgl']) if browser_name=='chromium' else {}
    with getattr(p,browser_name).launch(**options) as browser:
        total = 0
        for offset in range(0,len(ids),12):
            group = ids[offset:offset+12]
            total += exercise(browser,group)
            print(browser_name,group[0],group[-1],total,'links so far, edits retained only in the tab',flush=True)
        if len(ids)==192:
            assert total == 336,total
