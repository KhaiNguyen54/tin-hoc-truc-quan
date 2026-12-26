function cacheBoard(b,p,k,s){
 const {refs,writes,size,ways,displayBlocks,index,lines,dirty,target,hit,log}=s
 b.tip('Chạm địa chỉ để xem lần truy cập. Chạm một dòng để tìm lần nạp gần nhất.')
 const palette=i=>i>=k?steel:log[i]?mint:orange
 b.row(-1.92,refs.map((a,i)=>writes.length?(writes.includes(i)?'W':'R')+a:displayBlocks?'K'+a/size:a),index,i=>b.go(i+1),palette)
 for(const [j,block] of lines.entries()){
  const x=xx(j,lines.length),on=target===j,c=on?hit?mint:orange:block===null?slate:blue
  const action={name:'Dòng '+j,click:()=>{
   const f=frames.findLastIndex((f,n)=>n<=k&&f.state.target===j&&!f.state.hit)
   if(f<0)b.jump(0)
   else b.jump(f)
  }}
  const g=b.chip(x,.44,Math.min(3.5,10.7/lines.length-.3),'T'+Math.floor(j/ways)+' · D'+j,
   block===null?'Trống':'K'+block+(dirty[j]?' *':''),c,action,.49)
  if(block!==null)for(const i of range(4))b.box((i-1.5)*.29,.36,.74,.19,.28,.13,dirty[j]?orange:gold,g)
 }
 if(target>=0)b.wire([[xx(index,refs.length),-1.39],[xx(index,refs.length),-.77],[xx(target,lines.length),-.77],[xx(target,lines.length),-.24]],true,hit?mint:gold)
}
const cacheCode='khởi tạo cache trống|nếu trúng: dùng dòng có sẵn|nếu trượt: chọn dòng và nạp khối|nếu không cấp dòng: ghi thẳng RAM'
lab(491,'Tính cục bộ của dữ liệu','locality spatial temporal stride block cache line',
 'Tại sao duyệt các phần tử liên tiếp có thể cần ít lần nạp từ RAM hơn khi nhảy xa từng bước?',
 'Tính địa chỉ bằng chỉ số nhân bước nhảy.|Gom các byte cùng khối 16 byte.|Đếm lần dùng lại một khối còn trong cache.',
 cacheCode,
 'Địa chỉ i = i × stride. Khối = ⌊địa chỉ/16⌋\nTỉ lệ trúng = số lần trúng / số lần truy cập',
 'Cục bộ theo không gian nghĩa là gần đây đọc một địa chỉ thì có thể sắp đọc địa chỉ lân cận. Cục bộ theo thời gian là sớm dùng lại cùng dữ liệu. Một dòng cache được nạp theo khối để khai thác cả hai.|Mẫu đọc tám từ 4 byte, khởi đầu căn đầu dòng. Cache trực tiếp có bốn dòng, mỗi dòng 16 byte, chưa nạp trước. T là tập, D là dòng, K là khối. Chế độ lặp dùng lại hai địa chỉ 0 và 16.',
 'Bước 4 byte tạo địa chỉ 0, 4, 8, 12, 16, 20, 24, 28.|Bốn lần đầu cùng khối 0, bốn lần sau cùng khối 1. Mỗi nhóm trượt một lần.|Tổng 2 trượt, 6 trúng. Tỉ lệ trúng = 6/8 = 75%.',
 quiz('Một dòng 16 byte chứa tối đa mấy số nguyên 4 byte căn hàng?','2|4|16',1,'16/4 = 4 phần tử.'),
 [opt('stride','Bước','4 byte','16 byte','64 byte','Lặp')],['stride',1,'Giữ nguyên số lần đọc nhưng mỗi lần đi đúng một dòng. Tỉ lệ trúng còn bao nhiêu?'],
 ({stride})=>cacheRun(range(8).map(i=>stride===3?16*(i%2):i*[4,16,64][stride]),{size:16}),cacheBoard)

