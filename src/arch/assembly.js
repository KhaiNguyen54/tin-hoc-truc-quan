// Follow an instruction through fetch / decode / execute / write-back before
// switching to instruction-level stepping and the editable machine.
lab(2,'Chu trình thực thi lệnh','instruction cycle fetch decode execute writeback PC IR nạp giải mã',
 'Để cộng hai số, CPU phải tìm đúng lệnh trong bộ nhớ, hiểu lệnh rồi mới thực hiện phép tính.',
 'PC chọn địa chỉ của lệnh cần nạp.|Giải mã và đọc hai thanh ghi nguồn.|ALU tính, CPU ghi kết quả rồi cập nhật PC.',
 'IR ← bộ_nhớ_lệnh[PC]|op, rd, rs1, rs2 ← giải_mã(IR)|a, b ← R[rs1], R[rs2]|t ← ALU(op, a, b)|R[rd] ← t, PC ← PC + 4',
 'Lệnh tuần tự RV32I dài 32 bit = 4 byte\nPC mới = PC cũ + 4. R[3] ← (R[1] ± R[2]) mod 2³²',
 'PC giữ địa chỉ lệnh, IR của máy minh họa giữ từ lệnh vừa đọc. Bộ giải mã dùng các trường của từ lệnh để chọn thanh ghi nguồn, phép ALU và đích ghi. Kiến trúc tập lệnh quy định hiệu ứng quan sát được.|Đây là các bước khái niệm, không suy ra rằng mọi CPU mất đúng năm chu kỳ. Lệnh nhảy, nhánh được lấy hoặc bẫy có thể đổi hướng PC. Ví dụ không dùng mở rộng lệnh nén.',
 'PC = 0x100 = 256. Bốn byte tại 0x100…0x103 ghép thành mã 0x002081B3.|Giải mã được add x3,x1,x2. Với x1 = 5, x2 = 3, ALU cho 5 + 3 = 8.|Ghi x3 = 8. Địa chỉ kế tiếp bằng 256 + 4 = 260 = 0x104.',
 quiz('PC = 0x100. Sau một lệnh RV32I tuần tự, PC bằng bao nhiêu?','0x101|0x108|0x104',2,'Lệnh chiếm bốn byte từ 0x100 đến 0x103.'),
 [opt('op','Lệnh','ADD','SUB'),opt('start','PC','0x100','0x108','0x200')],['op',1,'Đổi ADD thành SUB. Kiểm tra thành phần nào của từ lệnh thay đổi.'],
 ({op,start})=>{
  const pc=[256,264,512][start],name=op?'sub':'add',word=encodeRV(name,3,1,2)
  const {rd,rs1,rs2}=decodeRV(word),y=op?2:8
  return ['Nạp bốn byte từ '+hex(pc)+' được '+hex(word,8)+'.','Tách trường, đọc được '+name+' x'+rd+', x'+rs1+', x'+rs2+'.','Hai cổng đọc trả x1 = 5 và x2 = 3.','ALU tính 5 '+(op?'−':'+')+' 3 = '+y+'.','Ghi '+y+' vào x3 rồi chuyển tới '+hex(pc+4)+'.'].map((m,k)=>frame(k,m,{word,pc:pc+(k===4?4:0),y,name,x3:k===4?y:0},'PC '+hex(pc+(k===4?4:0)),'x3 '+(k===4?y:0)))
 },
 (b,p,k,{word,pc,y,name,x3})=>{
  b.tip('Chạm PC để đổi địa chỉ bắt đầu. Chạm một khối để xem giai đoạn đó.')
  rack(b,[['PC',hex(pc)],['IR',hex(word,8)],['Đọc','5 và 3']],k,[b.flip('start'),b.go(1),b.go(2)])
  b.wire([[3.56,-.93],[3.56,.5],[-3.56,.5],[-3.56,-.96]],k>=2)
  b.tile(2.84,.55,3.74,'ALU '+name.toUpperCase()+(k>=3?' '+y:''),k===3?gold:purple,b.go(3))
  b.tile(-2.84,.55,3.74,'x3 = '+x3,k===4?gold:mint,b.go(4))
  b.pulse([ -1.8,1.8,3.55,0,-3.55][k],k<2?-1.63:k===3?.55:-.47)
 })

function registerBoard(b,p,k,s){
 if(p.source&&s.access)return machineBoard(b,p,k,s)
 const {regs,pc,word,name,oldpc,rs1,rs2,rd,stopReason}=s
 const before=k?s.inputs:[regs[rs1],regs[rs2]],ins=decodeRV(word)
 const short=n=>n===undefined?'—':Math.abs(n)>9999999?hex(n):n
 b.tip('Chạm PC để lùi, chạm mã lệnh để tiến. Kéo khối trái để đổi tham số đầu.')
 const up=rs1===undefined?'PC '+hex(oldpc):'x'+rs1
 const first=Object.keys(p)[0]
 const change={name:'Đổi đầu vào',click:b.cycle(first),plane:'xy',drop:(x,y)=>b.edit(first,p[first]+Math.round(y*3))}
 b.chip(-3.89,-1.63,2.98,up,rs1===undefined?'—':short(before[0]),blue,change)
 b.chip(0,-1.63,3.13,name.toUpperCase(),s.pending?.label??(rs2!==undefined?'x'+rs2+' = '+short(before[1]):'i = '+(ins.imm??0)),gold,b.go(k+1))
 b.chip(3.89,-1.63,2.98,rd===undefined?'PC mới':'x'+rd,rd===undefined?hex(pc):short(regs[rd]),s.pending?steel:k?mint:steel,b.go(k+1))
 b.wire([[-3.8,-1.62],[3.8,-1.62]],!!k)
 b.pulse(k?1.98:-1.98,-1.62,'',gold,.64)
 b.tile(-2.82,.55,4.63,'PC '+hex(pc),stopReason?orange:blue,b.go(k-1))
 b.tile(2.82,.55,4.63,hex(word,8),cream,b.go(k+1))
}

rvLab(3,'Thanh ghi và phép cộng','add register file x0 zero toán hạng',
 'Một lệnh ADD đọc hai thanh ghi rồi ghi tổng vào đích. Nếu đổi đích thành x0, tổng có còn được giữ không?',
 'Đọc đích ở toán hạng đầu, rồi hai nguồn.|Cộng hai giá trị 32 bit và giữ 32 bit thấp.|Ghi kết quả nếu đích khác x0.',
 'add rd, rs1, rs2\nR[rd] ← (R[rs1] + R[rs2]) mod 2³² nếu rd ≠ 0. R[0] = 0.',
 'RV32I dùng 32 thanh ghi nguyên x0…x31. Đích được viết trước hai nguồn. Khi đích trùng nguồn, phép tính vẫn dùng giá trị nguồn trước khi ghi. x0 luôn đọc ra 0, rất tiện để sao chép hoặc tạo hằng.|ADD không tự tải dữ liệu từ RAM và không phát sinh bẫy tràn số nguyên. Các thanh ghi x1 và x2 ở máy mẫu dùng như toán hạng tự do. Theo ABI thông thường chúng được dành cho địa chỉ trả về và con trỏ ngăn xếp.',
 'Đặt x1 = 5, x2 = 3, x3 = 0. Lệnh add x3,x1,x2 chọn nguồn 1, 2.|ALU cộng 5 + 3 = 8. Mã 32 bit của tổng là 0x00000008.|CPU ghi 8 vào x3, giữ x1 và x2. PC tăng từ 0x100 lên 0x104.',
 quiz('Với x1 = 5 và x2 = 3, add x3,x1,x2 làm gì?','x3 nhận 8|x1 nhận 8|x2 nhận 5',0,'Toán hạng đầu của ADD là đích. Hai nguồn giữ nguyên.'),
 [num('a','x1',5,-99,99),num('b','x2',3,-99,99),opt('zero','Đích','x3','x0')],['zero',1,'Ghi vào x0 rồi mở bảng thanh ghi. Vì sao tổng không xuất hiện?'],
 ({a,b,zero})=>({inspect:true,init:{1:a,2:b},source:'add x'+(zero?0:3)+', x1, x2'}),registerBoard)

