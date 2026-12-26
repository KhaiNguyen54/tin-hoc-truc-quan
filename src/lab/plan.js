// The model can suggest typed inputs. It cannot choose an arbitrary renderer,
// change limits, invoke a function or supply executable code through this path.
const planSample=JSON.stringify({algorithm:'dijkstra',scene:'graph',nodes:6,start:'A',end:'F',interactive:true},null,2)
const planScene=s=>s.kind==='program'&&s.fields[0]?.type==='list'?'array':s.kind
function planFor(r,compare){
 return JSON.stringify({algorithm:r.id,scene:planScene(r),inputs:r.inputs,compare:compare||undefined},null,2)
}
function planSpec(name,scene){
 if(typeof name!=='string'||name.length>90)fail('Cần tên mẫu trong “algorithm”.')
 const token=words(name)
 let spec=demos.get(name)
 if(!spec){
  const keys=new Set(phrases.filter(p=>p.text===token).map(p=>p.id))
  if(keys.size===1)spec=demos.get([...keys][0])
 }
 if((token==='bfs'||token==='dfs')&&scene==='graph')spec=demos.get(token+'-graph')
 if(token==='dijkstra'&&scene==='grid')spec=demos.get('dijkstra-grid')
 if(!spec)fail('Chưa có mẫu đúng với tên này. Kiểm tra “algorithm” hoặc chuyển sang Python hay kịch bản 3D.')
 if(scene!==undefined&&scene!==spec.kind&&scene!==planScene(spec))fail('Cảnh của mẫu này là “'+planScene(spec)+'”.')
 return spec
}
function readPlan(source){
 if(typeof source!=='string'||source.length>6000)fail('Cấu hình dài tối đa 6.000 ký tự.')
 let obj
 try{obj=JSON.parse(source)}catch{fail('Kiểm tra dấu ngoặc, dấu phẩy và nháy kép trong cấu hình JSON.')}
 const record=o=>!!o&&typeof o==='object'&&!isList(o)
 if(!record(obj)||Object.hasOwn(obj,'inputs')&&!record(obj.inputs))fail('Dùng một đối tượng JSON có algorithm và các đầu vào.')
 let spec=planSpec(obj.algorithm,obj.scene)
 if(Object.hasOwn(obj,'directed')){
  if(typeof obj.directed!=='boolean'||spec.kind!=='graph')fail('Chỉ dùng directed bằng true hoặc false với đồ thị.')
  if(obj.directed&&['dijkstra','dfs-graph','bfs-graph'].includes(spec.id))spec=demos.get(spec.id.split('-')[0]+'-directed')
  if(!!spec.directed!==obj.directed)fail('Kiểu cạnh chưa khớp với thuật toán đã chọn.')
 }
 if(Object.hasOwn(obj,'interactive')&&obj.interactive!==true)fail('Phòng sử dụng chế độ tương tác. Chọn interactive bằng true hoặc bỏ trường này.')
 let compare
 if(Object.hasOwn(obj,'compare')){
  const other=planSpec(obj.compare,obj.scene)
  if(!spec.compare||other.id===spec.id||spec.compare!==other.compare)fail('Hai mẫu cần khác nhau và cùng kiểu so sánh.')
  compare=other.id
 }
 const inputs=Object.create(null)
 const names=new Map([['nodes','n'],['array','a'],['values','a'],['target','x'],['source','start'],['destination','end']])
 for(const [key,raw] of [...Object.entries(obj.inputs||{}),...Object.entries(obj).filter(([k])=>!['algorithm','inputs','scene','compare','interactive','directed'].includes(k))]){
  let value=raw
  const id=names.get(key)||key
  const f=spec.fields.find(f=>f.key===id)
  if(!f||Object.hasOwn(inputs,id)||key==='nodes'&&spec.kind!=='graph'||['values','array'].includes(key)&&f.type!=='list')
   fail('Trường bị trùng hoặc không hợp lệ cho '+spec.title+'. Dùng '+spec.fields.map(f=>f.key).join(', ')+'.')
  if(isList(value)&&f.type==='text'){
   if(id==='map'&&value.every(row=>typeof row==='string'))value=value.join('\n')
   else if(id==='edges'||id==='points'){
    const edges=id==='edges'
    value=value.map(row=>{
     if(!isList(row)||row.length!==2&&!(edges&&row.length===3))fail('Kiểm tra từng cặp đỉnh hoặc tọa độ trong '+id+'.')
     if(!edges){
      if(!row.every(Number.isInteger))fail('Tọa độ cần là số nguyên.')
      return row.join(' ')
     }
     if(!row.slice(0,2).every(x=>typeof x==='string'?/^[a-i1-9]$/i.test(x):Number.isInteger(x)&&x>=1&&x<=9)
      ||row.length===3&&!Number.isInteger(row[2]))fail('Dùng [đỉnh, đỉnh, trọng số]. Đỉnh bắt đầu từ A hoặc 1.')
     return [row[0],row[1],row[2]??1].join(' ')
    }).join(', ')
   }
  }
  if((id==='start'||id==='end')&&Number.isInteger(value))value=String(value)
  inputs[id]=parseField(f,value)
 }
 if(spec.kind==='graph'&&inputs.n){
  inputs.edges??=graphSample(inputs.n,spec.unweighted)
  inputs.end??=vertex(inputs.n-1)
 }
 if(spec.id==='fenwick'&&inputs.a)inputs.k??=inputs.a.length
 return {id:spec.id,inputs,compare}
}
function draftRequest(source,mode,query,ai,title){
 const src=programText(source)
 if(mode==='plan'||!ai&&src.startsWith('{')&&/"algorithm"\s*:/.test(src))return readPlan(src)
 if(ai&&mode==='python'&&src.startsWith('{'))fail('Mẫu Python cần các lệnh tính toán. Hãy thử lại hoặc chuyển sang JSON.')
 return {id:mode==='story'||src.startsWith('{')?'story':'python',source:src,origin:ai?'ai':'user',
  title:title||(query?short(query,62):short(src.match(/^#\s*([^\n]+)/)?.[1]||'Mã Python của bạn',62))}
}
function planCandidates(q){
 const t=words(q)
 const names=rank(q).filter(x=>x.score>=43).slice(0,4).map(x=>x.id)
 const related=[
  [/ngan nhat|duong di|dinh|do thi|graph|shortest|edges?|nodes?/,['dijkstra','bellman-ford','bfs-graph','dfs-graph','kahn','prim','kruskal']],
  [/luoi|grid|me cung|maze/,['astar','bfs-grid','dfs-grid','dijkstra-grid']],
  [/xep|tang dan|sort|sap thu tu/,['bubble','insertion','selection','merge','quick','heap','shell']],
  [/tim kiem|search|tim vi tri/,['binary','linear','jump','interpolation']],
  [/cay|tree|can bang/,['bst','avl','fenwick']],
  [/cum|cluster|lan gieng/,['kmeans','kmedoids','knn']],
  [/toi uu|gradient|hoc|adam/,['adamw','gd','adam','adagrad','rmsprop','momentum']]
 ]
 for(const [re,ids] of related)if(re.test(t))names.push(...ids)
 return [...new Set(names)].map(id=>demos.get(id)).filter(Boolean).slice(0,8)
}
function planGuide(q){
 return 'Pick the best algorithm for the request. JSON object {"algorithm":"ID"} only. Valid IDs: '+
  planCandidates(q).map(s=>s.id).join(', ')+'. Use "unknown" if none fits.'
}
function planFormat(query){
 return {type:'json_schema',json_schema:{name:'algorithm',strict:true,schema:{
  type:'object',properties:{algorithm:{type:'string',enum:[...planCandidates(query).map(s=>s.id),'unknown']}},
  required:['algorithm'],additionalProperties:false}}}
}
function suggestedPlan(raw,query){
 // Do not let a selection model invent edges or replace the learner's data.
 // Extract parameters from the original query, exactly as for a named demo.
 let obj
 try{obj=JSON.parse(programText(raw))}catch{return '{}'}
 const spec=planCandidates(query).find(s=>s.id===obj?.algorithm)
 if(!spec)return '{}'
 const {inputs}=inputRequest(query,spec)
 return JSON.stringify({algorithm:spec.id,scene:planScene(spec),inputs},null,2)
}
