lab(552,'A* và độ tin cậy của heuristic','A* heuristic admissibility consistency monotonicity reopen chấp nhận được nhất quán',
 'Ước lượng không bao giờ vượt chi phí tới đích. Liệu điểm f có thể giảm sau một bước đi?',
 'Tính khoảng cách thật h* ngược từ G.|So h với h* ở từng đỉnh.|Kiểm tra từng cạnh, kể cả cạnh nằm ngoài đường tốt nhất.',
 'h* = [4, 2, 2, 0]|kiểm tra mọi h(u) ≤ h*(u)|với mỗi cạnh: Δ = c + h(v) − h(u)|nhất quán nếu mọi Δ ≥ 0',
 'h(G) = 0,   0 ≤ h(u) ≤ h*(u)\nNhất quán ⇔ h(u) ≤ c(u,v) + h(v) trên mọi cạnh\nf(v) − f(u) = c(u,v) + h(v) − h(u) trên cùng đường đi',
 'Heuristic chấp nhận được là cận dưới chi phí còn lại. Nhất quán là điều kiện cục bộ mạnh hơn. Cộng các bất đẳng thức dọc một đường tới G sẽ cho h(u) không vượt chi phí đường đó.|Với cạnh không âm và h nhất quán, A* lấy đỉnh có f nhỏ nhất ra để mở rộng thì đã biết g tối ưu của nó. Nếu h chỉ chấp nhận được, hãy cho phép mở lại đỉnh đã đóng khi tìm thấy g nhỏ hơn. Dừng khi lấy đích ra khỏi hàng ưu tiên.',
 'S→A tốn 2, A→G tốn 2. S→B tốn 3, B→G tốn 2. S còn ít nhất min(4,5) = 4 đơn vị.|Chọn h(S,A,B,G) = (4,1,2,0). Từng giá trị đều không vượt (4,2,2,0).|Riêng S→A có Δ = 2 + 1 − 4 = −1. Điểm f giảm từ 4 xuống 3. Tăng h(A) lên 2 để khôi phục tính nhất quán.',
 quiz('Nếu h(S) = 4 và cạnh S→A tốn 2, h(A) tối thiểu bằng bao nhiêu để cạnh này nhất quán?','1|2|4',1,'4 ≤ 2 + h(A) yêu cầu h(A) ≥ 2.'),
 [num('start','h(S)',4,0,6),num('a','h(A)',1,0,3)],['a',2,'So lại dấu của Δ trên S→A khi h(A) tăng lên 2.'],
 ({start,a})=>{
  const h=[start,a,2,0],d=[4,2,2,0],edges=[[0,1,2],[1,3,2],[0,2,3],[2,3,2]],names='SABG'
  const ok=h.every((x,i)=>x<=d[i]),out=[]
  let bad=0
  const add=(line,msg,at=-1,delta=null)=>out.push(frame(line,msg,{h,d,edges,ok,at,delta,bad},'h(S) '+start,'h(A) '+a,'Vi phạm '+bad))
  add(0,'Từ S qua A tốn 4, qua B tốn 5. Chi phí thật là 4.')
  add(1,ok?'Mọi h đều là cận dưới.':'Có đỉnh ước lượng cao hơn khoảng cách thật.')
  edges.forEach(([u,v,c],i)=>{
   const delta=c+h[v]-h[u]
   if(delta<0)bad++
   add(2,names[u]+'→'+names[v]+'. Δ = '+c+' + '+h[v]+' − '+h[u]+' = '+delta+(delta<0?' < 0, vi phạm.':' ≥ 0, đạt.'),i,delta)
  })
  add(3,!bad?'Đạt cả hai điều kiện.':ok?'Chấp nhận được nhưng thiếu nhất quán.':'Không thỏa cả hai điều kiện.')
  return out
 },
 (b,p,k,{h,d,edges,at,delta,bad,ok})=>{
  b.tip('Chạm S hoặc A để đổi ước lượng. Chạm số trên cạnh để xem Δ.')
  const xy=[[-4.38,-.62],[-1.94,-2.15],[-1.94,.83],[.58,-.62]]
  edges.forEach(([i,j,c],t)=>{
   link(b,xy[i],xy[j],at===t,delta<0?orange:gold)
   b.tile((xy[i][0]+xy[j][0])/2,(xy[i][1]+xy[j][1])/2,.76,c,at===t?gold:cream,b.go(t+2),.14,.65)
  })
  xy.forEach(([x,z],i)=>station(b,x,z,'SABG'[i]+' '+h[i],k&&h[i]>d[i]?orange:blue,[b.flip('start'),b.flip('a'),b.go(1),b.go(6)][i],.65))
  b.chip(3.5,-1.7,3,'Cận dưới',!k?'?':ok?'Đạt':'Vượt',ok||!k?mint:orange,b.go(1))
  b.chip(3.5,.5,3,at<0?'Vi phạm':'Δ',delta??bad,bad?orange:mint,b.go(6))
 })

