// Validate the actual immutable asset that GitHub Pages will publish. Only the
// trusted build is loaded by Node. Learner inputs go to the numeric interpreter.
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const read=name=>fs.readFileSync(name,'utf8')
const html=read('public/index.html')
const main=read('public/'+html.match(/src="(assets\/book-[a-f0-9]+\.js)"/)[1])
const path=main.match(/const labURL="(assets\/ai-lab-[a-f0-9]+\.js)"/)[1]
const src=read('public/'+path)
// A direct lab link may hint its own script. Other routes must never do so.
// Also catch a static <script>, <link> or an embedded copy in the core.
const preload=html.match(/<script id="preload">([\s\S]*?)<\/script>/)
assert.ok(!html.replace(preload[0],'').includes(path)&&!main.includes('function storyTrace('),'lab should be lazy')
for(const hash of ['','#bai-17','#bai-616','#phong-toan','#phong-ai','#phong-ai/avl']){
 const scripts=[]
 const document={head:{append:link=>scripts.push(link.href)},createElement:()=>({getContext:()=>null})}
 vm.runInNewContext(preload[1],{document,location:{hash},navigator:{},matchMedia:()=>({matches:true})})
 assert.equal(scripts.filter(url=>url===path).length,hash.startsWith('#phong-ai')?1:0,hash||'book')
}
assert.ok(read('Mo-phong.html').includes(src.replaceAll('</script','<\\/script')))
assert.doesNotMatch(src,/\beval\s*\(|new Function\s*\(/)
const api='demos,generate,modified,intent,execute,LabError,storySample,splitDraft,draftWarning,inspectRows,scenes,requestOf,programText,resultOf,graphSample,readPlan,planFor,suggestedPlan,traceCache,VM_LIMITS'
const mod=src.replace('return {enter,leave}', 'return {'+api+'}')
const {demos,generate,modified,intent,execute,LabError,storySample,splitDraft,draftWarning,inspectRows,scenes,requestOf,programText,resultOf,graphSample,readPlan,planFor,suggestedPlan,traceCache,VM_LIMITS}=
 vm.runInThisContext('(function(){let aiLab;function toast(){}\n'+mod+'\nreturn aiLab})()')
let frames=0,meshes=0,checks=0
function geometry(...args){
 for(const a of args.flat())if(typeof a==='number')assert.ok(Number.isFinite(a),'nonfinite geometry')
 meshes++
 return {}
}
const tools={base:geometry,view:geometry,group:geometry,line:geometry,cyl:geometry,box:geometry,ball:geometry,tag:geometry,hint:geometry}
function verify(r){
 assert.ok(r.frames.length>0&&r.frames.length<=VM_LIMITS.steps)
 assert.ok(r.intro&&r.rule&&r.cost&&r.note,r.title)
 for(const [i,f] of r.frames.entries()){
  assert.ok(r.code[f.line]&&f.msg&&f.state&&f.stats.length,r.id+' '+i)
  assert.ok(Array.isArray(inspectRows(r,i)))
  const was=meshes
  scenes[r.kind](tools,r,i,{positions:[]})
  assert.ok(meshes>was)
  frames++
 }
 assert.deepEqual(generate(requestOf(r)).frames,r.frames)
 return r
}
function run(id,inputs){checks++;return generate({id,inputs})}
function last(id,inputs){return run(id,inputs).frames.at(-1).state}
function printed(id,inputs){return resultOf(run(id,inputs))}
assert.ok(demos.size>=60)
for(const [id,s] of demos){
 assert.equal(intent(s.title)?.id,id)
 const r=verify(run(id))
 if(r.compare)assert.ok([...demos.values()].some(t=>t.compare===r.compare&&t.id!==id))
}
let seed=1709
const rand=n=>((seed=(1664525*seed+1013904223)>>>0)>>>8)%n
const range=n=>Array.from({length:n},(_,i)=>i)
for(const {id,fields,compare} of demos.values()){
 if(compare!=='sort'&&compare!=='search')continue
 const {min,max}=fields[0]
 for(const n of id==='bitonic'?[2,4,8,16]:range(max+1).slice(min)){
  for(const a of [range(n),range(n).reverse(),range(n).fill(2),...range(5).map(()=>range(n).map(()=>rand(13)-6))]){
   const sorted=a.slice().sort((a,b)=>a-b)
   if(compare==='sort'){
    const out=JSON.parse(printed(id,{a}))
    assert.deepEqual(out,sorted,id+' '+a)
   }else{
    const x=rand(2)?sorted[rand(n)]:rand(19)-10
    const found=+printed(id,{a:sorted,x})
    assert.ok(found===-1?!sorted.includes(x):sorted[found]===x,id+' '+a+' '+x)
   }
  }
 }
}
for(let i=0;i<75;i++){
 const n=rand(12)+1,a=range(n).map(()=>rand(19)-9),k=rand(n)+1
 const asc=[...new Set(a)].sort((u,v)=>u-v)
 for(const id of ['avl','bst']){
  const {nodes}=last(id,{a})
  assert.deepEqual(nodes.map(x=>x.key),asc)
  assert.equal(nodes.filter(x=>x.parent===null).length,1)
  for(const node of nodes){
   if(id==='avl')assert.ok(Math.abs(node.b)<=1)
   assert.equal(node.h,1+Math.max(0,...nodes.filter(x=>x.parent===node.key).map(x=>x.h)))
  }
 }
 assert.equal(+printed('fenwick',{a,k}),a.slice(0,k).reduce((x,y)=>x+y,0))
 assert.equal(+printed('sliding-window',{a,k}),Math.max(...range(n-k+1).map(i=>a.slice(i,i+k).reduce((x,y)=>x+y,0))))
 assert.equal(printed('second-smallest',{a}),String(asc[1]??'None'))
 assert.equal(printed('second-largest',{a}),String(asc.at(-2)??'None'))
 const addr=range(n).map(()=>rand(n)),seen=new Set()
 let v=0
 while(!seen.has(v)){seen.add(v);v=addr[v]}
 assert.equal(+printed('floyd-cycle',{a:addr}),v)
}
for(let n=2;n<=9;n++){
 for(let i=0;i<8;i++){
  const input={n,start:'A',end:String(n),edges:graphSample(n).replace(/\d+/g,()=>rand(21))}
  const {cost}=run('dijkstra',input).metrics
  assert.equal(run('spfa',input).metrics.cost,cost)
  const metrics=run('kruskal',input).metrics
  assert.deepEqual(run('boruvka',input).metrics,metrics)
  assert.deepEqual(run('prim',input).metrics,metrics)
  assert.equal(metrics.edges,n-1)
 }
}
for(let i=0;i<35;i++){
 const rows=range(6).map(()=>range(9).map(()=>'...#251.'[rand(8)]))
 rows[0][0]='S';rows[5][8]='G'
 const map=rows.map(r=>r.join('')).join('\n')
 assert.equal(run('astar',{map}).metrics.cost,run('dijkstra-grid',{map}).metrics.cost)
}
assert.equal(run('astar').metrics.cost,13)
assert.equal(run('bfs-grid').metrics.steps,11)
assert.equal(run('bfs-grid').metrics.cost,16)
assert.equal(run('dijkstra',{edges:'A B 1'}).metrics.cost,Infinity)
assert.deepEqual(run('prim',{edges:'A B 0, C D 2'}).metrics,{edges:2,cost:2})
for(const [id,value] of Object.entries({euclid:'6',factorial:'120',fib:'21',sieve:'[2, 3, 5, 7, 11, 13, 17, 19, 23]',
 rain:'8',majority:'2',josephus:'4',kadane:'6',knn:'A',lcs:'3',levenshtein:'2','next-permutation':'[1, 4, 2, 3, 5]'})){
 assert.equal(printed(id),value,id)
}
assert.deepEqual(last('adam',{penalty:0}).w,last('adamw',{penalty:0}).w)
assert.notDeepEqual(last('adam').w,last('adamw').w)
assert.deepEqual(last('gd',{steps:1,penalty:0}).w,[-1.75,.5])
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7)
close(last('adamw',{steps:1}).w[0],-3*.975+.25)
close(last('adam',{steps:1}).w[0],-3+.25)
for(const [q,id,other] of [
 ['So sánh A* và Dijkstra trên lưới','astar','dijkstra-grid'],
 ['AdamW khác Adam như thế nào?','adamw','adam'],
 ['gradient descent with momentum','momentum'],
 ['so sánh BST và AVL','bst','avl'],
 ['Pancake sort [6, 2, 8, 3, 5]','pancake'],
 ['Dijkstra 6 đỉnh từ B đến F','dijkstra'],
 ['phân cụm k-means k = 3','kmeans'],
 ['Rùa và thỏ','floyd-cycle'],
 ['Tìm phần tử nhỏ thứ hai trong [9,4,3,2,5,1]','second-smallest']
]){
 const req=intent(q)
 assert.equal(req?.id,id,q);if(other)assert.equal(req.compare,other)
 generate(req)
}
assert.equal(resultOf(generate(intent('LCS [1,3,4] và [3,2,4,5]'))),'2')
for(const q of ['Jump Point Search','binary tree','k-means++','stochastic gradient descent','bubble sort giảm dần','tự đề xuất thuật toán mới'])assert.equal(intent(q),null)
assert.throws(()=>run('binary',{a:[2,1]}),LabError)
assert.throws(()=>run('astar',{map:'..G\n..S\n..'}),LabError)
assert.throws(()=>run('knn',{k:2}),LabError)
assert.throws(()=>run('dijkstra',{edges:'A B -1'}),LabError)
assert.throws(()=>run('avl',{a:[[12]]}),LabError)
const program=source=>verify(generate({id:'python',source}))
for(const [src,value] of [
 ['print(sum(x**2 for x in [3, 4, 5, 8] if x % 2 != 0))','34'],
 ['print(1 << 35, ~2, 7 & 5, -3 >> 1, 1 ^ 2 | 4)','34359738368 -3 5 -2 7'],
 ['print(4 not in [3, 5], None is not None, True is True)','True False True'],
 ['a=[1,2,3,4]\na[:3]=a[:3][::-1]\nprint(a)','[3, 2, 1, 4]'],
 ['a = [0 for _ in range(5)]\nfor i,x in enumerate(a):\n    a[i] += i\nelse:\n    print(a)','[0, 1, 2, 3, 4]'],
 ['print([x*y for x,y in zip([1,3],[4,5])])','[4, 15]'],
 ['x = -2**2\nprint(x,2**3**2,7%-3,-7//3, 2 < 3 < 5)','-4 512 -2 -3 True'],
 ['d = [float("inf"), 3]\nd[0]=min(d[0],7)\nprint(d)','[7, 3]'],
 ['def fact(n):\n    if n == 0:\n        return 1\n    return n*fact(n-1)\nprint(fact(6))','720'],
 ['a=[[0]*3 for _ in range(3)]\na[1][2]=2\nprint(a)','[[0, 0, 0], [0, 0, 2], [0, 0, 0]]']
])assert.equal(resultOf(program(src)),value)
const a=program('a=[2,3]\na[0] += 40\nprint(a)')
assert.deepEqual(a.frames[0].state.vars.a,[2,3])
assert.equal(resultOf(generate(modified(a,{a:'[4, 5]'}))),'[44, 5]')
for(const s of ['import js','window.alert(1)','fetch("file")','a=[]\na.append(a)','print(10**1000)','print(1 << 1000000000)','print(1/0)','__import__("os")',
 'a = [5]*10000000','while True:\n    pass','def a(x):\n    return a(x)\na(1)','a=9999999999999999',
 'a=[]\nprint(a[0])','print(range(1000000))','print(1)\n'.repeat(115),'a=1'+'+'.repeat(300)]){
 assert.throws(()=>execute(s),LabError,s.slice(0,70))
}
const example=generate({id:'python',source:'a=[3, 1, 2]\nprint([1, 2, 4])'})
assert.match(draftWarning('Sắp xếp [3, 1, 2]',example),/Dãy cuối/)
assert.match(draftWarning('Sắp xếp [5, 1, 2]',example),/đúng dãy/)
assert.equal(draftWarning('Sắp xếp [3, 1, 2]',generate({id:'python',source:'a=[3, 1, 2]\nprint(sorted(a))'})),'')
const story=source=>verify(generate({id:'story',source}))
story(storySample)
const combined=JSON.stringify({title:'Đổi chỗ',steps:[{text:'Đổi hai đầu',values:[[4,2,1],[1,2,4]]}]})
assert.equal(splitDraft(combined,'Ma trận [4,2,1]'),combined)
assert.equal(splitDraft(combined,'Đổi chỗ [1,2,3]'),combined)
const after=story(splitDraft(combined,'Đổi chỗ [4,2,1]'))
assert.deepEqual(after.frames[1].state.focus['Dữ liệu'],[0,2])
const tokens=story('{"title":"Thẻ","steps":[{"text":"A","values":["b","a"]},{"text":"B","values":["a","b"]}]}')
assert.deepEqual(tokens.frames[1].state.focus,[0,1])
story('{"title":"Bảng","steps":[{"text":"A","values":[[1,2],[3,4]]},{"text":"B","values":[1,2]}]}')
for(const s of ['[]','null',storySample.replace('[0,1]','[-1,1]'),storySample.replace('"focus":[0]','"focus":[7]')])assert.throws(()=>story(s),LabError)
assert.equal(programText(['Explanation','\x60\x60\x60python','print(1)','\x60\x60\x60'].join('\n')),'print(1)')

// Every shared template round-trips through data-only JSON.
for(const [id] of demos){
 const r=run(id),conf=planFor(r),fromPlan=generate(readPlan(conf))
 assert.equal(fromPlan.id,id)
 assert.deepEqual(fromPlan.frames,r.frames)
 assert.equal(intent(conf).id,id)
 assert.equal(traceCache.get({id}),traceCache.get(requestOf(r)))
}
const config=obj=>generate(readPlan(JSON.stringify(obj)))
assert.equal(config({algorithm:'dijkstra',scene:'graph',interactive:true,nodes:4}).inputs.end,'D')
assert.equal(config({algorithm:'Dijkstra',scene:'graph',directed:true,nodes:2,edges:[['B','A',4]]}).metrics.cost,Infinity)
assert.equal(config({algorithm:'bfs',scene:'graph',nodes:3,edges:[[1,2],[2,3]]}).metrics.cost,2)
assert.equal(config({algorithm:'binary search',array:[1,2,4,5],target:4}).inputs.x,4)
assert.equal(config({algorithm:'astar',inputs:{map:['S..','.#.','..G']}}).metrics.cost,4)
assert.equal(config({algorithm:'kmeans',points:[[1,2],[3,2]],k:2}).inputs.points,'1 2, 3 2')
assert.equal(intent('{"algorithm":"heap","compare":"merge","values":[7,2,4]}').compare,'merge')
const request='Tìm đường ngắn nhất trên đồ thị 5 đỉnh có trọng số không âm, đi từ B đến E'
const suggestion=readPlan(suggestedPlan('{"algorithm":"dijkstra","edges":[["B","E",99]],"n":2}',request))
assert.equal(suggestion.inputs.start,'B')
assert.equal(suggestion.inputs.end,'E')
assert.equal(suggestion.inputs.edges,graphSample(5))
assert.equal(suggestedPlan('{"algorithm":"not-a-demo"}',request),'{}')
for(const s of ['null','[]','{}','{','{"algorithm":"python","source":"print(123)"}','{"algorithm":"__proto__"}',
 '{"algorithm":"heap","array":[1],"a":[2]}','{"algorithm":"heap","inputs":{"constructor":"x"}}',
 '{"algorithm":"heap","__proto__":{}}','{"algorithm":"heap","values":[1,2,null]}','{"algorithm":"heap","scene":"graph"}',
 '{"algorithm":"heap","compare":"bfs"}','{"algorithm":"dijkstra","nodes":100}','{"algorithm":"dijkstra","edges":[["A","B",-1]]}',
 '{"algorithm":"bfs","scene":"graph","edges":[[1,2,4]]}','{"algorithm":"heap","a":["1"]}','{"algorithm":"heap","a":[1],"interactive":false}']){
 assert.throws(()=>generate(readPlan(s)),LabError,s)
}
for(const [q,id] of [
 ['BFS đồ thị 5 đỉnh từ A đến E','bfs-graph'],['DFS 9 đỉnh có hướng','dfs-directed'],['BFS trên lưới','bfs-grid'],
 ['Dijkstra có hướng 5 đỉnh','dijkstra-directed'],['Dijkstra','dijkstra'],['Bellman-Ford 4 đỉnh từ A đến D A B 1, B C -2, C D 5','bellman-ford'],
 ['sắp xếp tô pô','kahn'],['heap sort','heap'],['RMSprop 10 bước','rmsprop']]){
 const req=intent(q)
 assert.equal(req?.id,id,q);generate(req)
}
assert.equal(intent('So sánh BFS và DFS trên đồ thị 4 đỉnh').compare,'dfs-graph')
assert.equal(intent('So sánh A* và Dijkstra trên lưới').compare,'dijkstra-grid')
assert.equal(intent('Dijkstra').id,'dijkstra')
assert.equal(generate(intent('Bellman-Ford 4 đỉnh từ A đến D A B 1, B C -2, C D 5')).metrics.cost,4)
assert.equal(verify(run('bellman-ford',{edges:'A B 1, B C 2, C B -3, C F 4'})).metrics.cost,-Infinity)
assert.equal(run('bellman-ford',{edges:'A B 1, B C 2, C B -3, A F 6'}).metrics.cost,6)
assert.equal(run('bellman-ford',{edges:'B C 2, C B -3, C F 4'}).metrics.cost,Infinity)
assert.equal(run('kahn',{edges:'A B,B C,C A'}).metrics.cycle,true)
assert.equal(run('kahn',{edges:'A B,C D'}).metrics.cycle,false)
for(const id of ['heap','comb','gnome','radix']){
 const a=[99,-99,99,0,1,8,-97,5,34,21,-99,0]
 assert.deepEqual(JSON.parse(printed(id,{a})),a.slice().sort((x,y)=>x-y))
}
assert.throws(()=>run('counting',{a:[-16,16]}),LabError)
assert.deepEqual(JSON.parse(printed('counting',{a:[15,-16,0,15]})),[-16,0,15,15])
close(last('momentum',{steps:1,penalty:0}).w[0],-2.875)
close(last('adagrad',{steps:1,penalty:0}).w[1],2-.25*6/(6+1e-8))
close(last('rmsprop',{steps:1,penalty:0}).w[0],-3+.25*5/(Math.sqrt(2.5)+1e-8))

// Independent all-pairs oracle, including unreachable and negative cycles.
for(let trial=0;trial<120;trial++){
 const n=rand(7)+2,arcs=[]
 for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v&&rand(4)===0&&arcs.length<18)arcs.push([u,v,rand(15)-6])
 if(!arcs.length)arcs.push([0,1,1])
 const data={n,start:'1',end:String(n)}
 const input=f=>({...data,edges:arcs.map(([u,v,w])=>[u+1,v+1,f(w)].join(' ').trim()).join(', ')})
 const solve=(f,both=false)=>{
  const cost=range(n).map(u=>range(n).map(v=>u===v?0:Infinity))
  for(const [u,v,w] of arcs){cost[u][v]=f(w);if(both)cost[v][u]=f(w)}
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)
   cost[i][j]=Math.min(cost[i][j],cost[i][k]+cost[k][j])
  return cost.some((row,k)=>row[k]<0&&isFinite(cost[0][k])&&isFinite(row[n-1]))?-Infinity:cost[0][n-1]
 }
 assert.equal(run('bellman-ford',input(x=>x)).metrics.cost,solve(x=>x))
 assert.equal(run('dijkstra-directed',input(Math.abs)).metrics.cost,solve(Math.abs))
 const adj=input(()=>''),bfs=run('bfs-directed',adj).metrics.cost,dfs=run('dfs-directed',adj).metrics.cost
 assert.equal(bfs,solve(()=>1))
 assert.equal(isFinite(dfs),isFinite(bfs));assert.ok(dfs>=bfs)
 const {order,cycle}=run('kahn',adj).metrics
 const degree=range(n).map(()=>0)
 for(const [u,v] of arcs)degree[v]++
 for(const u of order){
  assert.equal(degree[u],0)
  for(const [a,b] of arcs)if(a===u)degree[b]--
 }
 assert.equal(order.length<n,cycle)
 if(cycle)assert.ok(range(n).every(i=>order.includes(i)||degree[i]>0))
}
console.log('AI lab:',demos.size,'examples,',checks,'runs,',frames,'frames,',meshes,'drawing calls')
