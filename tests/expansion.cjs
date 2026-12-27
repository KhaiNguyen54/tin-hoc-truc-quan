const fs=require('node:fs'),vm=require('node:vm')
const baseline=require('./fixtures/catalog-576.json')
module.exports=({assert,lessons,order,courses,courseRoutes,guides,notebook})=>{
 const script=fs.readFileSync('src/app.js','utf8')
 const legacy=script.slice(script.indexOf('const legacyNumbers='),script.indexOf('// Share in-flight requests'))
 const location={}
 const route=vm.runInNewContext(legacy+'\nroute',{order,location})
 for(const [i,id] of baseline.aliases.entries()){
  location.hash='#lesson-'+(i+1)
  assert.equal(route(),id,'Legacy link '+location.hash)
 }
 for(const [id,title] of Object.entries(baseline.lessons))
  assert.equal(lessons[id].title,title,'Changed identity '+id)
 for(const id of order){
  for(const prefix of ['#bai-','#thu-suc-']){
   location.hash=prefix+id
   assert.equal(route(),id,location.hash)
  }
  const l=lessons[id]
  for(const ref of l.needs||[])assert.ok(lessons[ref]&&ref!==id,'Prerequisite '+id+' -> '+ref)
  if(id<=576)continue
  const sample=l.sim(Object.fromEntries(l.params.map(p=>[p.name,p.value])))
  const steps=notebook(id).steps
  assert.equal(steps[0],sample[0].msg,'Incorrect worked example '+id)
  assert.equal(steps.at(-1),sample.at(-1).msg,'Incorrect worked result '+id)
 }
 const state=(id,p={},k=-1)=>{
  const l=lessons[id]
  return l.sim({...Object.fromEntries(l.params.map(q=>[q.name,q.value])),...p}).at(k).state
 }
 const answer=(id,p)=>state(id,p).result
 const close=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<tol,a+' vs '+b)
 for(const x of [0,1])for(const y of [0,1])
  assert.equal(answer(577,{x,y}),!x&&y?'Sai':'Đúng')
 assert.equal(answer(592,{x:4,y:2}),'(4; 2)')
 assert.equal(answer(593,{x:0,y:2}),'(−1; 2)')
 assert.equal(answer(593,{x:2,y:3}),'(3; 0)')
 assert.equal(answer(596,{x:0,y:0}),'2')
 assert.equal(answer(597,{x:0}),'0')
 assert.equal(answer(599,{x:3}),'Không có')
 close(state(607,{x:2,y:-2,rate:.5}).loss,8)
 assert.equal(answer(609,{x:15,side:1}),'1')
 close(state(616,{x:1}).probability,.682689492137)
 close(state(616,{x:2}).probability,.954499736104)
 assert.deepEqual(state(617,{x:400}).flips.slice(0,20),state(617,{x:20}).flips)
 close(state(618,{x:25}).se,.1)
 close(state(620,{x:9}).probability,11/1024)
 close(state(621,{x:10}).beta,1-.8**10)
 for(let x=0;x<=100;x+=5){
  assert.equal(answer(622,{x}),answer(622,{x:100-x}))
  if(x>0&&x<100)assert.equal(answer(623,{x,y:x}),'0')
  assert.equal(answer(624,{x}),answer(624,{x:100-x}))
 }
 assert.equal(answer(626,{x:2,y:1}),'0')
 assert.equal(answer(628,{x:0,y:255,b:0}),'150')
 for(const v of [0,128,255])assert.equal(answer(629,{x:v,y:v}),'(128; 128)')
 assert.equal(answer(631,{x:10}),'0')
 assert.equal(answer(631,{x:220}),'255')
 assert.equal(answer(635,{x:4}),'30')
 assert.equal(answer(637,{x:30,y:90}),'3')
 assert.equal(answer(637,{x:30,y:100}),'0')
 assert.equal(answer(638,{x:1,y:1}),'0')
 for(const x of [0,1])for(const y of [0,1])assert.equal(+answer(642,{x,y}),x?1:3-y)
 assert.equal(answer(645,{x:16,y:145}),'146')
 assert.equal(answer(645,{x:32,y:145}),'144')
 assert.equal(answer(645,{x:16,y:127}),'128')
 assert.equal(answer(648,{x:10,y:12}),'240')
 assert.equal(answer(650,{x:2,y:4}),'1')
 assert.equal(answer(650,{x:0,y:1}),'0')
}
