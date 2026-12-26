// Built-in experiments and learner programs share immutable traces and typed inputs.
const demos=new Map(),seq=n=>Array.from({length:n},(_,i)=>i)
const bounded=(x,lo,hi)=>Math.min(hi,Math.max(lo,x))
const clone=x=>JSON.parse(JSON.stringify(x))
const fmt=x=>Number.isFinite(x)?String(+x.toFixed(3)).replace('.',','):x===-Infinity?'−∞':'∞'
const flat=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d')
const field=(key,label,value,min,max)=>({key,label,value,min,max,type:'number'})
const series=(key,label,value,min=1,max=15,lo=-99,hi=99)=>({key,label,value,min,max,lo,hi,type:'list'})
function register(s){
 if(demos.has(s.id))throw Error('Duplicate '+s.id)
 s.aliases=[s.title,...s.alias.split('|')].filter(Boolean)
 demos.set(s.id,s)
 return s
}
function numbers(text){
 if(isList(text))return text
 if(typeof text!=='string'||text.length>500)fail('Hãy nhập một dãy số ngắn.')
 const s=text.trim().replace(/^\[|\]$/g,'').trim()
 if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[\s,;]+[+-]?(?:\d+\.?\d*|\.\d+))*$/.test(s))fail('Ngăn cách các số bằng dấu phẩy hoặc khoảng trắng.')
 return s.split(/[\s,;]+/).map(Number)
}
function parseField(f,x){
 const {label,min,max}=f
 switch(f.type){
  case 'list':{
   const a=numbers(x)
   if(a.length<min||a.length>max||a.some(n=>!Number.isInteger(n)||n<f.lo||n>f.hi))
    fail(label+' cần '+min+'–'+max+' số nguyên từ '+f.lo+' đến '+f.hi+'.')
   return a.slice()
  }
  case 'number':{
   if(typeof x==='string'&&/^[-+]?\d+$/.test(x.trim()))x=Number(x)
   if(!Number.isInteger(x)||x<min||x>max)fail(label+' cần là số nguyên từ '+min+' đến '+max+'.')
   return x
  }
  case 'text':{
   if(typeof x!=='string'||x.length>f.max||x.trim().length<f.min)fail(label+' cần '+min+'–'+max+' ký tự.')
   return x.trim()
  }
 }
 fail('Dữ liệu không hợp lệ.')
}
function generate(req){
 if(!req||typeof req!=='object')fail('Thiếu mô tả thí nghiệm.')
 if(req.id==='story')return storyTrace(req)
 if(req.id==='python'){
  if(typeof req.source!=='string')fail('Thiếu đoạn mã Python.')
  const fromAI=req.origin==='ai'
  const title=typeof req.title==='string'&&req.title.trim()?short(req.title.trim().replace(/\s+/g,' '),65):'Mã Python của bạn'
  const out=execute(req.source)
  const comments=out.code.filter(s=>s.trim().startsWith('#')).map(s=>s.trim().slice(1).trim()).filter(Boolean)
  const cost=comments.find(c=>/O\s*\(/.test(c))
  const idea=comments.find(s=>s!==cost)
  const fields=out.fields.map(f=>({...f,label:f.key,type:'literal',literal:f.type}))
  const inputs=Object.fromEntries(fields.map(f=>[f.key,f.value]))
  return {...out,fields,inputs,id:'python',title,kind:'program',origin:fromAI?'ai':'user',
   category:fromAI?'AI đề xuất':'Python thu gọn',source:out.code.join('\n'),
   intro:idea||'Theo dõi giá trị từng biến sau mỗi lệnh. Ô đang đọc hoặc ghi sẽ sáng lên.',
   rule:'Chỉ số bắt đầu từ 0. Dòng sáng là lệnh vừa thực hiện.',
   cost:cost||'Đếm số lần lặp khi tăng kích thước dữ liệu. Một lần chạy không cho biết bậc tăng trưởng.',
   note:'Bộ mô phỏng kiểm tra cú pháp và giới hạn, không chứng minh tính đúng của thuật toán. Hãy thử trường hợp biên và tự đối chiếu kết quả.'}
 }
 const spec=demos.get(req.id)
 if(!spec)fail('Không tìm thấy mẫu này.')
 const inputs=Object.create(null)
 for(const f of spec.fields){
  const x=req.inputs&&Object.hasOwn(req.inputs,f.key)?req.inputs[f.key]:f.value
  inputs[f.key]=parseField(f,x)
 }
 spec.validate?.(inputs)
 let out
 if(spec.program){
  const source=spec.fields.map(f=>f.key+' = '+repr(inputs[f.key])).join('\n')+'\n'+spec.program
  out={...execute(source),source}
 }else out=spec.trace(inputs)
 if(!out.frames.length||out.frames.length>VM_LIMITS.steps)fail('Số bước vượt khả năng hiển thị. Hãy rút gọn dữ liệu.')
 return {...spec,...out,fields:spec.fields,inputs,origin:'built'}
}
function requestOf(r){
 return r.origin!=='built'?{id:r.id,source:r.source,title:r.title,origin:r.origin}:{id:r.id,inputs:clone(r.inputs)}
}
function modified(r,edits){
 if(r.id!=='python')return {id:r.id,inputs:{...r.inputs,...edits}}
 const lines=r.code.slice()
 for(const f of r.fields){
  if(!Object.hasOwn(edits,f.key))continue
  const raw=edits[f.key]
  let v
  if(typeof raw==='string'){
   try{v=f.literal==='list'&&!raw.trim().startsWith('[')?numbers(raw):JSON.parse(raw)}
   catch{fail('Kiểm tra giá trị '+f.key+'. Nhập số, dãy [1, 2] hoặc ma trận [[1, 2], [3, 4]].')}
  }else v=raw
  function valid(x,d=0){
   return isList(x)?d<2&&x.length<=32&&x.every(y=>valid(y,d+1)):Number.isFinite(x)&&Math.abs(x)<=1e12
  }
  if(!valid(v)||isList(v)!==(f.literal!=='number'))fail('Giá trị của '+f.key+' không hợp lệ.')
  if(JSON.stringify(v)!==JSON.stringify(f.value))lines[f.line]=f.key+' = '+JSON.stringify(v)
 }
 return {...requestOf(r),source:lines.join('\n')}
}
const basicArray=()=>series('a','Dãy ban đầu',[6,2,8,3,5,1],1,12)
function py(id,category,title,alias,fields,intro,rule,cost,note,program,extra={}){
 return register({id,category,title,alias,fields,intro,rule,cost,note,kind:'program',program,...extra})
}
const sortCategory='Sắp xếp'
function sorter(id,title,alias,intro,rule,cost,note,program,extra={}){
 return py(id,sortCategory,title,alias,[basicArray()],intro,rule,cost,note,program+'\nprint(a)',{compare:'sort',...extra})
}
const textField=(key,label,value,min=1,max=400)=>({key,label,value,type:'text',min,max})

// Check observable properties of a draft without claiming its algorithm is
// correct. In particular a small model may copy sample values or lose a key.
function draftWarning(query,r){
 const bracket=query?.match(/\[[+\d.\s,;-]+\]/)
 if(!bracket)return ''
 let input
 try{input=numbers(bracket[0])}catch{return ''}
 const numeric=a=>isList(a)&&a.every(Number.isFinite)
 const matches=a=>numeric(a)&&a.length===input.length&&a.every((n,i)=>n===input[i])
 const story=r.kind==='story'
 if(r.origin==='built'&&r.fields[0]?.type!=='list')return ''
 if(story&&r.frames[0].state.nodes)return ''
 const hasInput=r.origin==='built'?matches(r.inputs.a):story?matches(r.frames[0].state.values):
  r.code.some(line=>[...line.split('#')[0].matchAll(/\[[+\d.\s,;-]+\]/g)].some(([part])=>{
   try{return matches(numbers(part))}catch{return false}
  }))
 if(!hasInput)return 'Chưa thấy đúng dãy '+short(repr(input),90)+' trong bản nháp. Hãy kiểm tra lại dữ liệu.'
 const task=flat(query)
 if(!/\b(sort|sap xep|dao nguoc|doi cho|swap|reverse|hoan vi|xoay day|xoay mang)\b/.test(task))return ''
 let out
 if(story)out=r.frames.at(-1).state.values
 else try{out=JSON.parse(r.stdout.at(-1))}catch{return ''}
 if(!numeric(out))return ''
 const sorted=a=>a.slice().sort((x,y)=>x-y)
 if(repr(sorted(input))!==repr(sorted(out)))return 'Dãy cuối bị mất hoặc đổi giá trị. Kiểm tra lại từng phép đổi chỗ.'
 if(/\b(sort|sap xep|tang dan|giam dan)\b/.test(task)){
  const dir=/giam dan|descending/.test(task)?-1:1
  if(out.some((x,i)=>i&&dir*(x-out[i-1])<0))return 'Dãy cuối chưa theo đúng thứ tự yêu cầu.'
 }
 return ''
}
