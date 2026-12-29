teach(745,'Bí mật, toàn vẹn và sẵn sàng',
 'Một trường lưu hồ sơ và lịch học. Trong từng sự cố giả định, thuộc tính nào của thông tin cần được khôi phục trước?',
 [choose('Tình huống','Bản in sai nơi','Sai số liệu','Không mở được'),opt('y','Tài liệu','Lịch nội bộ','Bảng điểm mẫu')],
 'Xác định tài sản cần bảo vệ.|Kiểm tra quyền xem, độ đúng và khả năng truy cập.|Chọn mục tiêu cần xử lý trực tiếp.',
 'C = bí mật     I = toàn vẹn     A = sẵn sàng',
 'Bí mật giới hạn ai được xem. Toàn vẹn yêu cầu dữ liệu đúng và không bị thay đổi ngoài ý muốn. Sẵn sàng là có thể dùng khi cần.',
 'Ba mục tiêu thường gọi là bộ ba CIA. Bài cô lập một tác động trực tiếp trong mỗi tình huống. Ví dụ nhầm bản in làm thông tin đến người không được phép xem, dù nội dung còn nguyên.|Trong thực tế một sự cố có thể ảnh hưởng nhiều mục tiêu. Cần xác định đối tượng, mức ưu tiên và hành động giảm tác động phù hợp với chính sách.',
 ['Một bản ghi bị nhập sai nhưng vẫn đọc được liên quan trực tiếp tới mục tiêu nào?','Toàn vẹn|Sẵn sàng|Dung lượng','Giá trị sai làm mất độ tin cậy của thông tin.'],
 ['Bảng điểm trước hạn nộp',{x:2,y:1},'Bảng điểm mẫu vẫn nguyên vẹn, chỉ đúng người được phép xem, nhưng giáo viên không thể mở trước hạn. Mục tiêu nào bị ảnh hưởng trực tiếp?','Sẵn sàng|Toàn vẹn|Bí mật'],
 ({x,y})=>{
  const names=['Bí mật','Toàn vẹn','Sẵn sàng'],asset=y?'Bảng điểm mẫu':'Lịch nội bộ'
  const fact=['Bản in được chuyển nhầm tới người ngoài nhóm.',y?'Có một điểm được nhập sai.':'Số tiết trên lịch sai so với bản gốc.','Người có quyền không thể mở đúng lúc.'][x]
  const fix=['Thu hồi bản in và xử lý việc chia sẻ sai theo quy trình.','So với bản đã duyệt rồi sửa có ghi vết.','Phục hồi khả năng phục vụ và kiểm tra lại.'][x]
  return [
   ['Chọn phạm vi',`${asset} cần bảo vệ cả 3 mục tiêu. ${fact}`,flow([asset,'Sự cố','Tác động'],0),3],
   ['Xét C, I, A',`Đối chiếu ba tiêu chí, vị trí ${x+1} chưa đạt trong tình huống giả định này.`,table([['Mục tiêu','Kết quả'],...names.map((v,i)=>[v,i===x?'Bị ảnh hưởng':'Đạt'])],1+x),x+1],
   ['Chọn ưu tiên',`Mục tiêu trực tiếp là “${names[x]}”. ${fix}`,flow(names,x,[]),names[x]]
  ]
 },{results:['Số mục tiêu bảo vệ','Vị trí mục tiêu bị ảnh hưởng','Mục tiêu ưu tiên'],
    alias:'CIA confidentiality integrity availability an toàn thông tin'})

