// Deterministic teaching model, not a consensus implementation. A reachable
// coordinator serializes increments and keeps a durable receipt by request ID.
// Exactly W replicas acknowledge. Other replicas only catch up on explicit sync.
const replicas=(()=>{
 const nodes=['A','B','C']
 const live=(mask,first=0)=>nodes.map((_,i)=>(first+i)%3).filter(i=>!(mask&(1<<i)))
 const empty=()=>({versions:[0,0,0],latest:0,receipts:{}})
 function request(state,{action='write',mask=0,first=0,w=2,r=2,key='m1',fault='ok'}={}){
  const online=live(mask,first)
  const need=action==='write'?w:action==='read'?r:1
  const chosen=online.slice(0,need)
  const result=(status,reply=null,next=state,used=[])=>({state:next,status,reply,used,need,online})
  if(!online.length)return result('refused')
  if(online.length<need)return result('wait')
  if(action==='read')return result('read',Math.max(...chosen.map(i=>state.versions[i])),state,chosen)
  if(action==='sync'){
   const best=Math.max(...online.map(i=>state.versions[i]))
   return result('synced',best,{...state,versions:state.versions.map((v,i)=>online.includes(i)?best:v)},online)
  }
  if(fault==='before')return result('timeout')
  if(Object.hasOwn(state.receipts,key))return result('cached',state.receipts[key])
  const latest=state.latest+1
  const next={versions:state.versions.map((v,i)=>chosen.includes(i)?latest:v),
   latest,receipts:{...state.receipts,[key]:latest}}
  return fault==='after'?result('timeout',null,next,chosen):result('written',latest,next,chosen)
 }
 return {live,empty,request,nodes}
})()
