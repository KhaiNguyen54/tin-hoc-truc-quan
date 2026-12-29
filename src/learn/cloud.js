teach(695,'Các lớp ảnh Docker và bộ nhớ đệm',
 'Khi chỉ sửa mã nguồn, vì sao đặt bước cài thư viện trước bước sao chép mã có thể tiết kiệm thời gian dựng lại?',
 [choose('Thay đổi','Mã nguồn','Tệp phụ thuộc','Ảnh nền'),opt('y','Thứ tự','Cài trước mã','Chép chung trước')],
 'Xếp các lớp theo thứ tự phụ thuộc.|Tìm bước đầu tiên không dùng lại được.|Cộng chi phí từ đó đến cuối.',
 'T dựng lại = Σ chi phí các bước từ lần trượt đầu',
 'Trên một chuỗi phụ thuộc tuyến tính, bước có đầu vào đổi và các bước phụ thuộc phía sau cần thực hiện lại.',
 'Ảnh Docker gồm nhiều lớp. Trong mô hình, lấy nền tốn 5 giây, cài thư viện 20 giây, chép mã 1 giây, biên dịch 4 giây. Bỏ qua phí kiểm tra và chép tệp khai báo riêng.|Nếu chép mọi tệp trước khi cài thì sửa mã làm bước cài mất đệm. Với đồ thị nhiều giai đoạn, một nhánh độc lập có thể vẫn dùng lại kết quả cũ.',
 ['Thay ảnh nền trong chuỗi phụ thuộc này phải dựng lại từ đâu?','Từ đầu|Chỉ bước cuối|Không bước nào','Mọi bước sau đều phụ thuộc lớp nền đã đổi.'],
 ['Sao chép cả thư mục sớm',{x:0,y:1},'Sau ảnh nền, chép chung mã và tệp phụ thuộc mất 1 giây, cài đặt 20 giây và biên dịch 4 giây. Lớp đã đổi làm mất hiệu lực các lớp sau. Chỉ sửa mã, nền còn trong đệm. Cần mấy giây dựng lại?','25|5|30'],
 ({x,y})=>{
  const labels=y?['Nền','Chép','Cài','Dịch']:['Nền','Cài','Chép','Dịch'],t=y?[5,1,20,4]:[5,20,1,4]
  const cut=x===2?0:y||x===1?1:2,cost=sum(t.slice(cut))
  return [
   ['Dựng mới = 30 giây',`Thứ tự là ${labels.join(' → ')}. Nếu không có bộ đệm, bốn bước tốn ${sum(t)} giây.`,bars(labels,t),sum(t)],
   ['Tìm lớp đầu bị đổi',`Bước ${cut+1} “${labels[cut]}” mất đệm trước. Dùng lại được ${cut} bước phía trước.`,flow(labels,cut),cut],
   ['Tính chi phí phần đuôi',`Thời gian dựng lại bằng ${t.slice(cut).join(' + ')} = ${cost} giây, tiết kiệm ${30-cost} giây trong mô hình.`,bars(['Dựng mới','Làm lại'],[30,cost],1),cost]
  ]
 },{results:[['Dựng mới','giây'],'Số bước dùng lại',['Dựng lại','giây']],
    needs:[424,491],alias:'Docker build cache layers image Dockerfile container'})

teach(696,'Lớp ghi của container và volume',
 'Một thư mục lưu báo cáo cần tồn tại sau khi thay container. Dữ liệu nào sống qua thao tác dừng và thao tác xóa?',
 [choose('Nơi lưu','Lớp ghi','Volume có tên'),opt('y','Thao tác','Dừng rồi chạy','Xóa và tạo mới'),num('n','Số tệp',3,1,8)],
 'Gắn nơi lưu vào đường dẫn.|Ghi các tệp mới.|Mở lại đường dẫn sau khi đổi vòng đời.',
 'số tệp còn = n nếu nơi lưu còn và được gắn lại',
 'Tệp chỉ xuất hiện trong lần chạy mới nếu vùng lưu ban đầu còn tồn tại và thư mục đó được mở đúng chỗ.',
 'Ảnh nền chỉ đọc. Mỗi container có lớp ghi riêng, lớp này còn sau khi dừng nhưng mất khi xóa container. Một volume có tên được quản lý tách khỏi vòng đời container.|Giả sử thư mục ban đầu rỗng, không xóa volume và container mới gắn lại đúng volume. Volume trên một máy vẫn cần sao lưu nếu phải chịu sự cố mất máy.',
 ['Dừng rồi khởi động lại cùng container có tự xóa lớp ghi không?','Không|Có|Chỉ khi có ba tệp','Lớp ghi gắn với thực thể container tới khi nó bị xóa.'],
 ['Tạo lại với đúng ổ dữ liệu',{x:1,y:1,n:6},'Có 6 tệp trên volume có tên. Xóa container, giữ volume rồi gắn lại đúng chỗ. Thấy mấy tệp?','6|0|12'],
 ({x,y,n})=>{
  const place=x?'Volume':'Lớp ghi',kept=x||!y?n:0
  return [
   ['Gắn /data',`Thư mục /data ban đầu có 0 tệp. Chọn ${x?'volume có tên dùng lại được':'lớp ghi riêng của container'}.`,flow(['Ứng dụng','/data',place],2),0],
   ['Ghi n tệp',`Ghi ${n} tệp vào ${place.toLowerCase()}. Ảnh nền không nhận thêm tệp nào từ lần chạy này.`,bars(['Lớp ghi','Volume'],[x?0:n,x?n:0],x),n],
   [y?'Tạo container khác':'Chạy lại container cũ',`${y?'Xóa và tạo mới':'Dừng rồi chạy lại'} với cấu hình đã chọn. ${place} ${kept?'vẫn được dùng':'cũ đã mất'}, còn thấy ${kept} tệp.`,bars(['Trước','Sau'],[n,kept],1),kept]
  ]
 },{results:['Số tệp ban đầu','Số tệp đã ghi','Số tệp còn thấy'],
    needs:[695,426],alias:'Docker volume storage writable layer persistence'})

