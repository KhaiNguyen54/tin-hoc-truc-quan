// Exercise the actual generated hints for every direct link, with and without
// the CPU page's extra path prefix. A preloaded file must match the loader.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const read=path=>fs.readFileSync('public/'+path,'utf8')

module.exports=function checkStartup(core,main){
 const book=vm.createContext()
 const {lessons,order,chapterOf,termURLs,threeURL,guides,focusTerms}=vm.runInContext(
  core+'\n;({lessons,order,chapterOf,termURLs,threeURL,guides,focusTerms})',book)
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
 for(const prefix of ['','cpu/']){
  const page=read(prefix+'index.html')
  const script=new vm.Script(page.match(/<script id="preload">([\s\S]*?)<\/script>/)[1])
  const location={hash:''},links=[]
  const document={head:{append:link=>links.push(link)},createElement:tag=>({tag})}
  const tab=vm.createContext({location,document})
  function check(hash,expected){
   location.hash=hash
   links.length=0
   script.runInContext(tab)
   assert.deepEqual(links,expected.map(file=>({
    tag:'link',rel:'preload',as:'script',href:(prefix?'../':'')+file
   })),prefix+hash)
  }
  for(const id of order){
   const item=lessons[id],files=[item.pack,termURLs[chapterOf[id]]]
   if(!item.flat)files.push(threeURL)
   check('#bai-'+id,files)
   check('#thu-suc-'+id,files)
   if(id===17)check('',files)
  }
  for(const [slug,file] of Object.entries(roomFiles))check('#phong-'+slug,[file])
  for(const hash of ['#phong-ai','#phong-unknown','#phong-constructor','#lo-trinh',
   '#chuyen-de','#bai-0','#bai-769','#bai-1/2','#thu-suc-x','#lesson-24'])check(hash,[])
 }
 console.log('Checked lesson and room preloads, CPU paths and chapter glossaries')
}
