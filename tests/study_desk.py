"""First visit, resume, code alongside the model, and an explicit AI download.

Run against the web book or Mo-phong.html. The AI test deliberately blocks
every external request, including the mock download after confirmation.
"""
import os
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


url = os.getenv('BOOK_URL', 'http://127.0.0.1:3000/')
engine = os.getenv('BROWSER', 'chromium')
offline = url.endswith('.html')
shots = os.getenv('DESK_SHOTS')


def screenshot(page, name):
    if shots:
        page.evaluate('document.fonts.ready')
        page.wait_for_timeout(120)
        page.screenshot(path=str(Path(shots) / (name+'.png')))


def open_page(browser, width, height):
    mobile = width < 941
    page = browser.new_page(viewport=dict(width=width, height=height), reduced_motion='reduce',
                            is_mobile=mobile and engine != 'firefox', has_touch=mobile)
    page.set_default_timeout(20000)
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    return page


def start_and_resume(browser):
    page = open_page(browser, 1366, 768)
    assets, fonts = [], []
    def resource(request):
        name = request.url.rsplit('/', 1)[-1]
        if request.resource_type == 'script':
            assets.append(name)
        if name.startswith('Be') and name.endswith('.woff2'):
            fonts.append(name.split('-')[0])
    page.on('request', resource)
    ev, wait, click = page.evaluate, page.wait_for_function, page.click
    page.goto(url)
    page.wait_for_selector('#beginBook')
    assert ev("!L && !prefs.last && $('continueBook').hidden && !studio && !$('opening').offsetWidth")
    if not offline:
        assert len(assets) == 1 and assets[0].startswith('book-'), assets
        ev('document.fonts.ready')
        assert sorted(fonts) == ['Be400', 'Be600', 'Be700'], fonts
    else:
        assert not assets and not fonts
        # For an HTTP copy of the portable file, only the HTML itself can
        # be requested again on reload. No script, font or lesson may escape.
        # WebKit also blocks file: reloads when emulating offline mode.
        if url.startswith('file:') and engine != 'webkit':
            page.context.set_offline(True)
        else:
            def allow_document(route):
                req = route.request
                if req.resource_type == 'document' and req.url.split('#')[0] == url:
                    route.continue_()
                else:
                    errors.append('Unexpected offline request: ' + req.url)
                    route.abort('internetdisconnected')
            page.route('**/*', allow_document)
    screenshot(page, 'start')
    page.keyboard.press('Tab')
    assert ev("document.activeElement===$('beginBook')")
    page.keyboard.press('Enter')
    wait("!!L && index===guides[0].path[0][0] && quickCourse===0 && !!studio")
    assert ev("location.hash==='#bai-'+index && prefs.last===index")
    assert ev("document.activeElement===$('name')")
    assert ev("$('prev').disabled && studyNext(1)===guides[0].path[1][0]")
    click('#forward')
    wait('index===guides[0].path[1][0]')
    page.keyboard.press('ArrowLeft')
    wait('index===guides[0].path[0][0]')
    ev("$('choices').children[L.quiz[2]].click()")
    assert 'Nhập môn' in page.inner_text('#content .continueNet')
    click('#content .continueNet')
    wait("index===guides[0].path[1][0] && !panel.open")
    click('.brand')
    page.wait_for_selector('#continueBook')
    assert ev("$('lastLabel').textContent.includes(lessons[prefs.last].title)")
    # Hidden controls must not intercept keys left over from the open book.
    before = ev('[index,pos,prefs.last]')
    page.keyboard.press('ArrowRight')
    assert ev('[index,pos,prefs.last]') == before
    click('#continueBook')
    wait("$('startBook').hidden && location.hash==='#bai-'+prefs.last")
    assert ev("quickCourse===0 && prefs.lastPath==='intro'")
    page.reload()
    wait("!!L && !!studio && index===prefs.last")
    assert ev("quickCourse===0 && prefs.lastPath==='intro'")
    page.go_back()
    page.wait_for_selector('#continueBook')
    click('#findLesson')
    assert ev("document.activeElement.matches('.search')")
    page.fill('.search', 'sap xep noi bot')
    assert page.locator('#tocResults [data-open="17"]').count() == 1
    page.fill('.search', '#bai-673')
    assert 'Mã bài 673' in page.inner_text('#tocResults')
    page.keyboard.press('Enter')
    wait("index===673 && !!L && L.flat && !panel.open")
    assert ev("location.hash==='#bai-673' && number(index)!==index")
    assert 'Mã bài 673' in page.inner_text('#progress')
    assert ev("visibleStats(frames[0])[0].includes('416 token')")
    assert ev("diagramText(frames[0].state.visual).includes('Còn lại = 416 token')")
    click('#readScene')
    assert '416 token' in page.inner_text('#content')
    click('#close')
    click('#next')
    assert '288 token' in page.inner_text('#stats')
    click('#next')
    assert '3 đoạn' in page.inner_text('#stats')
    ev('studio.tools.set({x:256,y:256});studio.tools.jump(2)')
    assert 'Vượt giới hạn' in page.inner_text('#stats') and '96 token' in page.inner_text('#stats')
    # Simulate a clean reload at the root. No speculative visit to lesson 17.
    page.goto(url)
    page.reload()
    page.wait_for_selector('#continueBook')
    assert ev("!L && prefs.last===673 && $('lastLabel').textContent.includes('Mã bài 673')")
    screenshot(page, 'returning')
    click('#continueBook')
    wait("!!L && index===673 && !panel.open")
    page.goto(url+'#bai-17')
    wait("index===17 && !!studio && !!L && studio.canvas.width>1")
    ev('document.fonts.ready')
    # Check the actual rendered text nodes and targets in the two-page view.
    issues = ev("""()=>{
      const bad=[]
      for(const el of all('.shell *')){
       const r=el.getBoundingClientRect()
       if(!r.width||!r.height||el.closest('.srOnly'))continue
       if(el.matches('button,a,input,select')){
        if(Math.min(r.width,r.height)<35.9)bad.push([el.id,'size',r.width,r.height])
        if(!el.textContent.trim()&&!el.title)bad.push([el.id,'hint'])
       }
       if(parseFloat(getComputedStyle(el).fontSize)<12.99&&
          [...el.childNodes].some(t=>t.nodeType===3&&t.nodeValue.trim()))bad.push([el.id,'font'])
      }
      return bad
    }""")
    assert not issues, issues
    assert ev("['.spread','#graphic canvas'].every(s=>getComputedStyle(document.querySelector(s)).filter==='none')")
    assert ev("all('#tabs button').every(b=>b.title===b.getAttribute('aria-label'))")
    click('#arrows')
    assert ev("all('#viewPad button').every(b=>b.title)")
    click('#arrows')
    page.close()
    print(engine, 'first visit, keyboard, quick course, resume, search, units and desktop targets OK')


