// Distinct spellings such as 5/5, 6/6 and 100% must not yield two valid options.
// Keep units, identifiers, tuples and other non-scalar answers as text.
function answerKey(s){
 const value=s.replace('−','-').replace(',','.').replace(/ (?=\d{3}\b)/g,'')
 const match=value.match(/^([+-]?\d+(?:\.\d+)?)(?:\/(\d+)|(%))?$/)
 if(!match||Number(match[2])===0)return s
 return +match[1]/(match[3]?100:+(match[2]||1))
}

// Answers and numerical checkpoints are independent of the displayed text.
module.exports=({assert,lessons,order,guides})=>{
 assert.equal(answerKey('5/5'),answerKey('6/6'))
 assert.equal(answerKey('1/4'),answerKey('25%'))
 assert.equal(answerKey('−0,5'),answerKey('-1/2'))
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
 const extended=require('./fixtures/answers-extended.json')
 const references=require('./practice-answers.json')
 const prompts=new Set(),explanations=new Set(),titles=new Set()
 const aco=lessons[192].sim({len:9,rho:.5})
 assert.equal(lessons[192].review.solution[1][0],5)
 assert.deepEqual(aco[5].state.tau,[3.5,.5])
 assert.ok(aco[5].msg.includes('0,5×1 + 3 ≈ 3,5'),'Pheromone update uses previous quantity')
 let count=0
 // These traces separate calculation from its effect on the visible machine.
 const intermediate=new Map([
  [3,s=>s.pending.sum===5 && s.regs[0]===0 && s.count===0],
  [4,s=>s.pending.label==='01 02 00 00' && s.mem[0x108]===0 && s.count===0],
  [464,s=>s.pending.addr===66 && s.pending.len===2 && s.regs[6]===0 && !s.access],
  [24,s=>s.estimate.dx===4 && s.estimate.dy===4 && s.h===8 && !s.seen.length],
  [321,s=>s.routes.join()==='1' && s.count===0],
  [325,s=>s.processing && s.time===40],
  [358,s=>s.largest.join()==='9,3' && s.start===-1],
  [360,s=>s.stage==='bounds' && s.limit===64 && s.pa===null]
 ])
 const starter=Object.values(guides).flatMap(g=>g.path.map(([id])=>id))
 for(const id of starter)assert.ok(cases.has(id)||extended[id],'Missing starter problem '+id)
 for(const id of order){
  const {review:r,params,sim,quiz}=lessons[id]
  assert.ok(r?.title?.trim()&&r.question?.trim()&&r.inputs,'Incomplete exercise '+id)
  assert.ok(!prompts.has(r.question)&&r.question!==quiz[0],'Repeated exercise '+id)
  prompts.add(r.question)
  assert.ok(!titles.has(r.title),'Repeated exercise title '+id)
  titles.add(r.title)
  assert.ok(Number.isInteger(r.answer)&&r.choices[r.answer]&&r.choices.length===3&&
   new Set(r.choices.map(s=>s.trim()).filter(Boolean).map(answerKey)).size===3,'Options '+id)
  assert.ok(r.solution?.length>=3,'Missing solution '+id)
  assert.ok(params.some(p=>Object.hasOwn(r.inputs,p.name)&&p.value!==r.inputs[p.name]),'Same as default '+id)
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
  const trace=sim(values)
  let prev=-1,links=0
  for(const [step,explanation] of r.solution){
   assert.ok(explanation.trim().length>=15,'Missing explanation '+id)
   assert.ok(!explanations.has(explanation),'Repeated explanation '+id)
   explanations.add(explanation)
   assert.ok(Number.isInteger(step)&&step>prev&&trace[step],'Unknown or unordered checkpoint '+id+' / '+step)
   prev=step
   links++
  }
  assert.ok(links>=3&&r.solution.at(-1)[0]===r.step,'Last checkpoint '+id)
  count+=links
  if(intermediate.has(id))assert.ok(intermediate.get(id)(trace[r.solution[1][0]].state),'Intermediate state '+id)
  const frame=trace[r.step]
  if(extended[id]){
   assert.equal(r.choices[r.answer],extended[id],'Unexpected answer '+id)
   assert.equal(frame.state.result,extended[id],'Simulation evidence for '+id)
   assert.ok(frame.stats.includes(extended[id]))
   for(const [n,why] of r.solution)assert.equal(trace[n].msg,why,'Outdated explanation '+id+' / '+n)
  }else if(references[id]){
   const [expected,visible]=references[id]
   assert.equal(r.choices[r.answer],expected,'Unexpected answer '+id)
   assert.ok(visible&&[frame.msg,...frame.stats].join(' ').includes(visible),'Expected simulation evidence for '+id+' / '+visible)
  }else assert.ok(cases.has(id)||[527,534,536,543,554,567,572].includes(id),'Missing numerical reference '+id)
  if(!cases.has(id))continue // The seven advanced reference cases are in workshops.cjs.
  const [answer,check]=cases.get(id)
  assert.equal(answer,r.answer,'Wrong choice '+id)
  assert.ok(check(frame.state||frame,frame),'Inconsistent exercise simulation '+id)
 }
 for(const id of [...Object.keys(references),...Object.keys(extended)])assert.ok(lessons[id]?.review,'Unknown answer fixture '+id)
 console.log('practice',prompts.size,'lessons,',explanations.size,'explanations,',count,'linked steps')
}
