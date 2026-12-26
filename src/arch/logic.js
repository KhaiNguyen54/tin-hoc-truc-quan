const binary=(key,name)=>opt(key,name,'0','1')
const gates=['AND','OR','XOR','NAND','NOR','XNOR']
const evaluate=(op,a,b)=>[a&b,a|b,a^b,1-(a&b),1-(a|b),1-(a^b)][op]
lab(438,'Cổng logic và bảng chân trị','Boolean truth table AND OR XOR NAND NOR XNOR NOT De Morgan',
 'Hai cảm biến điều khiển một đèn. Đèn sáng khi cả hai bật, khi chỉ một bật hay khi ít nhất một bật?',
 'Chọn cổng logic và đọc hai đầu vào.|Tìm hàng AB trong bảng chân trị.|Lấy đầu ra. Với cổng đảo, đổi 0 thành 1 và ngược lại.',
 'A = AB div 2, B = AB mod 2|t = cổng_cơ_sở(A,B)|Y = 1 − t nếu có đảo, nếu không Y = t',
 'AND = A·B, OR = max(A,B), XOR = (A+B) mod 2\n¬(A∧B) = ¬A∨¬B và ¬(A∨B) = ¬A∧¬B',
 'Mạch tổ hợp cho đầu ra dựa vào đầu vào hiện tại sau thời gian lan truyền. Với hai đầu vào có bốn hàng cần thử. AND cần hai bit 1, OR cần ít nhất một, XOR cần đúng một.|NOT đảo một bit. NAND, NOR, XNOR lần lượt đảo kết quả của AND, OR, XOR. Ghép hai đầu vào NAND với cùng tín hiệu tạo được NOT. Hai đẳng thức De Morgan giúp chuyển mạch giữa AND và OR có đảo.',
 'Chọn AND với AB = 10, tức A = 1, B = 0.|Tính 1 × 0 = 0. Đèn tắt. Với cùng đầu vào, OR và XOR đều cho 1.|Đổi sang NAND được 1 − 0 = 1. Kiểm tra De Morgan bằng max(0,1) = 1.',
 quiz('AB = 11. Cổng nào trong ba cổng này cho 0?','AND|XOR|OR',1,'Hai đầu vào bằng nhau nên XOR bằng 0.'),
 [num('ab','Hàng AB',2,0,3),opt('op','Cổng',...gates)],['op',3,'Đổi sang NAND rồi thử bốn hàng để đối chiếu với AND.'],
 ({ab,op})=>{
  const a=ab>>1,b=ab&1,t=evaluate(op%3,a,b),y=evaluate(op,a,b)
  return walk({a,b,t,y},['Hàng '+bits(ab,2)+' có A = '+a+', B = '+b+'.',gates[op%3]+' nhận '+a+' và '+b+', cho '+t+'.',op<3?'Giữ kết quả '+y+'.':'Sau NOT, 1 − '+t+' = '+y+'.'],k=>['A '+a,'B '+b,k<2?gates[op]:'Y = '+y])
 },
 ({tip,chip,bank,row,wire,flip,edit,go,ball},{op,ab},k,{y})=>{
  tip('Chạm bit A, B, tên cổng hoặc một hàng bên dưới để thử cả bảng.')
  bank(-1.9,ab,2,'ab',-1,i=>i?'A':'B',0,2.9,-3.92)
  wire([[-2.5,-1.7],[0,-1.7],[3.96,-1.7]],k>0)
  chip(0,-1.7,2.73,gates[op],k===2?'Y = '+y:'A, B',k===1?gold:blue,flip('op'))
  ball(3.9,.66,-1.72,.65,k===2&&y?gold:slate)
  row(.76,range(4).map(i=>bits(i,2)+' → '+evaluate(op,i>>1,i&1)),ab,i=>({name:'Chọn '+bits(i,2),click:()=>edit('ab',i)}))
 })

lab(439,'Rút gọn bằng bìa Karnaugh','K-map SOP minterm Boolean Karnaugh Gray code',
 'Vì sao hai ô ở hai mép bìa Karnaugh có thể ghép đôi? Hãy bỏ biến thay đổi trong một nhóm.',
 'Xếp cột BC theo mã Gray 00, 01, 11, 10.|Đánh dấu những tổ hợp làm F = 1.|Ghép nhóm 2 hoặc 4 ô, giữ các biến không đổi.',
 'F = Σ các minterm đã chọn|sắp BC theo 00, 01, 11, 10|gom hình chữ nhật có 2ᵐ ô|OR các tích còn lại',
 'XY + X¬Y = X\nMột nhóm 2ᵐ ô loại được m biến trong tích.',
 'Mỗi ô là một tổ hợp A, B, C. Các ô kề cạnh khác nhau đúng một bit. Hai cột ngoài cũng kề nhau vì mã 00 và 10 chỉ khác B. Các ô chéo không kề nhau.|Một nhóm hợp lệ có kích thước mỗi chiều là lũy thừa của 2, chỉ chứa ô 1 trong bài này. Có thể chồng nhóm nếu giúp giảm số biến. Cần phủ hết ô 1 và tránh phủ ô 0.',
 'Chọn F = Σm(0,2,4,6), tức 000, 010, 100, 110.|Ghép hai cột ngoài ở cả hai hàng được 4 ô. A và B thay đổi, C luôn bằng 0.|Còn F = ¬C. Với ABC = 010 thì ¬0 = 1. Thử thêm 011 được 0.',
 quiz('Bìa ba biến có một nhóm bốn ô. Tích còn bao nhiêu biến?','1|2|3',0,'Bốn ô cho phép bỏ log₂4 = 2 biến, còn 1.'),
 [num('abc','Mã ABC',2,0,7),opt('fn','Hàm','Mép','Giữa','Hai ô')],['fn',2,'Nhóm chỉ có hai ô. Xác định hai biến còn cố định.'],
 ({abc,fn})=>{
  const ones=[[0,2,4,6],[1,3,5,7],[6,7]][fn],reduced=['¬C','C','A ∧ B'][fn],y=+ones.includes(abc)
  return walk({ones,reduced,y},['Đánh dấu m('+ones.join(', ')+').','Hàng A = '+(abc>>2)+', cột BC = '+bits(abc,2)+'.','Nhóm '+ones.length+' ô loại '+Math.log2(ones.length)+' biến.','F = '+reduced+'. Với '+bits(abc,3)+', F = '+y+'.'],k=>['ABC '+bits(abc,3),'Ô 1 '+ones.length,k===3?'F = '+y:'Bảng 2 × 4'])
 },
 ({tip,tile,flip,edit,wire},{abc},k,{ones,reduced,y})=>{
  tip('Chạm một ô để thử tổ hợp. Chạm khối kết quả để đổi nhóm.')
  for(const j of range(8)){
   const i=(j&4)+[0,1,3,2][j%4],x=-4.24+(j%4)*2,z=(j>>2)*1.99-1.71
   tile(x,z,1.86,bits(i,3)+' · '+Number(ones.includes(i)),i===abc?gold:ones.includes(i)?mint:slate,
    {name:'Chọn ô '+bits(i,3),click:()=>edit('abc',i)},ones.includes(i)?.7:.32,1.5)
  }
  tile(4,-1.56,2.6,k>=2?reduced:'Hàm F',purple,flip('fn'))
  tile(4,.44,2.6,'F = '+y,mint,flip('fn'))
 })

