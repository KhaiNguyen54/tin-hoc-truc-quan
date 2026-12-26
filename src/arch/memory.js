lab(495,'Tách nhãn, tập và độ lệch','cache tag index offset bits address fields metadata validity capacity',
 'Từ một địa chỉ byte, phần nào chọn tập, phần nào xác nhận đúng khối và phần nào chọn byte?',
 'Tính số tập từ dung lượng, cỡ dòng và số đường.|Đếm bit mỗi trường bằng logarit cơ số 2.|Tách ba trường rồi ghép ngược để kiểm tra.',
 'S = C / (B × W)|b = log₂(B), s = log₂(S)|offset = A mod B, set = (A div B) mod S|tag = A div (B × S)',
 'C = S × W × B byte. Số bit nhãn = n − log₂B − log₂S\nA = ((tag × S) + set) × B + offset',
 'Cache mẫu chứa 256 byte dữ liệu, địa chỉ 16 bit. Các đại lượng đều là lũy thừa của 2 nên có thể dùng trực tiếp các nhóm bit liên tiếp để tách trường. Số đường W tăng làm số tập giảm khi giữ dung lượng.|Mỗi dòng còn cần bit hợp lệ và nhãn. Cache ghi trả có thể cần thêm bit bẩn. Dung lượng dữ liệu công bố thường không bao gồm các bit phụ này. Máy mẫu tô các nhóm bit từ cao xuống thấp.',
 'C = 256, B = 16, W = 2. Có 16 dòng và 8 tập, cần 4 bit lệch, 3 bit tập và 9 bit nhãn.|Địa chỉ 0x12AB = 4779. Độ lệch 11, khối 298. Tập 298 mod 8 = 2 và nhãn 298 div 8 = 37.|Ghép ngược ((37 × 8) + 2) × 16 + 11 = 4779.',
 quiz('Dòng 16 byte cần mấy bit độ lệch?','4|8|16',0,'2⁴ = 16 nên bốn bit chọn được mọi byte trong dòng.'),
 [num('addr','Địa chỉ',4779,0,65535),opt('way','Số đường','2','1','4')],['way',2,'Giữ 256 byte và tăng lên bốn đường. Bit nào chuyển từ chỉ số tập sang nhãn?'],
 ({addr,way})=>{
  const sets=16/[2,1,4][way],s=Math.log2(sets),offset=addr%16,set=(addr>>4)%sets,tag=addr>>(s+4)
  return walk({sets,s,offset,set,tag},['Có 16 dòng, chia thành '+sets+' tập.','Lệch 4 bit, tập '+s+' bit, nhãn '+(12-s)+' bit.',hex(addr,4)+' có độ lệch '+offset+' và chỉ số tập '+set+'.','Nhãn '+tag+'. Ghép ngược (('+tag+' × '+sets+') + '+set+') × 16 + '+offset+' = '+addr+'.'],()=>['Nhãn '+tag,'Tập '+set,'Lệch '+offset])
 },
 (b,{addr},k,{s,offset,set,tag})=>{
  b.tip('Chạm một bit để đảo giá trị. Chạm khối Tập để đổi số đường.')
  for(const j of range(16)){
   const i=15-j,bit=addr>>i&1,col=i<4?gold:i<4+s?mint:blue
   b.tile(xx(j,16),-1.61,.62,bit,col,{name:'Đảo bit '+i,click:()=>b.edit('addr',addr^(1<<i))},bit?.89:.34,1.72)
  }
  for(const [i,v] of [tag,set,offset].entries())b.tile(xx(i,3),.61,3.23,['Nhãn','Tập','Lệch'][i]+' '+v,colors[i],i===1?b.flip('way'):b.go(3-i))
 })

