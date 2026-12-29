teach(757,'Xác thực danh tính và phân quyền',
 'Một người đã đăng nhập vào hệ thống học tập. Máy chủ có thể cho phép sửa điểm chỉ dựa trên kết quả đăng nhập không?',
 [choose('Danh tính','Đã xác thực','Chưa xác thực'),opt('y','Quyền sửa','Chưa cấp','Được cấp')],
 'Kiểm tra danh tính người dùng.|Xét chính sách cho thao tác và tài nguyên.|Chỉ thực hiện khi cả hai điều kiện đạt.',
 'cho phép = đã xác thực ∧ được cấp quyền trên tài nguyên',
 'Xác thực cho biết ai đang yêu cầu. Phân quyền kiểm tra người đó được làm gì trên đối tượng cụ thể.',
 'Bài xét một thao tác được bảo vệ là sửa điểm của một lớp. Nếu chưa xác thực thì dừng trước khi xét quyền. Nếu đã có danh tính thì máy chủ còn kiểm tra hành động, lớp và quyền hiện hành.|Ẩn nút trên giao diện chỉ để hỗ trợ người dùng. Quyết định có hiệu lực phải được thực hiện ở nơi xử lý yêu cầu, cho từng tài nguyên và từng thao tác.',
 ['Một người được đọc nhưng chưa được sửa có thể lưu điểm mới không?','Không|Có nếu đã đăng nhập|Luôn có','Quyền đọc và quyền cập nhật là hai hành động riêng.'],
 ['Quyết định của dịch vụ điểm',{x:0,y:1},'Giáo viên đã được xác thực và có quyền sửa điểm đúng lớp. Theo quy tắc chỉ xét hai điều kiện trên, máy chủ quyết định gì?','Cho phép|Cần xác thực|Từ chối quyền'],
 ({x,y})=>{
  const status=x?'Cần xác thực':y?'Cho phép':'Từ chối quyền'
  return [
   ['Bước 1 · danh tính',`Yêu cầu sửa 1 bản ghi. ${x?'Chưa có danh tính được xác thực nên dừng tại đây.':'Danh tính đã được xác thực, còn phải xét phạm vi.'}`,flow(['Người dùng','Danh tính','Quyền'],1),1-x],
   ['Bước 2 · quyền với lớp',x?'Do bước 1 chưa đạt, không áp dụng thông tin quyền giả định cho người chưa xác thực.':`Kiểm tra thao tác sửa trên đúng lớp. Chính sách ${y?'có cấp':'chưa cấp'} quyền sửa cho danh tính đã xác nhận.`,table([['Điều kiện','Trạng thái'],['Danh tính',x?'Thiếu':'Đạt'],['Quyền',x?'Chưa xét':y?'Đạt':'Thiếu']],2),x?'Chưa xét':y],
   ['Quyết định trước khi sửa',`Kết quả là “${status}”. Có ${+(!x&&!!y)} thao tác sửa được phép thực hiện trong tình huống này.`,flow(['Yêu cầu',status],1),status]
  ]
 },{results:[['Đã xác thực','flag'],['Có quyền với lớp','flag'],'Quyết định'],
    needs:[745,423],alias:'authentication authorization access control phân biệt xác thực phân quyền'})

