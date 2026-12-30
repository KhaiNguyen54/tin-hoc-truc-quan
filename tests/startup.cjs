// Exercise the actual generated hints for every direct link, with and without
// the CPU page's extra path prefix. A preloaded file must match the loader.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const read=path=>fs.readFileSync('public/'+path,'utf8')

module.exports=function checkStartup(core,main){
 const book=vm.createContext()
 const {lessons,order,chapterOf,termURLs,graphicsFiles,guides,focusTerms,tracks,trackHash,lessonHash}=vm.runInContext(
  core+'\n;({lessons,order,chapterOf,termURLs,graphicsFiles,guides,focusTerms,tracks,trackHash,lessonHash})',book)
 const labURL=JSON.parse(main.match(/const labURL=(".+?")/)[1])
 const roomFiles=JSON.parse(main.match(/const roomFiles=(\{.*\})/)[1])
 assert.equal(termURLs.length,10)
 assert.equal(new Set(termURLs).size,termURLs.length)
 assert.equal(Object.keys(focusTerms).length,0)
 for(const [i,file] of termURLs.entries()){
  assert.ok(!guides[i].terms)
  vm.runInContext(read(file),book)
  const {terms,lookup}=guides[i]
  assert.ok(Object.keys(terms).length)
  for(const term in terms)assert.equal(lookup.get(term),term)
 }
 assert.equal(Object.keys(focusTerms).length,192)
 for(const [id,word] of Object.entries(focusTerms)){
  assert.ok(guides[chapterOf[id]].terms[word],'Missing chapter term for '+id)
 }
 const common=['BoxGeometry','CanvasTexture','Color','CylinderGeometry','DirectionalLight','Group',
  'HemisphereLight','Matrix4','Mesh','MeshPhongMaterial','OrthographicCamera','Plane','Raycaster',
  'SRGBColorSpace','Scene','SphereGeometry','Sprite','SpriteMaterial','Vector2','Vector3']
 for(const mode of ['cpu','gpu']){
  const name=graphicsFiles[mode]
  const t=vm.runInNewContext(read(name)+'\nTHREE')
  assert.equal(t.REVISION,'160')
  for(const key of common)assert.ok(t[key],mode+' is missing '+key)
  assert.equal(!!t.WebGLRenderer,mode==='gpu')
 }
 assert.ok(read(graphicsFiles.cpu).length<read(graphicsFiles.gpu).length/2)
 for(const prefix of ['','cpu/'])for(const mode of ['gpu','cpu']){
  const threeURL=graphicsFiles[mode]
  const page=read(prefix+'index.html')
  const script=new vm.Script(page.match(/<script id="preload">([\s\S]*?)<\/script>/)[1])
  const location={hash:''},links=[]
  let canvases=0
  const document={head:{append:link=>links.push(link)},createElement(tag){
   if(tag!=='canvas')return {tag}
   canvases++
   return {getContext:()=>mode==='gpu'?{}:null}
  }}
  const tab=vm.createContext({location,document,navigator:{},matchMedia:()=>({matches:false})})
  function check(hash,expected){
   location.hash=hash
   links.length=0
   canvases=0
   script.runInContext(tab)
   if(expected.includes(threeURL)){
    assert.equal(tab.graphicsFile(graphicsFiles),threeURL)
    assert.equal(canvases,1,'The asset loader must reuse the preloader canvas')
   }else assert.equal(canvases,0,'No WebGL probe for '+hash)
   assert.deepEqual(links,expected.map(file=>({
    tag:'link',rel:'preload',as:'script',href:(prefix?'../':'')+file
   })),prefix+hash)
  }
  function forLesson(id){
   const item=lessons[id],files=[item.pack,termURLs[chapterOf[id]]]
   if(!item.flat)files.push(threeURL)
   return files
  }
  for(const id of order){
   check('#bai-'+id,forLesson(id))
   check('#thu-suc-'+id,forLesson(id))
  }
  check('',[])
  check('#lo-trinh',forLesson(17))
  check('#chuyen-de',forLesson(577))
  for(const {hash,path} of Object.values(guides))check(hash,forLesson(path[0][0]))
  for(const t of tracks){
   check(trackHash(t),forLesson(t.ids[0]))
   for(const id of t.ids)check(lessonHash(id,t),forLesson(id))
   check(lessonHash(order.find(id=>!t.ids.includes(id)),t),[])
  }
  for(const path of ['#phong-ai','#lab-ai','#phong-ai/avl','#lab-ai/a-star'])check(path,[threeURL,labURL])
  for(const [slug,file] of Object.entries(roomFiles))check('#phong-'+slug,[file])
  for(const hash of ['#phong-ai/a/b','#phong-unknown','#phong-constructor','#lo-trinh-toan',
   '#chuyen-de-constructor','#chuyen-de-nlp/bai-0','#bai-0','#bai-769','#bai-1/2','#thu-suc-x','#lesson-24'])check(hash,[])
 }
 console.log('Checked CPU and WebGL preloads for lessons, tracks, labs and rooms, CPU paths and chapter glossaries')
}