teach(746,'Ước lượng tổn thất và chi phí phòng ngừa',
 'Có nên thêm quy trình kiểm tra bản sao lưu? So chi phí mỗi năm với mức tổn thất kỳ vọng có thể tránh.',
 [number('Rủi ro năm (%)',20,0,50,5),second('Chi phí (triệu)',1,0,5)],
 'Tính tổn thất kỳ vọng ban đầu.|Giảm một nửa xác suất sự cố trong mô hình.|Trừ chi phí để tính lợi ích ròng.',
 'lợi ích ròng = (p cũ − p mới) × thiệt hại − chi phí',
 'Nhân độ giảm xác suất sự cố với thiệt hại mỗi lần. Trừ chi phí cùng kỳ và cùng đơn vị tiền.',
 'Giả sử mỗi năm có tối đa một sự cố, mỗi lần thiệt hại 20 triệu đồng. Một biện pháp giả định làm xác suất giảm một nửa. Số liệu chỉ để thực hành cách đặt giả định.|Kỳ vọng dài hạn không phải mức thiệt hại tối đa. Khi ra quyết định còn phải xét quyền riêng tư, quy định bắt buộc, độ tin cậy của ước lượng và rủi ro không chấp nhận được.',
 ['Kỳ vọng 2 triệu một năm có nghĩa năm nào cũng mất đúng 2 triệu không?','Không|Có|Chỉ năm nhuận','Kỳ vọng là trung bình theo xác suất của các kết quả khác nhau.'],
 ['Mức tiết kiệm trong một năm',{x:30,y:2},'Một sự cố gây thiệt hại 20 triệu đồng. Xác suất xảy ra trong năm giảm từ 30% xuống 15% nhờ biện pháp giá 2 triệu mỗi năm. Lợi ích ròng kỳ vọng trong năm là bao nhiêu triệu đồng?','1|3|4'],
 ({x,y})=>{
  const a=x/5,b=a/2,gain=a-b-y
  return [
   ['Tổn thất = 20p',`Trước phòng ngừa, mức kỳ vọng là 20 × ${x}% = ${value(a)} triệu đồng mỗi năm.`,bars(['Thiệt hại','Kỳ vọng'],[20,a],1),a],
   ['p mới = p/2',`Xác suất còn ${value(x/2)}%. Tổn thất kỳ vọng sau biện pháp là ${value(b)} triệu, chưa tính chi phí.`,bars(['Trước','Sau'],[a,b],1),b],
   ['Lợi ích = trước − sau − phí',`Lấy ${value(a)} − ${value(b)} − ${y} được ${value(gain)} triệu đồng lợi ích ròng kỳ vọng. ${gain<0?'Chi phí vượt phần tránh được.':'Chi phí không vượt phần tránh được.'}`,bars(['Tránh được','Chi phí','Ròng'],[b,y,gain],2),gain]
  ]
 },{results:[['Tổn thất trước','triệu đồng/năm'],['Tổn thất sau','triệu đồng/năm'],['Lợi ích ròng','triệu đồng/năm']],
    needs:[745,612],alias:'risk expected loss risk treatment quản lý rủi ro'})

teach(747,'Giảm dữ liệu theo mục đích',
 'Một báo cáo thống kê lượt đăng ký theo môn cần những cột nào? Tách dữ liệu dùng để tính khỏi dữ liệu được công bố.',
 [choose('Mục tiêu','Đếm lượt','Đếm người khác nhau','Điểm trung bình'),second('Số bản ghi',40,10,100,10)],
 'Liệt kê thuộc tính nguồn.|Chọn trường tối thiểu để nhóm và tính.|Chỉ xuất kết quả gộp theo môn.',
 'số ô loại khỏi đầu vào tính = số hàng × số cột bỏ',
 'Mỗi hàng có bốn trường. Nhân số trường không dùng trong phép tính với số bản ghi để đo phần được loại khỏi bản trích.',
 'Dữ liệu tổng hợp gồm mã môn, mã người học giả lập, điểm và ghi chú. Mỗi hàng là một lượt, có thể có nhiều lượt mỗi người. Với đếm lượt theo môn chỉ cần mã môn và số hàng.|Giảm trường đưa vào xử lý và hạn chế trường công bố là hai bước riêng. Báo cáo tổng hợp chưa chắc vô danh nếu nhóm có quá ít người. Ví dụ không dùng hồ sơ thật.',
 ['Có cần ghi chú để tính trung bình điểm từng môn không?','Không|Luôn cần|Chỉ khi có mười hàng','Chỉ cần trường nhóm môn và trường điểm theo quy ước của bài.'],
 ['Trích dữ liệu đăng ký',{x:1,y:60},'Có 60 lượt với bốn cột. Chỉ giữ mã môn và mã người giả để đếm người khác nhau theo môn. Loại bao nhiêu ô dữ liệu khỏi bản trích?','120|60|240'],
 ({x,y})=>{
  const keep=['Môn',...([[],['Mã người'],['Điểm']][x])],n=y*(4-keep.length)
  return [
   ['Nguồn có 4 trường',`Có ${y} hàng với 4 cột giả lập. Bản nguồn chứa ${y*4} ô trước khi rút gọn.`,flow(['Môn','Mã người','Điểm','Ghi chú'],0,[]),4*y],
   ['Chọn cột dùng khi tính',`Cần ${keep.length} cột để ${['đếm lượt','đếm người phân biệt','lấy điểm trung bình'][x]}, gồm ${keep.join(' và ')}. Ghi chú không tham gia.`,flow(keep,0,[]),keep.length],
   ['Xuất môn và kết quả gộp',`Đã bỏ ${y} × ${4-keep.length} = ${n} ô khỏi đầu vào. Kết quả chỉ công bố môn và giá trị tổng hợp khi thỏa chính sách.`,bars(['Giữ','Bỏ'],[y*keep.length,n],1),n]
  ]
 },{results:['Số ô nguồn','Số cột cần dùng','Số ô loại khỏi đầu vào'],
    needs:[745,712,719],alias:'privacy data minimization giới hạn mục đích riêng tư'})