lab(37,'Ánh xạ bộ nhớ đệm','direct mapped cache set associative associativity cache conflict tag index offset',
 'Vì sao hai khối liên tục đẩy nhau ra dù cache còn chỗ? Giữ nguyên dung lượng và thay số đường mỗi tập.',
 'Chia địa chỉ cho 4 để tìm khối.|Lấy số khối chia dư cho số tập để chọn tập.|So nhãn trong tập. Khi đầy, thay khối lâu nhất chưa dùng.',
 'khối = địa chỉ div 4, tập = khối mod S|nếu trúng: cập nhật LRU|nếu trượt: nạp vào tập đã chọn',
 'S = số dòng / số đường\nTập = khối mod S. Nhãn = ⌊khối / S⌋. Độ lệch = địa chỉ mod 4.',
 'Cache dữ liệu 16 byte gồm bốn dòng 4 byte. Ánh xạ trực tiếp có bốn tập một đường. Liên kết hai đường có hai tập, mỗi tập hai dòng. Liên kết toàn phần đặt cả bốn dòng vào một tập.|Bit hợp lệ giúp phân biệt một dòng trống với khối có nhãn 0. Cùng chỉ số tập không đủ kết luận trúng, còn cần khớp nhãn. T, D và K trên mô hình lần lượt chỉ tập, dòng và khối. Chỉ thay dòng trong tập được chọn.',
 'Địa chỉ 0 và 16 cho khối số 0 và 4. Với S = 4, cả hai có chỉ số tập 0, nhãn lần lượt 0 và 1.|Dãy 0, 16 lặp bốn lần. Một đường làm mỗi lần đọc thay khối trước, trượt 8/8.|Hai đường giữ được cả hai khối trong tập 0. Chỉ trượt hai lần đầu rồi trúng 6/8 = 75%.',
 quiz('Cache trực tiếp bốn dòng, dòng 4 byte. Địa chỉ 16 vào tập nào?','Tập 0|Tập 1|Tập 3',0,'Khối 16 div 4 = 4 ánh xạ vào tập 4 mod 4 = 0.'),
 [opt('way','Tổ chức','Trực tiếp','Hai đường','Toàn phần'),opt('seq','Truy cập','Xung đột','Tuần tự','Hỗn hợp')],['way',1,'Giữ dãy 0, 16 và đổi sang hai đường. Khi nào có lần trúng đầu tiên?'],
 ({way,seq})=>cacheRun([[0,16,0,16,0,16,0,16],[0,1,2,3,4,5,6,7],[0,4,16,0,8,16,4,8]][seq],{ways:2**way}),cacheBoard)

lab(492,'Thay dòng theo LRU và FIFO','cache replacement eviction LRU FIFO reuse associative',
 'Hai bộ nhớ cùng ba dòng, cùng một dãy đọc. Vì sao sau một lần trúng, chúng có thể loại hai khối khác nhau?',
 'Chọn dòng trống trước khi phải thay.|Với LRU, cập nhật mốc dùng ở mọi lần trúng.|Với FIFO, chỉ ghi mốc khi nạp mới.',
 cacheCode,
 'LRU chọn argmin(lần dùng gần nhất)\nFIFO chọn argmin(lần nạp). Trượt = N − trúng.',
 'Mẫu có một tập liên kết toàn phần với ba đường. Các ô K trên hàng trên mang số khối, địa chỉ byte bằng 4 lần số khối. Khi trúng, dữ liệu vẫn được dùng nhưng thứ tự vào hàng FIFO không đổi.|LRU khai thác cục bộ thời gian và cần theo dõi thứ tự sử dụng. FIFO rẻ hơn trong một số cách thực hiện. Không có chính sách nào luôn thắng trên mọi dãy.',
 'Nạp K0, K1, K2 vào ba dòng trống rồi đọc lại K0. Ba lượt trượt và một lượt trúng.|K3 đến. LRU loại K1 vì K0 vừa được dùng. FIFO loại K0 vì nó vào đầu tiên.|Lần cuối đọc K0. LRU trúng, tổng 4 trượt. FIFO trượt, tổng 5 trượt.',
 quiz('Với K0, K1, K2, K0, K3, FIFO loại gì ở lượt cuối?','K1|K2|K0',2,'Lần đọc lại K0 không đổi thời điểm nạp ban đầu.'),
 [opt('fifo','Thay dòng','LRU','FIFO'),opt('seq','Dãy','Dùng lại','Đảo đuôi')],['fifo',1,'Theo dõi cùng K0 sau khi nạp K3. Vì sao số lần trượt thay đổi?'],
 ({fifo,seq})=>cacheRun([0,1,2,0,3,seq?1:0].map(x=>4*x),{ways:3,count:3,fifo:!!fifo,displayBlocks:true}),cacheBoard)

