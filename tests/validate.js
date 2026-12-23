const fs=require('fs')
const build=fs.readFileSync('Mo-phong.html','utf8').split('<script>')[2].split('const storeKey=')[0]
const code=build.replace(/const \$=id=>[\s\S]*?const subjects=/,'const subjects=')
eval(code+`
const assert=require('node:assert/strict')
const ml=courses[5]
assert.equal(new Set(order).size,total,'Repeated lesson')
assert.deepEqual(ml,mlGroups.flatMap(group=>group[1]),'Missing lesson in build')
assert.equal(lessons.filter(Boolean).length,total,'Unlisted lesson')
for(const id of ml){
 const l=lessons[id],note=notebook(id)
 assert.equal(typeof models[id],'function','3D model '+id)
 assert.ok(note.paragraphs.length&&note.formula&&note.steps.length>=3,'Study content '+id)
 assert.ok(l.quiz[1][l.quiz[2]]&&l.quiz[3]&&l.params.length,'Interaction '+id)
}
function last(id,updates={}){
 const l=lessons[id],frame=l.sim({...Object.fromEntries(l.params.map(p=>[p.name,p.value])),...updates}).at(-1)
 return frame.state??frame
}
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+' differs from '+y)
near(last(101).pred,6.5)
assert.deepEqual(last(102).q,[5,8])
near(last(103).mu,2)
near(last(104).a,1)
near(last(105).J,1.03125)
near(last(106).est,4)
near(last(107).prob.reduce((a,b)=>a+b),1)
near(last(108).prob,15/19)
last(109).u.forEach(u=>assert.ok(u>=0&&u<=1))
assert.equal(last(110).leaves.length,3)
assert.equal(new Set(last(111).order).size,8)
near(last(112).density,last(112).terms.reduce((a,b)=>a+b)/last(112).xs.length)
near(last(113).Y[0][1],4)
near(last(114).D[0][6],6)
last(115).W.forEach(row=>near(row.reduce((a,b)=>a+b),1))
assert.ok(last(116).prediction>4&&last(116).prediction<5)
near(last(117).table.at(-1).reduce((a,b)=>a+b),.101264)
near(Math.max(...last(118).table.at(-1)),.037632)
assert.ok(last(119).Lnew>=last(119).L)
assert.ok(last(120).P>0&&last(120).P<last(120).Pm)
assert.equal(last(121).n.reduce((a,b)=>a+b),8)
near(last(122).V[0],1.6125)
near(last(123).V[0],3.33)
near(last(124).th,-.1)
near(last(125).z,3.25/Math.sqrt(6.6875))
assert.deepEqual(last(126,{a:8,b:8}).E,[8,8,12,12])
near(last(127).X[0],1.8)
near(last(128).scores[0],1.662)
assert.deepEqual(last(129).rates,[.1,.5,.5,.5,.9])
assert.deepEqual(last(130).a,[0,.25,.5,.75,1])
assert.deepEqual(last(131).diff,[12,16,12])
for(let x=0;x<=3;x++)for(let z=0;z<=3;z++){
 const {u,v,y}=last(132,{x,z})
 near(1+u+v,y)
 near(u,2*x+x*z/2)
}
let tot=0,sims=0,errors=[]
for(let i of order){
 const l=lessons[i], p=Object.fromEntries(l.params.map(p=>[p.name,p.value]))
 let opts=[{}]
 for(const a of l.params)if(!a.hidden){
 let vs=a.pattern?['1 1 1 1 1','5 4 3 2 1','1, 2, 3, 4, 5']:a.options?a.options.map((_,i)=>i):[a.min,a.max,a.value]
 opts=opts.flatMap(x=>vs.map(y=>({...x,[a.name]:y})))
 }
 for(const x of [p,...opts]){
 let pp={...p,...x}
 try{
 const f=l.sim(pp)
 if(!f.length)throw Error('empty')
 for(let j=0;j<f.length;j++){
 let frame=f[j]
 if(!frame.msg||!frame.stats.length||frame.line>=l.code.length||frame.line<0||/undefined|NaN|Infinity/.test(frame.msg+frame.stats))throw Error('bad data '+frame.msg+' '+frame.stats)
 if(frame.score instanceof Function&&!isFinite(frame.score(1,1)))throw Error('bad score')
 }
 tot+=f.length;sims++
 }catch(e){if(!errors.includes(i))console.log(i,pp,String(e));errors.push(i)}
 }
 console.log(i,number(i),l.title,l.code.length,l.detail.length)
}
console.log('tested',tot,sims,errors.length)
if(errors.length)process.exitCode=1
`)