lab(496,'Ô SRAM, DRAM và làm tươi','capacitor DRAM SRAM refresh charge retention transistor storage',
 'Một ô DRAM giữ bit bằng điện tích. Nếu không làm tươi đúng lúc, bộ đọc còn phân biệt được 1 với 0 không?',
 'Nạp điện cho ô DRAM và đặt ô SRAM cùng bằng 1.|Theo dõi mức điện tích trong từng khoảng thời gian.|Đọc và phục hồi theo ngưỡng khi tới lần làm tươi.',
 'Q = 100, SRAM = 1|mỗi nhịp: Q = max(0, Q − 10)|nếu đến hạn: Q = 100 nếu Q ≥ 50, nếu không 0|đọc bit theo ngưỡng',
 'Mô hình tuyến tính Q(t) = max(0, 100 − 10t)\nBit đọc = [Q ≥ 50]. Hạn lớn nhất trong ví dụ là 5 nhịp.',
 'Một ô SRAM điển hình dùng mạch chốt sáu transistor để tự duy trì khi có điện. Ô DRAM thường dùng một transistor và một tụ, gọn hơn nhưng điện tích bị rò. Mạch cảm nhận đọc mức nhỏ và phục hồi dữ liệu.|Thang điện tích và nhịp là giả định để học, không phải đường cong rò hay chu kỳ làm tươi của chip thực. Nếu mức đã tụt qua ngưỡng trước lần đọc, mạch mẫu sẽ phục hồi nhầm 0. Cả hai loại nhớ đều cần nguồn.',
 'Q ban đầu 100. Sau bốn nhịp còn 100 − 4 × 10 = 60.|Vì 60 ≥ 50, lần làm tươi thứ nhất đọc 1 và nạp lại 100. Nhịp 8 lặp lại.|Nếu đợi 6 nhịp thì Q = 40, máy mẫu đọc 0 và không thể suy ra bit cũ.',
 quiz('Trong mô hình, chu kỳ làm tươi dài nhất còn giữ được bit 1 là bao nhiêu?','4|5|6',1,'100 − 10 × 5 = 50 vẫn đạt ngưỡng. Thêm một nhịp chỉ còn 40.'),
 [num('interval','Làm tươi',4,2,8)],['interval',6,'Lùi lần làm tươi đến nhịp 6. So sánh mức trước và sau thao tác phục hồi.'],
 ({interval})=>{
  let q=100
  return range(13).map(t=>{
   const refresh=!!t&&t%interval===0,before=t?Math.max(0,q-10):100
   q=refresh?before>=50?100:0:before
   const bit=+(q>=50)
   return frame(!t?0:refresh?2:1,!t?'Cả hai ô vừa ghi 1.':refresh?'Làm tươi tại Q = '+before+'. Đọc '+bit+' và phục hồi Q = '+q+'.':'Giảm còn Q = '+q+'. SRAM được cấp điện nên vẫn là 1.',
    {q,t,bit,refresh,before},'Nhịp '+t,'SRAM 1','DRAM '+bit)
  })
 },
 (b,p,k,{q,bit,refresh})=>{
  b.tip('Chạm ô DRAM để tiến từng nhịp, chạm SRAM để trở về ban đầu.')
  b.d.view(-6,34,1.1,13.65)
  b.chip(-3.12,-1,3.61,'SRAM','Q = 1',mint,b.go(0),1.03)
  const g=b.group(2.53,0,-.95,{...b.go(k+1),name:'Tụ DRAM'})
  b.cyl(0,.16,0,1.13,.31,ink,g)
  b.cyl(0,.31+q*.011,0,.88,Math.max(.025,q*.022),bit?blue:orange,g)
  b.cyl(0,2.61,0,1.04,.18,refresh?gold:steel,g)
  b.label(0,2.96,0,'DRAM '+bit,.49,ink,g)
  b.label(0,.67,1.54,'Q = '+q,.5,refresh?gold:cream,g)
  b.tile(-3.1,.95,3.19,'Ngưỡng 50',cream,b.go(5),.27,.8)
 })

