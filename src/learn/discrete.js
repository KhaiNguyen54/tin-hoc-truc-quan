// Propositions, finite sets and counting.
const truth=b=>b?'Đúng':'Sai'
teach(577,'Khi nào phép kéo theo sai?',
 'Lớp đặt quy tắc “nếu nộp đúng hạn thì được chấm”. Trường hợp nào bác bỏ quy tắc?',
 [choose('Nộp đúng hạn','Có','Không'),opt('y','Được chấm','Có','Không')],
 'Gọi việc nộp đúng hạn là P.|Gọi việc được chấm là Q.|Tìm dòng có P đúng và Q sai.',
 'P → Q ≡ ¬P ∨ Q','P kéo theo Q đúng khi P sai hoặc Q đúng. Chỉ có một dòng làm mệnh đề sai.',
 'Mệnh đề là câu có thể gán đúng hoặc sai. Trong logic mệnh đề, phép kéo theo loại đúng trường hợp lời hứa bị vi phạm.|Nếu nộp muộn, quy tắc không nói giáo viên có chấm hay không. Suy ra “đã được chấm thì nộp đúng hạn” là đảo chiều suy luận.',
 ['Có bao nhiêu dòng đúng trong bảng P → Q?','3|1|2','Trong bốn cách gán chỉ dòng P đúng, Q sai vi phạm quy tắc.'],
 ['Bài nộp muộn vẫn được chấm',{x:1,y:0},'Một bạn nộp muộn nhưng được chấm. Giá trị của “đúng hạn → được chấm” là gì?','Đúng|Sai|Không xác định'],
 ({x,y})=>{
  const p=!x,q=!y,r=!p||q, grid=k=>table([['P','Q','¬P','P → Q'],...steps(4,i=>[!(i>>1),!(i&1),!!(i>>1),!!(i>>1)||!(i&1)].map(truth))],1+2*x+y,k)
  return [
   ['P = '+truth(p),`Nộp ${p?'đúng hạn':'muộn'} nên P ${truth(p).toLowerCase()}. Chọn hai dòng có P như vậy.`,grid(0),truth(p)],
   ['Q = '+truth(q),`Bạn này ${q?'được':'không được'} chấm. Ghép với P, ta ở dòng ${1+2*x+y} của bảng.`,grid(1),truth(q)],
   ['¬P ∨ Q',`Phủ định P là “${truth(!p)}”. Lấy HOẶC với “${truth(q)}” được “${truth(r)}”.`,grid(3),truth(r)]
  ]
 },{results:['Tiền đề P','Kết luận Q','Giá trị của P ⇒ Q'],
    alias:'logic mệnh đề bảng chân trị implication',needs:[438],hint:'Đổi việc nộp bài, rồi tắt cả hai lựa chọn. Lời hứa có bị vi phạm không?'})

teach(578,'Với mọi hay tồn tại?',
 'Một phép thử đạt nếu số đo ít nhất bằng ngưỡng. Cần bao nhiêu phép thử đạt để nói “mọi phép thử đều đạt”?',
 [number('Ngưỡng',3,1,9),opt('y','Lượng từ','Mọi','Có ít nhất một')],
 'Liệt kê đúng miền xét.|So từng số đo với ngưỡng.|Đếm số đúng và áp dụng lượng từ.',
 '∀i P(i) ⇔ số đúng = n    ∃i P(i) ⇔ số đúng ≥ 1',
 'Với mọi đòi hỏi tất cả phần tử thỏa điều kiện. Tồn tại chỉ cần một nhân chứng.',
 'Lượng từ cho biết phạm vi của một phát biểu. Với dãy 2, 4, 6, 8, miền chỉ gồm bốn vị trí.|Phủ định của “mọi số đều đạt” là “có một số không đạt”. Chỉ một phản ví dụ đã đủ, dù ba số kia đều đạt.',
 ['Dãy có một số dưới ngưỡng. Khẳng định nào chắc chắn sai?','Tất cả đạt|Có số đạt|Có số trượt','Một số dưới ngưỡng bác bỏ lượng từ với mọi.'],
 ['Tìm một nhân chứng',{x:7,y:1},'Trong 2, 4, 6, 8 có ít nhất một số lớn hơn hoặc bằng 7. Phát biểu này thế nào?','Đúng|Sai|Cần hai số đạt'],
 ({x,y})=>{
  const a=[2,4,6,8],b=a.filter(t=>t>=x),n=b.length,ok=y?n>0:n===4
  return [
   ['D = {2, 4, 6, 8}',`Miền D có bốn số. Điều kiện của từng số là lớn hơn hoặc bằng ${x}.`,bars(a,a),4],
   [`t ≥ ${x}`,`Các số đạt gồm ${b.join(', ')||'tập rỗng'}. Đếm được ${n} trong 4 số.`,table([['t',...a],['Đạt',...a.map(t=>t>=x?'✓':'×')]],1),n],
   [y?'đếm ≥ 1':'đếm = 4',`Kiểm tra ${n} ${y?'≥ 1 cho lượng từ tồn tại':'= 4 cho lượng từ với mọi'}. Kết luận “${truth(ok)}”.`,bars(['Đạt','Thiếu'],[n,4-n],y?0:1),truth(ok)]
  ]
 },{results:['Số phần tử trong miền D','Số phần tử thỏa điều kiện','Mệnh đề đã chọn'],
    needs:[577],hint:'Đẩy ngưỡng lên 7 rồi so hai lượng từ trên cùng một dãy.'})

