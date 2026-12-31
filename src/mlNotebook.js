// Standalone worked examples travel with the lesson. Other lessons
// include the three steps in their own detail text.
function notebook(id){
 const lesson=lessons[id],paragraphs=lesson.detail.split('\n').filter(Boolean)
 const worked=lesson.worked
 if(worked){
 const [formula,...steps]=worked
 return {formula,steps,paragraphs}
 }
 const isStep=s=>/^(Bước )?\d+\. /.test(s)
 const steps=paragraphs.filter(isStep).map(s=>s.replace(/^(Bước )?\d+\. /,''))
 const theory=paragraphs.filter(s=>!isStep(s))
 // A paragraph beginning with “Ví dụ” can also specify model assumptions.
 const lead=theory.length>2&&theory.find(s=>s.startsWith('Ví dụ '))||''
 return {formula:lesson.formula||lesson.code.join('\n'),steps,lead,paragraphs:theory.filter(s=>s!==lead)}
}
