lab(528,'Mô tả tệp mở sau fork','Unix file descriptor open file description fork dup lseek read offset',
 'Cha và con có bảng mô tả tệp riêng. Nếu cùng đọc một tệp, tại sao con đôi lúc bắt đầu ở giữa tệp?',
 'Phân biệt số fd với mô tả mở trong nhân.|Theo con trỏ vị trí của mỗi lần mở.|Đọc theo thứ tự cha, con rồi cha.',
 'cha: open, fork|cha: read(n)|con: read(2)|cha: read(1)',
 'k = min(n, kích thước − vị trí)\nvị trí mới = vị trí cũ + k',
 'fd là chỉ số cục bộ trong bảng của tiến trình. Sau fork, hai fd thừa kế có thể cùng tham chiếu một mô tả mở trong nhân. Vị trí đọc thuộc mô tả đó. Hai lần open độc lập tạo hai vị trí dù cùng trỏ tới một inode.|Giả sử tệp thường chứa tám byte A…H, không dùng bộ đệm thư viện, ba lần read chạy lần lượt và không có lỗi. Ở cuối tệp, read có thể trả 0 byte.',
 'Cha đọc 3 byte ABC. Vị trí chung thành 3.|Con đọc 2 byte DE tại vị trí 3. Vị trí mới là 5.|Cha đọc tiếp F và vị trí thành 6. Nếu con mở riêng, con đọc AB, cha đọc tiếp D.',
 quiz('Hai fd chung mô tả mở có dùng chung vị trí đọc không?','Không|Có|Chỉ khi số fd khác nhau',1,'Vị trí nằm ở mô tả mở mà cả hai cùng tham chiếu.'),
 [num('n','Cha đọc',3,1,8),opt('own','Con','Thừa kế','Mở riêng')],['own',1,'Để con mở tệp riêng. So ký tự mà cha đọc ở lần cuối.'],
 ({n,own})=>{
  const file='ABCDEFGH',offset=[0,0]
  return [0,n,2,1].map((size,k)=>{
   const child=k===2,slot=child&&own?1:0,start=offset[slot],part=file.slice(start,start+size)
   offset[slot]+=part.length
   const a=offset[0],b=offset[own]
   return frame(k,k?(child?'Con':'Cha')+' đọc tại '+start+', nhận '+(part||'0 byte vì đã hết tệp')+'.':own?'Hai mô tả mở, mỗi vị trí bằng 0.':'Cha và con cùng trỏ vào một mô tả mở.',
    {a,b,start,part,child},'Cha '+a,'Con '+b,'Nhận '+part.length+' B')
  })
 },
 (b,{own},k,s)=>{
  b.tip('Chạm một byte để chọn độ dài lần đọc đầu. Chạm mô tả giữa để đổi cách mở.')
  b.row(-1.84,[...'ABCDEFGH'],-1,i=>stepPick(b,'n',i+1,'Đọc '+(i+1)+' byte'),i=>i>=s.start&&i<s.start+s.part.length?gold:steel)
  meters(b,[['Cha',s.a,blue,b.go(1)],['Mô tả mở',own?'2 riêng':'1 chung',mint,b.flip('own')],['Con',s.b,purple,b.go(2)]])
  if(k&&s.part)b.pulse(xx(s.start,8),-.74,'',gold,.25)
 })