teach(697,'Giới hạn bộ nhớ bằng cgroup',
 'Một container sắp cấp phát bộ nhớ. Nếu nhóm đã sát giới hạn và chỉ phần đệm có thể thu hồi, còn thiếu bao nhiêu MiB?',
 [number('Yêu cầu (MiB)',64,0,256,16),second('Giới hạn (MiB)',256,192,384,32)],
 'Tính tổng trước khi thu hồi.|Thu hồi vừa đủ từ phần đệm cho phép.|Đo phần vẫn vượt giới hạn cứng.',
 'thiếu = max(0, sử dụng + yêu cầu − thu hồi − memory.max)',
 'Cộng yêu cầu vào mức đang dùng, trừ phần thu hồi được rồi trừ giới hạn cứng. Chỉ phần dương là thiếu hụt.',
 'Cgroup v2 có memory.max để giới hạn bộ nhớ. Mô hình dùng 192 MiB hiện tại, gồm 48 MiB đệm thu hồi được. Bỏ qua swap, cấp phát đồng thời và các nguồn thu hồi khác.|Nếu thu hồi không đủ, hệ thống có thể kích hoạt xử lý hết bộ nhớ trong nhóm. Đây là phép tính nhu cầu tại một thời điểm. Nó không dự báo chính xác tiến trình nào sẽ kết thúc.',
 ['Cùng memory.max, tăng phần có thể thu hồi có thể làm gì?','Giảm thiếu hụt|Tăng hạn mức CPU|Tăng số lõi','Thu hồi giải phóng phần đã dùng, không đổi giới hạn cấu hình.'],
 ['Đối chiếu giới hạn bộ nhớ',{x:160,y:256},'Đang dùng 192 MiB, cần thêm 160, thu hồi được 48, giới hạn 256. Sau thu hồi còn thiếu mấy MiB?','48|96|0'],
 ({x,y})=>{
  const total=192+x,need=Math.max(0,total-y),got=Math.min(48,need),deficit=need-got
  return [
   ['T = 192 + yêu cầu',`Cần tổng cộng 192 + ${x} = ${total} MiB, so với giới hạn memory.max là ${y} MiB.`,bars(['Đang dùng','Cần','Hạn'],[192,total,y],1),total],
   ['Thu = min(48, phần vượt)',`Trước thu hồi vượt ${need} MiB. Lấy lại ${got} trong tối đa 48 MiB đệm, nhu cầu còn ${total-got} MiB.`,bars(['Vượt','Thu hồi'],[need,got],1),got],
   ['Thiếu = max(0, T − thu − hạn)',`Sau thu hồi còn thiếu ${deficit} MiB. ${deficit?'Có nguy cơ hết bộ nhớ trong nhóm nếu không thu thêm được.':'Mức cần dùng nằm trong giới hạn mô hình.'}`,bars(['Cần sau thu','Giới hạn'],[total-got,y]),deficit]
  ]
 },{results:[['Tổng bộ nhớ yêu cầu','MiB'],['Bộ nhớ thu hồi','MiB'],['Bộ nhớ còn thiếu','MiB']],
    needs:[425,368],alias:'memory.max cgroups v2 container OOM memory limit'})

