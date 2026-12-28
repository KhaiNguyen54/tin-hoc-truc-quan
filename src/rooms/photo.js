const {find,lesson,signal,table}=api
const {modes,filter}=imageLab
root.className='roomStack photoRoom'
root.innerHTML=`<div class="photoIntro roomRow between">
 <button class="action" id="loadPhoto">${icon('photo')} Mở ảnh</button><input type="file" hidden aria-label="Mở ảnh trên máy" id="photoFile" accept="image/png,image/jpeg,image/webp">
 <button id="photoReset">${icon('reset')} Dùng ảnh mẫu</button></div>
 <p id="fileNote" class="roomHint" role="status"></p>
 <div class="roomGrid">
  <div class="roomStack photoTools">
   <label for="photoMode" class="modeLabel">Chế độ xử lý
    <select id="photoMode">${modes.map(([key,name],i)=>`<option value="${key}">${i+1} · ${name}</option>`).join('')}</select>
   </label>
   <div class="roomStack roomPaper photoExplain"><h3 id="modeTitle"></h3>
    <p id="modeInfo"></p><p id="filterState" role="status" aria-atomic="true"></p>
    <div id="photoLesson"></div></div>
   <details class="photoRegion"><summary>Tọa độ vùng và điểm đọc</summary>
    <p class="roomHint">Tính từ góc trái trên (0, 0). Chọn hai góc đối diện, tính cả hai đầu. Các phép lọc chỉ đọc và ghi trong vùng này.</p>
    <form id="photoCoords" class="roomStack">
     <div class="coordGrid">${['Trái x₀','Trên y₀','Phải x₁','Dưới y₁','Đọc x','Đọc y'].map((s,i)=>`<label>${s}<input required type="number" min="0" step="1" id="point${i}"></label>`).join('')}</div>
     <button class="action">Áp dụng tọa độ</button>
    </form>
   </details>
   <details class="photoSettings"><summary>Quy ước tính</summary>
    <p>Ảnh PNG, JPG hoặc WebP tối đa 12 MB và 50 triệu điểm. Ảnh lớn được thu gọn vừa 512 × 384, nền trong suốt ghép với trắng.</p>
    <p>Độ sáng toàn dải 8 bit theo hệ số BT.601. Các kênh, bộ lọc và mặt nạ hiển thị dưới dạng ảnh xám, trừ tô miền, vẽ hộp và đánh dấu góc. Ngưỡng thủ công lấy cả điểm bằng ngưỡng.</p>
    <p>Bộ lọc lân cận lặp điểm biên. Phép co, giãn, mở và đóng coi ngoài vùng là nền đen. Vạch so sánh chỉ thay đổi cách xem. Mỗi lần tính đều dùng ảnh gốc.</p>
   </details>
  </div>
  <div class="roomStack photoStage">
   <div class="roomPaper roomStack photoViewer">
    <div class="roomRow between"><b>Ảnh gốc</b><b>Kết quả</b></div>
    <div id="photoSurface">
     <canvas id="photoSource" aria-hidden="true"></canvas>
     <canvas id="photoResult" role="img" aria-label="Ảnh kết quả trong vùng chọn"></canvas>
     <i id="photoLine"></i><i id="selection" hidden></i><i id="probeDot" hidden></i>
    </div>
    <label for="wipe">Vạch so sánh · <span id="wipePct"></span>
     <input id="wipe" type="range" min="0" max="100" value="50">
    </label>
    <div id="photoParams" class="roomStack"></div>
    <div class="roomButtons" role="group" aria-label="Thao tác trên ảnh">
     <button data-tool="wipe" aria-pressed="true">Kéo vạch</button>
     <button data-tool="select" aria-pressed="false">Chọn vùng</button>
     <button data-tool="probe" aria-pressed="false">Đọc điểm</button>
     <button id="fullPhoto">Toàn ảnh</button>
    </div>
    <small id="photoTip"></small>
    <p id="regionText" class="roomHint"></p>
    <div class="roomNote"><b id="pixelTitle"></b><p id="pixelRead" role="status"></p></div>
   </div>
   <details id="histogram"><summary>Histogram độ sáng trong vùng</summary>
    <div id="histPlot" aria-hidden="true"></div><p class="roomHint">Cột trái xanh là ảnh gốc, cột phải cam là kết quả. Thang chung theo cột cao nhất.</p>
    <div id="histTable"></div>${lesson(630)}
   </details>
  </div>
 </div>`