lab(529,'Tín hiệu bị chặn và hàng chờ','Linux Unix signal mask pending standard real time sigprocmask coalescing',
 'Một tiến trình chặn tạm một loại tín hiệu. Khi bỏ chặn, gửi bốn lần có luôn dẫn tới bốn lần xử lý?',
 'Chặn một số hiệu tín hiệu.|Gửi nhiều lần cùng số hiệu khi còn bị chặn.|Mở chặn rồi xử lý từng tín hiệu đang chờ.',
 'block(sig)|repeat n: send(sig)|unblock(sig)|while pending: handle()',
 'Chờ sau n lần gửi cùng loại trên Linux\nThường = min(n, 1). Thời gian thực = n nếu đủ chỗ.',
 'Mặt nạ tín hiệu làm trì hoãn chuyển giao một tín hiệu có thể chặn. Trên Linux, nhiều lần gửi cùng tín hiệu thường trong lúc đã chờ sẽ gộp thành một. Tín hiệu thời gian thực hỗ trợ xếp nhiều bản vào hàng.|Mô hình dùng một luồng và trình xử lý đã cài đặt. Mọi lần gửi đều thành công, đủ bộ nhớ cho hàng thời gian thực. Mỗi lần xử lý kết thúc trước lần tiếp theo. Không suy ra số sự kiện gốc chỉ từ số lần nhận tín hiệu thường.',
 'Khởi đầu chặn tín hiệu và hàng rỗng. Gửi bốn lần cùng số hiệu.|Với tín hiệu thường, lần đầu đặt bit chờ 1, ba lần sau vẫn là 1.|Bỏ chặn xử lý một lần. Với tín hiệu thời gian thực có đủ chỗ thì xử lý bốn lần.',
 quiz('Gửi 4 lần cùng tín hiệu thường trên Linux khi đã chặn. Có bao nhiêu bản chờ?','1|3|4',0,'Trạng thái chờ của một số hiệu thường được gộp.'),
 [num('n','Gửi',4,1,6),opt('rt','Loại','Thường','Thời gian thực')],['rt',1,'Đếm số ô chờ ngay trước khi mở chặn.'],
 ({n,rt})=>{
  let wait=0,done=0,sent=0
  const out=[]
  function add(line,msg){out.push(frame(line,msg,{wait,done,sent,line},'Gửi '+sent,'Chờ '+wait,'Xử lý '+done))}
  add(0,'Bật mặt nạ chặn. Chưa có tín hiệu chờ.')
  while(sent<n){
   sent++
   wait=rt?wait+1:1
   add(1,'Gửi lần '+sent+'. '+(!rt&&sent>1?'Gộp vào tín hiệu đang chờ.':'Thêm một bản chờ.'))
  }
  add(2,'Bỏ chặn. Có '+wait+' tín hiệu cần xử lý.')
  while(wait){wait--;done++;add(3,'Xử lý lần '+done+'. Còn '+wait+' bản chờ.')}
  return out
 },
 (b,{n,rt},k,s)=>{
  b.tip('Chạm lần gửi để tua. Chạm hàng chờ để đổi loại tín hiệu.')
  b.row(-1.81,range(n).map(i=>'S'+(i+1)),s.line===1?s.sent-1:-1,i=>b.go(i+1),i=>i<s.sent?mint:steel)
  for(const i of range(n)){
   const x=xx(i,n)
   if(i<s.sent)b.wire([[x,-1.25],[xx(rt?i:0,n),-.15]],true)
   b.tile(x,.6,10.4/n-.09,i<s.wait?'Chờ':'·',i<s.wait?gold:steel,b.flip('rt'))
  }
 })

