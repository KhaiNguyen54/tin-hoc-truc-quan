// Performance experiments with explicit capacities and units.
lab(521,'Nhân hai số dấu phẩy động','IEEE 754 binary32 multiply exponent bias significand mantissa normalization',
 'Tích của hai phần trị đều dưới 2 vẫn có thể lớn hơn 2. Phải sửa số mũ như thế nào để giữ nguyên giá trị?',
 'Tách dấu, phần trị và số mũ thật.|Nhân phần trị, cộng hai số mũ.|Chuẩn hóa tích rồi cộng lại độ lệch 127.',
 's = sA xor sB|m = mA × mB, e = eA + eB|nếu m ≥ 2: m /= 2, e += 1|E = e + 127',
 'x = (−1)ˢ × m × 2ᵉ, 1 ≤ m < 2\nE = E₁ + E₂ − 127 + [m₁m₂ ≥ 2]',
 'Với số chuẩn binary32, phần trị có bit 1 ẩn và số mũ lưu với độ lệch 127. Cộng hai số mũ lưu trực tiếp sẽ tính độ lệch hai lần. Dấu tích là XOR hai bit dấu.|Mô hình dùng phần trị theo bước 1/4 nên mọi tích đều biểu diễn chính xác. Ở độ chính xác hữu hạn, phần trị còn phải làm tròn và đôi khi chuẩn hóa lại. Không xét số 0, số dưới chuẩn, vô cực và NaN ở đây.',
 'A = −1,5 × 2² = −6 và B = 1,5 × 2⁻¹ = 0,75. Dấu tích là 1.|Phần trị thô 1,5 × 1,5 = 2,25, số mũ 2 + (−1) = 1. Chia phần trị cho 2 được 1,125 và tăng mũ lên 2.|Mũ lưu E = 129. Tích bằng −1,125 × 2² = −4,5.',
 quiz('Phần trị thô 2,25, mũ thật 1. Sau chuẩn hóa mũ thật là bao nhiêu?','0|1|2',2,'Chia phần trị cho 2 nên phải tăng số mũ một đơn vị.'),
 [num('m','Trị B',1.5,1,1.75,.25),opt('positive','Dấu A','Âm','Dương')],['m',1.25,'Giảm phần trị B xuống 1,25. Tích còn phải dịch phải một lần không?'],
 ({m,positive})=>{
  const raw=m*1.5,shift=+(raw>=2),exp=1+shift,norm=raw/2**shift,value=(positive?1:-1)*norm*2**exp
  const s={raw,shift,exp,norm,value,stored:127+exp}
  return walk(s,['Bit dấu của tích là '+(1-positive)+'. Mũ thật của A và B lần lượt là 2 và −1.',
   '1,5 × '+fmt(m)+' = '+fmt(raw)+'. Mũ tạm là 1.',shift?'Chia đôi phần trị rồi tăng mũ để tích không đổi.':'Phần trị đã ở trong khoảng [1, 2). Giữ nguyên mũ.',
   'Lưu mũ '+s.stored+'. Tích = '+fmt(value)+'.'],k=>['Dấu '+(1-positive),'Trị '+(k?fmt(k===1?raw:norm):'—'),'Mũ thật '+(k<1?'—':k===1?1:exp)])
 },
 (b,{m,positive},k,s)=>{
  b.tip('Chạm dấu hoặc phần trị để đổi đầu vào. Chạm kết quả để chuẩn hóa.')
  rack(b,[['Dấu A',positive?'+':'−'],['Trị A','1,5'],['Trị B',fmt(m)],['Mũ','2 và −1']],k,[b.flip('positive'),b.go(1),b.flip('m'),b.go(1)])
  meters(b,[['Phần trị',k?fmt(k===1?s.raw:s.norm):'—',mint,b.go(2)],['Mũ lưu',k===3?s.stored:'—',purple,b.go(3)],['Tích',k===3?fmt(s.value):'?',gold,b.go(3)]])
 })

