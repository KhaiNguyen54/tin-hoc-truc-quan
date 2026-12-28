// Group boundaries are exclusive. Every lesson occurs exactly once in the
// full course. The shorter routes deliberately sample several stages.
const courseRoutes=[
 {slug:'kien-truc-may-tinh',focus:'Từ một bit đến tốc độ của cả hệ thống',needs:[],stages:[
  [6,'Từ bit đến mạch tính','Đổi cơ số, phân biệt bit nhớ và tràn, lắp ALU từ cổng logic.',
   'Cộng 0111 và 0001 bằng 4 bit. Kết quả có hợp lệ với số có dấu không?',
   'Tổng là 1000. Nếu không dấu đó là 8. Với bù hai 4 bit, 8 vượt 7 nên cờ tràn bật dù không có bit nhớ ra.'],
  [12,'Đọc và viết hợp ngữ','Lần theo PC, thanh ghi và RAM khi chạy vòng lặp hoặc gọi hàm RISC-V.',
   'Mảng số nguyên 32 bit có địa chỉ đầu 64. Phần tử chỉ số 3 bắt đầu tại đâu?',
   'Mỗi phần tử dài 4 byte. Địa chỉ là 64 + 3 × 4 = 76, tức 0x4C. Lệnh LW đọc bốn byte 76…79.'],
  [18,'Thiết kế và đo CPU','Tách chi phí do phụ thuộc lệnh, dự đoán nhánh và bộ nhớ đệm.',
   '100 lệnh có CPI nền 1, thêm 6 chu kỳ chờ và 2 lần trượt cache, mỗi lần phạt 20 chu kỳ. CPI thực tế?',
   'Nếu các khoảng chờ không chồng nhau thì tổng là 146 chu kỳ. CPI bằng 146/100 = 1,46.'],
  [21,'Ghép thành hệ thống','Dịch địa chỉ, lập ngân sách băng thông và so sánh các cách chạy song song.',
   'Một lõi đạt 80 GFLOP/s và nhận 10 GB/s. Với 2 FLOP mỗi byte, trần tốc độ nào chi phối?',
   'Bộ nhớ chỉ cấp đủ cho 10 × 2 = 20 GFLOP/s. Phải đạt ít nhất 8 FLOP/byte để chạm trần tính toán của mô hình.']
 ]},
 {slug:'he-dieu-hanh',focus:'Từ tiến trình đến bộ nhớ và tệp',needs:[2,430],stages:[
  [2,'Theo dấu một chương trình','Phân biệt tiến trình, luồng và các tài nguyên có thể dùng chung.',
   'Hai tiến trình sau fork cùng dùng mô tả tệp mở. Cha đọc 4 byte rồi con đọc 2 byte từ vị trí đầu. Con đọc ở đâu?',
   'Nếu không có lệnh đặt lại vị trí, mô tả tệp chung đã tiến đến 4. Con đọc byte 4 và 5 rồi để lại vị trí 6.'],
  [6,'Phân chia CPU','Vẽ biểu đồ chạy, tính thời gian chờ và kiểm tra hạn hoàn thành.',
   'A cần 4 ms và B cần 2 ms, cùng đến lúc 0. Dùng Round Robin, A đi trước, lát 2 ms, bỏ phí chuyển. Khi nào B xong?',
   'A dùng 0…2, B dùng 2…4 rồi xong. B đợi 2 ms. A chạy tiếp 4…6.'],
  [14,'Đồng bộ và bộ nhớ ảo','Phân tích tranh chấp, tránh bế tắc và so sánh chính sách thay trang.',
   'Ba khung ban đầu trống nhận 1, 2, 3, 1, 4. LRU thay trang nào khi nạp 4?',
   'Trang 1 vừa được dùng lại. Trang 2 được dùng xa nhất trong quá khứ nên bị thay. Có 4 lỗi trang.'],
  [21,'Lưu trữ và cách ly','Theo một yêu cầu I/O từ lời gọi hệ thống đến thiết bị, rồi xét sự cố hoặc giới hạn tài nguyên.',
   'Xóa tên cuối của tệp khi một tiến trình vẫn mở tệp. Có thu hồi ngay các khối dữ liệu không?',
   'Không. Tên đã mất nhưng tham chiếu mở còn tồn tại. Khi tham chiếu cuối cùng được giải phóng, hệ thống có thể thu hồi các khối.']
 ]},
 {slug:'mang-may-tinh',focus:'Từ khung dữ liệu đến một trang web',needs:[1,429],stages:[
  [4,'Liên kết và mạng cục bộ','Đo trễ truyền, hiểu cách máy chia sẻ đường truyền và chuyển khung.',
   'Gửi khung 1.500 byte qua liên kết 12 Mb/s. Bỏ qua mọi chi phí khác, thời gian đẩy khung lên dây?',
   'Có 12.000 bit, chia cho 12 triệu bit mỗi giây được 0,001 s = 1 ms. Độ trễ lan truyền được tính riêng.'],
  [8,'Địa chỉ và định tuyến','Chia mạng, tra tiền tố dài nhất và giải thích đường đi giữa hai mạng.',
   'Đích 10.1.2.7 khớp cả 10.0.0.0/8 và 10.1.2.0/24. Router chọn tuyến nào?',
   'Tuyến /24 khớp 24 bit đầu, cụ thể hơn /8. Chi phí chỉ được so giữa các tuyến thích hợp cùng tiền tố.'],
  [12,'Truyền tin tin cậy','Dự đoán lần gửi lại, cửa sổ TCP và ảnh hưởng của hàng đợi.',
   'Cửa sổ nhận 18 KiB, cửa sổ nghẽn 12 KiB. Đang có 8 KiB chưa xác nhận. Còn gửi được bao nhiêu?',
   'Giới hạn chung là min(18,12) = 12 KiB. Nếu ứng dụng có dữ liệu, còn 12 − 8 = 4 KiB.'],
  [17,'Dịch vụ đầu cuối','Kết hợp DNS, giao vận, HTTP và bộ đệm để phân tích độ trễ ứng dụng.',
   'Một lần tra DNS tốn 30 ms, mở TCP một RTT và HTTP thêm một RTT. RTT là 40 ms. Cache DNS tiết kiệm bao nhiêu?',
   'Bỏ qua TLS và xử lý tại máy chủ, lần đầu hết 110 ms. Khi bản ghi DNS còn hạn, còn 80 ms nên tiết kiệm 30 ms.']
 ]},
 {slug:'thiet-ke-thuat-toan',focus:'Từ phép đếm đến chứng minh và tối ưu',needs:[],stages:[
  [3,'Đọc và kiểm tra thuật toán','Đếm thao tác, phát biểu bất biến và kiểm tra trên dãy ngắn.',
   'Tìm kiếm nhị phân bỏ nửa trái sau một phép so sánh. Cần giả thiết nào để biết nửa bị bỏ không chứa đáp án?',
   'Dãy tăng không giảm và khóa ở giữa nhỏ hơn mục tiêu. Mọi phần tử từ đầu tới giữa khi đó cũng nhỏ hơn mục tiêu.'],
  [8,'Chọn chiến lược và cấu trúc','So sánh sắp xếp, phân rã bài toán, truy vấn trên cây và lựa chọn tham lam.',
   'Có nhiều lần thay một ô rồi hỏi tổng đoạn. Vì sao không lưu duy nhất một bảng tổng tiền tố?',
   'Một lần thay có thể làm sai cả phần đuôi Θ(n). Fenwick cập nhật và lấy tổng tiền tố trong O(log n), tổng đoạn dùng hiệu hai tổng.'],
  [14,'Trạng thái và đồ thị','Viết truy hồi, chọn thứ tự duyệt và kiểm tra điều kiện của thuật toán đường đi.',
   'Cạnh có trọng số âm nhưng không có chu trình âm. Có luôn chốt được đỉnh gần nhất như Dijkstra?',
   'Không. Đường đi qua đỉnh chưa xét có thể làm nhãn đã chốt giảm. Bellman–Ford cho phép nới lỏng lại và kiểm tra chu trình âm.'],
  [18,'Giới hạn và xấp xỉ','Từ luồng, chuỗi và hình học đến phép quy dẫn và bảo đảm chất lượng nghiệm.',
   'Một ghép cặp cực đại theo bao hàm có 4 cạnh. Lấy cả hai đầu của chúng để phủ đỉnh. Ta biết gì về nghiệm tối ưu?',
   'Bốn cạnh rời nhau cần ít nhất 4 đỉnh. Tám đầu mút phủ mọi cạnh vì không thể thêm cạnh rời nào nữa. Tỉ lệ xấu nhất là 2.']
 ]},
 {slug:'tri-tue-nhan-tao',focus:'Từ tìm đường đến quyết định có căn cứ',needs:[245,258],stages:[
  [2,'Tác tử và tìm kiếm','Xác định trạng thái, hành động, đích và cách ước lượng chi phí.',
   'A* có hai nút với (g,h) là (4,3) và (6,0). Nút nào đứng trước?',
   'Tổng lần lượt là 7 và 6. Nút thứ hai được lấy ra trước, dù chi phí đã đi cao hơn.'],
  [6,'Chiến lược và tri thức','Suy luận với đối thủ, ràng buộc và các luật logic.',
   'MAX có hai nhánh MIN, các lá lần lượt là (7,2) và (5,4). Chọn nhánh nào?',
   'MIN giữ 2 và 4. MAX chọn nhánh thứ hai để bảo đảm 4 khi đối thủ tối ưu.'],
  [10,'Lập kế hoạch dưới bất định','Xây dựng kế hoạch, cập nhật xác suất và tính giá trị dài hạn.',
   'Phần thưởng tức thời 2 và giá trị trạng thái sau chắc chắn bằng 6. Với hệ số chiết khấu 0,5, giá trị hành động?',
   '2 + 0,5 × 6 = 5. Nếu có nhiều trạng thái sau phải lấy kỳ vọng có trọng số theo xác suất chuyển.'],
  [12,'Robot và truy hồi tri thức','Lập lộ trình cho tác tử, xếp hạng tài liệu và kiểm tra bằng chứng của câu trả lời.',
   'Có 4 tài liệu liên quan, top 3 chứa 2 tài liệu đúng. Precision và recall bằng bao nhiêu?',
   'Precision@3 = 2/3. Recall@3 = 2/4. Hai chỉ số này chấm bộ truy hồi, chưa xác nhận tính đúng của văn bản sinh.']
 ]},
 {slug:'may-hoc',focus:'Từ dữ liệu đến đánh giá trên mẫu mới',needs:[276,205],stages:[
  [2,'Chuẩn bị và đánh giá dữ liệu','Chia tập, chọn thước đo và tránh rò rỉ thông tin.',
   'Có 5 ca dương, dự đoán đúng 4 ca và báo nhầm 2 ca. Tính precision và recall.',
   'Precision = 4/(4 + 2) = 2/3, recall = 4/5. Một ca dương bị bỏ sót. Mẫu số của hai đại lượng khác nhau.'],
  [5,'Học có giám sát','Huấn luyện hồi quy, phân lớp và cây tổ hợp, rồi so sánh trên cùng tập xác thực.',
   'Sai số học giảm từ 0,2 xuống 0,05 nhưng lỗi xác thực tăng từ 0,25 lên 0,34. Theo lỗi xác thực chọn mô hình nào?',
   'Chọn mô hình thứ nhất. Mô hình thứ hai có dấu hiệu quá khớp. Giữ tập kiểm thử độc lập cho lần đánh giá cuối.'],
  [9,'Cấu trúc và độ tin cậy','Phân cụm, giảm chiều, tìm ngoại lệ và đo sự khác biệt giữa các nhóm.',
   'Một chiều PCA giải thích 6 trong tổng phương sai 10. Có đủ ngưỡng 80% chưa?',
   'Tỉ lệ là 60%. Các chiều bổ sung phải giải thích ít nhất 2 đơn vị phương sai nữa.'],
  [11,'Chuỗi và học từ phản hồi','Suy luận trạng thái ẩn và ước lượng giá trị hành động qua trải nghiệm.',
   'Q cũ bằng 3. Nhận thưởng 2, max Q kế bằng 4, γ = 0,5 và α = 0,25. Tính Q mới.',
   'Đích TD bằng 2 + 0,5 × 4 = 4. Sai số là 1. Cập nhật được 3 + 0,25 × 1 = 3,25.']
 ]},
 {slug:'hoc-sau',focus:'Từ tensor đến huấn luyện và suy luận',needs:[27,28,57,107],stages:[
  [1,'Tensor và đạo hàm','Tính đầu ra, hàm mất mát và gradient của một mạng nhỏ.',
   'X có dạng 4 × 3, W có dạng 3 × 2, b dài 2. Kích thước XW + b và số tham số?',
   'Có 4 hàng, mỗi hàng 2 đầu ra. W có 6 trọng số và b có 2 số được dùng chung cho 4 hàng. Tổng 8 tham số.'],
  [3,'Huấn luyện ổn định','Chọn khởi tạo, chuẩn hóa, điều chuẩn và phương pháp tối ưu.',
   'Gradient (3,4) có ngưỡng cắt theo chuẩn là 2. Còn lại véc-tơ nào?',
   'Chuẩn ban đầu bằng 5. Nhân cả véc-tơ với 2/5 được (1,2 và 1,6). Hướng không đổi.'],
  [6,'Ảnh, chuỗi và attention','Theo dõi kích thước đặc trưng, bộ nhớ theo thời gian và sự chú ý giữa các token.',
   'Một truy vấn có hai điểm attention bằng nhau, không dùng mặt nạ. Hai giá trị là 2 và 8. Đầu ra vô hướng?',
   'Softmax cho hai trọng số 1/2. Đầu ra là 0,5 × 2 + 0,5 × 8 = 5.'],
  [10,'Thích nghi và sinh dữ liệu','Tính chi phí tinh chỉnh, giải mã, mô hình sinh và chính sách học sâu.',
   'Một ma trận 100 × 100 được tinh chỉnh bằng hai nhân tử LoRA hạng 4. Bao nhiêu tham số cần học nếu đóng băng ma trận gốc?',
   'Hai nhân tử có 100 × 4 + 4 × 100 = 800 phần tử. Đó là 8% của 10.000 trọng số ban đầu, chưa tính tham số phụ.']
 ]}
]
const stageLabels=['Nền tảng','Cốt lõi','Nâng cao','Ứng dụng']
const courseHash=at=>'#lo-trinh-'+courseRoutes[at].slug
function courseStages(at){
 const groups=groupsByChapter[at]
 return courseRoutes[at].stages.map(([end,title,goal,question,answer],i)=>{
  const from=i?courseRoutes[at].stages[i-1][0]:0,part=groups.slice(from,end)
  return {title,goal,question,answer,part,ids:part.flatMap(g=>g[1])}
 })
}

