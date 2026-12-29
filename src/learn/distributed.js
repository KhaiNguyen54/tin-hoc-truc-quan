const {nodes,live,request,empty}=replicas
const outages=['Không','A','B','A và B','C','A và C','B và C','Cả ba']
const clusterRows=(versions,mask,mark=-1)=>table([['Máy','Liên lạc','Bản'],...nodes.map((n,i)=>[n,mask&1<<i?'Ngắt':'Có','v'+versions[i]])],mark<0?-1:mark+1)
function clusterScene(b,p,k,s){
 const {d,line,group,box,ball,label,go,tip}=b
 d.view(-9,26,1.25,14)
 const locations=[[0,-2.35],[-3.55,.35],[3.55,.35]]
 locations.forEach(([x,z],i)=>{
  const g=group(x,0,z,{...go(i),id:'server'+i}),on=!(s.mask&1<<i)
  const c=!on?'#c2c5c2':i===s.leader?'#ffc04c':s.active.includes(i)?'#6cd9b9':'#93c9eb'
  box(0,.9,0,1.36,1.8,1.1,'#17394b',g)
  for(let j=0;j<3;j++){
   box(0,.36+j*.54,.055,1.26,.45,1.08,c,g)
   ball(-.43,.36+j*.54,.62,.076,on?'#115347':'#be432d',g)
  }
  label(0,2.12,0,nodes[i]+' · '+s.tags[i],.52,c,g,3.3)
  if(!on)label(0,.23,.84,'Ngắt',.37,'#ffd4be',g)
 })
 for(const [i,j,good] of s.arrows){
  const [x,z]=locations[i],[u,v]=locations[j],c=good?'#f7b338':'#de7656'
  const pt=(t,side=0)=>[x+(u-x)*t-(v-z)*side,.94,z+(v-z)*t+(u-x)*side]
  line(pt(.2),pt(.78),.055,c)
  for(const sign of [-1,1])line(pt(.78),pt(.68,sign*.062),.065,c)
 }
 label(0,.39,.61,s.caption,.47,'#fff1c5',undefined,3.8)
 tip('Xoay cụm để xem hướng truyền. Chạm máy để chọn bước.')
}
teach(679,'Nhân bản và độ trễ đồng bộ',
 'Máy A đã lưu v2. Hai bản sao B và C nhận muộn hơn. Đổi thời điểm đọc hoặc ngắt một đường truyền để xem còn bao nhiêu bản mới.',
 [number('Thời điểm (ms)',20,0,60,10),opt('y','Ngắt kết nối','Không','B','C','B và C')],
 'Ghi vào máy chính A.|Chuyển bản ghi tới hai bản sao.|Đếm số máy đã nhận v2.',
 'bản mới tại i ⇔ đã liên lạc và t ≥ tᵢ',
 'So thời điểm quan sát với lúc bản ghi tới từng máy. Đường bị ngắt từ đầu không chuyển bản mới.',
 'Nhân bản bất đồng bộ cho phép A xác nhận trước khi mọi máy có dữ liệu. Mô hình bỏ qua độ trễ ghi ở A. Tới B cần 10 ms, tới C cần 40 ms. Kết nối bị ngắt trước lần gửi và chưa được nối lại.|Trong khoảng trễ, đọc ở một máy khác có thể thấy v1. Ngắt liên lạc không xóa đĩa. Khi nối lại cần cơ chế bắt kịp các cập nhật đã thiếu.',
 ['Thời điểm 30 ms, mọi đường thông. Máy nào còn v1?','C|A|B','C cần tới 40 ms để có v2.'],
 ['Quan sát ở mốc 50 ms',{x:50,y:1},'A ghi v2 tại 0 ms, B cần 10 ms nhưng bị ngắt, C nhận sau 40 ms. Lúc 50 ms có mấy máy có v2?','2|1|3'],
 ({x,y})=>{
  const mask=y*2,online=live(mask),active=online.filter(i=>x>=[0,10,40][i])
  const scene=(copies,caption,arrows=[])=>({mask,active:copies,caption,arrows,leader:0,tags:nodes.map((_,i)=>copies.includes(i)?'v2':'v1')})
  const links=online.slice(1).map(i=>[0,i,true])
  return [
   ['A ← v2 tại 0 ms',`A lưu v2 ngay. B và C đang có v1. Quan sát sau ${x} ms, với ${3-online.length} đường bị ngắt.`,null,1,scene([0],'A đã ghi')],
   ['B cần 10 ms, C cần 40 ms',`A gửi qua ${links.length} đường đang thông. B ${mask&2?'bị ngắt':'cần 10 ms'}, C ${mask&4?'bị ngắt':'cần 40 ms'}.`,null,links.length,scene([0],'Đang gửi',links)],
   ['Đếm máy đã nhận',`Sau ${x} ms, ${active.map(i=>nodes[i]).join(', ')} có v2. Tổng cộng ${active.length} máy mới, ${3-active.length} máy còn v1.`,null,active.length,scene(active,x+' ms',links.filter(a=>active.includes(a[1])))]
  ]
 },{results:['Máy có bản mới lúc đầu','Số đường đang thông','Máy đã có bản mới'],
    needs:[336,340],scene:clusterScene,alias:'asynchronous replication replica lag distributed systems'})