lab(553,'Lập kế hoạch với cây AND–OR','contingent planning nondeterminism AND OR search strong plan kế hoạch có điều kiện',
 'Robot có hai cách tới kho. Cửa tắt có thể khóa. Cần chuẩn bị hành động nào trước khi biết kết quả?',
 'Ở nút OR, robot chọn một hành động.|Ở nút AND, xét mọi kết quả môi trường có thể trả về.|Loại kế hoạch có nhánh bế tắc rồi chọn chi phí xấu nhất nhỏ nhất.',
 'đi vòng = 5|mở cửa = 1 + 0 nếu cửa thông|khi khóa: cần phương án cứu hộ|cửa = 1 + max(0, cứu hộ)|chọn min(vòng, cửa khả thi)',
 'V(đích) = 0\nV(s) = minₐ [c(s,a) + maxₜ V(t)] với t ∈ KếtQuả(s,a)',
 'Nút OR cho phép chọn một hành động. Nút AND đòi có kế hoạch con cho mọi kết quả có thể xảy ra. Kế hoạch có điều kiện ghi rõ phải làm gì sau khi quan sát kết quả, thay vì chỉ liệt kê một chuỗi cố định.|Mô hình hữu hạn này không có vòng lặp. Robot biết ngay cửa có mở hay không. Cửa đã khóa và không có cứu hộ là ngõ cụt, tương ứng chi phí vô hạn. Tiêu chí ở đây là bảo đảm trong trường hợp xấu nhất, không cần xác suất.',
 'Đi vòng chắc chắn tới kho sau 5 phút. Thử cửa mất 1 phút và có thể tới ngay.|Nếu cửa khóa, đi lối phụ mất thêm 3 phút. Nhánh qua cửa có hai tổng thời gian 1 và 4.|Lấy max(1,4) = 4 rồi min(5,4) = 4. Chọn thử cửa và đi lối phụ nếu khóa. Bỏ lối phụ thì chỉ còn đi vòng.',
 quiz('Đường qua cửa có hai kết quả tốn 1 hoặc 7 phút. Đi vòng luôn tốn 5. Chọn theo bảo đảm nào?','Thử cửa|Đi vòng|Hai cách bằng nhau',1,'So sánh max(1,7) = 7 với 5. Đường vòng bảo đảm nhanh hơn.'),
 [num('cost','Lối phụ',3,1,7),opt('backup','Cứu hộ','Có','Không')],['backup',1,'Khóa lối phụ. Vì sao cửa dễ mở đến đâu cũng không còn là một kế hoạch bảo đảm?'],
 ({cost,backup})=>{
  const door=backup?null:1+cost,via=door!==null&&door<5,best=via?door:5
  return walk({door,via,best},['Đi vòng tốn 5 phút, luôn khả thi.','Cửa mở thì tổng chỉ là 1 phút.',backup?'Khóa cửa dẫn tới bế tắc.':'Cửa khóa, cần thêm '+cost+' phút.',backup?'Không có kế hoạch con cho nhánh khóa.':'AND lấy max(1, '+door+') = '+door+'.','OR chọn '+(via?'cửa':'đi vòng')+', bảo đảm '+best+' phút.'+(door===5?' Hòa, ưu tiên đi vòng.':'')],k=>['Vòng 5','Cửa '+(k<3?'?':door??'tắc'),'Chọn '+(k<4?'?':best)])
 },
 (b,p,k,{via,door,best})=>{
  b.tip('Chạm Khóa để đóng hoặc mở lối phụ. Dõi theo hai kết quả từ nút AND.')
  const pos=[[-4,-.58],[-1.4,-2],[-1.4,.54],[1.48,-.55],[1.48,1.05]]
  ;[[0,1],[0,2],[2,3],[2,4]].forEach(([u,v],i)=>link(b,pos[u],pos[v],[k===0||k===4&&!via,k===3||k===4&&via,k===1,k===2][i]))
  const text=['OR','Vòng 5','AND','Mở 1','Khóa']
  pos.forEach(([x,z],i)=>station(b,x,z,text[i],i===4&&p.backup?orange:i===0||i===2?purple:mint,i===4?b.flip('backup'):b.go([4,0,3,1][i]),.68))
  b.chip(3.98,-1.89,2.43,'Cửa',k<3?'?':door??'Tắc',door?mint:orange,b.go(3))
  b.chip(3.98,.31,2.43,'Chọn',k===4?best+' phút':'?',gold,b.go(4))
 })

