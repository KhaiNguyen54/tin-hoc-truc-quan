function ioBoard(b,p,k,{nodes,active,path,events,cursor}){
 b.tip('Chạm một sự kiện bên dưới để xem bên nào đang giữ dữ liệu.')
 rack(b,nodes,active,nodes.map(([name],j)=>({name:'Tìm '+name,click:()=>{
  const i=frames.findIndex(f=>f.state.active===j)
  // A CPU copy has no completion interrupt. RAM is full at the last transfer.
  b.jump(i>=0?i:frames.length-1)
 }})))
 if(path!==undefined)b.pulse(path,-.73,'',gold,.43)
 b.row(.63,events,cursor,i=>b.go(i+1),i=>i<cursor?mint:steel)
}
lab(503,'Vào ra ánh xạ bộ nhớ','MMIO memory mapped IO polling device status data register',
 'Đọc một địa chỉ có thể lấy dữ liệu từ thiết bị thay vì RAM. Vì sao CPU cần kiểm tra cờ sẵn sàng trước?',
 'Đọc thanh ghi trạng thái qua địa chỉ đã quy ước.|Tách bit 0 bằng mặt nạ 1, chờ nếu còn bằng 0.|Đọc thanh ghi dữ liệu. Thiết bị mẫu tự xóa cờ.',
 'lặp: lw t0, 0(t1)|andi t0, t0, 1|beq t0, zero, lặp|lw a0, 4(t1)',
 'STATUS = base, DATA = base + 4\nready = STATUS ∧ 1. Với n lượt thăm dò, số lệnh = 3n + 1.',
 'Trong MMIO, mạch giải mã địa chỉ chọn thiết bị thay cho RAM ở một vùng dành riêng. Mẫu đặt base = 0xF000. Tín hiệu sẵn sàng ở bit thấp của STATUS. Các bit khác có thể bật dù chưa có dữ liệu.|Đọc DATA ở thiết bị này lấy một byte giá trị và xóa cờ. Quy tắc đó do thiết bị quy định. Truy cập MMIO thực tế cần đúng bề rộng, thứ tự vào ra và thuộc tính vùng nhớ. Không suy ra mọi thiết bị đều xóa cờ khi đọc.',
 'Lượt 1 và 2, STATUS = 0x04. Vì 4 AND 1 = 0, CPU vẫn chờ.|Lượt 3, STATUS = 0x05. 5 AND 1 = 1, nạp DATA tại 0xF004 được 65.|Có 3 × 3 + 1 = 10 lệnh. Cờ trở về 0 sau lần đọc, a0 giữ 65.',
 quiz('STATUS = 0x04, cờ ready ở bit 0. CPU làm gì?','Đọc DATA|Tiếp tục đợi|Ghi RAM',1,'0x04 có bit 0 bằng 0 dù toàn thanh ghi khác 0.'),
 [num('ready','Lượt sẵn',3,1,7),num('data','Dữ liệu',65,0,255)],['ready',1,'Thiết bị sẵn sàng từ lần đầu. Đếm số lệnh của đường ngắn nhất.'],
 ({ready,data})=>{
  const events=range(ready).map(j=>'R'+(j+1)).concat('Đọc')
  return range(ready+2).map(k=>{
   const done=k>ready,flag=+(k===ready),n=Math.min(k,ready)*3+Number(done)
   return frame(!k?0:done?3:flag?1:2,!k?'t1 = 0xF000 trỏ tới STATUS. DATA ở 0xF004.':done?'Nạp '+data+' từ DATA. Thiết bị xóa bit ready.':'Lượt '+k+'. '+hex(4+flag)+' AND 1 = '+flag+(flag?', thoát vòng.':', quay lại.'),
    {events,active:done?0:k?1:2,cursor:k-1,n,flag,value:done?data:0,nodes:[['a0',done?data:'—'],['STATUS',hex(4+flag)],['DATA',flag?data:'—']],path:done?-1.8:1.8},
    'Ready '+flag,'Số lệnh '+n,'a0 '+(done?data:'—'))
  })
 },ioBoard)