teach(680,'Đọc bản mới và sửa bản cũ',
 'Ba bản sao có số phiên bản khác nhau. Đọc từ một tập máy rồi chuyển giá trị mới nhất nhìn thấy cho các máy đó có giúp cả cụm đồng bộ?',
 [choose('Máy bị ngắt',...outages),second('Phiên bản B',3,1,5)],
 'Đặt phiên bản ban đầu.|Lấy số phiên bản lớn nhất đang thấy.|Sửa các bản thấp hơn trong nhóm liên lạc được.',
 'v* = max {vᵢ | i trả lời}     vᵢ ← v* với i tham gia',
 'Chỉ lấy cực đại khi có ít nhất một phản hồi. Máy nằm ngoài nhóm giữ nguyên phiên bản trên đĩa.',
 'Sửa bản sao khi đọc có thể giúp dữ liệu hội tụ. Giả sử một nguồn tuần tự cấp số phiên bản tăng dần và các bản cùng số luôn có cùng nội dung.|Nếu máy duy nhất có phiên bản mới nhất không tham gia thì có thể trả dữ liệu cũ. Với nhiều bên ghi độc lập phải có quy tắc phát hiện và giải quyết xung đột.',
 ['Nếu ngắt cả ba máy, phiên bản trả về là gì?','Không có kết quả|v0|Luôn là v3','Không nhận được bản ghi nào để so sánh.'],
 ['Sửa bản sao trong vùng liên lạc',{x:2,y:5},'A có v2, B có v5 nhưng bị ngắt, C có v1. Đọc A và C rồi sửa bản cũ theo phiên bản cao nhất nhận được. Sau đó C có phiên bản số mấy?','2|5|1'],
 ({x,y})=>{
  const a=[2,y,1],sync=request({...empty(),versions:a,latest:Math.max(...a)},{mask:x,action:'sync'})
  const b=sync.state.versions,count=sync.online.length
  return [
   ['(A, B, C) = (2, '+y+', 1)',`Trên đĩa đang có v2, v${y}, v1. Tổng cộng ${count} máy còn liên lạc được.`,clusterRows(a,x),count],
   ['v* = max bản đã đọc',count?`Từ ${sync.online.map(i=>nodes[i]).join(', ')}, giá trị cao nhất nhìn thấy là v${sync.reply}. Giữ máy ngoài nhóm nguyên trạng.`:'Cả 3 đường đều ngắt, không có phản hồi để chọn giá trị. Tạm ngừng đồng bộ.',clusterRows(a,x,a.findIndex((v,i)=>v===sync.reply&&sync.online.includes(i))),sync.reply??'Chờ'],
   ['Cập nhật bản thấp hơn',`Sau lượt sửa, dãy phiên bản là ${b.join(', ')}. C ${x&4?'vẫn bị ngắt và giữ':'đang có'} v${b[2]}.`,clusterRows(b,x,2),b[2],{versions:b}]
  ]
 },{results:['Số máy liên lạc được','Phiên bản cao nhất đã đọc','Phiên bản của C sau sửa'],
    needs:[679],alias:'read repair consistency eventual phiên bản'})

teach(681,'Quorum đọc và ghi có giao nhau?',
 'Khi một lần ghi đã được W máy xác nhận, cần đọc từ bao nhiêu máy để chắc chắn gặp ít nhất một máy trong nhóm ghi?',
 [number('Số máy ghi W',2,1,3),second('Số máy đọc R',1,1,3)],
 'Đánh dấu W máy ghi đầu dãy.|Chọn R máy từ cuối để ít giao nhất.|Đếm phần giao tối thiểu.',
 'giao ít nhất = max(0, W + R − N)',
 'Cộng kích thước hai nhóm rồi trừ số máy trong cụm. Nếu kết quả âm, hai nhóm có thể rời nhau.',
 'Với N = 3 máy cố định, W + R > N bảo đảm hai nhóm có phần chung. Để đọc bản vừa ghi, giả sử ghi đã hoàn thành, không có ghi cạnh tranh, phiên bản so được và bên đọc lấy bản mới nhất nhận được.|Chỉ điều kiện giao nhau không đủ chứng minh tính tuyến tính hóa cho mọi giao thức. Một máy hỏng không làm N tự giảm. Giảm yêu cầu có thể tăng khả năng trả lời nhưng đổi bảo đảm.',
 ['N = 3 và W = 1, cần R tối thiểu bao nhiêu để luôn giao?','3|2|1','Với R = 2 vẫn có thể tránh đúng máy vừa ghi.'],
 ['Giao nhỏ nhất của hai đa số',{x:2,y:2},'Ba máy, hai xác nhận ghi và hai phản hồi đọc từ các máy phân biệt trong mỗi nhóm. Giao nhỏ nhất có mấy máy?','1|0|2'],
 ({x,y})=>{
  const w=nodes.slice(0,x),r=nodes.slice(-y),both=w.filter(n=>r.includes(n))
  const view={kind:'sets',left:range(3).filter(i=>i<x&&i<3-y).map(i=>i+1),mid:range(3).filter(i=>i<x&&i>=3-y).map(i=>i+1),right:range(3).filter(i=>i>=x&&i>=3-y).map(i=>i+1),selected:[]}
  return [
   ['N = 3',`Chọn trước ${x} máy ghi gồm ${w.join(', ')}. Còn ${3-x} máy có thể trả lời mà không thuộc nhóm ghi.`,bars(nodes,nodes.map(n=>+w.includes(n))),x],
   ['Đọc từ cuối dãy',`Lấy ${y} máy đọc gồm ${r.join(', ')}. Bảng đánh dấu 1 nếu máy thuộc nhóm ở cột tương ứng.`,table([['Máy','Ghi','Đọc'],...nodes.map(n=>[n,+w.includes(n),+r.includes(n)])]),y],
   ['max(0, W + R − 3)',`Giao ít nhất có ${both.length} máy vì W + R − N = ${x+y-3}. Trên hình hai tập, máy A, B, C lần lượt mang số 1, 2, 3.`,view,both.length]
  ]
 },{results:['Số máy ghi','Số máy đọc','Số máy chung ít nhất'],
    needs:[580,680],alias:'quorum intersection read write replication'})