rvLab(451,'Hằng tức thời và lệnh ADDI','immediate addi sign extend x0 RISC-V load immediate',
 'Muốn tăng một bộ đếm, ta có cần thêm thanh ghi chỉ để giữ số 1? ADDI mã hóa sẵn một số nhỏ.',
 'Đọc nguồn và hằng tức thời 12 bit.|Mở rộng dấu hằng lên 32 bit.|Cộng vào nguồn rồi ghi lại đích.',
 '−2048 ≤ imm₁₂ ≤ 2047\nR[rd] ← (R[rs1] + SExt(imm₁₂)) mod 2³²',
 'ADDI có toán hạng thứ ba là hằng nằm trong từ lệnh. Khi nguồn là x0, lệnh khởi tạo được một số nhỏ trong một bước. Khi đích trùng nguồn, nó cập nhật bộ đếm tại chỗ.|Trọng số bit 11 là −2048. Hằng −1 có mẫu 0xFFF và được mở rộng thành 0xFFFFFFFF. Nếu muốn nạp số dương 4095, phải chọn cách tạo hằng khác.',
 'addi x5,x0,12 đưa 12 vào x5.|Hằng −3 có mã 4096 − 3 = 4093 = 0xFFD. Mở rộng dấu thành 0xFFFFFFFD.|addi x5,x5,-3 tính 12 + (−3) = 9. PC sau hai lệnh là 0x108.',
 quiz('Giá trị lớn nhất của hằng có dấu 12 bit là bao nhiêu?','4095|2047|2048',1,'Bit 11 dùng làm bit dấu. Giá trị dương lớn nhất là 2¹¹ − 1.'),
 [num('delta','Hằng',-3,-2048,2047),num('start','Ban đầu',12,-32,32)],['delta',-12,'Dùng hằng đối của 12 để đưa x5 về 0 mà không ghi x0.'],
 ({delta,start})=>({source:'addi x5, x0, '+start+'\naddi x5, x5, '+delta}),registerBoard)

rvLab(452,'So sánh có dấu và không dấu','SLT SLTU SLTI SLTIU signed unsigned',
 'Hai thanh ghi giữ −1 và 2. SLT và SLTU nhìn cùng các bit nhưng có thể đưa ra hai câu trả lời khác nhau.',
 'Chọn cùng cặp thanh ghi cho cả hai lệnh.|SLT đọc theo bù hai, SLTU đọc không dấu.|Ghi số 1 nếu nhỏ hơn, ngược lại ghi 0.',
 'SLT = [signed(a) < signed(b)]\nSLTU = [U(a) < U(b)], U(a) = a mod 2³²',
 'RISC-V dùng lệnh so sánh tạo 0 hoặc 1 trong thanh ghi thay vì đặt cờ điều kiện chung. SLT dùng thứ tự số nguyên có dấu. SLTU dùng thứ tự từ 0 đến 2³² − 1.|Nếu hai bit dấu giống nhau, hai thứ tự trùng nhau. Nếu khác, số có bit cao bằng 1 là phía nhỏ hơn theo SLT và lớn hơn theo SLTU. SLTIU vẫn mở rộng dấu hằng 12 bit trước khi đọc nó như số không dấu.',
 'x5 giữ −1, mã 0xFFFFFFFF. x6 giữ 2.|SLT so sánh −1 < 2 nên x7 = 1.|SLTU so sánh 4294967295 < 2, sai nên x8 = 0.',
 quiz('Lệnh nào cho 1 khi so −1 với 2 theo thứ tự nhỏ hơn?','Cả hai|SLTU|SLT',2,'Bit cao của −1 bằng 1 nên cách đọc không dấu cho số rất lớn.'),
 [num('a','x5',-1,-16,16),num('b','x6',2,-16,16)],['a',1,'Khi cả hai đầu vào dương, hai phép so sánh còn khác nhau không?'],
 ({a,b})=>({init:{5:a,6:b},source:'slt x7, x5, x6\nsltu x8, x5, x6'}),registerBoard)

function bitALU(b,p,k,s){
 if(p.source)return registerBoard(b,p,k,s)
 b.tip('Chạm công tắc để sửa byte đầu vào. Chạm một kết quả để xem lệnh tương ứng.')
 b.bank(-1.88,p.a&255,8,i=>({name:'Đảo bit '+i,click:()=>{
  const v=(p.a&255)^1<<i
  b.edit('a',p.signed!==undefined?sign(v,8):v)
 }}),p.i??-1,null)
 const names=p.i!==undefined?['AND','OR','XOR']:['SLL','SRL','SRA']
 b.row(.48,names.map((n,i)=>n+' '+(i<k?s.regs[6+i]:'…')),k-1,i=>b.go(i+1),j=>j<k?mint:steel)
}
rvLab(459,'Mặt nạ và cờ trạng thái','ANDI ORI XORI mask bật tắt kiểm tra bit',
 'Một byte có tám cờ độc lập. Làm sao kiểm tra, bật hoặc đảo một cờ mà không làm hỏng các cờ khác?',
 'Dịch 1 đến vị trí i để tạo mặt nạ.|AND tách bit. OR buộc bit đó lên 1.|XOR đảo đúng bit đã chọn.',
 'M = 1 << i\nKiểm tra (A ∧ M) ≠ 0. Bật A ∨ M. Đảo A ⊕ M. Tắt A ∧ ¬M.',
 'Ba lệnh đều đọc x5 ban đầu, ghi ba đích riêng để tiện đối chiếu. Kết quả AND có thể là 8 hay 32 thay vì 1. Muốn chuẩn hóa về 0 hoặc 1 hãy so sánh với 0 hoặc dịch phải i vị trí.|Ở đây chỉ sửa byte thấp nên mặt nạ luôn vừa trong hằng 12 bit dương. Đối với bit cao hơn cần lưu mặt nạ vào thanh ghi rồi dùng AND, OR, XOR. Thứ tự bit tính từ phải, bắt đầu bằng 0.',
 'x5 = 13 = 00001101₂. Chọn i = 2 nên M = 4 = 00000100₂.|AND cho x6 = 4 nên cờ đã bật. OR cho x7 = 13 vì cờ vốn bằng 1.|XOR cho x8 = 9 = 00001001₂. Các bit còn lại giữ nguyên.',
 quiz('Đảo bit 2 của số 13 cho kết quả nào?','9|4|17',0,'13 xor 4 xóa bit có trọng số 4, còn 8 + 1.'),
 [num('i','Vị trí i',2,0,7),num('a','x5',13,0,255)],['i',1,'Chọn một bit ban đầu bằng 0. Kết quả OR và XOR có bằng nhau không?'],
 ({a,i})=>({init:{5:a},source:['andi','ori','xori'].map((op,j)=>op+' x'+(6+j)+', x5, '+(1<<i)).join('\n')}),bitALU)

rvLab(460,'Dịch trái và dịch phải','SLLI SRLI SRAI logical arithmetic shift dấu',
 'Khi x5 giữ số âm, dịch phải có luôn tương đương chia cho 2 không? So sánh hai cách điền bit cao.',
 'SLLI dịch trái, điền 0 ở dưới.|SRLI dịch phải, điền 0 ở trên.|SRAI dịch phải và sao chép bit dấu.',
 'SLLI = (U(x) × 2ᵏ) mod 2³²\nSRLI = ⌊U(x)/2ᵏ⌋. SRAI = ⌊signed(x)/2ᵏ⌋.',
 'Số được nhập theo bù hai 8 bit rồi mở rộng dấu lên 32 bit. Mô hình cho sửa 8 bit thấp. Cả ba lệnh đều chạy trên toàn bộ 32 bit với số vị trí dịch 0 đến 31.|Dịch phải số học làm tròn về âm vô cùng. DIV của RISC-V làm tròn về 0 nên hai kết quả có thể lệch 1 với số âm không chia hết. Lệnh dịch với số vị trí trong thanh ghi chỉ dùng 5 bit thấp của nguồn thứ hai.',
 'x5 = −9, mã 0xFFFFFFF7. Dịch trái một vị trí cho 0xFFFFFFEE = −18.|Đọc không dấu là 4294967287. SRLI cho ⌊4294967287/2⌋ = 2147483643.|SRAI giữ bit dấu, được ⌊−9/2⌋ = −5. Chia nguyên hướng về 0 sẽ cho −4.',
 quiz('SRAI dịch −9 sang phải một bit thu được gì?','−4|−5|4',1,'Sao chép bit dấu tương ứng với làm tròn xuống.'),
 [num('shift','Số bit',1,0,31),num('a','x5',-9,-128,127)],['a',9,'Đổi thành 9. Hai phép dịch phải còn khác nhau không?'],
 ({a,shift})=>({init:{5:a},source:['slli','srli','srai'].map((op,j)=>op+' x'+(6+j)+', x5, '+shift).join('\n')}),
 (b,p,k,s)=>bitALU(b,{...p,signed:true},k,s))

