teach(722,'Kiểm tra phụ thuộc hàm',
 'Trong bảng môn học, cùng một mã môn có luôn cho cùng một số tín chỉ không? Dùng hai hàng để tìm phản ví dụ.',
 [number('Tín chỉ hàng 3',3,1,5),opt('y','Mã hàng 3','A','B','C')],
 'Đặt quy tắc Môn → Tín chỉ.|Ghép các cặp cùng mã môn.|Đếm cặp mâu thuẫn ở vế phải.',
 'X → Y ⇔ với mọi u,v, nếu u[X] = v[X] thì u[Y] = v[Y]',
 'Xét hai hàng bất kỳ. Nếu các cột bên trái giống nhau thì các cột bên phải cũng phải giống nhau.',
 'Phụ thuộc hàm là ràng buộc của lược đồ trên mọi trạng thái hợp lệ, dựa vào quy tắc nghiệp vụ. Ở đây mỗi môn được giả định có số tín chỉ cố định, lớp mở có thể khác nhau.|Tìm một cặp vi phạm đủ bác bỏ điều kiện cho dữ liệu đang xét. Một mẫu không có vi phạm chưa chứng minh quy tắc luôn đúng cho dữ liệu tương lai.',
 ['Hai mã môn khác nhau cùng có 3 tín chỉ có vi phạm Môn → Tín chỉ không?','Không|Có|Chỉ khi cùng lớp','Phụ thuộc chỉ ràng buộc hai hàng có cùng mã môn.'],
 ['Một mã hai số tín chỉ',{x:4,y:0},'Ba cặp mã và tín chỉ là (A, 3), (B, 2), (A, 4). Có bao nhiêu cặp hàng không thứ tự vi phạm Môn → Tín chỉ?','1|2|0'],
 ({x,y})=>{
  const rows=[['A',3],['B',2],['ABC'[y],x]],pairs=[[0,1],[0,2],[1,2]].filter(([i,j])=>rows[i][0]===rows[j][0])
  const bad=pairs.filter(([i,j])=>rows[i][1]!==rows[j][1])
  return [
   ['X = Môn, Y = Tín chỉ',`Lớp thứ ba mở môn ${rows[2][0]} với ${x} tín chỉ. So với 2 lớp đã có số tín chỉ cố định.`,table([['Lớp','Môn','Tín chỉ'],...rows.map((a,i)=>[i+1,...a])],3),3],
   ['Lọc cặp có X giống nhau',`Ba hàng có 3 cặp cần xét. Còn ${pairs.length} cặp trùng mã, chỉ những cặp đó cần so số tín chỉ.`,table([['Mã','Bên 1','Bên 2'],...pairs.map(([i,j])=>[rows[i][0],rows[i][1],rows[j][1]])]),pairs.length],
   ['Đếm cặp có Y khác nhau',`Có ${bad.length} cặp vi phạm. ${bad.length?'Cùng mã '+rows[2][0]+' nhưng tín chỉ khác nhau.':'Mẫu này chưa có phản ví dụ.'}`,bars(['Trùng mã','Vi phạm'],[pairs.length,bad.length],1),bad.length]
  ]
 },{results:['Số hàng','Số cặp trùng vế trái','Số cặp vi phạm'],
    needs:[709,577],alias:'functional dependency FD determinant toàn vẹn'})

