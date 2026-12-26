// Mạng máy tính và AI • vị trí vật thể thay đổi theo từng bước.
;(()=>{
const navy='#153645',steel='#6b8ca2',silver='#c9dfe4',ivory='#fff1d1',gold='#f8b441',amber='#e38624',green='#168b70',mint='#60dec1',red='#e75f41',blue='#267cad',ice='#75c8eb',plum='#8061b7',dark='#122b35',white='#fffefa'
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const each=(n,fn)=>{for(let i=0;i<n;i++)fn(i)}
const F=x=>x.toFixed(2).replace('.',',')
const chip=(d,x,y,z,text,h=.46,bg=navy,fg=white,parent)=>d.tag(x,y,z,text,h,fg,bg,parent)
function tier(d,x,y,z,w,h,dep,c,parent){
 d.box(x,y+.1*h,z,w,.2*h,dep,navy,parent)
 d.box(x,y+.57*h,z,w*.99,.81*h,dep*.99,c,parent)
}
function signal(d,a,b,live=false,colour=gold){
 d.line(a,b,.10,dark)
 const offset=v=>[v[0],v[1]+.067,v[2]]
 d.line(offset(a),offset(b),.055,live?colour:steel)
 if(live)each(3,j=>{const q=.22+.28*j;d.ball(...a.map((v,i)=>v+(b[i]-v)*q+(i===1?.085:0)),.088,ivory)})
}
function laptop(d,x,z,text,k=1,options={}){
 const g=d.group(x,0,z,options)
 g.scale.setScalar(k)
 d.box(0,.11,0,1.96,.20,1.35,silver,g)
 d.box(0,.25,0,1.74,.10,1.18,navy,g)
 const lid=d.group(0,.25,-.51,{},g);lid.rotation.x=-.14
 d.box(0,.77,0,1.98,1.56,.17,navy,lid)
 d.box(0,.78,.1,1.77,1.31,.055,ice,lid)
 d.box(0,.8,.136,1.43,.95,.03,white,lid)
 d.box(0,1.23,.155,1.44,.15,.034,blue,lid)
 d.box(-.40,.76,.166,.49,.57,.03,mint,lid)
 each(3,j=>d.box(.25,.63+j*.16,.165,.54,.063,.03,steel,lid))
 d.box(0,.20,.03,2.01,.15,1.38,silver,g)
 each(3,j=>d.box(0,.314,-.29+j*.17,1.52,.05,.12,navy,g))
 d.box(0,.298,.39,.6,.045,.34,steel,g)
 chip(d,0,2.15,-.51,text,.51,navy,white,g)
 return g
}
function server(d,x,z,text,k=1,c=blue,options={}){
 const g=d.group(x,0,z,options);g.scale.setScalar(k)
 tier(d,0,0,0,1.68,.24,1.47,silver,g)
 d.box(0,1.34,0,1.49,2.32,1.29,c,g)
 d.box(0,2.53,0,1.57,.14,1.37,silver,g)
 each(3,j=>{
 const y=.69+.67*j
 d.box(0,y,.66,1.31,.53,.14,navy,g)
 d.ball(-.44,y,.73,.082,mint,g);d.ball(-.20,y,.73,.082,gold,g)
 each(4,q=>d.box(.11+q*.113,y,.74,.046,.23,.034,steel,g))
 })
 chip(d,0,2.99,0,text,.51,navy,white,g)
 return g
}
function router(d,x,z,text,c=blue,k=1,options={}){
 const g=d.group(x,0,z,options);g.scale.setScalar(k)
 d.cyl(0,.19,0,.82,.32,navy,g)
 d.cyl(0,.53,0,.78,.50,c,g)
 d.cyl(0,.82,0,.81,.09,silver,g)
 d.cyl(0,.89,0,.73,.07,c,g)
 each(4,j=>{
 const angle=Math.PI*j/2,s=Math.sin(angle),u=Math.cos(angle)
 d.line([s*.15,.95,u*.15],[s*.52,.95,u*.52],.037,white,g)
 for(let n of [-1,1])d.line([s*.52,.95,u*.52],[s*.37+n*u*.13,.95,u*.37-n*s*.13],.036,white,g)
 })
 each(3,i=>d.ball(-.23+.23*i,.46,.756,.083,i===1?gold:mint,g))
 if(text)chip(d,0,1.39,0,text,.50,navy,white,g)
 return g
}
function mail(d,x,y,z,k=1,options={},c=gold){
 const g=d.group(x,y,z,options)
 d.box(0,0,0,1.12,.76,.27,c,g)
 for(const side of [-1,1]){
 d.line([side*.51,.32,.145],[0,-.049,.145],.034,navy,g)
 d.line([side*.51,-.32,.145],[side*.15,.032,.145],.022,amber,g)
 }
 d.ball(0,-.047,.171,.074,red,g)
 g.scale.setScalar(k)
 return g
}
function slider(d,x,z,w,text,min,max,value,key,step=1,c=gold,keep=false){
 const pos=x+w*((value-min)/(max-min)-.5)
 d.box(x,.081,z,w+.63,.15,.78,navy)
 d.box(x,.168,z,w,.054,.136,steel)
 each(Math.min(11,Math.floor((max-min)/step)+1),i=>{
 const n=Math.min(10,Math.floor((max-min)/step))
 d.box(x+w*(i/n-.5),.19,z+.19,.034,.035,.156,ivory)
 })
 const commit=v=>d.set(key,clamp(Math.round((v-min)/step)*step+min,min,max),keep)
 const handle=d.group(pos,.23,z,{name:'Kéo ngang để đổi '+text,click:()=>commit(value+step>max?min:value+step),drop:x2=>commit(min+(max-min)*(.5+(x2-x)/w))})
 d.cyl(0,.11,0,.26,.22,amber,handle);d.cyl(0,.24,0,.31,.17,c,handle)
 d.box(0,.336,0,.09,.045,.40,navy,handle)
 chip(d,x,.04,z+.78,text,.465)
}
models[11]=(d,p,k,f)=>{
 d.base();d.view(-8,34,.68,13.5)
 const {depth,info,names}=f.state,colors=[gold,mint,ice,'#f88869']
 laptop(d,-4.18,-.52,'Máy gửi',1.19,{click:()=>d.jump(0),name:'Đóng gói từ đầu'})
 server(d,4.24,-.55,'Máy nhận',1.02,blue,{click:()=>d.jump(4),name:'Xem gói tới nơi'})
 signal(d,[-4.13,.16,-.55],[4.25,.16,-.55],k===4)
 for(let j=3;j>=0;j--){
 const y=.19+(3-j)*.67,active=depth>=j,w=3.2+.44*j
 const item=d.group(0,y,-.76,{name:'Xem lớp '+names[j],click:()=>d.jump(k<4?j:7-j)})
 tier(d,0,0,0,w,.55,1.66,active?colors[j]:steel,item)
 each(2,q=>d.ball((q?1:-1)*(w*.5-.22),.31,.815,.085,active?ivory:navy,item))
 chip(d,0,.33,.877,names[j],.45,active?navy:'#637a83',white,item)
 }
 chip(d,0,3.29,-.76,p.hdr?info:'Lớp đang xét · '+names[depth],.51,navy,white)
 d.box(0,.10,1.83,9.02,.14,.76,navy)
 d.box(0,.184,1.83,8.91,.04,.15,gold)
 const x=[-3.85,-2.66,-1.40,-.3,3.86,3.86,3.86,3.86][k]
 mail(d,x,.72,1.83,1.26,{id:'packet',name:'Chạm phong bì hoặc kéo sang vùng GET / POST',click:()=>d.set('hdr',1-p.hdr,true),drop:x=>d.set({verb:x>0?1:0,hdr:1},null,true)})
 for(let j=0;j<2;j++)chip(d,j?2.57:-2.57,.19,2.77,j?'POST':'GET',.48,p.verb===j?green:navy)
 d.hint('Chạm phong bì để mở. Kéo sang GET hoặc POST để đổi yêu cầu.')
}
models[12]=(d,p,k,f)=>{
 d.base();d.view(-6,42,.51,13.55)
 const {lit,peer,port}=f.state
 const coords=[[-4.39,-.22],[4.21,-1.75],[4.21,1.89]],hub=[-.37,-.54]
 coords.forEach(([x,z],j)=>{
 signal(d,[x,.17,z],[hub[0],.17,hub[1]],lit.includes(j))
 laptop(d,x,z,'ABC'[j]+' · '+(j+1),.94,{name:j?'Đặt đích '+('ABC'[j]):'Gửi lại từ A',click:()=>j?d.set('dest',j-1):d.jump(0)})
 })
 tier(d,hub[0],0,hub[1],2.58,.85,1.75,blue)
 each(3,i=>{
 const x=hub[0]-.76+i*.76
 d.box(x,.45,.36,.58,.33,.19,navy)
 d.ball(x,.72,.34,.086,lit.includes(i)?gold:steel)
 })
 chip(d,hub[0],1.49,hub[1],'Switch',.51)
 const send=(x,y,z,key)=>{
 mail(d,x,y,z,.99,{id:key,name:'Kéo đến máy B hoặc C',click:()=>d.set('dest',1-p.dest),drop:(_x,_y,z)=>d.set('dest',z>0?1:0)},k<4?gold:mint)
 }
 lit.forEach(j=>{
 const [x,z]=coords[j],ratio=[.31,.56,.53,.28,.3,.56,.37][k]
 send(x+(hub[0]-x)*ratio,1,z+(hub[1]-z)*ratio,j===0||j===port-1?'p':'q')
 })
 tier(d,-.78,0,1.96,4.42,.27,1.19,steel)
 chip(d,-.78,.93,1.80,'Bảng học địa chỉ MAC',.46)
 chip(d,-1.8,.43,2.42,k>0?'A → 1':'—',.47,green)
 chip(d,.29,.43,2.42,k>=5?peer+' → '+port:'—',.47,k>=5?green:navy)
 d.hint('Kéo phong bì đến B hoặc C. Chạm máy để đổi đích.')
}
models[13]=(d,p,k,f)=>{
 d.base();d.view(-4,43,.36,13.5)
 const {mask,same}=f.state
 laptop(d,-4.51,-1.31,'A',.90)
 laptop(d,4.53,-1.31,'B',.9)
 signal(d,[-4.52,.17,-1.3],[4.52,.17,-1.3],k===3)
 if(!same&&k===3)router(d,0,-1.51,'Qua bộ định tuyến',blue,.84)
 else chip(d,0,1.05,-1.56,k===3?'Liên kết trực tiếp':'So sánh nhóm thứ ba',.5)
 const dx=.94,zero=-3.29
 for(let q=0;q<8;q++){
 let bit=128>>q,network=!!(mask&bit)
 ;[1,p.b].forEach((val,row)=>{
 const on=!!(val&bit),x=zero+q*dx,z=.38+row*1.10
 const g=d.group(x,0,z,row?{name:'Đảo bit '+bit+' của B',click:()=>d.set('b',p.b^bit,true)}:{name:'Đặt tiền tố /'+(17+q),click:()=>d.set('n',17+q,true)})
 tier(d,0,0,0,.85,on?.82:.51,.88,k===3&&network&&((p.b^1)&bit)?red:network?mint:ivory,g)
 chip(d,0,on?.92:.60,.08,on?'1':'0',.45,navy,white,g)
 })
 }
 chip(d,-4.84,.61,.38,'A · 1',.46);chip(d,-4.84,.61,1.48,'B · '+p.b,.46)
 d.box(0,.09,2.60,8.48,.14,.31,navy)
 const marker=d.group(-3.76+(p.n-16)*dx,.29,2.54,{name:'Độ dài /'+p.n,click:()=>d.set('n',p.n<24?p.n+1:16,true),drop:x=>d.set('n',16+Math.round((x+3.76)/dx),true)})
 d.box(0,0,-1.36,.105,.58,2.75,gold,marker)
 d.cyl(0,.1,0,.31,.37,amber,marker)
 chip(d,0,.11,.24,'/'+p.n,.46,navy,white,marker)
 d.hint('Kéo vạch vàng để đặt tiền tố. Chạm một bit hàng B để đảo.')
}
models[14]=(d,p,k,f)=>{
 d.base();d.view(-7,36,.80,13.72)
 const {pos,ttl,response,external}=f.state
 laptop(d,-4.3,-.69,'Máy tính',1.07)
 server(d,-.33,-1.08,'Máy phân giải',.97,green)
 server(d,4.07,-1.22,'DNS',1.04)
 signal(d,[-4.2,.21,-.82],[-.3,.21,-.82],!external)
 signal(d,[-.3,.21,-.82],[4.2,.21,-.82],external)
 const obj=mail(d,[-2.45,-2.12,1.42,-2.44,2.60][pos],1.05,-.63,1.02,{id:'dns',...sceneStep(d,k===d.lastStep?0:k+1)},response?mint:gold)
 chip(d,0,.77,-.04,response?'192.0.2.8':'lab.example',.44,navy,white,obj)
 const memo=d.group(-3.73,.04,1.54,{name:'Bật hoặc tắt bộ đệm',click:()=>d.set('cache',1-p.cache)})
 tier(d,0,0,0,2.66,.58,1.41,p.cache?steel:green,memo)
 each(6,j=>d.box(-1.04+.414*j,.64,0,.29,.15,.83,ttl>j*5?gold:navy,memo))
 chip(d,0,.30,.9,p.cache?'Đệm tắt':'TTL '+ttl+' s',.52,navy,white,memo)
 slider(d,1.66,1.59,5.87,'Chờ '+p.wait+' s',1,60,p.wait,'wait')
 d.hint('Chạm bộ đệm để bật/tắt. Kéo nút vàng để đổi thời gian.')
}
models[15]=(d,p,k,f)=>{
 d.base();d.view(-6,42,.41,13.65)
 const {lost,received,phase,step,ack}=f.state
 laptop(d,-4.73,-1.38,'Gửi',.91)
 server(d,4.72,-1.47,'Nhận',.80)
 signal(d,[-3.45,.29,-1.81],[3.44,.29,-1.81],phase===3,mint)
 chip(d,0,1.4,-1.93,'ACK '+ack,.53,green)
 if(phase===3)mail(d,-2.54,.79,-1.82,.88,{},mint)
 each(3,i=>{
 const z=-.64+i*1.25,lit=i===step
 tier(d,0,.01,z,7.13,.22,.77,lit?blue:steel)
 signal(d,[-3.36,.27,z],[3.34,.27,z],lit)
 const choose=()=>d.set('drop',[2,0,3][i])
 chip(d,-4.64,.27,z+.12,(i*100)+'–'+(i*100+99),.45,navy,white,d.group(0,0,0,{name:'Làm mất đoạn '+(i+1),click:choose}))
 chip(d,4.69,.27,z+.12,received[i]?'Đã tới':lost===i&&(step>i||step===i&&phase!==1)?'Mất':'Chờ',.46,received[i]?green:navy)
 const x=received[i]?3.15:!lit?-3.18:phase===1?-1.7:phase===5?1.55:0
 mail(d,x,.72,z,.78,{id:'tcp'+i,name:'Đổi đoạn bị mất',click:choose,drop:(_x,_y,z)=>d.set('drop',[2,0,3][clamp(Math.round((z+.64)/1.25),0,2)])},received[i]?mint:gold)
 })
 const gate=d.group(0,.23,lost===-1?2.78:-.28+lost*1.25,{name:'Kéo cổng đỏ sang đường truyền khác',click:()=>d.set('drop',lost===-1?0:1),drop:(x,y,z)=>d.set('drop',z>2.41?1:[2,0,3][clamp(Math.round((z+.64)/1.25),0,2)])})
 for(const j of [-1,1])d.cyl(.57*j,.5,0,.075,1.0,red,gate)
 d.box(0,1.0,0,1.41,.22,.19,lost<0?green:red,gate)
 d.box(0,.59,0,.32,.69,.20,lost<0?green:red,gate)
 d.ball(0,.6,.117,.134,gold,gate)
 each(3,i=>d.box(-.38+.38*i,1.0,.092,.15,.213,.03,ivory,gate).rotation.z=-.41)
 d.hint('Kéo cổng đỏ sang đoạn khác. Chạm cổng để bật/tắt mất gói.')
}
function bot(d,x,y,z,k=1,options={}){
 const g=d.group(x,y,z,options);g.scale.setScalar(k)
 const wing='#fbc049'
 for(let side of [-1,1]){
 d.box(side*.24,.13,.04,.33,.22,.53,navy,g)
 d.ball(side*.43,.52,0,.19,wing,g)
 d.box(side*.52,.93,0,.22,.35,.32,wing,g)
 }
 d.box(0,.47,0,.73,.57,.50,silver,g)
 d.box(0,.47,.249,.44,.23,.074,blue,g)
 d.ball(.05,.46,.297,.069,mint,g)
 d.box(0,1,0,1.05,.71,.73,white,g)
 d.box(0,1,.37,.90,.52,.12,navy,g)
 for(let side of [-1,1])d.box(side*.213,1.02,.447,.108,.25,.082,mint,g)
 d.cyl(0,1.46,0,.033,.31,steel,g)
 d.ball(0,1.63,0,.101,red,g)
 return g
}
function flag(d,x,y,z,c=red,options={}){
 const g=d.group(x,y,z,options)
 d.cyl(0,.068,0,.30,.13,navy,g);d.cyl(-.09,.69,0,.045,1.36,silver,g)
 d.ball(-.09,1.44,0,.084,gold,g)
 d.box(.17,1.06,0,.59,.54,.122,c,g)
 d.ball(.047,.692,0,.159,gold,g)
 return g
}
const idx=i=>'ABCDE'[i%5]+(1+Math.floor(i/5)),tile=i=>[-4.90+1.07*(i%5),1.06*(Math.floor(i/5)-2)]
function toCell(x,z){
 const c=Math.round((x+4.90)/1.07),r=2+Math.round(z/1.06)
 return c>=0&&r>=0&&c<5&&r<5?5*r+c:-1
}
function board(d,p,s,agent=false){
 d.base();d.view(-5,49,.15,13.6)
 const {start,here,goal,seen=[],open=[],trail=[],status=[],tested} = s
 const wall=i=>!!(p.walls&(1<<i))
 const dir=['Phải','Xuống','Trái','Lên'],vec=[1,5,-1,-5]
 const place=q=>{if(q>=0&&q!==start&&!wall(q))d.set('goal',q)}
 const toggle=q=>{if(q>=0&&q!==start&&q!==goal)d.set('walls',p.walls^(1<<q))}
 const choose=(q)=>{if(vec.includes(q-start))d.set('move',vec.indexOf(q-start))}
 tier(d,-2.76,.01,0,5.50,.10,5.47,navy)
 each(25,i=>{
 const [x,z]=tile(i)
 const closed=seen.includes(i),active=here===i,pending=open.includes(i),matched=trail.includes(i)
 const opt=i!==start&&i!==goal&&!wall(i)?{name:(p.mode?'Đặt đích tại ':'Chặn ')+idx(i),click:()=>p.mode?place(i):toggle(i)}:{}
 const cell=d.group(x,.11,z,opt)
 const color=active||tested===i?gold:matched?mint:closed?'#87c7b5':pending?'#fdd08b':ivory
 tier(d,0,0,0,1.022,.17,1.008,wall(i)?steel:color,cell)
 if(wall(i)){
 const cube=d.group(x,.28,z,{name:'Bỏ chặn '+idx(i),click:()=>toggle(i),drop:(x,y,z)=>{
 const q=toCell(x,z)
 if(q>=0&&q!==start&&q!==goal&&!wall(q))d.set('walls',(p.walls^(1<<i))|(1<<q))
 else if(q<0)toggle(i)
 }})
 d.box(0,.34,0,.95,.65,.91,steel,cube)
 d.box(0,.71,0,.98,.12,.95,navy,cube)
 for(const side of [-1,1]){
 d.line([-.28,.78,-.25*side],[.28,.78,.25*side],.049,silver,cube)
 d.box(side*.31,.33,.45,.07,.52,.07,silver,cube)
 }
 }
 if(i===goal&&!active)flag(d,x,.29,z,red,{name:'Đổi vị trí đích '+idx(goal),click:()=>{
  for(let offset=1;offset<25;offset++){
   const next=(goal+offset)%25
   if(next!==start&&!wall(next))return place(next)
  }
 },drop:(x,y,z)=>place(toCell(x,z))})
 if(agent&&i!==start&&status[i]!=null)chip(d,x,status[i]?.37:1.15,z,status[i]?['→','↓','←','↑'][vec.indexOf(i-start)]:'×',.45,status[i]?green:red)
 if(closed&&!active&&!matched&&!agent&&i!==start)for(const side of [-1,1])d.box(side*.13,.314,side*.11,.154,.071,.3,green,cell).rotation.y=.40
 if(i===start&&!active)chip(d,x,.42,z,'S',.46,green)
 if(!agent&&i!==goal&&!active&&pending&&!closed&&trail.length===0)d.cyl(0,.23,0,.17,.09,amber,cell)
 })
 trail.slice(1).forEach((v,j)=>{
 const [x,z]=tile(v),[xx,zz]=tile(trail[j])
 d.line([x,.35,z],[xx,.35,zz],.079,green);d.ball(x,.36,z,.129,green)
 })
 const [x,z]=tile(here)
 bot(d,x,.30,z,.69,{id:'bot',name:agent?'Kéo robot một ô':'Ô đang xét '+idx(here),...(agent?{click:()=>d.set('move',(p.move+1)%4),drop:(x,y,z)=>choose(toCell(x,z))}:{})})
 each(5,j=>{
 chip(d,tile(j)[0],.09,2.91,'ABCDE'[j],.38,navy)
 chip(d,.010,.21,tile(j*5)[1],j+1,.38,navy)
 })
 tier(d,2.91,0,0,4.74,.21,5.33,steel)
 d.box(2.91,.22,0,4.56,.11,5.16,navy)
 if(agent){
 chip(d,2.91,.84,-2.17,'Từ C3 · '+dir[p.move],.54)
 each(4,j=>{
 const q=start+vec[j],z=-1.19+j*.87
 const row=d.group(2.91,.26,z,{name:'Thử hướng '+dir[j],click:()=>choose(q)})
 tier(d,0,0,0,4.13,.25,.79,j===p.move?gold:steel,row)
 chip(d,-1.14,.32,.07,dir[j],.45,navy,white,row)
 chip(d,.83,.32,.07,status[q]===undefined?'…':status[q]?'✓ '+idx(q):'Chặn',.45,status[q]===false?red:green,white,row)
 })
 chip(d,2.91,.36,2.11,'Chạm ô để sửa tường',.456)
 }else{
 const found=trail.length>1,astar=s.which==='astar',dfs=s.which==='dfs'
 chip(d,2.9,.81,-2.18,found?'Đường tới đích':s.estimate?'Manhattan · h':astar?'A* · Điểm f':dfs?'Ngăn xếp':'Hàng đợi',.52)
 const list=found?trail:s.list
 if(found){
 chip(d,2.91,.55,-1.11,idx(start)+' → '+idx(goal),.54,green)
 bot(d,2.92,.31,.38,1.04)
 chip(d,2.91,.53,1.92,(trail.length-1)+' bước',.60,green)
 }else if(s.estimate){
 const {dx,dy}=s.estimate
 chip(d,2.91,.55,-1.1,'Ngang · '+dx+' cột',.49,ice)
 chip(d,2.91,.55,-.12,'Dọc · '+dy+' hàng',.49,ice)
 chip(d,2.91,.55,.92,'h = '+dx+' + '+dy+' = '+s.h,.55,green)
 chip(d,2.91,.52,2.14,idx(start)+' → '+idx(goal),.46,navy)
 }else{
 const dist=v=>Math.abs(v%5-goal%5)+Math.abs(Math.floor(v/5)-Math.floor(goal/5))
 const y=astar?-.57:-1.23
 if(astar)chip(d,2.91,.65,-1.30,idx(here)+' · '+s.cost[here]+' + '+s.h+' = '+s.score,.46,green)
 each(astar?3:4,j=>{
 const v=list[j],z=y+j*.80
 tier(d,2.90,.26,z,4.1,.24,.71,v==null?'#4a6672':j===0?gold:ice)
 if(v!=null){
 chip(d,1.64,.62,z+.13,idx(v),.43)
 chip(d,3.55,.62,z+.13,astar?'f = '+(s.cost[v]+dist(v)):s.cost[v]+' bước',.43)
 }
 })
 chip(d,2.91,.52,2.14,'Đích '+idx(goal)+' · '+list.length+' ô',.46,navy)
 }
 }
}
models[21]=(d,p,k,f)=>{board(d,p,f.state,true);d.hint('Kéo robot một ô để chọn hướng. Chạm ô để đặt hoặc dỡ tường.')}
for(const id of [22,23,24])models[id]=(d,p,k,f)=>{
 board(d,p,f.state)
 d.hint('Kéo cờ để dời đích. Chạm ô hoặc kéo khối để sửa mê cung.')
}
function pawn3(d,x,y,z,color){
 d.cyl(x,y+.091,z,.50,.17,navy)
 d.cyl(x,y+.21,z,.44,.15,color)
 d.cyl(x,y+.32,z,.35,.13,color)
 d.cyl(x,y+.58,z,.22,.53,color)
 d.cyl(x,y+.81,z,.36,.114,ivory)
 d.ball(x,y+1.16,z,.39,color)
}
models[25]=(d,p,k,f)=>{
 d.base();d.view(-4,37,.55,13.36)
 const {leaves,m,best}=f.state
 const root=[0,.75,-1.94],cx=[-2.72,2.72],color=[blue,red]
 pawn3(d,0,.06,-1.94,color[0])
 chip(d,0,2.16,-1.94,'MAX · '+(k>=3?best:'?'),.58)
 each(2,j=>{
 const chosen=k>=3&&m[j]===best
 signal(d,root,[cx[j],.55,-.31],chosen,mint)
 pawn3(d,cx[j],.06,-.31,color[1])
 chip(d,cx[j],2.15,-.31,'MIN · '+(k>j?m[j]:'?'),.52,chosen?green:navy)
 each(2,i=>{
 const q=j*2+i,x=-4.32+q*2.88,z=1.86,v=leaves[q],h=.32+.158*v,keep=k>j&&v===m[j],select=keep&&(k<4||chosen)
 signal(d,[cx[j],.21,-.31],[x,.14,z],select,mint)
 const key=j?'b':'a'
 const item=d.group(x,h,z,i?{}:{name:'Kéo lên hoặc xuống để đổi lá '+key,plane:'xy',click:()=>d.set(key,(v+1)%10,true),drop:(_x,y)=>d.set(key,Math.round((y-.32)/.158),true)})
 d.cyl(0,-h/2,0,.64,h,i?steel:gold,item)
 d.cyl(0,0,0,.71,.16,select?green:navy,item)
 chip(d,0,.16,.12,(keep?'✓ ':'')+v,.55,select?green:navy,white,item)
 chip(d,x,.10,2.81,i?'Cố định':key,.45)
 })
 })
 d.hint('Kéo hai cột vàng lên hoặc xuống để đổi điểm của lá.')
}
models[40]=(d,p,k,f)=>{
 d.base();d.view(-3,50,.18,13.4)
 const {edges,dist,closed,v,edge,path}=f.state,N='ABCD'
 const coords=[[-4.75,-.31],[-.49,-2.02],[-.49,1.18],[4.72,-.31]]
 edges.forEach(([a,b,w],i)=>{
 const [x,z]=coords[a],[x2,z2]=coords[b],route=path.some((u,j)=>j&&(a===u&&b===path[j-1]||b===u&&a===path[j-1]))
 signal(d,[x,.22,z],[x2,.22,z2],edge===i||route,route?mint:gold)
 const px=(x+x2)*.5,pz=(z+z2)*.5
 const key=i===2?'bc':i===3?'bd':null
 const y=.35+.11*w
 const cost=d.group(px+(i===2?.08:0),y,pz,key?{name:'Giá '+N[a]+'–'+N[b],plane:'xy',click:()=>d.set(key,w%9+1),drop:(_,ny)=>d.set(key,Math.round((ny-.35)/.11))}:{})
 d.cyl(0,-y*.5,0,.258,y,key?amber:steel,cost)
 d.cyl(0,0,0,.34,.14,key?gold:navy,cost)
 chip(d,0,.11,.06,w,.43,key?amber:navy,white,cost)
 })
 coords.forEach(([x,z],q)=>router(d,x,z,N[q]+' · '+(isFinite(dist[q])?dist[q]:'∞'),q===v?gold:closed.includes(q)?green:blue,.87))
 chip(d,-3.71,.31,2.37,'Chi phí từ A',.47)
 chip(d,2.16,.31,2.37,path.length?path.map(i=>N[i]).join(' → '):'Chốt · '+(closed.map(q=>N[q]).join('  ')||'—'),.49,path.length?green:navy)
 d.hint('Kéo núm vàng B–C hoặc B–D lên xuống để đổi giá liên kết.')
}
models[41]=(d,p,k,f)=>{
 d.base();d.view(-3,30,1.28,13.6)
 const {i,threshold,history,phase}=f.state
 const xpos=q=>-4.95+q*.9
 const unit=.25
 tier(d,0,0,-.26,11.12,.24,3.13,navy)
 each(12,j=>{
 const x=xpos(j),v=history[j],h=v?unit*v:.06
 const g=d.group(x,.27,-.5,{name:'Mô phỏng vòng '+j,click:()=>d.jump(j)})
 d.box(0,h/2,0,.7,h,.77,v?j===p.loss?red:j===i?gold:blue:steel,g)
 if(v)chip(d,0,h+.35,.09,v,.43,j===i?green:navy,white,g)
 chip(d,0,.07,1.41,j,.40,navy,white,g)
 if(j===0||j===11)d.cyl(0,2,-.6,.053,4,steel,g)
 })
 const marker=d.group(0,.24+unit*threshold,-1.17,{name:'Đổi ngưỡng ban đầu',plane:'xy',click:cycleParameter(d,p,'limit',false),drop:(_,y)=>d.set('limit',Math.round((y-.24)/unit))})
 d.box(0,0,0,10.11,.09,.15,gold,marker)
 chip(d,3.58,3.5-.24-unit*threshold,-.63,'Ngưỡng '+threshold,.43,navy,white,marker)
 const obj=flag(d,xpos(p.loss),.06,2.61,red,{name:'Đổi vòng sự cố',click:cycleParameter(d,p,'loss',false),drop:x=>d.set('loss',Math.round((x+4.95)/.9))})
 obj.scale.setScalar(.58)
 d.box(0,.055,2.57,10.25,.076,.33,navy)
 chip(d,-3.63,.26,2.53,'Vòng · '+i,.47)
 chip(d,-2.30,3.51,-1.69,phase,.53)
 d.hint('Kéo cờ ngang để chọn vòng sự cố, kéo vạch vàng để đổi ngưỡng.')
}
models[42]=(d,p,k,f)=>{
 d.base();d.view(-5,37,.54,13.47)
 const {v,opt,q,action}=f.state
 const final=f.line===4
 const choice=action==='Thử',finished=action==='Dừng'
 bot(d,-.65,.18,-.68,1.24,sceneStep(d,k===d.lastStep?0:k+1))
 chip(d,-.63,2.88,-.67,(final?'V* = ':'V = ')+F(final?opt:v),.52,green)
 signal(d,[-.65,.21,-.68],[-4.08,.21,-.68],finished||action==='Hòa',gold)
 signal(d,[-.65,.21,-.68],[2.08,.21,-.68],choice||action==='Hòa',gold)
 signal(d,[2.08,.21,-.68],[4.48,.21,-1.99],choice||action==='Hòa',mint)
 signal(d,[2.08,.21,-.68],[4.4,.21,.58],choice||action==='Hòa',red)
 d.line([4.4,.21,.58],[-.65,.21,.58],.064,red);d.line([-.65,.21,.58],[-.65,.21,-.68],.064,red)
 d.ball(2.08,.43,-.68,.32,choice?gold:ice)
 chip(d,1.79,1.32,-.68,'Thử'+(q==null?'':' · '+F(q)),.46,choice?green:navy)
 function coins(x,z,text,n,col){
 const g=d.group(x,0,z)
 d.cyl(0,.12,0,.65,.25,navy,g)
 each(n,j=>d.cyl(0,.32+j*.15,0,.46,.13,col,g))
 chip(d,0,.72+n*.15,0,text,.48,navy,white,g)
 }
 coins(-4.08,-.68,'Dừng · +4',4,gold)
 coins(4.48,-1.99,'+10',10,gold)
 coins(4.4,.58,'−1',1,red)
 chip(d,.96,.37,.67,'Quay lại S',.43,navy)
 slider(d,-2.81,1.87,4.4,'p = '+p.prob+'%',0,100,p.prob,'prob')
 slider(d,2.81,1.87,4.4,'γ = '+p.gamma+'%',0,99,p.gamma,'gamma',1,mint)
 d.hint('Kéo nút vàng để đổi p, nút xanh để đổi hệ số chiết khấu.')
}
function antenna(d,x,z,letter,channel,domain,active){
 const color=[steel,red,blue,green][channel],g=d.group(x,0,z)
 d.cyl(0,.12,0,.59,.23,navy,g)
 d.cyl(0,.26,0,.49,.13,active?gold:color,g)
 each(3,j=>{
 const a=Math.PI/6+j*2*Math.PI/3
 d.line([.36*Math.cos(a),.31,.36*Math.sin(a)],[0,1.4,0],.055,silver,g)
 })
 d.cyl(0,1.2,0,.075,1.20,navy,g)
 d.ball(0,1.82,0,.255,color,g)
 chip(d,0,2.34,0,letter+' · '+(channel||'?'),.48,channel?color:navy,white,g)
 chip(d,0,.33,.65,domain.length?'{'+domain.join(',')+'}':'∅',.43,domain.length?navy:red,white,g)
}
models[43]=(d,p,k,f)=>{
 d.base();d.view(-4,49,.72,13.55)
 const {edges,a,dom,v}=f.state
 const coords=[[-4.7,-2.02],[.6,-2.02],[.6,2.02],[-4.7,2.02]]
 edges.forEach(([u,w])=>{
 const [x,z]=coords[u],[x2,z2]=coords[w]
 signal(d,[x,.21,z],[x2,.21,z2],!!(a[w]&&a[u]),mint)
 })
 coords.forEach(([x,z],i)=>antenna(d,x,z,'ABCD'[i],a[i],dom[i],v===i))
 const link=d.group(-2.05,.40,-.01,{name:'Bật hoặc tắt cạnh A–C',click:()=>d.set('diag',1-p.diag)})
 d.cyl(0,.03,0,.42,.34,p.diag?steel:gold,link)
 chip(d,0,.64,0,p.diag?'Nối A–C':'Gỡ A–C',.47,navy,white,link)
 tier(d,3.63,0,0,3.76,.27,5.1,steel)
 chip(d,3.65,.85,-2.0,'Miền kênh',.51)
 each(3,i=>{
 const z=-1.02+.81*i
 d.box(3.66,.38,z,3.34,.16,.70,navy)
 d.ball(2.45,.58,z,.215,i>=p.channels?steel:[red,blue,green][i])
 chip(d,3.94,.53,z,'Kênh '+(i+1),.43,i>=p.channels?'#58656e':navy)
 })
 const x=p.channels===2?2.65:4.62
 d.box(3.66,.38,1.64,3.28,.17,.72,navy)
 const h=d.group(x,.54,1.64,{name:'Kéo ngang để đổi số kênh',click:()=>d.set('channels',p.channels===2?3:2),drop:x=>d.set('channels',x<3.66?2:3)})
 d.cyl(0,0,0,.32,.34,gold,h)
 chip(d,2.65,.28,2.38,'2',.42)
 chip(d,4.62,.28,2.38,'3',.42)
 d.hint('Kéo nút vàng chọn 2 hoặc 3 kênh. Chạm A–C để bật/tắt cạnh.')
}
})();
