// Coordinates use column vectors throughout.
const vectors=(arrows,segments=[])=>({kind:'vectors',arrows,segments})
const arrow=(x,y,label,a=0,b=0)=>[a,b,x,y,label]
const point=(x,y)=>[number('x',x,-4,4),second('y',y,-4,4)]
const dot=(x,y,a,b)=>x*a+y*b

teach(589,'Cộng véc-tơ trên lưới',
 'Đi từ gốc đến u, rồi đi thêm hai ô sang phải và một ô xuống dưới. Tọa độ cuối nằm ở đâu?',
 point(1,3),'Vẽ u từ gốc.|Dịch đuôi v tới đầu u.|Cộng từng tọa độ.',
 'u + v = (x + 2, y − 1)','Cộng độ dời ngang với ngang, độ dời dọc với dọc. Tọa độ âm chỉ hướng ngược lại.',
 'Véc-tơ mô tả độ dời. Tịnh tiến một mũi tên mà không đổi hướng và chiều dài giữ nguyên véc-tơ đó.|Ghép hai mũi tên đầu nối đuôi cho đường đi. Mũi tên từ gốc đến đích là tổng. Thứ tự ghép không đổi đích cuối.',
 ['Cộng véc-tơ không vào u cho kết quả nào?','u|0|2u','Không có độ dời bổ sung, tọa độ được giữ nguyên.'],
 ['Cộng hai véc-tơ trên mặt phẳng',{x:-1,y:2},'Từ u = (−1; 2), cộng (2; −1). Đích là điểm nào?','(1; 1)|(−3; 3)|(1; 3)'],
 ({x,y})=>{
  const u=arrow(x,y,'u'),v=arrow(x+2,y-1,'v',x,y)
  return [
   ['u = '+pair(x,y),`Từ O dịch ngang ${x} và dọc ${y}. Điểm đầu tiên là ${pair(x,y)}.`,vectors([u]),pair(x,y)],
   ['v = (2; −1)',`Đặt đuôi v tại ${pair(x,y)}. Bước sang phải 2 ô đưa hoành độ tới ${x+2}.`,vectors([u,v]),x+2],
   ['w = u + v',`Tung độ thành ${y} − 1 = ${y-1}. Nối gốc với ${pair(x+2,y-1)} để thấy tổng.`,vectors([u,v,arrow(x+2,y-1,'w')]),pair(x+2,y-1)]
  ]
 },{results:['Véc-tơ ban đầu','Hoành độ đích','Véc-tơ tổng'],
    alias:'vector addition tọa độ không gian vector',hint:'Đổi x thành −1 rồi thử u đối của v. Mũi tên tổng có độ dài bao nhiêu?'})

teach(590,'Tích vô hướng và góc',
 'So sánh hướng của u với v = (2; 1). Có thể biết góc nhọn hay tù mà chưa cần đo góc không?',
 point(2,1),'Nhân hai hoành độ.|Nhân hai tung độ.|Cộng hai tích và xét dấu.',
 'u · v = 2x + y = ‖u‖ ‖v‖ cos θ',
 'Tích vô hướng bằng tổng các tích cùng tọa độ. Với hai véc-tơ khác không, dấu của tổng trùng dấu của cô sin góc giữa chúng.',
 'Tích vô hướng là một số. Nếu tổng bằng không và cả hai véc-tơ khác không thì chúng vuông góc.|Véc-tơ không có tích vô hướng bằng không với mọi véc-tơ, nhưng góc với nó không xác định. Nếu tính cô sin phải kiểm tra chuẩn trước khi chia.',
 ['Khi u là véc-tơ không, góc với v ra sao?','Không xác định|Luôn 90°|Luôn 0°','Công thức cô sin sẽ chia cho chuẩn bằng không.'],
 ['Đo hướng bằng tích vô hướng',{x:-1,y:2},'Tính (−1; 2) · (2; 1).','0|−4|4'],
 ({x,y})=>{
  const d=dot(x,y,2,1),a=arrow(x,y,'u'),b=arrow(2,1,'v')
  return [
   [`${x} × 2`,`Phần ngang đóng góp ${x} × 2 = ${2*x}. Giữ cả dấu khi nhân.`,vectors([a,b]),2*x],
   [`${y} × 1`,`Phần dọc đóng góp ${y} × 1 = ${y}. Hai tích có thể triệt tiêu nhau.`,bars(['Ngang','Dọc'],[2*x,y],1),y],
   ['2x + y',`Tổng bằng ${d}. ${!x&&!y?'Không xác định góc với u bằng 0.':!d?'Hai véc-tơ vuông góc.':d>0?'Góc nhỏ hơn 90 độ.':'Góc lớn hơn 90 độ.'}`,vectors([a,b]),d]
  ]
 },{results:['Tích hai hoành độ','Tích hai tung độ','Tích vô hướng'],
    needs:[589],alias:'dot product inner product trực giao'})