lab(522,'Bộ đệm đích nhánh BTB','branch target buffer direct mapped PC tag conflict instruction fetch branch prediction',
 'Dự đoán đúng rằng nhánh sẽ được lấy vẫn chưa cho CPU biết phải nạp lệnh ở địa chỉ nào.',
 'Dùng PC chia 4 để bỏ hai bit căn hàng.|Kiểm tra nhãn tại dòng BTB được chọn.|Nếu trượt, tính đích thật rồi thay dòng đó.',
 'i = (PC / 4) mod N|tag = ⌊(PC / 4) / N⌋|nếu trúng: nạp đích đã lưu|nếu trượt: học nhãn và đích',
 'i = (PC >> 2) mod N\nChu kỳ thêm = số lần trượt × mức phạt',
 'BTB lưu địa chỉ đích đã biết để khối nạp lệnh dự đoán PC kế. Bộ dự đoán hướng trả lời có lấy nhánh hay không. Bài này giả định hai nhánh luôn được lấy và hướng luôn dự đoán đúng.|Bảng ban đầu rỗng, ánh xạ trực tiếp, địa chỉ lệnh căn 4 byte. Nhánh A ở 0x100 tới 0x180, B ở 0x108 tới 0x200. Chỉ quan sát chuỗi tra cứu nhánh, bỏ qua các lệnh ở giữa.',
 'Với hai dòng, 0x100/4 = 64 và 0x108/4 = 66 đều chọn dòng 0. Hai nhãn là 32 và 33.|Dãy A, B, A, B, A, A có năm lần trượt do thay nhau chiếm dòng. Lần cuối A trúng.|Mỗi trượt tốn 2 nhịp nên mất 10 nhịp. Bốn dòng tách A và B ra hai dòng, chỉ còn hai trượt đầu, tốn 4 nhịp.',
 quiz('Bốn dòng BTB. PC = 0x108 chọn dòng nào?','0|2|3',1,'0x108 = 264. Chia 4 được 66, lấy dư 4 bằng 2.'),
 [opt('size','BTB','2 dòng','4 dòng'),num('pen','Phạt',2,1,4)],['size',1,'Tăng lên bốn dòng. Có bao nhiêu lần trượt bắt buộc còn lại?'],
 ({size,pen})=>{
  const pcs=[256,264,256,264,256,256],n=size?4:2,slots=Array(n).fill(null),out=[]
  let misses=0
  function push(i,at,hit,msg){
   out.push(frame(!i?0:hit?2:3,msg,{i,pcs,at,slots:[...slots],hit,misses,cost:misses*pen},'Trúng '+(i-misses),'Trượt '+misses,'Mất '+misses*pen+' nhịp'))
  }
  push(0,-1,false,'BTB trống. Chỉ quan sát các lệnh nhánh A và B.')
  pcs.forEach((pc,j)=>{
   const at=(pc/4)%n,tag=Math.floor(pc/4/n),hit=slots[at]?.tag===tag,dest=pc===256?384:512
   if(!hit){slots[at]={tag,dest};misses++}
   push(j+1,at,hit,hex(pc)+' chọn dòng '+at+', nhãn '+tag+'. '+(hit?'Trúng, dùng ngay ':'Trượt, lưu ')+hex(dest)+'.')
  })
  return out
 },
 (b,p,k,s)=>{
  b.tip('Chạm A hoặc B để tra cứu. Chạm dòng BTB để đổi dung lượng.')
  b.row(-1.86,s.pcs.map(x=>x===256?'A':'B'),k-1,i=>b.go(i+1))
  s.slots.forEach((v,i)=>{
   const x=xx(i,s.slots.length)
   b.chip(x,.55,10.2/s.slots.length-.15,'D'+i+(v?' · '+v.tag:''),v?hex(v.dest):'Trống',i===s.at?s.hit?mint:orange:steel,b.flip('size'))
   if(i===s.at)b.wire([[xx(k-1,6),-1.39],[x,-.26]],true,s.hit?mint:orange)
  })
 })

