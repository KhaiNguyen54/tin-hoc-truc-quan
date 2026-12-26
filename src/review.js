// In-memory answers are independent of the opening quiz and exported progress.
// Only the active lesson retains a snapshot, which may contain private assembly.
const reviewPicks=new Map()
let reviewReturn=null
const reviewMatches=task=>L.params.every(p=>values[p.name]===(task.inputs[p.name]??p.value))

function openReview(){
 dialog('Thử sức · '+L.title,'<article></article>','reading challengeDialog')
 reviewCase(content.firstChild,L.review,true)
}

// The URL contains only the stable lesson ID, never answers or custom input.
function addReviewShare(tools){
 if(!/^https?:$/.test(location.protocol))return
 const url=location.origin+location.pathname+'#thu-suc-'+index
 const copy=reviewButton(tools,'reviewShare','Sao chép liên kết đề',async()=>{
  try{
   await navigator.clipboard.writeText(url)
   copy.textContent='Đã sao chép liên kết'
  }catch{
   if(!copy.isConnected)return
   const field=document.createElement('input')
   field.readOnly=true
   field.setAttribute('aria-label','Liên kết đề Thử sức')
   field.value=url
   copy.replaceWith(field)
   field.focus()
   field.select()
  }
 })
 copy.setAttribute('aria-live','polite')
}

function showReviewModel(data,step){
 panel.close()
 if(L.params.every(p=>values[p.name]===data[p.name])){
  stopPlayback()
  pos=step
  draw()
 }else{
  values=data
  inputs()
  calc(step)
 }
 ping()
 $('counter').focus({preventScroll:true})
 if(small.matches&&!big.open)$('lab').scrollIntoView()
}

function restoreReview(){
 const {data,step}=reviewReturn
 reviewReturn=null
 showReviewModel(data,step)
}

function reviewButton(parent,cls,caption,action){
 const button=parent.appendChild(document.createElement('button'))
 button.type='button'
 button.className=cls
 button.textContent=caption
 button.onclick=action
 return button
}

// The explanation follows the same trace as play/rewind, dragging and the
// keyboard reader.
function syncReviewWalk(){
 const walk=$('reviewWalk')
 const active=reviewReturn&&reviewPicks.has(index)&&reviewMatches(L.review)
 if(!active){
  if(!walk.hidden){
   walk.hidden=true
   delete walk.dataset.current
   walk.parentNode.classList.remove('solving')
   walk.replaceChildren()
  }
  return
 }
 const {solution}=L.review
 if(walk.hidden){
  walk.hidden=false
  walk.parentNode.classList.add('solving')
  walk.innerHTML='<div class="reviewParts" role="group" aria-label="Các bước giải"><strong>Lời giải</strong></div>'+
   '<div class="reviewNote" role="status" aria-atomic="true"></div>'
  const parts=walk.firstChild
  solution.forEach(([step],i)=>{
   const button=reviewButton(parts,'reviewPart',i+1,()=>studio.tools.jump(step))
   button.setAttribute('aria-label','Phần '+(i+1)+' · Mô hình ở bước '+step)
  })
  const restore=reviewButton(parts,'walkRestore','Trở về',restoreReview)
  label(restore,'Trở về dữ liệu trước khi thử')
 }
 const current=solution.findIndex(([step])=>step===pos)
 if(+walk.dataset.current===current)return
 walk.dataset.current=current
 all('.reviewPart',walk).forEach((b,i)=>b.setAttribute('aria-current',i===current?'step':'false'))
 walk.lastChild.textContent=current<0?'Chọn một phần lời giải để xem lại mốc tương ứng.':solution[current][1]
}

function reviewCase(article,task,standalone=false){
 const box=document.createElement(standalone?'section':'details')
 box.className='reviewCase'
 const heading=standalone?'<h3>'+esc(task.title)+'</h3>':'<summary>Thử sức · '+esc(task.title)+'</summary>'
 box.innerHTML=heading+'<p>'+esc(task.question)+'</p>'+
  '<div class="reviewAnswers">'+task.choices.map((s,i)=>
   '<button type="button" aria-pressed="false"><b>'+String.fromCharCode(65+i)+'</b>'+esc(s)+'</button>').join('')+'</div>'+
  '<div class="reviewResult"><b role="status" aria-atomic="true"></b></div>'+
  '<div class="reviewTools"></div>'
 if(standalone)article.append(box)
 else article.querySelector('.worked').after(box)
 const choices=all('.reviewAnswers button',box)
 const result=box.querySelector('.reviewResult'),status=result.firstChild
 const tools=box.querySelector('.reviewTools')

 function checkpoint(parent,step){
  const end=step===task.step
  const link=reviewButton(parent,end?'reviewLaunch':'reviewStep',
   (end?'Nạp dữ liệu và xem bước ':'Xem mô hình ở bước ')+step,()=>{
    const data=Object.fromEntries(L.params.map(p=>[p.name,task.inputs[p.name]??p.value]))
    if(!reviewReturn)reviewReturn={data:{...values},step:pos}
    showReviewModel(data,step)
   })
  link.dataset.step=step
  link.insertAdjacentHTML('afterbegin',icon('cube'))
 }
 function render(i){
  const answered=Number.isInteger(i)
  choices.forEach((b,j)=>{
   b.setAttribute('aria-pressed',j===i)
   b.classList.toggle('missed',j===i&&i!==task.answer)
  })
  if(answered){
   const correct=i===task.answer
   reviewPicks.set(index,i)
   status.className=correct?'rightAnswer':'wrongAnswer'
   status.textContent=(correct?'Chính xác. ':'Đáp án đúng là ')+
    String.fromCharCode(65+task.answer)+'. '+task.choices[task.answer]
   // Changing an answer should not replace the live region or step controls.
   if(status.nextSibling)return
   const steps=result.appendChild(document.createElement('ol'))
   steps.className='worked reviewSteps'
   for(const [step,why] of task.solution){
    const item=steps.appendChild(document.createElement('li'))
    item.textContent=why
    checkpoint(item,step)
   }
   if(task.limit)result.appendChild(document.createElement('p')).textContent=task.limit
   tools.replaceChildren()
   reviewButton(tools,'reviewAgain','Làm lại',()=>{
    reviewPicks.delete(index)
    render()
    choices[0].focus()
   })
  }else{
   status.textContent=''
   while(status.nextSibling)status.nextSibling.remove()
   tools.replaceChildren()
   checkpoint(tools,task.step)
  }
  if(reviewReturn){
   reviewButton(tools,'reviewRestore','Trở về dữ liệu trước khi thử',restoreReview)
   syncReviewWalk()
  }
  if(standalone)addReviewShare(tools)
 }
 choices.forEach((b,i)=>b.onclick=()=>render(i))
 render(reviewPicks.get(index))
}
