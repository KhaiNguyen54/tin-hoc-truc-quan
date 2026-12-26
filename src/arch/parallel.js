lab(507,'SIMD và phần tử dư','vector lanes data level parallelism mask tail VLEN SIMD',
 'Cộng hai mảng sáu phần tử với bốn làn song song. Lượt cuối có đủ dữ liệu cho mọi làn không?',
 'Chia việc thành nhóm rộng W làn.|Mỗi làn hợp lệ cộng hai phần tử cùng chỉ số.|Che các làn vượt độ dài mảng ở nhóm cuối.',
 'với i từ 0 đến n, bước W|    hợp lệ nếu i + làn < n|    C[j] = A[j] + B[j] nếu hợp lệ|tính tỉ lệ làn hữu ích',
 'Lượt = ⌈n/W⌉. Hiệu suất làn η = n/(W × lượt)\nTăng tốc lý tưởng phần cộng = n / lượt.',
 'SIMD dùng một phép tính cho nhiều cặp dữ liệu. Mẫu cho A[j] = j + 1 và B[j] = 2(j + 1). Mỗi nhóm mất một nhịp tính. Mặt nạ ngăn các làn dư đọc hoặc ghi ngoài mảng.|Mô hình tập trung vào phần cộng. Lệnh nạp, ghi, căn hàng và băng thông có thể làm tốc độ thực thấp hơn. Kiến trúc vector có thể điều chỉnh số phần tử hoạt động thay cho mặt nạ tường minh.',
 'n = 6, W = 4. Nhóm đầu cộng các cặp (1,2)…(4,8) cho 3, 6, 9, 12.|Nhóm hai chỉ bật hai làn đầu. Kết quả 5 + 10 = 15 và 6 + 12 = 18.|Cần 2 lượt, sử dụng 6/8 = 75% số vị trí. Tăng tốc lý tưởng 6/2 = 3 lần.',
 quiz('10 phần tử, 4 làn. Nhóm cuối bật mấy làn?','4|3|2',2,'Hai nhóm đầy xử lý 8 phần tử. Còn 2 phần tử.'),
 [num('n','Độ dài',6,1,12),opt('mode','Làn','4','2','1')],['n',8,'Tăng độ dài từ 6 lên 8. Số lượt có tăng không?'],
 ({n,mode})=>{
  const width=[4,2,1][mode],rounds=Math.ceil(n/width),use=n/(width*rounds)
  return range(rounds+1).map(k=>{
   const start=Math.max(0,k-1)*width,num=Math.min(width,n-start),values=range(Math.min(n,k*width)).map(j=>3*(j+1))
   return frame(k?k===rounds?3:2:0,k?'Lượt '+k+' bật '+num+' làn. Kết quả mới '+values.slice(start).join(', ')+'.':'Ghép cặp theo chỉ số, mỗi lượt dùng tối đa '+width+' làn.',
    {width,rounds,start,num,values,use},'Lượt '+k+'/'+rounds,'Đã cộng '+values.length,'Hữu ích '+fmt(100*use,1)+'%')
  })
 },
 (b,{n},k,{width,start,values})=>{
  b.tip('Chạm một làn để đổi bề rộng. Chạm kết quả để sang nhóm kế.')
  for(const i of range(width)){
   const j=start+i,x=xx(i,width),w=Math.min(3.85,10.7/width-.3)
   b.chip(x,-1.68,w,'Làn '+i,j<n?(j+1)+' + '+(2*j+2):'Tắt',j<n?blue:slate,b.flip('mode'))
   b.wire([[x,-1],[x,.55]],k>0&&j<n)
   b.tile(x,.66,w,values[j]??'—',j<n?mint:slate,b.go(k+1))
  }
 })

