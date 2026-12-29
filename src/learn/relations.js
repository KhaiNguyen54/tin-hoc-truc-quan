// Roster used in the small relational-algebra and SQL examples.
// Each pair is a separate registration. S4 has none.
const people=['An','Bình','Chi','Dũng']
const reg=[[1,'A',8],[1,'B',6],[2,'A',9],[3,'B',7]]
const regTable=(a=reg,mark=-1)=>table([['SV','Môn','Điểm'],...a],mark)
const who=()=>number('Mã sinh viên',1,1,4)
const course=()=>opt('y','Mã môn','A','B','C')
teach(709,'Quan hệ, bộ và khóa chính ghép',
 'Một sinh viên có thể học nhiều môn. Nếu mỗi môn chỉ đăng ký một lần, làm sao nhận ra một đăng ký bị lặp?',
 [who(),course()],
 'Đọc mỗi hàng như một bộ thuộc tính.|So cặp mã sinh viên và mã môn.|Thử thêm một hàng có điểm 10.',
 'khóa = (mã sinh viên, mã môn)     mỗi cặp xuất hiện tối đa 1 lần',
 'So cả hai cột cùng nhau. Hai bộ có cùng cặp mã vi phạm khóa chính dù điểm khác nhau.',
 'Lược đồ là danh sách thuộc tính cùng kiểu và ràng buộc. Một quan hệ là tập các bộ. Trong SQL, khóa chính xác định duy nhất từng hàng, các thành phần của khóa chính theo mô hình này phải có giá trị.|Giả sử có sẵn các sinh viên 1…4 và ba môn A, B, C. Nếu quy chế cho phép học lại, có thể cần đưa học kỳ hoặc lần học vào khóa.',
 ['Tại sao chỉ mã sinh viên chưa đủ làm khóa trong bảng này?','Một người có thể học nhiều môn|Mã là số|Bảng có điểm','Sinh viên 1 có hai bản ghi hợp lệ ở hai môn khác nhau.'],
 ['Trùng mã dù điểm thay đổi',{x:3,y:1},'Bảng có 4 hàng, trong đó đã có (3, B, 7). Thử thêm (3, B, 10) với khóa (SV, môn). Sau thao tác bảng còn mấy hàng?','4|5|3'],
 ({x,y})=>{
  const m='ABC'[y],row=[x,m,10],i=reg.findIndex(r=>r[0]===x&&r[1]===m),out=i>=0?reg:[...reg,row]
  return [
   ['R(SV, môn, điểm)',`Bảng đang có 4 hàng, 3 cột. Hàng đề nghị thêm mang mã ${x}, môn ${m} và điểm 10.`,regTable(),4],
   ['So cả hai cột khóa',`Dò cặp (${x}, ${m}) trong bốn hàng, ${i<0?'chưa thấy cặp này':'đã có ở hàng thứ '+(i+1)+' với điểm '+reg[i][2]}.`,regTable(reg,i<0?-1:i+1),i<0?0:1],
   ['INSERT nếu khóa chưa có',`${i<0?'Được thêm vì khóa mới':'Từ chối do lặp khóa'} (${x}, ${m}). Số hàng sau thao tác bằng ${out.length}.`,regTable(out,i<0?out.length:i+1),out.length]
  ]
 },{results:['Số hàng ban đầu','Số khóa trùng','Số hàng sau khi thử chèn'],
    needs:[579,583],alias:'relation tuple schema primary key composite SQL'})

