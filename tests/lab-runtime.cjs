// Run the published lab's cache and device code against small local fixtures.
// No GPU, outside service, model download or API key is required in CI.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {createHash}=require('node:crypto')
const read=file=>fs.readFileSync('public/'+file,'utf8')
const book=read(read('index.html').match(/src="(assets\/book-[\da-f]+\.js)"/)[1])
const src=read(book.match(/const labURL="(assets\/ai-lab-[\da-f]+\.js)"/)[1])
const api='answers,modelStorage,aiCache,engineFiles,modelFiles,localModel,planFormat,cpuThreads,gpuSupport'
const factory=vm.runInThisContext('(function(globalThis,navigator,localStorage,fetch,caches,runtime){let aiLab;function toast(){}\n'+
 src.replace('return {enter,leave}','return {'+api+'}')
  .replace('await import(url)','runtime')
  .replace('const partSize=16*1024*1024','const partSize=16')+'\nreturn aiLab})')
const data='GGUF'+'0123456789'.repeat(4)
const signal=()=>new AbortController().signal
const noop=()=>{}
function make(){
 const storage=new Map(),disk=new Map(),http=new Map(),requests=[],events=[],loads=[]
 const state={storage,disk,requests,events,loads,http}
 const local={
  getItem:k=>storage.get(k)??null,
  setItem:(k,v)=>{if(state.block)throw Error('no space');storage.set(k,v)},
  removeItem:k=>storage.delete(k)
 }
 const dir={
  async getFileHandle(key,opts){
   if(!disk.has(key)&&!opts?.create)throw Error('not found')
   return {async getFile(){return disk.get(key)},async createWritable(){
    let body
    return {async write(blob){
     if(state.quota===disk.size)throw new DOMException('quota','QuotaExceededError')
     body=blob
    },async close(){disk.set(key,body)},async abort(){body=undefined}}
   }}
  }
 }
 const httpStore={
  async match(key){return http.has(key)?new Response(http.get(key)):undefined},
  async put(key,response){http.set(key,await response.blob())},
  async delete(key){http.delete(key)},async keys(){return [...http.keys()].map(url=>({url}))}
 }
 const caches={async open(){return httpStore},async delete(){http.clear()}}
 const adapter={limits:{maxStorageBufferBindingSize:2**31,maxBufferSize:2**31},info:{}}
 const nav={hardwareConcurrency:8,gpu:{async requestAdapter(){return adapter}},
  storage:{async estimate(){return {usage:0,quota:2**33}},async getDirectory(){return {getDirectoryHandle:async()=>dir,removeEntry:async()=>disk.clear()}}}}
 const globals={crypto,WebAssembly:{Suspending:true},caches,navigator:nav,crossOriginIsolated:false}
 const app=factory(globals,nav,local,async (url,opts)=>{
  const range=opts.headers?.Range
  requests.push({url,range})
  opts.signal.throwIfAborted()
  if(state.offline)throw Error('offline')
  if(url.includes('jsdelivr'))return new Response(state.badRuntime?'tamper':'runtime')
  if(state.partial)return new Response(data.slice(0,20))
  if(range){
   const n=Number(range.match(/\d+/)[0])
   if(state.fullInstead)return new Response(data)
   return new Response(data.slice(n),{status:206,headers:{'Content-Range':'bytes '+(state.misaligned?0:n)+'-'+(data.length-1)+'/'+data.length}})
  }
  return new Response(state.wrongMagic?data.replace('GGUF','nope'):data)
 },caches,{Wllama:class{
  constructor(paths,options){this.options=options}
  setCompat(compat){assert.equal(compat,null)}
  async loadModel([blob],opts){
   assert.equal(await blob.text(),data)
   loads.push(opts)
   this.opts=opts
   if(state.blockLoad)return new Promise(resolve=>{state.unblock=resolve})
   if(opts.n_gpu_layers){
    if(state.initError)throw Error('no memory')
    this.options.logger.log('load_tensors: offloaded 29/29 layers to GPU')
    this.options.logger.log('load_tensors: '+(state.silent?'CPU':'WebGPU0')+' model buffer size = 1059.89 MiB')
   }
   if(state.noThreads&&opts.n_threads>1)throw Error('pthreads failed')
  }
  getNumThreads(){return this.opts.n_threads}
  async createChatCompletion(opts){
   assert.equal(opts.cache_prompt,true)
   assert.equal(opts.stream,true)
   if(state.deviceLost&&this.opts.n_gpu_layers){
    opts.onData({choices:[{delta:{content:'discard'}}]})
    this.options.logger.error('ggml_webgpu: Device lost! Reason: lost')
    return
   }
   if(opts.response_format?.type==='json_schema'){
    const {schema}=opts.response_format.json_schema
    assert.ok(schema.properties.algorithm.enum.includes('dijkstra'))
    opts.onData({choices:[{delta:{content:'{"algorithm":"dijkstra"}'}}]})
   }else for(const content of ['print(','34)'])opts.onData({choices:[{delta:{content}}]})
  }
  async exit(){events.push('exit')}
 }})
 const hash=createHash('sha384').update('runtime').digest('base64')
 for(const file of app.engineFiles)file.hash=hash
 app.modelFiles.large.bytes=data.length
 const weights=(allowed=true)=>app.modelStorage.files(app.modelFiles.large,signal(),noop,allowed).then(r=>r.weights.text())
 const load=(device='auto',token=signal())=>app.localModel.load('large',token,noop,device,true)
 return Object.assign(state,app,{load,weights,adapter,nav,globals})
}
async function devices(){
 const s=make()
 assert.equal(s.cpuThreads(),1)
 s.globals.crossOriginIsolated=true
 assert.equal(s.cpuThreads(),4)
 s.adapter.info.isFallbackAdapter=true
 assert.match((await s.gpuSupport()).reason,/phần mềm/)
 s.adapter.info={}
 await s.load()
 assert.ok(s.loads[0].n_gpu_layers>0)
 assert.equal(s.loads[0].n_parallel,1)
 assert.match(s.localModel.current(),/1.5B · WebGPU/)
 assert.equal(await s.localModel.prompt('Tìm đường trên đồ thị',signal(),noop,'plan'),'{"algorithm":"dijkstra"}')
 s.deviceLost=true
 const report=[]
 const result=await s.localModel.prompt('Test',signal(),(label,text)=>report.push(text))
 assert.equal(result,'print(34)')
 assert.ok(report.includes('discard')&&report.includes('print('))
 assert.match(s.localModel.current(),/CPU 4/)
 assert.equal(s.requests.length,3,'device fallback must not download again')
 assert.equal(s.events.length,1)
 await s.localModel.release()
 s.offline=true
 await s.load()
 assert.equal(s.loads.at(-1).n_gpu_layers,0)
 assert.equal(s.requests.length,3)
 await s.localModel.clear()
 assert.equal(s.disk.size+s.http.size,0)
 const fallback=make()
 fallback.globals.crossOriginIsolated=true;fallback.initError=true;fallback.noThreads=true
 await fallback.load('gpu')
 assert.deepEqual(fallback.loads.map(x=>[x.n_gpu_layers,x.n_threads]),[[99,4],[0,4],[0,1]])
 assert.match(fallback.localModel.current(),/CPU 1/)
 const silent=make()
 silent.silent=true
 await silent.load()
 assert.doesNotMatch(silent.localModel.current(),/WebGPU/)
 const cpu=make()
 cpu.nav.gpu.requestAdapter=()=>{throw Error('broken')}
 await cpu.load('cpu')
 assert.equal(cpu.loads[0].n_gpu_layers,0)
 const canceled=make(),control=new AbortController()
 canceled.blockLoad=true
 const loading=canceled.load('auto',control.signal)
 while(!canceled.unblock)await new Promise(resolve=>setImmediate(resolve))
 control.abort()
 await assert.rejects(loading,{name:'AbortError'})
 canceled.unblock()
 assert.equal(canceled.events.length,1)
 assert.equal(canceled.localModel.current(),'')
 canceled.blockLoad=false
 await canceled.load()
 assert.match(canceled.localModel.current(),/WebGPU/)
}
async function downloads(){
 for(const behavior of ['normal','fullInstead','misaligned']){
  const s=make()
  s.partial=true
  await assert.rejects(s.weights(),/chưa đủ/)
  assert.equal(s.disk.size,1)
  s.partial=false;s[behavior]=true
  assert.equal(await s.weights(),data)
  assert.equal(s.requests[3].range,'bytes=16-')
  assert.equal(s.requests.length,behavior==='misaligned'?5:4)
  s.offline=true
  assert.equal(await s.weights(),data)
 }
 const s=make()
 s.quota=1
 assert.equal(await s.weights(),data)
 assert.equal(s.disk.size,1,'keep committed prefix')
 s.quota=Infinity
 assert.equal(await s.weights(),data)
 assert.equal(s.requests.at(-1).range,'bytes=16-')
 const corrupt=make()
 corrupt.wrongMagic=true
 await assert.rejects(corrupt.weights(),/Định dạng/)
 assert.equal(corrupt.disk.size,0)
 const invalid=make()
 invalid.badRuntime=true
 await assert.rejects(invalid.weights(),/phiên bản/)
 assert.ok(!invalid.requests.some(r=>r.url.includes('huggingface')))
 const fresh=make()
 await assert.rejects(fresh.weights(false),/xác nhận/)
 assert.equal(fresh.requests.length,0,'no runtime without consent')
 await fresh.weights()
 const count=fresh.requests.length
 assert.equal(await fresh.weights(false),data)
 fresh.disk.clear()
 await assert.rejects(fresh.weights(false),/xác nhận/)
 assert.equal(fresh.requests.length,count,'missing weights do not trigger a silent download')
 const old=make()
 old.disk.set(old.modelFiles.large.key,new Blob([data]))
 assert.equal(await old.weights(),data)
 assert.equal(old.requests.length,2)
 const ram=make()
 ram.nav.storage=null
 assert.equal(await ram.weights(),data)
 ram.offline=true
 assert.equal(await ram.weights(),data)
}
async function answers(){
 const {answers:a,storage,modelFiles}=make(),q='Đếm [1, 2]',src='a=[1,2]\nprint(len(a))'
 await a.accept(q,'python','large',src)
 assert.equal((await a.lookup('  '+q.normalize('NFD'),'python','large')).source,src)
 assert.equal(await a.lookup(q,'python','small'),undefined)
 assert.equal(await a.lookup(q,'story'),undefined)
 assert.equal(await a.lookup('Đếm [2, 1]','python'),undefined)
 const [k]=storage.keys()
 assert.ok(!storage.get(k).includes(q))
 let entries=JSON.parse(storage.get(k))
 entries[0].source='import os'
 storage.set(k,JSON.stringify(entries))
 assert.equal(await a.lookup(q),undefined)
 for(let i=0;i<25;i++)await a.accept('p'+i,'python','large','print('+i+')')
 assert.equal(JSON.parse(storage.get(k)).length,16)
 assert.equal(await a.lookup('p0'),undefined)
 assert.ok(await a.lookup('p9'))
 await a.accept('keep','python','large','print(12)')
 assert.equal(await a.lookup('p10'),undefined)
 entries=JSON.parse(storage.get(k));entries[0].time-=8*86400000
 storage.set(k,JSON.stringify(entries))
 assert.equal(await a.lookup('keep'),undefined)
 modelFiles.large.key='next revision'
 assert.equal(await a.lookup('p19'),undefined)
 storage.set(k,'{incomplete')
 assert.equal(await a.lookup('abc'),undefined)
 a.set(false);await a.accept(q,'python','large',src)
 assert.equal(await a.lookup(q),undefined)
 assert.ok(!storage.has(k))
 const blocked=make()
 blocked.block=true
 await blocked.answers.accept(q,'python','large',src)
 assert.equal((await blocked.answers.lookup(q)).source,src)
 blocked.answers.clear()
 assert.equal(await blocked.answers.lookup(q),undefined)
}
;(async()=>{
 await devices();await downloads();await answers()
 console.log('AI runtime: adapter, fallback, cancellation, resume, quota, validation and versioned cache OK')
})().catch(e=>{console.error(e);process.exitCode=1})