lab(440,'Bộ chọn dữ liệu MUX','multiplexer bộ dồn kênh 4:1 select',
 'Bốn đường cùng đi đến một đầu ra. Hai bit chọn làm thế nào để chuyển đúng tín hiệu qua MUX?',
 'Đọc hai bit chọn s₁ và s₀.|Tính chỉ số nhị phân từ 0 đến 3.|Nối đầu vào mang chỉ số đó ra Y.',
 'i = 2 × s₁ + s₀|tách D₃, D₂, D₁, D₀ từ mẫu|Y = D[i]',
 'Y = D[2s₁+s₀]\nChọn 1 trong N ngõ cần ⌈log₂ N⌉ bit.',
 'MUX truyền một trong nhiều đầu vào đến một đầu ra. Các ngõ dữ liệu có thể là cả từ 32 bit nếu dùng 32 MUX một bit chung tín hiệu chọn.|Trong CPU, MUX có thể chọn toán hạng cho ALU giữa giá trị thanh ghi và hằng tức thời. Nếu số ngõ không phải lũy thừa của 2, phải định nghĩa hành vi cho mã chọn còn thừa.',
 'Mã chọn 10₂ cho i = 2 × 1 + 0 = 2.|Mẫu D₃…D₀ = 1101 nên D₂ = 1 và D₁ = 0.|Nối D₂ ra Y được 1. Đổi mã chọn sang 01 sẽ cho 0.',
 quiz('MUX tám ngõ cần ít nhất mấy bit chọn?','2|4|3',2,'2³ = 8 mã phân biệt.'),
 [num('sel','Ngõ chọn',2,0,3),num('data','Dữ liệu',13,0,15)],['sel',1,'Giữ 1101. Đổi từ ngõ 2 sang ngõ 1 để xem Y.'],
 ({sel,data})=>{
  const y=data>>sel&1
  return walk({y},[bits(sel,2)+'₂ chọn D'+sel+'.','D₃…D₀ = '+bits(data,4)+'.','Nối D'+sel+' = '+y+' ra Y.'],()=>['Chọn '+bits(sel,2),'Y = '+y])
 },
 ({tip,bank,wire,chip,flip,go},{sel,data},k,{y})=>{
  tip('Chạm một công tắc để sửa dữ liệu. Chạm MUX để đổi ngõ chọn.')
  bank(-1.87,data,4,'data',sel,i=>'D'+i,0,5.9,-2.21)
  for(const j of range(4)){
   const x=xx(3-j,4,5.9)-2.21
   wire([[x,-1.18],[x,.55],[2.31,.55],[2.31,-1.68]],j===sel)
  }
  chip(2.31,-1.65,2.36,'MUX',bits(sel,2),blue,flip('sel'))
  chip(4.7,.32,1.56,'Y',y,k===2?gold:mint,go(2))
  wire([[3,-1.68],[4.7,-1.68],[4.7,.32]],k===2)
 })

lab(441,'Giải mã địa chỉ 3 sang 8','decoder one hot enable chip select hàng RAM',
 'Địa chỉ ba bit phải kích hoạt đúng một hàng RAM. Điều gì xảy ra khi tín hiệu cho phép bị tắt?',
 'Đọc địa chỉ a và tín hiệu cho phép EN.|So sánh a với số hiệu từng hàng.|Bật đúng hàng khớp nếu EN = 1.',
 'đọc a và EN|với i từ 0 đến 7: Yᵢ = EN ∧ (a = i)|mẫu = EN × 2ᵃ',
 'Yᵢ = EN ∧ [a = i], ΣYᵢ = EN\nVí dụ Y₅ = EN ∧ A₂ ∧ ¬A₁ ∧ A₀',
 'Bộ giải mã n sang 2ⁿ chuyển chỉ số nhị phân thành mẫu tối đa một bit bật. Dùng quy ước mức cao là được chọn. Khi EN = 0, tất cả hàng tắt dù địa chỉ không đổi.|Mạch này chọn vị trí cần đọc hay ghi. Dữ liệu chứa ở vị trí đó là tín hiệu khác. Các bộ giải mã nhỏ có thể phân cấp bằng cách dùng ngõ ra cấp trên làm EN cho cấp dưới.',
 'a = 101₂ = 4 + 1 = 5 và EN = 1.|Y₅ = 1 ∧ 1 ∧ 1 ∧ 1 = 1. Các hàng khác có ít nhất một bit không khớp.|Đầu ra Y₇…Y₀ = 00100000₂ = 32. Chỉ có một hàng sáng.',
 quiz('a = 5, EN = 0. Bao nhiêu hàng sáng?','0|1|5',0,'Mỗi đầu ra đều AND với EN nên đều bằng 0.'),
 [num('a','Địa chỉ',5,0,7),opt('off','Cho phép','Bật','Tắt')],['off',1,'Tắt EN. Chỉ số địa chỉ có đổi theo hàng sáng không?'],
 ({a,off})=>{
  const en=1-off,y=en<<a
  return walk({en,y},['a = '+bits(a,3)+'₂, EN = '+en+'.','Hàng '+a+' có địa chỉ trùng khớp.',en?'Bật Y'+a+', mẫu '+bits(y,8)+'.':'EN = 0 nên tắt cả tám hàng.'],()=>['Địa chỉ '+a,'EN '+en,'Mẫu '+hex(y,2)])
 },
 ({tip,chip,row,wire,flip,edit},{a},k,{en,y})=>{
  tip('Chạm một hàng để chọn địa chỉ hoặc chạm EN để khóa đầu ra.')
  chip(-3.8,-1.78,2.41,'EN',en,en?mint:orange,flip('off'))
  chip(0,-1.78,3.21,'Giải mã',bits(a,3),gold,flip('a'))
  wire([[-3.8,-1.78],[0,-1.78]],!!en)
  for(const j of range(8))wire([[0,-1.1],[xx(j,8),.24]],k>0&&!!(y>>j&1))
  row(.75,range(8).map(j=>'Y'+j),k&&en?a:-1,j=>({name:'Chọn hàng '+j,click:()=>edit('a',j)}))
 })

