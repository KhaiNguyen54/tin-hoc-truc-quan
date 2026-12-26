// The engine supplies reusable meshes, lighting, camera and touch/mouse ray casting.
const ink='#153746',paper='#fff4d8',green='#5de0af',gold='#ffc65e',sky='#84cfee',rose='#ff846d',lilac='#c3a0eb'
const palette=[sky,green,lilac,rose]
const label3=(d,x,y,z,s,c=paper,g,h=.45)=>d.tag(x,y,z,String(s),h,c===ink?paper:ink,c,g)
const stepAction=(a,k)=>({name:'Đến bước '+k,click:()=>a.jump(k)})
function board(d,hint,yaw=-6,tilt=40,y=.75,width=14){
 d.view(yaw,tilt,y,width);d.base();d.hint(hint)
}
function pin(d,g,color,letter,scale=1){
 d.cyl(0,.14*scale,0,.37*scale,.26*scale,ink,g)
 d.cyl(0,.27*scale,0,.32*scale,.12*scale,color,g)
 d.cyl(0,.71*scale,0,.051*scale,.9*scale,paper,g)
 d.ball(0,1.24*scale,0,.31*scale,color,g)
 label3(d,0,1.28*scale,.06,letter,color,g,.44*scale)
}
function gridScene(d,r,k,a){
 const s=r.frames[k].state,{w,h,cells}=s,life=r.kind==='life'
 board(d,life?'Chạm một ô để đổi trạng thái ban đầu. Kéo nền để xoay.':'Chạm ô để thêm hoặc gỡ tường. Kéo cờ S, G để dời hai đầu.',-9,48,.64,14.1)
 const dx=10.88/w,dz=5.45/h
 const x=i=>(i%w-(w-1)/2)*dx,z=i=>(Math.floor(i/w)-(h-1)/2)*dz
 const toSlot=(px,pz)=>bounded(Math.round(px/dx+(w-1)/2),0,w-1)+w*bounded(Math.round(pz/dz+(h-1)/2),0,h-1)
 const change=(i,j)=>{
  const init=decodeMap(r.inputs.map,life).cells
  if(life)init[j]=init[j]==='#'?'.':'#'
  else if(i!==j&&(init[i]==='S'||init[i]==='G')){
   if(init[j]==='#')return a.notice('Chọn ô không có tường để đặt cờ.')
   ;[init[i],init[j]]=[init[j],init[i]]
  }else if(init[j]==='S'||init[j]==='G')return a.notice('Kéo cờ đến một ô trống khác.')
  else init[j]=init[j]==='#'?'.':'#'
  a.edit({map:mapString(init,w)})
 }
 const path=new Set(s.path),open=new Set(s.open),closed=new Set(s.closed),update=new Set(s.updates)
 cells.forEach((v,i)=>{
  const flag=v==='S'||v==='G',wall=!life&&v==='#'
  let c=life?s.born.includes(i)?gold:s.dead.includes(i)?rose:v==='#'?green:'#598190':
    flag?v==='S'?green:rose:wall?'#426079':update.has(i)?gold:path.has(i)?green:open.has(i)?sky:closed.has(i)?'#76aaa8':+v>1?'#f0c59c':'#e3dcc2'
  const ht=wall?.65:life&&v==='#'?.59:.17
  const g=d.group(x(i),0,z(i),{id:'cell'+i,name:'Cột '+(i%w+1)+', hàng '+(Math.floor(i/w)+1)+(flag?' · kéo cờ '+v:' · đổi ô'),
   click:()=>change(i,i),drop:(px,y,pz)=>change(i,toSlot(px,pz))})
  d.box(0,ht/2,0,dx*.945,ht,dz*.925,c,g)
  if(wall){
   d.box(0,ht,0,dx*.83,.1,dz*.79,'#66849b',g)
   d.box(0,ht+.055,0,dx*.36,.032,.06,ink,g)
  }else if(flag)pin(d,g,c,v,.92)
  else if(+v>1)label3(d,0,.39,0,v,paper,g,.4)
  else if(!life&&s.active===i)d.ball(0,.45,0,.23,gold,g)
  else if(!life&&(open.has(i)||closed.has(i)))d.cyl(0,.197,0,.085,.052,closed.has(i)?ink:'#307b99',g)
 })
 if(!life)s.path.slice(1).forEach((to,j)=>{
  const from=s.path[j]
  d.line([x(from),.27,z(from)],[x(to),.27,z(to)],.064,s.final?'#037367':'#238777')
 })
}