lab(554,'Từ quan sát đến can thiệp','causal inference do operator adjustment backdoor confounding Simpson nghịch lý nhân quả',
 'Bộ lập kế hoạch A tốt hơn B trên cả đơn dễ lẫn đơn khó, nhưng điểm gộp lại thấp hơn. Vì sao?',
 'Tách kết quả theo độ khó Z của đơn.|So tỉ lệ dễ trong hai luồng đã quan sát.|Áp cùng cơ cấu đơn mục tiêu cho cả A và B.',
 'đọc P(thành công theo phương án và Z)|gộp theo cơ cấu thực của từng luồng|áp trọng số chung q cho A|áp trọng số chung q cho B|tác động = A chuẩn − B chuẩn',
 'P(Y=1 ∣ do(X=x)) = Σ_z P(Y=1 ∣ X=x,Z=z) P(Z=z)\nHiệu ứng = P(Y=1 ∣ do(A)) − P(Y=1 ∣ do(B))',
 'Độ khó Z có thể vừa ảnh hưởng việc chọn bộ lập kế hoạch X vừa ảnh hưởng kết quả Y. Trong đồ thị X ← Z → Y, Z mở một đường liên hệ ngoài quan hệ X → Y. Trung bình quan sát của từng luồng dùng P(Z ∣ X).|Chuẩn hóa theo cùng một quần thể chỉ nhận diện tác động khi đã chặn đủ đường gây nhiễu, Z có trước can thiệp, cả hai phương án đều có dữ liệu ở mỗi mức Z và kết quả quan sát nhất quán với can thiệp. Ở đây ta giả định các tỉ lệ trong nhóm giữ nguyên khi thay cơ cấu đơn.',
 'Trong 100 đơn của A có 20 đơn dễ, 80 đơn khó. A thành công 90% và 50%, gộp 18 + 40 = 58. B có 80 dễ, 20 khó, thành công 80% và 40%, gộp 64 + 8 = 72.|Cho mỗi phương án cùng 50 đơn dễ và 50 đơn khó. A được 45 + 25 = 70. B được 40 + 20 = 60.|Chênh lệch quan sát là −14 điểm phần trăm. Sau điều chỉnh là +10 điểm phần trăm. Dấu đã đổi do hai cơ cấu ban đầu khác nhau.',
 quiz('Muốn so sánh hai phương án trong quần thể có 30% đơn dễ, nên dùng trọng số dễ nào?','Tỉ lệ riêng từng phương án|50% cho cả hai|30% cho cả hai',2,'Dùng 0,3 cho phần dễ và 0,7 cho phần khó của mỗi phương án.'),
 [num('easy','Dễ ở A (%)',20,10,90,10),num('share','Mục tiêu (%)',50,10,90,10)],['easy',80,'Giữ cả hai luồng cùng 80% đơn dễ. Điểm chênh gộp còn đổi dấu không?'],
 ({easy,share})=>{
  const a=50+.4*easy,b=72,adjA=50+.4*share,adjB=40+.4*share,effect=adjA-adjB
  return walk({a,b,adjA,adjB,effect},['Dễ và khó. A đạt 90% và 50%, B đạt 80% và 40%.','Với '+easy+'% đơn dễ ở A, A − B = '+fmt(a-b)+' điểm %.','A trên cùng quần thể đạt '+fmt(adjA)+'%.','B trên cùng quần thể đạt '+fmt(adjB)+'%.','A hơn B '+fmt(effect)+' điểm phần trăm sau điều chỉnh.'],k=>['Gộp '+(k?fmt(a-b):'?'),'Chung '+share+'%','Hiệu '+(k===4?fmt(effect):'?')])
 },
 (b,p,k,{a,b:rawB,adjA,adjB})=>{
  b.tip('Chạm cột đã chuẩn hóa để đổi tỉ lệ dễ mục tiêu. So chiều cao A và B theo từng cặp.')
  posts(b,[['A gộp',a,blue],['B gộp',rawB,blue],['A chuẩn',adjA,mint],['B chuẩn',adjB,mint]].map(([n,v,c],i)=>{
   const ready=k>=[1,1,2,3][i]
   return [n,ready?v:0,c,i>=2?b.flip('share'):b.go(1),ready?fmt(v)+'%':'?']
  }),100)
  meters(b,[['Dễ ở A',p.easy+'%',blue,b.flip('easy')],['Dễ ở B','80%',blue,b.go(1)],['Cùng mức',p.share+'%',mint,b.flip('share')],['Hiệu',k===4?'+10 đ.%':'?',gold,b.go(4)]])
 })