lab(523,'Hai tầng cache và tỉ lệ trượt','L1 L2 local global miss rate AMAT inclusive hierarchy',
 'L2 báo trượt 25% nhưng chỉ một phần nhỏ yêu cầu CPU phải xuống RAM. Hai tỉ lệ này dùng mẫu số nào?',
 'Đếm yêu cầu trượt L1.|Chỉ các yêu cầu đó mới được tra L2.|Tính tỉ lệ trượt toàn cục và chi phí trung bình.',
 'n₁ = N × m₁|n₂ = n₁ × m₂|m_toàn_cục = n₂ / N|T = t₁ + m₁(t₂ + m₂t_RAM)',
 'P(RAM) = P(trượt L1) × P(trượt L2 | trượt L1)\nAMAT = 1 + m₁ × (5 + 60m₂) ns',
 'Bộ đếm cục bộ của L2 dùng số yêu cầu thực sự tới L2 làm mẫu số. Tỉ lệ toàn cục dùng mọi yêu cầu do CPU phát ra. Đây là quy tắc xác suất có điều kiện, không cần giả sử hai tầng độc lập.|Tra cứu nối tiếp, L1 mất 1 ns, L2 thêm 5 ns, RAM thêm 60 ns. Giả sử đường đọc không bị chồng lấp, không ghi trả và không có yêu cầu nạp trước.',
 'Có 100 lượt đọc, 20% trượt L1. L2 nhận 20 yêu cầu.|25% của 20 là 5 lượt tới RAM, tức 5% của 100 yêu cầu gốc.|Tổng thời gian 100 × 1 + 20 × 5 + 5 × 60 = 500 ns. Trung bình 5 ns mỗi lượt.',
 quiz('100 yêu cầu, 20 trượt L1, 5 trượt cả hai tầng. Tỉ lệ trượt cục bộ của L2?','5%|20%|25%',2,'Mẫu số của L2 là 20 lượt, nên 5/20 = 25%.'),
 [num('a','L1 (%)',20,4,40,4),num('b','L2 (%)',25,0,100,25)],['b',0,'Cho L2 luôn trúng. Thời gian tra cứu L2 có biến mất không?'],
 ({a,b})=>{
  const ram=a*b/100,time=1+.05*a+.6*ram
  return walk({ram,time},['100 lượt tra L1, '+a+' lượt trượt.',a+' × '+b+'% = '+ram+' lượt xuống RAM.','Toàn cục là '+ram+'%. Mẫu số bằng 100.',
   '100 + '+5*a+' + '+60*ram+' = '+Math.round(100*time)+' ns. Mỗi lượt '+fmt(time)+' ns.'],k=>['Tới L2 '+a,'Tới RAM '+(k?ram:'—'),'AMAT '+(k===3?fmt(time)+' ns':'—')])
 },
 (b,{a,b:m},k,s)=>{
  b.tip('Chạm tầng nhớ để đổi mức trượt. Chiều cao cột biểu thị số lượt tới mỗi tầng.')
  posts(b,[['L1',100,blue,b.flip('a')],['L2',a,mint,b.flip('b')],['RAM',k?s.ram:0,orange,b.go(2)]],100)
  b.row(.85,['100 ns',5*a+' ns',k?60*s.ram+' ns':'—'],k===3?-1:Math.min(k+1,2),i=>b.go([0,1,3][i]))
 })