teach(710,'Khóa ngoại khi xóa hàng cha',
 'Nếu bỏ hồ sơ một sinh viên, điều gì xảy ra với các đăng ký đang tham chiếu tới người đó?',
 [who(),opt('y','Khi xóa','RESTRICT','CASCADE')],
 'Chọn hàng cha theo mã.|Đếm các hàng con đang tham chiếu.|Áp chính sách xóa và kiểm tra hai bảng.',
 'RESTRICT chặn nếu còn con     CASCADE xóa cả các con tham chiếu',
 'Khi xóa một hàng cha, kiểm tra khóa ngoại trong bảng con. Tùy ràng buộc đã khai báo, chặn thao tác hoặc lan truyền thao tác.',
 'Khóa ngoại yêu cầu một giá trị tham chiếu hợp lệ ở bảng cha nếu không phải NULL. Trong ví dụ mỗi đăng ký có mã sinh viên bắt buộc và chỉ tham chiếu một hồ sơ.|Giả sử ràng buộc đang bật, không có bảng khác phụ thuộc. CASCADE từ sinh viên sang đăng ký không xóa môn học. Hãy thử cả hai lựa chọn trên dữ liệu mẫu trong phòng SQL.',
 ['Nếu không có đăng ký nào của người cần xóa, RESTRICT có ngăn thao tác vì liên kết này không?','Không|Có|Chỉ khi mã chẵn','Không có hàng con nào sẽ bị mất cha.'],
 ['Xóa hồ sơ có hai đăng ký',{x:1,y:1},'Có 4 sinh viên, 4 đăng ký. Sinh viên 1 có hai đăng ký. Xóa sinh viên 1 theo CASCADE. Còn bao nhiêu đăng ký?','2|3|4'],
 ({x,y})=>{
  const kids=reg.filter(r=>r[0]===x),ok=!!y||!kids.length,out=ok?reg.filter(r=>r[0]!==x):reg
  return [
   ['DELETE cha WHERE id = '+x,`Chọn sinh viên ${x} (${people[x-1]}) trong 4 hồ sơ. Chính sách hiện tại là ${y?'CASCADE':'RESTRICT'}.`,table([['Mã','Tên'],...people.map((v,i)=>[i+1,v])],x),x],
   ['Tìm con có SV = '+x,`Trong 4 đăng ký có ${kids.length} hàng tham chiếu mã ${x}. ${kids.length?'Kiểm tra cách xử lý các liên kết này.':'Không có hàng con cần xử lý.'}`,regTable(kids),kids.length],
   ['Kiểm tra khóa ngoại',`${ok?'Xóa được hàng cha':'Xóa bị chặn vì còn tham chiếu'}. Còn ${4-Number(ok)} sinh viên và ${out.length} đăng ký, không có con mồ côi.`,regTable(out),out.length]
  ]
 },{results:['Mã sinh viên cần xóa','Số đăng ký tham chiếu','Số đăng ký còn lại'],
    needs:[709],alias:'foreign key referential integrity cascade restrict toàn vẹn tham chiếu'})

teach(711,'Phép chọn trong đại số quan hệ',
 'Lọc các đăng ký có điểm đạt một ngưỡng và thuộc một môn. Điều kiện nào quyết định một hàng được giữ lại?',
 [number('Điểm tối thiểu',7,5,10),course()],
 'Đọc điều kiện chọn.|Kiểm tra điểm của mỗi hàng.|Lấy tiếp các hàng đúng mã môn.',
 'σ₍điểm ≥ t ∧ môn = m₎(R)',
 'Giữ mọi hàng thỏa đồng thời hai điều kiện. Các cột và giá trị của hàng còn lại giữ nguyên.',
 'Phép chọn σ làm giảm hoặc giữ nguyên số bộ. Tương ứng trong SQL là điều kiện WHERE. Ví dụ không có giá trị thiếu trong cột điểm.|Hai phép chọn liên tiếp tương đương một phép chọn với AND trong mô hình này. Đổi thứ tự có thể làm thay đổi kích thước kết quả trung gian.',
 ['Lọc theo điểm rồi theo môn làm bảng kết quả có mấy cột nếu ban đầu có ba?','3|2|1','Phép chọn chỉ loại hàng.'],
 ['Kể cả điểm bằng ngưỡng',{x:7,y:1},'Môn B có hai điểm 6 và 7. Các môn khác có điểm 8 và 9. Giữ môn B và điểm ≥ 7 còn mấy hàng?','1|2|3'],
 ({x,y})=>{
  const a=reg.filter(r=>r[2]>=x),m='ABC'[y],out=a.filter(r=>r[1]===m)
  return [
   ['FROM ĐăngKý',`Nguồn có 4 hàng. Cần đồng thời đạt điểm ${x} trở lên và thuộc môn ${m}.`,regTable(),4],
   ['WHERE điểm ≥ '+x,`So lần lượt 8, 6, 9, 7 với ${x}. Có ${a.length} hàng còn lại sau điều kiện điểm.`,regTable(a),a.length],
   ['AND môn = '+m,`Trong ${a.length} hàng đó có ${out.length} hàng thuộc môn ${m}. Kết quả vẫn có đủ ba cột gốc.`,regTable(out),out.length]
  ]
 },{results:['Số đăng ký ban đầu','Số hàng đạt điều kiện điểm','Số hàng thỏa cả hai điều kiện'],
    needs:[709,577],alias:'selection predicate relational algebra sigma WHERE AND'})