teach(682,'Phân vùng mạng và lựa chọn CAP',
 'A và B đã xác nhận ghi giá trị 8. C bị tách khỏi nhóm từ trước và còn giá trị 7. C có thể trả lời ngay một lượt đọc mới ra sao?',
 [choose('Cách đọc','Cần hai bản','Cho đọc tại chỗ'),opt('y','Nơi hỏi','C','A')],
 'Ghi lại ranh giới phân vùng.|So số máy nhìn thấy với yêu cầu.|Xác định giá trị trả về hoặc phải chờ.',
 'R = 2 hoặc 1     trả lời khi số máy thấy được ≥ R',
 'Trong ví dụ, đọc hai bản cần liên lạc với ít nhất hai máy. Đọc tại chỗ chỉ cần một máy.',
 'Trong một phân vùng kéo dài, máy còn hoạt động ở phía cô lập không thể vừa luôn trả lời thành công vừa bảo đảm mọi lượt đọc tuân theo thứ tự thời gian của ghi đã hoàn thành ở bên kia. Đây là tình huống của định lý CAP.|Giả sử không có lần ghi nào khác và không biết lúc mạng nối lại. C chưa có thông tin về lần ghi. Ví dụ dùng một chính sách chờ để minh họa, không khẳng định mọi hệ thống chỉ có hai cấu hình cố định.',
 ['C đọc ngay giá trị 7 sau khi ghi 8 hoàn thành có phù hợp tuyến tính hóa không?','Không|Có vì C còn chạy|Có nếu đổi tên máy','Lượt đọc bắt đầu sau khi lần ghi đã trả thành công, nên phải thấy giá trị mới.'],
 ['Phản hồi khi bị cô lập',1,'A và B giữ 8, C giữ 7 và bị cô lập. Nếu cho phép trả lời bằng bản tại chỗ, đọc ở C thấy gì?','7|8|Chờ'],
 ({x,y})=>{
  const n=y?2:1,r=x?1:2,local=y?8:7,ok=n>=r
  const view=table([['Máy','Giá trị','Nhóm'],['A',8,1],['B',8,1],['C',7,2]],y?1:3)
  return [
   ['AB | C',`Sau lần ghi 8 ở A và B, nhóm chứa máy ${y?'A':'C'} có ${n} máy. C vẫn lưu 7.`,view,n],
   ['So số máy với R',`Chính sách cần ${r} phản hồi, nhìn thấy ${n} máy nên ${ok?'đủ':'chưa đủ'} để đọc.`,bars(['Cần','Thấy'],[r,n],1),r],
   ['Chọn kết quả',ok?`Trả về ${local} ở máy ${y?'A':'C'}. ${y?'Đây là giá trị vừa ghi.':'Bản này cũ hơn giá trị 8 đã được xác nhận.'}`:'Phía C chỉ có 1 máy, không đủ 2 bản. Chờ mạng hồi phục làm mất khả năng trả lời ngay.',view,ok?local:'Chờ']
  ]
 },{results:['Số máy cùng phía với C','Số phản hồi cần có','Kết quả đọc tại C'],
    needs:[681],alias:'consistency availability partition tolerance linearizability CAP'})

teach(683,'Đồng hồ logic Lamport',
 'Hai máy có bộ đếm riêng. Khi thông điệp mang mốc nhỏ hơn đồng hồ bên nhận, sự kiện nhận được gán mốc nào?',
 [number('A trước gửi',3,0,10),second('B trước nhận',1,0,12)],
 'Tăng đồng hồ bên gửi trước khi gắn mốc.|So mốc nhận được với đồng hồ B.|Tăng từ mốc lớn hơn.',
 't gửi = A + 1     t nhận = max(B, t gửi) + 1',
 'Mỗi sự kiện tiến thêm một nhịp. Khi nhận, trước hết lấy số lớn hơn trong đồng hồ cục bộ và mốc của gói tin.',
 'Quan hệ xảy ra trước gồm thứ tự cục bộ, cạnh gửi đến nhận và các hệ quả bắc cầu. Đồng hồ Lamport bảo đảm sự kiện trước có mốc nhỏ hơn.|Chiều đảo không luôn đúng. Hai sự kiện không hề trao đổi thông tin vẫn có thể mang hai mốc khác nhau. Mốc logic không cho biết khoảng cách thời gian theo mili giây.',
 ['A gửi ở mốc 5, B đang ở mốc 5. Sau nhận B bằng bao nhiêu?','6|5|10','Lấy cực đại rồi cộng một.'],
 ['Đồng hồ bên nhận đi trước',{x:2,y:8},'A ở 2 rồi tăng khi gửi. B ở 8 ngay trước khi nhận. Mốc nhận theo Lamport là bao nhiêu?','9|4|8'],
 ({x,y})=>{
  const t=x+1,m=Math.max(y,t)
  return [
   ['A ← A + 1',`Máy A từ ${x} tăng lên ${t} khi gửi. Thông điệp mang mốc ${t} sang B.`,flow(['A '+x,'Gửi '+t,'B '+y],1),t],
   ['m ← max(B, t)',`Ở B so mốc cục bộ ${y} với mốc gửi ${t}. Mốc lớn hơn hoặc bằng cả hai là ${m}.`,bars(['B','Tin','m'],[y,t,m],2),m],
   ['B ← m + 1',`Sự kiện nhận lấy ${m} + 1 = ${m+1}. Nó đứng sau mốc gửi ${t} và mốc B cũ ${y}.`,flow(['Gửi '+t,'Nhận '+(m+1)],1),m+1]
  ]
 },{results:['Đồng hồ A khi gửi','Mốc lớn hơn','Đồng hồ B sau nhận'],
    needs:[340],alias:'logical clocks happens before causal order'})

teach(684,'Đồng hồ véc-tơ và sự kiện đồng thời',
 'Hai phiên bản mang mốc (2, 1) và (x, y). Làm sao biết bản nào đã thấy toàn bộ lịch sử của bản kia?',
 [number('Bộ đếm x',1,0,4),second('Bộ đếm y',3,0,4)],
 'Đặt hai véc-tơ cạnh nhau.|So từng chiều độc lập.|Xét có một chiều nhỏ và một chiều lớn không.',
 'u ≺ v ⇔ mọi uᵢ ≤ vᵢ và có ít nhất một uᵢ < vᵢ',
 'Một mốc đi trước khi không lớn hơn ở bất kỳ thành phần nào và nhỏ hơn ở ít nhất một thành phần.',
 'Mỗi máy tăng thành phần riêng và gộp mốc nhận bằng cực đại từng thành phần trước khi tăng. Xét hai bản ghi đã lưu các mốc hợp lệ trong mô hình hai máy.|Nếu mỗi véc-tơ lớn hơn ở một chiều khác nhau, hai lịch sử không so sánh được bằng quan hệ nhân quả. Đồng thời theo nghĩa này không yêu cầu hai sự kiện có cùng giờ thực.',
 ['Vì sao không chỉ so tổng hai tọa độ?','Mất thông tin theo máy|Tổng luôn bằng 0|Tổng luôn khác nhau','(2, 0) và (0, 2) cùng tổng nhưng chứa hai lịch sử khác nhau.'],
 ['Mỗi bên biết nhiều hơn một phía',{x:3,y:0},'u = (2, 1), v = (3, 0). Hai phiên bản có quan hệ nào theo đồng hồ véc-tơ?','Đồng thời|u trước v|v trước u'],
 ({x,y})=>{
  const less=2<x||1<y,more=2>x||1>y,v=less&&more?'Đồng thời':less?'u trước v':more?'v trước u':'Bằng nhau'
  return [
   ['u = (2, 1)',`So u = (2, 1) với v = ${pair(x,y)}. Mỗi cột ghi số sự kiện một phía đã quan sát.`,table([['Mốc','A','B'],['u',2,1],['v',x,y]]),pair(x,y)],
   ['Δ = v − u',`Hiệu theo máy A là ${x} − 2 = ${x-2}, theo B là ${y} − 1 = ${y-1}.`,bars(['A','B'],[x-2,y-1]),pair(x-2,y-1)],
   ['Kiểm tra hai dấu',`Có ${[less,more].filter(Boolean).length} loại dấu khác 0 trong các hiệu. Kết luận về hai mốc là “${v}”.`,table([['u','v','Quan hệ'],['(2, 1)',pair(x,y),v]],1,2),v]
  ]
 },{results:['Đồng hồ véc-tơ v','Hiệu v − u','Quan hệ hai sự kiện'],
    needs:[683,589],alias:'vector clock partial order concurrent causality'})


