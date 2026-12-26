function machineBoard(b,p,k,s){
 const {regs,pc,oldpc,name,rd,rs1,rs2,written,focus,access,mem,stopReason}=s
 const short=n=>Math.abs(n)>9999999?hex(n):n
 b.tip('Chạm PC để lùi, lệnh để tiến. Chạm một byte để tìm lần ghi gần nhất.')
 const dest=rd??rs2
 const reg=(n,fallback)=>n===undefined?fallback:'x'+n+' · '+abi[n]
 b.chip(-4.18,-1.72,2.3,'PC',hex(pc),stopReason?orange:blue,b.go(k-1))
 b.chip(-1.41,-1.72,2.49,reg(rs1,'Nguồn'),rs1===undefined?'—':short(s.inputs?.[0]??regs[rs1]),mint,b.go(k-1))
 b.chip(1.42,-1.72,2.43,name.toUpperCase(),s.pending?.label??hex(oldpc),gold,b.go(k+1))
 b.chip(4.2,-1.72,2.42,reg(dest,'Đích'),dest===undefined?'—':short(regs[dest]),written?orange:purple,b.go(k+1))
 b.wire([[-4.15,-1.72],[4.15,-1.72]],!!k)
 b.wire([[1.4,-1.02],[1.4,-.41],[0,-.41],[0,.38]],!!access,access?.write?orange:mint)
 const region=s.pending??access
 const start=between((region?.addr??focus)&~3,0,ramSize-8)
 for(const j of range(8)){
  const addr=start+j,on=region&&addr>=region.addr&&addr<region.addr+region.len
  const action={name:'Tìm lần ghi tại '+hex(addr),click:()=>{
   const i=frames.findLastIndex((f,h)=>h<=k&&f.state.access?.write&&addr>=f.state.access.addr&&addr<f.state.access.addr+f.state.access.len)
   b.jump(i<0?0:i)
  }}
  const g=b.tile(xx(j,8),.38,1.23,hex(mem[addr],2).slice(2),on?s.pending?gold:access.write?orange:mint:steel,action,on?.62:.37)
  b.label(0,.51,.75,hex(addr).slice(2),.39,ink,g,1.25)
 }
}
function rvLab(id,title,alias,intro,steps,formula,theory,example,q,params,trial,sample,render=machineBoard){
 const defaults=Object.fromEntries(params.map(a=>[a.name,a.value]))
 const code=assembleRV(sample(defaults).source).lines
 const l=lab(id,title,'RV32I RISC-V '+alias,intro,steps,code,formula,theory,example,q,
  [...params,{name:'source',value:'',hidden:true}],trial,p=>runRV(sample(p),p.source),render)
 l.edit=()=>openRV(sample(values))
 // The numerical tests exercise the same encoder and executor as the editor.
 l.rv={assemble:assembleRV,decode:decodeRV,run:runRV}
}

