const curve=(fn,a=-3,b=3,n=61)=>steps(n,i=>{const x=a+i*(b-a)/(n-1);return [x,fn(x)]})
const square=t=>t*t

teach(601,'Giới hạn tại một điểm khuyết',
 'Biểu thức (x² − 1)/(x − 1) không tính được ở 1. Khi x tiến gần 1 từ hai phía, giá trị tiến về đâu?',
 [number('Số chữ số k',1,1,5),opt('y','Kiểu điểm','Khuyết','Gán f(1) = 5')],
 'Tách nhân tử x − 1.|Chỉ rút gọn khi x khác 1.|Thu hẹp khoảng cách từ hai phía.',
 'x ≠ 1 ⇒ f(x) = x + 1     limₓ→₁ f(x) = 2',
 'Giới hạn xét các giá trị gần một. Có thể rút gọn vì tại các điểm đang xét, x trừ một khác không.',
 'Giới hạn là giá trị mà hàm tiến tới khi đầu vào tiến đến điểm cần xét. Hàm có thể thiếu giá trị tại chính điểm đó.|Ở đây sai lệch giữa f(x) và 2 bằng đúng khoảng cách từ x đến 1. Điều này chứng minh giới hạn, còn việc thử vài số chỉ giúp quan sát.',
 ['Gán f(1) = 5 có đổi giới hạn tại 1?','Không|Có, thành 5|Không còn giới hạn','Các giá trị ở hai phía vẫn bằng x + 1.'],
 ['Lấp lỗ bằng một giá trị khác',{x:3,y:1},'Với f(1) = 5 và f(x) = x + 1 ở các điểm còn lại, giới hạn khi x tiến về 1 là bao nhiêu?','2|5|Không tồn tại'],
 ({x,y})=>{
  const h=10**-x,f=n=>fmt(n,6),g=k=>plot([[[0,1],[2,3]]],[[1-h,2-h,'L'],[1+h,2+h,'R'],[1,2,'○'],...(y?[[1,5,'f(1)']]:[])],{open:[1,2],focus:k,axes:['Đầu vào x','Giá trị f(x)']})
  return [
   ['h = 10^−'+x,`Đặt h = ${f(h)}. Điểm 1 ${y?'được gán 5':'bị khuyết'}, nhưng hai điểm cách nó h đều hợp lệ.`,g(0),f(h)],
   ['f(1 ± h) = 2 ± h',`Sau rút gọn, bên trái nhận ${f(2-h)}, bên phải nhận ${f(2+h)}.`,table([['x','f(x)'],[f(1-h),f(2-h)],[1,y?'5':'Khuyết'],[f(1+h),f(2+h)]]),f(2+h)],
   ['|f(x) − 2| = |x − 1|',`Hai giá trị cách 2 đúng ${f(h)}. Cho h tiến tới 0, giới hạn chung là 2.`,g(2),2]
  ]
 },{results:['Khoảng cách đến điểm khuyết','Giá trị ở bên phải','Giới hạn'],
    alias:'limit liên tục',hint:'Giảm h xuống một phần nghìn, rồi gán giá trị ở điểm khuyết.'})