teach(712,'Phép chiếu và dòng trùng',
 'Chỉ lấy một cột từ bảng đăng ký có bốn hàng. Khi nào phép chiếu cho ít hơn bốn giá trị?',
 [choose('Cột','Mã sinh viên','Môn','Điểm'),opt('y','Cách lấy','Loại trùng','Giữ trùng')],
 'Chọn thuộc tính xuất ra.|Bỏ các thuộc tính còn lại.|So ngữ nghĩa tập hợp với SELECT mặc định.',
 'πₐ(R) tương ứng SELECT DISTINCT a FROM R',
 'Phép chiếu theo tập hợp chỉ giữ một bản của mỗi bộ kết quả. Muốn như vậy trong truy vấn SQL, thêm DISTINCT.',
 'Đại số quan hệ cổ điển dùng tập hợp nên không có bộ trùng hoàn toàn. Khi bỏ bớt cột, hai bộ khác nhau có thể trở thành cùng một bộ và được gộp.|SQL thông thường giữ dòng trùng nếu không yêu cầu loại. Thứ tự hiển thị của ví dụ theo lần gặp đầu, không phải cam kết về thứ tự khi thiếu ORDER BY.',
 ['Câu lệnh nào chủ động loại dòng trùng của cột môn?','SELECT DISTINCT mon|SELECT mon|SELECT ALL mon','DISTINCT gộp các bộ kết quả trùng nhau.'],
 ['Mỗi môn một dòng',1,'Mã môn của bốn hàng là A, B, A, B. Chiếu lên cột môn theo ngữ nghĩa tập hợp còn mấy bộ?','2|4|1'],
 ({x,y})=>{
  const field=['SV','Môn','Điểm'][x],a=reg.map(r=>r[x]),out=y?a:[...new Set(a)]
  return [
   ['Chọn cột '+field,`Từ 3 cột ban đầu, chỉ đọc cột ${field}. Bảng nguồn có ${reg.length} hàng.`,regTable(),field],
   ['Bỏ cột không cần',`Đọc theo thứ tự mẫu được ${a.join(', ')}. Trước khi xét trùng vẫn có 4 giá trị.`,flow(a,0),4],
   [y?'SELECT '+field:'SELECT DISTINCT '+field,`${y?'Giữ từng lần xuất hiện':'Gộp mỗi giá trị thành một dòng'} cho dãy ${out.join(', ')}. Kết quả có ${out.length} dòng.`,table([[field],...out.map(v=>[v])]),out.length]
  ]
 },{results:['Cột được giữ','Số hàng trước khử trùng','Số hàng đầu ra'],
    needs:[709,579],alias:'projection DISTINCT set bag multiset pi SQL'})


teach(713,'Hợp, giao và hiệu của kết quả',
 'Hai môn có danh sách sinh viên riêng. Làm sao tìm người học cả hai, ít nhất một hoặc chỉ một môn chỉ định?',
 [choose('Phép toán','UNION','INTERSECT','EXCEPT'),opt('y','Thứ tự','A rồi B','B rồi A')],
 'Chiếu từng môn lên cùng cột mã.|Đặt hai danh sách vào hai tập.|Áp phép tập hợp theo thứ tự đã chọn.',
 'UNION ↔ ∪     INTERSECT ↔ ∩     EXCEPT ↔ hiệu',
 'Hợp lấy tất cả mã khác nhau. Giao chỉ giữ mã ở cả hai tập. Hiệu giữ mã trong tập thứ nhất mà tập thứ hai không có.',
 'Các truy vấn con cần trả cùng số cột và các giá trị tương thích theo vị trí. Mẫu dùng cùng cột mã sinh viên, bỏ trùng. UNION ALL lại giữ trùng giữa các kết quả.|Hợp và giao có tính giao hoán. Với hiệu, đổi thứ tự thường làm thay đổi câu trả lời. Các kết quả viết theo mã tăng để dễ đọc.',
 ['Một sinh viên đăng ký cả hai môn xuất hiện mấy lần trong UNION của hai danh sách mã?','1|2|0','UNION loại trùng trên cả hàng, ở đây mỗi hàng chỉ có một mã.'],
 ['Có B nhưng thiếu A',{x:2,y:1},'A có mã 1, 2 và B có mã 1, 3. Truy vấn B EXCEPT A trả mã nào?','3|2|1'],
 ({x,y})=>{
  const lists=['A','B'].map(m=>reg.filter(r=>r[1]===m).map(r=>r[0]))
  const a=lists[y],b=lists[1-y],mid=a.filter(i=>b.includes(i)),left=a.filter(i=>!b.includes(i)),right=b.filter(i=>!a.includes(i))
  const answer=[[1,2,3],mid,left][x],mode=['UNION','INTERSECT','EXCEPT'][x],d={kind:'sets',left,mid,right,selected:[]}
  return [
   ['SELECT sv FROM hai nhóm',`Đặt môn ${y?'B':'A'} trước với các mã ${a.join(', ')}, tiếp theo môn ${y?'A':'B'} có ${b.join(', ')}.`,table([['Trước','Sau'],[a[0],b[0]],[a[1],b[1]]]),a.length],
   ['Phân vùng hai tập',`Gọi tập đứng trước là A trên hình, tập sau là B. Mã 1 ở cả hai, riêng phía đầu có mã ${left[0]}.`,d,mid.length],
   [mode,`Áp ${mode} theo đúng thứ tự thu được ${answer.length} mã, gồm ${answer.join(', ')}. Mỗi mã chỉ tính một lần.`,{...d,selected:answer},answer.join(', ')]
  ]
 },{results:['Số sinh viên nhóm đầu','Số mã ở cả hai nhóm','Danh sách mã kết quả'],
    needs:[712,579],alias:'UNION ALL EXCEPT INTERSECT set operations'})

