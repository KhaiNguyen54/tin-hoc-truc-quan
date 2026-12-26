// Each cost describes the algorithm. Snapshots stored for replay are excluded.
function algorithm(cost,...lesson){
 const l=lab(...lesson)
 l.complexity=cost
}
algorithm(['Θ(n) với n ≥ 1','Θ(1) ngoài dãy vào',
 'Mỗi cặp sau khởi tạo dùng đúng ba phép so. Chỉ giữ hai ứng viên và một cặp tạm. Đếm cả trường hợp n lẻ và n = 1.'],
 542,'Bất biến và tìm min, max theo cặp','loop invariant min max pairwise comparisons correctness proof tournament',
 'Để tìm cả số nhỏ nhất và lớn nhất, có cần so mỗi phần tử mới với cả hai cực trị?',
 'Khởi tạo từ một phần tử lẻ hoặc so cặp đầu.|So hai phần tử trong cặp rồi tách nhỏ, lớn.|Cập nhật hai cực trị và kiểm tra bất biến.',
 'khởi tạo min, max|for (a,b) trong phần còn lại|  lo, hi = xếp cặp(a,b)|  min = nhỏ hơn(min,lo)|  max = lớn hơn(max,hi)',
 'C(n) = ⌈3n/2⌉ − 2 với n ≥ 1\nBất biến sau i phần tử là min = min(A[0…i)), max = max(A[0…i)).',
 'Bất biến vòng lặp là mệnh đề luôn đúng tại cùng một điểm trong mỗi lượt. Lúc khởi tạo, một phần tử làm cả hai cực trị hoặc cặp đầu đã được xếp. Giả sử bất biến đúng trên phần đã xử lý.|Trong cặp mới lo ≤ hi. Chỉ lo mới có thể hạ min nhiều hơn và chỉ hi mới có thể nâng max nhiều hơn. Cập nhật xong, bất biến đúng trên phần dài thêm hai. Khi duyệt hết thì đó chính là hậu điều kiện. Phần tử trùng không phá chứng minh.',
 'Dãy 5, 1, 4, 2, 8, 3. So 5 với 1 cho min = 1, max = 5. Tốn 1 phép so.|Cặp 4, 2 cho lo = 2, hi = 4. Thêm 3 phép so, giữ nguyên hai cực trị.|Cặp 8, 3 nâng max lên 8. Tổng 7 phép so thay cho 2 × 5 = 10 khi kiểm tra riêng từng cực trị.',
 quiz('Dãy có 5 số. Phương pháp theo cặp dùng bao nhiêu lần so?','5|6|8',1,'Khởi tạo bằng một số, hai cặp còn lại tốn 2 × 3 = 6.'),
 [num('n','Độ dài',6,1,8),num('x','Số đầu',5,0,9)],['n',5,'Chuyển sang độ dài lẻ. Vì sao lần khởi tạo không cần phép so?'],
 ({n,x})=>{
  const a=[x,1,4,2,8,3,6,7].slice(0,n),out=[]
  let i=n%2?1:2,min=Math.min(...a.slice(0,i)),max=Math.max(...a.slice(0,i)),count=i-1
  function add(line,msg,lo,hi){out.push(frame(line,msg,{a,i,min,max,count,lo,hi},'Nhỏ '+min,'Lớn '+max,'So '+count))}
  add(0,'Dùng '+i+' số đầu. Min = '+min+', max = '+max+'.')
  while(i<n){
   const [u,v]=a.slice(i,i+2),lo=Math.min(u,v),hi=Math.max(u,v)
   count++;add(2,'So '+u+' và '+v+'. Cặp có hai biên '+lo+', '+hi+'.',lo,hi)
   min=Math.min(min,lo);count++;add(3,'So số nhỏ trong cặp với min. Min mới '+min+'.',lo,hi)
   max=Math.max(max,hi);count++;i+=2;add(4,'Max = '+max+'. Bất biến đúng cho '+i+' phần tử đầu.')
  }
  add(4,'Đã xét cả dãy. Tiết kiệm '+(2*(n-1)-count)+' phép so với cách quét hai lần.')
  return out
 },
 (b,{n},k,s)=>{
  b.tip('Chạm phần tử để chọn độ dài tiền tố. Chạm min hoặc max để tua.')
  b.row(-1.77,s.a,-1,i=>stepPick(b,'n',i+1,'Xét '+(i+1)+' số'),i=>i<s.i?mint:i<s.i+2&&s.lo!=null?gold:steel)
  meters(b,[['Min',s.min,mint,b.go(0)],['Cặp',s.lo==null?'—':s.lo+' ≤ '+s.hi,gold,b.go(k+1)],['Max',s.max,blue,b.go(99)]])
 })

