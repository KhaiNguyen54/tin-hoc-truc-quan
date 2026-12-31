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