function openRV(sample){
 const {program}=frames[0],state=frames[pos].state
 const {regs,mem,pc,oldpc,focus,word,written,access,stopReason}=state
 const prev=frames[pos-1]?.state
 const bytes=(data,i,n)=>Array.from(data.subarray(i,i+n),b=>hex(b,2).slice(2)).join(' ')
 const delta=state.pending?frames[pos].msg:written?'x'+written+' ('+abi[written]+') '+prev.regs[written]+' → '+regs[written]:
  access?.write?'RAM '+hex(access.addr)+' · '+bytes(prev.mem,access.addr,access.len)+' → '+bytes(mem,access.addr,access.len):
  pos?'PC '+hex(oldpc)+' → '+hex(pc):'Trạng thái ban đầu'
 const regRows=(r)=>abi.map((name,j)=>'<span'+(state.written===j?' class="changed"':'')+'><b>x'+j+' · '+name+'</b>'+r[j]+'<small>'+hex(r[j],8)+'</small></span>').join('')
 const view=new DataView(mem.buffer)
 dialog('Xưởng hợp ngữ RISC-V',
  '<p>Chỉnh mã rồi nạp để chạy lại từ đầu với dữ liệu của bài. Bảng bên dưới ghi trạng thái tại bước '+pos+'.</p>'+
  '<div class="rvStatus">Lệnh tại '+hex(oldpc)+' · '+hex(word,8)+(pos?' · PC sau bước '+hex(pc):'')+
  '<br><code>'+esc(delta)+'</code></div>'+
  '<textarea aria-label="Mã hợp ngữ RISC-V" id="rvSource" maxlength="4096" rows="7" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>'+
  '<p id="rvError" role="alert"></p><div class="rvActions"><button id="rvRun" class="primary">Nạp vào mô hình</button><button id="rvSample">Lấy lại mã mẫu</button></div>'+
  '<details><summary>Cách viết và giới hạn</summary><p>Mỗi dòng một lệnh. Ghi chú sau #. Nhãn như lap: đặt trước lệnh. Dùng x0…x31 hoặc tên ABI. Ví dụ addi t0, zero, 3 rồi lap: addi t0, t0, -1 và bne t0, zero, lap trên ba dòng.</p>'+
  '<p>Máy dạy học RV32I và phép nhân chia M, PC đầu '+hex(program.base)+', vùng dữ liệu riêng 0…1023 theo little-endian, truy cập căn hàng. Tối đa 64 lệnh nguồn và 192 lệnh động. ECALL và EBREAK dừng mô phỏng. FENCE được xem như đã hoàn thành trong máy tuần tự. Không có hệ điều hành hoặc thiết bị thật.</p>'+
  '<p>Dùng hằng thập phân, 0x hoặc 0b. LI ở đây chỉ nhận số có dấu 12 bit. Hằng lớn cần LUI và ADDI. Danh sách lệnh</p><code>'+
  [...rvOps.keys(),...fixedWords.keys(),'nop','mv','li','not','neg','ret','j','beqz','bnez'].join(' · ')+'</code></details>'+
  '<details open><summary>32 thanh ghi sau bước '+pos+'</summary><div class="rvCells">'+regRows(regs)+'</div></details>'+
  '<details open><summary>RAM dữ liệu theo địa chỉ byte</summary><label>Từ địa chỉ <input id="rvAddr" type="number" min="0" max="1020" step="4" value="'+(focus&~3)+'"></label><div class="rvCells memory"></div></details>'+
  '<details><summary>Địa chỉ và mã máy đã nạp</summary><div class="rvList">'+program.words.map((word,i)=>'<div><b>'+hex(program.base+4*i)+'</b><code>'+hex(word,8)+'</code><code>'+esc(program.lines[i])+'</code></div>').join('')+'</div></details>','rvEditor')
 const area=$('rvSource'),report=$('rvError'),addr=$('rvAddr')
 area.value=program.source
 report.textContent=stopReason
 function showMemory(){
  const start=between(Math.floor(+addr.value/4)*4,0,1020)
  content.querySelector('.memory').innerHTML=range(Math.min(8,(ramSize-start)/4)).map(j=>{
   const i=start+4*j
   const active=access&&(access.addr&~3)===i
   return '<span'+(active?' class="changed"':'')+'><b>'+hex(i)+'</b>'+bytes(mem,i,4)+'<small>LW = '+view.getInt32(i,true)+'</small></span>'
  }).join('')
 }
 addr.oninput=showMemory
 showMemory()
 area.oninput=()=>report.textContent=''
 $('rvSample').onclick=()=>{area.value=sample.source;report.textContent='';area.focus()}
 $('rvRun').onclick=()=>{
  try{assembleRV(area.value,program.base)}catch(err){
   report.textContent=err.message
   const n=err.message.match(/^Dòng (\d+)/)?.[1]
   if(n){
    const lines=area.value.split('\n'),start=lines.slice(0,n-1).join('\n').length+(n>1?1:0)
    area.focus();area.setSelectionRange(start,start+lines[n-1].length)
   }
   return
  }
  panel.close()
  studio.tools.set('source',area.value===sample.source?'':area.value)
  $('next').focus({preventScroll:true})
  if(small.matches)$('lab').scrollIntoView()
 }
}
