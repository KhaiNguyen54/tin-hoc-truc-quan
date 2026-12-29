teach(636,'Sobel và hướng của biên',
 'Một cạnh thẳng chia cửa sổ thành hai miền sáng tối. Làm sao phân biệt cạnh đứng với cạnh ngang bằng hai phép tính?',
 [number('Mức phía sau',170,0,240,10),opt('y','Cạnh','Đứng','Ngang')],
 'Đặt cửa sổ 3 × 3 qua biên.|Lấy sai phân có trọng số theo hai trục.|Tính độ lớn của gradient.',
 'Gₓ = (1, 2, 1)·(phải − trái)     M = √(Gₓ² + Gᵧ²)',
 'Nhân các chênh lệch theo hàng với một, hai, một rồi cộng lại. Đổi vai hàng và cột để tính thành phần dọc.',
 'Sobel kết hợp làm trơn theo một trục và sai phân theo trục kia. Ở đây lấy chiều dương sang phải và xuống dưới, không chia chuẩn hóa.|Gradient vuông góc với cạnh và hướng về phía sáng. Đảo sáng tối làm đổi dấu đạo hàm nhưng giữ nguyên độ lớn. Giá trị này có thể vượt 255.',
 ['Cạnh đứng với bên phải sáng hơn cho dấu nào?','Gₓ dương|Gₓ âm|Gᵧ âm','Cả ba sai phân phải trừ trái đều dương.'],
 ['Một cạnh nằm ngang',{x:10,y:1},'Trong cửa sổ 3 × 3, ba hàng lần lượt có mức xám đồng nhất 50, 30, 10. Sobel dùng trọng số 1, 2, 1, không chia chuẩn hóa. Độ lớn gradient ở tâm bằng bao nhiêu?','160|−160|40'],
 ({x,y})=>{
  const a=steps(3,i=>steps(3,j=>[50,(50+x)/2,x][y?i:j])),g=4*(x-50)
  const gx=y?0:g,gy=y?g:0,m=Math.hypot(gx,gy)
  return [
   ['B − A',`Mức chuyển từ 50 đến ${x} theo chiều ${y?'dọc':'ngang'}. Độ chênh có dấu là ${x-50}.`,pixels(a,4),x-50],
   ['1 + 2 + 1 = 4',`Tổng có trọng số là 4 × (${x-50}) = ${g}. Hai thành phần (Gₓ, Gᵧ) là ${pair(gx,gy)}.`,bars(['Gₓ','Gᵧ'],[gx,gy],y),pair(gx,gy)],
   ['M = hypot(Gₓ, Gᵧ)',`Lấy độ dài véc-tơ được ${m}. ${m?'Biến thiên mạnh nhất theo phương '+(y?'dọc.':'ngang.'):'Không có biên trong cửa sổ.'}`,bars(['Gₓ','Gᵧ','M'],[gx,gy,m],2),m]
  ]
 },{results:['Chênh lệch hai miền','Cặp đạo hàm Sobel','Độ lớn gradient'],
    needs:[634,605],alias:'Sobel edge detection gradient magnitude'})

teach(637,'Canny và nối biên yếu',
 'Ba điểm ứng viên nằm dưới nhau. Điểm nào đủ mạnh để kéo cả chuỗi qua bước chọn biên cuối?',
 [number('Độ lớn ở giữa',40,10,90,10),second('Ngưỡng cao',70,40,100,10)],
 'Giữ cực đại theo hướng gradient.|Đánh dấu mạnh, yếu và bị loại.|Lan từ biên mạnh sang biên yếu kề nó.',
 'M ≥ H ⇒ mạnh     30 ≤ M < H ⇒ yếu',
 'Giữ điểm có độ lớn từ ngưỡng cao trở lên. Điểm yếu phải có một đường qua các ứng viên tới điểm mạnh.',
 'Sau khi làm trơn và tính gradient, Canny làm mảnh biên bằng cách so theo hướng gradient. Ở đây xét ba ô cột giữa, giả sử cả ba gradient nằm ngang, hai bên mỗi ô có độ lớn 5.|Dùng tám láng giềng để truy vết. Nếu xóa một điểm yếu nối hai đoạn thì đoạn không còn đường đến biên mạnh sẽ mất. Giữ cả những điểm bằng ngưỡng trong mô hình này.',
 ['Điểm yếu đứng riêng không có đường tới biên mạnh sẽ ra sao?','Bị loại|Luôn giữ|Đổi thành mạnh','Hai ngưỡng phân biệt điểm mồi với những điểm cần chứng cứ liên thông.'],
 ['Lần theo ba điểm biên',20,'Ba cực đại liên tiếp trên một cột có độ lớn 90, 20, 35. Canny dùng hai ngưỡng 30 và 70. Nếu không còn điểm biên nào khác, có mấy điểm được giữ?','1|2|3'],
 ({x,y})=>{
  const a=[90,x,35],codes=a.map(v=>v>=y?2:v>=30?1:0),kept=codes.map(v=>v===2)
  for(let j=0;j<2;j++)for(const i of range(3))if(codes[i]&&(kept[i-1]||kept[i+1]))kept[i]=true
  const n=kept.filter(Boolean).length
  return [
   ['M > M trái, M > M phải',`Ba điểm ${a.join(', ')} đều cao hơn hai ô bên cạnh mức 5, nên qua bước làm mảnh.`,pixels(a.map(v=>[5,v,5]),[1,4,7],100),3],
   ['Phân lớp theo 30 và '+y,`Được ${codes.filter(v=>v===2).length} điểm mạnh (2) và ${codes.filter(v=>v===1).length} điểm yếu (1). Số 0 đánh dấu chỗ đứt.`,pixels(codes.map(v=>[0,v,0]),-1,2),codes.filter(v=>v===2).length],
   ['Lan từ các điểm mạnh',`Chuỗi có ${n} điểm được giữ. Điểm cuối 35 ${kept[2]?'nối được với':'không nối được với'} biên mạnh.`,pixels(kept.map(v=>[0,+v,0]),-1,1),n]
  ]
 },{results:['Điểm qua làm mảnh','Số điểm mạnh','Số điểm biên được giữ'],
    needs:[636],alias:'non maximum suppression hysteresis ngưỡng kép'})

