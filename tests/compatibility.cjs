// Optional direct comparison against a separate, trusted build of 8739ea0.
// node tests/compatibility.cjs ../baseline
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const {loadCatalog} = require('../scripts/catalog.cjs')
const fixture = require('./fixtures/catalog-576.json')

if (!process.argv[2]) throw Error('Supply the directory containing a local build of '+fixture.revision)
const base = path.resolve(process.argv[2])
const read = file => fs.readFileSync(path.join(base,file),'utf8')
const core = read('Mo-phong.html').split('<script>')[2].split('const storeKey=')[0]
  .replace(/const \$=id=>[\s\S]*?const subjects=/,'const subjects=')
const previous = vm.runInNewContext(core+'\n;({order,lessons,courses})')
const current = loadCatalog()
const app = read('src/app.js')
const legacy = app.slice(app.indexOf('const legacyNumbers='),app.indexOf('// Share in-flight requests'))
const location = {}
const route = vm.runInNewContext(legacy+'\nroute',{order:previous.order,location})
const count = previous.order.length

// The two books occupy distinct JS realms, so compare serialized data only.
const compare = (a,b,description) => assert.equal(JSON.stringify(a),JSON.stringify(b),description)
assert.equal(count,576)
compare(previous.order,current.order.filter(id=>id<=count),'Relative order')
previous.courses.forEach((ids,c)=>compare(ids,current.courses[c].filter(id=>id<=count),'Chapter '+(c+1)))
for (let id=1;id<=count;id++) {
  location.hash = '#lesson-'+id
  assert.equal(route(),fixture.aliases[id-1],location.hash)
  const old = previous.lessons[id], next = current.lessons[id]
  assert.equal(old.title,fixture.lessons[id])
  for (const key of ['title','intro','alias','steps','formula','reading','params','detail','quiz','review','trial','code'])
    compare(old[key],next[key],id+' '+key)
  for (const [key,overrides] of [['sample',{}],['exercise',old.review.inputs]]) {
    const values = {...Object.fromEntries(old.params.map(p=>[p.name,p.value])),...overrides}
    compare(old.sim({...values}),next.sim({...values}),id+' '+key)
  }
}
console.log('576 legacy links, chapter order, texts, parameters, questions and 1,152 traces unchanged')