def start_shortcuts(browser):
    page = open_page(browser, 390, 664)
    ev, wait, tap = page.evaluate, page.wait_for_function, page.tap
    page.goto(url)
    page.wait_for_selector('#startTopics')
    # Going directly to a room and back should not create a lesson visit.
    tap('#startTopics')
    tap('.topicHub a[href="#phong-toan"]')
    page.wait_for_selector('#mathChart')
    tap('#exitRoom')
    page.wait_for_selector('.topicHub .topicOpen')
    assert ev("!L && !prefs.last && !studio && !$('startBook').hidden")
    tap('#close')
    wait("!panel.open && !location.hash")
    tap('#startPaths')
    tap('.roadSubject')
    tap('.quickPath')
    tap('.routeItem')
    wait("!!L && index===guides[0].path[0][0] && !panel.open")
    tap('.mobileSubject a')
    page.wait_for_selector('#continueBook')
    tap('#startTopics')
    tap('[data-topic="nlp"]')
    tap('.roadHero [data-lesson]')
    wait("!!L && activeTrack?.slug==='nlp' && !panel.open")
    link = ev("location.hash")
    page.goto(url)
    page.reload()
    page.wait_for_selector('#continueBook')
    assert ev("prefs.lastPath==='nlp' && !L")
    tap('#continueBook')
    wait("!!L && !!activeTrack && index===prefs.last")
    assert ev("location.hash") == link
    page.close()
    print(engine, 'cover to room, paths and cross-chapter resume OK')


together = """()=>{
      const [canvas,line,play]=[studio.canvas,$('activeLine'),$('playback')].map(x=>x.getBoundingClientRect())
      return canvas.height>=100&&line.height>=24&&play.height>=42&&canvas.top>=-1&&
       canvas.bottom<=line.top+1&&line.bottom<=play.top+1&&play.bottom<=innerHeight+1&&
       $('instruction').textContent===currentCode()[frames[pos].line].trim()&&
       $('lineNumber').textContent==='Dòng '+(frames[pos].line+1)&&
       document.documentElement.scrollWidth<=innerWidth+1
    }"""


