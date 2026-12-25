module.exports=({assert,last,near})=>{
 assert.equal(last(292).edges,7)
 assert.equal(last(292,{mode:1}).edges,2)
 for(let data=0;data<32;data++)assert.equal(last(292,{data}).edges+last(292,{data,mode:1}).edges,9)
 near(last(293).bound,3*Math.log2(11))
 near(last(293,{db:30}).bound,12)
 for(let data=0;data<256;data++){
  const {out}=last(294,{data})
  const encoded=out.join('')
  assert.ok(!encoded.includes('111111'))
  assert.equal(encoded.replace(/111110/g,'11111'),data.toString(2).padStart(8,'0'))
 }
 for(let at=1;at<=9;at++)for(let mode=0;mode<3;mode++){
  const {rows,cols}=last(295,{at,mode})
  assert.equal(rows.filter(Boolean).length,[1,0,0][mode])
  assert.equal(cols.filter(Boolean).length,[1,2,0][mode])
 }
 for(let data=0;data<16;data++)for(let err=0;err<=7;err++){
  const {word,syndrome}=last(296,{data,err})
  assert.equal(syndrome,err)
  assert.equal(parseInt([2,4,5,6].map(i=>word[i]).join(''),2),data)
  const {rem}=last(297,{data,err})
  assert.equal(rem!==0,err!==0)
 }
 assert.equal(last(297).crc,1)
 near(last(298).t,6.72)
 near(last(298,{L:1500}).eta,1500/1538)
 near(last(299).win,108/256)
 for(let n=2;n<=8;n++)for(let pct=0;pct<=100;pct++){
  const {idle,win,jam}=last(299,{n,pct})
  near(idle+win+jam,1)
  assert.ok(win<=(1-1/n)**(n-1)+1e-10)
 }
 near(last(300).delay,204.8)
 near(last(300,{n:10,mode:2}).delay,1023*51.2)
 near(last(301).end,173)
 near(last(301,{busy:0}).end,79)
 near(last(302).nav,476)
 near(last(302).end,588)
 assert.equal(last(302,{mode:1}).nav,0)
 assert.equal(last(303).remote,'C')
 assert.equal(last(303,{src:1}).remote,'D')
 assert.equal(last(303,{src:1,limit:1}).remote,'')
 for(let ac=1;ac<=9;ac++)for(let bc=1;bc<=6;bc++){
  const {b,c,blocked}=last(304,{ac,bc})
  assert.equal(b,Math.min(4,ac+bc))
  assert.equal(c,Math.min(ac,4+bc))
  if(blocked==='BA')assert.ok(ac+bc<4)
  else if(blocked==='CA')assert.ok(4+bc<ac)
  else assert.equal(blocked,b<=c?'CB':'BC')
 }
 assert.equal(last(304).blocked,'CB')
 near(last(305).total,2400)
 near(last(305,{mode:1}).total,1000)
 near(last(305,{m:2}).total,2000)
}