teach(723,'Bao đóng thuộc tính và khóa ứng viên',
 'Biết A suy ra B, B suy ra C và CD suy ra E. Bắt đầu từ tập nào thì có thể xác định toàn bộ năm thuộc tính?',
 [choose('Tập ban đầu','A','AD','BD','ABD','CD')],
 'Đặt bao đóng bằng tập được cho.|Lặp các luật có đủ vế trái.|Kiểm tra phủ toàn bộ và tính tối thiểu.',
 'X⁺ ← X     nếu U ⊆ X⁺ và U → V thì X⁺ ← X⁺ ∪ V',
 'Thêm những thuộc tính suy ra được bằng các luật đã có cho đến khi không còn gì để thêm.',
 'Siêu khóa xác định mọi thuộc tính. Khóa ứng viên là siêu khóa tối thiểu theo bao hàm, nghĩa là bỏ bất kỳ thuộc tính nào cũng không còn là siêu khóa.|Ở lược đồ ABCDE chỉ có các phụ thuộc đã nêu cùng hệ quả của chúng. A và D không xuất hiện ở bất kỳ vế phải nào nên phải nằm trong mọi khóa ứng viên.',
 ['ABD bao phủ cả bảng, nhưng bỏ B vẫn bao phủ. ABD là gì?','Siêu khóa không tối thiểu|Khóa ứng viên|Không là siêu khóa','B được xác định từ A nên không cần nằm trong tập khởi đầu.'],
 ['Xét bao đóng của AD',1,'R(ABCDE), các luật A → B, B → C, CD → E. Tập AD là gì?','Khóa ứng viên|Chỉ xác định ABCD|Siêu khóa không tối thiểu'],
 ({x})=>{
  const start=['A','AD','BD','ABD','CD'][x],rules=[['A','B'],['B','C'],['CD','E']]
  const expand=s=>{
   const a=new Set(s),trace=[s]
   let changed
   do{
    changed=false
    for(const [u,v] of rules)if([...u].every(c=>a.has(c))&&!a.has(v)){a.add(v);changed=true;trace.push([...a].sort().join(''))}
   }while(changed)
   return trace
  }
  const path=expand(start),last=path.at(-1),minimal=![...start].some(c=>expand(start.replace(c,'')).at(-1).length===5)
  const verdict=last.length<5?'Không là siêu khóa':minimal?'Khóa ứng viên':'Siêu khóa không tối thiểu'
  return [
   ['X⁺ = X',`Khởi tạo X⁺ = ${start}, có ${start.length} trong 5 thuộc tính. A và D không thể được thêm bằng luật nào.`,table([['Vế trái','Vế phải'],...rules]),start.length],
   ['Lặp A → B, B → C, CD → E',`Dãy bao đóng là ${path.join(' → ')}. Kết thúc ở ${last} vì không còn luật làm tập tăng.`,flow(path,path.length-1),last],
   ['Thử bỏ từng thuộc tính',`${start} suy ra ${last.length}/5 thuộc tính. ${last.length<5?'Còn thiếu cột.':minimal?'Bỏ bất kỳ cột nào cũng thiếu.':'Bỏ B vẫn đủ.'} Kết luận “${verdict}”.`,bars(['Có','Cần'],[last.length,5]),verdict]
  ]
 },{results:['Số thuộc tính ban đầu','Bao đóng','Kết luận về khóa'],
    needs:[722,579],alias:'attribute closure candidate key superkey Armstrong'})

teach(724,'Tách nhóm lặp về dạng chuẩn một',
 'Mỗi hàng sinh viên có một ô liệt kê nhiều mã môn. Cần bao nhiêu hàng đăng ký khi chuyển sang mỗi hàng một môn?',
 [number('Môn của An',2,0,3),second('Môn của Bình',1,0,3)],
 'Nhận ra cột danh sách.|Tách từng cặp sinh viên và môn.|Giữ hồ sơ ngay cả khi danh sách trống.',
 'ĐăngKý = {(s,m) | m thuộc danh sách của s}',
 'Với mỗi sinh viên, tạo một hàng đăng ký cho mỗi mã môn của người đó. Bảng sinh viên được giữ riêng.',
 'Dạng chuẩn một (1NF) theo cách mô hình hóa ở đây yêu cầu mỗi vị trí là một giá trị của miền đã chọn. Nếu môn là đơn vị cần nối và kiểm tra khóa, nên biểu diễn từng mã trong một hàng đăng ký.|Một sinh viên không có môn vẫn cần có hồ sơ. Thêm hàng mang mã môn giả sẽ làm sai số đếm hoặc phá ràng buộc khóa ngoại.',
 ['Danh sách rỗng thì thêm mấy hàng vào ĐăngKý?','0|1|Tùy tên','Không có cặp sinh viên và môn để thêm.'],
 ['Một người chưa học môn nào',{x:3,y:0},'An đăng ký A, B, C. Bình chưa có môn. Sau tách, bảng đăng ký cần bao nhiêu hàng?','3|4|2'],
 ({x,y})=>{
  const a=[x,y].map(n=>[...'ABC'].slice(0,n)),pairs=a.flatMap((v,i)=>v.map(m=>[i+1,m]))
  return [
   ['Hai hồ sơ',`An có ${x} mã môn, Bình có ${y}. Mỗi ô ban đầu chứa danh sách thay vì một mã dùng để nối.`,table([['Tên','Các môn'],...a.map((v,i)=>[i?'Bình':'An',v.join(', ')||'∅'])]),2],
   ['Sinh cặp (SV, môn)',`Từ danh sách của mã 1 sinh ${x} cặp. Từ danh sách mã 2 sinh ${y} cặp, không tạo mã môn giả.`,table([['Mã SV','Mã môn'],...pairs]),pairs.length],
   ['Đếm số hàng con',`Giữ 2 hàng sinh viên và ${x} + ${y} = ${pairs.length} hàng đăng ký. Hai số đếm thuộc hai bảng riêng.`,bars(['Sinh viên','Đăng ký'],[2,pairs.length],1),pairs.length]
  ]
 },{results:['Số hồ sơ gốc','Số cặp sinh viên và môn','Số hàng con'],
    needs:[709,710],alias:'1NF first normal form atomic values repeating group'})