def first_visit(browser):
    """Walk through the proposed newcomer exercise using the real playback timer."""
    page = open_page(browser, 390, 664)
    ev, tap, wait = page.evaluate, page.tap, page.wait_for_function
    page.goto(url)
    tap('#findLesson')
    page.fill('.search', 'sap xep noi bot')
    tap('#tocResults [data-open="17"]')
    wait("!!L && index===17 && studio.canvas.width>1 && !panel.open")
    assert page.inner_text('#name') == 'Sắp xếp nổi bọt'
    ev("document.fonts.ready")
    tap('#choices button:nth-child(2)')
    # A touch can finish before the browser dispatches its click. Check
    # the new quiz dialog, not the previous contents of the search dialog.
    page.wait_for_selector('#panel[open] .observeStep')
    assert ev("!!document.querySelector('#choices button:nth-child(2).bad')")
    assert 'Số 5 vượt qua 1, 4 và 2' in page.inner_text('#content')
    assert not ev('prefs.passed.includes(17)')
    tap('.observeStep')
    wait(together)
    tap('#speed')
    wait('spd===1.5')
    tap('#speed')
    wait('spd===2')
    assert page.inner_text('#speed') == '2×'
    # Observe changes from the actual play button. Do not simulate stepping,
    # advance a fake clock or scroll back into position between frames.
    ev("""()=>{
        const visible=(""" + together + """)
        const log=[]
        const collect=()=>log.push([pos, visible(), $('play').textContent])
        const observer=new MutationObserver(collect)
        observer.observe($('counter'), {childList:true, characterData:true, subtree:true})
        window.endWalk=()=>{observer.disconnect(); return log}
    }""")
    tap('#play')
    wait("!run && pos===frames.length-1", timeout=70000)
    log = ev('endWalk()')
    total = ev('frames.length-1')
    assert log == [[i, True, 'Dừng' if i < total else 'Chạy lại'] for i in range(1, total+1)], log
    assert ev('frames[pos].state.sorted') == [1, 2, 4, 5, 8]
    assert 'So sánh 10' in page.inner_text('#stats') and 'Đổi chỗ 4' in page.inner_text('#stats')
    screenshot(page, 'finished-390')
    tap('#choices button:nth-child(1)')
    page.wait_for_selector('#panel[open] #try')
    assert ev("prefs.passed.includes(17) && !!document.querySelector('#choices button:first-child.good')")
    tap('#try')
    wait('!panel.open')
    tap('.mobileSubject a')
    page.wait_for_selector('#continueBook')
    assert 'Sắp xếp nổi bọt' in page.inner_text('#continueBook')
    page.close()
    print(engine, 'first visit, search and incorrect prediction, real playback', total, 'steps, retry and return OK')


def handheld(browser, width, height):
    page = open_page(browser, width, height)
    ev, wait, tap = page.evaluate, page.wait_for_function, page.tap
    page.goto(url)
    page.wait_for_selector('#sampleLesson')
    assert ev('document.documentElement.scrollWidth<=innerWidth')
    screenshot(page, f'cover-{width}')
    tap('#sampleLesson')
    wait("!!L && index===17 && studio.canvas.width>1")
    ev("document.fonts.ready")
    assert page.inner_text('#subjectName') == ev('subjects[chapter]')
    tap('#jump')
    wait(together)
    ev("$('instruction').focus({preventScroll:true})")
    previous_navigation = ev('navigationId')
    page.keyboard.press('ArrowRight')
    assert ev('[index,pos,navigationId,document.activeElement.id]') == [17,0,previous_navigation,'instruction']
    tap('#play')
    wait("run && $('play').textContent==='Dừng'")
    assert ev(together)
    screenshot(page, f'play-{width}')
    tap('#play')
    wait("!run && $('play').textContent==='Chạy'")
    paused = ev('pos')
    tap('#next')
    wait('n=>pos===n+1', arg=paused)
    assert ev(together)
    tap('#back')
    wait('n=>pos===n', arg=paused)
    tap('#reset')
    wait('pos===0')
    assert ev(together)
    # The sticky bar follows the viewport but cannot cover the camera buttons.
    ev("$('lab').scrollIntoView({behavior:'instant'});scrollBy(0,60)")
    wait(together)
    tap('#zoom')
    wait('big.open')
    tap('#next')
    wait('pos===1')
    wait(together)
    assert ev("$('labCode').querySelector('.lit').textContent.trim()===$('instruction').textContent")
    tap('#zoom')
    wait('!big.open')
    page.goto(url+'#bai-673')
    wait('!!L && index===673 && L.flat')
    tap('#jump')
    wait(together)
    assert 'mã bài 673' in page.inner_text('#chapter').lower()
    screenshot(page, f'tokens-{width}')
    tap('#next')
    wait('pos===1')
    assert ev(together)
    # At 320 × 568 a fourth line of text used to disappear under the
    # controls. Try all 28 budgets including negative and zero-chunk cases.
    clipped = ev("""async()=>{
        await document.fonts.ready
        const clipped=[]
        for(let x=256;x<=1024;x+=128)for(let y=64;y<=256;y+=64){
            studio.tools.set({x,y})
            if(values.x!==x||values.y!==y)throw Error('Wrong token budget')
            for(let i=0;i<frames.length;i++){
                studio.tools.jump(i)
                const text=$('explanation').getBoundingClientRect()
                if(text.bottom>$('playback').getBoundingClientRect().top+1)clipped.push([x,y,i])
            }
        }
        return clipped
    }""")
    assert not clipped, (width, clipped)
    page.goto(url+'#bai-468')
    wait("!!L && index===468 && !!L.edit")
    tap('#jump')
    wait(together)
    tap('#next')
    wait('pos===1')
    assert ev(together)
    page.close()
    print(engine, width, height, 'running, paused, stepped, expanded, 2D and editable listing OK')


