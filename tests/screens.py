from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-webgl'])
 page=b.new_page(viewport={'width':1366,'height':768},reduced_motion='reduce')
 page.set_default_timeout(4000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(os.environ.get('BOOK_URL','http://127.0.0.1:3000/')+'#bai-17')
 page.wait_for_function('!!L && !!studio')
 ev=page.evaluate
 ev('document.fonts.ready')
 print(ev("courses.map(arr=>arr.length)"),flush=True)
 issues=[]
 for w,h in [(1366,768),(360,740)]:
  page.set_viewport_size(dict(width=w,height=h))
  for i in ev("order"):
   r=ev("""async i=>{await go(i);let a=[]
   if(document.body.scrollWidth>innerWidth)a.push("wide")
   if(innerWidth>940&&document.body.scrollHeight>innerHeight+6)a.push("tall "+document.body.scrollHeight)
   if(!$('graphic').querySelector('canvas')||!(L.flat?studio.objects.some(o=>o.draggable):studio.objects.some(o=>o.userData.drop)))a.push('no model')
   if(innerWidth>940){
   $('more').click()
   all('.readingbar button').at(-2).click();if(all('.trace').length!==frames.length)a.push('trace');all('.trace').at(-1).click()
   if(pos!==frames.length-1)a.push('jump')
   $('choices').children[L.quiz[2]].click();if(!prefs.passed.includes(i))a.push("quiz");panel.close()
   }
   return a}""",i)
   if r:issues.append((i,w,r));print(i,w,r,flush=True)
 assert not issues,issues
 assert not errors,errors
 print('errors',errors[:5],flush=True)