teach(698,'Xếp Pod theo tài nguyên yêu cầu',
 'Một nút Kubernetes còn 1500 millicpu và 1024 MiB có thể nhận thêm bao nhiêu Pod giống nhau?',
 [number('CPU mỗi Pod (m)',500,100,1000,100),second('RAM mỗi Pod (MiB)',256,128,768,128)],
 'Đổi yêu cầu CPU ra cùng đơn vị.|Tính riêng số chỗ theo CPU và bộ nhớ.|Lấy cận nhỏ hơn.',
 'K = min(⌊CPU còn/cpu request⌋, ⌊RAM còn/ram request⌋)',
 'Chia phần tài nguyên chưa được yêu cầu cho yêu cầu của mỗi Pod, bỏ phần lẻ rồi lấy số nhỏ hơn.',
 'Kubernetes xếp lịch dựa trên requests của Pod và phần tài nguyên có thể cấp phát còn lại trên nút. 1000m là một CPU. Bài xét Pod một container, không có phụ phí hoặc cản trở khác.|Giới hạn khi chạy (limits) và mức sử dụng tức thời có vai trò khác. Trên cụm thật còn có ràng buộc vị trí, thiết bị, số Pod tối đa và chính sách lập lịch.',
 ['Dư CPU nhưng thiếu RAM theo request, Pod có vừa nút này không?','Không|Có|Chỉ cần CPU rảnh','Cả hai loại tài nguyên đều phải đáp ứng.'],
 ['Xếp Pod theo hai loại tài nguyên',{x:300,y:512},'Còn 1500m CPU và 1024 MiB RAM. Mỗi Pod yêu cầu 300m và 512 MiB. Xếp tối đa mấy Pod?','2|5|3'],
 ({x,y})=>{
  const cpu=Math.floor(1500/x),mem=Math.floor(1024/y),n=Math.min(cpu,mem)
  return [
   ['CPU còn = 1500m',`Mỗi Pod cần ${x}m, tức ${value(x/1000)} CPU. Theo CPU có ⌊1500/${x}⌋ = ${cpu} chỗ.`,bars(['Đủ cho','Cần thêm 1'],[cpu*x,(cpu+1)*x]),cpu],
   ['RAM còn = 1024 MiB',`Theo bộ nhớ có ⌊1024/${y}⌋ = ${mem} chỗ. So với ${cpu} chỗ tính theo CPU.`,bars(['CPU','RAM'],[cpu,mem],1),mem],
   ['K = min(hai cận)',`Chỉ xếp được ${n} Pod. Còn dư ${1500-n*x}m CPU và ${1024-n*y} MiB sau khi trừ requests.`,bars(['CPU','RAM','Chỗ'],[cpu,mem,n],2),n]
  ]
 },{results:['Số Pod theo CPU','Số Pod theo RAM','Số Pod xếp được'],
    needs:[697,425],alias:'Kubernetes K8s scheduler pod resource requests limits allocatable'})


teach(699,'Pod sẵn sàng và lưu lượng dịch vụ',
 'Ba Pod đều ở pha Running. Vì sao Service có thể chỉ gửi yêu cầu tới một hoặc hai Pod trong số đó?',
 [number('Chưa sẵn sàng',1,0,3),second('Lượt yêu cầu',8,1,16)],
 'Tách trạng thái chạy khỏi khả năng nhận việc.|Lập danh sách đầu cuối sẵn sàng.|Chia lượt theo vòng cho các đầu cuối đó.',
 'n = Running − chưa Ready     q = ⌊M/n⌋     r = M mod n',
 'Khi có n đầu cuối dương, mỗi nơi nhận q lượt. Thêm một lượt cho r nơi đầu của vòng.',
 'Phép kiểm tra readiness báo khi ứng dụng có thể phục vụ. Pod đang chạy nhưng chưa đạt readiness thường không nhận lưu lượng Service mới. Liveness lại dùng để phát hiện lúc cần khởi động lại container.|Mô hình chọn ba Pod A, B, C và lập tức cập nhật đầu cuối. Chia vòng là quy tắc minh họa, không phải bảo đảm phân phối chính xác cho từng yêu cầu của mọi Service.',
 ['Không còn Pod Ready thì có chia số lượt cho 0 không?','Không, thiếu đầu cuối|Có, kết quả 0|Có, kết quả 1','Phải xử lý riêng trường hợp không có đích khả dụng.'],
 ['Hai đích thay phiên',{x:1,y:9},'A và B Ready, C chưa sẵn sàng. Chín lượt chia vòng từ A. A nhận mấy lượt?','5|4|3'],
 ({x,y})=>{
  const n=3-x,q=n?Math.floor(y/n):0,r=n?y%n:0,vals=steps(3,i=>i<n?q+ +(i<r):0)
  return [
   ['Running = 3',`Ba Pod đang chạy, ${x} Pod cuối danh sách chưa sẵn sàng. Có ${y} yêu cầu chờ phân phối.`,bars(['Đang chạy','Chưa sẵn sàng'],[3,x],1),x],
   ['Endpoint sẵn sàng = 3 − '+x,`Chỉ còn ${n} đầu cuối. ${n?'Đó là '+['A','B','C'].slice(0,n).join(', ')+'.':'Chưa có đích nào nhận được yêu cầu.'}`,table([['Pod','Ready'],...['A','B','C'].map((v,i)=>[v,i<n?'Có':'Không'])]),n],
   ['Chia lượt từ A',n?`Mỗi đích có ${q} lượt nền, dư ${r} lượt đầu vòng. A nhận ${vals[0]} trong ${y} yêu cầu.`:`Không có đầu cuối để chuyển ${y} lượt. A nhận 0 lượt, toàn bộ yêu cầu chưa được phục vụ.`,bars(['A','B','C'],vals,0),vals[0]]
  ]
 },{results:['Pod chưa sẵn sàng','Số đầu cuối sẵn sàng','Yêu cầu tới A'],
    needs:[698,690],alias:'Service readiness liveness probe endpoint Kubernetes'})

