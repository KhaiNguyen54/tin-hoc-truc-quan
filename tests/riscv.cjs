// RV32 teaching machine: word fixtures, boundary conditions and editor input.
module.exports=({assert,assemble,decode,run})=>{
 function end(source,init={},data=[]){return run({source,init,data}).at(-1).state}
 const reg=(source,a,b)=>end(source,{5:a,6:b}).regs[7]
 const u=(source,a,b)=>reg(source,a,b)>>>0
 assert.deepEqual(assemble('add x3,x1,x2\nsub x3,x1,x2\nret\nnop\necall\nebreak\nfence').words,
  [0x002081b3,0x402081b3,0x8067,0x13,0x73,0x100073,0x0ff0000f])
 assert.deepEqual(assemble('Li t0, 0xA # số 10\nLAP:\n  ADDI t0,t0,-1\n bnez t0,lap').words,
  [0x00a00293,0xfff28293,0xfe029ee3])
 for(const [op,lo,hi] of [['addi x5,zero,',-2048,2047],['beq zero,zero,',-4096,4092],['jal x0,',-1048576,1048572]]){
  for(const v of [lo,-4,0,4,hi])assert.equal(decode(assemble(op+v).words[0]).imm,v)
 }
 for(const s of ['','  # nothing','lw x1, x2','add x32,x1,x0','add t0,missing,t2',
  'li t0,2048','addi x1,x0,-2049','slli x1,x1,32','bgeu s0,a1,2','jal x0,1048576',
  'jal ra, missing','no: nop\nno: ret','sw t0,4096(x3)','lui x7,0x100000','addi x1, x0, 1+2',
  'lw t0, 0(ram)','ret ra','<div>','nop\n'.repeat(65),' '.repeat(4097)]){
  assert.throws(()=>assemble(s),Error,s)
 }
 const loop=run({source:'lap: j lap'})
 assert.equal(loop.length,193)
 assert.match(loop.at(-1).state.stopReason,/giới hạn/)
 for(const source of ['ecall','ebreak','jal ra,16','jalr ra,0(zero)','lw x0,1(x0)','sh x6,0(sp)']){
  const s=end(source)
  assert(s.stopReason,source)
  assert.equal(s.pc,256)
  assert.equal(s.regs[1],0)
  assert.equal(s.count,0)
 }
 // Zero discards writes, even after shifts, loads and links.
 assert.equal(end('addi zero,zero,1\nlw zero,0(zero)\njal x0,4').regs[0],0)
 assert.equal(end('jalr t0,0(t0)\nli a0,99',{5:265}).regs[5],260)
 assert.equal(end('jalr t0,0(t0)\nli a0,99',{5:265}).regs[10],0)
 assert.equal(end('auipc t0,0xfffff').regs[5],256-4096)
 const message=(source,a,b)=>run({source,init:{5:a,6:b}}).at(-1).msg
 assert.match(message('auipc t0,1'),/0x100 \+ 4096 = 0x1100/)
 assert.match(message('sra t0,t0,t1',-9,33),/1 bit/)
 assert.match(message('sltiu t0,t0,-1',1),/1 < 4294967295/)
 assert.match(message('divu t0,t0,t1',-1,2),/4294967295 ÷ 2/)
 assert.match(message('rem t0,t0,zero',5),/Số dư bằng số bị chia/)
 assert.match(message('mul t0,t0,t1',2147483647,2147483647),/4611686014132420609/)
 assert.match(message('addi t0,t0,1',2147483647),/Giữ 32 bit thấp/)
 assert.equal(reg('add x7,x5,x6',2147483647,1),-2147483648)
 assert.equal(reg('sub x7,x5,x6',-2147483648,1),2147483647)
 assert.equal(reg('sra x7,x5,x6',-9,33),-5)
 assert.equal(reg('srl x7,x5,x6',-9,33),2147483643)
 assert.equal(reg('sll x7,x5,x6',1,-1),-2147483648)
 assert.equal(reg('sltiu x7,x5,-1',0),1)
 assert.equal(reg('slti x7,x5,-1',0),0)
 assert.equal(reg('xori x7,x5,-1',0),-1)
 assert.equal(reg('ori x7,x5,-2048',1),-2047)
 assert.equal(reg('andi x7,x5,-8',15),8)
 assert.equal(reg('div x7,x5,x6',-2147483648,-1),-2147483648)
 assert.equal(reg('rem x7,x5,x6',-2147483648,-1),0)
 assert.equal(reg('divu x7,x5,x6',-1,2),2147483647)
 assert.equal(reg('remu x7,x5,x6',-1,2),1)
 assert.equal(reg('mul x7,x5,x6',2147483647,2147483647),1)
 assert.equal(reg('mulh x7,x5,x6',-1,1),-1)
 assert.equal(reg('mulhsu x7,x5,x6',-2,-1),-2)
 assert.equal(u('mulhu x7,x5,x6',-2,-1),0xfffffffd)
 const text='sb t0,0(zero)\nsh t1,2(zero)\nlw t2,0(zero)'
 const history=run({source:text,init:{5:0xaa,6:0xface}})
 assert.deepEqual(history.map(f=>[...f.state.mem.slice(0,4)]),
  [[0,0,0,0],[170,0,0,0],[170,0,206,250],[170,0,206,250]])
 assert.equal(history.at(-1).state.regs[7]>>>0,0xface00aa)
 for(const [name,yes] of Object.entries({beq:false,bne:true,blt:true,bge:false,bltu:false,bgeu:true})){
  const s=end(name+' x5,x6,skip\nli x7,1\nskip: nop',{5:-1,6:1})
  assert.equal(s.regs[7],yes?0:1,name)
 }
}