teach(758,'Xác thực nhiều yếu tố',
 'Hai cách xác thực có nhất thiết thuộc hai yếu tố độc lập? Phân loại theo điều biết, vật sở hữu và đặc điểm vốn có.',
 [choose('Bước đầu','Mật khẩu','Thiết bị đã đăng ký'),opt('y','Bước sau','Mã PIN ghi nhớ','Thiết bị đã đăng ký','Sinh trắc cục bộ')],
 'Xác định loại yếu tố thứ nhất.|Gán loại cho cách kiểm tra tiếp theo.|Đếm loại phân biệt thay vì đếm số bước.',
 'số loại = |{loại bước 1, loại bước 2}|',
 'Nếu cả hai kiểm tra thuộc cùng một nhóm thì tập hợp chỉ có một phần tử, dù quy trình có hai bước.',
 'Xác thực nhiều yếu tố kết hợp các loại khác nhau. Ví dụ phân loại minh họa, không thu nhận mật khẩu, mã hoặc dữ liệu sinh trắc. Mã PIN ghi nhớ đứng riêng thuộc nhóm điều biết.|Đếm loại mới là bước đầu đánh giá. Với sinh trắc, cần cơ chế phù hợp đi cùng thiết bị xác thực vật lý và có phương án thay thế. Ưu tiên dịch vụ xác thực chuẩn có chính sách khôi phục rõ ràng.',
 ['Mật khẩu và một PIN ghi nhớ đều thuộc nhóm nào?','Điều biết|Vật sở hữu|Đặc điểm vốn có','Cả hai là bí mật người dùng phải nhớ.'],
 ['Hai bước xác thực',{x:0,y:1},'Quy trình gồm một mật khẩu và chứng minh đang giữ thiết bị đã đăng ký. Có mấy loại yếu tố khác nhau?','2|1|0'],
 ({x,y})=>{
  const groups=['Điều biết','Sở hữu','Vốn có'],n=new Set([x,y]).size
  return [
   ['Phân loại bước 1',`Trong 3 nhóm yếu tố, bước thứ nhất thuộc “${groups[x]}”. Chỉ xét loại, không nhập thông tin thật.`,flow(groups,x,[]),groups[x]],
   ['Phân loại bước 2',`Bước thứ hai thuộc “${groups[y]}”, ${x===y?'cùng nhóm với':'khác nhóm so với'} bước đầu tiên.`,table([['Bước','Nhóm'],[1,groups[x]],[2,groups[y]]],2),groups[y]],
   ['Đếm nhóm duy nhất',`Hai bước tương ứng ${n} loại yếu tố. ${n===1?'Chưa tạo thành hai yếu tố khác loại.':'Còn phải kiểm tra tính độc lập và cách triển khai.'}`,bars(['Bước','Loại'],[2,n],1),n]
  ]
 },{results:['Nhóm yếu tố thứ nhất','Nhóm yếu tố thứ hai','Số nhóm khác nhau'],
    needs:[757,579],alias:'MFA multifactor authentication verification factor'})

teach(759,'Vai trò và tập quyền RBAC',
 'Một người kiêm hai vai trò cùng có quyền xem. Tổng số quyền có bằng tổng số ô đã đánh dấu trong hai hàng không?',
 [choose('Vai trò lớp','Học viên','Trợ giảng','Giảng viên'),opt('y','Vai trò thêm','Không','Biên tập')],
 'Lấy quyền từ vai trò lớp.|Tra quyền của vai trò bổ sung.|Hợp các quyền và loại phần trùng.',
 'quyền hiệu lực = ⋃ quyền(vai trò được kích hoạt)',
 'Liệt kê quyền của từng vai trò hiện diện, mỗi quyền khác nhau chỉ xuất hiện một lần trong tập cuối.',
 'Điều khiển truy cập theo vai trò (RBAC) gán quyền cho vai trò và gán vai trò cho người. Ví dụ chỉ có các quyền cho phép, cùng phạm vi một lớp và không có quy tắc loại trừ.|Hệ thống thật có thể có phân cấp vai trò hoặc ràng buộc phân tách nhiệm vụ. Phải xét thêm tài nguyên cụ thể trước khi quyết định một yêu cầu.',
 ['Cả hai vai trò đều có Xem, tập quyền tổng hợp đếm Xem mấy lần?','1|2|0','Phép hợp không nhân đôi phần tử.'],
 ['Kiêm nhiệm biên tập',{x:1,y:1},'Trợ giảng có Xem và Nhận xét. Biên tập có Xem và Soạn. Nếu cả hai cùng hoạt động, có mấy quyền phân biệt?','3|4|2'],
 ({x,y})=>{
  const a=[['Xem'],['Xem','Nhận xét'],['Xem','Nhận xét','Chấm']][x],b=y?['Xem','Soạn']:[],out=[...new Set([...a,...b])]
  return [
   ['Quyền theo vai trò lớp',`Vai trò lớp có ${a.length} quyền, gồm ${a.join(', ')}. Mỗi quyền đang xét trong cùng một lớp.`,flow(a,0,[]),a.length],
   ['Bổ sung vai trò',`Thêm ${b.length} mục từ vai trò thứ hai. Nếu cộng độ dài hai danh sách sẽ được ${a.length+b.length} mục trước khi gộp.`,table([['Nhóm','Số mục'],['Lớp',a.length],['Thêm',b.length]]),b.length],
   ['Lấy hợp',`Hợp quyền gồm ${out.join(', ')}. Tính mỗi mục một lần, được ${out.length} quyền hiệu lực.`,flow(out,0,[]),out.length]
  ]
 },{results:['Quyền theo vai trò lớp','Quyền theo vai trò bổ sung','Số quyền khác nhau'],
    needs:[757,579],alias:'role based access control RBAC permission union'})