teach(748,'Thời hạn lưu trữ dữ liệu',
 'Bản ghi đến đúng ngày hết hạn phải được xử lý ra sao nếu có một yêu cầu lưu giữ hợp lệ?',
 [number('Thời hạn (ngày)',30,10,60,10),opt('y','Bản D','Bình thường','Tạm giữ')],
 'Xem tuổi từng bản ghi.|Đánh dấu bản đủ hạn.|Loại trường hợp đang có quyết định tạm giữ.',
 'đưa vào diện xử lý ⇔ tuổi ≥ hạn và không có yêu cầu giữ',
 'So tuổi từng bản ghi với thời hạn đã định cho loại dữ liệu này. Tách các ngoại lệ trước khi lập danh sách.',
 'Chính sách lưu trữ xác định mục đích, thời hạn và trách nhiệm cho mỗi loại dữ liệu. Bốn bản ghi giả có tuổi 5, 15, 30 và 60 ngày. Ngưỡng chỉ minh họa, không phải thời hạn pháp lý.|Mô phỏng chỉ lập danh sách cần xử lý theo chính sách, không xóa dữ liệu. Cần xét cả bản sao, lịch sao lưu, nghĩa vụ lưu giữ và bằng chứng thực hiện.',
 ['Đúng ngày hết hạn và không có ngoại lệ, quy tắc mẫu xếp vào đâu?','Diện cần xử lý|Giữ vô thời hạn|Tự nhân bản','Dấu lớn hơn hoặc bằng bao gồm cả mốc hạn.'],
 ['Có một ngoại lệ được phê duyệt',{x:30,y:1},'A, B, C, D lần lượt 5, 15, 30, 60 ngày tuổi. Ngưỡng từ 30 ngày, riêng D có yêu cầu giữ. Còn mấy bản thuộc diện xử lý?','1|2|3'],
 ({x,y})=>{
  const a=[5,15,30,60],names=[...'ABCD'],due=a.map(v=>+(v>=x)),actual=due.map((t,i)=>+(t&&!(i===3&&y)))
  return [
   ['Tuổi theo ngày',`So 4 bản ghi A đến D với ngưỡng ${x} ngày. Bản lâu nhất là D, đã lưu 60 ngày.`,bars(names,a,3),60],
   ['tuổi ≥ '+x,`Có ${sum(due)} bản đạt hoặc vượt ${x} ngày, đánh dấu 1 trước khi xét ngoại lệ.`,bars(names,due),sum(due)],
   ['Bỏ qua bản tạm giữ',`D ${y?'đang có quyết định giữ':'không có ngoại lệ'}. Danh sách cuối gồm ${sum(actual)} bản cần xử lý theo quy trình.`,bars(names,actual),sum(actual)]
  ]
 },{results:[['Tuổi bản lâu nhất','ngày'],'Số bản đến hạn','Số bản được xóa'],
    needs:[747,577],alias:'retention storage limitation governance vòng đời dữ liệu'})