teach(638,'Tách nền bằng ngưỡng Otsu',
 'Ảnh có ba mức xám 0, 50 và 100. Thay số điểm ở hai đầu để xem nên ghép mức giữa vào nhóm nào.',
 [number('Số ô mức 0',3,1,6),second('Số ô mức 100',1,1,6)],
 'Đếm điểm ở từng mức xám.|Thử hai cách cắt giữa các mức.|Chọn phương sai giữa lớp lớn hơn.',
 'S(t) = w₀w₁(μ₀ − μ₁)²',
 'Mỗi trọng số là tỷ lệ điểm trong một lớp, mỗi μ là mức xám trung bình của lớp đó. Nhân hai trọng số với bình phương độ lệch.',
 'Otsu chọn ngưỡng toàn ảnh nhằm tách hai nhóm có trung bình xa nhau và có đủ điểm. Nhóm thấp gồm các điểm nhỏ hơn hoặc bằng t. Nếu hòa, ta lấy ngưỡng nhỏ nhất.|Mục tiêu này tương đương giảm tổng phương sai có trọng số bên trong hai lớp. Nếu nền sáng không đều hoặc chỉ có một mức xám thì ngưỡng toàn cục có thể không phù hợp.',
 ['Tại sao không xét ngưỡng 100 trong ví dụ?','Nhóm cao sẽ rỗng|100 là số chẵn|Không đếm được điểm đen','Phải tính được trung bình của cả hai lớp.'],
 ['Ghép mức xám trung gian',{x:1,y:4},'Có 1 ô mức 0, 1 ô mức 50 và 4 ô mức 100. Nhóm thấp gồm các ô có mức ≤ t. Giá trị t nhỏ nhất tối đa hóa điểm Otsu là bao nhiêu?','50|0|100'],
 ({x,y})=>{
  const a=[...Array(x).fill(0),50,...Array(y).fill(100)]
  const s=[0,50].map(t=>{
   const lo=a.filter(v=>v<=t),hi=a.filter(v=>v>t)
   return lo.length*hi.length*(mean(lo)-mean(hi))**2/a.length**2
  }),j=s[1]>s[0]?1:0
  return [
   ['H = [n₀, 1, n₁₀₀]',`Trong ${a.length} điểm, đếm được ${x} điểm đen, 1 điểm trung gian và ${y} điểm mức 100.`,bars(['0','50','100'],[x,1,y]),a.length],
   ['Tính S ở t = 0 và 50',`Cắt sau 0 cho S = ${value(s[0])}. Cắt sau 50 cho S = ${value(s[1])}. So sánh trước khi làm tròn.`,bars(['t = 0','t = 50'],s,j),value(s[j])],
   ['Chọn t nhỏ nhất đạt cực đại',`Ngưỡng ${50*j} đưa mức 50 vào nhóm ${j?'thấp':'cao'}. Nhóm cao còn ${a.length-x-j} điểm trắng trên mặt nạ.`,pixels([a.map(v=>+(v>50*j))],-1,1),50*j]
  ]
 },{results:['Số điểm ảnh','Điểm phân tách lớn nhất','Ngưỡng đã chọn'],
    needs:[630,613],alias:'Otsu threshold segmentation'})

// One-dimensional binary morphology isolates the boundary convention.
const morph=(a,op,r=1)=>a.map((v,i)=>op(...steps(2*r+1,j=>a[i+j-r]??0)))
const strip=(a,i=-1)=>pixels([a],i,1)
teach(639,'Co miền tiền cảnh',
 'Một vệt sáng trên nền tối bị thu hẹp ra sao khi phần tử cấu trúc dài hơn?',
 [number('Độ dài vệt',6,1,8),second('Bán kính r',1,1,3)],
 'Viết vệt bằng dãy 0 và 1.|Trượt cửa sổ lấy giá trị nhỏ nhất.|Đếm tâm có cửa sổ nằm trọn trong vệt.',
 'E[i] = min A[i−r … i+r]     L′ = max(0, L−2r)',
 'Với vệt đơn giữa nền 0, mỗi đầu mất r ô. Nếu không đủ chỗ đặt cửa sổ thì vệt biến mất.',
 'Phép co nhị phân giữ một điểm khi mọi vị trí được phần tử cấu trúc chạm tới đều thuộc tiền cảnh. Trong ví dụ một chiều này, ngoài ảnh là nền 0.|Trong hai chiều có thể chọn đĩa, dấu cộng hoặc hình vuông. Phần tử cấu trúc và hướng của nó ảnh hưởng đến các nét mảnh được giữ lại.',
 ['Vệt dài 3, bán kính 1 cho kết quả nào?','Chỉ còn ô giữa|Mất cả vệt|Dài 5','Chỉ ô giữa có đủ ba điểm sáng liên tiếp quanh nó.'],
 ['Nét mảnh qua phép co',{x:4,y:2},'Vệt gồm 4 ô sáng. Cửa sổ dài 5 yêu cầu tất cả đều sáng. Còn bao nhiêu ô sau co?','0|1|2'],
 ({x,y})=>{
  const a=steps(10,i=>+(i>0&&i<=x)),b=morph(a,Math.min,y)
  return [
   ['L = '+x,`Đặt ${x} số 1 liên tiếp, hai phía là nền 0. Ô sáng đầu tiên có chỉ số 1.`,strip(a),x],
   ['K = 2r + 1',`Tâm đầu tiên có thể vừa là ${y+1}. Cần đủ ${2*y+1} ô sáng tính từ ô 1.`,strip(a,steps(2*y+1,i=>i+1)),2*y+1],
   ['E = min trong cửa sổ',`Lấy giá trị nhỏ nhất từng cửa sổ. Vệt dài max(0, ${x} − ${2*y}) = ${sum(b)} ô.`,strip(b),sum(b)]
  ]
 },{results:[['Độ dài ban đầu','ô'],['Độ rộng cửa sổ','ô'],['Độ dài sau co','ô']],
    needs:[638],alias:'morphology erosion hình thái học'})