rvLab(461,'Tạo hằng bằng LUI và ADDI','load constant high low split %hi %lo rounding sign extension',
 'Ghép 0x12345ABC tưởng như chỉ cần lấy 0x12345 và 0xABC. Vì sao cần tăng phần cao thêm 1?',
 'Đọc 12 bit thấp như hằng có dấu.|Tính phần cao đã hiệu chỉnh và nạp bằng LUI.|Cộng lại phần thấp bằng ADDI.',
 'L = signed₁₂(C mod 4096)\nH = ((C − L)/4096) mod 2²⁰. C ≡ (H << 12) + L (mod 2³²)',
 'ADDI chỉ nhận hằng từ −2048 đến 2047. Nếu bit 11 bật, giá trị cần cộng là phần thấp trừ 4096. LUI phải bù trước 4096 bằng cách tăng phần cao một đơn vị.|Có thể tính H bằng cách cộng 0x800 vào C trước khi dịch phải 12 và giữ 20 bit thấp. Bài giữ phần cao ban đầu là 0x12345 để tập trung vào ranh giới 0x7FF và 0x800.',
 'C = 0x12345ABC. Trường 0xABC là 2748, mở rộng dấu được 2748 − 4096 = −1348.|Tăng H thành 0x12346. LUI tạo 0x12346000.|ADDI cộng −1348, cho đúng 0x12345ABC.',
 quiz('Khi 12 bit thấp bằng 0x800, ADDI phải dùng hằng nào?','2048|0|−2048',2,'0x800 có bit dấu 12 bit bật và các bit khác tắt.'),
 [num('lo','12 bit thấp',2748,0,4095)],['lo',2047,'Ngay dưới ngưỡng 2048, phần cao còn cần cộng bù không?'],
 ({lo})=>({source:'lui x5, '+hex(0x12345+(lo>=2048?1:0))+'\naddi x5, x5, '+sign(lo,12)}),registerBoard)

rvLab(462,'Lệnh giả và mã máy thật','pseudoinstruction assembler li mv neg not nop x0',
 'MV, NEG và NOT xuất hiện trong hợp ngữ nhưng có thể viết lại bằng các lệnh cơ sở nào?',
 'Nạp một hằng nhỏ bằng LI rồi sao chép bằng MV.|Dùng NEG để đổi dấu và NOT để đảo bit.|Xem tên thật trên CPU và so sánh mã máy.',
 'li rd,k → addi rd,x0,k khi k vừa 12 bit\nmv rd,rs → addi rd,rs,0\nneg rd,rs → sub rd,x0,rs\nnot rd,rs → xori rd,rs,−1',
 'Lệnh giả giúp người viết diễn đạt ý định. Trình hợp dịch chuyển nó thành một hoặc nhiều lệnh máy hợp lệ. CPU giải mã các lệnh thật. NOP thường là addi x0,x0,0.|Xưởng chỉ hỗ trợ LI cho hằng có dấu 12 bit. Dùng cặp LUI và ADDI cho hằng lớn hơn. Đảo toàn bộ bit của a cho −a − 1 theo bù hai nên NOT khác NEG đúng một đơn vị theo modulo.',
 'li t0,7 tạo addi x5,x0,7. mv t1,t0 tạo addi x6,x5,0 nên x6 = 7.|neg t2,t1 là sub x7,x0,x6, cho x7 = −7.|not a0,t1 là xori x10,x6,-1, cho x10 = −8 = 0xFFFFFFF8.',
 quiz('NOT của 7 trên 32 bit, đọc có dấu, bằng bao nhiêu?','−8|−7|8',0,'Đảo bit 7 cho −7 − 1 = −8.'),
 [num('v','Hằng',7,-32,32),opt('real','Hiển thị','Lệnh giả','Lệnh thật')],['real',1,'So sánh mã máy của từng dòng trước và sau khi viết lại bằng lệnh thật.'],
 ({v,real})=>({source:real?'addi x5, x0, '+v+'\naddi x6, x5, 0\nsub x7, x0, x6\nxori x10, x6, -1':'li t0, '+v+'\nmv t1, t0\nneg t2, t1\nnot a0, t1'}),registerBoard)

rvLab(4,'Đọc và ghi bộ nhớ','LW SW word RAM little-endian offset địa chỉ hiệu dụng',
 'SW ghi một từ 32 bit vào bốn byte liên tiếp trong RAM. LW đọc lại từ đó vào một thanh ghi khác.',
 'Tính địa chỉ từ thanh ghi cơ sở và độ lệch byte.|SW đặt byte thấp ở địa chỉ thấp theo little-endian.|LW ghép lại bốn byte và ghi kết quả vào x4.',
 'EA = R[x1] + imm\nM[EA+i] = (U(x3) >> 8i) mod 256\nU(x4) = Σ M[EA+i] × 256ⁱ, i = 0…3',
 'RV32I đánh địa chỉ theo byte. Một từ rộng 32 bit chiếm 4 địa chỉ liên tiếp. Độ lệch trong lệnh là số byte có dấu. Mô hình dùng vùng lệnh riêng và yêu cầu truy cập từ căn hàng 4 byte.|SW lấy dữ liệu từ x3. LW ghi kết quả vào x4. Chọn số có các byte khác nhau để dễ thấy thứ tự lưu. Phần hiển thị RAM ghi mỗi byte bằng hai chữ số hệ 16, địa chỉ ở hàng dưới.',
 'x1 = 0x100, độ lệch 4 nên EA = 0x104 = 260.|x3 = 1025 = 4 × 256 + 1. SW ghi 01, 04, 00, 00 vào 0x104…0x107.|LW ghép 1 + 4 × 256 + 0 + 0 = 1025 và ghi x4.',
 quiz('x1 = 0x100. sw x3,4(x1) bắt đầu ghi ở đâu?','0x100|0x104|0x110',1,'Độ lệch được tính bằng byte. Cộng 4 vào 0x100 được 0x104.'),
 [num('off','Độ lệch',4,0,8,4),num('val','x3',1025,0,65535)],['val',256,'So sánh 255 với 256. Byte nào đổi khi có nhớ sang cột tiếp theo?'],
 ({off,val})=>({inspect:true,base:0x1000,focus:256+off,init:{1:256,3:val},source:'sw x3, '+off+'(x1)\nlw x4, '+off+'(x1)'}))

rvLab(463,'Nạp byte và nửa từ','LB LBU LH LHU byte half word signed load mở rộng dấu',
 'Bộ nhớ chỉ chứa các byte. Tại sao đọc cùng một địa chỉ có khi được −1, có khi lại được 255?',
 'Đọc một byte bằng LB và LBU.|Đọc hai byte bằng LH và LHU.|So sánh bit dấu ở vị trí 7 với vị trí 15.',
 'B = M[a], H = B + 256M[a+1]\nLB = B − 256b₇. LH = H − 65536b₁₅\nLBU = B. LHU = H.',
 'Chữ U ở cuối tên lệnh nạp yêu cầu điền 0 vào các bit cao. LB và LH mở rộng dấu từ độ rộng dữ liệu được nạp. Cả bốn cách đều ghi đủ thanh ghi đích 32 bit.|Dấu của nửa từ phụ thuộc bit cao của byte thứ hai trong little-endian. Địa chỉ đầu ở đây chia hết cho 2. Các lệnh nạp không sửa nội dung RAM. Mở bảng thanh ghi để đối chiếu cả bốn kết quả.',
 'M[64] = 0xFF = 255. LB cho 255 − 256 = −1. LBU cho 255.|M[65] = 0x80 = 128 nên H = 255 + 128 × 256 = 33023.|LH cho 33023 − 65536 = −32513. LHU cho 33023.',
 quiz('Cùng đọc byte 0xFF, LBU trả về gì?','−1|255|65535',1,'LBU điền 0 vào 24 bit cao nên giá trị là 255.'),
 [num('lo','Byte thấp',255,0,255),num('hi','Byte cao',128,0,255)],['hi',0,'Chỉ đổi byte thứ hai. Kết quả LB và LH thay đổi thế nào?'],
 ({lo,hi})=>({init:{5:64},focus:64,data:[[64,lo+256*hi,2]],source:'lb x6, 0(x5)\nlbu x7, 0(x5)\nlh x8, 0(x5)\nlhu x9, 0(x5)'}))