teach(579,'Phép toán trên tập hợp',
 'Bạn đọc cả hai sách có tên trong danh sách nào? Thử lọc theo giao, hợp hoặc hiệu.',
 [choose('Phép tính','Giao','Hợp','Hiệu A ∖ B'),second('Mã đầu của B',1,1,3)],
 'Ghi các phần tử của từng tập.|Kiểm tra hai cờ thành viên.|Giữ mỗi phần tử hợp lệ đúng một lần.',
 'A ∩ B · cùng thuộc hai tập     A ∪ B · thuộc ít nhất một tập',
 'Giao đòi hỏi cả hai điều kiện, hợp đòi hỏi ít nhất một điều kiện. Hiệu A trừ B giữ phần tử chỉ ở A.',
 'Tập hợp không lưu số lần lặp hay thứ tự. Mỗi số ở đây là một mã bạn đọc. A luôn là {1, 2, 3}. B gồm hai mã liên tiếp bắt đầu ở ô Mẫu.|Hiệu có hướng. Bạn đọc chỉ mượn cuốn thứ hai nằm trong B ∖ A và bị loại khỏi A ∖ B.',
 ['Đổi thứ tự A và B có thể thay kết quả nào?','Hiệu|Hợp|Giao','Giao và hợp có tính giao hoán. Hiệu kiểm tra cả thứ tự.'],
 ['Phần riêng của tập A',{x:2,y:3},'A = {1, 2, 3} và B = {3, 4}. Có bao nhiêu phần tử trong A ∖ B?','2|1|4'],
 ({x,y})=>{
  const a=[1,2,3],b=[y,y+1],u=[...new Set([...a,...b])],z=u.filter(i=>[a.includes(i)&&b.includes(i),true,!b.includes(i)][x])
  const diag=k=>({kind:'sets',left:a.filter(t=>!b.includes(t)),mid:b.filter(t=>a.includes(t)),right:b.filter(t=>!a.includes(t)),selected:k===2?z:[]})
  return [
   ['A = {1,2,3}',`Đánh dấu A trên vòng trái. B có hai mã ${y} và ${y+1}.`,diag(0),a.length],
   ['B = {'+b+'}',`Vùng chung có ${5-u.length} mã. Hai vòng có tất cả ${u.length} mã khác nhau.`,diag(1),u.length],
   [['A ∩ B','A ∪ B','A ∖ B'][x],`Giữ ${['vùng chung','cả hai vòng','phần riêng của A'][x]}, được {${z.join(', ')}}. Số mã là ${z.length}.`,diag(2),z.length]
  ]
 },{results:['Số mã trong A','Số mã khác nhau trong hai tập','Số mã được giữ'],
    alias:'set union intersection Venn',hint:'Thử phép hiệu rồi dịch mã đầu của B từ 1 tới 3.'})