algorithm(['Thêm cuối Θ(1) khấu hao khi gấp đôi, Θ(n) xấu nhất cho một lần','Θ(n) cho mảng và bản chép khi tăng sức chứa',
 'Tổng các lần chép khi gấp đôi là chuỗi hình học 1 + 2 + 4 + … < 2n. Nếu tăng từng ô, tổng là n(n − 1)/2. Khấu hao xét cả chuỗi, không giả định đầu vào ngẫu nhiên.'],
 543,'Phân tích khấu hao của mảng động','amortized aggregate dynamic array resize doubling vector',
 'Một lần thêm cuối có thể phải chép cả mảng. Vì sao vẫn có thể nói chi phí khấu hao là hằng số?',
 'Bắt đầu bằng một ô trống.|Khi đầy, cấp mảng lớn hơn và chép phần đang dùng.|Cộng chi phí chép và ghi mới, chia cho số lần thêm.',
 'n = 0, sức_chứa = 1|nếu đầy: tăng sức_chứa|  sao chép n phần tử|ghi mới rồi tăng n',
 'T(n) = n + Σ số ô chép ở các lần tăng\nGấp đôi ⇒ T(n) < 3n. Tăng 1 ⇒ T(n) = n(n+1)/2.',
 'Khấu hao dùng tổng chi phí của cả chuỗi chia số thao tác. Bài tính một đơn vị cho mỗi lần chép phần tử cũ hoặc ghi phần tử mới, bỏ qua thời gian bộ cấp phát và giải phóng.|Tăng gấp đôi dành một phần chỗ trống để nhiều lần thêm sau không phải sao chép. Cần phân biệt giới hạn tổng với độ trễ một lần: hệ thống có hạn chót vẫn có thể gặp một lần thêm rất đắt.',
 'Thêm 8 số khi sức chứa đầu 1. Các lần tăng thành 2, 4, 8 chép 1, 2, 4 phần tử.|Tổng 8 lần ghi mới và 7 lần chép, chi phí 15. Trung bình 15/8 = 1,875.|Nếu luôn tăng một ô thì chép 1 + … + 7 = 28. Tổng 36, trung bình 4,5.',
 quiz('Đang có 4 số trong mảng đầy 4 ô. Khi gấp đôi, thêm số thứ năm tốn bao nhiêu đơn vị?','1|4|5',2,'Chép 4 số cũ rồi ghi 1 số mới.'),
 [opt('linear','Tăng','Gấp đôi','Thêm 1'),num('n','Số lần',8,1,8)],['linear',1,'Đổi cách tăng sức chứa và so tổng số ô phải chép.'],
 ({linear,n})=>{
  let cap=1,copies=0
  return range(n+1).map(i=>{
   const copy=i>cap?cap:0
   if(copy){copies+=copy;cap=linear?cap+1:cap*2}
   const cost=i+copies,avg=i?cost/i:0
   return frame(!i?0:copy?2:3,!i?'Mảng rỗng có một ô.':(copy?'Mảng đầy. Tăng lên '+cap+' ô, chép '+copy+' số. ':'Còn ô trống. ')+'Ghi phần tử '+i+'.',
    {cap,copies,copy,cost,avg,i},'Chép '+copies,'Tổng '+cost,'TB '+fmt(avg))
  })
 },
 (b,p,k,s)=>{
  b.tip('Chạm một ô để đến lượt thêm tương ứng. Chạm bộ đếm chép để đổi chính sách.')
  b.row(-1.74,range(s.cap).map(i=>i<k?i+1:'·'),k-1,i=>b.go(i+1),i=>i<s.copy?orange:i<k?mint:steel)
  meters(b,[['Sức chứa',s.cap,blue,b.go(0)],['Chép lượt này',s.copy,orange,b.flip('linear')],['Tổng',s.cost,mint,b.go(99)]])
 })

algorithm(['Kỳ vọng O(1) khi phân bố tốt và hệ số tải bị chặn dưới 1. Xấu nhất Θ(m).','Θ(m) cho bảng và Θ(1) lúc dò',
 'Dò tuyến tính tạo cụm khóa liền nhau. Khi bảng gần đầy có thể phải dò toàn bộ m ô. Tổng n lần chèn có thể lên đến Θ(n²) nếu mọi khóa đụng nhau.'],
 544,'Bảng băm và dò tuyến tính','hash table linear probing collision open addressing load factor modulo',
 'Nhiều khóa cùng chọn một ô. Nếu dịch sang ô trống kế tiếp thì khi tìm lại phải bắt đầu từ đâu?',
 'Chia khóa lấy dư để chọn ô đầu.|Gặp khóa khác thì tiến một ô, vòng về 0 nếu cần.|Dừng ở khóa đúng, ô chưa dùng hoặc sau đủ m lần.',
 'i = khóa mod m|lặp tối đa m lần|  nếu trống hoặc bằng: dừng|  i = (i + 1) mod m',
 'h(k,j) = (k mod m + j) mod m, 0 ≤ j < m\nHệ số tải α = n/m',
 'Bảng địa chỉ mở lưu khóa ngay trong mảng. Va chạm chỉ có nghĩa hai khóa cùng vị trí xuất phát. Phải so khóa thật tại mỗi lần dò. Tìm và chèn dùng cùng thứ tự dò để không bỏ sót khóa.|Bài không xóa khóa. Nếu có xóa, cần đánh dấu ô đã xóa hoặc sắp lại cụm để phân biệt với ô chưa từng dùng. Một ô trống thật sự đủ để kết luận không có khóa cần tìm.',
 'Bảy ô đánh số 0…6. Chèn 5, 12, 19 đều bắt đầu ở 5. Chúng lần lượt tới 5, 6, 0.|Tìm 19 phải qua ba ô 5 → 6 → 0. Tìm 26 đi tiếp đến ô trống 1 mới dừng.|Hệ số tải là 3/7. Dù còn bốn ô trống, tìm 26 vẫn cần bốn lần dò.',
 quiz('Sau ô 6 trong bảng 7 ô, dò tuyến tính đi tới đâu?','0|1|7',0,'(6 + 1) mod 7 = 0.'),
 [num('key','Tìm',19,1,28),opt('size','Bảng','7 ô','8 ô')],['key',26,'Tìm một khóa vắng mặt có cùng ô đầu. Dừng ở vị trí nào?'],
 ({key,size})=>{
  const m=size?8:7,a=Array(m).fill(null),out=[]
  for(const [step,x] of [5,12,19,key].entries()){
   const find=step===3
   for(let j=0;j<m;j++){
    const i=(x+j)%m,empty=a[i]===null,found=a[i]===x,stop=empty||found
    if(!find&&empty)a[i]=x
    out.push(frame(stop?2:j?3:0,(find?'Tìm ':'Chèn ')+x+' tại ô '+i+'. '+(found?'Đúng khóa.':!empty?'Ô chứa '+a[i]+', dò tiếp.':find?'Ô trống, không có khóa.':'Đặt khóa vào ô.'),
     {a:[...a],x,i,found,find,probes:j+1,step},'Ô đầu '+x%m,'Đang xét '+i,'Lần dò '+(j+1)))
    if(stop)break
   }
  }
  return out
 },
 (b,{size},k,s)=>{
  b.tip('Chạm khóa đã lưu để tìm nó. Chạm ô trống để thay kích thước bảng.')
  const n=s.a.length
  b.row(-1.74,s.a.map(x=>x??'·'),s.i,i=>s.a[i]?stepPick(b,'key',s.a[i],'Tìm '+s.a[i]):b.flip('size'),i=>s.a[i]?mint:steel)
  b.wire([[xx(s.i,n),-1.2],[0,.35]])
  b.tile(0,.68,4.4,(s.find?'Tìm ':'Chèn ')+s.x,s.found?mint:gold,b.go(k+1))
 })

