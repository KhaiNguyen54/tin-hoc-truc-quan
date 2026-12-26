lab(535,'Tìm MTU đường đi với IPv6','PMTUD ICMPv6 Packet Too Big IPv6 maximum transmission unit path MTU TCP MSS tunnel',
 'Liên kết đầu mang được gói 1.500 byte. Vì sao máy gửi vẫn có thể phải giảm kích thước gói ở giữa đường?',
 'Phát gói IP theo MTU liên kết đầu.|Router gặp đường ra nhỏ hơn sẽ trả Packet Too Big.|Máy gửi hạ giới hạn và thử lại từ đầu.',
 'giới hạn = 1500|for liên kết trong đường đi|  nếu gói > MTU: nhận PTB, giảm và thử lại|dữ liệu TCP = giới hạn − 40 − 20',
 'PMTU = min(MTU₁,…,MTUₙ)\nCận tải TCP mỗi gói = PMTU − 40 − 20 byte',
 'Router IPv6 không phân mảnh gói đang chuyển tiếp. Nếu gói vượt MTU của liên kết ra, nó bỏ gói và gửi ICMPv6 Packet Too Big mang MTU đó. Nguồn có thể điều chỉnh kích thước gói rồi thử lại.|Ba MTU đều ít nhất 1.280 byte. Giả sử các phản hồi về đầy đủ, đường đi không đổi, không có tiêu đề mở rộng, tùy chọn TCP hay giới hạn thấp hơn từ đầu bên kia. Mỗi thử nghiệm gửi gói đầy theo giới hạn hiện tại.',
 'Đường đi 1.500, 1.400, 1.280 byte. Gói 1.500 bị chặn trước liên kết thứ hai. Nguồn nhận mốc 1.400.|Gửi lại gói 1.400, gặp đường ra 1.280 nên hạ thêm một lần. Gói 1.280 đi qua cả ba chặng.|PMTU là 1.280. Với IPv6 40 byte và TCP 20 byte, tải còn 1.220 byte, sau hai lần nhận PTB.',
 quiz('Gói IPv6 gồm tiêu đề 40 byte, TCP 20 byte và dữ liệu. PMTU 1.400 cho phép tải bao nhiêu?','1.340 B|1.360 B|1.400 B',0,'Cần trừ cả hai tiêu đề, còn 1.400 − 60 = 1.340 byte.'),
 [num('mid','MTU 2',1400,1280,1500,20),num('end','MTU 3',1280,1280,1500,20)],['mid',1280,'Đặt hai liên kết cuối cùng MTU. Có còn cần hai phản hồi PTB không?'],
 ({mid,end})=>{
  const path=[1500,mid,end],out=[]
  let mtu=1500,ptb=0,j=0
  const add=(line,msg,at)=>out.push(frame(line,msg,{path,mtu,ptb,at,load:mtu-60},'Gói '+mtu+' B','PTB '+ptb,'Tải '+(mtu-60)+' B'))
  add(0,'Nguồn bắt đầu với 1.500 byte.',-1)
  while(j<path.length){
   if(mtu>path[j]){
    const prev=mtu;mtu=path[j];ptb++
    add(2,prev+' > '+mtu+'. Nhận PTB, thử lại từ nguồn.',j)
    j=0
   }else{add(1,'Liên kết '+(j+1)+' cho qua gói '+mtu+' byte.',j);j++}
  }
  add(3,'Đến đích. Tối đa '+mtu+' − 60 = '+(mtu-60)+' byte dữ liệu.',3)
  return out
 },
 (b,p,k,{path,at,mtu},f)=>{
  b.tip('Chạm router để đổi MTU đường ra. Gói màu cam báo đường ra quá nhỏ.')
  const x=i=>xx(i,4)
  for(let i=0;i<4;i++){
   station(b,x(i),-1.57,['Gửi','R1','R2','Đích'][i],blue,[b.go(0),b.flip('mid'),b.flip('end'),b.go(99)][i])
   if(i<3){
    b.wire([[x(i),-1.57],[x(i+1),-1.57]],i<=at)
    b.label((x(i)+x(i+1))/2,.25,-.52,path[i],.43,ink)
   }
  }
  const x0=at<0?x(0):at>=3?x(3):(x(at)+x(at+1))/2
  b.tile(x0,.78,2.14,mtu+' B',f.line===2?orange:mint,b.go(k+1))
 })