lab(555,'Lập lịch theo đường găng','critical path method CPM scheduling DAG slack earliest latest finish kế hoạch dự án',
 'Hai robot cùng chờ bản đồ rồi làm hai việc song song. Rút ngắn việc nào sẽ giúp cả nhóm hoàn thành sớm hơn?',
 'Duyệt xuôi để lấy mốc kết thúc sớm nhất.|Duyệt ngược từ hạn hoàn tất để tính mốc muộn nhất.|Tô các việc không còn thời gian dự trữ.',
 'A kết thúc tại 2|B, C bắt đầu tại 2|D chờ max(EF_B, EF_C)|LS_D = EF_D − d_D|LS_i = LS_D − d_i với i = B,C|dự trữ = LS − ES',
 'ESᵢ = maxⱼ EFⱼ,   EFᵢ = ESᵢ + dᵢ với j là tiền nhiệm\nLFᵢ = minₖ LSₖ,   LSᵢ = LFᵢ − dᵢ với k là kế nhiệm\nDự trữ = LSᵢ − ESᵢ',
 'Trên đồ thị phụ thuộc không chu trình, A dựng bản đồ, B và C khảo sát hai khu rồi D hợp nhất. Thời gian mỗi việc cố định, đủ robot để hai nhánh chạy cùng lúc, không có độ trễ bàn giao. Nguồn bắt đầu ở 0.|Chọn hạn bằng thời gian hoàn thành sớm nhất. Duyệt ngược cho biết mỗi việc có thể bắt đầu muộn nhất lúc nào. Việc có dự trữ bằng 0 thuộc ít nhất một đường găng. Có thể đồng thời có nhiều đường găng.',
 'A mất 2 giờ. B mất 5 và C mất 3, cùng bắt đầu tại 2 nên kết thúc tại 7 và 5.|D chỉ có thể bắt đầu tại max(7,5) = 7 và cần 1 giờ. Tổng thời gian bằng 8.|Từ mốc 7 suy ra B phải bắt đầu lúc 2, C muộn nhất lúc 4. C dự trữ 4 − 2 = 2 giờ. Đường găng là A→B→D.',
 quiz('B và C cùng mất 4 giờ. Chỉ giảm B đi 1 giờ, tổng thời gian thay đổi thế nào?','Không đổi|Giảm 1 giờ|Giảm 2 giờ',0,'C vẫn buộc D chờ đến 2 + 4 = 6.'),
 [num('left','B (giờ)',5,1,7),num('right','C (giờ)',3,1,7)],['right',5,'Tạo hai đường găng bằng nhau rồi giảm B. Việc nào còn có thể trễ?'],
 ({left,right})=>{
  const start=2+Math.max(left,right),end=start+1,slack=[start-2-left,start-2-right]
  return walk({start,end,slack},['A dựng bản đồ trong 2 giờ.','B xong lúc '+(left+2)+', C xong lúc '+(right+2)+'.','D bắt đầu tại '+start+' và xong lúc '+end+'.','Đi ngược từ '+end+'. D phải bắt đầu lúc '+start+'.','B muộn nhất lúc '+(start-left)+', C muộn nhất lúc '+(start-right)+'.','Dự trữ B, C là '+slack.join(' và ')+' giờ. '+(left===right?'Cả hai nhánh đều găng.':'Nhánh '+(left>right?'B':'C')+' găng.')],k=>['Xong '+(k<2?'?':end+' h'),'Dư B '+(k<5?'?':slack[0]),'Dư C '+(k<5?'?':slack[1])])
 },
 (b,{left,right},k,{slack,end})=>{
  b.tip('Chạm B hoặc C để tăng thời lượng. Cạnh vàng cuối bài đánh dấu đường găng.')
  const xy=[[-4.48,-1.18],[-2,-2.11],[-2,.55],[.5,-1.18]]
  for(let i=1;i<=2;i++)for(const j of [0,3])link(b,xy[i],xy[j],k===5?!slack[i-1]:k===1&&j===0||k===2&&j===3)
  xy.forEach(([x,z],i)=>station(b,x,z,'ABCD'[i]+' '+[2,left,right,1][i],k===5&&!slack[i-1]?gold:blue,[b.go(0),b.flip('left'),b.flip('right'),b.go(2)][i],.61))
  b.chip(3.36,-1.77,3.29,'Hoàn tất',k<2?'?':end+' h',mint,b.go(2))
  b.chip(3.36,.38,3.29,'Dư B · C',k<5?'?':slack.join(' · '),gold,b.go(5))
 })

