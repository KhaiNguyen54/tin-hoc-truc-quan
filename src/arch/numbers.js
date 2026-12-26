lab(428,'Máy tính chuyển dữ liệu ra sao?','von Neumann Harvard bus máy tính lưu trữ chương trình CPU RAM vào ra',
 'Bạn bấm một phím. CPU phải lấy lệnh, đọc mã phím rồi lưu kết quả vào RAM. Những phần nào có thể làm cùng lúc?',
 'Xác định bên gửi và bên nhận.|Phân biệt đường lấy lệnh và đường dữ liệu.|Đếm lượt dùng bus khi hai yêu cầu đến cùng lúc.',
 'mỗi vòng cần 1 lệnh và 1 dữ liệu|  nếu chung bus: lấy lệnh rồi đọc hoặc ghi|  nếu tách: dùng cả hai đường cùng lượt|cộng số lượt đã dùng',
 'N cặp độc lập, mỗi lượt truyền 1 từ mỗi đường\nChung bus cần 2N lượt. Tách hai đường cần N lượt.',
 'Trong máy tính lưu trữ chương trình, lệnh cũng được biểu diễn bằng bit. CPU cần địa chỉ để chọn nguồn, đường dữ liệu để nhận một từ và tín hiệu điều khiển để phân biệt đọc với ghi.|Mô hình ghép lần lấy lệnh kế tiếp với một lần chuyển dữ liệu của lệnh trước đã sẵn sàng. Giả sử mỗi yêu cầu mất đúng một lượt, không chờ thiết bị và hai bộ nhớ có thể phục vụ độc lập. Ta chỉ đo số lượt chiếm đường truyền.|Kiến trúc von Neumann dùng chung không gian cho lệnh và dữ liệu. Harvard tách hai bộ nhớ. Nhiều máy hiện đại có cache lệnh và dữ liệu riêng nhưng dùng chung bộ nhớ chính. Hệ số hai ở đây chỉ áp dụng cho phần truyền đã mô hình hóa.',
 'Có 3 lệnh cần lấy và 3 yêu cầu dữ liệu độc lập. Mỗi từ dài 4 byte, tổng cộng 6 × 4 = 24 byte.|Chung một đường, 6 từ đi lần lượt nên cần 6 lượt.|Tách hai đường, mỗi lượt chuyển 2 từ. Cần 6/2 = 3 lượt, vẫn chuyển đúng 24 byte.',
 quiz('Hai cặp yêu cầu dùng chung một bus cần bao nhiêu lượt?','2|4|8',1,'Hai lệnh và hai từ dữ liệu phải qua cùng một đường, mỗi lượt chỉ đi được một từ.'),
 [num('n','Số cặp',3,1,5),opt('split','Bus','Chung','Tách đôi')],['split',1,'Giữ nguyên ba cặp. Có lượt nào hai đường cùng hoạt động không?'],
 ({n,split})=>range((split?n:2*n)+1).map(t=>{
  const inst=t>0&&(split||t%2===1),data=t>0&&(split||t%2===0)
  const a=split?t:Math.ceil(t/2),b=split?t:Math.floor(t/2)
  return frame(!t?0:split?2:1,!t?'Chuẩn bị '+n+' lần lấy lệnh và '+n+' lần chuyển dữ liệu độc lập.':(inst?'Lấy lệnh I'+a+(data?' đồng thời với ':''): '')+(data?'truyền từ D'+b:'')+'. Đã chuyển '+(a+b)*4+' byte.',{t,a,b,inst,data,bytes:4*(a+b)},'Lượt '+t,'Lệnh '+a,'Dữ liệu '+b)
 }),
 ({tip,chip,wire,pulse,flip,row,go},{n,split},k,{a,b,inst,data})=>{
  tip('Chạm CPU đổi bus. Chạm lượt bên dưới để xem đường đi.')
  chip(-4,-1.64,2.55,'Lệnh',a+' / '+n,inst?gold:blue,go(split?n:2*n-1))
  chip(0,-1.64,2.15,'CPU',split?'Tách':'Chung',mint,flip('split'))
  chip(4,-1.64,2.55,'Dữ liệu',b+' / '+n,data?gold:purple,go(split?n:2*n))
  wire([[-2.8,-1.64],[-1,-1.64]],inst)
  wire([[2.8,-1.64],[1,-1.64]],data,mint)
  if(inst)pulse(-1.9,-1.65,'I'+a,gold,.53,'I')
  if(data)pulse(1.9,-1.65,'D'+b,mint,.53,'D')
  row(.5,range(split?n:2*n).map(j=>split?'I+D':j%2?'D':'I'),k-1,j=>go(j+1),j=>j<k?mint:steel)
 })