lab(536,'TCP SACK và các khoảng còn thiếu','selective acknowledgement TCP SACK blocks cumulative byte gaps scoreboard retransmission',
 'Bên nhận đã thấy đoạn cuối nhưng còn thiếu hai đoạn giữa. Một số ACK cộng dồn có mô tả được cả hai khoảng đã nhận không?',
 'Mỗi đoạn mang 100 byte, bắt đầu từ số thứ tự 0.|ACK chỉ tới byte liên tục đầu tiên còn thiếu.|Gộp các khoảng bên phải ACK và gửi lại các lỗ đã biết.',
 'nhận các đoạn không mất|ACK = đầu khoảng thiếu đầu tiên|SACK = các khoảng đã nhận trên ACK|bù từng khoảng thiếu',
 'Mỗi khối [L,R) mô tả R − L byte\nACK = 100 × số đoạn liên tục từ đầu',
 'TCP đánh số byte. Để dễ tính, dùng số thứ tự tương đối từ 0 của dữ liệu đầu tiên, bỏ qua số thứ tự tiêu thụ bởi SYN. ACK tích lũy không nhảy qua lỗ. Khi đã thương lượng SACK, tùy chọn này mô tả thêm các khối không liên tục.|Mô hình giữ tất cả đoạn ngoài thứ tự và in các khoảng theo địa chỉ để dễ đọc. Trên dây có giới hạn không gian tùy chọn và quy tắc ưu tiên khối mới. Bài tập trung vào thông tin tại bên nhận, không mô phỏng bộ định thời hay điều khiển nghẽn.',
 'Sáu đoạn đánh số 1…6. Mất đoạn 2 và 4. Nhận 1, 3, 5, 6 thì ACK = 100.|SACK mô tả [200,300) và [400,600). Khi đoạn 2 được bù, ACK tiến đến 300 và chỉ còn khối sau.|Bù đoạn 4 nối toàn bộ dãy. ACK = 600, không còn khối SACK.',
 quiz('Đã nhận [0,100) và [200,400). ACK cộng dồn bằng bao nhiêu?','100|200|400',0,'Khoảng [100,200) là lỗ đầu tiên, ACK chưa vượt qua được.'),
 [num('lost','Mất đoạn',2,1,3),opt('second','Đoạn 4','Mất','Đến')],['second',1,'Cho đoạn 4 đến đúng. Hai khối phía sau lỗ đầu tiên thay đổi thế nào?'],
 ({lost,second})=>{
  const missing=second?[lost-1]:[lost-1,3],have=Array(6).fill(false),out=[]
  function receive(j,repair){
   if(j>=0)have[j]=true
   let first=have.indexOf(false)
   if(first<0)first=6
   const blocks=[]
   for(let i=first;i<6;){
    if(!have[i]){i++;continue}
    const l=i
    while(i<6&&have[i])i++
    blocks.push([100*l,100*i])
   }
   const ack=100*first,report=blocks.map(([a,z])=>'['+a+','+z+')').join(' ')
   out.push(frame(repair?3:blocks.length?2:j<0?0:1,j<0?'Đang đợi byte 0.':(repair?'Bù':'Nhận')+' đoạn '+(j+1)+'. ACK '+ack+'. '+(report?'SACK '+report+'.':'Không có khối rời.'),
    {j,have:[...have],ack,blocks,missing},'Đoạn '+have.filter(Boolean).length,'ACK '+ack,'Khối SACK '+blocks.length))
  }
  receive(-1,false)
  range(6).filter(j=>!missing.includes(j)).forEach(i=>receive(i,false))
  missing.forEach(i=>receive(i,true))
  return out
 },
 (b,p,k,s)=>{
  b.tip('Chạm đoạn 1–3 để chọn lỗ đầu, chạm đoạn 4 để thêm hoặc bỏ lỗ thứ hai.')
  b.row(-1.72,range(6).map(i=>'Đ'+(i+1)),s.j,i=>i<3?stepPick(b,'lost',i+1,'Mất đoạn '+(i+1)):i===3?b.flip('second'):b.go(k+1),i=>s.have[i]?mint:s.missing.includes(i)?orange:steel)
  if(s.ack)b.tile(-5.3+5.3*s.ack/600,.52,10.6*s.ack/600-.1,'ACK '+s.ack,mint,b.go(6))
  for(const [l,r] of s.blocks)b.tile(-5.3+(l+r)*5.3/600,.52,10.6*(r-l)/600-.1,l+'…'+r,blue,b.go(k+1))
 })

