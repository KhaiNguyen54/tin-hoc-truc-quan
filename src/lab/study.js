function resultOf(r){
 return r.result??(r.stdout?.at(-1)||r.frames.at(-1).msg)
}
function itemButton(r,detail='',attr=''){
 return '<button '+attr+'><span>'+esc(r.title)+(detail?'<small>'+esc(detail)+'</small>':'')+'</span>'+glyph('right')+'</button>'
}
function gallery(filter=''){
 modal('Thư viện thí nghiệm','<p>'+demos.size+' mẫu tính trực tiếp trên máy. Bạn có thể đổi đầu vào, sửa mã Python của các mẫu dùng mã số hoặc tạo thuật toán khác.</p>'+
  '<input id="alFilter" maxlength="140" class="alFull" type="search" aria-label="Tìm mẫu" placeholder="Tìm theo tên tiếng Việt hoặc tiếng Anh…"><div id="alMatches"></div>'+
  '<div class="alActions"><button class="alOutline" id="alCustom">Dán mã Python</button><button class="alOutline" id="alPlanSample">Cấu hình JSON</button><button class="alOutline" id="alStorySample">Kịch bản 3D</button><button class="alPrimary" id="alNewAI">Yêu cầu thuật toán khác</button></div>',true)
 const input=el('Filter')
 const render=()=>{
  const q=words(input.value)
  const groups=new Map(),matches=rank(q).map(x=>x.id)
  for(const s of demos.values()){
   if(q&&!matches.includes(s.id)&&!words(s.category).includes(q))continue
   if(!groups.has(s.category))groups.set(s.category,[])
   groups.get(s.category).push(s)
  }
  el('Matches').innerHTML=[...groups].map(([name,items])=>'<h3>'+esc(name)+'</h3><div class="alCards">'+items.map(s=>itemButton(s,'','data-id="'+s.id+'"')).join('')+'</div>').join('')||
   '<p class="alNote">Chưa có mẫu này. Chọn yêu cầu thuật toán khác để thử AI hoặc dán chương trình của bạn.</p>'
  for(const b of els('[data-id]',el('Matches')))b.onclick=()=>launch({id:b.dataset.id},0,{scroll:true})
 }
 input.value=filter;input.oninput=render;render()
 click('Custom',()=>editDialog(''))
 click('PlanSample',()=>editDialog(planSample))
 click('StorySample',()=>editDialog(storySample))
 click('NewAI',()=>unknown(input.value.trim()||el('Query').value.trim()))
}
function valueDialog(name,i){
 const values=current.inputs[name].slice()
 modal('Đổi dữ liệu ban đầu','<form id="alValueForm"><label for="alValueInput">'+esc(name)+'['+i+'] · vị trí '+(i+1)+'</label><input id="alValueInput" type="number" required step="any" value="'+values[i]+'"><div class="alActions"><button class="alPrimary">Cập nhật</button></div></form>')
 el('ValueForm').onsubmit=e=>{
  e.preventDefault();values[i]=Number(el('ValueInput').value)
  try{launch(modified(current,{[name]:values}),0,{keepCamera:true})}catch(err){note(err.message)}
 }
 el('ValueInput').select()
}
function weightField(value){
 const min=current.negative?-99:0
 return '<label for="alWeight">Trọng số cạnh từ '+min+' đến 99</label><input id="alWeight" type="number" min="'+min+'" max="99" step="1" required value="'+value+'">'
}
function edgeDialog(k){
 const links=clone(frameNow().state.links),edge=links[k]
 const reverse=edge.directed&&!links.some(e=>e.u===edge.v&&e.v===edge.u)
 modal('Cạnh '+edgeName(edge),(edge.unweighted?'<p>Đây là một cạnh không trọng số.</p>':'<form id="alWeightForm">'+weightField(edge.w))+
  '<div class="alActions">'+(edge.unweighted?'':'<button class="alPrimary">Tính lại</button>')+
  (reverse?'<button type="button" class="alOutline" id="alFlipEdge">Đảo chiều</button>':'')+
  '<button type="button" class="alOutline" id="alRemoveEdge">Bỏ cạnh</button></div>'+(edge.unweighted?'':'</form>'))
 if(!edge.unweighted){
  el('WeightForm').onsubmit=e=>{e.preventDefault();edge.w=+el('Weight').value;changeInputs({edges:graphText(links)})}
  el('Weight').select()
 }
 if(reverse)click('FlipEdge',()=>{[edge.u,edge.v]=[edge.v,edge.u];changeInputs({edges:graphText(links)})})
 click('RemoveEdge',()=>{
  if(links.length<=1)return note('Giữ ít nhất một cạnh trên đồ thị.')
  changeInputs({edges:graphText(links.filter((_,i)=>i!==k))})
 })
}
function nodeDialog(i){
 const s=frameNow().state
 const available=seq(s.n).filter(j=>i!==j&&!s.links.some(e=>e.u===i&&e.v===j||!s.directed&&e.u===j&&e.v===i))
 const canLink=available.length&&s.links.length<18
 modal('Đỉnh '+vertex(i),'<p>'+esc(s.links.filter(e=>e.u===i||e.v===i).map(e=>edgeName(e)+(e.unweighted?'':' ('+e.w+')')).join(' · ')||'Không có cạnh kề.')+'</p>'+
 '<div class="alActions">'+(!current.topo&&(!s.tree||current.id==='prim')?'<button id="alFrom" class="alPrimary">Đặt làm nguồn</button>':'')+
 (!current.topo&&!s.tree?'<button id="alTo" class="alOutline">Đặt làm đích</button>':'')+
 '<button id="alGraphData" class="alOutline">Sửa đồ thị</button></div>'+
 (canLink?'<form id="alAddEdge"><label for="alNeighbor">Nối từ '+vertex(i)+' đến đỉnh</label><select id="alNeighbor">'+
 available.map(j=>'<option value="'+j+'">'+vertex(j)+'</option>').join('')+'</select>'+
 (current.unweighted?'':weightField(1))+'<div class="alActions"><button class="alOutline">Thêm cạnh và tính lại</button></div></form>':''))
 if(el('From'))click('From',()=>changeInputs({start:vertex(i)}))
 if(el('To'))click('To',()=>changeInputs({end:vertex(i)}))
 if(canLink)el('AddEdge').onsubmit=e=>{
  e.preventDefault()
  const edge={u:i,v:+el('Neighbor').value,w:current.unweighted?1:+el('Weight').value,unweighted:current.unweighted}
  changeInputs({edges:graphText([...s.links,edge])})
 }
 click('GraphData',()=>{closeDialog();toWide(false);selectTab('data',true)})
}
function traceDialog(){
 const frames=current.frames
 modal('Nhật ký mô phỏng','<p>Mỗi bước ghi lại một quyết định hoặc phép tính. Chọn một dòng để mở trạng thái đó.</p><div class="alList" id="alTrace"></div>')
 let first=bounded(position-8,0,Math.max(0,frames.length-22))
 function show(){
  const end=Math.min(first+22,frames.length)
  el('Trace').innerHTML=(first?'<button id="alEarlier">Các bước trước</button>':'')+
   frames.slice(first,end).map((f,j)=>'<button data-step="'+(first+j)+'" aria-current="'+(first+j===position)+'">'+
   '<b>'+(first+j)+'</b><span class="alTraceText">'+esc(f.msg)+'<small>'+esc(current.code[f.line].trim())+'</small></span></button>').join('')+
   (end<frames.length?'<button id="alLater">Các bước sau</button>':'')
  if(el('Earlier'))click('Earlier',()=>{first=Math.max(0,first-22);show();el('Dialog').scrollTop=0})
  if(el('Later'))click('Later',()=>{first=end;show();el('Dialog').scrollTop=0})
  for(const b of els('[data-step]',el('Trace')))b.onclick=()=>{closeDialog();jumpTo(+b.dataset.step)}
 }
 show()
 el('Trace').querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest'})
}
function explainStep(r,i){
 const f=r.frames[i]
 if(f.why)return f.why
 if(r.kind==='program'){
  const old=r.frames[i-1]?.state.vars||{},vars=f.state.vars
  const diff=Object.keys(vars).filter(key=>repr(old[key])!==repr(vars[key])).slice(0,4)
  if(diff.length)return diff.map(key=>key+' chuyển từ '+(old[key]===undefined?'chưa gán':short(repr(old[key]),55))+' thành '+short(repr(vars[key]),55)+'.').join(' ')
  return 'Lệnh '+r.code[f.line].trim()+' giữ nguyên các giá trị đang hiển thị. Quan sát dòng được thực hiện tiếp theo.'
 }
 return r.rule
}
function worked(r){
 const n=r.frames.length-1
 const example=seq(n+1).filter(i=>i>0&&i<n&&/[+×%÷]|=| < | > | − /.test(r.frames[i].msg))
 return [...new Set([0,example[0]??Math.floor(n*.4),example[Math.floor(example.length/2)]??Math.floor(n*.72),n])]
}
function theoryDialog(){
 const r=current
 const summary=r.origin==='ai'?'<p class="alNote alWarning">Giải thích do AI đề xuất. Kiểm tra bằng dữ liệu nhỏ và đối chiếu kết quả trước khi sử dụng.</p>':''
 modal('Lý thuyết & tính tay',summary+'<h3>'+esc(r.title)+'</h3><p>'+esc(r.intro)+'</p><p class="alNote">'+esc(r.rule)+'</p><p>'+esc(r.note)+'</p>'+
 '<h3>Tính với dữ liệu hiện tại</h3><p>Đối chiếu các mốc sau. Chọn một mốc để xem mô hình hoặc mở đủ nhật ký.</p>'+
 '<div class="alList">'+worked(r).map(i=>'<button data-step="'+i+'"><span>Bước '+i+' · '+esc(r.frames[i].msg)+'<small>'+esc(explainStep(r,i))+'</small></span>'+glyph('right')+'</button>').join('')+'</div>'+
 '<h3>Độ phức tạp</h3><p>'+esc(r.cost)+'</p><p class="alDetail">Bộ nhớ ở đây xét thuật toán. Để tua ngược, phòng còn lưu ảnh chụp dữ liệu của từng bước.</p>'+
 '<div class="alActions"><button class="alPrimary" id="alSeeAll">Tất cả các bước</button><button class="alOutline" id="alSelfTest">Tự kiểm tra</button></div>')
 for(const b of els('[data-step]',el('Content')))b.onclick=()=>{closeDialog();jumpTo(+b.dataset.step);focusModel()}
 click('SeeAll',traceDialog);click('SelfTest',quizDialog)
}
function quizDialog(){
 const r=current,n=r.frames.length
 const pool=seq(n).filter(i=>i>0&&r.frames[i-1].msg!==r.frames[i].msg)
 if(!pool.length)return toast('Thử một ví dụ có nhiều thay đổi hơn.')
 const at=pool.find(i=>i>position)??pool[0],before=at-1
 const options=[r.frames[at].msg]
 for(const i of [...pool.slice().sort((a,b)=>Math.abs(at-a)-Math.abs(at-b)),0]){
  if(options.length===3)break
  const m=r.frames[i].msg
  if(!options.includes(m))options.push(m)
 }
 const correct=(at+1)%options.length
 options.splice(correct,0,options.shift())
 modal('Dự đoán bước tiếp theo','<p><b>Bước '+before+'</b> · '+esc(r.frames[before].msg)+'</p><p>Điều gì xảy ra ngay sau đó trong lần chạy này?</p>'+
 '<div class="alList">'+options.map((s,i)=>'<button data-choice="'+i+'"><span>'+String.fromCharCode(65+i)+'. '+esc(s)+'</span></button>').join('')+'</div>'+
 '<div id="alFeedback" role="status"></div><div class="alActions"><button class="alOutline" id="alJumpAnswer">Xem bước '+at+'</button></div>')
 for(const b of els('[data-choice]',el('Content')))b.onclick=()=>{
  const ok=+b.dataset.choice===correct
  el('Feedback').className='alNote'+(ok?'':' alWarning')
  put('Feedback',ok?'Đúng. '+explainStep(r,at):'Thử lại. Lệnh tiếp theo là '+r.code[r.frames[at].line].trim()+'.')
 }
 click('JumpAnswer',()=>{closeDialog();jumpTo(at);focusModel()})
}
function renderQuestion(){
 const f=frameNow()
 el('Context').innerHTML='<b>Bước '+position+' · dòng '+(f.line+1)+'</b><br>'+esc(f.msg)+'<br><code>'+esc(current.code[f.line].trim())+'</code>'
 put('Answer','')
}
function recentSteps(r,k,count=5){
 const first=Math.max(0,k-count+1)
 return r.frames.slice(first,k+1).map((f,i)=>'Bước '+(first+i)+' · '+short(f.msg,135)).join('\n')
}
function calculation(){
 const f=frameNow()
 put('Answer','Theo nhật ký mô phỏng\n'+recentSteps(current,position,6)+(f.why&&f.why!==f.msg?'\n'+f.why:''))
}
function explainAsk(kind){
 const n=current.frames.length
 const answer=kind==='why'?explainStep(current,position):kind==='next'?position+1<n?
  'Bước '+(position+1)+' · '+current.frames[position+1].msg:'Đã đến kết quả cuối. '+resultOf(current):current.cost
 put('Answer',answer)
}
function askText(){
 const question=el('AskInput').value.trim()
 if(!question)return el('AskInput').focus()
 const q=words(question)
 if(/phuc tap|big o|thoi gian chay|bo nho phu|complexity/.test(q))return explainAsk('cost')
 if(/buoc sau|tiep theo|buoc tiep|next/.test(q))return explainAsk('next')
 if(/^(vi sao|tai sao|giai thich|why)( buoc nay| lai the| vay)?$/.test(q))return explainAsk('why')
 if(/cach tinh|tinh the nao|tinh nhu the nao|tinh ra|phep tinh|cac buoc vua|how (is|to) calculat|show (the )?math/.test(q))return calculation()
 if(/ket qua cuoi|dap an|dau ra/.test(q))return put('Answer',resultOf(current))
 const v=frameNow().state.vars
 if(v)for(const key of Object.keys(v))if([words(key),'bien '+words(key),'gia tri '+words(key),'gia tri cua '+words(key),words(key)+' bang bao nhieu'].includes(q))return put('Answer',key+' = '+repr(v[key]))
 answerAI(question)
}
function measurement(r){
 const x=r.frames.at(-1).state
 if(r.compare==='tree')return 'Cao '+x.h+' · xoay '+x.rotations+' lần'
 if(r.metrics?.visited!=null)return 'Đã xét '+r.metrics.visited+' đỉnh hoặc ô'
 if(r.compare==='optimizer')return x.it+' lần cập nhật'
 if(r.compare==='cluster')return x.it+' vòng'
 if(r.compare==='mst')return r.metrics.edges+' cạnh'
 return r.frames.length+' lệnh được ghi'
}
// Both panels use one renderer. A shared time cursor advances one recorded
// decision per side. The shorter trace stays on its last frame.
function compareDialog(otherId){
 const choices=[...demos.values()].filter(s=>s.id!==current.id&&s.compare===current.compare)
 if(!choices.length)return
 modal('So sánh trên cùng dữ liệu','<div class="alPickOther"><b>'+esc(current.title)+'</b><label for="alOther">và</label><select id="alOther">'+choices.map(s=>'<option value="'+s.id+'">'+esc(s.title)+'</option>').join('')+'</select></div>'+
 '<div id="alCompareBody"><div id="alTwin"></div>'+
 '<div class="alDuoPlay"><button id="alTwinBack" class="alOutline" aria-label="Lùi một bước">'+glyph('back')+'</button><button id="alTwinRun" class="alPrimary">Chạy cả hai</button>'+
 '<button id="alTwinNext" class="alOutline" aria-label="Tiến một bước">'+glyph('next')+'</button><input type="range" min="0" id="alTwinSeek" aria-label="Tua hai mô phỏng">'+
 '<button id="alTwinEnd" class="alOutline">Kết quả</button></div><div id="alPair"></div>'+
 '<p class="alDetail">Mỗi lần tiến, mỗi bên thực hiện một bước đã ghi. Bên xong trước sẽ giữ nguyên kết quả. Số bước phụ thuộc cách chia lệnh, không đo tốc độ máy. Chạm mô hình để mở riêng.</p></div>',true)
 const field=el('Other'),scrub=el('TwinSeek'),layout=matchMedia('(max-width:620px)')
 if(choices.some(s=>s.id===otherId))field.value=otherId
 let pair=[],at=0,last=0,timer=0,draw=0
 const frameIndex=i=>Math.min(at,pair[i].frames.length-1)
 const open=i=>{const step=frameIndex(i);if(!i){closeDialog();jumpTo(step);focusModel()}else launch(requestOf(pair[i]),step,{scroll:true})}
 const pause=()=>{
  clearTimeout(timer);timer=0
  if(el('TwinRun'))put('TwinRun',at===last?'Xem lại':'Chạy cả hai')
 }
 const twinHost={
  get surface(){return el('Twin')},
  hintText:'Kéo nền để xoay cả hai. Chạm vật thể để mở mô hình riêng.',
  id:()=>'twin-'+field.value+'-'+layout.matches,stop:pause,hint(){},
  render(d){
   const stack=layout.matches
   d.view(0,39,1,stack?14:26.2)
   pair.forEach((r,i)=>{
    const side=i?1:-1
    const parent=d.group(stack?0:side*6.28,0,stack?side*5.35:0)
    parent.add(d.base())
    const view={view(){},hint(){},base(){},group(x,y,z,opts={},p){
     const id=opts.id||opts.name
     return d.group(x,y,z,{id:id?id+'@'+i:'',name:'Mở '+r.title,click:()=>open(i)},p||parent)
    }}
    for(const [key,arity] of [['box',7],['tag',7],['ball',5],['line',4],['cyl',6]]){
     view[key]=(...args)=>{args[arity]??=parent;return d[key](...args)}
    }
    scenes[r.kind](view,r,frameIndex(i),{positions:[]})
   })
  }
 }
 function render(){
  if(!pair.length)return
  if(at===last)pause()
  scrub.value=at
  el('TwinNext').disabled=el('TwinEnd').disabled=at===last
  el('TwinBack').disabled=!at
  put('TwinRun',timer?'Dừng':at===last?'Xem lại':'Chạy cả hai')
  pair.forEach((r,i)=>{
   const step=frameIndex(i),f=r.frames[step]
   put('PairStep'+i,'Bước '+step+' / '+(r.frames.length-1))
   put('PairMsg'+i,f.msg)
  })
  viewer.build()
 }
 function move(step){pause();cancelAnimationFrame(draw);at=bounded(step,0,last);render()}
 function run(){
  if(document.hidden||at===last)return pause()
  timer=setTimeout(run,1100/speed);at++;render()
 }
 function refresh(){
  cancelAnimationFrame(draw);pause()
  put('ModalError','');pair=[];el('CompareBody').hidden=true
  try{
   const second=traceCache.get({id:field.value,inputs:clone(current.inputs)})
   pair=[current,second];last=Math.max(...pair.map(r=>r.frames.length))-1
   el('CompareBody').hidden=false
   scrub.max=last
   el('Pair').innerHTML=pair.map((r,i)=>'<div class="alNote"><button class="alLink" id="alSolo'+i+'">'+esc(r.title)+glyph('right')+'</button>'+
    '<b id="alPairStep'+i+'"></b><p id="alPairMsg'+i+'"></p><details><summary>Kết quả &amp; độ phức tạp</summary><b>'+esc(resultOf(r))+'</b><p>'+esc(measurement(r))+'</p>'+esc(r.cost)+'</details></div>').join('')
   click('Solo0',()=>open(0));click('Solo1',()=>open(1))
   viewer.mount(twinHost);move(0)
  }catch(e){note(e.message)}
 }
 click('TwinBack',()=>move(at-1));click('TwinNext',()=>move(at+1));click('TwinEnd',()=>move(last))
 click('TwinRun',()=>{if(timer)return pause();if(at===last)at=0;run()})
 scrub.oninput=()=>{pause();cancelAnimationFrame(draw);draw=requestAnimationFrame(()=>move(+scrub.value))}
 layout.addEventListener('change',render)
 disposeModal=()=>{
  layout.removeEventListener('change',render)
  pause();cancelAnimationFrame(draw)
  viewer.mount(host);viewer.build()
 }
 field.onchange=refresh;refresh()
}

