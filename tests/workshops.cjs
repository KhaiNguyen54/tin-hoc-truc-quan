// Independent numerical reference cases and edge conditions for the new labs.
module.exports=({lessons,assert,last,near})=>{
 const run=(id,v={})=>{
  const l=lessons[id]
  return l.sim({...Object.fromEntries(l.params.map(p=>[p.name,p.value])),...v})
 }
 const check=(id,expected,p={})=>{
  const state=last(id,p)
  for(const [key,value] of Object.entries(expected)){
   if(typeof value==='number')near(state[key],value)
   else assert.deepEqual(state[key],value,id+' · '+key)
  }
 }
 // Two boundaries and a normal case per applicability explanation.
 for(const [id,examples] of [
  [554,[[{easy:20,share:50},'− 72 = -14'],[{easy:80,share:20},'82 − 72 = 10'],[{easy:90,share:90},'− 72 = 14']]],
  [567,[[{alpha:.25},'7/9'],[{alpha:.10},'ít nhất 9 mẫu'],[{alpha:.05},'ít nhất 19 mẫu']]],
  [572,[[{factor:2,mask:0},'24/6'],[{factor:4,mask:1},'20/6'],[{factor:1,mask:0},'14/4']]]
 ]){
  const {scope,params}=lessons[id]
  assert.ok(scope.assume && scope.caution && scope.sources.every(([name,url])=>name && url.startsWith('https://')))
  for(const [inputs,needle] of examples){
   const p={...Object.fromEntries(params.map(x=>[x.name,x.value])),...inputs}
   const explanation=scope.compare(p,last(id,p))
   assert.ok(explanation.includes(needle) && !/undefined|NaN|Infinity/.test(explanation),explanation)
  }
 }
 // Check the exact frame opened from each optional pencil-and-paper case.
 const reviews=[
  [527,1,{rate:80,t:2}],
  [534,2,{reads:3,remain:0}],
  [536,0,{ack:0,blocks:[[100,300],[400,600]]}],
  [543,1,{copy:4,copies:7,cost:12}],
  [554,2,{a:66,b:72,adjA:62,adjB:52,effect:10}],
  [567,0,{rank:8,q:2,low:10,high:14}],
  [572,1,{rho:.25,l:1.5,u:5,out:10/3}]
 ]
 for(const [id,answer,expected] of reviews){
  const {review:r,params}=lessons[id]
  assert.equal(r.answer,answer)
  assert.equal(r.choices.length,3)
  assert.deepEqual(Object.keys(r.inputs).sort(),params.map(p=>p.name).sort())
  const state=run(id,r.inputs)[r.step].state
  for(const [key,value] of Object.entries(expected)){
   if(typeof value==='number')near(state[key],value)
   else assert.deepEqual(state[key],value)
  }
 }
 for(const m of [1,1.25,1.5,1.75])for(const positive of [0,1]){
  const value=(positive?6:-6)*m/2
  check(521,{value,stored:Math.floor(Math.log2(Math.abs(value)))+127},{m,positive})
 }
 check(522,{misses:5,cost:10})
 check(522,{misses:2,cost:6},{size:1,pen:3})
 check(523,{time:5,ram:5})
 check(523,{time:3,ram:0},{a:40,b:0})
 for(let cap=1;cap<=4;cap++)for(let tile=0;tile<3;tile++){
  const misses=cap>=4/2**tile?8:16
  check(524,{misses,read:misses*2},{cap,tile})
  const {order}=last(524,{cap,tile})
  assert.equal(new Set(order).size,16)
  assert.deepEqual(order.toSorted((a,b)=>a-b),Array.from({length:16},(_,i)=>i))
 }
 check(525,{ns:600,far:2})
 check(525,{ns:720,far:4},{cpu:1})
 check(525,{ns:480,far:0},{cpu:1,local:1})
 ;[1,1,2,1,4,1,2,1,8].forEach((rounds,stride)=>check(526,{rounds},{stride}))
 for(let bw=5;bw<=20;bw+=5)for(let intensity=1;intensity<=12;intensity++){
  check(527,{t:Math.max(2,160/intensity/bw)},{bw,intensity})
 }
 check(528,{a:6,b:6,part:'F'})
 check(528,{a:4,b:2,part:'D'},{own:1})
 check(528,{a:8,b:8,part:''},{n:8})
 for(let n=1;n<=6;n++){
  check(529,{done:1,wait:0},{n})
  check(529,{done:n,wait:0},{n,rt:1})
 }
 for(const late of [0,1])for(const blind of [0,1]){
  const sleep=!!blind&&!late
  check(530,{sleep,word:+!sleep,woken:late,owner:sleep?'—':'B'},{late,blind})
 }
 for(let size=33;size<=64;size++)for(let n=1;n<=8;n++){
  const slot=size<=48?48:64,cap=slot===64?4:5
  check(531,{slot,cap,pages:Math.ceil((n-1)/cap),pad:(n-1)*(slot-size)},{size,n})
 }
 for(const sym of [0,1])for(const closed of [0,1]){
  const life=run(532,{sym,closed})
  assert.equal(life[2].state.nlink,1-sym)
  assert.equal(life.findIndex(x=>x.state.released),closed?3-sym:4)
 }
 assert.equal(run(533)[2].state.file,7)
 check(533,{file:12,a:12,cache:12})
 check(533,{file:7,a:12,cache:7,copy:true},{priv:1})
 for(let n=1;n<=6;n++)for(const edge of [0,1]){
  check(534,{remain:6-n,notify:+(!edge&&n<6)},{n,edge})
  check(534,{remain:0,notify:0,reads:1+Math.ceil(6/n)},{n,edge,drain:1})
 }
 for(let mid=1280;mid<=1500;mid+=20)for(let end=1280;end<=1500;end+=20){
  check(535,{mtu:Math.min(mid,end),load:Math.min(mid,end)-60,ptb:+(mid<1500)+Number(end<mid)},{mid,end})
 }
 const sacks=run(536).map(f=>f.state)
 assert.deepEqual(sacks.map(s=>s.ack),[0,100,100,100,100,300,600])
 assert.deepEqual(sacks[4].blocks,[[200,300],[400,600]])
 assert.deepEqual(sacks[5].blocks,[[400,600]])
 check(536,{blocks:[],ack:600},{second:1,lost:1})
 const cubic=run(537)
 ;[25.2,32.8,35.6,36,36.4,39.2,46.8].forEach((w,i)=>near(cubic[i].state.w,w))
 check(538,{drop:true,percent:20,avg:4})
 check(538,{drop:false},{u:20})
 check(538,{drop:true,percent:100},{q:10,u:95})
 check(539,{cost:84,expires:60,misses:2})
 assert.deepEqual(run(539,{t:25}).map(f=>f.state.hit),[false,true,true,false])
 check(540,{load:[10,2,3],rho:2})
 check(540,{load:[10,5],rho:4/3},{paths:2})
 check(541,{rule:1})
 check(541,{rule:2},{broad:1})
 check(541,{rule:0},{broad:1,input:2})
 for(let n=1;n<=8;n++)for(let x=0;x<=9;x++){
  const a=[x,1,4,2,8,3,6,7].slice(0,n)
  check(542,{count:Math.ceil(3*n/2)-2,min:Math.min(...a),max:Math.max(...a)},{n,x})
 }
 for(let n=1;n<=8;n++){
  const cap=2**Math.ceil(Math.log2(n))
  check(543,{cap,cost:cap-1+n},{n})
  check(543,{cap:n,cost:n*(n+1)/2},{n,linear:1})
 }
 for(let key=1;key<=28;key++)for(const size of [0,1]){
  const l=last(544,{key,size})
  assert.equal(l.found,[5,12,19].includes(key))
  assert(l.probes<=4)
 }
 check(544,{probes:4,i:1,found:false},{key:26})
 for(let mode=0;mode<4;mode++){
  const {nodes}=last(545,{mode})
  check(545,{turns:[2,1,1,2][mode],height:2,root:20,order:[10,20,30]},{mode})
  assert(nodes.every(n=>n.bf===0))
  assert.equal(nodes[0].l,10);assert.equal(nodes[0].r,30)
  for(const f of run(545,{mode}))assert.deepEqual(f.state.order,f.state.order.toSorted((a,b)=>a-b))
 }
 const arr=[3,1,4,1,5,9,2,6],sum=a=>a.reduce((s,x)=>s+x,0)
 for(let at=1;at<=8;at++){
  check(546,{sum:sum(arr.slice(0,at))},{at})
  const changed=arr.map((v,i)=>v+2*(i===at-1))
  check(546,{tree:arr.map((_,i)=>sum(changed.slice(i+1-((i+1)&-(i+1)),i+1)))},{at,edit:1})
 }
 for(let x=0;x<=9;x++)[3+x,6+x,1+x,2].forEach((sum,span)=>check(547,{sum},{x,span}))
 check(547,{used:[0]},{span:1})
 for(let query=0;query<5;query++)for(const extra of [0,1]){
  const result=last(548,{query,extra})
  assert.equal(result.match,query===1||query===4||!!extra&&query===0)
  assert.equal(result.nodes.length,6)
 }
 // Independently compute the four possible S/T cuts.
 for(let sa=1;sa<=5;sa++)for(let bridge=0;bridge<=4;bridge++){
  const {edges,flow}=last(549,{sa,bridge})
  assert.equal(flow,Math.min(sa+1,2+bridge,sa+3,4))
  const balance=[0,0,0,0]
  for(const [u,v,f,c] of edges){
   assert(f>=0&&f<=c);balance[u]-=f;balance[v]+=f
  }
  assert.deepEqual(balance,[-flow,0,0,flow])
 }
 check(549,{flow:4,phases:2})
 for(const shape of [0,1,2])for(const order of [0,1]){
  const {opt,matching,used}=last(550,{shape,order})
  assert.equal(opt,[1,3,3][shape])
  assert(matching.length<=opt&&used.length>=opt&&used.length<=2*opt)
 }
 for(let mask=0;mask<64;mask++)for(let k=1;k<=6;k++){
  const cover=(~mask)&63
  const fits=cover.toString(2).split('1').length-1<=6-k
  const covers=Array.from({length:5},(_,i)=>!!(cover&(3<<i))).every(Boolean)
  check(551,{valid:fits&&covers},{mask,k})
 }
 for(let start=0;start<=6;start++) for(let a=0;a<=3;a++){
  check(552,{ok:start<=4&&a<=2,bad:+(start>2+a)+ +(a>2)+ +(start>5)},{start,a})
 }
 for(const cost of [1,3,4,7]){
  check(553,{best:5,door:null,via:false},{cost,backup:1})
  check(553,{best:Math.min(5,1+cost),via:cost<4},{cost})
 }
 check(554,{a:58,b:72,adjA:70,adjB:60,effect:10})
 check(554,{adjA:86,adjB:76,effect:10},{share:90})
 for(let easy=10;easy<=90;easy+=10)for(let share=10;share<=90;share+=10){
  const adjusted=(p,lo,hi)=>((100-p)*lo+p*hi)/100
  const adjA=adjusted(share,50,90),adjB=adjusted(share,40,80)
  check(554,{a:adjusted(easy,50,90),b:adjusted(80,40,80),adjA,adjB,effect:adjA-adjB},{easy,share})
 }
 check(555,{end:8,slack:[0,2]})
 check(555,{end:7,slack:[0,0]},{left:4,right:4})
 check(555,{end:10,slack:[6,0]},{left:1,right:7})
 check(556,{a:Math.log(8)*10/7,other:Math.log(8)*20/17,winner:'A'})
 check(556,{winner:'B'},{norm:1})
 check(557,{order:'BCAD'})
 check(557,{order:'ADCB'},{c:0,list:1})
 check(558,{precision:2/3,recall:1,faith:2/3,complete:1})
 check(558,{precision:.5,recall:.5,faith:1,complete:.5},{safe:1,top:2})
 check(559,{mae:1.5,mse:4.5,r2:.1})
 check(559,{mae:2.5,mse:16.5,r2:-2.3},{hat:16})
 check(560,{mu:4,z:Math.sqrt(13.5)})
 check(560,{mu:5.5,z:9/Math.sqrt(35)},{leak:1})
 check(561,{bias2:1,variance:4,mse:6})
 for(let center=3;center<=7;center++)for(let spread=0;spread<=3;spread++){
  const s=last(561,{center,spread})
  near(s.mse,s.losses.reduce((a,b)=>a+b)/4)
 }
 check(562,{precision:.5,recall:1/3,f1:.4})
 check(562,{precision:.75,recall:1,f1:6/7},{t:.5})
 check(562,{precision:0,recall:0,f1:0},{t:1})
 check(563,{brier:.15,ece:.25})
 check(563,{brier:.30,ece:.2},{miss:1})
 check(564,{mae:2.2,errors:[1,4,1,2,3]})
 check(564,{mae:3,errors:[3,3,1,5]},{h:2})
 check(565,{mean:3,lo:4/3,hi:14/3})
 for(const pick of [1,2,22,27]){
  const s=last(565,{pick})
  near(s.dist.reduce((x,y)=>x+y)/27,s.mean)
 }
 check(566,{rate:.5,gap:.25,tpr:[.75,.5]})
 check(566,{rate:2/3,gap:0,tpr:[1,1]},{t:6})
 check(567,{rank:7,q:1.5,low:8.5,high:11.5})
 check(567,{rank:9,q:null,low:null,high:null},{alpha:.1})
 for(let pct=5;pct<=50;pct+=5)for(let pred=4;pred<=14;pred++){
  const rank=Math.floor((9*(100-pct)+99)/100)
  const q=[.2,.4,.5,.8,1,1.2,1.5,2,null][rank-1]
  check(567,{rank,q,low:q===null?null:pred-q,high:q===null?null:pred+q},{pred,alpha:pct/100})
 }
 check(568,{product:[[0,5],[2,11]],Y:[[1,4],[3,10]]})
 check(568,{Y:[[1,-4],[3,-6]],i:0,j:1},{w:-2,cell:2})
 check(569,{est:24.08,err:.08,g:24})
 check(569,{est:0,err:24},{step:3})
 check(570,{size:3,vocab:5,words:[['ban'],['ba']]})
 check(570,{size:11,vocab:4,words:[['ba','n'],['ba']]},{freq:5,rounds:1})
 check(571,{layer:64,per:256,cache:1280,after:1536})
 check(571,{after:3072},{mode:1})
 check(571,{after:768},{mode:2})
 for(let factor=1;factor<=6;factor++)for(const mask of [0,1])
  check(572,{out:(1+3+4*factor+(mask?0:6*factor))/(2+factor*(2-mask))},{factor,mask})
 check(573,{s:.1,raw:[-3,0,5,140],q:[-3,0,5,127],mae:.3525})
 check(573,{q:[-5,1,11,127]},{bound:6.35})
 check(574,{pref:.6,loss:-Math.log(.6)})
 check(574,{pref:.5,loss:Math.log(2)},{prob:.5,beta:2})
 check(575,{history:[4,2,3,1.5,.75],h:.75,direct:.75})
 for(let a=0;a<=10;a++)for(let pulse=0;pulse<=4;pulse++){
  const s=last(575,{a:a/10,pulse})
  near(s.h,s.direct)
 }
 check(576,{u:2,v:.8,pred:3.2,loss:.02})
 check(576,{u:1.9,v:.8,pred:3.04,loss:.0008},{unfreeze:1})
}
