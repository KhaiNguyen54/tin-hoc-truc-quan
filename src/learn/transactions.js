const balances=(a,b)=>table([['Quỹ A','Quỹ B','Tổng'],[a,b,a+b]],1)
teach(733,'Giao dịch và bốn tính chất ACID',
 'Chuyển điểm thưởng từ quỹ A sang B gồm hai lần ghi. Nếu lỗi xuất hiện giữa chừng, làm sao bảo toàn tổng?',
 [number('Điểm chuyển',20,10,100,10),opt('y','Kết thúc','COMMIT','Lỗi sau trừ','ROLLBACK cả hai')],
 'Ghi lại số dư đầu giao dịch.|Trừ rồi cộng trong cùng giao dịch.|Cam kết hoặc hoàn tác trọn vẹn.',
 'A′ = A − d     B′ = B + d     A′ + B′ = A + B',
 'Một lần chuyển đúng làm quỹ này giảm bao nhiêu thì quỹ kia tăng bấy nhiêu. Nếu hủy, cả hai về trạng thái đầu.',
 'ACID gồm nguyên tử (tất cả hoặc không gì), nhất quán (giữ các bất biến nếu giao dịch đúng), cô lập (quy định tương tác giữa các giao dịch) và bền vững (giữ kết quả đã cam kết sau sự cố theo cam kết lưu trữ).|Bài cho xem cả trạng thái tạm bên trong giao dịch. Giao dịch khác không nhất thiết thấy các bước đó. Cơ sở dữ liệu không thể tự suy ra mọi quy tắc nghiệp vụ chưa được khai báo.',
 ['Tính chất nào đòi hai lần ghi cùng thành công hoặc cùng bị hủy?','Nguyên tử|Bền vững|Sắp xếp','Tính nguyên tử áp dụng lên toàn bộ giao dịch.'],
 ['Hoàn tác lần trừ dang dở',{x:30,y:1},'Quỹ A có 100 và B có 40. Đã trừ A 30 nhưng lỗi trước khi cộng cho B, giao dịch rollback. Cặp số dư cuối là gì?','(100; 40)|(70; 40)|(70; 70)'],
 ({x,y})=>{
  const a=y?100:100-x,b=y?40:40+x
  return [
   ['BEGIN',`Khởi đầu A có 100 và B có 40, tổng 140 điểm. Lệnh yêu cầu chuyển ${x} điểm.`,balances(100,40),140],
   ['A ← A − d',`Bên trong giao dịch, A tạm còn ${100-x}, B vẫn là 40. Tổng tạm bằng ${140-x}, thiếu đúng ${x} điểm.`,balances(100-x,40),100-x],
   [y===1?'ROLLBACK':y?'B ← B + d, ROLLBACK':'B ← B + d, COMMIT',`${['Cộng cho B và cam kết','Lỗi sau lần trừ, hủy giao dịch','Đã cộng nhưng hủy cả hai thay đổi'][y]}. Số dư cuối là ${pair(a,b)}, tổng trở lại 140.`,balances(a,b),pair(a,b)]
  ]
 },{results:[['Tổng ban đầu','điểm'],['Số dư tạm của A','điểm'],['Số dư cuối của A và B','điểm']],
    needs:[709],alias:'ACID transaction atomicity consistency isolation durability COMMIT ROLLBACK'})

