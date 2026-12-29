const pct=n=>value(n*100)+'%'
const mass=(p,n,k)=>{
 let c=1
 for(let i=1;i<=k;i++)c*= (n-i+1)/i
 return c*p**k*(1-p)**(n-k)
}
const bell=(a,b)=>plot([steps(121,i=>{const x=(i-60)/15;return [x,density(x)]})],[],{shade:[a,b],axes:['Điểm chuẩn Z','Mật độ']})

teach(611,'Xác suất có điều kiện',
 'Trong 20 lượt ghé thư viện, 8 lượt có mượn sách. Biết người ghé ngồi ở phòng A, ta phải tính trên bao nhiêu lượt?',
 [number('Mượn trong A',4,0,8)],
 'Ghi bảng tần số hai chiều.|Chỉ giữ 10 lượt ở A.|Chia số mượn tại A cho số lượt tại A.',
 'P(M | A) = P(M ∩ A) / P(A)     P(A) > 0',
 'Xác suất mượn khi biết ở A bằng xác suất vừa mượn vừa ở A chia xác suất ở A.',
 'Điều kiện thay đổi không gian mẫu. Trong hai phòng A và B, mỗi phòng có 10 lượt. Toàn thư viện có 8 lượt mượn.|Đảo điều kiện làm đổi mẫu số. Tỉ lệ ở A trong các lượt mượn dùng mẫu số 8, còn tỉ lệ mượn trong phòng A dùng mẫu số 10.',
 ['Khi đã biết ở A, mẫu số để tính tỉ lệ mượn là bao nhiêu?','10|20|8','Chỉ 10 lượt ở phòng A phù hợp với điều kiện.'],
 ['Đếm trong một phòng',6,'Trong 10 lượt tại A có 6 lượt mượn. B có 10 lượt, 2 lượt mượn. P(mượn khi ở A) bằng bao nhiêu?','60%|30%|75%'],
 ({x})=>{
  const g=(i,j)=>table([['Phòng','Mượn','Khác','Tổng'],['A',x,10-x,10],['B',8-x,2+x,10],['Cả hai',8,12,20]],i,j)
  return [
   [`P(M ∩ A) = ${x}/20`,`Có ${x} lượt vừa ở A vừa mượn, chiếm ${pct(x/20)} của 20 lượt.`,g(1,1),x],
   ['P(A) = 10/20',`Khoanh hàng A. Mẫu số mới gồm ${x} + ${10-x} = 10 lượt.`,g(1),10],
   [`P(M | A) = ${x}/10`,`Chia ${x}/20 cho 10/20 được ${x}/10 = ${pct(x/10)}. Không chia cho tổng số lượt mượn.`,bars(['A','B','Chung'],[x/10,(8-x)/10,.4],0),pct(x/10)]
  ]
 },{results:['Số lượt mượn tại A','Số lượt ở phòng A','Xác suất mượn khi ở A'],
    needs:[579,584],alias:'conditional probability độc lập',hint:'Tìm trường hợp biết phòng vẫn không làm đổi tỉ lệ mượn so với toàn thư viện.'})

teach(612,'Kỳ vọng của biến ngẫu nhiên',
 'Một công việc tốn 2 ms nếu đã có bộ đệm, 12 ms nếu phải đọc đĩa. Thời gian trung bình dài hạn là bao nhiêu?',
 [number('Trúng đệm (%)',80,0,100,5)],
 'Gắn xác suất cho hai kết quả.|Nhân thời gian với từng xác suất.|Cộng các đóng góp.',
 'E[T] = 2p + 12(1 − p)',
 'Kỳ vọng bằng tổng mỗi giá trị nhân xác suất tương ứng. Xác suất trượt bằng một trừ xác suất trúng.',
 'Biến ngẫu nhiên ánh xạ kết quả phép thử thành số. Phân phối gán xác suất cho từng giá trị có thể nhận.|Kỳ vọng không nhất thiết là một giá trị có thể quan sát. Một lần chạy ở đây chỉ tốn 2 hoặc 12 mili giây.',
 ['Nếu luôn trúng đệm, kỳ vọng bao nhiêu ms?','2|7|12','Trọng số cho trường hợp đọc đĩa bằng 0.'],
 ['Độ trễ trung bình',70,'70% yêu cầu tốn 2 ms, còn lại tốn 12 ms. Kỳ vọng tính bằng ms là bao nhiêu?','5|7|9'],
 ({x})=>{
  const p=x/100,a=2*p,b=12*(1-p)
  return [
   ['P(trượt) = 1 − p',`Xác suất trúng là ${x}%, còn trượt là ${100-x}%. Tổng bằng 100%.`,bars(['Trúng','Trượt'],[x,100-x]),pct(1-p)],
   ['2p và 12(1−p)',`Hai đóng góp trung bình là 2 × ${value(p)} = ${value(a)} và 12 × ${value(1-p)} = ${value(b)} ms.`,bars(['Trúng','Trượt'],[a,b],-1,'ms'),value(a)+' + '+value(b)],
   ['E[T] = 2p + 12(1−p)',`Cộng hai đóng góp được ${value(a+b)} ms. Đây là giá trị trung bình theo xác suất trúng ${x}%.`,bars(['Thấp nhất','Kỳ vọng','Cao nhất'],[2,a+b,12],1,'ms'),a+b]
  ]
 },{results:['Xác suất trượt đệm',['Hai thành phần độ trễ','ms'],['Độ trễ kỳ vọng','ms']],
    needs:[611],alias:'expected value mean'})