teach(749,'Đối chiếu dấu băm của tệp phát hành',
 'Trước khi dùng một tệp tải về, ta có kết quả SHA-256 và một bản kê. Phải kiểm tra gì ngoài phép so hai chuỗi?',
 [choose('Kết quả so','Trùng','Khác'),opt('y','Bản kê','Đã xác thực','Chưa rõ nguồn')],
 'Xác định đúng tệp, phiên bản và thuật toán.|So kết quả với bản kê tương ứng.|Kiểm tra nguồn bản kê trước khi chấp nhận.',
 'đạt kiểm tra này = trùng dấu băm ∧ bản kê đã xác thực',
 'Tệp phải có cùng kết quả băm với mốc tham chiếu đúng phiên bản. Mốc đó phải được nhận từ nguồn đã xác minh.',
 'SHA-256 cho dấu băm dài 256 bit. Có thể đối chiếu tệp bằng thư viện chuẩn. Bài dùng hai trạng thái của một phép so đã thực hiện, không dùng chuỗi rút gọn làm bằng chứng.|Dấu băm không tự xác nhận danh tính người phát hành và không mã hóa tệp. Bản kê có thể được xác minh bằng chữ ký và khóa đã gắn với nhà phát hành qua một kênh tin cậy.',
 ['Hai dấu băm trùng nhau có tự cho biết ai phát hành không?','Không|Có|Chỉ với tệp nhỏ','Danh tính là thuộc tính của nguồn tham chiếu đã được xác thực.'],
 ['Một bản kê chưa rõ nguồn',{x:0,y:1},'SHA-256 của tệp khớp với bản kê nhưng chưa xác minh nguồn bản kê. Theo quy tắc yêu cầu cả hai điều kiện, nên kết luận gì?','Chờ xác minh|Đã đủ điều kiện|Tệp chắc chắn khác'],
 ({x,y})=>{
  const outcome=x?'Không khớp':y?'Chờ xác minh':'Đã đủ điều kiện'
  return [
   ['SHA-256 → 32 byte',`Kết quả băm có 256 bit, tương ứng 32 byte. Chọn đúng bản kê ${y?'chưa xác minh nguồn':'đã xác minh nguồn'} của phiên bản này.`,flow(['Tệp','SHA-256','32 byte'],1),32],
   ['So với mốc tham chiếu',`Đối chiếu đầy đủ cả 32 byte, kết quả ${x?'khác mốc tham chiếu':'trùng mốc tham chiếu'}. Phép so chưa xác nhận tác giả.`,bars(['Khớp','Nguồn rõ'],[1-x,1-y],0),1-x],
   ['Kết hợp hai điều kiện',`Kiểm tra đạt ${2-x-y}/2 điều kiện. Kết luận cho bước đối chiếu là “${outcome}”.`,flow(['So dấu băm','Xét nguồn',outcome],2),outcome]
  ]
 },{results:[['Độ dài dấu băm','byte'],['Khớp bản tham chiếu','flag'],'Kết quả đối chiếu'],
    needs:[745,704],alias:'SHA-256 integrity digest manifest checksum Web Crypto'})

teach(750,'Bố cục một gói mã hóa có xác thực',
 'Khi lưu bản mã AES-GCM, tại sao gói lưu dài hơn thông điệp? Tách phần dữ liệu, IV và thẻ xác thực.',
 [number('Dữ liệu (byte)',32,0,128,8),second('Số gói',1,1,6)],
 'Ghi nhận số byte đầu vào.|Tính phần Web Crypto trả về.|Lưu cùng IV riêng cho từng gói.',
 'gói = 12 byte IV + n byte bản mã + 16 byte thẻ',
 'Dùng IV 96 bit và thẻ 128 bit trong ví dụ. AES-GCM không thêm phần đệm khối vào độ dài dữ liệu.',
 'AES-GCM là cơ chế mã hóa có xác thực. Với Web Crypto, kết quả mã hóa gồm bản mã và thẻ nối sau. Bài cộng thêm IV lưu bên cạnh, bỏ qua tiêu đề và chi phí chuyển thành văn bản.|Mỗi lần mã hóa phải có IV duy nhất dưới cùng khóa, tuân thủ giới hạn sử dụng của thư viện và tiêu chuẩn. Chỉ dùng dữ liệu sau khi xác thực thành công. Phép đếm kích thước này không thực hiện mã hóa.',
 ['Với thông điệp rỗng, gói mẫu gồm IV và thẻ dài mấy byte?','28|0|16','Vẫn có IV 12 byte và thẻ 16 byte.'],
 ['Hai thông điệp ngắn',{x:24,y:2},'Mỗi thông điệp có 24 byte. Mỗi gói AES-GCM giữ bản mã cùng độ dài, IV 12 byte và thẻ 16 byte. Lưu hai gói riêng cần bao nhiêu byte?','104|76|80'],
 ({x,y})=>{
  const web=x+16,total=y*(web+12)
  return [
   ['n = '+x+' byte',`Có ${y} thông điệp, mỗi thông điệp ${x} byte trước khi mã hóa. Dùng thẻ 128 bit và IV 96 bit.`,bars(['Dữ liệu','IV','Thẻ'],[x,12,16]),x],
   ['C || T',`Mỗi lần mã hóa, Web Crypto trả ${x} byte bản mã và 16 byte thẻ, tổng ${web} byte.`,flow(['Bản mã '+x,'Thẻ 16','Tổng '+web],2),web],
   ['Lưu IV || C || T',`Kèm IV 12 byte riêng cho mỗi gói, tổng dung lượng là ${y} × (${web} + 12) = ${total} byte.`,bars(['IV','Bản mã','Thẻ'],[12*y,x*y,16*y]),total]
  ]
 },{results:[['Dữ liệu ban đầu','byte'],['Bản mã và thẻ','byte'],['Cả gói','byte']],
    needs:[745,653],alias:'AEAD AES-GCM WebCrypto authenticated encryption IV tag mã hóa đối xứng'})