function dualCore(b,p,k,{cores,center,actions,who}){
 b.tip('Chạm thao tác để đi đến bước tương ứng. Màu vàng chỉ lõi đang thực hiện.')
 for(const i of [0,1]){
  const x=i?4.08:-4.08
  b.chip(x,-1.69,2.42,'Lõi '+(i?'B':'A'),cores[i],i===who?gold:colors[i],b.go(k+1))
  b.wire([[x,-1.69],[0,-1.69]],i===who)
 }
 b.chip(0,-1.69,3.08,center[0],center[1],cream,b.go(0))
 if(who>=0)b.pulse(who?2.05:-2.05,-1.69)
 b.row(.53,actions,k-1,i=>b.go(i+1),i=>i<k?mint:steel)
}
lab(508,'Tăng biến nguyên tử với LR và SC','atomic RISC-V A LR.W SC.W reservation retry race lost update',
 'Hai lõi cùng tăng một bộ đếm từ 0. Nếu cả hai đều đọc giá trị cũ trước khi ghi, kết quả cuối có luôn bằng 2?',
 'LR.W đọc giá trị và tạo đặt chỗ.|SC.W chỉ ghi thành công khi đặt chỗ còn hiệu lực.|Nếu SC báo thất bại, đọc lại rồi thử lại.',
 'lap: lr.w t0, (a0)|addi t0, t0, 1|sc.w t1, t0, (a0)|bne t1, zero, lap',
 'SC thành công ⇒ M ← t0, t1 = 0\nSC thất bại ⇒ M giữ nguyên, t1 ≠ 0. Kết quả = giá trị đầu + số lần tăng trọn vẹn.',
 'Cặp LR/SC thuộc mở rộng nguyên tử A, được mô phỏng riêng với hai lõi. Lệnh lưu của lõi khác vào cùng từ làm mất đặt chỗ. Bài dùng số phiên bản để biểu diễn điều kiện này và không tạo thất bại tự phát.|Trong phần cứng thật, đặt chỗ có thể mất vì nguyên nhân khác. Tính nguyên tử của phép cập nhật một từ không tự tạo thứ tự cần thiết cho dữ liệu khác. Khi lập trình còn phải chọn quy tắc đồng bộ phù hợp.',
 'A và B cùng đọc 0. Cả hai tạm tính 1.|A ghi 1 thành công. B thử ghi theo đặt chỗ cũ nên thất bại, bộ đếm vẫn là 1.|B đọc lại 1, cộng thành 2 và ghi được 2. Tổng có 3 lần thử ghi, 1 lần thất bại.',
 quiz('Khi SC thất bại, giá trị bộ nhớ có bị ghi đè không?','Không|Có|Luôn về 0',0,'SC trả mã khác 0, không ghi vào vị trí đích.'),
 [opt('plain','Cách tăng','LR/SC','Đọc ghi'),num('init','Ban đầu',0,0,9)],['plain',1,'Thay LR/SC bằng LW và SW thường. Tìm lần tăng bị mất.'],
 ({plain,init})=>{
  const planned=[[0,0],[1,0],[0,1],[1,1]],actions=[],local=[null,null],saved=[-1,-1],out=[]
  let value=init,version=0,retries=0,attempts=0
  const add=(line,msg,who)=>out.push(frame(line,msg,{value,attempts,retries,who,cores:local.map(x=>x===null?'—':x),center:['Bộ đếm',value],actions},'Giá trị '+value,'Lần ghi thử '+attempts,'Thử lại '+retries))
  add(0,'Hai lõi cùng muốn tăng giá trị '+init+'.',-1)
  if(plain)out[0].listing=['lw t0, 0(a0)','addi t0, t0, 1','sw t0, 0(a0)']
  for(const [i,store] of planned){
   const id=i?'B':'A'
   if(!store){
    saved[i]=version;local[i]=value+1;actions.push(id+' đọc')
    add(1,id+' đọc '+value+' và tính '+local[i]+(plain?'.':', ghi nhớ phiên bản '+version+'.'),i)
   }else{
    attempts++
    if(!plain&&saved[i]!==version){
     retries++;actions.push(id+' lỗi');planned.push([i,0],[i,1])
     add(3,'SC của '+id+' thất bại do phiên bản đã đổi. Cần đọc lại.',i)
    }else{
     value=local[i];version++;actions.push(id+' ghi')
     add(2,id+' ghi '+value+(plain&&i?' từ dữ liệu cũ. Mất một lần tăng.':'.'),i)
    }
   }
  }
  return out
 },dualCore)