teach(580,'Đếm không trùng bằng bao hàm – loại trừ',
 'Có 8 bạn học Python và 6 bạn học SQL. Biết số học cả hai, tính số bạn học ít nhất một môn.',
 [number('Cả hai môn',2,0,6)],'Cộng hai số lượt đăng ký.|Xác định phần giao bị đếm hai lần.|Trừ đúng một lần phần giao.',
 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
 'Kích thước hợp bằng tổng số phần tử hai tập trừ đi số phần tử chung.',
 'Khi cộng kích thước từng tập, một người học hai môn đóng góp hai lượt. Mục tiêu là đếm người, mỗi người góp một.|Nếu hai tập rời nhau, phần trừ bằng không. Nếu B nằm trọn trong A, hợp có kích thước bằng A.',
 ['Nếu cả 6 bạn SQL đều học Python, hợp có mấy bạn?','8|14|6','Tập SQL nằm trọn trong tập Python nên chỉ có 8 người.'],
 ['Ghi danh hai lớp lập trình',4,'Lớp Python có 8 bạn, SQL có 6 bạn và 4 bạn học cả hai. Có mấy người khác nhau?','10|14|6'],
 ({x})=>[
  ['8 + 6 = 14',`Cộng 8 với 6 được 14 lượt đăng ký, trong đó ${x} người học cả hai.`,bars(['Python','SQL'],[8,6]),14],
  [`8 − ${x} ; 6 − ${x}`,`Có ${8-x} người chỉ học Python và ${6-x} người chỉ học SQL. Còn ${x} người nằm trong cả hai danh sách.`,bars(['Riêng A','Chung','Riêng B'],[8-x,x,6-x],1),x],
  ['14 − '+x,`Bớt ${x} lượt bị lặp. Tổng số người là 14 − ${x} = ${14-x}, cũng bằng ${8-x} + ${x} + ${6-x}.`,bars(['Lượt','Người'],[14,14-x],1),14-x]
 ],{results:['Lượt đăng ký',['Học cả hai môn','người'],['Học ít nhất một môn','người']],
    needs:[579]})

teach(581,'Ánh xạ và ảnh của một tập',
 'Ba máy gửi bản ghi vào ba kho. Khi nào từ kho đích có thể lần ngược duy nhất đến máy gửi?',
 [choose('Đích máy C','Kho 3','Kho 2','Kho 1')],
 'Mỗi máy có đúng một đích.|Gom các máy có cùng ảnh.|Đếm số kho được dùng.',
 'f đơn ánh ⇔ f(u) = f(v) kéo theo u = v',
 'Đơn ánh nghĩa là hai đầu vào khác nhau luôn có hai ảnh khác nhau. Toàn ánh nghĩa là mọi đích đều có nguồn.',
 'Một hàm gán đúng một đầu ra cho mỗi đầu vào. Hai đầu vào cùng ảnh vẫn tạo thành một hàm hợp lệ.|Với hai tập hữu hạn cùng kích thước, nếu không có va chạm thì mọi đích được dùng đúng một lần. Hàm khi đó là song ánh và có hàm ngược.',
 ['Hai máy cùng một đích có còn là hàm?','Có|Không|Chỉ khi có 4 kho','Mỗi máy vẫn có đúng một kho nhận. Điều mất đi là tính đơn ánh.'],
 ['Hai nguồn cùng kho',1,'Máy A gửi vào kho 1, B gửi vào kho 2, C cũng gửi vào kho 2. Tập ảnh của ba máy chứa mấy kho?','2|3|1'],
 ({x})=>{
  const a=[1,2,3-x],n=new Set(a).size
  const g=i=>({kind:'map',left:['A','B','C'],right:['1','2','3'],links:a.map(j=>j-1),active:i})
  return [
   ['f(A)=1, f(B)=2',`Hai máy đầu dùng hai kho khác nhau. Chọn đích ${a[2]} cho máy C.`,g(0),2],
   ['f(C)='+a[2],`C đến kho ${a[2]} nên ${x?'trùng với '+(x===1?'B':'A'):'có kho riêng'}.`,g(2),a[2]],
   ['ảnh = {'+[...new Set(a)]+'}',`Có ${n} kho nhận dữ liệu. Ánh xạ ${x?'không đơn ánh và để trống kho 3':'là song ánh vì từng kho có đúng một nguồn'}.`,g(-1),n]
  ]
 },{results:['Số kho của A và B','Kho nhận dữ liệu từ C','Số kho được dùng'],
    needs:[579],alias:'hàm số đơn ánh toàn ánh song ánh function bijection'})

