// The text controls call the same per-object handlers as ray casting. No
// duplicate simulation, click coordinates or pixel analysis are involved.
function sceneChoices(container,viewer,lastStep,activate){
 const {items,labels}=viewer.describe()
 const descriptions=[]
 const actions=[]
 for(const {id,name,labels:tags,click,draggable} of items){
  let caption=name.replace(/^(?:Xem|Đến) bước (\d+)$/,(_,n)=>'Xem bước '+Math.min(+n,lastStep))
  if(click&&draggable)caption=caption.replace(/^Kéo (?:ngang )?để đổi /i,'Đổi ')
  // A workshop dial and its value plate cycle the exact same parameter.
  if(id==='dial'&&actions.some(a=>a.caption===caption))continue
  const text=[caption,...tags.filter(t=>t!==caption&&'Đổi '+t!==caption)].filter(Boolean).join(' · ')
  if(click)actions.push({caption,title:text||'Vật thể '+(actions.length+1),click})
  else if(text)descriptions.push(text)
 }
 // Keep repeated equal values. They can belong to different registers or cells.
 const seen=new Map()
 for(const {title} of actions)seen.set(title,(seen.get(title)||0)+1)
 const list=container.querySelector('.objectChoices')
 const remaining=container.querySelector('.objectNotes')
 const count=new Map()
 actions.forEach(({title,click},i)=>{
  const button=list.children[i]||list.appendChild(document.createElement('button'))
  const n=(count.get(title)||0)+1
  count.set(title,n)
  button.type='button'
  button.textContent=title+(seen.get(title)>1?' · '+n+'/'+seen.get(title):'')
  button.onclick=()=>activate(click,i)
 })
 while(list.children.length>actions.length)list.lastChild.remove()
 list.hidden=!actions.length
 const other=[...descriptions,...labels]
 remaining.textContent=other.join('  ·  ')
 remaining.hidden=!other.length
 container.hidden=!other.length&&!actions.length
}
function openSceneReader(){
 if(!L||labOpened||!commit())return
 dialog('Đọc mô hình',`<section class="sceneReader">
  <h3>`+esc(L.title)+`</h3>
  <div class="stepControl">
   <button id="readerPrev">Lùi</button>
   <label><span id="readerAt"></span><input type="range" id="readerSeek" min="0" aria-label="Chọn bước"></label>
   <button id="readerNext">Tiến</button>
  </div>
  <div class="sceneStatus" role="status" aria-atomic="true"></div>
  <div class="sceneCode"></div>
  <details class="sceneFields"><summary>Đổi dữ liệu</summary>
   <form id="readerInputs" novalidate></form>
   <div id="readerError" role="alert"></div>
  </details>
  <section class="objectReader">
   <h4>Vật thể trên mô hình</h4>
   <p>Chọn một nút để thao tác như khi chạm vào vật thể. Dùng Đổi dữ liệu để nhập giá trị thay cho thao tác kéo.</p>
   <div class="objectChoices"></div><p class="objectNotes"></p>
  </section>
  <button id="readerTrace">So sánh và xem tất cả các bước `+icon('right')+`</button>
 </section>`,'sceneDialog')
 const reader=content.firstChild,form=$('readerInputs'),seek=$('readerSeek')
 const prev=$('readerPrev'),next=$('readerNext'),status=reader.querySelector('.sceneStatus')
 function populate(){
  const fields=parameterFields(true)
  update('readerError','')
  form.parentElement.hidden=!fields
  form.innerHTML=fields+'<button type="submit" class="primary">Áp dụng</button> <button type="button">Dữ liệu mẫu</button>'
  form.lastChild.onclick=()=>{defaults();populate();refresh();form.parentElement.querySelector('summary').focus()}
 }
 function refresh(){
  const frame=frames[pos],last=frames.length-1
  const progress='Bước '+pos+' / '+last
  update('readerAt',progress)
  seek.max=last;seek.value=pos;seek.disabled=!last
  seek.setAttribute('aria-valuetext','Bước '+pos+' trên '+last)
  prev.setAttribute('aria-disabled',pos===0)
  next.setAttribute('aria-disabled',pos===last)
  status.innerHTML='<span class="srOnly">'+progress+'. </span>'+esc(frame.msg)+
   '<ul>'+frame.stats.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>'
  reader.querySelector('.sceneCode').innerHTML='Dòng '+(frame.line+1)+'<code>'+esc(currentCode()[frame.line].trim())+'</code>'
  sceneChoices(reader.querySelector('.objectReader'),studio,last,(action,i)=>{
   const old={...values}
   action()
   if(reader!==content.firstChild||!panel.open)return
   // set() mutates values in place. Restore the fields from the simulation
   // on object edits, but never destroy the active navigation control.
   if(L.params.some(p=>old[p.name]!==values[p.name]))populate()
   refresh()
   const selected=reader.querySelector('.objectChoices').children[i]
   ;(selected||seek).focus()
  })
 }
 const move=to=>{if(to>=0&&to<frames.length&&to!==pos){studio.tools.jump(to);refresh()}}
 prev.onclick=()=>move(pos-1)
 next.onclick=()=>move(pos+1)
 seek.oninput=()=>move(+seek.value)
 reader.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,summary'))return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();move(pos+(e.key==='ArrowLeft'?-1:1))
  }
 }
 // Native validation balloons in a dialog can obscure the field or swallow
 // a second tap. Keep the explanation next to the input until it is edited.
 form.addEventListener('invalid',e=>{
  e.preventDefault()
  const field=e.target,p=L.params.find(v=>v.name===field.name)
  field.setAttribute('aria-invalid','true')
  field.setAttribute('aria-describedby','readerError')
  update('readerError',p.pattern?p.hint:p.label+' cần một số từ '+p.min+' đến '+p.max+', bước '+(p.step||1)+'.')
  field.focus()
 },true)
 form.oninput=e=>{
  e.target.setCustomValidity('')
  if(e.target.hasAttribute('aria-invalid')){
   e.target.removeAttribute('aria-invalid')
   e.target.removeAttribute('aria-describedby')
   update('readerError','')
  }
 }
 form.onsubmit=e=>{
  e.preventDefault()
  if(!commit(false,form))return
  inputs();refresh()
  form.parentElement.open=false
  form.parentElement.querySelector('summary').focus()
 }
 $('readerTrace').onclick=()=>study(L.complexity?3:2)
 populate();refresh()
}