teach(640,'Giãn miền và lấp khe',
 'Hai điểm sáng cách nhau một dãy ô tối. Bán kính nào giúp chúng nối thành một đoạn?',
 [number('Khe tối',5,1,7),second('Bán kính r',1,1,3)],
 'Xác định khoảng trống giữa hai điểm.|Lấy cực đại cục bộ.|Đếm số ô tối còn nằm giữa.',
 'D[i] = max A[i−r … i+r]     g′ = max(0, g−2r)',
 'Một ô thuộc kết quả khi có ít nhất một ô sáng trong vùng lân cận. Hai phía cùng tiến vào khe.',
 'Phép giãn làm dày tiền cảnh, có thể nối các phần bị đứt. Ví dụ chỉ xét số ô tối nằm giữa hai điểm ban đầu, phần giãn ra ngoài khung bị cắt.|Với phần tử cấu trúc đối xứng, giãn tương ứng lấy cực đại trong cửa sổ. Giãn rộng cũng có thể gộp nhầm hai vật cạnh nhau.',
 ['Khe 3 ô, r = 1. Khe còn mấy ô?','1|0|2','Mỗi đầu phủ một ô, còn một ô ở giữa.'],
 ['Đo khoảng trống sau giãn',{x:4,y:2},'Hai điểm sáng cách nhau 4 ô tối. Giãn hai phía bán kính 2. Còn mấy ô tối ở giữa?','0|2|4'],
 ({x,y})=>{
  const a=[1,...Array(x).fill(0),1],d=morph(a,Math.max,y),gap=d.length-sum(d)
  return [
   ['g = số ô ở giữa',`Hai mốc sáng ở chỉ số 0 và ${x+1}. Khe giữa chúng dài ${x} ô tối.`,strip(a,[0,x+1]),x],
   ['Giãn từ bên trái',`Riêng đầu trái lan tới chỉ số ${Math.min(y,x+1)}, phủ ${Math.min(y,x)} ô của khe.`,strip(a.map((v,i)=>+(v||i<=y))),Math.min(x,y)],
   ['D = max trong cửa sổ',`Xét cả hai đầu, còn max(0, ${x} − ${2*y}) = ${gap} ô tối. Hai miền ${gap?'chưa nối được.':'đã nối liền.'}`,strip(d),gap]
  ]
 },{results:[['Độ rộng khe','ô'],'Số ô lấp từ bên trái',['Khe còn lại','ô']],
    needs:[639],alias:'dilation binary morphology'})

teach(641,'Mở và đóng ảnh nhị phân',
 'Một vật có lỗ nhỏ cạnh một đốm sáng rời. Cùng một cửa sổ, đổi thứ tự co và giãn sẽ sửa chi tiết nào?',
 [choose('Thứ tự','Mở · co rồi giãn','Đóng · giãn rồi co')],
 'Đặt phần tử cấu trúc ba ô.|Thực hiện phép thứ nhất.|Thực hiện phép ngược loại với cùng cửa sổ.',
 'A ∘ B = (A ⊖ B) ⊕ B     A • B = (A ⊕ B) ⊖ B',
 'Đọc từ trong ngoặc ra ngoài. Mở bắt đầu bằng co, đóng bắt đầu bằng giãn.',
 'Ở đây vật dài năm ô có một lỗ ở vị trí thứ tư. Một đốm đơn cách vật ba ô tối. Cửa sổ đối xứng dài ba, bên ngoài khung bằng 0.|Mở có thể xóa đốm nhỏ và những đoạn quá mảnh. Đóng có thể lấp khe hẹp. Hai phép không phải nghịch đảo của nhau vì chi tiết đã mất không được lưu.',
 ['Phép nào thường dùng để xóa một đốm sáng rời?','Mở|Đóng|Chỉ giãn','Co xóa đốm trước khi giãn lại phần còn sống.'],
 ['Phép đóng trên một hàng',1,'Dãy 01110100010 qua phép đóng với cửa sổ 3 ô, ngoài ảnh bằng 0. Kết quả có mấy ô sáng?','6|3|5'],
 ({x})=>{
  const a=[0,1,1,1,0,1,0,0,0,1,0],b=morph(a,x?Math.max:Math.min),c=morph(b,x?Math.min:Math.max)
  return [
   ['B = [1,1,1]',`Có 5 ô sáng ban đầu. Ta chọn phép ${x?'đóng để lấp khe':'mở để xóa đốm'} với cửa sổ dài 3.`,strip(a,[4,9]),5],
   [x?'D = giãn(A)':'E = co(A)',`Sau khi ${x?'giãn':'co'} bán kính 1, có ${sum(b)} ô sáng. Chú ý vị trí lỗ có chỉ số 4.`,strip(b,4),sum(b)],
   [x?'Co lại D':'Giãn lại E',`Bước ${x?'co':'giãn'} để lại ${sum(c)} ô sáng. ${x?'Lỗ đã được lấp, đốm riêng vẫn còn.':'Chỉ còn đoạn ba ô liền nhau.'}`,strip(c),sum(c)]
  ]
 },{results:['Số ô sáng ban đầu','Số ô sáng trung gian','Số ô sáng cuối cùng'],
    needs:[639,640],alias:'opening closing morphology'})