teach(582,'Quan hệ tương đương và lớp dư',
 'Nhóm các số từ 0 đến 8 theo số dư khi chia. Vì sao mỗi số thuộc đúng một nhóm?',
 [number('Số chia',3,2,4),second('Số cần xét',4,0,8)],
 'Tính phần dư từng số.|Gom các số cùng dư.|Đọc lớp chứa số đã chọn.',
 'a ∼ b ⇔ a mod m = b mod m',
 'Hai số tương đương khi có cùng số dư với cùng một số chia dương.',
 'Một quan hệ tương đương có tính phản xạ, đối xứng và bắc cầu. Ở đây cả ba tính chất đều suy ra từ phép so sánh bằng giữa các số dư.|Các lớp rời nhau và phủ hết miền. Mỗi số có đúng một số dư từ 0 đến m trừ một, kể cả khi lớp cuối có ít phần tử hơn.',
 ['Hai số cùng dư với một số thứ ba có cùng dư với nhau?','Có|Không|Chỉ khi chia hết','Đó là tính bắc cầu của quan hệ cùng dư.'],
 ['Lớp dư theo môđun 4',{x:4,y:6},'Từ 0 tới 8, có bao nhiêu số cùng dư với 6 khi chia 4, kể cả 6?','2|3|4'],
 ({x,y})=>{
  const r=y%x,g=steps(x,i=>range(9).filter(t=>t%x===i))
  const rows=[['Dư','Các số'],...g.map((a,i)=>[i,a.join(', ')])]
  return [
   [`${y} mod ${x}`,`Viết ${y} = ${x} × ${Math.floor(y/x)} + ${r}. Cần tìm các số có dư ${r}.`,table(rows,r+1,0),r],
   ['a ∼ b ⇔ dư bằng nhau',`Có ${x} lớp. Mỗi số từ 0 đến 8 xuất hiện một lần, lớp dư ${r} là {${g[r].join(', ')}}.`,table(rows,r+1),x],
   ['Số phần tử của lớp',`Đếm các số cách nhau ${x} đơn vị trong lớp của ${y}, được ${g[r].length} số.`,bars(g.map((_,i)=>'Dư '+i),g.map(a=>a.length),r),g[r].length]
  ]
 },{results:['Số dư cần tìm','Số lớp dư','Số phần tử cùng lớp'],
    needs:[581],alias:'equivalence partition modulo'})

teach(583,'Quy tắc nhân và cây lựa chọn',
 'Một biểu tượng có màu và hình. Có bao nhiêu thiết kế nếu mọi cặp màu và hình đều dùng được?',
 [number('Số màu',3,1,5),second('Số hình',2,1,4)],
 'Đếm lựa chọn màu.|Từ mỗi màu đếm số hình.|Cộng số lá ở mọi nhánh.',
 'N = m × h','Mỗi trong m màu ghép được h hình nên số cặp bằng m nhân h.',
 'Khi chọn theo nhiều bước, mỗi chuỗi quyết định tạo ra một kết quả. Quy tắc nhân áp dụng khi số cách ở bước sau như nhau cho từng lựa chọn trước.|Nếu màu đỏ chỉ cho phép hình tròn, phải cộng số hình được phép của từng màu. Dùng tích cũ khi đó sẽ đếm thừa.',
 ['Hai màu với ba hình mỗi màu cho mấy cặp?','6|5|8','Cả hai nhánh đều có ba lá, tổng là 3 + 3.'],
 ['Bốn màu trên cùng bảng',{x:4,y:3},'Biểu tượng có 4 màu và 3 hình. Có mấy cặp màu và hình?','12|7|64'],
 ({x,y})=>{
  const grid=k=>table([['',...steps(y,i=>'H'+(i+1))],...steps(x,i=>['M'+(i+1),...steps(y,j=>i*y+j+1)])],k)
  return [
   ['m = '+x,`Chọn một trong ${x} màu. Mỗi hàng biểu diễn một màu khác nhau.`,grid(1),x],
   ['h = '+y,`Với một màu cụ thể có ${y} lựa chọn hình, tương ứng ${y} cột.`,grid(x),y],
   [`${x} × ${y}`,`Các ô không trùng nhau. Có ${x} × ${y} = ${x*y} thiết kế khác nhau.`,grid(-1),x*y]
  ]
 },{results:['Số màu','Số hình mỗi màu','Số cặp màu và hình'],
    needs:[579],alias:'tổ hợp đếm product rule'})