teach(725,'Phụ thuộc bộ phận và dạng chuẩn hai',
 'Khóa đăng ký gồm sinh viên và môn, nhưng tên môn chỉ phụ thuộc vào mã môn. Nếu đổi tên một môn, cần sửa bao nhiêu bản sao?',
 [number('Số lượt học môn A',4,1,6),opt('y','Cách tổ chức','Tên trong đăng ký','Bảng môn riêng')],
 'Xét khóa ghép (SV, Môn).|Đánh dấu phụ thuộc vào một phần khóa.|Đếm số ô tên môn cần cập nhật.',
 'Môn → TênMôn     (SV, Môn) → Điểm',
 'Mã môn một mình đã đủ quyết định tên môn. Điểm trong bài phụ thuộc đầy đủ vào cặp sinh viên và môn.',
 'Dạng chuẩn hai (2NF) đòi hỏi 1NF và mỗi thuộc tính không thuộc khóa ứng viên nào phải phụ thuộc đầy đủ vào từng khóa ứng viên. Ở đây cặp (SV, Môn) là khóa ứng viên duy nhất.|Tách Môn(Mã, Tên) để lưu tên một lần, giữ mã môn trong đăng ký làm khóa ngoại. Số lượt đăng ký không thay đổi sau tách.',
 ['Thêm sinh viên thứ năm học cùng môn có cần thêm hàng tên môn ở bảng Môn không?','Không|Có|Chỉ khi điểm cao','Môn đã có hàng riêng dùng chung mã.'],
 ['Đổi tên môn sau khi tách bảng',{x:5,y:1},'Năm người học cùng môn A. Đăng ký chỉ giữ mã môn, bảng Môn có một dòng A. Đổi tên A cần sửa mấy ô lưu tên?','1|5|6'],
 ({x,y})=>{
  const n=y?1:x
  return [
   ['Khóa = (SV, Môn)',`Có ${x} sinh viên khác nhau cùng học A. Có ${x} cặp khóa và chỉ một giá trị mã môn.`,bars(['Cặp khóa','Mã môn'],[x,1]),x],
   ['Môn → TênMôn',`Không cần biết sinh viên nào để tra tên A. Nếu để trong đăng ký, tên ấy lặp ${x} lần.`,flow(['Mã môn A','Tên môn'],1),x],
   ['Đếm ô phải sửa',`${y?'Đã tách bảng Môn':'Tên còn nằm trong từng đăng ký'}, vì vậy phải sửa ${n} ô tên, vẫn giữ ${x} lượt học.`,bars(['Đăng ký','Ô sửa'],[x,n],1),n]
  ]
 },{results:['Số cặp khóa','Số lần tên môn lặp','Số ô cần sửa'],
    needs:[722,723,724],alias:'2NF second normal form partial dependency update anomaly'})