teach(714,'Từ tích Descartes đến phép nối',
 'Có bốn sinh viên và bốn đăng ký. Khi ghép từng cặp rồi chỉ giữ mã phù hợp, số hàng thay đổi thế nào?',
 [number('Lấy mã SV tới',3,1,4),opt('y','Điều kiện nối','Đúng mã','Mọi cặp')],
 'Giới hạn bảng sinh viên theo mã.|Lập các cặp với bốn đăng ký.|Áp điều kiện bằng nhau nếu có.',
 'S ⋈₍S.id = R.sv₎ R = σ₍S.id = R.sv₎(S × R)',
 'Có thể hiểu phép nối trong bằng cách ghép tất cả các cặp rồi chọn những cặp có mã sinh viên bằng nhau.',
 'INNER JOIN có thể tạo nhiều dòng cho một hàng bên trái nếu có nhiều hàng khớp ở bên phải. Khi không có điều kiện, CROSS JOIN tạo tích Descartes.|Đây là cách giải thích theo kết quả logic. Hệ quản trị có thể dùng chỉ mục hoặc bảng băm để không phải tạo đầy đủ mọi cặp trung gian.',
 ['Với bốn dòng mỗi bên, CROSS JOIN trả mấy dòng?','16|8|4','Mỗi hàng trong bốn hàng bên trái ghép với cả bốn hàng phải.'],
 ['Một người có hai kết quả',2,'Chỉ lấy sinh viên 1 và 2. Mã SV trong đăng ký là 1, 1, 2, 3. INNER JOIN theo mã cho mấy hàng?','3|2|8'],
 ({x,y})=>{
  const matches=steps(x,i=>reg.map(r=>+(!!y||r[0]===i+1))),n=sum(matches.flat())
  return [
   ['S.id ≤ '+x,`Có ${x} sinh viên từ mã 1 tới ${x}. Bên còn lại có 4 đăng ký, kể cả đăng ký của người ngoài nhóm được chọn.`,table([['SV','Tên'],...people.slice(0,x).map((v,i)=>[i+1,v])]),x],
   ['S × R',`Mỗi sinh viên ghép được với 4 hàng. Trước khi lọc, tích có ${x} × 4 = ${4*x} cặp.`,pixels(steps(x,()=>[1,1,1,1]),-1,1),4*x],
   [y?'CROSS JOIN':'ON S.id = R.sv',`Mỗi ô 1 là một cặp được giữ. ${y?'Không lọc mã':'Chỉ giữ mã trùng nhau'} nên kết quả có ${n} hàng.`,pixels(matches,-1,1),n]
  ]
 },{results:['Số sinh viên được xét','Số cặp trong tích','Số hàng nối được'],
    needs:[711,583],alias:'equi join theta join INNER JOIN CROSS JOIN Cartesian product'})

teach(715,'Giữ hàng không khớp với LEFT JOIN',
 'Cần danh sách sinh viên kể cả người chưa học môn A. Đặt điều kiện lọc bên phải trong ON hay trong WHERE tạo khác biệt gì?',
 [choose('Đặt điều kiện','Trong ON','Trong WHERE'),course()],
 'Dò đăng ký khớp theo mã.|Giữ cả sinh viên không khớp ở bước nối trái.|Xem điều kiện sau nối có loại dòng NULL.',
 'S LEFT JOIN R ON S.id = R.sv AND R.môn = m',
 'Nếu điều kiện môn nằm trong ON, một sinh viên không có môn ấy vẫn có một hàng với các cột đăng ký là NULL.',
 'LEFT JOIN phát sinh dòng bù khi không có hàng bên phải thỏa điều kiện nối. Đặt bộ lọc R.môn = m trong WHERE sau khi nối theo mã sẽ loại cả các dòng có R.môn là NULL.|Nếu một sinh viên có môn khác nhưng thiếu môn cần tìm thì phép nối theo mã đã có cặp khớp. Chỉ thêm OR R.môn IS NULL vào WHERE chưa giải quyết được trường hợp này.',
 ['Làm sao giữ cả người chỉ học B trong danh sách điểm A?','Đưa điều kiện môn A vào ON|Đòi môn A trong WHERE|Dùng INNER JOIN','Điều kiện trong ON cho phép sinh dòng bù khi không có cặp môn A.'],
 ['Đặt điều kiện sau nối trái',{x:1,y:1},'Có 4 người, chỉ mã 1 và 3 học B, mỗi người một lần. Nối trái theo mã rồi WHERE môn = B. Còn mấy hàng?','2|4|5'],
 ({x,y})=>{
  const m='ABC'[y],data=people.flatMap((name,i)=>{
   const rows=reg.filter(r=>r[0]===i+1&&(x||r[1]===m))
   return rows.length?rows.map(r=>[name,r[1],r[2]]):[[name,'NULL','NULL']]
  }),out=data.filter(r=>!x||r[1]===m),view=a=>table([['Tên','Môn','Điểm'],...a])
  return [
   ['ON id = sv'+(x?'':' AND môn = '+m),`Nối từ 4 sinh viên sang đăng ký. Điều kiện môn ${m} được xét ${x?'sau khi nối':'ngay khi tìm cặp khớp'}.`,regTable(),4],
   ['Bù NULL cho bên phải thiếu',`Sau bước LEFT JOIN có ${data.length} hàng, gồm ${data.filter(r=>r[1]==='NULL').length} hàng không có môn khớp được bù NULL.`,view(data),data.length],
   [x?'WHERE môn = '+m:'Không lọc thêm',`${x?'WHERE chỉ giữ phép so sánh đúng với môn '+m:'Giữ cả hàng chưa có môn '+m}. Trả về ${out.length} hàng sau cùng.`,view(out),out.length]
  ]
 },{results:['Số sinh viên ở bảng trái','Số hàng sau nối trái','Số hàng sau lọc'],
    needs:[714],alias:'outer join LEFT JOIN ON WHERE NULL'})