const product=(n,k)=>range(k).reduce((a,i)=>a*(n-i),1)
teach(584,'Chọn nhóm bằng tổ hợp',
 'Chọn k người từ một lớp để thảo luận, không phân vai. Tại sao đếm theo thứ tự sẽ thừa?',
 [number('Số người n',5,4,9),second('Chọn k',2,1,4)],
 'Chọn lần lượt, không hoàn lại.|Đếm các hoán vị trong cùng nhóm.|Chia để bỏ thứ tự.',
 'C(n,k) = n! / [k! (n−k)!]',
 'Lấy tích k số giảm dần bắt đầu từ n, rồi chia cho k giai thừa.',
 'Tổ hợp chỉ giữ tập người được chọn. Hai danh sách An rồi Bình và Bình rồi An là cùng một nhóm.|Mỗi nhóm k người bị đếm k giai thừa lần vì tất cả thứ tự đều có mặt. Công thức này giả sử không ai được chọn hai lần.',
 ['C(4,2) bằng bao nhiêu?','6|12|8','Có 4 × 3 cặp có thứ tự. Mỗi nhóm hai người bị đếm hai lần.'],
 ['Chia nhóm ba người',{x:6,y:3},'Chọn 3 trong 6 người, không phân vai. Có bao nhiêu nhóm?','20|120|18'],
 ({x,y})=>{
  const a=product(x,y),b=product(y,y),g=i=>table([['Chọn','Còn','Số dãy'],...steps(y,j=>[j+1,x-j,product(x,j+1)])],i)
  return [
   [range(y).map(i=>x-i).join(' × '),`Lần lượt chọn ${y} từ ${x} người. Số dãy có thứ tự là ${a}.`,g(y),a],
   [`${y}! = ${b}`,`Mỗi nhóm xuất hiện theo ${y}! = ${b} thứ tự khác nhau. Chẳng hạn đổi chỗ hai thành viên vẫn giữ nguyên nhóm nếu có ít nhất hai người.`,bars(['Số dãy','Lần lặp'],[a,b],1),b],
   [`${a} / ${b}`,`Chia số dãy cho số lần lặp. C(${x}, ${y}) = ${a}/${b} = ${a/b} nhóm.`,bars(['Có thứ tự','Nhóm'],[a,a/b],1),a/b]
  ]
 },{results:['Số dãy có thứ tự','Số lần đếm mỗi nhóm','Số nhóm khác nhau'],
    needs:[583],alias:'combination binomial coefficient'})

teach(585,'Chỉnh hợp và hoán vị',
 'Chọn trưởng nhóm, thư ký và các vai khác nhau cho một đội. Khi nào phải giữ thứ tự chọn?',
 [number('Ứng viên',5,4,8),second('Số vai',3,1,4)],
 'Xếp vai theo thứ tự cố định.|Bỏ người đã được giao vai.|Nhân số cách còn lại.',
 'A(n,k) = n! / (n−k)!','K vị trí phân biệt dùng k thừa số từ n đếm lùi. Nếu xếp hết n người thì được n giai thừa.',
 'Một chỉnh hợp gán các phần tử khác nhau vào vị trí có nhãn. Đổi chỗ hai người làm thay đổi kết quả.|Hoán vị là trường hợp dùng tất cả phần tử. Nếu một người có thể kiêm nhiều vai thì số cách thành n mũ k.',
 ['Đổi trưởng nhóm với thư ký có thành cách mới?','Có|Không|Chỉ khi đội lẻ','Hai vai mang tên khác nhau nên đây là hai phép gán.'],
 ['Bốn người xếp bốn ghế',{x:4,y:4},'Có 4 người ngồi vào 4 ghế đánh số. Có mấy hoán vị?','24|16|6'],
 ({x,y})=>{
  const a=steps(y,i=>x-i),b=steps(y,i=>product(x,i+1)),labels=steps(y,i=>'Vai '+(i+1))
  return [
   ['n = '+x,`Vai thứ nhất có ${x} ứng viên. Mỗi người được chọn tối đa một lần.`,bars(labels,a,0),x],
   [`n − k + 1 = ${x-y+1}`,`Trước vai cuối đã dùng ${y-1} người nên còn ${x-y+1} lựa chọn.`,bars(labels,a,y-1),x-y+1],
   [a.join(' × '),`Tích số cách theo từng vai là ${a.join(' × ')} = ${b.at(-1)}. Không chia cho số thứ tự.`,bars(labels,b,y-1),b.at(-1)]
  ]
 },{results:['Ứng viên cho vai đầu','Lựa chọn cho vai cuối','Số cách phân vai'],
    needs:[583,584],alias:'permutation arrangement'})

