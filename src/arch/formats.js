// Bit positions are printed high-to-low. A tap selects exactly the same
// field that is masked in the numerical trace, including split immediates.
const fieldMaps={
 R:[['funct7',7],['rs2',5],['rs1',5],['funct3',3],['rd',5],['op',7]],
 I:[['i11…0',12],['rs1',5],['funct3',3],['rd',5],['op',7]],
 S:[['i11…5',7],['rs2',5],['rs1',5],['funct3',3],['i4…0',5],['op',7]],
 B:[['i12,10…5',7],['rs2',5],['rs1',5],['funct3',3],['i4…1,11',5],['op',7]],
 U:[['i31…12',20],['rd',5],['op',7]],
 J:[['i20,10…1',11],['i11',1],['i19…12',8],['rd',5],['op',7]]
}
function formatLab(kind,id,title,alias,intro,formula,theory,example,q,params,trial,make){
 const fields=fieldMaps[kind]
 lab(id,'Dạng '+kind+' · '+title,'mã máy encoding decoding RISC-V RV32I '+alias,intro,
  'Đọc lệnh, tìm opcode ở bảy bit thấp.|Xem lần lượt các trường từ phải sang trái.|Ghép đủ 32 bit và kiểm tra bằng cách giải mã.',
  ['đọc các toán hạng',...fields.slice().reverse().map(([s,n])=>'ghép '+s+'  ('+n+' bit)'),'giải mã ngược để kiểm tra'],
  formula,theory,example,q,params,trial,p=>{
   const source=make(p),word=assembleRV(source).words[0],ins=decodeRV(word),n=fields.length
   let top=32,partial=0
   const parts=fields.map(([name,size])=>{
    top-=size
    return {name,size,lo:top,val:word>>>top&(2**size-1)}
   })
   return range(n+2).map(k=>{
    const i=n-k,part=parts[i]
    let msg
    if(part){
     partial=(partial|part.val<<part.lo)>>>0
     msg='Bit '+(part.lo+part.size-1)+(part.size>1?'…'+part.lo:'')+' giữ '+part.name+' = '+bits(part.val,part.size)+'₂ ('+part.val+').'
    }else if(!k)msg='Mã hóa '+source+'. Bảy bit thấp nhận diện nhóm lệnh.'
    else msg=hex(word,8)+' → '+source+'. '+(kind==='R'?'Đích là x'+ins.rd+'.':kind==='U'?'Giá trị dịch trái là '+hex(ins.imm<<12,8)+'.':'Khôi phục hằng '+ins.imm+'.')
    return frame(k,msg,{i,parts,word,partial,ins,source},'Dạng '+kind,'Đã ghép '+(part?32-part.lo:k?32:0)+' bit',hex(partial,8))
   })
  },
  (b,p,k,{parts,i,word,partial,source})=>{
   b.tip('Chạm một trường để xem vị trí và giá trị. Chạm tên lệnh để đổi toán hạng phụ.')
   const n=parts.length
   parts.forEach(({name,size,lo,val},j)=>{
    const x=xx(j,n),width=10.9/n-.16,c=i===j?gold:i<j?colors[j%5]:steel
    const action=b.go(n-j)
    const g=b.tile(x,-1.87,width,name,c,action,.42,1.53)
    b.label(0,.48,.74,val,.46,cream,g,width)
    for(let r=0;r<size;r++){
     const x=xx(31-lo-r,32)
     const h=(word>>>(lo+r))&1?.57:.18
     const peg=b.group(x,0,.13,action)
     b.box(0,h/2,0,.274,h,.6,c,peg)
    }
   })
   b.tile(-2.6,1.06,5.39,source,mint,b.flip(params[1].name),.19,.59)
   b.tile(2.97,1.06,4.54,hex(partial,8),cream,b.go(n+1),.19,.59)
  })
}
const rdParam=(n=5)=>num('rd','Đích rd',n,0,31)
const imm12=v=>num('imm','Hằng',v,-2048,2047)
formatLab('R',453,'ba thanh ghi','R type funct3 funct7 ADD SUB thanh ghi',
 'ADD và SUB cùng opcode và cùng ba thanh ghi. Trường nào giúp CPU chọn cộng hay trừ?',
 'w = funct7·2²⁵ + rs2·2²⁰ + rs1·2¹⁵ + funct3·2¹² + rd·2⁷ + op',
 'Dạng R dành cho các phép dùng hai nguồn thanh ghi và một đích. Mỗi chỉ số dài 5 bit vì 2⁵ = 32. Các trường đánh số thanh ghi chứ không chứa giá trị đang lưu trong thanh ghi.|Với ADD và SUB, op = 0x33, funct3 = 0. ADD có funct7 = 0, SUB dùng 0x20. Khi giữ nguyên các chỉ số, hai mã chỉ khác bit 30.',
 'add x3,x1,x2 có rd = 3, rs1 = 1, rs2 = 2.|Dịch các trường cho 2 × 2²⁰ = 0x200000, 1 × 2¹⁵ = 0x8000 và 3 × 2⁷ = 0x180.|Ghép opcode 0x33 và hai trường chức năng bằng 0. Tổng là 0x002081B3.',
 quiz('Đổi ADD thành SUB cùng toán hạng làm bit nào đổi?','Bit 7|Bit 30|Bit 31',1,'0x20 trong trường funct7 ở vị trí 31…25 làm bit 30 bật.'),
 [rdParam(3),opt('sub','Phép','ADD','SUB')],['sub',1,'Đổi SUB và kiểm tra mã mới 0x402081B3.'],
 ({rd,sub})=>(sub?'sub':'add')+' x'+rd+', x1, x2')