teach(716,'Tìm người đã học đủ mọi môn',
 'Làm thế nào diễn đạt “đã học tất cả các môn bắt buộc” bằng một phép kiểm tra có thể tính cho từng người?',
 [choose('Môn bắt buộc','A và B','Chỉ A','Cả A, B, C','Không có')],
 'Xác định tập môn cần có.|Với từng người, lấy tập bắt buộc trừ tập đã học.|Giữ người có tập thiếu rỗng.',
 'đạt(s) ⇔ M bắt buộc ∖ M đã học(s) = ∅',
 'Không tồn tại môn bắt buộc nào mà sinh viên chưa đăng ký. Xét cả những người chưa có dòng trong bảng đăng ký.',
 'Đây là ý tưởng của phép chia quan hệ với miền ứng viên là toàn bộ bảng sinh viên. Trong SQL có thể dùng hai lớp NOT EXISTS hoặc so tập hiệu với tập rỗng.|Khi không có môn bắt buộc, mọi ứng viên đều thỏa. Nếu lấy ứng viên chỉ từ bảng đăng ký thì người chưa học môn nào bị bỏ sót trong trường hợp này.',
 ['Có môn bắt buộc C mà chưa ai học, số người đạt là bao nhiêu?','0|1|4','Mỗi ứng viên đều thiếu ít nhất C.'],
 ['Chương trình chưa có môn bắt buộc',3,'Bảng sinh viên có 4 người, trong đó một người chưa đăng ký môn nào. Danh sách bắt buộc rỗng. Mấy người không thiếu môn bắt buộc?','4|3|0'],
 ({x})=>{
  const must=[['A','B'],['A'],['A','B','C'],[]][x]
  const missing=people.map((_,i)=>must.filter(m=>!reg.some(([id,c])=>id===i+1&&c===m)))
  const passed=people.filter((_,i)=>!missing[i].length)
  return [
   ['M = môn yêu cầu',`Danh sách có ${must.length} môn bắt buộc${must.length?' là '+must.join(', '):''}. Xét cả 4 sinh viên.`,flow(must.length?must:['Tập rỗng'],0,[]),must.length],
   ['Thiếu = M ∖ đã đăng ký',`Số môn còn thiếu của An, Bình, Chi, Dũng lần lượt là ${missing.map(a=>a.length).join(', ')}.`,table([['Tên','Thiếu'],...missing.map((a,i)=>[people[i],a.join(', ')||'∅'])]),sum(missing.map(a=>a.length))],
   ['NOT EXISTS môn thiếu',`Có ${passed.length} người không thiếu môn nào. ${passed.length?'Danh sách gồm '+passed.join(', ')+'.':'Tất cả còn ít nhất một mục phải học.'}`,bars(people,missing.map(a=>+!a.length)),passed.length]
  ]
 },{results:['Số môn bắt buộc','Số sinh viên được xét','Số người học đủ môn'],
    needs:[578,713],alias:'relational division NOT EXISTS forall phép chia'})