const src=find('#photoSource'),dst=find('#photoResult'),surface=find('#photoSurface')
const source=drawingContext(src,{willReadFrequently:true}),output=drawingContext(dst,{willReadFrequently:true})
const chooser=find('#photoMode'),divider=find('#wipe'),note=find('#fileNote')
const coords=Array.from(find('#photoCoords').querySelectorAll('input'))
let roi,point,drag,readId=0,operation='wipe',pending=0,loading=null,stats
const clamp=(n,lo,hi)=>Math.min(hi,Math.max(n,lo))
function rectangle(x,y,a,b){
 return {x:Math.min(x,a),y:Math.min(y,b),w:1+Math.abs(a-x),h:1+Math.abs(b-y)}
}
function viewWipe(pct){
 divider.value=clamp(Math.round(pct),0,100)
 surface.style.setProperty('--split',divider.value+'%')
 find('#wipePct').textContent=divider.value+'% ảnh gốc'
 find('#photoLine').hidden=+divider.value===0||+divider.value===100
}
function useTool(name){
 operation=name
 surface.dataset.tool=name
 for(const btn of root.querySelectorAll('button[data-tool]'))btn.setAttribute('aria-pressed',btn.dataset.tool===name)
 find('#photoTip').textContent={
  wipe:'Kéo trên ảnh hoặc dùng phím mũi tên trên thanh. Đưa vạch về 0% để xem toàn bộ kết quả.',
  select:'Kéo một hình chữ nhật từ góc này sang góc kia. Vùng ngoài khung giữ nguyên.',
  probe:'Chạm một điểm trên ảnh để đọc RGB. Cũng có thể nhập tọa độ bằng bàn phím.'
 }[name]
 if(point)find('#probeDot').hidden=name!=='probe'
}
function markRegion(r){
 const el=find('#selection')
 el.hidden=r.w===src.width&&r.h===src.height
 el.style.left=100*r.x/src.width+'%';el.style.top=100*r.y/src.height+'%'
 el.style.width=100*r.w/src.width+'%';el.style.height=100*r.h/src.height+'%'
 find('#regionText').textContent=`Vùng (${r.x}, ${r.y}) → (${r.x+r.w-1}, ${r.y+r.h-1}) · ${r.w} × ${r.h} điểm`
}
// Keep all filters usable on a known numerical sample if a browser
// cannot create a canvas or refuses pixel readback. Never use the file then.
function numberSample(){
 stopRead()
 loading=null
 find('.photoIntro').remove()
 find('.photoRegion').remove()
 find('.photoSettings').remove()
 note.textContent='Trình duyệt chưa cho phép xử lý ảnh trên máy. Hãy thử bộ lọc trên bảng 8 × 8 có sẵn. Mỗi ô ghi ba kênh đỏ, lục và lam.'
 const params=find('#photoParams'),stage=find('.photoStage')
 stage.replaceChildren(params)
 const grid=stage.appendChild(document.createElement('div'))
 grid.className='roomStack'
 const ids=Array.from({length:8},(_,i)=>i),image=new Uint8ClampedArray(256)
 for(const y of ids)for(const x of ids){
  image.set(x>=2&&x<=5&&y>=2&&y<=5?[230,180,30,255]:[20,40,80,255],4*(8*y+x))
 }
 const rgb=(bytes,name)=>table(name,['y / x',...ids],ids.map(y=>[y,...ids.map(x=>{
  const i=4*(8*y+x)
  return bytes.subarray(i,i+3).join('·')
 })]))
 function recalculate(){
  const msg=find('#filterState')
  try{
   const result=filter(image,8,8,chooser.value,...Array.from(params.querySelectorAll('input'),el=>+el.value))
   grid.innerHTML=rgb(result.pixels,'Kết quả')+rgb(image,'Ảnh mẫu')
   msg.className='roomHint'
   msg.textContent=result.info||'Đã tính 64 điểm trên ảnh mẫu.'
  }catch(error){
   grid.innerHTML=rgb(image,'Ảnh mẫu')
   msg.className='roomError'
   msg.textContent=error instanceof RangeError?error.message:'Chưa xử lý được ảnh mẫu.'
  }
 }
 chooser.onchange=()=>choose(recalculate)
 params.oninput=e=>{
  e.target.previousElementSibling.querySelector('span').textContent=e.target.value
  recalculate()
 }
 choose(recalculate)
}
function inspect(){
 const [x,y]=point
 const rgb=ctx=>Array.from(ctx.getImageData(x,y,1,1).data.slice(0,3)).join(', ')
 find('#pixelTitle').textContent=`RGB tại (${x}, ${y})`
 find('#pixelRead').textContent=`(${rgb(source)}) → (${rgb(output)})`
 const dot=find('#probeDot')
 dot.style.left=(x+.5)/src.width*100+'%';dot.style.top=(y+.5)/src.height*100+'%'
 dot.hidden=operation!=='probe'
}
function syncFields(){
 const points=[roi.x,roi.y,roi.x+roi.w-1,roi.y+roi.h-1,...point]
 coords.forEach((field,i)=>{
  field.max=(i%2?src.height:src.width)-1;field.value=points[i]
 })
}
function histogram(){
 if(!stats||!find('#histogram').open)return
 const grouped=bins=>Array.from({length:16},(_,i)=>bins.subarray(i*16,(i+1)*16).reduce((a,b)=>a+b,0))
 const a=grouped(stats.before),b=grouped(stats.after),max=Math.max(...a,...b,1)
 find('#histPlot').innerHTML=a.map((v,i)=>`<span><i style="height:${100*v/max}%"></i><i style="height:${100*b[i]/max}%"></i></span>`).join('')
 find('#histTable').innerHTML=table('Số điểm theo mức xám',['Khoảng','Gốc','Kết quả'],a.map((v,i)=>[i*16+'–'+(i*16+15),v,b[i]]))
}
function paint(){
 pending=0
 const {x,y,w,h}=roi
 const params=Array.from(find('#photoParams').querySelectorAll('input'),field=>+field.value)
 const message=find('#filterState')
 output.drawImage(src,0,0)
 try{
  const picture=source.getImageData(x,y,w,h)
  stats=filter(picture.data,w,h,chooser.value,...params)
  picture.data.set(stats.pixels)
  output.putImageData(picture,x,y)
  message.textContent=stats.info||`Đã xử lý ${w*h} điểm trong vùng chọn.`
  message.className='roomHint'
 }catch(error){
  stats=null
  find('#histPlot').replaceChildren();find('#histTable').replaceChildren()
  message.textContent=error instanceof RangeError?error.message:'Chưa xử lý được ảnh. Thử chọn vùng nhỏ hơn.'
  message.className='roomError'
 }
 dst.setAttribute('aria-label',find('#modeTitle').textContent+'. '+message.textContent)
 histogram();inspect();markRegion(roi)
}
function queue(){
 if(!pending)pending=requestAnimationFrame(paint)
}
function choose(render=queue){
 const [,name,id,hint,...fields]=modes[chooser.selectedIndex]
 find('#modeTitle').textContent=name
 find('#modeInfo').textContent=hint
 find('#photoLesson').innerHTML=lesson(id)
 find('#photoParams').innerHTML=fields.map(([title,v,min,max,step=1],i)=>
  `<div><label for="filter${i}">${title} · <span>${v}</span></label><input id="filter${i}" type="range" min="${min}" max="${max}" value="${v}" step="${step}"></div>`).join('')
 find('#photoParams').hidden=!fields.length
 render()
}
function full(){
 roi=rectangle(0,0,src.width-1,src.height-1)
 point=[src.width>>1,src.height>>1]
 syncFields();queue()
}
function setPhoto(image,w,h,description){
 src.width=dst.width=w;src.height=dst.height=h
 surface.style.width=`min(100%, ${Math.max(18,44*w/h)}vh)`
 surface.style.setProperty('aspect-ratio',w+'/'+h)
 surface.classList.toggle('tiny',Math.max(w,h)<=80)
 source.fillStyle='#fff';source.fillRect(0,0,w,h)
 source.drawImage(image,0,0,w,h)
 note.className='roomHint'
 note.textContent=`${description} · ${w} × ${h} điểm. Ảnh chỉ dùng trên máy.`
 drag=null;useTool('wipe');viewWipe(50);full()
}
function stopRead(){
 readId++
 if(loading?.readyState===1)loading.abort()
 loading=null
}
function loadPhoto(file){
 if(!file)return
 stopRead()
 const id=readId
 function fail(){
  if(signal.aborted||id!==readId)return
  note.className='roomError'
  note.textContent='Không đọc được ảnh. Chọn PNG, JPG hoặc WebP tối đa 12 MB và 50 triệu điểm. Ảnh hiện tại vẫn được giữ.'
 }
 if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>12*1024**2)return fail()
 note.textContent='Đang đọc tệp trên máy…'
 const reader=loading=new FileReader()
 reader.onerror=fail
 reader.onload=()=>{
  if(signal.aborted||id!==readId)return
  const img=new Image()
  img.onerror=fail
  img.onload=()=>{
   if(signal.aborted||id!==readId)return
   const {naturalWidth:w,naturalHeight:h}=img
   if(!w||!h||w*h>50000000)return fail()
   const k=Math.min(1,512/w,384/h)
   setPhoto(img,Math.max(1,Math.round(k*w)),Math.max(1,Math.round(k*h)),`Ảnh cục bộ ${w} × ${h}`)
   loading=null
  }
  img.src=reader.result
 }
 reader.readAsDataURL(file)
}
function position(e){
 const r=surface.getBoundingClientRect()
 return [clamp(Math.floor(src.width*(e.clientX-r.left)/r.width),0,src.width-1),
  clamp(Math.floor(src.height*(e.clientY-r.top)/r.height),0,src.height-1)]
}
function move(e,end=false){
 if(!drag||e.pointerId!==drag.id)return
 const next=position(e)
 if(operation==='wipe'){
  const r=surface.getBoundingClientRect()
  viewWipe(100*(e.clientX-r.left)/r.width)
 }else if(operation==='select'){
  const r=rectangle(...drag.start,...next)
  markRegion(r)
  if(end){
   roi=r;point=[r.x+(r.w>>1),r.y+(r.h>>1)]
   syncFields();queue()
  }
 }else{
  point=next
  syncFields();inspect()
 }
}
surface.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||drag)return
 surface.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,start:position(e)}
 move(e)
}
surface.onpointermove=e=>move(e)
surface.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return
 move(e,true);drag=null
}
surface.onlostpointercapture=surface.onpointercancel=e=>{
 if(drag?.id===e.pointerId){drag=null;markRegion(roi)}
}
find('#photoCoords').onsubmit=e=>{
 e.preventDefault()
 const values=coords.map(f=>+f.value)
 roi=rectangle(...values.slice(0,4));point=values.slice(4)
 syncFields();queue()
 if(matchMedia('(max-width:750px)').matches)surface.scrollIntoView({block:'center'})
}
for(const btn of root.querySelectorAll('button[data-tool]'))btn.onclick=()=>useTool(btn.dataset.tool)
find('#photoParams').oninput=e=>{
 e.target.previousElementSibling.querySelector('span').textContent=e.target.value
 queue()
}
find('#loadPhoto').onclick=()=>find('#photoFile').click()
find('#photoFile').onchange=e=>{
 const file=e.target.files[0]
 e.target.value='';loadPhoto(file)
}
chooser.onchange=()=>choose()
divider.oninput=()=>viewWipe(+divider.value)
find('#histogram').ontoggle=histogram
find('#photoReset').onclick=sample
find('#fullPhoto').onclick=full
signal.addEventListener('abort',()=>{
 stopRead()
 cancelAnimationFrame(pending)
 src.width=dst.width=0
},{once:true})