teach(591,'Chuẩn và khoảng cách',
 'Từ điểm P về gốc, đi thẳng hay đi theo đường phố vuông góc sẽ ngắn hơn?',
 [...point(3,4),opt('metric','Cách đi','Thẳng','Theo ô phố')],
 'Đọc hai độ lệch tuyệt đối.|Tính độ dài theo mỗi cách.|Chọn khoảng cách theo bài toán.',
 'd₁ = |x| + |y|     d₂ = √(x² + y²)',
 'Chuẩn một cộng các giá trị tuyệt đối. Chuẩn hai là căn của tổng các bình phương.',
 'Chuẩn đo độ dài. Khoảng cách giữa hai điểm bằng chuẩn của hiệu hai véc-tơ vị trí. Ở đây điểm thứ hai là gốc O.|Khoảng cách Manhattan mô tả đi theo hai trục. Trong không gian phẳng không vật cản, đoạn thẳng là ngắn nhất. Hai cách bằng nhau khi một độ lệch bằng không.',
 ['Với P = (3; 4), độ dài đi thẳng là bao nhiêu?','5|7|25','Căn của 9 + 16 là 5. Độ dài theo hai trục là 7.'],
 ['Đường phố vuông góc',{x:-3,y:2,metric:1},'Từ (−3; 2) về gốc, nếu chỉ đi dọc các trục thì quãng ngắn nhất bằng bao nhiêu?','5|1|13'],
 ({x,y,metric})=>{
  const a=Math.abs(x),b=Math.abs(y),d=Math.hypot(x,y),g=[[0,0],[x,0],[x,y]]
  return [
   ['a = |x|, b = |y|',`Từ ${pair(x,y)} lấy trị tuyệt đối. Cạnh ngang dài ${a}, cạnh dọc dài ${b}.`,plot([g],[[x,y,'P']]),a+' + '+b],
   ['√(x² + y²)',`Định lý Pythagore cho độ dài thẳng √(${x*x} + ${y*y}) ≈ ${value(d)}. Theo phố dài ${a+b}.`,plot([g,[[0,0],[x,y]]],[[x,y,'P']]),d],
   [metric?'a + b':'√(a² + b²)',`Chọn cách ${metric?'đi theo ô phố':'đi thẳng'} nên khoảng cách cần báo là ${value(metric?a+b:d)}.`,bars(['Thẳng','Ô phố'],[d,a+b],metric),metric?a+b:d]
  ]
 },{results:['Độ dài hai cạnh','Độ dài đường thẳng','Khoảng cách đã chọn'],
    needs:[589],alias:'Euclid L1 L2 norm Manhattan'})

teach(592,'Hình chiếu trực giao',
 'Tìm điểm trên đường thẳng theo hướng u = (2; 1) gần v nhất. Phần bị bỏ đi có hướng nào?',
 point(1,3),'Tính v · u và u · u.|Chia để có hệ số t.|Vẽ chân chiếu và phần dư.',
 'p = [(v · u) / (u · u)] u',
 'Chia tích vô hướng của v và u cho bình phương độ dài u rồi nhân lại với u. Véc-tơ hướng phải khác không.',
 'Các điểm trên đường qua gốc có dạng t nhân u. Ở chân chiếu, hiệu v trừ p vuông góc với u. Điều kiện đó xác định t.|Theo Pythagore, đi từ chân chiếu đến bất kỳ điểm khác trên đường đều làm tăng bình phương khoảng cách. Hệ số âm đặt p ở phía đối diện u.',
 ['Tích vô hướng của phần dư và u bằng gì?','0|1|5','Phần dư vuông góc với đường chiếu nên tích bằng không.'],
 ['Tìm chân đường vuông góc',{x:3,y:-1},'Chiếu vuông góc (3; −1) lên đường thẳng qua (2; 1) và gốc. Chân chiếu ở đâu?','(2; 1)|(1; 2)|(3; 0)'],
 ({x,y})=>{
  const d=2*x+y,t=d/5,a=arrow(x,y,'v'),b=arrow(2*t,t,'p'),axis=[[-4,-2],[4,2]]
  return [
   ['v · u = 2x + y',`Tử số 2 × (${x}) + (${y}) = ${d}. Mẫu số 2² + 1² = 5.`,vectors([a,arrow(2,1,'u')],[axis]),d],
   [`t = ${d}/5`,`Hệ số chiếu t bằng ${value(t)}. Đi t lần theo hướng (2; 1).`,vectors([a,b],[axis]),t],
   ['p = (2t; t)',`Chân chiếu là ${pair(2*t,t)}. Dư ${pair(x-2*t,y-t)} nhân vô hướng với (2; 1) bằng 0.`,vectors([a,b],[axis,[[x,y],[2*t,t]]]),pair(2*t,t)]
  ]
 },{results:['Tích vô hướng','Hệ số chiếu','Tọa độ hình chiếu'],
    needs:[590,591],alias:'projection orthogonal'})