lab(497,'Hàng mở trong DRAM','row buffer DRAM bank precharge activate tRCD CAS tRP page hit',
 'Hai lần đọc cùng ngân hàng DRAM có thể mất thời gian khác nhau. Hàng nào đang nằm trong bộ đệm hàng?',
 'Hàng đã mở đúng thì chỉ cần đọc cột.|Nếu đang mở hàng khác, đóng hàng cũ rồi mở hàng mới.|Cộng thời gian PRE, ACT và READ khi cần.',
 'mở = rỗng|nếu khác hàng đang mở: PRE|nếu chưa mở đúng: ACT|READ cột, cộng thời gian',
 'T ≈ tCAS + [cần mở] × tRCD + [đổi hàng] × tRP\nMẫu dùng tCAS = 10 ns, tRCD = tRP = 15 ns.',
 'Một ngân hàng DRAM có mảng ô theo hàng và cột. ACT đưa cả hàng vào bộ khuếch đại cảm nhận. Các lần READ cùng hàng khai thác dữ liệu này. PRE chuẩn bị ngân hàng để có thể mở hàng khác.|Mô hình một ngân hàng, giữ hàng mở sau đọc, bỏ qua truyền theo cụm, tRAS, hàng đợi và chồng lấp. Hàng đầu từ trạng thái đóng không cần PRE. Tỉ lệ trúng hàng khác tỉ lệ trúng cache CPU.',
 'Đọc hàng 0 từ trạng thái đóng, mất 15 + 10 = 25 ns. Lần hai cùng hàng thêm 10 ns.|Chuyển sang hàng 1 cần PRE, ACT, READ, tổng 15 + 15 + 10 = 40 ns.|Lần cuối cùng hàng 1 thêm 10 ns. Tổng 25 + 10 + 40 + 10 = 85 ns, trung bình 21,25 ns.',
 quiz('Ngân hàng đang mở đúng hàng. Mô hình cần bao nhiêu ns để đọc cột?','40|25|10',2,'Chỉ cần READ với tCAS 10 ns.'),
 [opt('order','Dãy hàng','0011','0101','0000')],['order',1,'Xen kẽ hai hàng. Đếm số lần phải đóng hàng đang mở.'],
 ({order})=>{
  const rows=['0011','0101','0000'][order].split('').map(Number),out=[]
  let open=-1,time=0,hits=0
  function add(line,i,msg,cost){
   time+=cost
   out.push(frame(line,msg+(cost?' Thêm '+cost+' ns.':''),{open,rows,time,hits,i},'Hàng '+(open<0?'đóng':open),'Trúng '+hits,'T '+time+' ns'))
  }
  add(0,-1,'Ngân hàng chưa mở hàng nào.',0)
  rows.forEach((r,i)=>{
   if(open===r)hits++
   else{
    if(open!==-1){open=-1;add(1,i,'PRE đóng hàng trước.',15)}
    open=r;add(2,i,'ACT mở hàng '+r+'.',15)
   }
   add(3,i,'READ lấy cột '+i+' của hàng '+r+'.',10)
  })
  return out
 },
 (b,p,k,{open,rows,i})=>{
  b.tip('Chạm một cột trong hàng để tới lần đọc tương ứng. Chạm bộ đệm để đổi dãy.')
  for(const r of [0,1])for(const j of range(4)){
   const action={name:'Đến cột '+j,click:()=>b.jump(frames.findIndex(f=>f.line===3&&f.state.i===j))}
   b.tile(-4.49+j*1.7,-1.8+r*2.22,1.49,r+','+j,open===r?i===j?gold:mint:steel,action,open===r?.72:.36,1.63)
  }
  b.chip(3.48,-.8,3.22,'Bộ đệm',open===-1?'Đóng':'Hàng '+open,blue,b.flip('order'))
  b.wire([[1.41,open? .42:-1.8],[3.49,-.74]],open>=0)
 })

