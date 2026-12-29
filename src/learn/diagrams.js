// Canvas coordinates are CSS pixels, including the pointer hit regions.
// The same diagram object feeds both paint and the text reader.
function diagramAxes(g){return g.axes||['Hoành độ x','Tung độ y']}
function diagramText(g){
 const axes=()=>diagramAxes(g).map((name,i)=>(i?'Trục dọc · ':'Trục ngang · ')+name)
 const list=a=>a.map(lessonKit.value).join(', ')
 switch(g.kind){
  case 'vectors':return axes().concat(g.arrows.map(([x,y,a,b,s])=>s+' từ '+lessonKit.pair(x,y)+' đến '+lessonKit.pair(a,b)))
  case 'plot':return [...axes(),...(g.shade?['Miền tô từ '+lessonKit.value(g.shade[0])+' đến '+lessonKit.value(g.shade[1])]:[]),...g.points.map(([x,y,s])=>s+' '+lessonKit.pair(x,y)),...g.lines.map((line,i)=>{
   const ys=line.map(p=>p[1])
   return 'Đường '+(i+1)+' từ '+lessonKit.pair(...line[0])+' đến '+lessonKit.pair(...line.at(-1))+
    ', y trong khoảng '+list([Math.min(...ys),Math.max(...ys)])
  })]
  case 'table':return g.rows.map(r=>r.join(' · '))
  case 'bars':return g.data.map((x,i)=>g.names[i]+' = '+lessonKit.value(x)+(g.unit?' '+g.unit:''))
  case 'pixels':return g.grid.map((r,i)=>'Hàng '+(i+1)+' · '+r.map(x=>Array.isArray(x)?x.join('/'):lessonKit.value(x)).join(', '))
  case 'flow':return g.items.map((s,i)=>(i===g.active?'Đang xét · ':'')+s)
  case 'map':return g.left.map((s,i)=>s+' → '+g.right[g.links[i]])
  case 'sets':return ['Chỉ A · '+list(g.left),'Giao · '+list(g.mid),'Chỉ B · '+list(g.right)]
  default:throw Error('Unknown diagram '+g.kind)
 }
}

