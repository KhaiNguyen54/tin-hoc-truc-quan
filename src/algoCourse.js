// Chapter 4: stable lesson IDs. The three sorting groups also drive the lab comparison.
const sortGroups=[
 ['Sắp xếp cơ bản',[17,289,232,234,233,243,240,242]],
 ['Sắp xếp so sánh nâng cao',[235,241,236,49,290,50,244,291]],
 ['Sắp xếp theo phân phối',[237,238,239]]
]
const sortIds=sortGroups.flatMap(g=>g[1])
const algoGroups=[
 ['Đo chi phí và phân tích truy hồi',[271,272]],
 ['Tìm kiếm và xử lý dãy',[16,18,273,274,275,276]],
 ...sortGroups,
 ['Chia để trị và chọn phần tử',[277,279,280]],
 ['Tham lam và lập lịch',[19,268,269,270]],
 ['Quy hoạch động trên dãy và bảng',[258,20,259,260,278,261,262,263]],
 ['Quy hoạch động trên khoảng, lưới và tập',[264,265,266,267]],
 ['Quay lui và nhánh cận',[283,281,282]],
 ['Duyệt và cấu trúc đồ thị',[245,246,247,248,249]],
 ['Đường đi ngắn nhất',[250,251,252]],
 ['Tập rời và cây khung',[253,254,255]],
 ['Luồng và ghép cặp',[256,257]],
 ['Tìm mẫu trong chuỗi',[284,285,286]],
 ['Hình học tính toán và quét sự kiện',[287,288]]
]
const algoProjects=[
 ['Từ phép đếm tới bậc tăng','Tính chính xác C(n) = n(n+1)/2 và T(n) = 2T(n/2)+n với T(1)=1 cho n bằng 2, 4, 8 và 16. So tỉ số khi gấp đôi n.','Khi n = 8, C = 36 còn T = 32. C(2n)/C(n) tiến đến 4, T(2n)/T(n) tiến đến 2. Ghi rõ phép toán đơn vị.'],
 ['Tìm trong dãy có khóa lặp','Cho dãy [1,2,4,4,4,6,8], dùng hai biên để đếm số 4, rồi dùng tổng tiền tố tính tổng các phần tử bằng 4. So với quét trực tiếp cho q truy vấn.','Hai biên là 2 và 5, tổng bằng 12. Dựng P tốn Θ(n), mỗi câu hỏi gồm hai lần tìm nhị phân và một phép trừ, tổng O(n + q log n).'],
 ['Số phép so và số lần ghi','Chạy cùng bốn dãy tăng, giảm, hỗn hợp và trùng trên Bubble, Selection, Insertion và Interchange. Đánh dấu hai bản ghi trùng để theo dõi vị trí.','Bubble thường luôn so 10 lần với n = 5. Trên dãy giảm, nó đổi 10 lần trong khi Selection đổi 2 lần. Trên [2A,2B,1C,3D,4E], Selection đảo A và B.'],
 ['Chọn cách sắp theo dữ liệu','So Merge, Quick, Quick ba miền, Heap và Tree trên dãy tăng và dãy toàn khóa bằng. Lập bảng ngăn xếp, số lần so và số lần ghi.','Với chốt cuối và phép so nhỏ hơn nghiêm ngặt, hai dãy đều làm Quick thường tách 0 và n−1. Kiểm tra một lượt phân hoạch của Quick ba miền khi mọi phần tử bằng nhau.'],
 ['Tách chi phí phân phối','Dùng Counting, Radix và Bucket trên [5,1,4,2,8]. Lập riêng bảng đếm, vị trí đầu ra và số lần ghi. Sau đó chạy Radix với [25,11,24,12,18].','Kết quả hai chữ số là [11,12,18,24,25]. Đừng kết luận thuật toán có 0 phép so khóa là miễn phí. Đo thêm số lần duyệt và kích thước bảng đếm.'],
 ['Một dãy, hai loại truy vấn','Dùng [5,1,4,2,8] để tìm phần tử hạng 3 và đếm nghịch thế. Thử lại khi dãy đã sắp.','Đáp án ban đầu là 4 và 4. Đầu vào tăng không còn nghịch thế nhưng hạng 3 vẫn là 4. Phân biệt truy hồi giữ một phần với truy hồi xử lý hai nửa.'],
 ['Giới hạn của tham lam','Cho ba việc [1,3), [2,5), [3,4) có điểm 2,8,2. Tối đa hóa số việc, tối đa hóa điểm và xếp tất cả với ít phòng nhất.','Chọn hai việc ngắn để tối đa số việc, chỉ chọn việc giữa để được 8 điểm. Có hai việc đồng thời nên cần và đủ hai phòng.'],
 ['Từ bài toán con đến nghiệm','Với cân nặng [2,3,4], điểm [3,4,5], sức chứa 6, điền bảng ba lô 0/1 và không giới hạn. Thử nén còn một hàng.','Bản 0/1 đạt 8 bằng 2+4, bản lặp đạt 9 bằng ba lần 2. Khi cập nhật theo từng món, quét sức chứa giảm cho 0/1 và tăng cho bản lặp.'],
 ['Thiết kế thứ tự điền bảng','So sánh thứ tự tính theo độ dài đoạn trong nhân chuỗi ma trận và theo số phần tử trong tập của Held–Karp. Vẽ đồ thị phụ thuộc với n = 4.','Đoạn chỉ phụ thuộc đoạn ngắn hơn, trạng thái đường đi phụ thuộc tập bớt một đỉnh. Báo riêng số trạng thái và số lựa chọn trên mỗi trạng thái.'],
 ['Kiểm chứng cắt nhánh','Vét cạn 16 tập con của bốn món (2,8), (3,9), (4,8), (5,5) với sức chứa 6. Đối chiếu từng nhánh bị cắt bằng cận phân số.','Đáp án là hai món đầu, tổng cân 5, giá trị 17. Cận phải lớn hơn hoặc bằng mọi phương án hợp lệ bên dưới nút. Ghi nút vượt tải tách riêng.'],
 ['Từ đồ thị tới thứ tự môn học','Lập đồ thị A→B, A→C, B→D, C→D. Chạy BFS, DFS, Kahn. Thêm D→A và phân tích lại các thành phần liên thông mạnh.','Ban đầu có hai đường ngắn nhất từ A tới D và hai thứ tự tô pô. Sau khi thêm cạnh, cả bốn đỉnh nằm trong cùng một thành phần liên thông mạnh.'],
 ['Khi nào được chốt khoảng cách?','Dùng A→B giá 2, A→C giá 5, C→B giá −4. So việc chốt B sớm với lặp nới lỏng và bảng mọi cặp.','Đường A→C→B giá 1. Dijkstra chuẩn có thể chốt B với 2 rồi bỏ sót cải thiện. Không có chu trình âm trên đồ thị này.'],
 ['Hai cách dựng cây khung','Trên cùng đồ thị vô hướng liên thông, sắp các cạnh để chạy Kruskal rồi đổi gốc chạy Prim. Ghi cạnh được lấy và tổng trọng số.','Mỗi cây phải có V−1 cạnh, không chu trình và có cùng trọng số tối ưu. Khi có cạnh đồng trọng số, tập cạnh kết quả có thể khác nhau.'],
 ['Ghép cặp bằng luồng','Nối nguồn tới mỗi sinh viên và mỗi đề tài tới đích với sức chứa 1. Nối các cặp hợp lệ với cùng sức chứa. Tìm ghép cực đại.','Mỗi đường tăng thêm 1 cặp. Một cạnh ngược cho phép gỡ cặp cũ. Chứng minh tối ưu bằng một lát cắt có sức chứa bằng luồng tìm được.'],
 ['Đo hiệu quả tái sử dụng ký tự','Tìm ABAC trong ABABAC bằng ba phương pháp. Ghi so sánh văn bản, tiền xử lý và bộ nhớ riêng biệt.','Cả ba trả 2. Bản trực tiếp so 9 lần, KMP quét văn bản 7 lần ngoài dựng π. Hàm Z đo trên cả chuỗi ghép.'],
 ['Trường hợp biên hình học','Tìm bao lồi khi ba điểm liên tiếp thẳng hàng. Sau đó tính độ phủ của [0,3), [3,5), [1,4). Mô tả cách xử lý dấu bằng.','Nếu loại các điểm nằm giữa cạnh, chỉ giữ hai đầu khi thẳng hàng. Độ phủ là 5. Các thay đổi bộ đếm tại cùng mốc được gộp trước khi xét đoạn kế.']
]
const algoExamples={
 16:['C = i+1 khi gặp lần đầu ở i, C = n khi vắng mặt','Tìm 4 trong [5,1,4,2,8]. Tại i = 0, 5 ≠ 4.','Tại i = 1, 1 ≠ 4. Đã so hai lần.','Tại i = 2, 4 = 4. Dừng với chỉ số 2 sau 2+1 = 3 lần.'],
 17:['C(n) = Σᵢ₌₁ⁿ⁻¹ i = n(n−1)/2     số đổi = số nghịch thế','Dãy [5,1,4,2,8]. Lượt đầu so 4 cặp, đổi 5 với 1, 4 và 2. Thu [1,4,2,5,8].','Lượt hai so 3 cặp, đổi 4 và 2. Thu [1,2,4,5,8].','Hai lượt sau thêm 2+1 phép so. Tổng 10 phép so, 4 lần đổi và 8 lần ghi vào dãy.'],
 18:['m = ⌊(L+R)/2⌋     C(n) ≤ ⌊log₂n⌋+1 với n ≥ 1','Tìm 5 trong [1,2,4,5,8]. L = 0, R = 4, m = 2.','a[2] = 4 < 5 nên L = 3. Chỉ còn [3,4].','m = ⌊(3+4)/2⌋ = 3, a[3] = 5. Dừng sau hai lần xét điểm giữa.'],
 19:['Chọn argmin fᵢ trong các hoạt động có sᵢ ≥ end','A [1,3), B [2,5), C [3,4). Xếp theo giờ kết thúc 3,4,5 được A,C,B.','Chọn A, end = 3. C bắt đầu lúc 3 nên nhận, end = 4.','B bắt đầu lúc 2 < 4 nên loại. Nhận 2 buổi. Không thể nhận cả 3 vì A và B giao nhau.'],
 20:['dp[0] = 0     dp[t] = 1 + min₍c≤t₎ dp[t−c]','Với đồng 1, 3, 4 ta có dp[1..3] = [1,2,1].','dp[4] = 1 và dp[5] = 2. Với 6, các tổng còn lại là 5,3,2.','dp[6] = 1 + min(2,1,2) = 2. Truy ngược 6 → 3 → 0 cho hai đồng 3.'],
 49:['T(n) = T(⌈n/2⌉) + T(⌊n/2⌋) + Θ(n)     T(1)=Θ(1)','Chia [5,1,4,2,8] thành [5,1,4] và [2,8]. Trộn [5] với [1] tốn một phép so.','Trộn [1,5] với [4] tốn 2 phép, [2] với [8] tốn 1.','Trộn [1,4,5] và [2,8] tốn 4 phép. Tổng 1+2+1+4 = 8. Ghi 2×(2+3+2+5) = 24 bản ghi qua hai mảng.'],
 50:['T(n) = T(q) + T(n−1−q) + Θ(n) với q khóa nhỏ hơn chốt','Dãy [5,1,4,2,8]. Chốt 8, cả 4 số đều nhỏ hơn. Không cần đổi hai vị trí khác nhau.','Chốt 2 ở đoạn [5,1,4,2] đưa 1 sang trái rồi đổi 5 với 2, thành [1,2,4,5,8].','Chốt 5 còn so với 4 một lần. Tổng 4+3+1 = 8 phép so khóa và 4 lần ghi.']
}
for(const [id,alias,time,space,why,stable] of [
 [16,'Linear search sequential search','Tốt Θ(1), trung bình và xấu Θ(n)','Θ(1)','Với một mục tiêu phân bố đều ở n vị trí, trung bình (n+1)/2 lần so. Nếu không có mục tiêu phải đọc hết.'],
 [17,'Bubble Sort','Θ(n²) trong mọi trường hợp của bản không dừng sớm','Θ(1)','Số cặp liền kề cần so là (n−1)+(n−2)+…+1 dù không có lần đổi nào. Mỗi phép đổi chỉ thực hiện khi hai khóa khác nhau.',true],
 [18,'Binary search','Tốt Θ(1), trung bình với vị trí đều và xấu Θ(log n)','Θ(1) với vòng lặp','Sau mỗi lần xét m, giữ lại nhiều nhất nửa khoảng. Chi phí này giả sử dãy có thứ tự và đọc a[m] trong Θ(1).'],
 [19,'Activity selection interval scheduling','Θ(n log n) nếu sắp bằng Merge Sort, Θ(n) khi đã sắp','Θ(n) nếu tạo danh sách đã sắp, Θ(1) để quét ngoài kết quả','Mỗi yêu cầu chỉ được xét một lần sau sắp. Ghi thêm tối đa n buổi vào danh sách kết quả.'],
 [20,'Coin change minimum coins','Θ(nk) cho tổng nguyên n và k loại đồng','Θ(n) cho bảng giá trị và đồng đã chọn','Thử tối đa k đồng mỗi tổng. Lưu một đồng tối ưu để truy ngược. Đây là thời gian giả đa thức theo giá trị n, vì biểu diễn n chỉ cần cỡ log n bit.'],
 [49,'Merge Sort','Θ(n log n) tốt, trung bình và xấu','Θ(n) vùng đệm và Θ(log n) ngăn xếp','Mỗi tầng đọc và ghi tổng cộng Θ(n) bản ghi. Trộn lấy từ trái khi hòa nên không đảo thứ tự các khóa bằng nhau.',true],
 [50,'Quick Sort Quicksort Lomuto','Tốt Θ(n log n), kỳ vọng Θ(n log n) trên hoán vị đều, xấu Θ(n²)','Ngăn xếp Θ(log n) khi chia cân bằng, Θ(n) khi lệch hoàn toàn','Với khóa phân biệt ngẫu nhiên, mỗi hạng của chốt có xác suất bằng nhau. Nếu chốt luôn lớn nhất, tổng 1+2+…+(n−1) là bậc hai. Phép đổi chốt xa có thể đảo hai khóa bằng nhau.',false]
]){
 Object.assign(lessons[id],{alias,complexity:[time,space,why]})
 if(stable!==undefined)lessons[id].stable=stable
}