teach(726,'Phụ thuộc bắc cầu và dạng chuẩn ba',
 'Mỗi sinh viên thuộc một khoa. Khi xóa sinh viên cuối cùng trong khoa, thông tin tên khoa còn nằm ở đâu?',
 [number('Sinh viên khoa K',2,1,5),opt('y','Lưu tên khoa','Trong sinh viên','Trong bảng Khoa')],
 'Theo chuỗi từ mã sinh viên đến tên khoa.|Tách thuộc tính do mã khoa quyết định.|Thử xóa một sinh viên và kiểm tra tên khoa.',
 'SV → MãKhoa     MãKhoa → TênKhoa     nên SV → TênKhoa',
 'Biết sinh viên thì tra được khoa. Biết mã khoa thì tra được tên khoa. Mã khoa trung gian có thể lặp ở nhiều sinh viên.',
 'Với dạng chuẩn ba (3NF), mỗi phụ thuộc không tầm thường X → A phải có X là siêu khóa hoặc A thuộc ít nhất một khóa ứng viên. Trong ví dụ chỉ SV là khóa, nên MãKhoa → TênKhoa ở bảng gộp vi phạm.|Tách bảng Khoa có khóa MãKhoa và giữ khóa ngoại ở SinhViên. Khi bỏ một sinh viên, hàng cha vẫn còn. Điều này giúp lưu khoa ngay khi chưa có sinh viên.',
 ['Ở bảng gộp, vì sao mã khoa không là siêu khóa?','Có thể có nhiều sinh viên cùng khoa|Vì là mã chữ|Vì là vế trái','Một mã khoa không xác định duy nhất mã sinh viên.'],
 ['Xóa sinh viên cuối cùng',{x:1,y:1},'Sau tách 3NF, tên K chỉ lưu ở một hàng Khoa. Xóa người cuối thuộc K mà không xóa khoa. Còn bao nhiêu bản tên K?','1|0|2'],
 ({x,y})=>{
  const before=y?1:x,after=y?1:x-1
  return [
   ['SV → K → TênKhoa',`Có ${x} mã sinh viên dẫn tới cùng một mã K. Biết K xác định được tên khoa, không cần đến mã sinh viên.`,flow(['Mã SV','Mã K','Tên khoa'],1),x],
   [y?'Khoa(K, TênKhoa)':'SV(id, K, TênKhoa)',`Lưu tên trong ${y?'bảng Khoa riêng':'từng hồ sơ'} nên trước khi xóa có ${before} bản của tên khoa K.`,bars(['Sinh viên','Bản tên'],[x,before],1),before],
   ['Xóa 1 hồ sơ',`Sau khi bỏ một sinh viên, còn ${x-1} người và ${after} bản tên K. ${after?'Vẫn tra được tên khoa.':'Thông tin về tên khoa đã mất.'}`,bars(['Trước','Sau'],[before,after],1),after]
  ]
 },{results:['Số sinh viên cùng khoa','Số bản tên khoa trước xóa','Số bản tên khoa còn lại'],
    needs:[725,710],alias:'3NF third normal form transitive dependency deletion anomaly'})

teach(727,'BCNF và phép tách không mất mát',
 'Với R(A,B,C), biết AB → C và C → B. Vì sao đưa cặp (C,B) sang bảng riêng vẫn nối lại đúng R?',
 [choose('Cách tách','AC và BC','AB và AC'),opt('y','Cặp thứ hai','Khác B','Cùng B')],
 'Kiểm tra C có xác định cả hàng không.|Tách thành hai hình chiếu.|Nối trên phần chung và đếm bộ phát sinh.',
 'tách không mất mát nếu (R₁ ∩ R₂) → R₁ hoặc (R₁ ∩ R₂) → R₂',
 'Với hai bảng và các phụ thuộc hàm, phần thuộc tính chung cần xác định trọn ít nhất một bảng để bảo đảm nối chính xác cho mọi dữ liệu hợp lệ.',
 'BCNF yêu cầu mỗi vế trái của phụ thuộc không tầm thường phải là siêu khóa. Trong R, C xác định B nhưng không xác định A. Hai khóa ứng viên là AB và AC. Vì B thuộc một khóa, R đạt 3NF nhưng chưa đạt BCNF.|Tách AC và BC không mất mát nhờ C → B, dù không còn kiểm tra AB → C bằng từng bảng riêng. Tách AB và AC không được bảo đảm vì A không xác định B hay C. Một ví dụ nối đúng chưa đủ chứng minh tổng quát.',
 ['Trong phép tách AC và BC, thuộc tính chung là gì?','C|A|B','C có ở cả hai hình chiếu và xác định BC.'],
 ['Khôi phục quan hệ bằng phép nối',1,'R(A,B,C) gồm (1,a,x), (1,b,y). Chiếu lên AB và AC rồi nối theo A. Có bao nhiêu bộ mới chưa từng có trong R?','2|0|4'],
 ({x,y})=>{
  // C → B permits many A values for a given C. Keep AB → C even in
  // the "same B" case by giving the second tuple a different A.
  const a=[[1,'a','x'],y?[2,'a','y']:[1,'b','y']]
  const ac=a.map(([u,,v])=>[u,v]),other=a.map(([u,b,c])=>[x?u:c,b])
  const joined=ac.flatMap(([u,c])=>other.filter(([k])=>k===(x?u:c)).map(([,b])=>[u,b,c]))
  const fake=joined.filter(t=>!a.some(r=>t.join()===r.join())).length,field=x?'A':'C'
  return [
   ['C⁺ = BC',`Theo luật, C xác định B nhưng thiếu A trong bao đóng. Mẫu có 2 bộ, bộ sau là (${a[1].join(', ')}).`,table([['A','B','C'],...a]),'BC'],
   ['Chiếu AC và '+field+'B',`Cột chung là ${field}. ${x?'Không có luật A → B hay A → C.':'C → B xác định trọn bảng CB.'} Mỗi bảng trong mẫu có 2 hàng.`,table([['A','C',field,'B'],...ac.map((r,i)=>[...r,...other[i]])]),field],
   ['JOIN theo '+field,`Nối được ${joined.length} bộ từ 2 bộ ban đầu. Có ${fake} bộ giả trong trường hợp này. ${x?'Phép tách không được bảo đảm.':'C xác định BC nên không mất mát.'}`,table([['A','B','C'],...joined]),fake]
  ]
 },{results:['Bao đóng của C','Thuộc tính chung','Số hàng thừa sau nối'],
    needs:[723,726,714],alias:'Boyce Codd normal form BCNF lossless join dependency preservation'})