const faults=['before','after','ok']
const faultChoice=()=>choose('Tình huống','Mất yêu cầu','Mất phản hồi','Bình thường')
teach(685,'Hết thời gian chờ sau khi ghi',
 'Máy khách tăng một bộ đếm từ 0 lên 1 nhưng có thể mất thông điệp. Không thấy phản hồi cho ta biết gì về trạng thái đã lưu?',
 [faultChoice(),second('Số xác nhận W',2,1,3)],
 'Gửi một yêu cầu tăng.|Quan sát nơi có thể mất thông điệp.|So kết quả trên đĩa và ở máy khách.',
 'không phản hồi ⇒ chưa biết kết quả     đã ghi ⇒ có thể mất phản hồi',
 'Trạng thái tại máy chủ và điều máy khách biết là hai thông tin khác nhau. Hết thời gian chờ chưa đủ kết luận thao tác thất bại.',
 'Cụm ba máy đang thông, bộ điều phối ghi lên W bản rồi mới trả lời. Hai vị trí có thể mất tin là trước khi tới máy chủ và trên đường trả về. Chỉ xét một lần tăng.|Khi kết quả chưa rõ, cần tra cứu theo mã thao tác hoặc thử lại theo hợp đồng chống thực hiện trùng. Tự gửi thêm một lần tăng mới có thể làm thay đổi dữ liệu lần thứ hai.',
 ['Hai lần đều thấy timeout có thể tương ứng với hai trạng thái đĩa khác nhau không?','Có|Không|Chỉ khi W bằng 0','Tin đi hoặc tin về đều có thể mất nên cùng biểu hiện ở máy khách.'],
 ['Phản hồi mất sau xác nhận',1,'Bộ đếm bắt đầu từ 0. Hai máy đã xác nhận cùng một yêu cầu tăng 1 rồi phản hồi tới máy khách bị mất. Giá trị mới nhất đã lưu là mấy?','1|0|2'],
 ({x,y})=>{
  const v=request(empty(),{w:y,fault:faults[x]}),s=v.state
  return [
   ['Gửi tăng với mã m1',`Bộ đếm ở v0. Yêu cầu m1 cần ${y} máy xác nhận. Cả 3 đường đến bản sao đều sẵn sàng.`,clusterRows([0,0,0],0),0],
   ['Ghi trước khi trả lời',x?`Máy chủ nhận m1 và ghi v1 lên ${v.used.length} máy trước khi gửi phản hồi. Mỗi phiên bản ứng với một lần tăng.`:'Yêu cầu m1 bị mất trên đường đi. Không máy nào nhận lệnh, bộ đếm nằm ở v0.',clusterRows(s.versions,0),v.used.length],
   ['Đối chiếu hai phía',`Máy khách thấy “${x===2?'đã ghi':'timeout'}”. Bộ đếm thực tế là ${s.latest}. ${x===1?'Chỉ thông điệp trả về bị mất.':x?'Đã nhận xác nhận thành công.':'Lần này thao tác chưa tới nơi.'}`,table([['Khách','Đã lưu'],[x===2?'Thành công':'Timeout',s.latest]],1),s.latest,{reply:v.reply,versions:s.versions}]
  ]
 },{results:['Bộ đếm ban đầu','Bộ đếm sau yêu cầu','Bộ đếm thực tế'],
    needs:[340,681],alias:'timeout lost response ambiguous commit acknowledgment RPC'})

teach(686,'Thử lại và mã thao tác duy nhất',
 'Một lượt tăng đã lưu nhưng máy khách chưa nhận kết quả. Thử lại với cùng mã và với mã mới có gì khác nhau?',
 [choose('Mã lần hai','Giữ m1','Đổi sang m2'),opt('y','Lần đầu mất','Sau lưu','Trước lưu')],
 'Theo dõi mã ở lần đầu bị mất tin.|Tra biên nhận trước khi xử lý lại.|Đếm số lần tác động lên dữ liệu.',
 'có biên nhận → trả kết quả cũ     chưa có → ghi và lưu biên nhận',
 'Gắn một mã ổn định cho mỗi thao tác logic. Khi gặp lại mã với cùng nội dung, trả kết quả đã lưu.',
 'Giả sử điều phối viên ghi cập nhật và biên nhận nguyên tử, có thể tra lại trong suốt thời gian thử. Cùng mã phải thuộc cùng đối tượng và cùng nội dung. Bài chỉ có một bộ đếm và một loại yêu cầu.|Truyền tin có thể diễn ra nhiều lần dù tác động chỉ một lần. Nếu mất biên nhận do hết hạn hoặc hệ thống ngoài không hỗ trợ xử lý trùng, cần thêm cơ chế đối soát.',
 ['Nếu lần đầu chưa đến máy chủ, thử lại m1 lần đầu tới nơi làm gì?','Thực hiện một lần|Bỏ mọi yêu cầu m1|Tự tăng hai lần','Chưa có biên nhận m1 nên thao tác được thực hiện.'],
 ['Đổi mã của lần thử',1,'Lần đầu m1 đã tăng từ 0 lên 1 nhưng mất phản hồi. Lần sau dùng m2 và được nhận. Bộ đếm thành bao nhiêu?','2|1|0'],
 ({x,y})=>{
  const first=request(empty(),{fault:y?'before':'after'}),key=x?'m2':'m1',again=request(first.state,{key})
  const cached=again.status==='cached',out=again.state.latest
  return [
   ['Thử m1 → timeout',`Mất tin ${y?'trước':'sau'} khi lưu. Bộ đếm lúc này là ${first.state.latest}, ${y?'chưa có':'đã có'} biên nhận m1.`,clusterRows(first.state.versions,0),first.state.latest],
   ['Tra mã '+key,`Yêu cầu thứ hai dùng ${key}. Tra bảng ${cached?'thấy kết quả 1, bỏ qua phép tăng':'chưa thấy mã này, nên thực hiện phép tăng'}.`,flow([key,'Tra mã',cached?'Đã có':'Tạo mới'],2),cached?'Có':'Chưa'],
   ['Trả kết quả của '+key,`Sau 2 lần gửi có ${out} lần tăng thực tế. Máy khách nhận ${again.reply} và bộ đếm ở giá trị ${out}.`,bars(['Gửi','Tăng'],[2,out],1),out]
  ]
 },{results:['Lần tăng đã ghi','Mã thao tác đã có','Tổng số lần tăng'],
    needs:[685,331],alias:'idempotency key retry deduplication at least once'})