lab(509,'Nhất quán cache MESI','coherence MESI modified exclusive shared invalid writeback snoop',
 'Hai lõi cùng đọc rồi một lõi ghi một từ. Bản sao bên kia còn được phép dùng ngay không?',
 'Đọc khi không có bản sao khác để có E.|Đọc chung chuyển các bản sạch về S.|Ghi cần độc quyền M và vô hiệu hóa bản sao còn lại.',
 'nếu đọc và I: xin bản sao|nếu lõi kia M: cung cấp dữ liệu mới và ghi trả|nếu ghi: vô hiệu hóa lõi kia|người ghi chuyển M, kiểm tra bất biến',
 'Một lõi M hoặc E ⇒ lõi kia I\nM là bản đã sửa. E độc quyền sạch. S chia sẻ sạch. I vô hiệu.',
 'Đây là MESI hai lõi cho một dòng, bus tuần tự và cache ghi trả. Đọc trượt khi không có bản sao khác nhận E. Khi có thêm người đọc, hai bên giữ S. Ghi từ E có thể chuyển thẳng sang M.|Khi một lõi ở M và lõi khác đọc, mô hình cung cấp dữ liệu mới và đồng thời cập nhật RAM trước khi cả hai về S. Nhất quán của một dòng khác với thứ tự quan sát giữa nhiều địa chỉ.',
 'A đọc giá trị 0, cặp trạng thái (E,I). B đọc tiếp nên cả hai thành (S,S).|A ghi 1, hủy bản B và chuyển thành (M,I). RAM vẫn là 0.|B đọc trượt, nhận 1 từ A. Mô hình ghi trả 1 về RAM, trạng thái cuối (S,S).',
 quiz('Khi A ở M, B có thể đồng thời ở trạng thái nào cho cùng dòng?','E|I|S',1,'M yêu cầu quyền ghi độc quyền nên mọi bản sao khác phải vô hiệu.'),
 [opt('scenario','Thứ tự','Đọc chung','Ghi sớm','Luân phiên')],['scenario',1,'Để A ghi ngay từ E. Lúc này có phải hủy bản sao nào không?'],
 ({scenario})=>{
  const actions=[['RA','RB','WA','RB'],['RA','WA','RB','WB'],['WA','WB','WA','RB']][scenario]
  const states=['I','I'],vals=[0,0],out=[]
  let ram=0,invalid=0,writebacks=0
  function add(line,msg,who){
   out.push(frame(line,msg,{states:[...states],vals:[...vals],invalid,writebacks,ram,who,actions,
    cores:states.map((s,i)=>s+(s==='I'?'':' · '+vals[i])),center:['RAM',ram]},'A '+states[0],'B '+states[1],'Hủy '+invalid))
  }
  add(0,'Hai cache trống. RA là A đọc, WA là A ghi tăng giá trị một đơn vị.',-1)
  for(const [op,id] of actions){
   const i=Number(id==='B'),j=1-i
   const dirty=states[j]==='M',other=states[j]!=='I'
   if(dirty){ram=vals[j];writebacks++}
   if(op==='R'){
    if(states[i]==='I'){
     vals[i]=ram;states[i]=other?'S':'E'
     if(other)states[j]='S'
    }
    add(dirty?1:0,id+' đọc '+vals[i]+'. '+(dirty?'Lõi kia cung cấp bản mới và ghi trả. ': '')+'Trạng thái '+states.join(', ')+'.',i)
   }else{
    if(other)invalid++
    vals[i]=(states[i]==='I'?ram:vals[i])+1;states[j]='I';states[i]='M'
    add(3,id+' ghi '+vals[i]+'. '+(other?'Hủy bản sao bên kia.':'Đã có quyền riêng hoặc không có bản sao khác.')+' RAM = '+ram+'.',i)
   }
  }
  return out
 },dualCore)

