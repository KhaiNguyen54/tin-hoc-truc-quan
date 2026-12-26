/* 3D laboratory for operating systems.
   Each mesh is scaled in teaching-board units. Only the numerical frame
   snapshot and the current user parameters determine the scene. */
;(()=>{
const night='#172c40',deep='#27475b',brass='#d99c46',light='#fff3d2',white='#f6fcff',
silver='#a5bdca',metal='#527588',lime='#55dbaf',turq='#239a94',brick='#be4944',
orange='#ff8651',gold='#ffc14a',blue='#5ca9ee',purple='#aa90f2',navy='#143748'
const colors=[blue,orange,lime,purple]
const snap=(x,n)=>Math.max(0,Math.min(n-1,Math.round(x)))
const repeat=(n,fn)=>{for(let j=0;j<n;j++)fn(j)}
function kit(d,yaw=-8,tilt=39,center=.85,width=13.7){
 const {box,ball,cyl,line,group,tag,set,jump}=d
 d.view(yaw,tilt,center-.58,width-.38);d.base()
 function chip(x,z,name,value,hot=false,c=blue,action={},w=2.15){
  const g=group(x,0,z,action)
  box(0,.14,0,w+.08,.28,1.54,night,g)
  const n=Math.floor(w/.37)
  repeat(n,i=>{box((i-(n-1)/2)*.36,.13,0,.17,.14,1.88,brass,g)})
  box(0,.37,0,w,.36,1.46,hot?gold:c,g)
  box(0,.57,0,w-.2,.1,1.22,deep,g)
  ball(-w/2+.19,.61,-.44,.06,hot?gold:lime,g)
  tag(0,.81,-.47,name,.46,hot?night:white,hot?gold:navy,g)
  tag(0,.78,.39,value,.56,hot?gold:light,night,g)
  return g
 }
 function led(x,z,col,level=.1,parent){
  cyl(x,level,z,.185,.13,night,parent);ball(x,level+.08,z,.144,col,parent)
 }
 function route(points,on=false,c=gold,height=.125){
  const pts=points.map(([x,z])=>[x,height,z])
  pts.slice(1).forEach((b,i)=>{
   const a=pts[i];line(a,b,.064,on?c:metal)
   if(i)ball(...a,.066,on?c:metal)
  })
  let [x,y,z]=pts.at(-1),[x1,,z1]=pts.at(-2)
  const a=Math.atan2(z-z1,x-x1)
  for(let angle of [a-.55,a+.55])line([x,y,z],[x-.34*Math.cos(angle),y,z-.34*Math.sin(angle)],.072,on?c:silver)
 }
 function slider(z,n,index,key,names,label,x=0,space=1.55,y=.16){
  const start=x-(n-1)*space/2
  const commit=v=>key==='qminus'?set('q',v+1):set(key,v)
  box(x,y,z,n*space,.19,.76,night)
  box(x,y+.135,z,(n-1)*space+.44,.08,.12,metal)
  repeat(n,j=>{
   const h=group(start+j*space,y+.13,z,{click:()=>commit(j),name:label+' '+names[j]})
   cyl(0,.07,0,.15,.14,silver,h);tag(0,.22,.68,names[j],.46,night,index===j?gold:white,h)
  })
  const g=group(start+index*space,y+.36,z,{id:'slider'+key,name:label,click:()=>commit((index+1)%n),drop:X=>commit(snap((X-start)/space,n))})
  cyl(0,.05,0,.36,.22,brass,g);cyl(0,.21,0,.32,.19,gold,g)
  repeat(3,j=>box(.12*(j-1),.32,0,.04,.032,.32,night,g))
  return g
 }
 function block(x,y,z,w,depth,c,title,action={},h=.55,active=false,fs=.5){
  const g=group(x,y,z,action)
  box(0,.08,0,w,.16,depth,active?gold:night,g)
  box(0,h/2+.12,0,w-.085,h,depth-.085,c,g)
  if(active)box(0,h+.115,0,w-.2,.05,depth-.24,gold,g)
  if(title!==null)tag(0,h+.21,0,title,fs,night,active?gold:light,g)
  return g
 }
 function lock(x,z,closed,opts={},c=gold){
  const g=group(x,0,z,opts)
  box(0,.5,0,1.55,.98,.88,c,g)
  box(0,.16,0,1.59,.17,.91,brass,g)
  const p=group(0,closed?.96:1.16,0,{},g)
  line([-.45,-.28,0],[-.45,.41,0],.118,silver,p)
  line([.45,closed?-.18:.1,0],[.45,.41,0],.118,silver,p)
  repeat(8,j=>{
   const a=Math.PI*j/8,b=Math.PI*(j+1)/8
   line([.45*Math.cos(a),.41+.45*Math.sin(a),0],[.45*Math.cos(b),.41+.45*Math.sin(b),0],.119,silver,p)
  })
  ball(0,.65,.405,.138,night,g);box(0,.46,.43,.12,.28,.055,night,g)
  return g
 }
 function timeline(ids,n,z=2,choose=1){
  const w=10.36/n
  box(0,.105,z,10.7,.21,1.15,night)
  repeat(n,i=>{
   const x=(i-(n-1)/2)*w,id=ids[i]
   box(x,.275,z,w-.068,.19,.94,id===undefined?metal:colors[id])
   if(id!==undefined)tag(x,.46,z,'P'+(id+1),.43,night,light)
   if(i%choose===0)tag(x-w/2,.29,z+.74,i,.395,light,navy)
  })
  tag(5.18,.29,z+.74,n,.395,light,navy)
 }
 return {chip,led,route,slider,block,lock,timeline}
}

// Match the parameter form when changing data directly in a guided OS scene.
const osModel=render=>(d,p,k,frame)=>render({...d,set:(key,value)=>d.set(key,value,true)},p,k,frame)
models[6]=osModel((d,{solo},k,{state:{q,c,w,time}})=>{
 const {block,route}=kit(d,-7,45,.74)
 d.hint('Kéo P1 sang khay khác. Nhấn P2 để thêm hoặc bỏ tiến trình.')
 const stations=[q,c,w],xs=[-4,0,4]
 route([[-2.49,-.24],[-1.52,-.24]],k===1||k===5||k===3&&!solo)
 route([[1.5,-.24],[2.51,-.24]],k===2)
 route([[4,1.37],[4,2.17],[-4,2.17],[-4,1.37]],k===4)
 d.tag(-3.54,.34,2.2,'t = '+time+' ms',.47,night,light)
 d.tag(0,.23,2.2,'Đọc xong',.46,night,k===4?gold:light)
 stations.forEach((ids,j)=>{
  const x=xs[j]
  const g=d.group(x,0,0,{name:'Đến trạng thái '+['sẵn sàng','chạy','chờ'][j],click:()=>d.jump([0,1,2][j])})
  d.box(0,.12,-.34,2.8,.25,3.27,night,g)
  for(const sign of [-1,1])d.box(sign*1.34,.31,-.34,.16,.56,3.28,metal,g)
  d.box(0,.36,-2.03,2.8,.72,.27,deep,g)
  d.tag(0,1,-2,['Sẵn sàng','CPU','Chờ đĩa'][j],.51,ids.length?night:light,ids.length?gold:navy,g)
  if(!j)repeat(8,i=>d.line([-1.25,.31,i*.36-1.5],[1.25,.31,i*.36-1.5],.105,metal,g))
  if(j===1){
   repeat(6,i=>d.box(-1.05+i*.42,.35,-.37,.19,.17,2.84,brass,g))
   d.box(0,.48,-.37,2.1,.22,2.21,deep,g)
  }
  if(j===2){
   d.cyl(0,.42,-.38,1.19,.31,silver,g);d.cyl(0,.62,-.38,.38,.09,night,g)
   d.cyl(0,.68,-.38,.17,.08,brass,g)
  }
  ids.forEach((id,idx)=>block(x,j===0?.43:.76,ids.length===2?idx*1.36-1.01:-.35,2.08,1.22,colors[id-1],'P'+id,{
   id:'P'+id,name:'P'+id,click:()=>id===2?d.set('solo',1):d.jump((k+1)%6),
   drop:X=>id===1?d.jump(X< -2?4:X>2?2:k<2?1:5):d.set('solo',X>2?1:0)
  },.47,true,.55))
 })
 if(solo||k===5){
  const toggle=()=>d.set('solo',1-solo)
  block(4,0,2.22,2.05,.94,orange,solo?'+ P2':'− P2',{click:toggle,name:solo?'Thêm P2':'Bỏ P2',drop:toggle},.23)
 }
})
models[7]=osModel((d,{q},k,{state:{left,queue,segments,time,active}})=>{
 const {block,timeline,slider,route}=kit(d,-5,47,.75)
 d.hint('Kéo núm vàng để đổi lát. Nhấn thẻ để xem bước tiếp.')
 d.box(-3.12,.1,-1.54,4.52,.22,1.86,night)
 d.tag(-3.13,.77,-2.22,'Sẵn sàng',.45,white,navy)
 route([[-.81,-1.36],[.85,-1.36]],!!active)
 d.box(3.12,.1,-1.54,4.55,.22,1.86,deep)
 d.tag(3.12,.77,-2.22,'CPU',.45,white,navy)
 queue.concat(active?[active]:[]).forEach((id,j)=>{
  const running=id===active
  block(running?3.12:-4.16+2.05*j,.22,-1.22,1.98,1.29,colors[id-1],'P'+id+' · '+left[id],{id:'proc'+id,name:'Bước kế',click:()=>d.jump(k+1)},.45,running)
 })
 if(!active)d.tag(3.12,.44,-1.17,'Rảnh',.46,white,navy)
 slider(.36,5,q-1,'qminus',[1,2,3,4,5],'Lát thời gian',.45,1.21)
 d.tag(-4.06,.53,.48,'Lát',.5,night,light)
 timeline(segments.flatMap(({id,len})=>Array(len).fill(id-1)),8,2.08)
 d.ball(-5.18+time*1.295,.6,1.6,.125,gold)
})
models[8]=osModel((d,{order,lock},k,{state:{locals,sched,value,owner,pos,id},line})=>{
 const {chip,block,route,lock:pad}=kit(d,-6,44,.78)
 d.hint(lock?'Chạm thẻ để xem từng thao tác. Nhấn ổ khóa để tắt bảo vệ.':'Kéo đổi chỗ hai thẻ khác màu. Nhấn ổ khóa để bật bảo vệ.')
 chip(-4,-1.51,'T1',locals[1]??'—',id===1,blue)
 chip(0,-1.51,'Biến chung',value,line===3,lime)
 chip(4,-1.51,'T2',locals[2]??'—',id===2,orange)
 for(const j of [1,2]){
  const s=j===1?-1:1,pts=[[1.18*s,-1.5],[2.85*s,-1.5]]
  route(line===3?pts.reverse():pts,id===j&&[1,3].includes(line))
 }
 pad(-3.2,.4,!!lock,{name:'Chế độ khóa',click:()=>d.set('lock',1-lock),drop:X=>d.set('lock',X>-2.7?1:0)},lock?gold:silver)?.scale?.setScalar?.(.74)
 d.tag(.98,.48,.27,owner?'T'+owner+' giữ khóa':lock?'Đã bật khóa':'Không khóa',.49,night,owner?gold:light)
 const actions=[0,0,0]
 repeat(6,j=>{
  const t=+sched[j],x=(j-2.5)*1.76
  const swap=h=>{
   if(h===j||sched[h]===sched[j])return
   const s=sched.split('');[s[h],s[j]]=[s[j],s[h]]
   d.set('order',lessons[8].params[0].options.indexOf(s.join('')))
  }
  // Each protected triplet is wrapped by acquire and release frames.
  const action=lock?{name:'Xem thao tác của T'+t,click:()=>d.jump(j+2+2*Math.floor(j/3))}:
   {name:'T'+t,click:()=>swap([...sched].findIndex(ch=>+ch!==t)),drop:X=>swap(snap(X/1.76+2.5,6))}
  const g=block(x,0,1.99,1.64,1.49,colors[t-1],null,action,.55,j===pos)
  d.tag(0,.88,-.23,'T'+t,.47,night,j===pos?gold:white,g)
  d.tag(0,.72,.47,['Đọc','+1','Ghi'][actions[t]++],.43,white,navy,g)
 })
})
models[9]=osModel((d,{same},k,{state:{a,b,w1,w2,dead}})=>{
 const {block,route,lock}=kit(d,-4,49,.98)
 d.hint('Kéo P2 về phía khóa A hoặc B để chọn khóa xin trước.')
 for(const j of [0,1]){
  const x=j?3.69:-3.69,held=j?b:a,waiting=j?w2:w1
  const dest=X=>d.set('same',X<0?1:0)
  const g=block(x,0,-1.84,2.58,1.46,colors[j],'P'+(j+1)+(waiting?' chờ':''),j?{name:'Chọn khóa đầu tiên của P2',click:()=>d.set('same',1-same),drop:dest}:{name:'Xem bước kế',click:()=>d.jump(k+1)},.79,!!waiting)
  const h=lock(x,1.68,!!held,{name:'P2 xin khóa '+(j?'B':'A')+' trước',click:()=>d.set('same',1-j),drop:()=>d.set('same',1-j)},dead?orange:held?gold:lime)
  d.tag(0,.24,.85,j?'Khóa B':'Khóa A',.47,light,navy,h)
  if(held)route([[x,1.1],[held===1?-3.69:3.69,-.94]],true,lime,.22)
  else d.line([x,.045,1.1],[x,.045,-.94],.025,metal)
  if(waiting)route([[x,-.94],[waiting===1?-3.24:3.24,.76]],true,dead?orange:gold,.36)
 }
 d.tag(0,.96,-1.98,'P2   '+(same?'A → B':'B → A'),.5,night,gold)
 d.tag(0,.55,2.21,dead?'BẾ TẮC':'Giữ ↑    Chờ ↓',.47,dead?white:night,dead?brick:light)
})
models[10]=osModel((d,{addr,dest},k)=>{
 const {block,chip,route}=kit(d,-6,50,.72)
 d.hint('Kéo trang xanh sang khung RAM. Nhấn trang để đổi địa chỉ.')
 const page=addr>>10,offset=addr%1024,z=i=>(i-1.5)*1.33
 repeat(4,i=>{
  block(-4.16,0,z(i),2.4,1.21,page===i?blue:metal,'Trang '+i,{
   name:'Chọn trang '+i,click:()=>d.set('addr',i*1024+offset),drop:(X,Y,Z)=>d.set({addr:i*1024+offset,dest:X>1?(X>3.75?4:0)+snap(Z/1.33+1.5,4):dest})
  },.47,false,.49)
 })
 repeat(8,i=>block(i>3?4.63:2.87,0,z(i%4),1.6,1.21,i===dest?gold:deep,'K'+i,{name:'Khung '+i,click:()=>d.set('dest',i)},.47,i===dest))
 route([[-2.92,z(page)],[-2.21,z(page)],[-2.21,0],[-1.61,0]],k>=1)
 if(dest<4)route([[.95,0],[1.45,0],[1.45,z(dest%4)],[1.95,z(dest%4)]],k>=3)
 else route([[.95,0],[1.45,0],[1.45,-2.74],[5.65,-2.74],[5.65,z(dest%4)],[5.38,z(dest%4)]],k>=3)
 chip(-.33,0,'Bảng trang',page+' → '+dest,k===3,lime,{},2.3)
 d.tag(-.33,.64,-2.06,'Ảo '+addr,.5,night,light)
 d.tag(-.33,.56,2.12,k===4?'RAM '+(1024*dest+offset):'Lệch '+offset,.51,night,k===4?gold:light)
})

function references(d,block,refs,index){
 const w=10.58/refs.length
 refs.forEach((v,i)=>{
  const c=i===index?gold:i<index?turq:metal
  block((i-(refs.length-1)/2)*w,0,-2.02,w-.04,1.19,c,v,{click:()=>d.jump(i+1),name:'Truy cập '+(i+1)},.48,i===index,.45)
 })
}
models[38]=osModel((d,{policy},k,{state:{total,left,active,timeline:ids,finish}})=>{
 const {slider,timeline}=kit(d,-6,37,1.58)
 d.hint('Kéo cột P1 để đổi thời lượng. Trượt núm chọn cách lập lịch.')
 repeat(3,i=>{
  const x=-4.32+i*2.14
  d.box(x,.18,-.78,1.95,.36,2.55,night)
  repeat(total[i],j=>d.box(x,.53+j*.285,-.81,1.65,.26,1.46,j<left[i]?colors[i]:metal))
  let h=.53+total[i]*.285
  const g=d.group(x,h,-.82,!i?{name:'Thời lượng P1',plane:'xy',click:()=>d.set('burst',total[i]===8?3:total[i]+1),drop:(X,Y)=>d.set('burst',(Y-.53)/.285)}:{click:()=>d.jump(i),name:'Mốc đến P'+(i+1)})
  d.box(0,0,0,1.78,.195,1.59,!i?gold:deep,g)
  d.tag(0,.34,0,'P'+(i+1),.49,night,active===i?gold:white,g)
  d.tag(x,.45,.74,finish[i]?'Xong':('Còn '+left[i]),.43,night,light)
 })
 d.tag(3.08,1.29,-1.8,'Bộ lập lịch',.52,night,light)
 slider(-.9,3,policy,'policy',['SRTF','SJF','FCFS'],'Chính sách',3.08,1.52)
 d.tag(3.08,.54,.86,active<0?'CPU rảnh':'CPU · P'+(active+1),.51,night,active<0?white:colors[active])
 timeline(ids,total[0]+4,2.07,2)
})
models[39]=osModel((d,{algo,size},k,{state:{refs,ram,index,slot,hit}})=>{
 const {block,slider}=kit(d,-7,43,.83)
 d.hint('Kéo núm đổi thuật toán. Nhấn số trang để đến lần đọc đó.')
 references(d,block,refs,index)
 const w=10.5/size
 ram.forEach((num,j)=>{
  const x=(j-(size-1)/2)*w,selected=j===slot
  const g=d.group(x,0,.06,{name:'Khung '+j,click:()=>d.jump(k+1)})
  d.box(0,.15,0,w-.19,.26,2.16,night,g)
  for(const sign of [-1,1])d.box((w/2-.18)*sign,.36,0,.14,.36,2.16,selected?gold:metal,g)
  d.tag(0,.52,.93,'K'+j,.45,white,navy,g)
  if(num!==null)block(x,.28,-.13,w-.55,1.24,selected?(hit?lime:orange):blue,'T'+num,{id:'page'+num,name:'Trang '+num,click:()=>d.jump(k+1)},.63,selected,.53)
  else d.tag(x,.45,-.27,'—',.54,white,navy)
 })
 d.tag(-3.15,.4,2.14,slot<0?'RAM':hit?'Trúng':'Lỗi trang',.49,night,slot<0?light:hit?lime:orange)
 slider(1.95,3,algo,'algo',['FIFO','LRU','OPT'],'Thuật toán',1.65,1.78)
})
})();
