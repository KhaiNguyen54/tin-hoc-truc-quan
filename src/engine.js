const models=[]
// The initial frame is step 0. Resolve both the label and the callback
// against the current trace, even for a "last" or "next" chip.
function sceneStep(d,i){
 const target=Math.min(d.lastStep,Math.max(0,Math.round(i)))
 return {name:'Xem bước '+target,click:()=>d.jump(target)}
}
function cycleParameter(d,p,key,keep=true){
 const param=d.params.find(a=>a.name===key)
 return ()=>d.set(key,p[key]>=param.max?param.min:p[key]+(param.step||1),keep)
}
// Text controls remain available if a browser cannot allocate a 2D canvas.
function drawingContext(surface,options){
 try{return surface.getContext('2d',options)}catch{return null}
}