function hamming(data,fault){
 const a=[0,0,0,data&1,0,data>>1&1,data>>2&1,data>>3&1]
 const parity=m=>a.reduce((v,b,i)=>v^((i&m)?b:0),0)
 for(const m of [1,2,4])a[m]=parity(m)
 const sent=a.slice(1)
 if(fault)a[fault]^=1
 const recv=a.slice(1),checks=[1,2,4].map(parity),syndrome=checks[0]+checks[1]*2+checks[2]*4
 if(syndrome)a[syndrome]^=1
 return {sent,recv,checks,syndrome,fixed:a.slice(1),value:a[3]+2*a[5]+4*a[6]+8*a[7]}
}
lab(498,'Sửa một lỗi bit trong bộ nhớ','ECC Hamming 7 4 syndrome parity chẵn SECDED RAM',
 'Bảy ô lưu bốn bit dữ liệu và ba bit kiểm tra. Bằng cách nào bộ nhớ xác định được một ô bị lật?',
 'Đặt bit kiểm tra chẵn tại các vị trí 1, 2 và 4.|Tính XOR của từng nhóm vị trí có cùng bit chỉ số.|Đọc hội chứng như số nhị phân để định vị và sửa một lỗi.',
 'đặt dữ liệu ở 3, 5, 6, 7|điền ba bit chẵn lẻ|đọc từ đã chịu lỗi|s = c₁ + 2c₂ + 4c₄|nếu s ≠ 0: lật vị trí s',
 'cₘ = XOR các bit tại i với (i ∧ m) ≠ 0, m = 1, 2, 4\ns = c₁ + 2c₂ + 4c₄',
 'Đánh số từ trái qua phải 1…7. Đặt bốn bit dữ liệu từ thấp tới cao tại 3, 5, 6, 7. Mỗi bit kiểm tra làm XOR nhóm của nó bằng 0. Một lỗi đơn làm sai đúng các nhóm tương ứng với chỉ số vị trí đó.|Giả thiết tối đa một lỗi trong từ. Hamming (7,4) không đủ phân biệt mọi lỗi đôi với lỗi đơn khi tự động sửa. SECDED bổ sung bit chẵn lẻ toàn cục để sửa một lỗi và phát hiện hai lỗi.',
 'Dữ liệu 11 = 1011₂ cho d₀…d₃ = 1, 1, 0, 1. Ba bit kiểm tra p₁, p₂, p₄ là 1, 0, 0. Từ gửi theo vị trí 1…7 là 1010101.|Lật vị trí 6, nhận 1010111. Nhóm 1 vẫn chẵn, nhóm 2 và 4 lẻ nên c₁ = 0, c₂ = 1, c₄ = 1.|s = 0 + 2 + 4 = 6. Lật lại ô 6 rồi lấy các vị trí dữ liệu được 11.',
 quiz('Nếu c₁ = 1, c₂ = 0, c₄ = 1, lỗi đơn nằm ở vị trí nào?','5|3|6',0,'1 + 2 × 0 + 4 × 1 = 5.'),
 [num('fault','Ô lỗi',6,0,7),num('data','Dữ liệu',11,0,15)],['fault',0,'Không lật bit nào. Tính ba phép kiểm tra và xem có cần sửa không.'],
 ({fault,data})=>{
  const s=hamming(data,fault)
  return walk(s,['Đưa '+bits(data,4)+' vào các ô 3, 5, 6, 7.','Từ đầy đủ theo thứ tự vị trí là '+s.sent.join('')+'.','Nhận '+s.recv.join('')+(fault?' do lật ô '+fault+'.':'.'),'Kiểm tra c₁, c₂, c₄ = '+s.checks.join(', ')+'. Hội chứng '+s.syndrome+'.',(fault?'Sửa ô '+s.syndrome+'. ':'Không có lỗi. ')+'Đọc lại dữ liệu '+s.value+'.'],k=>['Dữ liệu '+data,'Ô lỗi '+fault,k>=3?'s = '+s.syndrome:'7 bit'])
 },
 (b,{fault},k,{sent,recv,fixed,checks})=>{
  b.tip('Chạm một ô để lật bit. Chạm lại để bỏ lỗi. Các ô màu tím chứa bit kiểm tra.')
  const values=k<2?sent:k===4?fixed:recv
  for(const j of range(7)){
   const col=k>=2&&j+1===fault?k===4?mint:orange:[0,1,3].includes(j)?purple:blue
   b.chip(xx(j,7),-1.63,1.24,'Ô '+(j+1),!k&&col===purple?'?':values[j],col,{name:'Lật ô '+(j+1),click:()=>b.edit('fault',fault===j+1?0:j+1)})
  }
  b.row(.61,checks.map((v,i)=>'c'+(1<<i)+' = '+(k>=3?v:'?')),-1,()=>b.go(3),i=>k>=3&&checks[i]?orange:mint)
 })