teach(613,'Phương sai và độ lệch chuẩn',
 'Ba phép đo cùng tâm 5, hai phép đo ngoài cách tâm một đoạn d. Mức phân tán thay đổi ra sao khi d tăng?',
 [number('Độ lệch d',2,0,5),opt('y','Mẫu số','Tổng thể n','Ước lượng n − 1')],
 'Tìm trung bình.|Bình phương từng độ lệch.|Chia tổng cho mẫu số phù hợp.',
 'σ² = Σ(xᵢ − μ)²/n     s² = Σ(xᵢ − x̄)²/(n−1)',
 'Phương sai tổng thể là trung bình bình phương độ lệch. Với mẫu độc lập cùng phân phối dùng trung bình mẫu, chia cho n trừ một để ước lượng không chệch phương sai.',
 'Bình phương tránh cho độ lệch âm và dương triệt tiêu. Lấy căn bậc hai của phương sai được độ lệch chuẩn, cùng đơn vị với số đo.|Ba số có thể là cả tổng thể đang mô tả hoặc chỉ là mẫu của một tổng thể lớn hơn. Phải nêu mục đích trước khi chọn mẫu số.',
 ['Khi mọi giá trị bằng nhau thì phương sai bằng gì?','0|1|Trung bình','Mỗi độ lệch đều bằng 0.'],
 ['Mẫu ba số',{x:3,y:1},'Mẫu 2, 5, 8 có phương sai mẫu với mẫu số n − 1 bằng bao nhiêu?','9|6|3'],
 ({x,y})=>{
  const a=[5-x,5,5+x],v=2*x*x/(3-y)
  return [
   ['x̄ = 15/3',`Ba giá trị ${a.join(', ')} có tổng 15, nên trung bình là 5.`,bars(['A','B','C'],a),5],
   ['Σ(xᵢ − 5)²',`Bình phương các độ lệch −${x}, 0, ${x} cho tổng ${x*x} + 0 + ${x*x} = ${2*x*x}.`,bars(['A','B','C'],[x*x,0,x*x]),2*x*x],
   [`${2*x*x}/${3-y}`,`Chia cho ${3-y} được phương sai ${value(v)}. Độ lệch chuẩn xấp xỉ ${value(Math.sqrt(v))}.`,bars(['Phương sai','Độ lệch'],[v,Math.sqrt(v)],0),v]
  ]
 },{results:['Trung bình','Tổng bình phương độ lệch','Phương sai'],
    needs:[612],alias:'variance standard deviation'})

teach(614,'Phân phối nhị thức',
 'Bốn gói được gửi độc lập. Nếu mỗi gói đến với xác suất p, xác suất đúng hai gói đến bằng bao nhiêu?',
 [number('Xác suất p (%)',50,0,100,5),second('Số thành công k',2,0,4)],
 'Chọn vị trí k lần thành công.|Tính xác suất một thứ tự.|Nhân với số thứ tự có thể.',
 'P(X=k) = C(4,k) pᵏ(1−p)⁴⁻ᵏ',
 'Chọn k vị trí từ bốn, nhân với p mũ k và một trừ p mũ bốn trừ k.',
 'Phân phối nhị thức đếm số lần thành công trong một số phép thử cố định, độc lập và có cùng xác suất. Mỗi phép chỉ cho hai loại kết quả.|Nếu cùng một sự cố làm hỏng hàng loạt gói, giả thiết độc lập có thể sai. Không áp dụng máy móc công thức khi đó.',
 ['Có mấy cách đặt hai lần thành công vào bốn vị trí?','6|4|8','Chọn hai vị trí trong bốn nên có 4 × 3 / 2 cách.'],
 ['Đúng một lần thành công',{x:50,y:1},'Bốn lần tung đồng xu cân đối độc lập. Xác suất có đúng một mặt ngửa là bao nhiêu?','25%|6,25%|50%'],
 ({x,y:k})=>{
  const p=x/100,counts=[1,4,6,4,1],a=steps(5,j=>mass(p,4,j))
  return [
   [`C(4,${k})`,`Với k = ${k}, có ${counts[k]} cách chọn vị trí trong bốn lần thử có p = ${x}%.`,bars(range(5),counts,k),counts[k]],
   ['pᵏ(1−p)⁴⁻ᵏ',`Một thứ tự có xác suất ${value(p)} mũ ${k} nhân ${value(1-p)} mũ ${4-k}, xấp xỉ ${value(a[k]/counts[k])}.`,bars(['Đúng','Sai'],[p,1-p]),a[k]/counts[k]],
   ['P = số cách × xác suất',`Cộng ${counts[k]} trường hợp rời nhau cho xác suất P(X = ${k}) = ${pct(a[k])}.`,bars(range(5),a,k),pct(a[k])]
  ]
 },{results:['Số cách chọn','Xác suất mỗi cách','Xác suất cần tìm'],
    needs:[584,612],alias:'Bernoulli binomial distribution'})