function timingBoard(b,p,k,{samples,tracks,names}){
 b.tip('Chạm một cột thời gian để tới mẫu đó. Dấu tròn đánh dấu giá trị đang xét.')
 const width=8.3,edge=i=>-3.32+width*i/samples
 for(const [r,seq] of tracks.entries()){
  const z=-2.1+r*1.36
  b.label(-4.47,.52,z,names[r],.45,cream,undefined,1.61)
  const point=i=>z+(seq[i]?-.41:.41)
  for(const i of range(samples)){
   const a=edge(i),c=edge(i+1),col=i===k?gold:colors[r]
   const g=b.group((a+c)/2,.04,z,b.go(i))
   b.box(0,0,0,c-a-.035,.1,1.28,k===i?teal:ink,g)
   b.line([a,.23,point(i)],[c,.23,point(i)],.064,col)
   if(i&&seq[i-1]!==seq[i])b.line([a,.23,point(i-1)],[a,.23,point(i)],.064,col)
   if(i===k)b.ball((a+c)/2,.33,point(i),.135,gold)
  }
 }
}
lab(442,'Flip-flop D và cạnh đồng hồ','DFF edge triggered sequential waveform giữ trạng thái',
 'Tín hiệu D có thể đổi nhiều lần. Khi nào flip-flop thực sự chép D sang đầu ra Q?',
 'So sánh mức đồng hồ hiện tại với mẫu trước.|Chỉ lấy mẫu D ở cạnh lên 0 → 1.|Giữ Q ở các thời điểm còn lại.',
 'Q = 0|nếu CLK trước = 0 và CLK sau = 1|    Q = D|ngược lại giữ Q',
 'Q(t⁺) = D(t) tại cạnh lên\nNgoài cạnh lên, Q(t⁺) = Q(t)',
 'Khác với mạch tổ hợp, mạch tuần tự còn lưu trạng thái. Flip-flop D là một ô nhớ 1 bit. Nhiều ô dùng chung đồng hồ tạo thành thanh ghi nhiều bit.|Hàng trên là đồng hồ, hàng giữa là D, hàng dưới là Q. Mỗi cột ghi một mẫu thời gian, với D đã ổn định trước cạnh lấy mẫu. Mô hình bỏ qua độ trễ từ xung tới đầu ra. Vi phạm thời gian thiết lập hoặc giữ có thể làm kết quả thực tế không xác định.',
 'Đặt Q ban đầu bằng 0. D trong bốn mẫu đầu là 1, 1, 0, 0. CLK là 0, 1, 1, 0.|Tại mẫu 1 có cạnh lên, D = 1 nên Q chuyển thành 1. Mẫu 2, D về 0 nhưng CLK vẫn cao nên Q = 1.|Mẫu 3 chỉ có cạnh xuống. Tới cạnh lên tiếp ở mẫu 4, D = 0 mới làm Q = 0.',
 quiz('D đổi khi CLK vẫn ở mức 1. Q của flip-flop cạnh lên ra sao?','Đổi ngay|Giữ giá trị|Luôn về 0',1,'Phải có cạnh chuyển 0 → 1 mới lấy mẫu D.'),
 [opt('wave','Dạng D','Đầu cao','Đảo D','Đổi muộn')],['wave',2,'D đã thay đổi sau cạnh đầu. Tìm cạnh đầu tiên nhìn thấy giá trị mới.'],
 ({wave})=>{
  const clk=[0,1,1,0,1,1,0,1,1,0],data=['1100001110','0011110001','0011111000'][wave].split('').map(Number),q=[]
  for(const i of range(clk.length))q[i]=clk[i]&&!clk[i-1]?data[i]:q[i-1]||0
  return clk.map((c,i)=>{
   const up=c===1&&clk[i-1]===0
   return frame(!i?0:up?2:3,'Mẫu '+i+(up?' có cạnh lên. Chép D = '+data[i]+' sang Q.':' chưa có cạnh lên mới. Q giữ ở '+q[i]+'.'),
    {samples:clk.length,tracks:[clk,data,q],names:['CLK','D','Q'],q:q[i],up},'CLK '+c,'D '+data[i],'Q '+q[i])
  })
 },timingBoard)

lab(443,'Thanh ghi dịch và bộ đếm','counter shift register serial parallel modulo synchronous',
 'Bốn flip-flop chung đồng hồ có thể đếm xung hoặc thu từng bit nối tiếp. Khác biệt nằm ở đường nối nào?',
 'Khởi tạo Q bằng 0 và chọn chế độ.|Tính giá trị mới từ Q cũ trước cạnh lên.|Chốt đồng thời bốn bit và bỏ phần vượt 4 bit.',
 'Q = 0|mỗi cạnh lên nhận b|    đếm: Q = (Q + 1) mod 16|    dịch: Q = (2Q + b) mod 16',
 'Đếm Qₜ = t mod 16\nDịch trái Qₜ₊₁ = (2Qₜ + bₜ) mod 16',
 'Trạng thái kế được tính từ các bit cũ rồi chốt cùng cạnh đồng hồ. Trong bộ đếm đồng bộ, mạch cộng tạo trạng thái kế. Khi dịch trái, mỗi bit nhận giá trị từ hàng xóm bên phải.|Sau bốn xung dịch, chỉ bốn bit vào gần nhất còn được giữ. Thứ tự đưa bit vào quyết định cách đọc từ cuối. Phép lấy dư mô tả việc chỉ nối bốn bit thấp vào flip-flop.',
 'Chuỗi nối tiếp lặp 1011, nhập bit bên trái trước. Từ Q = 0, hai xung đầu cho 1 rồi 2.|Hai xung sau đưa vào 1, 1. Q trở thành 5 rồi 11, tức 1011₂.|Xung 5 đưa vào 1, tính (2 × 11 + 1) mod 16 = 7, tức 0111₂.',
 quiz('Bộ đếm 4 bit đang ở 15. Sau một xung tăng là bao nhiêu?','16|1|0',2,'16 mod 16 = 0.'),
 [num('n','Số xung',5,1,18),opt('count','Chế độ','Dịch','Đếm')],['n',16,'Chọn thêm chế độ Đếm rồi tìm lúc bộ đếm quay về 0.'],
 ({n,count})=>{
  let q=0
  return range(n+1).map(i=>{
   const before=q,b=[1,0,1,1][(i-1)%4]??0,t=count?q+1:q*2+b
   if(i)q=t%16
   return frame(!i?0:count?2:3,!i?'Bốn flip-flop đều ở mức 0.':(count?before+' + 1':'2 × '+before+' + '+b)+' = '+t+'. Giữ bốn bit thấp được '+q+'.',{before,b,q},'Xung '+i,'Q '+bits(q,4),'Số '+q)
  })
 },
 ({tip,bank,tile,flip,go,wire},{count},k,{before,b,q})=>{
  tip('Chạm từng bit để đổi giữa dịch và đếm. Chạm kết quả để thêm một bước.')
  bank(-1.84,q,4,()=>flip('count'),-1,i=>'Q'+i)
  for(const j of range(4))wire([[xx(j,4),-.94],[xx(j,4),.55],[0,.55]],!!(q>>3-j&1))
  tile(-3.78,.65,3,'Cũ '+bits(before,4),blue,go(k-1))
  tile(0,.65,3,count?'Tăng 1':'Vào '+b,mint,flip('count'))
  tile(3.78,.65,3,'Mới '+bits(q,4),gold,go(k+1))
 })

