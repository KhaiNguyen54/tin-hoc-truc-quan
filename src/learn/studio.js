// One reusable 2D canvas for the book. ResizeObserver and input handlers
// live as long as this instance, irrespective of the number of page turns.
function makeDiagramStudio(){
 const canvas=document.createElement('canvas'),ctx=drawingContext(canvas)
 let lost=!ctx
 const {between,value}=lessonKit
 let current,drag,raf=0,bar,objects=[],labels=[]
 canvas.tabIndex=0
 canvas.setAttribute('aria-label','Hình 2D. Dùng mũi tên để đổi dữ liệu, Enter để đọc hình.')
 canvas.setAttribute('aria-keyshortcuts','Enter ArrowLeft ArrowRight')
 function set(key,val,keep=false){
  const changes=typeof key==='object'?key:{[key]:val}
  for(const [name,v] of Object.entries(changes)){
   const p=L.params.find(p=>p.name===name)
   if(!p||!Number.isFinite(v))continue
   const low=p.min??0,high=p.max??p.options.length-1,step=p.step||1
   values[name]=between(+(low+Math.round((v-low)/step)*step).toFixed(7),low,high)
  }
  inputs();calc(keep?pos:0);ping()
 }
 function jump(n){stopPlayback();pos=between(Math.round(n),0,frames.length-1);draw();ping()}
 function change(p,dir){
  const hi=p.max??p.options.length-1,lo=p.min??0,v=values[p.name]+dir*(p.step||1)
  set(p.name,v>hi+1e-8?lo:v<lo-1e-8?hi:v,true)
 }
 function diagram(g){
  current=g
  labels=diagramText(g)
  objects=L.params.map(p=>({
   name:'Đổi '+p.label,labels:[p.options?.[values[p.name]]??value(values[p.name])],
   click:()=>change(p,1),draggable:p===L.params[0]
  }))
  objects.push(...frames.map((f,i)=>({name:'Xem bước '+i,labels:[currentCode()[f.line]],click:()=>jump(i)})))
  canvas.setAttribute('aria-label',L.title+'. '+frames[pos].msg+' Phím trái, phải đổi '+L.params[0].label+'. Enter đọc hình.')
  const hint=!lost?'Kéo nút vàng để đổi “'+L.params[0].label+'”.':'Không vẽ được hình. Chọn Đọc hình để xem dữ liệu.'
  update('modelHint',hint);canvas.title=hint
  const graphic=canvas.parentElement,note=graphic?.querySelector('.noDrawing')
  if(lost&&graphic&&!note){
   const warning=graphic.appendChild(document.createElement('p'))
   warning.className='noDrawing'
   warning.textContent=hint
  }else if(!lost)note?.remove()
 }
 function resize(){
  if(!current||lost||!canvas.isConnected||studio!==self)return
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(w<10||h<10)return
  const scale=Math.min(2,Math.sqrt(900000/(w*h)),Math.max(devicePixelRatio,1.5))
  const W=Math.round(w*scale),H=Math.round(h*scale)
  if(canvas.width!==W)canvas.width=W
  if(canvas.height!==H)canvas.height=H
  ctx.setTransform(W/w,0,0,H/h,0,0)
  const shelf=between(h*.18,30,48)
  ctx.clearRect(0,0,w,h)
  paintDiagram(ctx,current,w,h-shelf)
  const p=L.params[0],v=values[p.name],lo=p.min??0,hi=p.max??p.options.length-1
  const y=h-shelf/2,start=.45*w,end=w-21,x=start+(end-start)*(v-lo)/(hi-lo)
  bar={start,end,lo,hi,y}
  ctx.fillStyle='#174e50'
  ctx.beginPath()
  if(ctx.roundRect)ctx.roundRect(2,h-shelf+1,w-4,shelf-2,8)
  else ctx.rect(2,h-shelf+1,w-4,shelf-2)
  ctx.fill()
  ctx.font='600 '+between(w/26,11,17)+'px Be, sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fffbeb'
  ctx.fillText(p.label+' · '+(p.options?.[v]??value(v)),start*.5,y+1,start-22)
  ctx.fillStyle='#a5c7b9';ctx.fillRect(start,y-1.5,end-start,3)
  ctx.fillStyle='#efbc57';ctx.fillRect(start,y-1.5,x-start,3)
  ctx.beginPath();ctx.arc(x,y,Math.min(shelf*.31,13),0,Math.PI*2);ctx.fill()
  ctx.strokeStyle='#fff0cd';ctx.lineWidth=1.5;ctx.stroke()
 }
 function build(){
  if(canvas.parentElement!==$('graphic'))$('graphic').replaceChildren(canvas)
  models[index](tools,values,pos,frames[pos])
  resize()
 }
 function stop(){
  drag=null;cancelAnimationFrame(raf);raf=0
 }
 function release(){
  stop();canvas.remove();canvas.width=canvas.height=1
  current=bar=null;objects=[];labels=[]
 }
 function move(e,commit=false){
  if(!drag||drag.pointer!==e.pointerId||drag.id!==index||!bar)return
  const {start,end,lo,hi}=bar
  const v=lo+(hi-lo)*between((e.clientX-canvas.getBoundingClientRect().left-start)/(end-start),0,1)
  const apply=()=>{if(drag&&drag.id===index)set(L.params[0].name,v,true)}
  cancelAnimationFrame(raf)
  if(commit){apply();stop()}
  else raf=requestAnimationFrame(apply)
 }
 canvas.addEventListener('contextlost',()=>{
  lost=true;stop();bar=null
  if(canvas.isConnected&&studio===self)self.build()
 })
 canvas.addEventListener('contextrestored',()=>{
  lost=!ctx
  if(canvas.isConnected&&studio===self)self.build()
 })
 canvas.onpointerdown=e=>{
  if(!bar||e.button!==0||!e.isPrimary)return
  const r=canvas.getBoundingClientRect()
  if(e.clientY-r.top<bar.y-24)return
  if(e.clientX-r.left<bar.start-15){change(L.params[0],1);return}
  canvas.setPointerCapture(e.pointerId)
  drag={pointer:e.pointerId,id:index};move(e)
 }
 canvas.onpointermove=e=>move(e)
 canvas.onpointerup=e=>move(e,true)
 canvas.onlostpointercapture=canvas.onpointercancel=stop
 canvas.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key==='Enter'){e.preventDefault();openSceneReader();return}
  if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'].includes(e.key))return
  e.stopPropagation();e.preventDefault()
  const p=L.params[0]
  if(e.key==='Home'||e.key==='End')set(p.name,e.key==='Home'?(p.min??0):(p.max??p.options.length-1),true)
  else change(p,['ArrowLeft','ArrowDown'].includes(e.key)?-1:1)
 }
 if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas)
 else window.addEventListener('resize',resize)
 window.addEventListener('blur',stop)
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&studio===self){stop();stopPlayback()}})
 const tools={diagram,set,jump}
 const self={build,canvas,resize,tools,release,get objects(){return objects},
  describe:()=>({items:objects,labels}),status:()=>({lightMode:true,webgl:false,width:canvas.width,height:canvas.height,losses:0}),
  quality(){},reset(){},restoreView(){},viewState(){},
  copyFrame(copy){
   if(lost)return
   copy.width=canvas.width;copy.height=canvas.height
   drawingContext(copy)?.drawImage(canvas,0,0)
  }}
 return self
}

let spatialStudio,diagramStudio
function useStudio(flat){
 const next=flat?(diagramStudio??=makeDiagramStudio()):(spatialStudio??=makeStudio())
 if(studio&&studio!==next){
  studio.release()
  next.quality()
 }
 studio=next
 const lab=$('lab')
 lab.classList.toggle('flat',!!flat)
 lab.querySelector('.heading .eyebrow').innerHTML=icon(flat?'chart':'cube')+(flat?'Mô phỏng 2D':'Mô phỏng 3D')
 $('readScene').querySelector('span').textContent=flat?'Đọc hình':'Đọc mô hình'
 label($('readScene'),flat?'Đọc hình và đổi dữ liệu':'Đọc mô hình và chọn vật thể')
 $('help3').innerHTML=icon('info')+(flat?'Cách dùng':'Cách xoay')
 label($('help3'),flat?'Cách dùng hình 2D':'Cách xoay và điều khiển mô hình')
}