algorithm(['Tìm và chèn O(log n), một phép quay Θ(1)','O(log n) ngăn xếp khi chèn đệ quy',
 'Số nút tối thiểu ở độ cao h thỏa N(h) = 1 + N(h−1) + N(h−2) nên chiều cao chỉ tăng theo log n. Cập nhật chiều cao từ dưới lên, quay tại nút đầu tiên mất cân bằng.'],
 545,'Bốn trường hợp quay cây AVL','AVL balanced binary search tree BST left right rotation LL LR RR RL',
 'Chèn ba khóa theo các thứ tự khác nhau. Làm sao giảm chiều cao mà duyệt giữa vẫn cho cùng dãy tăng?',
 'Chèn theo thứ tự cây tìm kiếm nhị phân.|Tính chênh lệch chiều cao hai cây con.|Quay đơn nếu cùng hướng, quay kép nếu gấp khúc.',
 'chèn lá theo thứ tự khóa|bf = h(trái) − h(phải)|nếu gấp khúc: quay ở con|quay tại gốc mất cân bằng|kiểm tra duyệt giữa',
 'h(rỗng) = 0, h(v) = 1 + max(h_trái, h_phải)\nAVL yêu cầu |bf(v)| ≤ 1 tại mọi nút.',
 'Quay phải đưa con trái lên làm gốc mới và chuyển cây con phải của nó thành cây con trái của gốc cũ. Các khóa nằm giữa hai giá trị vẫn nằm giữa chúng khi duyệt trái, gốc, phải. Quay trái là phép đối xứng.|Trong mẫu ba khóa, LL và RR chỉ cần một phép quay, LR và RL cần hai. Chênh lệch được tính lại sau mỗi thay đổi. Khi triển khai cây lớn nên lưu chiều cao ở từng nút thay vì tính lại cả cây.',
 'Chèn 30, 10, 20. Khóa 20 nằm bên phải 10 trong cây con trái của 30. Gốc có bf = 2.|Quay trái tại 10. Nút 20 thay 10 và có con trái là 10. Lúc này đường đi từ 30 là trái, trái.|Quay phải tại 30. Gốc 20, hai con 10 và 30. Chiều cao giảm từ 3 xuống 2, duyệt giữa vẫn là 10, 20, 30.',
 quiz('Chèn 30, 10, 20 tạo trường hợp nào?','LL|LR|RL',1,'Từ 30 đi trái tới 10, rồi phải tới 20.'),
 [opt('mode','Thứ tự','LR','LL','RR','RL')],['mode',1,'Đổi sang LL. Cần quay ở nút con trước không?'],
 ({mode})=>{
  const keys=[[30,10,20],[30,20,10],[10,20,30],[10,30,20]][mode]
  const h=t=>t?1+Math.max(h(t.l),h(t.r)):0
  const bf=t=>h(t.l)-h(t.r)
  const rotate=(t,d)=>{
   const other=d==='l'?'r':'l',u=t[d]
   t[d]=u[other];u[other]=t
   return u
  }
  let root,turns=0
  const out=[]
  function emit(line,msg){
   const nodes=[],order=[]
   function visit(t,x,depth){
    if(!t)return
    const delta=2.84/2**depth
    nodes.push({v:t.v,x,depth,bf:bf(t),l:t.l?.v,r:t.r?.v})
    visit(t.l,x-delta,depth+1);order.push(t.v);visit(t.r,x+delta,depth+1)
   }
   visit(root,0,0)
   out.push(frame(line,msg,{nodes,order,root:root.v,turns,height:h(root)},'Cao '+h(root),'bf gốc '+bf(root),'Quay '+turns))
  }
  for(const v of keys){
   let t=root
   if(!t)root={v}
   else while(t){
    const d=v<t.v?'l':'r'
    if(!t[d]){t[d]={v};break}
    t=t[d]
   }
   emit(0,'Chèn '+v+'. Dãy vào '+keys.join(', ')+'.')
  }
  const d=bf(root)>0?'l':'r',other=d==='l'?'r':'l'
  emit(1,'bf gốc = '+bf(root)+'. Cần cân bằng.')
  if(bf(root)*bf(root[d])<0){
   const before=root[d].v
   root[d]=rotate(root[d],other);turns++
   emit(2,'Quay '+(other==='r'?'trái':'phải')+' tại '+before+' để hai cạnh cùng hướng.')
  }
  const old=root.v
  root=rotate(root,d);turns++
  emit(3,'Quay '+(d==='l'?'phải':'trái')+' tại '+old+'. Gốc mới '+root.v+'.')
  emit(4,'Duyệt giữa cho 10, 20, 30. Tất cả hệ số cân bằng bằng 0.')
  return out
 },
 (b,p,k,s)=>{
  b.tip('Chạm nút cây để tiến từng bước. Chạm dãy khóa để đổi thứ tự chèn.')
  const point=t=>[t.x,-2.15+1.37*t.depth]
  for(const t of s.nodes){
   for(const key of [t.l,t.r])if(key)link(b,point(t),point(s.nodes.find(u=>u.v===key)),false)
   station(b,...point(t),t.v,Math.abs(t.bf)>1?orange:t.depth?blue:mint,{id:'node'+t.v,...b.go(k+1)},.46)
  }
  b.tile(3.28,-2,3.5,['30  10  20','30  20  10','10  20  30','10  30  20'][p.mode],gold,b.flip('mode'))
 })

