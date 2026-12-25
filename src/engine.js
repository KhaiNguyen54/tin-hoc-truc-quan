const models=[]
function makeStudio(){
 // One renderer and one set of GPU caches serve the book and the optional AI lab.
 let host=null
 const halt=()=>host?host.stop():stop()
 function mount(next){
  if(host===next)return
  halt();cancelAnimationFrame(raf);cancelAnimationFrame(paintFrame);paintFrame=0
  touches.clear();active=null;last=-1;host=next
 }
 const T=THREE,V=T.Vector3,vec=(...a)=>new V(...a),scene=new T.Scene(),camera=new T.OrthographicCamera(-7,7,4,-4,.1,180)
 let canvas=document.createElement('canvas'),renderer,root=new T.Group(),last=-1,home,az,el,target,mag,contextLost=false,active,raf=0,paintFrame=0,track=[],nth=0,prev=new Map()
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),rad=Math.PI/180
 try{if(!canvas.getContext("webgl2",{alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:"low-power"})&&!canvas.getContext("webgl",{alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:"low-power"}))throw Error("Canvas");renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'})
 renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFSoftShadowMap
 }catch{canvas=document.createElement('canvas')}
 canvas.tabIndex=0
 canvas.setAttribute('aria-label','Cảnh 3D. Phím mũi tên để xoay, dấu cộng và trừ để thu phóng, phím 0 để đặt lại góc nhìn.')
 const light=(x,y,z,c,p)=>{let l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l);return l}
 const sun=light(-5,11,6,0xfff1d9,2.05)
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.019;sun.shadow.bias=-.00035
 Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:.2,far:32});sun.shadow.camera.updateProjectionMatrix()
 light(6,6,-6,0xc3efff,1.35);light(4,3,6,0xffeeee,.57)
 scene.add(root,new T.HemisphereLight(0xfffcf0,0xd5c8b1,1.62))
 const objects=[],materials=new Map(),geoms=new Map(),sprites=new Map()
 function attach(obj,x,y,z,parent){obj.position.set(x,y,z);(parent||root).add(obj);return obj}
 function group(x,y,z,options={},parent){
 const g=attach(new T.Group(),x,y,z,parent);g.userData=options
 if(options.click||options.drop||options.name)objects.push(g)
 const id=options.id||options.name
 if(id&&!track.some(q=>q.key===id))track.push({g,key:id,goal:g.position.clone()})
 return g
 }
 function mesh(shape,c,x,y,z,parent){
 if(!materials.has(c))materials.set(c,new T.MeshPhongMaterial({color:c,shininess:41,specular:0x292929}))
 let o=new T.Mesh(shape,materials.get(c));o.castShadow=!!renderer;o.receiveShadow=true
 return attach(o,x,y,z,parent)
 }
 function cached(key,maker){if(!geoms.has(key))geoms.set(key,maker());return geoms.get(key)}
 function box(x,y,z,w,h,dep,c,parent){
 let geo=cached([w,h,dep].join(','),()=>{
 let b=Math.min(.115,w*.2,h*.2,dep*.2)
 if(!renderer||b<.013)return new T.BoxGeometry(w,h,dep)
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
 const o=mesh(cached('sphere',()=>new T.SphereGeometry(1,renderer?32:10,renderer?20:7)),c,x,y,z,parent);o.scale.setScalar(r);return o
 }
 function cyl(x,y,z,r,h,c,parent){
 const o=mesh(cached('cyl',()=>new T.CylinderGeometry(1,1,1,renderer?40:12)),c,x,y,z,parent);o.scale.set(r,h,r);return o
 }
 function line(a,b,r,c,parent){
 const start=vec(...a),delta=vec(...b).sub(start),len=delta.length(),mid=start.addScaledVector(delta,.5)
 const o=cyl(mid.x,mid.y,mid.z,r,Math.max(.001,len),c,parent);o.quaternion.setFromUnitVectors(vec(0,1,0),delta.normalize());return o
 }
 function tag(x,y,z,text,h=.4,fg='#fffbee',bg='#173f49',parent){
 const key=[text,fg,bg].join('|')
 if(!sprites.has(key)){
 let cv=document.createElement('canvas'),ctx=cv.getContext('2d'),font='bold 66px Arial,sans-serif';ctx.font=font
 cv.width=Math.ceil(ctx.measureText(String(text)).width)+44;cv.height=96;ctx.font=font
 if(bg){ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(0,0,cv.width,96,23);ctx.fill()}
 ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(text),cv.width/2,50)
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
 sprites.set(key,new T.SpriteMaterial({map:tex,depthTest:false,depthWrite:false,transparent:true}))
 }
 const m=sprites.get(key),s=new T.Sprite(m);s.scale.set(h*m.map.image.width/96,h,1);s.renderOrder=8
 return attach(s,x,y,z,parent)
 }
 function base(){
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
 const jump=i=>{if(host)return host.jump(i);stop();pos=clamp(Math.round(i),0,frames.length-1);draw();ping()}
 const hint=s=>{if(host)host.hint(s);else update('modelHint',s);canvas.title=s}
 const tools={box,ball,cyl,line,tag,group,base,view,set,jump,hint}
 // Bound the drawing buffer even on high-DPI displays and large projectors.
 function resize(redraw=true){
 const {clientWidth:cw,clientHeight:ch}=canvas
 if(!canvas.isConnected||!cw||!ch||!home||contextLost)return
 const budget=renderer?2500000:760000
 const scale=Math.min(2.25,Math.max(devicePixelRatio,1.7),Math.sqrt(budget/(cw*ch)))
 const w=Math.max(1,Math.floor(cw*scale)),h=Math.max(1,Math.floor(ch*scale))
 if(canvas.width!==w||canvas.height!==h){
 if(renderer)renderer.setSize(w,h,false);else{canvas.width=w;canvas.height=h}
 redraw=true
 }
 if(redraw)paint()
 }
 new ResizeObserver(()=>resize(false)).observe(canvas)
 if(renderer){
 canvas.addEventListener('webglcontextlost',event=>{
 event.preventDefault();contextLost=true;halt()
 cancelAnimationFrame(raf);cancelAnimationFrame(paintFrame);paintFrame=0
 touches.clear();active=null
 })
 // Three.js reinitializes the GL state before our listener. Rebuild the current step.
 canvas.addEventListener('webglcontextrestored',()=>{
 contextLost=false;prev.clear();requestAnimationFrame(()=>{if(host||L)build()})
 })
 }
 // A camera-only movement does not invalidate the directional-light shadow map.
 function invalidateShadows(){if(renderer)renderer.shadowMap.needsUpdate=true}
 function requestPaint(){
 if(!paintFrame&&!contextLost)paintFrame=requestAnimationFrame(paint)
 }
 function reset(){az=home.yaw;el=home.elevation;mag=1;target=vec(0,home.y,0);paint()}
 function paint(){
 cancelAnimationFrame(paintFrame);paintFrame=0
 if(!target||!canvas.width||contextLost)return
 let a=az*rad,b=el*rad,w=home.width/mag,h=w*canvas.height/canvas.width
 Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});camera.updateProjectionMatrix()
 camera.position.set(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)).multiplyScalar(46).add(target)
 camera.lookAt(target);camera.updateMatrixWorld()
 if(renderer)renderer.render(scene,camera);else software()
 }
 // Software projection for browsers that disable WebGL. Both use the same 3D meshes and raycaster.
 let pixels,rgba,depth
 // Rasterize one triangle at a time. Reuse projected vertices across meshes and
 // frames instead of retaining a second copy of every triangle until draw time.
 const vertices=[],normal=vec(),edge=vec(),tint=new T.Color(),meshMatrix=new T.Matrix4()
 function software(){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,labels=[]
 scene.updateMatrixWorld()
 const proj=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 if(pixels?.width!==w||pixels.height!==h){
 pixels=ctx.createImageData(w,h)
 rgba=new Uint32Array(pixels.data.buffer)
 depth=new Float32Array(w*h)
 }else rgba.fill(0)
 depth.fill(Infinity)
 root.traverseVisible(o=>{
 if(o.isSprite){labels.push([o,o.getWorldPosition(vec()).project(camera)]);return}
 if(!o.isMesh)return
 const geo=o.geometry,p=geo.attributes.position,idx=geo.index?.array
 meshMatrix.multiplyMatrices(proj,o.matrixWorld)
 for(let i=0;i<p.count;i++){
 const v=vertices[i]??(vertices[i]=vec())
 v.fromBufferAttribute(p,i).applyMatrix4(meshMatrix)
 v.set((1+v.x)*w/2,(1-v.y)*h/2,v.z*w*5)
 }
 for(let i=0;i<(idx?idx.length:p.count);i+=3){
 const a=vertices[idx?idx[i]:i],b=vertices[idx?idx[i+1]:i+1],c=vertices[idx?idx[i+2]:i+2]
 const n=normal.subVectors(b,a).cross(edge.subVectors(c,a))
 if(n.z>=0)continue
 n.normalize()
 const shade=.63+Math.max(0,-n.x*.4-n.y*.57-n.z*.68)*.55
 const rgb=tint.copy(o.material.color).multiplyScalar(shade).getHex()
 const color=(255<<24)|((rgb&255)<<16)|(rgb&65280)|(rgb>>>16)
 const x0=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))),x1=Math.min(w-1,Math.ceil(Math.max(a.x,b.x,c.x))),y0=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))),y1=Math.min(h-1,Math.ceil(Math.max(a.y,b.y,c.y)))
 const ax=a.x-c.x,ay=a.y-c.y,bx=b.x-c.x,by=b.y-c.y,det=ax*by-ay*bx
 if(Math.abs(det)<1e-5)continue
 const dzA=a.z-c.z,dzB=b.z-c.z
 for(let y=y0;y<=y1;y++){
 let u=((x0-c.x)*by-(y-c.y)*bx)/det,v=((y-c.y)*ax-(x0-c.x)*ay)/det
 for(let x=x0;x<=x1;x++,u+=by/det,v-=ay/det){
 if(u<-.00001||v<-.00001||u+v>1.00001)continue
 const z=c.z+u*dzA+v*dzB,ix=y*w+x
 if(z<depth[ix]){depth[ix]=z;rgba[ix]=color}
 }
 }
 }
 })
 ctx.putImageData(pixels,0,0)
 for(const [s,p] of labels){let u=w/(camera.right-camera.left),a=s.scale.x*u,b=s.scale.y*u;ctx.drawImage(s.material.map.image,(p.x+1)*w/2-a/2,(1-p.y)*h/2-b/2,a,b)}
 }
 function keyIsRod(g){return String(g.userData.id||'').startsWith('rod')}
 function build(){
 const id=host?host.id():index
 const surface=host?host.surface:$('graphic')
 cancelAnimationFrame(raf);touches.clear();active=null;objects.length=0;root.clear()
 if(sprites.size>220||last!==id){sprites.forEach(m=>{m.map.dispose();m.dispose()});sprites.clear()}
 if(geoms.size>230||last!==id){geoms.forEach(g=>g.dispose());geoms.clear()}
 if(last!==id)prev.clear()
 if(materials.size>160||last!==id){materials.forEach(m=>m.dispose());materials.clear()}
 if(canvas.parentElement!==surface)surface.replaceChildren(canvas)
 view();hint('Kéo nền để xoay, cuộn để thu phóng.');track=[]
 if(host)host.render(tools)
 else models[index](tools,{...values},pos,frames[pos])
 invalidateShadows()
 if(last!==id){az=home.yaw;el=home.elevation;mag=1;target=vec(0,home.y,0)}last=id
 resize()
 const moves=track.filter(({key,goal})=>prev.has(key)&&goal.distanceTo(prev.get(key))>.01).map(a=>({...a,start:prev.get(a.key)}))
 prev=new Map(track.map(a=>[a.key,a.goal]))
 if(!contextLost&&!reduced()&&moves.length){
 let t0=performance.now()
 function slide(t){let q=clamp((t-t0)/415,0,1),f=q*q*(3-2*q)
 for(let {g,goal,start} of moves){g.position.lerpVectors(start,goal,f);if(keyIsRod(g)&&goal.x!==start.x)g.position.z+=Math.sin(Math.PI*f)*(goal.x>start.x?1:-1)}
 invalidateShadows();paint();if(q<1)raf=requestAnimationFrame(slide)}
 raf=requestAnimationFrame(slide)
 }
 }
 const rc=new T.Raycaster(),touches=new Map()
 function ray(e){const b=canvas.getBoundingClientRect();rc.setFromCamera(new T.Vector2((e.clientX-b.left)*2/b.width-1,1-(e.clientY-b.top)*2/b.height),camera);return rc.ray}
 function hit(e){
 ray(e)
 const hits=rc.intersectObjects(objects,true)
 for(let {object:o} of hits){while(o&&o!==root){if(objects.includes(o))return o;o=o.parent}}
 }
 function pinch(){let [a,b]=[...touches.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
 const zoom=z=>{mag=clamp(z,.5,3.8);requestPaint()}
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onwheel=e=>{e.preventDefault();zoom(mag*Math.exp(-e.deltaY*.0018))};canvas.ondblclick=reset
 canvas.onpointerdown=e=>{
 e.preventDefault();canvas.focus({preventScroll:true});halt();cancelAnimationFrame(raf);track.forEach(({g,goal})=>g.position.copy(goal));invalidateShadows();scene.updateMatrixWorld();requestPaint();canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,e)
 if(touches.size>=2){if(active?.o)active.o.position.copy(active.origin);active={dist:Math.max(1,pinch()),mag};return}
 const pan=e.shiftKey||e.button===2,o=pan?null:hit(e)
 active={x:e.clientX,y:e.clientY,pan,o,az,el,target:target.clone()}
 if(o){
 let p=o.getWorldPosition(vec()),n=o.userData.plane==='xy'?vec(0,0,1):vec(0,1,0)
 if(Math.abs(n.dot(rc.ray.direction))<.16)n=camera.getWorldDirection(vec())
 const plane=new T.Plane().setFromNormalAndCoplanarPoint(n,p)
 active.plane=plane;active.offset=p.clone().sub(ray(e).intersectPlane(plane,vec()));active.origin=o.position.clone()
 }
 canvas.style.cursor='grabbing'
 }
 canvas.onpointermove=e=>{
 if(!active){if(e.buttons)return;const o=hit(e);canvas.style.cursor=o?'pointer':'grab';canvas.title=o?.userData.name||(host?host.hintText:$('modelHint').textContent);return}
 if(!touches.has(e.pointerId))return
 touches.set(e.pointerId,e)
 if(active.dist){if(touches.size===2)zoom(active.mag*pinch()/active.dist);return}
 let dx=e.clientX-active.x,dy=e.clientY-active.y
 if(Math.hypot(dx,dy)<3&&!active.moved)return
 active.moved=true
 let o=active.o
 if(o?.userData.drop){
 const p=ray(e).intersectPlane(active.plane,vec())
 if(p){o.position.copy(o.parent.worldToLocal(p.add(active.offset)));invalidateShadows()}
 }else if(active.pan){
 const u=(camera.right-camera.left)/canvas.clientWidth
 target.copy(active.target).add(vec(-dx*u,dy*u,0).applyQuaternion(camera.quaternion))
 }else{az=active.az-dx*.44;el=clamp(active.el+dy*.38,-84,88)}
 requestPaint()
 }
 canvas.onpointerup=canvas.onpointercancel=e=>{
 touches.delete(e.pointerId);canvas.style.cursor='grab'
 if(!active)return
 const {o,moved,origin}=active;active=null
 if(o){
 invalidateShadows()
 if(e.type==='pointercancel'){o.position.copy(origin);paint();return}
 if(!moved&&o.userData.click)o.userData.click()
 else if(moved&&o.userData.drop){let v=o.position.toArray();o.position.copy(origin);o.userData.drop(...v);if(o.parent)requestPaint()}
 else if(!moved&&o.userData.name)toast(o.userData.name)
 }
 }
 canvas.onkeydown=e=>{
 if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','+','=','-','0'].includes(e.key))return
 e.preventDefault();e.stopPropagation()
 if(e.key==='0')reset()
 else if(e.key.length===1)zoom(mag*(e.key==='-'?.8:1.25))
 else{az+=e.key==='ArrowLeft'?-12:e.key==='ArrowRight'?12:0;el=clamp(el+(e.key==='ArrowUp'?9:e.key==='ArrowDown'?-9:0),-84,88);paint()}
 }
 return {build,mount,reset,zoom:v=>zoom(mag*v),objects,canvas,camera,paint,resize,renderer,scene,tools}
}