teach(615,'Mật độ khác xác suất',
 'Thời gian chờ phân bố đều từ 0 tới b giây. Mật độ có thể lớn hơn 1 mà xác suất vẫn hợp lệ không?',
 [number('Khoảng b',2,.25,4,.25),second('Phần chọn (%)',50,0,100,10)],
 'Chọn chiều cao để tổng diện tích là 1.|Tính bề rộng đoạn cần xét.|Nhân bề rộng với mật độ.',
 'f(t) = 1/b trên [0,b]     P(0 ≤ T ≤ c) = c/b',
 'Mật độ là một chia độ dài miền. Xác suất của đoạn nằm trong miền bằng diện tích hình chữ nhật trên đoạn đó.',
 'Biến liên tục gán xác suất cho khoảng. Tại một điểm đơn lẻ, diện tích bằng không dù đường mật độ đi qua điểm cao.|Mật độ có đơn vị nghịch đảo của giây. Xác suất không có đơn vị. Nếu b nhỏ hơn một giây, mật độ lớn hơn một là bình thường.',
 ['Xác suất chờ đúng một thời điểm trong phân phối đều liên tục là bao nhiêu?','0|1/b|1','Một điểm không có bề rộng để tạo diện tích.'],
 ['Hình chữ nhật cao hơn một',{x:.5,y:40},'T phân phối đều trên [0; 0,5]. Tính P(T ≤ 0,2).','40%|20%|200%'],
 ({x,y})=>{
  const h=1/x,c=x*y/100,g=b=>plot([[[0,h],[x,h]]],[],{rectangles:[[0,b,h]],axes:['Giá trị X','Mật độ']})
  return [
   ['f = 1/b',`Tổng diện tích là 1. Với đáy ${value(x)}, mật độ phải là 1/${value(x)} ≈ ${value(h)}.`,g(x),h],
   ['c = b × '+y+'%',`Đoạn đầu chiếm ${y}% miền nên bề rộng là ${value(x)} × ${value(y/100)} = ${value(c)}.`,g(c),c],
   ['P = c × f',`Diện tích đoạn đã chọn là ${value(c)} / ${value(x)} = ${y}%. Chiều cao là mật độ, không phải xác suất.`,g(c),pct(y/100)]
  ]
 },{results:['Mật độ','Bề rộng đã chọn','Xác suất trong khoảng'],
    needs:[609],alias:'uniform probability density PDF liên tục',hint:'Thu hẹp b xuống 0,5 rồi so chiều cao với xác suất trên nửa miền.'})