teach(734,'Ghi nhật ký trước khi ghi trang',
 'Trang dữ liệu vừa sửa đang trong RAM. Cần đẩy nhật ký đến số thứ tự nào trước khi ghi trang xuống đĩa?',
 [number('LSN bền vững',40,0,100,10),second('LSN của trang',70,10,100,10)],
 'Xem số thứ tự thay đổi cuối trên trang.|Đọc mốc nhật ký đã lưu bền.|Tính phần còn thiếu trước khi đẩy trang.',
 'WAL yêu cầu flushedLSN ≥ pageLSN',
 'Chỉ ghi trang xuống đĩa sau khi phần nhật ký mô tả mọi thay đổi trên trang đó đã bền vững.',
 'Write-ahead logging (WAL) cung cấp thông tin cho phục hồi trước khi các thay đổi của trang được ghi bền. LSN là vị trí trên dòng nhật ký tăng dần. Ví dụ lấy hiệu vị trí theo đơn vị mô hình, không đếm số bản ghi.|Quy tắc ghi trang khác với điều kiện trả lời cam kết. Trong cấu hình cam kết đồng bộ, bản ghi cam kết cũng phải được lưu bền trước khi thông báo thành công.',
 ['Nếu hai mốc bằng nhau, đã thỏa điều kiện WAL cho trang này chưa?','Đã thỏa|Chưa|Cần log lớn gấp đôi','Vế trái chỉ cần lớn hơn hoặc bằng mốc của trang.'],
 ['Khoảng thiếu trong nhật ký',{x:50,y:80},'pageLSN = 80, flushedLSN = 50. Mốc log cần tiến thêm ít nhất bao nhiêu đơn vị vị trí để ghi trang?','30|80|130'],
 ({x,y})=>{
  const need=Math.max(0,y-x)
  return [
   ['pageLSN = '+y,`Bản trang trong RAM chứa thay đổi tới vị trí ${y}. Đây là mốc nhật ký tối thiểu cần bảo đảm.`,bars(['Trang','Nhật ký'],[y,x],0),y],
   ['flushedLSN = '+x,`Đã lưu bền nhật ký đến ${x}. So với pageLSN ${y}, điều kiện ghi trang ${need?'chưa thỏa':'đã thỏa'}.`,bars(['Trang','Nhật ký'],[y,x],1),x],
   ['max(0, pageLSN − flushedLSN)',`Cần tiến thêm max(0, ${y} − ${x}) = ${need} đơn vị trên dòng log. Mốc sau cùng ít nhất là ${Math.max(x,y)}.`,bars(['Trước','Cần thêm','Sau'],[x,need,Math.max(x,y)],1),need]
  ]
 },{results:['Vị trí nhật ký của trang','Vị trí đã lưu bền','Khoảng cần tiến thêm'],
    needs:[733,386],alias:'WAL write ahead logging log sequence number LSN'})

teach(735,'Phục hồi bằng REDO và UNDO',
 'Sau mất điện, trang có thể đã được ghi trước hoặc sau cam kết. Từ nhật ký đủ ảnh trước và sau, chọn giá trị nào để phục hồi?',
 [choose('Nhật ký','Có COMMIT','Thiếu COMMIT'),opt('y','Trang bền','Giá trị mới','Giá trị cũ')],
 'Đọc bản ghi trước 12 và sau 19.|Kiểm tra bản ghi COMMIT đã bền chưa.|Đối chiếu trang để xác định công việc còn lại.',
 'giá trị đích = 19 nếu đã cam kết, nếu không thì 12',
 'Trong ví dụ chỉ có một lần ghi. Dựa vào trạng thái giao dịch để chọn giá trị hợp lệ rồi so với trang trên đĩa.',
 'Giả sử hệ phục hồi cho phép đẩy trang chưa cam kết và không cần đẩy mọi trang khi cam kết. Khi đó có thể cần làm lại tác động đã cam kết (REDO) hoặc hoàn tác tác động chưa cam kết (UNDO).|Bài tính thay đổi ròng trên một trang, không mô phỏng đầy đủ các pha phục hồi như ARIES. Nhật ký không tự bảo vệ trước việc mất cả thiết bị chứa nó.',
 ['Thiếu COMMIT nhưng trang đã chứa 19 thì cần thay đổi ròng nào?','UNDO về 12|REDO 19|Tăng thêm 7','Không được giữ lại tác động chưa cam kết khi phục hồi xong.'],
 ['Cam kết trước khi đẩy trang',{x:0,y:1},'Nhật ký ghi 12 → 19 và COMMIT đã bền. Sau sự cố trang mới có 12. Cần thao tác nào để đạt trạng thái đúng?','REDO|UNDO|Không cần đổi'],
 ({x,y})=>{
  const disk=y?12:19,target=x?12:19,op=disk===target?'Không cần đổi':x?'UNDO':'REDO'
  return [
   ['LOG: trước 12, sau 19',`Nhật ký có ảnh trước 12 và sau 19. Khi khởi động lại, đĩa đang chứa ${disk}.`,bars(['Trước','Sau','Đĩa'],[12,19,disk],2),disk],
   ['Kiểm tra COMMIT',`${x?'Thiếu':'Tìm thấy'} bản ghi COMMIT bền vững. Giá trị cần thấy sau phục hồi là ${target}.`,flow(['Đọc log',x?'Dở dang':'Đã chốt','Đích '+target],1),target],
   ['So đĩa với đích',`So ${disk} trên đĩa và đích ${target}. ${op}${op==='Không cần đổi'?'.':' đưa trang về '+target+'.'} Đây là kết quả ròng của một lần ghi.`,bars(['Đĩa','Đích'],[disk,target],1),op]
  ]
 },{results:['Giá trị trên đĩa','Giá trị cần phục hồi','Hành động phục hồi'],
    needs:[734],alias:'crash recovery redo undo transaction log steal no force'})