lab(504,'Thăm dò hay dùng ngắt?','polling interrupt ISR utilization latency overhead',
 'Thiết bị báo kết quả sau vài nhịp. Đọc cờ liên tục và chờ ngắt khác nhau thế nào về độ trễ và thời gian CPU bận?',
 'Cố định thời điểm thiết bị sẵn sàng.|Thăm dò mỗi hai nhịp hoặc nhận ngắt ngay khi xong.|Đếm riêng chi phí CPU và lúc hoàn tất xử lý.',
 'sẵn sàng ở nhịp t|thăm dò ở 2, 4, 6… hoặc chờ ngắt|khi nhận biết: phục vụ thiết bị|độ trễ = kết thúc − t',
 'Thăm dò ở đầu mỗi nhịp chẵn. Mỗi lần kiểm mất 1 nhịp.\nN = ⌈t/2⌉. Xong lúc 2N + 1 + 2. Ngắt xong lúc t + 2 + 2.',
 'Mốc thời gian là ranh giới chu kỳ. Thăm dò tốn một nhịp cho mỗi lần đọc trạng thái. Sau khi thấy sẵn sàng, cần thêm hai nhịp xử lý. Ngắt có chi phí vào trình phục vụ hai nhịp và cũng cần hai nhịp xử lý.|Máy có thể làm việc khác ở các khoảng không dành cho vào ra. Tác vụ hoàn tất rất nhanh có thể hợp với thăm dò. Mẫu không có ngắt lồng, không có độ trễ che ngắt và coi tín hiệu tới đúng trước lần kiểm cùng mốc.',
 'Thiết bị sẵn ở t = 7. Thăm dò tại 2, 4, 6, 8. Hoàn tất lần kiểm cuối ở 9.|Xử lý thêm 2, xong lúc 11. CPU bận 4 + 2 = 6 nhịp, độ trễ từ sẵn sàng là 4.|Dùng ngắt, vào phục vụ từ 7 tới 9 rồi xử lý tới 11. CPU chỉ bận 4 nhịp, độ trễ vẫn bằng 4.',
 quiz('Thiết bị sẵn lúc 7, kiểm mỗi 2 nhịp từ t = 2. Lần kiểm nào thấy dữ liệu?','6|7|8',2,'8 là mốc chẵn đầu tiên không nhỏ hơn 7.'),
 [num('t','Sẵn lúc',7,1,12),opt('irq','Chế độ','Thăm dò','Ngắt')],['irq',1,'Giữ t = 7. Xem khi nào hai phương án cùng kết thúc nhưng khác số nhịp CPU bận.'],
 ({t,irq})=>{
  const n=Math.ceil(t/2),checks=irq?[t]:range(n).map(j=>2*(j+1)),seen=irq?t+2:2*n+1,end=seen+2
  const events=checks.map(v=>irq?'IRQ':v).concat('Xử lý')
  return range(checks.length+2).map(k=>{
   const done=k>checks.length,time=!k?0:done?end:checks[k-1]+(irq?2:1)
   const busy=!k?0:(irq?2:Math.min(k,n))+(done?2:0)
   return frame(!k?0:done?3:k===checks.length?2:1,!k?'Dữ liệu sẽ sẵn sàng ở mốc '+t+'.':done?'Xong ở '+end+'. CPU bận '+busy+' nhịp, độ trễ '+(end-t)+'.':irq?'Nhận ngắt ở '+t+'. Vào trình phục vụ mất 2 nhịp.':'Kiểm lúc '+checks[k-1]+(k===n?' thấy dữ liệu.':' chưa thấy dữ liệu.'),
    {events,cursor:k-1,time,busy,delay:done?end-t:0,active:done?0:k?1:2,nodes:[['CPU',busy+' nhịp'],[irq?'Ngắt':'Thăm dò',k?time:'—'],['Thiết bị',time>=t?'Sẵn':'Chờ']]},
    't '+time,'CPU '+busy,'Trễ '+(done?end-t:'—'))
  })
 },ioBoard)

lab(505,'Truyền khối bằng DMA','direct memory access bus master burst CPU interrupt overhead',
 'Chuyển cả khối dữ liệu từ thiết bị vào RAM. CPU có phải tự sao chép từng từ khi dùng DMA không?',
 'Chia số byte cần chuyển thành các từ 4 byte.|So sánh CPU tự sao chép với CPU lập trình DMA.|Đếm từ đã tới RAM và chi phí CPU riêng biệt.',
 'N = số byte / 4|nếu DMA: cấu hình 12 nhịp|truyền từng từ 4 byte|nếu DMA: xử lý ngắt 8 nhịp',
 'CPU tự chép = 3N nhịp CPU\nDMA = 12 + 8 = 20 nhịp CPU. DMA tiết kiệm khi N ≥ 7.',
 'CPU thiết lập địa chỉ đích, chiều truyền và độ dài. Bộ điều khiển DMA làm chủ đường truyền để chuyển dữ liệu, sau đó báo hoàn tất. Mô hình dùng khối là bội số của 4 byte, gom bốn từ một bước hiển thị.|Đếm thời gian CPU phục vụ, tách khỏi thời gian bus chuyển dữ liệu. Ngay cả với DMA, bus và bộ nhớ vẫn bận. Hệ thống thực có thể cần đồng bộ cache và kiểm tra trạng thái hoàn thành trước khi đọc kết quả.',
 'Khối 64 byte gồm 64/4 = 16 từ. Sao chép trực tiếp tốn 16 × 3 = 48 nhịp CPU.|DMA cần 12 nhịp lập trình và 8 nhịp ngắt, tổng 20.|Tiết kiệm 48 − 20 = 28 nhịp CPU. Chưa thể suy ra chính xác thời gian truyền chỉ từ hai số này.',
 quiz('Với 64 byte, dùng DMA tốn bao nhiêu nhịp CPU theo mẫu?','20|48|16',0,'Chi phí cố định là 12 + 8 = 20, còn 16 từ do DMA chuyển.'),
 [num('size','Số byte',64,4,128,4),opt('cpu','Cách chép','DMA','CPU')],['size',16,'Thử khối bốn từ. Khi nào chi phí thiết lập DMA lớn hơn tự chép?'],
 ({size,cpu})=>{
  const n=size/4,batches=Math.ceil(n/4),events=range(batches).map(j=>'B'+(j+1)).concat(cpu?[]:['IRQ'])
  return range(events.length+1).map(k=>{
   const words=Math.min(n,4*k),irq=k>batches,busy=cpu?3*words:12+(irq?8:0)
   return frame(!k?cpu?0:1:irq?3:2,!k?cpu?'CPU chuẩn bị sao chép '+n+' từ.':'CPU cấu hình bộ điều khiển DMA trong 12 nhịp.':irq?'Ngắt báo xong, CPU phục vụ 8 nhịp.':(cpu?'CPU':'DMA')+' đã chép '+words+' từ, tương ứng '+4*words+' byte.',
    {events,cursor:k-1,words,busy,bytes:4*words,active:!k?0:irq?2:1,path:!k?-1.72:1.72,nodes:[['Còn lại',size-4*words+' B'],[cpu?'CPU':'DMA',words+' từ'],['RAM',4*words+' B']]},
    'RAM '+4*words+' B','CPU '+busy+' nhịp')
  })
 },ioBoard)

