const graphicsFiles=/*three-url*/null
const termURLs=/*term-urls*/null
// Share in-flight requests across lessons, rooms and the AI lab.
const fetching=new Map()
function loadTerms(at){
 if(guides[at].pattern)return
 return loadAsset(termURLs[at],()=>!!guides[at].pattern)
}
function loadSpace(){
 if(globalThis.THREE&&typeof makeStudio==='function')return
 return loadAsset(graphicsFile(graphicsFiles),()=>globalThis.THREE&&typeof makeStudio==='function')
}
// The modules replace catalog entries. Keep the original URL and family for
// retrying an interrupted load and only touch lessons from that one module.
const assetsByLesson=lessons.map(l=>({pack:l?.pack,family:l?.family}))
const packMembers=new Map()
assetsByLesson.forEach(({pack},id)=>{
 if(!pack)return
 if(!packMembers.has(pack))packMembers.set(pack,[])
 packMembers.get(pack).push(id)
})
function loadAsset(file,ready){
 if(fetching.has(file))return fetching.get(file)
 const script=document.createElement('script')
 script.src=(document.documentElement.hasAttribute('data-cpu')?'../':'')+file
 let timeout
 const pending=new Promise((resolve,reject)=>{
  timeout=setTimeout(()=>reject(Error('Tải quá lâu')),18000)
  script.onerror=()=>reject(Error('Lỗi kết nối'))
  script.onload=()=>{
   try{if(ready())resolve();else reject(Error('Thiếu nội dung'))}catch(error){reject(error)}
  }
 }).finally(()=>{
  clearTimeout(timeout)
  script.onerror=script.onload=null
  fetching.delete(file);script.remove()
 })
 fetching.set(file,pending)
 document.head.append(script)
 return pending
}
function lessonReady(id){
 const lesson=lessons[id]
 return lesson?.sim&&models[id]&&lesson.reading&&lesson.review?.solution?.length
}
function loadLesson(n){
 if(lessonReady(n))return
 const {pack}=assetsByLesson[n]
 return loadAsset(pack,()=>{
  for(const i of packMembers.get(pack)){
   if(!lessonReady(i))return false
   lessons[i].family=assetsByLesson[i].family
  }
  return true
 })
}