teach(736,'Đọc bẩn và thay đổi bị hủy',
 'T1 ghi 90 rồi hủy. Giữa hai mốc ấy, T2 đọc được 90 hay vẫn thấy giá trị 60 đã cam kết?',
 [choose('Cách đọc','Chỉ bản đã chốt','Cho đọc bẩn'),opt('y','T1 kết thúc','Hủy','Cam kết')],
 'Đặt giá trị đã cam kết ban đầu.|Cho T2 đọc khi T1 chưa kết thúc.|So với giá trị sau khi T1 kết thúc.',
 'đọc bẩn = đọc một thay đổi chưa cam kết của giao dịch khác',
 'Sự kiện đọc diễn ra trước quyết định cuối. Dù T1 có cam kết sau đó, tại thời điểm đọc giá trị mới vẫn chưa được cam kết.',
 'Mức READ COMMITTED ngăn đọc bẩn. Ví dụ dùng cách đọc từ phiên bản đã chốt, một số cách triển khai khác có thể phải chờ khóa. Lựa chọn đọc bẩn minh họa điều mức yếu hơn có thể cho phép.|Nhiều hệ quản trị không cung cấp đọc bẩn ngay cả khi chọn tên mức thấp nhất. Đây là mô phỏng hai giao dịch độc lập, còn phòng SQL dùng một kết nối SQLite.',
 ['T2 đọc giá trị T1 vừa sửa khi T1 chưa cam kết gọi là gì?','Đọc bẩn|Bế tắc|Đọc bản sao','T2 phụ thuộc dữ liệu có thể bị hủy.'],
 ['Đọc trước khi bên ghi hủy',1,'Giá trị đã chốt 60. T1 ghi 90 rồi hủy. Trong lúc T1 chưa kết thúc, T2 chọn đọc thẳng bản chưa chốt. T2 đã đọc bao nhiêu?','90|60|0'],
 ({x,y})=>{
  const v=x?90:60,end=y?90:60
  return [
   ['T1: WRITE 90',`Từ bản đã chốt 60, T1 tạo bản tạm 90. T2 chọn ${x?'đọc cả bản tạm':'chỉ đọc dữ liệu đã chốt'}.`,table([['Bản','Giá trị'],['Bền',60],['Tạm',90]]),60],
   ['T2: READ',`Tại lần đọc, T1 chưa quyết định. T2 thấy ${v}, đây ${x?'là một lần đọc bẩn':'là giá trị cũ hợp lệ'}.`,flow(['T1 ghi 90','T2 đọc '+v,'T1 kết thúc'],1),v],
   [y?'T1: COMMIT':'T1: ROLLBACK',`T1 ${y?'cam kết':'hủy'} nên giá trị cuối là ${end}. Lần đọc trước đó của T2 vẫn là ${v}.`,bars(['T2 đọc','Cuối'],[v,end],0),v]
  ]
 },{results:['Giá trị đã chốt','Giá trị T2 đọc','Giá trị sau khi hủy'],
    needs:[733],alias:'dirty read isolation read uncommitted read committed'})


teach(737,'Đọc lại cùng một hàng',
 'T1 đọc điểm 7 hai lần. Nếu T2 cam kết điểm mới giữa hai câu lệnh, lần thứ hai có thấy sự thay đổi không?',
 [choose('Ảnh chụp','Mỗi câu lệnh','Cố định cho T1'),second('Điểm mới',9,5,10)],
 'T1 đọc bản cam kết đầu.|T2 cập nhật cùng hàng và cam kết.|T1 đọc lại theo chính sách ảnh chụp.',
 'ảnh mới theo câu lệnh → dùng mốc đọc mới     ảnh cố định → giữ mốc đầu',
 'Khi đọc theo ảnh chụp, mốc chọn phiên bản có thể thay đổi sau mỗi câu lệnh hoặc được giữ trong cả giao dịch.',
 'Đọc không lặp lại xảy ra khi hai lần đọc cùng hàng trong một giao dịch cho kết quả khác nhau do thay đổi đã cam kết từ giao dịch khác. Đây không phải đọc bẩn.|Ví dụ so hai kiểu đọc gần với READ COMMITTED và REPEATABLE READ của PostgreSQL cho SELECT thường, không có thao tác ghi từ T1. Tên mức cô lập có thể đi kèm hành vi khác ở hệ quản trị khác.',
 ['T2 cam kết rồi T1 mới đọc bản mới. Đây có là đọc bẩn không?','Không|Có|Chỉ khi điểm giảm','Giá trị đã được cam kết trước câu lệnh đọc đó.'],
 ['Giữ nguyên ảnh chụp',{x:1,y:10},'T1 đọc 7 và giữ ảnh chụp. T2 cập nhật thành 10 rồi cam kết. T1 chỉ đọc, lần thứ hai thấy gì?','7|10|Không có hàng'],
 ({x,y})=>{
  const next=x?7:y
  return [
   ['T1 đọc lần 1',`Mốc đầu của T1 cho điểm 7. Chính sách là ${x?'giữ ảnh chụp':'lấy ảnh mới cho từng câu lệnh'}.`,flow(['T1 đọc 7','T2 đổi','T1 đọc lại'],0),7],
   ['T2 ghi và cam kết',`T2 đổi điểm từ 7 thành ${y} và đã chốt. Ảnh chụp mới sau mốc này chứa ${y}.`,bars(['Trước','Sau'],[7,y],1),y],
   ['T1 đọc lần 2',`Với ${x?'mốc đầu':'mốc mới'}, T1 đọc được ${next}. Hai lần đọc ${next===7?'cùng giá trị 7':'khác nhau dù đều dùng bản đã chốt'}.`,bars(['Lần 1','Lần 2'],[7,next],1),next]
  ]
 },{results:['Lần đọc đầu của T1','Giá trị T2 đã chốt','Lần đọc sau của T1'],
    needs:[736],alias:'non-repeatable read repeatable read snapshot isolation'})