formatLab('I',454,'hằng 12 bit','I type ADDI immediate signed opcode',
 'Một hằng âm có thể nằm gọn trong 12 bit phía trên của lệnh ADDI. Tìm cách giải mã lại số âm.',
 'w = (imm mod 4096)·2²⁰ + rs1·2¹⁵ + rd·2⁷ + 0x13\nimm = signed₁₂(w[31…20])',
 'Dạng I dùng các bit 31…20 cho một hằng. ADDI dùng opcode 0x13 và funct3 = 0. CPU mở rộng dấu hằng lên 32 bit. Lệnh nạp và JALR cũng dùng cách bố trí I nhưng có opcode khác.|Đối với lệnh dịch tức thời RV32I, chỉ năm bit thấp của trường này là số vị trí dịch. Các bit cao chọn chức năng. Không được giải mã chúng như ADDI.',
 'addi x5,x1,-3 có imm = −3, mã 12 bit là 4096 − 3 = 4093 = 0xFFD.|Đặt hằng vào phần cao được 0xFFD00000. Phần thấp có 0x8000 + 0x280 + 0x13 = 0x8293.|Ghép được 0xFFD08293. Khi giải mã, bit 11 của hằng là 1 nên 4093 − 4096 = −3.',
 quiz('Hằng −1 trong trường 12 bit có mã nào?','0xFFF|0x001|0x800',0,'2¹² − 1 = 4095 nên cả 12 bit đều bật.'),
 [imm12(-3),rdParam()],['imm',-2048,'Hãy tìm bit duy nhất bằng 1 trong hằng âm nhỏ nhất.'],
 ({rd,imm})=>'addi x'+rd+', x1, '+imm)

formatLab('S',455,'ghi dữ liệu','S type SW store split immediate rs2',
 'Lệnh SW cần hai thanh ghi nguồn và một độ lệch. Vì sao trường thường chứa rd lại là một phần địa chỉ?',
 'imm = SExt₁₂(32 × w[31…25] + w[11…7])\nĐịa chỉ = R[rs1] + imm',
 'SW lấy địa chỉ cơ sở từ rs1 và dữ liệu từ rs2. Lệnh ghi vào bộ nhớ nên không cần thanh ghi đích. Năm vị trí 11…7 được dùng cho phần thấp của độ lệch.|Tách hằng làm hai phần giúp hai chỉ số nguồn giữ nguyên vị trí như dạng R. Phải nối đủ 12 bit trước khi mở rộng dấu. Mã hóa được độ lệch không đồng nghĩa địa chỉ thực thi đã căn hàng.',
 'sw x5,12(x2) có rs1 = 2, rs2 = 5, funct3 = 2 và op = 0x23.|12 div 32 = 0, 12 mod 32 = 12. Đặt 12 vào bit 11…7 được 0x600.|Ghép 0x500000 + 0x10000 + 0x2000 + 0x600 + 0x23 = 0x00512623.',
 quiz('Trong sw x5,12(x2), thanh ghi nào giữ dữ liệu cần ghi?','x2|x12|x5',2,'x5 là rs2. x2 cho địa chỉ cơ sở, còn 12 là số byte lệch.'),
 [num('imm','Độ lệch',12,-64,64,4),num('rs','Nguồn',5,0,31)],['imm',-4,'Thử −4 để thấy bảy bit cao và năm bit thấp đều tham gia giải mã.'],
 ({imm,rs})=>'sw x'+rs+', '+imm+'(x2)')