teach(751,'Vòng đời và phiên bản khóa',
 'Bắt đầu dùng phiên bản khóa mới cho tài liệu mới. Những tài liệu đã mã hóa trước đó có tự chuyển sang phiên bản mới không?',
 [number('Tệp còn ở K1',6,1,12),second('Hạn mức chuyển',2,0,12)],
 'Kiểm kê theo mã phiên bản khóa.|Đưa dữ liệu mới sang K2 và chuyển các tệp được phép.|Đếm số tệp cũ còn phụ thuộc K1.',
 'còn ở K1 = max(0, N − số có thể chuyển)',
 'Trừ số tệp đã chuyển và kiểm tra thành công khỏi số cần chuyển. Việc đổi mặc định chỉ tác động lên lần ghi mới.',
 'Hai tên K1 và K2 là mã phiên bản giả lập. Hệ thống quản lý khóa có thể dừng dùng phiên bản cũ để mã hóa mới và chỉ cho phép giải mã theo chính sách trong giai đoạn chuyển tiếp.|Không quyết định hủy khóa chỉ dựa trên đếm tài liệu đang hoạt động. Cần xét bản sao lưu, lưu trữ dài hạn, nghĩa vụ khôi phục, phê duyệt và quy trình của hệ thống quản lý khóa.',
 ['Đổi khóa mặc định sang K2 làm tệp cũ dưới K1 đổi theo ngay không?','Không|Có|Chỉ khi tên giống','Dữ liệu đã lưu không được tự viết lại bởi thao tác đổi mặc định.'],
 ['Kiểm kê sau một lượt chuyển',{x:9,y:4},'Có 9 tài liệu còn ở K1, trong lượt này chuyển và kiểm tra thành công 4 tài liệu sang K2. Còn bao nhiêu tài liệu ở K1?','5|4|0'],
 ({x,y})=>{
  const n=Math.min(x,y),left=x-n
  return [
   ['Kiểm kê phiên bản',`${x} tệp hiện phụ thuộc K1. K2 đang là phiên bản dành cho lần ghi mới. Hạn mức lượt này là ${y} tệp.`,bars(['K1','K2'],[x,0]),x],
   ['Chuyển = min(N, hạn mức)',`Chỉ tính tệp đã chuyển và kiểm tra xong. Có min(${x}, ${y}) = ${n} tệp chuyển thành công.`,flow(['K1','Kiểm tra '+n,'K2'],1),n],
   ['Còn = N − chuyển',`Sau lượt này còn ${x} − ${n} = ${left} tệp ở K1 trong danh mục. Cần kiểm kê cả bản lưu trước quyết định tiếp theo.`,bars(['K1','K2'],[left,n],0),left]
  ]
 },{results:['Tệp dùng khóa cũ','Tệp chuyển thành công','Tệp còn dùng khóa cũ'],
    needs:[750,748],alias:'key rotation KMS quản lý khóa lifecycle migration'})


teach(752,'Khóa dữ liệu và phong bì số',
 'Một báo cáo cần gửi cho nhiều người được phép đọc. Có nhất thiết lưu lại toàn bộ bản mã cho từng người không?',
 [number('Người nhận',3,1,8),second('Bản mã (KiB)',200,50,500,50)],
 'Mã hóa báo cáo một lần.|Dành một phần khóa đã được bảo vệ cho từng người.|Cộng kích thước các phần lưu riêng.',
 'tổng = cỡ bản mã dùng chung + N × cỡ phong bì khóa',
 'Trong ví dụ, mỗi phong bì khóa và thông tin đi kèm chiếm một KiB. Cộng phần này cho từng người nhận.',
 'Mã hóa phong bì dùng khóa dữ liệu để mã hóa nội dung. Một dịch vụ hoặc cơ chế bọc khóa chuẩn bảo vệ khóa dữ liệu theo quyền của từng người nhận. Kích thước một KiB là giả định kế toán của bài.|Cần xác minh danh tính, khóa công khai hoặc quyền sử dụng khóa trước khi cấp quyền. Thu hồi một quyền truy cập không thể lấy lại dữ liệu mà người nhận đã lưu trước đó.',
 ['Nếu chỉ thêm một người được phép đọc, chi phí tăng trong mô hình là gì?','Một phong bì khóa|Cả bản mã lần nữa|Không có byte nào','Nội dung dùng chung đã được lưu một lần, thêm phần cấp quyền riêng.'],
 ['Một bản mã nhiều người nhận',{x:5,y:300},'Lưu một bản mã chung 300 KiB và 5 phong bì, mỗi phong bì 1 KiB. Tổng cỡ lưu theo KiB là bao nhiêu?','305|1500|300'],
 ({x,y})=>[
  ['Lưu C một lần',`Bản mã dùng chung dài ${y} KiB, đã tính thông tin xác thực nội dung. Có ${x} người nhận được duyệt.`,bars(['Nội dung','Số bản'],[y,1]),y],
  ['Bọc khóa theo quyền',`Mỗi người có một phong bì khóa riêng 1 KiB. Phần cấp quyền tốn ${x} × 1 = ${x} KiB.`,bars(steps(x,i=>'N'+(i+1)),Array(x).fill(1)),x],
  ['Tổng = C + N',`Cộng ${y} KiB dùng chung và ${x} KiB cho các phong bì được ${x+y} KiB. Không nhân dung lượng tệp với số người.`,bars(['Tệp','Phong bì','Tổng'],[y,x,y+x],2),y+x]
 ],{results:[['Dữ liệu dùng chung','KiB'],['Phong bì khóa','KiB'],['Tổng dung lượng','KiB']],
    needs:[750,751],alias:'envelope encryption public key KMS recipient key wrapping bất đối xứng'})