teach(642,'Gán nhãn miền liên thông',
 'Các điểm chỉ chạm ở góc có cùng một nhãn hay thuộc nhiều miền? Thử thêm một cầu nối rồi đổi quy tắc kề.',
 [choose('Láng giềng','4 hướng','8 hướng'),opt('y','Cầu nối','Không','Có')],
 'Chọn một điểm sáng chưa gán nhãn.|Duyệt mọi điểm kề có thể đến.|Lặp với các miền còn lại.',
 '4 hướng: |Δx| + |Δy| = 1     8 hướng: max(|Δx|,|Δy|) = 1',
 'Hai ô kề cạnh có tổng độ lệch bằng một. Khi tính cả đường chéo, lấy độ lệch lớn nhất bằng một.',
 'Một thành phần liên thông gồm tất cả các ô tiền cảnh đi đến được từ nhau theo quy tắc kề. Duyệt theo chiều rộng hay sâu đều tìm cùng miền nếu đánh dấu ô đã thăm.|Đổi từ bốn sang tám hướng chỉ có thể nối thêm miền. Số nhãn không tăng. Nền mang nhãn 0 và không được tính.',
 ['Một đường chéo ba ô, xét tám hướng, có mấy miền?','1|2|3','Mỗi ô trên đường chéo kề ô tiếp theo ở một góc.'],
 ['Đếm miền theo bốn hướng',{x:0,y:1},'Ba ô sáng nằm trên đường chéo chính của lưới 3 × 3. Bật thêm ô hàng đầu, cột giữa. Theo 4 hướng có mấy miền?','2|1|3'],
 ({x,y})=>{
  const a=[1,y,0,0,1,0,0,0,1],id=Array(9).fill(0),grid=v=>steps(3,i=>v.slice(3*i,3*i+3))
  let n=0,first
  for(const i of range(9))if(a[i]&&!id[i]){
   const queue=[i];id[i]=++n
   for(const j of queue)for(const k of range(9)){
    const dx=Math.abs(k%3-j%3),dy=Math.abs(Math.floor(j/3)-Math.floor(k/3))
    if(a[k]&&!id[k]&&(x?Math.max(dx,dy):dx+dy)===1){id[k]=n;queue.push(k)}
   }
   if(n===1)first=queue
  }
  return [
   ['Khởi tạo các nhãn bằng 0',`Lưới có ${sum(a)} ô sáng. Bắt đầu ở góc trên trái, dùng ${x?8:4} hướng kề.`,pixels(grid(a),0,1),sum(a)],
   ['Nhãn 1 ← duyệt từ góc',`Từ ô đầu đi được tới tổng cộng ${first.length} ô kể cả chính nó. Tất cả nhận nhãn 1.`,pixels(grid(a),first,1),first.length],
   ['Đếm nhãn dương',`Sau khi lặp trên phần chưa thăm, có ${n} miền theo ${x?8:4} hướng. Ô tối giữ nhãn 0.`,pixels(grid(id),-1,n),n]
  ]
 },{results:['Số ô sáng',['Kích thước miền đầu','ô'],'Số miền liên thông'],
    needs:[638,582],alias:'connected components flood fill BFS'})


const signal=(mu,a)=>steps(8,i=>mu+(i%2?-a:a))
teach(643,'Phổ Fourier của một hàng ảnh',
 'Tám điểm xen kẽ sáng tối chứa phần nền và phần dao động. Hai thành phần này xuất hiện ở đâu trên phổ?',
 [number('Biên độ sọc',30,0,70,10),second('Nền',110,80,180,10)],
 'Lấy tám mẫu xen kẽ.|Chiếu lên dãy hằng và dãy đổi dấu.|So độ lớn tại các chỉ số tần số.',
 'F[k] = (1/N) Σ f[n] exp(−2πikn/N)',
 'Tại k bằng không, cộng rồi chia cho số mẫu. Tại k bằng bốn với tám mẫu, hệ số lần lượt là cộng một, trừ một.',
 'Biến đổi Fourier rời rạc mô tả một dãy bằng các dao động điều hòa. Ví dụ dùng hệ số chuẩn hóa 1/N ở chiều thuận, i là đơn vị ảo, đánh số mẫu từ 0.|Dãy hằng và dãy đổi dấu trực giao với các tần số còn lại của lưới tám mẫu. Ảnh hai chiều có thể biến đổi lần lượt theo hàng và cột. Biên độ không cho biết đầy đủ pha.',
 ['Thêm 10 vào mọi điểm làm hệ số nào đổi?','F[0]|Chỉ F[4]|Cả tám như nhau','Một độ lệch cố định chỉ thay đổi thành phần một chiều.'],
 ['Đọc tần số Nyquist',{x:50,y:120},'Dãy 170, 70 lặp bốn lần. Dùng DFT chuẩn hóa 1/8. Độ lớn tại k = 4 bằng bao nhiêu?','50|100|120'],
 ({x,y})=>{
  const a=signal(y,x),s=a.map((v,i)=>i%2?-v:v)
  return [
   ['n = 0 … 7',`Hàng ảnh lặp cặp ${a[0]} và ${a[1]} bốn lần. Chênh lệch đỉnh đáy bằng ${2*x}.`,pixels([a]),2*x],
   ['F[0] = Σ f / 8',`Cộng tám số có tổng ${sum(a)}, chia 8 được thành phần nền ${mean(a)}.`,bars(['F[0]','Đỉnh','Đáy'],[mean(a),a[0],a[1]],0),mean(a)],
   ['F[4] = Σ (−1)ⁿ f[n] / 8',`Cộng đổi dấu được ${sum(s)}. Chia 8 cho độ lớn ${mean(s)} tại k = 4, ứng với nửa chu kỳ mỗi điểm ảnh.`,bars(range(8),[mean(a),0,0,0,mean(s),0,0,0],4),mean(s)]
  ]
 },{results:['Độ chênh đỉnh đáy','Thành phần nền','Biên độ tần số cao'],
    needs:[626,590],alias:'DFT frequency domain spectrum Nyquist'})

teach(644,'Lọc trong miền tần số',
 'Muốn hạ độ tương phản của sọc mà vẫn giữ nền, ta nên nhân hệ số nào trên phổ?',
 [number('Mức giữ sọc (%)',50,0,100,10),second('Mức giữ nền (%)',100,50,100,10)],
 'Tách nền 120 và biên độ 60.|Nhân từng hệ số với hệ số truyền.|Tái tạo hàng ảnh và đo chênh lệch.',
 'G[k] = H[k]F[k]     g[n] = G[0] + (−1)ⁿ G[4]',
 'H là tỷ lệ tín hiệu được giữ ở từng tần số. Chỉ có hai vạch khác không ở phổ đầu vào nên chỉ cần cộng hai thành phần.',
 'Bộ lọc thông thấp giữ lại biến thiên chậm và làm yếu chi tiết nhanh. Ví dụ tám ô chỉ có nền và sọc xen kẽ, vì vậy mỗi hệ số điều khiển riêng một thành phần.|Với ảnh thông thường, cắt tần số quá đột ngột có thể gây dao động quanh cạnh sắc. Giảm F[0] tác động tới mức trung bình của cả hàng.',
 ['Giữ 100% nền và 0% sọc cho dãy nào?','Tất cả bằng 120|Toàn số 0|Xen kẽ 60 và 180','Khi G[4] bằng 0, chỉ còn G[0].'],
 ['Giảm sọc còn một phần năm',{x:20,y:80},'Nền 120 được giữ 80%, biên độ sọc 60 được giữ 20%. Mức cao trừ mức thấp sau lọc bằng bao nhiêu?','24|12|96'],
 ({x,y})=>{
  const mu=120*y/100,a=60*x/100,b=signal(mu,a)
  return [
   ['F[0] = 120, F[4] = 60',`Đầu vào xen kẽ 180 và 60. Bộ lọc sẽ giữ ${y}% nền và ${x}% biên độ sọc.`,pixels([signal(120,60)]),120],
   ['G[k] = H[k] F[k]',`Hệ số nền còn 120 × ${y}/100 = ${mu}. Hệ số sọc còn 60 × ${x}/100 = ${a}.`,bars(['F[0]','G[0]','F[4]','G[4]'],[120,mu,60,a],3),a],
   ['Δ = 2 × G[4]',`Tái tạo hai mức ${b[0]} và ${b[1]}. Độ chênh bây giờ là ${b[0]} − ${b[1]} = ${2*a}.`,pixels([b]),2*a]
  ]
 },{results:['Thành phần nền','Biên độ sau lọc','Chênh lệch sau lọc'],
    needs:[643],alias:'frequency filter Fourier low pass'})

