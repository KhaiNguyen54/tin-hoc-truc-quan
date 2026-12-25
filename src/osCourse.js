// Stable IDs also keep old links, bookmarks and completed predictions intact.
const osGroups=[
 ['Bắt đầu với hệ điều hành',[403,6,406,407]],
 ['Luồng và giao tiếp giữa tiến trình',[408,409,410]],
 ['Lập lịch trên một CPU',[411,412,38,7,427]],
 ['Ưu tiên và chống bỏ đói',[413,414,415,416]],
 ['Chia sẻ CPU và cân bằng tải',[417,418,419,422]],
 ['Lập lịch thời gian thực',[420,421]],
 ['Vùng tới hạn và khóa',[8,371,372,373,374]],
 ['Phối hợp nhiều luồng',[375,376,378,379,380]],
 ['Bế tắc và cách phòng ngừa',[9,377,381,382]],
 ['Tránh và phục hồi bế tắc',[383,384,385]],
 ['Cấp phát và phân mảnh bộ nhớ',[355,356,357,358,359]],
 ['Không gian địa chỉ và dịch địa chỉ',[360,10,361,362]],
 ['Bộ nhớ ảo và thay trang',[363,364,39,365,366,367]],
 ['Kiểm soát áp lực bộ nhớ',[368,369,370]],
 ['Thiết bị và vào ra',[404,405,386]],
 ['Lập lịch đầu đọc đĩa',[387,388,389,390,391,392]],
 ['Ổ thể rắn và mảng đĩa',[393,394,395]],
 ['Tổ chức tệp và khối dữ liệu',[396,397,398,399,400]],
 ['Thư mục, quyền và tính nhất quán',[401,423,402]],
 ['Ảo hóa và giới hạn tài nguyên',[424,425]],
 ['Thực hành tổng hợp',[426]]
]
const osPath=[
 [403,'Khi mở tệp, vì sao ứng dụng cần đến hệ điều hành?'],
 [6,'Trong lúc một chương trình đợi đĩa, CPU có thể làm gì?'],
 [411,'Nếu nhiều việc cùng sẵn sàng, ai được chạy trước?'],
 [8,'Vì sao cộng 1 hai lần mà kết quả chỉ bằng 1?'],
 [10,'Địa chỉ mà ứng dụng thấy nằm ở đâu trong RAM?'],
 [405,'Dữ liệu từ thiết bị được đưa vào RAM bằng cách nào?'],
 [426,'Vì sao đọc lại cùng một tệp thường nhanh hơn?']
]
const osProjects=[
 ['Theo dấu một lần đọc','P1 chạy 2 ms, chờ đĩa 4 ms rồi chạy 1 ms. P2 đã sẵn sàng và cần đúng 4 ms. Vẽ lịch trên một lõi, bỏ qua phí chuyển.','Cho P2 chạy trong khoảng 2–6. P1 kết thúc ở 7 ms. Nếu chỉ có P1 thì trong 7 ms CPU bận 3 ms, xấp xỉ 42,9%.'],
 ['Chọn cách truyền dữ liệu','Một bên ghi 8 byte vào ống rỗng chứa được 5 byte. Bên kia đọc 2 byte. Để đưa hết dữ liệu vào ống thì còn thiếu mấy chỗ?','Đã ghi 5, sau khi đọc còn 3 trong ống. Ghi tiếp 2 thì còn 1 byte phải chờ. Với bộ nhớ chung, hãy nêu ai có quyền cập nhật con trỏ ghi.'],
 ['Chọn lịch cho ba tiến trình','Dùng P1, P2, P3 đến ở 0, 1, 2 và cần 6, 3, 1 ms. Vẽ lịch FCFS và SRTF rồi so thời gian chờ.','FCFS có thời gian chờ 0, 5, 7. SRTF có 4, 1, 0. Trung bình lần lượt là 4 và 5/3 ms nếu bỏ qua chi phí chuyển.'],
 ['Chặn bỏ đói','Số ưu tiên nhỏ hơn được phục vụ trước. Mỗi 2 ms chờ làm giảm số ưu tiên một đơn vị. Sau bao lâu ưu tiên 6 bắt kịp một việc mới ưu tiên 2?','Cần giảm 4 mức, tức 8 ms. Quy tắc phá hòa phải ưu tiên người đợi lâu hơn nếu muốn việc cũ được chọn ngay.'],
 ['Đo công bằng','Hai tác vụ luôn sẵn sàng có trọng số 1 và 3. Ước tính phần CPU lý tưởng sau 24 ms và so với một lần xổ số.','Phần lý tưởng là 6 và 18 ms. Một lần thử ngắn có thể lệch. Đổi hạt giống rồi so kết quả, giữ số vé cố định.'],
 ['Kiểm tra hạn chót','Một CPU chạy hai tác vụ tuần hoàn có (C,T) bằng (1,4) và (2,5). Hạn bằng chu kỳ. Giả sử có thể ngắt, việc độc lập và không có chi phí chuyển.','Mức dùng là 1/4 + 2/5 = 65%. Đạt điều kiện EDF và nhỏ hơn cận đủ RMS cho 2 việc, khoảng 82,84%. Kiểm tra 20 đơn vị đầu.'],
 ['Giữ nguyên số lần tăng','Hai luồng cùng tăng 0 lên 1. Lập một lịch gây mất cập nhật rồi tìm đoạn tối thiểu cần bảo vệ trong mô hình đọc, cộng, ghi.','Nếu hai lần đọc cùng thấy 0 thì cả hai ghi 1. Bảo vệ trọn chuỗi đọc, cộng, ghi hoặc dùng một phép tăng nguyên tử.'],
 ['Tìm lỗi ở bộ đệm','Bộ đệm có 3 chỗ, đang đầy. Nếu bên sản xuất giữ khóa chung rồi ngủ chờ chỗ trống thì điều gì xảy ra?','Bên tiêu thụ không lấy được khóa để giải phóng chỗ. Đợi quyền dùng chỗ trống trước khi khóa, hoặc dùng biến điều kiện nhả khóa khi ngủ.'],
 ['Vẽ đồ thị chờ','P1 giữ A chờ B, P2 giữ B chờ A. Mỗi khóa chỉ có một bản. Thử buộc cả hai lấy A trước B.','Ban đầu có chu trình P1 → P2 → P1. Với cùng thứ tự, tiến trình chờ A chưa giữ B nên vòng chờ này không hình thành.'],
 ['Tự chạy Banker','Có 5 đơn vị tài nguyên. P1 đang giữ 2, cần tối đa 4. P2 giữ 2, cần tối đa 3. Hãy tìm một thứ tự an toàn.','Còn 1 nên P2 có thể xong trước. Sau đó có 3, đủ cho P1 cần thêm 2. Thứ tự an toàn là P2 rồi P1.'],
 ['Chọn vùng trống','Ba lỗ trống theo thứ tự 8, 5, 12 KiB. Cấp 5 KiB theo First Fit, Best Fit và Worst Fit.','Các lỗ được chọn lần lượt là 8, 5, 12. Phần dư tương ứng 3, 0, 7 KiB. Tổng tự do vẫn 20 KiB, nhưng vị trí và kích thước khác nhau.'],
 ['Tự dịch địa chỉ','Trang 1 KiB. Địa chỉ ảo 2 051 thuộc trang nào? Nếu trang nằm ở khung 5 thì byte vật lý có địa chỉ nào?','2 051 = 2 × 1 024 + 3. Giữ độ lệch 3, thay trang 2 bằng khung 5, được 5 123.'],
 ['So sánh chính sách thay trang','Dùng ba khung trống với dãy 1, 2, 3, 1, 4, 1. Theo dõi lần truy cập thứ năm.','FIFO loại 1 nên lần cuối lỗi, tổng 5 lỗi. LRU loại 2 nên lần cuối trúng, tổng 4 lỗi.'],
 ['Khi nào cần thêm khung?','Chuỗi trang lặp 1, 2, 3, 4. Với LRU, so hai vòng đầu khi có 3 và 4 khung trống.','Ba khung tạo 8 lỗi. Bốn khung chỉ lỗi 4 lần ở vòng đầu. Giải thích bằng kích thước tập làm việc.'],
 ['CPU và thiết bị','Đọc 4 096 byte. Nếu CPU tự chuyển mỗi lần 4 byte thì cần bao nhiêu lượt? So với thiết lập DMA một lần.','Cần 1 024 lượt dữ liệu. DMA vẫn cần cấu hình và xử lý hoàn tất. Không thể suy ra nhanh hơn 1 024 lần khi chưa biết tốc độ thiết bị.'],
 ['Tính quãng đường đầu đọc','Từ rãnh 50 đi đến 10, 80, 60 theo thứ tự nhận rồi thử chọn yêu cầu gần nhất.','FCFS đi 40 + 70 + 20 = 130 rãnh. SSTF chọn 60, 80, 10 và đi 10 + 20 + 70 = 100 rãnh.'],
 ['Chọn cấu hình lưu trữ','Bốn đĩa 2 TB. So dung lượng hữu ích của RAID 0, hai cặp RAID 1 độc lập và RAID 5.','Bỏ qua siêu dữ liệu, dung lượng lần lượt 8, 4, 6 TB. Nêu trường hợp hỏng một đĩa và lý do vẫn phải sao lưu.'],
 ['Từ byte đến khối','Tệp 9 000 byte, khối 4 096 byte. Tính số khối dữ liệu và khoảng trống trong khối cuối.','Cần 3 khối. Khối cuối chứa 808 byte, dư 3 288 byte. Tách riêng chi phí lưu chỉ mục.'],
 ['Quyền và phục hồi','Một tệp có quyền 640. Ba nhóm người có quyền gì? Nếu máy dừng giữa hai cập nhật thư mục thì cần kiểm tra gì khi khởi động?','Chủ đọc và ghi, nhóm chỉ đọc, người khác không có quyền. Kiểm tra dấu xác nhận giao dịch trước khi phát lại nhật ký.'],
 ['Đo giới hạn CPU','Một nhóm được 40 ms CPU mỗi chu kỳ 100 ms. Hai luồng chạy song song liên tục trên hai lõi. Bao lâu thì hết ngân sách?','Mỗi ms thực tiêu 2 ms CPU, nên hết sau 20 ms. Nếu không có phần dự trữ thì đợi 80 ms đến chu kỳ sau.'],
 ['Đọc lại tệp','Đo hai lần đọc cùng một khối, lần đầu chưa có trong RAM. Ghi từng bước CPU, thiết bị và thời gian chờ, rồi đổi tốc độ đĩa.','Lần sau trúng bộ đệm nên bỏ qua truy cập thiết bị. Phần tra cứu và sao chép dữ liệu vẫn còn. Tính chênh lệch bằng cách trừ hai tổng thời gian.']
]