lab(524,'Chia khối khi duyệt ma trận','cache blocking tiling locality column major transpose ma trận',
 'Ma trận lưu theo hàng nhưng chương trình đọc theo cột. Đổi thứ tự vòng lặp có giảm số lần đọc lại dòng cache không?',
 'Tách ma trận 4 × 4 thành các ô vuông.|Đọc theo cột trong mỗi ô, tìm khối chứa phần tử.|Giữ các khối vừa dùng, thay khối cũ nhất khi hết chỗ.',
 'for mỗi ô vuông theo hàng|  for cột, rồi hàng trong ô|    khối = ⌊(4i + j) / 2⌋|    truy cập cache LRU',
 'Địa chỉ từ = 4i + j, khối = ⌊(4i + j)/2⌋\nLưu lượng đọc = số trượt × 2 từ',
 'Tính tổng 16 số nguyên chỉ đọc nên có thể đổi thứ tự cộng. Bố trí theo hàng, mỗi dòng nhớ chứa hai từ liên tiếp và từ đầu căn đúng biên. Cache liên kết toàn phần, ban đầu trống, thay theo LRU.|Một ô 4 × 4 tương ứng đọc trọn mỗi cột. Với ô 2 × 2, dữ liệu của hai hàng vẫn có thể nằm trong cache khi quay sang cột kế. Trong mã thật, kích thước ô còn phụ thuộc vào cách ánh xạ tập và các mảng khác.',
 'Cache hai dòng. Duyệt cả cột 0 đọc các khối 0, 2, 4, 6. Cột 1 cần lại chúng khi chỉ còn hai khối cuối.|Hai cột đầu đều trượt tám lượt, hai cột sau tương tự. Cộng lại có 16 trượt tức 32 từ đọc.|Dùng ô 2 × 2, ô đầu đọc 0, 2, 0, 2 nên chỉ trượt hai lần. Bốn ô cần 8 trượt tức 16 từ đọc.',
 quiz('Dòng chứa hai từ, mỗi phần tử một từ. Tối thiểu cần nạp bao nhiêu dòng để đọc 16 từ liên tiếp căn hàng?','4|8|16',1,'Mỗi lần nạp có thể phục vụ tối đa hai từ khác nhau.'),
 [opt('tile','Ô vuông','4 × 4','2 × 2','1 × 1'),num('cap','Dòng',2,1,4)],['tile',1,'Quan sát hai lần trúng liên tiếp khi quay sang cột 1 trong ô đầu.'],
 ({tile,cap})=>{
  const side=[4,2,1][tile],order=[],slots=[],out=[]
  for(let r=0;r<4;r+=side)for(let c=0;c<4;c+=side)
   for(let j=c;j<c+side;j++)for(let i=r;i<r+side;i++)order.push(i*4+j)
  let misses=0
  function emit(a,hit,msg){
   const i=out.length
   out.push(frame(i?3:0,msg,{order,a,hit,slots:[...slots],misses,read:misses*2},'Đọc '+i+'/16','Trúng '+(i-misses),'Trượt '+misses))
  }
  emit(-1,false,'Cache trống. Cắt ma trận thành ô '+side+' × '+side+'.')
  for(const a of order){
   const block=Math.floor(a/2),q=slots.indexOf(block)
   if(q<0){misses++;if(slots.length===cap)slots.pop()}else slots.splice(q,1)
   slots.unshift(block)
   emit(a,q>=0,'A['+Math.floor(a/4)+','+a%4+'] ở khối '+block+'. '+(q>=0?'Trúng.':'Trượt, nạp hai từ.')+' Gần nhất ở trái.')
  }
  return out
 },
 (b,{cap},k,s)=>{
  b.tip('Chạm ô ma trận để đến lần đọc đó. Các ô bên phải là cache, gần nhất ở trái.')
  matrix(b,-3.45,-.64,4,4,.98,(i,j)=>{
   const a=i*4+j,at=s.order.indexOf(a)
   return [a,a===s.a?gold:s.slots.includes(a>>1)?mint:at<k?blue:steel,b.go(at+1)]
  })
  for(const j of range(cap))b.tile(2.1+xx(j,cap,6.38),-1.62,6.38/cap-.12,s.slots[j]===undefined?'—':'K'+s.slots[j],j?blue:mint,b.flip('cap'))
  b.chip(2.1,.46,4.85,k?s.hit?'Trúng':'Trượt':'RAM',s.read+' từ đã đọc',k&&!s.hit?orange:mint,b.go(16))
 })

lab(525,'Bộ nhớ không đồng nhất NUMA','NUMA node first touch CPU local remote affinity latency',
 'Hai socket nhìn thấy cùng một không gian địa chỉ. Vì sao chuyển luồng sang socket khác có thể làm tăng độ trễ?',
 'Xác định nút chứa từng trang theo lần ghi đầu.|So với nút thực thi hiện tại.|Cộng độ trễ cục bộ và từ xa cho cả dãy đọc.',
 'nút_trang = nơi chạm đầu|for trang in dãy|  xa = nút_trang ≠ nút_CPU|  T += 80 nếu gần, 140 nếu xa',
 'T = 80n_gần + 140n_xa ns\nTrễ trung bình = T / (n_gần + n_xa)',
 'Trong NUMA, cùng không gian địa chỉ nhưng mỗi bộ xử lý có bộ điều khiển nhớ gần nó hơn. Chính sách chạm đầu ở đây cấp trang tại nút của luồng ghi đầu tiên. Di chuyển luồng không tự chuyển trang trong bài.|Dãy đọc có sáu lần tới DRAM nối tiếp. A, B ở nút 0 và C ở nút 1 khi hai luồng cùng khởi tạo. Bỏ qua trúng cache, di trú trang tự động và chồng lấp yêu cầu.',
 'CPU ở nút 0. Với dãy A B C A C B có bốn lượt gần và hai lượt xa.|Tổng 4 × 80 + 2 × 140 = 600 ns. Trung bình 100 ns.|Chuyển CPU sang nút 1 và giữ nguyên trang tạo bốn lượt xa. Tổng 720 ns, trung bình 120 ns.',
 quiz('Sau khi chuyển luồng, trang có tự chuyển theo trong mô hình này?','Có|Không|Chỉ trang B',1,'Vị trí trang được quyết định lúc cấp phát. Mô hình tắt di trú trang.'),
 [opt('cpu','CPU','Nút 0','Nút 1'),opt('local','Cấp','Chia','Cùng CPU')],['local',1,'Chạm đầu bằng chính luồng đọc. Tính mức tiết kiệm cho sáu lượt.'],
 ({cpu,local})=>{
  const pages=local?[cpu,cpu,cpu]:[0,0,1],refs=[0,1,2,0,2,1]
  let ns=0,far=0
  return [-1,...refs].map((j,k)=>{
   const remote=k>0&&pages[j]!==cpu
   if(k){ns+=remote?140:80;far+=+remote}
   return frame(k?3:0,k?'Trang '+'ABC'[j]+' ở nút '+pages[j]+(remote?'. Qua liên kết, thêm 140 ns.':'. Đọc tại chỗ, thêm 80 ns.'):'Khởi tạo trang rồi chạy ở nút '+cpu+'.',
    {refs,pages,j,ns,far,remote},'Xa '+far,'Tổng '+ns+' ns','TB '+(k?fmt(ns/k,1):'—')+' ns')
  })
 },
 (b,{cpu},k,s)=>{
  b.tip('Chạm socket để ghim luồng vào nút đó. Chạm trang trong dãy để theo dõi đường đọc.')
  b.wire([[-2.95,-1.71],[2.95,-1.71]],s.remote,orange)
  for(const i of range(2)){
   b.chip(i?2.95:-2.95,-1.71,4.52,'Nút '+i+(cpu===i?' · CPU':''),[...'ABC'].filter((_,j)=>s.pages[j]===i).join('  ')||'Trống',i===cpu?mint:purple,stepPick(b,'cpu',i,'Chạy tại nút '+i))
  }
  if(s.remote)b.pulse(0,-1.71,'140 ns',orange)
  b.row(.61,s.refs.map(j=>'ABC'[j]),k-1,i=>b.go(i+1),i=>s.pages[s.refs[i]]===cpu?blue:orange)
 })

