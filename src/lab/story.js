// Data-only traces for a graph, sequence, text or matrix. They replay supplied
// steps, so the interface distinguishes them from computed Python experiments.
const storyGuide=[
 'Solve the requested example step by step. Answer with one valid JSON object only. Write short Vietnamese explanations.',
 'The JSON object has these keys: "title" (algorithm name), "idea" (method), "formula" (rule), "cost" (complexity), "steps" (array).',
 'Every item of steps has exactly two keys: "text" (explain this step) and "values" (the array at this step, numbers or short labels).',
 'Use exactly the input from the question for the first step. Perform one operation per step. Make the final step the correct answer. Stop as soon as the answer is reached. Use 2 to 6 steps.',
 'Only for graph tasks add "nodes" (names), "edges" (array of [fromIndex,toIndex,weight]) and "directed" (boolean) at the root. Then set values to one value per node.'
].join(' ')
const storySample=`{
  "title": "Sắp xếp tô pô bằng Kahn",
  "idea": "Chọn đỉnh có bậc vào 0 rồi loại các cạnh đi ra khỏi đỉnh đó.",
  "formula": "Với mỗi cạnh u → v bị bỏ, bậc vào của v giảm 1.",
  "cost": "O(V + E) thời gian khi dùng danh sách kề và hàng đợi.",
  "nodes": ["A", "B", "C", "D"],
  "directed": true,
  "edges": [[0,1], [0,2], [1,3], [2,3]],
  "steps": [
    {"text":"Bậc vào ban đầu là 0, 1, 1, 2. Chỉ A vào hàng đợi.", "values":[0,1,1,2], "focus":[0]},
    {"text":"Lấy A. B và C cùng về 0. Đưa B vào trước C.", "values":["✓",0,0,2], "focus":[1,2], "edges":[[1,3],[2,3]]},
    {"text":"Lấy B. D còn một cạnh đi vào từ C.", "values":["✓","✓",0,1], "focus":[2], "edges":[[2,3]]},
    {"text":"Lấy C. D về 0, đưa D vào hàng đợi.", "values":["✓","✓","✓",0], "focus":[3], "edges":[]},
    {"text":"Kết quả hợp lệ là A, B, C, D.", "why":"Mọi cạnh đều đi từ vị trí đứng trước đến vị trí đứng sau.", "values":["✓","✓","✓","✓"], "edges":[]}
  ]
}`
function storyTrace(req){
 if(typeof req.source!=='string'||req.source.length>48000)fail('Kịch bản cần là JSON dài tối đa 48.000 ký tự.')
 let src
 try{src=JSON.parse(req.source)}catch{fail('Kiểm tra dấu nháy kép, dấu phẩy và ngoặc của JSON.')}
 function text(field,limit,fallback=''){
  if(typeof field==='string'&&field.trim()&&field.length<=limit)return field.trim()
  if(field==null&&fallback)return fallback
  fail('Cần đoạn chữ từ 1 đến '+limit+' ký tự.')
 }
 function list(items,lo,hi,key){
  if(!isList(items)||items.length<lo||items.length>hi)fail('Mục '+key+' cần '+lo+'–'+hi+' phần tử.')
  return items
 }
 const number=v=>Number.isFinite(v)&&Math.abs(v)<=1e12
 const label=v=>number(v)?v:text(v,12)
 const index=(x,n)=>Number.isInteger(x)&&x>=0&&x<n
 if(!src||typeof src!=='object')fail('Cần đối tượng JSON có title và steps.')
 const title=text(src.title,80),nodes=src.nodes?list(src.nodes,2,9,'nodes').map(label):null
 if(nodes&&new Set(nodes.map(String)).size!==nodes.length)fail('Các đỉnh cần có tên khác nhau.')
 const directed=src.directed===true
 if(src.directed!=null&&typeof src.directed!=='boolean')fail('directed nhận true hoặc false.')
 function links(edges){
  if(!nodes)fail('Thêm danh sách nodes trước khi nhập cạnh.')
  return list(edges,0,20,'edges').map(e=>{
   list(e,2,3,'cạnh')
   const [u,v,w]=e
   if(!index(u,nodes.length)||!index(v,nodes.length)||u===v)fail('Cạnh phải nối 2 đỉnh khác nhau, từ 0 đến '+(nodes.length-1)+'.')
   return [u,v,w==null?null:label(w)]
  })
 }
 const edges=src.edges==null?[]:links(src.edges)
 const steps=list(src.steps,2,120,'steps')
 const frames=[],code=[]
 steps.forEach((step,line)=>{
  try{
   if(!step||typeof step!=='object')fail('Thiếu dữ liệu bước.')
   const msg=text(step.text,380),why=text(step.why,460,msg)
   const values=list(step.values,1,32,'values')
   const matrix=values.some(isList)
   if(nodes&&values.length!==nodes.length)fail('Mỗi đỉnh cần một giá trị trong values.')
   if(matrix){
    if(nodes||values.length>10||values.some(row=>!isList(row)||!row.length||row.length>12||row.length!==values[0].length||!row.every(number)))
     fail('Ma trận số cần các hàng bằng nhau, tối đa 10 × 12 ô. Đồ thị dùng một dãy giá trị.')
   }else values.forEach(label)
   const count=matrix?values.length*values[0].length:values.length
   const previous=frames.at(-1)?.state.values.flat()
   const changed=previous?values.flat().flatMap((v,i)=>v!==previous[i]?[i]:[]):[]
   const focus=list(step.focus??changed,0,count,'focus')
   if(!focus.every(i=>index(i,count)))fail('Chỉ số focus cần nằm trong 0–'+(count-1)+'.')
   const state={nodes,directed,values,focus,edges:step.edges==null?edges:links(step.edges)}
   if(!nodes){
    if(!matrix&&values.some(x=>typeof x==='string')){
     if(values.length>16)fail('Dùng tối đa 16 thẻ chữ.')
     state.tokens=true
    }else{
     state.vars={'Dữ liệu':values}
     state.focus={'Dữ liệu':matrix?focus.map(i=>[Math.floor(i/values[0].length),i%values[0].length]):focus}
    }
   }
   code.push(text(step.action,120,short(msg,115)))
   frames.push({msg,line,why,stats:nodes?['Đỉnh '+nodes.length,'Cạnh '+state.edges.length]:
    [matrix?'Ma trận '+values.length+' × '+values[0].length:values.length+' phần tử'],state})
  }catch(e){fail('Bước '+line+'. '+e.message)}
 })
 return {id:'story',kind:'story',origin:req.origin==='ai'?'ai':'user',category:'Kịch bản 3D',source:req.source,title,
  intro:text(src.idea,500,'Quan sát lần lượt các trạng thái đã mô tả. Màu vàng đánh dấu vị trí đang xét.'),
  rule:text(src.formula,340,'Dùng chỉ số từ 0. Mỗi dòng tương ứng một bước.'),
  cost:text(src.cost,340,'Kịch bản chưa nêu độ phức tạp. Cần xem thuật toán gốc để phân tích.'),
  note:'Đây là các bước minh họa đã nhập, không tự tính lại. Hãy đối chiếu phép tính và sửa kịch bản nếu cần.',
  frames,code,fields:[],inputs:{}}
}
function storyScene(d,r,k,a){
 const {nodes,edges,directed,values,focus,tokens}=r.frames[k].state
 if(!nodes&&!tokens)return programScene(d,r,k,a)
 const goto=i=>{
  const next=r.frames.findIndex((f,j)=>j>k&&isList(f.state.focus)&&f.state.focus.includes(i))
  if(next<0)return a.notice((nodes?nodes[i]:'Thẻ '+i)+' = '+values[i])
  a.jump(next)
 }
 if(tokens){
  board(d,'Chạm thẻ để tìm lần được chọn tiếp theo. Kéo nút vàng để tua.',-4,42,.76)
  const cols=values.length>8?Math.ceil(values.length/2):values.length,dx=Math.min(3.4,10.7/cols)
  values.forEach((v,i)=>{
   const c=focus.includes(i)?gold:palette[i%2]
   const row=i>=cols?1:0,x=(i%cols-(cols-1)/2)*dx
   const g=d.group(x,.26,row?1:values.length>cols?-1.42:-.35,{id:'token'+v+'-'+values.slice(0,i).filter(x=>v===x).length,name:String(v),click:()=>goto(i)})
   d.box(0,0,0,dx*.9,.46,1.18,c,g)
   label3(d,0,.42,0,v,c,g,Math.min(.5,dx*1.82/(String(v).length+1)))
   label3(d,0,0,.66,i,ink,g,.32)
  })
  dialScene(d,k,r.frames.length,a)
  return
 }
 board(d,'Kéo để bố trí đỉnh. Chạm đỉnh để xem bước được đánh dấu tiếp theo.',-5,44,.8)
 const pts=graphPositions(nodes.length).map((p,i)=>a.positions[i]||p)
 for(const [u,v,w] of edges){
  const [x,z]=pts[u],[x2,z2]=pts[v],dx=x2-x,dz=z2-z
  const len=Math.hypot(dx,dz)||1,U=dx/len,V=dz/len
  const c=focus.includes(u)?gold:'#bed3d7'
  d.line([x,.31,z],[x2,.31,z2],.06,c)
  if(directed&&len>1.3){
   const ax=x2-.64*U,az=z2-.64*V
   for(const side of [-.18,.18])d.line([ax,.33,az],[ax-U*.32-side*V,.33,az-V*.32+side*U],.068,c)
  }
  if(w!==null)label3(d,(x+x2)/2,.57,(z+z2)/2,w,paper,undefined,Math.min(.4,2.6/(String(w).length+1)))
 }
 nodes.forEach((name,i)=>{
  const [x,z]=pts[i],c=focus.includes(i)?gold:values[i]==='✓'?green:sky
  const g=d.group(x,0,z,{id:'node'+i,name:name+' = '+values[i],click:()=>goto(i),drop:(x,_,z)=>a.move(i,[bounded(x,-5.15,5.15),bounded(z,-2.33,2.33)])})
  d.cyl(0,.29,0,.57,.57,c,g)
  label3(d,0,.68,0,name,c,g,Math.min(.48,2.7/(String(name).length+1)))
  label3(d,0,1.46,0,values[i],ink,g,Math.min(.4,3.2/(String(values[i]).length+1)))
 })
}
scenes.story=storyScene

// Smaller models sometimes group the original list and its result into one
// step. Expand only when the first row exactly matches a single input vector.
// Show the transformed JSON to the learner before they play it.
function splitDraft(source,query){
 if(!query||query.includes('[[')||/ma tran|matrix|luoi|grid/.test(flat(query)))return source
 try{
  const request=query.match(/\[[+\d.\s,;-]+\]/g)
  if(request?.length!==1)return source
  const parsed=JSON.parse(source)
  if(parsed.nodes||!isList(parsed.steps)||parsed.steps.length!==1)return source
  const step=parsed.steps[0],rows=step.values
  if(!isList(rows)||rows.length!==2||!rows.every(row=>isList(row)&&row.length&&row.every(Number.isFinite)))return source
  if(JSON.stringify(rows[0])!==JSON.stringify(numbers(request[0])))return source
  parsed.steps=[{text:'Dãy ban đầu theo yêu cầu.',values:rows[0]},{...step,values:rows[1]}]
  if(/^\d+$/.test(parsed.cost))delete parsed.cost
  return JSON.stringify(parsed,null,2)
 }catch{return source}
}