rvLab(464,'Căn hàng khi truy cập','alignment misaligned trap exception lỗi địa chỉ word',
 'Đọc bốn byte từ địa chỉ 66 có gì khác với 64? Thử thay đổi kích thước để tìm ranh giới hợp lệ.',
 'Lấy địa chỉ cơ sở cộng độ lệch.|Tính địa chỉ lấy dư theo kích thước truy cập.|Máy mẫu chỉ đọc khi số dư bằng 0.',
 'EA = base + offset. Căn tự nhiên khi EA mod B = 0\nB = 1, 2, 4 byte lần lượt cho LB, LH, LW.',
 'Truy cập căn hàng nằm trong một đơn vị tự nhiên. Khi lệch hàng, phần cứng có thể phải ghép nhiều phần, thậm chí đi qua hai dòng cache hoặc trang.|Môi trường thực thi RISC-V có thể hỗ trợ hoặc phát sinh ngoại lệ với truy cập lệch hàng. Xưởng chọn cách dừng trước lệnh lỗi, giữ PC và thanh ghi cũ. Một cách đọc khả chuyển cho dữ liệu lệch là nạp từng byte rồi dịch và ghép.',
 'Đặt x5 = 64, offset = 2. Địa chỉ thực là 66 = 0x42.|LW cần B = 4. Vì 66 mod 4 = 2, máy mẫu dừng trước khi ghi x6.|Đổi sang LH. 66 mod 2 = 0. Hai byte 03 04 cho 3 + 4 × 256 = 1027.',
 quiz('LH tại địa chỉ 66 có căn hàng tự nhiên không?','Có|Không|Tùy dữ liệu',0,'66 chia hết cho 2 nên truy cập nửa từ căn hàng.'),
 [num('off','Độ lệch',2,0,4),opt('size','Lệnh','LW','LH','LB')],['size',1,'Giữ địa chỉ 66 nhưng đọc nửa từ. Kiểm tra x6 và PC.'],
 ({off,size})=>({inspect:true,init:{5:64},focus:64,data:[[64,0x04030201],[68,0x08070605]],source:['lw','lh','lb'][size]+' x6, '+off+'(x5)'}))

rvLab(465,'Ghi một phần của từ','SB SH byte enable write mask little-endian store',
 'Muốn sửa một byte của màu 32 bit mà giữ nguyên các byte còn lại, cần ghi vào địa chỉ nào?',
 'Xem bốn byte gốc theo thứ tự tăng địa chỉ.|SB ghi 8 bit thấp, SH ghi 16 bit thấp.|Đọc lại cả từ bằng LW để kiểm tra phần còn nguyên.',
 'B = 1 hoặc 2. M[EA+j] ← (U(rs2) >> 8j) mod 256, 0 ≤ j < B\nCác địa chỉ ngoài khoảng ghi giữ nguyên.',
 'Lệnh lưu chọn những đường byte được phép đổi. Các bit cao của thanh ghi nguồn bị bỏ khi ghi hẹp. Trong little-endian, byte ở độ lệch 0 có trọng số 1, độ lệch 1 có trọng số 256.|Bài này dùng nửa từ thấp hoặc cao để luôn căn hàng khi chọn SH. SB vào cùng địa chỉ chỉ sửa byte thứ nhất của cặp. Ghi một phần ở đây minh họa bộ nhớ thường, không suy ra cách thiết bị xử lý từng bề rộng.',
 '0x11223344 ở địa chỉ 64 có các byte 44 33 22 11.|x6 = 0xABCD. sb x6,2(x5) ghi 0xCD vào địa chỉ 66. Ba byte kia giữ nguyên.|Đọc lại 44 33 CD 11 cho 0x11CD3344. Đổi sang SH sẽ cho 0xABCD3344.',
 quiz('SB với x6 = 0xABCD ghi byte nào?','AB|Cả AB và CD|CD',2,'SB luôn lấy 8 bit thấp, ở đây là 0xCD.'),
 [num('off','Độ lệch',2,0,2,2),opt('half','Ghi','SB','SH')],['half',1,'Giữ địa chỉ và đổi sang SH. Đếm số ô thực sự đổi.'],
 ({off,half})=>({init:{5:64,6:0xabcd},focus:64,data:[[64,0x11223344]],source:(half?'sh':'sb')+' x6, '+off+'(x5)\nlw x7, 0(x5)'}))

function flowBoard(b,p,k,s){
 if(p.source)return registerBoard(b,p,k,s)
 b.tip('Chạm thanh ghi để tiến một bước. Chạm địa chỉ lệnh để quay lại lần thực thi gần nhất.')
 if(p.n!==undefined){
  const x=s.regs[5]
  rack(b,[['x5 · còn lại',x],['x5 ≠ 0',x?'Đúng':'Sai'],['PC',hex(s.pc)]],!k?2:s.written?0:1,range(3).map(()=>b.go(k+1)))
 }else{
  const registers=p.arg!==undefined?[1,2,10]:[5,6,7]
  rack(b,registers.map(j=>['x'+j+' · '+abi[j],s.regs[j]]),registers.indexOf(s.written),registers.map(()=>b.go(k+1)))
 }
 const items=s.prog.words,base=s.prog.base
 const current=(s.oldpc-base)/4,start=between(current-3,0,Math.max(0,items.length-7))
 b.row(.57,items.slice(start,start+7).map((w,i)=>hex(base+4*(start+i))),current-start,j=>{
  const pc=base+4*(start+j)
  return {name:'Xem lệnh '+hex(pc),click:()=>{
   const last=frames.findLastIndex((f,h)=>h>0&&h<k&&f.state.oldpc===pc)
   const first=frames.findIndex((f,h)=>h>0&&f.state.oldpc===pc)
   b.jump(last<0?Math.max(first,0):last)
  }}
 },i=>base+4*(start+i)===s.pc?mint:steel)
}
rvLab(466,'Điều kiện if và else','BLT BGE compare min max branching control flow JAL J',
 'Lấy số lớn hơn của x5 và x6 mà chỉ sao chép một trong hai. Nhánh nào được chạy khi hai số bằng nhau?',
 'BLT so sánh hai nguồn theo bù hai.|Nhánh sai chép x5 rồi nhảy qua khối còn lại.|Nhánh đúng chép x6. Cả hai gặp nhau ở cuối.',
 'PC′ = PC + Δ nếu x5 < x6, ngược lại PC + 4\nx7 = max(x5,x6)',
 'Một nhánh điều kiện có hai hướng. Đường đi thẳng thực hiện lệnh kế tiếp, còn đường được lấy chuyển đến nhãn. Để tránh chạy cả hai khối, đường đi thẳng cần một lệnh nhảy qua phần còn lại.|MV là lệnh giả sao chép, J là jal x0,nhãn. Tại nhãn kết thúc, x7 giữ số lớn hơn dù hai đường thực thi số lệnh khác nhau. BLT so sánh nghiêm ngặt nên bằng nhau sẽ đi thẳng.',
 'x5 = 3, x6 = 8. Tại 0x100, 3 < 8 là đúng.|Nhãn lon ở 0x10C. Độ lệch là 12 byte, bỏ qua MV và J ở nhánh kia.|Chép x6 sang x7 được 8, PC thành 0x110. Hai lệnh đã thực thi.',
 quiz('x5 = x6 = 4. BLT có lấy nhánh không?','Có|Không|Luôn dừng',1,'4 không nhỏ hơn 4 nên chạy đường đi thẳng.'),
 [num('a','x5',3,-20,20),num('b','x6',8,-20,20)],['a',12,'Quan sát đường đi qua lệnh j và so sánh số lệnh đã chạy.'],
 ({a,b})=>({init:{5:a,6:b},source:'blt x5, x6, lon\nmv x7, x5\nj xong\nlon: mv x7, x6\nxong:'}),flowBoard)

