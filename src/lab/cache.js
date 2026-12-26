// Leave camera state, meshes and edits outside the cache. Only validated,
// deterministic traces are shared. Limit both entries and retained steps.
const traceCache=(()=>{
 const items=new Map()
 let weight=0
 function get(req){
  if(!req||typeof req.id!=='string')return generate(req)
  const spec=demos.get(req.id)
  const key=spec?JSON.stringify([req.id,...spec.fields.map(f=>
    parseField(f,req.inputs&&Object.hasOwn(req.inputs,f.key)?req.inputs[f.key]:f.value))]):
   JSON.stringify([req.id,req.source,req.title,req.origin])
  const hit=items.get(key)
  if(hit){items.delete(key);items.set(key,hit);return hit.trace}
  const trace=generate(req)
  const cost=trace.frames.length*(trace.kind==='program'||trace.kind==='story'?3:1)
  if(cost<=1000&&key.length<=12000){
   while(items.size>=12||weight+cost>2600){
    const first=items.keys().next().value
    weight-=items.get(first).cost;items.delete(first)
   }
   items.set(key,{trace,cost});weight+=cost
  }
  return trace
 }
 return {get,clear(){items.clear();weight=0}}
})()

// Only drafts explicitly run by the learner are eligible. Keep prompts out
// of persistent keys. The code itself may include the learner's input.
const answers=(()=>{
 const namespace='tin-hoc.lab.drafts.v1',disabled=namespace+'.off'
 const ttl=7*24*60*60*1000,limit=180000
 const modes=['plan','python','story'],memory=new Map(),questions=new Map()
 let privateOnly=false,enabled=true,generation=0
 try{enabled=localStorage.getItem(disabled)!=='1'}catch{privateOnly=true}
 function entries(){
  if(privateOnly)return []
  try{
   const raw=localStorage.getItem(namespace)
   if(!raw)return []
   const all=raw.length<=limit?JSON.parse(raw):[]
   const valid=isList(all)?all.filter(e=>e&&typeof e.id==='string'&&e.id.length===64&&
    typeof e.source==='string'&&e.source.length<=48000&&modes.includes(e.mode)&&
    (Object.hasOwn(modelFiles,e.model)||e.model==='native')&&e.rev===revisionOf(e.model)&&
    Number.isFinite(e.time)&&Date.now()-e.time>=0&&Date.now()-e.time<ttl).slice(0,16):[]
   if(valid.length!==all?.length)save(valid)
   return valid
  }catch{return []}
 }
 function save(list){
  let data=JSON.stringify(list)
  while(data.length>limit){list.pop();data=JSON.stringify(list)}
  try{localStorage.setItem(namespace,data)}catch{privateOnly=true}
 }
 const revisionOf=model=>modelFiles[model]?.key||'native'
 async function key(q){
  const raw=q.trim().normalize('NFC')
  try{
   const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw))
   return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
  }catch{privateOnly=true;return raw}
 }
 function remember(k,v,map){
  map.delete(k);map.set(k,v)
  if(map.size>16)map.delete(map.keys().next().value)
 }
 function matches(e,id,mode,model){
  return e.id===id&&(!mode||e.mode===mode)&&(!model||e.model===model)
 }
 async function lookup(q,mode,model){
  if(!enabled||!q)return
  const ticket=generation
  const id=await key(q)
  if(!enabled||ticket!==generation)return
  const list=privateOnly?[...memory.values()].reverse():entries()
  const index=list.findIndex(e=>matches(e,id,mode,model)&&Date.now()-e.time<ttl)
  if(index<0)return
  const e=list[index]
  list.splice(index,1)
  try{
   // Storage may be stale or manually changed. Validate as on first use.
   const trace=traceCache.get(draftRequest(e.source,e.mode,q,true))
   if(draftWarning(q,trace))throw new LabError('Đầu vào đã thay đổi.')
  }catch{
   memory.delete(e.id+e.mode+e.model)
   if(!privateOnly)save(list)
   return
  }
  if(!privateOnly&&index)save([e,...list])
  if(privateOnly)remember(e.id+e.mode+e.model,e,memory)
  return e
 }
 async function accept(q,mode,model,source){
  if(!enabled||!q||!model||!modes.includes(mode)||!source||source.length>48000)return
  const ticket=generation
  const id=await key(q)
  if(!enabled||ticket!==generation)return
  const e={id,mode,model,rev:revisionOf(model),source,time:Date.now()}
  if(!privateOnly)save([e,...entries().filter(v=>!matches(v,id,mode,model))].slice(0,16))
  if(privateOnly)remember(id+mode+model,e,memory)
 }
 function forget(){
  generation++
  memory.clear();questions.clear();traceCache.clear();rankings.clear()
 }
 function clear(){
  forget()
  try{localStorage.removeItem(namespace)}catch{privateOnly=true}
 }
 globalThis.addEventListener?.('storage',e=>{
  if(e.key===disabled)enabled=e.newValue!=='1'
  if(!enabled||e.key===null||e.key===namespace&&e.newValue===null)forget()
 })
 return {lookup,accept,clear,enabled:()=>enabled,privateOnly:()=>privateOnly,
  set(value){
   enabled=value
   if(!enabled)clear()
   try{if(enabled)localStorage.removeItem(disabled);else localStorage.setItem(disabled,'1')}catch{privateOnly=true}
  },
  answer(key){return enabled?questions.get(key):undefined},
  explain(key,value){if(enabled)remember(key,value,questions)}
 }
})()