teach(687,'Chia mảnh dữ liệu theo phần dư',
 'Mã đơn hàng từ 0 tới 11 được chia lên ba máy. Nếu đổi số máy, bao nhiêu mã bị ánh xạ sang vị trí khác?',
 [number('Số máy mới',4,2,6),second('Mã cần xem',7,0,11)],
 'Tính phần dư khi chia cho 3.|Đổi môđun theo số máy mới.|So bảng cũ và mới với 12 mã.',
 'máy(k, n) = k mod n',
 'Đánh số máy từ không. Lấy phần dư của mã khi chia cho số máy để tìm máy chứa bản ghi.',
 'Chia mảnh (sharding) phân bố các khóa khác nhau lên những máy khác nhau. Nhân bản lại nhằm lưu nhiều bản của cùng một khóa. Có thể dùng cả hai trong một hệ thống.|Nếu khóa không đều, số bản ghi hoặc lưu lượng trên máy có thể chênh lệch. Thay số máy trong hàm phần dư khiến nhiều khóa phải chuyển, kể cả giữa các máy cũ.',
 ['Mã 11 khi chia cho 3 đến máy nào?','2|3|0','11 = 3 × 3 + 2 nên phần dư là 2.'],
 ['Thu cụm còn hai máy',{x:2,y:11},'Các mã 0…11 đổi từ k mod 3 sang k mod 2. Có bao nhiêu mã đổi số máy?','8|6|4'],
 ({x,y})=>{
  const a=range(12).map(i=>i%3),b=range(12).map(i=>i%x),changes=a.map((v,i)=>+(v!==b[i]))
  return [
   ['cũ = k mod 3',`Mã ${y} ban đầu tới máy ${a[y]}, do ${y} = 3 × ${Math.floor(y/3)} + ${a[y]}.`,pixels([a.slice(0,6),a.slice(6)],y,2),a[y]],
   ['mới = k mod '+x,`Chia ${y} cho ${x}, được phần dư ${b[y]}. Với riêng mã này ${changes[y]?'phải đổi':'giữ nguyên'} máy.`,pixels([b.slice(0,6),b.slice(6)],y,x-1),b[y]],
   ['Đếm địa chỉ thay đổi',`Duyệt cả 12 mã. Có ${sum(changes)} ô đánh dấu 1 cần chuyển, ${12-sum(changes)} ô giữ 0 vì vẫn ở máy cũ.`,pixels([changes.slice(0,6),changes.slice(6)],y,1),sum(changes)]
  ]
 },{results:['Chỉ số mảnh cũ','Chỉ số mảnh mới','Số khóa đổi mảnh'],
    needs:[679],alias:'sharding horizontal partition modulo phân mảnh'})

teach(688,'Phân phối khóa trên vòng nhất quán',
 'Trên vòng mười hai vị trí, thêm một máy giữa hai máy cũ. Những khóa nào phải rời máy đang giữ chúng?',
 [number('Chỗ đặt D',5,5,7),second('Vị trí khóa',9,0,11)],
 'Xếp A, B và C ở các mốc 0, 4, 8.|Giao khóa cho máy đầu tiên không nhỏ hơn vị trí khóa.|Chèn D rồi đo đoạn đổi chủ.',
 'chủ(k) = máy đầu tiên từ k theo chiều tăng, có vòng lại',
 'Vị trí khóa trùng máy thì giao ngay máy đó. Nếu đi hết vị trí 11, tiếp tục từ 0.',
 'Vòng băm nhất quán ánh xạ máy và khóa lên cùng một dải xoay vòng. Bài đã cho sẵn vị trí, mỗi mốc có đúng một khóa. Hình trải thẳng vòng thành hai hàng 0…5 và 6…11.|Thêm D chỉ chuyển phần cung từ ngay sau B đến hết D. Hệ thống thực có thể gán nhiều điểm ảo cho mỗi máy để phân phối đều hơn.',
 ['Với ba máy ban đầu, vị trí 11 do máy nào giữ?','A tại 0|B tại 4|C tại 8','Không còn máy ở phía sau 11, nên vòng lại máy A.'],
 ['Thêm máy sát trước C',7,'Trên vòng 0…11, mỗi vị trí có một khóa thuộc máy đầu tiên từ đó theo chiều tăng, kể cả chính vị trí đó. A, B, C ở 0, 4, 8. Chèn D tại 7, D nhận mấy khóa?','3|4|7'],
 ({x,y})=>{
  const owner=(v,added)=>v===0||v>8?'A':v<=4?'B':added&&v<=x?'D':'C'
  const moved=range(12).filter(i=>owner(i,false)!==owner(i,true))
  const band=added=>table([['0–5',...steps(6,i=>owner(i,added))],['6–11',...steps(6,i=>owner(i+6,added))]],y<6?0:1,y%6+1)
  return [
   ['0 → 4 → 8 → 0',`Đi từ vị trí ${y} theo chiều tăng, gặp máy ${owner(y,false)} trước. Dự định đặt D tại ${x}.`,band(false),owner(y,false)],
   ['0 → 4 → '+x+' → 8 → 0',`Sau khi chèn D ở ${x}, khóa tại ${y} thuộc máy ${owner(y,true)}. Các mốc A, B, C giữ nguyên.`,band(true),owner(y,true)],
   ['Đếm k với 4 < k ≤ '+x,`Chỉ các vị trí ${moved.join(', ')} chuyển từ C qua D, tổng cộng ${moved.length} khóa trong 12 khóa.`,pixels(steps(2,j=>steps(6,i=>+moved.includes(j*6+i))),moved,1),moved.length]
  ]
 },{results:['Máy giữ khóa ban đầu','Máy giữ khóa sau khi thêm nút','Số khóa chuyển máy'],
    needs:[687],alias:'consistent hashing ring virtual nodes'})