lab(444,'Máy trạng thái nhận chuỗi 101','finite state machine FSM Mealy phát hiện chuỗi chồng lấn',
 'Chuỗi 10101 chứa hai lần 101 dùng chung một bit. Mạch phải nhớ gì sau khi nhận ra lần đầu?',
 'Dùng trạng thái 0, 1, 2 tương ứng chưa khớp, có 1, có 10.|Đọc từng bit và cập nhật tiền tố dài nhất còn khớp.|Gặp 101 thì phát xung và giữ lại hậu tố 1.',
 's = 0, đếm = 0|đọc bit b|nếu s = 2 và b = 1: đếm += 1|s = bảng[s][b]',
 's′ = T[s,b], T = [[0,1],[2,1],[0,1]]\ny = [s = 2] ∧ b',
 'Máy Mealy sinh đầu ra theo cả trạng thái đang giữ và bit hiện tại. Ba trạng thái cần ít nhất ⌈log₂3⌉ = 2 flip-flop. Đầu ra 1 đánh dấu lúc vừa đọc xong mẫu.|Mỗi trạng thái nhớ hậu tố dài nhất của dữ liệu đã đọc đồng thời là tiền tố đúng của 101. Sau khi khớp, quay về trạng thái 1 để cho phép hai lần xuất hiện chia sẻ một bit.',
 'Đọc 1, 0 từ trạng thái 0. Mạch đi qua 1 rồi 2, chưa phát xung.|Đọc 1 tiếp theo tạo 101. Đếm thành 1 và chuyển về trạng thái 1.|Hai bit 0, 1 còn lại đưa mạch qua 2 rồi 1 và phát xung thứ hai.',
 quiz('Đọc hết 10101, số lần nhận ra 101 là bao nhiêu?','2|1|3',0,'Hai đoạn bắt đầu ở vị trí 1 và 3 nếu đánh số từ 1.'),
 [opt('seq','Dãy bit','10101','11101','00100','101101')],['seq',1,'Hai bit 1 liên tiếp có buộc mạch quay về trạng thái 0 không?'],
 ({seq})=>{
  const data=['10101','11101','00100','101101'][seq].split('').map(Number)
  let s=0,count=0
  return [frame(0,'Chưa đọc bit nào. Bắt đầu ở S0.',{s,count,data},'S0','Khớp 0'),...data.map(b=>{
   const old=s,hit=s===2&&b===1
   if(hit)count++
   s=[[0,1],[2,1],[0,1]][s][b]
   return frame(hit?2:3,'S'+old+' đọc '+b+' → S'+s+'. '+(hit?'Nhận đủ 101, giữ bit 1 cuối.':'Chưa hoàn tất mẫu.'),{s,count,data,hit},'S'+s,'Khớp '+count)
  })]
 },
 ({tip,row,wire,pulse,chip,go},p,k,{s,data,hit})=>{
  tip('Chạm một bit để đi đến lúc vừa đọc bit đó. Quả cầu chỉ trạng thái đang giữ.')
  row(-1.93,data,k-1)
  for(const i of range(3))chip(xx(i,3),.41,2.65,'S'+i,['Rỗng','1','10'][i],s===i?hit?gold:mint:slate,go(k+1),.45)
  pulse(xx(s,3),-.56,'',gold,.6)
 })

lab(445,'Thời gian thiết lập và giữ','setup hold slack clock skew path propagation frequency',
 'Tăng tần số đến mức nào thì dữ liệu từ một flip-flop không còn tới kịp flip-flop kế tiếp?',
 'Cộng trễ phát, trễ logic lớn nhất và thời gian thiết lập.|So với chu kỳ để tìm thời gian dư.|Kiểm tra đường ngắn nhất cho điều kiện giữ.',
 'Tmin = tCQ_max + tlogic_max + tsetup|dư = T − Tmin|giữ = tCQ_min + tlogic_min − thold|đạt nếu cả hai không âm',
 'T ≥ tCQ,max + tlogic,max + tsetup\n tCQ,min + tlogic,min ≥ thold, fmax = 1/Tmin',
 'Đầu vào D phải ổn định trước cạnh chốt một khoảng setup và tiếp tục ổn định sau cạnh đó trong khoảng hold. Mô hình giả sử hai đồng hồ đến cùng lúc, bỏ qua độ lệch và dao động cạnh.|Dùng ns. Trễ phát lớn nhất 1, setup 1. Đường nhanh nhất có tổng trễ phát và logic 1, còn hold bằng 0,8. Tăng chu kỳ giúp sửa vi phạm setup. Vi phạm hold cần xử lý đường quá nhanh hoặc phân phối đồng hồ.',
 'Trễ logic lớn nhất 6 ns. Tmin = 1 + 6 + 1 = 8 ns.|Với T = 10 ns, dư 2 ns. Tần số tối đa theo setup là 1000/8 = 125 MHz.|Dư hold bằng 1 − 0,8 = 0,2 ns. Cả hai phép kiểm tra đều đạt.',
 quiz('Giảm chu kỳ xuống 7 ns, Tmin = 8 ns. Dư setup là bao nhiêu?','1 ns|−1 ns|8 ns',1,'Dư = 7 − 8 = −1 ns. Dữ liệu đến muộn.'),
 [num('delay','Logic ns',6,2,10),num('period','T ns',10,4,14)],['period',7,'Dịch cạnh chốt về sớm 3 ns. Quan sát phần thiếu của đường dữ liệu.'],
 ({delay,period})=>{
  const min=2+delay,slack=period-min,f=1000/min
  return walk({min,slack,f},['Tối thiểu 1 + '+delay+' + 1 = '+min+' ns.','Dư setup = '+period+' − '+min+' = '+slack+' ns.','Đường nhanh nhất còn dư hold 1 − 0,8 = 0,2 ns.',slack<0?'Vi phạm setup. Tăng chu kỳ ít nhất '+-slack+' ns.':'Đạt cả hai điều kiện thời gian.'],()=>['Dư '+slack+' ns','f tối đa '+fmt(f,1)+' MHz'])
 },
 ({tip,box,group,label,edit,tile,go,cycle},{delay,period},k,{slack,min})=>{
  tip('Kéo cọc đồng hồ sang trái hoặc phải để chỉnh chu kỳ T.')
  let x=-5
  for(const [i,w] of [1,delay,1].entries()){
   box(x+w*.35,.39,-1.51,w*.69,.78,1.57,colors[i])
   label(x+w*.35,.97,-1.5,w,.43,cream)
   x+=w*.7
  }
  const g=group(-5+period*.7,0,-1.55,{name:'Đổi chu kỳ',click:cycle('period'),drop:x=>edit('period',(x+5)/.7)})
  box(0,.97,0,.12,1.94,1.83,slack<0?red:gold,g)
  label(0,2,0,'T '+period,.43,gold,g)
  tile(-2.7,.6,4.6,'Cần '+min+' ns',blue,go(0))
  tile(2.7,.6,4.6,'Dư '+slack+' ns',slack<0?orange:mint,go(3))
 })