teach(738,'MVCC và ranh giới nhìn thấy phiên bản',
 'Cùng một hàng có nhiều phiên bản. Khi ảnh chụp ở đúng mốc thay thế một bản, bản cũ hay bản mới được nhìn thấy?',
 [number('Mốc đọc t',5,0,12),second('Mốc xóa',10,9,12)],
 'Xếp ba phiên bản đã cam kết.|Giữ bản bắt đầu không muộn hơn mốc đọc.|Loại bản có mốc kết thúc đã tới.',
 'nhìn thấy v khi begin(v) ≤ t < end(v)',
 'Đầu khoảng được tính, cuối khoảng bị loại. Nếu cùng lúc kết thúc một bản và bắt đầu bản kế, chỉ bản kế có hiệu lực.',
 'MVCC lưu nhiều phiên bản để giao dịch đọc có thể dùng một ảnh chụp nhất quán. Bài dùng dòng thời gian cam kết trừu tượng, ba bản v1, v2, v3 bắt đầu ở mốc 2, 5 và 8, sau đó hàng bị xóa.|Không có giao dịch đang mở hoặc thay đổi riêng của người đọc trong mô hình. Quy tắc này không thay cho kiểm tra trạng thái giao dịch và ảnh chụp thật của PostgreSQL hoặc MySQL.',
 ['Ở mốc ngay trước 2, hàng đã xuất hiện chưa?','Chưa|Đã có v1|Đã có v3','Bản đầu chỉ bắt đầu ở mốc 2.'],
 ['Ngay lúc phiên bản hai kết thúc',{x:8,y:10},'v1 hiệu lực [2,5), v2 [5,8), v3 [8,10). Ảnh chụp đúng t = 8 thấy gì?','v3|v2|Không có hàng'],
 ({x,y})=>{
  const starts=[2,5,8],ends=[5,8,y],candidates=starts.map(t=>+(t<=x)),visible=ends.map((t,i)=>+(candidates[i]&&x<t)),i=visible.indexOf(1)
  const names=['v1','v2','v3'],result=names[i]||'Không có hàng'
  const rows=[['Bản','Đầu ≤ t','t < Cuối'],...names.map((v,j)=>[v,starts[j],ends[j]])]
  return [
   ['Đặt t = '+x,`Ba phiên bản bắt đầu tại 2, 5, 8. Mốc xóa là ${y}. Ta đọc tại t = ${x}.`,table(rows),x],
   ['Lọc begin ≤ t',`Có ${sum(candidates)} bản bắt đầu trước hoặc đúng ${x}. Các cột giá trị 1 đánh dấu ứng viên trước khi xét mốc kết thúc.`,bars(names,candidates),sum(candidates)],
   ['Lọc tiếp t < end',i<0?`Mốc ${x} nằm ${x<2?'trước khi hàng xuất hiện ở 2':'tại hoặc sau khi xóa ở '+y}. Không có hàng trong ảnh chụp.`:`Chỉ ${names[i]} thỏa ${starts[i]} ≤ ${x} < ${ends[i]}. Bản kết thúc đúng mốc đọc bị loại ngay.`,table(rows,i<0?-1:i+1),result,{visible:sum(visible)}]
  ]
 },{results:['Thời điểm quan sát','Số phiên bản đã bắt đầu','Phiên bản nhìn thấy'],
    needs:[737],alias:'MVCC multiversion concurrency control visibility version timestamps'})