lab(556,'Xếp hạng văn bản với BM25','information retrieval inverted index ranking Okapi BM25 IDF tìm kiếm từ khóa',
 'Tài liệu dài nhắc lại từ khóa ba lần có luôn hữu ích hơn tài liệu ngắn chỉ nhắc một lần?',
 'Đếm số tài liệu chứa từ khóa để tính độ hiếm.|Tăng mẫu số theo độ dài tài liệu.|So hệ số tần suất đã bão hòa và xếp hạng.',
 'idf = ln(1 + (N − df + 0,5)/(df + 0,5))|K = k₁ × (1 − b + b × L/Ltb)|A = idf × (k₁ + 1) × t/(t + K_A)|B = idf × (k₁ + 1)/(1 + K_B)|xếp theo điểm giảm dần',
 'BM25(D,q) = Σₜ IDFₜ × tfₜ(D)(k₁+1)/(tfₜ(D)+K_D)\nK_D = k₁(1−b+b × L_D/Ltb)\nIDFₜ = ln(1+(N−dfₜ+0,5)/(dfₜ+0,5))',
 'Chỉ mục đảo ánh xạ mỗi từ tới các tài liệu có từ đó và tần suất tf. df đếm số tài liệu khác nhau chứa từ. Ở đây dùng biến thể IDF dương, một từ truy vấn duy nhất và hai ứng viên trong kho cố định.|Với k₁ = 1,5, phần đóng góp của tf tiến về 2,5 khi tf rất lớn. b = 0 bỏ hiệu chỉnh độ dài, b = 1 hiệu chỉnh theo toàn bộ tỉ số L/Ltb. B luôn dài 50 từ, có đúng một lần khớp. Điểm BM25 không phải xác suất.',
 'Kho 99 tài liệu, 12 tài liệu có từ cần tìm. IDF = ln(100/12,5) = ln 8 ≈ 2,0794.|Độ dài trung bình 100. Với b = 0,5 và A dài 200, K_A = 2,25. A khớp 3 lần nên điểm ≈ 2,0794 × 7,5/5,25 = 2,971.|B có K_B = 1,125, điểm ≈ 2,0794 × 2,5/2,125 = 2,446. A xếp trước B. Tăng b tới 1 để thử đảo hạng.',
 quiz('Khi b = 0, hai tài liệu có cùng tần suất từ truy vấn đơn sẽ thế nào?','Tài liệu dài hơn thắng|Tài liệu ngắn hơn thắng|Điểm bằng nhau',2,'K khi đó luôn bằng k₁ và IDF giống nhau.'),
 [num('norm','Hệ số b',.5,0,1,.1),num('tf','Số lần ở A',3,1,8)],['norm',1,'Tăng b lên 1. B có vượt A dù khớp ít lần hơn không?'],
 ({norm:b,tf})=>{
  const idf=Math.log(8),ka=1.5*(1+b),kb=1.5*(1-b/2),a=idf*2.5*tf/(tf+ka),other=idf*2.5/(1+kb)
  const winner=Math.abs(a-other)<1e-9?'Hòa':a>other?'A':'B'
  return walk({idf,ka,kb,a,other,winner},['Một từ khóa, IDF = ln 8 ≈ '+fmt(idf)+'.','K của A = '+fmt(ka)+', K của B = '+fmt(kb)+'.','A khớp '+tf+' lần. Điểm '+fmt(a)+'.','B khớp 1 lần. Điểm '+fmt(other)+'.',winner==='Hòa'?'Hai tài liệu cùng điểm.':winner+' đứng đầu theo BM25.'],k=>['IDF '+fmt(idf),'A '+(k<2?'?':fmt(a)),'B '+(k<3?'?':fmt(other))])
 },
 (b,p,k,{ka,kb,a,other,winner})=>{
  b.tip('Chạm tài liệu A để thêm lần khớp. So hai cột điểm sau hiệu chỉnh.')
  posts(b,[['K của A',ka],['K của B',kb],['Điểm A',a],['Điểm B',other]].map(([n,v],i)=>{
   const ready=k>=[1,1,2,3][i]
   return [n,ready?v:0,i<2?blue:mint,b.go([1,1,2,3][i]),ready?fmt(v):'?']
  }),5)
  meters(b,[['A · 200 từ',p.tf+' lần',blue,b.flip('tf')],['B · 50 từ','1 lần',blue,b.go(3)],['Đầu bảng',k===4?winner:'?',gold,b.go(4)]])
 })