function adder({a,b},look){
 const p=a^b,g=a&b,carry=[0],parts=[],out=[]
 let sum=0
 // C0 = 0. Expand the chain of propagate terms independently for each carry.
 for(const i of range(4)){
  const ai=a>>i&1,bi=b>>i&1,cin=carry[i],t=ai+bi+cin
  let c=0
  if(look){
   for(let j=i;j>=0;j--){
    let term=g>>j&1
    for(let r=j+1;r<=i;r++)term&=p>>r&1
    c|=term
   }
  }else c=t>>1
  carry.push(c)
  parts.push({ai,bi,cin,t,c})
 }
 const push=(line,msg,i)=>out.push(frame(line,msg,{i,sum,p,g,carry,parts},'A '+bits(a,4),'B '+bits(b,4),'Tổng '+sum))
 push(0,look?'Tính song song P = '+bits(p,4)+' và G = '+bits(g,4)+'.':'Bắt đầu ở cột 0 với bit nhớ vào bằng 0.',-1)
 if(look)push(1,'Khai triển các tích phát và truyền cho C₁…C₄ = '+carry.slice(1).join(', ')+'.',-1)
 for(const [i,{ai,bi,cin,t,c}] of parts.entries()){
  sum|=(t&1)<<i
  push(look?2:1,'Cột '+i+'. '+ai+' + '+bi+' + '+cin+' = '+t+'. Ghi '+(t&1)+', chuyển '+c+' sang trái.',i)
 }
 sum+=carry[4]*16
 push(look?3:2,'Ghép bit nhớ cuối với bốn bit tổng được '+bits(sum,5)+'₂ = '+sum+'.',4)
 return out
}
function adderBoard(look){
 return (b,{a},k,{i,parts,carry,p,g,sum})=>{
  b.tip('Chạm khối cộng để xem cột đó. Kéo khối lên hoặc xuống để bật hoặc tắt bit B.')
  for(const j of range(4)){
   const x=xx(3-j,4),v=parts[j],done=look?k>=2+j:k>j
   const change={...b.go(j+(look?2:1)),name:'Cột '+j,drop:(_,y,z)=>b.edit('b',parts.reduce((u,r,h)=>u|((h===j?+(z< -1.64):r.bi)<<h),0))}
   const top=look?'P'+(p>>j&1)+' G'+(g>>j&1):v.ai+' + '+v.bi
   b.chip(x,-1.64,2.18,top,(done||look&&k>0?'C'+j+' = '+v.cin:'C'+j),i===j?gold:done?mint:blue,change)
   b.wire([[x,-.97],[x,.37]],done)
   b.tile(x,.63,1.83,done?'S'+j+' = '+(v.t&1):'S'+j,i===j?gold:done?mint:slate,change)
   if(j<3)b.wire([[x-1,-1.64],[x-1.65,-1.64]],done&&v.c===1)
  }
  if(i===4)b.label(-5.12,.78,.53,carry[4],.44,gold)
 }
}
const pair4=(a,b)=>[num('a','A',a,0,15),num('b','B',b,0,15)]
lab(446,'Bộ cộng đầy đủ và bit nhớ','full adder half adder ripple carry cộng nhị phân',
 'Đặt 7 và 5 lên một bộ cộng 4 bit. Khi một cột có tới ba số 1, nó gửi gì sang cột bên trái?',
 'Nhập hai bit Aᵢ, Bᵢ và bit nhớ Cᵢ.|Ghi bit thấp của tổng, chuyển bit cao sang cột kế.|Ghép C₄ và bốn bit tổng.',
 'C₀ = 0, tổng = 0|từng cột: (Cᵢ₊₁, Sᵢ) = Aᵢ + Bᵢ + Cᵢ|kết quả = 16 × C₄ + S',
 'Sᵢ = Aᵢ ⊕ Bᵢ ⊕ Cᵢ\nCᵢ₊₁ = (Aᵢ ∧ Bᵢ) ∨ ((Aᵢ ⊕ Bᵢ) ∧ Cᵢ)',
 'Bộ cộng bán phần nhận hai bit. Bộ cộng đầy đủ nhận thêm bit nhớ vào. Khi tổng là 2 hoặc 3, cần gửi một đơn vị có trọng số gấp đôi sang cột trên.|Ghép các bộ cộng đầy đủ nối tiếp cho mạch lan truyền nhớ. Trong trường hợp xấu nhất, bit nhớ phải đi qua cả n cột nên trễ tăng tuyến tính theo độ rộng. Ở đây hai toán hạng không dấu và ta giữ đủ 5 bit kết quả.',
 'Viết 7 = 0111 và 5 = 0101. Cột 0 có 1 + 1 = 2, ghi 0 nhớ 1.|Cột 1 được 1 + 0 + 1 = 2. Cột 2 được 1 + 1 + 1 = 3, ghi 1 nhớ 1.|Cột 3 được 0 + 0 + 1 = 1. Ghép 01100₂ = 12.',
 quiz('Một cột tính 1 + 1 + 1. Bit tổng và bit nhớ là gì?','0 và 1|1 và 1|1 và 0',1,'Ba viết ở hệ hai là 11. Một đơn vị ở cột này và một ở cột kế.'),
 pair4(7,5),['a',15,'Đặt A = 15. Vì sao phải giữ bit thứ năm để đọc đúng tổng?'],p=>adder(p,false),adderBoard(false))