formatLab('B',456,'nhánh tương đối','B type branch immediate PC relative BEQ BNE',
 'Một nhánh lùi tám byte phải ghi độ lệch âm vào các vị trí rời nhau. Bit nào được ngầm hiểu?',
 'Δ = SExt₁₃(w[31] ‖ w[7] ‖ w[30…25] ‖ w[11…8] ‖ 0)\nNếu lấy nhánh, PC′ = PC + Δ',
 'Ký hiệu ‖ là nối các dãy bit. Dạng B luôn có bit 0 của độ lệch bằng 0. Khoảng biểu diễn từ −4096 đến 4094 byte. Trường tại bit 7 là bit 11 của hằng, khác với dạng S.|Đích được cộng từ PC của lệnh nhánh. RV32I không nén yêu cầu đích được lấy căn 4 byte nên mô hình tăng theo bội 4. Lệnh không lấy nhánh đi tiếp tới PC + 4.',
 'beq x5,x0,-8 có Δ = −8. Viết theo 13 bit được 8192 − 8 = 8184 = 0x1FF8.|Tách i12 = 1, i10…5 = 63, i4…1 = 12, i11 = 1. Hai cụm vật lý có giá trị 127 và 25.|Ghép rs1 = 5, rs2 = 0 và op = 0x63 được 0xFE028CE3. Nếu x5 = 0 ở PC 0x100, đích là 0xF8.',
 quiz('PC = 0x100, nhánh được lấy với Δ = −8. PC mới là gì?','0xF8|0xFC|0x108',0,'Lấy 256 − 8 = 248. Không cộng thêm 4.'),
 [num('delta','Lệch B',-8,-64,64,4),opt('ne','So sánh','BEQ','BNE')],['delta',8,'So sánh hai cụm bit của độ lệch +8 với −8.'],
 ({delta,ne})=>(ne?'bne':'beq')+' x5, x0, '+delta)

formatLab('U',457,'hằng phía cao','U type LUI AUIPC upper immediate 20 bit',
 'LUI và AUIPC đều đặt một hằng ở 20 bit cao. Cách nào cộng thêm địa chỉ lệnh hiện tại?',
 'U = imm₂₀ × 4096\nLUI ghi U. AUIPC ghi (PC + U) mod 2³².',
 'Trong từ lệnh U, bit 31…12 là phần cao của giá trị. Mười hai bit thấp của giá trị đưa vào phép tính là 0. Trong từ lệnh, các vị trí này chứa rd và opcode.|LUI tạo nền để ghép hằng. AUIPC tạo địa chỉ tương đối theo PC, hữu ích khi bố trí lại chương trình. Cần phân biệt mã máy của lệnh với số được ghi vào thanh ghi.',
 'lui x5,0x12345 có phần cao 0x12345 = 74565.|Dịch trái 12 cho giá trị thanh ghi 0x12345000. Trường rd và op đóng góp 5 × 128 + 55 = 695 = 0x2B7.|Mã lệnh 0x123452B7. Phần 0x2B7 không được chép vào x5.',
 quiz('Sau LUI, 12 bit thấp của giá trị đích là gì?','Opcode|Toàn 0|PC cũ',1,'LUI điền 0 dưới 20 bit cao.'),
 [num('hi','20 bit cao',74565,0,1048575),opt('pc','Lệnh','LUI','AUIPC')],['pc',1,'Đổi thành AUIPC. Quan sát bảy bit opcode và tính kết quả nếu PC = 0x100.'],
 ({hi,pc})=>(pc?'auipc':'lui')+' x5, '+hex(hi))

formatLab('J',458,'nhảy và liên kết','J type JAL jump link return address ra',
 'Lệnh JAL vừa chuyển điều khiển vừa giữ đường về. Tại sao độ lệch nhảy có thể xa hơn nhánh điều kiện?',
 'Δ = SExt₂₁(w[31] ‖ w[19…12] ‖ w[20] ‖ w[30…21] ‖ 0)\nR[rd] ← PC + 4, PC′ = PC + Δ',
 'JAL không so sánh thanh ghi nên có 20 bit mã hóa độ lệch. Thêm bit 0 ngầm định ta được độ lệch có dấu 21 bit, từ −1048576 đến 1048574 byte. Ví dụ giới hạn các bước nhảy theo bội 4.|Ghi vào x1 hay ra cho phép hàm trở về. Chọn x0 để bỏ địa chỉ về khi chỉ cần chuyển hướng. Theo dõi riêng PC mới và giá trị liên kết.',
 'jal ra,20 dùng rd = 1 và Δ = 20 = 10100₂. Trường i10…1 bằng 10, các phần khác bằng 0.|Đưa 10 vào bit 30…21, thêm 1 × 128 và 0x6F được 0x014000EF.|Tại PC = 0x100, ghi ra = 0x104 và chuyển tới 0x114.',
 quiz('Với PC = 0x100, jal ra,20 ghi giá trị nào vào ra?','0x114|0x100|0x104',2,'Địa chỉ về là lệnh ngay sau JAL, tức PC + 4.'),
 [num('delta','Lệch B',20,-4096,4096,4),opt('noLink','Đích','ra','x0')],['noLink',1,'Giữ đích nhảy, bỏ địa chỉ về. Trường rd thay đổi ra sao?'],
 ({delta,noLink})=>'jal '+(noLink?'x0':'ra')+', '+delta)