teach(700,'Tính số bản sao theo HPA',
 'Bốn Pod có mức sử dụng CPU trung bình cao hơn mục tiêu. Bộ co giãn ngang đề xuất bao nhiêu bản sao trước và sau khi áp giới hạn?',
 [number('CPU hiện tại (%)',75,10,140,5),second('Mục tiêu (%)',50,30,90,10)],
 'Lấy tỷ lệ hiện tại trên mục tiêu.|Nhân số bản sao rồi làm tròn lên.|Chặn bởi minReplicas và maxReplicas.',
 'n′ = clamp(⌈n × u / t⌉, 2, 8)',
 'Nhân số bản sao hiện tại với tỷ lệ mức sử dụng trên mục tiêu. Làm tròn lên và giữ kết quả trong khoảng từ hai đến tám.',
 'Horizontal Pod Autoscaler (HPA) điều chỉnh số bản sao. Tỷ lệ CPU sử dụng so với request có thể vượt 100%. Giả sử cả bốn Pod có đủ chỉ số và request bằng nhau.|Đây là công thức đề xuất cơ bản, bỏ qua dung sai, khoảng ổn định, Pod chưa sẵn sàng và chính sách giới hạn tốc độ thay đổi. Tạo thêm Pod cũng cần thời gian và nút còn chỗ.',
 ['Bốn Pod đúng bằng mục tiêu cho đề xuất mấy bản?','4|8|2','Tỷ lệ bằng một, số bản nằm trong khoảng cho phép.'],
 ['Giới hạn số bản sao',{x:120,y:40},'Có 4 Pod, CPU 120% so với mục tiêu 40%, giới hạn 2 đến 8 bản. Sau khi chặn, đề xuất mấy bản?','8|12|3'],
 ({x,y})=>{
  const ratio=x/y,n=Math.ceil(4*x/y),out=between(n,2,8)
  return [
   ['ρ = u/t',`CPU bằng ${x}% request. So với đích ${y}% thì hệ số là ${x}/${y} ≈ ${value(ratio)}.`,bars(['Hiện tại','Đích'],[x,y]),ratio],
   ['n thô = ceil(4 × ρ)',`Từ 4 Pod, tính 4 × ${x}/${y} ≈ ${value(4*ratio)}. Làm tròn lên được ${n} bản.`,bars(['Đang có','Đề xuất'],[4,n],1),n],
   ['2 ≤ n′ ≤ 8',`Chặn đề xuất ${n} vào đoạn [2, 8] cho ${out} bản. Chênh lệch so với hiện tại là ${value(out-4)} Pod.`,bars(['Min','Sau chặn','Max'],[2,out,8],1),out]
  ]
 },{results:['Tỉ số tải so với mục tiêu','Số bản sao trước giới hạn','Số bản sao sau giới hạn'],
    needs:[698,699],alias:'Horizontal Pod Autoscaler scaling HPA Kubernetes'})

teach(701,'Ngân sách gián đoạn Pod',
 'Khi bảo trì một nút, đã có vài Pod không khỏe. Có thể chủ động đưa thêm mấy Pod khỏe ra khỏi dịch vụ?',
 [number('Pod đang khỏe',5,0,6),second('Tối thiểu khỏe',4,1,6)],
 'Kiểm tra số Pod thực sự khỏe.|Đọc yêu cầu minAvailable.|Tính số gián đoạn tự nguyện còn được phép.',
 'cho phép = max(0, currentHealthy − desiredHealthy)',
 'Trừ mức tối thiểu khỏi số đang khỏe. Nếu đã thấp hơn mức yêu cầu thì không cấp thêm lượt gián đoạn.',
 'PodDisruptionBudget (PDB) hạn chế gián đoạn tự nguyện qua API eviction. Ví dụ có sáu Pod thuộc cùng một nhóm, minAvailable là số nguyên, trạng thái đã cập nhật và không có yêu cầu đang chờ xử lý.|Sự cố máy có thể làm số Pod khỏe giảm dưới mức dự kiến. PDB không tự tạo Pod mới và không phải giới hạn maxUnavailable của một lần cập nhật Deployment.',
 ['Nếu số khỏe đúng bằng minAvailable thì được chủ động đẩy thêm mấy Pod khỏe ra?','0|1|Tất cả','Mất một Pod khỏe sẽ làm số còn lại thấp hơn yêu cầu.'],
 ['Ngân sách gián đoạn tự nguyện',{x:3,y:4},'Trong 6 Pod có 3 Pod khỏe, minAvailable = 4. Qua eviction, còn được đẩy thêm mấy Pod khỏe ra?','0|1|2'],
 ({x,y})=>{
  const diff=x-y,n=Math.max(0,diff)
  return [
   ['currentHealthy = '+x,`Có ${x} Pod khỏe và ${6-x} Pod không khỏe trong nhóm sáu bản. Đếm trạng thái hiện tại trước khi bảo trì.`,pixels([steps(6,i=>+(i<x))],-1,1),x],
   ['desiredHealthy = '+y,`minAvailable yêu cầu ${y} Pod khỏe. Chênh lệch hiện tại bằng ${x} − ${y} = ${value(diff)}.`,bars(['Khỏe','Cần'],[x,y],1),diff],
   ['max(0, khỏe − cần)',`Ngân sách gián đoạn còn ${n} Pod khỏe. ${diff<0?'Đã thiếu '+(-diff)+' Pod ngay từ đầu.':'Dùng hết ngân sách thì còn '+(x-n)+' Pod khỏe.'}`,bars(['Khỏe','Cho phép'],[x,n],1),n]
  ]
 },{results:['Số Pod khỏe','Chênh lệch so với yêu cầu','Pod được phép gián đoạn'],
    needs:[699],alias:'Kubernetes PDB PodDisruptionBudget minAvailable eviction availability'})

