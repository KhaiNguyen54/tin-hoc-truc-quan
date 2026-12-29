// Exhaust the small parameter spaces in the extension. A separate loop
// checks all 24-bit colors without allocating a full lesson per pixel.
const {readFileSync}=require('node:fs')
const {runInNewContext}=require('node:vm')
const assert=require('node:assert/strict')
const {loadCatalog}=require('../scripts/catalog.cjs')
const {lessons,order}=loadCatalog()
const {luma,chroma}=runInNewContext(readFileSync('src/learn/luma.js','utf8')+';({luma,chroma})')
const clip=n=>Math.max(0,Math.min(255,n))
function checkColor(r,g,b){
 // Reference uses independent integer forms for the two color differences.
 const y=299*r+587*g+114*b
 const u=886*b-299*r-587*g,v=701*r-587*g-114*b
 if(Math.round(luma(r,g,b))!==Math.floor((y+500)/1000)||
    clip(Math.round(chroma(r,g,b,'cb')))!==clip(128+Math.floor((u+886)/1772))||
    clip(Math.round(chroma(r,g,b,'cr')))!==clip(128+Math.floor((v+701)/1402)))
  throw Error('RGB discrepancy at '+[r,g,b].join())
}
for(let r=0;r<256;r++)for(let g=0;g<256;g++)for(let b=0;b<256;b++)checkColor(r,g,b)
console.log('All 16,777,216 RGB triples agree with integer rounding of Y′, Cb, Cr')
let count=0,frames=0
function options(p){
 if(p.options)return p.options.map((_,i)=>i)
 const step=p.step||1
 return Array.from({length:1+Math.round((p.max-p.min)/step)},(_,i)=>+(p.min+i*step).toFixed(7))
}
function* product(params,i=0,input={}){
 if(i===params.length){yield input;return}
 const p=params[i]
 for(const v of options(p))yield*product(params,i+1,{...input,[p.name]:v})
}
function finite(v){
 if(typeof v==='number')return Number.isFinite(v)
 if(typeof v==='string')return !/NaN|undefined|Infinity/.test(v)
 return !v||typeof v!=='object'||Object.values(v).every(finite)
}
for(const id of order){
 if(id<=576||id===628)continue
 const l=lessons[id]
 for(const input of product(l.params)){
  const sequence=l.sim(input)
  const valid=sequence.length>=3&&sequence.every(f=>f.msg.trim()&&f.stats.length&&
   f.measurement?.label?.trim()&&f.measurement.display.trim()&&
   !!f.state.visual===l.flat&&sequence[0].listing[f.line]?.trim()&&finite(f))
  if(!valid)throw Error('Invalid trace '+id+' '+JSON.stringify(input))
  if(id===629){
   const expectedCb=clip(128+Math.floor((input.x-input.y+1)/2))
   const expectedCr=clip(128+Math.floor((114*(input.y-input.x)+701)/1402))
   assert.equal(sequence.at(-1).state.result,'('+expectedCb+'; '+expectedCr+')')
  }
  count++;frames+=sequence.length
 }
}
console.log('Other 191 lessons:',count,'parameter combinations,',frames,'frames OK')