lab(530,'Futex và cửa sổ đánh thức','futex compare and block lost wakeup EAGAIN userspace Linux mutex',
 'B vừa thấy khóa bận thì A nhả khóa. Nếu lời đánh thức đã đi qua, làm sao B tránh ngủ mãi?',
 'B thử lấy khóa và đọc thấy trạng thái bận.|A nhả trước hoặc sau khi B vào hàng chờ.|Nhân so lại giá trị trước khi cho B ngủ.',
 'B: thử lấy khóa|A: mở và đánh thức một luồng|B: futex_wait(word, 1)|B: thử lấy lại khóa',
 'WAIT ngủ chỉ khi word = expected lúc kiểm tra nguyên tử\nSố luồng được WAKE = min(số đang đợi, 1)',
 'Futex trên Linux cho phép xử lý đường đi không tranh chấp ở không gian người dùng. Ở đây 1 là bận, 0 là rảnh. FUTEX_WAIT kiểm tra giá trị kỳ vọng và đưa vào chờ nguyên tử đối với các thao tác liên quan trên cùng từ.|Nếu giá trị đã đổi, WAIT có thể trả EAGAIN. Kể cả được đánh thức, B vẫn phải thử lấy khóa lại. Mô hình bỏ qua ngắt và đánh thức giả. Trường hợp ngủ mù là phản ví dụ về giao thức sai.',
 'A giữ khóa, B đọc 1 rồi bị tạm dừng. A ghi 0, WAKE trả 0 vì hàng rỗng.|Khi B định ngủ, nhân thấy 0 khác 1 nên không cho ngủ. B thử lại và chiếm được khóa.|Nếu chỉ ngủ mà không so lại, B vào hàng sau lời đánh thức cuối. Khóa rảnh nhưng B vẫn bị kẹt.',
 quiz('WAIT kỳ vọng 1 nhưng nhân đọc thấy 0. B nên làm gì?','Ngủ luôn|Tự nhận đã giữ khóa|Thử lấy lại khóa',2,'EAGAIN báo giá trị không khớp. B chưa tự động sở hữu khóa.'),
 [opt('late','A nhả','Trước WAIT','Sau WAIT'),opt('blind','Cơ chế','So lại','Ngủ mù')],['blind',1,'Chọn ngủ mù và cho A nhả trước WAIT. Xác định chính xác lúc B bị kẹt.'],
 ({late,blind})=>{
  const out=[]
  let word=1,sleep=false,woken=0,owner='A'
  const emit=(line,msg)=>out.push(frame(line,msg,{word,sleep,woken,owner,line},'Khóa '+word,'Đang chờ '+Number(sleep),'Đã gọi dậy '+woken))
  emit(0,'A giữ khóa. B thử lấy, đọc thấy 1 và chưa thành công.')
  function release(){
   word=0;owner='—';woken=+sleep;sleep=false
   emit(1,'A ghi 0. WAKE '+(woken?'đưa B về sẵn sàng.':'không thấy ai chờ.'))
  }
  if(!late)release()
  sleep=!!(blind||word)
  emit(2,sleep?(blind?'Không so lại. B vào hàng ngủ.':'Giá trị vẫn là 1. B vào hàng ngủ.'):'Giá trị đã là 0. WAIT trả EAGAIN.')
  if(late)release()
  if(!sleep){word=1;owner='B'}
  emit(3,sleep?'B vẫn ngủ, khóa rảnh và không còn ai đánh thức.':'B thử lại, đổi 0 thành 1 và giữ khóa.')
  out[0].listing=['B: thử lấy khóa','A: mở và đánh thức một luồng',blind?'B: ngủ không so lại':'B: futex_wait(word, 1)','B: thử lại nếu đang chạy']
  return out
 },
 (b,{late,blind},k,s)=>{
  b.tip('Chạm khóa để đổi cơ chế, chạm luồng A để đổi thời điểm nhả.')
  rack(b,[['A',s.owner==='A'?'Giữ':'Đã nhả'],['Khóa',s.word],['B',s.sleep?'Ngủ':s.owner==='B'?'Giữ':'Sẵn sàng']],s.line===1?0:s.line===2?1:2,[b.flip('late'),b.flip('blind'),b.go(3)])
  b.row(.66,['B thử',late?'B đợi':'A nhả',late?'A nhả':'B đợi',k<3?'Thử lại':s.sleep?'Kẹt':'B giữ'],k,i=>b.go(i),i=>i===3&&s.sleep?orange:steel)
 })

lab(531,'Slab và cấp phát đối tượng','slab allocator SLUB cache object kernel internal fragmentation occupancy',
 'Cấp phát nhiều đối tượng nhỏ có cần một trang riêng cho từng đối tượng không?',
 'Chia mỗi trang thành ô có cùng kích thước.|Lấy ô còn trống trước khi xin trang mới.|Trả đối tượng và xét trang nào thật sự rỗng.',
 's = căn kích thước lên 16 byte|c = ⌊256 / s⌋|trang = ⌈n / c⌉|free(đối tượng cuối)',
 'Số ô/trang = ⌊P / s⌋\nLãng phí bên trong ô = n × (s − kích thước yêu cầu)',
 'Bộ cấp phát slab gom đối tượng cùng lớp kích thước vào các trang để tái sử dụng ô. Ở đây trang thu nhỏ 256 byte, mỗi slab một trang, các ô căn 16 byte, không tính siêu dữ liệu. Trang được lấy theo thứ tự từ trái sang phải.|Khoảng đệm trong ô khác với ô còn trống và phần đuôi trang không đủ cho một ô. Bài quy ước trả ngay trang rỗng, trong khi nhân thực có thể giữ lại để dùng lần sau.',
 'Mỗi yêu cầu dài 50 byte. Căn 16 cho 64 byte, một trang chứa 4 ô.|Năm đối tượng cần hai trang. Đệm trong ô bằng 5 × 14 = 70 byte. Ba ô trống của trang cuối chiếm 192 byte.|Trả đối tượng thứ năm làm rỗng trang thứ hai, còn 4 đối tượng trên một trang với 56 byte đệm.',
 quiz('Một trang 256 byte, ô dài 48 byte. Số ô đầy đủ?','4|5|6',1,'Năm ô chiếm 240 byte, còn 16 byte không đủ cho ô tiếp.'),
 [num('size','Byte',50,33,64),num('n','Số ô',5,1,8)],['size',48,'Giảm xuống 48 byte. Tìm thay đổi ở cả số trang và số byte đệm.'],
 ({size,n})=>{
  const slot=Math.ceil(size/16)*16,cap=Math.floor(256/slot)
  return range(n+2).map(k=>{
   const free=k>n,used=free?n-1:k,pages=Math.ceil(used/cap),pad=used*(slot-size)
   const msg=!k?'Ô dài '+slot+' byte. Mỗi trang có '+cap+' ô.':free?'Trả ô cuối. '+(n%cap===1?'Thu hồi một trang rỗng.':'Trang cuối vẫn còn đối tượng.'):'Cấp ô '+k+' trên trang '+pages+'. Đệm trong ô mới '+(slot-size)+' byte.'
   return frame(!k?1:free?3:2,msg,{used,slot,cap,pages,pad},'Trang '+pages,'Ô dùng '+used,'Đệm '+pad+' B')
  })
 },
 (b,p,k,s)=>{
  b.tip('Chạm một ô để đặt số đối tượng. Mỗi hàng là một trang giả lập.')
  for(const page of range(2)){
   const z=-1.72+2.15*page,w=10.4*s.slot/256
   b.box(0,.1,z,10.72,.2,1.6,page<s.pages?slate:ink)
   for(const i of range(s.cap)){
    const n=page*s.cap+i+1,on=n<=s.used
    b.tile(-5.2+w*(i+.5),z,w-.09,n<=8?n:'·',on?n===s.used?gold:mint:steel,n<=8?stepPick(b,'n',n,'Cấp '+n+' ô'):b.flip('size'),on?.79:.37)
   }
  }
 })