lab(499,'Dịch địa chỉ hai cấp Sv32','virtual memory Sv32 page table walk RISC-V satp VPN PPN MMU',
 'CPU có địa chỉ ảo, còn RAM cần địa chỉ vật lý. MMU đọc hai mục bảng trang nào trước khi tới dữ liệu?',
 'Tách địa chỉ thành hai chỉ số 10 bit và độ lệch 12 bit.|Đọc PTE cấp 1 để tìm bảng cấp 0.|Lấy khung từ PTE lá rồi ghép lại độ lệch.',
 'vpn1 = VA >> 22, vpn0 = (VA >> 12) & 1023|pte1 = RAM[gốc + 4 × vpn1]|pte0 = RAM[bảng dưới + 4 × vpn0]|PA = ppn × 4096 + offset',
 'VA = VPN₁·2²² + VPN₀·2¹² + d\nPA = PPN·2¹² + d. Mỗi bảng có 2¹⁰ mục × 4 byte = 4 KiB.',
 'Sv32 dùng địa chỉ ảo 32 bit và có thể tạo địa chỉ vật lý 34 bit. Thanh ghi satp xác định số trang vật lý của bảng gốc. Mục không lá hợp lệ với R, W, X đều bằng 0 trỏ tới bảng tiếp theo.|Mô hình dùng trang cơ sở 4 KiB, không có TLB, bảng gốc tại 0x1000, bảng dưới tại 0x5000, VPN₁ = 1. Mục lá đã hợp lệ và được phép truy cập. Sv32 còn cho phép lá cấp 1 tạo trang lớn 4 MiB nếu căn hàng đúng.',
 'VA = 0x0040302A. Tách được VPN₁ = 1, VPN₀ = 3 và độ lệch 42.|Đọc PTE tại 0x1000 + 4 = 0x1004. Nó trỏ bảng 0x5000, nên PTE lá tại 0x5000 + 12 = 0x500C.|Khung lá 9 cho PA = 9 × 4096 + 42 = 36906 = 0x902A. Trước khi đọc dữ liệu đã có hai lần đọc PTE.',
 quiz('Với trang 4 KiB, bao nhiêu bit độ lệch giữ nguyên?','10|12|22',1,'4096 = 2¹² nên 12 bit thấp đi thẳng vào địa chỉ vật lý.'),
 [num('vpn','VPN thấp',3,0,15),num('off','Độ lệch',42,0,4095),num('ppn','Khung',9,6,15)].map(p=>({...p,slider:false})),['off',4095,'Chọn byte cuối của trang. Hai địa chỉ PTE có thay đổi không?'],
 ({vpn,off,ppn})=>{
  const va=2**22+4096*vpn+off,root=4096+4,leaf=20480+vpn*4,pa=4096*ppn+off
  return walk({va,root,leaf,pa},[hex(va,8)+' tách thành 1, '+vpn+' và '+off+'.','Tại '+hex(root)+' đọc được địa chỉ bảng dưới 0x5000.','Đọc PTE tại 0x5000 + 4 × '+vpn+' = '+hex(leaf)+'. Khung '+ppn+'.','PA = '+ppn+' × 4096 + '+off+' = '+hex(pa)+'.'],k=>['VA '+hex(va),'Lệch '+off,k===3?'PA '+hex(pa):'PTE '+k])
 },
 (b,{off},k,{va,root,leaf,pa})=>{
  b.tip('Chạm địa chỉ vật lý để đổi khung. Chạm độ lệch để dịch một byte.')
  rack(b,[['VA',hex(va)],['PTE 1',hex(root)],['PTE 0',hex(leaf)]],k)
  b.wire([[-3.54,-1.07],[-3.54,.56],[3.54,.56],[3.54,-1.07]],k===3)
  b.tile(-3.54,.58,3,'Lệch '+off,blue,b.flip('off'))
  b.tile(3.54,.58,3,'PA '+hex(pa),k===3?gold:mint,b.flip('ppn'))
  b.pulse(k===3?2:xx(k,3),k===3?.55:-.57)
 })