algorithm(['Cập nhật và lấy tổng tiền tố O(log n)','Θ(n) cho cây, O(1) phụ mỗi lần duyệt',
 'Mỗi bước truy vấn xóa một bit 1 cuối. Cập nhật nhảy đến tổ tiên có đoạn dài hơn. Số bước bị chặn bởi số bit của chỉ số.'],
 546,'Cây Fenwick và tổng tiền tố','Binary Indexed Tree BIT Fenwick lowbit prefix sum point update',
 'Tổng bảy phần tử đầu có thể lấy từ đúng ba ô phụ. Mỗi ô chứa đoạn nào?',
 'Đánh số từ 1. Ô i lưu lowbit(i) phần tử cuối của tiền tố i.|Khi truy vấn, cộng ô rồi trừ lowbit.|Khi cập nhật, cộng chênh lệch rồi tăng chỉ số theo lowbit.',
 'lowbit(i) = i & (−i)|truy vấn: S += BIT[i]|i -= lowbit(i)|cập nhật: BIT[i] += Δ|i += lowbit(i)',
 'BIT[i] = Σ A[j] với i − lowbit(i) < j ≤ i\nTổng [l,r] = prefix(r) − prefix(l−1)',
 'lowbit giữ đúng bit 1 thấp nhất của chỉ số dương. Khi truy vấn, những đoạn đã cộng nối tiếp nhau từ phải sang trái, không giao nhau và vừa đủ phủ tiền tố cần tìm.|Cập nhật điểm thay đổi mọi ô chứa điểm đó. Chọn chế độ tăng 2 để quan sát đường đi ngược lên các tổ tiên. Chỉ số 0 chỉ làm mốc kết thúc khi truy vấn, không dùng làm điểm cập nhật.',
 'A = [3, 1, 4, 1, 5, 9, 2, 6]. Hỏi prefix(7). BIT[7] = 2 và lowbit(7) = 1, lùi về 6.|BIT[6] = 5 + 9 = 14, lowbit(6) = 2 nên lùi về 4. Tổng tạm 16.|BIT[4] = 3 + 1 + 4 + 1 = 9. Tổng bằng 25. Trừ 4 về 0 thì dừng.',
 quiz('lowbit(6) là bao nhiêu?','1|2|4',1,'6 = 110₂. Bit 1 thấp nhất có giá trị 2.'),
 [num('at','Chỉ số',7,1,8),opt('edit','Thao tác','Tổng','Tăng 2')],['edit',1,'Cập nhật vị trí 7 thêm 2. So địa chỉ các ô cây với đường truy vấn.'],
 ({at,edit})=>{
  const low=i=>i&-i,a=[3,1,4,1,5,9,2,6],tree=range(8).map(j=>totalOfValues(a.slice(j+1-low(j+1),j+1)))
  const out=[],path=[]
  let sum=0
  const emit=(i,line,msg)=>out.push(frame(line,msg,{a:[...a],tree:[...tree],i,sum,path:[...path],len:low(i)},'Ô '+i,'Đã xét '+path.length,edit?'Gốc '+tree[7]:'Tổng '+sum))
  emit(at,0,'Bắt đầu ở '+at+'. Hàng dưới là các tổng đã lưu.')
  if(edit)a[at-1]+=2
  for(let i=at;i>0&&i<=8;i+=edit?low(i):-low(i)){
   path.push(i)
   if(edit)tree[i-1]+=2
   else sum+=tree[i-1]
   emit(i,edit?3:1,'BIT['+i+'] phủ '+(i-low(i)+1)+'…'+i+'. '+(edit?'Tăng lên '+tree[i-1]:'Cộng '+tree[i-1])+'.')
   emit(i,edit?4:2,'lowbit('+i+') = '+low(i)+'. Chỉ số kế là '+(edit?i+low(i):i-low(i))+'.')
  }
  return out
 },
 (b,p,k,s)=>{
  b.tip('Chạm phần tử để chọn chỉ số. Chạm ô BIT để chuyển giữa truy vấn và cập nhật.')
  b.row(-1.71,s.a,-1,i=>stepPick(b,'at',i+1,'Chỉ số '+(i+1)),i=>i>=s.i-s.len&&i<s.i?mint:steel)
  b.row(.65,s.tree,s.i-1,()=>b.flip('edit'),i=>s.path.includes(i+1)?purple:blue)
  b.wire([[xx(s.i-1,8),-1.19],[xx(s.i-1,8),.18]])
 })