teach(739,'Hàng ảo trong truy vấn khoảng',
 'T1 đếm điểm từ 8 trở lên. T2 không sửa các hàng cũ mà thêm một hàng. Vì sao lần đếm tiếp có thể thay đổi?',
 [number('Điểm thêm',9,5,10),opt('y','Ảnh chụp','Làm mới','Giữ nguyên')],
 'Đếm hàng thỏa điều kiện ban đầu.|Chèn một hàng rồi cam kết ở T2.|T1 lặp lại đúng điều kiện.',
 'số mới = số cũ + 1 nếu thấy hàng mới và điểm ≥ 8',
 'Một hàng mới chỉ làm tăng số đếm khi vừa xuất hiện trong ảnh đọc vừa lọt qua điều kiện.',
 'Hiện tượng phantom liên quan tới tập các hàng thỏa cùng một vị từ giữa hai lần truy vấn. Nó khác với việc chỉ đọc lại một hàng đã biết theo khóa.|Ở đây minh họa một thao tác chèn. Ảnh chụp cố định có thể tránh thấy hàng mới trong lúc đọc, nhưng chưa đủ bảo đảm mọi lịch có ghi đều tuần tự hóa được.',
 ['Thêm điểm 6 rồi lấy ảnh mới có làm COUNT của điều kiện điểm ≥ 8 tăng không?','Không|Có|Chỉ khi trùng tên','Hàng mới không đạt ngưỡng 8.'],
 ['Đếm lại sau một lần chèn',{x:8,y:1},'T1 thấy điểm 7, 8, 9 rồi giữ ảnh chụp. T2 chèn thêm 8 và cam kết. T1 đếm lại điểm ≥ 8 được mấy hàng?','2|3|4'],
 ({x,y})=>{
  const before=[7,8,9],after=[...before,x],read=y?before:after,n=read.filter(s=>s>=8).length
  return [
   ['T1: COUNT(*) WHERE điểm ≥ 8',`Lần đọc đầu trên 7, 8, 9 có 2 hàng thỏa. Sau đó T2 chuẩn bị chèn điểm ${x}.`,bars(['A','B','C'],before),2],
   ['T2: INSERT rồi COMMIT',`Bảng mới nhất có 4 hàng. Điểm thêm ${x} ${x>=8?'đạt':'không đạt'} điều kiện từ 8, không sửa điểm cũ.`,bars(['A','B','C','D'],after,3),after.filter(s=>s>=8).length],
   ['T1: lặp lại COUNT',`Ảnh ${y?'cố định':'vừa làm mới'} cho T1 thấy ${read.length} hàng trước lọc. Sau lọc còn ${n}, ${n===2?'số đếm giữ nguyên':'tăng thêm một hàng ảo'}.`,bars(['Trước','Sau'],[2,n],1),n]
  ]
 },{results:['Hàng đạt ở lần đọc đầu','Hàng đạt sau khi chèn','Hàng đạt ở lần đọc sau'],
    needs:[718,738],alias:'phantom read predicate range isolation'})

teach(740,'Lệch ghi trên hai hàng khác nhau',
 'Hai người cùng trực, phải luôn còn ít nhất một người. Nếu cả hai cùng xin nghỉ sau khi thấy người kia đang trực, điều gì xảy ra?',
 [choose('Cách chạy','Cùng ảnh chụp','Tuần tự A rồi B')],
 'Mỗi người kiểm tra trạng thái của người kia.|Ghi yêu cầu nghỉ vào hai hàng riêng.|Đếm số người còn trực.',
 'được nghỉ nếu còn người khác trực     bất biến: A + B ≥ 1',
 'Mỗi hàng có giá trị một khi đang trực, không khi nghỉ. Điều kiện phải được giữ trên tổng hai hàng.',
 'Lệch ghi (write skew) có thể xảy ra dưới snapshot isolation khi hai giao dịch đọc dữ liệu chung nhưng cập nhật hai hàng khác nhau. Xét mô hình chỉ kiểm tra xung đột ghi cùng hàng.|Có thể dùng mức tuần tự hóa với xử lý thử lại hoặc đồng bộ việc kiểm tra và cập nhật ràng buộc chung. Chỉ giữ ảnh chụp ở mỗi giao dịch chưa đủ.',
 ['Hai giao dịch có cùng ghi lên một hàng trong ví dụ không?','Không|Có|Chỉ A ghi cả hai','A sửa lịch A, B sửa lịch B. Điều kiện chung liên quan cả hai hàng.'],
 ['Kiểm tra sau khi người trước đã nghỉ',1,'Cần một người trực. A thấy B nên nghỉ và cam kết. B đọc sau đó, chỉ được nghỉ khi A còn trực. Còn mấy người?','1|0|2'],
 ({x})=>{
  const seen=1-x,n=1-seen
  return [
   ['A = B = 1',`Ban đầu có 2 người trực. A thấy B = 1 nên xin nghỉ. Hai giao dịch dùng ${x?'thứ tự A trước B':'cùng ảnh ban đầu'}.`,bars(['A','B'],[1,1]),2],
   ['B kiểm tra hàng A',`B nhìn thấy A = ${seen}. Vì thế B ${seen?'cũng ghi nghỉ trên hàng B':'phải ở lại trên hàng B'}.`,table([['Người','Thấy đồng đội','Xin nghỉ'],['A',1,1],['B',seen,seen]],2),seen],
   ['Kiểm tra A + B ≥ 1',`Sau khi cả hai kết thúc, A = 0 và B = ${n}. Còn ${n} người trực, ${n?'giữ được':'vi phạm'} điều kiện chung.`,bars(['A','B','Tổng'],[0,n,n],2),n]
  ]
 },{results:['Số người trực ban đầu','Trạng thái A mà B thấy','Số người còn trực'],
    needs:[738,733],alias:'write skew snapshot isolation invariant serializable'})