lab(526,'Xung đột bank trên GPU','shared memory strides CUDA banks coalescing broadcast GPU',
 'Tám làn cùng đọc tám từ. Đổi khoảng cách địa chỉ khiến nhiều làn phải chờ dù mỗi làn đọc đúng một từ.',
 'Tính địa chỉ từ của mỗi làn.|Ánh xạ địa chỉ vào bank bằng phép chia dư.|Đếm địa chỉ khác nhau bận nhất để suy ra số lượt.',
 'for i in 0…7|  w = i × stride|  bank[w mod 8].thêm(w)|lượt = max số từ phân biệt mỗi bank',
 'bank(i) = (i × s) mod 8\nLượt = maxᵦ |{w khác nhau thuộc b}|',
 'Mô hình thu nhỏ có tám bank, mỗi bank đọc một từ trong một lượt. Các bank khác nhau làm việc song song. Nhiều làn đọc đúng cùng địa chỉ được nhận dữ liệu qua phát chung.|Với s dương, số lượt bằng ước chung lớn nhất của s và 8 vì các từ đều khác nhau. Khi s = 0, một từ được phát chung chỉ cần một lượt. GPU cụ thể có số bank, độ rộng từ và số cổng khác nhau.',
 's = 2, địa chỉ từ 0, 2, 4, 6, 8, 10, 12, 14.|Bank nhận 0, 2, 4, 6, 0, 2, 4, 6. Mỗi bank đang dùng cần phục vụ hai từ.|Mô hình cần hai lượt. Với s = 3, tám bank nhận mỗi nơi một từ nên chỉ cần một lượt.',
 quiz('Tám làn cùng đọc từ 0 và cho phép phát chung. Cần mấy lượt?','8|4|1',2,'Chỉ có một địa chỉ phân biệt trong bank 0.'),
 [num('stride','Bước từ',2,0,8)],['stride',0,'Đưa mọi làn về cùng một địa chỉ và phân biệt phát chung với xung đột.'],
 ({stride})=>{
  const banks=range(8).map(()=>new Set())
  return range(9).map(k=>{
   const w=(k-1)*stride,i=w%8
   if(k)banks[i].add(w)
   const counts=banks.map(a=>a.size),rounds=Math.max(...counts)
   return frame(k===8?3:k?2:0,k?'Làn '+(k-1)+' đọc từ '+w+' ở bank '+i+'. '+(stride||k===1?'Cần '+rounds+' lượt cho các làn đã xét.':'Dùng lại kết quả phát chung.'):'Các bank đang rảnh.',
    {counts,i,rounds},'Làn '+k,'Bank dùng '+counts.filter(Boolean).length,'Lượt '+rounds)
  })
 },
 (b,{stride},k,s)=>{
  b.tip('Chạm làn để tra địa chỉ. Chạm bank để thay bước đọc.')
  b.row(-1.85,range(8).map(i=>'T'+i),k-1,i=>b.go(i+1))
  s.counts.forEach((n,i)=>b.chip(xx(i,8),.56,1.18,'B'+i,n,s.i===i&&k?gold:n>1?orange:n?mint:steel,b.flip('stride'),.28+.07*n))
  if(k)b.wire([[xx(k-1,8),-1.28],[xx(s.i,8),-.1]])
 })

