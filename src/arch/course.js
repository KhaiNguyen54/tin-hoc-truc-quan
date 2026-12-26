// Stable IDs are independent of the teaching order and printed page numbers.
const archGroups=[
 ['Máy tính lưu và truyền gì?',[428,1,429,430,513]],
 ['Số nguyên và phần lẻ',[431,432,433,434]],
 ['Dấu phẩy động IEEE 754',[435,436,437,514,521]],
 ['Từ cổng logic đến mạch tổ hợp',[438,516,439,440,441]],
 ['Mạch tuần tự và đồng hồ',[442,443,444,445]],
 ['Khối số học và logic',[446,447,448,449,515,450]],
 ['Đọc lệnh RISC-V đầu tiên',[2,3,451,452]],
 ['Mã hóa sáu khuôn dạng RV32I',[453,454,455,456,457,458]],
 ['Thao tác bit và tạo hằng',[459,460,461,462]],
 ['Nạp và lưu dữ liệu',[4,518,463,464,465,517]],
 ['Điều khiển, mảng và chuỗi',[466,5,467,468,469]],
 ['Hàm, ngăn xếp và chương trình',[470,471,472,473,474]],
 ['Thiết kế bộ xử lý',[475,476,477,478]],
 ['Đo hiệu năng và năng lượng',[479,480,481,482]],
 ['Đường ống và xung đột',[483,36,484,485,486]],
 ['Dự đoán và thực thi nhiều lệnh',[487,522,488,489,490]],
 ['Tổ chức và chính sách cache',[491,37,492,519,493,494,523,524]],
 ['Từ địa chỉ đến ô nhớ vật lý',[495,496,497,498,525]],
 ['Dịch địa chỉ và đặc quyền',[499,500,501,502]],
 ['Vào ra và truyền dữ liệu',[503,504,505,506]],
 ['Song song, nhất quán và thực hành',[507,520,526,508,509,510,511,527,512]]
]
const archPath=[
 [428,'CPU, bộ nhớ và thiết bị trao đổi với nhau thế nào?'],
 [1,'Vì sao ba công tắc bật lại biểu diễn được số 13?'],
 [446,'Một mạch cộng đưa bit nhớ sang cột kế tiếp ra sao?'],
 [2,'Địa chỉ của lệnh tiếp theo nằm ở đâu?'],
 [3,'Lệnh ADD đọc hai số và ghi tổng vào đâu?'],
 [4,'Số 1025 nằm trong bốn byte theo thứ tự nào?'],
 [5,'Làm sao CPU biết đã đến lúc thoát vòng lặp?']
]
const archProjects=[
 ['Lập bản đồ bộ nhớ','Vẽ đường đi của hai lần đọc liên tiếp. Giả sử có 12 đường địa chỉ và mỗi địa chỉ trỏ một byte. Ghi dung lượng và địa chỉ cuối ở hệ 16.','2¹² = 4 096 byte = 4 KiB. Dải địa chỉ là 0x000 đến 0xFFF. Đánh dấu riêng tín hiệu chọn đọc và đường trả dữ liệu.'],
 ['Thiết kế bộ đo nhiệt độ','Dùng 8 bit bù hai, trong đó 2 bit biểu diễn phần lẻ. Mã hóa −5,25 °C, rồi thử 32 °C.','Bước lượng tử là 1/4 °C. −21 có mã 235 hay 0xEB. Miền là −32 đến 31,75 °C. Với 32 °C cần báo vượt miền hoặc quy định cách bão hòa.'],
 ['Sổ tay binary32','Viết ba trường bit của −6,5 và tìm khoảng cách đến số kế tiếp theo chiều tăng trị tuyệt đối.','6,5 = 1,101₂ × 2². Dấu 1, mũ 129, phần sau dấu phẩy 101 và 20 số 0. Khoảng cách trong miền này là 2⁻²¹. Kiểm tra mã 0xC0D00000.'],
 ['Mạch bỏ phiếu','Ba công tắc A, B, C. Đèn sáng khi ít nhất hai người đồng ý. Vẽ bảng chân trị rồi thực hiện bằng MUX 4 ngõ.','Bốn mẫu sáng là 011, 101, 110, 111. Chọn AB làm chỉ số, bốn ngõ dữ liệu lần lượt là 0, C, C, 1. Thử cả tám tổ hợp.'],
 ['Đếm xung theo chu kỳ','Dùng hai flip-flop tạo bộ đếm 0 → 1 → 2 → 0. Tự phục hồi nếu vào trạng thái 3.','Lập bảng 00 → 01, 01 → 10, 10 → 00, 11 → 00. D₁ = ¬Q₁ ∧ Q₀, D₀ = ¬Q₁ ∧ ¬Q₀. Kiểm tra tại từng cạnh lên.'],
 ['ALU bốn bit','Ghép bốn bộ cộng đầy đủ thành mạch cộng và trừ. Chạy 7 + 1, 0 − 1 và 5 − 3.','Dùng B xor SUB và bit nhớ đầu bằng SUB. Ba kết quả thấp lần lượt là 1000, 1111, 0010. Chỉ 7 + 1 tràn có dấu. Khi trừ, bit nhớ ra bằng 1 biểu thị không mượn.'],
 ['Kiểm tra trạng thái máy','Bắt đầu ở PC = 0x100. Chạy addi x5,x0,7 rồi add x6,x5,x5 và add x0,x6,x5. Lập bảng PC, x0, x5, x6.','PC cuối bằng 0x10C, x5 = 7, x6 = 14, x0 vẫn bằng 0. Ghi rõ toán hạng đọc trước mỗi lần ghi.'],
 ['Bộ giải mã bằng tay','Giải mã 0x002081B3. Chỉ đổi trường funct7 từ 0 thành 32 rồi giải mã lại.','Opcode 0x33, rd = 3, funct3 = 0, rs1 = 1, rs2 = 2. ADD trở thành SUB, mã mới 0x402081B3. Tách ngược các trường để tự kiểm.'],
 ['Tách trường màu','Một điểm ảnh RGB565 có giá trị 0xF81F. Tách ba kênh thành các số nguyên chưa chuẩn hóa rồi ghép ngược.','Dịch phải 11 và mặt nạ 31 lấy đỏ. Dịch phải 5 và mặt nạ 63 lấy lục. Mặt nạ 31 lấy lam. Bộ ba là 31, 0, 31. Kiểm tra OR ba phần đã dịch.'],
 ['Đọc một bản ghi','Ghi 0x123480FF vào địa chỉ 0x100 theo little-endian. Dự đoán kết quả LB, LBU, LH, LHU tại địa chỉ này.','Các byte là FF 80 34 12. Kết quả lần lượt −1, 255, −32513, 33023. Với địa chỉ lẻ, nêu giả thiết phần cứng có cho phép đọc nửa từ lệch hàng hay không.'],
 ['Biên dịch một vòng lặp','Viết vòng lặp tính tổng [3, −2, 7] bằng một con trỏ và một bộ đếm. Xử lý cả trường hợp số phần tử bằng 0.','Kiểm tra độ dài trước khi đọc. Con trỏ mỗi lần tăng 4. Tổng sau từng vòng là 3, 1, 8. Đếm ba lần LW và kiểm tra mảng rỗng không phát sinh lần đọc nào.'],
 ['Hàm gọi hàm','Một hàm gọi hàm khác hai lần. Vẽ khung ngăn xếp bảo toàn ra và s0 trên RV32 theo ABI chuẩn.','Trừ sp đi 16. Lưu ra tại 12(sp), s0 tại 8(sp), gọi hàm, khôi phục cả hai rồi cộng lại 16 trước ret. Chứng minh các ô lưu còn nguyên qua hai lần gọi.'],
 ['Đường dữ liệu của SW','Vẽ đường đi của sw x7,12(x5), giả sử x5 = 100 và x7 = 42. Đánh dấu bộ chọn và tín hiệu ghi.','Đọc x5 làm cơ sở và x7 làm dữ liệu. ALU cộng 100 + 12. MemWrite bật, RegWrite tắt. RAM nhận 42 tại địa chỉ 112, PC tăng 4.'],
 ['Chọn bộ xử lý','CPU A chạy 2 GHz với CPI 1,5. CPU B chạy 3 GHz với CPI 2,4. Cùng thực hiện 100 triệu lệnh. So sánh thời gian.','A mất 75 ms, B mất 80 ms. A nhanh hơn theo tỉ số 80/75. Nếu tập lệnh hay trình biên dịch thay đổi, đo lại cả số lệnh động.'],
 ['Vẽ biểu đồ chu kỳ','Trên đường ống năm tầng có chuyển tiếp, sắp lại LW, ADD phụ thuộc và một lệnh độc lập để tránh chờ.','Nếu không có phụ thuộc khác, đặt lệnh độc lập giữa LW và ADD. Từ 3 + 4 + 1 = 8 còn 7 chu kỳ. Đối chiếu thanh ghi và thứ tự truy cập bộ nhớ.'],
 ['Kiểm tra suy đoán','Theo dõi hai vòng lặp liên tiếp với kết quả nhánh T T N T T N. So sánh dự đoán một bit và hai bit, cùng khởi tạo thiên về lấy nhánh mạnh.','Một bit sai ở vị trí 3, 4, 6. Hai bit sai ở 3, 6. Nếu mỗi lần sai mất 2 chu kỳ, hai bộ phạt lần lượt 6 và 4 chu kỳ.'],
 ['Tìm nguyên nhân trượt','Giữ tổng dung lượng 16 byte, dòng 4 byte. Chạy các địa chỉ 0, 16, 0, 16 với một rồi hai đường.','Hai khối 0 và 4 cùng tập. Một đường trượt 4 lần. Hai đường chỉ trượt 2 lần đầu. Tính thêm thời gian trung bình khi tra mất 1 ns và trượt tốn thêm 40 ns.'],
 ['Bóc tách địa chỉ','Cache 4 KiB, dòng 32 byte, hai đường, địa chỉ 32 bit. Tính số tập và chi phí bit nhãn, hợp lệ, bẩn.','128 dòng tổ chức thành 64 tập. Độ lệch 5 bit, chỉ số 6 bit, nhãn 21 bit. Cần thêm 128 × 23 = 2 944 bit, chưa tính chính sách thay thế.'],
 ['Đi một vòng bảng trang','Sv32 dùng trang 4 KiB. Tách 0x0040302A thành hai chỉ số và độ lệch. Giả sử ánh xạ hợp lệ đến khung 9.','VPN[1] = 1, VPN[0] = 3, offset = 42. Địa chỉ vật lý 9 × 4096 + 42 = 0x902A. Kiểm tra quyền trước khi cho phép ghi.'],
 ['Đo công việc của CPU','Chuyển 256 byte qua bus rộng 4 byte. CPU cần 3 chu kỳ cho mỗi từ, hoặc 12 để lập trình DMA và 8 để phục vụ ngắt.','Có 64 từ. CPU trực tiếp tốn 192 chu kỳ, với DMA tốn 20 chu kỳ CPU. Cần đo riêng thời gian chờ thiết bị và tranh chấp bus để suy ra thời gian thực.'],
 ['Tối ưu một phép cộng mảng','So sánh cùng tám phần tử khi đổi bước truy cập. Ghi số lệnh, trượt cache và chu kỳ. Dự đoán tác dụng của việc xử lý bốn phần tử đồng thời.','Giữ nguyên tổng và số lần đọc. Dòng 16 byte chứa bốn số 32 bit. Tám số liên tiếp từ đầu dòng cần hai lần nạp lạnh. SIMD có thể giảm số lệnh tính nhưng vẫn phải chuyển dữ liệu.']
]