lab(1,'Bit và hệ nhị phân','binary radix unsigned byte trọng số đổi hệ cơ số',
 'Tám công tắc chỉ có hai trạng thái bật và tắt. Làm sao chúng biểu diễn được 256 giá trị khác nhau?',
 'Đánh số bit từ phải sang trái, bắt đầu bằng 0.|Gán trọng số 2ⁱ cho công tắc thứ i.|Chỉ cộng trọng số của các công tắc đang bật.',
 'tổng = 0|với i từ 7 đến 0|    tổng = tổng + bit[i] × 2ⁱ|trả về tổng',
 'U = Σ bᵢ × 2ⁱ với i = 0 … n − 1\n0 ≤ U ≤ 2ⁿ − 1',
 'Tám bit tạo thành một byte. Mỗi vị trí có hai lựa chọn độc lập nên có 2⁸ = 256 mẫu. Mẫu đầu là 00000000, giá trị 0. Mẫu cuối là 11111111, giá trị 255.|Đọc nhị phân giống đọc hệ thập phân theo vị trí, nhưng đi một cột sang trái làm trọng số tăng gấp đôi. Thêm các số 0 ở đầu trái không đổi giá trị không dấu.|Để đổi ngược, chia liên tiếp cho 2, ghi lại các số dư và đọc từ cuối lên. Các bit tự chúng không cho biết đang lưu số, chữ hay độ sáng. Chương trình quyết định cách đọc.',
 'Viết đủ tám vị trí cho 00001101₂. Bốn bit bên trái đều bằng 0.|Ở các vị trí 3, 2, 0 có bit 1. Trọng số là 2³ = 8, 2² = 4 và 2⁰ = 1.|Cộng 8 + 4 + 1 = 13. Chia ngược 13 cho 2 nhiều lần cho các số dư 1, 0, 1, 1.',
 quiz('Chỉ bật các công tắc 8, 4 và 1. Giá trị là bao nhiêu?','11|13|14',1,'Ba bit bằng 1 đóng góp 8 + 4 + 1 = 13.'),
 [num('v','Giá trị',13,0,255)],['v',128,'Tắt bảy bit thấp và bật bit cao nhất. So với 127, vì sao chỉ tăng 1?'],
 ({v})=>range(10).map(k=>{
  const i=8-k,sum=v&(-1<<Math.max(i,0)),weight=2**i
  return frame(k===0?0:k===9?3:k===1?1:2,!k?'Đọc từ trái qua phải. Mỗi công tắc có trọng số ghi bên dưới.':k===9?bits(v,8)+'₂ biểu diễn '+v+' ở hệ 10.':'Bit '+i+' = '+((v>>i)&1)+'. Tổng mới bằng '+(sum-(v&weight))+' + '+(v&weight)+' = '+sum+'.',{i,sum},'Mã '+bits(v,8),'Tổng '+sum)
 }),
 ({tip,bank,tile,go,wire,edit},{v},k,{i,sum})=>{
  tip('Chạm từng công tắc để đảo bit hoặc kéo lên và xuống. Chạm tổng để đến cuối.')
  bank(-1.75,v,8,'v',i,b=>2**b)
  for(const j of range(8))wire([[xx(j,8),-.92],[xx(j,8),.63],[0,.63]],j<k&&!!(v&(128>>j)))
  tile(0,.65,4.3,'Tổng = '+sum,gold,go(9),.65)
  tile(-3.96,.65,2.43,'Tắt hết',steel,{name:'Tắt cả tám bit',click:()=>edit('v',0)},.36)
  tile(3.96,.65,2.43,'Đọc lại',mint,go(0),.36)
 })

lab(429,'Từ nhị phân sang hệ 16','hexadecimal nibble hex thập lục phân đổi cơ số',
 'Một byte có thể viết gọn bằng hai chữ số hệ 16. Vì sao 0xAF có cùng giá trị với 10101111₂?',
 'Tách byte thành hai nhóm 4 bit.|Đổi mỗi nhóm thành một chữ số từ 0 đến F.|Nhân chữ số cao với 16 rồi cộng chữ số thấp.',
 'cao = x div 16|thấp = x mod 16|mã = hex[cao] ghép hex[thấp]|kiểm = 16 × cao + thấp',
 'x = 16H + L, 0 ≤ H, L ≤ 15\nH = ⌊x/16⌋, L = x mod 16',
 'Vì 16 = 2⁴ nên một chữ số hệ 16 khớp đúng bốn bit, còn gọi là một nibble. Các ký tự A, B, C, D, E, F lần lượt chỉ các giá trị 10 đến 15.|Ghép nhóm từ bên phải. Nếu thiếu bit ở nhóm trên, đệm số 0 bên trái khi đọc không dấu. Tiền tố 0x chỉ cách viết, không phải một phần dữ liệu. Giữ số 0 đầu giúp nhìn rõ độ rộng của trường.',
 'Tách 10101111₂ thành 1010 và 1111.|Nhóm cao 8 + 2 = 10 viết A. Nhóm thấp 8 + 4 + 2 + 1 = 15 viết F.|Ghép 0xAF. Giá trị hệ 10 là 10 × 16 + 15 = 175.',
 quiz('0x2C bằng bao nhiêu ở hệ 10?','32|40|44',2,'C là 12. Tính 2 × 16 + 12 = 44.'),
 [num('v','Byte',175,0,255)],['v',16,'Qua ranh giới 0x0F → 0x10, nhóm bốn bit nào quay về 0?'],
 ({v})=>{
  const hi=v>>4,lo=v&15,code=hex(v,2)
  return ['Nhóm cao '+bits(hi,4)+'₂ có giá trị '+hi+'.','Nhóm thấp '+bits(lo,4)+'₂ có giá trị '+lo+'.','Tra bảng 0…F được hai chữ số '+code.slice(2)+'.','Kiểm tra '+hi+' × 16 + '+lo+' = '+v+'.'].map((m,k)=>frame(k,m,{hi,lo,code,v},'Hệ 16 '+code,'Hệ 10 '+v))
 },
 ({tip,bank,tile,go,edit},{v},k,{hi,lo,code})=>{
  tip('Chạm bit để đổi mã. Chạm một nửa byte để tăng chữ số đó theo vòng.')
  bank(-1.72,v,8,'v',-1,null)
  for(const j of [0,1])tile(j?3.84:-3.84,.49,2.74,(j?lo:hi)+' → '+code[j+2],k===j?gold:mint,
   {name:'Tăng nhóm '+(j?'thấp':'cao'),click:()=>edit('v',j?hi*16+((lo+1)&15):(v+16)&255)})
  tile(0,.49,3.6,code+' = '+v,k>1?gold:cream,go(3))
 })

