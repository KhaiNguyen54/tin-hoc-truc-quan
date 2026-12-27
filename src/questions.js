// Learners opt in to a private note. Never include editor code, inputs,
// simulation output or identifying device data in a note or progress file.
const questionsKey='tinhoc3d.questions.v1'
let tabNotes
function readNotes(){
 if(tabNotes)return tabNotes
 try{
  const data=JSON.parse(localStorage.getItem(questionsKey)||'{}')
  const notes={}
  for(const [key,value] of Object.entries(data)){
   if(!order.includes(+key)||key!==String(+key)||!Number.isSafeInteger(value?.step)||value.step<0||
      typeof value.term!=='string'||value.term.length>80||
      typeof value.question!=='string'||value.question.length>500)continue
   notes[key]={step:value.step,term:value.term,question:value.question}
  }
  return notes
 }catch{return {}}
}
function changeNote(id,value){
 const notes=readNotes()
 if(value)notes[id]=value
 else delete notes[id]
 try{
  if(Object.keys(notes).length)localStorage.setItem(questionsKey,JSON.stringify(notes))
  else localStorage.removeItem(questionsKey)
  tabNotes=null
  return true
 }catch{tabNotes=notes;return false}
}
function addQuestion(parent){
 const id=index
 const box=parent.appendChild(document.createElement('details'))
 box.className='studyQuestion'
 box.innerHTML='<summary>Ghi chỗ chưa hiểu</summary>'
 box.ontoggle=()=>{
  if(!box.open||box.children.length>1||!box.isConnected||id!==index)return
  const prior=readNotes()[id]
  box.insertAdjacentHTML('beforeend',`<form>
    <p>Ghi một câu hỏi cho bài này. Bạn có thể xem lại hoặc tải ghi chú trong Tùy chỉnh. Sách không tự gửi cho ai.</p>
    <label>Bước mô phỏng<input name="step" required type="number" min="0" inputmode="numeric"></label>
    <label>Thuật ngữ còn lạ<input name="term" type="text" maxlength="80" autocomplete="off"></label>
    <label>Điều bạn muốn hỏi<textarea name="question" rows="3" maxlength="500" autocomplete="off"></textarea></label>
    <button type="submit" class="saveNote">Lưu ghi chú</button>
    <button type="button" class="currentStep">Lấy bước hiện tại</button>
    <p class="noteFeedback" aria-live="polite"></p></form>`)
  const form=box.lastChild,{step,term,question}=form.elements
  const result=form.querySelector('.noteFeedback')
  const current=()=>{step.max=frames.length-1;step.value=pos}
  current()
  if(prior){
   step.value=prior.step;term.value=prior.term;question.value=prior.question
   result.textContent='Đang sửa ghi chú đã lưu cho bài này.'
  }
  form.querySelector('.currentStep').onclick=()=>{current();step.focus()}
  form.oninput=()=>{result.textContent=''}
  form.onsubmit=e=>{
   e.preventDefault()
   const item={step:step.valueAsNumber,term:term.value.trim(),question:question.value.trim()}
   if(!item.term&&!item.question){
    result.textContent='Hãy ghi một thuật ngữ hoặc câu hỏi.'
    term.focus();return
   }
   const stored=changeNote(id,item)
   result.textContent=stored?'Đã lưu trên trình duyệt này ở bước '+item.step+'.':
    'Chỉ lưu được trong tab này. Hãy tải ghi chú trước khi đóng.'
  }
 }
}
function noteLibrary(){
 const box=document.createElement('details')
 box.className='noteLibrary'
 box.innerHTML='<summary>Ghi chú đã lưu</summary><div></div>'
 content.querySelector('hr').before(box)
 const body=box.lastChild
 function show(){
  const notes=readNotes(),ids=order.filter(id=>notes[id])
  body.replaceChildren()
  if(!ids.length){
   body.textContent='Trong Đọc mô hình hoặc Lý thuyết, mở Ghi chỗ chưa hiểu để ghi thuật ngữ và câu hỏi cho từng bài.'
   return
  }
  const download=body.appendChild(document.createElement('button'))
  download.textContent='Tải '+ids.length+' ghi chú (.txt)'
  download.className='primary'
  const text=id=>{
   const {step,term,question}=notes[id]
   return [lessons[id].title+' · #bai-'+id+' · Bước '+step,term&&'Thuật ngữ — '+term,question].filter(Boolean).join('\n')
  }
  download.onclick=()=>{
   const url=URL.createObjectURL(new Blob([ids.map(text).join('\n\n')],{type:'text/plain;charset=utf-8'}))
   const a=document.createElement('a')
   a.href=url;a.download='tin-hoc-ghi-chu.txt';a.click()
   setTimeout(()=>URL.revokeObjectURL(url),15000)
  }
  for(const id of ids){
   const row=body.appendChild(document.createElement('section'))
   row.appendChild(document.createElement('p')).textContent=text(id)
   const open=row.appendChild(document.createElement('button'))
   open.textContent='Mở bài'
   label(open,'Mở bài '+lessons[id].title)
   open.onclick=()=>{panel.close();go(id)}
   const remove=row.appendChild(document.createElement('button'))
   remove.textContent='Xóa ghi chú'
   label(remove,'Xóa ghi chú '+lessons[id].title)
   remove.onclick=()=>{
    if(!confirm('Xóa ghi chú cho bài '+lessons[id].title+'?'))return
    changeNote(id,null);show();box.firstChild.focus()
   }
  }
 }
 box.ontoggle=()=>{if(box.open)show()}
}