teach(741,'Đồ thị xung đột của lịch giao dịch',
 'Một lịch đan xen có thể tương đương lịch tuần tự theo các xung đột không? Dùng hai hàng X, Y để tìm thứ tự bắt buộc.',
 [choose('Ghi Y trước','T2','T1'),opt('y','Ghi X trước','T1','T2')],
 'Vẽ cạnh theo thứ tự ghi X.|Thêm cạnh theo thứ tự ghi Y.|Tìm chu trình trong đồ thị ưu tiên.',
 'Tᵢ → Tⱼ nếu một thao tác của Tᵢ đứng trước và xung đột với Tⱼ',
 'Hai giao dịch khác nhau xung đột khi truy cập cùng mục và có ít nhất một lần ghi. Giữ nguyên thứ tự của các cặp xung đột.',
 'Lịch tuần tự hóa được theo xung đột khi và chỉ khi đồ thị ưu tiên không có chu trình. Một thứ tự tô pô cho một lịch tuần tự tương đương theo tiêu chí đó.|Trong bài cả hai giao dịch ghi X trước khi ghi Y. Đồ thị này mô tả thứ tự thao tác đã xảy ra, khác đồ thị đợi khóa để phát hiện bế tắc.',
 ['Hai phép chỉ đọc cùng một hàng có tạo cạnh xung đột không?','Không|Có|Chỉ khi đọc đồng thời','Không có lần ghi nên đổi thứ tự hai lần đọc không làm thay dữ liệu.'],
 ['Cùng thứ tự ở hai hàng',{x:1,y:0},'Lịch W1(X), W2(X), W1(Y), W2(Y). Thứ tự tuần tự nào giữ mọi cạnh xung đột?','T1 rồi T2|T2 rồi T1|Không có'],
 ({x,y})=>{
  const a=y?2:1,b=x?1:2,cycle=a!==b,out=cycle?'Không có':'T'+a+' rồi T'+(3-a)
  const rows=[['Hàng','Trước','Sau'],['X','T'+a,'T'+(3-a)],['Y','T'+b,'T'+(3-b)]]
  return [
   ['X: W'+a+' trước W'+(3-a),`Trên hàng X, T${a} ghi trước T${3-a}. Thêm cạnh T${a} → T${3-a}.`,table(rows,1),a],
   ['Y: W'+b+' trước W'+(3-b),`Trên hàng Y, cạnh là T${b} → T${3-b}. Cạnh này ${cycle?'ngược':'cùng'} chiều với cạnh do X tạo ra.`,table(rows,2),b],
   ['Sắp tô pô',cycle?'Hai cạnh tạo chu trình T1 → T2 → T1. Không có thứ tự tuần tự giữ cả hai xung đột.':`Hai hàng chỉ tạo một hướng ưu tiên. Thứ tự bảo toàn xung đột là ${out}.`,cycle?flow(['T1','T2','T1'],1):flow(['T'+a,'T'+(3-a)],0),out]
  ]
 },{results:['Giao dịch ghi X trước','Giao dịch ghi Y trước','Thứ tự tuần tự tương đương'],
    needs:[740,587],alias:'conflict serializability precedence graph schedule topological order'})