teach(702,'Cập nhật cuốn chiếu Deployment',
 'Khi đổi phiên bản, có thể tạo bao nhiêu Pod mới trước khi phải chờ Pod khác rời đi? Vẫn cần bao nhiêu bản phục vụ?',
 [number('Bản mong muốn',6,3,12),second('Cho tăng thêm',2,0,4)],
 'Đọc mục tiêu và giới hạn tăng thêm.|Tính số bản tối đa khi chuyển đổi.|Tính số bản tối thiểu phải khả dụng.',
 'trần = n + maxSurge     sàn = n − maxUnavailable',
 'Cộng số bản được tăng tạm thời để có trần. Trừ số bản được phép chưa sẵn sàng để có sàn.',
 'RollingUpdate thay dần nhóm Pod cũ. Mô hình dùng hai giới hạn nguyên, maxUnavailable bằng 1. Giả sử các Pod cũ ban đầu khỏe và có đủ tài nguyên trên nút.|Trần minh họa chỉ đếm Pod không trong giai đoạn kết thúc. Những Pod đang chờ dừng có thể vẫn dùng tài nguyên. Đây là mục tiêu điều khiển, sự cố độc lập có thể làm giảm số bản khả dụng.',
 ['maxSurge bằng 0 có cho phép tạo vượt số mong muốn trước không?','Không|Luôn thêm một|Luôn thêm hai','Muốn lấy chỗ cho bản mới phải giảm số cũ trong giới hạn cho phép.'],
 ['Hai cận của một lần cập nhật',{x:8,y:3},'Mong muốn 8 Pod, maxSurge = 3, maxUnavailable = 1. Cặp (trần tổng; sàn khả dụng) là gì?','(11; 7)|(8; 5)|(9; 7)'],
 ({x,y})=>{
  const hi=x+y,lo=x-1
  return [
   ['n = '+x,`Khởi đầu với ${x} bản cũ đều phục vụ được. Cho phép tăng tạm ${y} bản trong lần chuyển này.`,bars(['Cũ','Mới'],[x,0]),x],
   ['maxSurge = '+y,`Có thể lên tới ${x} + ${y} = ${hi} Pod chưa kết thúc. ${y?'Tạo thêm trước khi giảm số cũ.':'Phải nhường chỗ trước khi tạo.'}`,bars(['Cũ','Thêm','Tổng'],[x,y,hi],2),hi],
   ['maxUnavailable = 1',`Giữ ít nhất ${x} − 1 = ${lo} bản khả dụng. Cặp trần tổng và sàn khả dụng là ${pair(hi,lo)}.`,bars(['Trần','Đích','Sàn'],[hi,x,lo]),pair(hi,lo)]
  ]
 },{results:['Số bản mong muốn','Tổng số Pod tối đa','Tối đa tổng, tối thiểu sẵn sàng'],
    needs:[699,701],alias:'rolling update Kubernetes rollout Deployment maxSurge maxUnavailable'})


teach(703,'Khởi động lạnh của hàm đám mây',
 'Một lời gọi xử lý trong 40 ms nhưng đôi khi cần khởi tạo thêm môi trường. Khi nào thời gian trung bình che giấu những lần chậm?',
 [number('Lượt lạnh (%)',10,0,100,5),second('Khởi tạo (ms)',400,100,800,100)],
 'Tính thời gian khi đã ấm.|Cộng chi phí khởi tạo cho lượt lạnh.|Lấy kỳ vọng theo tỷ lệ khởi động.',
 'E[T] = (1 − p)t + p(t + c) = t + pc',
 'Lấy thời gian xử lý chung cộng xác suất gặp lượt lạnh nhân chi phí khởi tạo bổ sung.',
 'Một hàm không máy chủ (serverless) vẫn cần môi trường chạy. Lượt gọi lạnh trong mô hình tốn thêm thời gian nạp mã và khởi tạo. Giả sử không phải chờ xếp hàng.|Nếu tỷ lệ lạnh thấp, trung bình có thể gần thời gian ấm dù một số người dùng phải chờ lâu. Đánh giá cần thêm phân vị và tần suất vượt mục tiêu.',
 ['Không gặp khởi động lạnh thì thời gian trung bình là bao nhiêu?','40 ms|0 ms|400 ms','Vẫn cần thời gian xử lý chung cho mọi lượt.'],
 ['Chi phí lạnh phân bổ',{x:20,y:300},'Mỗi lượt cần 40 ms, 20% lượt cần thêm 300 ms. Thời gian trung bình là bao nhiêu ms?','100|340|68'],
 ({x,y})=>{
  const avg=40+x*y/100
  return [
   ['t ấm = 40 ms',`Khi đã có môi trường, mỗi lần tốn 40 ms. Xác suất dùng lại môi trường là ${100-x}%.`,bars(['Ấm (%)','Lạnh (%)'],[100-x,x]),40],
   ['t lạnh = t + c',`Lượt lạnh tốn 40 + ${y} = ${40+y} ms. Khoản cộng thêm chỉ áp dụng cho ${x}% số lượt.`,bars(['Lượt ấm','Lượt lạnh'],[40,40+y],1,'ms'),40+y],
   ['E[T] = 40 + pc',`Phân bổ phần khởi tạo được ${x*y/100} ms mỗi lượt. Trung bình là 40 + ${x*y/100} = ${avg} ms.`,bars(['Lượt ấm','Kỳ vọng','Lượt lạnh'],[40,avg,40+y],1,'ms'),avg]
  ]
 },{results:[['Lượt ấm','ms'],['Lượt lạnh','ms'],['Thời gian kỳ vọng','ms']],
    needs:[612,689],alias:'serverless cold start latency function as a service'})

