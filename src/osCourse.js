// Stable IDs also keep old links, bookmarks and completed predictions intact.
const osGroups=[
 ['Bắt đầu với hệ điều hành',[403,6,406,407,528,529]],
 ['Luồng và giao tiếp giữa tiến trình',[408,409,410]],
 ['Lập lịch trên một CPU',[411,412,38,7,427]],
 ['Ưu tiên và chống bỏ đói',[413,414,415,416]],
 ['Chia sẻ CPU và cân bằng tải',[417,418,419,422]],
 ['Lập lịch thời gian thực',[420,421]],
 ['Vùng tới hạn và khóa',[8,371,372,373,530,374]],
 ['Phối hợp nhiều luồng',[375,376,378,379,380]],
 ['Bế tắc và cách phòng ngừa',[9,377,381,382]],
 ['Tránh và phục hồi bế tắc',[383,384,385]],
 ['Cấp phát và phân mảnh bộ nhớ',[355,356,357,358,359,531]],
 ['Không gian địa chỉ và dịch địa chỉ',[360,10,361,362]],
 ['Bộ nhớ ảo và thay trang',[363,364,533,39,365,366,367]],
 ['Kiểm soát áp lực bộ nhớ',[368,369,370]],
 ['Thiết bị và vào ra',[404,405,534,386]],
 ['Lập lịch đầu đọc đĩa',[387,388,389,390,391,392]],
 ['Ổ thể rắn và mảng đĩa',[393,394,395]],
 ['Tổ chức tệp và khối dữ liệu',[396,397,398,399,400]],
 ['Thư mục, quyền và tính nhất quán',[401,532,423,402]],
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