teach(728,'Quét bảng hay tra chỉ mục?',
 'Một bảng có 100 trang dữ liệu. Nếu nhiều hàng khớp nằm rải rác, khi nào tra chỉ mục mất nhiều lần đọc trang hơn quét bảng?',
 [number('Trang dữ liệu chạm tới',12,0,100),second('Trang chỉ mục',3,2,6)],
 'Ước lượng số trang khi quét.|Cộng số trang chỉ mục và trang dữ liệu thật.|So hai chi phí đếm trang.',
 'C quét = B     C tra = I + D',
 'B là tổng số trang bảng, I gồm đường tra và các trang chỉ mục cần đọc, D là số trang dữ liệu khác nhau phải lấy.',
 'Mô hình chi phí đơn giản giả sử đệm rỗng, mỗi trang chỉ đọc một lần và mọi lượt đọc ngang giá. D đo số trang, không phải số hàng trả về. Chỉ mục đang xét không chứa đủ cột đầu ra.|Trình tối ưu thực tế còn ước lượng tính chọn lọc, bộ nhớ đệm, đọc tuần tự và ngẫu nhiên. Khi hòa, ví dụ ưu tiên quét. Dùng EXPLAIN để xem kế hoạch thực được chọn.',
 ['Nếu mọi hàng khớp cùng nằm ở một trang thì D bằng mấy?','1|Số hàng khớp|100','Một trang có thể chứa nhiều hàng.'],
 ['Đọc gần hết bảng',{x:98,y:4},'Quét đọc 100 trang. Tra cần 4 trang chỉ mục rồi 98 trang dữ liệu. Chọn cách ít lượt đọc hơn theo mô hình.','Quét bảng|Tra chỉ mục|Hai cách bằng nhau'],
 ({x,y})=>{
  const total=x+y,which=total<100?'Tra chỉ mục':'Quét bảng'
  return [
   ['B = 100 trang',`Quét toàn bộ cần 100 trang dù điều kiện chỉ chạm ${x} trang dữ liệu có hàng phù hợp.`,bars(['Toàn bảng','Có kết quả'],[100,x]),100],
   ['C tra = I + D',`Kế hoạch tra đọc ${y} trang chỉ mục và ${x} trang dữ liệu khác nhau, cộng lại là ${total} trang.`,bars(['Chỉ mục','Dữ liệu','Tổng'],[y,x,total],2),total],
   ['min(100, I + D)',`So 100 và ${total} lượt đọc. ${total===100?'Bằng nhau, ưu tiên quét.':'Chênh '+Math.abs(100-total)+' lượt.'} Kế hoạch chọn “${which}”.`,bars(['Quét','Tra'],[100,total],Number(total<100)),which]
  ]
 },{results:[['Quét bảng','trang'],['Tra chỉ mục','trang'],'Cách truy cập được chọn'],
    needs:[398,491],alias:'query plan optimizer scan index selectivity I/O cost EXPLAIN'})