algorithm(['Xây Θ(n), truy vấn tổng đoạn hoặc thay một điểm O(log n)','Θ(n) cho cây, O(log n) cho ngăn xếp',
 'Một truy vấn đoạn liên tiếp chỉ tách tiếp tại hai biên. Mỗi mức có số nút cần mở tiếp bị chặn bởi hằng số. Cây cân bằng có O(log n) mức.'],
 547,'Cây đoạn và truy vấn khoảng','segment tree range sum interval point update divide conquer',
 'Khi hỏi tổng một khoảng, nút nào trả ngay kết quả và nút nào còn phải tách?',
 'Xây cây từ bốn lá, nút cha giữ tổng hai con.|Bỏ đoạn rời nhau, lấy ngay đoạn nằm trọn trong truy vấn.|Đoạn giao một phần phải tách xuống hai con.',
 'query(v, l, r)|  nếu rời: trả 0|  nếu nằm trọn: trả tổng[v]|  trả query(trái) + query(phải)',
 'S[l,r] = S[l,m] + S[m+1,r]\nm = ⌊(l+r)/2⌋. Hai đầu đều thuộc đoạn.',
 'Mỗi nút đại diện một đoạn liên tiếp. Con trái và con phải chia chính xác đoạn cha, nên không có phần tử nào bị cộng hai lần. Với phép cộng, đoạn rỗng trả 0. Khi đổi sang phép lấy min phải đổi cả phần tử trung hòa.|Thay một giá trị ở lá chỉ làm thay đổi các tổ tiên của lá đó. Thanh dữ liệu xây lại ví dụ cho dễ kiểm tra. Trong thư viện cây đoạn có thể duy trì cây và cập nhật riêng đường từ lá lên gốc.',
 'Dãy [3,1,4,2] đánh số 0…3. Hỏi [1,3]. Gốc giao một phần nên tách [0,1] và [2,3].|Ở trái, bỏ lá 0 và lấy lá 1 có giá trị 1. Bên phải lấy cả tổng [2,3] bằng 6.|Kết quả 1 + 6 = 7. Không cần xuống lá 2 và 3.',
 quiz('Với truy vấn [1,3], đoạn [2,3] nên được xử lý thế nào?','Bỏ qua|Lấy tổng có sẵn|Luôn xuống hai lá',1,'Cả hai chỉ số thuộc truy vấn và nút đã lưu tổng.'),
 [opt('span','Hỏi','1…3','0…3','1…2','3…3'),num('x','A[2]',4,0,9)],['span',1,'Hỏi toàn mảng. Cần vào bao nhiêu nút?'],
 ({span,x})=>{
  const [l,r]=[[1,3],[0,3],[1,2],[3,3]][span],tree=[6+x,4,2+x,3,1,x,2],out=[],used=[],skip=[]
  let sum=0
  const emit=(i,line,msg)=>out.push(frame(line,msg,{tree,i,sum,used:[...used],skip:[...skip]},'Hỏi '+l+'…'+r,'Lấy '+used.length+' nút','Tổng '+sum))
  function visit(i,a,z){
   const title='Nút ['+a+','+z+']'
   if(z<l||a>r){skip.push(i);emit(i,1,title+' nằm ngoài nên bỏ.');return}
   if(a>=l&&z<=r){used.push(i);sum+=tree[i];emit(i,2,title+' nằm trọn. Cộng '+tree[i]+'.');return}
   emit(i,3,title+' giao một phần. Mở cả hai con.')
   const mid=(a+z)>>1
   visit(2*i+1,a,mid);visit(2*i+2,mid+1,z)
  }
  emit(-1,0,'Các lá đánh số từ 0. Mỗi nút lưu tổng đoạn dưới nó.')
  visit(0,0,3)
  emit(-1,3,'Cộng các nút đã lấy được '+sum+'.')
  return out
 },
 (b,p,k,s)=>{
  b.tip('Chạm gốc để đổi khoảng. Chạm một nút để xem cách xử lý nó.')
  const point=i=>i===0?[0,-2.16]:i<3?[xx(i-1,2),-.87]:[xx(i-3,4),.64]
  for(let i=1;i<7;i++)link(b,point((i-1)>>1),point(i),i===s.i)
  s.tree.forEach((v,i)=>{
   const action=!i?b.flip('span'):{name:'Tìm nút '+i,click:()=>{
    const j=frames.findIndex(f=>f.state.i===i)
    if(j>=0)b.jump(j)
    else b.jump(frames.length-1)
   }}
   station(b,...point(i),i>=3?(i-3)+' · '+v:v,s.i===i?gold:s.used.includes(i)?mint:s.skip.includes(i)?orange:blue,action,i<3?.42:.57)
  })
 })

algorithm(['Thêm hay tra một khóa dài L mất O(L) với bảng con tra cứu hằng số','O(Σ độ dài từ) nút với bảng chữ cái cố định',
 'Mỗi ký tự ứng với một cạnh. Không liệt kê toàn bộ cây con nếu chỉ cần kiểm tra có tiền tố hay không. Liệt kê mọi kết quả phải trả thêm chi phí theo kích thước đầu ra.'],
 548,'Trie và tìm theo tiền tố','prefix tree trie autocomplete dictionary terminal word',
 'Đã đi hết ký tự truy vấn trong cây. Như vậy có chắc truy vấn là một từ trong từ điển?',
 'Gốc đại diện tiền tố rỗng.|Đi một cạnh theo từng ký tự, dừng khi thiếu cạnh.|Kiểm tra dấu kết thúc tại đúng nút cuối.',
 'u = gốc|for c trong khóa|  nếu thiếu c: trả sai|  u = con(u,c)|trả dấu_kết_thúc[u]',
 'Khớp tiền tố ⇔ tồn tại đường đi đủ L ký tự\nKhớp từ ⇔ khớp tiền tố và nút cuối được đánh dấu.',
 'Trie dùng chung phần đầu của nhiều từ. Ở đây khóa là chuỗi chữ in hoa không dấu, mỗi cạnh tiêu thụ một ký tự. Ký hiệu • trên nút cho biết có từ kết thúc tại đó, kể cả khi nút còn con.|Nếu hết truy vấn ở nút chưa đánh dấu, tìm từ chính xác thất bại nhưng gợi ý theo tiền tố vẫn được. Hết đường trước khi hết truy vấn thì cả hai đều thất bại.',
 'Từ điển BAN, BAT, BE. BAN và BAT dùng chung B, A. Cây có gốc và 5 nút chữ.|Tra BA đi qua hai cạnh. Nút A không đánh dấu nên BA chỉ là tiền tố của hai từ.|Thêm chính từ BA chỉ bật dấu ở A. Cây vẫn có 6 nút, nay BA khớp cả từ.',
 quiz('BAN và BAT đã có trong Trie. Thêm BA cần thêm bao nhiêu nút chữ?','0|1|2',0,'Hai nút B và A đã có. Chỉ cần đánh dấu kết thúc ở A.'),
 [opt('query','Tìm','BA','BAN','BAC','B','BE'),opt('extra','Từ BA','Chưa có','Có')],['extra',1,'Thêm BA làm từ riêng. Có cần vẽ thêm cạnh mới không?'],
 ({query,extra})=>{
  const words=['BAN','BAT','BE',...(extra?['BA']:[])],q=['BA','BAN','BAC','B','BE'][query]
  const nodes=[{t:'',parent:-1,end:false}]
  for(const w of words){
   let i=0
   for(const letter of w){
    const t=nodes[i].t+letter
    let j=nodes.findIndex(a=>a.t===t)
    if(j<0)j=nodes.push({t,parent:i,end:false})-1
    i=j
   }
   nodes[i].end=true
  }
  let i=0,ok=true
  const out=[]
  const emit=(line,msg)=>out.push(frame(line,msg,{nodes,i,ok,match:ok&&nodes[i].end&&nodes[i].t===q,q},
   'Nút '+nodes.length,'Đã đi '+nodes[i].t.length,line===4?nodes[i].end?'Đúng từ':'Tiền tố':ok?'Đang tìm':'Không khớp'))
  emit(0,'Bắt đầu tại gốc. Tìm '+q+'.')
  for(const c of q){
   const j=nodes.findIndex(a=>a.parent===i&&a.t.endsWith(c))
   if(j<0){ok=false;emit(2,'Thiếu cạnh '+c+'. Không có tiền tố '+q+'.');break}
   i=j;emit(3,'Đi theo '+c+'. Đã khớp '+nodes[i].t+'.')
  }
  if(ok)emit(4,(nodes[i].end?'Có từ '+q+'.':'Chỉ khớp tiền tố.')+' Số từ bắt đầu bằng '+q+' là '+words.filter(w=>w.startsWith(q)).length+'.')
  return out
 },
 (b,p,k,s)=>{
  b.tip('Chạm nút A để đổi dấu kết thúc. Chạm các nút khác để chọn truy vấn.')
  const pts=[[-4.9,-.51],[-2.52,-.51],[.34,-1.42],[3.71,-2.12],[3.71,-.52],[.38,.75]]
  s.nodes.forEach(({parent,t,end},i)=>{
   if(i)link(b,pts[parent],pts[i],s.nodes[s.i].t.startsWith(t))
   const choice=['BA','BAN','BAC','B','BE'].indexOf(t)
   const action=i===2?b.flip('extra'):choice<0?b.flip('query'):stepPick(b,'query',choice,'Tìm '+t)
   station(b,...pts[i],i?t.at(-1)+(end?' •':''):'Gốc',s.i===i?s.ok?gold:orange:end?mint:blue,action,.6)
  })
 })