// Run the actual algorithms on the same data. Do not infer performance from animation length.
function sortComparison(a){
 return sortIds.map(id=>{
 const l=lessons[id],s=l.sim({a}).at(-1).state
 return {id,title:l.title,stable:l.stable,...s}
 })
}
function showCosts(article){
 const [time,space,why]=L.complexity
 const sortable=sortIds.includes(index)
 const stable=sortable?'<p class="stableRule"><b>'+(L.stable?'Ổn định':'Không ổn định')+'</b> · '+(L.stable?'Các bản ghi bằng khóa giữ thứ tự ban đầu.':'Một số đầu vào có thể làm đảo thứ tự các bản ghi bằng khóa.')+'</p>':''
 article.innerHTML='<h3>Phân tích độ phức tạp</h3><dl class="costs"><div><dt>Thời gian</dt><dd>'+esc(time)+'</dd></div><div><dt>Bộ nhớ phụ</dt><dd>'+esc(space)+'</dd></div></dl><p>'+esc(why)+'</p>'+stable+
 '<details class="notation"><summary>Cách đọc các ký hiệu</summary><p>O(g) là cận trên, Ω(g) là cận dưới, Θ(g) cho cả hai cận tới hệ số hằng khi đầu vào đủ lớn. Bộ nhớ phụ tính cho thuật toán, bỏ qua lịch sử mô phỏng và hình 3D.</p></details>'
 if(!sortable)return
 const shared=new RegExp(lessons[17].params[0].pattern).test(values.a)
 const presets=[['Hỗn hợp','5, 1, 4, 2, 8'],['Tăng','1, 2, 3, 4, 5'],['Giảm','5, 4, 3, 2, 1'],['Khóa trùng','2, 2, 1, 3, 4'],['Bằng nhau','3, 3, 3, 3, 3']]
 if(shared&&!presets.some(([,x])=>x===values.a))presets.unshift(['Đang dùng',values.a])
 article.insertAdjacentHTML('beforeend','<h3>So sánh '+sortIds.length+' cách sắp xếp</h3>'+
 (shared?'':'<p>Để chạy chung cả 19 thuật toán, bảng dưới dùng dãy mẫu có khóa từ 1 đến 9. Dãy hai chữ số của Radix vẫn được giữ trong bài.</p>')+
 '<div class="benchChoices">'+presets.map(([name])=>'<button>'+name+'</button>').join('')+'</div><div class="benchInput"></div>'+
 '<p class="readHint">Chọn một hàng để mở mô hình với dãy này. Chữ A–E theo thứ tự gốc. Đếm phép so giữa các khóa và lần ghi bản ghi, kể cả ghi vào bộ đệm. Đổi hai ô tính hai lần ghi. Không đếm phép toán trên chỉ số, chữ số và bảng tần suất.</p>'+
 '<div class="benchRows"></div><p class="readHint">Thanh dài hơn nghĩa là nhiều thao tác hơn trong cùng cột. Một lần chạy với 5 khóa không xác định độ phức tạp tiệm cận. Counting và Radix vẫn cần duyệt dữ liệu dù không so các khóa với nhau.</p>')
 const choices=all('.benchChoices button',article),rows=article.querySelector('.benchRows')
 function render(n){
 choices.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===n))
 const a=presets[n][1],results=sortComparison(a)
 const mark=(v,i)=>'<span>'+v+'<small>'+'ABCDE'[i]+'</small></span>'
 article.querySelector('.benchInput').innerHTML=a.trim().split(/[, ]+/).map(mark).join('')
 const maxC=Math.max(...results.map(r=>r.comparisons)),maxW=Math.max(...results.map(r=>r.writes))
 const meter=(x,m)=>'<span class="opMeter" style="--size:'+100*x/m+'%">'+x+'</span>'
 rows.innerHTML='<div><b>Thuật toán</b><b>So sánh</b><b>Ghi</b></div>'+results.map(r=>
 '<button aria-current="'+(r.id===index)+'"><span>'+esc(r.title)+'<small>'+(r.stable?'Ổn định':'Không ổn định')+' · '+r.sorted.map((v,i)=>v+'ABCDE'[r.ids[i]]).join(' ')+'</small></span>'+meter(r.comparisons,maxC)+meter(r.writes,maxW)+'</button>').join('')
 all('button',rows).forEach((b,i)=>b.onclick=()=>{
 panel.close()
 if(big.open){big.close();restoreLab()}
 go(results[i].id);studio.tools.set('a',a)
 if(small.matches)$('lab').scrollIntoView()
 })
 }
 choices.forEach((btn,i)=>btn.onclick=()=>render(i))
 render(Math.max(0,presets.findIndex(([,x])=>x===values.a)))
}