teach(760,'Chính sách theo thuộc tính ABAC',
 'Một bản thảo chỉ được đọc bởi người cùng nhóm trong thời gian mở. Điều gì xảy ra ở đúng thời điểm đóng?',
 [number('Giờ truy cập',16,7,19),opt('y','Nhóm người đọc','Cùng nhóm','Khác nhóm')],
 'Đối chiếu thuộc tính người và tài liệu.|Xét thời điểm theo khoảng cho phép.|Kết hợp các điều kiện và mặc định từ chối.',
 'đọc được ⇔ cùng nhóm ∧ 8 ≤ giờ < 17',
 'Yêu cầu cả hai điều kiện. Tám giờ được tính vào khoảng mở, mười bảy giờ là mốc đóng nên bị loại.',
 'Điều khiển truy cập theo thuộc tính (ABAC) kết hợp thuộc tính chủ thể, tài nguyên, hành động và môi trường. Bài cố định thao tác đọc, giờ cùng múi và danh tính đã xác thực.|Thuộc tính cần đến từ nguồn tin cậy, được kiểm tra ở phía thực thi. Khi thiếu thuộc tính bắt buộc, chính sách mẫu từ chối và hướng người dùng đến kênh xin hỗ trợ.',
 ['Đúng 8 giờ, người cùng nhóm có được đọc theo chính sách mẫu không?','Được|Không|Chỉ sau 9 giờ','Mốc 8 được tính vào khoảng.'],
 ['Một phút sau 16 giờ 59',17,'Người cùng nhóm đọc đúng 17 giờ. Khoảng cho phép là [8, 17) theo giờ địa phương của dịch vụ. Kết quả là gì?','Từ chối|Cho phép|Tự gia hạn'],
 ({x,y})=>{
  const open=x>=8&&x<17,ok=open&&!y,v=ok?'Cho phép':'Từ chối'
  return [
   ['Nhóm người = nhóm tài liệu?',`Đã biết danh tính. So mã của 2 nhóm, kết quả là ${y?'không cùng nhóm':'cùng nhóm'}.`,table([['Nguồn','Nhóm'],['Tài liệu','A'],['Người đọc',y?'B':'A']]),1-y],
   ['8 ≤ giờ < 17',`Yêu cầu lúc ${x} giờ ${open?'nằm trong':'nằm ngoài'} khoảng từ 8 giờ tới trước 17 giờ.`,bars(['Mở','Đọc','Đóng'],[8,x,17],1),+open],
   ['Nhóm AND giờ',`Có ${1-y+Number(open)} trong 2 điều kiện thỏa. Quyết định cho lần đọc này là “${v}”.`,bars(['Nhóm','Giờ','Được đọc'],[1-y,+open,+ok],2),v]
  ]
 },{results:[['Cùng nhóm','flag'],['Trong giờ cho phép','flag'],'Quyết định'],
    needs:[757,577],alias:'ABAC attribute based access control policy deny by default'})


teach(761,'Rà soát đặc quyền tối thiểu',
 'Một tài khoản lập báo cáo chỉ cần đọc dữ liệu tổng hợp và xuất báo cáo. Có bao nhiêu quyền đang cấp vượt nhu cầu?',
 [choose('Quyền đang cấp','Đọc và xuất','Đọc, xuất, sửa','Đọc, sửa, xóa','Chỉ đọc'),opt('y','Nhiệm vụ','Lập báo cáo','Chỉ theo dõi')],
 'Lập tập quyền tối thiểu cho nhiệm vụ.|Liệt kê các quyền đã cấp.|Tính cả phần dư và phần thiếu.',
 'dư = đã cấp ∖ cần     thiếu = cần ∖ đã cấp',
 'Đổi thứ tự hai tập sẽ đổi câu hỏi từ quyền thừa sang quyền thiếu. Cần kiểm tra cả hai trước khi điều chỉnh.',
 'Nguyên tắc đặc quyền tối thiểu giới hạn quyền theo công việc, phạm vi và thời gian. Ví dụ lập báo cáo cần đọc và xuất, còn theo dõi chỉ cần đọc.|Việc rà soát cần xác nhận nhu cầu với người phụ trách và kiểm tra ảnh hưởng. Mô phỏng chỉ tính số lượng, không thay đổi quyền thật.',
 ['Đã cấp đúng bằng tập cần thì số quyền dư là bao nhiêu?','0|1|Bằng số quyền cần','Hiệu của hai tập bằng nhau là tập rỗng.'],
 ['Đối chiếu quyền đã cấp',{x:2,y:0},'Cần Đọc, Xuất. Đã cấp Đọc, Sửa, Xóa. Cặp (số quyền dư; số quyền thiếu) bằng gì?','(2; 1)|(1; 2)|(3; 0)'],
 ({x,y})=>{
  const names=['Đọc','Xuất','Sửa','Xóa'],needed=y?[0]:[0,1],given=[[0,1],[0,1,2],[0,2,3],[0]][x]
  const extra=given.filter(v=>!needed.includes(v)),miss=needed.filter(v=>!given.includes(v))
  const list=a=>a.map(v=>names[v]).join(', ')||'không có'
  return [
   ['Cần cho công việc',`Nhiệm vụ ${y?'theo dõi':'lập báo cáo'} cần ${needed.length} quyền. Danh sách gồm ${list(needed)}.`,flow(needed.map(i=>names[i]),0,[]),needed.length],
   ['Thực cấp',`Kiểm kê thấy ${given.length} quyền đã cấp gồm ${list(given)}. Đối chiếu từng quyền với danh sách cần.`,table([['Quyền','Cần','Đã cấp'],...names.map((s,i)=>[s,+needed.includes(i),+given.includes(i)])]),given.length],
   ['Hai phép hiệu',`Quyền dư gồm ${list(extra)}. Quyền thiếu gồm ${list(miss)}. Cặp số lượng là ${pair(extra.length,miss.length)}.`,bars(['Dư','Thiếu'],[extra.length,miss.length]),pair(extra.length,miss.length)]
  ]
 },{results:['Số quyền cần có','Số quyền đã cấp','Quyền dư và quyền thiếu'],
    needs:[759,713],alias:'least privilege permission review entitlement'})