lab(557,'Hợp nhất thứ hạng RRF','reciprocal rank fusion RRF lexical semantic hybrid retrieval tìm kiếm lai',
 'Một bộ tìm theo từ khóa, một bộ tìm theo nghĩa. Làm thế nào để gộp hai danh sách khi thang điểm khác nhau?',
 'Đánh số hạng từ 1 trong mỗi danh sách.|Cộng nghịch đảo hạng có làm trơn cho từng tài liệu.|Sắp theo tổng và kiểm tra ảnh hưởng của phần bị cắt.',
 'L₁ = [A, B, C]|cộng 1/(c + hạng trong L₁)|đọc ba vị trí đầu L₂|cộng 1/(c + hạng trong L₂)|sắp theo tổng, hòa thì theo tên',
 'RRF(d) = Σᵢ 1/(c + rᵢ(d)) với i mà d ∈ Lᵢ\nr bắt đầu từ 1, c ≥ 0',
 'Tìm kiếm lai có thể kết hợp BM25 và độ gần giữa các vector. Hợp nhất bằng thứ hạng bỏ qua cách định cỡ điểm của từng hệ thống. Tài liệu không có trong danh sách đã cắt đóng góp 0 từ danh sách đó.|Tăng c làm chênh lệch giữa hai hạng liền nhau nhỏ đi so với giá trị mỗi lượt góp. Một tài liệu xuất hiện nhiều lần thường có lợi thế. Phương pháp này cũng bỏ qua khoảng cách điểm gốc, do đó cần đánh giá trên truy vấn có nhãn.',
 'L₁ = A, B, C. L₂ = B, C, D. Với c = 10, A chỉ có 1/11 ≈ 0,09091.|B nhận 1/12 + 1/11 ≈ 0,17424. C nhận 1/13 + 1/12 ≈ 0,16026.|D chỉ có 1/13 ≈ 0,07692. Thứ tự cuối là B, C, A, D. B được cả hai nguồn xếp cao.',
 quiz('Một tài liệu đứng thứ 2 ở cả hai nguồn. Với c = 8, tổng điểm là bao nhiêu?','0,1|0,2|1',1,'Hai đóng góp bằng nhau, mỗi nguồn cho 1/(8+2) = 0,1.'),
 [num('c','Hằng số c',10,0,60,2),opt('list','Danh sách 2','B C D','D C A')],['c',0,'Bỏ làm trơn và xem một lần đứng hạng nhất có đủ vượt hai hạng thấp không.'],
 ({c,list})=>{
  const l='ABC',r=list?'DCA':'BCD',names=Array.from('ABCD')
  const scores=str=>names.map(x=>str.includes(x)?1/(1+c+str.indexOf(x)):0)
  const first=scores(l),second=scores(r),sum=first.map((v,i)=>v+second[i])
  const rank=range(4).sort((i,j)=>sum[j]-sum[i]||i-j),order=rank.map(i=>names[i]).join('')
  return walk({l,r,first,second,sum,order},['Nguồn từ khóa trả về A, B, C.','A nhận 1/'+(c+1)+', B nhận 1/'+(c+2)+', C nhận 1/'+(c+3)+'.','Nguồn ngữ nghĩa trả về '+r.split('').join(', ')+'.','Cộng theo tài liệu. B được '+fmt(sum[1],5)+', C được '+fmt(sum[2],5)+'.','Xếp hạng từ cao xuống thấp. '+order.split('').join(' → ')+'.'],k=>['c = '+c,'Nguồn '+(k<2?1:2),'Đầu '+(k===4?order[0]:'?')])
 },
 (b,p,k,{l,r,first,sum,order})=>{
  b.tip('Chạm nguồn thứ hai để đổi thứ hạng. Cột biểu diễn tổng điểm đang tích lũy.')
  const values=k<3?first:sum
  posts(b,values.map((v,i)=>['ABCD'[i],k?v:0,k===4&&order[0]==='ABCD'[i]?gold:mint,b.go(k<3?1:3),k?fmt(v,4):'?']),2/(p.c+1))
  meters(b,[['Từ khóa',l,blue,b.go(1)],['Ngữ nghĩa',k<2?'?':r,purple,b.flip('list')],['Kết quả',k===4?order:'?',gold,b.go(4)]])
 })