teach(645,'DCT và lượng tử hóa trong JPEG',
 'Vì sao một khối xám phẳng có thể đổi màu dù chỉ mang một hệ số khác không?',
 [number('Bước q',16,8,64,8),second('Mức xám m',145,110,170)],
 'Dịch mức xám rồi lấy DCT trực chuẩn.|Chia hệ số DC cho bước và làm tròn.|Nhân lại, biến đổi ngược và cộng 128.',
 'C₀₀ = 8(m − 128)     m′ = 128 + q round(C₀₀/q)/8',
 'Khối tám nhân tám có 64 điểm. Hệ số hằng bằng tổng sau dịch chia tám. Lượng tử hóa làm tròn đến bội gần nhất của bước q.',
 'Trong DCT trực chuẩn hai chiều, khối phẳng chỉ có thành phần hằng DC, các thành phần dao động AC bằng không. Quy ước ví dụ này làm tròn điểm giữa về phía dương, như Math.round.|JPEG thực tế có bảng lượng tử theo tần số, mã hóa các hệ số và có thể giảm mẫu màu. Đây là phép tính trên một khối độ sáng, chưa tạo tệp JPEG.',
 ['Với m = 128 thì DC sau dịch là bao nhiêu?','0|128|1024','Mỗi mẫu sau dịch bằng 0, nên tổng cũng bằng 0.'],
 ['Đổi bước lượng tử DC',32,'Khối xám 8 × 8 mức 145, trừ 128, DCT trực chuẩn và bước DC bằng 32. Khôi phục được mức nào?','144|145|146'],
 ({x,y})=>{
  const dc=8*(y-128),k=Math.round(dc/x),out=128+x*k/8,block=v=>pixels(steps(8,()=>Array(8).fill(v)))
  return [
   ['C₀₀ = Σ (m − 128) / 8',`Mỗi điểm sau dịch bằng ${y} − 128 = ${y-128}. Lấy 64 × (${y-128}) / 8 được DC bằng ${dc}.`,block(y),dc],
   ['K = round(DC / q)',`Chia ${dc} cho ${x} được ${value(dc/x)}. Làm tròn được ${k}, nhân lại bước cho DC mới bằng ${k*x}.`,table([['DC','q','K','K × q'],[dc,x,k,k*x]],1,2),k],
   ['m′ = 128 + Kq/8',`Mức phục hồi là 128 + (${k*x})/8 = ${out}. Mỗi điểm đổi ${value(out-y)} mức so với ${y}.`,block(out),out]
  ]
 },{results:['Hệ số DC','Chỉ số lượng tử','Mức xám khôi phục'],
    needs:[627,643],alias:'JPEG discrete cosine transform compression DC quantization'})

teach(646,'Đối sánh mẫu bằng sai khác tuyệt đối',
 'Tìm trong một dải ảnh nơi giống mẫu ba ô nhất. Ánh sáng thay đổi có làm điểm khớp ban đầu xấu đi?',
 [number('Mức ô thứ ba',70,0,150,10),second('Độ sáng mẫu giữa',100,40,150,10)],
 'Trượt mẫu qua mọi cửa sổ vừa đủ.|Cộng trị tuyệt đối của các sai khác.|Chọn vị trí có tổng nhỏ nhất.',
 'S[j] = Σᵢ |I[j+i] − T[i]|     j* = arg min S[j]',
 'Tại mỗi vị trí bắt đầu j, so từng ô với mẫu T. Nếu nhiều vị trí hòa, chọn vị trí đầu tiên tính từ 0.',
 'Tổng sai khác tuyệt đối (SAD) là chi phí của một phép đối sánh. Giá trị 0 nghĩa là trùng từng ô. Phép trượt ở đây không đệm ngoài ảnh.|Một thay đổi về ánh sáng, tỷ lệ hoặc góc quay có thể làm sai khác tăng dù vẫn là cùng vật. Có thể cần chuẩn hóa hoặc dùng đặc trưng bền vững hơn.',
 ['Dải 6 ô, mẫu 3 ô, bước 1. Có mấy vị trí hợp lệ?','4|3|6','Chỉ số bắt đầu chạy từ 0 tới 6 − 3.'],
 ['Đỉnh sáng khớp mẫu',{x:130,y:130},'Dải [0,20,130,20,90,20], mẫu [20,130,20]. Bắt đầu từ chỉ số 0, vị trí nào có SAD thấp nhất?','1|2|3'],
 ({x,y})=>{
  const a=[0,20,x,20,90,20],t=[20,y,20],cost=steps(4,j=>sum(t.map((v,i)=>Math.abs(v-a[i+j])))),j=cost.indexOf(Math.min(...cost))
  return [
   ['N − M + 1',`Dải 6 ô có 4 cửa sổ vừa mẫu [20, ${y}, 20]. Bắt đầu với ba ô [0, 20, ${x}].`,pixels([a],[0,1,2]),4],
   ['S[0] = 20 + |20 − T₁| + |I₂ − 20|',`Vị trí 0 tốn 20 + ${Math.abs(20-y)} + ${Math.abs(x-20)} = ${cost[0]}. Lặp cho ba vị trí kế tiếp.`,bars(range(4),cost,0),cost[0]],
   ['j* = arg min S',`Chi phí nhỏ nhất là ${cost[j]}, đạt lần đầu ở chỉ số ${j}. Cửa sổ được chọn là [${a.slice(j,j+3).join(', ')}].`,pixels([a],[j,j+1,j+2]),j]
  ]
 },{results:['Số vị trí thử','Tổng sai khác tại vị trí 0','Vị trí khớp tốt nhất'],
    needs:[625],alias:'SAD template matching sliding window'})

