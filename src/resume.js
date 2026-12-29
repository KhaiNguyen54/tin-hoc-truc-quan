// A tab may be discarded while a phone is in another app. Restore the last
// committed step only for a reload of that same entry. Shared URLs stay clean.
function takeResume(){
 try{
  const raw=sessionStorage.getItem(resumeKey)
  if(!raw)return
  sessionStorage.removeItem(resumeKey)
  const nav=performance.getEntriesByType?.('navigation')[0]
  if(!prefs.resume||raw.length>2048||(!document.wasDiscarded&&nav?.type!=='reload'))return
  const item=JSON.parse(raw)
  if(item?.path===location.pathname+location.hash&&order.includes(item.id))return item
 }catch{}
}
// Unlisted object edits and text (including the RISC-V editor) stay private.
// A few older boards have no form field. Validate their small numeric domains.
function validModelValue(p,v){
 if(!Number.isFinite(v))return false
 if(p.options)return Number.isInteger(v)&&v>=0&&v<p.options.length
 if(p.min!==undefined){
  const steps=(v-p.min)/(p.step||1)
  return v>=p.min&&v<=p.max&&Math.abs(steps-Math.round(steps))<=1e-6
 }
 if(!p.hidden)return false
 if(index===80&&['u','v'].includes(p.name))return Math.abs(v)<=2
 if(index===96&&p.name==='query')return Math.abs(v)<=2.5&&Number.isInteger(v*8)
 if(!Number.isSafeInteger(v))return false
 switch(p.name){
  case 'hdr':case 'branch':return v===0||v===1
  case 'goal':return v>=0&&v<25&&v!==20
  case 'walls':return v>=0&&v<2**25&&!(v&(1<<(index===21?12:20)))
  case 'board':return /^[1-6]{6}$/.test(String(v))
  case 'mask0':case 'mask1':case 'mask2':return v>0&&v<31
  case 'cell':return v>=11&&v<=57&&v%10>=1&&v%10<=7
  case 'obs':case 'bits':return v>=0&&v<(index===99?64:8)
  case 'x1':case 'x2':return index===31&&v>=0&&v<=5
  case 'b':return index===31&&v>=-2&&v<=2
  case 'flips0':case 'flips1':case 'flips2':return v>=0&&v<2**25
  case 'piece':return v>=0&&v<16
  case 'pixels0':case 'pixels1':case 'pixels2':return /^[0-8]{1,4}$/.test(String(v))
  default:return false
 }
}
function lessonSnapshot(hash){
  if(labOpened||!L||!frames)return
  const view=studio?.viewState()
  if(!view&&!pos&&L.params.every(p=>values[p.name]===p.value))return
  const data={}
  for(const p of L.params){
   const v=values[p.name]
   if(v===p.value)continue
   // Never serialize custom code, lab prompts or unbounded model internals.
   if(p.pattern){
    if(!new RegExp(p.pattern).test(v))return
    const numbers=v.trim().split(/[ ,]+/).map(Number)
    if(numbers.length!==5||!numbers.every(Number.isSafeInteger))return
    data[p.name]=numbers
   }else if(validModelValue(p,v))data[p.name]=v
   else return
  }
  return {id:index,path:location.pathname+hash,pack:assetsByLesson[index].pack,
          step:pos,count:frames.length,data,view}
}
function saveResume(){
 saveStudyState()
 try{
  sessionStorage.removeItem(resumeKey)
  if(!prefs.resume||!location.hash||route()!==index)return
  const snap=lessonSnapshot(location.hash)
  if(snap)sessionStorage.setItem(resumeKey,JSON.stringify(snap))
 }catch{}
}
function restoreResume(snapshot,fromStudy=false){
 if(!snapshot||snapshot.id!==index||
    snapshot.path!==location.pathname+(fromStudy?lessonHash(index,activeTrack):location.hash)||snapshot.pack!==assetsByLesson[index].pack||
    !Number.isSafeInteger(snapshot.step)||snapshot.step<0||snapshot.step>=snapshot.count||
    !snapshot.data||typeof snapshot.data!=='object'||Array.isArray(snapshot.data))return false
 const next=Object.fromEntries(L.params.map(p=>[p.name,p.value]))
 for(const [key,v] of Object.entries(snapshot.data)){
  const p=L.params.find(p=>p.name===key)
  if(!p)return false
  if(p.pattern){
   if(!Array.isArray(v)||v.length!==5||!v.every(Number.isSafeInteger))return false
   const numbers=v.join(', ')
   if(!new RegExp(p.pattern).test(numbers))return false
   next[key]=numbers
  }else{
   if(!validModelValue(p,v))return false
   next[key]=v
  }
 }
 if(next.goal!==undefined&&(next.walls&(1<<next.goal)))return false
 let restored
 try{restored=L.sim({...next})}catch{return false}
 if(restored.length!==snapshot.count)return false
 values=next
 inputs();calc(snapshot.step,restored)
 studio.restoreView(snapshot.view)
 if(!fromStudy)toast('Đã tiếp tục ở bước '+pos+' · Chọn Dữ liệu mẫu để bắt đầu lại.')
 return true
}