teach(602,'Từ cát tuyến tới đạo hàm',
 'Thu nhỏ khoảng đo trên đường y = x². Độ dốc nào mô tả biến thiên ngay tại điểm đang xét?',
 [number('Điểm a',1,-2,2),second('Bước h',1,.1,1,.1)],
 'Tính hai giá trị hàm.|Chia độ tăng dọc cho h.|Cho h tiến về 0.',
 '[(a + h)² − a²] / h = 2a + h → 2a',
 'Đạo hàm là giới hạn của hệ số góc cát tuyến. Với hàm bình phương tại a, kết quả là hai lần a.',
 'Cát tuyến nối hai điểm phân biệt. Tiếp tuyến tại điểm đầu biểu thị xấp xỉ tuyến tính tốt nhất ở lân cận điểm đó.|Đạo hàm không yêu cầu đặt h bằng không trong thương. Rút gọn trước, sau đó mới lấy giới hạn.',
 ['Đạo hàm của x² tại 0 bằng bao nhiêu?','0|1|Không xác định','Hệ số góc cát tuyến khi đó bằng h và tiến về 0.'],
 ['Đạo hàm tại điểm âm',{x:-2,y:.5},'Đạo hàm của x² tại a = −2 là bao nhiêu?','−4|−3,5|4'],
 ({x:a,y:h})=>{
  const graph=k=>plot([curve(square),...(k?[curve(t=>a*a+(2*a+(k===1?h:0))*(t-a),a-.9,a+.9,2)]:[])],[[a,a*a,'A'],[a+h,(a+h)**2,'B']],{axes:['Đầu vào x','Giá trị y']})
  return [
   ['Δy = (a+h)² − a²',`Từ a = ${a} sang ${value(a+h)}, hàm tăng có dấu ${value((a+h)**2)} − ${a*a} = ${value(2*a*h+h*h)}.`,graph(0),2*a*h+h*h],
   ['Δy / h = 2a + h',`Chia độ tăng cho ${value(h)} được dốc cát tuyến ${value(2*a+h)}.`,graph(1),2*a+h],
   ['f′(a) = 2a',`Khi h tiến về 0, chỉ còn 2 × (${a}) = ${2*a}. Đó là độ dốc tiếp tuyến tại A.`,graph(2),2*a]
  ]
 },{results:['Độ thay đổi của y','Hệ số góc cát tuyến','Đạo hàm tại a'],
    needs:[601],alias:'derivative tangent sai phân'})

teach(603,'Đạo hàm riêng theo từng trục',
 'Độ nóng của một tấm kim loại được mô hình hóa bởi x² + 2y². Nếu chỉ đi theo một trục, số đo thay đổi với tốc độ nào?',
 [number('x',1,-3,3),second('y',2,-3,3),opt('axis','Trục','x','y')],
 'Xác định điểm trên bản đồ.|Cố định tọa độ còn lại.|Lấy dốc của lát cắt một chiều.',
 '∂f/∂x = 2x     ∂f/∂y = 4y',
 'Khi đạo hàm theo x, giữ y là hằng số. Khi đạo hàm theo y, hệ số hai trước y bình phương cho bốn lần y.',
 'Đạo hàm riêng chỉ đo biến thiên theo một trục. Chọn lát cắt ngang hay dọc quyết định biến nào được phép thay đổi.|Khi chuyển theo cả hai trục, cần kết hợp hai đạo hàm riêng với thành phần hướng. Một đạo hàm riêng bằng không chưa đủ kết luận cực trị.',
 ['Khi tính theo x, đạo hàm của 2y² là bao nhiêu?','0|2y|4y','Giữ y cố định nên toàn bộ hạng này là hằng.'],
 ['Đổi lát cắt',{x:2,y:-1,axis:1},'Với f = x² + 2y², tại (2; −1), đạo hàm riêng theo y bằng bao nhiêu?','−4|4|−2'],
 ({x,y,axis})=>{
  const f=(a,b)=>a*a+2*b*b,g=t=>axis?f(x,t):f(t,y),a=axis?y:x,d=axis?4*y:2*x
  return [
   ['f = x² + 2y²',`Tại ${pair(x,y)}, giá trị là ${x*x} + ${2*y*y} = ${f(x,y)}. Ô sáng hơn có giá trị lớn hơn.`,pixels(steps(7,i=>steps(7,j=>f(j-3,3-i))),(3-y)*7+x+3,27),f(x,y)],
   [axis?'g(t) = x² + 2t²':'g(t) = t² + 2y²',`Giữ ${axis?'x = '+x:'y = '+y} và cho ${axis?'y':'x'} chạy. Điểm xét trên lát cắt có t = ${a}.`,plot([curve(g)],[[a,g(a),'P']],{axes:['Vị trí t','Giá trị g(t)']}),a],
   [axis?'g′ = 4y':'g′ = 2x',`Đạo hàm của hằng bằng 0. Dốc theo ${axis?'y':'x'} là ${axis?4:2} × (${a}) = ${d}.`,plot([curve(g),curve(t=>g(a)+d*(t-a),a-1,a+1,2)],[[a,g(a),'P']],{axes:['Vị trí t','Giá trị g(t)']}),d]
  ]
 },{results:['Giá trị hàm số','Giá trị t trên lát cắt','Đạo hàm riêng'],
    needs:[602],alias:'partial derivative multivariable'})