teach(647,'Phân biệt góc và cạnh bằng Harris',
 'Một cửa sổ thay đổi mạnh theo một hướng có đủ để gọi là góc? So sánh hai trị riêng của ma trận cấu trúc.',
 [number('Trị riêng thứ hai',1,0,10),second('Trị riêng thứ nhất',8,0,10)],
 'Đọc hai mức biến thiên chính.|Trừ phần phạt theo bình phương tổng.|Đối chiếu đáp ứng với ngưỡng góc.',
 'R = λ₁λ₂ − 0,04(λ₁ + λ₂)²',
 'Tích hai trị riêng là định thức, tổng của chúng là vết ma trận. Bình phương tổng rồi nhân 0,04 trước khi trừ.',
 'Ma trận cấu trúc tổng hợp tích của các thành phần gradient trong cửa sổ. Khi dịch dọc một cạnh thẳng, ảnh ít đổi. Quanh một góc rõ, dịch theo nhiều hướng đều làm ảnh đổi.|Ở đây chỉ xét đáp ứng R tại một điểm, chọn ngưỡng minh họa R > 5. Để lấy danh sách góc, còn cần tìm cực đại cục bộ và chọn thang đo.',
 ['Cả hai trị riêng gần 0 gợi ý vùng nào?','Vùng phẳng|Góc rõ|Cạnh rất mạnh','Không có hướng nào cho biến thiên đáng kể.'],
 ['Hai hướng biến thiên cân bằng',{x:5,y:5},'Hai trị riêng đều bằng 5. Với hệ số Harris 0,04, đáp ứng R bằng bao nhiêu?','21|24|25'],
 ({x,y})=>{
  const prod=x*y,penalty=.04*(x+y)**2,r=prod-penalty
  return [
   ['det = λ₁ λ₂',`Hai trị riêng ${y} và ${x} cho định thức ${y} × ${x} = ${prod}.`,bars(['λ₁','λ₂'],[y,x]),prod],
   ['Phạt = 0,04 × tr²',`Vết là ${x+y}. Phần phạt bằng 0,04 × ${x+y}² = ${value(penalty)}.`,bars(['Tích','Phạt'],[prod,penalty],1),penalty],
   ['R = det − phạt',`Đáp ứng ${prod} − ${value(penalty)} = ${value(r)}. Điểm này ${r>5?'qua':'chưa qua'} ngưỡng góc R > 5.`,bars(['R','Ngưỡng'],[r,5],0),r]
  ]
 },{results:['Định thức','Số hạng phạt','Điểm Harris'],
    needs:[636,599],alias:'Harris corner structure tensor'})


function stereoScene(b,{x,y},k,s){
 const {d,line,group,box,ball,label,go,tip}=b
 d.view(-19,30,1.27,14)
 const half=y/8,depth=1.25*y/x,point=[0,1.36,1-depth]
 for(const side of [-1,1]){
  const c=side<0?'#55ccad':'#8ec5ed',u=side*half
  const g=group(u,0,1,{...go(side===-1?0:1),id:'cam'+side})
  box(0,1.36,.14,.92,.73,.65,c,g)
  ball(0,1.36,-.2,.27,'#163944',g)
  label(0,.54,.07,side<0?'Trái':'Phải',.42,c,g)
  if(side===-1||k)line([u,1.36,1],point,.046,c)
 }
 line([-half,.16,1],[half,.16,1],.04,'#54728c')
 const g=group(...point,{...go(2),id:'object'})
 ball(0,0,0,.27,'#ffc04c',g)
 label(0,.62,0,k===2?s.result+' cm':'P',.52,'#ffdc94',g)
 if(k===2)line([0,.16,1],[0,.16,point[2]],.045,'#ffc04c')
 tip('Xoay nhìn từ trên xuống. Trục sâu đã thu ngắn.')
}
teach(648,'Đo chiều sâu bằng hai camera',
 'Hai camera đặt ngang và đã căn chỉnh cùng nhìn điểm P. Khi P hiện xa nhau hơn trên hai ảnh, vật gần hay xa hơn?',
 [number('Độ lệch d (px)',10,5,25,5),second('Khoảng B (cm)',12,8,16,4)],
 'Đo khoảng cách giữa hai tâm camera.|Đối sánh điểm để tìm thị sai.|Dùng hai tam giác đồng dạng suy ra độ sâu.',
 'd = u trái − u phải     Z = fB / d',
 'Nhân tiêu cự theo pixel với khoảng cách hai tâm, rồi chia cho độ lệch theo pixel. Kết quả cùng đơn vị với khoảng cách hai tâm.',
 'Hai camera lỗ kim có cùng tiêu cự 200 px, trục song song và ảnh đã hiệu chỉnh về cùng hàng, cùng gốc tọa độ chính. Thị sai là chênh lệch hoành độ của cùng một điểm.|Vật xa cho thị sai nhỏ nên sai số một pixel có thể làm Z sai nhiều. Với d bằng 0, công thức không cho độ sâu hữu hạn. Hình thu ngắn trục sâu để thấy hai tia.',
 ['Giữ B và f, tăng d gấp đôi thì Z thế nào?','Giảm một nửa|Gấp đôi|Không đổi','Thị sai nằm ở mẫu số.'],
 ['Giao điểm hai tia',{x:20,y:8},'Hai camera song song cách nhau 8 cm, tiêu cự 200 px. Cùng một điểm có độ chênh tọa độ ngang 20 px giữa hai ảnh đã căn chỉnh. Độ sâu bằng bao nhiêu cm?','80|160|8'],
 ({x,y})=>[
  ['B = '+y+' cm',`Đặt hai tâm cách nhau ${y} cm. Camera trái có tiêu cự 200 px và thấy điểm P tại u = ${value(150+x/2)} px.`,null,y],
  ['d = u trái − u phải',`Tìm thấy cùng điểm ở ảnh phải tại u = ${value(150-x/2)} px. Thị sai bằng ${value(150+x/2)} − ${value(150-x/2)} = ${x} px.`,null,x],
  ['Z = 200 × B / d',`Hai tia gặp nhau ở độ sâu 200 × ${y} / ${x} = ${200*y/x} cm. Tỷ số B/Z bằng d/200.`,null,200*y/x]
 ],{results:[['Khoảng cách hai camera','cm'],['Độ lệch ảnh','px'],['Độ sâu','cm']],
    needs:[652,646],scene:stereoScene,alias:'stereo disparity triangulation depth thị sai'})