const transforms=[[[0,-1],[1,0]],[[1,1],[0,1]],[[1,0],[0,0]],[[2,0],[0,-1]]]
teach(593,'Ma trận biến đổi mặt phẳng',
 'Nếu biết ảnh của hai véc-tơ đơn vị, làm sao tìm ảnh của mọi điểm?',
 [choose('Phép biến đổi','Xoay 90°','Trượt ngang','Ép lên Ox','Giãn và lật'),second('Hoành độ',2,-3,3)],
 'Đọc hai cột là ảnh của cơ sở.|Nhân cột đầu với hoành độ.|Cộng cột sau vì tung độ là 1.',
 'A(x, 1)ᵀ = x c₁ + c₂',
 'Nhân mỗi cột của ma trận với tọa độ tương ứng của véc-tơ, rồi cộng các véc-tơ cột.',
 'Một phép biến đổi tuyến tính giữ tổng và phép nhân vô hướng. Ảnh của hai véc-tơ cơ sở xác định hoàn toàn phép biến đổi trên mặt phẳng.|Phép quay một phần tư vòng ngược chiều kim đồng hồ biến (x; y) thành (−y; x). Khi ép lên một trục, nhiều điểm có thể có cùng ảnh.',
 ['Xoay (2; 1) ngược chiều kim đồng hồ 90° được gì?','(−1; 2)|(1; −2)|(2; −1)','Trục ngang quay lên trên, trục dọc quay sang trái.'],
 ['Trượt một hàng đơn vị',{x:1,y:3},'Ma trận có hai hàng [1, 1] và [0, 1]. Ảnh của (3; 1) là điểm nào?','(4; 1)|(3; 4)|(3; 1)'],
 ({x,y})=>{
  const [[a,b],[c,d]]=transforms[x],r=a*y+b,s=c*y+d
  return [
   ['A = ['+[a,b]+' / '+[c,d]+']',`Hai cột của A là ${pair(a,c)} và ${pair(b,d)}, lần lượt là ảnh của hai véc-tơ đơn vị.`,vectors([arrow(a,c,'c₁'),arrow(b,d,'c₂')]),pair(a,c)],
   [`${y} × c₁`,`Nhân cột đầu với ${y} được ${pair(a*y,c*y)}. Tung độ 1 giữ nguyên cột thứ hai.`,vectors([arrow(a*y,c*y,'u'),arrow(r,s,'c₂',a*y,c*y)]),pair(a*y,c*y)],
   ['u + c₂',`Cộng hai cột đã nhân. Điểm ${pair(y,1)} được đưa tới ${pair(r,s)}.`,vectors([arrow(y,1,'v'),arrow(r,s,'Av')]),pair(r,s)]
  ]
 },{results:['Cột thứ nhất','Cột thứ nhất đã nhân','Tọa độ sau biến đổi'],
    alias:'linear transformation xoay vector',needs:[589]})