teach(604,'Quy tắc dây chuyền',
 'Một tín hiệu đi qua hai khâu u = 3x + 1 và z = u². Đầu ra nhạy với x đến mức nào?',
 [number('Đầu vào x',1,-3,3)],'Chạy xuôi để tìm u.|Tính độ nhạy cục bộ ở mỗi khâu.|Nhân ngược các độ nhạy.',
 'dz/dx = (dz/du)(du/dx) = 2u × 3',
 'Lấy đạo hàm ngoài tại giá trị trung gian rồi nhân với đạo hàm trong.',
 'Hàm hợp nối đầu ra của hàm thứ nhất với đầu vào của hàm thứ hai. Mỗi biến thiên nhỏ truyền qua một khâu được nhân gần đúng với đạo hàm cục bộ.|Trong lan truyền ngược, mỗi đường phụ thuộc đóng góp một tích. Nếu một biến đi tới kết quả theo nhiều nhánh, còn phải cộng các đóng góp.',
 ['Nếu chỉ dùng 2u thì thiếu thừa số nào?','3|1|u²','Đạo hàm riêng của u theo x bằng 3, không được bỏ qua.'],
 ['Hai khâu nối tiếp',-1,'Với u = 3x + 1, z = u², tính dz/dx tại x = −1.','−12|−4|12'],
 ({x})=>{
  const u=3*x+1
  return [
   ['u = 3x + 1',`Thế x = ${x} thu được u = ${u}, rồi z = ${u*u}.`,flow(['x = '+x,'u = '+u,'z = '+u*u],1),u],
   ['dz/du = 2u',`Khâu bình phương có dốc 2 × (${u}) = ${2*u}. Khâu trước có dốc 3.`,flow(['z','× '+2*u,'u'],1),2*u],
   ['dz/dx = 2u × 3',`Truyền ngược qua cả hai khâu được ${2*u} × 3 = ${6*u} cho đạo hàm theo x.`,flow(['× '+2*u,'× 3',''+6*u],2),6*u]
  ]
 },{results:['Biến trung gian u','Đạo hàm theo u','Đạo hàm theo x'],
    needs:[602,34],alias:'chain rule backpropagation'})