lab(537,'TCP CUBIC và điểm uốn','TCP congestion control CUBIC RFC 9438 cubic function window target',
 'Sau tín hiệu nghẽn, vì sao cửa sổ mục tiêu CUBIC tăng nhanh rồi chậm lại quanh mức cũ?',
 'Ghi nhớ Wmax rồi nhân cửa sổ với β.|Tìm thời điểm K chạm lại Wmax.|Lập bảng mục tiêu bậc ba theo số giây.',
 'W₀ = βWmax|K = ∛((1−β)Wmax/C)|W(t) = Wmax + C(t−K)³|so các mức tăng mỗi giây',
 'C = 0,4. β = 0,7\nW_cubic(t) = C(t − K)³ + Wmax, K = ∛((1 − β)Wmax/C)',
 'Wmax tính theo số đoạn trước lần giảm, t tính bằng giây kể từ đầu giai đoạn tăng sau phục hồi. Đạo hàm 3C(t − K)² bằng 0 tại K. Trước K đường cong lõm, sau K đường cong lồi.|Đây là đường mục tiêu lý tưởng của thành phần CUBIC. Cửa sổ thực được cập nhật khi nhận ACK và có xét vùng thân thiện TCP, RTT, phục hồi, cách làm tròn và tín hiệu nghẽn tiếp theo. Không đồng nhất số đoạn mục tiêu với tốc độ đường truyền.',
 'Wmax = 36, lấy 70% được 25,2 đoạn. K = ∛(0,3 × 36 / 0,4) = ∛27 = 3 giây.|Giây 2 cho 36 + 0,4 × (−1)³ = 35,6. Giây 3 đúng 36.|Giây 4 là 36,4 và giây 5 là 39,2. Sau khi qua điểm uốn, mức tăng mỗi giây lớn dần.',
 quiz('Với K = 3 và Wmax = 36, W(3) bằng bao nhiêu?','25,2|36|39,2',1,'Tại K, số hạng bậc ba bằng 0.'),
 [num('peak','Wmax',36,12,60,4)],['peak',60,'Tăng cửa sổ cũ. Thời gian K còn là 3 giây không?'],
 ({peak})=>{
  const K=Math.cbrt(.3*peak/.4),series=range(7).map(t=>peak+.4*(t-K)**3)
  return series.map((w,t)=>frame(!t?0:t===1?1:t<K?2:3,t?'t = '+t+' s. W = '+fmt(w,2)+', tăng '+fmt(w-series[t-1],2)+' đoạn.':'Giảm về '+fmt(w)+' đoạn. Mốc K ≈ '+fmt(K)+' giây.',
   {series,w,K,t},'t '+t+' s','K '+fmt(K,2),'W '+fmt(w,2)))
 },
 (b,{peak},k,s)=>{
  b.tip('Chạm một giây để đo cửa sổ mục tiêu. Màu xanh lá ứng với vùng từ K trở đi.')
  posts(b,s.series.map((v,i)=>[i+' s',v,i===k?gold:i<s.K?blue:mint,b.go(i),fmt(v,1)]),Math.max(...s.series))
  b.tile(0,.91,7.2,'Wmax '+peak+'  ·  W(t) '+fmt(s.w,2),cream,b.go(Math.round(s.K)))
 })