// Dinic's DFS uses a current-arc cursor for each vertex. A residual reverse
// edge exists even when the original graph did not contain the opposite arc.
algorithm(['O(V²E) trong trường hợp tổng quát','O(V + E)',
 'Mỗi lượt BFS xây đồ thị mức trong O(V+E). Dùng con trỏ cạnh hiện tại, một luồng chặn tốn O(VE). Mức của đích tăng sau mỗi pha thành công nên có dưới V pha.'],
 549,'Luồng chặn của Dinic','Dinic Dinitz max flow level graph residual blocking flow BFS DFS',
 'Một lần duyệt theo mức có thể gửi bao nhiêu luồng trước khi phải dựng lại các mức?',
 'BFS trên những cạnh còn sức chứa để gán mức.|DFS chỉ đi tới mức kế và đẩy luồng tới khi bị chặn.|Dựng mức lại, dừng khi đích không còn tới được.',
 'BFS trên mạng dư|while tới được T|  đẩy dọc cạnh tăng đúng 1 mức|  cập nhật dư thuận và ngược|return tổng luồng',
 '0 ≤ f(e) ≤ c(e). Dư thuận = c − f, dư ngược = f\nMột đường đẩy được min sức chứa dư trên đường.',
 'BFS gán cho mỗi đỉnh số cạnh ít nhất tính từ nguồn trong mạng dư. Trong một pha, chỉ giữ các cạnh đi lên đúng một mức. Luồng chặn làm mọi đường trong đồ thị mức có ít nhất một cạnh bão hòa.|Mạng có các cạnh S→A, S→B, A→T, B→T và A→B. Trong hình, mỗi nhãn ghi luồng trên sức chứa. Khi T không còn tới được, phần tới được từ S xác định một lát cắt có sức chứa bằng luồng.',
 'Dung lượng theo thứ tự năm cạnh là 3, 1, 1, 3, 2. Mức S, A, B, T lần lượt 0, 1, 1, 2.|Đẩy 1 qua S A T và 1 qua S B T. Không dùng A→B vì cùng mức. Pha tiếp có đường S A B T dài 3.|Đẩy thêm 2. Hai cạnh ra khỏi S bão hòa nên luồng tối đa bằng 4.',
 quiz('Hai đỉnh A và B cùng mức. DFS của pha hiện tại có dùng A→B không?','Có|Không|Nếu cạnh còn dư',1,'Cạnh phải tới mức lớn hơn đúng 1.'),
 [num('bridge','A → B',2,0,4),num('sa','S → A',3,1,5)],['bridge',0,'Bỏ cạnh giữa. Lát cắt nào giới hạn luồng còn lại?'],
 ({bridge,sa})=>{
  const adj=range(4).map(()=>[]),out=[],arcs=[]
  for(const [u,v,cap] of [[0,1,sa],[0,2,1],[1,3,1],[2,3,3],[1,2,bridge]]){
   const rev={v:u,r:0},e={u,v,cap,r:cap,rev}
   rev.rev=e;adj[u].push(e);adj[v].push(rev);arcs.push(e)
  }
  let flow=0,phases=0
  while(true){
   const level=[0,-1,-1,-1],queue=[0],at=[0,0,0,0],trail=[0]
   for(const u of queue)for(const e of adj[u])if(e.r>0&&level[e.v]===-1){level[e.v]=level[u]+1;queue.push(e.v)}
   function emit(line,msg,path=[]){
    const edges=arcs.map(e=>[e.u,e.v,e.cap-e.r,e.cap])
    out.push(frame(line,msg,{flow,phases,level,edges,path},'Pha '+phases,'Luồng '+flow,'Mức T '+(level[3]<0?'—':level[3])))
   }
   if(level[3]<0){emit(4,'BFS không tới T. Luồng cực đại bằng '+flow+'.');break}
   phases++;emit(0,'BFS gán mức S, A, B, T là '+level.map(v=>v<0?'—':v).join(', ')+'.')
   function send(u,left){
    if(u===3)return left
    for(;at[u]<adj[u].length;at[u]++){
     const e=adj[u][at[u]]
     if(!e.r||level[e.v]!==level[u]+1)continue
     trail.push(e.v)
     const d=send(e.v,Math.min(left,e.r))
     if(d){e.r-=d;e.rev.r+=d;return d}
     trail.pop()
    }
    return 0
   }
   let d
   while((d=send(0,Infinity))){
    flow+=d;emit(3,'Đẩy '+d+' qua '+trail.map(v=>'SABT'[v]).join(' → ')+'. Tổng '+flow+'.',[...trail]);trail.length=1
   }
   emit(1,'Đã chặn mọi đường trong đồ thị mức. Chạy BFS mới.')
  }
  return out
 },
 (b,p,k,s)=>{
  b.tip('Chạm cạnh A–B để đổi dung lượng. Chạm đỉnh để xem bước kế.')
  const pos=[[-4.8,-.63],[0,-2.22],[0,.95],[4.8,-.63]]
  s.edges.forEach(([u,v,f,c],j)=>{
   const a=pos[u],z=pos[v],on=s.path.includes(u)&&s.path.indexOf(v)===s.path.indexOf(u)+1
   link(b,a,z,on)
   b.tile((a[0]+z[0])/2,(a[1]+z[1])/2,1.46,f+'/'+c,on?gold:c&&f===c?orange:cream,j===4?b.flip('bridge'):j===0?b.flip('sa'):b.go(k+1),.28,.74)
  })
  pos.forEach(([x,z],i)=>station(b,x,z,'SABT'[i]+' '+(s.level[i]<0?'–':s.level[i]),s.path.includes(i)?mint:blue,b.go(k+1),.54))
 })