lab(500,'TLB và chi phí dịch địa chỉ','translation lookaside buffer TLB miss page walk LRU EAT hit',
 'Một trượt TLB có phải là lỗi trang không? Theo dõi chi phí khi bản dịch vẫn có sẵn trong bảng trang.',
 'Tra số trang ảo trong TLB.|Nếu thiếu, đi hai cấp bảng trang và lưu bản dịch.|Cộng một lần truy cập dữ liệu cho mỗi yêu cầu.',
 'TLB = rỗng|nếu trúng: cập nhật mốc dùng|nếu trượt: đọc hai PTE rồi thêm vào TLB|đọc dữ liệu và cộng thời gian',
 'Lượt nhớ = N + 2 × số trượt\nT = N × tTLB + lượt nhớ × tRAM',
 'TLB lưu các bản dịch gần đây kèm quyền. Trượt TLB buộc máy tra bảng trang. Chỉ khi ánh xạ không hợp lệ hoặc quyền không phù hợp mới có thể phát sinh lỗi trang. Bài này mọi ánh xạ đều hợp lệ.|Mô hình dùng TLB liên kết toàn phần thay theo LRU, tra mất 1 ns, mỗi lần đọc PTE hoặc dữ liệu mất 10 ns. Các thao tác nối tiếp, không dùng cache khác. Một trúng tốn 11 ns, một trượt tốn 31 ns.',
 'Dãy trang 1, 2, 1, 3, 1, 2 với TLB hai mục. Hai lần đầu trượt, lần ba trúng 1.|Trang 3 loại 2. Trang 1 trúng. Trang 2 trượt và loại 3. Tổng 4 trượt, 2 trúng.|6 + 2 × 4 = 14 lượt nhớ. Thời gian bằng 6 × 1 + 14 × 10 = 146 ns.',
 quiz('Một lần trượt TLB trong mẫu cần mấy lượt nhớ kể cả đọc dữ liệu?','1|2|3',2,'Hai lần đọc PTE và một lần đọc dữ liệu.'),
 [num('size','Mục TLB',2,1,4)],['size',3,'Thêm một mục TLB. Sau khi đã thấy đủ ba trang, còn phải thay bản dịch nào không?'],
 ({size})=>{
  const refs=[1,2,1,3,1,2],lru=[]
  let misses=0
  return range(refs.length+1).map(k=>{
   const vpn=refs[k-1],index=lru.indexOf(vpn),hit=index>=0
   if(k){
    if(hit)lru.splice(index,1)
    else{misses++;if(lru.length===size)lru.shift()}
    lru.push(vpn)
   }
   const accesses=k+2*misses,time=k+10*accesses
   return frame(!k?0:hit?1:2,!k?'TLB trống. Không có lỗi trang trong dãy.':'VPN '+vpn+(hit?' trúng. Thêm 11 ns.':' trượt. Hai lần tra bảng và đọc dữ liệu, thêm 31 ns.'),
    {lru:[...lru],refs,hit,misses,accesses,time},'Trượt '+misses,'Lượt nhớ '+accesses,'T '+time+' ns')
  })
 },
 (b,{size},k,{refs,lru,hit})=>{
  b.tip('Chạm VPN để xem lần dịch. TLB xếp từ lâu chưa dùng bên trái đến vừa dùng bên phải.')
  b.row(-1.9,refs.map(x=>'V'+x),k-1)
  for(const j of range(size)){
   const v=lru[j]
   b.chip(xx(j,size),.43,Math.min(3,10/size-.25),v?'VPN '+v:'Trống',v?'PPN '+(v+8):'—',j===lru.length-1?hit?mint:orange:steel,b.flip('size'),.42)
  }
 })