lab(510,'Chia sẻ giả giữa hai lõi','false sharing cache line padding coherence invalidation',
 'A và B ghi hai biến riêng biệt nhưng dòng cache vẫn chuyển qua lại. Dời biến thứ hai có giảm số lần hủy không?',
 'Đặt A ở byte 0, B ở độ lệch d là bội số của 4.|Gom địa chỉ theo dòng 64 byte.|Luân phiên ghi và đếm số lần đổi chủ một dòng đang có.',
 'K = địa_chỉ div 64|xét A, B lần lượt trong từng vòng|nếu dòng có chủ khác: hủy bản cũ|đặt chủ mới và tăng biến riêng',
 'K_A = 0. K_B = ⌊d/64⌋\nVới r vòng luân phiên, số hủy = 2r − 1 nếu cùng dòng, bằng 0 nếu khác dòng.',
 'Giao thức nhất quán quản lý quyền ghi theo dòng, không theo từng biến trong dòng. Hai biến độc lập cùng dòng khiến bản sao ở lõi khác bị hủy dù không có chia sẻ dữ liệu ở mức chương trình.|Giả định địa chỉ gốc căn dòng, cache đủ chỗ và mỗi lượt thật sự phát sinh ghi. Chèn khoảng đệm có thể giảm tranh chấp nhưng cũng làm tăng bộ nhớ và ảnh hưởng tính cục bộ. Số lần hủy không phải thời gian chạy đo được.',
 'd = 4, hai biến thuộc dòng 0. A ghi lần đầu không cần hủy.|Ba vòng tạo sáu lượt A B A B A B. Mỗi lượt sau lần đầu phải đổi chủ, tổng 6 − 1 = 5 lần.|Đổi d = 64. A giữ dòng 0, B giữ dòng 1. Cả hai biến vẫn tăng đến 3, không hủy lần nào.',
 quiz('Dòng 64 byte bắt đầu tại 0. Biến 4 byte đặt ở đâu để khác dòng với biến đầu?','4|60|64',2,'Địa chỉ 64 là đầu dòng kế tiếp.'),
 [num('offset','Cách B',4,4,128,4),num('r','Số vòng',3,1,4)],['offset',64,'Đặt B ở đầu dòng thứ hai rồi đối chiếu số lần hủy.'],
 ({offset,r})=>{
  const lines=[0,Math.floor(offset/64)],owner=[],v=[0,0],actions=range(2*r).map(j=>'AB'[j%2])
  let invalid=0
  return range(2*r+1).map(k=>{
   const who=k?(k-1)%2:-1,line=lines[who],other=k&&owner[line]!==undefined&&owner[line]!==who
   if(k){if(other)invalid++;owner[line]=who;v[who]++}
   return frame(!k?0:other?2:3,k?'Lõi '+actions[k-1]+' tăng biến ở dòng '+line+'. '+(other?'Hủy quyền ghi cũ.':'Không cần hủy.'):'Hai biến ở dòng '+lines.join(' và ')+'. Mỗi lõi chỉ cập nhật biến của mình.',
    {invalid,who,actions,cores:[...v],center:['Hủy',invalid],lines},'A '+v[0],'B '+v[1],'Hủy '+invalid)
  })
 },dualCore)