lab(532,'Liên kết cứng và thời điểm thu hồi tệp','inode hard link symbolic symlink unlink open file descriptor nlink Unix POSIX',
 'Một tiến trình vẫn đọc được tệp sau khi tên cuối cùng đã bị xóa khỏi thư mục. Khối dữ liệu đang được giữ ở đâu?',
 'Tạo tên A, tên B và mở A.|Lần lượt xóa A rồi B, theo dõi số liên kết cứng.|Đóng mô tả cuối cùng và kiểm tra điều kiện thu hồi.',
 'B = link(A) hoặc symlink(A)|open(A) nếu cần|unlink(A)|unlink(B)|close nếu đang mở',
 'Có thể thu hồi inode đích khi nlink = 0 và không còn tham chiếu giữ nó\nnlink đếm tên cứng, không đếm liên kết tượng trưng.',
 'Liên kết cứng là tên thư mục khác cho cùng inode. Liên kết tượng trưng là tệp riêng chứa đường dẫn. Khi mất tên A, B dạng tượng trưng trỏ vào A sẽ bị đứt nếu không có A mới.|Mô hình tệp thường trên hệ thống kiểu Unix, không xét ánh xạ đang giữ tệp, bản chụp hay trì hoãn ghi. Đủ điều kiện thu hồi không đồng nghĩa mọi byte vật lý lập tức bị xóa.',
 'A và B là hai tên cứng. Sau open(A), inode có 2 tên và 1 lần mở.|Xóa A còn 1 tên. Xóa B còn 0 tên nhưng vẫn có 1 lần mở nên chưa thu hồi.|Đóng mô tả cuối, cả hai bộ đếm đều bằng 0. Các khối có thể được trả lại.',
 quiz('Tạo một liên kết tượng trưng mới tới A. Số tên cứng của tệp A tăng bao nhiêu?','0|1|2',0,'Tệp tượng trưng lưu đường dẫn và có inode riêng.'),
 [opt('sym','Tên B','Cứng','Ký hiệu'),opt('closed','Mở A','Có','Không')],['closed',1,'Bỏ thao tác mở. Tìm bước mà hệ thống có thể thu hồi dữ liệu.'],
 ({sym,closed})=>range(5).map(k=>{
  const a=k<2,b=k<3,nlink=+a+Number(!sym&&b),fd=Number(!closed&&k>0&&k<4),released=!(nlink||fd)
  const msg=['A đã tồn tại. B '+(sym?'lưu đường dẫn A.':'trỏ cùng inode với A.'),closed?'Không mở A.':'Mở A. Đếm lần mở riêng với tên tệp.',
   'Xóa A. '+(sym?'B trở thành liên kết đứt.':'B vẫn truy cập được dữ liệu.'),'Xóa B. Không còn tên cứng.',closed?'Không còn mô tả cần đóng.':'Đóng mô tả cuối.'][k]
  return frame(k,msg+(released?' Có thể thu hồi.':''),{a,b,nlink,fd,released},'Tên cứng '+nlink,'Đang mở '+fd,released?'Thu hồi được':'Đang giữ')
 }),
 (b,{sym},k,s)=>{
  b.tip('Chạm B để đổi kiểu liên kết. Chạm fd để mở hoặc bỏ qua thao tác mở.')
  const dest=[0,.65]
  ;[[s.a,'A',b.go(2)],[s.b,sym?'B → A':'B',b.flip('sym')],[s.fd,'fd',b.flip('closed')]].forEach(([live,title,act],i)=>{
   const x=xx(i,3)
   b.tile(x,-1.72,2.57,title,live?i===1&&sym&&!s.a?orange:mint:steel,act)
   if(live)b.wire([[x,-1.72],...(i===1&&sym?[[xx(0,3),-1.72]]:[dest])],true)
  })
  b.chip(0,.65,4.25,'inode',s.released?'Có thể trả':'Giữ khối',s.released?steel:blue,b.go(4),.43)
 })