lab(558,'RAG và kiểm tra bằng chứng','retrieval augmented generation grounding faithfulness context precision recall citation chống ảo giác',
 'Thư viện mở lúc mấy giờ và ở tầng nào? Hãy lần theo từng mệnh đề trong câu trả lời đến đoạn văn thật sự hỗ trợ nó.',
 'Chọn k đoạn đầu từ thứ tự đã xếp.|Đếm số đoạn liên quan và dữ kiện tìm được.|Đối chiếu từng mệnh đề với ngữ cảnh đã đưa vào mô hình.',
 'xếp đoạn [A, B, C, D]|lấy k đoạn đầu|tính precision và recall của truy xuất|đối chiếu từng khẳng định với đoạn đã lấy|tính phần có căn cứ và độ đủ của câu trả lời',
 'P@k = số đoạn liên quan đã lấy / k\nR@k = số đoạn liên quan đã lấy / 2\nTỉ lệ có căn cứ = số khẳng định được hỗ trợ / số đã nêu',
 'RAG bổ sung tài liệu truy xuất được vào ngữ cảnh trước khi tạo câu trả lời. Trong kho mẫu, A ghi “mở lúc 8 giờ”, C ghi “tầng 2”. B nói về căn tin và D nói về xe buýt. Chỉ A và C liên quan. Không đoạn nào xác nhận “miễn phí”.|Ở đây nhãn hỗ trợ được gán bằng tay. Bản đầy đủ luôn nêu 8 giờ, tầng 2 và miễn phí. Bản thận trọng chỉ nêu dữ kiện có nguồn. Một câu có thể hoàn toàn có căn cứ mà vẫn thiếu một phần yêu cầu. Nguồn cũng có thể sai hoặc lỗi thời.',
 'Lấy ba đoạn A, B, C. Hai đoạn liên quan nên P@3 = 2/3 và R@3 = 2/2.|Trong ba khẳng định 8 giờ, tầng 2, miễn phí, chỉ hai điều đầu có bằng chứng. Tỉ lệ có căn cứ là 2/3.|Chuyển sang chỉ nêu điều có nguồn. Giữ được hai dữ kiện cần hỏi, đạt 2/2 có căn cứ. Giảm k còn 1 để thấy độ đủ giảm còn 1/2.',
 quiz('Lấy A, B rồi chỉ trả lời “8 giờ”. Tỉ lệ có căn cứ và độ đủ tương ứng là gì?','1 và 1/2|1/2 và 1|1 và 1',0,'A hỗ trợ điều duy nhất đã nêu. Vị trí vẫn còn thiếu.'),
 [num('top','Số đoạn k',3,1,4),opt('safe','Cách trả lời','Nêu cả ba','Có nguồn')],['safe',1,'Bỏ các khẳng định thiếu nguồn. So tỉ lệ có căn cứ với độ đủ khi k = 1.'],
 ({top,safe})=>{
  const supported=[true,top>=3,false],found=1+Number(top>=3),precision=found/top,recall=found/2
  const claims=safe?found:3,faith=found/claims,complete=safe?recall:1
  return walk({found,precision,recall,faith,supported,claims,complete},['Kho mẫu. A và C chứa giờ và tầng cần tìm.','Đưa '+top+' đoạn đầu vào ngữ cảnh.','Có '+found+' đoạn đúng chủ đề. P@k = '+labelPct(precision)+', R@k = '+labelPct(recall)+'.',safe?'Chỉ giữ '+claims+' điều có nguồn.':'Nêu cả ba điều. “Miễn phí” không có nguồn.',found+'/'+claims+' có căn cứ. Nêu '+labelPct(complete)+' dữ kiện cần hỏi.'],k=>['P '+(k<2?'?':labelPct(precision)),'R '+(k<2?'?':labelPct(recall)),'Căn cứ '+(k<4?'?':labelPct(faith))])
 },
 (b,{safe,top},k,{supported,faith})=>{
  b.tip('Chạm một đoạn để lấy đến đó. Chạm lời đáp để đổi cách trả lời. Màu cam báo thiếu nguồn.')
  b.row(-1.84,['A · 8h','B · Ăn','C · T2','D · Xe'],-1,i=>stepPick(b,'top',i+1,'Lấy '+(i+1)+' đoạn'),i=>k&&i<top?k>1&&i%2===0?mint:blue:steel)
  if(k>2)for(const i of [0,1])if(supported[i])link(b,[xx(i*2,4),-1.84],[xx(i,4),.72],true,mint)
  const answers=['8 giờ','Tầng 2','Miễn phí'].map((a,i)=>[a,k<3?'?':supported[i]?['A','C'][i]:safe?'Bỏ':'Thiếu',k<3?steel:supported[i]?mint:safe?cream:orange,b.flip('safe')])
  meters(b,[...answers,['Căn cứ',k===4?labelPct(faith):'?',gold,b.go(4)]])
 })