teach(586,'Nguyên lý Dirichlet',
 'Phân các tệp vào ba ổ. Dù chia khéo tới đâu, ít nhất một ổ phải chứa bao nhiêu tệp?',
 [number('Số tệp',8,1,18),second('Số ổ',3,2,5)],
 'Chia đều phần nguyên.|Đếm số tệp dư.|Bổ sung một chỗ nếu còn dư.',
 'max tải ≥ ⌈n / m⌉','Tải lớn nhất không nhỏ hơn thương của số tệp và số ổ làm tròn lên.',
 'Giả sử mỗi ổ đều có ít hơn cận trên hình. Cộng các sức chứa sẽ không đủ cho n tệp. Đây là lập luận phản chứng.|Phân đều nhất cho thấy cận này đạt được. Một cách chia khác có thể khiến một ổ chứa nhiều hơn. Ta chỉ đếm tệp, không xét số byte.',
 ['Bốn tệp vào ba ổ bảo đảm có một ổ chứa ít nhất mấy tệp?','2|1,33|3','Nếu mỗi ổ chỉ có một tệp thì mới lưu được ba.'],
 ['Cân tải ba ổ đĩa',{x:10,y:3},'Chia 10 tệp có cùng dung lượng vào 3 ổ. Tải của mỗi ổ là số tệp nhận được. Giá trị nhỏ nhất có thể của tải lớn nhất là bao nhiêu?','4|3|5'],
 ({x,y})=>{
  const a=Math.floor(x/y),r=x%y,loads=steps(y,i=>a+(i<r)),labels=steps(y,i=>'Ổ '+(i+1))
  return [
   ['q = '+a,`Mỗi ổ nhận ${a} tệp thì đã xếp ${a*y} trong số ${x} tệp.`,bars(labels,steps(y,()=>a)),a],
   ['r = '+r,`Còn ${r} tệp. Tăng tải thêm một tệp ở ${r} ổ khác nhau.`,bars(labels,loads,r-1),r],
   [`⌈${x}/${y}⌉`,`Chia cân nhất được [${loads.join(', ')}]. Nếu giới hạn ở ${Math.ceil(x/y)-1} mỗi ổ thì không đủ chỗ.`,bars(labels,loads,0),Math.ceil(x/y)]
  ]
 },{results:['Thương nguyên','Số tệp dư',['Ổ đầy nhất khi chia đều','tệp']],
    alias:'pigeonhole principle nguyên lý chuồng bồ câu',hint:'Tăng số tệp thêm một sau khi vừa chia hết. Quan sát tải lớn nhất.'})