teach(753,'Chữ ký số và danh tính người ký',
 'Thư viện báo chữ ký hợp lệ với một khóa công khai. Còn cần bằng chứng nào trước khi gắn tài liệu với đơn vị phát hành?',
 [choose('Chữ ký','Khớp','Không khớp'),opt('y','Nguồn khóa','Đã đối chiếu','Chưa rõ')],
 'Lấy đúng thông điệp, chữ ký và khóa công khai.|Kiểm tra chữ ký bằng thư viện.|Kiểm tra khóa đã gắn với nhà phát hành chưa.',
 'chấp nhận nguồn = Verify(pk, m, σ) và tin cậy liên kết khóa–danh tính',
 'Xác minh thông điệp và chữ ký với khóa công khai, rồi xét bằng chứng độc lập rằng khóa đó thuộc đúng nhà phát hành.',
 'Khóa riêng được dùng để ký, khóa công khai dùng để xác minh. Mô phỏng này nhận kết quả kiểm tra làm đầu vào. Trong phòng thực hành, trình duyệt ký và xác minh thật bằng Web Crypto với khóa tạm.|Kết quả khớp chỉ gắn thông điệp với khóa đang kiểm tra. Muốn quy cho một tổ chức cần nguồn khóa đáng tin, còn hiệu lực và đúng mục đích. Chữ ký không giữ bí mật nội dung.',
 ['Tài liệu được ký nhưng không mã hóa có buộc phải bí mật không?','Không|Có|Chỉ khi chữ ký đúng','Ký nhằm xác minh nguồn theo khóa và tính toàn vẹn. Muốn giữ bí mật cần biện pháp khác.'],
 ['Chữ ký đúng dưới khóa chưa rõ nguồn',{x:0,y:1},'Verify trả true nhưng chưa có căn cứ rằng khóa thuộc đơn vị phát hành. Có thể kết luận gì?','Khớp với khóa|Đã rõ danh tính|Thông điệp đã mã hóa'],
 ({x,y})=>{
  const verdict=x?'Không khớp':y?'Khớp với khóa':'Đủ hai kiểm tra'
  return [
   ['Nhận (pk, m, σ)',`Có đủ 3 đầu vào cho phép xác minh. Khóa công khai ${y?'chưa rõ nguồn':'đã được đối chiếu với nhà phát hành'}.`,flow(['Thông điệp','Chữ ký','Khóa công khai'],2,[]),3],
   ['Verify(pk, m, σ)',`Với khóa đang chọn, thư viện báo ${x?'false, không khớp':'true, khớp chữ ký'}. Đây mới là 1 trong 2 điều kiện.`,table([['Điều kiện','Trạng thái'],['Chữ ký',x?'Sai':'Đúng'],['Nguồn khóa',y?'Chưa rõ':'Đã rõ']],1),x?'false':'true'],
   ['Đối chiếu danh tính khóa',`Kết luận “${verdict}”. ${x?'Không chấp nhận tài liệu này.':y?'Chưa thể khẳng định đơn vị phát hành.':'Cả chữ ký và liên kết danh tính đều đạt trong giả định này.'}`,bars(['Chữ ký','Nguồn khóa'],[1-x,1-y]),verdict]
  ]
 },{results:['Số đầu vào',['Chữ ký hợp lệ','flag'],'Kết quả xác minh'],
    needs:[749,752],alias:'digital signature ECDSA verify authenticity trust public key'})

