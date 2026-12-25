// Fixed answers plus boundary cases for forwarding, timers, and convergence.
module.exports=({assert,last})=>{
 const v=last(306)
 assert.deepEqual(v.blocks.map(x=>[x.start,x.p]),[[0,26],[64,27],[96,28]])
 assert.equal(v.used,112)
 assert.equal(last(306,{a:8}).blocks[0].id,'B')
 for(let first=0;first<3;first++)assert.equal(last(307,{first}).extra,first===1?128:0)
 for(let ip=1;ip<255;ip++)assert.equal(last(308,{ip}).best,ip<128?1:ip<192?2:3)
 assert.equal(last(309).hop,1)
 assert.equal(last(309,{dst:70,hit:1}).hop,70)
 assert.deepEqual([last(310).T1,last(310).T2,last(310).expired],[4,7,true])
 assert.equal(last(310,{ok:1}).expired,false)
 assert.equal(last(311).port,40001)
 assert.equal(last(311,{reply:1}).port,40000)
 assert.deepEqual(last(312).parts.map(x=>x.off),[0,185,370])
 assert.equal(last(312,{df:1}).sent,0)
 for(let mtu=1000;mtu<=1600;mtu+=50){
  let n=0
  for(const {size,off,mf} of last(312,{mtu}).parts){
   assert.equal(off*8,n)
   assert.ok(size<=mtu-20)
   n+=size
   assert.equal(mf,+(n<3980))
   if(mf)assert.equal(size%8,0)
  }
  assert.equal(n,3980)
 }
 assert.equal(last(313).ttl,0)
 assert.equal(last(313,{ttl:4}).n,4)
 assert.equal(last(314).addr,'2001:db8:12:7::2a')
 assert.equal(last(314,{dup:1}).assigned,false)
 assert.equal(last(315).group,'ff02::1:ffab:cd2a')
 assert.equal(last(315,{low:4}).mac,'33:33:ff:ab:cd:04')
 assert.deepEqual(last(316).dist,[3,2,4,1])
 assert.deepEqual(last(316,{down:1}).dist,[5,6,4,1])
 assert.equal(last(317).count,15)
 assert.equal(last(317,{poison:1}).count,2)
 assert.deepEqual(last(318).version,[8,8,8,8])
 assert.deepEqual(last(318,{ab:3}).links,[0,2,1,3])
 assert.equal(last(319).win,1)
 assert.equal(last(319,{pref:100}).win,2)
 assert.equal(last(319,{loop:1}).win,2)
 assert.equal(last(320).mapped,120)
 assert.equal(last(320).bytes,1000)
 assert.equal(last(321).bytes,2400)
 assert.equal(last(321,{bad:1}).count,0)
}
