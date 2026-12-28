// Keep the given decimal weights exact until the final division. For 8-bit
// inputs, 0.587*36 + 0.114*12 can be just below the halfway value 22.5.
const luma1000=(r,g,b)=>299*r+587*g+114*b
const luma=(r,g,b)=>luma1000(r,g,b)/1000
const chroma=(r,g,b,channel)=>{
 const blue=channel==='cb',scale=blue?1772:1402
 return (128*scale+1000*(blue?b:r)-luma1000(r,g,b))/scale
}
