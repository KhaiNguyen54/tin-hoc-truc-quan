// Answers and numerical checkpoints are independent of the displayed text.
module.exports=({assert,lessons,order,guides})=>{
 const cases=new Map([
  // Computer architecture and assembly
  [428,[1,s=>s.t===4 && s.bytes===32]],
  [1,[0,s=>s.sum===165]],
  [446,[2,s=>s.sum===19 && s.carry[4]===1]],
  [2,[1,s=>s.x3===2 && s.pc===0x10c]],
  [3,[2,s=>s.regs[0]===0 && s.regs[1]+s.regs[2]===5]],
  [4,[0,s=>s.mem[0x108]===1 && s.mem[0x109]===2]],
  [5,[1,s=>s.regs[5]===0 && s.pc===0x108]],
  // Operating systems
  [403,[0,s=>s.t===4 && s.bytes===0]],
  [6,[1,s=>s.busy===3 && s.time===6 && s.utilization===50]],
  [411,[2,s=>s.done.join(',')==='4,7,8' && (s.done[0]-4)+(s.done[1]-4)+(s.done[2]-3)===8]],
  [8,[1,s=>s.value===2 && s.sched==='111222']],
  [10,[0,s=>s.page===3 && s.offset===7 && s.pa===2055]],
  [405,[2,s=>s.pio===64 && s.dma===60 && s.delta===4]],
  [426,[1,s=>s.disk===2 && s.times[0]+s.times[1]===6060]],
  // Networking
  [11,[2,s=>s.bytes===158 && s.depth===3]],
  [336,[0,s=>Math.abs(s.total-11/3)<1e-8 && s.prop===3]],
  [13,[1,s=>s.same && s.aN===0 && s.bN===0 && s.mask===254]],
  [14,[0,s=>s.look===2 && s.ttl===30]],
  [345,[2,s=>s.a===251 && s.b===751 && s.msgs[2][1]==='ACK 751']],
  [325,[1,s=>s.time===70]],
  [354,[2,s=>s.ttfb===90 && Math.abs(s.total-350/3)<1e-8]],
  // Algorithm design
  [271,[1,s=>s.count===21 && s.n===6]],
  [16,[0,(s,f)=>s.i===2 && f.stats.includes('So sánh 3')]],
  [18,[2,s=>s.L===4 && s.R===3]],
  [17,[1,(s,f)=>s.writes===6 && s.comparisons===10 && f.stats.includes('Đổi chỗ 3')]],
  [49,[2,s=>s.comparisons===7 && s.sorted.join(',')==='1,2,3,4,5']],
  [19,[0,s=>s.chosen.join(',')==='A,C' && s.skip[0]==='B']],
  [20,[1,s=>s.dp[8]===2 && s.used.join(',')==='4,4']],
  // Artificial intelligence
  [21,[1,(s,f)=>s.start===12 && s.here===12 && f.msg.includes('bị chặn')]],
  [22,[2,s=>s.trail.join(',')==='20,15,10,5,0']],
  [24,[0,(s,f)=>s.start===20 && s.goal===4 && f.msg.includes('f = 8')]],
  [25,[2,s=>s.best===6 && s.choice==='Phải' && s.m.join(',')==='5,6']],
  [43,[1,s=>s.a.join(',')==='1,2,1,2' && s.edges.every(([a,b])=>s.a[a]!==s.a[b])]],
  [205,[0,s=>Math.abs(s.posterior-80/260)<1e-8]],
  [42,[2,s=>s.i===2 && Math.abs(s.v-6.3)<1e-8]],
  // Machine learning
  [26,[1,s=>s.bits===21 && s.w*s.areas[1]===950 && s.prices[1]===1100]],
  [27,[2,(_,f)=>f.stats.includes('L = 6,25')]],
  [28,[0,s=>s.i===2 && s.w===3.5 && s.states[1]===2]],
  [29,[1,s=>s.A===3 && s.B===2]],
  [30,[0,s=>s.b===3 && s.va[s.b]===29 && s.tr[5]===7]],
  [85,[2,s=>s.K===4 && s.j===0 && Math.abs(s.pred[0]-130/9)<1e-8]],
  [86,[1,s=>s.tp===3 && s.fp===1 && s.prec===.75 && s.tpr===1]],
  // Deep learning
  [31,[1,(_,f)=>f.stats.includes('z = 0')]],
  [32,[2,(_,f)=>f.stats.includes('a = 3')]],
  [33,[0,(_,f)=>f.stats.includes('h₁ = 3') && f.stats.includes('h₂ = 0') && f.stats.includes('ŷ = 3')]],
  [164,[1,s=>Math.abs(s.q[0]-.6)<1e-8 && Math.abs(s.g[0]+4/15)<1e-8]],
  [34,[2,(_,f)=>f.stats.includes('w = 1,3')]],
  [44,[0,s=>s.t===1 && Math.abs(s.next-4.5)<1e-6]],
  [35,[1,s=>s.S===3 && s.F.slice(0,3).every(v=>v===1)]],
 ])
 const starter=Object.values(guides).flatMap(g=>g.path.map(([id])=>id))
 for(const id of starter)assert.ok(cases.has(id),'Missing starter problem '+id)
 for(const id of order){
  const {review:r,params,sim}=lessons[id]
  if(!r&&!cases.has(id))continue
  assert.ok(r?.title&&r.question&&r.why&&r.limit&&r.inputs,'Incomplete exercise '+id)
  assert.ok(r.choices[r.answer]&&new Set(r.choices).size===3)
  for(const [key,v] of Object.entries(r.inputs)){
   const p=params.find(a=>a.name===key)
   assert.ok(p,'Unknown exercise input in '+id)
   if(p.hidden)assert.ok(['walls','goal'].includes(key)&&Number.isSafeInteger(v)&&v>=0)
   else if(p.pattern)assert.match(v,new RegExp(p.pattern))
   else if(p.options)assert.ok(p.options[v])
   else{
    const steps=(v-p.min)/(p.step||1)
    assert.ok(v>=p.min&&v<=p.max&&Math.abs(steps-Math.round(steps))<1e-6,'Invalid input '+id)
   }
  }
  const values=Object.fromEntries(params.map(p=>[p.name,r.inputs[p.name]??p.value]))
  const frame=sim(values)[r.step]
  assert.ok(frame,'Unknown exercise step '+id)
  if(!cases.has(id))continue // Additional workshop cases in workshops.cjs
  const [answer,check]=cases.get(id)
  assert.equal(answer,r.answer,'Wrong choice '+id)
  assert.ok(check(frame.state||frame,frame),'Inconsistent exercise simulation '+id)
 }
}