const leaves=[[2,4,6],[9,12,14],[17,18,20],[24,28,32]]
const leafOf=v=>[9,17,24].filter(fence=>v>=fence).length
function treeScene(b,p,k,s){
 const {d,group,line,box,label,go,tip}=b
 d.view(-8,23,1.47,14)
 const pts=[[0,3.07,-1.83],[-2.58,1.95,-1.19],[2.58,1.95,-1.19],...steps(4,i=>[(i-1.5)*2.64,.77,.37])]
 const first=s.start+3,last=s.end+3,branch=s.start<2?1:2
 const block=(id,face,on,step)=>{
  const g=group(...pts[id],{...go(step),id:'node'+id})
  box(0,0,0,id<3?1.57:2.33,.63,.82,'#174057',g)
  box(0,.32,0,id<3?1.46:2.23,.08,.7,on?'#fcb747':'#96cee6',g)
  label(0,.09,.51,face,.46,on?'#ffce68':'#d6efef',g,id<3?1.44:2.22)
 }
 for(let i=1;i<7;i++){
  const parent=i<3?0:i<5?1:2,on=i===branch&&k>=1||i===first&&k>=2
  line(pts[parent],pts[i],on?.074:.034,on?'#f4b035':'#7591a6')
 }
 block(0,'17',true,0)
 block(1,'9',k>=1&&branch===1,1)
 block(2,'24',k>=1&&branch===2,1)
 for(const [i,a] of leaves.entries()){
  const id=i+3,on=k>=2&&id===first||k>=3&&id>=first&&id<=last
  block(id,a.join(' · '),on,id===first?2:3)
  if(i<3){
   const [x,y,z]=pts[id],c=k>=3&&id>=first&&id<last?'#f4a329':'#6b98a0'
   const end=[x+1.51,y-.45,z]
   line([x+1.03,y-.45,z],end,.044,c)
   for(const dy of [-.11,.11])line([x+1.37,y-.45+dy,z],end,.042,c)
  }
 }
 label(0,3.67,-1.8,k===4?s.result+' khóa':'['+p.x+' … '+(p.x+p.y)+']',.43)
 tip('Xoay để thấy các tầng. Mũi tên nhỏ nối các lá kề nhau.')
}
teach(729,'Quét khoảng trên cây B+',
 'Tìm khóa trong một khoảng đóng. Sau khi xuống đúng lá đầu, vì sao không phải quay lên gốc cho mỗi khóa tiếp theo?',
 [number('Cận dưới L',10,2,28),second('Độ rộng',10,0,14)],
 'Rẽ tại nút trong theo cận dưới.|Tìm vị trí đầu tiên trong lá và đi ngang.|Dừng ở cận trên rồi đếm khóa.',
 'L ≤ khóa ≤ U     U = L + độ rộng',
 'Tại khóa phân cách của bài, nhỏ hơn thì đi trái, bằng hoặc lớn hơn thì đi phải. Ở tầng lá, giữ cả hai đầu mút.',
 'Trong cây B+ này khóa phân cách là khóa nhỏ nhất của nhánh phải. Mục dữ liệu chỉ nằm ở lá, cùng độ sâu. Các lá nối theo thứ tự tăng. Bài dùng cận của từng nhánh để biết khi nào không cần sang lá kế.|Đọc một khoảng thường chỉ cần một đường từ gốc rồi quét các lá liên quan. Không đếm bản phân cách trên nút trong. Chi phí lấy trang dữ liệu gốc còn tùy loại chỉ mục.',
 ['Tìm đúng khóa 17 tại gốc thì đi đâu?','Rẽ phải xuống tiếp|Dừng ở gốc|Rẽ trái','17 là cận dưới của nhánh phải. Bản ghi thật ở tầng lá.'],
 ['Đi ngang qua ranh giới nhánh',{x:12,y:12},'Các lá [2,4,6], [9,12,14], [17,18,20], [24,28,32]. Đếm khóa từ 12 đến 24, kể cả hai đầu.','6|5|7'],
 ({x,y})=>{
  const upper=x+y,start=leafOf(x),end=leafOf(upper),bound=start<2?9:24
  const keys=leaves.slice(start,end+1).flat().filter(v=>v>=x&&v<=upper),state={start,end,keys}
  return [
   ['So L với 17',`Khoảng cần tìm [${x}, ${upper}]. Tại gốc so ${x} với 17, rẽ ${start<2?'trái':'phải'} để đến nút có khóa ${bound}.`,null,bound,state],
   ['So L với '+bound,`Tại nút trong, ${x} ${x<bound?'nhỏ hơn':'lớn hơn hoặc bằng'} ${bound}. Chọn con ${x<bound?'trái':'phải'} ở tầng dưới.`,null,start+1,state],
   ['Bắt đầu ở lá '+(start+1),`Lá đầu có các khóa ${leaves[start].join(', ')}. Bỏ ${leaves[start].filter(v=>v<x).length} khóa nhỏ hơn cận dưới ${x}.`,null,start+1,state],
   ['Theo liên kết lá',`Đi ngang ${end-start} lần, xét tới lá số ${end+1}. Không lấy khóa vượt cận trên ${upper}.`,null,end-start+1,state],
   ['Đếm các khóa nằm trong đoạn',`Đã xét ${end-start+1} lá. ${keys.length?'Giữ '+keys.join(', ')+'.':'Không có khóa trong đoạn.'} Tổng cộng ${keys.length} khóa dữ liệu.`,null,keys.length,state]
  ]
 },{results:['Khóa của nút con','Chỉ số lá đầu','Số thứ tự lá đang xét','Số lá đã đọc','Số khóa trong khoảng'],
    needs:[728,714],alias:'B+ Tree B-tree index range scan linked leaves',scene:treeScene})