teach(704,'CI/CD và điều kiện phát hành',
 'Sau khi dựng xong một bản, hai nhóm kiểm thử chạy song song. Khi nào bản đó được triển khai và khi nào phải dừng?',
 [number('Kiểm thử tích hợp (phút)',6,1,12),opt('y','Kết quả','Đều đạt','Tích hợp lỗi','Chờ duyệt')],
 'Dựng một gói để dùng xuyên suốt.|Đợi hai nhóm kiểm thử kết thúc.|Kiểm tra điều kiện trước khi triển khai.',
 't kiểm tra xong = 3 + max(4, t tích hợp)     triển khai thêm 2 nếu được phép',
 'Cộng thời gian dựng với nhánh kiểm thử chậm hơn. Chỉ cộng thời gian triển khai nếu kiểm thử đạt và đã được duyệt.',
 'CI tích hợp và kiểm tra thay đổi thường xuyên. Continuous delivery giữ bản đạt yêu cầu ở trạng thái có thể phát hành. Continuous deployment tự triển khai khi các điều kiện cho phép đã thỏa.|Mô hình có hai máy kiểm thử và chờ cả hai kết thúc. Gói đã kiểm thử được chuyển nguyên vẹn sang bước triển khai. Thời gian đợi con người duyệt chưa biết nên báo mốc dừng riêng.',
 ['Hai nhánh song song dài 4 và 7 phút, mất bao lâu từ lúc bắt đầu tới khi cả hai xong?','7 phút|11 phút|4 phút','Hai nhánh cùng bắt đầu, phải chờ nhánh dài nhất.'],
 ['Kiểm thử chặn phát hành',{x:8,y:1},'Dựng 3 phút, sau đó kiểm thử đơn vị 4 phút song song với kiểm thử tích hợp 8 phút. Nhóm tích hợp báo lỗi khi kết thúc. Quy trình dừng ở phút thứ mấy?','11|13|15'],
 ({x,y})=>{
  const t=3+Math.max(4,x),end=t+(y?0:2)
  return [
   ['Build = 3 phút',`Ở phút 3 có một gói đã dựng. Gửi chính gói này cho hai nhóm kiểm thử dài 4 và ${x} phút.`,flow(['Dựng','Kiểm tra','Triển khai'],0),3],
   ['Join = max(4, '+x+')',`Hai nhóm cùng chạy từ phút 3. Nhánh cuối xong ở 3 + max(4, ${x}) = ${t} phút.`,bars(['Đơn vị','Tích hợp'],[4,x],x>4?1:0),t],
   ['Chỉ triển khai nếu đạt và duyệt',`${['Đã duyệt, triển khai thêm 2 phút','Kiểm thử tích hợp lỗi, chặn triển khai','Đã thử xong, dừng để chờ duyệt'][y]}. Mốc cuối quan sát được là phút ${end}.`,flow(['Dựng','Kiểm tra',['Đã phát hành','Bị chặn','Chờ duyệt'][y]],2),end]
  ]
 },{results:[['Dựng gói','phút'],['Hoàn tất kiểm thử','phút'],['Tổng thời gian','phút']],
    needs:[555,702],alias:'continuous integration delivery deployment pipeline CI CD kiểm thử'})


teach(705,'Ghi vết một lượt huấn luyện',
 'Hai mô hình có cùng mã nguồn và hạt giống nhưng dùng hai ảnh chụp dữ liệu. Có thể coi chúng là cùng một cấu hình thí nghiệm không?',
 [choose('Dữ liệu chạy B','d1','d2'),opt('y','Mã chạy B','v1','v2'),opt('z','Hạt giống B','7','8')],
 'Đọc cấu hình gốc và cấu hình chạy lại.|Đối chiếu từng thành phần đã lưu.|Đếm số trường còn khác.',
 'cấu hình = (phiên bản dữ liệu, phiên bản mã, hạt giống)',
 'So từng trường của hai bộ ba theo đúng thứ tự. Mỗi trường không bằng nhau góp một vào số khác biệt.',
 'Một bản ghi thí nghiệm (run) cần trỏ đến dữ liệu, mã, tham số và môi trường. Bài cố định môi trường và siêu tham số để xem ba trường còn lại. Giả sử các mã phiên bản tham chiếu nội dung bất biến.|Ngay cả khi cả ba trường khớp, không nên hứa kết quả giống đến từng bit nếu còn phép tính không tất định hoặc sai khác phần cứng. Ghi thêm chỉ số và hiện vật mô hình để đối chiếu.',
 ['Cùng seed có đủ khi dữ liệu thay đổi không?','Không|Luôn đủ|Đủ khi học một vòng','Seed điều khiển nguồn ngẫu nhiên, không đóng băng dữ liệu.'],
 ['Đối chiếu cấu hình hai lần chạy',{x:1,y:1,z:0},'A dùng d1, v1, seed 7. B dùng d2, v2, seed 7. Có mấy trường cấu hình khác nhau?','2|1|3'],
 ({x,y,z})=>{
  const a=['d1','v1',7],b=['d'+(1+x),'v'+(1+y),7+z],diff=b.map((v,i)=>+(a[i]!==v))
  return [
   ['Gốc A = (d1, v1, 7)',`Cố định môi trường. Lượt B dùng dữ liệu ${b[0]}, mã ${b[1]} và hạt giống ${b[2]}.`,table([['Lượt','Tập','Mã','Seed'],['A',...a],['B',...b]],2),b.join(' ')],
   ['δᵢ = 1 khi khác',`Đánh 1 cho trường thay đổi, 0 cho trường khớp. Ba cờ theo thứ tự dữ liệu, mã, seed là ${diff.join(', ')}.`,bars(['Tập','Mã','Seed'],diff),diff.join(' ')],
   ['Đếm cờ khác',`Có ${sum(diff)} trong 3 trường khác nhau. ${sum(diff)?'Cần đối chiếu các thay đổi trước khi giải thích chênh lệch.':'Cấu hình mẫu đã trùng, còn phải kiểm tra tính tất định.'}`,bars(['Khớp','Khác'],[3-sum(diff),sum(diff)],1),sum(diff)]
  ]
 },{results:['Dữ liệu, mã và hạt giống ban đầu','Cờ khác biệt theo từng mục','Số mục thay đổi'],
    needs:[704,560],alias:'MLOps experiment tracking reproducibility lineage versioning'})

