// Keep the existing browser key so bookmarked lessons survive upgrades.
function bookPreferences(raw){
 const result={marks:[],passed:[],recent:[],last:null,voice:false,reduced:false,large:false,words:false,resume:true}
 try{
  const saved=JSON.parse(raw||'{}')
  for(const key of ['marks','passed'])if(Array.isArray(saved?.[key]))
   result[key]=[...new Set(saved[key].filter(id=>order.includes(id)))]
  for(const key of ['voice','reduced','large','words'])result[key]=saved?.[key]===true
  result.resume=saved?.resume!==false
  if(order.includes(saved?.last))result.last=saved.last
  if(Array.isArray(saved?.recent))result.recent=courses.map((ids,i)=>ids.includes(saved.recent[i])?saved.recent[i]:null)
 }catch{}
 return result
}
function readPreferences(){
 try{return localStorage.getItem(storeKey)}catch{canStore=false;return null}
}
// A second tab can save between two gestures. Apply the local edits to
// the newest saved copy. In particular do not bring back a removed bookmark.
function syncPreferences(){
 const raw=readPreferences()
 if(!canStore||raw===savedText)return
 const previous=bookPreferences(savedText),incoming=bookPreferences(raw)
 for(const key of ['marks','passed']){
  const old=new Set(previous[key]),now=new Set(prefs[key]),result=new Set(incoming[key])
  for(const id of old)if(!now.has(id))result.delete(id)
  for(const id of now)if(!old.has(id))result.add(id)
  prefs[key]=[...result]
 }
 for(let i=0;i<courses.length;i++)if((previous.recent[i]??null)===(prefs.recent[i]??null))
  prefs.recent[i]=incoming.recent[i]??null
 for(const k of ['last','voice','reduced','large','words','resume'])
  if(previous[k]===prefs[k])prefs[k]=incoming[k]
 savedText=raw
 updateMark();setPrefs()
 for(const input of all('#panel[open] input[data-pref]'))input.checked=prefs[input.dataset.pref]
 const label=$('progressCounts')
 if(label)label.textContent=progressCounts()
}
function save(){
 syncPreferences()
 try{
  const text=JSON.stringify(prefs)
  localStorage.setItem(storeKey,text)
  savedText=text
  return canStore=true
 }catch{return canStore=false}
}
function progressCounts(){
 return 'Đã trả lời đúng '+prefs.passed.length+' / '+total+' câu dự đoán · '+prefs.marks.length+' dấu trang'
}
function progressFile(){
 return {format:'tin-hoc-truc-quan',version:1,marks:prefs.marks,passed:prefs.passed,last:prefs.last}
}
function progressFromFile(raw){
 const data=JSON.parse(raw)
 if(data?.format!=='tin-hoc-truc-quan'||data.version!==1||
    data.last!==null&&!order.includes(data.last))throw Error()
 for(const key of ['marks','passed']){
  const a=data[key]
  if(!Array.isArray(a)||a.length>total||new Set(a).size!==a.length||!a.every(id=>order.includes(id)))throw Error()
 }
 return {marks:data.marks,passed:data.passed,last:data.last}
}
function addProgressTools(){
 const box=document.createElement('details')
 box.className='progressTools'
 box.innerHTML=`<summary>Sao lưu và nhập tiến độ</summary>
 <p id="progressCounts"></p>
 <p>Tệp JSON chỉ chứa bài gần nhất, dấu trang và các bài đã trả lời đúng. Bạn có thể mang tệp sang máy khác để học tiếp.</p>
 <div><button id="downloadProgress" class="primary">Tải tiến độ</button>
 <button id="chooseProgress">Chọn tệp để nhập</button></div>
 <input type="file" hidden id="progressFile" aria-label="Tệp tiến độ" accept=".json,application/json">
 <p role="status" aria-atomic="true" id="progressNotice"></p>
 <button class="primary" id="combineProgress" hidden>Gộp tiến độ</button>
 <button id="openLastLesson" hidden></button>`
 content.querySelector('hr').before(box)
 const file=$('progressFile'),notice=$('progressNotice'),merge=$('combineProgress'),last=$('openLastLesson')
 const warning='Trình duyệt chỉ giữ tiến độ trong tab này. Hãy tải tệp trước khi đóng.'
 const showCounts=()=>$('progressCounts').textContent=progressCounts()
 showCounts()
 if(!canStore){box.open=true;notice.textContent=warning}
 $('downloadProgress').onclick=()=>{
  syncPreferences()
  const url=URL.createObjectURL(new Blob([JSON.stringify(progressFile())],{type:'application/json'}))
  const download=document.createElement('a')
  download.href=url
  download.download='tin-hoc-tien-do-'+new Date().toISOString().slice(0,10)+'.json'
  download.click()
  setTimeout(()=>URL.revokeObjectURL(url),15000)
 }
 $('chooseProgress').onclick=()=>file.click()
 let ticket=0
 file.onchange=async()=>{
  const source=file.files[0]
  if(!source)return
  const current=++ticket
  file.value=''
  merge.hidden=last.hidden=true
  notice.textContent='Đang đọc tệp…'
  try{
   if(source.size>32768)throw Error()
   const incoming=progressFromFile(await source.text())
   if(ticket!==current||!panel.open||!box.isConnected)return
   const count=key=>incoming[key].filter(id=>!prefs[key].includes(id)).length
   const passed=count('passed'),marks=count('marks')
   if(incoming.last!==null){
    last.textContent='Mở bài trong tệp · '+lessons[incoming.last].title
    last.onclick=()=>{panel.close();go(incoming.last)}
   }
   if(!passed&&!marks){
    notice.textContent='Các kết quả và dấu trang trong tệp đều đã có trên máy này.'
    last.hidden=incoming.last===null
    return
   }
   notice.textContent='Có thể thêm '+passed+' câu đúng và '+marks+' dấu trang. Giữ nguyên dữ liệu hiện có.'
   merge.hidden=false
   merge.onclick=()=>{
    for(const key of ['passed','marks'])prefs[key]=[...new Set([...prefs[key],...incoming[key]])]
    const stored=save()
    updateMark();showCounts()
    merge.hidden=true
    last.hidden=incoming.last===null
    notice.textContent='Đã gộp tiến độ.'+(stored?'':' '+warning)
    ;(last.hidden?$('chooseProgress'):last).focus()
   }
  }catch{
   if(ticket===current)notice.textContent='Không đọc được tệp tiến độ. Chọn tệp JSON do sách xuất ra. Dữ liệu hiện tại vẫn được giữ nguyên.'
  }
 }
}