teach(762,'Tách người lập và người duyệt',
 'Một đề nghị chuyển điểm cần người duyệt khác người lập. Có quyền duyệt chung đã đủ để tự phê duyệt chưa?',
 [choose('Người lập','An','Bình','Chi'),opt('y','Người duyệt','Bình','Chi','An')],
 'Kiểm tra vai trò có quyền duyệt.|So hai định danh trên cùng đề nghị.|Yêu cầu đồng thời đủ quyền và độc lập.',
 'duyệt được = có quyền duyệt ∧ người duyệt ≠ người lập',
 'Hai tên vai trò khác nhau chưa chắc là hai người khác nhau. So danh tính đã xác nhận trên chính đề nghị.',
 'Phân tách nhiệm vụ hạn chế việc một cá nhân kiểm soát toàn bộ quy trình. Bình và Chi có vai trò duyệt, An chỉ có vai trò lập. Mọi người trong ví dụ đều được tạo đề nghị.|Kiểm tra động diễn ra trên từng bản ghi. Cần lưu bằng chứng quyết định phù hợp chính sách và hạn chế thông tin cá nhân không cần thiết.',
 ['Một người có hai vai trò có thay thế được hai người theo quy tắc này không?','Không|Có|Có nếu đổi vai trò','Quy tắc yêu cầu hai định danh người khác nhau.'],
 ['Hai vai trò cùng một chủ thể',{x:1,y:0},'Bình có quyền duyệt, cũng chính Bình lập đề nghị. Quy định cấm tự duyệt. Kết quả kiểm tra là gì?','Cần người khác|Được duyệt|Chưa có quyền duyệt'],
 ({x,y})=>{
  const people=['An','Bình','Chi'],j=(y+1)%3,can=j>0,other=j!==x,out=!can?'Chưa có quyền duyệt':other?'Được duyệt':'Cần người khác'
  return [
   ['Kiểm tra vai trò',`Trong 3 người, Bình và Chi có quyền duyệt. ${people[j]} ${can?'có':'không có'} quyền này.`,table([['Tên','Được duyệt'],['An','Không'],['Bình','Có'],['Chi','Có']],j+1),+can],
   ['So hai mã người',`Đề nghị do ${people[x]} lập, người xét là ${people[j]}. Hai định danh ${other?'khác nhau':'trùng nhau'}.`,table([['Lập','Xét'],[people[x],people[j]]]),+other],
   ['Quyền AND độc lập',`Đạt ${+can + +other} trong 2 điều kiện. Kết quả cho đề nghị này là “${out}”.`,bars(['Vai trò','Độc lập'],[+can,+other]),out]
  ]
 },{results:[['Có vai trò duyệt','flag'],['Hai người khác nhau','flag'],'Quyết định'],
    needs:[757,759],alias:'separation of duties four eyes approval workflow'})