lab(430,'Địa chỉ và dung lượng bộ nhớ','address bus capacity KiB kB byte word địa chỉ hóa',
 'Nếu mỗi địa chỉ chọn một byte, thêm một bit địa chỉ giúp CPU nhìn thấy thêm bao nhiêu bộ nhớ?',
 'Đếm số mẫu của n đường địa chỉ.|Nhân với kích thước mỗi ô được chọn.|Đổi ra KiB và tìm chỉ số cuối.',
 'số_ô = 2ⁿ|byte = số_ô × cỡ_ô|KiB = byte / 1024|cuối = số_ô − 1',
 'C = 2ⁿ × B byte, địa chỉ từ 0 đến 2ⁿ − 1\n1 KiB = 1024 byte, 1 kB = 1000 byte',
 'Địa chỉ là số hiệu vị trí, còn dữ liệu là nội dung tại vị trí đó. Với n đường địa chỉ, CPU phân biệt tối đa 2ⁿ vị trí. Độ rộng truyền dữ liệu mỗi lượt là đại lượng riêng.|Mô hình cho phép đổi giữa đánh địa chỉ từng byte và từng từ 4 byte. RV32I dùng địa chỉ byte. Một bus dữ liệu 32 bit vẫn có thể phục vụ hệ đánh địa chỉ từng byte. Không gian địa chỉ lý thuyết có thể chứa vùng trống hoặc thiết bị.',
 'Có 12 bit địa chỉ, tạo 2¹² = 4096 mã.|Mỗi mã chỉ 1 byte. Dung lượng bằng 4096 × 1 = 4096 byte = 4 KiB.|Mã cuối bằng 4096 − 1 = 4095, tức 0xFFF.',
 quiz('Cùng cỡ ô, tăng từ 12 lên 13 bit địa chỉ thì dung lượng thay đổi thế nào?','Gấp đôi|Thêm 1 byte|Gấp bốn',0,'Tỉ số 2¹³ / 2¹² = 2.'),
 [num('n','Bit địa chỉ',12,10,20),opt('word','Mỗi ô','1 byte','4 byte')],['word',1,'Giữ 12 bit địa chỉ. Dung lượng và địa chỉ cuối có cùng tăng không?'],
 ({n,word})=>{
  const cells=2**n,size=word?4:1,bytes=cells*size
  return walk({cells,size,bytes},[n+' bit tạo '+cells+' địa chỉ.',cells+' × '+size+' = '+bytes+' byte.',bytes+' / 1024 = '+bytes/1024+' KiB.','Đếm từ 0 nên ô cuối mang địa chỉ '+hex(cells-1)+'.'],k=>['Số ô '+cells,k>0?bytes/1024+' KiB':size+' B/ô'])
 },
 ({tip,chip,box,tile,flip,go},p,k,{cells,size,bytes})=>{
  tip('Chạm dãy ô nhớ để đổi số byte trong mỗi ô. Đây là bốn ô đầu và ô cuối.')
  for(const i of range(5)){
   const j=i===4?cells-1:i,x=xx(i,5)
   const g=tile(x,-1.6,1.94,hex(j),i===4&&k===3?gold:blue,flip('word'))
   for(const q of range(size))box(xx(q,size,1.65),.25,1.07,1.48/size,.42,.71,mint,g)
  }
  tile(0,.92,6.9,cells+' × '+size+' B = '+bytes/1024+' KiB',cream,go(3),.22,.66)
 })

function byteView(describe){
 return (b,p,k,s)=>{
  const [value,active,items,key,shift]=describe(p,k,s)
  b.tip((key?'Chạm công tắc để đảo bit. ':'')+'Chạm phép tính phía trước để xem bước đó.',shift)
  b.bank(-1.9,value,8,key||(()=>b.go(0)),active,null)
  b.row(.4,items,k,i=>b.go(i),i=>i<k?mint:steel)
 }
}

lab(431,'Số âm trong mã bù hai','signed two complement bit dấu biểu diễn số âm',
 'Cùng một byte 11111011, vì sao có thể đọc thành 251 hoặc −5? Hãy đổi trọng số của bit đầu.',
 'Tính giá trị U như số không dấu.|Kiểm tra bit cao nhất, còn gọi là bit dấu.|Nếu bit dấu bật, lấy U trừ 256.',
 'U = đọc_không_dấu(byte)|s = U >> 7|x = U − s × 256',
 'x = U − b₇ × 2⁸\nMiền n bit bù hai là [−2ⁿ⁻¹, 2ⁿ⁻¹ − 1]',
 'Trong bù hai, bit cao nhất có trọng số −128 thay cho +128. Chênh lệch là −256. Các bit còn lại vẫn có trọng số dương nên có thể dùng cùng mạch cộng cho cả hai cách đọc.|Đổi dấu bằng cách đảo các bit rồi cộng 1, chỉ giữ 8 bit. Số −128 là trường hợp biên vì +128 nằm ngoài miền. Có duy nhất một mẫu biểu diễn số 0.',
 '11111011₂ = 128 + 64 + 32 + 16 + 8 + 2 + 1 = 251.|Bit dấu bằng 1 nên trừ 2⁸ = 256. Kết quả là −5.|Đảo 11111011 thành 00000100 rồi cộng 1 được 00000101, đúng bằng độ lớn 5.',
 quiz('10000000₂ có giá trị bù hai 8 bit nào?','128|−127|−128',2,'Chỉ bit có trọng số −128 được bật.'),
 [num('v','Mã byte',251,0,255)],['v',128,'Thử đổi dấu của số nhỏ nhất. Vì sao không có mẫu dương tương ứng?'],
 ({v})=>{
  const s=v>>7,x=sign(v,8)
  return walk({s,x},[bits(v,8)+'₂ đọc không dấu bằng '+v+'.','Bit 7 bằng '+s+' nên cần trừ '+s*256+'.',v+' − '+s*256+' = '+x+'.'],k=>['Không dấu '+v,k<2?'Bit dấu '+s:'Có dấu '+x])
 },byteView(({v},k,{s,x})=>[v,k?7:-1,['U = '+v,'Dấu '+s,'x = '+x],'v']))