lab(511,'Thứ tự bộ nhớ và FENCE','memory consistency ordering RVWMO acquire release message passing fence',
 'Lõi A công bố dữ liệu rồi bật cờ. Lõi B thấy cờ bằng 1 có chắc sẽ đọc được dữ liệu mới không?',
 'A ghi data trước flag trong chương trình.|Dùng FENCE để ràng buộc thứ tự quan sát các ghi và các đọc.|B đọc flag rồi mới dùng data khi cờ đã bật.',
 'A: sw data, FENCE w,w, sw flag|B: lw flag|B: FENCE r,r nếu có đồng bộ|B: lw data khi flag = 1',
 'Có hai hàng rào và một người ghi\nW(data) → W(flag) → R(flag = 1) → R(data) nên R(data) = giá trị mới.',
 'Nhất quán cache cho từng địa chỉ không tự bảo đảm thứ tự quan sát giữa hai địa chỉ. Bài minh họa một lịch có thể gặp trên mô hình thứ tự yếu RVWMO, với hai từ độc lập trong RAM thường, ban đầu bằng 0. Đây là một khả năng, không phải dự đoán mọi lần chạy.|Bản có rào dùng FENCE w,w giữa hai lần ghi và FENCE r,r giữa hai lần đọc. Nếu B đã thấy cờ từ A, cặp ràng buộc ngăn B đọc dữ liệu cũ trong ví dụ. FENCE không có nghĩa phải xả mọi dòng cache về RAM.',
 'A định ghi data = 42 rồi flag = 1. Khi thiếu đồng bộ, B có thể quan sát flag = 1 trước khi thấy data mới.|B đọc cờ 1 rồi đọc data = 0 trong lịch minh họa. Sau đó giá trị 42 mới hiện ra với B.|Dùng hai rào, thứ tự đã ràng buộc. Nếu B đọc cờ 1 thì chỉ còn kết quả data = 42.',
 quiz('Có đủ hai hàng rào và B thấy flag = 1. Với một người ghi, B phải đọc data nào?','42|0|1',0,'Thứ tự ghi và đọc cùng lần đọc cờ từ A buộc giá trị 42 phải được quan sát.'),
 [opt('fence','Thứ tự','Không rào','Có rào'),num('value','Dữ liệu',42,1,99)],['fence',1,'So sánh thứ tự dữ liệu hiện ra ở B trước và sau khi dùng hai FENCE.'],
 ({fence,value})=>{
  const actions=fence?['Data','Rào A','Cờ','Đọc cờ','Rào B','Đọc D']:['Cờ','Đọc cờ','Đọc D','Data']
  let seen=null,data=0,flag=0,got=0
  return ['Bắt đầu',...actions].map((a,k)=>{
   if(a==='Data')data=value
   if(a==='Cờ')flag=1
   if(a==='Đọc cờ')got=flag
   if(a==='Đọc D')seen=data
   const who=k?Number(a.startsWith('Đọc')||a==='Rào B'):-1
   const msg={'Bắt đầu':'A ghi data trước flag. Theo dõi thứ tự B có thể quan sát.','Data':'Dữ liệu '+value+' đã hiện ra với B.','Cờ':'B có thể thấy flag = 1.','Đọc cờ':'B đọc cờ bằng '+got+'.','Đọc D':'B đọc được data = '+seen+'.','Rào A':'FENCE w,w buộc thứ tự hai ghi.','Rào B':'FENCE r,r buộc thứ tự hai đọc.'}[a]
   return frame(who===0||!k?0:a==='Đọc D'?3:a==='Rào B'?2:1,msg,{seen,got,flag,data,who,actions,cores:['Ghi '+value,seen===null?'Chưa đọc':'Đọc '+seen],center:['D, cờ',data+', '+flag]},
    'Data '+data,'Cờ '+flag,'B đọc '+(seen??'—'))
  })
 },dualCore)