lab(501,'Kiểm tra quyền của trang','Sv32 PTE valid user RWX load store instruction page fault protection',
 'Có bản dịch địa chỉ chưa đủ để ghi dữ liệu. Những bit nào trong PTE cho phép tiến trình đọc, ghi hoặc chạy lệnh?',
 'Kiểm tra V và tổ hợp R, W, X của mục lá.|Khi ở chế độ người dùng, kiểm tra bit U.|Đối chiếu loại truy cập với bit quyền tương ứng.',
 'kiểm V và loại mục|nếu U = 0: lỗi khi ở chế độ U|yêu cầu R, W hoặc X tùy thao tác|cho phép hoặc tạo lỗi trang',
 'PTE thấp = V + 2R + 4W + 8X + 16U\nCho phép = hợp lệ ∧ U ∧ quyền cần thiết.',
 'Mô hình xét mục ở cấp cuối Sv32, chạy chế độ người dùng, MXR tắt và bit A, D đã phù hợp. V = 0 là không hợp lệ. W = 1 khi R = 0 là mã dành riêng trong chế độ đang xét. R = W = X = 0 không mô tả lá hợp lệ ở cấp cuối.|Bit U không thay thế các quyền R, W, X. Nếu kiểm tra thất bại, thao tác không hoàn tất. Mã lỗi trang lệnh, nạp và lưu lần lượt là 12, 13 và 15. Chính sách xử lý tiếp theo thuộc phần mềm hệ thống.',
 'Chọn lá có V = 1, U = 1, R = 1, W = X = 0. Năm bit thấp là 16 + 2 + 1 = 19.|Yêu cầu ghi cần W = 1. Hiện W bằng 0 nên không được ghi dù có thể đọc.|Phát sinh lỗi trang lưu mã 15. Đổi sang đọc sẽ qua kiểm tra R.',
 quiz('Trang người dùng chỉ có R. Thao tác nào hợp lệ trong mô hình?','Đọc|Ghi|Nạp lệnh',0,'Bit đọc R bật, W và X đều tắt.'),
 [opt('mode','Thao tác','Ghi','Đọc','Chạy'),opt('page','Trang','R','RW','RX','Nhân','V = 0','Chỉ W')],['mode',1,'Giữ nguyên mục chỉ đọc. Đổi ghi thành đọc và xem kết quả kiểm tra.'],
 ({mode,page})=>{
  const mask=[19,23,27,7,0,21][page],valid=!!(mask&1)&&!!(mask&10)&&!((mask&4)&&!(mask&2)),user=!!(mask&16),need=[4,2,8][mode]
  const allow=valid&&user&&!!(mask&need),cause=allow?0:[15,13,12][mode]
  const reason=!valid?'Mục lá không hợp lệ.':!user?'U = 0, dành cho hệ thống.':!(mask&need)?'Thiếu quyền '+['W','R','X'][mode]+'.':'Đủ quyền.'
  return walk({mask,allow,cause,need},['Đọc U X W R V = '+bits(mask,5)+'. '+(valid?'Mục lá hợp lệ.':'Mục lá sai.'),valid?'Kiểm tra U = '+Number(user)+'.':'Dừng kiểm tra quyền vì mục không hợp lệ.',reason,allow?'Cho phép truy cập.':'Lỗi trang mã '+cause+'. Không thay đổi bộ nhớ.'],k=>['PTE thấp '+mask,k<3?'Bước '+(k+1):allow?'Cho phép':'Lỗi '+cause])
 },
 (b,{mode},k,{mask,allow,need})=>{
  b.tip('Chạm cụm bit để chuyển mẫu trang. Chạm thao tác để đổi quyền cần kiểm tra.')
  for(const j of range(5)){
   const m=16>>j
   b.chip(xx(j,5),-1.63,1.78,'UXWRV'[j],Number(!!(mask&m)),m===need?gold:mask&m?mint:steel,b.flip('page'))
  }
  b.tile(-2.63,.63,4.48,['Ghi','Đọc','Chạy'][mode],blue,b.flip('mode'))
  b.tile(2.63,.63,4.48,k<3?'Đang kiểm':allow?'Cho phép':'Lỗi trang',k<3?steel:allow?mint:orange,b.go(3))
 })