lab(533,'Ánh xạ tệp với mmap','memory mapped file page cache shared private copy on write msync',
 'Cùng sửa một byte qua vùng ánh xạ tệp. Khi nào tiến trình thứ hai thấy byte mới và khi nào dữ liệu được ghi về tệp?',
 'A và B đọc chung trang tệp ban đầu.|A ghi qua ánh xạ chung hoặc riêng.|Quan sát B rồi đồng bộ trang bẩn về thiết bị.',
 'A, B = map(file)|A[0] = x|B đọc trang tệp|đồng bộ dữ liệu chung',
 'MAP_SHARED ⇒ giá trị trang tệp ← x\nMAP_PRIVATE ⇒ bản sao của A ← x, trang tệp giữ nguyên',
 'Ban đầu A và B chỉ đọc cùng một trang vật lý chứa 7, B luôn ánh xạ chung. Với MAP_PRIVATE, lần ghi đầu của A tạo bản sao riêng theo cơ chế sao chép khi ghi. Với MAP_SHARED, thay đổi tác động lên trang tệp chung.|B chỉ đọc sau khi A ghi và hai tiến trình đã phối hợp thứ tự. Bài tách thời điểm nhìn thấy khỏi độ bền dữ liệu. Giả sử chưa ghi nền và bước cuối đồng bộ thành công trên thiết bị lý tưởng.',
 'A dùng MAP_SHARED, B đọc 7 trước lần sửa.|A ghi 12. B đọc 12 từ trang chung, còn thiết bị vẫn là 7 trong mô hình.|Đồng bộ đưa 12 xuống thiết bị. Nếu dùng MAP_PRIVATE thì chỉ A có 12, B và thiết bị vẫn là 7.',
 quiz('A sửa bản MAP_PRIVATE. Đồng bộ trang tệp chung có ghi thay đổi riêng của A xuống tệp không?','Có|Không|Chỉ khi B mở tệp',1,'Trang riêng đã tách khỏi trang tệp.'),
 [opt('priv','Chế độ','Chung','Riêng'),num('x','Ghi',12,8,20)],['priv',1,'Đổi sang bản riêng. Tìm lúc mô hình phải cấp thêm trang vật lý.'],
 ({priv,x})=>range(4).map(k=>{
  const copy=!!priv&&k>0,a=k?x:7,cache=copy?7:a,file=k===3?cache:7
  return frame(k,['Hai ánh xạ trỏ vào trang giá trị 7.',copy?'Tạo bản riêng và ghi '+x+'.':'Ghi '+x+' vào trang chung.',
   'B đọc '+cache+' từ trang tệp.','Sau đồng bộ, thiết bị chứa '+file+'.'][k],{copy,a,cache,file},'A '+a,'Trang chung '+cache,'Tệp '+file)
 }),
 (b,p,k,s)=>{
  b.tip('Chạm A để đổi kiểu ánh xạ, chạm tệp để xem sau đồng bộ.')
  rack(b,[['A',s.a],['B',k<2?'—':s.cache],['Thiết bị',s.file]],k,[b.flip('priv'),b.go(2),b.go(3)])
  b.wire([[-3.57,-1.1],[s.copy?-3.57:1,.43]])
  b.wire([[0,-1.1],[1,.43],[3.57,-1.1]],true,mint)
  if(s.copy)b.tile(-3.57,.64,2.9,'Riêng '+s.a,purple,b.go(1))
  b.tile(1,.64,4.22,'Trang chung '+s.cache,mint,b.go(2))
 })

