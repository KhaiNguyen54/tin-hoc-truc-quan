// Operating systems. Check the worked examples, boundary cases and conservation laws.
module.exports=({assert,last,near,lessons})=>{
 // A device completion makes P1 ready. It does not replace P2 on the CPU.
 function states(id,updates={}){
  const {params,sim}=lessons[id]
  const initial=Object.fromEntries(params.map(p=>[p.name,p.value]))
  return sim({...initial,...updates}).map(f=>f.state)
 }
 for(const solo of [0,1]){
  assert.deepEqual(last(6,{solo}).c,[1])
  near(last(6,{solo}).utilization,solo?50:100)
  const trace=states(6,{solo}),wait=trace.findLastIndex(s=>s.w.includes(1))
  assert.ok(wait>0)
  assert.deepEqual(trace[wait].c,solo?[]:[2])
  assert.deepEqual(trace[wait+1].q,[1])
  assert.deepEqual(trace[wait+1].c,solo?[]:[2])
 }
 near(last(7).wait,3.5)
 assert.deepEqual(last(7).segments.map(s=>[s.id,s.start,s.len]),[[1,0,2],[2,2,2],[1,4,2],[2,6,1],[1,7,1]])
 for(let q=1;q<=5;q++){
  const {segments,time,left}=last(7,{q})
  near(time,8)
  assert.deepEqual(left.slice(1),[0,0])
  near(segments.length,Math.ceil(5/q)+Math.ceil(3/q))
  assert.ok(segments.every(s=>s.len>0&&s.len<=q))
 }
 // Of the 20 distinct legal interleavings, only two complete both increments unprotected.
 const schedules=new Set()
 let lost=0
 for(let order=0;order<20;order++){
  const {sched,value}=last(8,{order})
  schedules.add(sched)
  if(value===1)lost++
  near(value,['111222','222111'].includes(sched)?2:1)
  const locked=last(8,{order,lock:1})
  near(locked.value,2)
  near(locked.owner,0)
 }
 near(schedules.size,20)
 near(lost,18)
 const cycle=last(9),clear=last(9,{same:1})
 assert.ok(cycle.dead&&!clear.dead)
 assert.deepEqual([cycle.a,cycle.b,cycle.w1,cycle.w2],[1,2,2,1])
 assert.deepEqual([clear.a,clear.b,clear.w1,clear.w2],[0,0,0,0])
 assert.deepEqual(last(10),{page:2,offset:3,pa:5123})
 for(const addr of [0,1023,1024,2047,2048,4095])for(const dest of [0,7]){
  const {page,offset,pa}=last(10,{addr,dest})
  near(page*1024+offset,addr)
  near(pa-dest*1024,offset)
  assert.ok(offset>=0&&offset<1024)
 }
 assert.deepEqual(last(38).finish,[10,5,3])
 assert.deepEqual(last(38).waits,[4,1,0])
 assert.deepEqual(last(38,{burst:3}).timeline.slice(0,3),[0,0,0]) // P1 wins the tie at t = 2.
 assert.deepEqual([0,1,2].map(algo=>last(39,{algo}).misses),[9,10,7])
 near(last(39,{size:4}).misses,10)
 for(let size=2;size<=5;size++){
  const opt=last(39,{algo:2,size}).misses
  for(const algo of [0,1])assert.ok(last(39,{algo,size}).misses>=opt)
 }

 // Process lifecycle, device overhead and communication.
 assert.deepEqual(states(403).map(s=>s.t),[0,1,3,7,8])
 assert.deepEqual(states(403,{deny:1}).map(s=>s.t),[0,1,3,4])
 near(last(403).total,8)
 near(last(403).bytes,4096)
 near(last(403,{deny:1}).total,4)
 near(last(403,{deny:1}).bytes,0)
 assert.deepEqual(last(404),{n:3,lag:2,cost:60})
 near(last(404,{t:6}).lag,0)
 near(last(404,{h:1}).cost,140)
 assert.deepEqual(last(405),{pio:128,dma:60,delta:68})
 near(last(405,{b:120}).delta,0)
 near(last(405,{b:64}).delta,-28)
 assert.deepEqual(states(406).map(s=>s.pc),[104,104,104,208,216,104])
 const sw=last(406)
 assert.deepEqual([sw.pc,sw.cost,sw.end],[104,12,216])
 near(last(406,{n:4}).end,224)
 near(last(406,{n:4}).pc,104)
 for(let r=1;r<=3;r++){
  const {count,total}=last(407,{r})
  near(total,2**r)
  near(count,1)
  const trace=states(407,{r})
  near(trace.at(-2).count,total) // exec preserves the PID count.
  near(trace.at(-3).count,total)
 }
 near(last(408).speed,2.5)
 near(last(408).t,40)
 for(let n=1;n<=8;n++){
  near(last(408,{n,p:0}).speed,1)
  near(last(408,{n,p:100}).speed,n)
 }
 assert.deepEqual(states(409).map(s=>s.used),[5,5,3,5])
 near(last(409).pending,1)
 near(last(409,{m:4}).pending,0)
 for(let cap=2;cap<=8;cap++)for(let m=1;m<=6;m++){
  const s=last(409,{cap,m})
  near(s.read,Math.min(m,cap))
  near(s.pending+s.used+s.read,8)
  assert.ok(s.used>=0&&s.used<=cap)
 }
 assert.deepEqual(last(410),{pipe:16,shared:10})
 assert.deepEqual(last(410,{n:1}),{pipe:4,shared:7})
 assert.deepEqual(last(410,{n:2}),{pipe:8,shared:8})

 // Compare identical release events in the introductory and in-depth scheduling lessons.
 for(let burst=3;burst<=8;burst++)for(const [id,policy] of [[411,2],[412,1]]){
  const intro=last(38,{burst,policy}),s=last(id,{burst})
  assert.deepEqual(s.timeline,intro.timeline)
  assert.deepEqual(s.waits,intro.waits)
  assert.deepEqual(s.response,s.waits)
 }
 near(last(411).avg,4)
 near(last(412).avg,10/3)
 assert.deepEqual(last(413).response,[0,6,4])
 assert.deepEqual(last(413,{preempt:1}).done,[7,10,3])
 assert.deepEqual(last(413,{preempt:1}).response,[0,6,0])
 assert.deepEqual(last(414).waits,[0,5,7])
 assert.deepEqual(last(414,{period:6}).done,[6,10,7])
 assert.deepEqual(last(415).done,[6,10,7])
 assert.deepEqual(last(415,{burst:3}).done,[3,7,4])
 assert.deepEqual(last(416).done,[10,7,3])
 near(last(416).avg,7/3)
 assert.deepEqual(last(416,{fixed:1}).done,[10,6,4])
 assert.deepEqual(last(427).done,[10,8,5])
 near(last(427).avg,10/3)
 near(last(427,{cost:1}).t,15)
 for(let burst=3;burst<=8;burst++)for(let q=1;q<=4;q++)for(const cost of [0,1]){
  const {timeline,t,switches,waits,response,done}=last(427,{burst,q,cost})
  const jobs=timeline.filter(v=>v>=0)
  near(switches,jobs.filter((v,i)=>i&&v!==jobs[i-1]).length)
  near(t,burst+4+cost*switches)
  near(timeline.length,t)
  for(const [i,b] of [burst,3,1].entries()){
   near(jobs.filter(v=>v===i).length,b)
   near(done[i],timeline.lastIndexOf(i)+1)
   near(waits[i],done[i]-i-b)
   near(response[i],timeline.indexOf(i)-i)
   assert.ok(waits[i]>=response[i]&&response[i]>=0)
  }
 }

 // Unix permission classes, two-stage translation, CPU quota and the complete read path.
 for(const [mode,rights] of ['640','755','600'].entries()){
  for(const [who,j] of [1,0,2].entries())for(const [op,bit] of [2,4,1].entries()){
   const s=last(423,{mode,who,op})
   assert.equal(s.ok,!!(Number(rights[j])&bit))
   near(s.selected,j)
  }
 }
 assert.deepEqual(last(424),{va:2053,gpa:3077,hpa:7173})
 near(last(424,{h:1}).gpa,3077)
 near(last(424,{h:1}).hpa,1029)
 assert.deepEqual(last(425),{run:20,idle:80})
 near(last(425,{q:160,n:1}).idle,0)
 near(last(425,{q:40,n:3}).run,40/3)
 assert.deepEqual(last(426).times,[4030,30])
 near(last(426).disk,1)
 assert.deepEqual(states(426).map(s=>s.times[s.r]),[10,10,4010,4030,10,30])
 assert.deepEqual(last(426,{evict:1}).times,[4030,4030])
 near(last(426,{evict:1}).disk,2)

 // Fixed seed vs deterministic proportional shares.
 assert.deepEqual(states(417).slice(1,-1).map(s=>s.draw),[0,1,7,4,5,2,0,6,6,9,3,5])
 assert.deepEqual(last(417).count,[4,8])
 assert.deepEqual(states(418)[10].pass,[210,210])
 assert.deepEqual(last(419).pass,[1.5,1.125])
 for(let tickets=1;tickets<=9;tickets++){
  for(const id of [418,419]){
   const s=states(id,{tickets})
   assert.deepEqual(s[10].count,[tickets,10-tickets])
   for(let i=1;i<=12;i++)assert.equal(s[i].i,+(s[i-1].count[0]*(10-tickets)>s[i-1].count[1]*tickets))
  }
 }
 near(last(420).u,34/35)
 near(last(420).miss,1)
 near(states(420)[7].miss,1)
 near(last(420,{c2:3}).miss,0)
 near(last(421).miss,0)
 near(last(421).checked,4)
 for(let c1=1;c1<=3;c1++)for(let c2=1;c2<=5;c2++){
  const s=last(421,{c1,c2})
  if(s.u<=1)near(s.miss,0)
  for(let j=0;j<=1;j++)near(s.timeline.filter(i=>i===j).length+s.left[j],j?2*c2:3*c1)
 }
 near(last(422).end,8)
 near(last(422,{lpt:1}).end,6)
 for(let n=4;n<=9;n++)for(let lpt=0;lpt<2;lpt++){
  const s=last(422,{long:n,lpt})
  near(s.load[0]+s.load[1],n+6)
  assert.ok(s.end>=s.bound)
 }
}