teach(717,'NULL và logic ba giá trị',
 'Khi cột điểm còn trống, điều kiện “không dưới 5” có tự động giữ dòng đó không?',
 [choose('Điều kiện','NOT (điểm < 5)','điểm IS NULL','điểm ≥ 5 OR điểm IS NULL'),second('Điểm đã có',7,0,10)],
 'Đặt một điểm đã biết và một điểm NULL.|Tính điều kiện cho từng hàng.|WHERE chỉ giữ hàng có kết quả TRUE.',
 'NOT UNKNOWN = UNKNOWN     UNKNOWN OR TRUE = TRUE',
 'Phủ định điều chưa biết vẫn là chưa biết. Muốn kiểm tra thiếu dữ liệu, dùng IS NULL.',
 'NULL biểu thị giá trị thiếu hoặc không áp dụng. Các phép so sánh thông thường với NULL trong SQL trả UNKNOWN, kể cả NULL = NULL. WHERE loại cả FALSE và UNKNOWN.|Điểm 0 là giá trị đã biết. Đổi NULL thành 0 có thể hợp lý trong một báo cáo cụ thể nhưng làm sai báo cáo khác. Quy tắc cần dựa trên nghĩa của cột.',
 ['WHERE điểm = NULL có giữ dòng thiếu điểm không?','Không|Có|Chỉ khi mọi dòng đều thiếu','So sánh bằng với NULL không trả TRUE.'],
 ['Giữ cả sinh viên chưa chấm',{x:2,y:8},'Hai điểm là 8 và NULL. WHERE điểm ≥ 5 OR điểm IS NULL giữ bao nhiêu hàng?','2|1|0'],
 ({x,y})=>{
  const a=[y,null],res=a.map(v=>x===1?v===null:x===2?v===null||v>=5:v===null?null:v>=5)
  const s=v=>v===null?'UNKNOWN':v?'TRUE':'FALSE',n=res.filter(Boolean).length
  return [
   ['Điểm = ['+y+', NULL]',`Có 2 hàng, một điểm ${y} đã biết và một điểm NULL. So sánh NULL < 5 cho UNKNOWN.`,table([['SV','Điểm'],[1,y],[2,'NULL']],2),2],
   [['NOT (điểm < 5)','điểm IS NULL','điểm ≥ 5 OR điểm IS NULL'][x],`Điều kiện đang xét cho điểm ${y} kết quả ${s(res[0])}, cho NULL kết quả ${s(res[1])}.`,table([['Điểm','Điều kiện'],[y,s(res[0])],['NULL',s(res[1])]]),s(res[1])],
   ['Lọc TRUE',`Chỉ giữ TRUE, nên có ${n} hàng qua WHERE. Hàng NULL ${res[1]?'có mặt':'bị loại'} ở đầu ra.`,bars(['Giữ','Loại'],[n,2-n],0),n]
  ]
 },{results:['Số hàng ban đầu','Giá trị logic với NULL','Số hàng được giữ'],
    needs:[715,577],alias:'three-valued logic SQL UNKNOWN IS NULL missing values'})

teach(718,'Lọc hàng rồi lọc nhóm',
 'Một môn chỉ xuất hiện trong báo cáo nếu đủ người đạt điểm sàn. WHERE và HAVING tác động vào hai thời điểm nào?',
 [number('Sàn điểm',7,5,10),second('Ít nhất (người)',2,1,3)],
 'Dùng WHERE lọc từng đăng ký.|GROUP BY theo môn.|Dùng HAVING lọc trên số đếm của nhóm.',
 'WHERE điểm ≥ t     GROUP BY môn     HAVING COUNT(*) ≥ k',
 'Kiểm tra điểm trước khi đếm. Sau đó giữ những nhóm môn có số đăng ký còn lại đạt tối thiểu k.',
 'Trong thứ tự xử lý logic, WHERE đứng trước GROUP BY, còn HAVING xét từng nhóm sau khi tính các hàm tổng hợp. Mỗi cặp người và môn chỉ có một dòng trong ví dụ.|Một môn không còn dòng sau WHERE sẽ không tự sinh nhóm có số đếm 0. Muốn báo cáo cả môn trống có thể bắt đầu từ danh mục môn và nối trái.',
 ['Điều kiện COUNT(*) ≥ 2 của từng môn thuộc mệnh đề nào?','HAVING|WHERE|FROM','Phải hình thành nhóm rồi mới có số đếm cho nhóm.'],
 ['Điểm sàn tách hai nhóm',{x:8,y:2},'Môn A có hai điểm 8, 9. B có 6, 7. Áp dụng WHERE điểm ≥ 8, GROUP BY môn rồi HAVING COUNT(*) ≥ 2. Còn mấy nhóm?','1|2|0'],
 ({x,y})=>{
  const rows=reg.filter(r=>r[2]>=x),groups=['A','B'].map(m=>[m,rows.filter(r=>r[1]===m).length]).filter(r=>r[1])
  const out=groups.filter(([,n])=>n>=y),view=a=>table([['Môn','COUNT(*)'],...a])
  return [
   ['WHERE điểm ≥ '+x,`Giữ điểm từ ${x} trở lên, còn ${rows.length} trong 4 dòng đăng ký trước khi nhóm.`,regTable(rows),rows.length],
   ['GROUP BY môn',`Lập được ${groups.length} nhóm có dữ liệu. ${groups.length?groups.map(([m,n])=>'Môn '+m+' có '+n+' dòng').join(', ')+'.':'Không có dòng nào để nhóm.'}`,view(groups),groups.length],
   ['HAVING COUNT(*) ≥ '+y,`So từng số đếm với ${y}. Báo cáo giữ ${out.length} nhóm trong số ${groups.length} nhóm đã lập.`,view(out),out.length]
  ]
 },{results:['Số hàng sau lọc','Số nhóm tạo được','Số nhóm đạt điều kiện'],
    needs:[711,714],alias:'SQL aggregate GROUP BY HAVING COUNT WHERE'})