// Reuse the actual decoded LW addresses and their cycle counts. A cache
// reference is emitted only when that instruction successfully completed.
function sumExperiment({layout,n}){
 const stride=[4,16,64][layout]
 const source=['li x7, 0','beq x6, x0, het','lap: lw x28, 0(x5)','add x7, x7, x28',
  'addi x5, x5, '+stride,'addi x6, x6, -1','bne x6, x0, lap','het:'].join('\n')
 const run=runRV({source,base:4096,init:{5:64,6:n},data:range(n).map(i=>[64+stride*i,i+1])})
 const loads=run.filter(f=>f.state.access),refs=loads.map(f=>f.state.access.addr)
 const cache=cacheRun(refs,{size:16})
 const out=[]
 function emit(i,j,msg){
  const {line,state:{regs,pc,count}}=run[i],{hits,misses,lines,hit,target}=cache[j].state
  const sum=regs[7],cycles=count+misses*10
  out.push(frame(line,msg,{refs,reads:j,hits,misses,lines,hit,target,count,pc,sum,cycles,stride},'Tổng '+sum,'Lệnh '+count,'Nhịp '+cycles))
 }
 emit(0,0,'Đặt x5 = 64, x6 = '+n+'. Dữ liệu 1 đến '+n+' cách nhau '+stride+' byte.')
 out[0].listing=run[0].program.lines
 emit(2,0,'Tổng khởi đầu bằng 0. Đã chạy 2 lệnh thiết lập.')
 for(const [i,f] of loads.entries()){
  const j=i+1,{count,access}=f.state
  emit(count,j,'LW đọc '+access.value+' ở '+hex(access.addr)+'. '+(cache[j].state.hit?'Trúng cache.':'Trượt, cộng 10 nhịp.'))
  emit(count+1,j,'Cộng x28 vào x7. Tổng = '+run[count+1].state.regs[7]+'.')
  emit(count+4,j,j===n?'Xong '+n+' phần tử. '+cache[j].state.misses+' lần trượt, '+cache[j].state.hits+' lần trúng.':'Dời con trỏ tới '+hex(run[count+4].state.regs[5])+', còn '+(n-j)+' phần tử. Nhảy về lap.')
 }
 return out
}
lab(512,'Thực hành tổng hợp · Tổng mảng','capstone RISC-V trace cache CPI array stride benchmark profiling',
 'Cùng tính 1 + 2 + … + n bằng RISC-V. Chỉ đổi khoảng cách giữa các số trong RAM thì chương trình có chạy lâu hơn không?',
 'Chạy vòng lặp và lấy địa chỉ từ từng lệnh LW.|Đưa các địa chỉ vào cache bốn dòng 16 byte.|Đối chiếu tổng, số lệnh, số trượt và chi phí.',
 ['li x7, 0','beq x6, x0, het','lap: lw x28, 0(x5)','add x7, x7, x28','addi x5, x5, bước','addi x6, x6, -1','bne x6, x0, lap','het:'],
 'Tổng = n(n+1)/2. IC = 2 + 5n\nChu kỳ ước tính = IC + 10 × số trượt cache dữ liệu.',
 'Đây là cùng cách duyệt như bài tổng mảng. Lệnh ADDI tăng x5 thêm 4, 16 hoặc 64 byte. Địa chỉ 64 căn đầu dòng. Mỗi LW đã thực thi phát đúng một yêu cầu tới cache trực tiếp, bốn dòng 16 byte ban đầu rỗng. Các ô phía trên ghi địa chỉ thập phân.|Giả sử CPI nền 1 đã gồm chi phí trúng. Mỗi lần trượt cộng 10 nhịp, bỏ qua cache lệnh, chờ phụ thuộc và nhánh. Bước hiển thị nhóm các lệnh dời con trỏ, giảm bộ đếm và rẽ nhánh. Đây là ước tính theo mô hình.',
 'n = 8. Tổng 8 × 9/2 = 36. Có 2 + 5 × 8 = 42 lệnh động.|Bước 4 byte dùng địa chỉ 64…92 nằm trong hai dòng nên trượt 2 lần. Chi phí 42 + 2 × 10 = 62 nhịp.|Bước 16 hoặc 64 chạm tám khối khác nhau. Chi phí 42 + 8 × 10 = 122 nhịp. Tổng và số lệnh không đổi.',
 quiz('Tám phần tử liên tiếp, hai lần trượt và 42 lệnh. Chi phí ước tính?','42 nhịp|62 nhịp|122 nhịp',1,'42 nhịp nền cộng 20 nhịp trượt cache.'),
 [opt('layout','Khoảng','4 byte','16 byte','64 byte'),num('n','Độ dài',8,1,8)],['layout',2,'Đặt bước nhảy 64 byte. Dòng cache nào bị thay liên tục? Tổng có đổi không?'],
 sumExperiment,
 (b,p,k,{refs,reads,lines,target,hit,misses,sum})=>{
  b.tip('Chạm địa chỉ để xem LW tương ứng. Chạm dòng cache để thay khoảng cách dữ liệu.')
  b.row(-1.9,refs,reads-1,j=>b.go(2+3*j),j=>j<reads?mint:steel)
  for(const j of range(4)){
   const x=-4.38+1.96*j
   b.chip(x,.38,1.7,'D'+j,lines[j]===null?'—':'K'+lines[j],j===target?hit?mint:orange:steel,b.flip('layout'),.45)
   if(j===target)b.wire([[xx(reads-1,refs.length),-1.28],[x,-.47],[x,.04]],true)
  }
  b.chip(4.07,.38,2.51,'Trượt '+misses,'Σ '+sum,gold,b.go(1+refs.length*3),.45)
 })

