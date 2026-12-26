// Drawing primitives use world coordinates on the experiment tray. Hit targets,
// heights and cables are derived from the current frame, including on rewind.
function meters(b,entries,z=.72,width=10.7){
 const n=entries.length
 entries.forEach(([title,value,c=cream,action],i)=>{
  const x=xx(i,n,width)
  b.chip(x,z,width/n-.3,title,value,c,action||b.go(i),.39)
 })
}
function posts(b,items,top,z=-1.5){
 const n=items.length,wide=10.6/n
 items.forEach(([name,value,c,action,text],i)=>{
  const g=b.group(xx(i,n),0,z,action||b.go(i+1)),r=Math.min(.61,wide*.38)
  const h=.17+1.14*between(value/(top||1),0,1)
  b.cyl(0,.09,0,r+.08,.18,ink,g)
  b.cyl(0,h/2+.18,0,r,h,c,g)
  b.cyl(0,h+.17,0,r*.91,.065,cream,g)
  b.label(0,h+.36,0,text??fmt(value),.47,c,g,wide-.08)
  b.label(0,.17,.84,name,.4,ink,g,wide-.03)
 })
}
function station(b,x,z,name,c,action,r=.54){
 const g=b.group(x,0,z,action)
 b.cyl(0,.12,0,r+.07,.24,ink,g)
 b.cyl(0,.38,0,r,.37,c,g)
 b.cyl(0,.56,0,r*.75,.045,cream,g)
 b.label(0,.72,0,name,.51,c,g,Math.max(1.1,r*2.65))
 return g
}
function link(b,a,t,on=false,c=gold){
 b.wire([a,t],on,on?c:steel,.23)
 if(on)b.pulse(a[0]+(t[0]-a[0])*.55,a[1]+(t[1]-a[1])*.55,'',c,.29)
}
function matrix(b,x,z,rows,cols,cell,draw){
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
  const [text,c,action,h=.27]=draw(i,j)
  b.tile(x+(j-(cols-1)/2)*cell,z+(i-(rows-1)/2)*cell,cell-.06,text,c,action,h,cell-.06)
 }
}
function sequence(messages,states,stats){
 return messages.map((msg,k)=>frame(k,msg,states[k],...stats(states[k],k)))
}
function stepPick(b,key,value,title){
 return {name:title,click:()=>b.edit(key,value)}
}
function maxId(v){return v.indexOf(Math.max(...v))}
const totalOfValues=a=>a.reduce((s,x)=>s+x,0)
const meanOf=a=>totalOfValues(a)/a.length
const labelPct=n=>fmt(n*100,1)+'%'
