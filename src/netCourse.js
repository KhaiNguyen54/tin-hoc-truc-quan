// Reading order is separate from the permanent #bai-N links.
const netGroups=[
 ['Gói tin đi từ đâu đến đâu?',[11,336,337,338,339]],
 ['Từ tín hiệu đến khung dữ liệu',[292,293,294,295,296,297]],
 ['Chia sẻ đường truyền và Wi-Fi',[298,299,300,301,302]],
 ['Chuyển mạch trong mạng LAN',[12,303,304,305]],
 ['Chia mạng và cấp địa chỉ IPv4',[13,306,307,310,309]],
 ['Chuyển tiếp gói tin và IPv6',[308,311,312,313,314,315]],
 ['Định tuyến trong một mạng',[316,317,318,40]],
 ['Kết nối các mạng lớn',[319,320,321]],
 ['Truyền tin tin cậy',[340,341,342]],
 ['Cổng, UDP và kết nối TCP',[343,344,345,346,350]],
 ['TCP khi mất gói và tắc nghẽn',[15,348,347,41,349]],
 ['Điều tiết lưu lượng và chất lượng dịch vụ',[351,352,353]],
 ['Tên miền và trang web',[322,14,323,324,325]],
 ['Web hiện đại và máy chủ biên',[326,327,328,329]],
 ['Thư điện tử, thiết bị và đồng hồ',[330,331,332]],
 ['Âm thanh, video và chia sẻ tệp',[333,334,335]],
 ['Thực hành tổng hợp',[354]]
]
const netExamples={
 11:['Số byte của khung = dữ liệu HTTP + đầu TCP + đầu IP + đầu Ethernet + phần kiểm tra cuối khung',
 'Yêu cầu HTTP dài 100 byte. Giả sử TCP và IPv4 không dùng tùy chọn.',
 'TCP thêm 20 byte thành 120 byte. IPv4 thêm 20 byte thành 140 byte.',
 'Ethernet thêm 14 byte đầu và 4 byte kiểm tra cuối. Khung dài 158 byte, tỉ lệ dữ liệu là 100/158 ≈ 63,3%. Chưa tính phần mở đầu và khoảng nghỉ.'],
 12:['Số cổng ra = N − 1 khi phát tràn, hoặc 1 khi biết đích ở cổng khác',
 'Ba cổng đều chuyển tiếp trong cùng VLAN. A gửi từ cổng 1 nên switch lưu A → 1.',
 'Chưa biết B, switch gửi 3 − 1 = 2 bản sao. Máy C bỏ khung.',
 'B trả lời ở cổng 2 nên switch học B → 2. Đã biết A, switch chỉ gửi 1 bản. Cả hai chiều có 2 + 1 = 3 lượt phát ra.'],
 13:['Địa chỉ mạng = IP AND mặt nạ, số địa chỉ = 2^(32 − n)',
 'Hai máy 192.168.1.10 và 192.168.2.20 cùng dùng /23. Mặt nạ là 255.255.254.0.',
 'Ở nhóm thứ ba, 1 AND 254 = 0 còn 2 AND 254 = 2. Mạng thu được là 192.168.0.0 và 192.168.2.0.',
 'Hai mạng khác nhau, A gửi qua cổng mặc định. Đổi về /22 cho 1 AND 252 = 2 AND 252 = 0 nên có thể gửi trực tiếp nếu chung liên kết.'],
 14:['TTL còn lại = max(0, TTL ban đầu − thời gian đã qua)',
 'Máy phân giải lưu địa chỉ lúc t = 0 với TTL 30 giây. Chỉ tính số lần phải hỏi ra ngoài.',
 'Hỏi lại ở giây 10, còn 30 − 10 = 20 giây. Dùng bản lưu nên tổng số lần hỏi ra ngoài vẫn là 1.',
 'Nếu lần hỏi lại rơi đúng giây 30 thì TTL = 0. Cần hỏi mới, tổng tăng lên 2.'],
 15:['ACK = số thứ tự byte đầu tiên còn thiếu tính từ đầu luồng',
 'Mỗi đoạn 100 byte, đánh số tương đối từ 0. Nhận 0–99 thì ACK = 100.',
 'Đoạn 100–199 mất. Máy giữ 200–299 nhưng vẫn báo ACK = 100 vì thiếu byte 100.',
 'Nhận lại 100–199, ba đoạn liền nhau. ACK tăng từ 100 lên 300, tổng đã gửi 4 × 100 = 400 byte cho 300 byte dữ liệu.'],
 40:['d(v) ← min(d(v), d(u) + w(u,v))',
 'Từ A tới B tốn 2, tới C tốn 6. Chốt B vì 2 < 6.',
 'Cập nhật C thành min(6, 2 + 1) = 3. Tuyến tới D qua B tốn 2 + 7 = 9.',
 'Chốt C, d(D) = min(9, 3 + 2) = 5. Lần ngược được A → B → C → D. Chặng kế tiếp tại A là B.'],
 41:['Khi hết giờ, ngưỡng = max(2, ⌊FlightSize/2⌋), cwnd = 1 MSS',
 'Đặt ngưỡng 8 MSS. Sau ba vòng xác nhận đủ, cửa sổ tăng 1 → 2 → 4 → 8.',
 'Hai vòng tiếp theo tăng mỗi vòng 1 MSS. Đầu vòng 6 có 10 MSS đang chờ xác nhận.',
 'Hết giờ ở vòng 6. Ngưỡng mới là max(2, ⌊10/2⌋) = 5 MSS. Cửa sổ trở về 1 MSS.']
}
// Group questions double as short experiments. Solutions state the assumptions.
const netProjects=[
 ['Đường truyền','Gửi 1 000 byte trên liên kết 8 Mb/s dài 200 km. Nhân đôi tốc độ có giảm một nửa thời gian đến đích?','Với vận tốc 200 000 km/s, thời gian lan truyền là 1 ms. Thời gian phát giảm từ 1 còn 0,5 ms, tổng giảm từ 2 còn 1,5 ms.'],
 ['Khung dữ liệu','Vì sao gửi cờ 01111110 bên trong dữ liệu không làm bộ nhận HDLC kết thúc khung sớm?','Chèn 0 ngay sau năm bit 1 liên tiếp. Phần dữ liệu trên dây thành 011111010. Bên nhận bỏ bit chèn để khôi phục 8 bit.'],
 ['Truy nhập','Hai máy nghe rõ điểm truy cập nhưng không nghe nhau. Điều gì thay đổi khi thêm RTS/CTS?','Vẽ hai đường tới điểm truy cập. Máy nghe CTS hoãn phát trong khoảng đã báo. Đổi lại mỗi lần đặt chỗ tốn thêm thời gian.'],
 ['Mạng LAN','Ba switch nối thành tam giác. Cần chặn bao nhiêu liên kết để giữa hai switch chỉ còn một đường đi?','Cây nối 3 đỉnh dùng 2 cạnh. STP chặn chuyển tiếp dữ liệu tại một đầu của 1 liên kết dư và có thể mở lại sau sự cố.'],
 ['Cấp địa chỉ','Chia 192.0.2.0/24 cho hai LAN có 60 và 25 giao diện. Chọn khối nhỏ nhất cho từng LAN.','Cần 64 và 32 địa chỉ khi dành hai địa chỉ cho mạng và quảng bá. Dùng 192.0.2.0/26 và 192.0.2.64/27.'],
 ['Chuyển tiếp','Gói IPv4 dài 2 020 byte, tiêu đề 20 byte, MTU 1 500 và được phép chia mảnh. Tính độ lệch của mảnh thứ hai.','Mảnh đầu mang 1 480 byte. Mảnh sau có offset 1 480/8 = 185, mang 520 byte dữ liệu và 20 byte tiêu đề.'],
 ['Trong một miền','Đổi chi phí B–C từ 1 lên 5 trong bài Dijkstra. Khi nào cần báo lại trạng thái liên kết?','Giá thay đổi cần được thông báo cho các router cùng vùng. Tuyến A–C–D giá 8 thay cho A–B–C–D giá 5 trước đó.'],
 ['Giữa các miền','Một đường BGP qua 3 miền có LOCAL_PREF 150. Đường kia qua 2 miền có LOCAL_PREF 100. Đường nào được ưu tiên?','Nếu hai đường hợp lệ và không khác ở điều kiện ưu tiên cao hơn thì chọn 150. Chỉ dùng độ dài AS_PATH để phân xử khi các chính sách trước đó ngang nhau.'],
 ['Phục hồi lỗi','Gửi bốn khung một lượt và làm mất khung thứ hai. So sánh số khung gửi lại của Go-Back-N và Selective Repeat.','Giả sử không có lỗi tiếp theo. Go-Back-N phát lại 3 khung cuối. Selective Repeat lưu hai khung đến sau nên chỉ phát lại 1.'],
 ['Dòng byte','Với MTU 1 500, IPv4 và TCP mỗi tiêu đề 20 byte, chia 3 000 byte dữ liệu thành các đoạn.','MSS bằng 1 460. Ba đoạn mang 1 460, 1 460 và 80 byte. FIN sau dữ liệu chiếm thêm một số thứ tự.'],
 ['Cửa sổ','Cửa sổ nhận 6 MSS, cửa sổ tắc nghẽn 10 MSS, đang bay 4 MSS. Gửi thêm được bao nhiêu?','Giới hạn thấp hơn là 6. Có thể gửi 6 − 4 = 2 MSS nếu ứng dụng còn dữ liệu.'],
 ['Ưu tiên','Một hàng thoại luôn có dữ liệu. Nếu luôn chọn thoại trước thì hàng tải tệp sẽ ra sao?','Có thể phải đợi vô hạn. Lập lịch quay vòng có định mức dương cho mỗi hàng giúp cả hai được phục vụ.'],
 ['Mở trang','Tra DNS hết 30 ms, RTT tới web 40 ms. Bỏ qua thời gian phát và xử lý, tính thời gian đến byte đầu qua TCP và TLS 1.3 mới.','DNS + 1 RTT TCP + 1 RTT TLS + 1 RTT HTTP = 30 + 120 = 150 ms khi không dùng dữ liệu sớm.'],
 ['Web hiện đại','Hai luồng tải ảnh và chữ. Mất gói chỉ chứa ảnh. Trong trường hợp nào văn bản vẫn có thể đến ứng dụng ngay?','QUIC giao dữ liệu theo luồng. Văn bản đã đủ byte có thể được giao trước. Cả hai luồng vẫn dùng chung đường truyền và điều khiển tắc nghẽn.'],
 ['Dịch vụ','Khi thiết bị gửi lại bản tin vì mất xác nhận, làm sao bộ đếm nhiệt độ không ghi hai mẫu giống nhau?','Với MQTT QoS 1 có thể nhận lặp. Đặt mã riêng cho mỗi phép đo và bỏ bản lặp tại ứng dụng. Đối chiếu chi phí QoS 2.'],
 ['Phát video','Một đoạn video dài 2 s ở 3 Mb/s đi qua đường 2 Mb/s. Bộ đệm thay đổi bao nhiêu?','Tải 6 Mb mất 3 s. Nếu bộ đệm đủ để phát liên tục thì tiêu 3 s và thêm 2 s, giảm 1 s.'],
 ['Đo tốc độ mở trang','Với một trang nhỏ, hãy thử giảm RTT một nửa rồi thử nhân đôi băng thông. Vì sao hai kết quả khác nhau?','Thời gian chờ các lượt hỏi đáp phụ thuộc RTT. Thời gian phát phụ thuộc kích thước tệp và băng thông. Ghi riêng từng phần trước khi cộng.']
]