teach(719,'Đếm hàng và đếm giá trị',
 'Một lớp có năm lượt nộp điểm, có điểm trùng và một ô chưa chấm. Ba cách dùng COUNT khác nhau ở đâu?',
 [choose('Biểu thức','COUNT(*)','COUNT(điểm)','COUNT(DISTINCT điểm)'),second('Điểm lần 4',7,6,10)],
 'Đặt năm hàng dữ liệu.|Chọn đếm hàng hoặc bỏ NULL theo biểu thức.|Nếu có DISTINCT, gộp các giá trị lặp.',
 'COUNT(*) ≥ COUNT(cột) ≥ COUNT(DISTINCT cột)',
 'Đếm toàn bộ hàng, hoặc chỉ đếm hàng có giá trị cột khác NULL, hoặc đếm các giá trị khác NULL phân biệt.',
 'Hàm tổng hợp áp dụng trên tập hàng sau khi lọc. Với COUNT, nếu không còn hàng nào cần đếm thì kết quả bằng 0. Cách đếm giá trị phân biệt còn phụ thuộc quy tắc so sánh của kiểu dữ liệu.|Khi dùng LEFT JOIN để báo cáo các nhóm rỗng, COUNT(*) vẫn đếm hàng bù. Đếm cột mã không thể NULL từ bảng con sẽ cho đúng số con đã khớp.',
 ['Năm dòng có đúng một NULL thì COUNT(cột) được mấy?','4|5|3','Các giá trị lặp vẫn được tính riêng khi không có DISTINCT.'],
 ['Đếm các mức điểm có thật',{x:2,y:8},'Dãy 6, 8, 8, 8, NULL có COUNT(DISTINCT điểm) bằng bao nhiêu?','2|3|4'],
 ({x,y})=>{
  const vals=[6,8,8,y,'NULL'],known=vals.slice(0,4),unique=[...new Set(known)],out=[vals,known,unique][x]
  return [
   ['5 lượt',`Dữ liệu là ${vals.join(', ')}. Có 5 hàng kể cả hàng chưa chấm ở cuối.`,flow(vals,4,[]),5],
   [x?'Bỏ NULL':'Giữ cả NULL',`Với ${x?'biểu thức cột, bỏ 1 NULL còn 4 giá trị':'dấu sao, đếm cả 5 bản ghi'}. Điểm 8 có thể xuất hiện nhiều lần.`,flow(x?known:vals,1,[]),x?4:5],
   [['COUNT(*)','COUNT(điểm)','COUNT(DISTINCT điểm)'][x],`${x===2?'Gộp mức điểm giống nhau':'Không loại giá trị lặp'}. Đếm trên [${out.join(', ')}] cho kết quả ${out.length}.`,bars(['*','Cột','Phân biệt'],[5,4,unique.length],x),out.length]
  ]
 },{results:['Số hàng đầu vào','Số hàng được xét','Kết quả đếm'],
    needs:[717,718],alias:'COUNT distinct null aggregation'})