teach(754,'Chuỗi chứng thư và mốc hiệu lực',
 'Chứng thư của một dịch vụ có thể đang đúng hạn nhưng vẫn chưa đủ tin cậy. Những điều kiện nào còn cần kiểm tra?',
 [number('Ngày kiểm tra',12,1,30),opt('y','Đường tin cậy','Có','Chưa có')],
 'Lần đường chứng thư tới một điểm tin cậy.|So thời điểm kiểm tra với hai mốc của chứng thư lá.|Kết hợp hai kết quả.',
 'hợp lệ theo thời gian ⇔ notBefore ≤ t ≤ notAfter',
 'Trong ví dụ, hai đầu mút đều được tính. Điều kiện thời gian phải thỏa cùng các kiểm tra khác của chuỗi.',
 'Chứng thư liên kết danh tính và khóa công khai theo xác nhận của bên phát hành. Bài rút gọn ngày 5 và 20 thành hai thời điểm chính xác để kiểm tra hiệu lực của chứng thư lá.|Giả sử tên dịch vụ, mục đích sử dụng, chữ ký chuỗi và các ràng buộc còn lại đã được kiểm tra bằng thư viện chuẩn. Mô hình hai điều kiện không thay thế việc thẩm định chứng thư thật.',
 ['Đúng tại thời điểm notAfter, quy ước X.509 trong ví dụ cho biết gì?','Vẫn đúng hạn|Đã quá hạn|Chưa tới hạn','Khoảng hiệu lực tính cả thời điểm bắt đầu và kết thúc.'],
 ['Đúng hạn nhưng thiếu liên kết',{x:20,y:1},'Chứng thư hiệu lực từ mốc 5 tới 20 kể cả hai đầu. Đúng mốc 20, chưa có đường tin cậy. Có mấy điều kiện đạt trong hai điều kiện này?','1|0|2'],
 ({x,y})=>{
  const valid=+(x>=5&&x<=20),n=valid+1-y
  return [
   ['Lá → trung gian → gốc tin cậy',`Bài xét 2 điều kiện. ${y?'Chưa có':'Đã có'} đường xác thực đến điểm tin cậy trong cấu hình hiện tại.`,flow(['Lá','Trung gian',y?'Thiếu căn cứ':'Gốc tin cậy'],2),1-y],
   ['5 ≤ t ≤ 20',`Thời điểm ${x} ${valid?'nằm trong khoảng đóng [5, 20]':x<5?'sớm hơn thời điểm 5':'muộn hơn thời điểm 20'}.`,bars(['Bắt đầu','Hiện tại','Kết thúc'],[5,x,20],1),valid],
   ['Yêu cầu cả hai',`Có ${n}/2 điều kiện đạt. ${n===2?'Đủ hai kiểm tra đang xét.':'Chưa thể chấp nhận theo quy tắc mẫu.'}`,bars(['Chuỗi','Thời hạn'],[1-y,valid]),n]
  ]
 },{results:[['Có đường tin cậy','flag'],['Còn hiệu lực','flag'],'Số điều kiện đạt'],
    needs:[753],alias:'PKI X.509 certificate chain trust anchor expiration chứng chỉ'})

teach(755,'TLS và tên dịch vụ HTTPS',
 'Khi mở trang học tập, có đường chứng thư hợp lệ đã đủ để khẳng định đang nối tới đúng tên dịch vụ chưa?',
 [choose('Tên cần mở','hoc.example','sach.example'),opt('y','Tên trong SAN','hoc.example','sach.example','Cả hai')],
 'Lấy tên dịch vụ người dùng yêu cầu.|Đọc danh sách DNS-ID trong chứng thư.|Kiểm tra tên theo quy tắc của dịch vụ.',
 'tên yêu cầu ∈ tập DNS-ID được chấp nhận',
 'Trong bài chỉ dùng hai tên miền ASCII cụ thể, không ký tự đại diện. Kiểm tra tên cần mở có khớp một tên được chứng thư bao phủ.',
 'TLS cho HTTPS bảo vệ lưu lượng giữa các đầu cuối và thường xác thực máy chủ. Thư viện cần kiểm tra chuỗi tin cậy cùng tên dịch vụ trong Subject Alternative Name (SAN). Ví dụ giả sử các bước khác đã đạt.|Dùng tên miền dành cho ví dụ, không kết nối mạng thật. HTTPS không tự quyết định người dùng có được xem hồ sơ nào trong ứng dụng. Xem thêm bài TLS 1.3 để tính độ trễ bắt tay.',
 ['Nếu không có tên khớp với dịch vụ yêu cầu, nên làm gì?','Dừng kết nối|Mặc nhiên tin|Chỉ kiểm tra tốc độ','Không có căn cứ xác thực tên dịch vụ theo quy tắc này.'],
 ['Kiểm tra tên dịch vụ',{x:1,y:0},'Cần sach.example nhưng chứng thư chỉ có DNS-ID hoc.example. Giả sử chuỗi đạt, kiểm tra tên cho kết quả gì?','Không khớp|Khớp|Hai tên giống nhau'],
 ({x,y})=>{
  const names=['hoc.example','sach.example'],san=y===2?names:[names[y]],ok=san.includes(names[x])
  return [
   ['Tên tham chiếu',`Đích HTTPS cần xác thực là ${names[x]}. Tên tham chiếu đã được chọn trước khi đọc chứng thư.`,flow(['Trình duyệt',names[x]],1),names[x]],
   ['Đọc DNS-ID trong SAN',`Chứng thư có ${san.length} tên trong SAN gồm ${san.join(', ')}. Các bước xác thực khác giả sử đã đạt.`,table([['SAN'],...san.map(v=>[v])]),san.length],
   ['So khớp tên dịch vụ',`Tên ${names[x]} ${ok?'có trong danh sách, đạt kiểm tra tên':'không trùng tên nào, cần dừng kết nối'}.`,table([['Đích','Khớp tên'],[names[x],ok?'Có':'Không']],1),ok?'Khớp':'Không khớp']
  ]
 },{results:['Tên dịch vụ cần kiểm tra','Số tên trong chứng thư','Kết quả so tên'],
    needs:[754,325,322],alias:'HTTPS TLS 1.3 service identity SAN DNS-ID hostname verification'})