teach(594,'Định thức và diện tích',
 'Hai cạnh (2; 1) và (x; y) tạo hình bình hành. Tính diện tích và kiểm tra chiều định hướng.',
 point(1,2),'Tính tích chéo chính.|Trừ tích chéo phụ.|Lấy trị tuyệt đối để đo diện tích.',
 'det A = 2y − x     S = |det A|',
 'Định thức bằng tích đường chéo chính trừ tích đường chéo còn lại. Độ lớn cho biết hệ số đổi diện tích.',
 'Với hai véc-tơ cột, định thức có dấu dương nếu từ cột đầu quay tới cột sau theo chiều dương với góc dưới 180 độ. Đổi chỗ hai cột đổi dấu.|Định thức bằng không khi hình bị ép xuống đường thẳng hoặc điểm. Lúc đó không có ma trận nghịch đảo.',
 ['Hai cạnh cùng phương cho diện tích bao nhiêu?','0|1|2','Chiều cao ứng với một đáy khác không bằng 0.'],
 ['Đổi chiều định hướng',{x:3,y:-1},'Hai cột là (2; 1) và (3; −1). Diện tích hình bình hành là bao nhiêu?','5|−5|1'],
 ({x,y})=>{
  const d=2*y-x,g=[[0,0],[2,1],[2+x,1+y],[x,y],[0,0]]
  return [
   [`2 × ${y}`,`Đặt hai cạnh làm hai cột. Đường chéo chính cho 2 × ${y} = ${2*y}.`,table([[2,x],[1,y]],0,0),2*y],
   [`${2*y} − (${x})`,`Tích còn lại là ${x} × 1. Định thức bằng ${2*y} − (${x}) = ${d}.`,vectors([arrow(2,1,'u'),arrow(x,y,'v')]),d],
   [`S = |${d}|`,`Lấy độ lớn được ${Math.abs(d)} đơn vị diện tích. ${!d?'Hai cạnh cùng phương.':d>0?'Chiều được giữ.':'Chiều bị đảo.'}`,plot([g],[[2,1,'u'],[x,y,'v']],{fill:true}),Math.abs(d)]
  ]
 },{results:['Tích đường chéo chính','Định thức','Diện tích hình bình hành'],
    needs:[593],alias:'determinant orientation'})

teach(595,'Cơ sở và tọa độ mới',
 'Điểm P có tọa độ (x; y) trên lưới vuông. Nếu hai trục mới là u = (1; 0), v = (1; 1) thì cần đi mấy bước mỗi hướng?',
 point(3,2),'Viết P = a u + b v.|Từ tung độ suy ra b.|Còn thiếu bao nhiêu theo u?',
 'P = (a + b, b)     b = y     a = x − y',
 'Tọa độ theo cơ sở là các hệ số trong tổ hợp tuyến tính. Trừ b khỏi hoành độ để tìm a.',
 'Một cơ sở của mặt phẳng gồm hai véc-tơ không cùng phương. Mọi điểm đều biểu diễn duy nhất bằng tổ hợp của chúng.|Đổi cơ sở chỉ đổi các con số mô tả điểm. Nếu hai trục cùng phương, có những điểm không thể biểu diễn và những điểm có nhiều cách biểu diễn.',
 ['Véc-tơ v có tọa độ nào theo cơ sở (u, v)?','(0; 1)|(1; 1)|(1; 0)','Lấy 0 lần u và 1 lần v.'],
 ['Đổi sang trục xiên',{x:1,y:3},'Viết (1; 3) = a(1; 0) + b(1; 1). Cặp (a; b) là gì?','(−2; 3)|(1; 3)|(2; 1)'],
 ({x,y})=>[
  [`P = ${pair(x,y)}`,`Hai cột (1; 0) và (1; 1) độc lập. Ta cần ghép lại thành ${pair(x,y)}.`,vectors([arrow(1,0,'u'),arrow(1,1,'v'),arrow(x,y,'P')]),pair(x,y)],
  [`b = ${y}`,`Chỉ v có tung độ khác 0 nên b = ${y}. Bước đầu tới ${pair(y,y)}.`,vectors([arrow(y,y,'bv')]),y],
  [`a = ${x} − (${y})`,`Thêm ${x-y} lần u để đến P. Tọa độ mới là ${pair(x-y,y)} vì ${x-y} + (${y}) = ${x}.`,vectors([arrow(y,y,'bv'),arrow(x,y,'au',y,y),arrow(x,y,'P')]),pair(x-y,y)]
 ],{results:['Tọa độ ban đầu','Hệ số b','Tọa độ trong cơ sở mới'],
    needs:[589,594],alias:'basis linear span không gian vector'})