function graphPositions(n){
 if(n===2)return [[-3,0],[3,0]]
 const cols=Math.ceil((n-2)/2)
 return seq(n).map(i=>i===0?[-4.98,0]:i===n-1?[4.98,0]:
  [cols===1?0:-3+Math.floor((i-1)/2)*6/(cols-1),i%2?-1.96:1.96])
}
function graphLink(d,p,q,color,thickness,directed,dual){
 const [x,z]=p,[x2,z2]=q,dx=x2-x,dz=z2-z,len=Math.hypot(dx,dz)||1
 const u=dx/len,v=dz/len,side=dual?.25:0
 const ox=-v*side,oz=u*side
 d.line([x+ox,.34,z+oz],[x2+ox,.34,z2+oz],thickness,color)
 if(directed&&len>1.26){
  const ax=x2-.63*u+ox,az=z2-.63*v+oz
  for(const width of [-.19,.19])d.line([ax,.37,az],[ax-u*.36-width*v,.37,az-v*.36+width*u],.075,color)
 }
 const t=dual?.39:.5
 return [x+t*dx+ox,z+t*dz+oz]
}
function graphScene(d,r,k,a){
 const s=r.frames[k].state
 board(d,r.unweighted?'Chạm đỉnh để nối cạnh. Chạm giữa cạnh để sửa. Kéo đỉnh để sắp lại hình.':
  'Chạm trọng số để sửa, chạm đỉnh để nối cạnh. Kéo đỉnh để sắp lại hình.',-5,46,.88,14.2)
 const pts=graphPositions(s.n).map((p,i)=>a.positions[i]||p)
 for(const e of s.links){
  const on=s.edge===e.k,chosen=s.chosen.includes(e.k)||s.path.includes(e.k)
  const faded=r.topo&&chosen&&!on
  const col=on?gold:faded?'#66868e':chosen?green:e.w<0?rose:'#adc7cc'
  const dual=e.directed&&s.links.some(t=>t.u===e.v&&t.v===e.u)
  const [x,z]=graphLink(d,pts[e.u],pts[e.v],col,faded?.026:on||chosen?.103:.059,e.directed,dual)
  const g=d.group(x,.59,z,{name:(r.unweighted?'Sửa cạnh ':'Đổi trọng số ')+edgeName(e),click:()=>a.edge(e.k)})
  if(r.unweighted){
   d.ball(0,-.19,0,on?.205:.153,col,g)
  }else{
   d.cyl(0,0,0,.29,.1,col,g)
   label3(d,0,.09,0,e.w,on||chosen||e.w<0?col:paper,g,.41)
  }
 }
 pts.forEach(([x,z],i)=>{
  const col=s.active===i?gold:s.dist[i]===-Infinity?rose:s.used.includes(i)?green:s.front.includes(i)?sky:
   r.topo?lilac:i===s.src?green:i===s.dst&&!s.tree?rose:sky
  const g=d.group(x,0,z,{id:'vertex'+i,name:'Đỉnh '+vertex(i)+' · kéo để đổi vị trí',click:()=>a.node(i),
   drop:(x,y,z)=>a.move(i,[bounded(x,-5.16,5.16),bounded(z,-2.35,2.35)])})
  d.cyl(0,.17,0,.61,.3,ink,g)
  d.cyl(0,.4,0,.525,.32,col,g)
  d.cyl(0,.63,0,.47,.2,col,g)
  label3(d,0,.89,.08,vertex(i),col,g,.49)
  if(!s.tree)label3(d,0,1.6,0,r.topo&&s.used.includes(i)?'✓ '+(s.used.indexOf(i)+1):(s.label||'d')+'='+fmt(s.dist[i]),ink,g,.39)
 })
}

