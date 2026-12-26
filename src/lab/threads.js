// Switching isolation requires a navigation. Carry over just this tab's
// experiment and pending question, without putting user data into the URL.
const transferKey='tin-hoc.lab.cpu.once'
function offerThreads(next,valid){
 if(globalThis.crossOriginIsolated||!globalThis.isSecureContext||
    !(navigator.hardwareConcurrency>2)||typeof WebAssembly!=='object'||
    !labURL||!/^https?:$/.test(location.protocol))return
 try{if(!navigator.serviceWorker)return}catch{return}
 const b=el('Multi'),cpu=document.documentElement.hasAttribute('data-cpu')
 b.hidden=false
 b.onclick=async()=>{
  b.disabled=true
  let timer
  try{
   const dest=new URL(cpu?'./':'cpu/',location.href)
   dest.hash=location.hash
   const registration=await navigator.serviceWorker.register(new URL('worker.js',dest),{scope:new URL('./',dest).href,updateViaCache:'none'})
   const worker=registration.active||registration.installing||registration.waiting
   if(!worker)throw new Error()
   if(worker.state!=='activated')await new Promise((resolve,reject)=>{
    timer=setTimeout(reject,10000)
    worker.addEventListener('statechange',()=>{
     if(worker.state==='activated')resolve()
     if(worker.state==='redundant')reject()
    })
   })
   if(!valid())return
   sessionStorage.setItem(transferKey,JSON.stringify({time:Date.now(),next,request:requestOf(current),position,query:el('Query').value}))
   if(cpu)location.reload()
   else location.assign(dest)
  }catch{
   if(valid()){b.disabled=false;note('Chưa mở được chế độ đa luồng. Bạn vẫn có thể chọn Qwen để chạy trong thẻ này.')}
  }finally{clearTimeout(timer)}
 }
}
function resumeThreads(){
 if(!document.documentElement.hasAttribute('data-cpu'))return false
 try{
  const raw=sessionStorage.getItem(transferKey)
  if(!raw)return false
  sessionStorage.removeItem(transferKey)
  const state=JSON.parse(raw)
  if(!(Math.abs(Date.now()-state.time)<60000)||!state.next||typeof state.next!=='object')return false
  const {query,question,mode}=state.next
  if(query!=null&&(typeof query!=='string'||!['plan','python','story'].includes(mode)))return false
  if(question!=null&&typeof question!=='string')return false
  display(traceCache.get(state.request),state.position)
  el('Query').value=state.query||''
  if(question){selectTab('ask');el('AskInput').value=question}
  modelDialog({query,mode,question,device:'cpu'})
  if(cpuThreads()===1){
   el('Multi').hidden=true
   note('Trình duyệt chưa bật được đa luồng. Bạn có thể tiếp tục với CPU một luồng.')
  }
  return true
 }catch{return false}
}
