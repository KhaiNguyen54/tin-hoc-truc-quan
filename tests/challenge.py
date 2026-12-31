"""Run every 2D/3D exercise link and reader checkpoint. Set WIDTH=480 HEIGHT=320
EXPANDED=1 to check the full-screen phone layout with large text as well.
"""
import os
from playwright.sync_api import sync_playwright

url = os.getenv("BOOK_URL", "http://127.0.0.1:3000/")
engine = os.getenv("BROWSER", "chromium")
width = int(os.getenv("WIDTH", 360))
gpu = os.getenv("GPU") == "1"
touch = width < 941
height = int(os.getenv("HEIGHT", 740 if touch else 768))
expanded = os.getenv("EXPANDED") == "1"
# Optional comma-separated subset to recheck a particular pack on a phone.
subset = [int(i) for i in os.getenv("LESSONS", "").split(",") if i]

exercise = """async ({ids,expanded})=>{
  const expected = prefs.passed.join(), surfaces = new Map()
  let links=0, tallest=0, tallestId
  for(const id of ids){
    const check=(ok,msg)=>{if(!ok)throw Error(id+' · '+msg)}
    const click=sel=>document.querySelector(sel).click()
    await go(id,false)
    check(index===id && $('reviewWalk').hidden && !panel.open,'load')
    const canvas = studio.canvas, type = !!L.flat
    if(surfaces.has(type))check(surfaces.get(type)===canvas,'reused canvas')
    surfaces.set(type,canvas)
    const task=L.review, answer=task.answer, saved=JSON.stringify(values), original=pos
    const steps=task.solution
    const inView=el=>{
      const r=el.getBoundingClientRect()
      return r.width>=30&&r.height>=30&&r.x>=-1&&r.y>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1
    }
    function layout(){
      if(!expanded)return
      check(big.open && big.scrollWidth<=big.clientWidth+1 && big.scrollHeight<=big.clientHeight+1,'expanded bounds')
      check([canvas,$('zoom'),$('challenge'),$('counter'),$('playback'),$('readScene')].every(inView),'controls offscreen')
      check(canvas.getBoundingClientRect().bottom<=$('playback').getBoundingClientRect().top+1,'covered model')
      const details=$('labDetails')
      check(details.clientHeight>=60 && details.scrollWidth<=details.clientWidth+1,'explanation bounds')
      check(all('#lab button').every(b=>!b.offsetWidth||b.scrollWidth<=b.clientWidth+2),'clipped button')
    }
    if(expanded){click('#zoom');layout()}
    click('#challenge')
    check(panel.open && content.textContent.includes(task.question),'question')
    const buttons=all('.reviewAnswers button',content)
    check(buttons.length===3 && !content.querySelector('.reviewSteps'),'fresh attempt')
    const result=content.querySelector('.reviewResult [role=status]')
    buttons[(answer+1)%3].click()
    check(result.textContent.includes('Đáp án đúng') && result.textContent.includes(task.choices[answer]),'feedback')
    buttons[answer].click()
    check(result.isConnected && result.textContent.includes('Chính xác'),'live correction')
    check(pos===original && JSON.stringify(values)===saved,'answer changed input')
    check(content.querySelectorAll('.reviewSteps li').length===task.solution.length,'explanations')
    check(panel.scrollWidth<=panel.clientWidth+1,'dialog overflow')
    const matches=()=>L.params.every(p=>values[p.name]===(task.inputs[p.name]??p.value))
    let trace
    for(const [step,why] of steps){
      if(!panel.open)click('#challenge')
      const linksInBox=all('.reviewSteps button',content)
      check(linksInBox.length===steps.length,'missing link')
      const link=linksInBox.find(b=>+b.dataset.step===step)
      check(link?.parentNode.textContent.includes(why),'link placement '+step)
      link.click()
      check(!panel.open && !run && pos===step && matches() && frames[pos],'jump '+step)
      check(!trace || frames===trace,'recomputed the same trace')
      trace=frames
      check(canvas.isConnected && canvas===studio.canvas && studio.objects.length>0,'model')
      check($('explanation').textContent===frames[pos].msg,'caption '+step)
      const part=steps.findIndex(([at])=>at===step)+1
      check($('spokenStep').textContent==='Bước '+step+'. '+spokenMath('Phần '+part+'. '+why)+' '+
        spokenMath(frames[pos].msg),'spoken solution and caption '+step)
      check(!$('reviewWalk').hidden && $('reviewWalk').lastChild.innerText===why,'live solution '+step)
      check($('reviewWalk').scrollWidth<=$('reviewWalk').clientWidth+1 &&
        document.documentElement.scrollWidth<=innerWidth+1,'page overflow '+step)
      check($('lab').querySelector('.heading').scrollWidth<=$('lab').querySelector('.heading').clientWidth+1,'controls')
      layout()
      if(document.body.scrollHeight>tallest){tallest=document.body.scrollHeight;tallestId=id}
      links++
    }
    const parts=all('.reviewPart',$('reviewWalk'))
    check(parts.length===task.solution.length,'step controls')
    for(let i=parts.length-1;i>=0;i--){
      const [step,why]=task.solution[i]
      parts[i].click()
      check(parts[i].getAttribute('aria-current')==='step' && pos===step,'part '+i)
      check($('reviewWalk').lastChild.innerText===why && frames===trace,'replay '+i)
    }
    click('#readScene')
    const reader=$('readerReview'), spoken=all('.reviewPart',reader)
    check(panel.open && !reader.hidden && spoken.length===steps.length,'reading controls')
    for(const [i,[step,why]] of steps.entries()){
      spoken[i].click()
      check(spoken[i].getAttribute('aria-current')==='step' && +$('readerSeek').value===step &&
        pos===step && frames===trace && matches(),'reading step '+i)
      check(reader.lastChild.innerText===why && $('reviewWalk').lastChild.innerText===why &&
        content.querySelector('.sceneStatus').textContent.includes(spokenMath(why)),'reading solution '+i)
      check(panel.scrollWidth<=panel.clientWidth+1,'reading overflow '+i)
    }
    click('#readerReview .walkRestore')
    check(!panel.open && $('reviewWalk').hidden && JSON.stringify(values)===saved && pos===original,'restore')
    if(expanded)click('#zoom')
    click('#challenge')
    check(content.querySelector('.reviewAnswers [aria-pressed=true]')?.textContent.includes(task.choices[answer]),'lost selection')
    click('.reviewAgain')
    check(!content.querySelector('.reviewSteps,.reviewAnswers [aria-pressed=true]'),'reset')
    panel.close()
    check(expected===prefs.passed.join(),'changed prediction progress')
  }
  return {links,tallest,tallestId}
}"""


