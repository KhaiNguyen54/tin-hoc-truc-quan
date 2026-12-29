// Each example, exercise and live diagram is produced by the same pure
// calculation. The correct choice is written separately as a check on it.
const lessonKit=(()=>{
 const {num,opt,range,fmt,between,board}=workshopKit
 const sum=a=>a.reduce((x,y)=>x+y,0)
 const mean=a=>sum(a)/a.length
 const value=x=>typeof x==='number'?fmt(x,4).replace('-','−'):String(x)
 const pair=(x,y)=>'('+value(x)+'; '+value(y)+')'
 const table=(rows,row=-1,col=-1)=>({kind:'table',rows:rows.map(r=>r.map(value)),row,col})
 const bars=(names,data,active=-1,unit='')=>({kind:'bars',names,data,active,unit})
 const flow=(items,active,edges)=>({kind:'flow',items:items.map(String),active,edges})
 const plot=(lines,points=[],extra={})=>({kind:'plot',lines,points,...extra})
 const pixels=(grid,at=-1,scale=255)=>({kind:'pixels',grid,at,scale})
 const steps=(n,rule)=>range(n).map(rule)
 const number=(label,from,min,max,step=1)=>num('x',label,from,min,max,step)
 const choose=(label,...options)=>opt('x',label,...options)
 const second=(label,from,min,max,step=1)=>num('y',label,from,min,max,step)
 const choice=(text,seed)=>{
  const values=text.split('|')
  const answer=Array.from(seed).reduce((h,ch)=>(h*31+ch.codePointAt(0))%65521,1)%3
  values.splice(answer,0,values.shift())
  return [values,answer]
 }
 // Keep annotated measurements separate from the exact answer, which is
 // used by exercises and may also be nonnumeric (for example “Vượt mức”).
 function measurement(spec,result,detail){
  if(detail.measurement)return detail.measurement
  const [label,unit]=Array.isArray(spec)?spec:[spec]
  let display=value(result)
  if(unit==='flag'){
   if(['1','true'].includes(display))display='Có'
   if(['0','false'].includes(display))display='Không'
  }else if(unit)display+=' '+unit
  return {label,display}
 }
 // A phase includes the exact arithmetic, an explanation for the reader,
 // a diagram, and a short result. Inputs are never parsed from the prose.
 function teach(id,title,intro,params,actions,formula,reading,theory,quiz,exercise,calculate,extra={}){
  if(lessons[id]?.sim)throw Error('Duplicate lesson '+id)
  const [name,overrides,question,options]=exercise
  const [choices,answer]=choice(options,question)
  const inputs=typeof overrides==='number'?{x:overrides}:overrides
  const defaults=Object.fromEntries(params.map(p=>[p.name,p.value]))
  const sim=p=>{
   const rows=calculate(p)
   if(extra.results.length!==rows.length)throw Error('Missing result label in lesson '+id)
   const listing=rows.map(r=>r[0])
   return rows.map(([code,msg,visual,result,detail={}],i)=>({
    line:i,msg,stats:[value(result)],measurement:measurement(extra.results[i],result,detail),
    state:{...detail,result:value(result),visual},
    ...(i===0?{listing}:{})
   }))
  }
  const sample=sim(defaults),solution=sim({...defaults,...inputs})
  const marks=rows=>[0,Math.floor((rows.length-1)/2),rows.length-1]
  const end=solution.at(-1)
  if(end.state.result!==choices[answer])
   throw Error('Check exercise '+id+' · expected '+choices[answer]+' / observed '+end.state.result)
  const [q,answers,why]=quiz,[a,correct]=choice(answers,q)
  const primary=params.find(p=>Object.hasOwn(inputs,p.name)&&p.value!==inputs[p.name])||params[0]
  const alt=inputs[primary.name]??(primary.options?(primary.value+1)%primary.options.length:
   primary.value===primary.max?primary.min:primary.max)
  const detail=[...theory.split('|'),...marks(sample).map((k,i)=>'Bước '+(i+1)+'. '+sample[k].msg)].join('\n')
  const flat=!extra.scene
  lessons[id]={title,intro,params,quiz:[q,a,correct,why],steps:actions.split('|'),formula,reading,detail,
   code:sample[0].listing,sim,flat,alias:extra.alias||'',needs:extra.needs||[],
   trial:extra.trial||[primary.name,alt,extra.hint||intro],
   review:{title:name,question,choices,answer,inputs,step:solution.length-1,
    solution:marks(solution).map(k=>[k,solution[k].msg]),limit:extra.limit}}
  models[id]=flat?(d,p,k,f)=>d.diagram(f.state.visual,p,k):
   (d,p,k,f)=>extra.scene(board(d,p,k,params),p,k,f.state)
 }
 return {teach,num,opt,range,fmt,between,table,bars,flow,plot,pixels,steps,number,second,choose,sum,mean,value,pair}
})()