lab(447,'Tính trước bit nhớ','carry lookahead CLA generate propagate P G',
 'Có thể biết bit nhớ ở cột cao mà chưa cần chờ tổng ở từng cột thấp không?',
 'Tạo bit phát G và bit truyền P tại mỗi cột.|Thế công thức nhớ để tính trực tiếp từ P và G.|Dùng XOR ghép P với bit nhớ vào.',
 'P = A xor B, G = A and B|tính C₁…C₄ từ các tích P và G|Sᵢ = Pᵢ xor Cᵢ|ghép C₄ với S',
 'Cᵢ₊₁ = Gᵢ ∨ (Pᵢ ∧ Cᵢ)\nC₂ = G₁ ∨ P₁G₀ ∨ P₁P₀C₀',
 'Cột có hai bit 1 tự phát nhớ. Cột có đúng một bit 1 truyền nhớ từ cột thấp. Nhờ khai triển, mạch có thể dựa trên các tín hiệu này để tính nhiều bit nhớ cùng lúc.|Ở đây C₀ = 0. Các bước sau lần tính nhớ tách từng bit tổng để dễ đọc. Phần cứng có thể làm đồng thời. Khi tăng độ rộng, các cổng quá nhiều đầu vào trở nên tốn kém. Bộ cộng thực tế thường chia nhóm hoặc dùng cây tiền tố.',
 'A = 0111, B = 0001. P = 0110 và G = 0001.|G₀ phát nhớ. P₁ và P₂ truyền nó. C₁, C₂, C₃, C₄ lần lượt là 1, 1, 1, 0.|P xor 1110 = 1000. Thêm C₄ = 0 được 8.',
 quiz('Aᵢ = 1 và Bᵢ = 0. Cột này làm gì với nhớ vào?','Truyền nguyên|Luôn tạo 1|Luôn xóa',0,'P = 1 và G = 0 nên nhớ ra bằng nhớ vào.'),
 pair4(7,1),['b',7,'Theo dõi các cột tự phát nhớ khi cả hai đầu vào giống nhau.'],p=>adder(p,true),adderBoard(true))

lab(448,'ALU cộng, trừ và logic','arithmetic logic unit subtract invert B AND OR XOR ALU control',
 'Một mạch cộng có thể trừ mà không cần thêm bộ trừ riêng. Bí quyết nằm ở hai tín hiệu điều khiển.',
 'Chọn phép tính bằng mã điều khiển.|Với SUB, đảo 4 bit B và đặt nhớ vào 1.|Chọn kết quả số học hoặc logic, giữ 4 bit thấp.',
 'đọc mã điều khiển|T = A + (¬B nếu trừ, nếu không B) + SUB|chọn T, AND, OR hoặc XOR|Y = kết quả mod 16',
 'A − B ≡ A + (15 − B) + 1 (mod 16)\nZ = [Y = 0]',
 'ALU cho phép nhiều đường tính dùng chung cổng vào. Bộ chọn cuối quyết định kết quả nào đi tiếp. Tín hiệu zero Z có thể dùng để kiểm tra hai toán hạng có bằng nhau sau phép trừ.|Trên 4 bit, ¬B bằng 15 − B. Bit nhớ ra của phép trừ bằng 1 khi phép trừ không dấu không cần mượn. Mẫu đầu ra chỉ giữ phần dư. Luôn nêu cách diễn giải có dấu hay không dấu.',
 'Chọn SUB với A = 5 và B = 3. Đảo 0011 thành 1100 = 12.|Cộng 5 + 12 + 1 = 18 = 10010₂.|Giữ 0010 = 2. Nhớ ra 1 nghĩa là không mượn. Z = 0.',
 quiz('Để tính A − B bằng mạch cộng, cần cộng vào A giá trị nào?','B + 1|¬B|¬B + 1',2,'Đảo bit rồi cộng 1 tạo mã đối trong số học modulo.'),
 [opt('op','Phép','SUB','ADD','AND','OR','XOR'),...pair4(5,3)],['op',4,'So sánh kết quả của XOR với SUB khi A và B khác nhau.'],
 ({a,b,op})=>{
  const sub=+(op===0),rhs=sub?15-b:b,t=a+rhs+sub,y=[t,t,a&b,a|b,a^b][op]&15,name=['SUB','ADD','AND','OR','XOR'][op]
  return walk({rhs,t,y,name,sub},['Bộ điều khiển chọn '+name+'.','Đường cộng tính '+a+' + '+rhs+' + '+sub+' = '+t+'.','Bộ chọn lấy '+(op<2?'đường cộng.':'kết quả logic '+name+'.'),'Giữ '+bits(y,4)+'₂. Cờ Z = '+Number(!y)+'.'],k=>['A '+a,'B '+b,k>=2?'Y '+y:name])
 },
 (b,{a,b:v},k,{rhs,sub,y,name})=>{
  b.tip('Chạm A hoặc B để tăng toán hạng. Chạm ALU để đổi phép tính.')
  rack(b,[['A',bits(a,4)],['ALU',name],['B',bits(v,4)]],k,[b.flip('a'),b.flip('op'),b.flip('b')])
  b.wire([[0,-1.2],[0,.55]])
  b.tile(-3.7,.62,3,'B′ '+bits(rhs,4),mint,b.go(1))
  b.tile(0,.62,3,'Y '+(k>=2?bits(y,4):'…'),gold,b.go(3))
  b.tile(3.7,.62,3,'C₀ = '+sub,blue,b.go(1))
 })