teach(763,'Kiểm tra dữ liệu ở biên ứng dụng',
 'Dịch vụ đăng ký chỗ nhận một chuỗi số. Nếu chỗ trống thay đổi, một số đúng định dạng còn chắc đặt được không?',
 [choose('Chuỗi nhập','3','03','0','6','hai'),second('Chỗ còn',4,0,6)],
 'Kiểm tra cú pháp số theo hợp đồng.|Đổi kiểu và kiểm tra miền 1…5.|Đối chiếu sức chứa hiện tại.',
 'hợp lệ ⇔ đúng định dạng và 1 ≤ n ≤ 5 và n ≤ chỗ còn',
 'Cú pháp, giới hạn nghiệp vụ và sức chứa là ba kiểm tra riêng. Không dùng phần đầu của chuỗi làm đại diện cho cả chuỗi.',
 'Hợp đồng mẫu chỉ nhận số nguyên thập phân ASCII không có số 0 thừa ở đầu. Chuỗi “0” đúng cú pháp nhưng không thuộc miền đặt chỗ. Các quy ước này chỉ áp dụng cho trường số lượng trong bài.|Kiểm tra giao diện giúp phản hồi sớm. Máy chủ vẫn cần kiểm tra độc lập và bảo đảm thao tác kiểm tra sức chứa cùng cập nhật là nguyên tử trước các yêu cầu đồng thời.',
 ['Số 6 khi còn 6 chỗ có hợp lệ theo giới hạn mỗi lượt không?','Không|Có|Chỉ khi nhập 06','Mỗi lượt tối đa 5, dù còn đủ ghế.'],
 ['Nhận đăng ký theo nhóm',{x:0,y:2},'Chuỗi “3” đúng định dạng, mỗi lượt 1 đến 5 người. Hiện chỉ còn 2 chỗ. Lý do chưa thể nhận là gì?','Thiếu chỗ|Sai cú pháp|Vượt giới hạn 5'],
 ({x,y})=>{
  const raw=['3','03','0','6','hai'][x],syntax=/^(0|[1-9][0-9]*)$/.test(raw),n=syntax?Number(raw):null
  const inRange=syntax&&n>0&&n<=5,out=!syntax?'Sai cú pháp':!inRange?'Ngoài miền':n>y?'Thiếu chỗ':'Có thể nhận'
  return [
   ['Đọc toàn chuỗi',`Giá trị “${raw}” ${syntax?'đúng':'không đúng'} dạng số nguyên đã quy định. Không tự cắt bỏ ký tự.`,flow([raw,syntax?'Số':'Dừng'],1),+syntax],
   ['1 ≤ n ≤ 5',syntax?`Giá trị ${n} ${inRange?'nằm trong':'nằm ngoài'} khoảng 1…5 của một lượt đặt.`:'Không chuyển kiểu vì cú pháp đã sai ở bước 1. Chưa xét số lượng 1…5.',table([['Số','Trong miền'],[n??'–',inRange?'Có':syntax?'Không':'Chưa xét']]),syntax?+inRange:'Chưa xét'],
   ['So số chỗ khi ghi',`Còn ${y} chỗ. Kết luận “${out}” cho chuỗi “${raw}”. ${inRange?'Đây là kết quả tại thời điểm kiểm tra.':'Điều kiện trước chưa đạt.'}`,flow(['Cú pháp','Miền',out],2),out]
  ]
 },{results:[['Đúng dạng số nguyên','flag'],['Trong khoảng cho phép','flag'],'Kết quả kiểm tra'],
    needs:[577,733,744],alias:'input validation schema allowlist tính hợp lệ'})

teach(764,'Hiển thị văn bản đúng ngữ cảnh',
 'Tên một môn trên trang chứa ký hiệu & hoặc dấu nhỏ hơn. Khi muốn hiển thị nguyên văn, nên đặt dữ liệu vào đâu?',
 [choose('Nội dung','A & B','2 < 3','A > B & C')],
 'Đọc nội dung như văn bản.|Xem dạng tuần tự hóa cho nút văn bản HTML.|Kiểm tra nội dung người đọc thấy.',
 'nút.textContent = s     văn bản đọc lại = s',
 'Đặt giá trị vào nút văn bản. Khi biểu diễn nút dưới dạng mã HTML, một ký hiệu có thể được ghi thành nhiều ký tự.',
 'Dữ liệu văn bản trong trình duyệt nên được đặt bằng API phù hợp như textContent. Minh họa hiển thị ba ký hiệu bằng tham chiếu ký tự HTML, không phân tích văn bản nhập thành đánh dấu.|Ví dụ chỉ áp dụng cho nút văn bản thông thường. Thuộc tính, đường dẫn và các ngữ cảnh khác cần quy tắc riêng. Không tự mã hóa trước khi đặt vào textContent vì có thể hiện cả chuỗi thay thế.',
 ['Với textContent nhận “A & B”, ký hiệu giữa hai chữ trông ra sao?','Dấu &|Một khoảng trắng|Bị bỏ đi','Nút văn bản giữ nguyên ký hiệu này.'],
 ['Độ dài chuỗi người dùng đọc',1,'Đặt “2 < 3” bằng textContent. Tính cả hai dấu cách, người dùng thấy mấy ký tự?','5|8|3'],
 ({x})=>{
  const s=['A & B','2 < 3','A > B & C'][x],encoded=s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  return [
   ['s = văn bản',`Chuỗi gốc “${s}” có ${s.length} ký tự ASCII tính cả khoảng trắng. Cần giữ nguyên ý nghĩa khi hiển thị.`,table([['Chuỗi gốc'],[s]]),s.length],
   ['Dạng HTML minh họa',`Nếu viết dạng đánh dấu “${encoded}”, ta cần ${encoded.length} ký tự mã nguồn. Không đặt chuỗi đã thay thế này vào textContent.`,table([['HTML minh họa'],[encoded]]),encoded.length],
   ['node.textContent = s',`Nút hiển thị “${s}” gồm ${s.length} ký tự. Độ dài mã HTML và độ dài văn bản có thể khác nhau.`,bars(['Mã HTML','Văn bản'],[encoded.length,s.length],1),s.length]
  ]
 },{results:[['Độ dài chuỗi gốc','ký tự'],['Độ dài mã HTML','ký tự'],['Độ dài hiển thị','ký tự']],
    needs:[653,763],alias:'DOM textContent HTML escaping output encoding an toàn giao diện'})