lab(534,'epoll theo mức và theo cạnh','Linux I/O multiplexing nonblocking epoll edge triggered level triggered EAGAIN socket',
 'Một socket có dữ liệu nhưng vòng lặp chờ không nhận thêm sự kiện. Chương trình đã đọc hết bộ đệm chưa?',
 'Nạp một đợt byte vào socket rỗng.|Ứng dụng nhận thông báo và đọc một phần.|Chờ lại mà không có đợt dữ liệu mới.',
 'đệm = 6 byte|epoll_wait()|read(k), hoặc đọc tới EAGAIN|epoll_wait(timeout = 0)',
 'Còn lại = max(0, 6 − số byte đã đọc)\nTheo mức còn báo nếu còn dữ liệu. Theo cạnh không bảo đảm báo lại dữ liệu cũ.',
 'Trong bài, socket không chặn nhận đúng một đợt 6 byte và không đóng. Theo mức, bộ đệm còn byte thì socket vẫn sẵn sàng đọc. Theo cạnh, sau thông báo đầu, không có sự kiện mới nào khác trong kịch bản.|Với EPOLLET, cách xử lý thông dụng là đọc liên tục cho tới khi hệ thống báo EAGAIN, đồng thời quản lý công bằng giữa các socket. Sẵn sàng đọc không phải là số byte hay số thông điệp ứng dụng.',
 'Theo mức, đọc 2 trong 6 byte thì còn 4. Lần chờ thứ hai vẫn nhận thông báo.|Theo cạnh, cùng cách đọc có thể bỏ lại 4 byte mà lần chờ tiếp trả 0 sự kiện.|Nếu mỗi lần đọc tối đa 2 byte, ba lần đọc đủ 6 byte. Lần kế tiếp báo EAGAIN, lúc này mới chờ thêm.',
 quiz('Với EPOLLET và socket không chặn còn mở, nên đọc tới khi nào trước khi chờ tiếp?','Đúng một byte|Đọc đến EAGAIN|Luôn đọc hai lần',1,'Đọc hết phần dữ liệu sẵn có để không phụ thuộc vào thông báo lặp cho dữ liệu cũ.'),
 [num('n','Đọc',2,1,6),opt('edge','Báo','Mức','Cạnh'),opt('drain','Đọc lại','Không','Có')],['edge',1,'Giữ lại 4 byte nhưng chờ lần nữa. Vì sao chờ có thể không báo?'],
 ({n,edge,drain})=>{
  let remain=6,reads=0
  const out=[]
  function add(line,msg,notify=0){out.push(frame(line,msg,{remain,reads,notify},'Còn '+remain+' B','Đọc '+reads+' lần','Sự kiện '+notify))}
  add(0,'Socket chuyển từ rỗng sang có 6 byte.');add(1,'Nhận thông báo sẵn sàng đọc.',1)
  do{const a=Math.min(n,remain);reads++;remain-=a;add(2,'Lấy '+a+' byte. Còn '+remain+' byte trong bộ đệm.')}while(drain&&remain)
  if(drain){reads++;add(2,'Lần đọc tiếp theo trả EAGAIN. Hiện không có byte nào.')}
  const notify=Number(!edge&&remain>0)
  add(3,notify?'Theo mức, dữ liệu còn lại làm socket sẵn sàng.':remain?'Không có cạnh mới. Còn byte dù lần chờ này không báo.':'Không còn dữ liệu để đọc.',notify)
  return out
 },
 (b,p,k,s)=>{
  b.tip('Chạm ô để chọn số byte đọc. Chạm bộ đếm để đổi cách thông báo.')
  b.row(-1.66,range(6).map(i=>i<6-s.remain?'·':i+1),-1,i=>stepPick(b,'n',i+1,'Đọc '+(i+1)+' byte'),i=>i<6-s.remain?steel:mint)
  meters(b,[['Đã đọc',6-s.remain+' B',blue,b.flip('drain')],['Thông báo',s.notify,s.notify?gold:cream,b.flip('edge')]])
 })