function inputRow(d,r,a,k,vals,z=2.26){
 const step=10.42/vals.length
 vals.forEach((v,i)=>{
  const h=step*(i-(vals.length-1)/2)
  const g=d.group(h,.31,z,{name:'Đổi chỗ giá trị '+v,click:()=>a.pick('a',i),
   drop:x=>{
    const to=bounded(Math.round(x/step+(vals.length-1)/2),0,vals.length-1)
    const list=vals.slice()
    ;[list[i],list[to]]=[list[to],list[i]]
    a.edit({a:list})
   }})
  const color=i===k?gold:i<k?'#9cc8cd':paper
  d.box(0,0,0,Math.min(step*.91,1.7),.4,.83,color,g)
  label3(d,0,.33,0,v,color,g,Math.min(.46,step*.55))
 })
}
function treeScene(d,r,k,a){
 const s=r.frames[k].state
 board(d,'Kéo thẻ ở hàng dưới để đổi thứ tự chèn. Chạm nút để xem lúc chèn.',-2,49,.9,13.82)
 inputRow(d,r,a,s.count,r.inputs.a)
 if(!s.nodes.length){
  label3(d,0,.75,-1.35,'Gốc',ink,undefined,.47)
  d.cyl(0,.16,-.53,.72,.29,gold)
  label3(d,0,.51,-.53,r.inputs.a[0],paper,undefined,.46)
  label3(d,0,.34,.73,'Bắt đầu với khóa đầu tiên',ink,undefined,.4)
  return
 }
 const count=s.nodes.length,w=Math.min(2.8,10.3/Math.max(1,count-1))
 const stride=3.92/Math.max(1,s.h-1),rad=Math.min(.56,w*.46)
 const coords=new Map(s.nodes.map((n,i)=>[n.key,[(i-(count-1)/2)*w,.26+.09*(s.h-n.depth),-2.18+n.depth*stride]]))
 for(const n of s.nodes)if(n.parent!==null)d.line(coords.get(n.key),coords.get(n.parent),.068,n.key===s.active?gold:'#bedae0')
 for(const n of s.nodes){
  const [x,y,z]=coords.get(n.key)
  const start=r.frames.findIndex(f=>f.state.nodes.some(p=>p.key===n.key))
  const g=d.group(x,y,z,{id:'tree'+n.key,name:'Khóa '+n.key+' · cao '+n.h+' · B = '+n.b,click:()=>a.jump(start)})
  const c=n.key===s.active?gold:r.id==='avl'&&Math.abs(n.b)>1?rose:n.depth===0?green:sky
  d.cyl(0,-y/2,0,rad*.78,y,ink,g)
  d.cyl(0,.14,0,rad,.34,c,g)
  label3(d,0,.45,0,n.key,c,g,Math.min(.45,rad*1.03))
 }
}
function fenwickScene(d,r,k,a){
 const s=r.frames[k].state,n=s.bit.length-1
 board(d,'Chạm một ô để chọn mốc cộng. Kéo thẻ dưới để đổi chỗ dữ liệu.',-3,42,.95)
 const step=10.52/n,x=i=>(i-(n+1)/2)*step
 for(let i=1;i<=n;i++){
  const j=i+(i&-i),z=1.08-Math.log2(i&-i)*.99
  if(j<=n)d.line([x(i),.44,z],[x(j),.44,1.08-Math.log2(j&-j)*.99],.061,i===s.active?gold:sky)
  const g=d.group(x(i),.28,z,{name:'Cộng tới ô '+i,click:()=>a.edit({k:i},true)})
  const c=i===s.active?gold:i>=s.lo&&i<=s.active?green:paper
  d.box(0,.19,0,Math.min(step*.91,1.8),.57,.66,c,g)
  label3(d,0,.61,0,s.bit[i],c,g,Math.min(.43,step*.46))
  label3(d,0,-.06,.35,i,ink,g,.31)
 }
 inputRow(d,r,a,s.j-1,r.inputs.a)
}
function pointsScene(d,r,k,a){
 const s=r.frames[k].state,knn=r.id==='knn'
 board(d,'Kéo quả cầu để di chuyển điểm. Chạm một điểm để xem phép tính.',-6,48,.76)
 const X=x=>x-5,Z=y=>(3-y)*.8
 for(let i=0;i<=10;i++)d.line([X(i),.035,-2.4],[X(i),.035,2.4],.013,'#73a0a5')
 for(let i=0;i<=6;i++)d.line([-5,.035,Z(i)],[5,.035,Z(i)],.013,'#73a0a5')
 const cell=(px,pz)=>[bounded(Math.round(px+5),0,10),bounded(Math.round(3-pz/.8),0,6)]
 s.pts.forEach(([x,y],i)=>{
  const c=s.active===i?gold:palette[s.groups[i]]||paper
  const g=d.group(X(x),.44,Z(y),{id:'pt'+i,name:'Điểm '+(i+1)+' · ('+x+', '+y+')',
   click:()=>a.jump(Math.max(0,r.frames.findIndex(f=>f.state.active===i))),drop:(px,_,pz)=>{
    const pts=s.pts.slice();pts[i]=cell(px,pz)
    a.edit({points:pointText(pts)})
   }})
  d.cyl(0,-.32,0,.27,.2,ink,g);d.ball(0,0,0,.305,c,g)
  label3(d,0,.06,.18,i+1,c,g,.345)
  const center=knn?s.neighbors.includes(i)||i===s.active?s.centers[0]:null:s.centers[s.groups[i]]
  if(center)d.line([X(x),.2,Z(y)],[X(center[0]),.2,Z(center[1])],.042,c)
 })
 s.centers.forEach(([x,y],j)=>{
  const c=knn?gold:palette[j],g=d.group(X(x),0,Z(y),knn?{id:'query',name:'Kéo mẫu cần phân loại',
   drop:(px,_,pz)=>{const [x,y]=cell(px,pz);a.edit({x,y})},click:()=>a.data()}:{id:'center'+j,name:'Tâm '+(j+1)+' · ('+fmt(x)+', '+fmt(y)+')'})
  d.cyl(0,.68,0,.06,1.34,c,g);d.box(0,1.37,0,.65,.57,.55,c,g)
  label3(d,0,1.55,0,knn?'?':'C'+(j+1),c,g,.39)
 })
}
function programView(r,k,watch){
 const {vars,focus}=r.frames[k].state
 const names=Object.keys(vars)
 const arrays=names.filter(n=>isList(vars[n])&&vars[n].length>0)
 const matrix=arrays.find(n=>vars[n].some(isList))
 const primary=(arrays.includes(watch)?watch:null)||matrix||arrays.reduce((best,n)=>
  best&&vars[best].length>=vars[n].length?best:n,'')
 const vals=vars[primary]
 return {vars,primary,vals,arrays,focus:focus[primary]||[],scalars:names.filter(key=>!isList(vars[key])&&vars[key]!=null)}
}
function programScene(d,r,k,a){
 const {vars,primary,vals,scalars,focus}=programView(r,k,a.watch)
 const field=r.fields.find(f=>f.key===primary)
 const editable=field&&{...field,value:r.inputs[primary]}
 if(vals?.some(isList)){
  const rows=vals.map(t=>isList(t)?t:[t])
  const w=Math.max(...rows.map(v=>v.length),1),h=rows.length
  const dx=Math.min(2.4,10.9/w),dz=Math.min(1.4,5.12/h)
  const max=Math.max(1,...rows.flat().filter(Number.isFinite).map(Math.abs))
  board(d,'Chạm ô để đọc giá trị. Kéo lên hoặc xuống để xem các bước.',-6,58,.73,13.9)
  rows.forEach((row,i)=>row.forEach((v,j)=>{
   const height=.15+1.12*(infinity(v)?1:Math.abs(v)/max),on=focus.some(p=>p[0]===i&&p[1]===j)
   const c=on?gold:v<0?rose:palette[i%2]
   const x=r.id==='pascal'?j-(row.length-1)/2:j-(w-1)/2
   const g=d.group(x*dx,0,(i-(h-1)/2)*dz,{name:primary+'['+i+']['+j+'] = '+repr(v),
    click:()=>a.notice(primary+'['+i+']['+j+'] = '+repr(v)),plane:'xy',drop:(_,y)=>a.jump(k+Math.round(y*2))})
   d.box(0,height/2,0,dx*.91,height,dz*.88,c,g)
   if(dx>.48&&dz>.35)label3(d,0,height+.18,0,repr(v),c,g,Math.min(.42,dx*1.8/(repr(v).length+1),dz*.83))
  }))
  return
 }
 const names=primary?vals.map((_,i)=>i):scalars.slice(-10)
 const values=primary?vals.map(Number):names.map(key=>Number(vars[key]))
 const n=names.length
 if(!n){
  board(d,'Kéo nút vàng để tua qua từng bước.')
  label3(d,0,1.26,-.7,short(r.frames[k].msg,37),paper,undefined,.53)
  dialScene(d,k,r.frames.length,a)
  return
 }
 const two=n>16,columns=two?Math.ceil(n/2):n
 const signed=values.some(v=>v<0),max=Math.max(1,...values.filter(Number.isFinite).map(Math.abs))
 const step=Math.min(3.18,10.68/columns),barWidth=Math.min(2.16,step*.76)
 const unit=(two?.94:signed?1.43:3.15)/max
 const movable=editable&&isList(editable.value)&&!two&&editable.value.length===n&&editable.value.every(Number.isFinite)
 board(d,movable?'Kéo cột dọc để đổi số gốc, ngang để đổi chỗ. Chạm để nhập chính xác.':'Chạm cột để đọc giá trị. Kéo nút vàng để tua qua các bước.',-5,two?52:signed?20:27,two?.82:signed?1.65:1.24,14)
 const prev=r.frames[k-1]?.state.vars||{}
 for(let row=0;row<(two?2:1);row++){
  const y=signed&&!two?2.13:.21,z=two?-1.7+row*2.29:-.51
  d.box(0,y,z,11.01,.17,1.34,ink)
  if(signed&&!two){
   d.cyl(-5.45,y/2,z,.078,y,sky);d.cyl(5.45,y/2,z,.078,y,sky)
  }
  names.slice(row*columns,(row+1)*columns).forEach((name,j)=>{
   const i=row*columns+j,v=values[i],key=primary?primary+'['+i+']':name
   const active=primary?focus.includes(i)||prev[primary]?.[i]!==vals[i]&&k>0:vars[name]!==prev[name]&&k>0
   const c=active?gold:v<0?rose:v===0?paper:i%2?sky:green
   const x=(j-(columns-1)/2)*step,ht=.15+unit*(infinity(v)?max:Math.abs(v))
   const base=signed&&!two&&v<0?-1:1
   const g=d.group(x,y,z,{id:'rod'+(primary?primary+':'+v+':'+values.slice(0,i).filter(n=>v===n).length:name),
    name:key+' = '+showNum(v),plane:'xy',
    click:()=>movable?a.pick(primary,i):a.notice(key+' = '+showNum(v)),
    drop:(px,py)=>{
     if(!movable){a.jump(k+Math.round((py-y)*2));return}
     const list=editable.value.slice(),to=bounded(i+Math.round((px-x)/step),0,n-1)
     if(to!==i)[list[i],list[to]]=[list[to],list[i]]
     else{
      const delta=Math.round((py-y)/unit)
      list[i]=bounded(list[i]+delta,editable.lo??-999,editable.hi??999)
     }
     a.edit({[primary]:list})
    }})
   d.box(0,base*(.08+ht/2),0,barWidth,ht,.89,c,g)
   d.box(0,base*(.08+ht),0,barWidth*1.03,.075,.93,paper,g)
   const raw=primary?vals[i]:vars[name]
   const value=!Number.isFinite(raw)?repr(raw):Math.abs(v)>99999||v&&Math.abs(v)<.001?v.toExponential(1):String(+v.toFixed(3))
   label3(d,0,base*(ht+.36),0,value,c,g,Math.min(.5,step*1.61/(value.length+1)))
   const nm=String(name)
   label3(d,0,.06,.77,short(nm,9),ink,g,Math.min(.4,step*1.5/(Math.min(nm.length,9)+1)))
  })
 }
 if(!movable)dialScene(d,k,r.frames.length,a)
 else{
  const details=scalars.slice(-4).map(n=>short(n,8)+' = '+showNum(+vars[n]))
  label3(d,0,.3,2.11,details.length?short(details.join('   ·   '),48):primary+'  ·  '+n+' phần tử',paper,undefined,.41)
 }
}
function dialScene(d,k,n,a){
 const z=2.39
 d.box(0,.19,z,10.52,.3,.62,ink)
 d.box(0,.35,z,9.83,.08,.08,sky)
 const g=d.group(-4.89+9.78*k/Math.max(1,n-1),.53,z,{id:'time',name:'Tua bước',plane:'xy',
  click:()=>a.jump(k+1),drop:x=>a.jump(Math.round((x+4.89)*(n-1)/9.78))})
 d.cyl(0,0,0,.34,.34,gold,g);d.cyl(0,.18,0,.22,.05,paper,g)
}
const scenes={program:programScene,graph:graphScene,grid:gridScene,life:gridScene,tree:treeScene,points:pointsScene,fenwick:fenwickScene}
function optimizerScene(d,r,k,a){
 const {w,target,path}=r.frames[k].state
 const start=path[0].p
 board(d,'Kéo bi đầu hoặc cờ xanh để thử mục tiêu mới. Chạm vệt vàng để tua.',-9,34,1.26,14.3)
 const X=1.08,Z=.71,max=loss([target[0]>0?-5:5,target[1]>0?-4:4],target)
 const pos=(p,h=0)=>[X*p[0],.11+h+2.7*loss(p,target)/max,-Z*p[1]]
 for(let x=-5;x<=5;x++)for(let y=-4;y<=4;y++){
  const v=pos([x,y])
  if(x<5)d.line(v,pos([x+1,y]),y?.021:.032,y?'#78a9b3':paper)
  if(y<4)d.line(v,pos([x,y+1]),x?.021:.032,x?'#78a9b3':paper)
 }
 label3(d,...pos([5,0],.26),'x',ink,undefined,.4)
 label3(d,...pos([0,4],.26),'y',ink,undefined,.4)
 const goal=d.group(...pos(target),{id:'target',name:'Mục tiêu '+pairText(target),click:()=>a.data(),
  drop:(x,_,z)=>a.edit({a:bounded(Math.round(x/X),-3,3),b:bounded(Math.round(-z/Z),-2,2)})})
 d.cyl(0,.58,0,.047,1.18,paper,goal)
 d.box(.32,.94,0,.64,.4,.1,green,goal)
 path.forEach(({p,step},i)=>{
  if(!i)return
  const from=path[i-1].p
  d.line(pos(from,.17),pos(p,.17),.054,gold)
  if(i===path.length-1)return
  const dot=d.group(...pos(p,.17),stepAction(a,step))
  d.ball(0,0,0,.113,gold,dot)
 })
 const begin=d.group(...pos(start,.25),{id:'initial',name:'Điểm đầu '+pairText(start),click:()=>a.jump(0),
  drop:(x,_,z)=>a.edit({x:bounded(Math.round(x/X),-4,4),y:bounded(Math.round(-z/Z),-3,3)})})
 d.ball(0,0,0,.27,sky,begin)
 if(path.length>1){
  const now=d.group(...pos(w,.29),{id:'weight',name:'w = '+pairText(w),click:()=>a.notice('w = '+pairText(w))})
  d.ball(0,0,0,.29,gold,now)
  label3(d,0,.51,0,'w',gold,now,.42)
 }else label3(d,0,.51,0,'w₀',sky,begin,.42)
}
scenes.optimizer=optimizerScene