// A readable alternative to color, tiny labels and pointer-only inspection.
function inspectRows(r,k){
 const s=r.frames[k].state,rows=[]
 const show=(name,v)=>rows.push([name,String(v)||'—'])
 const values=items=>items.join(', ')
 const cell=i=>'('+(i%s.w+1)+', '+(1+Math.floor(i/s.w))+')'
 switch(r.kind){
  case 'program':{
   const previous=r.frames[k-1]?.state.vars||{}
   for(const [key,value] of Object.entries(s.vars)){
    const before=previous[key],changed=before!==undefined&&repr(before)!==repr(value)
    show(key,(changed?short(repr(before),95)+' → ':'')+repr(value))
   }
   if(s.outputs)show('Đã in',r.stdout.slice(Math.max(0,s.outputs-30),s.outputs).join('\n'))
   break
  }
  case 'grid':
   show('Ô đang xét',cell(s.active))
   show('Đang chờ',values(s.open.map(cell)))
   show('Đã xét',values(s.closed.map(cell)))
   show('Đường hiện tại',s.path.map(cell).join(' → '))
   show('Bản đồ',mapString(s.cells,s.w));break
  case 'life':
   show('Lưới hiện tại',mapString(s.cells,s.w))
   show('Sinh',values(s.born.map(cell)));show('Chết',values(s.dead.map(cell)));break
  case 'graph':
   if(!s.tree){
    show(r.topo?'Bậc vào còn lại':r.unweighted?'Độ sâu':'Nhãn chi phí',values(s.dist.map((d,i)=>vertex(i)+' = '+fmt(d))))
    show(r.id.startsWith('dfs-')?'Ngăn xếp từ đáy':'Đang chờ',values(s.front.map(vertex)))
   }
   show(r.topo?'Thứ tự đã xếp':'Đã xét',values(s.used.map(vertex)))
   show(r.topo?'Cung đã bỏ':'Cạnh đã chọn',(s.tree||r.topo?s.chosen:s.path.slice().reverse()).map(i=>edgeName(s.links[i])).join(', '))
   show(r.unweighted?'Cạnh đầu vào':'Trọng số',values(s.links.map(e=>edgeName(e)+(r.unweighted?'':' = '+e.w))));break
  case 'tree':
   show('Thứ tự chèn',values(r.inputs.a))
   for(const n of s.nodes)show('Khóa '+n.key,(n.parent==null?'Gốc':'Cha '+n.parent)+' · cao '+n.h+' · cân bằng '+n.b)
   break
  case 'fenwick':
   show('Dãy gốc',values(r.inputs.a));show('BIT từ ô 1',repr(s.bit.slice(1)))
   show('Tổng tạm',s.total);break
  case 'points':
   show(r.id==='knn'?'Mẫu mới':'Các tâm',values(s.centers.map(pairText)))
   s.pts.forEach((p,i)=>show('Điểm '+(i+1),pairText(p)+' · '+(s.groups[i]<0?'chưa gán':r.id==='knn'?vertex(s.groups[i]):'cụm '+(s.groups[i]+1))))
   break
  case 'optimizer':
   show('w',repr(s.w));show('Mục tiêu',repr(s.target));show('L(w)',showNum(loss(s.w,s.target)))
   if(['momentum','adam','adamw'].includes(r.id))show('m',repr(s.m))
   if(['rmsprop','adagrad','adam','adamw'].includes(r.id))show('v',repr(s.v))
   break
  case 'story':
   show('Giá trị',s.nodes?values(s.nodes.map((x,i)=>x+' = '+s.values[i])):repr(s.values))
   if(s.nodes)show('Các cạnh',values(s.edges.map(([u,v,w])=>s.nodes[u]+(s.directed?' → ':' – ')+s.nodes[v]+(w==null?'':' ('+w+')'))))
   break
 }
 return rows
}
function inspectDialog(){
 const r=current,f=frameNow()
 const rows=inspectRows(r,position)
 modal('Trạng thái ở bước '+position,'<p id="alStateSummary"><b>'+readableMath(f.msg)+'</b></p><p class="alNote">'+readableMath(explainStep(r,position))+'</p>'+
  '<code>'+esc(r.code[f.line])+'</code>'+
  '<dl class="alValues">'+rows.map(([key,v])=>'<dt>'+esc(key)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl>'+
  '<div class="alActions"><button id="alPrevState" class="alOutline">Lùi một bước</button><button id="alNextState" class="alPrimary">Bước tiếp</button>'+
  '<button id="alStateTrace" class="alLink">Nhật ký</button></div>'+
  '<details class="objectReader"><summary>Chọn vật thể trên mô hình</summary>'+
  '<div class="objectChoices"></div><p class="objectNotes"></p></details>')
 const objects=el('Content').querySelector('.objectReader')
 sceneChoices(objects,viewer,r.frames.length-1,(action,i)=>{
  const tab=pageTab
  closeDialog();action()
  if(!active||el('Dialog').open||pageTab!==tab)return
  inspectDialog()
  const group=el('Content').querySelector('.objectReader')
  group.open=true
  const target=group.querySelector('.objectChoices').children[i]||group.querySelector('summary')
  target.focus()
 })
 el('PrevState').disabled=position===0
 el('NextState').disabled=position===r.frames.length-1
 const step=(delta,id)=>{
  jumpTo(position+delta)
  inspectDialog()
  const target=el(id).disabled?el(delta>0?'PrevState':'NextState'):el(id)
  target.setAttribute('aria-describedby','alDialogTitle alStateSummary')
  target.focus()
 }
 click('PrevState',()=>step(-1,'PrevState'))
 click('NextState',()=>step(1,'NextState'))
 click('StateTrace',traceDialog)
}