teach(706,'Lệch tiền xử lý giữa học và phục vụ',
 'Cùng một đầu vào nhưng dịch vụ lại ước lượng trung bình trên lô mới. Điểm chuẩn hóa thay đổi bao nhiêu so với lúc huấn luyện?',
 [number('Giá trị đầu vào',14,0,30),second('Trung bình dùng khi chạy',12,6,18)],
 'Tính đặc trưng bằng bộ đổi đã học.|Tính lại với trung bình lúc chạy.|Đo độ lệch tuyệt đối.',
 'z học = (x − 10)/2     z chạy = (x − μ chạy)/2     Δ = |z chạy − z học|',
 'Giữ cùng độ lệch chuẩn bằng hai, đổi trung bình rồi lấy trị tuyệt đối của hiệu hai điểm chuẩn hóa.',
 'Training-serving skew xuất hiện khi cách tạo đặc trưng lúc phục vụ khác lúc huấn luyện. Trong ví dụ, bộ chuẩn hóa đã học có trung bình 10 và độ lệch chuẩn 2. Quy ước đơn vị đầu vào giống nhau.|Đóng gói phép biến đổi cùng mô hình và kiểm tra cùng bản ghi qua cả hai đường giúp phát hiện sai khác. Tách hiện tượng này khỏi việc phân phối đầu vào đổi theo thời gian.',
 ['Để hai đường luôn trùng trong mô hình này, nên dùng trung bình nào lúc chạy?','10|0|Giá trị của từng mẫu','Dùng lại đúng trung bình và độ lệch chuẩn đã học.'],
 ['Một đặc trưng bị dịch',{x:16,y:14},'Đầu vào 16, độ lệch chuẩn 2. Trung bình đã học là 10, lúc chạy dùng 14. Độ lệch tuyệt đối hai điểm z bằng mấy?','2|4|1'],
 ({x,y})=>{
  const a=(x-10)/2,b=(x-y)/2,d=Math.abs(a-b)
  return [
   ['z học = (x − 10)/2',`Gửi đầu vào ${x} qua bộ chuẩn hóa đã học được (${x} − 10)/2 = ${value(a)}.`,table([['Đầu vào','μ','σ','z'],[x,10,2,a]],1),a],
   ['z chạy = (x − μ)/2',`Vẫn đầu vào ${x}, nhưng dịch vụ dùng μ = ${y}. Kết quả lúc chạy là ${value(b)}.`,bars(['Học','Chạy'],[a,b],1),b],
   ['Δ = |z chạy − z học|',`Lấy khoảng cách giữa ${value(b)} và ${value(a)} được ${value(d)}. Trong ví dụ, đổi riêng x không làm đổi độ lệch này.`,bars(['Học','Chạy','Δ'],[a,b,d],2),d]
  ]
 },{results:['Giá trị khi học','Giá trị khi phục vụ','Độ lệch tuyệt đối'],
    needs:[705,125],alias:'skew pipeline standardized features training serving'})