function paintDiagram(ctx,g,w,h){
 const ink='#163d44',sea='#116d68',coral='#b44623',gold='#ffe1a3',slate='#315a8a'
 const lineColors=[sea,coral,slate,'#875b96']
 const {value,between}=lessonKit
 const font=between(Math.min(h/10,w/22),11,19)
 const pad=Math.min(font,13)
 function line(points,c=ink,width=1.6,dash=[]){
  if(!points.length)return
  ctx.save()
  ctx.beginPath();ctx.setLineDash(dash)
  ctx.strokeStyle=c;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round'
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
  ctx.stroke();ctx.restore()
 }
 function box(x,y,a,b,color,rad=5){
  ctx.fillStyle=color;ctx.beginPath()
  if(ctx.roundRect)ctx.roundRect(x,y,a,b,rad)
  else ctx.rect(x,y,a,b)
  ctx.fill()
 }
 function dot(x,y,r,c,edge){
  ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=c;ctx.fill()
  if(edge){ctx.lineWidth=1.7;ctx.strokeStyle=edge;ctx.stroke()}
 }
 function text(s,x,y,color=ink,size=font,max=w-2*pad,align='center'){
  ctx.font='600 '+size+'px Be, sans-serif'
  ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle'
  ctx.fillText(String(s),x,y,Math.max(1,max))
 }
 function arrow(a,b,c,width=2.4){
  const [x,y]=b,angle=Math.atan2(y-a[1],x-a[0])
  const d=Math.min(font*.7,Math.hypot(x-a[0],y-a[1])*.33)
  line([a,b],c,width)
  const tip=t=>[x-d*Math.cos(angle+t),y-d*Math.sin(angle+t)]
  line([tip(-.48),b,tip(.48)],c,width)
 }
 ctx.save()
 ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip()
 if(g.kind==='table'){
  const count=g.rows.length,n=Math.max(...g.rows.map(r=>r.length))
  const rowH=Math.min((h-10)/count,font*2.65)
  const heights=(h-rowH*count)/2
  const weights=Array.from({length:n},(_,i)=>Math.min(15,Math.max(3,...g.rows.map(r=>String(r[i]??'').length))+1))
  const scale=(w-2*pad)/lessonKit.sum(weights)
  g.rows.forEach((r,i)=>{
   let left=pad
   weights.forEach((weight,j)=>{
    const cell=weight*scale,y=heights+rowH*i
    const on=i===g.row&&(g.col<0||j===g.col)
    const head=!i&&r.some(s=>/[a-zA-ZÀ-ỹ]/u.test(s))
    box(left+1,y+1,cell-2,rowH-2,on?gold:head?sea:i%2?'#e3eee6':'#f5f0de',4)
    text(r[j]??'',left+cell/2,y+rowH/2,head&&!on?'#fffef8':ink,Math.min(font,rowH*.6),cell-6)
    left+=cell
   })
  })
 }else if(g.kind==='bars'){
  const {data,names,active}=g,lo=Math.min(0,...data),hi=Math.max(0,...data)
  const gap=(w-2*pad)/data.length,bar=Math.min(gap*.65,w*.17)
  const y=v=>h-2.6*font-(h-4.4*font)*(v-lo)/(hi-lo||1)
  const stride=Math.max(1,Math.ceil(font*2.5/gap))
  const zero=y(0)
  line([[pad,zero],[w-pad,zero]],'#667c74',1)
  for(const [i,v] of data.entries()){
   const center=pad+(i+.5)*gap,top=y(v)
   box(center-bar/2,Math.min(top,zero),bar,Math.max(1,Math.abs(top-zero)),
    i===active?coral:v<0?slate:sea,Math.min(5,bar/4))
   const selected=i===active
   if(selected||i%stride===0&&(active<0||Math.abs(i-active)>=stride)){
    const labelWidth=Math.max(gap*stride-2,8)
    text(names[i],center,h-font*.8,selected?coral:ink,font*.9,labelWidth)
    text(value(v)+(g.unit?' '+g.unit:''),center,top+(v<0?1:-1)*font*.88,selected?coral:ink,font,labelWidth)
   }
  }
 }else if(g.kind==='plot'||g.kind==='vectors'){
  // Leave the point labels and tick values their own space, even on a phone.
  const [horizontal,vertical]=diagramAxes(g),title=1.95*font
  text('→ '+horizontal,pad,title/2,ink,font,w/2-1.5*pad,'left')
  text('↑ '+vertical,w-pad,title/2,ink,font,w/2-1.5*pad,'right')
  ctx.save()
  ctx.translate(0,title)
  h-=title
  const vectors=g.kind==='vectors',arrows=g.arrows||[]
  const segments=vectors?g.segments||[]:g.lines
  const points=vectors?arrows.map(a=>a.slice(2)):g.points
  const coords=[[0,0],...segments.flat(),...points,...arrows.map(a=>a.slice(0,2))]
  const xs=coords.map(p=>p[0]),ys=coords.map(p=>p[1])
  let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys)
  if(x0===x1){x0-=1;x1+=1}
  if(y0===y1){y0-=1;y1+=1}
  // Reserve enough room for Vietnamese decimal commas and a minus sign.
  const left=font*Math.max(2.4,.92+.59*Math.max(value(y0).length,value(y1).length))
  const pw=w-left-font*2.4,ph=h-font*3.4
  const unit=Math.min(pw/(x1-x0),ph/(y1-y0))
  const same=vectors||g.equal
  const X=x=>left+pw/2+(x-(x0+x1)/2)*(same?unit:pw/(x1-x0))
  const Y=y=>h/2-(y-(y0+y1)/2)*(same?unit:ph/(y1-y0))
  const xy=([x,y])=>[X(x),Y(y)]
  const origin=[X(0),Y(0)]
  for(let i=0;i<=4;i++){
   const a=left+i*pw/4,b=font*1.7+i*ph/4
   line([[a,1.5*font],[a,h-1.5*font]],'#d8dace',.8,[3,3])
   line([[left-.6*font,b],[w-1.8*font,b]],'#d8dace',.8,[3,3])
  }
  if(g.rectangles)for(const [a,b,z] of g.rectangles)
   box(X(a),Y(z),Math.max(0,X(b)-X(a)-1),Math.max(0,Y(0)-Y(z)),'#e6ad5866',1)
  function fill(path){
   ctx.beginPath()
   path.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
   ctx.closePath();ctx.fillStyle='#17897d30';ctx.fill()
  }
  if(g.shade){
   // Intersect the sampled density with its exact bounds (e.g. ±1.96).
   const [a,b]=g.shade,curve=g.lines[0]
   const onCurve=x=>{
    const i=curve.findIndex(p=>p[0]>=x)
    if(i<=0)return curve[i===0?0:curve.length-1]
    const [u,v]=curve[i-1],[r,s]=curve[i]
    return [x,v+(s-v)*(x-u)/(r-u)]
   }
   const part=[onCurve(a),...curve.filter(([x])=>x>a&&x<b),onCurve(b)]
   fill([[X(a),Y(0)],...part.map(xy),[X(b),Y(0)]])
   for(const x of [a,b]){
    line([[X(x),Y(0)],xy(onCurve(x))],sea,1.5,[3,2])
    text(value(x),X(x),h-font*.62,sea,font*.86,3.5*font)
   }
  }
  if(g.fill)fill(g.lines[0].map(xy))
  arrow([left-.9*font,origin[1]],[w-font,origin[1]],'#7e8a7e',1)
  arrow([origin[0],h-font],[origin[0],font*.62],'#7e8a7e',1)
  for(const x of [x0,x1])text(value(x),X(x),h-font*.62,ink,font*.84,4.4*font)
  for(const y of [y0,y1])if(y)text(value(y),left/2,Y(y),ink,font*.95,left-.7*font)
  segments.forEach((path,i)=>line(path.map(xy),vectors?'#806b59':lineColors[i%4],vectors?1.6:2.35,vectors?[5,4]:[]))
  dot(...origin,2.6,ink)
  arrows.forEach(([x,y,a,b],i)=>arrow([X(x),Y(y)],[X(a),Y(b)],lineColors[i%4],3))
  const tags=[]
  points.forEach(([x,y,s],i)=>{
   const a=X(x),b=Y(y),c=lineColors[(i+(vectors?0:1))%4]
   const open=g.open&&g.open[0]===x&&g.open[1]===y
   dot(a,b,4,open?'#fffdf3':c,open?c:'#fffdf3')
   if(!s||open)return
   const offsets=[[0,-1],[1,0],[0,1],[-1,0],[1,1],[-1,-1]]
   const options=offsets.map(([dx,dy])=>[between(a+dx*font*1.4,left-.25*font,w-font*1.3),between(b+dy*font*1.15,font*.62,h-font*.8)])
   const [tx,ty]=options.find(([u,v])=>!tags.some(([l,t])=>Math.abs(l-u)<2*font&&Math.abs(v-t)<font*1.08))||options[0]
   tags.push([tx,ty])
   text(s,tx,ty,c,font,3.7*font)
  })
  ctx.restore()
 }else if(g.kind==='pixels'){
  const {grid,scale,at}=g,n=grid[0].length
  const size=Math.min((h-10)/grid.length,(w-2*pad)/n),gap=size<10?0:1.4
  for(const [i,row] of grid.entries())for(const [j,v] of row.entries()){
   const t=between(Math.round(255*v/(scale||1)),0,255)
   const rgb=Array.isArray(v)?v:[t,t,t]
   const left=(w-size*n)/2+j*size,top=(h-grid.length*size)/2+i*size
   const marked=Array.isArray(at)?at.includes(i*n+j):i*n+j===at
   box(left+gap/2,top+gap/2,size-gap,size-gap,'rgb('+rgb.join(',')+')',gap*1.8)
   if(marked){ctx.strokeStyle='#ee761e';ctx.lineWidth=2.5;ctx.strokeRect(left+1,top+1,size-2,size-2)}
   if(!Array.isArray(v)&&size>=17)
    text(value(v),left+size/2,top+size/2,t>145?ink:'#fff',Math.min(font,size*.49),size-4)
  }
 }else if(g.kind==='flow'){
  const n=g.items.length,cols=n<=4?n:Math.ceil(n/2),rows=Math.ceil(n/cols),cell=(w-12)/cols
  const height=Math.min(h/rows*.69,font*3.8),rx=cell*.408
  const center=i=>[6+(i<cols?i+.5:2*cols-i-.5)*cell,(.5+Math.floor(i/cols))*h/rows]
  for(const [i,j] of g.edges||Array.from({length:n-1},(_,k)=>[k,k+1])){
   const [x,y]=center(i),[u,v]=center(j)
   if(y===v)arrow([x+rx*Math.sign(u-x),y],[u-rx*Math.sign(u-x),v],sea,1.7)
   else arrow([x,y+Math.sign(v-y)*height/2],[u,v-Math.sign(v-y)*height/2],sea,1.7)
  }
  g.items.forEach((s,i)=>{
   const [x,y]=center(i),on=i===g.active
   box(x-rx,y-height/2,2*rx,height,on?gold:'#daebe3',8)
   const words=s.split(' '),lines=[]
   for(const word of words){
    if(!lines.length||(lines.at(-1).length+word.length+1)*font*.52>rx*1.8)lines.push(word)
    else lines[lines.length-1]+=' '+word
   }
   const dy=Math.min(height/(lines.length+.2),font*1.2)
   lines.forEach((l,k)=>text(l,x,y+(k-(lines.length-1)/2)*dy,ink,Math.min(font,dy*.88),2*rx-9))
  })
 }else if(g.kind==='sets'){
  const r=Math.min(h*.39,w*.27),y=h*.55
  for(const [sign,c,name] of [[-1,sea,'A'],[1,coral,'B']]){
   const x=w/2+sign*r*.54
   dot(x,y,r,c+'25',c);text(name,x,y-r-font*.57,c)
  }
  ;[g.left,g.mid,g.right].forEach((numbers,i)=>numbers.forEach((v,j)=>{
   const x=w/2+(i-1)*r,yy=y+font*1.58*(j-(numbers.length-1)*.5)
   if(g.selected.includes(v))dot(x,yy,font*.73,gold)
   text(v,x,yy)
  }))
 }else if(g.kind==='map'){
  const y=(i,n)=>h*(i+.5)/n
  g.links.forEach((v,i)=>arrow([w*.24,y(i,g.left.length)],[w*.76,y(v,g.right.length)],g.active===i?coral:sea))
  ;[g.left,g.right].forEach((items,j)=>items.forEach((s,i)=>{
   const x=w*(.18+j*.64),t=y(i,items.length)
   dot(x,t,Math.min(w*.06,h/(2.5*items.length)),i===g.active&&!j?gold:'#d8e8db')
   text(s,x,t)
  }))
 }
 ctx.restore()
}
