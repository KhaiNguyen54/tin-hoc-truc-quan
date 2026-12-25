module.exports=({assert,last,near})=>{
 // Count each remaining iterative lookup exactly once. TTL equal to age is expired.
 near(last(322).time,90)
 near(last(322,{age:59}).time,70)
 near(last(322,{age:60}).time,90)
 for(let n=1;n<=6;n++){
  near(last(323,{n}).time,(n+1)*40)
  near(last(323,{n,close:1}).time,n*80)
 }
 near(last(324,{age:30,changed:1}).bytes,0)
 near(last(324,{age:60}).bytes,400)
 near(last(324,{changed:1}).bytes,20400)
 near(last(325).time,130)
 near(last(325,{reuse:1}).time,50)
 for(let lost=1;lost<=6;lost++){
  for(const id of [326,327]){
   const {flags,sent,held,t,heldBefore}=last(id,{lost})
   near(heldBefore,id===326?6-lost:Math.floor((6-lost)/2))
   near(sent,6)
   near(held,0)
   near(t,10)
   assert.ok(flags.every(f=>f===3))
  }
 }
 near(last(328).mean,52)
 near(last(328,{ttl:10}).hits,0)
 near(last(328,{ttl:50}).hits,4)
 near(last(329).bytes,64)
 near(last(329,{server:1}).bytes,48)
 near(last(330).bytes,800)
 for(let q=0;q<3;q++)near(last(331,{q}).time,30*2**q)
 for(let back=10;back<=60;back+=5){
  near(last(332,{back}).delay,20+back)
  near(last(332,{back}).theta,10+(20-back)/2)
 }
 near(last(333).late,2)
 near(last(333,{D:60}).late,0)
 near(last(334).stalls,1.6)
 assert.deepEqual(last(334).log,[4,4,1,1,6])
 near(last(335).bound,30)
 near(last(335).direct,60)
 near(last(335,{u:0}).bound,60)
 near(last(335,{u:8}).bound,20)
}