function arithmeticSteps(b,p,k,{history,fields,answer}){
 b.tip('Chạm một lượt để xem các thanh ghi ngay sau lượt đó. Chạm B để tăng giá trị.')
 rack(b,fields,k-1,[b.go(0),b.flip('b'),b.go(4)])
 b.row(.52,history.map((s,i)=>i+1+' · '+(i<k?s:'…')),k-1,i=>b.go(i+1),i=>i<k?mint:slate)
}
lab(449,'Nhân bằng dịch và cộng','binary shift add multiplication partial products nhân không dấu',
 'CPU đơn giản có thể nhân hai số 4 bit chỉ với mạch cộng và thanh ghi dịch. Khi nào cần cộng?',
 'Xét từng bit của số nhân B từ phải qua trái.|Nếu bit i bằng 1, cộng A dịch trái i vị trí.|Lặp đủ bốn lần rồi đọc tích 8 bit.',
 'P = 0|với i từ 0 đến 3|    nếu Bᵢ = 1: P += A << i|    nếu Bᵢ = 0: giữ P',
 'A × B = Σ Bᵢ × A × 2ⁱ\nPₖ = A × (B mod 2ᵏ)',
 'Phân tích B thành tổng các lũy thừa của 2. Mỗi bit 1 đóng góp một tích riêng. Sau k lượt đã xử lý đúng k bit thấp của B. Đó là cách tự kiểm tra giá trị P ở các bước giữa.|Hai số nguyên không dấu n bit cần tối đa 2n bit cho tích. Bài dùng bộ nhân tuần tự mất bốn lượt, kể cả lượt bỏ qua. Phép nhân bù hai cần xử lý riêng trọng số âm của bit dấu.',
 'A = 9, B = 6 = 0110₂. Bit 0 bằng 0 nên P = 0.|Bit 1 và 2 cùng bật. Cộng 9 × 2 = 18 rồi cộng 9 × 4 = 36, P = 54.|Bit 3 tắt. Kết quả 00110110₂ = 54, vừa trong 8 bit.',
 quiz('B = 8 = 1000₂. Có mấy lượt thực sự cộng vào P?','4|1|3',1,'B chỉ có một bit 1 tại vị trí 3.'),
 pair4(9,6),['b',15,'Bật cả bốn bit số nhân và đếm số phép cộng.'],
 ({a,b})=>{
  let product=0
  const history=range(4).map(i=>product+=(b>>i&1)?a<<i:0)
  return range(5).map(k=>{
   const i=k-1,on=k&&(b>>i&1),answer=history[i]||0
   return frame(!k?0:on?2:3,!k?'Đặt P = 0. Bắt đầu từ bit phải nhất của '+bits(b,4)+'.':'B'+i+' = '+on+'. '+(on?'Cộng '+a+' × '+2**i+' = '+(a<<i)+'.':'Bỏ qua.')+' P = '+answer+'.',
    {answer,history,fields:[['A dịch',a<<Math.max(0,i)],['B',bits(b,4)],['Tích P',answer]]},'Lượt '+k+'/4','P '+bits(answer,8),'Tích '+answer)
  })
 },arithmeticSteps)

lab(450,'Chia nhị phân có phục hồi','restoring division quotient remainder dịch trừ',
 'Khi chia 13 cho 3 bằng mạch dịch và trừ, làm sao biết bit thương kế tiếp là 0 hay 1?',
 'Hạ từng bit của A từ trái qua phải vào số dư R.|Trừ thử B. Nếu âm, phục hồi R và ghi 0.|Nếu đủ trừ, giữ hiệu và ghi 1 vào thương Q.',
 'Q = R = 0|hạ bit: T = 2R + bit|nếu T ≥ B: R = T − B, Q = 2Q + 1|nếu T < B: R = T, Q = 2Q',
 'A = BQ + R với 0 ≤ R < B, B > 0\nSau mỗi lượt, tiền tố đã đọc = BQ + R',
 'Phép chia dài ở hệ hai thử được đúng một bit thương mỗi vòng. Do R trước đó nhỏ hơn B, sau khi hạ một bit, T nhỏ hơn 2B. Chỉ cần tối đa một lần trừ thành công.|Phần cứng có thể phục hồi bằng cách cộng B trở lại sau một hiệu âm, hoặc chọn lại T. Số chia bằng 0 được loại khỏi mô hình toán học này. Lệnh DIV của phần mở rộng M có quy tắc kiến trúc riêng.',
 '13 = 1101₂. Hạ 1 được 1, chưa đủ trừ. Hạ tiếp 1 được 3, trừ 3 còn 0. Hai bit thương đầu là 01.|Hạ 0 rồi 1, cả hai đều nhỏ hơn 3, ghi thêm 00. Dư cuối bằng 1.|Q = 0100₂ = 4. Kiểm tra 3 × 4 + 1 = 13 và 1 < 3.',
 quiz('Với B = 3, R = 2 hợp lệ. Hạ bit 1 xong, R mới là bao nhiêu?','1|2|5',1,'T = 2 × 2 + 1 = 5. Trừ 3 còn 2 và phát bit thương 1.'),
 [num('a','A',13,0,15),num('b','B',3,1,15)],['b',14,'Khi số chia lớn hơn số bị chia, các bit của Q như thế nào?'],
 ({a,b})=>{
  let q=0,r=0
  const runs=range(4).map(j=>{
   const bit=a>>(3-j)&1,t=r*2+bit,take=t>=b
   q=2*q+Number(take);r=take?t-b:t
   return {bit,t,take,q,r}
  })
  const history=runs.map(x=>'R '+x.r)
  return [{q:0,r:0},...runs].map(({bit,t,take,q,r},k)=>frame(!k?0:take?2:3,!k?'Đọc '+bits(a,4)+' từ trái qua phải. Đặt Q và R bằng 0.':'Hạ '+bit+' được '+t+'. '+t+' − '+b+' = '+(t-b)+(take?'. Giữ hiệu, ghi 1.':'. Phục hồi '+t+', ghi 0.'),
   {q,r,history,fields:[['Thương',bits(q,4)],['B',b],['Dư',r]]},'Lượt '+k+'/4','Q '+q,'R '+r))
 },arithmeticSteps)