teach(649,'Từ ngưỡng sáng đến hộp bao',
 'Một vệt khác lọt qua ngưỡng có thể làm hộp bao rộng thêm bao nhiêu? Thử tìm tất cả điểm sáng trong ảnh nhỏ.',
 [number('Ngưỡng T',130,40,220,10),second('Đốm rời',90,20,220,10)],
 'Tạo mặt nạ từ độ sáng.|Xác định hai cực trị của mỗi tọa độ.|Đo diện tích hộp bao kể cả các ô tối.',
 'w = xₘₐₓ − xₘᵢₙ + 1     h = yₘₐₓ − yₘᵢₙ + 1     S = wh',
 'Vì đếm cả hai đầu và dùng tọa độ nguyên, mỗi độ dài bằng hiệu cộng một. Nhân hai độ dài để có diện tích theo số ô.',
 'Mô hình này dùng một hộp duy nhất bao quanh mọi điểm đạt ngưỡng. Tách từng miền liên thông trước khi tính cực trị sẽ cho hộp riêng từng miền.|Hộp theo độ sáng không cho biết tên vật hay độ tin cậy của lớp. Hệ phát hiện có học như YOLO dự đoán cả vị trí lẫn điểm lớp dựa vào dữ liệu huấn luyện.',
 ['Một ô sáng duy nhất cho diện tích hộp bao nào?','1|0|2','Hai hiệu tọa độ bằng 0, mỗi chiều vẫn có một ô.'],
 ['Đốm rời kéo rộng hộp',{x:150,y:170},'Bốn ô sáng nằm tại cột 1, 2 và hàng 1, 2. Có thêm ô (4; 0) cùng đạt ngưỡng. Hộp bao chung có mấy ô?','12|5|6'],
 ({x,y})=>{
  const a=[[0,0,0,0,y],[0,230,230,0,0],[0,230,230,0,0]]
  const lit=a.flat().flatMap((v,i)=>v>=x?[i]:[]),top=Math.floor(Math.min(...lit)/5),right=Math.max(...lit.map(i=>i%5))
  const area=(3-top)*right,inside=range(15).filter(i=>i>=5*top&&i%5>=1&&i%5<=right)
  return [
   ['M = I ≥ T',`Ngưỡng ${x} giữ ${lit.length} điểm. Đốm mức ${y} ở góc phải ${y>=x?'cũng đạt':'thấp hơn'} ngưỡng.`,pixels(a,lit),lit.length],
   ['min, max theo từng trục',`Các cột chạy từ 1 đến ${right}, các hàng từ ${top} đến 2. Cộng 1 vào mỗi hiệu.`,table([['Trục','Min','Max','Số ô'],['x',1,right,right],['y',top,2,3-top]]),pair(right,3-top)],
   ['S = w × h',`Hộp rộng ${right}, cao ${3-top} nên có ${area} ô, gồm ${area-lit.length} ô dưới ngưỡng. Chưa có nhãn vật thể.`,pixels(a,inside),area]
  ]
 },{results:['Số điểm đạt ngưỡng',['Chiều rộng và chiều cao','px'],['Diện tích hộp','px²']],
    needs:[638,642],alias:'bounding box detection threshold object localization'})

teach(650,'Đo độ khớp của hai mặt nạ',
 'Dự đoán đúng rất nhiều điểm nền có đủ để kết luận phân đoạn tốt? Đo trực tiếp phần trùng của vùng cần tìm.',
 [number('Cột bắt đầu',2,0,4),second('Độ rộng',3,1,4)],
 'Đếm tiền cảnh trong nhãn chuẩn và dự đoán.|Tìm phần giao của hai mặt nạ.|Chia hai lần giao cho tổng kích thước.',
 'Dice = 2|A ∩ B| / (|A| + |B|)',
 'A là vùng chuẩn, B là vùng dự đoán. Một ô trùng đóng góp hai đơn vị ở tử vì được đếm ở cả hai vùng dưới mẫu.',
 'Dice nằm trong khoảng từ 0 đến 1 khi có ít nhất một vùng khác rỗng. Điểm đúng nền không đi vào công thức. Khi cả hai vùng rỗng, phải nêu quy ước riêng trước khi tổng hợp.|Ở bài này mỗi mặt nạ chiếm một hàng, đánh số cột từ 0. Với ảnh nhiều lớp có thể tính riêng cho từng lớp rồi công bố cách lấy trung bình.',
 ['Thêm 100 ô đúng nền vào cả hai mặt nạ làm Dice đổi thế nào?','Không đổi|Tăng 100 lần|Về 0','Số ô tiền cảnh và phần giao đều giữ nguyên.'],
 ['Hai dải lệch một ô',{x:1,y:4},'Trên cùng một hàng, vùng chuẩn chiếm cột 2 đến 5, vùng dự đoán chiếm cột 1 đến 4, tính cả hai đầu. Hệ số Dice bằng bao nhiêu?','0,75|0,6|0,375'],
 ({x,y})=>{
  const a=steps(8,i=>+(i>=2&&i<6)),b=steps(8,i=>+(i>=x&&i<x+y)),both=a.map((v,i)=>v*b[i]),n=sum(both),d=2*n/(4+y)
  return [
   ['|A| + |B| = 4 + '+y,`Hàng trên có 4 ô chuẩn, hàng dưới dự đoán ${y} ô từ cột ${x}. Tổng kích thước bằng ${4+y}.`,pixels([a,b],-1,1),4+y],
   ['Giao = A AND B',`Có ${n} cột cùng nhận giá trị 1 ở hai hàng. Đó là ${n} ô dự đoán đúng tiền cảnh.`,strip(both),n],
   ['Dice = 2 × giao / tổng',`Nhân đôi phần giao được ${2*n}, chia cho ${4+y} thu được Dice = ${value(d)}.`,bars(['Chuẩn','Đoán','Trùng'],[4,y,n],2),d]
  ]
 },{results:[['Tổng diện tích hai mặt nạ','ô'],['Diện tích giao','ô'],'Hệ số Dice'],
    needs:[579,140],alias:'Dice coefficient F1 mask semantic segmentation'})