rvLab(5,'Rẽ nhánh và vòng lặp','BNE loop label counter ADDI đếm ngược',
 'CPU lặp lại hai lệnh bằng cách giảm một bộ đếm rồi quay về nhãn cũ nếu số đếm chưa bằng 0.',
 'Đặt x5 = N với N dương.|Trừ 1 và so sánh với x0.|Khác 0 thì quay lại. Bằng 0 thì đi tiếp.',
 'Sau j vòng, x5 = N − j\nThân lặp có 2N lệnh, nhánh được lấy N − 1 lần.',
 'BNE kiểm tra bất đẳng thức giữa hai thanh ghi. Nhãn lap gắn với địa chỉ của ADDI. Cặp lệnh hoạt động như do…while vì giảm trước, kiểm tra sau.|Xưởng đặt sẵn x5 nên số lệnh đếm trong bài chỉ tính phần thân. Với N = 0, giảm trước sẽ tạo −1 và không thoát ngay. Muốn xử lý 0 phần tử, thêm BEQ trước khi vào vòng như trong bài tổng mảng.',
 'Bắt đầu x5 = 3. ADDI tại 0x100 tạo 2, BNE tại 0x104 quay lại với độ lệch −4.|Lượt hai, x5 còn 1 nên quay lại. Lượt cuối x5 = 0, BNE không lấy nhánh.|Tổng 2 × 3 = 6 lệnh, quay lại 2 lần, PC cuối bằng 0x108.',
 quiz('Bộ đếm bắt đầu bằng 3. Có mấy lần nhảy về nhãn lap?','3|2|1',1,'Chỉ quay lại khi x5 bằng 2 và 1. Lần kiểm tra thứ ba thoát vòng.'),
 [num('n','Số vòng',3,1,10)],['n',1,'Chạy đúng một vòng và tìm xem có lần nào PC quay về không.'],
 ({n})=>({init:{5:n},source:'lap: addi x5, x5, -1\nbne x5, x0, lap'}),flowBoard)

function arrayBoard(b,p,k,s){
 if(p.source||s.stopReason)return machineBoard(b,p,k,s)
 const bytes=p.text!==undefined,len=bytes?1:4,start=64,items=bytes?7:5
 const vals=range(items).map(i=>bytes?s.mem[start+i]||'NUL':new DataView(s.mem.buffer).getInt32(start+i*4,true))
 const ptr=s.access?.addr??s.regs[5]
 const at=(ptr-start)/len
 b.tip('Chạm phần tử để xem lần nạp. Kéo con trỏ đến một ô để đổi đầu vào.')
 b.row(-1.87,vals,at,j=>({name:'Xem lần đọc ô '+j,click:()=>{
  const i=frames.findIndex(f=>f.state.access?.addr===start+j*len)
  if(i>=0)b.jump(i)
  else if(!bytes)b.edit(p.i===undefined?'n':'i',p.i===undefined?j+1:j)
  else b.jump(0)
 }}))
 for(const i of range(items))b.label(xx(i,items),.26,-1,start+len*i,.38,ink)
 const g=b.group(xx(between(at,0,items-1),items),.21,-.47,{name:'Đổi đầu vào bằng con trỏ',id:'p',click:b.cycle(bytes?'text':p.i===undefined?'n':'i'),drop:x=>{
  const j=between(Math.round(x*items/10.7+(items-1)/2),0,items-1)
  if(bytes)b.edit('text',j%3)
  else b.edit(p.i===undefined?'n':'i',p.i===undefined?j+1:j)
 }})
 b.ball(0,0,0,.18,gold,g)
 for(const [j,n] of [5,6,7].entries())b.tile(xx(j,3),.8,3.27,'x'+n+' = '+s.regs[n],s.written===n?gold:colors[j],b.go(k+1),.35,.85)
}
const wordsAt=(arr,start=64)=>arr.map((v,i)=>[start+i*4,v])
rvLab(467,'Con trỏ và chỉ số mảng','array indexing SLLI offset pointer arithmetic',
 'Với mảng số nguyên 32 bit, phần tử thứ i nằm cách đầu mảng bao nhiêu byte? Thử dịch trái trước khi cộng.',
 'Nhân chỉ số từ 0 với 4 bằng SLLI.|Cộng độ lệch byte vào địa chỉ cơ sở.|Nạp một từ có căn hàng bằng LW.',
 'EA(i) = base + i × sizeof(T)\nSố nguyên 32 bit có sizeof(T) = 4, nên 4i = i << 2.',
 'Một con trỏ chỉ giữ địa chỉ, không tự biết kích thước phần tử. Trình biên dịch chuyển phép truy cập a[i] thành phép nhân hoặc dịch, cộng và nạp. Độ lệch trong LW là hằng nên chỉ số động phải được tính trước.|Mẫu gồm 5 số [3, −2, 7, 4, 9] tại địa chỉ 64. Giới hạn i trong 0…4 là trách nhiệm chương trình. Phần cứng không tự phân biệt truy cập ngoài mảng nhưng còn nằm trong RAM hợp lệ.',
 'Chọn i = 2. SLLI dịch 2 sang trái hai vị trí thành 8.|Địa chỉ cơ sở 64 cộng 8 được 72 = 0x48.|LW đọc bốn byte 07 00 00 00 và ghi x7 = 7. Đây là phần tử thứ ba.',
 quiz('Phần tử có chỉ số 3 của mảng tại 64 nằm ở đâu?','67|72|76',2,'Mỗi phần tử dài 4 byte. 64 + 3 × 4 = 76.'),
 [num('i','Chỉ số',2,0,4),num('first','a[0]',3,-9,9)],['i',4,'Kéo chỉ số tới ô cuối rồi kiểm tra địa chỉ byte lớn nhất bị đọc.'],
 ({i,first})=>({init:{5:64,6:i},data:wordsAt([first,-2,7,4,9]),focus:64,source:'slli x6, x6, 2\nadd x5, x5, x6\nlw x7, 0(x5)'}),arrayBoard)

rvLab(468,'Tính tổng mảng bằng hợp ngữ','sum array loop pointer BEQ BNE LW accumulate',
 'Một vòng lặp vừa cộng dồn vừa dời con trỏ. Làm sao bảo đảm mỗi phần tử chỉ được đọc một lần?',
 'Khởi tạo tổng x7 = 0. Nếu N = 0 thì thoát.|Nạp một từ, cộng vào tổng rồi tăng x5 thêm 4.|Giảm x6 và quay lại nếu còn phần tử.',
 'Sau j lượt, x5 = base + 4j, x6 = N − j\nx7 = Σ a[i] với 0 ≤ i < j. Số lệnh = 2 + 5N.',
 'Bất biến vòng lặp mô tả trạng thái ngay trước mỗi lần nạp. Con trỏ x5 luôn trỏ phần tử kế, x6 đếm số phần tử còn lại, x7 là tổng của phần đã xử lý. Dãy mẫu [3, −2, 7, 4, 9] bắt đầu ở 64.|Kiểm tra BEQ trước vòng tránh đọc dữ liệu khi N = 0. Mỗi phần tử dùng một LW, một ADD, hai ADDI và một BNE. Tổng trên RV32 được giữ theo modulo 2³² nếu vượt độ rộng.',
 'N = 3. Lần đầu đọc địa chỉ 64, tổng thành 3. Tăng x5 thành 68 và giảm x6 còn 2.|Đọc −2 tại 68 rồi 7 tại 72, tổng đổi từ 3 sang 1 rồi 8.|Con trỏ cuối là 76, x6 = 0. Có 2 + 5 × 3 = 17 lệnh và 3 lần nạp.',
 quiz('Nếu N = 0, có bao nhiêu lần LW được thực hiện?','0|1|5',0,'BEQ đi thẳng đến nhãn kết thúc trước lần nạp đầu tiên.'),
 [num('n','Độ dài',3,0,5),num('second','a[1]',-2,-9,9)],['n',0,'Thử mảng rỗng. Theo dõi PC khi nhánh đầu tiên bỏ qua cả vòng lặp.'],
 ({n,second})=>({init:{5:64,6:n},focus:64,data:wordsAt([3,second,7,4,9]),source:'addi x7, x0, 0\nbeq x6, x0, xong\nlap: lw x28, 0(x5)\nadd x7, x7, x28\naddi x5, x5, 4\naddi x6, x6, -1\nbne x6, x0, lap\nxong:'}),arrayBoard)

