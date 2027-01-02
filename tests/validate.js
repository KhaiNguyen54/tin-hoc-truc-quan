const fs=require('fs')
require('./filters.cjs')
require('../scripts/catalog.cjs').write(true)
// Check each hosted lesson module in isolation, as on a fresh deep link.
// The offline book below then runs all calculation and geometry fixtures.
const vm=require('node:vm')
const handwork=require('../src/handwork.json')
function checkWeb(){
 const html=fs.readFileSync('public/index.html','utf8')
 const script=html.match(/src="(assets\/book-[a-f0-9]+\.js)"/)[1]
 const main=fs.readFileSync('public/'+script,'utf8')
 const core=main.split('const storeKey=')[0]
   .replace(/const \$=id=>[\s\S]*?const subjects=/,'const subjects=')
 require('./startup.cjs')(core,main)
 const catalog=vm.runInNewContext(core+'\nlessons')
 const files=new Set(catalog.filter(Boolean).map(l=>l.pack))
 const worked=require('../src/worked.json'),trials=require('../src/trials.json')
 // The catalog is loaded even on the cover. Optional examples must arrive
 // with the associated lesson pack and be usable on a direct link.
 for(const [id,row] of [...Object.entries(worked),...Object.entries(trials),...Object.entries(handwork)]){
  if(!catalog[id]||main.includes(JSON.stringify(row)))throw Error('Misplaced lesson data '+id)
 }
 for(const file of files){
  const context=vm.createContext()
  vm.runInContext(core,context)
  vm.runInContext(fs.readFileSync('public/'+file,'utf8'),context)
  const loaded=vm.runInContext('({lessons,models,notebook,trialFor,sortIds,sortComparison})',context)
  if(loaded.sortIds.some(id=>catalog[id].pack===file)){
   const benchmark=loaded.sortComparison('2, 2, 1, 3, 4')
   if(benchmark.length!==19||benchmark.some(r=>r.sorted.join()!=='1,2,2,3,4'))
    throw Error('Incomplete sorting benchmark in '+file)
  }
  for(const [id,l] of catalog.entries())if(l?.pack===file){
   const lesson=loaded.lessons[id]
   if(l.title!==lesson.title||(l.alias||'')!==(lesson.alias||'')||!!l.flat!==!!lesson.flat||
      !lesson.sim||!loaded.models[id]||
      l.reading||l.review||l.worked||l.scenario||l.handwork||!lesson.reading?.trim()||!lesson.review?.solution)
    throw Error('Incomplete web module '+file+' for lesson '+id)
   if(JSON.stringify(lesson.handwork)!==JSON.stringify(handwork[id])||
      JSON.stringify(lesson.worked)!==JSON.stringify(worked[id])||
      JSON.stringify(lesson.scenario)!==JSON.stringify(trials[id]))
    throw Error('Lesson data mismatch '+id+' in '+file)
   const notes=loaded.notebook(id)
   if((worked[id]&&JSON.stringify([notes.formula,...notes.steps])!==JSON.stringify(worked[id]))||
      (trials[id]&&JSON.stringify(loaded.trialFor(id))!==JSON.stringify(trials[id])))
    throw Error('Cannot use example or trial '+id)
   const {params,sim,review}=lesson
   const values=Object.fromEntries(params.map(p=>[p.name,review.inputs[p.name]??p.value]))
   if(!sim(values)[review.step]||notes.steps.length!==3)
    throw Error('Cannot open exercise '+id+' directly in '+file)
  }
 }
}
checkWeb()
const build=fs.readFileSync('Mo-phong.html','utf8').split('<script>')[2].split('const storeKey=')[0]
const code=build.replace(/const \$=id=>[\s\S]*?const subjects=/,'const subjects=')
eval(code+`
const assert=require('node:assert/strict')
assert.equal(spokenMath('192.0.2.0/25'),'192 chấm 0 chấm 2 chấm 0 gạch chéo 25')
assert.equal(spokenMath('198.51.100.1:40001'),'198 chấm 51 chấm 100 chấm 1 cổng 40001')
assert.equal(spokenMath('A[0,1] = −0,003'),'A[0, 1] bằng âm 0 phẩy 0 0 3')
assert.equal(spokenMath('SACK [400,600)'),'SACK từ 400 đến trước 600')
assert.equal(spokenMath('k = ⌈7,65⌉ = 8'),'k bằng làm tròn lên của 7 phẩy 6 5, bằng 8')
assert.equal(spokenMath('1011₂'),'1 0 1 1 hệ hai')
assert.equal(spokenMath('2⁻¹⁴⁹'),'2 mũ âm 149')
assert.equal(spokenMath('1 − α = 0,85'),'1 trừ an pha bằng 0 phẩy 8 5')
assert.equal(spokenMath('A ∩ B = ∅'),'A giao B bằng tập rỗng')
assert.equal(spokenMath('P ∧ ¬Q ⇒ R'),'P và phủ định Q suy ra R')
assert.equal(spokenMath('η = 0,25'),'ê ta bằng 0 phẩy 2 5')
require('./expansion.cjs')({assert,lessons,order,courses,courseRoutes,guides,focusTerms,notebook,tracks,trackOf,parseTrack,lessonHash,trackHash,roomHash,readingsFor})
const ml=courses[5]
assert.equal(new Set(order).size,total,'Repeated lesson')
assert.deepEqual(ml,mlGroups.flatMap(group=>group[1]),'Missing lesson in build')
assert.equal(lessons.filter(Boolean).length,total,'Unlisted lesson')
for(const id of order)assert.ok(lessons[id].reading?.trim(),'Missing formula reading '+id)
assert.deepEqual(courses[6],dlGroups.flatMap(group=>group[1]),'Missing deep learning lesson')
assert.deepEqual(courses[4],aiGroups.flatMap(group=>group[1]),'Missing AI lesson')
assert.deepEqual(courses[3],algoGroups.flatMap(group=>group[1]),'Missing algorithm lesson')
const archIds=new Set(courses[0])
assert.deepEqual(courses[0],archGroups.flatMap(g=>g[1]))
assert.equal(archPath.length,7)
for(const [id] of archPath)assert.ok(archIds.has(id))
const osIds=new Set(courses[1])
assert.deepEqual(courses[1],osGroups.flatMap(g=>g[1]))
for(const [id] of osPath)assert.ok(osIds.has(id))
for(const id of [...archIds,...osIds]){
 const l=lessons[id], [key,v,hint]=l.trial,p=l.params.find(x=>x.name===key)
 assert.ok(hint&&p&&p.value!==v,'No alternate scenario '+id)
 assert.ok(p.options?p.options[v]:v>=p.min&&v<=p.max&&(v-p.min)%(p.step||1)===0,'Invalid scenario '+id)
 assert.ok(l.formula&&notebook(id).paragraphs.length>=2,'Missing theory '+id)
}
const netIds=new Set(courses[2])
assert.deepEqual(courses[2],netGroups.flatMap(g=>g[1]))
for(const [id] of netPath)assert.ok(netIds.has(id))
for(const id of netIds){
 const [key,v,hint]=trialFor(id),l=lessons[id],p=l.params.find(x=>x.name===key)
 assert.ok(hint&&p&&p.value!==v,'No alternate scenario '+id)
 assert.ok(p.options?p.options[v]:v>=p.min&&v<=p.max&&(v-p.min)%(p.step||1)===0,'Invalid scenario '+id)
 assert.ok(l.formula||l.worked?.[0])
}
assert.equal(courseRoutes.length,courses.length)
assert.equal(syllabi.length,courses.length)
for(const [at,ids] of courses.entries()){
 assert.equal(guides[at].projects.length,groupsByChapter[at].length)
 const stages=courseStages(at),intro=guides[at].path.map(([id])=>id)
 const [source,url,guide,examples]=syllabi[at]
 assert.ok(source && guide && url.startsWith('https://'))
 assert.ok(examples.length>=4 && new Set(examples).size===examples.length && examples.every(id=>ids.includes(id)),'Wrong syllabus link '+at)
 assert.equal(stages.length,4)
 assert.equal(courseRoutes[at].stages.at(-1)[0],groupsByChapter[at].length)
 assert.deepEqual(stages.flatMap(s=>s.ids),ids,'Incomplete study path '+at)
 assert.ok(stages.every(s=>s.ids.length&&s.title&&s.goal&&s.question&&s.answer))
 assert.ok(courseRoutes[at].needs.every(id=>order.includes(id)))
 assert.equal(new Set(intro).size,7)
 assert.ok(intro.every(id=>ids.includes(id)))
}
for(const id of order){
 const l=lessons[id],note=notebook(id)
 assert.equal(typeof models[id],'function','Model '+id)
 assert.ok(note.paragraphs.length>=2&&note.formula&&note.steps.length===3,'Study content '+id)
 const [key,value,reason,caption]=trialFor(id),p=l.params.find(a=>a.name===key)
 assert.ok(p&&reason&&p.value!==value,'Experiment '+id)
 if(p.hidden)assert.ok(caption&&key==='goal'&&value>=0&&value<25&&!(l.params.find(a=>a.name==='walls').value&(1<<value)),'Grid placement '+id)
 else if(p.options)assert.ok(p.options[value],'Option '+id)
 else if(p.pattern)assert.ok(new RegExp(p.pattern).test(value),'Example input '+id)
 else{
  const step=(value-p.min)/(p.step||1)
  assert.ok(value>=p.min&&value<=p.max&&Math.abs(step-Math.round(step))<1e-6,'Parameter bounds '+id)
 }
 const args=Object.fromEntries(l.params.map(a=>[a.name,a.value]))
 const sample=l.sim({...args}),alternate=l.sim({...args,[key]:value})
 assert.ok(firstTraceChange(l,sample,alternate)>=0,'Unchanged experiment '+id)
 assert.equal(firstTraceChange(l,sample,sample),-1)
 assert.ok(l.quiz[1][l.quiz[2]]&&l.quiz[3]&&l.params.length,'Interaction '+id)
}
function last(id,updates={}){
 const l=lessons[id],frame=l.sim({...Object.fromEntries(l.params.map(p=>[p.name,p.value])),...updates}).at(-1)
 return frame.state??frame
}
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+' differs from '+y)
for(const name of ['Memory','Storage','Sync','Core'])require('./os'+name+'.cjs')({assert,last,near,lessons})
for(const name of ['Link','Internet','Transport','Application'])require('./net'+name+'.cjs')({assert,last,near})
// Every row links to a real lesson with measurable results for the same workload.
for(const id of [...archIds,...osIds]){
 const v=Object.fromEntries(lessons[id].params.map(p=>[p.name,p.value]))
 const bench=archIds.has(id)?archComparison(id,v):osComparison(id,v)
 if(!bench)continue
 for(const [target,name,extra] of bench.items){
  assert.ok((archIds.has(id)?archIds:osIds).has(target))
  const [label,x,y]=bench.metric(last(target,{...bench.inputs,...extra}))
  assert.ok(label&&Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&y>=0,name)
 }
}
require('./architecture.cjs')({assert,near,last,lessons,archIds,archComparison})
require('./workshops.cjs')({assert,near,last,lessons})
for(const [id,item] of Object.entries(handwork)){
 assert.deepEqual(lessons[id].handwork,item)
 assert.ok(item.question.trim() && item.solution.trim(),'Missing hand exercise '+id)
}
for(const id of tracks.find(t=>t.slug==='toan').ids)
 assert.ok(lessons[id].handwork?.hint?.trim(),'Missing math hint '+id)
require('./practice.cjs')({assert,lessons,order,guides})
near(last(101).pred,6.5)
assert.deepEqual(last(102).q,[5,8])
near(last(103).mu,2)
near(last(104).a,1)
near(last(105).J,1.03125)
near(last(106).est,4)
near(last(107).prob.reduce((a,b)=>a+b),1)
near(last(108).prob,15/19)
last(109).u.forEach(u=>assert.ok(u>=0&&u<=1))
assert.equal(last(110).leaves.length,3)
assert.equal(new Set(last(111).order).size,8)
near(last(112).density,last(112).terms.reduce((a,b)=>a+b)/last(112).xs.length)
near(last(113).Y[0][1],4)
near(last(114).D[0][6],6)
last(115).W.forEach(row=>near(row.reduce((a,b)=>a+b),1))
assert.ok(last(116).prediction>4&&last(116).prediction<5)
near(last(117).table.at(-1).reduce((a,b)=>a+b),.101264)
near(Math.max(...last(118).table.at(-1)),.037632)
assert.ok(last(119).Lnew>=last(119).L)
assert.ok(last(120).P>0&&last(120).P<last(120).Pm)
assert.equal(last(121).n.reduce((a,b)=>a+b),8)
near(last(122).V[0],1.6125)
near(last(123).V[0],3.33)
near(last(124).th,-.1)
near(last(125).z,3.25/Math.sqrt(6.6875))
assert.deepEqual(last(126,{a:8,b:8}).E,[8,8,12,12])
near(last(127).X[0],1.8)
near(last(128).scores[0],1.662)
assert.deepEqual(last(129).rates,[.1,.5,.5,.5,.9])
assert.deepEqual(last(130).a,[0,.25,.5,.75,1])
assert.deepEqual(last(131).diff,[12,16,12])
for(let x=0;x<=3;x++)for(let z=0;z<=3;z++){
 const {u,v,y}=last(132,{x,z})
 near(1+u+v,y)
 near(u,2*x+x*z/2)
}
// Numerical fixtures for the small networks and invariants shared by architectures.
const totalOf=a=>a.reduce((s,v)=>s+v,0)
const probabilities=a=>{near(totalOf(a),1);assert.ok(a.every(v=>v>=0&&v<=1))}
near(last(35).S,9)
near(last(45).sum,8)
near(last(46).c,.644)
probabilities(last(47).a)
near(last(48).loss,1)
assert.deepEqual(last(133).Y,[16,24,16,24,36,24,16,24,16])
assert.deepEqual(last(134).Y,[4,7,5,8])
near(last(135).L2,10.5472)
near(last(136).a.at(-1).total,6582)
near(last(137).grad,4.5)
near(last(138).total,2848)
near(last(139).total,8*(9+16))
near(last(140).logits,64*64*3)
assert.deepEqual(last(141).kept,['A','C'])
near(last(142).T,17)
const rnnLoss=u=>.5*(last(143,{u}).h[3]-.5)**2
near(last(144).du,(rnnLoss(.80001)-rnnLoss(.79999))/.00002)
near(last(145).v,.116406323)
near(last(146).F[3],last(143).h[3])
probabilities(last(147).a)
assert.ok(last(148).newLoss<last(148).loss)
near(last(149).score,Math.cos(2))
for(const i of [150,151,152])last(i).A.forEach(probabilities)
last(152).A.forEach((row,i)=>row.slice(i+1).forEach(v=>near(v,0)))
near(last(153).loss,.83814718)
near(last(154).theta1,-.3616343485)
near(last(155).loss,-.5)
near(last(156).density,.0425947511)
near(last(157).x,1.1)
near(last(158).variance,1/9)
near(last(159).out[1],5/Math.sqrt(6)+2/3)
probabilities(last(160).alpha)
near(last(160).out,1.313913582)
near(last(161).loss,.169846020)
near(last(162).loss,(last(162).imageLoss+last(162).textLoss)/2)
near(last(163).dz,.5)
near(last(164).loss,Math.log(Math.E+2)-.8)
assert.ok(last(165).p>.5 && last(165,{pair:2}).p<.5)
near(last(166).q[6],1/64)
near(last(166,{init:1}).q[6],1)
near(last(167).y[0],last(167,{x:2}).y[0])
near(totalOf(last(168).y),0)
near(last(169).path[2],1.275)
near(last(169,{mode:1}).path[2],1.175)
near(last(170,{mode:1}).path[1],.5/Math.sqrt(.4))
near(last(171).path[1],1.08)
near(Math.hypot(...last(172).g),2)
assert.deepEqual(last(172,{x:0,y:0}).g,[0,0])
near(last(173).rates[8],.05)
assert.deepEqual(last(174).y,[3,1,-1,3])
near(last(175,{s:2}).kl,0)
probabilities(last(176).w)
near(last(177).w,1.52)
near(last(177,{dd:1}).w,.98)
near(last(178).J,2.4)
near(last(178,{a:-2}).J,-3.2)
probabilities(last(179).q)
assert.equal(last(179).j,1)
assert.equal(last(180).best.name,'BX')
assert.equal(last(180,{b:1}).best.name,'AX')
// AI. Exact results, reproducible short sample sequences and cross-method checks.
assert.equal(last(21).here,13)
assert.equal(last(22).score,8)
assert.equal(last(23).score,10)
assert.equal(last(24).score,last(22).score)
near(last(25).best,3)
near(last(42).opt,3.4/.46)
assert.deepEqual(last(43).a,[0,0,0,0])
near(last(181).cost.G,5)
assert.equal(last(182).branch.join(''),'SBFG')
assert.equal(last(183).path.length,5)
near(last(184).cost.G,8)
near(last(185).bound,5)
near(last(186).cost.G,8)
for(let ag=1;ag<=9;ag++){
 const optimum=Math.min(3+ag,5)
 near(last(181,{ag}).cost.G,optimum)
 near(last(186,{ag,w:1}).cost.G,optimum)
}
for(const id of [187,188,189])near(last(id).best,6)
assert.deepEqual(last(190).grades,[2,2,4,0])
near(last(191).g,1)
near(last(192).tau[0],4.3125)
near(last(193).undos,2)
near(last(194).undos,0)
assert.deepEqual(last(195).D,[[1,2],[2,3],[3,4]])
assert.deepEqual(last(196).pairs,[])
assert.equal(last(197).entails,false)
assert.equal(last(198).entails,true)
assert.equal(last(199).result,true)
assert.equal(last(200).result,true)
assert.equal(last(201).ok,true)
assert.equal(last(201,{right:2}).ok,false)
assert.equal(last(202).sat,true)
assert.equal(last(202,{mode:1}).sat,false)
near(last(203).answer,127.5/1.9)
assert.equal(last(204).value,false)
assert.equal(last(204,{kind:2,attr:1}).value,null)
near(last(205).posterior,2/3)
near(last(206).posterior,.1848/.4048)
near(last(207).q2,.0588/.2508)
near(last(208).posterior,.34696/.58646)
near(last(209).posterior,.2394/.2518)
near(last(210).estimate,.5)
near(last(211).estimate,1.88/3.68)
near(last(212).estimate,.6)
near(last(213).mean,2.5271304322)
assert.deepEqual(last(213).after,[2,2,2,3,3,3])
near(last(214).evsi,.78)
near(last(215).V[0],20/3)
near(last(215).V[1],25/3)
near(last(216).value,3.5)
for(let a=0;a<=9;a++)for(let b=0;b<=9;b++){
 const minimax=Math.max(Math.min(a,5),Math.min(b,9))
 for(const order of [0,1])near(last(217,{a,b,order}).root,minimax)
 near(last(220,{a,b}).root,minimax)
}
near(last(217).seen.length,3)
near(last(218).root,5.5)
assert.deepEqual(last(219).N,[2,6])
near(last(221).v,1.2)
assert.deepEqual(last(222).pairs,[1,0,2])
for(let site of [0,1])for(let hold of [0,1]){
 const p={site,hold}
 const steps=last(223,p).steps
 assert.equal(steps.length,hold?2-site:3+site)
 assert.deepEqual(last(224,p).steps,steps)
 assert.deepEqual(last(227,p).steps,steps)
}
assert.equal(last(225).ok,true)
assert.equal(last(225,{oven:1}).ok,false)
assert.deepEqual(last(226).costs,[2,3,5,5,8,6])
assert.deepEqual(last(228,{n:2}).V,[2,3.25,6.25])
probabilities(last(229).v)
near(last(229).v[2],.224/.464)
near(last(230).length,8+Math.sqrt(8))
for(let h=-1.5;h<=1.5;h+=.5)for(let step=1;step<=3;step+=.5){
 const {pts,parents}=last(230,{h,step})
 for(let j=1;j<pts.length;j++){
 const [x,y]=pts[parents[j]],dx=pts[j][0]-x,dy=pts[j][1]-y
 assert.ok(Math.hypot(dx,dy)<=step+1e-8)
 const t=Math.max(0,Math.min(1,((4-x)*dx+(h-y)*dy)/(dx*dx+dy*dy)))
 assert.ok(Math.hypot(x+dx*t-4,y+dy*t-h)>1.12)
 }
}
near(last(231).t,7)
for(let lead of [0,1])for(let bay of [2,3]){
 const {path}=last(231,{lead,bay})
 assert.equal(!!path,bay===3-lead)
 if(!path)continue
 const a=t=>lead?Math.max(0,5-t):Math.min(t,5)
 path.forEach((v,t)=>{
 assert.notEqual(v,a(t))
 if(t>0)assert.ok(v!==a(t-1)||path[t-1]!==a(t))
 })
}
// Exercise counts on the same input, including sorted, reversed and duplicate keys.
const algoIds=new Set(courses[3])
assert.equal(sortIds.length,19)
for(const id of algoIds){
 const l=lessons[id]
 assert.ok(l.formula||l.worked?.[0],'Algorithm formula '+id)
 assert.ok(l.complexity?.length===3&&l.complexity.every(s=>typeof s==='string'&&s.length),'Complexity '+id)
}
function checkSort(a,id){
 const {sorted,ids,comparisons,writes}=last(id,{a:a.join(', ')})
 const expected=a.slice().sort((x,y)=>x-y)
 assert.deepEqual(sorted,expected,'Sort '+id)
 assert.deepEqual(ids.slice().sort(),[0,1,2,3,4])
 assert.deepEqual(ids.map(i=>a[i]),expected)
 assert.ok(Number.isInteger(comparisons)&&comparisons>=0)
 assert.ok(Number.isInteger(writes)&&writes>=0)
 assert.equal(typeof lessons[id].stable,'boolean')
 if(lessons[id].stable)assert.deepEqual(ids,[0,1,2,3,4].sort((i,j)=>a[i]-a[j]||i-j),'Stability '+id)
}
function permutations(a,head=[]){
 if(!a.length){
  for(const id of sortIds)checkSort(head,id)
  return
 }
 for(const key of new Set(a)){
  const rest=a.slice();rest.splice(a.indexOf(key),1)
  permutations(rest,head.concat(key))
 }
}
permutations([1,2,3,4,5])
permutations([1,2,1,2,3])
for(const id of sortIds)checkSort([9,9,9,9,9],id)
checkSort([99,9,10,11,9],238)
assert.equal(last(17).writes,8)
assert.deepEqual([last(49).comparisons,last(49).writes],[8,24])
assert.deepEqual([last(50).comparisons,last(50).writes],[8,4])
assert.equal(last(289,{a:'1 2 3 4 5'}).comparisons,4)
assert.equal(last(290).writes,10)
assert.equal(last(291).comparisons,7)
;[[10,4],[7,8],[10,8],[9,11],[12,20],[0,5],[0,10],[2,13],[9,8],[13,4],[11,8],[7,8],[11,8]].forEach(([c,w],i)=>{
 const s=last(232+i)
 assert.deepEqual([s.comparisons,s.writes],[c,w])
})
near(last(245).dist[5],3)
near(last(245).ways[5],3)
assert.deepEqual(last(246).dis,[1,2,4,3,5,6])
assert.deepEqual(last(246).fin,[12,11,9,10,8,7])
assert.deepEqual(last(247).order,[0,1,3,2,4,5])
assert.equal(last(247,{loop:1}).cycle,true)
near(last(248).count,2)
near(last(248,{extra:1}).count,1)
assert.deepEqual(last(249).bridges,[3])
assert.deepEqual(last(249).cut.slice().sort(),[1,3])
assert.deepEqual(last(250).dist,[0,4,2,7,8])
assert.deepEqual(last(251).dist,[0,2,5,3,5])
assert.equal(last(251,{w:-5}).negative,true)
assert.equal(last(251,{w:-5,start:4}).negative,false)
near(last(252).D[0][3],6)
near(last(253).before,2)
near(last(253).after,1)
near(last(254).cost,13)
near(last(255).cost,13)
near(last(256).value,4)
near(last(256).cut,last(256).value)
assert.ok(last(256).usedReverse)
assert.deepEqual(last(257).owner,[1,0,2])
;[8,10,10,5,3,1,405,16,17,80,240,124,3].forEach((v,i)=>near(last(258+i).value,v))
near(last(258).naive,25)
near(last(258).calls,11)
near(last(270).peak,3)
for(let n=2;n<=8;n++)near(last(271,{n}).count,n*(n+1)/2)
for(let a=1;a<=3;a++)near(last(272,{a}).total,8+4*a+2*a*a+a**3)
for(let x=1;x<=9;x++){
 const {a,bounds}=last(273,{x})
 assert.deepEqual(bounds,[a.filter(v=>v<x).length,a.filter(v=>v<=x).length])
}
for(let x=2;x<=18;x++){
 const {a,found}=last(274,{x})
 assert.equal(found,a.some((v,i)=>a.slice(i+1).includes(x-v)))
}
for(let k=1;k<=7;k++){
 const {a,best}=last(275,{k})
 near(best,Math.max(...a.slice(k-1).map((v,i)=>totalOf(a.slice(i,i+k)))))
}
near(last(276).answer,11)
for(let k=1;k<=5;k++)near(last(277,{k}).result,[1,2,4,5,8][k-1])
for(let x=-5;x<=5;x++)for(let mode of [0,1]){
 const {a,best}=last(278,{x,mode})
 near(best,Math.max(...a.flatMap((v,i)=>a.slice(i).map((_,j)=>totalOf(a.slice(i,i+j+1))))))
}
near(last(279).count,4)
near(last(279,{a:'4 4 4 4 4'}).count,0)
for(let n=1;n<=5;n++){
 const trace=lessons[280].sim({n})
 near(trace.length,2**n)
 for(let j=1;j<trace.length;j++){
 const {at,v}=trace[j].state,old=trace[j-1].state.at
 assert.equal(at.filter((x,i)=>x!==old[i]).length,1)
 for(let i=0;i<v-1;i++)assert.ok(at[i]!==at[v-1]&&at[i]!==old[v-1])
 }
 assert.ok(trace.at(-1).state.at.every(x=>x===2))
}
for(let S=1;S<=16;S++){
 const sums=Array.from({length:16},(_,i)=>totalOf([2,3,4,6].filter((v,j)=>i&(1<<j))))
 assert.equal(last(281,{S}).ok,sums.includes(S))
}
for(let b=2;b<=12;b++){
 const values=Array.from({length:16},(_,i)=>{
 const selected=(v,j)=>i&(1<<j)
 return totalOf([2,3,4,5].filter(selected))<=b?totalOf([8,9,8,5].filter(selected)):0
 })
 near(last(282,{b}).best,Math.max(...values))
}
near(last(283).count,2)
near(last(283,{n:4,ban:1}).count,24)
for(let text=0;text<3;text++)for(let word=0;word<4;word++){
 const {T,P}=last(284,{text,word})
 for(const id of [284,285,286])near(last(id,{text,word}).answer,T.indexOf(P))
}
near(last(284).count,9)
near(last(285).count,7)
assert.deepEqual(last(287).hull,[0,1,3,5,4])
for(let a=1;a<=8;a++)for(let c=0;c<=7;c++){
 const {intervals,total}=last(288,{a,c})
 near(total,Array.from({length:8},(_,i)=>i).filter(i=>intervals.some(([l,r])=>i>=l&&i<r)).length)
}
// Run every lesson scene against a small headless drawing interface, including
// intermediate frames. Browser tests cover real meshes, raycasting and gestures.
const aiIds=new Set(courses[4])
for(const id of aiIds)assert.ok(lessons[id].formula||lessons[id].worked?.[0],'AI formula '+id)
let frames,actionCount=0
function checkGeometry(id,p,k,frame){
 if(lessons[id].flat){
  let seen=false
  models[id]({diagram(g,params,step){
   assert.equal(g,frame.state.visual)
   assert.equal(params,p)
   assert.equal(step,k)
   const description=diagramText(g)
   assert.ok(description.length>0,'Described diagram '+id)
   if(g.kind==='plot'||g.kind==='vectors'){
    assert.match(description[0],/^Trục ngang · .+/)
    assert.match(description[1],/^Trục dọc · .+/)
    if(g.shade)assert.match(description[2],/^Miền tô từ .+ đến .+/)
   }
   assert.ok(!/undefined|NaN|Infinity/.test(JSON.stringify(g)),'Invalid visual '+id)
   seen=true
  }},p,k,frame)
  assert.ok(seen,'Missing diagram '+id)
  return
 }
 const buttons=[]
 let action,edited
 let shapes=0,draggable=false,clickable=false
 function shape(...args){
  if(!args.flat().every(x=>typeof x!=='number'||Number.isFinite(x)))throw Error('bad geometry '+k)
  shapes++
  return {rotation:{},scale:{setScalar(){}}}
 }
 const scene={
  params:lessons[id].params,lastStep:frames.length-1,
  jump(i){
   // An edit may build a new trace with a different length before jumping.
   if(!Number.isInteger(i)||i<0||!edited&&i>=frames.length)throw Error('Invalid step '+i)
   action=i
  },
  set(key,value){
   const changes=typeof key==='object'?key:{[key]:value}
   for(const [field,v] of Object.entries(changes)){
    const a=lessons[id].params.find(a=>a.name===field)
    if(!a||v==null)throw Error('Missing input '+field)
    if(a.hidden)continue
    if(a.pattern?!(new RegExp(a.pattern).test(v)):a.options?!Number.isInteger(v)||!a.options[v]:
     !Number.isFinite(v)||v<a.min-1e-6||v>a.max+1e-6)throw Error('Invalid edit '+field+' '+v)
   }
   edited=true
  },
  box:shape,cyl:shape,ball:shape,line:shape,view:shape,base:shape,hint(){},
  tag(x,y,z,label,h){
   if(label==null||/NaN|undefined|Infinity/.test(label))throw Error('bad label '+label)
   return shape(x,y,z,h)
  },
  group(x,y,z,opts){
   if(typeof opts?.drop==='function'){
    draggable=true
    if(!opts.click)throw Error('Drag without keyboard action '+opts.name)
   }
   if(typeof opts?.click==='function'){
    clickable=true
    buttons.push(opts)
   }
   return shape(x,y,z)
  }
 }
 models[id].stand?.(scene)
 models[id](scene,p,k,frame)
 for(const {name,click} of buttons){
  action=null;edited=false
  click();actionCount++
  if(!name||!edited&&action===null)throw Error('Missing label or action '+name)
  if(/^(Xem|Đến) bước -?[0-9]+$/.test(name)&&Number(name.split(' ').at(-1))!==action)
   throw Error('Label '+name+' points to step '+action)
 }
 if(shapes<4||!clickable||(!k&&!draggable))throw Error('Incomplete 3D scene '+id+' at '+k)
}
let tot=0,sims=0,errors=[]
for(let i of order){
 const l=lessons[i], p=Object.fromEntries(l.params.map(p=>[p.name,p.value]))
 let opts=[{}]
 for(const a of l.params)if(!a.hidden){
 let vs=a.pattern?['1 1 1 1 1','5 4 3 2 1','1, 2, 3, 4, 5']:a.options?a.options.map((_,i)=>i):[a.min,a.max,a.value]
 opts=opts.flatMap(x=>vs.map(y=>({...x,[a.name]:y})))
 }
 for(const x of [p,l.review.inputs,...opts]){
 let pp={...p,...x}
 try{
 const f=frames=l.sim(pp)
 if(!f.length)throw Error('empty')
 for(let j=0;j<f.length;j++){
 let frame=f[j]
 checkGeometry(i,pp,j,frame)
 const listing=f[0].program?.lines||f[0].listing||l.code
 if(frame.svg!==undefined)throw Error('Unused 2D frame '+i)
 if(!frame.msg||!Number.isInteger(frame.line)||!frame.stats.length||frame.line>=listing.length||frame.line<0||/undefined|NaN|Infinity/.test(frame.msg+frame.stats))throw Error('bad data '+frame.msg+' '+frame.stats)
 if(frame.score instanceof Function&&!isFinite(frame.score(1,1)))throw Error('bad score')
 }
 tot+=f.length;sims++
 }catch(e){if(!errors.includes(i))console.log(i,pp,String(e));errors.push(i)}
 }
 console.log(i,number(i),l.title,l.code.length,l.detail.length)
}
console.log('object actions',actionCount)
console.log('tested',tot,sims,errors.length)
if(errors.length)process.exitCode=1
`)