const graphs=[
 [[0,1],[0,2],[0,3],[0,4],[0,5]],
 [[0,1],[1,2],[2,3],[3,4],[4,5]],
 [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]
]
const graphKind=()=>opt('shape','Đồ thị','Sao','Đường','Vòng')
function sixNodes(b,shape,item,active){
 const pts=shape===0?[[0,-.6],[-4.4,.55],[-3,-2.02],[0,-2.23],[3,-2.02],[4.4,.55]]:
  shape===1?range(6).map(i=>[xx(i,6),-.74]):[[-4,-1.88],[0,-1.88],[4,-1.88],[4,.58],[0,.58],[-4,.58]]
 graphs[shape].forEach(([u,v],i)=>link(b,pts[u],pts[v],i===active))
 pts.forEach(([x,z],i)=>station(b,x,z,'ABCDEF'[i],...item(i)))
}
algorithm(['Θ(V + E) cho phép xấp xỉ','Θ(V) để đánh dấu đỉnh',
 'Duyệt cạnh một lần và kiểm tra hai đầu bằng mảng. Phần kiểm chứng trên sáu đỉnh xét riêng 2^V tập con trong O(2^V × (V + E)), không thuộc thuật toán xấp xỉ.'],
 550,'Xấp xỉ 2 cho phủ đỉnh','vertex cover maximal matching factor 2 approximation guarantee lower bound',
 'Một nghiệm hợp lệ tìm rất nhanh nhưng chưa chắc nhỏ nhất. Làm thế nào biết nó tệ hơn tối ưu nhiều nhất bao nhiêu lần?',
 'Xét từng cạnh và chọn nếu hai đầu đều chưa dùng.|Đưa cả hai đầu cạnh được chọn vào tập phủ.|So kích thước tập phủ với cận dưới từ ghép cặp.',
 'C = ∅, M = ∅|for (u,v) trong các cạnh|  nếu u,v đều chưa dùng|    lấy cạnh vào M và hai đầu vào C|kiểm tra size(C) ≤ 2 × OPT',
 'M là ghép cặp cực đại theo bao hàm\n|M| ≤ OPT ≤ |C| = 2|M|',
 'Phủ đỉnh cần chạm ít nhất một đầu của mọi cạnh. Các cạnh trong M rời đỉnh nên mọi phủ phải có ít nhất một đỉnh cho mỗi cạnh đã chọn. Nếu còn cạnh chưa bị phủ sau vòng lặp, có thể thêm nó vào M, trái với tính cực đại.|Không cần tìm ghép cặp lớn nhất. Cận 2 áp dụng cho đồ thị vô hướng không trọng số, không có khuyên. Để đối chiếu, mô phỏng còn xét toàn bộ 64 tập đỉnh của ví dụ sáu nút.',
 'Đồ thị sao có A nối B, C, D, E, F. Chọn cạnh A B nên tập phủ là A, B.|Mọi cạnh còn lại đã chạm A. Ghép cặp có một cạnh, cận dưới 1, lời giải có hai đỉnh.|Chỉ A đã đủ phủ nên OPT = 1. Tỉ số 2/1 = 2 đạt đúng cận bảo đảm.',
 quiz('Nếu ghép cặp đã chọn có 3 cạnh rời nhau, mọi phủ đỉnh cần ít nhất mấy đỉnh?','2|3|6',1,'Mỗi cạnh cần một đỉnh và không cạnh nào có chung đầu.'),
 [graphKind(),opt('order','Duyệt','Từ đầu','Lẻ trước')],['shape',1,'So tập phủ của đồ thị đường và đồ thị sao. Cận dưới có sát tối ưu không?'],
 ({shape,order})=>{
  const edges=graphs[shape],used=new Set(),out=[],matching=[]
  let opt=6
  for(let mask=0;mask<64;mask++)if(edges.every(([u,v])=>mask&(1<<u|1<<v)))opt=Math.min(opt,bits(mask,6).split('1').length-1)
  function push(line,msg,i=-1){
   out.push(frame(line,msg,{opt,matching:[...matching],used:[...used],i},'Cận dưới '+matching.length,'Đã lấy '+used.size,'OPT '+(line===4?opt:'—')))
  }
  push(0,'Bắt đầu với sáu đỉnh chưa đánh dấu.')
  const indices=range(edges.length)
  if(order)indices.sort((a,b)=>b%2-a%2)
  for(const i of indices){
   const [a,z]=edges[i],take=!used.has(a)&&!used.has(z)
   if(take){used.add(a);used.add(z);matching.push(i)}
   push(take?3:2,'Cạnh '+'ABCDEF'[a]+'ABCDEF'[z]+(take?' rời các cạnh đã chọn. Thêm hai đỉnh.':' đã được phủ, bỏ qua.'),i)
  }
  push(4,'Đối chiếu 64 tập. OPT = '+opt+'. Tỉ số '+used.size+'/'+opt+' = '+fmt(used.size/opt)+' ≤ 2.')
  return out
 },
 (b,{shape},k,s)=>{
  b.tip('Chạm đỉnh để đổi đồ thị. Nút xanh lá đã thuộc tập phủ.')
  sixNodes(b,shape,i=>[s.used.includes(i)?mint:steel,b.flip('shape')],s.i)
 })

