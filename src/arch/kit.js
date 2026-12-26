// This file runs in the private scope of an architecture lesson pack.
// Simulations are pure. Models read a snapshot and send edits to the same
// parameter store as the form, so stepping backwards never replays mutations.
const range=n=>Array.from({length:n},(_,i)=>i)
const fmt=(v,n=3)=>String(+v.toFixed(n)).replace('.',',')
const bits=(v,n)=>BigInt.asUintN(n,BigInt(v)).toString(2).padStart(n,'0')
const hex=(v,n=0)=>'0x'+(v>>>0).toString(16).toUpperCase().padStart(n,'0')
const sign=(v,n)=>v<<(32-n)>>(32-n)
const num=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:(max-min)/step<=512})
const opt=(name,label,...options)=>({name,label,options,value:0})
const frame=(line,msg,state,...stats)=>({line,msg,state,stats})
const quiz=(q,answers,correct,why)=>[q,answers.split('|'),correct,why]
const lines=s=>Array.isArray(s)?s:s.split('|')
function lab(id,title,alias,intro,steps,code,formula,theory,example,quiz,params,trial,sim,render){
 const detail=[...lines(theory),...lines(example).map((s,j)=>'Bước '+(j+1)+'. '+s)].join('\n')
 lessons[id]={title,alias,intro,steps:lines(steps),code:lines(code),formula,detail,quiz,params,trial,sim}
 models[id]=(d,p,k,f)=>render(board(d,p,k,params),p,k,f.state,f)
 return lessons[id]
}
const ink='#132e40',teal='#0a877f',slate='#42647a',steel='#82a2af',cream='#fff5d9',
 white='#f8fcff',gold='#ffc04c',copper='#c58a50',mint='#65e4bb',orange='#ff855a',
 blue='#6bbaef',purple='#baa1ff',red='#e7584b',colors=[blue,mint,gold,purple,orange]
