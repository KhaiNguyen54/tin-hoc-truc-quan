// All lab state stays outside the numbered lessons and their progress/bookmarks.
let root,viewer,current,position=0,level=1,watch='',positions=[],pageTab='learn'
let playing=false,tick=0,speed=1,active=false,seekFrame=0,wide=false,revision=0
let task,disposeModal,modalTicket=0,codeRows=[],lastCode=-1
const el=id=>document.getElementById('al'+id)
const els=(s,parent=root)=>[...parent.querySelectorAll(s)]
const put=(id,msg)=>el(id).textContent=msg
const click=(id,fn)=>el(id).onclick=fn
const mobile=()=>matchMedia('(max-width:980px)').matches
function glyph(name){
 const paths={brackets:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',end:'M5 5l9 7-9 7ZM18 5v14',
  tiles:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  edit:'M3 21l5-1L21 7l-4-4L4 16l-1 5M14 6l4 4'}
 return paths[name]?'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>':icon(name)
}
function stopRun(){
 clearTimeout(tick);playing=false
 if(active&&current)runLabel()
}
function runLabel(){
 const end=position===current.frames.length-1
 el('Run').innerHTML=playing?glyph('pause')+'Dừng':end?glyph('reset')+'Chạy lại':glyph('play')+'Chạy'
}
function play(){
 if(playing)return stopRun()
 if(position===current.frames.length-1)position=0
 playing=true;advance()
}
function advance(){
 if(!active||document.hidden||!playing)return stopRun()
 if(position<current.frames.length-1){position++;renderFrame()}
 if(playing)tick=setTimeout(advance,1350/speed)
}
function cancelSeek(){cancelAnimationFrame(seekFrame);seekFrame=0}
function jumpTo(i){
 if(!active)return
 cancelSeek();stopRun();position=bounded(Math.round(i),0,current.frames.length-1)
 renderFrame()
}
function frameNow(){return current.frames[position]}
function selectTab(tab,scroll=false){
 pageTab=tab
 for(const b of els('[data-tab]'))b.setAttribute('aria-current',b.dataset.tab===tab)
 el('Learn').hidden=tab!=='learn';el('Ask').hidden=tab!=='ask';el('Data').hidden=tab!=='data'
 if(tab==='data'){stopRun();renderData()}
 if(tab==='ask'){stopRun();renderQuestion()}
 if(tab==='learn')markLine(true)
 if(scroll&&mobile())root.querySelector('.alLeft').scrollIntoView({block:'start'})
}
function focusModel(){
 if(mobile()&&!wide)el('Right').scrollIntoView({block:'start'})
}
function drawSource(){
 const seen=new Map()
 current.frames.forEach((f,i)=>{
  if(!seen.has(f.line))seen.set(f.line,[])
  seen.get(f.line).push(i)
 })
 el('Source').innerHTML=current.code.map((s,i)=>'<button data-line="'+(i+1)+'" '+(seen.has(i)?'':'disabled')+'>'+esc(s||' ')+'</button>').join('')
 codeRows=els('#alSource button')
 codeRows.forEach((b,i)=>{
  if(!seen.has(i))return
  b.title='Tới lần thực hiện tiếp theo của dòng '+(i+1)
  b.onclick=()=>{const hits=seen.get(i);jumpTo(hits.find(j=>j>position)??hits[0])}
 })
 lastCode=-1
}
function markLine(force=false){
 const line=frameNow().line
 if(!force&&line===lastCode)return
 if(lastCode>=0)codeRows[lastCode]?.removeAttribute('aria-current')
 const row=codeRows[line]
 if(!row)return
 row.setAttribute('aria-current','true');lastCode=line
 if(pageTab!=='learn')return
 const container=el('Source')
 const top=row.offsetTop,bot=top+row.offsetHeight
 if(top<container.scrollTop||bot>container.scrollTop+container.clientHeight||force)
  container.scrollTop=Math.max(0,top-container.clientHeight*.36)
}
function explainLevel(){
 const r=current
 put('Intro',r.intro)
 const simple=r.kind==='program'?'Đọc từ trên xuống. Dòng vàng cho biết lệnh vừa chạy.':'Nhấn Từng bước để xem quyết định tiếp theo và phần được tô sáng.'
 const warn=r.origin==='ai'
 const text=level===0?simple:level===1?r.rule:r.cost
 el('Rule').classList.toggle('alWarning',warn)
 el('Rule').textContent=(warn?'Bản nháp AI, cần kiểm tra kết quả. ':'')+(r.kind==='story'?'Phát lại các bước đã nhập. ':'')+text
}
function renderFrame(){
 const r=current,f=frameNow(),n=r.frames.length-1
 viewer.build()
 put('Count','Bước '+position+' / '+n)
 el('Seek').max=n;el('Seek').value=position
 el('Seek').setAttribute('aria-valuetext','Bước '+position+' trên '+n)
 put('Message',f.msg)
 el('Message').scrollTop=0
 el('Stats').innerHTML=f.stats.map(x=>'<span>'+esc(x)+'</span>').join('')
 if(r.kind==='program'){
  const view=programView(r,position,watch)
  if(view.arrays.length>1){
   const select=document.createElement('select')
   select.setAttribute('aria-label','Mảng hiển thị')
   for(const name of view.arrays)select.add(new Option(name,name,false,name===view.primary))
   select.onchange=()=>{stopRun();watch=select.value;viewer.build()}
   el('Stats').prepend(select)
  }else if(view.primary){
   const item=document.createElement('span');item.textContent='Dãy '+view.primary
   el('Stats').prepend(item)
  }
 }
 const inspect=document.createElement('button')
 inspect.id='alInspect';inspect.textContent='Chi tiết'
 label(inspect,'Chi tiết các giá trị ở bước '+position)
 inspect.onclick=inspectDialog
 el('Stats').append(inspect)
 el('Back').disabled=el('Start').disabled=!position
 el('Next').disabled=el('End').disabled=position===n
 el('Run').disabled=el('Seek').disabled=n===0
 if(position===n)stopRun()
 else runLabel()
 markLine()
 if(pageTab==='ask')renderQuestion()
}
function adaptScreen(){
 scrollRegion(el('Details'),wide&&mobile())
 put('Heading',mobile()?short(current.title,32):'Mô phỏng 3D')
 el('Query').placeholder=mobile()?'Tên thuật toán hoặc yêu cầu…':'Nhập yêu cầu, mã Python hoặc cấu hình JSON…'
}
function display(r,k=0,keepCamera=false){
 cancelSeek();stopRun()
 const before=current
 current=r;position=bounded(Number.isInteger(k)?k:0,0,r.frames.length-1)
 if(!keepCamera||before?.id!==r.id){watch='';positions=[];revision++}
 put('Family',r.category)
 put('Title',r.title)
 adaptScreen()
 document.title=r.title+' · Phòng thí nghiệm AI'
 put('CodeName',r.kind==='story'?'Kịch bản · từng bước':r.kind==='program'?'Python · dòng đang chạy':'Mã giả · dòng đang chạy')
 el('Edit').hidden=!r.source
 el('Compare').hidden=!r.compare
 el('Restore').hidden=r.origin!=='built'
 el('Quiz').disabled=r.frames.length<2
 put('Answer','');el('AskInput').value=''
 drawSource();explainLevel();selectTab(keepCamera?pageTab:'learn')
 renderFrame()
 el('Query').style.height=''
 el('Query').value=''
 try{
  const slug='#phong-ai'+(r.origin!=='built'?'':'/'+r.id)
  if(location.hash!==slug)history.replaceState(null,'',slug)
 }catch{}
}
function launch(req,k=0,options={}){
 const r=traceCache.get(req)
 if(el('Dialog').open)closeDialog()
 display(r,k,!!options.keepCamera)
 if(req.compare)compareDialog(req.compare)
 if(options.scroll)focusModel()
}
function changeInputs(changes,keep=false){
 try{
  const n=keep?position===current.frames.length-1?Number.MAX_SAFE_INTEGER:position:0
  launch(modified(current,changes),n,{keepCamera:true})
 }catch(e){toast(e.message)}
}
const actions={
 get watch(){return watch},
 get positions(){return positions},
 jump:jumpTo,edit:changeInputs,notice:toast,
 pick:(name,i)=>valueDialog(name,i),edge:k=>edgeDialog(k),node:i=>nodeDialog(i),
 move(i,p){positions[i]=p;viewer.build()},
 data:()=>selectTab('data',true)
}
const host={
 get surface(){return el('Surface')},get hintText(){return el('Hint').textContent},
 id:()=>'ai-'+revision,
 stop:stopRun,read:inspectDialog,jump:jumpTo,set:(k,v,keep)=>changeInputs({[k]:v},keep),
 hint:t=>put('Hint',t),render:d=>scenes[current.kind](d,current,position,actions)
}
function toWide(on){
 if(wide===on)return
 wide=on
 el('Right').classList.toggle('alWide',on)
 scrollRegion(el('Details'),on&&mobile())
 for(const node of els('.alLeft,.alPrompt,.alTop,.alBottom'))node.inert=on
 document.body.classList.toggle('labWide',on)
 el('Expand').innerHTML=glyph(on?'close':'zoom')
 label(el('Expand'),on?'Thu nhỏ':'Phóng to mô phỏng')
 if(on){
  el('Right').scrollTop=el('Details').scrollTop=0
  el('Expand').focus({preventScroll:true})
 }
 viewer.resize()
}
function labKey(e){
 if(!active||e.defaultPrevented||el('Dialog').open||e.target.closest('input,select,textarea')||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='Escape'&&wide){toWide(false);return}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jumpTo(position+(e.key==='ArrowRight'?1:-1))}
 if(e.key===' '&&!e.target.closest('button')){e.preventDefault();play()}
}
function renderData(){
 const r=current
 if(r.kind==='story'){
  el('Data').innerHTML='<p>Kịch bản chứa '+r.frames.length+' trạng thái do người viết cung cấp. Để thay dữ liệu hay thứ tự, chỉnh từng bước trong JSON. Nếu muốn tính lại theo đầu vào mới, dùng mã Python.</p><div class="alActions"><button id="alStoryEdit" class="alPrimary">Sửa kịch bản</button><button id="alToCode" class="alOutline">Mã Python</button></div>'
  click('StoryEdit',()=>editDialog(r.source));click('ToCode',()=>editDialog(sampleScript))
  return
 }
 el('Data').innerHTML='<form id="alInputForm"><div class="alFields">'+r.fields.map((f,i)=>{
  const key='alField'+i,v=r.inputs[f.key]
  const value=f.type==='list'?v.join(', '):f.type==='literal'?JSON.stringify(v):String(v)
  const attrs='name="'+esc(f.key)+'" id="'+key+'" required'
  const multi=f.type==='text'&&f.max>1
  const control=multi?'<textarea '+attrs+' rows="'+(f.key==='map'?Math.min(8,value.split('\n').length):3)+'" maxlength="'+f.max+'" class="'+(f.key==='map'?'alMap':'')+'" spellcheck="false">'+esc(value)+'</textarea>':
   '<input '+attrs+' value="'+esc(value)+'" '+(f.type==='number'?'type="number" min="'+f.min+'" max="'+f.max+'"':'type="text" maxlength="500"')+'>'
  return '<div class="'+(multi||f.type==='list'||f.type==='literal'&&isList(v)?'full':'')+'"><label for="'+key+'">'+esc(f.label)+'</label>'+control+'</div>'
 }).join('')+'</div><p class="alError" role="alert"></p><div class="alActions">'+
 (r.fields.length?'<button type="submit" class="alPrimary">Chạy với dữ liệu mới</button>':'')+
 (r.id==='python'?'<button type="button" class="alOutline" id="alEditData">Sửa mã Python</button>':'<button type="button" class="alOutline" id="alSample">Mẫu gốc</button><button type="button" class="alLink" id="alConfig">Cấu hình JSON</button>')+
 '</div><p class="alDetail">'+esc(r.kind==='graph'?'Đổi số đỉnh sẽ tạo lại các cạnh mẫu. Chạm đỉnh để thêm cạnh. '+(r.directed?'Mỗi cạnh đi từ đỉnh thứ nhất đến đỉnh thứ hai.':'Có thể đi theo hai chiều trên mỗi cạnh.'):
 r.kind==='grid'?'Ô số từ 1 đến 9 là chi phí đi vào ô. Mọi hàng cần có cùng độ dài.':
 r.kind==='points'?'Mỗi điểm có x từ 0–10 và y từ 0–6. Kéo điểm trên hình để thử nhanh.':
 r.id==='python'?'Mục này cho phép đổi những giá trị gán trực tiếp trong mã. Có thể sửa cả chương trình trong trình soạn thảo.':
 'Thay đầu vào rồi chạy từng bước để đối chiếu kết quả.')+'</p></form>'
 const form=el('InputForm')
 if(el('EditData'))click('EditData',()=>editDialog(current.source))
 if(el('Sample'))click('Sample',()=>launch({id:current.id}))
 if(el('Config'))click('Config',()=>editDialog(planFor(r),{mode:'plan'}))
 if(r.kind==='graph'){
  const f=form.elements
  if(r.compare==='mst'||r.topo){
   f.namedItem('end').parentElement.hidden=true
   if(r.id!=='prim')f.namedItem('start').parentElement.hidden=true
  }
  f.namedItem('n').onchange=e=>{
   const n=Number(e.target.value)
   if(n>=2&&n<=9&&Number.isInteger(n)){
    f.namedItem('edges').value=graphSample(n,r.unweighted);f.namedItem('end').value=vertex(n-1)
    f.namedItem('start').value='A'
   }
  }
 }
 form.onsubmit=e=>{
  e.preventDefault()
  try{
   const fields=Object.fromEntries(new FormData(form))
   launch(modified(current,fields),0,{scroll:true})
  }catch(err){form.querySelector('.alError').textContent=err.message}
 }
}
function note(message){if(el('Dialog').open)put('ModalError',message);else toast(message)}
function clearModal(){
 modalTicket++;cancelTask()
 if(disposeModal){const cleanup=disposeModal;disposeModal=null;cleanup()}
 el('Content').replaceChildren()
}
function closeDialog(){
 clearModal()
 el('Dialog').close()
}
function modal(title,markup,wideBox=false){
 stopRun();cancelSeek();clearModal();const ticket=modalTicket
 const d=el('Dialog')
 put('DialogTitle',title)
 el('Content').innerHTML=markup+'<div id="alModalError" class="alError" role="alert"></div>'
 d.classList.toggle('wide',wideBox)
 if(!d.open)d.showModal()
 d.scrollTop=0
 return ()=>active&&d.open&&modalTicket===ticket
}
function submitQuery(){
 const q=el('Query').value.trim()
 try{
  const req=intent(q)
  if(!req)return unknown(q,'auto',true)
  if(req.source)return editDialog(req.source)
  launch(req,0,{scroll:true})
 }catch(err){
  if(looksLikeCode(q))editDialog(programText(q))
  else modal('Kiểm tra đầu vào','<p>'+esc(q)+'</p><button class="alOutline" id="alRetryQuery">Sửa yêu cầu</button>')
  if(el('RetryQuery'))click('RetryQuery',()=>{closeDialog();el('Query').focus()})
  note(err.message)
 }
}
function setup(){
 const style=document.createElement('style')
 style.textContent=labStyle;document.head.append(style)
 root=document.createElement('div');root.id='aiScreen';root.hidden=true;root.setAttribute('role','main');root.setAttribute('aria-label','Phòng thí nghiệm AI')
 root.innerHTML=labMarkup;document.body.append(root)
 for(const b of els('[data-lab-icon]'))b.insertAdjacentHTML('afterbegin',glyph(b.dataset.labIcon))
 for(const b of els('[data-example]'))b.onclick=()=>launch({id:b.dataset.example},0,{scroll:true})
 for(const b of els('[data-tab]'))b.onclick=()=>selectTab(b.dataset.tab)
 for(const b of els('[data-ask]'))b.onclick=()=>explainAsk(b.dataset.ask)
 label(el('Book'),'Về sách')
 el('Search').onsubmit=e=>{e.preventDefault();submitQuery()}
 el('Query').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();submitQuery()}}
 el('Query').oninput=()=>{const q=el('Query');q.style.height='';if(q.scrollHeight>q.clientHeight+2)q.style.height=Math.min(q.scrollHeight+4,144)+'px'}
 el('Level').onchange=e=>{level=+e.target.value;explainLevel()}
 el('Question').onsubmit=e=>{e.preventDefault();askText()}
 el('Dialog').oncancel=e=>{e.preventDefault();closeDialog()}
 el('Dialog').onclick=e=>{
  if(e.target===el('Dialog')){
   const b=el('Dialog').getBoundingClientRect()
   if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeDialog()
  }
 }
 click('Close',closeDialog)
 click('All',()=>gallery())
 click('ByAI',()=>unknown(looksLikeCode(el('Query').value)?'':el('Query').value.trim()))
 click('CodeOpen',()=>editDialog(looksLikeCode(el('Query').value)?programText(el('Query').value):current.kind==='program'?current.source:sampleScript))
 click('Edit',()=>editDialog(current.source))
 click('Compare',()=>compareDialog())
 click('Saved',savedDialog);click('Save',saveRun)
 click('Model',()=>modelDialog())
 click('Theory',theoryDialog);click('Quiz',quizDialog)
 click('Restore',()=>launch({id:current.id}))
 click('Plus',()=>{viewer.zoom(1.2);reportView()})
 click('Minus',()=>{viewer.zoom(1/1.2);reportView()})
 click('ReadScene',()=>{el('ReadScene').focus({preventScroll:true});inspectDialog()})
 click('Home',()=>{positions=[];viewer.build();viewer.reset();reportView()})
 click('Expand',()=>toWide(!wide))
 click('Run',play);click('Next',()=>jumpTo(position+1));click('Back',()=>jumpTo(position-1))
 click('Start',()=>jumpTo(0));click('End',()=>jumpTo(current.frames.length-1))
 click('Count',traceDialog)
 click('Speed',()=>{
  speed=speed===1?1.5:speed===1.5?2:speed===2?.5:1
  put('Speed',fmt(speed)+'×')
  label(el('Speed'),el('Speed').textContent+' · Đổi tốc độ')
  if(playing){clearTimeout(tick);tick=setTimeout(advance,1350/speed)}
 })
 el('Seek').oninput=()=>{
  stopRun();cancelSeek()
  seekFrame=requestAnimationFrame(()=>jumpTo(+el('Seek').value))
 }
 click('Why',()=>{toWide(false);selectTab('ask',true);explainAsk('why')})
 click('Help',()=>modal('Điều khiển mô hình','<p><b>'+esc(host.hintText)+'</b></p><p>Chọn nút bốn mũi tên để xoay hoặc dịch bằng từng lần chạm. Nút hình khối đưa bạn về góc ban đầu.</p><p>'+(prefs.scrollScene?'Vuốt trên mô hình để cuộn trang. Bạn có thể chạm vào vật thể hoặc chọn Đọc mô hình.':'Kéo nền để xoay, cuộn hoặc chụm hai ngón để thu phóng. Giữ Shift khi kéo để dịch.')+'</p><p>Khi mô hình có tiêu điểm, phím mũi tên xoay mô hình, Shift cùng mũi tên dịch, + và − đổi mức phóng, 0 đặt lại, Enter mở phần đọc.</p><p>Chọn bộ đếm bước để xem nhật ký. Bấm bóng đèn để hỏi về bước hiện tại.</p>'))
 document.addEventListener('keydown',labKey)
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)stopRun()})
 matchMedia('(max-width:980px)').addEventListener('change',()=>{if(active)adaptScreen()})
 window.addEventListener('pagehide',()=>{if(active){stopRun();cancelTask();localModel.release()}})
}
function enter(id,q,studio,bookId,returnLink){
 if(!root)setup()
 if(active){closeDialog();toWide(false)}
 active=true;viewer=studio
 document.body.classList.add('usingLab')
 root.hidden=false
 el('Book').href=returnLink||'#bai-'+bookId
 dockAngles(el('ReadScene'))
 viewer.mount(host)
 if(!q&&resumeThreads())return
 updateModelLabel()
 if(!id&&current&&!q)display(current,position,true)
 else display(traceCache.get({id:demos.has(id)?id:'astar'}))
 window.scrollTo(0,0)
 if(q){el('Query').value=q;submitQuery()}
}
function leave(){
 if(!active)return
 stopRun();cancelSeek();closeDialog();toWide(false)
 active=false;viewer.mount(null);dockAngles($('readScene'))
 document.body.classList.remove('usingLab')
 root.hidden=true
 localModel.release()
 if(L)document.title=L.title+' · Tin học trực quan'
}