// Re-run the lesson, changing just one factor. Table rows link back to the
// original 3D experiment with the other entries in the learner's form intact.
function archComparison(id,v){
 const table=(key,title,head,note,metric,choices)=>{
  const p=lessons[id].params.find(x=>x.name===key)
  const options=choices||p.options.map((name,i)=>[i,name])
  return {title,columns:head,inputs:v,note,metric,items:options.map(([i,name])=>[id,name,{[key]:i}])}
 }
 const pipe=s=>[s.done+' lệnh hoàn tất',s.cycles,s.stalls+s.conflicts+s.flushes]
 const cached=s=>[s.lines.map(x=>x===null?'–':'K'+x).join(' · '),s.hits,s.misses]
 switch(id){
  case 428:return table('split','So sánh hai cách dùng bus',['Lượt','Byte'],
   'Cùng '+v.n+' cặp truyền độc lập. Mỗi từ dài 4 byte.',s=>[s.a+' lệnh và '+s.b+' từ',s.t,s.bytes])
  case 477:return table('op','Độ trễ theo loại lệnh',['Nhịp','ps'],
   'Khối chậm nhất mất 250 ps. Mỗi chu kỳ thêm '+v.latch+' ps trễ chốt.',s=>[s.period+' ps/nhịp',s.cycles,s.time])
  case 481:return table('r','Thêm lõi giúp đến đâu?',['ms','Nhanh gấp'],
   'Cùng '+v.p+'% thời gian có thể chia đều. Bỏ qua chi phí đồng bộ.',s=>[s.fixed+' ms cố định',s.time,s.speed],[1,2,4,8,16].map(i=>[i,i+' lõi']))
  case 482:return table('f','Đổi tần số ở cùng điện áp',['W động','mJ tổng'],
   'Cùng 100 triệu chu kỳ, điện áp '+String(v.v).replace('.',',')+' V và công suất tĩnh 1 W.',s=>[Math.round(s.time*100)/100+' ms',s.power,s.energy],[1,2,4].map(i=>[i,i+' GHz']))
  case 36:return table('bypass','Bật và tắt chuyển tiếp',['Nhịp','Chờ'],
   'Cùng bốn lệnh '+(v.indep?'độc lập.':'có phụ thuộc. WB ghi trước khi ID đọc trong cùng nhịp.'),pipe)
  case 484:return table('move','Đổi lịch quanh lệnh LW',['Nhịp','Chờ'],
   'Cùng ba lệnh. Chuyển tiếp đang '+(v.bypass?'tắt.':'bật.'),pipe)
  case 485:return table('dual','Một hay hai cổng bộ nhớ?',['Nhịp','Chờ'],
   'Hai lệnh nhớ nằm ở '+(v.late?'cuối':'đầu')+' chuỗi sáu lệnh.',pipe)
  case 486:return table('pred','So sánh hai dự đoán',['Nhịp','Mất'],
   'Nhánh thực tế '+(v.fall?'đi tiếp.':'nhảy tới I5.')+' Mỗi lần sai hủy hai lệnh.',pipe)
  case 487:return table('one','Dự đoán một bit và hai bit',['Lỗi','Phạt'],
   'Cả hai bộ đếm bắt đầu ở mức cao nhất. T là nhảy, N là đi thẳng. Mỗi lỗi mất 2 nhịp.',s=>[s.data.join(' '),s.miss,s.penalty])
  case 488:return table('width','Giới hạn phát lệnh',['Nhịp','IPC'],
   'Sáu lệnh cùng quan hệ phụ thuộc. Mỗi lệnh dùng một nhịp.',s=>[s.done+' lệnh',s.cycles,s.ipc],[1,2,3].map(i=>[i,i+' lệnh/nhịp']))
  case 491:return table('stride','Các mẫu truy cập bộ nhớ',['Trúng','Trượt'],
   'Tám lần đọc, cache trống bốn dòng 16 byte. Hàng dưới ghi các khối còn lại.',cached)
  case 37:return table('way','Giữ dung lượng, đổi số đường',['Trúng','Trượt'],
   'Cùng dãy địa chỉ và bốn dòng 4 byte. Hàng dưới ghi khối cuối cùng ở từng dòng.',cached)
  case 492:return table('fifo','So sánh LRU và FIFO',['Trúng','Trượt'],
   'Cùng ba dòng trống và cùng thứ tự đọc. Các khối cuối xếp theo vị trí vật lý.',cached)
  case 493:return table('policy','So sánh lưu lượng tới RAM',['Lần đọc','Lần ghi'],
   'Cùng dãy W0, W0, R16, W16, W0. Bỏ qua là ghi xuyên không cấp dòng khi ghi trượt. Chưa xả dòng bẩn cuối.',s=>[s.dirty.filter(Boolean).length+' dòng bẩn',s.reads,s.stores])
  case 500:return table('size','Tăng số mục TLB',['Trượt','ns'],
   'Dãy 1, 2, 1, 3, 1, 2. Trượt cần thêm hai lần đọc PTE.',s=>[s.accesses+' lượt nhớ',s.misses,s.time],[1,2,3,4].map(i=>[i,i+' mục']))
  case 504:return table('irq','So sánh thăm dò và ngắt',['CPU bận','Độ trễ'],
   'Thiết bị sẵn tại t = '+v.t+'. Đơn vị là nhịp. Độ trễ đo từ khi sẵn đến hết phục vụ.',s=>['Xong ở t = '+s.time,s.busy,s.delay])
  case 505:return table('cpu','CPU tự chép và DMA',['CPU bận','Số từ'],
   'Cùng khối '+v.size+' byte. Cột đầu là nhịp CPU bận, chưa bao gồm thời gian bus.',s=>[s.bytes+' byte',s.busy,s.words])
  case 507:return table('mode','Tận dụng các làn SIMD',['Lượt','Dùng %'],
   'Cùng '+v.n+' phần tử. Chỉ tính phép cộng, bỏ qua chi phí chuyển dữ liệu.',s=>[s.width+' làn',s.rounds,100*s.use])
  case 508:return table('plain','Hai cách tăng biến chung',['Kết quả','Lần thử'],
   'Giá trị ban đầu '+v.init+'. Mỗi lõi tăng một lần. Lần thử gồm cả ghi thành công và thất bại.',s=>[s.retries+' lần thử lại',s.value,s.attempts])
  case 510:return table('offset','Đặt gần hay cách một dòng?',['Lượt ghi','Hủy'],
   'Cùng '+v.r+' vòng, địa chỉ gốc căn đầu dòng 64 byte.',s=>['Dòng '+s.lines.join(' và '),s.cores[0]+s.cores[1],s.invalid],[[4,'Cách 4 B'],[64,'Cách 64 B']])
  case 512:return table('layout','Đổi bố trí, giữ nguyên tổng',['Trượt','Chu kỳ'],
   'Cộng từ 1 đến '+v.n+'. Mỗi lần trượt làm tăng 10 chu kỳ. Dùng các lần LW thật của máy mẫu.',
   s=>['Σ '+s.sum+' · '+s.count+' lệnh',s.misses,s.cycles])
 }
}