teach(605,'Gradient và đạo hàm theo hướng',
 'Bạn đứng trên bản đồ f = x² + y². Đi một bước rất nhỏ theo hướng đã chọn sẽ lên hay xuống?',
 [number('x',2,-3,3),second('y',1,-3,3),opt('dir','Hướng','Đông','Bắc','Tây','Tây bắc')],
 'Tính hai đạo hàm riêng.|Chuẩn hóa hướng đi.|Chiếu gradient lên hướng đó.',
 'Dᵤf = ∇f · u     ∇f = (2x, 2y)     ‖u‖ = 1',
 'Đạo hàm theo hướng bằng tích vô hướng của gradient với véc-tơ đơn vị chỉ hướng đi.',
 'Gradient gom các đạo hàm riêng thành một véc-tơ. Ở điểm gradient khác không, nó chỉ hướng tăng nhanh nhất nếu đo bước theo chuẩn Euclid.|Phải chuẩn hóa hướng để so độ dốc trên cùng một đơn vị độ dài. Đạo hàm theo hướng bằng không chỉ nói về biến thiên bậc nhất.',
 ['Đi ngược một gradient khác 0 thì đạo hàm theo hướng mang dấu gì?','Âm|Dương|Bằng 0','Cô sin của hai hướng đối nhau bằng âm một.'],
 ['Đo độ dốc về tây',{x:3,y:1,dir:2},'Tại (3; 1), đạo hàm của x² + y² theo hướng (−1; 0) bằng gì?','−6|6|−3'],
 ({x,y,dir})=>{
  const [a,b]=[[1,0],[0,1],[-1,0],[-Math.SQRT1_2,Math.SQRT1_2]][dir],d=2*x*a+2*y*b
  const u=[0,0,a,b,'u'],v=[0,0,2*x,2*y,'∇f']
  return [
   ['∇f = (2x, 2y)',`Tại ${pair(x,y)}, hai đạo hàm riêng là ${2*x} và ${2*y}.`,{kind:'vectors',arrows:[v]},pair(2*x,2*y)],
   ['‖u‖ = 1',`Hướng đơn vị là ${pair(a,b)}. Độ dài 1 giúp so sánh công bằng các hướng.`,{kind:'vectors',arrows:[v,u]},pair(a,b)],
   ['D = 2x u₁ + 2y u₂',`Hai đóng góp ${value(2*x*a)} và ${value(2*y*b)} cho tổng ${value(d)}. ${Math.abs(d)<1e-8?'Không đổi ở bậc nhất.':d>0?'Sườn đi lên.':'Sườn đi xuống.'}`,bars(['Theo x','Theo y','Tổng'],[2*x*a,2*y*b,d],2),d]
  ]
 },{results:['Véc-tơ gradient','Hướng đơn vị','Đạo hàm theo hướng'],
    needs:[590,603],alias:'directional derivative nabla'})


teach(606,'Hessian và điểm dừng',
 'Gradient bằng 0 ở gốc. Hai lát cắt của f = ax² + by² có cho biết đó là cực tiểu hay điểm yên ngựa?',
 [number('Hệ số a',1,-2,2),second('Hệ số b',1,-2,2)],
 'Xác nhận gradient ở gốc bằng 0.|Tính các đạo hàm bậc hai.|Xét dấu hai trị riêng.',
 'H = diag(2a, 2b)     det H = 4ab',
 'Hessian là ma trận đạo hàm riêng bậc hai. Ở đây các đạo hàm chéo đều bằng không nên hai phần tử đường chéo cũng là hai trị riêng.',
 'Với hàm trơn tại điểm dừng, hai trị riêng dương cho cực tiểu nghiêm ngặt, hai trị riêng âm cho cực đại nghiêm ngặt. Hai dấu khác nhau cho điểm yên ngựa.|Nếu có trị riêng không, phép thử bằng Hessian có thể chưa đủ. Với ví dụ bậc hai này, hãy kiểm tra trực tiếp trục phẳng.',
 ['Hessian có một trị riêng âm và một dương tại điểm dừng thì sao?','Yên ngựa|Cực tiểu|Cực đại','Có cả hướng tăng lẫn hướng giảm trong mọi lân cận.'],
 ['Phân loại điểm dừng',{x:-1,y:2},'Tại gốc, f = −x² + 2y² có loại điểm dừng nào?','Yên ngựa|Cực tiểu|Cực đại'],
 ({x,y})=>{
  const shape=x*y<0?'Yên ngựa':!x||!y?'Có trục phẳng':x>0?'Cực tiểu':'Cực đại'
  const g=plot([curve(t=>x*t*t),curve(t=>y*t*t)],[[0,0,'O']],{axes:['Vị trí t','Giá trị hàm']})
  return [
   ['∇f(0,0) = (0,0)',`Lát x có hệ số ${x}, lát y có hệ số ${y}. Cả hai dốc tại 0 đều bằng 0.`,g,0],
   ['H = diag(2a, 2b)',`Đạo hàm thêm một lần. Hai trị riêng của ma trận chéo là ${2*x} và ${2*y}.`,table([[2*x,0],[0,2*y]]),pair(2*x,2*y)],
   ['det H = '+4*x*y,`Tích hai trị riêng bằng ${4*x*y}. Phân loại tại gốc theo cả hai dấu được “${shape}”.`,bars(['2a','2b'],[2*x,2*y]),shape]
  ]
 },{results:['Độ lớn gradient tại gốc','Đường chéo Hessian','Loại điểm dừng'],
    needs:[599,603],alias:'saddle curvature convex Hessian'})

