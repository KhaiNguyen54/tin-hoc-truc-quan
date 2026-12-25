module.exports=({assert,last,near})=>{
 near(last(11).bytes,100)
 near(last(12).port,2)
 assert.ok(!last(13).same && last(13,{n:22}).same)
 near(last(14,{wait:29}).ttl,1)
 near(last(14,{wait:30}).look,2)
 for(let drop=0;drop<4;drop++){
  near(last(15,{drop}).retry,drop===1?0:1)
  near(last(15,{drop}).ack,300)
 }
 near(last(40).dist[3],5)
 near(last(40,{bc:5}).dist[3],8)
 near(last(41).history[6],1)
 near(last(336).total,3)
 near(last(337).end,5)
 near(last(338).kb,250)
 for(let size=1;size<=6;size++)for(let mu=1;mu<=3;mu++){
  const {queue,lost,tx,total}=last(339,{size,mu})
  assert.ok(queue.length<=size)
  assert.deepEqual([...queue,...lost,...tx].sort((a,b)=>a-b),[1,2,3,4,5,6,7,8])
  near(total,8)
 }
 for(let loss=1;loss<=4;loss++)for(let n=4;n<=6;n++)for(let id=340;id<=342;id++){
  const r=last(id,{loss,n})
  near(r.sent,n+(id===341?n-loss+1:1))
  near(r.next,n+1)
  assert.equal(r.dropped.length,0)
 }
 near(last(343).delivered,32)
 near(last(343,{port:2}).delivered,0)
 for(let b=1;b<=32;b++){
  near(last(344,{b}).check,65535)
  assert.notEqual(last(344,{b,flip:1}).check,65535)
 }
 near(last(345).b,501)
 assert.deepEqual(last(346).parts,[1460,1460,80])
 near(last(347).free,3)
 near(last(347,{q:8}).free,0)
 near(last(348).rto,1350)
 near(last(348,{r:600}).rto,1000)
 near(last(349).cw,5)
 near(last(350).ack,521)
 near(last(351).sent,8)
 assert.deepEqual(last(352).sent,[3000,3000])
 near(last(353).cw,5)
 assert.ok(last(353,{q:8}).drop)
 near(last(354).ttfb,150)
 near(last(354).total,190)
 near(last(354,{hit:1}).total,160)
}