lab(432,'Mở rộng dấu và điền 0','sext zext sign extension zero extension byte halfword',
 'Một byte được đưa vào thanh ghi rộng hơn. Các bit mới phải chứa gì để giữ nguyên giá trị ban đầu?',
 'Chọn cách đọc có dấu hoặc không dấu.|Tạo 8 bit mới bằng bit dấu hoặc bằng 0.|Ghép byte cao với byte thấp và đọc lại.',
 's = b₇ nếu có dấu, ngược lại 0|cao = 255 × s|mã16 = 256 × cao + byte|đọc lại kết quả 16 bit',
 'SExt₈→₁₆(U) = U + b₇ × (2¹⁶ − 2⁸)\nZExt₈→₁₆(U) = U',
 'Mở rộng dấu chép bit cao nhất vào tất cả vị trí mới. Khi byte là số âm, phần thêm vào bù chính xác cho thay đổi trọng số âm ở độ rộng mới.|Điền 0 bảo toàn số không dấu. Hai cách luôn trùng khi bit 7 là 0. Trong RV32I, LB và LBU đưa một byte lên đủ 32 bit, ở đây ta dừng ở 16 bit để dễ đếm.',
 'Byte 0x80 có bit 7 bằng 1 và biểu diễn −128 theo bù hai.|Mở rộng dấu cho byte cao 0xFF. Ghép thành 255 × 256 + 128 = 65408, tức 0xFF80.|Đọc có dấu được 65408 − 65536 = −128. Điền 0 sẽ cho 0x0080 = 128.',
 quiz('Mở rộng dấu byte 0xF0 lên 16 bit được gì?','0xFFF0|0x00F0|0xF000',0,'Bit 7 bằng 1 nên cả 8 bit mới đều bằng 1.'),
 [num('v','Byte',128,0,255),opt('zero','Mở rộng','Theo dấu','Điền 0')],['zero',1,'Cùng byte 0x80, hãy xem giá trị 16 bit đổi từ âm sang dương.'],
 ({v,zero})=>{
  const s=zero?0:v>>7,hi=s*255,u=256*hi+v,x=sign(u,16)
  return walk({hi,u,x},['Bit cần điền bằng '+s+(zero?' theo quy tắc điền 0.':' theo bit dấu.'),'Tám bản sao cho '+bits(hi,8)+'₂.',hi+' × 256 + '+v+' = '+u+' = '+hex(u,4)+'.','Đọc 16 bit theo bù hai được '+x+'.'],k=>['Byte '+hex(v,2),k<2?'Điền '+s:'Giá trị '+x])
 },
 ({tip,bank,tile,flip,go},{v},k,{hi,u,x})=>{
  tip('Chạm nửa cao để đổi quy tắc. Chạm nửa thấp để sửa byte.')
  bank(-1.77,hi,8,()=>flip('zero'),-1,null,8,5.25,-2.75)
  bank(-1.77,v,8,'v',7,null,0,5.25,2.75)
  tile(-3.48,.46,3.18,k?'Cao '+hex(hi,2):'Mở rộng',purple,flip('zero'))
  tile(0,.46,3.22,'Thấp '+hex(v,2),blue,go(0))
  tile(3.48,.46,3.18,k>=2?hex(u,4)+' = '+x:'16 bit',gold,go(3))
 })

lab(433,'Bit nhớ và tràn có dấu','carry overflow unsigned signed cộng tràn cờ C V',
 'Phép cộng 127 + 1 vừa vặn trong một byte khi đọc không dấu. Vì sao kết quả lại âm khi đọc theo bù hai?',
 'Cộng hai mẫu 8 bit như số không dấu.|Giữ 8 bit thấp và tách bit nhớ ra.|Đọc lại có dấu. Hai số cùng dấu cho tổng trái dấu báo tràn.',
 't = U(a) + U(b)|r = t mod 256|C = t div 256|V = (a + b ngoài [−128,127])',
 'C = ⌊(U(a)+U(b))/256⌋\nV = 1 khi a + b < −128 hoặc a + b > 127',
 'Bit nhớ ra C báo tổng không dấu cần vị trí thứ chín. Cờ tràn V cho biết kết quả có dấu không biểu diễn được bằng 8 bit. Hai điều kiện có thể xảy ra độc lập.|Mạch chỉ lưu 8 bit thấp. Đây là các chỉ báo để học cách diễn giải kết quả. RISC-V cơ sở không có thanh ghi cờ C và V. Muốn phát hiện tràn, chương trình cần so sánh các toán hạng và kết quả.',
 'a = 127 có mã 01111111, b = 1 có mã 00000001.|Tổng không dấu 128 = 10000000₂. Chưa tới 256 nên C = 0.|Mã này được đọc là −128. Tổng toán học 128 vượt 127 nên V = 1.',
 quiz('Với −1 + 1 trên 8 bit, C và V là bao nhiêu?','0 và 1|1 và 0|1 và 1',1,'255 + 1 = 256 tạo bit nhớ. Tổng có dấu 0 vẫn trong miền.'),
 [num('a','a',127,-128,127),num('b','b',1,-128,127)],['a',-1,'Giữ b = 1 và đổi a thành −1. Còn tràn có dấu không?'],
 ({a,b})=>{
  const t=(a&255)+(b&255),r=t&255,x=sign(r,8),c=t>>8,v=+(x!==a+b)
  return walk({r,c,v,x},[(a&255)+' + '+(b&255)+' = '+t+' theo hai mã không dấu.','Giữ '+bits(r,8)+'₂, đọc có dấu được '+x+'.',t+' div 256 = '+c+'. Đó là bit nhớ ra.',a+' + ('+b+') = '+(a+b)+(v?' nằm ngoài miền.':' nằm trong miền.')],k=>['Kết quả '+(k?x:t),k>=2?'C = '+c:'Mã '+r,k===3?'V = '+v:'8 bit'])
 },byteView(({a,b},k,{r,c,v,x})=>[r,k>1?7:-1,[a+' + '+b,'r = '+x,'C = '+c,'V = '+v]]))