teach(596,'Hạng và không gian nhân',
 'Một phép biến đổi ép mặt phẳng lên trục. Có mấy chiều thông tin bị mất?',
 [number('Hệ số trục y',0,-2,2),second('Hệ số trục x',1,-2,2)],
 'Xem hai cột của ma trận chéo.|Đếm số hướng độc lập còn lại.|Tính số chiều bị triệt tiêu.',
 'rank A + dim ker A = 2',
 'Số chiều ảnh cộng số chiều của tập véc-tơ bị đưa về không bằng số chiều miền đầu vào.',
 'Hạng là số chiều của không gian sinh bởi các cột. Với ma trận chéo hai chiều, mỗi hệ số khác không giữ lại một hướng độc lập.|Không gian nhân gồm các đầu vào có ảnh là véc-tơ không. Hệ số âm lật hướng nhưng vẫn giữ chiều, chỉ hệ số bằng không mới xóa trục.',
 ['Nhân cả hai trục với −1 làm hạng bằng mấy?','2|1|0','Cả hai hướng đều còn độc lập sau khi đảo.'],
 ['Số chiều của không gian nhân',{x:2,y:0},'A đưa (u; v) tới (0; 2v). Không gian nhân có số chiều bằng bao nhiêu?','1|2|0'],
 ({x,y})=>{
  const r=+(x!==0)+(y!==0)
  return [
   [`diag(${y}, ${x})`,`Trục ngang được nhân với ${y} và trục dọc với ${x}.`,table([[y,0],[0,x]]),pair(y,x)],
   ['rank = '+r,`Có ${r} cột khác không. Với ma trận chéo, đó cũng là số cột độc lập.`,vectors([arrow(y,0,'c₁'),arrow(0,x,'c₂')]),r],
   ['dim ker = 2 − '+r,`Từ hai chiều ban đầu trừ hạng ${r} còn ${2-r} chiều bị đưa về gốc.`,bars(['Còn lại','Mất'],[r,2-r],1),2-r]
  ]
 },{results:['Phần tử trên đường chéo','Hạng của ma trận','Số chiều không gian nhân'],
    needs:[594,595],alias:'rank nullity kernel ma trận suy biến'})

function cubeScene(b,p,k,s){
 const {d,line,ball,group,label,go,tip}=b
 d.view(-26,24,1.55,14)
 const pts=steps(8,i=>[(i&1?1:-1)*s.w*.72,1.5+(i&2?1:-1)*s.h*.68,(i&4?1:-1)*s.z*.72-.6])
 for(const [i,pt] of pts.entries()){
  for(const bit of [1,2,4])if(!(i&bit)&&pt.some((t,j)=>pts[i+bit][j]!==t))
   line(pt,pts[i+bit],.047,['#158778','#ffb33c','#547fd0'][Math.log2(bit)])
  const g=group(...pt,{...go(i%3),id:'v'+i})
  ball(0,0,0,.12,'#fff3cf',g)
 }
 label(0,3.35,-.65,'V = '+s.result,.52)
 tip('Xoay để nhìn các cạnh. Chạm một đỉnh để trở về một bước.')
}
teach(597,'Biến đổi khối trong không gian',
 'Kéo cùng một khối theo ba trục vuông góc. Thể tích thay đổi ra sao khi ép một chiều về 0?',
 [number('Chiều sâu',2,0,3),second('Chiều rộng',2,1,3),num('h','Chiều cao',1,1,2)],
 'Bắt đầu từ khối đơn vị.|Kéo theo chiều rộng và cao.|Đổi chiều sâu và nhân ba kích thước.',
 'V = |det diag(a,b,c)| = |abc|',
 'Độ lớn định thức của ma trận chéo ba chiều bằng tích độ dài ba cạnh mới của khối đơn vị.',
 'Một khối lập phương cạnh một có thể tích một. Kéo theo các trục tọa độ cho hình hộp chữ nhật. Thay đổi từng hệ số tác động độc lập đến cạnh tương ứng.|Khi một hệ số bằng không, các đỉnh ở hai mặt đối diện trùng nhau. Diện tích mặt có thể còn dương dù thể tích bằng không.',
 ['Tăng gấp đôi cả ba cạnh làm thể tích gấp mấy lần?','8|6|2','Ba lần nhân hai tạo hệ số 2 × 2 × 2 = 8.'],
 ['Thể tích sau biến đổi',{x:0,y:3,h:2},'Khối có chiều rộng 3, chiều cao 2, chiều sâu 0. Thể tích còn lại là bao nhiêu?','0|6|5'],
 ({x,y,h})=>[
  ['V₀ = 1',`Khối đơn vị có ba cạnh dài 1. Hệ số chiều sâu đang chọn là ${x}.`,null,1,{w:1,h:1,z:1}],
  ['S = a × b',`Mặt trước có kích thước ${y} × ${h}. Với chiều sâu tạm bằng 1, thể tích bằng ${y*h}.`,null,y*h,{w:y,h,z:1}],
  ['V = S × c',`Nhân diện tích ${y*h} với chiều sâu ${x} được ${x*y*h}. ${x?'Hai mặt cách nhau '+x+' đơn vị.':'Khối bị ép phẳng.'}`,null,x*y*h,{w:y,h,z:x}]
 ],{results:['Thể tích ban đầu','Diện tích đáy','Thể tích sau biến đổi'],
    needs:[594,596],scene:cubeScene,alias:'3D scaling volume'})