rvLab(469,'Chuỗi byte và ký tự kết thúc','strlen ASCII UTF-8 NUL LBU string length',
 'Muốn đo chiều dài một chuỗi kết thúc bằng byte 0, CPU phải đọc bao nhiêu byte? Thử với chuỗi rỗng.',
 'LBU lấy một byte vào x6.|Nếu byte bằng 0 thì dừng trước khi tăng biến đếm.|Tăng x7 và con trỏ x5 thêm 1 rồi lặp.',
 'n = min {i ≥ 0 sao cho M[base+i] = 0}\nSố lần đọc = n + 1, số lệnh của mẫu = 5n + 3.',
 'Chuỗi kiểu C dùng byte 0, gọi là NUL, để đánh dấu cuối. Ký tự chữ số 0 trong ASCII có mã 48 nên vẫn được đếm. Xưởng đặt trước một byte kết thúc trong vùng hợp lệ.|Bộ đếm này đo số byte. Một ký tự Unicode mã hóa UTF-8 có thể chiếm nhiều byte. Ví dụ chữ Á dựng sẵn có hai byte C3 81. Khi không bảo đảm có NUL trong vùng dữ liệu, cần giới hạn độ dài khi duyệt.',
 'Chuỗi CPU bắt đầu tại 64. C, P, U có mã 67, 80, 85.|Ba byte khác 0 làm x7 lần lượt nhận 1, 2, 3. Con trỏ sang 67.|Đọc thêm byte 0 để thoát. Chiều dài 3, số lần đọc 4, số lệnh 5 × 3 + 3 = 18.',
 quiz('Chuỗi rỗng đã có NUL ở ô đầu. Cần đọc mấy byte?','0|1|2',1,'Vẫn phải nạp byte đầu tiên mới biết nó bằng 0.'),
 [opt('text','Chuỗi','CPU','Rỗng','Á')],['text',2,'Một chữ Á dựng sẵn chiếm bao nhiêu byte UTF-8 trước NUL?'],
 ({text})=>({init:{5:64},focus:64,data:[[67,80,85,0],[0],[195,129,0]][text].map((v,i)=>[64+i,v,1]),source:'li x7, 0\nlap: lbu x6, 0(x5)\nbeq x6, x0, het\naddi x7, x7, 1\naddi x5, x5, 1\nj lap\nhet:'}),arrayBoard)

rvLab(470,'Gọi hàm và trở về','JAL JALR ret calling convention ra a0 leaf ABI',
 'Chương trình gọi hàm nhân đôi rồi quay lại. Hãy theo dõi hai địa chỉ khác nhau do một lệnh JAL tạo ra.',
 'Đặt tham số vào a0. JAL lưu đường về trong ra.|Hàm lá tính kết quả ngay trong a0.|RET dùng JALR trở về. Lệnh J bỏ qua thân hàm.',
 'jal ra,Δ ⇒ ra ← PC + 4, PC ← PC + Δ\nret = jalr x0,0(ra) ⇒ PC ← ra ∧ (−2)',
 'Theo ABI chuẩn, x1 có tên ra, x10 có tên a0 dùng cho tham số đầu và kết quả nguyên. Hàm lá không gọi hàm khác nên có thể giữ nguyên ra trong toàn bộ lần gọi này.|JALR tính đích từ thanh ghi cộng hằng rồi xóa bit 0. Bản RV32I không nén vẫn yêu cầu bit 1 của đích bằng 0. RET không tự khôi phục thanh ghi khác, hàm phải tự thực hiện việc đó khi cần.',
 'PC = 0x100. Lệnh jal ra,doi lưu ra = 0x104 và nhảy tới 0x108.|Với a0 = 6, add a0,a0,a0 cho 6 + 6 = 12. PC sang 0x10C.|ret trở lại 0x104. Lệnh j xong nhảy tới 0x110. Kết quả a0 = 12.',
 quiz('Trong ví dụ, địa chỉ nào được lưu vào ra?','0x108|0x10C|0x104',2,'ra giữ PC + 4 của lệnh gọi, tức địa chỉ tiếp tục sau khi hàm kết thúc.'),
 [num('arg','Tham số',6,-20,20)],['arg',-4,'Đổi tham số thành −4. Những địa chỉ điều khiển nào giữ nguyên?'],
 ({arg})=>({init:{10:arg},source:'jal ra, doi\nj xong\ndoi: add a0, a0, a0\nret\nxong:'}),flowBoard)

function stackBoard(b,p,k,s){
 if(p.source)return machineBoard(b,p,k,s)
 const {regs,mem,access}=s,depth=(ramSize-regs[2])/16,view=new DataView(mem.buffer)
 b.tip('Chạm một khung để tìm lúc cấp phát. Chạm sp để lùi, chạm a0 để tiến.')
 for(const [i,n] of [1,2,10].entries())b.chip(-4.15+2.95*i,-1.76,2.55,abi[n],n===1?hex(regs[n]):regs[n],s.written===n?gold:colors[i],b.go(k+(n===2?-1:1)))
 b.chip(4.09,-1.76,2.48,'PC',hex(s.pc),purple,b.go(k+1))
 const size=p.depth===undefined?1:Math.max(1,p.depth)
 for(const i of range(size)){
  const addr=ramSize-16*(i+1),value=view.getInt32(addr+8,true),ra=view.getInt32(addr+12,true),active=i<depth
  const select={name:'Khung tại '+addr,click:()=>{
   const j=frames.findIndex(f=>f.state.regs[2]===addr)
   b.jump(j<0?0:j)
  }}
  const c=active?(i===depth-1?gold:mint):steel
  const g=b.tile(xx(i,size),.3,Math.min(5.1,10.6/size-.11),active?addr:'Trống',c,select,.51,1.55)
  if(active)b.label(0,.55,.83,(p.depth===undefined?'s0 ':'n ')+value,.43,cream,g,10.5/size-.1)
  if(active&&size<=3)b.label(0,1,-.74,'ra '+hex(ra),.41,access?.addr===addr+12?gold:ink,g)
 }
}
rvLab(471,'Khung ngăn xếp và ABI','stack frame caller callee saved sp s0 ABI prologue epilogue',
 'Hàm ngoài cần gọi hàm trong mà vẫn giữ được đường về và giá trị s0 của bên gọi. Hai giá trị được đặt ở đâu?',
 'Trừ 16 khỏi sp. Lưu ra và s0 vào khung mới.|Giữ tham số ở s0 khi gọi hàm trong.|Khôi phục s0, ra và sp trước RET.',
 'sp mới = sp cũ − 16\nĐịa chỉ lưu ra = sp mới + 12, s0 = sp mới + 8\na0 cuối = (a0 đầu + 1) + a0 đầu',
 'ABI RISC-V chuẩn yêu cầu sp căn 16 byte. Ngăn xếp phát triển về địa chỉ thấp. Một từ 32 bit chiếm 4 byte, khung ở đây dành 8 byte để giữ hai giá trị và 8 byte để duy trì căn hàng.|s0 là thanh ghi hàm được gọi phải bảo toàn. ra có thể bị thay khi gọi tiếp nên hàm ngoài tự lưu đường về trước khi JAL lần nữa. Các ô cũ vẫn có thể còn dữ liệu sau khi nhả khung nhưng không còn thuộc về hàm.',
 'sp ban đầu 1024. Giảm còn 1008, lưu ra = 0x104 ở 1020 và s0 = 9 ở 1016.|Với a0 = 4, hàm ngoài giữ 4 ở s0. Hàm trong cộng 1 được 5. Hàm ngoài cộng thêm s0 được 9.|Nạp lại s0 = 9, ra = 0x104 và đưa sp về 1024. a0 mang kết quả 9.',
 quiz('Nếu sp mới là 1008, sw ra,12(sp) ghi từ địa chỉ nào?','1020|996|1024',0,'1008 + 12 = 1020. Bốn byte cuối của khung là 1020…1023.'),
 [num('arg','a0',4,0,16),num('saved','s0 cũ',9,0,31)],['saved',23,'Thử s0 cũ bằng 23. Giá trị này phải xuất hiện trở lại sau lời gọi.'],
 ({arg,saved})=>({init:{10:arg,8:saved},focus:1016,source:[
  'jal ra, ngoai','j xong','ngoai: addi sp, sp, -16','sw ra, 12(sp)','sw s0, 8(sp)','mv s0, a0','jal ra, trong',
  'add a0, a0, s0','lw s0, 8(sp)','lw ra, 12(sp)','addi sp, sp, 16','ret','trong: addi a0, a0, 1','ret','xong:'
 ].join('\n')}),stackBoard)