teach(730,'Tách lá đầy khi chèn khóa',
 'Một lá B+ chỉ chứa tối đa ba khóa. Sau khi chèn khóa thứ tư vào giữa dãy, khóa nào được sao lên cha?',
 [number('Khóa chèn',17,11,29,2)],
 'Chèn vào thứ tự tăng dần.|Tách đều bốn mục thành hai lá.|Sao khóa nhỏ nhất của lá phải lên cha.',
 'lá trái = a₀,a₁     lá phải = a₂,a₃     phân cách = a₂',
 'Xếp bốn khóa từ nhỏ đến lớn. Giữ hai mục ở mỗi lá và sao mục đầu của lá phải để định tuyến.',
 'Mô hình chỉ xét lá đã đầy với các khóa 10, 20, 30. Khóa thêm là số lẻ nên không trùng. Giả sử nút cha còn chỗ và không phải tách tiếp.|Trong B+ Tree, khóa phân cách sao lên cha vẫn ở lá phải. Nếu nút trong cũng tràn, cần xử lý theo quy tắc tách nút trong, có thể tăng chiều cao cây.',
 ['Sau tách, có bao nhiêu khóa dữ liệu trong hai lá?','4|3|5','Bản khóa ở cha chỉ định tuyến, không thay một mục ở lá.'],
 ['Chèn vào nửa phải',25,'Lá [10,20,30] nhận 25 rồi chia đều. Theo quy tắc lấy khóa nhỏ nhất lá phải, sao khóa nào lên cha?','25|20|30'],
 ({x})=>{
  const a=[10,20,30,x].sort((u,v)=>u-v),view=table([['Lá','Khóa 1','Khóa 2'],['Trái',a[0],a[1]],['Phải',a[2],a[3]]],2,1)
  return [
   ['Chèn rồi sắp',`Thêm ${x} được [${a.join(', ')}]. Có 4 khóa trong khi lá chỉ đủ 3 chỗ.`,table([a],0,a.indexOf(x)),4],
   ['Chia tại chỉ số 2',`Hai khóa ${a[0]}, ${a[1]} ở lá trái. Hai khóa ${a[2]}, ${a[3]} ở lá phải. Nối lá trái tới lá phải.`,view,2],
   ['Sao min(lá phải)',`Khóa nhỏ nhất bên phải là ${a[2]}. Sao ${a[2]} lên cha và vẫn giữ bản dữ liệu tại lá.`,table([['Nút','Khóa'],['Cha',a[2]],['Trái',a.slice(0,2).join(', ')],['Phải',a.slice(2).join(', ')]],1),a[2]]
  ]
 },{results:['Số khóa sau chèn','Số khóa ở lá trái','Khóa sao lên nút cha'],
    needs:[729],alias:'B+Tree page split insertion separator key'})