// A short route for readers opening a networking textbook for the first time.
const netPath=[
 [11,'Ai thêm địa chỉ và cổng vào yêu cầu?'],
 [336,'Vì sao gói tin cần thời gian để đi hết đường?'],
 [13,'Máy nhận ở gần hay phải đi qua bộ định tuyến?'],
 [14,'Tên trang web được đổi thành địa chỉ IP ra sao?'],
 [345,'Hai máy làm gì trước khi trao đổi dữ liệu?'],
 [325,'Mở kết nối an toàn cần đợi bao lâu?'],
 [354,'Khi nào trình duyệt nhận được trang đầu tiên?']
]
// One deliberate change per exercise. Everything else starts at the sample values.
const netTry={
 11:['verb',1,'Đổi GET thành POST. Quan sát phần nào của yêu cầu thay đổi và cổng nào vẫn giữ nguyên.'],
 336:['rate',16,'Tăng gấp đôi tốc độ. Bit cuối có tới sớm gấp đôi không?'],
 337:['n',4,'Thêm một gói. Tổng thời gian tăng một hay ba lượt?'],
 338:['cap',120,'Nâng chặng giữa lên 120 Mb/s. Chặng nào trở thành nút thắt?'],
 339:['size',5,'Thêm hai chỗ đợi. Kiểm tra số gói bị bỏ sau nhịp thứ hai.'],
 292:['mode',1,'Giữ nguyên dữ liệu, đổi sang NRZ-L. Đếm lần tín hiệu đổi mức.'],
 293:['db',30,'Tăng tỉ số tín hiệu trên nhiễu lên 30 dB. Giới hạn nào nhỏ hơn?'],
 294:['data',0,'Gửi toàn bit 0. Còn cần chèn bit nào vào dữ liệu không?'],
 295:['mode',2,'Lật bốn góc hình chữ nhật. Hàng và cột nào báo lỗi?'],
 296:['err',0,'Tắt lỗi. So sánh các bit kiểm tra với khi bị lật bit thứ sáu.'],
 297:['err',0,'Truyền đúng tất cả các bit. Dự đoán phần dư của phép chia bên nhận.'],
 298:['L',46,'Tăng tải lên 46 byte. Còn cần đệm cho đủ kích thước tối thiểu không?'],
 299:['pct',100,'Cho tất cả các trạm cùng phát. Có bao nhiêu cơ hội chỉ một trạm thành công?'],
 300:['mode',2,'Chọn thời gian chờ lớn nhất. Theo dõi khoảng chờ sau mỗi va chạm.'],
 301:['busy',0,'Giữ kênh rỗi. So thời gian đếm lùi với khi bị gián đoạn.'],
 302:['mode',1,'Tắt bước đặt chỗ. Theo dõi hai trạm không nghe thấy nhau.'],
 12:['dest',1,'Đổi máy đích sang C. Lúc nào switch biết C ở cổng 3?'],
 303:['limit',2,'Chỉ cho VLAN 20 qua đường nối hai switch. Khung của A đi tới đâu?'],
 304:['ac',1,'Giảm giá AC xuống 1. Liên kết nào còn chuyển tiếp dữ liệu?'],
 305:['mode',1,'Giữ ba đường nối và đổi cách ánh xạ. Các luồng có còn chia đều?'],
 13:['n',22,'Đổi từ /24 thành /22. Đọc lại địa chỉ mạng của A và B.'],
 306:['a',70,'Tăng số máy A lên 70. Khối 64 địa chỉ còn đủ không?'],
 307:['first',0,'Bắt đầu từ khối 0. Kiểm tra ranh giới để gộp hai mạng.'],
 310:['ok',1,'Cho máy chủ trả lời ngay ở lần gia hạn đầu. Những lần chờ nào biến mất?'],
 309:['hit',1,'Dùng địa chỉ đã lưu. Máy gửi còn cần hỏi toàn mạng không?'],
 308:['ip',9,'Đổi nhóm số cuối thành 9. Theo dõi tuyến cụ thể nhất còn khớp.'],
 311:['reply',1,'Trả lời cho A. Tìm cổng ngoài giúp router phân biệt A với B.'],
 312:['df',1,'Cấm chia mảnh. Router làm gì với gói vượt MTU?'],
 313:['ttl',1,'Chỉ cho gói đi một chặng. Ai phát thông báo hết hạn?'],
 314:['dup',1,'Cho một máy khác dùng cùng địa chỉ. Máy mới có được dùng địa chỉ này không?'],
 315:['shared',1,'Tách hai máy sang hai nhóm. Đếm số máy phải kiểm tra yêu cầu.'],
 316:['down',1,'Ngắt đường B–D. Xem từng vòng cập nhật đổi đường đi ra sao.'],
 317:['poison',1,'Bật báo ngược tuyến không tới được. So số vòng cập nhật.'],
 318:['ab',1,'Đổi giá A–B thành 1. Xem thông báo mới tới từng router.'],
 40:['bc',5,'Tăng giá B–C thành 5. Đường rẻ nhất còn đi qua B không?'],
 319:['loop',1,'Đưa một vòng lặp vào đường B. Kiểm tra điều kiện trước khi so ưu tiên.'],
 320:['size',1400,'Tăng gói IP lên 1 400 byte. Đếm số byte do nhãn bổ sung.'],
 321:['bad',1,'Đổi cổng đến. Kiểm tra điều kiện trước khi router nhân bản gói.'],
 340:['loss',1,'Làm mất gói đầu tiên. Khi nào bên gửi được phát gói 2?'],
 341:['loss',1,'Làm mất gói đầu tiên. Đếm số gói phải gửi lại.'],
 342:['loss',1,'Làm mất gói đầu tiên. Quan sát vùng đệm trước khi gói đó được phát lại.'],
 343:['port',2,'Chuyển tới cổng 9000. Có dịch vụ nào nhận được thông điệp?'],
 344:['flip',1,'Đổi một bit trên đường truyền. So tổng ở máy nhận với 65 535.'],
 345:['x',200,'Bắt đầu ở số 200. Tìm số mà B xác nhận trong bản tin thứ hai.'],
 346:['bytes',2900,'Giảm tệp xuống 2 900 byte. Cần bao nhiêu đoạn?'],
 350:['data',0,'Để B hết dữ liệu. Tìm số ACK cuối cùng của A.'],
 15:['drop',1,'Gửi đủ cả ba đoạn. Theo dõi số ACK tăng sau mỗi lần nhận.'],
 348:['r',600,'Dùng mẫu RTT đúng bằng trung bình cũ. Còn cần biên an toàn không?'],
 347:['q',8,'Lấp đầy đệm nhận. Cửa sổ tắc nghẽn còn cho phép gửi thêm không?'],
 41:['loss',4,'Đưa sự cố về vòng 4. Theo dõi ngưỡng mới sau khi hết giờ.'],
 349:['f',8,'Bắt đầu với 8 đoạn đang bay. So cửa sổ lúc ACK trùng thứ ba và lúc phục hồi xong.'],
 351:['r',3,'Nạp ba thẻ mỗi nhịp. Hàng đợi trống lần đầu ở nhịp nào?'],
 352:['q',500,'Chỉ cấp 500 byte một lượt. Khi nào hàng B gửi được gói đầu?'],
 353:['ecn',1,'Tắt ECN. Theo dõi gói mới khi hàng vượt ngưỡng báo nghẽn.'],
 322:['age',10,'Hỏi khi bản ghi chỉ mới 10 giây tuổi. Bỏ qua được chặng nào?'],
 14:['wait',30,'Hỏi lại đúng lúc TTL về 0. Có cần tra ngoài lần thứ hai?'],
 323:['close',1,'Đóng TCP sau mỗi tệp. Đếm số lần bắt tay lại.'],
 324:['changed',1,'Đổi phiên bản tại máy chủ. Trình duyệt có phải tải lại nội dung?'],
 325:['reuse',1,'Dùng kết nối đang mở. Xem các bước hỏi đáp nào được bỏ qua.'],
 326:['lost',2,'Làm mất khối 2. Theo dõi các khối của luồng kia phải đợi.'],
 327:['lost',2,'Làm mất khối 2. Tìm luồng vẫn có thể giao dữ liệu ngay.'],
 328:['ttl',50,'Cho bản sao tồn tại 50 giây. Đếm các lần trả lời từ máy chủ biên.'],
 329:['server',1,'Đảo chiều gửi. So số byte phụ trong hai chiều WebSocket.'],
 330:['n',1,'Chỉ gửi cho một người. Phân biệt lượt chuyển thư và lượt tải về.'],
 331:['q',1,'Thử QoS 1. Đếm số bản tin cần trao đổi trước khi hoàn tất.'],
 332:['back',20,'Đặt hai chiều cùng 20 ms. So độ lệch ước lượng với độ lệch thật.'],
 333:['D',60,'Đợi 60 ms trước khi phát. Có còn gói nào đến muộn?'],
 334:['c',6,'Nâng tốc độ lên 6 Mb/s. Chú ý chất lượng được chọn và lúc phải chờ.'],
 335:['u',0,'Tắt phần tải lên của các máy nhận. Nguồn nào còn có thể phân phối tệp?'],
 354:['rtt',20,'Giảm thời gian khứ hồi một nửa. Phần nào trong năm cột vẫn giữ nguyên?']
}
function netGuide(){
 const completed=netPath.filter(([id])=>prefs.passed.includes(id)).length
 dialog('Lộ trình 7 bài nhập môn','<p>Từ lúc gõ địa chỉ đến khi nhận trang web, một gói tin đi qua những đâu? Chọn một bài, thử trả lời rồi bấm <b>Từng bước</b>. Chạm vào từ gạch chân để xem nghĩa.</p>'+
 '<div class="routeCount">Đã trả lời đúng '+completed+' / 7 câu dự đoán</div>'+
 netPath.map(([id,q],i)=>'<button class="routeItem" aria-current="'+(id===index)+'"><b>'+(prefs.passed.includes(id)?'✓':i+1)+'</b><span>'+esc(lessons[id].title)+'<small>'+esc(q)+'</small></span>'+icon('right')+'</button>').join('')+
 '<button class="fullCourse">Xem cả '+courses[2].length+' bài Mạng máy tính '+icon('book')+'</button>','path')
 all('.routeItem',content).forEach((b,i)=>b.onclick=()=>{panel.close();go(netPath[i][0])})
 content.querySelector('.fullCourse').onclick=()=>toc(2)
}
function netNext(){
 const i=netPath.findIndex(([id])=>id===index)
 return i>=0&&netPath[i+1]?.[0]||courses[2][courses[2].indexOf(index)+1]
}
function netTrial(article){
 const [key,v,hint]=netTry[index],p=L.params.find(a=>a.name===key)
 article.insertAdjacentHTML('beforeend','<section class="netTrial"><h4>Thử một thay đổi</h4><p>'+esc(hint)+'</p>'+
 '<button class="primary">Thử với '+esc(p.label)+' · '+esc(p.options?.[v]??v)+' '+icon('play')+'</button>'+
 '<small>Thay một thông số từ bộ dữ liệu mẫu. Dùng Từng bước để theo dõi, hoặc bấm số bước để đối chiếu kết quả.</small></section>')
 article.querySelector('.netTrial button').onclick=()=>{
  panel.close()
  const sample=Object.fromEntries(L.params.map(p=>[p.name,p.value]))
  studio.tools.set({...sample,[key]:v})
  $('next').focus({preventScroll:true})
  if(small.matches&&!big.open)$('lab').scrollIntoView()
 }
}
const wordPattern=new RegExp('\\b('+Object.keys(netTerms).sort((a,b)=>b.length-a.length).join('|')+')\\b','g')
function netWords(s){
 return esc(s).replace(wordPattern,word=>'<button class="term" aria-label="Giải thích '+word+'">'+word+'</button>')
}
function termDialog(word=''){
 dialog('Tra thuật ngữ mạng','<input type="search" class="search" placeholder="Tìm tên hoặc ý nghĩa…" aria-label="Tìm thuật ngữ"><dl></dl>','lexicon')
 const list=content.querySelector('dl'),field=content.querySelector('input')
 const words=Object.keys(netTerms).sort((a,b)=>a.localeCompare(b))
 const local=new Set([L.title,L.intro,...L.steps,L.detail].join(' ').match(wordPattern))
 const show=()=>{
  const q=normalizeTitle(field.value)
  const matched=words.filter(t=>normalizeTitle(t+' '+netTerms[t]).includes(q))
  if(word&&q===word.toLowerCase()){list.innerHTML='<dt>'+esc(word)+'</dt><dd>'+esc(netTerms[word])+'</dd>';return}
  const group=(title,entries)=>entries.length?'<h3>'+title+'</h3>'+entries.map(t=>'<dt>'+esc(t)+'</dt><dd>'+esc(netTerms[t])+'</dd>').join(''):''
  list.innerHTML=group('Trong bài này',matched.filter(t=>local.has(t)))+group('Thuật ngữ khác',matched.filter(t=>!local.has(t)))||'<p>Không tìm thấy thuật ngữ này.</p>'
 }
 field.oninput=show;field.value=word;show()
 if(word)field.select()
 else{
  content.insertAdjacentHTML('afterbegin','<button class="termsOpen">'+icon('left')+' Trở về lý thuyết</button>')
  content.firstChild.onclick=()=>study()
 }
}