rvLab(472,'Đệ quy và ngăn xếp','factorial recursion giai thừa return address stack RV32M',
 'Tính n! bằng hàm tự gọi. Mỗi lần quay về, CPU tìm lại n ban đầu bằng cách nào?',
 'Nếu n = 0, trả 1 ngay.|Mỗi lần gọi tiếp lưu n và ra trong khung 16 byte.|Khi quay về, nạp n, nhân rồi nhả khung.',
 '0! = 1. n! = n × (n − 1)!\nVới mẫu này số khung tối đa = n, số byte = 16n, số lệnh = 11n + 5.',
 'Mỗi lần gọi có một bản riêng của n tại 8(sp) và ra tại 12(sp). Trường hợp cơ sở không cấp khung. Địa chỉ trả về của các lần gọi đệ quy có thể giống nhau trong khi vị trí lưu khác nhau.|Lệnh MUL thuộc phần mở rộng M và chỉ giữ 32 bit thấp. Bài giới hạn n đến 6 để dễ lần theo các khung và tránh tràn. Bấm số bước để chuyển thẳng tới một lần nhân khi quay về.',
 'Tính 3!. Lưu 3, 2, 1 trong ba khung. sp giảm từ 1024 xuống 1024 − 48 = 976.|Lời gọi với 0 trả 1. Tháo lần lượt các khung cho 1 × 1 = 1, 2 × 1 = 2, 3 × 2 = 6.|sp trở về 1024, a0 = 6. Mỗi mức khác 0 dùng 11 lệnh, tổng 11 × 3 + 5 = 38 lệnh.',
 quiz('Theo đoạn mã này, 4! dùng tối đa bao nhiêu byte ngăn xếp?','16|64|80',1,'Bốn lần gọi khác 0 cần 4 × 16 byte. Trường hợp 0 không cấp khung.'),
 [num('depth','n',3,0,6)],['depth',0,'Quan sát đường đi chỉ qua trường hợp cơ sở. sp có giảm không?'],
 ({depth})=>({init:{10:depth},focus:1016,source:[
  'jal ra, gt','j xong','gt: beq a0, zero, day','addi sp, sp, -16','sw ra, 12(sp)','sw a0, 8(sp)','addi a0, a0, -1',
  'jal ra, gt','lw t0, 8(sp)','mul a0, a0, t0','lw ra, 12(sp)','addi sp, sp, 16','ret','day: li a0, 1','ret','xong:'
 ].join('\n')}),stackBoard)

rvLab(473,'Liên kết và địa chỉ theo PC','linker loader relocation ELF PC relative AUIPC ADDI symbols',
 'Khi vị trí đoạn mã thay đổi, trình liên kết phải tính lại phần nào để chương trình vẫn tìm đúng một ký hiệu?',
 'Chọn địa chỉ P của AUIPC và địa chỉ đích S.|Tách độ lệch S − P thành phần cao và thấp có dấu.|Cộng hai phần vào P rồi kiểm tra địa chỉ đích.',
 'D = S − P. L = signed₁₂(D mod 4096)\nH = (D − L)/4096. S = P + 4096H + L.',
 'Trình hợp dịch tạo mã đối tượng, bảng ký hiệu và thông tin tái định vị. Trình liên kết bố trí các đoạn rồi vá các trường lệnh theo địa chỉ thực của ký hiệu. Trình nạp đưa chương trình vào không gian địa chỉ.|Mô hình tính riêng cặp AUIPC và ADDI tương đối với PC của AUIPC. Phần thấp cũng tham chiếu cùng điểm gốc đó. Chỉ tính địa chỉ, không nạp dữ liệu ở địa chỉ đích. Bỏ qua tối ưu rút gọn lệnh của trình liên kết.',
 'P = 0x1000, S = 0x3ABC. D = 0x2ABC = 10940.|L = 2748 − 4096 = −1348, H = (10940 + 1348)/4096 = 3.|AUIPC tạo 0x1000 + 0x3000 = 0x4000. ADDI cộng −1348 trả đúng 0x3ABC.',
 quiz('Nếu P và S cùng tăng 4096, độ lệch mới thay đổi thế nào?','Tăng 4096|Giảm 4096|Giữ nguyên',2,'(S + 4096) − (P + 4096) = S − P.'),
 [opt('where','Vị trí','Gốc','Dời mã','Dời cả hai')],['where',2,'Dời cả mã và ký hiệu lên một trang. So sánh các từ lệnh đã nạp.'],
 ({where})=>{
  const base=where?0x2000:0x1000,target=0x3abc+(where===2?4096:0),d=target-base,lo=sign(d,12)
  return {base,source:'auipc x5, '+(d-lo)/4096+'\naddi x5, x5, '+lo}
 },registerBoard)

rvLab(474,'Nhân chia với mở rộng M','RV32M MUL MULH DIV DIVU REM REMU divide by zero',
 'Khi chia một số âm, thương làm tròn theo hướng nào và số dư mang dấu gì? Kiểm tra trực tiếp trên RV32M.',
 'MUL trả 32 bit thấp của tích.|DIV chia có dấu, bỏ phần lẻ về phía 0.|REM trả số dư cùng dấu số bị chia khi khác 0.',
 'Nếu b ≠ 0 và không tràn, q = trunc(a/b), r = a − bq\nNếu b = 0, DIV trả −1, REM trả a.',
 'Mở rộng M bổ sung phép nhân và chia số nguyên. MULH lấy nửa cao của tích có dấu, MULHU cho hai số không dấu, MULHSU cho nguồn thứ nhất có dấu và nguồn thứ hai không dấu. DIVU và REMU dùng cách đọc không dấu.|RV32M định nghĩa kết quả chia cho 0 để phần mềm có thể kiểm tra riêng. Ca tràn có dấu duy nhất là −2³¹ chia −1, thương lưu −2³¹ và dư 0. Bài dùng toán hạng nhỏ để không chạm ca đó.',
 'a = −13, b = 3. MUL cho −39, mã 0xFFFFFFD9.|DIV làm tròn −4,333… về 0, được −4.|REM cho −13 − 3 × (−4) = −1. Kiểm tra 3 × (−4) + (−1) = −13.',
 quiz('RV32M tính REM của −13 cho 3 được bao nhiêu?','−1|2|1',0,'Thương −4, số dư là −13 + 12 = −1.'),
 [num('a','x5',-13,-64,64),num('b','x6',3,-8,8)],['b',0,'Đặt số chia bằng 0. Xem quy ước của DIV và REM ở x8 và x9.'],
 ({a,b})=>({init:{5:a,6:b},source:'mul x7, x5, x6\ndiv x8, x5, x6\nrem x9, x5, x6'}),registerBoard)

