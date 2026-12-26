// Reference calculations and properties for all architecture lessons.
module.exports=({assert,near,last,lessons,archIds,archComparison})=>{
 const steps=(id,v={})=>{
  const l=lessons[id]
  return l.sim({...Object.fromEntries(l.params.map(p=>[p.name,p.value])),...v})
 }
 const state=(id,v)=>steps(id,v).map(f=>f.state)
 const reg=(id,r,v)=>last(id,v).regs[r]
 const equal=(id,expected,v={})=>{
  const actual=last(id,v)
  for(const [k,value] of Object.entries(expected))assert.deepEqual(actual[k],value,id+' · '+k)
 }
 let benches=0,editors=0
 const titles=new Set()
 for(const id of archIds){
  const l=lessons[id],v=Object.fromEntries(l.params.map(p=>[p.name,p.value]))
  assert(!titles.has(l.title))
  titles.add(l.title)
  assert(l.alias&&l.intro&&l.steps.length===3&&l.code.length>=1)
  assert.equal(l.quiz[1].length,3)
  assert(steps(id).length>=2)
  const bench=archComparison(id,v)
  if(bench){
   benches++
   for(const [i,,extra] of bench.items)for(const [key,t] of Object.entries(extra)){
    const p=lessons[i].params.find(a=>a.name===key)
    assert(p.options?p.options[t]:t>=p.min&&t<=p.max&&Number.isInteger((t-p.min)/(p.step||1)))
   }
  }
  if(l.edit){
   editors++
   for(const f of state(id))assert.equal(f.regs[0],0)
   assert.equal(!!last(id).stopReason,id===464)
  }
 }
 assert.equal(archIds.size,107)
 assert.equal(benches,21)
 assert.equal(editors,21)
 equal(428,{bytes:24,t:6})
 equal(428,{bytes:24,t:3},{split:1})
 equal(430,{cells:4096,bytes:4096})
 equal(430,{cells:4096,bytes:16384},{word:1})
 for(let v=0;v<256;v++){
  equal(1,{sum:v},{v})
  equal(429,{hi:Math.floor(v/16),lo:v%16},{v})
  const x=v<128?v:v-256
  equal(431,{x},{v})
  equal(432,{x},{v})
  equal(432,{x:v},{v,zero:1})
  equal(434,{x:x/4},{v})
  const a=x
  for(const b of [-128,-1,0,1,127]){
   const sum=a+b,raw=(v+(b+256)%256)
   equal(433,{c:+(raw>=256),v:+(sum>127||sum< -128),r:raw%256},{a,b})
  }
 }
 const float=new DataView(new ArrayBuffer(4))
 for(let mag=.25;mag<=32;mag+=.25)for(const pos of [0,1]){
  float.setFloat32(0,pos?mag:-mag)
  equal(435,{u:float.getUint32(0)},{mag,pos})
 }
 for(let x=1;x<2;x+=1/32)for(let prec=2;prec<=5;prec++){
  const {h,y}=last(436,{x,prec})
  assert(Math.abs(x-y)<=h/2)
  if(Math.abs(x-y)===h/2)assert.equal((y/h)%2,0)
 }
 equal(437,{u:1})
 equal(437,{u:0xff800000},{type:3,s:1})
 for(let ab=0;ab<4;ab++){
  const a=ab>>1,b=ab&1
  ;[a&b,a|b,a^b,1-(a&b),1-(a|b),1-(a^b)].forEach((y,op)=>equal(438,{y},{ab,op}))
 }
 for(let abc=0;abc<8;abc++){
  ;[1-(abc&1),abc&1,+(abc>=6)].forEach((y,fn)=>equal(439,{y},{abc,fn}))
  equal(441,{y:2**abc},{a:abc})
  equal(441,{y:0},{a:abc,off:1})
 }
 for(let a=0;a<16;a++){
  for(let sel=0;sel<4;sel++)equal(440,{y:a>>sel&1},{data:a,sel})
  for(let b=0;b<16;b++){
   equal(446,{sum:a+b},{a,b})
   equal(447,{sum:a+b},{a,b})
   assert.deepEqual(last(446,{a,b}).carry,last(447,{a,b}).carry)
   equal(448,{y:(a-b+16)%16},{a,b})
   equal(449,{answer:a*b},{a,b})
   if(b)equal(450,{q:Math.floor(a/b),r:a%b},{a,b})
  }
 }
 assert.deepEqual(state(442).map(s=>s.q),[0,1,1,1,0,0,0,1,1,1])
 equal(443,{q:7})
 equal(443,{q:0},{n:16,count:1})
 equal(444,{count:2})
 equal(445,{min:8,f:125,slack:2})
 equal(2,{pc:260,word:0x002081b3,x3:8})
 for(const id of [3,4,464]){
  const [start,preview,done]=state(id)
  assert.equal(preview.pc,start.pc)
  assert.deepEqual(preview.regs,start.regs)
  assert.deepEqual(preview.mem,start.mem)
  assert.ok(preview.pending && !done.pending)
  const custom=state(id,{source:'add x5,x1,x2'})
  assert.equal(custom.length,2)
  assert.equal(custom[1].count,1)
 }
 assert.equal(reg(3,3),8)
 assert.equal(reg(451,5),9)
 assert.deepEqual([...last(452).regs.slice(7,9)],[1,0])
 ;[0x002081b3,0xffd08293,0x00512623,0xfe028ce3,0x123452b7,0x014000ef].forEach((word,j)=>{
  equal(453+j,{word,partial:word})
  for(const {word,source,ins} of state(453+j)){
   assert.equal(word,ins.word)
   assert.equal(lessons[3].rv.assemble(source).words[0],word)
  }
 })
 for(let delta=-4096;delta<=4092;delta+=4)assert.equal(last(456,{delta}).ins.imm,delta)
 assert.deepEqual([...last(459).regs.slice(6,9)],[4,13,9])
 assert.deepEqual([...last(460).regs.slice(6,9)],[-18,2147483643,-5])
 for(const lo of [0,1,2047,2048,2748,4095])assert.equal(reg(461,5,{lo}),0x12345000+lo)
 assert.deepEqual(steps(462)[0].program.words,steps(462,{real:1})[0].program.words)
 assert.equal(reg(462,10),-8)
 assert.deepEqual([...last(4).mem.slice(260,264)],[1,4,0,0])
 assert.equal(reg(4,4),1025)
 assert.deepEqual([...last(463).regs.slice(6,10)],[-1,255,-32513,33023])
 assert.match(last(464).stopReason,/lệch hàng/)
 assert.equal(reg(464,6,{size:1}),1027)
 assert.equal(reg(465,7),0x11cd3344)
 assert.equal(reg(465,7,{half:1})>>>0,0xabcd3344)
 for(const a of [-1,0,1,7])for(const b of [-2,0,7])assert.equal(reg(466,7,{a,b}),Math.max(a,b))
 for(let n=1;n<=10;n++)equal(5,{pc:0x108,count:n*2},{n})
 assert.equal(reg(467,7),7)
 for(let n=0;n<=5;n++){
  const samples=state(468,{n}),s=samples.at(-1)
  assert.deepEqual(samples.map(t=>t.access?.addr).filter(Boolean),Array.from({length:n},(_,i)=>64+4*i))
  assert.equal(s.regs[7],[0,3,1,8,12,21][n])
  assert.equal(s.count,2+5*n)
 }
 for(const [text,n] of [3,0,2].entries()){
  assert.equal(reg(469,7,{text}),n)
  equal(469,{count:5*n+3},{text})
 }
 assert.equal(reg(470,10),12)
 assert.equal(reg(471,8,{saved:23}),23)
 assert.equal(reg(471,10),9)
 for(const [depth,factorial] of [1,1,2,6,24,120,720].entries()){
  const samples=state(472,{depth}),s=samples.at(-1)
  assert.equal(s.regs[10],factorial)
  assert.equal(s.regs[2],1024)
  assert.equal(Math.min(...samples.map(t=>t.regs[2])),1024-depth*16)
  assert.equal(s.count,depth*11+5)
 }
 for(const where of [0,1,2])assert.equal(reg(473,5,{where}),where===2?0x4abc:0x3abc)
 assert.deepEqual([...last(474).regs.slice(7,10)],[-39,-4,-1])
 assert.deepEqual([...last(474,{b:0}).regs.slice(7,10)],[0,-1,-13])

 equal(475,{reg:76,pc:260})
 equal(475,{reg:0,mem:12},{op:2})
 equal(476,{period:800,totals:[550,800,700,450]})
 equal(477,{cycles:4,time:1080})
 equal(478,{route:[0,1,3]})
 equal(479,{cpi:1.6,time:80})
 equal(480,{speed:.9375})
 equal(481,{speed:2.5,limit:5})
 equal(482,{power:4,dyn:200,energy:250})
 for(let n=1;n<=10;n++)equal(483,{done:n,cycles:n+4},{n})
 equal(36,{done:4,stalls:1,cycles:9})
 equal(36,{stalls:4,cycles:12},{bypass:1})
 equal(36,{stalls:0,cycles:8},{bypass:1,indep:1})
 equal(484,{cycles:8})
 equal(484,{cycles:7},{move:1})
 equal(485,{conflicts:2,cycles:12})
 equal(485,{conflicts:0,cycles:10},{late:1})
 for(const pred of [0,1])for(const fall of [0,1]){
  const done=fall?6:4,flushes=pred===fall?2:0
  equal(486,{done,flushes,cycles:done+4+flushes},{pred,fall})
  assert.deepEqual(state(486,{pred,fall}).map(s=>s.slots[4]).filter(Boolean),fall?[1,2,3,4,5,6]:[1,2,5,6])
 }
 equal(487,{miss:2,penalty:4})
 equal(487,{miss:3,penalty:6},{one:1})
 equal(488,{ipc:1.5,groups:[[1],[2,3],[4,5],[6]]})
 const rename=last(489)
 assert.equal(rename.rows[1].src[0],32)
 assert.deepEqual(rename.rows[3].src,[34,33])
 equal(490,{commits:[3,4,5]})
 equal(490,{commits:[3,3,4]},{width:2})
 equal(491,{hits:6,misses:2})
 equal(37,{misses:8})
 equal(37,{misses:2},{way:1})
 equal(492,{misses:4})
 equal(492,{misses:5},{fifo:1})
 equal(493,{stores:2,reads:3})
 equal(493,{stores:4,reads:3},{policy:1})
 equal(493,{stores:4,reads:1},{policy:2})
 near(last(494).amat,2.7)
 equal(495,{tag:37,offset:11,set:2})
 equal(496,{bit:1},{interval:5})
 equal(496,{bit:0},{interval:6})
 equal(497,{hits:2,time:85})
 for(let data=0;data<16;data++)for(let fault=0;fault<=7;fault++){
  const s=last(498,{data,fault})
  assert.equal(s.value,data)
  assert.equal(s.syndrome,fault)
  assert.deepEqual(s.sent,s.fixed)
 }
 equal(499,{va:0x0040302a,leaf:0x500c,pa:0x902a})
 equal(500,{misses:4,time:146})
 equal(501,{allow:false,cause:15})
 equal(501,{allow:true,cause:0},{mode:1})
 equal(502,{cause:8,handler:0x800,resume:0x104})
 equal(502,{cause:0x80000007,handler:0x81c,resume:0x100},{irq:1})
 equal(503,{value:65,n:10,flag:0})
 equal(504,{time:11,busy:6,delay:4})
 equal(504,{time:11,busy:4,delay:4},{irq:1})
 equal(505,{busy:20,words:16})
 equal(505,{busy:48},{cpu:1})
 near(last(506).bw,64/60)
 equal(507,{use:.75,values:[3,6,9,12,15,18]})
 equal(508,{value:2,retries:1,attempts:3})
 equal(508,{value:1,retries:0},{plain:1})
 equal(509,{states:['S','S'],ram:1,invalid:1})
 for(const scenario of [0,1,2])for(const {states:[a,b]} of state(509,{scenario})){
  if('ME'.includes(a))assert.equal(b,'I')
  if('ME'.includes(b))assert.equal(a,'I')
 }
 equal(510,{invalid:5})
 equal(510,{invalid:0},{offset:64})
 equal(511,{seen:0})
 equal(511,{seen:42},{fence:1})
 for(let n=1;n<=8;n++)for(const layout of [0,1,2]){
  const misses=layout?n:Math.ceil(n/4),count=2+5*n
  equal(512,{count,misses,cycles:count+misses*10,sum:n*(n+1)/2},{layout,n})
 }

 equal(513,{mem:13,bytes:12,ic:3})
 equal(513,{mem:13,bytes:2,ic:1},{isa:1})
 equal(514,{value:16777216,error:-1})
 equal(514,{value:16777220,error:1},{b:3})
 for(let m=-8;m<=7;m++)for(let q0=-8;q0<=7;q0++)equal(515,{product:m*q0||0},{m,q0})
 for(let ab=0;ab<4;ab++)for(let nor=0;nor<=1;nor++){
  const s=last(516,{ab,nor})
  assert.notEqual(s.up,s.down)
  assert.equal(s.y,last(438,{op:3+nor,ab}).y)
 }
 equal(517,{bytes:12,total:36,offset:{a:0,b:4,c:8}})
 equal(517,{bytes:8,total:24,offset:{a:6,b:0,c:4}},{layout:1})
 equal(518,{value:0x12345678,little:0x12345678,large:0x78563412})
 equal(518,{little:0x78563412,large:0x12345678},{big:1})
 equal(519,{counts:[0,5,1,2]})
 assert.equal(last(519,{way:2}).counts[2],0)
 equal(520,{work:21,cycles:5,use:.525})
 equal(520,{work:24,cycles:3,use:1},{m:8})
 require('./riscv.cjs')({assert,...lessons[3].rv})
}