function bowlScene(b,p,k,s){
 const {d,go,ball,group,label,line,tip}=b
 d.view(-24,27,1.55,13.7)
 const at=(x,y)=>[1.3*x,.16+.17*(x*x+2*y*y),y-.55]
 for(const i of range(13)){
  const x=i/2-3
  for(const j of range(8)){
   const y=j/2-2
   line(at(x,y),at(x,y+.5),.021,'#80cccb')
   if(i<12)line(at(x,y),at(x+.5,y),.021,'#80cccb')
  }
  if(i<12)line(at(x,2),at(x+.5,2),.021,'#80cccb')
 }
 s.path.slice(0,k+1).forEach(([x,y],i)=>{
  const pt=at(x,y)
  if(i)line(at(...s.path[i-1]),pt,.055,'#ffb447')
  const g=group(...pt,go(i))
  ball(0,.13,0,k===i?.24:.13,k===i?'#ffd064':'#f48c62',g)
 })
 label(0,3.52,-1,'L = '+s.result,.5)
 tip('Xoay để xem độ dốc. Chạm một điểm vàng để đọc giá trị.')
}
teach(607,'Đi xuống mặt mất mát',
 'Đi ngược gradient của L = x² + 2y². Vì sao một tọa độ tiến về đáy nhanh hơn tọa độ kia?',
 [number('x ban đầu',2,-3,3),second('y ban đầu',2,-2,2),num('rate','Bước η',.25,.05,.5,.05)],
 'Đặt điểm ban đầu trên mặt cong.|Trừ η lần gradient.|Tính lại gradient ở điểm vừa tới.',
 'x′ = (1 − 2η)x     y′ = (1 − 4η)y',
 'Lấy tọa độ cũ trừ học suất nhân với đạo hàm riêng tương ứng. Phải dùng cùng điểm cũ để tính cả hai thành phần.',
 'Độ cong theo y gấp đôi theo x. Cùng một học suất, y có thể đã vượt qua đáy trong khi x vẫn đang tiến tới.|Khi η bằng một phần hai, hệ số của y là âm một, nên y khác không sẽ đổi dấu mãi. Giảm học suất để các hệ số co có độ lớn dưới một.',
 ['Với η = 0,25, y sau một bước bằng gì?','0|y/2|−y','Một trừ bốn lần 0,25 bằng không.'],
 ['Hai bước trên mặt bát',{x:3,y:1,rate:.25},'Với L = x² + 2y², từ (3; 1) đi ngược gradient với η = 0,25. Sau hai lần cập nhật đồng thời x và y, L bằng bao nhiêu?','0,5625|0,75|2,25'],
 ({x,y,rate})=>{
  const next=([a,b])=>[a*(1-2*rate),b*(1-4*rate)],one=next([x,y]),path=[[x,y],one,next(one)]
  return path.map(([a,b],i)=>{
   const loss=a*a+2*b*b
   return [`L${i} = ${value(loss)}`,i?`Lần ${i} nhân x với ${value(1-2*rate)}, y với ${value(1-4*rate)}. Tới ${pair(a,b)}, L ≈ ${value(loss)}.`:`Điểm đầu ${pair(a,b)} có L = ${value(loss)} và gradient ${pair(2*a,4*b)}.`,null,loss,{path,a,b,loss}]
  })
 },{results:['Mất mát ban đầu','Mất mát sau một bước','Mất mát sau hai bước'],
    needs:[605,606,28],scene:bowlScene,alias:'gradient descent optimization 3D learning rate'})