function showRoadmap(at=-1,link=true){
 const hub=at<0,hash=hub?'#lo-trinh':courseHash(at)
 const answered=new Set(prefs.passed)
 const done=ids=>ids.filter(id=>answered.has(id)).length
 const meter=ids=>'<progress value="'+done(ids)+'" max="'+ids.length+'" aria-label="Số câu đã trả lời đúng"></progress>'
 if(link)studyLink(hash)
 if(hub){
  const item=(route,c)=>{
   const ids=courses[c],completed=done(ids)
   return '<button class="roadSubject" style="--tone:'+color[c]+'"><i>'+icon(symbol[c])+'</i><span><strong>'+subjects[c]+'</strong><small>'+route.focus+'</small>'+
    '<span>'+meter(ids)+'<small>'+completed+' / '+ids.length+'</small></span></span>'+icon('right')+'</button>'
  }
  const last=prefs.last
  const entry='<button class="roadResume">'+icon(last?'play':'bulb')+'<span><small>'+(last?'Mở lại bài gần nhất':'Lần đầu học tin học?')+'</small>'+
   '<strong>'+(last?esc(lessons[last].title):'Bắt đầu với 7 bài về máy tính')+'</strong></span>'+icon('right')+'</button>'
  dialog('Lộ trình học','<p class="roadIntro">Mỗi môn có 4 chặng và 7 bài nhập môn. Thanh tiến độ đếm các bài bạn đã trả lời đúng câu dự đoán trên trình duyệt này.</p>'+
   '<button class="trackJump">'+icon('topics')+'<span><strong>6 chuyên đề và phòng thực hành</strong><small>Toán, ảnh, ngôn ngữ, SQL, Cloud và an toàn thông tin</small></span>'+icon('right')+'</button>'+
   '<div class="roadSubjects">'+courseRoutes.map(item).join('')+entry+'</div>','roadmap')
  content.querySelector('.trackJump').onclick=()=>showTracks()
  content.querySelector('.roadResume').onclick=()=>{if(!last)return studyPath(0);quickCourse=-1;panel.close();go(last)}
  all('.roadSubject',content).forEach((b,i)=>b.onclick=()=>showRoadmap(i))
  return
 }
 const {focus,needs}=courseRoutes[at],ids=courses[at],stages=courseStages(at)
 const last=prefs.recent[at],next=ids.find(id=>!answered.has(id))
 const target=ids.includes(last)&&!answered.has(last)?last:next??ids[0]
 const active=stages.findIndex(s=>s.ids.includes(target))
 const lessonBtn=(id,cls='roadLesson')=>'<button class="'+cls+'" data-go="'+id+'"><span>'+esc(lessons[id].title)+'</span>'+
  (answered.has(id)?'<i aria-label="Đã trả lời đúng">'+icon('check')+'</i>':icon('right'))+'</button>'
 const stageHTML=({title,goal,question,answer,part,ids},i)=>{
  const unit=(name,list)=>'<details class="unit"'+(list.includes(target)?' open':'')+'><summary><span>'+name+'</span><small>'+done(list)+' / '+list.length+'</small></summary>'+
   list.map(id=>lessonBtn(id)).join('')+'</details>'
  return '<details class="stage"'+(i===active?' open':'')+'><summary><b>'+pad(i+1)+'</b><span><small>'+stageLabels[i]+'</small><strong>'+title+'</strong></span>'+
   '<span class="stageScore">'+done(ids)+' / '+ids.length+meter(ids)+'</span>'+icon('right')+'</summary>'+
   '<section><p>'+goal+'</p>'+part.map(([name,list])=>unit(name,list)).join('')+
   '<div class="milestone"><strong>Tự kiểm tra cuối chặng</strong><p>'+question+'</p><details><summary>Đối chiếu lời giải</summary><p>'+answer+'</p></details></div></section></details>'
 }
 dialog(subjects[at],'<div class="roadTools"><button class="allPaths">'+icon('left')+' Cả '+subjects.length+' chương</button><button class="quickPath">Nhập môn 7 bài '+icon('right')+'</button></div>'+
  '<div class="roadHero"><strong>'+focus+'</strong><div>'+meter(ids)+'<small>Đã trả lời đúng '+done(ids)+' / '+ids.length+'</small></div>'+
   '<button data-go="'+target+'">'+icon('play')+'<span>'+(next===undefined?'Ôn lại':done(ids)||last?'Học tiếp':'Bắt đầu')+' · '+esc(lessons[target].title)+'</span></button></div>'+
  (needs.length?'<details class="roadPrep"><summary>Có thể ôn trước</summary>'+needs.map(id=>lessonBtn(id)).join('')+'</details>':'')+
  '<div class="stageTabs" role="group" aria-label="Chuyển chặng">'+stageLabels.map((text,i)=>'<button aria-pressed="'+(i===active)+'">'+text+'</button>').join('')+'</div>'+
  '<div class="stages">'+stages.map(stageHTML).join('')+'</div>'+syllabusLinks(at,lessonBtn),'roadmap')
 content.querySelector('.allPaths').onclick=()=>showRoadmap()
 content.querySelector('.quickPath').onclick=()=>studyPath(at)
 all('[data-go]',content).forEach(b=>b.onclick=()=>{
  quickCourse=-1
  panel.close()
  go(+b.dataset.go)
 })
 const panels=all('.stage',content),tabs=all('.stageTabs button',content)
 const sync=()=>tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',panels[i].open))
 const choose=(group,section)=>group.forEach(s=>{s.open=s===section})
 tabs.forEach((tab,i)=>tab.onclick=()=>{
  choose(panels,panels[i])
  sync()
  panels[i].querySelector('summary').focus({preventScroll:true})
  content.querySelector('.stageTabs').scrollIntoView({block:'start'})
 })
 const groups=[panels,...panels.map(s=>all('.unit',s))]
 groups.forEach((group,i)=>group.forEach(section=>{
  // An initially open <details> also queues a toggle. It must not close
  // the learner's more recent choice before the first paint.
  let wasOpen=section.open
  const nativeGroup='name' in section
  if(nativeGroup)section.name='roadmap-group-'+i
  section.ontoggle=()=>{
   if(!section.isConnected||wasOpen===section.open)return
   wasOpen=section.open
   if(!nativeGroup&&wasOpen)choose(group,section)
   if(group===panels)sync()
  }
 }))
}