teach(731,'Thứ tự cột trong chỉ mục ghép',
 'Chỉ mục (môn, điểm) được sắp theo thứ tự từ điển. Nếu chỉ lọc điểm, các bản ghi cần tìm còn nằm trong một đoạn liền không?',
 [choose('Lọc môn','Chỉ A','Mọi môn'),second('Điểm từ',8,6,10)],
 'Xếp khóa theo môn rồi điểm.|Định vị các khóa thỏa điều kiện.|Đếm số đoạn liên tiếp có kết quả.',
 'khóa (m,d) < (m′,d′) nếu m < m′ hoặc m = m′ và d < d′',
 'So môn trước. Chỉ khi bằng môn mới so điểm. Thứ tự này quyết định phần nào cùng nằm sát nhau ở tầng lá.',
 'Cố định cột đầu bằng phép so sánh bằng rồi đặt khoảng trên cột sau thường tạo một vùng liên tiếp. Nếu bỏ cột đầu, điều kiện điểm có thể tách thành nhiều đoạn.|Ví dụ chỉ đếm các đoạn trong dữ liệu đã cho. Tùy thống kê và hệ quản trị, trình tối ưu có thể chọn quét cả chỉ mục, nhiều lần tra hoặc quét bảng.',
 ['Trong chỉ mục (môn, điểm), A9 và B6 xếp thế nào?','A9 trước B6|B6 trước A9|Cùng vị trí','Ưu tiên cột môn nên A đứng trước B.'],
 ['Bỏ cột dẫn đầu',1,'Dãy khóa A6, A8, A9, B6, B8, B9. Chọn mọi môn có điểm ≥ 8. Có mấy đoạn khớp liên tiếp?','2|1|4'],
 ({x,y})=>{
  const a=['A','B'].flatMap(m=>[6,8,9].map(d=>[m,d])),names=a.map(r=>r.join('')),v=a.map(([m,d])=>+(!!x||m==='A')* +(d>=y))
  const starts=range(v.length).filter(i=>v[i]&&!v[i-1])
  return [
   ['INDEX(môn, điểm)',`Sáu khóa bắt đầu bằng nhóm A rồi đến B. Chọn ${x?'cả hai môn':'riêng môn A'} với điểm tối thiểu ${y}.`,table([names]),6],
   ['Đánh dấu các khóa khớp',`Có ${sum(v)} khóa đạt. Bảng đánh dấu 1 cho kết quả và 0 cho khóa bị loại.`,table([names,v],1),sum(v)],
   ['Đếm chuyển từ 0 sang 1',`${starts.length?'Đầu mỗi đoạn là '+starts.map(i=>names[i]).join(', ')+'.':'Không khóa nào khớp.'} Tổng số đoạn liên tiếp là ${starts.length}.`,pixels([v],starts,1),starts.length]
  ]
 },{results:['Số khóa trong chỉ mục','Số khóa khớp','Số đoạn liên tiếp'],
    needs:[729,711],alias:'composite index leftmost prefix Btree ORDER BY'})

teach(732,'Đọc kế hoạch nối hai bảng',
 'Một kế hoạch lặp qua từng cặp, kế hoạch khác dựng bảng băm rồi dò. Cắt giảm bảng ngoài ảnh hưởng thế nào tới công việc?',
 [number('Hàng bên trái',6,1,12),second('Hàng bên phải',8,1,16)],
 'Xác định hai nguồn trong kế hoạch.|Tính số lần so khóa của vòng lặp lồng.|Ước lượng số lượt dựng và dò nếu băm.',
 'lồng = M × N     băm ≈ M + N lượt trong mô hình',
 'So tất cả cặp cần tích hai kích thước. Băm lý tưởng cần một lượt đặt mỗi hàng bên phải và một lượt dò mỗi hàng bên trái.',
 'Giả sử phép nối bằng, không có chỉ mục, bảng bên phải đủ nhỏ để nằm trong RAM và không tính chi phí trả kết quả. Bài so số thao tác trừu tượng, mỗi lần so, chèn hoặc dò đều tính một đơn vị.|Phí băm, đụng độ và đọc đĩa có thể đổi kế hoạch. SQLite dùng các vòng lặp lồng cho phép nối. EXPLAIN QUERY PLAN trong phòng SQL cho thấy SCAN hoặc SEARCH theo từng vòng, không phải minh chứng cho thuật toán băm.',
 ['Dùng SQL JOIN có buộc mọi hệ quản trị dựng bảng băm không?','Không|Có|Chỉ khi hai bảng cùng tên','JOIN mô tả kết quả. Kế hoạch phụ thuộc hệ quản trị và chi phí ước lượng.'],
 ['Số lượt dựng và dò',{x:5,y:12},'Nối bằng trên 5 và 12 hàng. Dùng mô hình băm lý tưởng, mỗi hàng được dựng hoặc dò một lần. Có mấy lượt?','17|60|12'],
 ({x,y})=>{
  const nested=x*y,hash=x+y
  return [
   ['Kích thước M và N',`Sau bước lọc còn ${x} hàng ngoài và ${y} hàng trong. Cần ghép theo điều kiện khóa bằng nhau.`,bars(['Trái','Phải'],[x,y]),pair(x,y)],
   ['Nested loop = M × N',`Với mỗi hàng trái, so đủ ${y} hàng phải. Cần ${x} × ${y} = ${nested} phép so khóa.`,flow([x+' hàng',y+' so mỗi hàng',nested+' lần'],2),nested],
   ['Hash join = N + M',`Dựng từ ${y} hàng, dò ${x} lần, tổng ${hash} lượt. So sánh này chưa tính kích thước kết quả hay chi phí mỗi thao tác.`,bars(['Lồng','Băm'],[nested,hash],1),hash]
  ]
 },{results:['Số hàng ở hai bảng','Số cặp so sánh','Lượt dựng và dò'],
    needs:[714,728],alias:'query execution EXPLAIN QUERY PLAN nested loop hash join cost optimizer'})