teach(742,'Khóa chia sẻ, độc quyền và hai pha',
 'T1 đang giữ khóa trên hàng X. T2 muốn đọc hoặc ghi hàng đó. Kiểu yêu cầu nào phải đợi?',
 [choose('T1 đang giữ','S · đọc','X · ghi'),opt('y','T2 yêu cầu','X · ghi','S · đọc')],
 'Xác định khóa hiện có.|Tra ô tương thích với yêu cầu mới.|Nếu bị chặn thì đợi T1 nhả.',
 'S với S → cùng giữ     mọi cặp có X → chờ',
 'Hai khóa chia sẻ từ hai giao dịch có thể cùng tồn tại trên một hàng. Khóa độc quyền loại trừ mọi khóa khác trong bảng này.',
 'Khóa hai pha (2PL) gồm pha tăng có thể lấy thêm khóa, sau khi bắt đầu nhả thì chỉ còn pha giảm. Trong strict 2PL, khóa ghi được giữ đến khi cam kết hoặc hủy.|Mô hình không có hàng đợi khác, không xét nâng cấp khóa hay cơ chế đọc không khóa của MVCC. Hai pha lấy và nhả khóa là khái niệm khác hai pha cam kết phân tán.',
 ['Sau khi nhả khóa đầu tiên, 2PL cơ bản còn cho lấy khóa mới không?','Không|Cho lấy mọi khóa|Chỉ được lấy X','Nhả khóa đánh dấu chuyển từ pha tăng sang pha giảm.'],
 ['Hai bên cùng muốn đọc',{x:0,y:1},'Hàng đang có khóa S do T1 giữ. Chỉ có T2 xin thêm S, không có người đợi trước. T2 được xử lý thế nào?','Cấp ngay|Chờ T1|Hủy cả hai'],
 ({x,y})=>{
  const held=x?'X':'S',want=y?'S':'X',ok=!x&&!!y
  return [
   ['T1 giữ '+held,`T1 đang có khóa ${held} trên một hàng. T2 yêu cầu khóa ${want} trên cùng hàng ấy.`,flow(['T1 giữ '+held,'T2 xin '+want],0),held],
   ['Tra hàng đang giữ, cột xin',`Hàng ${held} giao cột ${want} có giá trị ${ok?1:0}. Số 1 là tương thích, 0 là xung đột.`,table([['Giữ / Xin','S','X'],['S',1,0],['X',0,0]],1+x,y?1:2),+ok],
   ['Cấp khi tương thích',`Hai khóa ${held} và ${want} ${ok?'có thể cùng giữ. T2 đọc được ngay.':'xung đột. T2 phải chờ T1 nhả khóa.'}`,flow(['Yêu cầu',ok?'Cấp ngay':'Chờ T1'],1),ok?'Cấp ngay':'Chờ T1']
  ]
 },{results:['Khóa T1 đang giữ',['Hai khóa tương thích','flag'],'Quyết định với T2'],
    needs:[741,9],alias:'2PL strict two phase locking shared exclusive lock concurrency'})

teach(743,'Bế tắc khi cập nhật hai hàng',
 'Hai giao dịch phải sửa cùng hai hàng theo những thứ tự có thể khác nhau. Khi nào cả hai cùng phải chờ nhau?',
 [choose('Thứ tự T2','B rồi A','A rồi B'),opt('y','Thời điểm T2','Xen ngay','Sau khi T1 xong')],
 'T1 khóa A và sẽ cần B.|Cho T2 xin khóa đầu trong thứ tự đã chọn.|Xem đồ thị đợi có chu trình không.',
 'Tᵢ ⇢ Tⱼ nếu Tᵢ đang chờ khóa do Tⱼ giữ',
 'Theo mũi tên chờ. Nếu quay lại giao dịch ban đầu trong mô hình khóa độc quyền này thì có bế tắc.',
 'Giả sử mỗi hàng có một khóa độc quyền, giữ tới cuối giao dịch. Nếu T2 bị chặn khi xin khóa đầu, nó chưa giữ khóa nào. T1 vẫn có thể lấy B rồi kết thúc.|Hệ quản trị có thể chọn hủy một giao dịch để nhả khóa, sau đó ứng dụng thử lại toàn bộ giao dịch nếu phù hợp. Dùng cùng thứ tự lấy khóa giúp tránh chu trình ở ví dụ hai hàng.',
 ['T2 chỉ đợi T1 còn T1 vẫn làm tiếp được. Đây là gì?','Chờ một chiều|Bế tắc|Mất dữ liệu','Phải có vòng đợi trong mô hình này mới là bế tắc.'],
 ['Cùng khóa A trước',1,'T1 đang giữ A, T2 cũng cần A trước B nên bị chặn khi chưa giữ gì. T1 lấy được B. Có bao nhiêu cạnh trong đồ thị đợi lúc này?','1|2|0'],
 ({x,y})=>{
  const first=x?'A':'B',n=y?0:x?1:2,rows=n===2?[['T1','B','T2'],['T2','A','T1']]:n?[['T2','A','T1']]:[]
  return [
   ['T1: X(A) rồi X(B)',`T1 đã khóa A. T2 dự định khóa ${first} trước và bắt đầu ${y?'sau khi T1 xong':'khi T1 còn giữ A'}.`,table([['Giao dịch','Khóa 1','Khóa 2'],['T1','A','B'],['T2',first,x?'B':'A']]),first],
   ['Xét yêu cầu đầu của T2',y?'T1 đã nhả cả A và B. T2 có thể nhận hai khóa theo thứ tự của nó.':x?'T2 không lấy được A nên chưa giữ B. T1 còn đường lấy B để hoàn tất.':'T2 giữ B trước khi T1 xin B. T1 kẹt ở B còn T2 kẹt ở A.',table([['Đợi','Hàng','Bên giữ'],...rows]),n],
   ['Dựng cạnh chờ',`Đồ thị có ${n} cạnh. ${['Không ai phải chờ.','Chỉ có T2 chờ T1, không tạo vòng.','T1 chờ T2 và T2 chờ T1, tạo bế tắc.'][n]}`,flow([['T1 xong','T2 chạy'],['T2','T1'],['T1','T2','T1']][n],0),n]
  ]
 },{results:['Khóa T2 xin trước','Số cạnh chờ','Số cạnh trên đồ thị'],
    needs:[742,385],alias:'deadlock wait for graph transaction retry khóa dòng'})

