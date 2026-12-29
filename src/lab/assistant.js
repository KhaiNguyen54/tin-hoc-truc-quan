const sampleScript=`# Đảo dãy bằng hai con trỏ
# O(n) thời gian, O(1) bộ nhớ phụ
a = [4, 8, 2, 9, 5]
i = 0
j = len(a) - 1
while i < j:
    a[i], a[j] = a[j], a[i]
    i += 1
    j -= 1
print(a)`
const storageName='tin-hoc.lab.runs.v1'
function saved(){
 try{
  const raw=localStorage.getItem(storageName)
  if(!raw||raw.length>500000)return []
  const entries=JSON.parse(raw)
  return isList(entries)?entries.filter(e=>e&&typeof e.name==='string'&&e.request&&typeof e.request==='object'&&Number.isSafeInteger(e.step)).slice(0,25):[]
 }catch{return []}
}
function storeEntries(items){
 const s=JSON.stringify(items)
 if(s.length>500000)fail('Đã hết chỗ lưu thí nghiệm. Hãy xóa một bản cũ.')
 try{localStorage.setItem(storageName,s)}catch{fail('Trình duyệt đang chặn lưu trữ hoặc đã đầy. Hãy sao chép mã để giữ lại.')}
}
function saveRun(){
 modal('Lưu thí nghiệm','<p>Lưu đầu vào, mã và bước hiện tại trên trình duyệt này. Tối đa 25 bản. Dữ liệu không đồng bộ giữa các thiết bị.</p>'+
 '<form id="alSaveForm"><label for="alSaveName">Tên thí nghiệm</label><input class="alFull" id="alSaveName" required maxlength="85" value="'+esc(short(current.title,70))+' · bước '+position+'"><div class="alActions"><button class="alPrimary">Lưu trên máy</button><button type="button" id="alManageSaved" class="alOutline">Đã lưu</button></div></form>')
 el('SaveForm').onsubmit=e=>{
  e.preventDefault()
  try{
   const items=saved(),name=el('SaveName').value.trim()
   if(!name)fail('Hãy nhập tên để dễ tìm lại.')
   if(items.length>=25)fail('Bạn đã lưu 25 bản. Hãy xóa một bản cũ trước khi lưu tiếp.')
   items.unshift({name,step:position,request:requestOf(current)})
   storeEntries(items);closeDialog();toast('Đã lưu vào thí nghiệm trên máy.')
  }catch(e){note(e.message)}
 }
 click('ManageSaved',savedDialog)
}
function savedDialog(){
 const items=saved()
 modal('Thí nghiệm đã lưu',items.length?'<p>Chọn một bản để trở lại bước đã lưu.</p><div class="alSaves">'+items.map((e,i)=>
  '<div class="alRow"><button class="alLink" data-run="'+i+'">'+esc(short(e.name,90))+'</button><button class="alOutline" data-delete="'+i+'">Xóa</button></div>').join('')+'</div>':
  '<p>Danh sách còn trống. Chọn “Lưu thí nghiệm” bên dưới mô hình để giữ lại kết quả trên trình duyệt này.</p><button id="alSaveNow" class="alPrimary">Lưu thí nghiệm này</button>')
 if(!items.length)return click('SaveNow',saveRun)
 for(const b of els('[data-run]',el('Content')))b.onclick=()=>{
  const row=items[+b.dataset.run]
  try{launch(row.request,row.step,{scroll:true})}catch(e){note(e.message)}
 }
 for(const b of els('[data-delete]',el('Content')))b.onclick=()=>{
  if(!b.dataset.confirm){b.dataset.confirm='1';b.textContent='Xác nhận xóa';return}
  try{storeEntries(items.filter((_,i)=>i!==+b.dataset.delete));savedDialog()}catch(e){note(e.message)}
 }
}
function editDialog(source,opts={}){
 const ai=opts.ai||source===current.source&&current.origin==='ai'
 const json=programText(source||'').trimStart().startsWith('{')
 const mode=opts.mode||(json?/"algorithm"\s*:/.test(source)?'plan':'story':'python')
 const story=mode==='story',plan=mode==='plan'
 const expanded=ai&&story?splitDraft(source,opts.query):source
 let accepted=false
 const aboutPlan='<p class="alNote">Mẫu đã có cách tính và cảnh 3D. Chỉ cần chọn thuật toán và dữ liệu, phòng sẽ tính lại từng bước.</p>'+
 '<details id="alSyntax"><summary>Cách viết cấu hình</summary><p>Nhập tên mẫu trong <code>algorithm</code>. Ví dụ <code>{"algorithm":"heap","a":[4,2,3]}</code>. Đồ thị nhận <code>nodes</code>, <code>start</code>, <code>end</code> và <code>edges</code> như <code>[["A","B",3]]</code>. Có thể dùng <code>compare</code> để chọn mẫu thứ hai cùng nhóm.</p><p>Để lấy mẫu bất kỳ, mở bài, vào Dữ liệu và chọn Cấu hình JSON.</p></details>'
 const aboutStory='<p class="alNote">Dùng JSON để phát lại từng bước của đồ thị, dãy, thẻ chữ hoặc ma trận. Kết quả do người viết cung cấp. Hãy kiểm tra từng bước.</p>'+
 '<details id="alSyntax"><summary>Cách viết kịch bản</summary><p>Đặt tên bằng <code>title</code>. Trong <code>steps</code> nhập 2–120 bước, mỗi bước cần <code>text</code> và <code>values</code>. Có thể thêm lời giải thích <code>why</code> và danh sách vị trí <code>focus</code> từ 0.</p>'+
 '<p>Chọn một dãy tối đa 32 số, ma trận 10 × 12 hoặc tối đa 16 thẻ chữ. Đếm ô ma trận theo hàng. Với đồ thị dùng 2–9 tên đỉnh trong <code>nodes</code>, các cạnh <code>[u, v]</code> hoặc <code>[u, v, w]</code> trong <code>edges</code>. Dùng <code>directed</code> để bật mũi tên. Chọn Ví dụ để xem mẫu.</p></details>'
 modal(plan?(ai?'Kiểm tra cấu hình AI':'Cấu hình mô phỏng'):story?(ai?'Kiểm tra kịch bản AI':'Kịch bản 3D'):ai?'Kiểm tra mã AI đề xuất':'Mô phỏng mã Python',
 (opts.cached?'<p class="alStatus" id="alReuse">Đã dùng lại bản bạn từng chạy · '+esc(modelFiles[opts.model]?.name||'AI trên trình duyệt')+'</p>':'')+
 (plan?aboutPlan:story?aboutStory:
 '<p class="alNote'+(ai?' alWarning':'')+'">'+(ai?'Đây là bản nháp do AI viết, có thể sai ý tưởng hoặc kết quả. Kiểm tra dữ liệu và từng dòng trước khi dùng.':
 'Dán một đoạn mã có sẵn dữ liệu và lời gọi hàm. Phòng chỉ diễn giải các lệnh số học được hỗ trợ, từng dòng một.')+'</p>'+
 '<details id="alSyntax"><summary>Phạm vi Python được hỗ trợ</summary><p>Số, biến, danh sách tối đa 32 phần tử, ma trận nhỏ, đổi chỗ, cắt dãy, điều kiện, vòng lặp, hàm và đệ quy tối đa 16 mức. Mỗi dòng một lệnh, tối đa 110 dòng, 1.200 bước.</p>'+
 '<p>Hỗ trợ tạo dãy như <code>[x*x for x in a if x &gt; 0]</code> và các lệnh <code>len, range, enumerate, zip, min, max, sum, abs, int, float, bool, list, sorted, reversed, append, pop, extend, insert, index, count, sort, reverse, copy, print</code>. Hỗ trợ <code>float(&quot;inf&quot;)</code> làm mốc vô cực và các phép toán bit. Các chuỗi khác chỉ dùng trong print. Không hỗ trợ import, input, gói ngoài, đối tượng hay tệp.</p></details>')+
 '<p class="alNote" id="alDraft" hidden></p><label for="alEditor">'+(plan?'Cấu hình JSON':'Mã nguồn')+'</label><textarea id="alEditor" cols="50" rows="14" wrap="off" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>'+
 '<div class="alActions"><button id="alExecute" class="alPrimary">'+glyph('play')+'Dựng mô phỏng</button><button id="alSampleCode" class="alOutline">Ví dụ</button>'+
 '<button id="alCopyCode" class="alLink">Sao chép</button><button class="alLink" id="alWriteAI">'+(opts.cached?'Tạo lại':'Nhờ AI viết')+'</button><button class="alOutline" id="alRepair" hidden>Nhờ AI sửa</button>'+
 (ai&&plan?'<button class="alOutline" id="alPythonInstead">Viết bằng Python</button>':'')+'</div>',true)
 const editor=el('Editor')
 editor.value=expanded||''
 editor.maxLength=story?48000:6000
 editor.onkeydown=e=>{
  if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();el('Execute').click()}
 }
 editor.oninput=()=>{accepted=false;put('ModalError','');el('Draft').hidden=el('Repair').hidden=true}
 function invalid(message){
  note(message)
  el('Repair').hidden=!localModel.current()||editor.value.length>1900
 }
 click('Repair',()=>{
  const query=opts.query||el('Query').value.trim()
  const title=opts.title||'Bản sửa của AI'
  const original=editor.value
  const prompt='Fix this '+(story||plan?'JSON':'Python')+'. Return the entire corrected example, respecting all restrictions.\n'+
    short(query,300)+'\n'+short(el('ModalError').textContent||el('Draft').textContent,240)+'\n'+original
  job('Sửa bản nháp',(signal,progress)=>localModel.prompt(prompt,signal,progress,mode,guideFor(mode,query)),fixed=>{
   editDialog(fixed,{ai:true,title,mode,query,original,model:localModel.key()})
  },()=>editDialog(original,{...opts,mode}))
 })
 if(opts.original){
  const undo=document.createElement('button');undo.className='alLink';undo.textContent='Mở bản trước'
  undo.onclick=()=>editDialog(opts.original,{...opts,original:''})
  el('Repair').after(undo)
 }
 click('CopyCode',()=>copyText(editor.value,el('CopyCode'),editor))
 click('SampleCode',()=>{editor.value=plan?planSample:story?storySample:sampleScript;editor.oninput();editor.focus()})
 click('WriteAI',()=>opts.cached?requestDraft(opts.query,mode,true):unknown(opts.query??(looksLikeCode(el('Query').value)?'':el('Query').value),mode))
 if(el('PythonInstead'))click('PythonInstead',()=>unknown(opts.query,'python'))
 click('Execute',()=>{
  try{
   const src=programText(editor.value)
   const same=src===current.source&&!opts.query
   const req=same?requestOf(current):draftRequest(src,mode,opts.query,ai,opts.title)
   launch(req,0,{scroll:true})
   if(accepted&&!opts.cached&&editor.value===expanded)answers.accept(opts.query,mode,opts.model,expanded)
  }catch(err){
   invalid(err.message)
   if(err.line!=null){
    const lines=editor.value.split('\n'),p=lines.slice(0,err.line).reduce((n,s)=>n+s.length+1,0)
    editor.focus();editor.setSelectionRange(p,p+(lines[err.line]?.length||0))
   }
   el('ModalError').scrollIntoView({block:'nearest'})
  }
 })
 if(ai){
  try{
   const trial=traceCache.get(draftRequest(expanded,mode,opts.query,true,opts.title))
   const summary=plan?trial.title+' · '+(trial.frames.length-1)+' bước · '+resultOf(trial):story?repr(trial.frames.at(-1).state.values):resultOf(trial)
   const warning=draftWarning(opts.query,trial)
   accepted=!warning
   put('Draft',(expanded!==source?'Đã tách dãy ban đầu và kết quả thành hai bước. ':'')+(story?'Giá trị cuối kịch bản':'Kết quả chạy thử')+' · '+short(summary,140))
   if(warning){el('Draft').classList.add('alWarning');el('Draft').textContent+=' · '+warning;el('Repair').hidden=!localModel.current()||editor.value.length>1900}
   el('Draft').hidden=false
  }catch(err){invalid('Mẫu này cần chỉnh sửa. '+err.message)}
 }
 if(!ai&&!mobile())editor.focus()
}
async function copyText(s,b,field){
 try{await navigator.clipboard.writeText(s);b.textContent='Đã sao chép'}
 catch{
  let t=field
  if(!t){t=document.createElement('textarea');t.rows=5;t.readOnly=true;t.value=s;el('Content').append(t)}
  t.focus();t.select();note('Hãy sao chép phần đã chọn bằng lệnh của thiết bị.')
 }
}
function unknown(text,mode='auto',reuseOnOpen=false){
 const related=rank(text).slice(0,4),books=bookMatches(text)
 const direct=reuseOnOpen&&books[0]?.score>=3?books.shift():null
 const valid=modal('Thuật toán theo yêu cầu',(direct?'<div class="alList">'+itemButton(lessons[direct.id],'Mở bài có mô phỏng trong sách','data-book="'+direct.id+'"')+'</div>':'')+
  '<p>Mô tả cách làm, dữ liệu và kết quả cần tìm. Phòng ưu tiên mẫu có sẵn và bản đã chạy trước khi dùng AI.</p>'+
  '<label for="alRequest">Yêu cầu của bạn</label><textarea id="alRequest" rows="3" maxlength="600" placeholder="Ví dụ, tìm số nhỏ thứ hai trong [8, 5, 7, 1] bằng một lượt duyệt."></textarea>'+
  '<div class="alFormat"><label for="alFormat">Kiểu mô phỏng</label><select id="alFormat"><option value="auto">Tự động · ưu tiên chạy nhanh</option><option value="plan">Cấu hình nhanh · tính bằng mẫu</option><option value="python">Python · tính lại theo dữ liệu</option><option value="story">Kịch bản 3D · phát lại các bước</option></select></div>'+
  '<p id="alModeHint" class="alDetail"></p><div class="alActions"><button id="alGenerate" class="alPrimary">'+glyph('play')+'Tạo mô phỏng</button><button id="alPaste" class="alOutline">Dán mã Python</button><button id="alCopyRequest" class="alLink">Sao chép yêu cầu cho AI</button></div>'+
  '<p class="alDetail">Mã và câu hỏi được xử lý trên máy. Bạn có thể sao chép yêu cầu sang trợ lý khác rồi dán kết quả tại đây.</p>'+
  (books.length?'<h3>Bài trong sách</h3><div class="alList">'+books.map(b=>itemButton(lessons[b.id],subjects[courses.findIndex(c=>c.includes(b.id))],'data-book="'+b.id+'"')).join('')+'</div>':'')+
  (related.length?'<h3>Mẫu gần với yêu cầu</h3><div class="alList">'+related.map(x=>itemButton(demos.get(x.id),'','data-demo="'+x.id+'"')).join('')+'</div>':''))
 const field=el('Request');field.value=short(text,600)
 const format=el('Format')
 format.value=mode
 format.onchange=()=>{
  put('ModalError','')
  put('Paste',format.value==='story'?'Dán kịch bản JSON':format.value==='plan'?'Dán cấu hình JSON':'Dán mã Python')
  put('ModeHint',{plan:'AI chỉ chọn mẫu và dữ liệu. Phòng tự tính từng bước. Chọn Python nếu cần một thuật toán mới.',
   python:'AI viết mã số học. Bạn có thể sửa giá trị và xem lại các biến từng dòng.',
   story:'AI mô tả từng trạng thái. Dùng cho thẻ chữ, ma trận hoặc đồ thị cần minh họa.',
   auto:'Thử tìm mẫu trước. Chỉ tải mô hình sau khi bạn chọn.'}[format.value])
 }
 format.onchange()
 click('Paste',()=>editDialog('',{mode:format.value==='auto'?'python':format.value,query:field.value}))
 click('Generate',()=>requestDraft(field.value.trim(),format.value))
 click('CopyRequest',()=>copyText(guideFor(format.value==='auto'?quickMode(field.value):format.value,field.value)+'\n\n'+field.value,el('CopyRequest')))
 for(const b of els('[data-demo]'))b.onclick=()=>launch({id:b.dataset.demo},0,{scroll:true})
 for(const b of els('[data-book]'))b.onclick=()=>{closeDialog();location.hash='bai-'+b.dataset.book}
 // A result accepted on a previous visit needs neither Qwen nor a network.
 if(!direct&&reuseOnOpen&&text&&mode==='auto')answers.lookup(text,null,localModel.key()).then(hit=>{
  if(hit&&valid()&&field.value===text&&format.value==='auto')reuse(text,hit)
 })
}
function quickMode(query){
 // If an exact name was rejected by intent(), the learner is likely asking
 // for an unsupported variant. Do not propose the original in its place.
 if(rank(query).some(x=>x.exact)||/\+\+|\b(descending|giam dan|variant|bien the|tu che|custom|khac|moi|stochastic|mini batch)\b/.test(flat(query)))return 'python'
 return planCandidates(query).length?'plan':'python'
}
function reuse(query,entry){
 editDialog(entry.source,{ai:true,query,mode:entry.mode,cached:true,model:entry.model})
}
async function requestDraft(query,mode,force=false){
 if(!query)return note('Hãy nhập tên hoặc mô tả thuật toán trước.')
 const ticket=modalTicket
 try{
  if(mode==='auto'||mode==='plan'&&!force){
   const req=intent(query)
   if(req?.source)return editDialog(req.source)
   if(req){
    if(mode==='auto')return launch(req,0,{scroll:true})
    return editDialog(planFor(traceCache.get(req),req.compare),{mode:'plan',query})
   }
  }
  if(!force){
   const hit=await answers.lookup(query,mode==='auto'?null:mode,localModel.key())
   if(modalTicket!==ticket||el('Request')&&(el('Request').value.trim()!==query||el('Format').value!==mode))return
   if(hit)return reuse(query,hit)
  }
  if(mode==='auto')mode=quickMode(query)
  if(mode==='plan'&&!planCandidates(query).length)return note('Chưa có mẫu gần với mô tả. Chọn Python để thử thuật toán mới hoặc nhập tên mẫu cụ thể hơn.')
  if(!localModel.current())return modelDialog({query,mode})
  writeAI(query,mode)
 }catch(e){note(e.message)}
}
function updateModelLabel(){
 el('Model').dataset.on=!!localModel.current()
 label(el('Model'),localModel.current()||'Chọn mô hình AI trên máy')
}
function cancelTask(){task?.abort();task=null}
async function job(title,action,then,back){
 const valid=modal(title,'<p class="alStatus" id="alJobStatus" role="status">Đang chuẩn bị…</p><pre id="alStream" aria-label="Bản nháp đang viết" hidden></pre><p class="alDetail">Chạy trên máy của bạn. Lần đầu có thể cần vài phút.</p><button class="alOutline" id="alAbort">Hủy</button>')
 const controller=new AbortController()
 task=controller
 let timer
 const activeJob=()=>{clearTimeout(timer);timer=setTimeout(()=>controller.abort(),5*60*1000)}
 activeJob()
 click('Abort',()=>back?back():closeDialog())
 const report=(message,partial)=>{
  if(!valid()||controller.signal.aborted)return
  activeJob()
  if(el('JobStatus').textContent!==message)put('JobStatus',message)
  if(partial==null)return
  const view=el('Stream'),follow=view.scrollTop+view.clientHeight>=view.scrollHeight-12
  view.hidden=!partial;view.textContent=partial.slice(-3000)
  if(follow)view.scrollTop=view.scrollHeight
 }
 try{
  const result=await action(controller.signal,report)
  controller.signal.throwIfAborted()
  if(valid()&&!controller.signal.aborted){task=null;then(result)}
 }catch(e){
  if(valid()){
   put('JobStatus','Chưa hoàn thành.')
   put('Abort',back?'Trở lại':'Đóng')
   note(controller.signal.aborted?'Đã hết thời gian chờ. Bạn có thể thử lại hoặc dùng mã Python.':
    e instanceof LabError?e.message:'Kiểm tra kết nối, bộ nhớ và hỗ trợ WebAssembly của trình duyệt. Có thể dán mã Python để tiếp tục. '+short(String(e.message||''),140))
  }
 }finally{clearTimeout(timer);if(task===controller)task=null;updateModelLabel()}
}
// The estimate includes the runtime. A server can ignore a range request,
// so a resumed transfer is never advertised as a guaranteed smaller size.
function modelChoices(cache,native){
 const ready=engineFiles.every(f=>cache.has(f.url))
 const items=['small','large'].map(key=>{
  const info=modelFiles[key],part=cache.get(info.url)||0,local=ready&&part===1
  const size=key==='small'?'502 MB':'1,13 GB'
  const name=key==='small'?'Nhẹ':'Tốt hơn'
  const use=key==='small'?'Thử ví dụ ngắn, như giải thích một vòng lặp.':
   'Viết mã nhiều bước. '+(navigator.deviceMemory<4?'Có thể quá nặng cho máy này.':'Cần nhiều bộ nhớ hơn.')
  const state=local?'Đã có trên máy':part===1?'Đã lưu mô hình, còn bộ chạy':
   part?'Đã tải '+Math.floor(part*100)+'%':'Khoảng '+size
  return {key,name,size,local,part,title:name+' · '+state,use}
 })
 if(native!=='unavailable'){
  const local=native==='available'
  const option={key:'native',local,name:'AI của trình duyệt',
   title:local?'Có sẵn trên máy':'AI của trình duyệt · Chưa rõ dung lượng',
   use:local?'Dùng AI tích hợp của trình duyệt.':'Trình duyệt có thể phải tải thêm mô hình.'}
  if(local)items.unshift(option)
  else items.push(option)
 }
 return items
}
function confirmDownload(option,start,back){
 const {key,name,size,part}=option,native=key==='native'
 const heading=native?'AI của trình duyệt':name+' · '+modelFiles[key].name
 const amount=native?'Trình duyệt có thể tải thêm mô hình. Trình duyệt chưa cho biết dung lượng.':
  'Gói đầy đủ khoảng '+size+', gồm mô hình và bộ chạy.'
 const state=!part?'':part===1?'Mô hình đã lưu. Cần kiểm tra và tải phần còn thiếu.':
  'Đã tải '+Math.floor(part*100)+'% mô hình. Sách sẽ thử tải tiếp. Máy chủ có thể yêu cầu tải lại từ đầu.'
 const source=native?'Trình duyệt quản lý việc tải và lưu mô hình.':
  'Mô hình đến từ Hugging Face, bộ chạy từ jsDelivr. Nên dùng Wi-Fi và kiểm tra dung lượng trống.'
 const valid=modal('Xác nhận tải AI','<h3>'+esc(heading)+'</h3>'+
  '<p id="alDownloadSize" class="alStatus">'+esc(amount)+'</p>'+(state?'<p>'+esc(state)+'</p>':'')+
  '<p>'+esc(source)+'</p><p class="alDetail">AI chạy trên máy. Bạn có thể quay lại và dùng các mẫu mà không tải AI.</p>'+
  '<div class="alActions"><button id="alCancelDownload" class="alOutline">Quay lại</button>'+
  '<button id="alConfirmDownload" aria-describedby="alDownloadSize" class="alPrimary">'+
  (native?'Đồng ý tải qua trình duyệt':part?'Cho phép tải lại nếu cần':'Tải khoảng '+size)+'</button></div>')
 click('CancelDownload',()=>{if(valid())back()})
 click('ConfirmDownload',()=>{if(valid())start()})
 el('CancelDownload').focus({preventScroll:true})
}
async function modelDialog(next={}){
 const valid=modal('Chọn AI trên máy','<p>AI có thể viết mã mẫu và giải thích từng bước. Hãy kiểm tra lại câu trả lời bằng một ví dụ nhỏ.</p>'+
  '<p id="alModelState" class="alStatus" role="status">Đang kiểm tra thiết bị…</p>'+
  '<div class="alList" id="alModels"></div>'+
  '<p class="alDetail">Bạn sẽ được hỏi trước khi tải. Câu hỏi và mã được xử lý trên máy.</p>'+
  '<div class="alActions"><button id="alManual" class="alOutline">Dùng mã Python</button><button id="alRelease" hidden class="alLink">Tắt AI</button><button id="alClearAI" hidden class="alLink">Xóa bản tải</button></div>'+
  '<details id="alAdvanced"><summary>Tùy chọn thiết bị</summary>'+
  '<div class="alFormat"><label for="alDevice">Bộ xử lý Qwen</label><select id="alDevice"><option value="auto">Tự động</option><option value="gpu">Ưu tiên WebGPU</option><option value="cpu">Chỉ CPU</option></select></div>'+
  '<div class="alHardware"><span class="alDetail" id="alHardware"></span><button hidden class="alLink" id="alMulti">Mở CPU đa luồng</button></div></details>'+
  '<div class="alCache"><label><input type="checkbox" id="alRemember"> Dùng lại bản AI đã chạy</label><button class="alLink" id="alClearResults">Xóa kết quả tạm</button></div>'+
  '<p class="alDetail" id="alCacheStatus" role="status"></p>')
 if(next.mode==='story'||next.mode==='plan')put('Manual','Dán JSON')
 offerThreads(next,valid)
 function cacheStatus(){
  el('Remember').checked=answers.enabled()
  put('CacheStatus',!answers.enabled()?'Đã tắt lưu kết quả tạm.':answers.privateOnly()?'Chỉ dùng lại trong thẻ này.':
   'Giữ tối đa 16 bản trong 7 ngày trên thiết bị này. Mã có thể chứa dữ liệu bạn nhập. Tắt tùy chọn để xóa các bản tạm.')
 }
 cacheStatus()
 el('Remember').onchange=e=>{answers.set(e.target.checked);cacheStatus()}
 click('ClearResults',()=>{answers.clear();put('CacheStatus','Đã xóa bộ nhớ tạm. Các thí nghiệm bạn tự lưu vẫn còn.')})
 const device=el('Device')
 device.value=next.device||localModel.device()
 gpuSupport().then(cap=>{
  if(!valid())return
  const cpu='CPU '+cpuThreads()+' luồng'
  device.onchange=()=>put('Hardware',device.value==='cpu'?cpu+' · WebAssembly.':
   cap.reason?cap.reason+' Dùng '+cpu+'.':device.value==='auto'&&localModel.gpuFailed()?'WebGPU vừa gián đoạn. Dùng '+cpu+'.':
   'Có thể thử WebGPU. Nếu gặp lỗi, tự chuyển sang '+cpu+'.')
  device.onchange()
 })
 click('Manual',()=>editDialog('',{mode:next.mode,query:next.query}))
 const info=await Promise.all([localModel.cached(),localModel.nativeStatus()])
 if(!valid())return
 const [cache,native]=info
 put('ModelState',localModel.current()?'Đang dùng '+localModel.current():'Các mẫu có sẵn vẫn chạy khi chưa bật AI.')
 const options=modelChoices(cache,native)
 el('Models').innerHTML=options.map(o=>itemButton(o,o.use,
  'data-model="'+o.key+'" aria-current="'+(o.key===localModel.key())+'"')).join('')
 for(const b of els('[data-model]'))b.onclick=()=>{
  if(!valid())return
  const option=options.find(o=>o.key===b.dataset.model),deviceName=device.value
  const back=()=>modelDialog({...next,device:deviceName,focus:option.key})
  const start=()=>job('Khởi động AI',(signal,progress)=>localModel.load(option.key,signal,progress,deviceName,!option.local),()=>{
   if(next.query)writeAI(next.query,next.mode)
   else if(next.question)answerAI(next.question)
   else{closeDialog();toast('Đã bật '+localModel.current()+'.')}
  },back)
  if(option.local)start()
  else confirmDownload(option,start,back)
 }
 if(next.focus)els('[data-model]').find(b=>b.dataset.model===next.focus)?.focus()
 el('Release').hidden=!localModel.current()
 el('ClearAI').hidden=![...cache].length
 click('Release',async()=>{await localModel.release();updateModelLabel();if(valid())modelDialog(next)})
 click('ClearAI',async()=>{
  if(!el('ClearAI').dataset.confirm){put('ClearAI','Xác nhận xóa bản Qwen');el('ClearAI').dataset.confirm='1';return}
  try{await localModel.clear();updateModelLabel();if(valid())modelDialog(next)}
  catch{if(valid())note('Không thể xóa bộ nhớ đệm trong trình duyệt này.')}
 })
}
function writeAI(query,mode){
 const title=mode==='plan'?'Đề xuất cấu hình':mode==='story'?'Viết kịch bản 3D':'Viết mã mô phỏng'
 job(title,(signal,progress)=>localModel.prompt(query,signal,progress,mode),source=>{
  if(mode==='plan'){
   source=suggestedPlan(source,query)
   if(source==='{}'){
    unknown(query,'python')
    put('ModeHint','AI chưa xác định được mẫu phù hợp. Chọn Tạo mô phỏng để thử viết mã Python hoặc chọn kịch bản 3D.')
    return
   }
  }
  editDialog(source,{ai:true,title:short(query,62),mode,query,model:localModel.key()})
 },()=>unknown(query,mode))
}
function answerAI(q){
 const f=frameNow(),r=current
 const facts=recentSteps(r,position,4)
 const context=[r.title,short(r.rule,175),facts,short(explainStep(r,position),225),
  'Dòng lệnh: '+short(r.code[f.line],140),short(inspectRows(r,position).map(pair=>pair.join(' = ')).join(' · '),260),'Câu hỏi: '+short(q,360)].join('\n')
 const key=JSON.stringify([requestOf(r),position,q,localModel.key()])
 const show=(reply,hit)=>put('Answer','Trạng thái đã ghi · '+f.msg+'\n\nAI trên máy'+(hit?' · Đã dùng lại':'')+' · Cần kiểm tra lại\n'+reply)
 const saved=answers.answer(key)
 if(saved)return show(saved,true)
 if(!localModel.current())return modelDialog({question:q})
 job('Giải thích bước '+position,(signal,progress)=>localModel.prompt(context,signal,progress,'explain'),reply=>{
  answers.explain(key,reply);closeDialog();show(reply)
 })
}