lab(434,'Dấu phẩy cố định','fixed point Q format scale lượng tử hóa độ phân giải',
 'Dùng một số nguyên 8 bit để đo nhiệt độ có phần lẻ. Thêm một bit phần lẻ làm thay đổi độ chính xác và miền đo ra sao?',
 'Đọc mã 8 bit như số nguyên bù hai.|Đặt dấu phẩy trước f bit cuối.|Chia số nguyên cho 2ᶠ để lấy giá trị thực.',
 'I = bù_hai(mã)|bước = 1 / 2ᶠ|x = I × bước|miền = [−128, 127] × bước',
 'x = I × 2⁻ᶠ, Δ = 2⁻ᶠ\n−128Δ ≤ x ≤ 127Δ',
 'Vị trí dấu phẩy do người thiết kế quy ước, không tốn thêm bit lưu trữ. Hai số cùng thang có thể cộng trực tiếp nếu không tràn. Khi nhân, số bit phần lẻ của tích bằng tổng của hai toán hạng.|Muốn mã hóa x, làm tròn x × 2ᶠ rồi kiểm tra miền. Làm tròn gần nhất cho sai số tối đa nửa bước nếu chưa vượt miền. Tăng f thêm 1 làm bước nhỏ một nửa và cũng thu hẹp miền đo một nửa.',
 'Mã 0xEB có giá trị 235 − 256 = −21.|Chọn f = 2 nên bước là 1/4 = 0,25.|Giá trị −21 × 0,25 = −5,25. Miền đo từ −32 đến 31,75.',
 quiz('Với f = 3, hai mã liền nhau cách nhau bao nhiêu?','0,125|0,25|8',0,'Mỗi đơn vị của mã nặng 2⁻³ = 1/8.'),
 [num('f','Bit lẻ',2,0,5),num('v','Mã byte',235,0,255)],['f',3,'Giữ nguyên mã −21 và dịch dấu phẩy sang trái một vị trí.'],
 ({f,v})=>{
  const i=sign(v,8),step=2**-f,x=i*step
  return walk({i,step,x},[hex(v,2)+' biểu diễn số nguyên '+i+'.','Một bước bằng 1/'+(2**f)+' = '+fmt(step,5)+'.',i+' × '+fmt(step,5)+' = '+fmt(x,5)+'.','Miền từ '+fmt(-128*step,5)+' đến '+fmt(127*step,5)+'.'],()=>['Bước '+fmt(step,5),'Giá trị '+fmt(x,5)])
 },byteView(({v,f},k,{x,i,step})=>[v,f-1,[i,'× '+fmt(step,5),'= '+fmt(x,5),'Miền'],'v','f']))

function floatBoard(b,p,k,s){
 b.tip('Chạm các trường S, E và F để xem dấu, mũ và phần lẻ. Mỗi cột nhỏ là một bit.')
 const fields=[['S',s.s,1],['E',s.e,8],['F',s.f,23]]
 let i=0
 fields.forEach(([name,v,n],j)=>{
  const a=-5.25+i*.33
  for(const bit of bits(v,n)){
   const x=-5.25+i++*.33,h=bit==='1'?.86:.23
   b.box(x,h/2,-1.85,.276,h,1.21,k===j?gold:colors[j])
   if(bit==='1')b.cyl(x,h+.04,-1.85,.085,.08,white)
  }
  b.wire([[a,-1.05],[a+(n-1)*.165,-.86],[xx(j,3),.08]],k===j,colors[j])
  b.tile(xx(j,3),.4,3.25,name+' = '+(j===2?hex(v):v),k===j?gold:colors[j],b.go(j))
 })
}
lab(435,'Mã hóa số thực binary32','IEEE 754 float32 single precision exponent mantissa chuẩn hóa',
 'Làm sao 32 bit lưu được −6,5? Hãy tách dấu, số mũ và phần lẻ rồi ghép thành một từ máy.',
 'Ghi dấu S rồi chuẩn hóa độ lớn thành 1,f × 2ᵉ.|Cộng độ lệch 127 vào e để được trường E.|Lưu 23 bit sau dấu phẩy vào F. Bit 1 đầu được ngầm hiểu.',
 'S = 1 nếu x < 0|E = floor(log₂(abs(x))) + 127|F = (abs(x) / 2^(E−127) − 1) × 2²³|ghép S, E, F',
 'Với 1 ≤ E ≤ 254\nx = (−1)ˢ × (1 + F/2²³) × 2ᴱ⁻¹²⁷',
 'Một binary32 có 1 bit dấu, 8 bit mũ và 23 bit phần lẻ. Số chuẩn hóa luôn bắt đầu bằng 1 trong hệ nhị phân nên độ chính xác thực tế là 24 bit.|Bài này chọn các bội số khác 0 của 1/4 để mọi kết quả đều biểu diễn chính xác. Với số bất kỳ còn phải làm tròn. Trường E = 0 hoặc 255 có quy tắc riêng ở bài giá trị đặc biệt.',
 '−6,5 có dấu S = 1. Độ lớn 110,1₂ = 1,101₂ × 2².|Mũ lưu E = 2 + 127 = 129 = 10000001₂. Phần lẻ ,101₂ cho F = 5 × 2²⁰ = 0x500000.|Ghép 1, 10000001 và 101 kèm 20 số 0 thu được 0xC0D00000.',
 quiz('Số 1,0 trong binary32 có E bằng bao nhiêu?','0|1|127',2,'1,0 = 1 × 2⁰. Trường mũ lưu 0 + 127.'),
 [num('mag','Độ lớn',6.5,.25,32,.25),opt('pos','Dấu','Âm','Dương')],['mag',1,'Với độ lớn đúng bằng lũy thừa của 2, trường phần lẻ chứa gì?'],
 ({mag,pos})=>{
  const s=1-pos,x=s?-mag:mag,a=Math.floor(Math.log2(mag)),e=a+127,f=(mag/2**a-1)*2**23,u=s*2**31+e*2**23+f
  return walk({s,e,f,u,x},['x = '+fmt(x)+'. Bit dấu S = '+s+'.',fmt(mag)+' = '+fmt(mag/2**a,7)+' × 2^'+a+'. E = '+a+' + 127 = '+e+'.','Bỏ số 1 đầu rồi nhân phần lẻ với 2²³ được F = '+f+'.','Ghép 1 + 8 + 23 bit được '+hex(u,8)+'.'],k=>['x = '+fmt(x),k===3?hex(u,8):'Mũ thực '+a])
 },floatBoard)