teach(651,'Giải thích dự đoán bằng che vùng',
 'Một bộ phân loại chấm ảnh được 0,9. Che từng vùng bằng màu nền làm điểm lớp đang xét đổi ra sao?',
 [choose('Vùng che','Trên trái','Trên phải','Dưới trái','Dưới phải'),second('Điểm sau (%)',55,0,100,5)],
 'Cố định lớp cần giải thích.|Thay từng vùng riêng bằng nền.|So điểm giảm giữa các lần chạy.',
 'Δᵢ = s(I) − s(I khi che vùng i)',
 'Lấy điểm gốc trừ điểm của cùng một lớp sau khi che. Chênh lệch dương nghĩa là điểm giảm khi thiếu vùng ấy.',
 'Bản đồ che vùng là một cách giải thích cục bộ. Ta dùng bảng điểm giả định của bốn lần chạy riêng, cho phép sửa một kết quả. Ba vùng kia giữ điểm mẫu.|Điểm giảm nhiều cho thấy độ nhạy với thao tác che cụ thể. Cách tô vùng, tương tác giữa vùng và ảnh ngoài phân phối có thể đổi kết luận. Thử nghiệm này không chứng minh nhân quả.',
 ['Nếu che xong điểm tăng, Δ mang dấu gì?','Âm|Dương|Luôn bằng 0','Ta lấy điểm trước trừ điểm sau.'],
 ['Khi nền gây nhiễu',{x:3,y:95},'Điểm lớp tăng từ 0,90 lên 0,95 khi che vùng dưới phải. Lấy điểm trước khi che trừ điểm sau khi che, Δ bằng bao nhiêu?','−0,05|0,05|0,95'],
 ({x,y})=>{
  const scores=[55,80,40,85];scores[x]=y
  const diffs=scores.map(v=>(90-v)/100),names=['T1','T2','D1','D2'],a=[180,80,240,160]
  return [
   ['s(I) = 0,90',`Chọn ô ${names[x]} trong lưới 2 × 2. Điểm gốc của lớp đang theo dõi là 0,90 (90%).`,pixels([a.slice(0,2),a.slice(2)],x),.9],
   ['Đổi một ô thành nền',`Lần chạy với ô ${names[x]} bị che cho ${y}%. Mỗi cột là một lần thử riêng trên ảnh gốc.`,bars(names,scores,x),y/100],
   ['Δ = 0,90 − s đã che',`Ô ${names[x]} cho Δ = 0,90 − ${value(y/100)} = ${value(diffs[x])}. Chênh lệch lớn nhất trong bảng là ${value(Math.max(...diffs))}.`,bars(names,diffs,x),diffs[x]]
  ]
 },{results:['Điểm ban đầu','Điểm sau khi che','Mức giảm điểm'],
    needs:[35],alias:'XAI occlusion sensitivity explainable AI bản đồ độ nhạy'})

teach(652,'Chiếu điểm qua camera lỗ kim',
 'Vật đứng lệch trục quang học 20 cm. Nếu đưa vật ra xa gấp đôi, ảnh của nó dịch về tâm bao nhiêu?',
 [number('Độ sâu Z (cm)',100,50,250,25),second('Tiêu cự f (px)',200,100,300,50)],
 'Đặt tâm máy và điểm trong mặt cắt.|Chia độ lệch cho độ sâu.|Đổi sang pixel và cộng tâm ảnh.',
 'u = cₓ + fX/Z',
 'Lấy tọa độ ngang bên phải trục chia độ sâu, nhân tiêu cự theo pixel rồi cộng hoành độ tâm ảnh.',
 'Xét mặt phẳng qua trục quang học và điểm. Hai tam giác đồng dạng cho cùng tỷ lệ giữa độ lệch ngang và độ sâu. Ta dùng mặt phẳng ảnh ảo phía trước máy để tránh đảo ảnh.|Hình là mặt cắt với độ sâu trên trục ngang và độ lệch trên trục đứng. Camera thật còn cần hiệu chỉnh méo ống kính và ước lượng tham số trong.',
 ['Giữ X, f, cₓ và tăng Z gấp đôi làm u − cₓ ra sao?','Giảm một nửa|Tăng gấp đôi|Không đổi','Độ sâu là mẫu số của phần lệch khỏi tâm.'],
 ['Vị trí trên cảm biến',{x:200,y:150},'Tâm ảnh ở cột 160, X = 20 cm, Z = 200 cm, f = 150 px. Điểm chiếu ở cột nào?','175|15|190'],
 ({x,y})=>{
  const slope=20/x,u=160+y*slope
  const scene=plot([[[0,0],[x,20],[x,0]],[[40,0],[40,40*slope]]],[[x,20,'P'],[40,40*slope,'Q']],{equal:true,axes:['Độ sâu Z (cm)','Độ lệch X (cm)']})
  return [
   ['P = (Z, X)',`Mặt cắt có P ở độ sâu ${x} cm và lệch 20 cm. Tia từ tâm máy qua P cắt đường Z = 40 tại Q.`,scene,x],
   ['X/Z = X tại Q / 40',`Tỷ lệ 20 / ${x} = ${value(slope)}. Tại Q, độ lệch bằng 40 nhân tỷ lệ này, xấp xỉ ${value(40*slope)} cm.`,scene,slope],
   ['u = 160 + f × X/Z',`Độ lệch theo pixel là ${y} × 20 / ${x} ≈ ${value(y*slope)}. Cộng tâm 160 cho cột ${value(u)}.`,bars(['Tâm','Điểm'],[160,u],1),u]
  ]
 },{results:[['Độ sâu','cm'],'Tỉ lệ lệch trên độ sâu',['Hoành độ trên ảnh','px']],
    needs:[625],alias:'pinhole camera projection perspective focal length'})
