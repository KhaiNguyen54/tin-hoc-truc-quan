// Worked examples, counterexamples, and memory capacity invariants.
module.exports=({assert,last,near})=>{
 const holes=[4,9,3,6,8]
 for(let n=1;n<=10;n++){
  const hit=holes.filter(x=>x>=n)
  assert.equal(last(355,{n}).best,holes.findIndex(x=>x>=n))
  assert.equal(last(356,{n}).best,holes.indexOf(Math.min(...hit)))
  assert.equal(last(356,{n,worst:1}).best,holes.indexOf(Math.max(...hit)))
  for(let start=1;start<=5;start++){
   const {free,picks}=last(357,{start,n})
   assert.equal(free.reduce((x,y)=>x+y),30-(picks[0]===-1?0:n)-4)
   assert.ok(free.every(x=>x>=0))
  }
 }
 assert.deepEqual(last(355).free,[4,4,3,6,8])
 assert.deepEqual(last(357).picks,[3,4])
 assert.deepEqual(last(357,{n:8}).picks,[4,0])
 assert.equal(last(358).start,9)
 assert.equal(last(358).copied,6)
 assert.equal(last(358,{move:1}).start,-1)
 assert.equal(last(358,{n:8}).start,-1)
 assert.equal(last(358,{n:2}).copied,0)
 assert.equal(last(359).waste,2)
 assert.equal(last(359,{busy:1}).merges,0)
 for(let n=2;n<=32;n++){
  const {S,sizes,merges}=last(359,{n})
  assert.ok(S>=n&&S/2<n)
  assert.equal(S*2**merges,32)
  assert.deepEqual(sizes,[32])
 }
 assert.equal(last(360).pa,1242)
 assert.equal(last(360,{off:63}).pa,1263)
 assert.equal(last(360,{off:64}).pa,null)
 assert.equal(last(361).pa,1844)
 for(let page=0;page<256;page++){
  const {i,j,pa,va}=last(361,{page,off:255})
  assert.equal(va,i*4096+j*256+255)
  assert.equal(pa%256,255)
 }
 near(last(362).avg,130)
 near(last(362,{hit:99}).avg,112)
 for(let levels=1;levels<=4;levels++){
  near(last(362,{levels,hit:100}).avg,110)
  near(last(362,{levels,hit:0}).avg,110+100*levels)
 }
 near(last(363).avg,150)
 near(last(363,{dirty:1}).avg,180)
 near(last(363,{dirty:1,rate:0}).avg,100)
 assert.equal(last(364).saved,8)
 assert.equal(last(364,{same:1}).saved,12)
 assert.equal(last(364,{writes:0}).saved,16)
 assert.deepEqual(last(365).pages,[1,5,3,4])
 for(let hand=0;hand<4;hand++){
  assert.equal(last(365,{hand,all:1}).checks,5)
  assert.equal(last(365,{hand,all:2}).checks,1)
  assert.equal(last(365,{hand,all:1}).victim,hand+1)
 }
 assert.equal(last(366).victim,1)
 assert.equal(last(366,{plain:1}).victim,2)
 assert.deepEqual(last(367).faults,[9,10])
 assert.deepEqual(last(367,{lru:1}).faults,[10,8])
 for(let m=2;m<=4;m++)assert.ok(last(367,{m,lru:1}).delta<=0)
 assert.equal(last(368).lack,1)
 assert.equal(last(368,{delta:5}).need,8)
 assert.equal(last(368,{m:5}).lack,0)
 assert.deepEqual(last(369).history,[3,3,2,3])
 assert.deepEqual(last(369,{phase:1}).history,[3,3,2,1])
 assert.deepEqual(last(370).faults,[1,0])
 assert.deepEqual(last(370,{global:1}).faults,[1,2])
}