teach(756,'Chữ ký gắn với dãy byte nào?',
 'Hai chuỗi tiếng Việt nhìn giống nhau nhưng một chuỗi dùng dấu rời. Phải thống nhất cách biểu diễn trước khi ký như thế nào?',
 [choose('Nội dung nhận','NFC · á','NFD · a và dấu','Đổi thành à'),opt('y','Quy ước chung','Giữ nguyên byte','Đưa về NFC')],
 'Chọn biểu diễn đã thỏa thuận.|Mã hóa văn bản theo UTF-8.|So dữ liệu đưa vào ký và xác minh.',
 'm = UTF8(văn bản theo quy ước)     cùng m ⇔ cùng dãy byte',
 'Chữ ký số gắn với dữ liệu byte. Quy ước chuẩn hóa, nếu có, phải là một phần của định dạng trước cả lúc ký lẫn xác minh.',
 'Bản gửi là chữ á dạng NFC. Hai bên có thể dùng định dạng giữ nguyên byte hoặc đồng thuận chuẩn hóa NFC trước khi mã hóa. Ví dụ chỉ kiểm tra đầu vào byte, không dự đoán kết quả thư viện từ độ dài.|Với tài liệu thật cần tuân thủ đúng định dạng ký. Nếu chữ ký bao trùm tệp nguyên bản thì dùng đúng byte đã nhận, không tự sửa khoảng trắng, dấu hay cấu trúc.',
 ['Hai chuỗi mã hóa dài bằng nhau có chắc chứa cùng byte không?','Không|Có|Chỉ khi là UTF-8','Hai chữ khác nhau có thể cùng dùng hai byte UTF-8.'],
 ['Một chữ, hai cách ghi',{x:1,y:0},'Bên ký dùng á dạng NFC có 2 byte. Bên nhận giữ nguyên a và dấu sắc rời, 3 byte. Dữ liệu đưa vào xác minh có trùng không?','Khác byte|Trùng byte|Không thể đếm'],
 ({x,y})=>{
  const raw=['á','a\u0301','à'][x],s=y?raw.normalize('NFC'):raw
  const hex=s==='á'?['C3','A1']:s==='à'?['C3','A0']:['61','CC','81'],same=s==='á'
  return [
   ['Mẫu ký NFC: C3 A1',`Chữ á bên gửi có 2 byte. Đầu vào nhận có ${Array.from(raw).length} điểm mã trước khi áp dụng định dạng.`,table([['Bên','Điểm mã'],['Gửi',1],['Nhận',Array.from(raw).length]]),2],
   ['Chuyển thành UTF-8',`Theo quy ước ${y?'NFC':'giữ nguyên'}, dãy nhận là ${hex.join(' ')} trong hệ 16, dài ${hex.length} byte.`,flow(hex,hex.length-1,[]),hex.length],
   ['So toàn bộ dãy',`So C3 A1 với ${hex.join(' ')} cho kết quả ${same?'trùng từng byte':'khác byte'}. Cần xác minh chữ ký trên đúng dữ liệu quy định.`,table([['Đã ký','Nhận'],['C3 A1',hex.join(' ')]],1),same?'Trùng byte':'Khác byte']
  ]
 },{results:[['Dữ liệu đã ký','byte'],['Dữ liệu nhận được','byte'],'So sánh hai dãy'],
    needs:[753,653,654],alias:'canonicalization UTF-8 NFC signed bytes chuẩn hóa'})
