// Keep exact notation on screen. Expand unambiguous symbols for speech,
// including the finite-sample quantile, so punctuation settings do not hide them.
const spokenSymbols={'≈':'xấp xỉ','≠':'khác','≤':'nhỏ hơn hoặc bằng','≥':'lớn hơn hoặc bằng',
  '×':'nhân','÷':'chia','−':'trừ','±':'cộng trừ','+∞':'dương vô cùng','−∞':'âm vô cùng',
  '∞':'vô cùng','%':'phần trăm','→':'sang','α':'an pha','ρ':'rô','Σ':'tổng','β':'bê ta',
  'λ':'lam đa','θ':'thê ta','ε':'ép xi lon','π':'pi','μ':'miu','σ':'xích ma','δ':'đen ta',
  'Δ':'đen ta','η':'ê ta','∇':'na bla','∂':'đạo hàm riêng','∅':'tập rỗng','∈':'thuộc',
  '∩':'giao','∪':'hợp','⊆':'là tập con của','⇒':'suy ra','⇔':'khi và chỉ khi','≡':'tương đương',
  '∧':'và','∨':'hoặc','¬':'phủ định','∀':'với mọi','∃':'tồn tại',
  '⌈':'làm tròn lên của','⌉':',','⌊':'làm tròn xuống của','⌋':',',
  '√':'căn bậc hai','=':'bằng','+':'cộng','<':'nhỏ hơn','>':'lớn hơn'}
function spokenMath(text){
 const digits=(s,alphabet)=>Array.from(s,c=>alphabet.indexOf(c)).join('')
 return String(text)
  // Addresses and subscript pairs must be recognized before decimal numbers.
  .replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b(?:[/:]\d+)?/g,
   ip=>ip.replaceAll('.',' chấm ').replace('/',' gạch chéo ').replace(':',' cổng '))
  .replace(/\[(\d+),(\d+)\)/g,' từ $1 đến trước $2 ')
  .replace(/\[\d+(?:,\d+)+\]|\(\d+(?:,\d+){2,}\)/g,list=>list.replaceAll(',',', '))
  .replace(/\b([01]+)₂/g,(_,bits)=>bits.split('').join(' ')+' hệ hai')
  .replace(/log₂/g,'lô ga cơ số 2 ')
  .replace(/[₀-₉]+/g,n=>' chỉ số '+digits(n,'₀₁₂₃₄₅₆₇₈₉')+' ')
  .replace(/(⁻?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,(_,sign,n)=>
   !sign&&n==='²'?' bình phương ':!sign&&n==='³'?' lập phương ':
   ' mũ '+(sign?'âm ':'')+digits(n,'⁰¹²³⁴⁵⁶⁷⁸⁹')+' ')
  .replace(/(^|[\s(=×÷])[-−](?=\d)/g,'$1âm ')
  .replace(/[+−]∞|[≈≠≤≥×÷−±∞%→αρΣβλθεπμσδΔη∇∂∅∈∩∪⊆⇒⇔≡∧∨¬∀∃⌈⌉⌊⌋√]| [=+<>] /gu,
    key=>' '+spokenSymbols[key.trim()]+' ')
  .replace(/(\d)[.,](\d+)/g,(_,n,tail)=>n+' phẩy '+tail.split('').join(' '))
  .replace(/(\d) *\/ *(?=\d)/g,'$1 trên ')
  .replace(/(\d)\+(?=\d)/g,'$1 cộng ')
  .replace(/\s+([,.])/g,'$1').replace(/ +/g,' ').trim()
}
function mathMarkup(text){
 // Break long binary words between nibbles without inserting spaces into
 // the copied value. Group from the least significant bit on the right.
 return esc(text).replace(/\b[01]{12,}(?=₂)/g,bits=>{
  const first=bits.length%4||4
  return bits.slice(0,first)+bits.slice(first).replace(/.{4}/g,'<wbr>$&')
 })
}
function readableMath(text){
 const spoken=spokenMath(text),shown=mathMarkup(text)
 return spoken===text?shown:'<span aria-hidden="true">'+shown+'</span><span class="srOnly">'+esc(spoken)+'</span>'
}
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
 dialog(L.flat?'Đọc hình 2D':'Đọc mô hình',`<section class="sceneReader">
  <h3>`+esc(L.title)+`</h3>
  <div class="stepControl">
   <button id="readerPrev">Lùi</button>
   <label><span id="readerAt"></span><input type="range" id="readerSeek" min="0" aria-label="Chọn bước"></label>
   <button id="readerNext">Tiến</button>
  </div>
  <div id="readerReview" hidden></div>
  <div class="sceneStatus" role="status" aria-atomic="true"></div>
  <div class="sceneCode"></div>
  <details class="sceneFields"><summary>Đổi dữ liệu</summary>
   <form id="readerInputs" novalidate></form>
   <div id="readerError" role="alert"></div>
  </details>
  <section class="objectReader">
   <h4>${L.flat?'Dữ liệu trên hình':'Vật thể trên mô hình'}</h4>
   <p>${L.flat?'Chọn một tham số để tăng một nấc, hoặc chọn bước cần xem.':'Chọn một nút để thao tác như khi chạm vào vật thể.'} Dùng Đổi dữ liệu để nhập giá trị thay cho thao tác kéo.</p>
   <div class="objectChoices"></div><p class="objectNotes"></p>
  </section>
  <button id="readerChallenge">Thử sức với bài này</button>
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
  const explanation=updateReviewSteps($('readerReview'),move,true)
  status.innerHTML='<span class="srOnly">'+esc(seek.getAttribute('aria-valuetext'))+'. '+
   esc(spokenMath(explanation))+' </span>'+readableMath(frame.msg)+
   '<ul>'+visibleStats(frame).map(s=>'<li>'+readableMath(s)+'</li>').join('')+'</ul>'
  // The status already speaks this note. Keep the exact notation visible once.
  $('readerReview').querySelector('.reviewNote')?.setAttribute('aria-hidden',!!explanation)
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
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,summary,textarea'))return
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
 $('readerChallenge').onclick=openReview
 $('readerTrace').onclick=()=>study(L.complexity?3:2)
 populate();refresh();addQuestion(reader)
}