lab(506,'Băng thông và truyền theo cụm','bandwidth throughput bus burst DDR overhead latency transfer',
 'Một bus truyền 8 byte mỗi nhịp. Vì sao chép khối 64 byte thường chậm hơn phép chia cho băng thông đỉnh?',
 'Tính số lượt dữ liệu và số cụm phải khởi động.|Mỗi cụm cộng hai nhịp chuẩn bị.|Chia lượng dữ liệu hữu ích cho thời gian thực.',
 'lượt = ceil(B / 8)|cụm = ceil(lượt / L)|nhịp = lượt + 2 × cụm|BW = B / (nhịp × 5 ns)',
 'Bus 200 MHz, 8 byte/nhịp ⇒ đỉnh 1,6 GB/s\nBW hữu ích = B/(5 × số nhịp) GB/s, 1 B/ns = 1 GB/s.',
 'Băng thông đỉnh giả định bus vận chuyển dữ liệu ở mọi nhịp. Mỗi cụm cần phát địa chỉ, lệnh hoặc nhận quyền bus trước dữ liệu. Cụm dài có thể chia chi phí khởi động cho nhiều lượt hơn.|Các lượt cuối có thể không dùng đủ 8 byte nhưng vẫn chiếm trọn chu kỳ. Bài dùng GB thập phân, một lượt truyền mỗi chu kỳ. Thiết bị truyền ở cả hai cạnh đồng hồ phải tính theo tốc độ truyền hiệu dụng.',
 'Khối 64 byte cần 8 lượt. Cụm 4 lượt nên chia thành 2 cụm.|Hai lần khởi động mất 4 nhịp. Tổng 8 + 4 = 12 nhịp, tương đương 60 ns.|Băng thông hữu ích 64/60 ≈ 1,067 GB/s. Hiệu suất so với đỉnh là 66,67%.',
 quiz('Cụm 4 lượt có 2 nhịp chuẩn bị, mọi lượt dùng đủ bus. Hiệu suất là bao nhiêu?','50%|66,67%|100%',1,'Tỉ lệ truyền dữ liệu bằng 4/(4 + 2).'),
 [num('bytes','Byte',64,1,128),opt('mode','Cụm','4 lượt','1 lượt','8 lượt')],['mode',1,'Tách từng lượt thành một cụm. Bao nhiêu nhịp bị dùng để chuẩn bị?'],
 ({bytes,mode})=>{
  const n=Math.ceil(bytes/8),length=[4,1,8][mode],batches=Math.ceil(n/length),cycles=n+2*batches,bw=bytes/(5*cycles)
  return walk({n,length,batches,cycles,bw},['Cần ⌈'+bytes+'/8⌉ = '+n+' lượt dữ liệu.','Cụm tối đa '+length+' lượt, cần '+batches+' cụm.',n+' + 2 × '+batches+' = '+cycles+' nhịp, hết '+cycles*5+' ns.',bytes+' / '+cycles*5+' = '+fmt(bw)+' GB/s hữu ích.'],()=>['Lượt '+n,'Cụm '+batches,fmt(bw)+' GB/s'])
 },
 (b,p,k,{n,length,cycles,bw})=>{
  b.tip('Chạm dãy nhịp để đổi độ dài cụm. Cam là chuẩn bị, xanh là truyền.')
  let t=0
  for(let j=0;j<n;j++){
   const part=i=>{
    const x=xx(t++,cycles)
    b.box(x,.38,-1.59,10.3/cycles,.76,i?1.94:1.31,i?mint:orange,b.group(0,0,0,b.flip('mode')))
   }
   if(j%length===0){part(0);part(0)}
   part(1)
  }
  b.tile(-2.72,.63,4.48,cycles+' nhịp',blue,b.go(2))
  b.tile(2.72,.63,4.48,fmt(bw)+' GB/s',gold,b.go(3))
 })