// Fixed within-stratum rates make the contrast in the example identifiable
// only under the assumptions below. A reversal by itself is not evidence of causation.
lessons[554].scope={
 assume:'Độ khó phải được biết trước khi chọn A hay B. Trong mỗi nhóm khó và dễ, hai phương án phải cùng khả thi và có thể so sánh sau khi đã chặn các đường gây nhiễu. Cần định nghĩa A, B và tiêu chí thành công nhất quán. Phép tính dùng tỉ trọng của quần thể muốn ra quyết định.',
 caution:'Nếu chỉ A từng xử lý đơn khó, sẽ thiếu tỉ lệ thành công của B ở nhóm này. Thay số thiếu bằng 0 làm sai phép so sánh. Cũng đừng tự động điều chỉnh một biến do chính phương án tạo ra. Đổi dấu sau khi gộp nhóm chưa chứng minh tác động nhân quả.',
 compare:({easy,share},{a,b,adjA,adjB,effect})=>
  'A nhận '+easy+'% đơn dễ, B nhận 80%. Chênh lệch quan sát là '+fmt(a)+' − '+fmt(b)+' = '+fmt(a-b)+' điểm phần trăm. Khi cùng có '+share+'% đơn dễ, A đạt '+fmt(adjA)+'% và B đạt '+fmt(adjB)+'%. Hiệu bằng '+fmt(effect)+' điểm phần trăm ở mọi cơ cấu vì trong từng nhóm A đều hơn B đúng 10 điểm phần trăm.',
 sources:[['Judea Pearl (2009), Causal inference in statistics, mục 3.3.1 về tiêu chuẩn cửa sau','https://ftp.cs.ucla.edu/pub/stat_ser/r350.pdf']]
}