def walkthrough(page):
    """Real pointer, touch or keyboard events, including an edited RISC-V program."""
    ev = page.evaluate
    click = page.tap if touch else page.click
    page.wait_for_function("index===17 && panel.open && panel.classList.contains('challengeDialog')")
    assert ev("content.textContent.includes(L.review.question) && !content.querySelector('.reviewSteps')")
    if url.startswith(("http://", "https://")):
        # Test success and the selectable fallback without using the system clipboard.
        ev("""Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
                writeText:async text=>{window.copyResult=text}
            }})""")
        click(".reviewShare")
        page.wait_for_function("window.copyResult")
        assert ev("copyResult===location.origin+location.pathname+'#thu-suc-17'")
        ev("()=>{navigator.clipboard.writeText=async()=>{throw Error('blocked')}}")
        click(".reviewShare")
        page.wait_for_selector(".reviewTools input[readonly]")
        assert ev("""document.activeElement.value===copyResult &&
            document.activeElement.selectionStart===0 &&
            document.activeElement.selectionEnd===copyResult.length""")
        ev("delete navigator.clipboard")
    else:
        assert not page.locator(".reviewShare").count()
    click("#close")
    page.wait_for_function("!panel.open && location.hash==='#bai-17'")
    field = page.locator("#params input[name=a]")
    field.fill("2, 4, 1, 3, 5")
    field.press("Enter")
    ev("studio.tools.jump(2)")
    click("#more")
    click(".reviewLink")
    click(".reviewLaunch")
    assert ev("pos===L.review.step && !panel.open && $('reviewWalk').hidden")
    click("#challenge")
    click(".reviewRestore")
    assert ev("pos===2 && values.a==='2, 4, 1, 3, 5'")
    ev("go(468,false)")
    click("#editRV")
    page.locator("#rvSource").fill("li t0, 4\naddi t1,t0,2")
    click("#rvRun")
    ev("studio.tools.jump(1)")
    source = ev("values.source")
    assert source
    click("#zoom")
    click("#challenge")
    page.locator(".reviewAnswers button").nth(ev("L.review.answer")).press("Enter")
    click(".reviewLaunch")
    assert ev("big.open && !values.source && pos===L.review.step")
    assert ev("big.scrollWidth<=big.clientWidth+1")
    page.locator(".reviewPart").first.press("Enter")
    assert ev("pos===L.review.solution[0][0]")
    click(".walkRestore")
    assert ev("values.source") == source and ev("pos===1 && frames[pos].state.regs[5]===4")
    click("#zoom")
    click("#challenge")
    click(".reviewAgain")
    page.keyboard.press("Escape")
    page.wait_for_function("!panel.open")
    ev("go(571,false)")
    click("#challenge")
    click(".reviewAnswers button")
    click(".reviewLaunch")
    assert ev("!$('reviewWalk').hidden")
    # Edited input ceases to match the exercise. Do not keep showing stale math.
    ev("studio.tools.set('tokens',3)")
    assert ev("$('reviewWalk').hidden")
    click("#challenge")
    click(".reviewRestore")
    click("#challenge")
    click(".reviewAgain")
    click("#close")


with sync_playwright() as pw:
    kind = getattr(pw, engine)
    config = {}
    if engine == "chromium":
        config.update(executable_path="/usr/bin/chromium", args=[
            "--no-sandbox", "--enable-unsafe-swiftshader" if gpu else "--disable-webgl"])
    elif engine == "webkit":
        config["executable_path"] = kind.executable_path
    browser = kind.launch(**config)
    page = browser.new_page(viewport={"width": width, "height": height},
                            has_touch=touch, is_mobile=touch and engine != "firefox",
                            reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(15000)
    page.goto(url+"#thu-suc-17")
    page.wait_for_function("!!studio && !!L")
    page.evaluate("document.fonts.ready")
    if url.endswith(".html"):
        page.context.set_offline(True)
    if engine == "chromium":
        assert page.evaluate("!!studio.renderer") == gpu
    walkthrough(page)
    if expanded:
        page.evaluate("prefs.large=true;setPrefs()")
    ids = subset or page.evaluate("order")
    links, tallest = 0, (0, 0)
    for i in range(0, len(ids), 8):
        result = page.evaluate(exercise, dict(ids=ids[i:i+8], expanded=expanded))
        links += result["links"]
        tallest = max(tallest, (result["tallest"], result["tallestId"]))
        assert not errors, errors
        if i % 96 == 0:
            print(engine, width, i, ids[i], "OK", flush=True)
    print(engine, browser.version, (width, height), "WebGL" if page.evaluate("!!studio.renderer") else "CPU",
          len(ids), "lessons", links, "links verified in the model and reader, tallest", tallest)
    browser.close()