teach(616,'Diện tích dưới đường chuẩn',
 'Số đo có phân phối chuẩn. Bao nhiêu phần trăm rơi trong vòng một độ lệch chuẩn quanh trung bình?',
 [number('Bán kính z',2,.5,3,.5),second('Độ lệch σ',2,1,5)],
 'Đặt khoảng quanh trung bình 10.|Đổi đơn vị sang độ lệch chuẩn.|Tích phân trên khoảng đã đổi.',
 'Z = (X − μ)/σ     P(|Z| ≤ z) = Φ(z) − Φ(−z)',
 'Trừ trung bình rồi chia độ lệch chuẩn. Lấy xác suất tích lũy ở mép phải trừ xác suất tích lũy ở mép trái.',
 'Đường chuẩn đối xứng quanh trung bình và có tổng diện tích một. Mọi phân phối chuẩn có độ lệch chuẩn dương đều đưa được về chuẩn tắc.|Không thể lấy chiều cao ở tâm nhân cả bề rộng vì đường cong thấp dần về hai phía. Mô hình cộng diện tích bằng quy tắc Simpson.',
 ['Thay σ nhưng giữ khoảng μ ± σ thì tỉ lệ thay đổi thế nào?','Giữ nguyên|Tăng gấp đôi|Giảm một nửa','Khoảng chuẩn hóa vẫn là từ −1 tới 1.'],
 ['Một độ lệch quanh tâm',1,'X chuẩn với μ = 10 và σ = 2. P(8 ≤ X ≤ 12) xấp xỉ bao nhiêu, làm tròn hai chữ số phần trăm?','68,27%|95,45%|39,89%'],
 ({x:z,y:s})=>{
  const a=10-z*s,b=10+z*s,v=area(-z,z),r=fmt(v*100,2)+'%'
  return [
   ['μ ± zσ',`Từ tâm 10 đi ${value(z*s)} mỗi phía được [${value(a)}; ${value(b)}].`,table([['Trái','Tâm','Phải'],[a,10,b]]),pair(a,b)],
   ['Z = (X − 10)/'+s,`Đổi về chuẩn tắc đưa hai mốc đến −${value(z)} và ${value(z)}. Hình vẽ dùng trục Z.`,bell(-z,z),pair(-z,z)],
   ['Φ(z) − Φ(−z)',`Diện tích từ 0 tới ${value(z)} xấp xỉ ${value(v/2)}. Nhân hai theo đối xứng, được khoảng ${r}.`,bell(-z,z),r,{probability:v}]
  ]
 },{results:['Khoảng trên trục X','Khoảng đã chuẩn hóa','Xác suất trong khoảng'],
    alias:'Gaussian normal distribution CDF z-score',needs:[613,615]})

// An illustrative, reproducible stream. Every larger n keeps the same prefix.
function stream(n,seed){
 let u=seed
 return steps(n,()=>{u=(1664525*u+1013904223)>>>0;return u/4294967296})
}
teach(617,'Luật số lớn qua tung đồng xu',
 'Tăng số lần tung từ 20 tới 400. Tỉ lệ ngửa tiến gần một nửa có nghĩa là sai số luôn giảm không?',
 [number('Số lần tung',100,20,400,20),second('Chuỗi mẫu',1,1,5)],
 'Giữ nguyên chuỗi ngẫu nhiên.|Đếm ngửa trên các tiền tố.|Đối chiếu tần suất với 0,5.',
 'p̂ₙ = (X₁ + … + Xₙ)/n',
 'Tần suất là tổng các chỉ báo ngửa chia số phép thử. Khi số phép thử độc lập tăng, tần suất hội tụ về xác suất ngửa.',
 'Mô hình dùng dãy giả ngẫu nhiên tái lập được, đánh dấu ngửa khi số sinh ra dưới một nửa. Thay cỡ mẫu sẽ giữ nguyên các lượt trước.|Luật số lớn là mệnh đề về giới hạn, không đảm bảo sai số giảm ở từng lượt. Đổi chuỗi mẫu để xem các dao động khác nhau.',
 ['Sau một lần sấp, lần tung độc lập tiếp theo có xác suất ngửa bao nhiêu?','50%|100%|Dưới 50%','Đồng xu cân đối và lần trước không tác động lần sau.'],
 ['Một tiền tố dài hai mươi',20,'Chuỗi mẫu 1 bắt đầu bằng 11001 10010 11001 00100. Quy ước 1 là ngửa, 0 là sấp. Có bao nhiêu lượt ngửa trong 20 lượt này?','9|11|10'],
 ({x:n,y})=>{
  const flips=stream(n,y).map(t=>+(t<.5))
  let h=0
  const track=flips.map((v,i)=>[i+1,(h+=v)/(i+1)])
  return [
   ['Xᵢ = 1 nếu uᵢ < 0,5',`Chuỗi ${y} bắt đầu bằng ${flips.slice(0,8).join(' ')}. Giữ nguyên tiền tố này khi đổi n = ${n}.`,table([['Lượt',1,2,3,4],['Ngửa',...flips.slice(0,4)]]),n],
   ['p̂ = số ngửa / n',`Trong ${n} lần có ${h} ngửa, ${n-h} sấp. Tần suất ngửa là ${pct(h/n)}.`,bars(['Ngửa','Sấp'],[h,n-h],0),pct(h/n)],
   ['|p̂ − 0,5|',`Đường tần suất kết thúc ở ${h}/${n}. So với 0,5, sai số tuyệt đối là ${value(Math.abs(h/n-.5))}.`,plot([track,[[1,.5],[n,.5]]],[[n,h/n,'n']],{axes:['Số lần tung','Tỉ lệ ngửa']}),h,{flips,measurement:{label:'Số lần ngửa',display:h+' / '+n}}]
  ]
 },{results:['Số lần tung','Tỉ lệ ngửa','Số lần ngửa'],
    needs:[612,614],alias:'law of large numbers LLN',hint:'Ghi lại tỉ lệ ở 20 lần rồi tăng dần. Có đoạn nào đi xa 0,5 hơn không?'})