lab(520,'Phân kỳ nhánh trên GPU','SIMT GPU warp divergence predication thread active mask utilization',
 'Tám luồng cùng nhóm GPU rẽ sang hai nhánh khác nhau. Tại sao cả nhóm có thể phải thực hiện cả hai đường?',
 'Tách mặt nạ luồng theo điều kiện rẽ nhánh.|Chạy từng đường có ít nhất một luồng cần dùng.|Hợp lại rồi đếm số vị trí tính thực sự có ích.',
 'A = các luồng có chỉ số < m|nếu A khác rỗng: chạy 3 nhịp|nếu B khác rỗng: chạy 2 nhịp|hợp nhóm và tính hiệu suất',
 'C = 3[m > 0] + 2[m < 8]\nHiệu suất = (3m + 2(8 − m)) / (8C)',
 'SIMT mô tả nhiều luồng cùng phát một lệnh. Trong mô hình nhóm tám luồng, chương trình có hai nhánh lần lượt dài ba và hai lệnh. Mỗi đường chạy dưới mặt nạ, làn không thuộc đường đó tạm thời không làm việc.|Bài giả sử hai đường được phát nối tiếp, không tính lệnh điều khiển, bộ nhớ hay nhóm khác che độ trễ. Kích thước nhóm và cơ chế lập lịch phụ thuộc GPU thực tế. Kết quả là hiệu suất của làn trong mô hình này.',
 'm = 5, có năm luồng chạy đường A và ba luồng chạy đường B.|A tốn 3 nhịp với 5 × 3 = 15 vị trí hữu ích. B tốn 2 nhịp với 3 × 2 = 6 vị trí.|Cả nhóm mất 5 nhịp, hiệu suất (15 + 6)/(8 × 5) = 52,5%. Nếu cả tám cùng vào A thì mất 3 nhịp.',
 quiz('Nếu cả tám luồng cùng vào B dài 2 lệnh, nhóm mất mấy nhịp tính?','5|3|2',2,'Mặt nạ A rỗng nên bỏ đường A, chạy hai nhịp B.'),
 [num('m','Luồng A',5,0,8)],['m',8,'Cho mọi luồng vào cùng một nhánh rồi so thời gian và số làn hữu ích.'],
 ({m})=>{
  const active=[...Array(m?3:0).fill('A'),...Array(m<8?2:0).fill('B')],cycles=active.length
  let work=0
  return ['Chọn',...active,'Hợp'].map((phase,k)=>{
   work+=phase==='A'?m:phase==='B'?8-m:0
   const used=Math.min(k,cycles),use=used?work/(8*used):0
   return frame(!k?0:phase==='A'?1:phase==='B'?2:3,!k?m+' luồng vào A, '+(8-m)+' vào B.':phase==='Hợp'?'Hợp lại. Có '+work+' vị trí hữu ích trong '+8*cycles+'.':'Chạy '+phase+'. Bật '+(phase==='A'?m:8-m)+' làn trong nhóm tám luồng.',
    {active,cycles,phase,work,use},'Nhịp '+used,'Có ích '+work,'Hiệu suất '+fmt(use*100,1)+'%')
  })
 },
 (b,{m},k,{active,phase})=>{
  b.tip('Chạm luồng để đặt ranh giới hai nhánh. Chạm một nhịp để xem mặt nạ hoạt động.')
  for(const i of range(8)){
   const group=i<m?'A':'B',on=phase===group||phase==='Chọn'||phase==='Hợp'
   b.chip(xx(i,8),-1.65,1.09,'T'+i,group,on?i<m?mint:blue:slate,{name:'Tách sau T'+i,click:()=>b.edit('m',i+1)},on?.77:.35)
  }
  b.row(.62,active,k-1,i=>b.go(i+1),i=>active[i]==='A'?mint:blue)
 })