lab(436,'Làm tròn về số chẵn gần nhất','IEEE 754 rounding nearest ties even ULP guard round sticky sai số',
 'Khi một kết quả nằm chính giữa hai số lưu được, nên nghiêng về phía nào để tránh luôn làm tròn lên?',
 'Giữ lại p bit có nghĩa trong miền từ 1 đến dưới 2.|Tìm hai điểm lưới gần giá trị thật nhất.|Chọn điểm gần hơn. Nếu hòa, giữ bit cuối bằng 0.',
 'Δ = 2^(1−p)|q = floor(x / Δ)|r = x / Δ − q|nếu r > 0,5 hoặc hòa và q lẻ: q += 1|kết quả = q × Δ',
 'ULP = 2ᵉ⁻ᵖ⁺¹. Ở đây e = 0\nSai số tuyệt đối ≤ ULP/2 khi làm tròn gần nhất',
 'Thu nhỏ độ chính xác xuống p bit, kể cả bit 1 đầu, để thấy từng khoảng. Với binary32 chuẩn hóa, p = 24. Trong cùng một miền mũ, các số cách nhau một ULP.|Phần cứng có thể giữ bit bảo vệ, bit làm tròn và bit dính. Bit dính là OR của các bit bị loại còn lại. Chỉ khi phần bỏ đúng 100…0 mới cần quy tắc hòa. Chẵn xét ở bit cuối giữ lại, không xét phần nguyên thập phân.',
 'Chọn x = 1,375 và p = 3. Bước Δ = 2⁻² = 0,25.|x/Δ = 5,5 nên hai ứng viên là 5 × 0,25 = 1,25 và 6 × 0,25 = 1,5.|Khoảng cách bằng nhau. 6 chẵn nên nhận 1,5. Sai số bằng 0,125.',
 quiz('p = 3, x = 1,125 làm tròn về đâu?','1,25|1|1,5',1,'1,125 nằm giữa 4 và 5 bước 0,25. Chỉ số 4 chẵn nên chọn 1.'),
 [num('x','Số thực',1.375,1,1.96875,.03125),num('prec','Số bit p',3,2,5)],['x',1.125,'Hai trường hợp cùng cách đều hai điểm lưới. Lần này chọn số dưới hay trên?'],
 ({x,prec})=>{
  const h=2**(1-prec),q=Math.floor(x/h),r=x/h-q,up=r>.5||r===.5&&q%2===1,y=(q+Number(up))*h
  return walk({h,q,r,y,up},['Bước lưới Δ = '+fmt(h,5)+'.','Chỉ số dưới là '+q+', ứng với '+fmt(q*h,5)+'.','Phần dư theo đơn vị bước là '+fmt(r,5)+'.',r===.5?'Hòa. Chỉ số chẵn là '+y/h+'.':'Chọn đầu '+(up?'trên':'dưới')+' vì gần hơn.','Kết quả '+fmt(y,5)+', sai số '+fmt(Math.abs(x-y),5)+'.'],k=>['x = '+fmt(x,5),'Δ = '+fmt(h,5),k>=3?'Lưu '+fmt(y,5):'p = '+prec])
 },
 ({tip,tile,line,group,ball,label,edit,go,cycle},{x},k,{h,q,r,y,up})=>{
  tip('Kéo quả cầu giữa hai mốc để thử các giá trị gần ranh giới.')
  line([-4,.35,-1.2],[4,.35,-1.2],.1,steel)
  const g=group((r-.5)*8,.48,-1.2,{name:'Đổi giá trị cần làm tròn',click:cycle('x'),drop:a=>edit('x',(q+between(a/8+.5,0,1))*h)})
  ball(0,0,0,.35,gold,g)
  label(0,.81,0,fmt(x,5),.48,cream,g)
  for(const j of [0,1])tile((j-.5)*7.8,.48,2.9,fmt((q+j)*h,5),k>=3&&j===+up?gold:blue,{name:'Chọn mốc '+j,click:()=>edit('x',Math.min(1.96875,(q+j)*h))})
  tile(0,.48,3.3,k>=3?'→ '+fmt(y,5):'Δ '+fmt(h,5),mint,go(4))
 })