teach(608,'Tối ưu có ràng buộc',
 'Chia ngân sách s cho hai công việc không âm sao cho x² + y² nhỏ nhất. Phải chia đều hay dồn về một phía?',
 [number('Ngân sách s',6,2,10),second('Tỉ lệ x (%)',25,0,100,5)],
 'Dùng y = s − x để loại một ẩn.|Giải phương trình dốc bằng 0.|Đối chiếu chi phí với cách chia thử.',
 'L(x) = 2(x − s/2)² + s²/2',
 'Chi phí là hai lần bình phương độ lệch khỏi nửa ngân sách cộng một hằng số. Giá trị thấp nhất đạt được khi độ lệch bằng không.',
 'Ràng buộc x + y = s thu hẹp miền từ mặt phẳng thành một đoạn thẳng. Mọi điểm trên đoạn đều có thể biểu diễn bằng x trong khoảng từ 0 đến s.|Chi phí là hàm lồi chặt. Điểm dừng nằm trong miền khả thi nên là nghiệm tối ưu duy nhất. Với cận khác, cần kiểm tra cả hai đầu mút.',
 ['Nếu s = 6 thì x tối ưu bằng gì?','3|6|0','Hai phần đều bằng 3 cho chi phí 18, thấp hơn 36 ở hai đầu.'],
 ['Cùng chia tám đơn vị',{x:8,y:75},'Với x + y = 8, chi phí nhỏ nhất của x² + y² bằng bao nhiêu?','32|40|64'],
 ({x:s,y})=>{
  const a=s*y/100,f=t=>t*t+(s-t)**2,m=s/2
  return [
   ['y = s − x',`Chia ${s} theo tỉ lệ ${y}% cho x được ${pair(a,s-a)}. Chi phí thử bằng ${value(f(a))}.`,plot([[[0,s],[s,0]]],[[a,s-a,'P']]),f(a)],
   ['4x − 2s = 0',`Dốc bằng 0 tại x = ${s}/2 = ${value(m)}. Phần còn lại cũng bằng ${value(m)}.`,plot([curve(f,0,s)],[[m,f(m),'Min']],{axes:['Phần x','Chi phí']}),m],
   ['L* = s²/2',`Cách chia đều đạt ${value(f(m))}. Cách thử tốn thêm ${value(f(a)-f(m))} đơn vị chi phí.`,bars(['Thử','Tối ưu'],[f(a),f(m)],1),f(m)]
  ]
 },{results:['Chi phí thử','Giá trị x tối ưu','Chi phí nhỏ nhất'],
    needs:[602,606],alias:'constrained optimization convex'})


teach(609,'Diện tích và tổng Riemann',
 'Vận tốc tăng theo v(t) = 2t trong một giây. Dùng tốc độ ở đầu mỗi khoảng để ước lượng quãng đường có bị thiếu không?',
 [number('Số khoảng',4,1,16),opt('side','Chiều cao','Đầu trái','Điểm giữa','Đầu phải')],
 'Chia giây thành n phần bằng nhau.|Lấy tốc độ mẫu nhân độ rộng.|Cộng các diện tích và so với tam giác.',
 'Δt = 1/n     S = Σ 2tᵢ Δt     ∫₀¹ 2t dt = 1',
 'Chia đoạn từ không đến một thành n khoảng, cộng tích của vận tốc với thời lượng mỗi khoảng. Khi khoảng thu nhỏ, tổng tiến tới tích phân.',
 'Tích phân xác định cộng dồn các đóng góp rất nhỏ. Với vận tốc không âm nó bằng diện tích dưới đồ thị và cũng là quãng đường.|Vì tốc độ tăng đều, mẫu bên trái cho ước lượng thấp, mẫu bên phải cho ước lượng cao. Điểm giữa cho kết quả đúng ở ví dụ tuyến tính này.',
 ['Đầu phải với n = 1 cho diện tích bao nhiêu?','2|1|0','Chiều cao bằng v(1) = 2 và chiều rộng bằng 1.'],
 ['Tám hình chữ nhật',8,'Dùng 8 khoảng bằng nhau, lấy đầu trái cho v(t) = 2t trên [0, 1]. Tổng gần đúng là bao nhiêu?','0,875|1|1,125'],
 ({x:n,side})=>{
  const heights=steps(n,i=>2*(i+side/2)/n),s=sum(heights)/n
  const g=k=>plot([[[0,0],[1,2]]],[],{axes:['Vị trí t','Chiều cao v(t)'],rectangles:heights.slice(0,k).map((h,i)=>[i/n,(i+1)/n,h])})
  return [
   ['Δt = 1/'+n,`Chia đoạn dài 1 thành ${n} khoảng. Độ rộng mỗi đáy xấp xỉ ${value(1/n)}.`,g(1),1/n],
   ['Sᵢ = v(tᵢ) Δt',`Tổng các chiều cao là ${value(sum(heights))}. Mỗi chiều cao được nhân cùng độ rộng 1/${n}.`,g(n),sum(heights)],
   ['S = '+value(sum(heights))+'/'+n,`Diện tích ước tính là ${value(s)}. Tam giác có diện tích 1 × 2 / 2 = 1 nên sai lệch có dấu là ${value(s-1)}.`,bars(['Tổng','Đúng'],[s,1],0),s]
  ]
 },{results:['Độ rộng mỗi đáy','Tổng các chiều cao','Diện tích xấp xỉ'],
    needs:[601],alias:'integral numerical integration'})