teach(618,'Định lý giới hạn trung tâm',
 'Mỗi lần lấy trung bình n lần tung xu. Nếu lặp lại thí nghiệm nhiều lần, độ phân tán của các trung bình sẽ thay đổi thế nào?',
 [number('Số lần n',4,1,36)],
 'Xuất phát từ một phép thử Bernoulli.|Lập phân phối chính xác của trung bình.|So độ lệch chuẩn với 1/√n.',
 'SE(X̄) = σ/√n     Z = (X̄ − μ)/SE',
 'Với các biến độc lập cùng phân phối và phương sai hữu hạn dương, trung bình được chuẩn hóa tiến về phân phối chuẩn tắc.',
 'Với xu cân đối, mỗi quan sát có trung bình 0,5 và độ lệch chuẩn 0,5. Hình mô tả phân phối nhị thức chính xác, không cần sinh ngẫu nhiên.|Độ lệch chuẩn giảm theo căn n là đẳng thức của phương sai. Định lý giới hạn trung tâm còn nói về hình dạng phân phối sau chuẩn hóa, không biến từng lần tung thành số chuẩn.',
 ['Muốn giảm sai số chuẩn một nửa, cần tăng n lên mấy lần?','4|2|8','Căn của bốn bằng hai.'],
 ['Mười sáu phép thử',16,'Trung bình của 16 biến Bernoulli độc lập với p = 0,5 có độ lệch chuẩn bằng bao nhiêu?','0,125|0,25|0,03125'],
 ({x:n})=>{
  const a=steps(n+1,i=>mass(.5,n,i)),se=.5/Math.sqrt(n)
  return [
   ['σ = √(0,5 × 0,5)',`Một lượt nhận 0 hoặc 1 với xác suất bằng nhau. Ta gộp ${n} lượt độc lập, mỗi lượt có σ = 0,5.`,bars(['0','1'],[.5,.5]),.5],
   ['P(X̄ = k/n) = P(X = k)',`Có ${n+1} trung bình có thể nhận. Mỗi cột là xác suất ứng với số ngửa k từ 0 đến ${n}.`,bars(range(n+1),a,Math.floor(n/2)),n+1],
   ['SE = 0,5/√'+n,`Chia 0,5 cho căn của ${n} cho sai số chuẩn ${value(se)}. Đường thứ hai là mật độ chuẩn nhân bề rộng ô sau chuẩn hóa.`,plot([a.map((p,i)=>[(i/n-.5)/se,p]),steps(61,i=>[(i-30)/10,density((i-30)/10)/(n*se)])],[],{axes:['Điểm chuẩn Z','Xác suất']}),se,{se}]
  ]
 },{results:['Độ lệch chuẩn mỗi lần','Số giá trị có thể có','Sai số chuẩn'],
    needs:[614,616,617],alias:'CLT central limit theorem standard error'})

teach(619,'Khoảng tin cậy cho trung bình',
 'Biết độ lệch chuẩn tổng thể là 10. Nếu tăng số quan sát, khoảng tin cậy 95% cho trung bình hẹp đi bao nhiêu?',
 [number('Cỡ mẫu n',25,1,100),second('Trung bình mẫu',50,30,70)],
 'Tính sai số chuẩn từ σ đã biết.|Nhân với phân vị 1,96.|Cộng và trừ biên sai số.',
 'CI ≈ x̄ ± 1,96 σ/√n',
 'Lấy trung bình mẫu cộng trừ một phẩy chín sáu lần sai số chuẩn. Hai đầu cách nhau hai lần biên sai số.',
 'Mô hình giả sử mẫu độc lập từ tổng thể chuẩn, độ lệch chuẩn đã biết. Phân vị 1,96 làm tròn từ mốc 97,5% của chuẩn tắc.|Mức 95% mô tả tần suất phủ khi lặp quy trình lấy mẫu. Không gán xác suất 95% cho một tham số cố định sau khi đã quan sát khoảng.',
 ['Biên sai số khi n = 25 là bao nhiêu?','3,92|1,96|19,6','Sai số chuẩn bằng 10/5 = 2. Nhân 1,96 được 3,92.'],
 ['Hai đầu khoảng ước lượng',100,'Với trung bình mẫu 50, σ = 10, n = 100 và hệ số 1,96, độ rộng toàn khoảng là bao nhiêu?','3,92|1,96|0,196'],
 ({x:n,y:m})=>{
  const se=10/Math.sqrt(n),b=1.96*se
  return [
   ['SE = 10/√'+n,`Với ${n} quan sát độc lập, sai số chuẩn là 10/√${n} ≈ ${value(se)}.`,bars(['σ','SE'],[10,se],1),se],
   ['e = 1,96 × SE',`Biên sai số là ${value(b)} về mỗi phía của trung bình mẫu ${m}.`,bell(-1.96,1.96),b],
   ['rộng = 2e',`Hai đầu là ${value(m-b)} và ${value(m+b)}. Độ rộng bằng hai lần biên, khoảng ${value(2*b)}.`,table([['Trái','Tâm','Phải'],[m-b,m,m+b]]),2*b]
  ]
 },{results:['Sai số chuẩn','Biên sai số','Độ rộng khoảng tin cậy'],
    needs:[616,618],alias:'confidence interval estimation margin of error'})