teach(720,'Cửa sổ SQL và xếp hạng đồng điểm',
 'Bốn sinh viên có thể cùng điểm cao nhất. Tại sao ROW_NUMBER, RANK và DENSE_RANK gán số khác nhau cho cùng một hàng?',
 [choose('Hàm','ROW_NUMBER','RANK','DENSE_RANK'),second('Điểm Bình',9,7,10)],
 'Sắp điểm từ cao xuống thấp.|Đánh dấu nhóm bằng điểm.|Đọc thứ hạng của Chi.',
 'RANK = 1 + số người hơn điểm     DENSE_RANK = 1 + số mức điểm cao hơn',
 'RANK chừa vị trí sau đồng hạng. DENSE_RANK chỉ đếm mức điểm. ROW_NUMBER đánh số từng hàng theo thứ tự duyệt.',
 'Hàm cửa sổ giữ lại từng dòng. Dùng ORDER BY điểm DESC cho hai hàm xét đồng hạng. Với ROW_NUMBER, thêm mã tăng dần làm tiêu chí phụ cho kết quả xác định.|Thêm mã duy nhất vào ORDER BY bên trong RANK sẽ tách các hàng đồng điểm. Thứ tự trả ra ngoài có thể đặt riêng để bảng dễ đọc.',
 ['Điểm 9, 9, 8 có hạng RANK nào theo thứ tự đó?','1, 1, 3|1, 1, 2|1, 2, 3','Hai người xếp trước 8 nên hạng của 8 là 3.'],
 ['Xếp hạng điểm thi',2,'Điểm giảm dần 9, 9, 8, 7. Chi có điểm 8. DENSE_RANK của Chi là bao nhiêu?','2|3|1'],
 ({x,y})=>{
  const a=people.map((name,i)=>[name,[9,y,8,7][i],i]).sort((u,v)=>v[1]-u[1]||u[2]-v[2])
  const rows=a.map(([s,v],i)=>[s,v,i+1,1+a.filter(t=>t[1]>v).length,1+new Set(a.filter(t=>t[1]>v).map(t=>t[1])).size])
  const j=a.findIndex(t=>t[0]==='Chi'),r=rows[j],field=['ROW_NUMBER','RANK','DENSE_RANK'][x]
  return [
   ['ORDER BY điểm DESC',`Bình có ${y} điểm. Xếp giảm dần, hòa thì hiển thị mã nhỏ trước. Chi ở dòng ${j+1}.`,table([['Tên','Điểm'],...a.map(v=>v.slice(0,2))],1+j),j+1],
   ['Xét tất cả điểm > 8',`Có ${r[3]-1} người cao điểm hơn Chi nhưng chỉ ${r[4]-1} mức điểm cao hơn 8. Hai phép đếm có thể khác nhau.`,bars(['Người','Mức'],[r[3]-1,r[4]-1]),r[4]-1],
   [field+'() OVER (…) ',`Dòng Chi có số thứ tự ${r[2]}, hạng ${r[3]}, hạng đặc ${r[4]}. Chọn ${field} được ${r[2+x]}.`,table([['Tên','Điểm','STT','Hạng','Đặc'],...rows],j+1,2+x),r[2+x]]
  ]
 },{results:['Vị trí của Chi','Số mức điểm cao hơn','Giá trị xếp hạng đã chọn'],
    needs:[718],alias:'SQL window functions partition row_number rank dense_rank'})


teach(721,'Lần theo môn tiên quyết bằng CTE đệ quy',
 'C cần học B, B lại cần A. Nếu chỉ đọc hàng của C, ta sẽ bỏ sót môn nào?',
 [choose('Môn muốn học','B','C','A'),opt('y','Quy định','B cần A','B không cần A')],
 'Đọc tiên quyết trực tiếp.|Lặp truy vấn với mã mới tìm được.|Dừng khi không thêm được môn nào.',
 'WITH RECURSIVE T AS (mốc đầu UNION bước từ T)',
 'Bắt đầu bằng các môn cần trực tiếp. Ở mỗi lượt, từ môn mới tìm được, dò tiếp môn mà nó yêu cầu.',
 'Biểu thức bảng chung (CTE) đệ quy có một phần neo và một phần đệ quy. Ví dụ chỉ giữ cột mã, dùng UNION để loại mã đã thấy. Môn không yêu cầu môn khác có giá trị tiên quyết NULL và không đưa NULL vào kết quả.|Đồ thị mẫu không có chu trình. Nếu thêm cột độ sâu vào kết quả thì cùng một mã ở độ sâu khác nhau sẽ không còn là dòng trùng. Khi ấy phải có biện pháp dừng khác.',
 ['Nếu môn không có tiên quyết, phần neo trả mấy hàng sau lọc NULL?','0|1|2','Không có mã hợp lệ nào để bắt đầu lặp.'],
 ['Chuỗi môn tiên quyết',1,'C cần B, B cần A, A không yêu cầu gì. Tính cả gián tiếp nhưng không tính C, có bao nhiêu môn cần học?','2|1|3'],
 ({x,y})=>{
  const start=['B','C','A'][x],prev={C:'B',B:y?null:'A',A:null},out=[]
  let v=prev[start]
  while(v&&!out.includes(v)){out.push(v);v=prev[v]}
  const a=[start,...out]
  return [
   ['Neo từ môn '+start,`Xét môn ${start}, kết quả trực tiếp ${out.length?'là '+out[0]:'rỗng'}. Chính môn ${start} không nằm trong danh sách cần học trước.`,table([['Môn','Cần'],...Object.entries(prev).map(([k,v])=>[k,v||'NULL'])]),Number(!!out.length)],
   ['JOIN với kết quả trước',`Sau lượt tìm tiếp, thêm ${Math.max(0,out.length-1)} mã gián tiếp. Đường ngược đang có là ${a.join(' → ')}.`,flow(a,a.length-1),a.length-1],
   ['UNION và dừng khi hết mã mới',`Không tìm thêm tiên quyết ở cuối chuỗi ${a.join(' → ')}. Sau khi bỏ môn xuất phát, còn ${out.length} môn cần học.`,bars(['Trực tiếp','Tất cả'],[Number(!!out.length),out.length],1),out.length]
  ]
 },{results:['Số môn trực tiếp','Số môn đã tìm thấy','Số môn tiên quyết khác nhau'],
    needs:[714,713],alias:'WITH RECURSIVE CTE SQL transitive closure'})
