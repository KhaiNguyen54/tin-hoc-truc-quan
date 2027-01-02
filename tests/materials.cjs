// Optional comparison to a trusted local build before the worked examples,
// alternate trials and projects moved out of the shared script (f30f188).
// node tests/materials.cjs ../ban-f30f188
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
if(!process.argv[2])throw Error('Supply the folder containing the trusted reference Mo-phong.html')

const read=file=>fs.readFileSync(file,'utf8')
function core(js){
 return js.split('const storeKey=')[0].replace(/const \$=id=>[\s\S]*?const subjects=/,'const subjects=')
}
const api='({order,lessons,groupsByChapter,notebook,trialFor,guides})'
function portable(folder){
 const js=read(path.join(folder,'Mo-phong.html')).split('<script>')[2]
 const context=vm.createContext()
 vm.runInContext(core(js),context)
 const book=vm.runInContext(api,context)
 // The old runtime chose from per-subject arrays when opening a project.
 if(vm.runInContext('typeof archProjects!=="undefined"',context)){
  const projects=vm.runInContext('[archProjects,osProjects,netProjects,algoProjects,aiProjects,'+
   'mlProjects,dlProjects,...extraChapters.map(c=>c.projects)]',context)
  projects.forEach((items,i)=>book.guides[i].projects=items)
 }
 return book
}
function web(){
 const script=read('public/index.html').match(/src="(assets\/book-[a-f0-9]+\.js)"/)[1]
 const context=vm.createContext()
 vm.runInContext(core(read('public/'+script)),context)
 const book=vm.runInContext(api,context)
 // The browser keeps chapter membership from the catalog when packs
 // replace their entries. See loadLesson in src/assets.js.
 const families=book.lessons.map(l=>l?.family)
 const files=new Set(book.order.map(id=>book.lessons[id].pack))
 // Load out of reading order, in the same realm used by a long visit.
 for(const file of [...files,...vm.runInContext('termURLs',context)].reverse())
  vm.runInContext(read('public/'+file),context)
 for(const id of book.order)book.lessons[id].family=families[id]
 return book
}
const before=portable(process.argv[2])
assert.equal(before.order.length,768)
// Serialize across vm contexts to compare the contents, ignoring prototypes.
const plain=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v))
for(const [version,book] of [['offline',portable('.')],['web',web()]]){
 const same=(a,b,name)=>assert.deepEqual(plain(a),plain(b),version+' '+name)
 same(book.order,before.order,'lesson order')
 same(book.groupsByChapter,before.groupsByChapter,'chapter groups')
 let total=0
 for(const [chapter,guide] of Object.entries(before.guides)){
  same(book.guides[chapter].projects,guide.projects,'projects in chapter '+chapter)
  total+=guide.projects.length
 }
 assert.equal(total,156)
 for(const id of before.order){
  const a=before.lessons[id],b=book.lessons[id]
  for(const key of Object.keys(a))if(typeof a[key]!=='function')same(b[key],a[key],key+' '+id)
  same(book.notebook(id),before.notebook(id),'worked example '+id)
  same(book.trialFor(id),before.trialFor(id),'alternate trial '+id)
  for(const [name,inputs] of [['sample',{}],['exercise',a.review.inputs]]){
   const values={...Object.fromEntries(a.params.map(p=>[p.name,p.value])),...inputs}
   same(b.sim({...values}),a.sim({...values}),name+' trace '+id)
  }
 }
 console.log(version,book.order.length,'lessons, examples and trials,',total,'projects,',2*book.order.length,'traces OK')
}