lab(493,'Ghi xuyên và ghi trả','write through write back write allocate no allocate dirty bit cache',
 'Ghi hai lần cùng một địa chỉ. RAM phải nhận dữ liệu hai lần hay chỉ khi khối bị đẩy ra?',
 'W là ghi, R là đọc. Kiểm tra khối đã có trong cache.|Ghi xuyên cập nhật RAM ngay. Ghi trả đánh dấu bẩn.|Khi thay khối bẩn, ghi về RAM trước khi nạp khối mới.',
 cacheCode,
 'Ghi xuyên ⇒ số lần ghi RAM = số lệnh ghi\nGhi trả ⇒ số lần ghi RAM = số lần đẩy khối bẩn, chưa tính xả cuối.',
 'Mẫu dùng bốn dòng trực tiếp 4 byte, truy cập cả từ, cache trống. Chế độ cấp dòng luôn đọc khối khi trượt rồi mới thao tác. Chế độ bỏ qua chỉ áp dụng cho ghi xuyên khi ghi trượt. Dấu * chỉ dòng bẩn còn khác RAM.|Ghi trả có thể gộp nhiều lần ghi cùng dòng, nhưng cần bit bẩn và có thể phải ghi cả khối khi thay. Mô hình đếm lượt đọc và ghi RAM tách biệt, không xả cưỡng bức các dòng còn bẩn ở cuối.',
 'Trong W0, W0, R16, W16, W0, hai lượt đầu chỉ nạp K0 một lần rồi đánh dấu bẩn.|R16 loại K0 bẩn, ghi RAM lần thứ nhất rồi nạp K4. W16 làm bẩn K4.|W0 loại K4 bẩn, ghi RAM lần thứ hai. K0 cuối vẫn bẩn. Ghi xuyên sẽ ghi RAM ở cả 4 lệnh W.',
 quiz('Đang ghi trả, thay một dòng sạch cần ghi ngược RAM mấy lần?','0|1|2',0,'Dòng sạch đã khớp bản ở bộ nhớ phía dưới.'),
 [opt('policy','Khi ghi','Ghi trả','Ghi xuyên','Bỏ qua')],['policy',1,'Giữ cùng dãy lệnh, so số lần ghi RAM khi đổi sang ghi xuyên.'],
 ({policy})=>cacheRun([0,0,16,16,0],{writes:[0,1,3,4],thru:policy>0,skip:policy===2}),cacheBoard)

lab(494,'Thời gian truy cập trung bình','AMAT local global miss rate L1 L2 penalty cache hierarchy',
 'Trượt L1 chưa chắc phải xuống RAM. Làm sao tính chi phí khi chỉ một phần nhỏ yêu cầu tiếp tục trượt L2?',
 'Đổi tỉ lệ trượt ở mỗi cấp thành xác suất.|Tính thời gian bổ sung khi đã trượt L1.|Nhân với tỉ lệ trượt L1 rồi cộng thời gian tra L1.',
 'p = m1 / 100, q = m2 / 100|phạt L1 = t2 + q × RAM|AMAT = t1 + p × phạt L1|tỉ lệ tới RAM = p × q',
 'AMAT = t₁ + m₁(t₂ + m₂ × t_RAM)\nm₂ là tỉ lệ trượt trong số yêu cầu tới L2.',
 'Tra L1 mất 1 ns cho mọi lần đọc. Khi trượt cần thêm 5 ns để tra L2. Chỉ khi trượt cả hai mới thêm 60 ns xuống RAM. Mẫu bỏ qua chồng lấp truy cập, tranh chấp và ghi trả.|Tỉ lệ trượt cục bộ của L2 có mẫu số là số yêu cầu đến L2. Tỉ lệ trượt toàn cục có mẫu số là mọi truy cập ban đầu. Nhầm lẫn hai tỉ lệ sẽ đếm sai phần chi phí RAM.',
 'L1 trượt 10%, L2 trượt 20% trong các lần tra L2. Trong 100 lần đọc, 10 lần tới L2 và 2 lần tới RAM.|Khi đã trượt L1, mất thêm trung bình 5 + 0,2 × 60 = 17 ns.|AMAT = 1 + 0,1 × 17 = 2,7 ns. Kiểm tra (100 + 50 + 120)/100 cũng bằng 2,7.',
 quiz('L1 trượt 10%, L2 trượt cục bộ 20%. Bao nhiêu phần trăm tới RAM?','30%|2%|20%',1,'Tính 0,1 × 0,2 = 0,02, tức 2%.'),
 [num('m1','L1 trượt %',10,0,100,5),num('m2','L2 trượt %',20,0,100,5)],['m2',0,'Cho L2 luôn trúng. Phần chi phí tra L2 còn hay mất?'],
 ({m1,m2})=>{
  const penalty=5+.6*m2,amat=1+m1*penalty/100,global=m1*m2/100
  return walk({amat,global,penalty},['Xác suất trượt L1 là '+fmt(m1/100)+', L2 cục bộ là '+fmt(m2/100)+'.','Phạt L1 = 5 + '+fmt(m2/100)+' × 60 = '+fmt(penalty)+' ns.','Thời gian trung bình 1 + '+fmt(m1/100)+' × '+fmt(penalty)+' = '+fmt(amat)+' ns.',fmt(global)+'% yêu cầu đi tới RAM.'],()=>['RAM '+fmt(global)+'%','AMAT '+fmt(amat)+' ns'])
 },
 (b,{m1},k,{global,amat})=>{
  b.tip('Chạm L2 để tăng tỉ lệ trượt cục bộ. Chiều cao cột biểu diễn số yêu cầu tới mỗi cấp.')
  for(const [i,t] of [100,m1,global].entries()){
   const x=xx(i,3),h=.28+t*.015
   const g=b.group(x,0,-1.4,i===1?b.flip('m2'):b.go(i))
   b.box(0,h/2,0,2.72,h,1.9,k===i?gold:colors[i],g)
   b.label(0,h+.24,0,['L1','L2','RAM'][i]+' '+fmt(t)+'%',.47,cream,g,3.1)
  }
  b.tile(0,.8,6.3,'AMAT '+fmt(amat)+' ns',gold,b.go(3),.45)
 })