teach(765,'Tách tham số khỏi câu lệnh SQL',
 'Một biểu mẫu lọc môn theo tên và học kỳ. Làm sao thay giá trị mà giữ nguyên cấu trúc câu lệnh?',
 [choose('Tên môn','Cơ sở dữ liệu','Cấu trúc dữ liệu','Lập trình'),second('Học kỳ',1,1,3)],
 'Cố định câu lệnh có hai vị trí giữ chỗ.|Gắn dữ liệu theo đúng thứ tự tham số.|Đọc kết quả lọc trên bảng mẫu.',
 'SELECT id FROM mon WHERE ten = ? AND ky = ?',
 'Vị trí thứ nhất nhận tên môn, vị trí thứ hai nhận số học kỳ. Trình điều khiển SQL truyền giá trị tách khỏi mẫu câu.',
 'Truy vấn tham số hóa giữ cấu trúc câu lệnh do chương trình định nghĩa. Trong bài, phép lọc minh họa kết quả của một truy vấn đã cố định, không thực thi nội dung nhập như mã.|Tham số ở đây dành cho giá trị. Khi giao diện cần chọn cột sắp xếp, chương trình ánh xạ lựa chọn tới danh sách tên cột cố định. Vẫn kiểm tra quyền truy cập dữ liệu riêng.',
 ['Ô giữ chỗ thứ hai trong mẫu nhận dữ liệu gì?','Số học kỳ|Tên cột|Tên bảng','Thứ tự dấu hỏi tương ứng với ten rồi ky.'],
 ['Cùng tên khác kỳ',{x:1,y:2},'Bảng có hai dòng Cấu trúc dữ liệu ở kỳ 1 và kỳ 2. Gắn đúng tên đó và học kỳ 2 vào mẫu có AND. Bao nhiêu dòng khớp?','1|2|0'],
 ({x,y})=>{
  const names=['Cơ sở dữ liệu','Cấu trúc dữ liệu','Lập trình'],a=[[1,0,2],[2,1,1],[3,1,2],[4,2,1]]
  const match=a.filter(([,s,k])=>s===x&&k===y)
  return [
   ['Chuẩn bị mẫu 2 tham số',`Cố định bảng môn và hai điều kiện bằng nhau. Bảng mẫu có 4 hàng, tên được chọn là “${names[x]}”.`,table([['Mã','Tên','Kỳ'],...a.map(([i,s,k])=>[i,names[s],k])]),2],
   ['Bind(1, tên), Bind(2, kỳ)',`Tham số 1 nhận “${names[x]}”. Tham số 2 nhận số ${y}, thứ tự hai vị trí không đổi.`,table([['Vị trí','Giá trị'],[1,names[x]],[2,y]]),y],
   ['So hai điều kiện',`Có ${match.length} hàng đúng đồng thời tên và kỳ ${y}. ${match.length?'Mã kết quả là '+match[0][0]+'.':'Không có dòng thỏa mãn.'}`,bars(['Đúng tên','Cả hai'],[a.filter(r=>r[1]===x).length,match.length],1),match.length]
  ]
 },{results:['Số tham số','Học kỳ được chọn','Số hàng khớp'],
    needs:[711,763],alias:'parameterized query prepared statement binding truy vấn tham số'})