teach(707,'Theo dõi trôi phân phối đầu vào',
 'Ban đầu 70% ảnh đến từ nguồn A, còn lại từ B. Tỷ trọng mới lệch bao nhiêu và đã đủ để cần điều tra chưa?',
 [number('A hiện tại (%)',55,0,100,5),second('Ngưỡng báo (%)',20,5,40,5)],
 'Chuẩn hóa tỷ lệ của hai nguồn.|Cộng các độ lệch tuyệt đối.|Chia đôi rồi đối chiếu ngưỡng.',
 'TV(P,Q) = ½ Σᵢ |Pᵢ − Qᵢ|',
 'Khoảng cách biến thiên toàn phần bằng một nửa tổng chênh lệch tuyệt đối giữa các tỷ lệ cùng nhóm.',
 'Trôi phân phối đầu vào đo sự thay đổi của dữ liệu quan sát so với mốc. Hai nhóm phải bao phủ toàn bộ và không chồng lấn. Bài tính theo phần trăm, cảnh báo khi đạt hoặc vượt ngưỡng.|Cảnh báo này chưa kết luận sai số mô hình tăng. Cần kiểm tra quy trình thu thập, cỡ mẫu, mùa vụ và khi có nhãn thì đối chiếu hiệu năng thật.',
 ['Phân phối không đổi cho TV bằng bao nhiêu?','0|0,5|1','Mọi độ chênh theo nhóm đều bằng 0.'],
 ['Chạm ngưỡng theo dõi',{x:90,y:20},'Tỷ lệ từ (70%, 30%) chuyển sang (90%, 10%). TV bằng bao nhiêu khi biểu diễn theo phần trăm?','20%|40%|10%'],
 ({x,y})=>{
  const delta=Math.abs(x-70)
  return [
   ['Q = (q, 100 − q)',`Hiện A chiếm ${x}%, B chiếm ${100-x}%. Mốc so sánh là 70% và 30%.`,table([['Nguồn','Gốc %','Nay %'],['A',70,x],['B',30,100-x]]),pair(x,100-x)],
   ['L₁ = Σ |P − Q|',`Hai nhóm cùng lệch ${delta} điểm phần trăm nhưng ngược chiều khi có thay đổi. Tổng trị tuyệt đối bằng ${2*delta}.`,bars(['ΔA','ΔB'],[x-70,70-x]),2*delta],
   ['TV = L₁ / 2',`Chia ${2*delta} cho 2 được TV = ${delta}%, ${delta>=y?'đạt ngưỡng cần điều tra':'chưa tới ngưỡng báo'} ${y}%.`,bars(['TV','Ngưỡng'],[delta,y],0),delta+'%']
  ]
 },{results:['Tỉ lệ nhóm A và B (%)',['Tổng chênh lệch','điểm phần trăm'],'Khoảng cách biến thiên toàn phần'],
    needs:[706,564],alias:'data drift distribution shift total variation monitoring'})

teach(708,'Triển khai thử một phần lưu lượng',
 'Bản mô hình mới chỉ nhận một phần nhỏ yêu cầu. Tỷ lệ lỗi toàn hệ thống có thể che lấp lỗi của riêng bản mới không?',
 [number('Lỗi bản mới (%)',4,0,20),second('Lưu lượng mới (%)',10,5,50,5)],
 'Chia 10 000 yêu cầu thành hai nhóm.|Tính lỗi của từng phiên bản và toàn hệ thống.|Áp điều kiện dừng cho nhóm thử.',
 'e chung = (1 − p)e cũ + p e mới     dừng khi e mới > 3%',
 'Lấy trung bình tỷ lệ lỗi có trọng số theo lưu lượng. Sau đó xem riêng tỷ lệ bản mới để ra quyết định.',
 'Phát hành canary đưa một phần nhỏ lưu lượng tới phiên bản mới trước khi mở rộng. Bài giả sử các nhóm tương đồng, bản cũ lỗi 2%, số lượt đã đủ cho quy tắc minh họa.|Ngưỡng 3% do bài đặt. Triển khai thực tế cần tính độ bất định, chất lượng dự đoán, độ trễ và tiêu chí quay về phiên bản trước. Không tự tăng lưu lượng chỉ vì chưa có cảnh báo.',
 ['Nếu bản mới lỗi đúng 3% và quy tắc là dừng khi lớn hơn 3% thì sao?','Tiếp tục quan sát|Dừng ngay|Tăng lên 100%','Đúng ngưỡng chưa vi phạm điều kiện lớn hơn, cũng chưa chứng minh đủ an toàn để tăng.'],
 ['Quyết định sau khi thử trên ít lưu lượng',{x:10,y:5},'Bản cũ lỗi 2%, bản mới lỗi 10% trên 5% lưu lượng. Quy tắc dừng nếu riêng bản mới vượt 3%. Làm gì?','Dừng thử|Tăng lên 100%|Dựa vào 2,4% để tiếp tục'],
 ({x,y})=>{
  const n=100*y,old=(10000-n)*.02,fresh=x*y,global=(old+fresh)/100,stop=x>3
  return [
   ['N mới = 10 000 × p',`Bản mới nhận ${n} yêu cầu và bản cũ nhận ${10000-n}. Hai nhóm cộng lại bằng 10 000 lượt.`,bars(['Cũ','Mới'],[10000-n,n],1),n],
   ['E = lỗi cũ + lỗi mới',`Bản cũ có ${old} lỗi, bản mới có ${fresh} lỗi. Trên toàn hệ thống có ${old+fresh} lỗi, bằng ${value(global)}%.`,bars(['Cũ %','Mới %','Chung %'],[2,x,global],2),value(global)+'%'],
   ['So riêng bản mới với 3%',`Nhóm thử lỗi ${x}%, ${stop?'cao hơn 3% nên dừng và chuyển lưu lượng về bản cũ':'không vượt 3% nên tiếp tục quan sát'}. Tỷ lệ chung không thay quyết định này.`,bars(['Mới','Giới hạn'],[x,3],0),stop?'Dừng thử':'Quan sát']
  ]
 },{results:['Lượt gửi tới bản mới','Tỉ lệ lỗi gộp','Quyết định triển khai'],
    needs:[704,707,619],alias:'MLOps canary release rollback traffic guardrails'})