lab(538,'Hàng đợi RED và báo nghẽn sớm','RED random early detection AQM EWMA drop probability queue router',
 'Hai hàng đợi có cùng chiều dài tức thời nhưng lịch sử khác nhau. Khi nào router bắt đầu bỏ gói trước khi đầy?',
 'Tính trung bình trượt của độ dài hàng.|So với ngưỡng dưới 2 và ngưỡng trên 6.|So số rút u với xác suất cơ sở để quyết định.',
 'q̄ = (1−w)q̄_cũ + wq|nếu q̄ < 2: p = 0|nếu q̄ ≥ 6: p = 1|khác: p = 0,4(q̄−2)/4|bỏ nếu u < p',
 'w = 1/2. q̄_cũ = 2\np_b = p_max × (q̄ − min_th)/(max_th − min_th) ở miền giữa',
 'RED dùng hàng đợi trung bình để phân biệt đợt tăng ngắn với tắc nghẽn kéo dài. Tín hiệu sớm có thể giúp bên gửi giảm tốc trước khi bộ đệm đầy.|Ví dụ cô lập một lần đến ở hàng chưa đầy, dùng trực tiếp xác suất cơ sở p_b, không điều chỉnh theo số gói từ lần bỏ gần nhất hay thời gian rỗi. Thanh u là một lần rút đã cho, không phải phần trăm gói chắc chắn bị bỏ.',
 'q̄ cũ 2, q = 6. Với w = 1/2, trung bình mới là 4.|Vì 2 ≤ 4 < 6, xác suất cơ sở bằng 0,4 × (4 − 2)/4 = 0,2.|Rút u = 0,15 nhỏ hơn 0,2 nên bỏ gói. Với cùng hàng nhưng u = 0,6 thì nhận gói.',
 quiz('Trong ví dụ, u = 0,2 và p = 0,2. Gói bị bỏ không?','Có|Không|Chưa đủ dữ liệu',1,'Mô hình dùng so sánh nghiêm ngặt u < p, bằng nhau thì nhận.'),
 [num('q','Gói',6,0,10),num('u','u (%)',15,0,95,5)],['q',10,'Đưa trung bình lên đúng ngưỡng trên. Giá trị u có còn ảnh hưởng?'],
 ({q,u})=>{
  const avg=(2+q)/2,percent=avg<2?0:avg>=6?100:10*(avg-2),drop=u<percent
  return [0,avg<2?1:avg>=6?2:3,4].map((line,k)=>frame(line,
   ['(2 + '+q+')/2 = '+fmt(avg)+' gói.',avg<2?'Dưới ngưỡng 2, chưa báo nghẽn.':avg>=6?'Đạt ngưỡng 6, bỏ chắc chắn.':'Ở giữa hai ngưỡng. Xác suất cơ sở '+percent+'%.',
   u+'% '+(drop?'<':'≥')+' '+percent+'%. '+(drop?'Bỏ gói mới.':'Nhận gói mới.')][k],
   {avg,percent,drop},'TB '+fmt(avg),'p '+(k?percent+'%':'—'),k===2?(drop?'Bỏ':'Nhận'):'Chờ'))
 },
 (b,{q,u},k,s)=>{
  b.tip('Chạm hàng để chọn độ dài. Chạm u để thay giá trị rút.')
  b.row(-1.73,range(10).map(i=>i<q?i+1:'·'),-1,i=>stepPick(b,'q',i+1,'Hàng '+(i+1)+' gói'),i=>i<q?blue:steel)
  meters(b,[['Trung bình',fmt(s.avg),blue,b.go(0)],['p cơ sở',k?s.percent+'%':'—',gold,b.go(1)],['u',u+'%',k<2?cream:s.drop?orange:mint,b.flip('u')]])
 })

lab(539,'Tuổi bản ghi trong cache DNS','DNS recursive resolver TTL cache hit expiry time to live',
 'Cùng tên miền được hỏi bốn lần. Truy vấn trúng cache có đặt lại thời gian sống của bản ghi không?',
 'Nếu còn hạn, trả kết quả đã lưu.|Khi hết hạn truy vấn nguồn và đặt hạn mới.|Đếm số lần phải đi ra ngoài bộ đệm.',
 'nếu t ≥ hết_hạn: hỏi nguồn|  hết_hạn = t + TTL|ngược lại: dùng kết quả lưu|còn = hết_hạn − t',
 'TTL còn lại = max(0, thời điểm hết hạn − t)\nChi phí = trúng × 1 ms + trượt × 41 ms',
 'TTL của bản ghi là thời gian bộ phân giải được phép lưu bản trả lời. Mỗi lần trúng, tuổi vẫn tăng và hạn tuyệt đối không đổi. Đây là thời gian sống tính theo giây, khác trường TTL giảm theo từng router trong IPv4.|Giả sử không nạp trước, không phục vụ bản cũ, không có tầng cache khác. Mốc truy vấn tính theo giây, bỏ qua hàng chục mili giây lấy kết quả khi đặt hạn. Tại đúng mốc hết hạn phải hỏi lại.',
 'TTL = 30 s. Hỏi lúc 0 đặt hạn 30, hỏi lúc 10 trúng và còn 20 s.|Hỏi tại 30 đúng lúc hết hạn, phải lấy mới và đặt hạn 60. Lúc 50 trúng, còn 10 s.|Hai trượt và hai trúng tốn 2 × 41 + 2 × 1 = 84 ms.',
 quiz('Hạn tuyệt đối 30 s, trúng ở giây 10. Nếu không làm mới thì hết hạn ở giây nào?','20|30|40',1,'Truy vấn trúng chỉ đọc bản hiện có.'),
 [num('ttl','TTL (s)',30,10,60,10),num('t','Lượt 3',30,20,40,5)],['t',25,'Hỏi sớm hơn năm giây ở lượt 3 và xem lượt 4 còn trúng không.'],
 ({ttl,t})=>{
  const times=[0,10,t,50]
  let expires=0,misses=0,cost=0
  return times.map((now,i)=>{
   const hit=now<expires
   if(!hit){expires=now+ttl;misses++}
   cost+=hit?1:41
   return frame(hit?2:1,'Giây '+now+'. '+(hit?'Trúng, giữ hạn cũ. ':i?'Hết hạn, lấy mới. ':'Cache rỗng, hỏi nguồn. ')+'Còn '+(expires-now)+' s.',
    {times,expires,hit,now,misses,cost},'Hạn '+expires+' s','Trượt '+misses,'Tổng '+cost+' ms')
  })
 },
 (b,p,k,s)=>{
  b.tip('Chạm mốc để xem bộ đệm. Chạm đồng hồ để thay TTL.')
  const x=t=>-5+10*t/110
  b.wire([[-5,.35],[5,.35]],true,steel)
  b.wire([[x(s.now),.35],[x(s.expires),.35]],true,mint,.22)
  b.pulse(x(s.now),.35,'',gold,.35)
  b.tile(x(s.expires),.35,1.59,'Hạn '+s.expires,orange,b.flip('ttl'))
  b.row(-1.76,s.times.map(t=>t+' s'),k,i=>b.go(i),i=>i<k?mint:steel)
 })

