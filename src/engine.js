const models=[]
// The initial frame is step 0. Resolve both the label and the callback
// against the current trace, even for a "last" or "next" chip.
function sceneStep(d,i){
 const target=Math.min(d.lastStep,Math.max(0,Math.round(i)))
 return {name:'Xem bước '+target,click:()=>d.jump(target)}
}
function cycleParameter(d,p,key,keep=true){
 const param=d.params.find(a=>a.name===key)
 return ()=>d.set(key,p[key]>=param.max?param.min:p[key]+(param.step||1),keep)
}
// Text controls remain available if a browser cannot allocate a 2D canvas.
function drawingContext(surface,options){
 try{return surface.getContext('2d',options)}catch{return null}
}
function makeStudio(){
 // One renderer and one set of GPU caches serve the book and the optional AI lab.
 let host=null,bookView
 const halt=()=>host?host.stop():stopPlayback()
 function mount(next){
  if(host===next)return
  if(!host&&next&&home)bookView={id:last,view:viewState()}
  halt();settle();last=-1;host=next
 }
 const T=THREE,V=T.Vector3,vec=(...a)=>new V(...a),scene=new T.Scene(),camera=new T.OrthographicCamera(-7,7,4,-4,.1,180)
 // Both renderers use the same world transforms. Update them once per paint
 // and only revisit the label sprites after screen-space layout.
 scene.matrixWorldAutoUpdate=false
 const {canvas:surface,context,contextOptions,mobile}=bookSurface()
 bookSurface.pending=null
 let canvas=surface,renderer,root=new T.Group(),last=-1,home,az,el,target,mag,contextLost=false,active,raf=0,paintFrame=0,track=[],prev=new Map()
 let fallback,losses=0,lightMode=false
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),rad=Math.PI/180
 if(context)try{
 renderer=new T.WebGLRenderer({canvas,context,...contextOptions})
 renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFSoftShadowMap
 }catch{renderer=undefined;canvas=document.createElement('canvas')}
 canvas.tabIndex=0
 canvas.setAttribute('aria-label','Cảnh 3D. Enter để đọc và chọn vật thể. Phím mũi tên để xoay, giữ Shift để dịch, cộng và trừ để thu phóng, 0 để đặt lại góc nhìn.')
 canvas.setAttribute('aria-keyshortcuts','Enter')
 const light=(x,y,z,c,p)=>{let l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l);return l}
 const sun=light(-5,11,6,0xfff1d9,2.05)
 sun.castShadow=true;const shadowSize=mobile?512:1024
 sun.shadow.mapSize.set(shadowSize,shadowSize);sun.shadow.normalBias=.019;sun.shadow.bias=-.00035
 Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:.2,far:32});sun.shadow.camera.updateProjectionMatrix()
 light(6,6,-6,0xc3efff,1.35);light(4,3,6,0xffeeee,.57)
 scene.add(root,new T.HemisphereLight(0xfffcf0,0xd5c8b1,1.62))
 const objects=[],targets=new Set(),tracked=new Set(),tags=[],materials=new Map(),geoms=new Map(),sprites=new Map()
 // A long row of results can cost more than dozens of digits. Limit the
 // cache by pixel count as well as item count, keeping the current frame.
 const chooseLight=()=>prefs.quality==='light'||(prefs.quality!=='detail'&&
  (losses>0||navigator.deviceMemory<=2||navigator.connection?.saveData||mobile&&!renderer))
 function quality(){
  const next=!!chooseLight()
  if(lightMode===next)return
  lightMode=next
  sun.castShadow=!lightMode
  if(renderer)renderer.shadowMap.enabled=!lightMode
  if(home){
   trimSprites(true)
   clearStand()
   geoms.forEach(g=>g.dispose());geoms.clear()
   prev.clear();build()
  }
 }
 quality()
 const usedSprites=new Set()
 let spritePixels=0
 function trimSprites(clear=false){
  const spriteBudget=lightMode?524288:mobile?1048576:2621440
  for(const [key,m] of sprites){
   if(!clear&&sprites.size<=220&&spritePixels<=spriteBudget)break
   if(!clear&&usedSprites.has(m))continue
   const {width,height}=m.map.image
   spritePixels-=width*height
   m.map.dispose();m.dispose();sprites.delete(key)
   // Release native canvas backing stores now, even before WebKit runs GC.
   m.map.image.width=m.map.image.height=1
  }
 }
 function attach(obj,x,y,z,parent){obj.position.set(x,y,z);(parent||root).add(obj);return obj}
 function group(x,y,z,options={},parent){
 const g=attach(new T.Group(),x,y,z,parent);g.userData=options
 if(options.click||options.drop||options.name){objects.push(g);targets.add(g)}
 const id=options.id||options.name
 if(id&&!tracked.has(id)){tracked.add(id);track.push({g,key:id,goal:g.position.clone()})}
 return g
 }
 function mesh(shape,c,x,y,z,parent){
 if(!materials.has(c))materials.set(c,new T.MeshPhongMaterial({color:c,shininess:41,specular:0x292929}))
 let o=new T.Mesh(shape,materials.get(c));o.castShadow=!!renderer;o.receiveShadow=true
 return attach(o,x,y,z,parent)
 }
 // Draw repeated solids together. Keep the original hierarchy for picking,
 // dragging, the text reader and software rendering during WebGL recovery.
 const canBatch=renderer&&(renderer.capabilities.isWebGL2||renderer.extensions.has('ANGLE_instanced_arrays'))
 const batches=new Map(),solid=canBatch&&new T.MeshPhongMaterial({color:0xffffff,shininess:41,specular:0x292929})
 let dirty=false
 function batchSolids(){
  if(!canBatch)return
  const byShape=new Map()
  root.traverseVisible(o=>{
   if(!o.isMesh||o.material.transparent)return
   if(!byShape.has(o.geometry))byShape.set(o.geometry,[])
   byShape.get(o.geometry).push(o)
  })
  for(const [shape,{mesh,capacity}] of batches){
   const n=byShape.get(shape)?.length||0
   if(n>=4&&n<=capacity)continue
   scene.remove(mesh);mesh.dispose();batches.delete(shape)
  }
  for(const [shape,items] of byShape){
   if(items.length<4)continue
   if(!batches.has(shape)){
    const capacity=2**Math.ceil(Math.log2(items.length))
    const mesh=new T.InstancedMesh(shape,solid,capacity)
    mesh.castShadow=mesh.receiveShadow=true
    mesh.frustumCulled=false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    batches.set(shape,{mesh,capacity});scene.add(mesh)
   }
   const batch=batches.get(shape),mesh=batch.mesh
   batch.items=items;mesh.count=items.length
   items.forEach((o,i)=>{o.layers.set(1);mesh.setColorAt(i,o.material.color)})
   mesh.instanceColor.needsUpdate=true
  }
 }
 function syncSolids(){
  for(const {mesh,items} of batches.values()){
   for(let i=0;i<items.length;i++)mesh.setMatrixAt(i,items[i].matrixWorld)
   mesh.instanceMatrix.needsUpdate=true
  }
  dirty=false
 }
 function cached(key,maker){if(!geoms.has(key))geoms.set(key,maker());return geoms.get(key)}
 function box(x,y,z,w,h,dep,c,parent){
 let geo=cached([w,h,dep].join(','),()=>{
 let b=Math.min(.115,w*.2,h*.2,dep*.2)
 if(!renderer||b<(lightMode?.055:.013))return new T.BoxGeometry(w,h,dep)
 let g=new T.BoxGeometry(w,h,dep,3,3,3),p=g.attributes.position,n=g.attributes.normal
 for(let i=0;i<p.count;i++){
 let a=vec().fromBufferAttribute(p,i)
 let inner=vec(...[w,h,dep].map((v,j)=>Math.sign(a.getComponent(j))*(v/2-b)))
 let d=vec(...[w,h,dep].map((v,j)=>Math.abs(a.getComponent(j))>v*.37?Math.sign(a.getComponent(j)):0)).normalize()
 a.copy(inner).addScaledVector(d,b);p.setXYZ(i,a.x,a.y,a.z);n.setXYZ(i,d.x,d.y,d.z)
 }
 return g
 })
 return mesh(geo,c,x,y,z,parent)
 }
 function ball(x,y,z,r,c,parent){
 const fine=renderer&&!lightMode
 const o=mesh(cached('sphere',()=>new T.SphereGeometry(1,fine?(mobile?18:28):10,fine?(mobile?12:18):7)),c,x,y,z,parent);o.scale.setScalar(r);return o
 }
 function cyl(x,y,z,r,h,c,parent){
 const o=mesh(cached('cyl',()=>new T.CylinderGeometry(1,1,1,renderer&&!lightMode?(mobile?20:32):12)),c,x,y,z,parent);o.scale.set(r,h,r);return o
 }
 function line(a,b,r,c,parent){
 const start=vec(...a),delta=vec(...b).sub(start),len=delta.length(),mid=start.addScaledVector(delta,.5)
 const o=cyl(mid.x,mid.y,mid.z,r,Math.max(.001,len),c,parent);o.quaternion.setFromUnitVectors(vec(0,1,0),delta.normalize());return o
 }
 const measure=document.createElement('canvas')
 measure.width=measure.height=1
 const metrics=drawingContext(measure),font='bold 66px Arial,sans-serif'
 if(metrics)metrics.font=font
 let memoryWarning=false
 function warnMemory(){
  if(memoryWarning)return
  memoryWarning=true
  const message='Không đủ bộ nhớ để vẽ. Chọn Đọc mô hình để tiếp tục bằng chữ.'
  if(host)host.hint(message)
  else update('modelHint',message)
  toast(message)
 }
 function tag(x,y,z,text,h=.4,fg='#fffbee',bg='#173f49',parent){
 const key=[text,fg,bg].join('|')
 if(!sprites.has(key)){
 const cv=document.createElement('canvas')
 const width=Math.ceil(metrics?.measureText(String(text)).width??String(text).length*44)+44
 const height=lightMode?48:mobile?72:96
 cv.width=Math.min(2048,Math.ceil(width*height/96));cv.height=height
 const ctx=drawingContext(cv)
 if(ctx){
  ctx.scale(cv.width/width,height/96);ctx.font=font
  if(bg){ctx.fillStyle=bg;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(0,0,width,96,23);else ctx.rect(0,0,width,96);ctx.fill()}
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(text),width/2,50)
 }else{
  // A missing texture need not block the steps or the accessible object list.
  cv.width=cv.height=1;warnMemory()
 }
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
 spritePixels+=cv.width*cv.height
 sprites.set(key,new T.SpriteMaterial({map:tex,depthTest:false,depthWrite:false,transparent:true}))
 }
 const m=sprites.get(key),s=new T.Sprite(m);s.scale.set(h*m.map.image.width/m.map.image.height,h,1);s.renderOrder=8
 usedSprites.add(m)
 tags.push({text:String(text),sprite:s,anchor:vec(x,y,z),point:vec(),w:s.scale.x/2,h:h/2})
 return attach(s,x,y,z,parent)
 }
 let tray=false
 function base(){
 tray=true
 const g=group(0,0,0)
 box(0,-.32,0,11.76,.42,5.98,'#173942',g);box(0,-.17,0,11.81,.09,6.02,'#d8a45f',g)
 box(0,-.08,0,11.76,.16,5.99,'#266071',g)
 for(const x of [-5.56,5.56])for(const z of [-2.67,2.67]){
 cyl(x,.012,z,.109,.034,'#ffcb73',g);box(x,.037,z,.14,.01,.024,'#8b5e30',g).rotation.y=.5
 cyl(x,-.59,z,.23,.23,'#173037',g)
 }
 return g
 }
 const view=(yaw=-10,elevation=34,y=1,width=14)=>{home={yaw,elevation,y,width}}
 function set(key,value,keep=false){
 if(host)return host.set(key,value,keep)
 let updates=typeof key==='object'?key:{[key]:value}
 for(let k in updates){let p=L.params.find(v=>v.name===k);if(!p)continue
 let v=updates[k]
 if(p.options)v=clamp(Math.round(v),0,p.options.length-1)
 if(p.min!==undefined)v=clamp(+(p.min+Math.round((v-p.min)/(p.step||1))*(p.step||1)).toFixed(7),p.min,p.max)
 if(typeof v==='number'&&!isFinite(v))continue
 values[k]=v}
 inputs();calc(keep?(groupsByChapter[chapter]&&pos===frames.length-1?Infinity:pos):0);ping()
 }
 const jump=i=>{if(host)return host.jump(i);stopPlayback();pos=clamp(Math.round(i),0,frames.length-1);draw();ping()}
 let message
 const hint=s=>{message=s}
 const tools={box,ball,cyl,line,tag,group,base,view,set,jump,hint,
  get lastStep(){return frames.length-1},get params(){return L.params}}
 // Bound the drawing buffer even on high-DPI displays and large projectors.
 let prevWidth,prevHeight,moving=false
 function resize(redraw=true,defer=false){
 const {clientWidth:cw,clientHeight:ch}=canvas
 if(!canvas.isConnected||!cw||!ch||!home)return
 const surface=fallback||canvas
 if(active&&(cw!==prevWidth||ch!==prevHeight)){settle();redraw=true}
 prevWidth=cw;prevHeight=ch
 const gpu=renderer&&!fallback
 const budget=gpu?(lightMode?540000:mobile?1250000:2500000):(lightMode?270000:mobile?420000:760000)
 const limit=moving?(lightMode?1:1.35):lightMode?1.5:mobile?2:2.25
 const scale=Math.min(limit,Math.max(devicePixelRatio,1.7),Math.sqrt(budget/(cw*ch)))
 const w=Math.max(1,Math.floor(cw*scale)),h=Math.max(1,Math.floor(ch*scale))
 if(surface.width!==w||surface.height!==h){
 if(renderer&&!fallback)renderer.setSize(w,h,false);else{surface.width=w;surface.height=h}
 redraw=true
 }
 if(redraw&&!document.hidden){
  if(defer)requestPaint()
  else paint()
 }
 }
 if(window.ResizeObserver)new ResizeObserver(()=>resize(false,!prevWidth&&!renderer&&!host)).observe(canvas)
 else window.addEventListener('resize',()=>resize(false))
 function watchSoftware(surface){
  surface.addEventListener('contextlost',()=>{
   if(surface!==(fallback||canvas)||!surface.isConnected)return
   halt();settle();unavailable(surface)
  })
  surface.addEventListener('contextrestored',()=>{
   if(surface===(fallback||canvas)&&canvas.isConnected)resize()
  })
 }
 if(!renderer)watchSoftware(canvas)
 if(renderer){
 canvas.addEventListener('webglcontextlost',event=>{
 event.preventDefault()
 if(contextLost)return
 contextLost=true;losses++
 if(canvas.isConnected)halt()
 settle()
 // Preserve controls on the original canvas while WebGL is unavailable.
 fallback=document.createElement('canvas')
 watchSoftware(fallback)
 fallback.setAttribute('aria-hidden','true')
 fallback.style.cssText='position:absolute;inset:0;pointer-events:none;width:100%;height:100%'
 canvas.after(fallback)
 canvas.style.opacity=0
 resize()
 })
 // Three.js reinitializes the GL state before our listener. Rebuild the current step.
 canvas.addEventListener('webglcontextrestored',()=>{
 if(fallback){fallback.remove();fallback.width=fallback.height=1}
 fallback=null;canvas.style.opacity='';canvas.parentElement?.querySelector('.noDrawing')?.remove()
 contextLost=false;prev.clear();pixels=rgba=depth=null
 // A late restore can arrive while the learner is using the 2D canvas.
 // Never attach this renderer to another lesson from a stale event.
 requestAnimationFrame(()=>{
  if(!canvas.isConnected||!host&&L?.flat)return
  if(!!chooseLight()!==lightMode)quality()
  else build()
 })
 })
 }
 // A camera-only movement does not invalidate the directional-light shadow map.
 function invalidateShadows(){dirty=true;if(renderer&&!lightMode)renderer.shadowMap.needsUpdate=true}
 function requestPaint(){
 if(!paintFrame)paintFrame=requestAnimationFrame(paint)
 }
 function reset(){az=home.yaw;el=home.elevation;mag=1;target=vec(0,home.y,0);paint()}
 function viewState(){
  if(!home||!target||az===home.yaw&&el===home.elevation&&mag===1&&
    target.x===0&&target.y===home.y&&target.z===0)return
  return [az%360,el,mag,...target.toArray()].map(n=>+n.toFixed(6))
 }
 function restoreView(data,redraw=true){
  if(host||!Array.isArray(data)||data.length!==6||!data.every(Number.isFinite))return
  const [yaw,pitch,scale,x,y,z]=data
  if(Math.abs(yaw)>360||pitch< -84||pitch>88||scale<.5||scale>3.8||
     Math.max(Math.abs(x),Math.abs(y),Math.abs(z))>2*home.width)return
  az=yaw;el=pitch;mag=scale;target.set(x,y,z)
  if(redraw)paint()
 }
 function translate(start,x,y){
  target.copy(start).add(vec(x,y,0).applyQuaternion(camera.quaternion))
  target.clampScalar(-2*home.width,2*home.width)
 }
 function nudge(key,pan=false){
  const dx=key==='ArrowLeft'?-1:key==='ArrowRight'?1:0,dy=key==='ArrowUp'?1:key==='ArrowDown'?-1:0
  if(pan){
   const step=(camera.right-camera.left)*.11
   translate(target,dx*step,dy*step)
  }else{az+=dx*12;el=clamp(el+dy*9,-84,88)}
  paint()
 }
 // Work in orthographic camera units. Always start at the authored anchor,
 // never at a previous adjustment. Both renderers use the same placement.
 const inverseParent=new T.Matrix4()
 function placeLabels(width,height){
  if(!tags.length)return
  for(let i=0;i<tags.length;i++){
   const {sprite,anchor,point,w,h}=tags[i]
   const parent=sprite.parent.matrixWorld
   point.copy(anchor).applyMatrix4(parent).applyMatrix4(camera.matrixWorldInverse)
   const x=point.x,y=point.y,limitX=width/2-w-.025,limitY=height/2-h-.025
   let px=x,py=y
   if(mag<=1){
    if(Math.abs(x)-limitX<.3)px=clamp(px,-limitX,limitX)
    if(Math.abs(y)-limitY<.3)py=clamp(py,-limitY,limitY)
   }
   // A small overlap can be resolved by moving to the closest free edge.
   // Keep labels near the object even when the camera is at a grazing angle.
   for(let j=0;j<i;j++){
    const t=tags[j],u=t.point.x,v=t.point.y
    if(Math.abs(u-px)>=w+t.w-.009||Math.abs(v-py)>=h+t.h-.009)continue
    let score=1.25
    const tryPlace=(a,b)=>{
     const cost=(a-x)**2+(b-y)**2
     if(cost>=score||Math.abs(a)>limitX||Math.abs(b)>limitY)return
     for(let l=0;l<=j;l++){
      const left=tags[l]
      if(Math.abs(left.point.x-a)<w+left.w-.009&&Math.abs(left.point.y-b)<h+left.h-.009)return
     }
     px=a;py=b;score=cost
    }
    const dx=w+t.w+.025,dy=h+t.h+.025,originX=px,originY=py
    tryPlace(originX,v-dy);tryPlace(originX,v+dy);tryPlace(u-dx,originY);tryPlace(u+dx,originY)
   }
   point.x=px;point.y=py
   if(px===x&&py===y)sprite.position.copy(anchor)
   else sprite.position.copy(point).applyMatrix4(camera.matrixWorld).applyMatrix4(inverseParent.copy(parent).invert())
   sprite.updateMatrixWorld()
  }
 }
 // A rotated tray projects a longer diagonal onto a short phone screen.
 // Fit the projected half-extents before applying the user's zoom and pan.
 function viewWidth(yaw,pitch,aspect){
  if(!tray||!mobile)return home.width
  const sin=Math.abs(Math.sin(yaw)),cos=Math.abs(Math.cos(yaw))
  const x=5.91*cos+3.01*sin
  const y=(5.91*sin+3.01*cos)*Math.abs(Math.sin(pitch))+
   (Math.abs(home.y)+.71)*Math.abs(Math.cos(pitch))
  return Math.max(home.width,2*x+.24,(2*y+.24)*aspect)
 }
 function paint(){
 cancelAnimationFrame(paintFrame);paintFrame=0
 const surface=fallback||canvas
 if(!target||!surface.width||!surface.height||document.hidden)return
 const a=az*rad,b=el*rad,aspect=surface.width/surface.height
 const w=viewWidth(a,b,aspect)/mag,h=w/aspect
 Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});camera.updateProjectionMatrix()
 camera.position.set(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)).multiplyScalar(46).add(target)
 camera.lookAt(target);camera.updateMatrixWorld()
 scene.updateMatrixWorld()
 if(dirty&&renderer&&!fallback)syncSolids()
 placeLabels(w,h)
 if(renderer&&!fallback)renderer.render(scene,camera);else software(surface)
 }
 // Software projection for browsers that disable WebGL. Both use the same 3D meshes and raycaster.
 let pixels,rgba,depth
 // Rasterize one triangle at a time. Reuse projected vertices across meshes and
 // frames instead of retaining a second copy of every triangle until draw time.
 const vertices=[],normal=vec(),edge=vec(),tint=new T.Color(),meshMatrix=new T.Matrix4()
 function unavailable(surface){
  pixels=rgba=depth=standImage=null
  const node=surface.parentElement
  if(node&&!node.querySelector('.noDrawing')){
   const note=node.appendChild(document.createElement('p'))
   note.className='noDrawing'
   note.textContent='Máy không vẽ được cảnh 3D. Chọn Đọc mô hình để tiếp tục.'
  }
  warnMemory()
 }
 // Orthographic projection is affine. Visit only the span between the
 // triangle's two edges at each row. One depth increment replaces three
 // barycentric tests per pixel, including for very thin rails and wires.
 function scan(a,b,c,dzdx,dzdy,color,w,h){
  let t
  if(a.y>b.y){t=a;a=b;b=t}
  if(b.y>c.y){t=b;b=c;c=t}
  if(a.y>b.y){t=a;a=b;b=t}
  const eps=1e-6
  const y0=Math.max(0,Math.ceil(a.y-eps)),y1=Math.min(h-1,Math.floor(c.y+eps))
  if(y0>y1)return
  const ac=(c.x-a.x)/(c.y-a.y),ab=b.y===a.y?0:(b.x-a.x)/(b.y-a.y)
  const bc=c.y===b.y?0:(c.x-b.x)/(c.y-b.y)
  for(let y=y0;y<=y1;y++){
   const p=a.x+ac*(y-a.y)
   const q=y<b.y||b.y===c.y?a.x+ab*(y-a.y):b.x+bc*(y-b.y)
   const start=Math.max(0,Math.ceil(Math.min(p,q)-eps)),end=Math.min(w-1,Math.floor(Math.max(p,q)+eps))
   let z=a.z+dzdx*(start-a.x)+dzdy*(y-a.y)
   const right=y*w+end
   for(let i=y*w+start;i<=right;i++,z+=dzdx){
    if(z<depth[i]){depth[i]=z;rgba[i]=color}
   }
  }
 }
 function software(surface){
 const ctx=drawingContext(surface),w=surface.width,h=surface.height
 if(!ctx||ctx.isContextLost?.())return unavailable(surface)
 // Some phones still return a context when there is no space left for
 // its color/depth buffers. Keep text and object actions usable in that case.
 if(pixels?.width!==w||pixels.height!==h){
  try{
   pixels=ctx.createImageData(w,h)
   rgba=new Uint32Array(pixels.data.buffer)
   depth=new Float32Array(w*h)
   standImage=null
  }catch(err){
   if(err instanceof RangeError||err instanceof DOMException)return unavailable(surface)
   throw err
  }
 }
 if(memoryWarning){
  surface.parentElement?.querySelector('.noDrawing')?.remove()
  memoryWarning=false
 }
 const proj=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 function drawMesh(o){
 if(!o.isMesh)return
 const geo=o.geometry,p=geo.attributes.position,idx=geo.index?.array
 meshMatrix.multiplyMatrices(proj,o.matrixWorld)
 const m=meshMatrix.elements
 for(let i=0,j=0;i<p.count;i++,j+=p.itemSize){
  const v=vertices[i]??(vertices[i]=vec())
  const x=p.array[j],y=p.array[j+1],z=p.array[j+2]
  v.x=(1+(m[0]*x+m[4]*y+m[8]*z+m[12]))*w/2
  v.y=(1-(m[1]*x+m[5]*y+m[9]*z+m[13]))*h/2
  v.z=(m[2]*x+m[6]*y+m[10]*z+m[14])*w*5
 }
 for(let i=0;i<(idx?idx.length:p.count);i+=3){
  const a=vertices[idx?idx[i]:i],b=vertices[idx?idx[i+1]:i+1],c=vertices[idx?idx[i+2]:i+2]
  const n=normal.subVectors(b,a).cross(edge.subVectors(c,a))
  if(n.z>=-1e-5)continue
  const dx=-n.x/n.z,dy=-n.y/n.z
  n.normalize()
  const shade=.63+Math.max(0,-n.x*.4-n.y*.57-n.z*.68)*.55
  const rgb=tint.copy(o.material.color).multiplyScalar(shade).getHex()
  const color=(255<<24)|((rgb&255)<<16)|(rgb&65280)|(rgb>>>16)
  scan(a,b,c,dx,dy,color,w,h)
 }
 }
 // Reuse both color and depth so a moving part can pass behind the
 // frame. Two 4-byte arrays cost at most 2.16 MB on phones and in
 // light mode. A normal laptop board needs more than 270k pixels, so
 // allow up to 4 MiB there. Never copy while panning or dragging.
 const budget=mobile||lightMode?270000:524288
 const cache=stand&&!moving&&!active&&w*h<=budget
 if(cache&&standImage?.view.equals(proj)){
  rgba.set(standImage.color)
  depth.set(standImage.depth)
 }else{
  rgba.fill(0)
  depth.fill(Infinity)
  if(stand)stand.traverseVisible(drawMesh)
  if(cache){
   try{
    standImage??={color:new Uint32Array(rgba.length),depth:new Float32Array(depth.length)}
    standImage.color.set(rgba)
    standImage.depth.set(depth)
    standImage.view=proj
   }catch(err){
    standImage=null
    if(!(err instanceof RangeError))throw err
   }
  }
 }
 for(const child of root.children)if(child!==stand)child.traverseVisible(drawMesh)
 ctx.putImageData(pixels,0,0)
 const units=w/(camera.right-camera.left)
 for(const {sprite,point} of tags){
  const a=sprite.scale.x*units,b=sprite.scale.y*units
  ctx.drawImage(sprite.material.map.image,(w-a)/2+point.x*units,(h-b)/2-point.y*units,a,b)
 }
 }
 function keyIsRod(g){return String(g.userData.id||'').startsWith('rod')}
 // A stand contains only immutable solids, never labels or hit targets.
 // Keep just one lesson's stand, with the same lifetime as its materials.
 let stand,assetId,standImage,standFrame
 function clearStand(){stand=null;standImage=null;standFrame=null;assetId=null}
 // The lightweight CPU path frequently revisits the same primitive shapes
 // and numeric labels. Retain only those bounded caches across book pages.
 // Always release the board, handles and projected image on a lesson change.
 const reuseAssets=()=>lightMode&&!renderer&&!host&&last>=0
 function prepare(id){
  const full=geoms.size>230||materials.size>160
  if(assetId!==id||full){
   clearStand()
   if(full||!reuseAssets()){
    for(const cache of [geoms,materials]){
     cache.forEach(item=>item.dispose())
     cache.clear()
    }
   }
   assetId=id
  }
  if(!host&&!renderer&&!stand&&models[id]?.stand)stand=models[id].stand(tools)
 }
 function build(){
 const id=host?host.id():index
 const surface=host?host.surface:$('graphic')
 // A layout read here would force the whole book to reflow before the
 // step's counter and explanation change. The observer will catch resizes.
 const sameSize=window.ResizeObserver&&!moving&&prevWidth&&canvas.parentElement===surface
 const firstSoftwareFrame=window.ResizeObserver&&!prevWidth&&!renderer&&!host
 // Only skip work for a settled, visible software board. A gesture, pending
 // paint, input change, context loss or a new surface needs a normal build.
 if(sameSize&&!renderer&&!host&&standFrame&&last===id&&
    !raf&&!paintFrame&&!active&&!memoryWarning&&!document.hidden&&
    models[id].sameScene?.(standFrame,frames[pos]))return
 cancelAnimationFrame(raf);raf=0;cancelHover();cancelGesture();objects.length=0;root.clear()
 tags.length=0;tracked.clear();targets.clear();usedSprites.clear()
 if(last!==id){trimSprites(!reuseAssets());prev.clear()}
 prepare(id)
 standFrame=stand&&!host?frames[pos]:null
 if(canvas.parentElement!==surface){surface.replaceChildren(canvas);if(fallback)canvas.after(fallback)}
 tray=!!stand;view();message='Kéo nền để xoay, cuộn để thu phóng.';track=[]
 if(host)host.render(tools)
 else{
  if(renderer)models[id].stand?.(tools)
  else if(stand&&stand.parent!==root)root.add(stand)
  models[id](tools,{...values},pos,frames[pos])
 }
 if(host)host.hint(message);else update('modelHint',message)
 if(canvas.title!==message)canvas.title=message
 trimSprites();batchSolids()
 invalidateShadows()
 if(last!==id){
  az=home.yaw;el=home.elevation;mag=1;target=vec(0,home.y,0)
  if(!host&&bookView){
   if(bookView.id===id)restoreView(bookView.view,false)
   bookView=null
  }
 }
 last=id
 const moves=track.filter(({key,goal})=>prev.has(key)&&goal.distanceTo(prev.get(key))>.01).map(a=>({...a,start:prev.get(a.key)}))
 prev=new Map(track.map(a=>[a.key,a.goal]))
 if(!contextLost&&!lightMode&&!reduced()&&moves.length&&!document.hidden){
 for(const {g,start} of moves)g.position.copy(start)
 if(sameSize)paint();else resize()
 let t0=performance.now()
 function slide(t){let q=clamp((t-t0)/415,0,1),f=q*q*(3-2*q)
 for(let {g,goal,start} of moves){g.position.lerpVectors(start,goal,f);if(keyIsRod(g)&&goal.x!==start.x)g.position.z+=Math.sin(Math.PI*f)*(goal.x>start.x?1:-1)}
 invalidateShadows();paint();raf=q<1?requestAnimationFrame(slide):0}
 raf=requestAnimationFrame(slide)
 }else if(firstSoftwareFrame)canvas.width=0
 else if(sameSize)paint()
 else resize()
 }
 const rc=new T.Raycaster(),touches=new Map()
 rc.layers.enable(1)
 function ray(e){const b=canvas.getBoundingClientRect();rc.setFromCamera(new T.Vector2((e.clientX-b.left)*2/b.width-1,1-(e.clientY-b.top)*2/b.height),camera);return rc.ray}
 function hit(e){
 ray(e)
 const hits=rc.intersectObjects(objects,true)
 for(let {object:o} of hits){while(o&&o!==root){if(targets.has(o))return o;o=o.parent}}
 }
 // Read the authored labels, including ones outside the zoomed viewport.
 // Only walk the parent chain when a reader requests the text view.
 function describe(){
  const names=new Map(objects.map(o=>[o,[]])),labels=[]
  for(const {sprite,text} of tags){
   if(!text.trim())continue
   let node=sprite.parent
   while(node&&node!==root&&!names.has(node))node=node.parent
   ;(names.get(node)||labels).push(text)
  }
  const items=objects.map(o=>{
   const {id,name,click,drop}=o.userData
   return {id,name:String(name||''),labels:names.get(o),click,draggable:!!drop}
  })
  return {labels,items}
 }
 let hoverFrame=0,hoverEvent
 function cancelHover(){
  cancelAnimationFrame(hoverFrame);hoverFrame=0;hoverEvent=null
  canvas.style.cursor='grab'
 }
 function cancelGesture(){
  canvas.style.cursor='grab'
  if(active?.o){active.o.position.copy(active.origin);invalidateShadows()}
  moving=false
  active=null
  for(const id of touches.keys()){
   if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id)
  }
  touches.clear()
 }
 // A backgrounded phone may never deliver the final pointerup or animation
 // tick. Cancel an uncommitted drag, finish the step and retain the camera.
 function settle(){
  cancelAnimationFrame(raf);raf=0
  cancelAnimationFrame(paintFrame);paintFrame=0
  cancelHover();cancelGesture()
  for(const {g,goal} of track)g.position.copy(goal)
  invalidateShadows()
 }
 function suspend(){if(canvas.isConnected){halt();settle()}}
 const resume=()=>{if(!document.hidden&&canvas.isConnected)resize()}
 document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume())
 window.addEventListener('pagehide',suspend)
 document.addEventListener('freeze',suspend)
 document.addEventListener('resume',resume)
 window.addEventListener('pageshow',e=>{if(e.persisted)resume()})
 window.addEventListener('blur',()=>{
  if(active){settle();resize()}
 })
 function hover(){
  hoverFrame=0
  if(!hoverEvent||active)return
  const o=hit(hoverEvent)
  canvas.style.cursor=o?'pointer':'grab'
  canvas.title=o?.userData.name||(host?host.hintText:$('modelHint').textContent)
 }
 canvas.onpointerleave=()=>{if(!active)cancelHover()}
 function pinch(){
  const [a,b]=touches.values()
  return {dist:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)),
   x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2}
 }
 const zoom=z=>{mag=clamp(z,.5,3.8);requestPaint()}
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onwheel=e=>{e.preventDefault();zoom(mag*Math.exp(-e.deltaY*.0018))};canvas.ondblclick=reset
 canvas.onpointerdown=e=>{
 const scroll=prefs.scrollScene&&e.pointerType==='touch'
 if(!scroll)e.preventDefault()
 else if(active){cancelGesture();return}
 cancelHover();if(!scroll)canvas.focus({preventScroll:true});halt();cancelAnimationFrame(raf)
 track.forEach(({g,goal})=>g.position.copy(goal));invalidateShadows();scene.updateMatrixWorld();requestPaint()
 if(touches.size>=2)return
 try{canvas.setPointerCapture(e.pointerId)}catch{return}
 touches.set(e.pointerId,e)
 if(touches.size===2){
  if(active?.o)active.o.position.copy(active.origin)
  const rect=canvas.getBoundingClientRect()
  active={...pinch(),mag,target:target.clone(),cx:rect.left+rect.width/2,cy:rect.top+rect.height/2}
  return
 }
 const pan=e.shiftKey||e.button===2,o=pan?null:hit(e)
 active={x:e.clientX,y:e.clientY,pan,o,az,el,scroll,target:target.clone()}
 if(o){
 let p=o.getWorldPosition(vec()),n=o.userData.plane==='xy'?vec(0,0,1):vec(0,1,0)
 if(Math.abs(n.dot(rc.ray.direction))<.16)n=camera.getWorldDirection(vec())
 const plane=new T.Plane().setFromNormalAndCoplanarPoint(n,p)
 active.plane=plane;active.offset=p.clone().sub(ray(e).intersectPlane(plane,vec())||p);active.origin=o.position.clone()
 }
 canvas.style.cursor='grabbing'
 }
 function paintGesture(e){
  if(!moving&&(!renderer||fallback||e.pointerType==='touch'&&(mobile||lightMode))){
   moving=true;resize()
  }else requestPaint()
 }
 canvas.onpointermove=e=>{
 if(!active){
  if(e.buttons||e.pointerType==='touch')return
  hoverEvent=e
  if(!hoverFrame)hoverFrame=requestAnimationFrame(hover)
  return
 }
 if(!touches.has(e.pointerId))return
 touches.set(e.pointerId,e)
 if(active.dist){
  const p=pinch()
  mag=clamp(active.mag*p.dist/active.dist,.5,3.8)
  // Hold the point under the original midpoint, even for an off-centre pinch.
  const u=viewWidth(az*rad,el*rad,prevWidth/prevHeight)/Math.max(1,prevWidth)
  const dx=((active.x-active.cx)/active.mag-(p.x-active.cx)/mag)*u
  const dy=((active.cy-active.y)/active.mag-(active.cy-p.y)/mag)*u
  translate(active.target,dx,dy);paintGesture(e)
  return
 }
 let dx=e.clientX-active.x,dy=e.clientY-active.y
 if(Math.hypot(dx,dy)<(e.pointerType==='touch'?7:3)&&!active.moved)return
 if(active.scroll){cancelGesture();return}
 active.moved=true
 let o=active.o
 if(o?.userData.drop){
 const p=ray(e).intersectPlane(active.plane,vec())
 if(p){o.position.copy(o.parent.worldToLocal(p.add(active.offset)));invalidateShadows()}
 }else if(active.pan){
 const u=(camera.right-camera.left)/prevWidth
 translate(active.target,-dx*u,dy*u)
 }else{az=active.az-dx*.44;el=clamp(active.el+dy*.38,-84,88)}
 paintGesture(e)
 }
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{
 if(!touches.delete(e.pointerId))return
 canvas.style.cursor='grab'
 if(!active)return
 if(e.type!=='pointerup'){
  cancelGesture();resize();return
 }
 if(active.dist){
  const [remaining]=touches.values()
  active=remaining?{x:remaining.clientX,y:remaining.clientY,az,el}:null
  if(!active&&moving){moving=false;resize()}
  return
 }
 const {o,moved,origin}=active;active=null
 const restore=moving;moving=false
 if(o){
 invalidateShadows()
 if(!moved&&o.userData.click)o.userData.click()
 else if(moved&&o.userData.drop){let v=o.position.toArray();o.position.copy(origin);o.userData.drop(...v);if(o.parent)requestPaint()}
 else if(!moved&&o.userData.name)toast(o.userData.name)
 }
 if(restore)resize(false)
 }
 canvas.onkeydown=e=>{
 if(e.key==='Enter'&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
  e.preventDefault();e.stopPropagation()
  if(host)host.read()
  else openSceneReader()
  return
 }
 if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','+','=','-','0'].includes(e.key))return
 e.preventDefault();e.stopPropagation()
 if(e.key==='0')reset()
 else if(e.key.length===1)zoom(mag*(e.key==='-'?.8:1.25))
 else nudge(e.key,e.shiftKey)
 }
 function copyFrame(copy){
  if(!contextOptions.preserveDrawingBuffer&&renderer&&!fallback)paint()
  const surface=fallback||canvas
  copy.width=surface.width;copy.height=surface.height
  drawingContext(copy)?.drawImage(surface,0,0)
 }
 function status(){
  const surface=fallback||canvas
  return {lightMode,losses,webgl:!!renderer&&!fallback,width:surface.width,height:surface.height,mag}
 }
 function release(){
  settle()
  clearStand()
  last=-1;home=bookView=null
  prev.clear();objects.length=0;root.clear();tags.length=0;targets.clear();tracked.clear()
  track=[];usedSprites.clear();trimSprites(true)
  // Keep the WebGL context but release the previous lesson's backing stores.
  for(const {mesh} of batches.values()){scene.remove(mesh);mesh.dispose()}
  batches.clear()
  for(const cache of [geoms,materials]){
   cache.forEach(item=>item.dispose())
   cache.clear()
  }
  renderer?.renderLists.dispose()
  pixels=rgba=depth=null
  canvas.remove();fallback?.remove()
  if(renderer&&!contextLost)renderer.setSize(1,1,false)
  else canvas.width=canvas.height=1
  if(fallback)fallback.width=fallback.height=1
 }
 return {build,prepare,mount,release,reset,nudge,quality,status,copyFrame,viewState,restoreView,zoom:v=>zoom(mag*v),objects,canvas,camera,paint,resize,renderer,scene,tools,describe}
}