teach(689,'Độ trễ đuôi khi hỏi nhiều mảnh',
 'Một trang phải đợi tất cả máy trả lời. Dù từng máy ít khi chậm, xác suất cả trang bị chậm tăng ra sao?',
 [number('Số mảnh n',4,1,16),second('Máy chậm (%)',5,0,30,5)],
 'Tìm xác suất một máy kịp hạn.|Nhân xác suất mọi máy đều kịp.|Lấy phần bù cho ít nhất một máy chậm.',
 'P(trang trễ) = 1 − (1 − p)ⁿ',
 'Nếu từng máy trễ với xác suất p và độc lập, xác suất n máy đều đúng hạn là một trừ p lũy thừa n.',
 'Truy vấn tỏa ra nhiều mảnh (fan-out) hoàn thành khi phần trả lời muộn nhất tới. Ta chỉ xét hạn chung và bỏ qua chi phí ghép kết quả.|Giả định độc lập có thể sai nếu nhiều máy dùng chung đường mạng hoặc bị tải cao cùng lúc. Cần đo độ trễ từ phía người dùng và các phân vị cao.',
 ['Hai máy cùng có 10% khả năng trễ và độc lập. Cả hai kịp với xác suất nào?','81%|90%|99%','Mỗi máy kịp 0,9 nên xác suất chung là 0,9².'],
 ['Hai nhánh cùng phải xong',{x:2,y:10},'Trang chờ cả hai mảnh độc lập. Mỗi mảnh trễ 10%. Xác suất trang trễ là bao nhiêu?','19%|20%|1%'],
 ({x,y})=>{
  const p=y/100,ok=(1-p)**x,f=t=>value(100*t)+'%'
  return [
   ['q = 1 − p',`Mỗi máy có ${y}% khả năng trễ, nên xác suất kịp hạn là ${100-y}%. Có ${x} mảnh phải chờ.`,bars(['Kịp','Trễ'],[100-y,y],0),f(1-p)],
   ['P(kịp hết) = qⁿ',`Giả sử độc lập, xác suất cả ${x} máy kịp là (${value(1-p)})^${x} ≈ ${f(ok)}.`,plot([steps(16,i=>[i+1,(1-p)**(i+1)])],[[x,ok,'Kịp']],{axes:['Số mảnh','Xác suất kịp']}),f(ok)],
   ['P(trễ) = 1 − qⁿ',`Phần bù của sự kiện tất cả cùng kịp cho xác suất trang trễ xấp xỉ ${f(1-ok)}.`,bars(['Máy','Trang'],[y,100*(1-ok)],1),f(1-ok)]
  ]
 },{results:['Một mảnh kịp hạn','Mọi mảnh kịp hạn','Xác suất trễ hạn'],
    needs:[614,687],alias:'tail latency fan-out distributed query'})

teach(690,'Cân bằng tải theo số kết nối',
 'Ba máy phục vụ cùng một dịch vụ nhưng có sức chứa khác nhau. Nếu tính cả trọng số năng lực thì đẩy kết nối tiếp theo về đâu?',
 [number('Kết nối tại B',5,0,10),second('Trọng số B',2,1,4)],
 'Đo số kết nối còn mở ở mỗi máy.|Chia tải cho trọng số tương đối.|Giao một kết nối cho điểm thấp nhất.',
 'i* = arg minᵢ (Cᵢ / wᵢ)',
 'Lấy số kết nối đang hoạt động chia trọng số năng lực của từng máy. Chọn tỷ lệ nhỏ nhất, hòa thì ưu tiên theo thứ tự A, B, C.',
 'Weighted least connections hợp lý khi số kết nối là một chỉ báo tốt về tải và trọng số phản ánh năng lực tương đối. Ở đây mọi máy đều sẵn sàng và chọn theo trạng thái trước khi giao.|Một kết nối có thể phục vụ nhiều yêu cầu. Nếu lượng công việc chênh lệch lớn, cần quan sát thêm hàng đợi, độ trễ và mức sử dụng tài nguyên.',
 ['Cùng bốn kết nối, máy trọng số 2 có điểm nào?','2|4|8','Theo quy ước chia tải, điểm bằng 4/2.'],
 ['Chọn đích theo tải có trọng số',{x:6,y:3},'A, B, C lần lượt có 3, 6, 4 kết nối và trọng số 1, 3, 1. Chọn máy có số kết nối chia trọng số nhỏ nhất. Máy nào nhận kết nối kế tiếp?','B|A|C'],
 ({x,y})=>{
  const c=[3,x,4],scores=[3,x/y,4],i=scores.indexOf(Math.min(...scores)),next=c.map((v,j)=>v+ +(i===j))
  return [
   ['C = [3, '+x+', 4]',`Hệ thống đang có ${sum(c)} kết nối. Riêng B có ${x}, với năng lực tương đối ${y}.`,bars(nodes,c,1),sum(c)],
   ['s = C / w',`Chia cho trọng số. Ba điểm là 3, ${value(x/y)}, 4. Điểm của B dùng phép chia ${x}/${y}.`,bars(nodes,scores,i),x/y],
   ['Tăng C ở máy được chọn',`Máy ${nodes[i]} đạt cực tiểu ${value(scores[i])} đầu tiên. Sau khi giao, ba máy có ${next.join(', ')} kết nối.`,bars(nodes,next,i),nodes[i]]
  ]
 },{results:['Tổng kết nối','Tải chuẩn hóa nhỏ nhất','Máy nhận kết nối'],
    needs:[323,338],alias:'load balancer weighted least connections cân bằng tải'})