teach(766,'Nhật ký kiểm toán đủ dùng',
 'Cần biết một lần duyệt có thành công mà không giữ nội dung hồ sơ trong log. Phải ghi những trường nào?',
 [choose('Chế độ ghi','Chỉ kết quả','Đủ trường','Kèm nội dung'),second('Số sự kiện',12,1,30)],
 'Chọn câu hỏi cần truy vết.|So trường đã ghi với bốn trường yêu cầu.|Tìm trường thiếu và nội dung dư.',
 'đủ theo mẫu = có mốc giờ, mã vai, thao tác, kết quả và không chứa nội dung',
 'Kiểm tra từng trường cần có, sau đó kiểm tra riêng thông tin không nên đưa vào nhật ký.',
 'Mẫu sự kiện dùng mốc giờ, mã vai giả, tên thao tác và kết quả. Tình huống chỉ cần thống kê theo vai, không truy danh tính thật. Tránh ghi nội dung hồ sơ, thông tin đăng nhập hay vật liệu khóa.|Yêu cầu kiểm toán thực tế có thể cần mã tác nhân được bảo vệ và mã tương quan. Áp chính sách giới hạn truy cập, bảo toàn nhật ký, đồng bộ thời gian và thời hạn lưu.',
 ['Thêm toàn bộ hồ sơ có luôn làm nhật ký tốt hơn không?','Không|Có|Chỉ khi log ít dòng','Nội dung bổ sung có thể làm lộ thông tin ngoài mục tiêu kiểm toán.'],
 ['Thống kê không lưu hồ sơ',{x:1,y:15},'Với 15 sự kiện, mỗi sự kiện chỉ giữ bốn trường cần thiết, tổng số ô dữ liệu trong log là bao nhiêu?','60|75|15'],
 ({x,y})=>{
  const fields=['Giờ','Vai','Thao tác','Kết quả','Nội dung'],a=[fields.slice(3,4),fields.slice(0,4),fields][x]
  const extra=+(x===2),miss=x?0:3,n=y*a.length
  return [
   ['Mục tiêu = 4 trường',`Cần trả lời 4 câu hỏi về thời điểm, vai, thao tác và kết quả cho ${y} sự kiện mẫu.`,table([['Giờ','Vai','Việc','Kết quả'],['09:15','GV','Duyệt','Đạt']]),4],
   ['Kiểm tra từng trường',`Mỗi sự kiện hiện có ${a.length} trường, thiếu ${miss} trường bắt buộc và thừa ${extra} trường nội dung.`,table([['Trường','Có ghi'],...fields.map(s=>[s,a.includes(s)?'Có':'Không'])]),a.length],
   ['Số ô = sự kiện × trường',`Nhật ký có ${y} × ${a.length} = ${n} ô. ${x===1?'Đủ theo chính sách mẫu.':extra?'Cần bỏ phần nội dung.':'Chưa đủ thông tin truy vết.'}`,bars(['Cần','Đã ghi'],[4*y,n],1),n]
  ]
 },{results:['Số trường cần có','Số trường mỗi sự kiện','Tổng số ô nhật ký'],
    needs:[747,748,762],alias:'audit logging accountability privacy by design'})

teach(767,'Mục tiêu khôi phục dữ liệu và dịch vụ',
 'Bản sao gần nhất cách lúc xảy ra sự cố 12 phút, hệ thống chạy lại sau 40 phút. Đây là một hay hai chỉ tiêu khác nhau?',
 [number('Tuổi bản sao (phút)',12,0,60),second('Khôi phục (phút)',40,0,120,5)],
 'Tính khoảng dữ liệu có thể bị mất.|Đo thời gian ngừng phục vụ.|So riêng với RPO và RTO.',
 'mất dữ liệu theo thời gian ≤ RPO     thời gian khôi phục ≤ RTO',
 'RPO đặt mục tiêu cho khoảng dữ liệu có thể mất tính lùi từ sự cố. RTO đặt mục tiêu cho thời gian khôi phục sau sự cố.',
 'Giả sử chỉ có thể khôi phục đến bản sao tốt cuối, không có nhật ký mới hơn. Mục tiêu minh họa là RPO 15 phút và RTO 60 phút. Thời gian đo bằng cùng một đồng hồ.|Một bản sao mới không bảo đảm khôi phục nhanh. Cần kiểm tra cả tính sử dụng được của bản sao, quy trình phục hồi và thời gian kiểm chứng dịch vụ.',
 ['Bản lưu cách sự cố 5 phút nhưng cần 90 phút để phục vụ lại. Vi phạm mục tiêu nào của bài?','RTO|RPO|Cả hai','5 không vượt 15, còn 90 vượt 60.'],
 ['Đánh giá lần khôi phục',{x:20,y:60},'Bản tốt cuối cách sự cố 20 phút, dịch vụ phục hồi sau 60 phút. RPO tối đa 15 phút, RTO tối đa 60 phút. Có mấy mục tiêu đạt?','1|0|2'],
 ({x,y})=>{
  const a=x<=15,b=y<=60,n=+a + +b
  return [
   ['RPO mục tiêu = 15 phút',`Khoảng chưa có bản lưu là ${x} phút, ${a?'không vượt':'vượt'} mục tiêu mất dữ liệu 15 phút.`,bars(['Khoảng mất','RPO'],[x,15]),x],
   ['RTO mục tiêu = 60 phút',`Từ lúc dừng tới lúc phục vụ trở lại là ${y} phút. So với giới hạn 60 phút thì ${b?'đạt':'chưa đạt'}.`,bars(['Thực tế','RTO'],[y,60]),y],
   ['Chấm từng mục tiêu',`Đạt ${n}/2 mục tiêu. Khoảng dữ liệu chưa có bản lưu và thời gian khôi phục nằm ở hai phía của mốc sự cố.`,table([['Mục tiêu','Phút','Đạt'],['RPO',x,a?'Có':'Không'],['RTO',y,b?'Có':'Không']]),n]
  ]
 },{results:[['Khoảng mất dữ liệu','phút'],['Thời gian khôi phục','phút'],'Số mục tiêu đạt'],
    needs:[745,735],alias:'RPO recovery point objective RTO recovery time disaster recovery'})