lab(517,'Bố trí cấu trúc C trong RAM','struct ABI C sizeof offsetof padding alignment array of structures',
 'Ba trường C dài 1, 4 và 2 byte cộng lại là 7 byte. Vì sao mỗi phần tử mảng cấu trúc có thể chiếm 12 byte?',
 'Xếp trường theo thứ tự khai báo và căn địa chỉ từng trường.|Đánh dấu byte đệm giữa các trường.|Làm tròn kích thước theo căn hàng lớn nhất rồi nhân số phần tử.',
 'đặt a: uint8_t|đặt b: uint32_t|đặt c: uint16_t|làm tròn cuối cấu trúc|dung lượng = n × sizeof',
 'align(x,a) = ⌈x/a⌉ × a\noffsetᵢ = align(cuối trường trước, cănᵢ)\nsizeof = align(cuối trường cuối, căn lớn nhất)',
 'Mô hình dùng ABI với uint8_t, uint16_t, uint32_t căn lần lượt 1, 2, 4 byte. Trình biên dịch giữ thứ tự trường thông thường của struct và có thể thêm khoảng đệm để truy cập tự nhiên. Quy tắc cụ thể còn tùy ABI và tùy chọn đóng gói.|Byte đệm cuối giúp phần tử tiếp trong mảng vẫn căn hàng. Đổi thứ tự khai báo có thể tiết kiệm RAM nhưng làm thay đổi bố trí nhị phân. Khi trao đổi bản ghi giữa hệ thống, cần quy định cách mã hóa từng trường rõ ràng.',
 'Thứ tự a, b, c. a ở byte 0, thêm ba byte đệm 1…3, b nằm tại 4…7.|c ở 8…9. Làm tròn 10 lên bội của 4 được 12 byte. Mỗi cấu trúc có 12 − 7 = 5 byte đệm.|Ba phần tử cần 36 byte. Xếp lại b, c, a cho kích thước 8, ba phần tử còn 24 byte.',
 quiz('Với căn lớn nhất 4 và byte dùng cuối có chỉ số 9, sizeof bằng bao nhiêu?','10|12|9',1,'Đã dùng tới vị trí 10 tính cả số byte trước nó. Bội 4 kế tiếp là 12.'),
 [opt('layout','Thứ tự','a b c','b c a','a c b'),num('n','Số bản',3,1,8)],['layout',1,'Đặt trường lớn lên đầu. Đếm số ô đệm còn lại trong mỗi bản ghi.'],
 ({layout,n})=>{
  const order=['abc','bca','acb'][layout],size={a:1,b:4,c:2},cells=[],offset={},out=[]
  function add(line,msg,active){
   const bytes=cells.length
   out.push(frame(line,msg,{cells:[...cells],offset:{...offset},bytes,total:n*bytes,active},'Đã xếp '+bytes+' B','Đệm '+cells.filter(x=>x==='·').length+' B',active?'Trường '+active:'Cả mảng '+n*bytes+' B'))
  }
  const align=w=>{while(cells.length%w)cells.push('·')}
  for(const field of order){
   const w=size[field]
   align(w);offset[field]=cells.length
   for(let i=0;i<w;i++)cells.push(field)
   add(order.indexOf(field),'Căn '+w+' byte. Trường '+field+' bắt đầu ở '+offset[field]+' và chiếm '+w+' byte.',field)
  }
  align(4)
  add(3,'Làm tròn đuôi tới bội của 4. Kích thước một bản là '+cells.length+' byte.')
  add(4,n+' × '+cells.length+' = '+n*cells.length+' byte cho cả mảng.')
  out[0].listing=[...[...order].map(f=>'đặt '+f+': uint'+size[f]*8+'_t'),'làm tròn cuối cấu trúc','dung lượng = '+n+' × sizeof']
  return out
 },
 (b,p,k,{cells,active})=>{
  b.tip('Chạm ô nhớ để đổi cách sắp trường. Ô có dấu chấm là byte đệm.')
  for(const i of range(12)){
   const x=xx(i%6,6),field=cells[i],c=field==='·'?orange:field?colors['abc'.indexOf(field)]:slate
   const g=b.tile(x,i<6?-1.77:.23,1.55,field||'—',c,b.flip('layout'),field&&active===field?.81:.35,1.24)
   b.label(0,.52,.72,i,.39,ink,g)
  }
 })

lab(518,'Thứ tự byte lớn và nhỏ','big-endian little-endian network byte order endianness byte swap',
 'Cùng số 0x12345678, hai cách đặt bốn byte vào RAM khác nhau ở đâu? Thử đọc lại với quy ước ngược.',
 'Tách từ thành bốn byte theo trọng số.|Chọn byte thấp hoặc cao đặt ở địa chỉ nhỏ nhất.|Ghép lại theo cả hai cách và so với từ gốc.',
 'bᵢ = (x >> 8i) & 255|little: M[a+i] = bᵢ|big: M[a+i] = b₃₋ᵢ|ghép lại theo thứ tự bên đọc',
 'Little-endian ⇒ x = Σ M[a+i] × 256ⁱ\nBig-endian ⇒ x = Σ M[a+i] × 256³⁻ⁱ',
 'Endianness quy định thứ tự các byte của cùng một giá trị nhiều byte trong bộ nhớ. Thứ tự bit bên trong từng byte không đổi. Nhiều giao thức mạng dùng thứ tự byte lớn trước. Xưởng RV32I của sách chọn byte nhỏ trước.|Nếu bên gửi và nhận dùng cùng quy ước thì giá trị được khôi phục nguyên vẹn. Khi hai quy ước khác nhau, cần chuyển đổi lúc ghi hoặc đọc. Với dữ liệu chỉ dài một byte, hai quy ước trùng nhau.',
 'Tách 0x12345678 thành bốn byte theo trọng số thấp lên cao là 78, 56, 34, 12 ở hệ 16.|Lưu little-endian từ 64. M[64] = 120, M[65] = 86, M[66] = 52, M[67] = 18.|Đọc đúng được 120 + 86 × 256 + 52 × 65536 + 18 × 16777216 = 305419896. Đọc theo big-endian lại cho 0x78563412.',
 quiz('Giá trị 0x12345678 lưu big-endian. Byte ở địa chỉ thấp nhất là gì?','0x12|0x78|0x87',0,'Big-endian đặt byte có trọng số lớn nhất ở địa chỉ nhỏ nhất.'),
 [opt('big','Khi ghi','Nhỏ trước','Lớn trước'),num('low','Byte thấp',120,0,255)],['big',1,'Đổi phía ghi sang big-endian rồi kiểm tra vị trí byte 0x78.'],
 ({big,low})=>{
  const value=0x12345600+low
  const bytes=range(4).map(i=>value>>>(8*(big?3-i:i))&255)
  const little=bytes.reduceRight((n,x)=>256*n+x,0),large=bytes.reduce((n,x)=>256*n+x,0)
  return [frame(0,'Tách '+hex(value,8)+' thành bốn byte.',{bytes,little,large,value},'Từ '+hex(value,8)),
   ...bytes.map((v,j)=>frame(big?2:1,'Địa chỉ '+(64+j)+' nhận '+hex(v,2)+' = '+v+'.',{bytes,little,large,value},'Địa chỉ '+(64+j),'Byte '+hex(v,2))),
   frame(3,'Đọc nhỏ trước được '+hex(little,8)+'. Đọc lớn trước được '+hex(large,8)+'.',{bytes,little,large,value},'Từ gốc '+hex(value,8))]
 },
 (b,p,k,{bytes,little,large})=>{
  b.tip('Chạm từng ô để xem bước đặt byte. Chạm một cách đọc để đổi thứ tự ghi.')
  for(const j of range(4))b.chip(xx(j,4),-1.75,2.2,'M['+(64+j)+']',k>j?hex(bytes[j],2):'—',k===j+1?gold:blue,b.go(j+1))
  for(const j of [0,1])b.tile(j?2.7:-2.7,.56,5.05,(j?'Lớn ':'Nhỏ ')+hex(j?large:little,8),p.big===j?mint:steel,{name:'Đổi quy ước',click:()=>b.edit('big',j)})
 })
