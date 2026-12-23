const fs=require('fs')
const build=fs.readFileSync('Mo-phong.html','utf8').split('<script>')[2].split('const storeKey=')[0]
const code=build.replace(/const \$=id=>[\s\S]*?const subjects=/,'const subjects=')
eval(code+`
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