const xx=(i,n,w=10.7)=>(i-(n-1)/2)*w/n
const between=(v,a,b)=>Math.max(a,Math.min(b,v))
function board(d,p,k,params){
 const {tag,box,group,line,cyl,ball,jump}=d
 const find=key=>params.find(a=>a.name===key)
 const edit=(key,v)=>d.set(key,v,true)
 function cycle(key){
  const param=find(key)
  return ()=>edit(key,param.options?(p[key]+1)%param.options.length:p[key]>=param.max?param.min:p[key]+param.step)
 }
 const go=i=>({name:'Xem bước '+i,click:()=>jump(i)})
 const flip=key=>({name:'Đổi '+find(key).label,click:cycle(key)})
 function label(x,y,z,s,h=.47,bg=ink,g,limit=10.8){
  const size=Math.min(h,limit/(.53*String(s).length+.52))
  tag(x,y,z,s,size,[ink,slate,teal].includes(bg)?white:ink,bg,g)
 }
 // Brass contacts and a dark socket keep the active die distinct from its label.
 function chip(x,z,w,name,value,c=blue,action={},height=.68){
  const g=group(x,0,z,action)
  box(0,.1,0,w+.06,.2,1.43,ink,g)
  for(const j of [-1,0,1])for(const side of [-1,1])
   box(j*w*.31,.14,side*.74,.14,.16,.24,copper,g)
  box(0,.19+height/2,0,w,height,1.29,c,g)
  box(0,.2+height,0,w-.14,.075,1.11,ink,g)
  label(0,height+.46,-.33,name,.46,ink,g,w-.04)
  label(0,height+.38,.43,value,.51,c===slate?cream:c,g,w-.04)
  return g
 }
 function tile(x,z,w,text,c=steel,action={},h=.46,depth=1.02){
  const g=group(x,0,z,action)
  box(0,.09,0,w,.18,depth,ink,g)
  box(0,.15+h/2,0,w-.055,h,depth-.055,c,g)
  label(0,h+.28,0,text,.49,c===slate?ink:c,g,w-.02)
  return g
 }
 function row(z,items,active=-1,action=j=>go(j+1),palette=()=>steel,w=10.7){
  const n=items.length
  items.forEach((s,j)=>tile(xx(j,n,w),z,w/n-.08,s,j===active?gold:palette(j),action(j),j===active?.7:.38))
 }
 function wire(points,on=true,c=gold,y=.12){
  for(let j=1;j<points.length;j++){
   const [x,z]=points[j-1],[a,b]=points[j]
   line([x,y,z],[a,y,b],on?.068:.04,on?c:steel)
  }
 }
 function pulse(x,z,text='',c=gold,y=.39,id='signal'){
  const g=group(x,y,z,{id})
  ball(0,0,0,.2,c,g)
  if(text!=='')label(0,.34,0,text,.42,c,g,2.3)
 }
 // A bank of independent, latching input switches. The highlighted position
 // and the high/low physical state are separate visual cues.
 function bank(z,value,n,key,active=-1,legend=i=>i,edge=0,width=10.6,center=0){
  for(const j of range(n)){
   const i=n-1-j,on=(value>>>i)&1,w=width/n,x=center+xx(j,n,width)
   const toggle=()=>edit(key,p[key]^(1<<i))
   const opts=typeof key==='function'?key(i):key?{name:'Đảo bit '+i,id:key+i,click:toggle,
    drop:(_,y,a)=>{if((a<z)!==!!on)toggle()}}:go(n-i)
   const g=group(x,0,z,opts)
   box(0,.12,0,w-.06,.24,1.41,i===active?gold:ink,g)
   box(0,.26,0,w*.6,.08,1.14,slate,g)
   const dz=on?-.22:.16
   box(0,.5,dz,w*.58,.49,.62,on?mint:steel,g)
   if(w>.55)label(0,.84,dz,on,.45,on?mint:cream,g,w)
   if(legend)label(0,.29,.84,legend(i+edge),.41,i===active?gold:ink,g,w)
  }
 }
 function rail(key=params[0].name){
  const param=find(key),v=p[key],min=param.min??0,max=param.max??param.options.length-1
  const start=-2.69,end=4.84,z=2.21,at=t=>start+(end-start)*(t-min)/(max-min)
  const g=group(-4.18,.02,z,flip(key))
  box(0,.18,0,2.58,.36,1.2,ink,g)
  label(0,.58,-.35,param.label,.42,ink,g,2.45)
  label(0,.5,.4,param.options?.[v]??fmt(v,5),.47,cream,g,2.5)
  line([start,.22,z],[end,.22,z],.085,ink)
  const count=Math.min(10,Math.round((max-min)/(param.step||1)))
  for(const i of range(count+1)){
   const t=min+i*(max-min)/count,x=at(t)
   box(x,.08,z,.055,.12,.59,steel)
   if(i===0||i===count)label(x,.15,z+.57,param.options?.[t]??fmt(t,4),.36,ink,undefined,1.64)
  }
  const knob=group(at(v),.34,z,{...flip(key),id:'dial',name:'Kéo để đổi '+param.label,
   drop:x=>edit(key,min+(max-min)*(x-start)/(end-start))})
  cyl(0,.05,0,.415,.39,gold,knob)
  cyl(0,.28,0,.24,.08,ink,knob)
  box(0,.34,0,.07,.06,.32,cream,knob)
 }
 function tip(text,key=params[0].name){
  rail(key)
  d.hint('Kéo núm vàng để đổi '+find(key).label.toLowerCase()+'. '+text)
 }
 d.base()
 d.view(-5,45,.8,13.45)
 return {d,box,cyl,ball,tag,group,line,label,chip,tile,row,bank,wire,pulse,rail,tip,go,flip,edit,cycle,jump}
}

// One line per operation for straight-line calculations. Iterative machines
// instead supply their own sequence of program counters.
function walk(state,messages,stats){
 return messages.map((m,k)=>frame(k,m,state,...stats(k)))
}
function rack(b,items,k,actions=[],z=-1.62){
 const n=items.length
 items.forEach(([name,value],i)=>{
  const x=xx(i,n)
  b.chip(x,z,10.7/n-.46,name,value,k===i?gold:colors[i%5],actions[i]||b.go(i))
  if(i)b.wire([[xx(i-1,n),z],[x,z]],i<=k)
 })
}
function stepsView(describe,hint='Chạm từng khối để trở lại phép tính tương ứng.'){
 return (b,p,k,s)=>{
  const [items,result,actions,rail]=describe(s,p,k,b)
  b.tip(hint,rail)
  rack(b,items,k,actions)
  b.wire([[0,-1.6],[0,.57]])
  b.tile(0,.56,8.2,result,k>=items.length-1?gold:cream,b.go(items.length),.55)
 }
}