def landscape_code(browser):
    """A long instruction must be reachable with a keyboard in landscape."""
    page = open_page(browser, 480, 320)
    ev, wait = page.evaluate, page.wait_for_function
    page.goto(url+'#bai-17')
    wait('!!L && index===17 && !!studio && studio.canvas.width>1')
    ev('document.fonts.ready')
    page.tap('#zoom')
    wait('big.open')
    for step in (1, 2):
        page.tap('#next')
        wait('n=>pos===n', arg=step)
    assert ev("$('instruction').scrollWidth > $('instruction').clientWidth")
    assert ev("$('instruction').scrollLeft===0")
    ev('studio.canvas.focus()')
    page.keyboard.press('Tab')
    wait("document.activeElement===$('instruction')")
    assert ev("$('instruction').getAttribute('aria-describedby')==='lineNumber'")
    # An ongoing keyboard scroll used to move the NEXT line off its origin
    # when a touch followed it immediately. Exercise both directions.
    page.keyboard.press('ArrowRight')
    assert ev("$('instruction').scrollLeft>0")
    page.keyboard.press('ArrowLeft')
    assert ev("$('instruction').scrollLeft===0")
    page.keyboard.press('ArrowRight')
    assert ev("$('instruction').scrollLeft>0 && big.open && pos===2 && index===17 && big.scrollLeft===0")
    page.tap('#next')
    wait('pos===3')
    ev('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
    assert ev("$('instruction').scrollLeft===0 && big.scrollLeft===0")
    assert ev(together)
    page.close()
    print(engine, 'landscape instruction focus, arrow scroll and new line reset OK')


def model_consent(browser):
    page = open_page(browser, 390, 664)
    calls = []
    def intercept(route):
        if urlsplit(route.request.url).netloc == urlsplit(url).netloc:
            route.continue_()
        else:
            calls.append(route.request.url)
            route.abort()
    page.route('**/*', intercept)
    page.add_init_script("""window.nativeStarts=0
      Object.defineProperty(window,'LanguageModel',{configurable:true,value:{
       availability:async()=>'downloadable',
       create:async()=>{window.nativeStarts++;throw Error('Mock download blocked')}
      }})""")
    ev, wait, click = page.evaluate, page.wait_for_function, page.click
    page.goto(url)
    click('#startBook a[href="#phong-ai"]')
    page.wait_for_selector('#alSurface canvas')
    click('#alModel')
    page.wait_for_selector('[data-model=small]')
    screenshot(page, 'ai-options')
    assert ev("!$('alAdvanced').open")
    click('#alAdvanced summary')
    page.select_option('#alDevice','cpu')
    for key, name, amount in [('large','Tốt hơn','1,13 GB'),('small','Nhẹ','502 MB'),
                              ('native','AI của trình duyệt','chưa cho biết dung lượng')]:
        option = '[data-model='+key+']'
        assert name in page.inner_text(option)
        click(option)
        assert amount in page.inner_text('#alDownloadSize')
        assert not calls and ev('nativeStarts===0')
        assert ev("document.activeElement===$('alCancelDownload')")
        if key == 'large':
            screenshot(page, 'ai-confirm')
        click('#alCancelDownload')
        page.wait_for_selector(option)
        assert ev("document.activeElement.dataset.model") == key
        assert page.input_value('#alDevice') == 'cpu'
    click('[data-model=native]')
    click('#alConfirmDownload')
    wait('nativeStarts===1')
    click('#alAbort')
    click('[data-model=small]')
    assert not calls
    click('#alConfirmDownload')
    wait("!!$('alJobStatus') && $('alJobStatus').textContent.includes('Chưa hoàn thành')")
    assert calls and all(link.startswith('https://cdn.jsdelivr.net/') for link in calls), calls
    click('#alClose')
    click('#alBook')
    page.wait_for_selector('#startBook')
    assert ev('!prefs.last && !L')
    page.close()
    print(engine,'AI sizes, cancel, options, native consent and blocked external transfer OK')


errors = []
with sync_playwright() as p:
    kind = getattr(p,engine)
    config = {}
    if engine == 'chromium':
        config = dict(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-webgl'])
    with kind.launch(**config) as browser:
        start_and_resume(browser)
        start_shortcuts(browser)
        first_visit(browser)
        for size in [(390,664),(320,568)]:
            handheld(browser,*size)
        landscape_code(browser)
        model_consent(browser)
assert not errors,errors