lab(540,'Đa đường đồng chi phí ECMP','ECMP flow hash equal cost multipath forwarding next hop load balancing',
 'Ba đường cùng chi phí nhưng tải có thể lệch. Vì sao chuyển tiếp theo luồng không tự chia đều số byte?',
 'Gắn mỗi luồng một mã cố định.|Lấy mã chia dư số đường để chọn chặng kế.|Cộng lượng dữ liệu và tìm tải lớn nhất.',
 'for mỗi luồng f|  cổng = h(f) mod N|  tải[cổng] += byte[f]|độ lệch = tải lớn nhất / tải trung bình',
 'cổng(f) = h(f) mod N\nρ = N × max(tảiᵢ) / Σ tảiᵢ',
 'Với các chặng kế đồng chi phí, ECMP thường giữ các gói cùng luồng trên một đường nhằm giảm đảo thứ tự. Bài cho trước mã phân luồng 0…5 để minh họa ánh xạ chia dư. Thiết bị thật có thể dùng bảng nhóm và trường gói khác nhau.|Số luồng đều chưa bảo đảm số byte đều. Khi thay số đường, phép chia dư có thể đổi đường của nhiều luồng đang tồn tại. Mô hình đo tải gửi đến, không đo độ trễ hay tốc độ thực tế.',
 'Ba đường và sáu luồng dài 8, 1, 1, 2, 1, 2 MB. Các cặp mã (0,3), (1,4), (2,5) cùng đường.|Tải ba đường là 10, 2, 3 MB. Mỗi đường hai luồng, trung bình 15/3 = 5 MB.|Tỉ số cực đại trên trung bình là 10/5 = 2. Nếu chia hai đường, tải trở thành 10 và 5 MB.',
 quiz('Mã 5 và ba đường đánh số từ 0. Chọn đường nào?','0|1|2',2,'5 chia 3 dư 2.'),
 [num('paths','Đường',3,2,4),num('first','F0 (MB)',8,1,10)],['first',1,'Thu nhỏ luồng F0 mà không đổi mã. Tải lớn nhất giảm bao nhiêu?'],
 ({paths,first})=>{
  const sizes=[first,1,1,2,1,2],load=Array(paths).fill(0)
  return [-1,...range(6)].map(i=>{
   const port=i%paths
   if(i>=0)load[port]+=sizes[i]
   const sum=totalOfValues(load),rho=sum?Math.max(...load)*paths/sum:0
   return frame(i===5?3:i<0?0:2,i<0?'Chọn một trong '+paths+' chặng kế cùng chi phí.':'F'+i+' có mã '+i+' → đường '+port+'. Thêm '+sizes[i]+' MB.',
    {i,sizes,port,load:[...load],rho},'Đã chia '+sum+' MB','Đỉnh '+Math.max(...load),'ρ '+fmt(rho,2))
  })
 },
 (b,p,k,s)=>{
  b.tip('Chạm luồng để theo đường đi. Chạm đường ra để đổi số đường.')
  b.row(-1.91,s.sizes.map((v,i)=>'F'+i+' · '+v),s.i,i=>b.go(i+1))
  s.load.forEach((v,j)=>{
   const x=xx(j,s.load.length)
   b.chip(x,.58,10.4/s.load.length-.24,'Đường '+j,v+' MB',s.port===j?gold:mint,b.flip('paths'),.35+.038*v)
   if(j===s.port)b.wire([[xx(s.i,6),-1.36],[x,-.23]])
  })
 })