lab(519,'Ba nguyên nhân trượt cache','3C compulsory cold capacity conflict miss fully associative LRU',
 'Khi một yêu cầu trượt, đó là lần đầu gặp khối, thiếu chỗ thật sự hay do nhiều khối tranh cùng một tập?',
 'Lưu danh sách khối đã gặp.|Chạy song song một cache toàn phần LRU có cùng dung lượng.|Nếu trượt lại, xem cache đối chứng có trúng không.',
 'chạy hai cache rỗng cùng số dòng|nếu trúng: ghi nhận trúng|nếu mới gặp: trượt bắt buộc|nếu toàn phần trúng: xung đột|còn lại: dung lượng',
 'Trượt = bắt buộc + xung đột + dung lượng\nMẫu đối chứng là cache toàn phần LRU cùng số dòng và cỡ dòng.',
 'Mô hình 3C phân loại mỗi lần trượt của cache đang xét. Lần đầu đọc một khối là trượt bắt buộc khi cache ban đầu rỗng và không nạp trước. Nếu đã từng đọc, so với một cache toàn phần có cùng dung lượng chạy trên cùng lịch sử.|Nếu cache toàn phần LRU vẫn giữ khối thì giới hạn vị trí gây xung đột. Nếu cả hai cùng trượt thì xếp vào dung lượng theo chuẩn đối chứng này. Hai cache phải cùng xử lý mọi truy cập, kể cả khi cache chính trúng.',
 'Cache trực tiếp bốn dòng, dãy khối 0, 4, 0, 1, 2, 3, 4, 0. Năm khối khác nhau gây năm trượt bắt buộc.|Lần đọc thứ ba cần K0, đã bị K4 đẩy ra khỏi dòng 0 nhưng còn trong cache toàn phần. Đây là một trượt xung đột.|Hai lần cuối, cả cache chính và toàn phần đều trượt các khối đã gặp. Tổng 5 + 1 + 2 = 8 trượt.',
 quiz('Khối đã gặp, cache trực tiếp trượt nhưng cache toàn phần LRU cùng cỡ trúng. Đây là loại nào?','Bắt buộc|Xung đột|Dung lượng',1,'Bỏ ràng buộc vị trí giúp giữ khối mà không cần tăng số dòng.'),
 [opt('seq','Dãy','Ba loại','Cùng tập','Vừa chỗ'),opt('way','Số đường','Một','Hai','Bốn')],['way',2,'Chạy cả hai cache theo liên kết toàn phần. Số lần trượt xung đột còn bao nhiêu?'],
 ({seq,way})=>{
  const blocks=[[0,4,0,1,2,3,4,0],[0,4,0,4,0,4],[0,1,2,3,0,1,2,3]][seq],refs=blocks.map(v=>v*4)
  const primary=cacheRun(refs,{ways:2**way}),reference=cacheRun(refs,{ways:4}),seen=new Set()
  const counts=[0,0,0,0]
  return primary.map(({state:a},k)=>{
   const b=reference[k].state
   const type=!k?-1:a.hit?0:!seen.has(a.block)?1:b.hit?2:3
   if(k){counts[type]++;seen.add(a.block)}
   const msg=k?'K'+a.block+'. '+['Cache chính trúng.','Lần đầu đọc, trượt bắt buộc.','Cache toàn phần trúng, trượt do xung đột.','Cả hai cùng trượt khối cũ, trượt dung lượng.'][type]:'Hai cache bắt đầu với cùng bốn dòng trống.'
   return frame(type+1,msg,{a,b,blocks,type,counts:[...counts]},'Mới '+counts[1],'Xung đột '+counts[2],'Dung lượng '+counts[3])
  })
 },
 (b,p,k,{a,b:ref,blocks})=>{
  b.tip('Chạm K để xem lần đọc. Hàng trên là cache chính, dưới là toàn phần LRU.')
  b.row(-2.19,blocks.map(i=>'K'+i),k-1)
  for(const [r,s] of [a,ref].entries()){
   const z=r*1.29-.66
   b.label(-4.5,.45,z,r?'LRU':'Chính',.4,cream)
   for(const [j,v] of s.lines.entries())b.tile(-2.6+2.26*j,z,2.12,v===null?'—':'K'+v,j===s.target?s.hit?mint:orange:steel,b.flip('way'),.35,.93)
  }
 })