teach(744,'Ngăn mất cập nhật bằng cột phiên bản',
 'Hai lần chỉnh tồn kho cùng đọc giá trị 10. Nếu T1 cộng trước 3 và T2 vẫn ghi từ bản cũ, liệu phần cộng của T1 còn không?',
 [choose('Cách ghi của T2','Ghi đè','So phiên bản','So và thử lại'),second('T2 cộng thêm',2,1,6)],
 'Hai bên cùng đọc phiên bản 4.|T1 ghi 13 và tăng phiên bản.|T2 kiểm tra số dòng cập nhật và quyết định đọc lại.',
 'UPDATE Kho SET n = ?, v = v + 1 WHERE id = 1 AND v = 4',
 'Chỉ cập nhật khi đúng khóa và phiên bản vẫn như lúc đọc. Nếu không sửa được dòng nào thì không được coi thao tác là đã thành công.',
 'Kiểm soát đồng thời lạc quan cho phép đọc mà chưa khóa độc quyền. Phiên bản phải tăng sau mỗi ghi và điều kiện so sánh được thực hiện nguyên tử cùng thao tác sửa.|Khi xung đột, đọc lại rồi kiểm tra điều kiện nghiệp vụ trước khi thử lại. Với một phép cộng đơn giản có thể dùng cập nhật tương đối nguyên tử trong SQL. Ví dụ dùng phép ghi giá trị tuyệt đối để bộc lộ mất cập nhật.',
 ['T2 kỳ vọng v4 nhưng cơ sở dữ liệu đã ở v5. UPDATE có điều kiện v4 sửa mấy hàng?','0|1|2','Bộ lọc phiên bản không còn khớp hàng tồn kho.'],
 ['Đọc lại sau xung đột',{x:2,y:4},'Kho ở 10, T1 cộng 3 và cam kết. T2 muốn cộng 4, kiểm tra phiên bản thất bại rồi đọc lại và cộng thành công. Tồn kho cuối bằng mấy?','17|14|13'],
 ({x,y})=>{
  const n=[10+y,13,13+y][x],reason=['Ghi từ 10 nên mất phần cộng 3 của T1.','Không khớp v4 nên dừng, T2 chưa ghi.','Đọc lại v5 rồi cộng vào 13 và ghi v6.'][x]
  return [
   ['T1, T2 cùng đọc (10, v4)',`T2 tính trước 10 + ${y} = ${10+y} từ phiên bản 4. T1 cũng đã đọc cùng giá trị 10.`,table([['Bên','Đọc','Dự định'],['T1',10,13],['T2',10,10+y]]),10+y],
   ['T1 cam kết (13, v5)',`T1 hoàn tất trước. Giá trị hiện là 13, phiên bản đã từ 4 lên 5. T2 ${x?'có kiểm tra':'bỏ qua'} phiên bản.`,flow(['10 · v4','13 · v5','T2'],1),13],
   ['T2 xử lý kết quả ghi',`${reason} Số lượng cuối bằng ${n}. Nếu cả hai phần cộng đều được giữ, đích là ${13+y}.`,bars(['Ban đầu','Thực tế','Đích'],[10,n,13+y],1),n]
  ]
 },{results:['Tồn kho T2 dự định ghi','Tồn kho sau T1','Tồn kho cuối'],
    needs:[737,742],alias:'optimistic concurrency control compare and swap lost update'})