teach(691,'Bầu trưởng nhóm trong Raft',
 'A vừa hết hạn chờ và tự bỏ phiếu. Quan sát từng phản hồi để tìm thời điểm sớm nhất A có thể trở thành trưởng nhóm.',
 [choose('Ngắt khỏi A','Không','B','C','B và C'),opt('y','Đã bầu bên khác','Không','B','C','Cả B và C')],
 'A vào nhiệm kỳ mới và tự bầu.|Gửi yêu cầu rồi nhận lần lượt B và C.|Kiểm tra đa số trong cụm cố định.',
 'đa số = ⌊N/2⌋ + 1     thành trưởng khi phiếu nhận ≥ đa số',
 'Chia số thành viên cấu hình cho hai, lấy phần nguyên rồi cộng một. Chỉ đếm phiếu đồng ý đã nhận trong cùng nhiệm kỳ.',
 'Raft dùng tối đa một phiếu mỗi máy mỗi nhiệm kỳ và kiểm tra nhật ký ứng viên có đủ mới. Xét nhiệm kỳ 4 với ba nhật ký đủ mới, B hoặc C có thể đã bỏ phiếu cho ứng viên khác trước khi A liên lạc.|Giả sử không xuất hiện nhiệm kỳ cao hơn trong lượt này. Yêu cầu gửi đi chưa phải phiếu nhận về. Nếu chưa đủ đa số, A không tự lên trưởng, dù chỉ mình A còn liên lạc được.',
 ['Cấu hình A, B, C nhưng chỉ A còn liên lạc được. Cần mấy phiếu?','2|1|3','Đa số tính trên cấu hình ba máy, không thay bằng số máy đang thấy.'],
 ['Phiếu bầu trong cụm ba máy',{x:1,y:0},'Trong cụm ba máy, A tự bầu và không liên lạc được B. C đồng ý. Sau khi nhận phiếu C, A có tổng cộng mấy phiếu?','2|1|3'],
 ({x,y})=>{
  const mask=x*2,peers=live(mask).slice(1)
  const responds=i=>!(mask&1<<i),grants=i=>responds(i)&&!(y*2&1<<i)
  const status=i=>!responds(i)?'không trả lời':grants(i)?'đồng ý':'đã bầu bên khác'
  const phase=k=>{
   const replies=peers.filter(i=>k>=i+1),active=[0,...replies.filter(grants)],votes=active.length,leader=votes>=2?0:-1
   const arrows=k===1?peers.map(i=>[0,i,true]):k===2||k===3?replies.filter(i=>k===i+1).map(i=>[i,0,grants(i)]):[]
   const tags=[leader===0?'Trưởng':'Ứng viên',...[1,2].map(i=>!responds(i)?'Vắng':!replies.includes(i)?'Chờ':grants(i)?'Đồng ý':'Từ chối')]
   return {mask,active,leader,arrows,tags,votes,caption:votes+' phiếu · cần 2'}
  }
  const second=phase(2),third=phase(3),out=phase(4)
  return [
   ['A tự bầu, kỳ 4',`Ba máy cần 2 phiếu. A có 1 phiếu của chính mình, vẫn là ứng viên. Có ${peers.length} máy khác liên lạc được.`,null,1,phase(0)],
   ['Gửi RequestVote',`Gửi yêu cầu tới B và C, ${peers.length} đường thông. Chưa nhận lá phiếu nào từ bên ngoài, A vẫn có 1 phiếu.`,null,1,phase(1)],
   ['Xét phản hồi từ B',`B ${status(1)}. A có ${second.votes} phiếu, ${second.leader===0?'đã lên trưởng ngay ở bước này':'chưa đạt ngưỡng 2'}.`,null,second.votes,second],
   ['Xét phản hồi từ C',`C ${status(2)}. Sau phản hồi hoặc hết thời gian đợi C, A có ${third.votes} phiếu, ${third.leader===0?'đã là trưởng':'vẫn là ứng viên'}.`,null,third.votes,third],
   ['Đối chiếu với đa số',`A kết thúc lượt với ${out.votes} phiếu trên 3 máy. ${out.leader===0?'Đạt ngưỡng 2, A là trưởng nhóm.':'Không đủ 2, A chưa được bầu.'}`,null,out.votes,out]
  ]
 },{results:['Phiếu tự bầu','Phiếu trước phản hồi','Phiếu sau khi xét B','Phiếu sau khi xét C','Tổng phiếu của A'],
    needs:[679,681],scene:clusterScene,alias:'Raft consensus election majority term leader RequestVote đồng thuận'})

teach(692,'Cam kết mục nhật ký trong Raft',
 'Trưởng nhóm đã chép mục số 6 tới một đa số. Có được tăng ngay chỉ số cam kết nếu mục đó thuộc nhiệm kỳ cũ?',
 [choose('Kỳ của mục 6','Hiện tại · 4','Trước · 3'),second('Số bản có mục 6',2,1,3)],
 'So chỉ số khớp của ba máy.|Đếm số bản có mục cần xét.|Kiểm tra điều kiện nhiệm kỳ hiện tại.',
 'tăng trực tiếp tới n nếu #match ≥ đa số và log[n].term = currentTerm',
 'Đếm máy đã có mục ở vị trí n hoặc xa hơn trong tiền tố khớp. Mục được dùng để nâng trực tiếp chỉ số phải thuộc nhiệm kỳ của trưởng hiện tại.',
 'Xét trưởng A nhiệm kỳ 4, đã biết các mục đến 5 được cam kết, chưa có mục sau 6. Mỗi bản được tính là đã xác nhận lưu trùng tiền tố của trưởng tới vị trí đó.|Trong Raft, không suy ra mục nhiệm kỳ cũ an toàn chỉ bằng đếm bản sao. Khi một mục mới của kỳ hiện tại được cam kết, các mục trước nó trong cùng tiền tố cũng được cam kết.',
 ['Chỉ một bản của mục kỳ hiện tại trong cụm ba máy đã đủ chưa?','Chưa|Đủ|Đủ nếu ở A','A đã được tính trong số bản, vẫn cần thêm một máy.'],
 ['Đa số cho mục nhiệm kỳ cũ',1,'Trưởng kỳ 4 có commitIndex = 5. Mục 6 của kỳ 3 đã có trên hai máy và chưa có mục sau. Chỉ đếm bản sao theo Raft, commitIndex mới là mấy?','5|6|3'],
 ({x,y})=>{
  const match=nodes.map((_,i)=>i<y?6:5),term=4-x,ok=y>=2&&term===4,next=ok?6:5
  return [
   ['matchIndex theo từng máy',`Nhật ký khớp tới các chỉ số ${match.join(', ')}. Mục 6 thuộc nhiệm kỳ ${term}, A đang ở nhiệm kỳ 4.`,bars(nodes,match),term],
   ['Đếm matchIndex ≥ 6',`Có ${y} máy khớp đến 6. Điều kiện đa số cần 2 bản, hiện ${y>=2?'đã':'chưa'} đạt.`,bars(['Bản có','Cần'],[y,2],0),y],
   ['So kỳ mục với kỳ trưởng',`Kỳ ${term} ${x?'khác':'trùng'} kỳ 4. ${ok?'Cả hai điều kiện đều đúng':'Chưa đủ cả hai điều kiện'}, nên chỉ số cam kết là ${next}.`,table([['Trước','Mục','Sau'],[5,6,next]],1,2),next]
  ]
 },{results:['Nhiệm kỳ của mục số 6','Máy đã chép mục số 6','Chỉ số cam kết'],
    needs:[691],alias:'Raft commitIndex matchIndex replicated log term'})

