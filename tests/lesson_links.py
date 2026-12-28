"""Follow each new public exercise hash, open its term and restore an edited trace."""
import os
import re
from playwright.sync_api import sync_playwright

url = os.getenv('BOOK_URL', 'http://127.0.0.1:3000/')
engine = os.getenv('BROWSER', 'chromium')
size = os.getenv('SIZE', '320x568')
errors = []

check = """async id=>{
 const ensure=(ok,label)=>{if(!ok)throw Error('#'+id+' '+label)}
 const fits=()=>panel.scrollWidth<=panel.clientWidth+1 && document.body.scrollWidth<=innerWidth+1
 const click=s=>{const b=document.querySelector(s);ensure(b,s);b.click()}
 ensure(index===id && L===lessons[id] && location.hash==='#thu-suc-'+id,'direct route')
 ensure(content.textContent.includes(L.review.question) && fits(),'exercise')
 panel.close()
 await new Promise(requestAnimationFrame)
 click('#more')
 const term=focusTerms[id],text=guides[chapter].terms[term]
 click('.lessonTerm summary')
 ensure(content.querySelector('.lessonTerm p').innerText===text,'term '+term)
 ensure(content.querySelector('.formulaWords p').textContent===L.reading,'reading')
 ensure(all('[data-related]',content).map(b=>b.dataset.related).join()===L.needs.join(),'prerequisites')
 ensure(all('.further a',content).map(a=>a.href).join()===readingsFor(id).map(line=>line[3]).join(),'sources')
 ensure(content.querySelector('.roomLink').hash===roomHash(trackOf(id)),'workshop')
 ensure(fits(),'theory')
 click('.studyLinks .termsOpen')
 ensure(content.querySelector('dt')?.textContent===term&&content.querySelector('dd')?.textContent===text,'lookup')
 ensure(fits(),'glossary')
 click('.lexicon .termsOpen')
 click('.readNext')
 const steps=all('.worked li',content).map(el=>el.textContent)
 ensure(steps.join()===notebook(id).steps.join(),'example steps')
 ensure(fits(),'example width')
 click('.readingbar button:first-child')
 const [key,trial]=L.trial
 click('.netTrial button')
 ensure(!panel.open && values[key]===trial,'changed '+key)
 studio.tools.jump(1)
 const saved=JSON.stringify([values,pos,studio.viewState()])
 click('#more')
 all('.readingbar button',content).at(-2).click()
 ensure(content.querySelector('.firstDiff') && fits(),'comparison')
 panel.close()
 click('#challenge')
 all('.reviewAnswers button',content)[L.review.answer].click()
 click('.reviewLaunch')
 ensure(reviewMatches(L.review) && pos===L.review.step && !$('reviewWalk').hidden,'launch')
 click('#reviewWalk .walkRestore')
 ensure(JSON.stringify([values,pos,studio.viewState()])===saved,'restore changes')
 ensure(!panel.open && $('reviewWalk').hidden && document.body.scrollWidth<=innerWidth+1,'restore bounds')
 return L.needs.length
}"""


with sync_playwright() as pw:
    opt = dict(executable_path='/usr/bin/chromium', args=['--no-sandbox', '--disable-webgl']) if engine == 'chromium' else {}
    with getattr(pw, engine).launch(**opt) as browser:
        w,h = map(int,size.split('x'))
        p = browser.new_page(viewport=dict(width=w, height=h), reduced_motion='reduce',
                             is_mobile=engine!='firefox' and w<900, has_touch=w<900)
        p.set_default_timeout(20000)
        p.on('pageerror', lambda e:errors.append(str(e)))
        denied = []
        if url.startswith('file:'):
            p.context.route(re.compile(r'^https?://'), lambda route: (denied.append(route.request.url),route.abort()))
        p.goto(url+'#thu-suc-577')
        if url.endswith('.html'):
            p.context.set_offline(True)
        p.evaluate('document.fonts.ready')
        p.wait_for_selector('#panel.challengeDialog[open]')
        p.evaluate('prefs.words=true;prefs.large=true;setPrefs()')
        refs = 0
        for i in range(577,769):
            if i!=577:
                p.evaluate("id=>{location.hash='thu-suc-'+id}",i)
            p.wait_for_function("id=>!!L && index===id && panel.open && panel.classList.contains('challengeDialog')",arg=i)
            refs += p.evaluate(check,i)
            assert not errors and not denied, (i,errors,denied)
            if i%48==0:
                print(engine, size, i-576, 'exercise hashes, glossary terms, examples, edits and returns OK',flush=True)
        print(engine, size, refs, 'prerequisite links match the lesson definitions')
