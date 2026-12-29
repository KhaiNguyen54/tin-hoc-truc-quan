// Only a learner's explicit click can fetch the optional local inference engine.
// Keep trusted runtime bytes pinned, separate from plain text produced by the model.
const aiCache='tin-hoc-truc-quan.local-inference.v1'
const runtimeURL='https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/'
const engineFiles=[
 {url:runtimeURL+'index.min.js',mime:'text/javascript',hash:'gsf8j/S7uKa1xo9wZGzP8FEAXBhDMAGbufgRU6dpd00z+EiPr/HwoUeyEAi3dd1W'},
 {url:runtimeURL+'wasm/wllama.wasm',mime:'application/wasm',hash:'fTPrE/yOX/LDzbbPAhl2pgdbnUrPuFEgZEmRPZy4MxPKCJjQ+m+0LGQr5KqXUe1z'}
]
function modelFile(size,rev,bytes){
 const model='Qwen2.5-Coder-'+size+'B-Instruct-GGUF'
 return {name:'Qwen2.5 Coder '+size+'B',key:rev+'.gguf',bytes,url:'https://huggingface.co/Qwen/'+model+'/resolve/'+rev+'/'+model.toLowerCase().replace('-gguf','-q4_k_m.gguf')}
}
const modelFiles={
 small:modelFile('0.5','ebb2015119c907b064c512bf053e945850b5875f',491400064),
 large:modelFile('1.5','f86cb2c1fa58255f8052cc32aeede1b7482d4361',1117320768)
}

