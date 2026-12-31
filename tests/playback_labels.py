"""Exercise visible playback labels at narrow, landscape and tablet widths."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = os.getenv('BOOK_URL', 'http://127.0.0.1:3000/')
engine = os.getenv('BROWSER', 'chromium')
shots = os.getenv('DESK_SHOTS')
errors = []
sizes = [(320,568), (350,630), (360,740), (390,664), (410,780), (411,720), (480,320),
         (529,528), (560,740), (561,740), (568,320), (667,375), (740,360), (810,1080),
         (844,390), (940,700)]
# Test actual text boxes. A button can be 44px tall while its label is
# hidden by font-size:0, or aligned outside the button due to its icon.
check = """()=>{
 const rows=[]
 const strip=$('playback').getBoundingClientRect()
 for(const b of all('#playback button')){
  const r=b.getBoundingClientRect(),name=b.id
  const row={name,w:r.width,h:r.height,x:r.x,text:b.innerText.trim()}
  rows.push(row)
  if(r.left<strip.left-1||r.right>strip.right+1||r.width<35.5||r.height<43.5||
     r.left< -1||r.right>innerWidth+1||b.scrollWidth>b.clientWidth+1||
     b.scrollHeight>b.clientHeight+1||r.top<strip.top-1||r.bottom>strip.bottom+1)
   row.problem='bounds'
  if(name==='reset')continue
  const walker=document.createTreeWalker(b,NodeFilter.SHOW_TEXT)
  const labels=[]
  for(let t;t=walker.nextNode();){
   if(!t.data.trim()||t.parentElement.closest('svg'))continue
   const range=new Range()
   range.selectNodeContents(t)
   const boxes=[...range.getClientRects()]
   if(!boxes.length||boxes.some(v=>v.height<10||v.left<r.left-1||v.right>r.right+1||v.top<r.top-1||v.bottom>r.bottom+1))
    row.problem='label'
   labels.push(t.data.trim())
  }
  if(!labels.length||name==='next'&&labels.join(' ')!=='Từng bước'||
     name==='back'&&labels.join(' ')!=='Lùi')row.problem='missing'
 }
 if(rows.length!==5||strip.height>95||rows.some((v,i)=>i&&v.x<rows[i-1].x+rows[i-1].w-1))
  rows.push({problem:'wrapped controls',height:strip.height})
 return rows
}"""


def inspect(page, size, zoom, state):
    rows = page.evaluate(check)
    if any('problem' in row for row in rows):
        errors.append((size, zoom, state, rows))
        print('FAIL', size, zoom, state, rows, flush=True)


with sync_playwright() as p:
    options = dict(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-webgl']) if engine == 'chromium' else {}
    with getattr(p,engine).launch(**options) as browser:
        page = browser.new_page(viewport={'width':320,'height':568}, has_touch=True,
                                is_mobile=engine!='firefox', reduced_motion='reduce')
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(url+'#bai-17')
        page.wait_for_function('!!L&&index===17&&studio.canvas.width>1')
        page.evaluate('document.fonts.ready')
        for w,h in sizes:
            page.set_viewport_size(dict(width=w,height=h))
            page.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
            for zoom in (False,True):
                page.evaluate("()=>{$('reset').click();$('lab').scrollIntoView({behavior:'instant'})}")
                if zoom:
                    page.evaluate("$('zoom').click()")
                    page.wait_for_function('big.open')
                page.evaluate('document.fonts.ready')
                inspect(page,(w,h),zoom,'start')
                if shots and w in (320,390,480,561,844):
                    page.screenshot(path=str(Path(shots)/f'labels-{engine}-{w}-{int(zoom)}.png'))
                page.evaluate("""()=>{
                  $('speed').click()
                  if(spd!==1.5)throw Error('initial speed')
                  $('play').click()
                  if(!run||$('play').textContent!=='Dừng')throw Error('playback')
                }""")
                inspect(page,(w,h),zoom,'running')
                page.evaluate("""()=>{
                  stopPlayback()
                  $('speed').click()
                  $('speed').click()
                  studio.tools.jump(frames.length-1)
                  if(spd!==.5||$('play').textContent!=='Chạy lại')throw Error('end of playback')
                }""")
                inspect(page,(w,h),zoom,'finished')
                page.evaluate("()=>{$('speed').click();if(big.open)$('zoom').click()}")
        assert not errors, errors[:1]
        print(engine,browser.version,len(sizes),'sizes, normal and expanded, start/run/replay, all labels visible')