lab(437,'Số dưới chuẩn, vô cực và NaN','IEEE 754 subnormal denormal infinity special zero ±0',
 'Cùng 32 bit, hai trường mũ toàn 0 và toàn 1 làm thay đổi cách hiểu phần lẻ. Khi nào số 1 ẩn biến mất?',
 'Tách dấu, trường mũ E và phần lẻ F.|Nếu E = 0, kiểm tra F để phân biệt số 0 và số dưới chuẩn.|Nếu E = 255, F quyết định vô cực hay NaN.',
 'đọc S|đọc E và kiểm tra 0 hoặc 255|đọc F và phân loại|áp dụng quy tắc của lớp',
 'E = 0 ⇒ x = (−1)ˢ × F × 2⁻¹⁴⁹\nE = 255 ⇒ F = 0 là ±∞, F ≠ 0 là NaN',
 'Số dưới chuẩn dùng mũ thực −126 và phần định trị 0,F thay vì 1,F. Cách này lấp dần khoảng giữa 0 và số chuẩn dương nhỏ nhất. Độ chính xác tương đối giảm khi sát 0.|Hai số 0 có dấu khác nhau nhưng so sánh bằng nhau. Vô cực biểu diễn giới hạn vượt độ lớn hữu hạn trong một số phép toán. NaN biểu thị kết quả không xác định như 0/0. So sánh bằng với chính NaN cho sai.',
 'Mã 0x00000001 có S = 0, E = 0, F = 1.|E = 0 và F khác 0 nên là số dưới chuẩn. Phần định trị là 1/2²³.|Nhân với 2⁻¹²⁶ được 2⁻¹⁴⁹ ≈ 1,4013 × 10⁻⁴⁵.',
 quiz('E = 255, F = 0, S = 1 biểu diễn gì?','−∞|NaN|−0',0,'Mũ toàn 1 và phần lẻ toàn 0 chỉ vô cực. Bit dấu 1 chỉ chiều âm.'),
 [opt('type','Mẫu','Nhỏ nhất','Số 0','Chuẩn','Vô cực','Phi số'),opt('s','Dấu','Dương','Âm')],['type',4,'Chuyển sang mẫu NaN. So sánh hai trường E và F với mẫu vô cực.'],
 ({s,type})=>{
  const e=[0,0,1,255,255][type],f=[1,0,0,0,4194304][type],u=s*2**31+e*2**23+f
  const kind=['Dưới chuẩn','Số 0','Chuẩn','Vô cực','Phi số'][type],v=type===4?'một giá trị phi số':(s?'−':'+')+['2⁻¹⁴⁹','0','2⁻¹²⁶','∞'][type]
  return walk({s,e,f,kind,u},['Bit dấu S = '+s+'.','E = '+e+(e===1?' cho mũ thực −126.':' thuộc nhóm đặc biệt.'),'F = '+f+'. Mẫu thuộc nhóm '+kind+'.','Mã '+hex(u,8)+' biểu diễn '+v+'.'],k=>[hex(u,8),k>=2?kind:'E = '+e])
 },floatBoard)

lab(513,'Tập lệnh và vi kiến trúc','ISA RISC CISC x86-64 RISC-V CPU hardware software register memory instruction size',
 'Cùng cộng một số vào ô nhớ, vì sao RV32I cần ba lệnh mà x86-64 có thể viết một lệnh? Hãy theo dõi các thao tác bên trong.',
 'Đọc giá trị 32 bit ở địa chỉ đã biết.|Cộng với số có sẵn trong CPU.|Ghi trở lại rồi so số lệnh và số byte mã.',
 ['Đọc: lw t0, 0(a0)','Cộng: add t0, t0, a1','Ghi: sw t0, 0(a0)','x86-64: add DWORD PTR [rdi], eax'],
 'Mới = (cũ + số cộng) mod 2³²\nDung lượng mã = tổng độ dài từng lệnh, tính bằng byte.',
 'ISA là giao diện giữa chương trình và bộ xử lý. Vi kiến trúc là cách một thiết kế cụ thể thực hiện giao diện đó. Thanh ghi là ô lưu trong CPU. Với RV32I, a0 giữ địa chỉ, a1 giữ số cộng, t0 giữ kết quả trung gian.|RV32I là ví dụ kiến trúc nạp và lưu. Các phép số học lấy toán hạng từ thanh ghi hoặc hằng. Trong x86-64, RDI giữ địa chỉ, EAX giữ số cộng. Lệnh ADD cụ thể ở đây có mã 01 07 và còn cập nhật cờ. Chỉ đối chiếu giá trị ô nhớ, giả sử một lõi, địa chỉ hợp lệ.|Ba bước trên là thao tác logic. Một lệnh phức hợp có thể tách thành nhiều thao tác nội bộ. Tên gọi RISC và CISC hay số lệnh tự chúng không xác định được tốc độ hoặc tính nguyên tử.',
 'Ô nhớ ban đầu bằng 9, số cộng là 4. Đọc 9 rồi cộng 9 + 4 = 13.|Cả hai cách ghi trở lại giá trị 13. Mỗi cách đọc 4 byte dữ liệu và ghi 4 byte dữ liệu.|Ba lệnh RV32I không nén dài 3 × 4 = 12 byte mã. Lệnh x86-64 đã chọn dài 2 byte, chưa tính phần chuẩn bị thanh ghi cho cả hai.',
 quiz('Ba lệnh RV32I không nén chiếm bao nhiêu byte mã?','3|12|8',1,'Ba lệnh mỗi lệnh 32 bit hay 4 byte, tổng 12 byte.'),
 [{...num('x','Ô nhớ',9,0,32),slider:false},{...num('y','Số cộng',4,1,10),slider:false},opt('isa','ISA','RV32I','x86-64')],['isa',1,'Giữ hai toán hạng, đổi ISA. Phân biệt số byte mã với số byte dữ liệu đọc và ghi.'],
 ({x,y,isa})=>{
  const sum=x+y,bytes=isa?2:12,ic=isa?1:3
  return ['Địa chỉ trỏ đến từ có giá trị '+x+'.','Đọc 4 byte, lấy giá trị '+x+'.','Khối tính cộng '+x+' + '+y+' = '+sum+'.','Ghi '+sum+' về cùng địa chỉ. Cách viết này dùng '+ic+' lệnh, '+bytes+' byte mã.'].map((m,k)=>
   frame(isa?3:Math.max(0,k-1),m,{bytes,ic,mem:k===3?sum:x,sum},'Mã '+bytes+' B','Lệnh '+ic,'Ô nhớ '+(k===3?sum:x)))
 },
 (b,{x,y,isa},k,{mem,sum})=>{
  b.tip('Chạm dãy mã để chuyển ISA. Chạm khối bộ nhớ để xem lần ghi.')
  rack(b,[['Đọc',x],['Cộng',k>=2?sum:x+' + '+y],['Ghi',mem]],k-1,[b.go(1),b.go(2),b.go(3)])
  b.row(.57,isa?['x86-64 · ADD · 2 B']:['LW · 4 B','ADD · 4 B','SW · 4 B'],isa?0:k-1,()=>b.flip('isa'),()=>steel)
 })