const modelStorage=(()=>{
 const fetchOptions=signal=>({signal,credentials:'omit',referrerPolicy:'no-referrer'})
 async function cache(){
  try{return await caches.open(aiCache)}catch{return null}
 }
 async function modelDir(create=false){
  try{
   const root=await navigator.storage.getDirectory()
   return await root.getDirectoryHandle(aiCache,{create})
  }catch{return null}
 }
 // Browser quotas can be smaller than storage.estimate() reports. Each
 // segment commits independently, so a failed last write cannot lose 1 GB.
 const partSize=16*1024*1024
 async function diskFile(dir,info){
  if(!dir)return
  try{
   const legacy=await (await dir.getFileHandle(info.key)).getFile()
   if(legacy.size===info.bytes&&await legacy.slice(0,4).text()==='GGUF')return legacy
  }catch{}
  const parts=[]
  for(let offset=0;offset<info.bytes;offset+=partSize){
   try{
    const part=await (await dir.getFileHandle(info.key+'.'+offset)).getFile()
    if(part.size!==Math.min(partSize,info.bytes-offset))break
    if(!offset&&await part.slice(0,4).text()!=='GGUF')break
    parts.push(part)
   }catch{break}
  }
  if(parts.length)return new Blob(parts)
 }
 async function cached(){
  const saved=new Map(),dir=await modelDir()
  try{for(const k of await (await cache()).keys())saved.set(k.url,1)}catch{}
  for(const info of Object.values(modelFiles)){
   const f=await diskFile(dir,info)
   if(f&&!saved.has(info.url))saved.set(info.url,f.size/info.bytes)
  }
  return saved
 }
 // A copy may be cleared in another tab after the picker opens. A button
 // promising local use is never consent to start a new network transfer.
 function requireDownload(allowed){
  if(!allowed)fail('Bản lưu chưa đủ hoặc đã thay đổi. Trở lại để xem dung lượng và xác nhận trước khi tải.')
 }
 async function runtime(info,signal,store,allowDownload){
  // Recheck the digest even for previously stored JS and WebAssembly.
  for(const local of [true,false]){
   let blob
   if(local){
    try{blob=await (await store?.match(info.url))?.blob()}catch{}
    if(!blob)continue
   }else{
    requireDownload(allowDownload)
    const r=await fetch(info.url,fetchOptions(signal))
    if(!r.ok)fail('Không tải được bộ chạy AI ('+r.status+').')
    blob=await r.blob()
   }
   signal.throwIfAborted()
   const digest=await crypto.subtle.digest('SHA-384',await blob.arrayBuffer())
   if(btoa(String.fromCharCode(...new Uint8Array(digest)))!==info.hash){
    if(local){await store.delete(info.url).catch(()=>{});continue}
    fail('Bộ chạy không đúng phiên bản. Hãy kiểm tra kết nối và thử lại.')
   }
   if(!local&&store)try{await store.put(info.url,new Response(blob))}catch{}
   return blob.slice(0,blob.size,info.mime)
  }
 }
 async function responseFor(info,signal,start){
  const opts=fetchOptions(signal)
  if(start){
   // Never append an opaque, truncated or misaligned range to an existing GGUF.
   try{
    const r=await fetch(info.url,{...opts,headers:{Range:'bytes='+start+'-'}})
    if(r.status===206&&r.headers.get('Content-Range')==='bytes '+start+'-'+(info.bytes-1)+'/'+info.bytes)return [r,start]
    if(r.status===200)return [r,0]
    await r.body?.cancel()
   }catch{signal.throwIfAborted()}
  }
  const r=await fetch(info.url,opts)
  if(r.status!==200)fail('Máy chủ tải mô hình trả về lỗi '+r.status+'.')
  return [r,0]
 }
 async function download(info,signal,progress,store,allowDownload){
  const dir=await modelDir(true),previous=await diskFile(dir,info)
  signal.throwIfAborted()
  if(previous?.size===info.bytes)return previous
  let hit
  try{hit=await (await store?.match(info.url))?.blob()}catch{}
  if(hit?.size===info.bytes&&await hit.slice(0,4).text()==='GGUF')return hit
  if(hit)await store.delete(info.url).catch(()=>{})
  requireDownload(allowDownload)
  let writable=!!dir
  try{
   const {usage,quota}=await navigator.storage.estimate()
   if(quota-usage<info.bytes-(previous?.size||0))writable=false
  }catch{}
  const [response,start]=await responseFor(info,signal,previous?.size)
  if(!response.body)fail('Trình duyệt không hỗ trợ tải theo luồng.')
  const parts=start?[previous]:[]
  let loaded=start,percent=-1,offset=start,chunks=[],size=0
  async function flush(){
   const blob=new Blob(chunks)
   if(!offset&&await blob.slice(0,4).text()!=='GGUF')fail('Định dạng mô hình không đúng. Kiểm tra lại kết nối.')
   let part=blob,out
   if(writable)try{
    const handle=await dir.getFileHandle(info.key+'.'+offset,{create:true})
    out=await handle.createWritable()
    await out.write(blob)
    await out.close()
    part=await handle.getFile()
   }catch{
    await out?.abort().catch(()=>{})
    // Quota or permission changed. Keep the tail as browser-managed blobs.
    // Do not restart the transfer or throw away the persisted prefix.
    writable=false
   }
   parts.push(part);offset+=size;size=0;chunks=[]
  }
  await response.body.pipeTo(new WritableStream({
   async write(chunk){
    loaded+=chunk.byteLength
    if(loaded>info.bytes)fail('Dung lượng mô hình không khớp.')
    const p=Math.floor(100*loaded/info.bytes)
    if(p!==percent)progress((start?'Tải tiếp ':'Tải mô hình ')+p+'% · '+Math.floor(loaded/1e6)+' / '+Math.ceil(info.bytes/1e6)+' MB'+
     (writable?'':' · dùng tạm trong phiên'))
    percent=p
    for(let at=0;at<chunk.byteLength;){
     const n=Math.min(partSize-size,chunk.byteLength-at)
     chunks.push(chunk.subarray(at,at+n))
     size+=n;at+=n
     if(size===partSize)await flush()
    }
   }
  }),{signal})
  if(loaded!==info.bytes)fail('Tải chưa đủ dữ liệu mô hình. Hãy thử lại.')
  if(size)await flush()
  const file=new Blob(parts)
  signal.throwIfAborted()
  if(file.size!==info.bytes||await file.slice(0,4).text()!=='GGUF')fail('Tệp mô hình chưa đủ hoặc không đúng phiên bản. Hãy thử lại.')
  if(!dir&&store)try{await store.put(info.url,new Response(file))}catch{}
  return file
 }
 async function files(info,signal,progress,allowDownload=false){
  const store=await cache()
  progress('Đang kiểm tra bộ chạy AI…')
  const [lib,binary]=await Promise.all(engineFiles.map(f=>runtime(f,signal,store,allowDownload)))
  signal.throwIfAborted()
  progress('Đang kiểm tra dữ liệu mô hình…')
  const read=()=>download(info,signal,progress,store,allowDownload)
  // Two tabs selecting the same model share one disk download.
  const weights=navigator.locks?await navigator.locks.request(aiCache+info.key,{signal},read):await read()
  signal.throwIfAborted()
  return {lib,binary,weights}
 }
 async function clear(){
  if(await modelDir())await (await navigator.storage.getDirectory()).removeEntry(aiCache,{recursive:true})
  if(globalThis.caches)await caches.delete(aiCache)
 }
 return {cached,files,clear}
})()