teach(620,'Kiểm định và giá trị p',
 'Tung xu 10 lần để kiểm tra giả thuyết xu cân đối. Nếu chỉ nghiêng về phía nhiều mặt ngửa, tính xác suất đuôi nào?',
 [number('Số ngửa k',7,0,10),second('Mức α (%)',5,1,10)],
 'Giữ giả thuyết gốc p = 0,5.|Cộng xác suất từ k đến 10.|So với mức ý nghĩa đã chọn trước.',
 'p-value = P(X ≥ k | H₀)     X ∼ Bin(10, 0,5)',
 'Với đối thuyết xác suất ngửa lớn hơn một nửa, cộng xác suất kết quả quan sát được và mọi kết quả lớn hơn dưới giả thuyết gốc.',
 'Đây là kiểm định nhị thức một phía. Chọn hướng kiểm định trước khi xem dữ liệu. Quy tắc ở đây bác bỏ khi giá trị p không vượt quá mức ý nghĩa.|Giá trị p không phải xác suất giả thuyết gốc đúng. Chưa bác bỏ cũng không chứng minh đồng xu cân đối.',
 ['Với k = 9 phải cộng các trường hợp nào?','9 và 10|Chỉ 9|Từ 0 tới 9','Đuôi phải gồm cả dữ liệu quan sát và các kết quả lớn hơn.'],
 ['Đuôi phải của mười lần tung',9,'Theo H₀, xác suất ngửa là 0,5. Thấy 9 ngửa trong 10 lượt độc lập. Kiểm định một phía xem xác suất ngửa có lớn hơn 0,5 với α = 5%. Quyết định nào phù hợp?','Bác bỏ H₀|Chưa bác bỏ|Chấp nhận chắc chắn'],
 ({x:k,y})=>{
  const a=steps(11,j=>mass(.5,10,j)),p=sum(a.slice(k)),r=p<=y/100?'Bác bỏ H₀':'Chưa bác bỏ'
  return [
   ['X ∼ Bin(10, 0,5)',`Theo H₀, xác suất đúng ${k} ngửa là ${Math.round(a[k]*1024)}/1024. Đây mới là một cột.`,bars(range(11),a,k),pct(a[k])],
   [`Σ P(X=j), j ≥ ${k}`,`Cộng các cột từ ${k} tới 10 được ${Math.round(p*1024)}/1024 ≈ ${pct(p)}.`,bars(range(11),a.map((t,i)=>i>=k?t:0)),pct(p)],
   ['p ≤ α ?',`So ${pct(p)} với ${y}%. ${r} theo tiêu chuẩn một phía đã chọn.`,bars(['Giá trị p','Mức α'],[p,y/100]),r,{probability:p}]
  ]
 },{results:['Xác suất đúng số ngửa đã chọn','Giá trị p một phía','Quyết định với H₀'],
    needs:[614],alias:'hypothesis test significance p-value'})