lab(541,'Bảng luồng trong mạng SDN','SDN flow table OpenFlow match action wildcard controller priority',
 'Hai quy tắc cùng khớp một khung. Switch chọn theo số trường khớp hay theo độ ưu tiên đã cấu hình?',
 'Thử điều kiện cổng vào và VLAN của từng luật.|Giữ luật khớp có mức ưu tiên cao nhất.|Cập nhật bộ đếm của đúng luật đã chọn.',
 'ứng_viên = các luật khớp|chọn argmax ưu tiên|đếm[luật] += 1|thực hiện hành động',
 'R* = argmaxᵣ {ưu tiên(r) với r khớp gói}\nTổng bộ đếm tăng 1 cho một lần tra bảng này.',
 'Mặt điều khiển cài luật, mặt dữ liệu áp dụng chúng. Bài dùng một bảng kiểu OpenFlow với mức ưu tiên khác nhau. R1 khớp cổng 1 và VLAN 10, xuất 2. R2 khớp mọi cổng vào của VLAN 10, xuất 3. R0 ưu tiên 0 khớp mọi gói còn lại, chuyển cho bộ điều khiển.|Một luật ít điều kiện vẫn có thể thắng nếu ưu tiên cao hơn. Duyệt tuần tự ở đây để quan sát, thiết bị có thể so sánh song song. Quy tắc mặc định được đặt tường minh, không phải mọi hệ thống SDN đều gửi gói chưa biết lên bộ điều khiển.',
 'Khung từ cổng 1, VLAN 10 khớp cả R1, R2 và R0.|R1 có mức 20, R2 có mức 10. Chọn R1 và xuất cổng 2. Chỉ bộ đếm R1 tăng 1.|Nếu đổi mức R2 lên 30 thì cùng khung đi cổng 3. VLAN 20 chỉ khớp R0.',
 quiz('Luật cụ thể ưu tiên 20 và luật rộng ưu tiên 30 đều khớp. Luật nào thắng?','Mức 20|Mức 30|Cả hai',1,'Chọn mức cao nhất trong số luật khớp bảng này.'),
 [opt('broad','Ưu tiên R2','10','30'),opt('input','Khung','1 · V10','4 · V10','1 · V20')],['broad',1,'Giữ khung đầu và tăng ưu tiên của luật rộng. Dự đoán cổng ra.'],
 ({broad,input})=>{
  const priority=[0,20,broad?30:10],match=[true,input===0,input!==2]
  const rule=maxId(priority.map((v,i)=>match[i]?v:-1)),port=['Điều khiển','Cổng 2','Cổng 3'][rule]
  return ['Các luật khớp gồm '+range(3).filter(i=>match[i]).map(i=>'R'+i).join(', ')+'.','Mức cao nhất là '+priority[rule]+'. Chọn R'+rule+'.',
   'Tăng đúng một bộ đếm cho R'+rule+'.','Hành động của R'+rule+' → '+port+'.'].map((m,k)=>frame(k,m,
    {rule,priority,match,port},'Khớp '+match.filter(Boolean).length,'Luật '+(k?'R'+rule:'—'),k===3?port:'Đang tra'))
 },
 (b,p,k,s)=>{
  b.tip('Chạm R2 để đổi độ ưu tiên. Chạm khung để thử cổng hoặc VLAN khác.')
  rack(b,s.priority.map((x,i)=>['R'+i+' · '+x,s.match[i]?'Khớp':'—']),k?s.rule:-1,[b.go(0),b.go(1),b.flip('broad')])
  if(k)b.wire([[xx(s.rule,3),-1.04],[0,.42]])
  b.tile(0,.66,5.5,k===3?s.port:'Khung đầu vào',mint,b.flip('input'))
 })