teach(598,'Giải hệ bằng khử Gauss',
 'Biết tổng x + y và hiệu x − y, làm sao tìm hai ẩn mà không thử từng cặp?',
 [number('Tổng s',6,-6,8),second('Hiệu d',2,-6,6)],
 'Viết hai hàng của hệ.|Lấy hàng đầu trừ hàng sau để khử x.|Thế y trở lại.',
 'x + y = s     x − y = d     y = (s − d)/2',
 'Trừ hai phương trình, hệ số x triệt tiêu, hai lần y bằng tổng đã cho trừ hiệu đã cho.',
 'Khử Gauss dùng phép đổi hàng, nhân hàng với số khác không và cộng bội của một hàng sang hàng khác. Các phép này đảo được nên giữ nguyên tập nghiệm.|Hệ này có định thức −2 nên nghiệm là duy nhất. Có thể kiểm tra cả hai phương trình thay vì chỉ kiểm tra hàng dùng để thế.',
 ['Nếu s = d thì y bằng gì?','0|s|2s','Lấy s trừ d được 0, suy ra 2y bằng 0.'],
 ['Phục hồi từ tổng và hiệu',{x:7,y:1},'Biết x + y = 7 và x − y = 1. Tìm (x; y).','(4; 3)|(3; 4)|(6; 1)'],
 ({x:s,y:d})=>{
  const y=(s-d)/2,x=s-y
  return [
   ['[1 1 ; 1 −1]',`Ghi cột phải lần lượt là ${s} và ${d}. Hai hàng có cùng hệ số của x.`,table([['x','y','Vế phải'],[1,1,s],[1,-1,d]]),pair(s,d)],
   ['H₂ ← H₁ − H₂',`Hàng mới cho 2y = ${s} − (${d}) = ${s-d}, suy ra y = ${value(y)}.`,table([['x','y','Vế phải'],[1,1,s],[0,2,s-d]],2),y],
   ['x = s − y',`Thế lại được x = ${s} − (${value(y)}) = ${value(x)}. Kiểm tra hiệu bằng ${d}, nghiệm là ${pair(x,y)}.`,table([['x','y','Vế phải'],[1,0,x],[0,1,y]]),pair(x,y)]
  ]
 },{results:['Vế phải hai phương trình','Nghiệm y','Cặp nghiệm (x, y)'],
    needs:[594],alias:'Gaussian elimination linear system'})

