// Prefer named, tested algorithms. Similar spellings are only suggestions, never auto-runs.
function words(s){
 return flat(s).replace(/\ba\s*\*/g,' astar ').replace(/[^a-z0-9]+/g,' ').trim()
}
function grams(s){
 const cleaned=' '+s+' '
 return new Set(seq(Math.max(0,cleaned.length-2)).map(i=>cleaned.slice(i,i+3)))
}
const phrases=[]
for(const s of demos.values())for(const label of new Set([...s.aliases,s.id.replaceAll('-',' ')])){
 const text=words(label)
 if(text)phrases.push({id:s.id,text,g:grams(text)})
}
const rankings=new Map()
function rank(text){
 const q=words(text)
 if(!q)return []
 if(rankings.has(q))return rankings.get(q).map(x=>({...x}))
 const padded=' '+q+' ',g=grams(q),scores=new Map()
 for(const {id,text:t,g:tgs} of phrases){
  const exact=padded.includes(' '+t+' ')
  let score=0
  if(exact)score=100+t.length+(q===t?100:0)
  else if(t.length>2&&q.length>1){
   let overlap=0
   for(const v of tgs)if(g.has(v))overlap++
   score=200*overlap/(tgs.size+g.size)
   if(t.startsWith(q))score=Math.max(score,72)
  }
  if(score>=32&&(score>(scores.get(id)?.score??0)))scores.set(id,{id,score,exact,term:t})
 }
 const out=[...scores.values()].sort((a,b)=>b.score-a.score)
 if(rankings.size>=40)rankings.delete(rankings.keys().next().value)
 rankings.set(q,out)
 return out.map(x=>({...x}))
}
let bookIndex
function bookMatches(q,max=6){
 if(typeof lessonSearch!=='function')return []
 const s=words(q).replace(/\b(mo phong|cho toi|cho minh|thuat toan|tung buoc|3d|tim hieu|giai thich)\b/g,' ').replace(/\s+/g,' ').trim()
 if(s.length<2)return []
 const matches=[]
 bookIndex??=Array.from(lessonSearch(),([id,entry])=>[id,words(lessons[id].title),words(entry)])
 for(const [id,title,entry] of bookIndex){
  const score=title===s?4:(' '+title+' ').includes(' '+s+' ')?3:(' '+entry+' ').includes(' '+s+' ')?2:entry.includes(s)?1:0
  if(score)matches.push({id,score})
 }
 return matches.sort((a,b)=>b.score-a.score).slice(0,max)
}
function programText(raw){
 const block=raw.match(/```(?:python3?|py|json)?[ \t]*\r?\n([\s\S]*?)\r?\n```/i)
 if(block)return block[1].trimEnd()
 return raw.replace(/^\s*```(?:python3?|py|json)?\s*\n/i,'').replace(/\n```[\s\S]*$/,'').trim()
}
function looksLikeCode(s){
 return /^(?:\{|```|def\s+|for\s+\w+\s+in\s+|while\s+.*:|print\s*\(|#.*\n|[\w\u0080-\uffff]+(?:,\s*\w+)*\s*=(?!=))/m.test(s.trim())
}
function intent(raw){
 const query=raw.trim()
 if(!query)fail('Nhập tên thuật toán, yêu cầu hoặc một đoạn mã.')
 if(looksLikeCode(query))return draftRequest(query)
 if(query.length>600)fail('Rút gọn yêu cầu còn tối đa 600 ký tự hoặc chọn mục Mã Python.')
 const s=taskWords(query)
 const loose=new Set('heap comb counting binary linear jump exponential ternary quick cycle product rain shell selection merge insertion interpolation life pascal majority rotate bubble gd'.split(' '))
 const clean=words(s).replace(/\b(?:mo phong|thuat toan|cho toi|cho minh|day|mang|voi|tung buoc|n|x|k|\d+)\b/g,' ').replace(/\s+/g,' ').trim()
 const found=rank(s).filter(a=>a.exact&&(!loose.has(a.term)||a.term===clean))
 if(!found.length)return null
 const comparing=/so sanh|\b(?:vs|compare|versus|khac|doi chieu)\b/.test(s)
 if(comparing)found.sort((a,b)=>words(s).indexOf(a.term)-words(s).indexOf(b.term))
 const directed=/\b(co huong|directed|bellman[ -]?ford)\b/.test(s)
 const graph=directed||/\b(do thi|graph|vo huong|undirected)\b|\d+\s*(dinh|nut|nodes?|vertices)/.test(s)
 if(graph){
  for(const f of found){
   if(['bfs-grid','dfs-grid','bfs-graph','dfs-graph'].includes(f.id))f.id=f.id.slice(0,3)+(directed?'-directed':'-graph')
   if(directed&&f.id==='dijkstra')f.id='dijkstra-directed'
  }
 }else if(/luoi|me cung|grid/.test(s)||comparing&&found.some(x=>demos.get(x.id).kind==='grid')){
  for(const f of found)if(f.id==='dijkstra')f.id='dijkstra-grid'
 }
 const {id}=found[0],spec=demos.get(id)
 if(id==='binary'&&/\bsort\b|sap xep/.test(s))return null
 if(/\b(giam dan|descending|song song|dong thoi|de quy duoi|2 chieu)\b/.test(s))return null
 if(id==='kmeans'&&/\+\+|mini[ -]?batch|bisecting/.test(s))return null
 if(id==='gd'&&/stochastic|ngau nhien|momentum|mini[ -]?batch/.test(s))return null
 if(spec.kind==='grid'&&/do thi|graph|\d+\s*dinh/.test(s))return null
 if(spec.kind==='graph'&&(!spec.negative&&/trong so am|canh am|negative|[:=]\s*-\d/.test(s)||
   directed&&!spec.directed&&id!=='spfa'||spec.directed&&/\b(vo huong|undirected)\b/.test(s)))return null
 const compare=comparing&&found.find(x=>x.id!==id&&spec.compare&&demos.get(x.id).compare===spec.compare)?.id
 if(comparing&&!compare)return null
 return inputRequest(query,spec,compare)
}
function taskWords(query){
 return flat(query).replace(/\b3\s*d\b/g,' ').replace(/\bo\s*\([^)]*\)/g,' ')
}
function inputRequest(query,spec,compare){
 const s=taskWords(query),id=spec.id
 const inputs={}
 const bracket=s.match(/\[([^\[\]]*)\]/)
 const sequence=bracket||s.match(/(-?\d+(?:(?:\s*[,;]\s*|\s+)-?\d+)+)/)
 const rest=sequence?s.replace(sequence[0],' '):s
 const args=t=>t.match(/-?\d+(?:\.\d+)?/g)?.map(Number)||[]
 const scalar=args(rest)
 if(spec.kind==='graph'){
  const n=s.match(/(\d+)\s*(?:dinh|nut|nodes?|vertices)/)?.[1]
  if(n){inputs.n=parseField(spec.fields[0],+n);inputs.end=vertex(+n-1)}
  const ends=s.match(/\b(?:tu|from)\s*([a-i1-9])\s*(?:den|toi|->|to)\s*([a-i1-9])\b/)
  if(ends){inputs.start=ends[1].toUpperCase();inputs.end=ends[2].toUpperCase()}
  const rawEdges=ends?s.replace(ends[0],' '):s
  const edges=rawEdges.match(spec.unweighted?/\b[a-i](?:\s*(?:->|[-–→])\s*|\s+)[a-i]\b(?:(?:\s*[:=]\s*|\s+)-?\d+\b)?/g:
   /\b[a-i](?:\s*(?:->|[-–→])\s*|\s+)[a-i](?:\s*[:=]\s*|\s+)-?\d+\b/g)
  if(edges?.length)inputs.edges=edges.join(', ')
  else if(n)inputs.edges=graphSample(+n,spec.unweighted)
 }else if(spec.kind==='optimizer'){
  const steps=s.match(/(\d+)\s*(?:vong|buoc|iterations?|steps?)/)
  if(steps)inputs.steps=+steps[1]
  for(const [key,test] of [['rate',/(?:\blr|learning rate|toc do hoc|eta|η)\s*=?\s*(\d+(?:[.,]\d+)?)\s*(%?)/],['penalty',/(?:lambda|λ|weight decay)\s*=?\s*(\d+(?:[.,]\d+)?)\s*(%?)/]]){
   const hit=s.match(test)
   if(hit)inputs[key]=Number((parseFloat(hit[1].replace(',','.'))*(hit[2]?1:100)).toFixed(6))
  }
 }else if(spec.kind==='grid'||spec.kind==='life'){
  const rows=query.split(/\r?\n/).map(row=>row.trim()).filter(row=>/^[.SG#1-9]{3,}$/i.test(row))
  if(rows.length)inputs.map=rows.join('\n')
  const times=s.match(/(\d+)\s*(?:vong|the he|buoc)/)
  if(times&&id==='life')inputs.n=+times[1]
 }else if(spec.kind==='points'){
  const k=s.match(/(?:\bk\s*=?\s*(\d+)|(\d+)\s*cum\b)/)
  if(k)inputs.k=+(k[1]||k[2])
  const pts=[...s.matchAll(/\(\s*(\d+)\s*,\s*(\d+)\s*\)/g)]
  if(pts.length)inputs.points=pts.map(p=>p[1]+' '+p[2]).join(', ')
 }else if(spec.fields[0]?.type==='list'){
  if(sequence)inputs.a=numbers(sequence[1])
  const second=spec.fields[1]
  if(second?.type==='list'){
   const arrays=[...s.matchAll(/\[([^\[\]]*)\]/g)]
   if(arrays.length>1)inputs.b=numbers(arrays[1][1])
  }else if(second&&scalar.length)inputs[second.key]=scalar[0]
  if(id==='fenwick'&&inputs.a&&inputs.k==null)inputs.k=inputs.a.length
 }else if(spec.fields.every(f=>f.type==='number')){
  const values=args(s)
  spec.fields.forEach((f,i)=>{if(values[i]!=null)inputs[f.key]=values[i]})
 }
 return {id,inputs,compare}
}
