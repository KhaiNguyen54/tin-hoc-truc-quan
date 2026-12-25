module.exports=({assert,last,near})=>{
 for(let first=0;first<2;first++){
  const p=last(371,{first})
  assert.deepEqual(p.order,[first,1-first])
  assert.deepEqual(p.flag,[0,0])
 }
 for(let n=2;n<=6;n++){
  assert.equal(last(372,{n}).writes,n)
  assert.equal(last(372,{n,mode:1}).writes,1)
 }
 near(last(373).saving,4)
 near(last(373,{h:2,c:2}).saving,-2)
 for(let cap=1;cap<=4;cap++){
  const s=last(374,{cap})
  assert.deepEqual(s.done,[0,1,2,3,4])
  assert.equal(s.free,cap)
  assert.equal(s.peak,5-cap)
 }
 for(let cap=2;cap<=5;cap++)for(let n=3;n<=7;n++){
  const {r,w,empty,full,waits,out}=last(375,{cap,n})
  assert.deepEqual([r,w,empty,full,waits],[n%cap,n%cap,cap,0,Math.max(0,n-cap)])
  assert.equal(out.join(''),'ABCDEFG'.slice(0,n))
 }
 near(last(376).wait,5)
 near(last(376,{mode:1}).wait,2)
 for(let n=3;n<=6;n++){
  assert.ok(last(377,{n}).dead)
  const {hold,done}=last(377,{n,mode:1})
  assert.equal(done[0],n-2)
  assert.equal(new Set(done).size,n)
  assert.ok(hold.every(i=>i===-1))
 }
 for(let items=1;items<=4;items++){
  const {status,taken,errors}=last(378,{items})
  assert.equal(taken,items)
  assert.equal(errors,0)
  assert.equal(status.filter(t=>t==='Ngủ').length,4-items)
  assert.equal(last(378,{items,mode:1}).errors,4-items)
 }
 for(let slow=1;slow<=10;slow++)near(last(379,{slow}).spent,4*Math.max(6,slow)-12-slow)
 for(let m=1;m<=8;m++){
  near(last(380,{m,inherit:1}).wait,3)
  near(last(380,{m}).wait,m+3)
 }
 for(let back=0;back<=4;back++)assert.deepEqual(last(381,{back}).cycle,back===4?[]:[0,1,2,3,4].slice(back))
 for(let a=0;a<=2;a++)for(let b=0;b<=2;b++){
  const detection=last(382,{a,b}),safety=last(383,{a,b})
  assert.equal(detection.blocked.length,(a||b)?0:3)
  assert.equal(safety.blocked.length,b?0:3)
  if(b)assert.deepEqual(safety.work,[a+2,b+2])
 }
 assert.deepEqual(last(382,{a:1}).order,[1,0,2])
 assert.deepEqual(last(383).order,[0,1,2])
 for(let a=0;a<=3;a++)for(let b=0;b<=2;b++){
  const s=last(384,{a,b})
  assert.equal(s.result,a>2||b>1?'invalid':a>1?'wait':b?'rollback':'grant')
  assert.deepEqual(s.work,s.result==='grant'?[1-a,1-b]:[1,1])
  assert.deepEqual(s.have[1],s.result==='grant'?[a,1+b]:[0,1])
 }
 for(let lost=1;lost<=9;lost++){
  near(last(385,{lost}).cost,Math.min(4,lost))
  near(last(385,{lost,mode:1}).cost,lost+11)
 }
 assert.deepEqual(last(385).done,[2,1])
}