lab(527,'Trần hiệu năng Roofline','arithmetic intensity FLOP throughput bandwidth memory bound compute bound ridge point',
 'Tăng số phép tính mỗi giây của CPU có luôn giúp một vòng lặp nhanh hơn?',
 'Chia số phép tính cho số byte truyền.|Nhân cường độ tính với băng thông.|Lấy trần thấp hơn giữa bộ nhớ và bộ tính.',
 'I = FLOP / byte|P_mem = I × B|P = min(P_mem, P_peak)|T_min = FLOP / P',
 'P ≤ min(P_đỉnh, B × I)\nI_giao = P_đỉnh / B. T ≥ max(F / P_đỉnh, D / B)',
 'Cường độ số học đo công việc trên mỗi byte thực sự đi qua tầng nhớ đang xét. Mô hình dùng GB và GFLOP theo hệ thập phân. Giữ cố định khối lượng tính 160 GFLOP, thay lượng truyền bằng cách tái sử dụng dữ liệu.|Đường nghiêng là giới hạn cấp dữ liệu, đường ngang là giới hạn tính toán. Thời gian suy ra là cận dưới lý tưởng vì bỏ qua khởi động, phụ thuộc, tranh chấp và đồng bộ.',
 'Đỉnh 80 GFLOP/s, băng thông 10 GB/s, công việc 160 GFLOP cần 80 GB nên I = 2 FLOP/byte.|Trần bộ nhớ là 10 × 2 = 20 GFLOP/s, thấp hơn 80. Thời gian ít nhất 160/20 = 8 giây.|Tái sử dụng dữ liệu để chỉ truyền 20 GB làm I tăng lên 8. Chạm ngưỡng 80 GFLOP/s và cận thời gian còn 2 giây.',
 quiz('Đỉnh 80 GFLOP/s, băng thông 10 GB/s. Mốc cân bằng là bao nhiêu FLOP/byte?','2|8|80',1,'Giải 10I = 80 để được 8.'),
 [num('intensity','FLOP/B',2,1,12),num('bw','GB/s',10,5,20,5)],['intensity',8,'Tăng cường độ đến điểm giao. Từ đây tăng tiếp có hạ cận thời gian không?'],
 ({intensity:i,bw})=>{
  const mem=i*bw,peak=80,rate=Math.min(peak,mem),t=160/rate,ridge=peak/bw
  return walk({mem,rate,t,ridge},['160 GFLOP trên '+fmt(160/i)+' GB. Cường độ '+i+' FLOP/byte.',
   'Bộ nhớ cho tối đa '+i+' × '+bw+' = '+mem+' GFLOP/s.',
   (mem===80?'Hai trần gặp nhau.':mem<80?'Giới hạn bởi bộ nhớ.':'Giới hạn bởi khối tính.')+' Trần chung '+rate+' GFLOP/s.',
   'Thời gian ít nhất 160 / '+rate+' = '+fmt(t)+' giây.'],k=>['Giao '+fmt(ridge,2),'Trần '+(k>1?rate:'—'),'Giây '+(k>2?fmt(t):'—')])
 },
 (b,{intensity,bw},k,s)=>{
  b.tip('Chạm cột để chọn cường độ. Đường ngang biểu diễn đỉnh 80 GFLOP/s.')
  const h=x=>Math.min(x*bw,80)/48
  b.line([-5.4,1.68,-1.95],[5.4,1.68,-1.95],.05,orange)
  range(12).forEach(i=>{
   const x=xx(i,12),v=i+1,active=v===intensity
   const g=b.group(x,0,-1.46,stepPick(b,'intensity',v,v+' FLOP/byte'))
   b.box(0,h(v)/2,0,.72,h(v),.81,active?gold:v*bw<80?blue:mint,g)
   b.label(0,.11,.65,v,.38,ink,g,.82)
   if(active)b.label(0,h(v)+.26,0,s.rate,.43,gold,g,1.18)
  })
  b.tile(0,1,7.8,k>2?'T ≥ '+fmt(s.t)+' s':'I = '+intensity+' FLOP/byte',cream,b.go(3))
 })