// Reuse the lessons' traces so the values and the models always use the same rules.
function osComparison(id,v){
 const cpu=[[411,'FCFS'],[412,'SJF'],[38,'SRTF'],[427,'Round Robin'],[413,'Ưu tiên có ngắt',{preempt:1}],[414,'Tăng ưu tiên'],[415,'HRRN'],[416,'MLFQ']]
 if(cpu.some(([i])=>i===id))return {
  title:'So sánh 8 cách lập lịch CPU',columns:['Chờ TB','Phản hồi TB'],items:cpu,inputs:{burst:v.burst},
  note:'P1, P2, P3 đến tại 0, 1, 2 ms và cần '+v.burst+', 3, 1 ms. Mỗi chữ số là mã tiến trình chạy trong 1 ms. Bảng tính trung bình theo ms, bỏ qua phí đổi việc. Round Robin dùng lát 2 ms. Riêng hàng “Tăng ưu tiên” nâng một mức sau mỗi 2 ms chờ.',
  metric:({timeline,waits})=>[timeline.map(i=>i+1).join(' '),waits.reduce((a,b)=>a+b)/3,[0,1,2].reduce((s,i)=>s+timeline.indexOf(i)-i,0)/3]
 }
 if(id>=387&&id<=392)return {
  title:'So sánh 6 cách lập lịch đĩa',columns:['Tổng quãng đường','Chặng dài nhất'],
  items:['FCFS','SSTF','SCAN','C-SCAN','LOOK','C-LOOK'].map((s,i)=>[387+i,s]),inputs:{head:v.head,q:v.q,dir:v.dir??0},
  note:'Hàng đợi '+'ABC'[v.q]+', bắt đầu tại trụ '+v.head+'. Khi cần chọn hướng, đi theo chiều '+(v.dir?'giảm':'tăng')+' trước. Tính cả đoạn quay về, đơn vị là số trụ đi qua.',
  metric:({route,distance})=>[route.map(r=>r.x).join(' → '),distance,Math.max(...route.slice(1).map((r,i)=>Math.abs(r.x-route[i].x)))]
 }
 if(id===39)return {
  title:'So sánh FIFO, LRU và OPT',columns:['Lỗi trang','Trúng'],
  items:['FIFO','LRU','OPT'].map((s,algo)=>[39,s,{algo}]),inputs:{size:v.size},
  note:'Cùng dãy truy cập, bắt đầu với '+v.size+' khung trống. Dưới mỗi tên là các trang còn trong RAM ở bước cuối. OPT biết trước tương lai nên chỉ dùng để đối chiếu.',
  metric:({misses,refs,ram})=>[ram.join(' · '),misses,refs.length-misses]
 }
 if(id===420||id===421)return {
  title:'So sánh RMS và EDF',columns:['Kịp hạn','Trễ hạn'],items:[[420,'RMS'],[421,'EDF']],inputs:{c1:v.c1,c2:v.c2},
  note:'T1 cần '+v.c1+' ms mỗi 5 ms, T2 cần '+v.c2+' ms mỗi 7 ms. Chỉ đếm hạn trong 14 ms đầu. Mỗi ô là 1 ms, dấu · là lúc rảnh.',
  metric:({timeline,checked,miss})=>[timeline.map(i=>i<0?'·':i+1).join(' '),checked-miss,miss]
 }
}
function addOSComparison(article,anchor){
 const spec=osComparison(index,values)
 if(!spec)return
 const {title,columns,items,inputs,note,metric}=spec
 const box=document.createElement('details')
 box.className='osBench'
 box.innerHTML='<summary>'+title+'</summary><div aria-live="polite"></div>'
 anchor.before(box)
 const body=box.lastChild
 box.ontoggle=async()=>{
  if(!box.open||body.querySelector('.benchRows'))return
  body.textContent='Đang tính…'
  try{await Promise.all(items.map(([id])=>loadLesson(id)))}catch{
   body.textContent='Chưa tải được mô phỏng. Đóng rồi mở bảng để thử lại.'
   return
  }
  if(!article.isConnected||!box.isConnected||!panel.open)return
  const results=items.map(([id,name,extra])=>{
   const l=lessons[id]
   const params=Object.fromEntries(l.params.map(p=>[p.name,extra?.[p.name]??inputs[p.name]??p.value]))
   const [detail,x,y]=metric(l.sim(params).at(-1).state)
   return {id,name,params,detail,x,y}
  })
  const maxima=['x','y'].map(k=>Math.max(1,...results.map(r=>r[k])))
  const meter=(x,k)=>'<span class="opMeter" style="--size:'+100*x/maxima[k]+'%">'+String(+x.toFixed(2)).replace('.',',')+'</span>'
  body.innerHTML='<p>'+esc(note)+'</p><p class="readHint">Chọn một hàng để xem kết quả trên mô hình 3D. Bấm bước trước để xem lại cách tính.</p>'+
   '<div class="benchRows"><div><b>Thuật toán</b><b>'+columns[0]+'</b><b>'+columns[1]+'</b></div>'+
   results.map(r=>'<button><span>'+r.name+'<small>'+esc(r.detail)+'</small></span>'+meter(r.x,0)+meter(r.y,1)+'</button>').join('')+'</div>'
  all('button',body).forEach((b,i)=>b.onclick=async()=>{
   const {id,params}=results[i]
   panel.close()
   await go(id)
   if(index!==id)return
   studio.tools.set(params)
   studio.tools.jump(frames.length-1)
   if(small.matches&&!big.open)$('lab').scrollIntoView()
  })
 }
}