teach(621,'Sai lầm loại I và loại II',
 'Một quy tắc báo động khi có ít nhất k mặt ngửa trong 10 lần tung. Đổi k tác động ra sao tới báo nhầm và bỏ sót?',
 [number('Ngưỡng k',8,1,10)],
 'Đặt H₀ là xu có p = 0,5.|Tính báo nhầm dưới H₀.|Tính bỏ sót khi p thật bằng 0,8.',
 'α = P(X ≥ k | p = 0,5)     β = P(X < k | p = 0,8)',
 'Loại một là bác bỏ khi giả thuyết gốc đúng. Loại hai là không bác bỏ ở một phương án thay thế cụ thể. Lực kiểm định bằng một trừ bê ta.',
 'Tăng ngưỡng làm sự kiện báo động hiếm hơn dưới cả hai giả thuyết. Điều này giảm báo nhầm nhưng làm tăng bỏ sót.|Xác suất loại hai phụ thuộc vào phương án thay thế. Ở đây mọi phép tung độc lập và xác suất ngửa thay thế được cố định bằng 0,8.',
 ['Nếu nâng ngưỡng báo động, nguy cơ bỏ sót sẽ ra sao?','Tăng|Giảm|Luôn bằng 0','Thêm trường hợp từ vùng báo động vào vùng không báo.'],
 ['Chỉ báo khi cả mười đều ngửa',10,'Tung xu 10 lần độc lập, xác suất ngửa mỗi lần là 0,8. Chỉ báo động nếu cả 10 lần đều ngửa. Xác suất bỏ sót tín hiệu xấp xỉ bao nhiêu?','89,26%|10,74%|0,1%'],
 ({x:k})=>{
  const a=steps(11,i=>mass(.5,10,i)),b=steps(11,i=>mass(.8,10,i)),alpha=sum(a.slice(k)),beta=sum(b.slice(0,k))
  return [
   ['Báo khi X ≥ '+k,`Quy tắc báo từ ${k} ngửa trở lên trong 10 lượt. Dưới H₀, X có phân phối nhị thức với p = 0,5.`,bars(range(11),a,k),k],
   ['α = đuôi phải H₀',`Cộng vùng báo khi xu cân đối cho xác suất sai loại I khoảng ${pct(alpha)}.`,bars(range(11),a.map((t,i)=>i>=k?t:0)),pct(alpha)],
   ['β = đuôi trái H₁',`Khi p = 0,8, xác suất báo là ${pct(1-beta)}. Phần còn lại dưới ${k} ngửa là ${fmt(100*beta,2)}% bỏ sót.`,bars(range(11),b.map((t,i)=>i<k?t:0)),fmt(100*beta,2)+'%',{alpha,beta}]
  ]
 },{results:['Ngưỡng báo động','Xác suất sai loại I','Xác suất sai loại II'],
    needs:[620,86],alias:'type I II error power'})

const info=p=>p>0?-p*Math.log2(p):0
teach(622,'Entropy của một nguồn tin',
 'Một cảm biến gửi 0 hoặc 1. Tỉ lệ hai ký hiệu nào làm thông điệp khó đoán nhất trước khi đọc?',
 [number('Tỉ lệ ký hiệu 1 (%)',25,0,100,5)],
 'Gán xác suất hai ký hiệu.|Tính đóng góp theo log cơ số hai.|Cộng hai đóng góp thành số bit trung bình.',
 'H = −p log₂ p − (1−p) log₂(1−p)',
 'Với mỗi ký hiệu có xác suất dương, nhân xác suất với âm lô ga cơ số hai của nó. Ký hiệu không thể xuất hiện đóng góp không.',
 'Lượng tin của một sự kiện hiếm lớn hơn của một sự kiện quen thuộc. Entropy là lượng tin trung bình tính theo phân phối của nguồn.|Nguồn xác định có entropy bằng không. Với hai ký hiệu, entropy lớn nhất là một bit. Độ dài mã của một thông điệp cụ thể có thể khác kỳ vọng này.',
 ['Nếu luôn gửi 1, entropy bằng bao nhiêu bit?','0|1|Vô hạn','Ký hiệu được biết chắc, không còn bất định.'],
 ['Hai ký hiệu đồng khả năng',50,'Nguồn có xác suất 0,5 cho cả 0 và 1. Entropy tính theo bit là bao nhiêu?','1|0,5|2'],
 ({x})=>{
  const p=x/100,a=info(p),b=info(1-p)
  return [
   ['P(1) = 1 − P(0)',`Ký hiệu 1 có xác suất ${x}%, ký hiệu 0 có xác suất ${100-x}%.`,bars(['0','1'],[1-p,p]),pct(p)],
   ['Iᵢ = −pᵢ log₂ pᵢ',`Hai đóng góp cho 0 và 1 lần lượt là ${value(b)} và ${value(a)} bit. Bỏ qua ký hiệu có xác suất 0.`,bars(['0','1'],[b,a]),a],
   ['H = I₀ + I₁',`Tại p = ${value(p)}, cộng hai đóng góp được ${value(a+b)} bit cho mỗi ký hiệu trung bình.`,plot([steps(101,i=>[i/100,info(i/100)+info(1-i/100)])],[[p,a+b,'H']],{axes:['Xác suất ra 1','Entropy (bit)']}),a+b]
  ]
 },{results:['Xác suất ra 1',['Đóng góp của ký hiệu 1','bit'],['Entropy','bit']],
    needs:[612,66],alias:'Shannon lý thuyết thông tin information'})

