const density=t=>Math.exp(-t*t/2)/Math.sqrt(2*Math.PI)
// Simpson's rule on short, bounded intervals of the standard normal.
const area=(a,b)=>{
 const h=(b-a)/160
 let v=density(a)+density(b)
 for(let i=1;i<160;i++)v+=(i%2?4:2)*density(a+i*h)
 return v*h/3
}