// Original built-in test chart. Curves, parallel edges, smooth gradients and
// small isolated highlights make the filters easy to compare without a file.
function sample(){
 stopRead()
 const image=document.createElement('canvas')
 image.width=480;image.height=300
 const c=drawingContext(image)
 if(!source||!output||!c)return numberSample()
 try{
  source.getImageData(0,0,1,1)
  output.getImageData(0,0,1,1)
 }catch{return numberSample()}
 function gradient(y,end,...colors){
  const g=c.createLinearGradient(0,y,0,end)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
 }
 function rect(color,x,y,w,h){
  c.fillStyle=color;c.fillRect(x,y,w,h)
 }
 function poly(color,...p){
  c.beginPath();p.forEach(([x,y])=>c.lineTo(x,y));c.closePath()
  c.fillStyle=color;c.fill()
 }
 function circle(color,x,y,r){
  c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill()
 }
 rect(gradient(0,180,'#4d85a2','#f7ac7d','#ffdd88'),0,0,480,180)
 circle('#fff0b1',318,95,49)
 for(const [y,x,w] of [[37,11,107],[65,54,123],[51,344,81],[44,365,82],[80,214,102],[98,370,112]])
  rect('#fff6e069',x,y,w,3)
 poly('#9d7180',[0,110],[61,62],[122,103],[164,86],[215,119],[255,93],[321,134],[377,98],[420,77],[480,135],[480,184],[0,184])
 poly('#ffddae',[0,110],[61,62],[94,87],[68,76],[60,80],[54,78])
 poly('#ffe7bd',[377,98],[420,77],[443,100],[414,88],[400,97],[397,94])
 poly('#495c77',[0,92],[46,117],[87,103],[167,146],[265,109],[310,147],[381,132],[480,78],[480,187],[0,187])
 poly('#215065',[0,118],[87,146],[121,133],[219,166],[243,160],[270,173],[401,145],[480,119],[480,190],[0,190])
 rect(gradient(172,300,'#70aba8','#358295','#144459'),0,172,480,128)
 poly('#ffb371c2',[302,172],[326,172],[340,260],[285,260])
 for(let i=0;i<110;i++){
  const x=(137*i)%509-30,y=173+(47*i)%123
  rect(i%2?'#164b6270':'#abd1c870',x,y,7+i%41,1+i%2)
 }
 for(let i=0;i<19;i++)rect(i%3?'#ffe8a7':'#e88755',300-i+(i*11)%19,173+i*4,20+i*1.2,2)
 // Lighthouse and its outcrop.
 poly('#233544',[0,190],[69,175],[92,164],[174,167],[227,189],[237,208],[145,212],[0,224])
 poly('#f2d3a3',[99,174],[114,61],[139,61],[155,174])
 poly('#fff8d5',[99,174],[114,61],[126,61],[126,174])
 for(const [y,a,b] of [[75,112,141],[117,106,147]]){
  poly('#c94831',[a,y],[b,y],[b+3,y+21],[a-3,y+21])
  poly('#e75c35',[a,y],[126,y],[126,y+21],[a-3,y+21])
 }
 rect('#183647',118,148,13,26)
 rect('#16313e',122,102,7,11)
 rect('#183747',106,55,40,8)
 rect('#512e28',114,35,25,20)
 rect('#ffdc89',117,37,19,17);rect('#702928',125,36,3,18)
 poly('#b33925',[108,36],[126,21],[145,36])
 rect('#273339',125,15,2,8)
 for(const [x,y,r] of [[22,184,47],[79,182,32],[163,175,29],[189,188,39],[440,245,58],[470,253,81]]){
  rect('#392722',x-2,y-r,4,r)
  for(let j=0;j<3;j++)poly(j%2?'#174948':'#133639',[x,y-r+j*8],[x-r*.31,y-r*.37+j*8],[x+r*.31,y-r*.37+j*8])
 }
 poly('#102e3f',[0,228],[45,236],[119,283],[179,300],[0,300])
 poly('#183845',[304,300],[380,269],[411,242],[480,234],[480,300])
 // A small boat on the light water.
 rect('#442b2a',365,159,2,55)
 poly('#fff5c6',[363,163],[333,208],[363,208])
 poly('#ed6b36',[369,174],[369,208],[389,208])
 poly('#712d24',[332,212],[396,212],[382,221],[343,221])
 rect('#fbd58a',343,225,34,2)
 chooser.value='gray'
 setPhoto(image,image.width,image.height,'Ảnh mẫu · Hải đăng')
 choose()
}
sample()