teach(623,'Độ phân kỳ KL',
 'Nguồn thật phát 1 với xác suất p nhưng mô hình dự đoán q. Dùng mô hình này tốn thêm trung bình bao nhiêu bit?',
 [number('p thật (%)',50,0,100,5),second('q dự đoán (%)',25,5,95,5)],
 'Tính entropy theo nguồn thật.|Tính chi phí khi dùng dự đoán q.|Lấy hiệu theo đúng thứ tự.',
 'D(P ‖ Q) = H(P,Q) − H(P)',
 'Độ phân kỳ Kullback–Leibler bằng entropy chéo của P với Q trừ entropy của P. Tất cả lô ga ở đây có cơ số hai.',
 'KL đo phần chi phí trung bình tăng thêm khi dữ liệu theo P nhưng xác suất dùng để tính độ dài lý tưởng lấy từ Q. KL không âm và bằng không khi hai phân phối trùng nhau.|Đổi thứ tự có thể đổi kết quả. Nếu Q gán xác suất không cho sự kiện có xác suất dương dưới P, KL là vô hạn. Thanh q tránh hai biên đó.',
 ['Khi P trùng Q thì KL bằng bao nhiêu?','0|1|Âm','Entropy chéo bằng entropy nên hiệu bằng 0.'],
 ['Trả giá cho dự đoán lệch',{x:100,y:50},'Nguồn luôn phát 1. Mô hình gán xác suất 1/2 cho ký hiệu này. KL theo bit bằng bao nhiêu?','1|0|2'],
 ({x,y})=>{
  const p=x/100,q=y/100,h=info(p)+info(1-p),c=-p*Math.log2(q)-(1-p)*Math.log2(1-q),d=Math.max(0,c-h)
  return [
   ['H(P) = −Σ pᵢ log₂ pᵢ',`Nguồn thật có p = ${value(p)}. Chi phí lý tưởng H(P) bằng ${value(h)} bit.`,bars(['P(0)','P(1)'],[1-p,p]),h],
   ['H(P,Q) = −Σ pᵢ log₂ qᵢ',`Dùng q = ${value(q)} để tính độ dài nhưng vẫn lấy trung bình theo p. Kết quả ${value(c)} bit.`,table([['Ký hiệu','P','Q'],['0',1-p,1-q],['1',p,q]]),c],
   ['D = H(P,Q) − H(P)',`Chi phí tăng thêm cho p = ${x}% và q = ${y}% là ${value(c)} − ${value(h)} ≈ ${value(d)} bit.`,bars(['H(P)','H(P,Q)','KL'],[h,c,d],2),d]
  ]
 },{results:[['Entropy của P','bit'],['Entropy chéo','bit'],['Độ phân kỳ KL','bit']],
    needs:[622,164],alias:'Kullback Leibler divergence entropy chéo'})

teach(624,'Thông tin tương hỗ',
 'Một bit cân đối đi qua kênh đảo bit với xác suất e. Biết đầu ra giúp giảm bao nhiêu bất định về đầu vào?',
 [number('Đảo bit (%)',10,0,100,5)],
 'Nguồn cân đối có một bit bất định.|Tính bất định còn lại từ xác suất đảo.|Trừ đi phần còn lại.',
 'I(X;Y) = H(X) − H(X|Y) = 1 − H₂(e)',
 'Thông tin tương hỗ là entropy ban đầu trừ entropy có điều kiện khi đã quan sát đầu ra.',
 'Giả sử việc đảo bit độc lập với đầu vào và có cùng xác suất cho hai ký hiệu. Với nguồn đều, biết Y cho hai khả năng của X với xác suất e và một trừ e.|Kênh luôn đảo vẫn mang đủ một bit vì quy luật đảo đã biết. Kênh đảo ngẫu nhiên một nửa mới làm đầu ra độc lập với đầu vào.',
 ['Kênh luôn đảo truyền được bao nhiêu bit thông tin mỗi lượt?','1|0|0,5','Biết đầu ra và quy luật đảo, ta khôi phục chắc chắn bit ban đầu.'],
 ['Đo thông tin ở đầu ra',50,'Nguồn cân đối, xác suất đảo độc lập là 1/2. I(X;Y) bằng bao nhiêu bit?','0|1|0,5'],
 ({x})=>{
  const e=x/100,h=info(e)+info(1-e)
  return [
   ['H(X) = 1',`Nguồn chọn 0 và 1 đều nhau. Trước khi đi qua kênh đảo ${x}%, bất định là 1 bit.`,bars(['X = 0','X = 1'],[.5,.5]),1],
   ['H(X|Y) = H₂(e)',`Biết đầu ra, đầu vào trùng nó với xác suất ${100-x}%. Bất định còn ${value(h)} bit.`,table([['X / Y','0','1'],['0',(1-e)/2,e/2],['1',e/2,(1-e)/2]]),h],
   ['I = 1 − H₂(e)',`Trừ phần chưa biết, kênh đảo ${x}% cung cấp 1 − ${value(h)} ≈ ${value(1-h)} bit.`,bars(['Ban đầu','Còn lại','Đã biết'],[1,h,1-h],2),1-h]
  ]
 },{results:[['Entropy của X','bit'],['Entropy của X khi biết Y','bit'],['Thông tin tương hỗ','bit']],
    needs:[611,622],alias:'mutual information binary symmetric channel'})