lab(514,'Cộng số thực và mất độ chính xác','IEEE 754 binary32 absorption floating point addition rounding cancellation',
 'Với binary32, cộng thêm 1 vào 16.777.216 có thể trả về chính số ban đầu. Số 1 biến mất ở bước nào?',
 'Đưa hai toán hạng về cùng số mũ.|Tính tổng chính xác rồi tìm hai số lưu được kề nó.|Làm tròn về gần nhất, hòa chọn bit cuối chẵn.',
 'a = 2ᵉ, Δ = 2^(e−23)|t = a + b|q = floor(t / Δ)|y = làm_tròn_binary32(t)|sai số = y − t',
 'Trong miền [2ᵉ, 2ᵉ⁺¹), ULP = 2ᵉ⁻²³\nfl(a + b) ≈ a + b, sai số tuyệt đối tối đa nửa ULP ở đây.',
 'Số chuẩn binary32 có 24 bit định trị kể cả bit 1 đầu. Khi căn số mũ, số nhỏ hơn dịch phải. Các bit ngoài 24 vị trí không được lưu nguyên vẹn mà góp vào quyết định làm tròn.|Mẫu dùng hai số nguyên biểu diễn chính xác và tính tổng tham chiếu ở độ chính xác cao hơn trước khi làm tròn một lần. Cộng số thực không luôn kết hợp được. Thứ tự cộng nhiều phần tử có thể ảnh hưởng kết quả.',
 'Chọn e = 24. a = 16777216 và bước ULP = 2²⁴⁻²³ = 2. Sau căn mũ, phần thêm vào là 2⁻²⁴ của a.|Tổng thật 16777217 nằm giữa 16777216 và 16777218. Hai chỉ số lưới là 8388608 và 8388609.|Chỉ số dưới chẵn nên binary32 nhận 16777216. Sai số có dấu là −1. Thay b = 2 thì tổng lưu chính xác.',
 quiz('Trong miền bắt đầu từ 2²⁴, hai số binary32 liên tiếp cách nhau bao nhiêu?','1|4|2',2,'Bước lưới bằng 2^(24 − 23) = 2.'),
 [num('b','Số cộng',1,1,7),num('e','Số mũ',24,22,27)],['b',3,'Đặt b = 3. Cũng hòa nhưng lần này bit chẵn thuộc đầu nào?'],
 ({b,e})=>{
  const a=2**e,h=2**(e-23),sum=a+b,lo=Math.floor(sum/h)*h,value=Math.fround(sum),error=value-sum
  return walk({a,h,sum,lo,value,error},['a = '+a+'. Khoảng giữa hai số gần nhau là '+fmt(h)+'.','Tổng chính xác '+a+' + '+b+' = '+sum+'.','Mốc dưới '+lo+', mốc kế '+(lo+h)+'.','Làm tròn binary32 cho '+value+'.','Sai số có dấu = '+value+' − '+sum+' = '+error+'.'],()=>['ULP '+fmt(h),'Lưu '+value,'Sai số '+error])
 },
 (b,p,k,{h,sum,lo,value})=>{
  b.tip('Chạm một mốc để xem kết quả làm tròn. Chạm tổng ở giữa để đổi số mũ.')
  b.line([-3.16,.22,-1.13],[3.16,.22,-1.13],.07,steel)
  for(const i of [0,1]){
   const t=lo+i*h,x=i?3.16:-3.16
   b.tile(x,-1.71,3.6,fmt(t),k>=3&&value===t?gold:blue,b.go(3))
  }
  b.pulse(((sum-lo)/h-.5)*6.32,-.71,'',gold,.42)
  b.tile(0,.63,7,'Tổng thật '+sum,mint,b.flip('e'))
 })
