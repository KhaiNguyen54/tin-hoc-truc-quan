from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-webgl'])
 page=b.new_page(viewport={'width':1366,'height':768},reduced_motion='reduce')
 page.set_default_timeout(4000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 # Navigation may also start the browser's font and graphics services.
 # Only the initial document uses Playwright's normal navigation timeout.
 page.goto(os.environ.get('BOOK_URL','http://127.0.0.1:3000/')+'#bai-17',timeout=30000)
 page.wait_for_function('!!L && !!studio')
 ev=page.evaluate
 ev('document.fonts.ready')
 print(ev("courses.map(arr=>arr.length)"),flush=True)
 issues=[]
 for w,h in [(1366,768),(360,740)]:
  page.set_viewport_size(dict(width=w,height=h))
  for i in ev("order"):
   r=ev("""async i=>{await go(i);let a=[]
   function checkNumbers(){
    const wanted=visibleStats(frames[pos]).map(String)
    const text=all('#stats>span').map(cell=>cell.textContent)
    if(JSON.stringify(text)!==JSON.stringify(wanted))a.push('incorrect numbers on step '+pos)
    if(innerWidth<=940)for(const id of ['stats','caption']){
     const box=$(id)
     if(box.scrollWidth>box.clientWidth+1)a.push('clipped '+id+' on step '+pos)
    }
   }
   checkNumbers()
   if(document.body.scrollWidth>innerWidth)a.push("wide")
   if(innerWidth>940&&document.body.scrollHeight>innerHeight+6)a.push("tall "+document.body.scrollHeight)
   if(!$('graphic').querySelector('canvas')||!(L.flat?studio.objects.some(o=>o.draggable):studio.objects.some(o=>o.userData.drop)))a.push('no model')
   if(innerWidth>940){
   for(const node of all('.shell *')){
    const box=node.getBoundingClientRect()
    if(!box.width||!box.height||node.closest('.srOnly'))continue
    const id=node.id||node.className||node.tagName
    if(node.matches('button,input,select,a')){
     if(Math.min(box.width,box.height)<35.9)a.push('small control '+id)
     if(!node.textContent.trim()&&!node.title&&!node.matches('input'))a.push('no title '+id)
    }
    if([...node.childNodes].some(t=>t.nodeType===3&&t.nodeValue.trim())&&
       parseFloat(getComputedStyle(node).fontSize)<12.99)a.push('small text '+id)
   }
   const terms=all('#lesson .term')
   for(const [n,term] of terms.entries()){
    const r=term.getBoundingClientRect()
    if(!term.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))a.push('covered '+term.textContent)
    for(const other of terms.slice(n+1)){
     const b=other.getBoundingClientRect()
     if(Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top)>1&&
        Math.min(r.right,b.right)-Math.max(r.left,b.left)>1)a.push('overlap '+term.textContent+' '+other.textContent)
    }
   }
   $('more').click()
   all('.readingbar button').at(-2).click();if(all('.trace').length!==frames.length)a.push('trace');all('.trace').at(-1).click()
   if(pos!==frames.length-1)a.push('jump')
   checkNumbers()
   const passed=prefs.passed.includes(i),wrong=$('choices').children[(L.quiz[2]+1)%L.quiz[1].length]
   wrong.click()
   if(!wrong.classList.contains('bad')||!panel.open||!content.textContent.includes(L.quiz[3])||
      passed!==prefs.passed.includes(i))a.push('incorrect prediction')
   panel.close()
   $('choices').children[L.quiz[2]].click();if(!prefs.passed.includes(i))a.push("quiz");panel.close()
   }
   return a}""",i)
   if r:issues.append((i,w,r));print(i,w,r,flush=True)
 assert not issues,issues
 assert not errors,errors
 print('errors',errors[:5],flush=True)