teach(610,'Xấp xỉ Taylor quanh một điểm',
 'Muốn ước lượng e mũ h khi h nhỏ, giữ thêm hạng bậc hai có giúp giảm sai số không?',
 [number('Độ lệch h',.5,-1,1,.1)],
 'Dùng giá trị và dốc tại 0.|Bổ sung độ cong bậc hai.|Đo sai số tại điểm cần tính.',
 'exp(h) ≈ 1 + h + h²/2',
 'Tại không, hàm mũ cơ số e và mọi đạo hàm của nó đều bằng một. Hạng bậc hai phải chia cho hai giai thừa.',
 'Đa thức Taylor khớp giá trị và một số đạo hàm tại tâm. Đây là xấp xỉ cục bộ, càng xa tâm càng cần xem lại sai số.|Sai số sau hạng bậc hai của hàm mũ có dạng exp(c) nhân h lập phương chia 6 với c nằm giữa 0 và h. Số hiển thị được làm tròn sau tính toán.',
 ['Tại h = 0, đa thức bậc hai nhận giá trị nào?','1|0|2','Cả hai hạng chứa h đều triệt tiêu.'],
 ['Dự báo bằng độ cong',1,'Dùng đa thức Taylor bậc hai của exp(h) quanh 0 để ước lượng exp(1). Kết quả bằng bao nhiêu?','2,5|2|2,7183'],
 ({x})=>{
  const lin=t=>1+t,f=t=>1+t+t*t/2,a=Math.exp(x)
  const g=fn=>plot([curve(Math.exp,-1,1),curve(fn,-1,1)],[[x,fn(x),'T']],{axes:['Đầu vào h','Giá trị hàm']})
  return [
   ['T₁ = 1 + h',`Tại h = ${value(x)}, tiếp tuyến cho 1 + (${value(x)}) = ${value(lin(x))}.`,g(lin),lin(x)],
   ['T₂ = T₁ + h²/2',`Thêm ${value(x*x/2)} cho độ cong. Đa thức bậc hai nhận giá trị ${value(f(x))}.`,g(f),f(x)],
   ['|exp(h) − T₂|',`So với exp(${value(x)}) ≈ ${value(a)}, xấp xỉ ${value(f(x))} có sai số tuyệt đối khoảng ${value(Math.abs(a-f(x)))}.`,bars(['Sai số bậc 1','Sai số bậc 2'],[Math.abs(lin(x)-a),Math.abs(f(x)-a)],1),f(x)]
  ]
 },{results:['Xấp xỉ bậc một','Xấp xỉ bậc hai','Giá trị xấp xỉ'],
    needs:[602,606],alias:'Taylor approximation exponential'})