lab(502,'Bẫy, ECALL và thanh ghi CSR','trap interrupt exception RISC-V mtvec mcause mepc mret privilege system call',
 'Khi ECALL hoặc ngắt bộ hẹn giờ xảy ra, phần cứng phải giữ địa chỉ nào để có thể trở về đúng chỗ?',
 'Lưu địa chỉ trở lại trong mepc và nguyên nhân vào mcause.|Tìm địa chỉ trình xử lý từ mtvec.|Phần mềm chỉnh mepc khi cần rồi dùng MRET.',
 'mepc = PC liên quan tới bẫy|mcause = (ngắt << 31) + mã|PC = BASE + (vectơ và ngắt ? 4 × mã : 0)|nếu đã xử lý ECALL: mepc += 4|MRET đưa PC về mepc',
 'Trực tiếp ⇒ PC = BASE\nVectơ và ngắt ⇒ PC = BASE + 4 × cause\nNgoại lệ đồng bộ ⇒ PC = BASE trong cả hai chế độ.',
 'Bẫy là chuyển điều khiển sang trình xử lý đặc quyền. Ví dụ chuyển đến chế độ máy M, không ủy quyền. ECALL từ U là ngoại lệ đồng bộ mã 8, mepc trỏ lệnh ECALL. Ngắt bộ định giờ máy mã 7 tới trước khi lệnh tại PC được thực hiện nên mepc giữ địa chỉ lệnh cần tiếp tục.|CSR gồm mepc, mcause và mtvec. Chế độ vectơ chỉ thêm độ lệch cho ngắt. Trình phục vụ ECALL trong mẫu chủ động bỏ qua lệnh dài 4 byte đã xử lý. MRET không tự cộng 4. Lược bỏ lưu thanh ghi và khôi phục mstatus.',
 'ECALL từ U tại 0x100 lưu mepc = 0x100 và mcause = 8. BASE = 0x800.|PC tới 0x800. Sau xử lý, phần mềm cộng 4 vào mepc. MRET trở về 0x104.|Nếu là ngắt hẹn giờ ở chế độ vectơ, PC tới 0x800 + 4 × 7 = 0x81C và trở về 0x100.',
 quiz('ECALL từ U, mtvec ở chế độ vectơ. CPU vào đâu?','BASE + 32|BASE|mepc + 4',1,'ECALL là ngoại lệ đồng bộ nên vẫn vào BASE.'),
 [opt('irq','Sự kiện','ECALL','Hẹn giờ'),opt('direct','mtvec','Vectơ','Trực tiếp')],['irq',1,'Đổi sang ngắt máy. Kiểm tra bit cao của mcause và địa chỉ tiếp tục sau MRET.'],
 ({irq,direct})=>{
  const code=irq?7:8,cause=irq*2**31+code,handler=2048+(irq&&!direct?4*code:0),resume=irq?256:260
  return ['Lưu mepc = 0x100.', 'mcause = '+hex(cause,8)+'. Mã nguyên nhân '+code+'.','Vào trình xử lý tại '+hex(handler)+'.',irq?'Giữ nguyên mepc để tiếp tục lệnh chưa chạy.':'Dịch mepc qua ECALL dài 4 byte.','MRET về '+hex(resume)+'.'].map((m,k)=>{
   const pc=k===4?resume:k>=2?handler:256,mepc=k>=3?resume:256
   return frame(k,m,{pc,mepc,cause,handler,resume},'PC '+hex(pc),'mepc '+hex(mepc),'Mã '+code)
  })
 },
 (b,p,k,{pc,mepc,cause,handler})=>{
  b.tip('Chạm mtvec để đổi cách chuyển hướng. Chạm MRET để trở về chương trình.')
  rack(b,[['mepc',hex(mepc)],['mcause',hex(cause)],['Đích mtvec',hex(handler)]],k,[b.go(0),b.go(1),b.flip('direct')])
  b.wire([[-3.55,-1],[-3.55,.52],[3.55,.52],[3.55,-1]],k>=2)
  b.tile(-2.71,.55,4.18,'PC '+hex(pc),mint,b.go(2))
  b.tile(2.71,.55,4.18,'MRET',k===4?gold:blue,b.go(4))
 })