teach(693,'Cam kết hai pha và trạng thái chờ',
 'Muốn giữ chỗ và trừ suất ăn trong một giao dịch, bộ điều phối phải làm gì khi một bên từ chối hoặc quyết định chưa tới nơi?',
 [choose('Phản hồi của B','Sẵn sàng','Từ chối'),opt('y','Quyết định tới A','Đã tới','Chưa tới')],
 'A và B ghi nhận kết quả chuẩn bị.|Bộ điều phối ghi quyết định bền vững.|Xét A đã nhận được quyết định cuối chưa.',
 'COMMIT ⇔ tất cả YES trong lượt đủ phản hồi     một NO ⇒ ABORT',
 'Bộ điều phối chỉ cam kết khi nhận đủ phiếu thuận. Bên đã bỏ phiếu thuận phải tuân theo quyết định cuối.',
 'Trong hai pha (2PC), A luôn ghi trạng thái đã chuẩn bị và giữ tài nguyên. B có thể từ chối. Ví dụ bộ điều phối nhận đủ hai phản hồi, ghi quyết định trước khi thông báo.|Nếu sau khi chuẩn bị, A bị cô lập khỏi tất cả nguồn có thể xác nhận quyết định, A có thể phải chờ. Tự hủy sau khi đã đồng ý có thể làm hai bên khác kết quả.',
 ['Một phiếu NO và một YES có thể cam kết chung không?','Không|Có vì đủ hai phiếu|Có khi A gửi trước','Cam kết hai pha đòi hỏi mọi bên sẵn sàng.'],
 ['Thành viên mất liên lạc',{x:0,y:1},'A và B đều YES, bộ điều phối đã ghi COMMIT. A bị cô lập trước khi nhận quyết định. A đang ở trạng thái nào?','Chờ quyết định|Đã cam kết|Đã hủy'],
 ({x,y})=>{
  const v=x?'ABORT':'COMMIT',res=y?'Chờ quyết định':x?'Đã hủy':'Đã cam kết'
  return [
   ['Pha 1 · PREPARE',`A đã lưu PREPARED và trả YES. B trả ${x?'NO':'YES'}. Có ${2-x} trong 2 bên sẵn sàng.`,table([['Bên','Phiếu'],['A','YES'],['B',x?'NO':'YES']]),2-x],
   ['Pha 2 · lưu quyết định',`Với ${2-x}/2 phiếu YES, bộ điều phối ghi ${v} bền vững trước khi phát thông báo.`,flow(['Chuẩn bị',v,'Thông báo'],1),v],
   ['A xử lý khi đã biết kết quả',`A ${y?'chưa nhận quyết định và còn giữ tài nguyên':'đã nhận '+v+' nên có thể nhả tài nguyên'}. Trạng thái tại A là “${res}”.`,table([['Điều phối','A'],[v,res]],1,1),res]
  ]
 },{results:['Số phiếu thuận','Quyết định của bộ điều phối','Trạng thái tại A'],
    needs:[685,733],alias:'two phase commit distributed transactions blocking coordinator'})

teach(694,'Saga và hành động bù',
 'Đơn hàng đi qua ba dịch vụ độc lập. Nếu giao hàng thất bại sau khi đã giữ kho và thu tiền, phải bù theo thứ tự nào?',
 [choose('Nơi thất bại','Giao hàng','Thu tiền','Giữ kho','Hoàn tất'),opt('y','Lần bù đầu','Thành công','Tạm lỗi')],
 'Ghi nhận các bước cục bộ đã hoàn tất.|Xếp hành động bù theo chiều ngược.|Thực hiện đến khi xong hoặc gặp lỗi.',
 'S₁…Sₖ thành công rồi lỗi ⇒ bù Cₖ…C₁',
 'Với chuỗi phụ thuộc tuần tự này, bắt đầu bù bước thành công cuối cùng, rồi lùi dần về đầu.',
 'Saga gồm nhiều giao dịch cục bộ. Giả sử thất bại đã rõ và bước lỗi không gây tác động. Bù thu tiền là hoàn tiền, bù giữ kho là nhả hàng. Hành động bù là giao dịch mới, có thể thất bại.|Quy trình cần lưu trạng thái để tiếp tục an toàn. Các bên khác có thể đã thấy kết quả trung gian, và bù không xóa được mọi tác động như thư xác nhận đã gửi.',
 ['Nếu thu tiền thất bại rõ ràng trước khi trừ tiền, có cần hoàn tiền không?','Không|Luôn cần|Cần hai lần','Chỉ bước giữ kho đã thành công nên chỉ cần nhả kho.'],
 ['Dừng ở bước hoàn tiền',{x:0,y:1},'Giữ kho và thu tiền thành công, giao hàng lỗi. Bù theo thứ tự hoàn tiền rồi nhả kho, dừng ngay khi hoàn tiền lỗi. Còn mấy bước bù chưa xong?','2|1|0'],
 ({x,y})=>{
  const actions=['Giữ kho','Thu tiền','Giao hàng'],n=[2,1,0,3][x]
  const plan=x===3?[]:['Nhả kho','Hoàn tiền'].slice(0,n).reverse(),pending=y?plan.length:0
  return [
   ['Lưu các bước đã xong',`Đã xong ${n}/3 giao dịch cục bộ. ${n===3?'Cả đơn hàng hoàn tất.':'Bước “'+actions[n]+'” thất bại rõ ràng.'}`,flow(actions,n),n],
   ['Xếp ngược phần cần bù',`Có ${plan.length} hành động bù. ${plan.length?'Thứ tự là '+plan.join(' → ')+'.':'Không có tác động nào cần đảo trong trường hợp này.'}`,flow(plan.length?plan:['Không cần bù'],0),plan.length],
   ['Ghi tiến độ bù',`Đã bù xong ${plan.length-pending} bước, còn ${pending}. ${pending?'Cần thử lại “'+plan[0]+'” an toàn.':'Không còn bước bù đang chờ.'}`,bars(['Cần','Xong','Chờ'],[plan.length,plan.length-pending,pending],2),pending]
  ]
 },{results:['Số bước đã xong','Số hành động cần bù','Số bước bù còn lại'],
    needs:[686,693],alias:'saga compensating transaction bù trừ'})