algorithm(['Quy dẫn và kiểm chứng Θ(V + E)','Θ(V) nếu lưu tập đỉnh bằng mảng đánh dấu',
 'Đổi một bit cho mỗi đỉnh, đổi ngưỡng k thành n − k rồi quét các cạnh để kiểm tra. Thời gian này không bao gồm tìm ra chứng nhận.'],
 551,'Quy dẫn và kiểm chứng nghiệm NP','decision NP complete reduction independent set vertex cover polynomial certificate',
 'Nếu đã biết một nhóm đỉnh độc lập, có thể biến nó thành một cách phủ cạnh mà không phải tìm lại từ đầu không?',
 'Chọn tập đỉnh I và tô màu phần bù C.|Kiểm tra xem cạnh nào có cả hai đầu trong I.|Đổi ngưỡng kích thước và đối chiếu hai điều kiện.',
 ['C = V ∖ I','for (u,v) trong E','  lỗi nếu u ∈ I và v ∈ I','|I| ≥ k ⇔ |C| ≤ n−k'],
 'I độc lập ⇔ V ∖ I là phủ đỉnh\nG có tập độc lập cỡ ≥ k ⇔ G có phủ đỉnh cỡ ≤ |V| − k',
 'Một bài toán quyết định trong NP cho phép kiểm tra chứng nhận của câu trả lời có trong thời gian đa thức. Với tập độc lập, chứng nhận là danh sách đỉnh. Có thể xác minh mà không cần biết cách tìm tập đó nhanh.|Quy dẫn từ tập độc lập sang phủ đỉnh giữ nguyên đồ thị, đổi k thành n − k. Một cạnh có hai đầu trong I chính là cạnh không có đầu nào trong phần bù C. Đây là chứng minh cả hai chiều. Không thể từ tính kiểm chứng nhanh suy ra thời gian tìm tối ưu.',
 'Trên đường A B C D E F, chọn I = A, C, E với k = 3. Không có cạnh nối hai đỉnh của I.|C = B, D, F có 6 − 3 = 3 đỉnh và chạm đủ năm cạnh.|Nếu thêm B vào I, cạnh A B nằm hoàn toàn trong I. Phần bù mới bỏ sót đúng cạnh đó và cả cạnh B C.',
 quiz('Tìm tập độc lập ít nhất 4 đỉnh trong đồ thị 6 đỉnh tương ứng với phủ đỉnh nhiều nhất mấy đỉnh?','2|4|6',0,'Ngưỡng phủ đỉnh là n − k = 6 − 4 = 2.'),
 [num('mask','Mặt nạ',21,0,63),num('k','Tối thiểu',3,1,6)],['mask',23,'Bật thêm đỉnh B. Tìm cả hai cạnh làm chứng nhận sai.'],
 ({mask,k})=>{
  const included=range(6).map(i=>!!(mask&1<<i)),n=included.filter(Boolean).length,bad=[],out=[]
  const push=(line,msg,i=-1)=>out.push(frame(line,msg,{included,n,bad:[...bad],i,valid:!bad.length&&n>=k},
   'Độc lập cần ≥ '+k,'Số chọn '+n,'Cạnh lỗi '+bad.length))
  push(0,'Lấy phần bù có '+(6-n)+' đỉnh. Ngưỡng phủ là '+(6-k)+'.')
  for(const [i,[u,v]] of graphs[1].entries()){
   const fail=included[u]&&included[v]
   if(fail)bad.push(i)
   push(2,'Cạnh '+'ABCDEF'[u]+'ABCDEF'[v]+(fail?' nằm trọn trong I, không được C phủ.':' có ít nhất một đầu thuộc C.'),i)
  }
  push(3,bad.length?'Chứng nhận này sai. Có thể vẫn tồn tại tập khác.':n>=k?'Cả hai chứng nhận hợp lệ và đạt ngưỡng.':'Độc lập nhưng quá nhỏ. Phần bù cũng quá lớn.')
  return out
 },
 (b,{mask},k,s)=>{
  b.tip('Chạm để chuyển đỉnh giữa I xanh lá và phần bù C màu tím. Cạnh đang xét màu vàng.')
  sixNodes(b,1,i=>[s.included[i]?mint:purple,stepPick(b,'mask',mask^(1<<i),'Đổi đỉnh '+'ABCDEF'[i])],s.i)
  b.tile(0,.99,5,'I = '+s.n+'  ·  C = '+(6-s.n),s.bad.length?orange:cream,b.go(6))
 })