teach(587,'Đếm hành trình bằng ma trận kề',
 'Một thông điệp phải qua đúng hai cạnh từ A đến C. Có mấy cách đi nếu cho phép lặp đỉnh?',
 [choose('Cạnh phụ','Không thêm','B → C','A → C'),opt('y','Vòng tại C','Không','Có')],
 'Ghi cạnh đi ra vào từng hàng.|Nhân hàng A với cột C.|Cộng các tích qua từng đỉnh giữa.',
 '(M²)₍A,C₎ = Σᵥ M₍A,v₎ M₍v,C₎',
 'Với mỗi đỉnh giữa, nhân số cách đi đến nó và số cách đi tiếp tới C, sau đó cộng lại.',
 'Ma trận kề của đồ thị có hướng ghi một tại hàng nguồn và cột đích nếu có cạnh. Cố định các cạnh A đến B, A đến D, D đến C.|Lũy thừa bậc k đếm hành trình đúng k cạnh. Một cạnh đi thẳng tới C chưa đủ hai bước, trừ khi sau đó đi tiếp qua vòng tại C. Đường đơn có thêm điều kiện không lặp đỉnh.',
 ['Mũ ba của ma trận kề đếm hành trình dài mấy cạnh?','3|2|Tối đa 3','Mỗi lần nhân ma trận nối thêm đúng một cạnh.'],
 ['Hành trình qua một đỉnh trung gian',1,'Có A → B, A → D, B → C và D → C. Có mấy hành trình hai cạnh từ A tới C?','2|1|4'],
 ({x,y})=>{
  const m=[[0,1,+(x===2),1],[0,0,+(x===1),0],[0,0,y,0],[0,0,1,0]],v=['A','B','C','D']
  const products=m[0].map((a,i)=>a*m[i][2]),n=sum(products)
  return [
   ['Đọc hàng A',`Hàng A là [${m[0]}]. Có ${sum(m[0])} lựa chọn cho cạnh đầu.`,table([['M',...v],...v.map((a,i)=>[a,...m[i]])],1),sum(m[0])],
   ['M[A,v] × M[v,C]',`Cột C là [${m.map(r=>r[2])}]. Các tích theo A, B, C, D là [${products}].`,table([['Qua',...v],['Tới',...m[0]],['Đi',...m.map(a=>a[2])],['Tích',...products]],3),products.join(' · ')],
   [products.join(' + '),`Qua ${v.filter((_,i)=>products[i]).join(' và ')} có tổng cộng ${n} hành trình dài hai cạnh.`,bars(v,products),n]
  ]
 },{results:['Số cạnh đi từ A','Đóng góp từng đỉnh','Số hành trình'],
    needs:[583,22],alias:'đồ thị adjacency matrix walk'})

teach(588,'Quy nạp và tổng các số lẻ',
 'Xếp thêm hai cạnh của một hình vuông chấm tròn. Vì sao tổng n số lẻ đầu tiên là n bình phương?',
 [number('Cạnh n',3,1,8)],'Kiểm tra hình vuông đầu tiên.|Giả sử có n² chấm.|Thêm hai dải và một góc mới.',
 '1 + 3 + … + (2n−1) = n²',
 'N bình phương cộng hai lần n rồi cộng một bằng bình phương của n cộng một.',
 'Chứng minh quy nạp cần mệnh đề đúng ở điểm đầu và một suy luận từ trường hợp n đến n cộng một cho mọi n hợp lệ.|Có thể thử vài hình để đoán quy luật. Bước chứng minh là tách viền mới thành hai dải dài n và một ô góc, luôn có 2n + 1 ô.',
 ['Khi tăng cạnh từ 3 lên 4, thêm mấy ô?','7|6|8','Hai dải 3 ô và một góc chung cho 7 ô mới.'],
 ['Viền ngoài hình vuông',5,'Đã có 25 ô vuông xếp thành hình cạnh 5. Sau khi thêm viền để được hình cạnh 6, tổng là bao nhiêu?','36|35|11'],
 ({x})=>{
  const grid=k=>pixels(steps(x+1,i=>steps(x+1,j=>i<x&&j<x?110:k===0?0:k===1&&i===j?0:230)))
  return [
   [`${x}² = ${x*x}`,`Ban đầu 1 = 1². Giả sử hình cạnh ${x} có đúng ${x*x} ô, bằng tổng ${x} số lẻ đầu.`,grid(0),x*x],
   [`2 × ${x} + 1`,`Hai dải cạnh thêm ${2*x} ô. Tính cả ô góc được số lẻ kế tiếp ${2*x+1}.`,grid(1),2*x+1],
   [`${x*x} + ${2*x+1} = ${x+1}²`,`Hình cạnh ${x+1} có ${(x+1)**2} ô. Cách thêm viền này áp dụng cho mọi cạnh nguyên dương.`,grid(2),(x+1)**2]
  ]
 },{results:['Tổng trước khi thêm','Số lẻ kế tiếp','Tổng sau khi thêm'],
    needs:[583],alias:'induction quy nạp toán học'})