teach(599,'Trị riêng và véc-tơ riêng',
 'Cho A nhân hoành độ với 2, tung độ với 3. Những hướng nào không bị lệch khi biến đổi?',
 [choose('Hướng v','(1; 1)','(1; 0)','(0; 1)','(0; 0)'),second('Hệ số dọc',3,-2,4)],
 'Tính ảnh Av.|So hệ số trên các tọa độ khác 0.|Tìm một số λ chung nếu có.',
 'Av = λv     v ≠ 0',
 'Véc-tơ riêng phải khác không. Ảnh của nó bằng một số vô hướng gọi là trị riêng nhân với chính véc-tơ đó.',
 'Trị riêng cho biết tác động dọc theo một hướng bất biến. Trị riêng âm đảo hướng. Trị riêng bằng không đưa véc-tơ về gốc.|Phải kiểm tra mọi tọa độ. Chỉ nhìn tỉ số hoành độ sẽ bỏ qua trường hợp thành phần dọc thay đổi với hệ số khác.',
 ['Véc-tơ không có thể là véc-tơ riêng không?','Không|Luôn có|Chỉ với λ = 0','Nếu cho phép v bằng 0 thì mọi số đều thỏa phương trình, khiến định nghĩa vô nghĩa.'],
 ['Đo theo trục dọc',{x:2,y:3},'A = diag(2, 3), v = (0; 1). Trị riêng ứng với v là bao nhiêu?','3|2|Không có'],
 ({x,y})=>{
  const [a,b]=[[1,1],[1,0],[0,1],[0,0]][x],r=x===3||x===0&&y!==2?'Không có':a?2:y
  const g=vectors([arrow(2*a,y*b,'Av'),arrow(a,b,'v')])
  return [
   ['A = diag(2, '+y+')',`Đặt v = ${pair(a,b)}. Nhân hoành độ với 2 và tung độ với ${y}.`,vectors([arrow(a,b,'v')]),pair(a,b)],
   ['Av = '+pair(2*a,y*b),`Ảnh là ${pair(2*a,y*b)}. Chỉ lấy tỉ số ở các tọa độ đầu vào khác 0.`,g,pair(2*a,y*b)],
   ['Av = λv',x===3?'Véc-tơ chọn bằng 0 nên bị loại theo định nghĩa.':x===0&&y!==2?`Hai tỉ số 2 và ${y} không bằng nhau. Véc-tơ đã chọn không phải véc-tơ riêng.`:`Một hệ số duy nhất λ = ${r} cho đúng cả hai tọa độ của Av.`,g,r]
  ]
 },{results:['Véc-tơ đầu vào','Véc-tơ sau biến đổi','Trị riêng ứng với véc-tơ'],
    needs:[593,596],alias:'eigenvalue eigenvector giá trị riêng'})

teach(600,'Bình phương tối thiểu và phần dư',
 'Hai cảm biến đo cùng một nhiệt độ. Nếu chỉ được báo một số, chọn số nào để tổng bình phương sai số nhỏ nhất?',
 [number('Máy A',4,0,10),second('Máy B',8,0,10)],
 'Đặt cùng một dự báo t cho cả hai.|Cân hai phần dư để tổng bằng 0.|So sánh với dự báo lệch một đơn vị.',
 'L(t) = (t − a)² + (t − b)²     t* = (a + b)/2',
 'Giá trị phù hợp nhất là trung bình cộng. Khi tăng dự báo từ nghiệm thêm một, tổng bình phương tăng đúng hai.',
 'Trong mặt phẳng, cặp dự báo (t; t) nằm trên đường chéo. Hình chiếu của (a; b) lên đó có phần dư vuông góc với hướng (1; 1).|Phép tính dùng trọng số bằng nhau. Nếu một cảm biến kém tin cậy hơn, có thể cần bình phương tối thiểu có trọng số.',
 ['Ở nghiệm, tổng hai phần dư bằng bao nhiêu?','0|1|Luôn dương','Hai độ lệch quanh trung bình bằng nhau và trái dấu.'],
 ['Khớp một hằng số',{x:3,y:7},'Tìm t làm (t − 3)² + (t − 7)² nhỏ nhất.','5|4|10'],
 ({x,y})=>{
  const t=(x+y)/2,loss=z=>(z-x)**2+(z-y)**2
  return [
   ['L = Σ(t − aᵢ)²',`Hai số đo ${x} và ${y} tạo điểm ${pair(x,y)}. Dự báo chung nằm trên đường y = x.`,plot([[[0,0],[10,10]]],[[x,y,'P']]),pair(x,y)],
   ['2t = a + b',`Cộng hai phần dư và đặt bằng 0 được 2t = ${x+y}. Trung bình là ${value(t)}.`,plot([[[0,0],[10,10]],[[x,y],[t,t]]],[[x,y,'P'],[t,t,'H']]),t],
   ['L(t + 1) = L(t) + 2',`Ở t = ${value(t)}, lỗi là ${value(loss(t))}. Dịch sang trái hay phải một đơn vị đều cho ${value(loss(t+1))}.`,bars(['t − 1','t','t + 1'],[loss(t-1),loss(t),loss(t+1)],1),t]
  ]
 },{results:['Cặp số đo','Trung bình hai số đo','Dự báo tối ưu'],
    needs:[592,27],alias:'OLS least squares projection'})