lab(515,'Nhân số có dấu bằng Booth','Booth radix 2 signed multiplier arithmetic shift register',
 'Nhân hai số bù hai cần xử lý bit dấu. Booth dùng hai bit liền nhau để quyết định cộng, trừ hay chỉ dịch.',
 'Ghép A, số nhân Q và bit trước q, ban đầu A = q = 0.|Cặp Q₀q bằng 01 thì cộng M, bằng 10 thì trừ M.|Dịch phải số học cả cụm, lặp 4 lần rồi bỏ q.',
 'A = 0, q = 0|nếu Q₀q = 01: A += M|nếu Q₀q = 10: A -= M|dịch phải số học (A, Q, q)|đọc tám bit thấp của (A, Q)',
 'A′ = A + (q − Q₀) × M\nP = signed₈((A × 16 + Q) mod 256) sau 4 lượt.',
 'Một dải bit 1 liên tiếp có thể biểu diễn bằng hiệu hai lũy thừa của 2. Hai ranh giới của dải quyết định trừ và cộng. Khi hai bit bằng nhau chỉ cần dịch. Dịch số học giữ dấu của phần trên.|Hai toán hạng có dấu 4 bit nằm trong [−8,7]. A dùng thêm một bit để giữ được +8 khi trừ −8. Sau bốn lượt, bỏ bit phụ và q để lấy tích 8 bit. Không dịch A và Q độc lập vì bit thấp của A phải sang đầu Q.',
 'M = −3, Q = 0101. Lượt 1 gặp 10, A = 0 − (−3) = 3. Sau dịch, A = 1, Q = 1010, q = 1.|Lượt 2 gặp 01, cộng −3 rồi dịch được A = −1, Q = 0101. Lượt 3 gặp 10, trừ −3 rồi dịch được A = 1, Q = 0010.|Lượt 4 gặp 01, cộng rồi dịch được A = −1, Q = 0001. Tích 11110001₂ = 241 − 256 = −15.',
 quiz('Cặp Q₀q bằng 10 yêu cầu thao tác nào trước khi dịch?','Trừ M|Cộng M|Đảo cả Q',0,'q − Q₀ = 0 − 1 = −1 nên cộng với −M.'),
 [num('m','M',-3,-8,7),num('q0','Q',5,-8,7)],['m',-8,'Đặt M ở biên −8. Lúc nào A cần thêm bit để chứa +8?'],
 ({m,q0})=>{
  let a=0,q=q0&15,prev=0
  const out=[]
  const add=(line,msg,round)=>out.push(frame(line,msg,{a,q,prev,round,product:sign((a<<4)|q,8)},'A '+bits(a,5),'Q '+bits(q,4),'q '+prev))
  add(0,'Khởi tạo A bằng 0. Q giữ '+bits(q,4)+'₂.',0)
  for(let i=1;i<=4;i++){
   const pair=(q&1)*2+prev,d=prev-(q&1)
   a+=d*m
   if(d)add(d>0?1:2,'Lượt '+i+', cặp '+bits(pair,2)+(d>0?' cộng':' trừ')+' M, được A = '+a+'.',i)
   prev=q&1;q=(q>>1)|((a&1)<<3);a>>=1
   add(3,'Lượt '+i+', cặp '+bits(pair,2)+'. Dịch cả cụm, A = '+a+', Q = '+bits(q,4)+', q = '+prev+'.',i)
  }
  add(4,'Bỏ q và bit phụ. Tích '+bits((a<<4)|q,8)+'₂ = '+sign((a<<4)|q,8)+'.',4)
  return out
 },
 (b,p,k,{a,q,prev,round,product})=>{
  b.tip('Chạm Q để đổi số nhân. Chạm lượt bên dưới để tới ngay sau khi dịch.')
  rack(b,[['A',bits(a,5)],['Q',bits(q,4)],['q',prev]],-1,[b.go(0),b.flip('q0'),b.go(k+1)])
  b.row(.61,[1,2,3,4,round===4?'P '+product:'Tích'],round-1,i=>({name:'Lượt '+(i+1),click:()=>b.jump(i===4?frames.length-1:frames.findIndex(f=>f.state.round===i+1&&f.line===3))}))
 })

lab(516,'Cổng CMOS ở mức transistor','PMOS NMOS transistor switch CMOS NAND NOR pull up pull down',
 'Từ hai loại công tắc dẫn điện trái ngược, làm sao ghép thành cổng NAND và NOR?',
 'Đọc A và B. PMOS dẫn ở 0, NMOS dẫn ở 1.|Xét mạng kéo lên nguồn và mạng kéo xuống đất.|Mạng dẫn hoàn chỉnh xác định đầu ra Y.',
 'pA = ¬A, pB = ¬B, nA = A, nB = B|NAND: trên song song, dưới nối tiếp|NOR: trên nối tiếp, dưới song song|Y = 1 nếu có đường lên nguồn',
 'Y_NAND = ¬(A ∧ B) = ¬A ∨ ¬B\nY_NOR = ¬(A ∨ B) = ¬A ∧ ¬B',
 'Trong mô hình công tắc lý tưởng, nối tiếp đòi hỏi cả hai transistor dẫn và song song chỉ cần một nhánh dẫn. VDD là nguồn ứng với mức 1, GND là mốc điện áp ứng với mức 0.|Hai mạng CMOS tĩnh bổ sung nhau. Ở trạng thái ổn định luôn chỉ một mạng có đường dẫn hoàn chỉnh. Khối xanh lá biểu diễn transistor đang dẫn, khối tối là ngắt. Mô hình bỏ qua dòng rò và thời gian chuyển mạch.',
 'NAND với A = 1 và B = 0. PMOS A ngắt, PMOS B dẫn. Nhánh song song phía trên thông.|NMOS A dẫn, NMOS B ngắt nên chuỗi phía dưới bị hở. Y được kéo lên 1.|Đổi sang NOR. PMOS nối tiếp bị hở, NMOS song song dẫn qua A. Y = 0.',
 quiz('Khi A = B = 1, mạng NMOS nối tiếp của NAND có dẫn không?','Không|Có|Cần biết VDD',1,'Cả hai NMOS đều nhận 1 nên cùng dẫn, kéo Y xuống 0.'),
 [num('ab','Hàng AB',2,0,3),opt('nor','Cổng','NAND','NOR')],['nor',1,'Giữ nguyên hai đầu vào và đổi cấu trúc mắc nối tiếp, song song.'],
 ({ab,nor})=>{
  const a=ab>>1,b=ab&1,up=nor?!(a||b):!(a&&b),down=nor?!!(a||b):!!(a&&b)
  const y=Number(up)
  return walk({a,b,up,down,y},['A = '+a+', B = '+b+'. PMOS dẫn khi đầu vào bằng 0.','Mạng PMOS '+(nor?'nối tiếp':'song song')+(up?' có đường thông.':' bị hở.'),'Mạng NMOS '+(nor?'song song':'nối tiếp')+(down?' có đường thông.':' bị hở.'),'Nối Y với '+(up?'VDD':'GND')+', đầu ra '+y+'.'],()=>['A '+a,'B '+b,'Y '+y])
 },
 (b,{ab,nor},k,{a,b:v,up,down,y})=>{
  b.tip('Chạm transistor A hoặc B để đổi tín hiệu vào. Chạm Y để đổi cổng.')
  for(const r of [0,1]){
   const parallel=r===nor,z=r?.25:-1.9,on=r?down:up
   b.tile(-4.56,z,1.51,r?'GND':'VDD',on?gold:steel,b.go(1+r))
   for(const j of [0,1]){
    const x=parallel?-.57:-2.26+j*3.37,t=parallel?z+(j-.5)*.96:z,closed=[a,v][j]===r
    const action={name:'Đảo chân '+'AB'[j],click:()=>b.edit('ab',ab^(2>>j))}
    b.tile(x,t,1.75,(r?'n':'p')+'AB'[j],closed?mint:slate,action,.31,.81)
    if(parallel){
     b.wire([[-3.82,z],[-3.53,t],[x,t],[2.24,t],[2.64,-.83]],closed)
    }else if(!j){
     b.wire([[-3.82,z],[x,t],[-.57,t]],closed)
    }else b.wire([[-.57,t],[x,t],[2.24,t],[2.64,-.83]],on)
   }
  }
  b.wire([[2.64,-.83],[3.6,-.83]])
  b.chip(4.25,-.83,2.2,nor?'NOR':'NAND','Y = '+y,gold,b.flip('nor'))
 })