teach(768,'Diễn tập khôi phục bản sao',
 'Đã có ba bản lưu nhưng cần chọn mốc gần nhất thực sự khôi phục được. Một tệp kiểm tra đúng dấu băm đã đủ chưa?',
 [choose('Bản mới nhất','Đạt cả hai','Lỗi kiểm tra dữ liệu','Chưa khôi phục thử'),opt('y','Bản giữa','Đạt cả hai','Chưa khôi phục thử')],
 'Đối chiếu bản lưu với bản kê tin cậy.|Xét kết quả khôi phục thử trong môi trường riêng.|Chọn mốc mới nhất đạt đủ hai điều kiện.',
 'đủ điều kiện = khớp bản kê ∧ phục hồi thử đạt     chọn tuổi nhỏ nhất',
 'Chỉ xét các bản qua cả hai phép kiểm. Trong số đó lấy bản có tuổi nhỏ nhất tính đến thời điểm cần khôi phục.',
 'Kiểm tra tính toàn vẹn của tệp và khả năng mở lại hệ thống là hai việc khác nhau. Giả sử các bản ở 5, 20, 45 phút trước sự cố và bản 45 phút luôn đạt. Diễn tập dùng dữ liệu giả, môi trường tách biệt, kiểm tra cả ràng buộc và đầu ra mẫu.|Đối chiếu mốc chọn với RPO và đo thời gian diễn tập so với RTO. Nếu chưa đạt, cần điều chỉnh cách sao lưu, theo dõi và thử lại quy trình. Bài chỉ chọn bản, không ghi đè dữ liệu.',
 ['Một bản khớp dấu băm nhưng chưa từng được khôi phục thử có đạt cả hai điều kiện của bài không?','Chưa|Đạt|Chỉ cần còn mới','Chưa có bằng chứng rằng có thể phục hồi và kiểm tra ứng dụng từ bản ấy.'],
 ['Chọn bản có bằng chứng đầy đủ',{x:2,y:0},'Bản 5 phút chưa thử khôi phục, bản 20 và 45 phút đều khớp bản kê và phục hồi thử đạt. Bản đạt gần nhất bao nhiêu phút tuổi?','20|5|45'],
 ({x,y})=>{
  const ages=[5,20,45],ok=[x!==1,true,true],tested=[x===0,!y,true],idx=ages.findIndex((_,i)=>ok[i]&&tested[i])
  const rows=ages.map((age,i)=>[age,ok[i]?'Khớp':'Lỗi',tested[i]?'Đạt':ok[i]?'Chưa thử':'Dừng'])
  return [
   ['Kiểm tra tệp',`Ba bản lưu có tuổi 5, 20, 45 phút. ${ok.filter(Boolean).length} bản khớp bản kê đã xác thực.`,bars(ages,ok.map(Number)),ok.filter(Boolean).length],
   ['Kiểm tra khôi phục thử',`Trong nhóm bản kê khớp, có ${tested.filter(Boolean).length} bản phục hồi thử đạt. Bản 45 phút luôn có đủ bằng chứng.`,table([['Tuổi','Bản kê','Thử'],...rows]),tested.filter(Boolean).length],
   ['min(tuổi bản đạt)',`Chọn bản ${ages[idx]} phút, gần nhất trong số bản đủ điều kiện. Với RPO 15 phút, mốc này ${ages[idx]<=15?'đạt':'chưa đạt'} mục tiêu.`,table([['Tuổi','Bản kê','Thử'],...rows],idx+1),ages[idx]]
  ]
 },{results:['Bản khớp bản kê','Bản thử khôi phục đạt',['Tuổi bản đạt mới nhất','phút']],
    needs:[767,749,735],alias:'backup restore disaster recovery test continuity diễn tập khôi phục'})
