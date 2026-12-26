const curriculum=[
['Luồng dữ liệu trong bộ xử lý','Bắt đầu từ phép chia lấy dư và lũy thừa của 2. Các bài hợp ngữ dùng RV32I, mỗi lệnh dài 4 byte.','Patterson & Hennessy, Computer Organization and Design RISC-V Edition, chương 1–6. RISC-V International, The RISC-V Instruction Set Manual, tập I và II. Quy ước gọi hàm theo RISC-V ELF psABI.','Viết vòng lặp cộng 16 phần tử bằng RV32I. Ghi địa chỉ từng lần đọc và số lệnh thực thi. So sánh cách bố trí dữ liệu liên tiếp với bước nhảy 64 byte khi cache có 4 dòng, mỗi dòng 16 byte.','Phân biệt số lệnh với số chu kỳ. Nêu chính sách ghi, trạng thái cache ban đầu và các phụ thuộc dữ liệu trước khi tính CPI.'],
['Tài nguyên và tính đồng thời','Bắt đầu với chương trình, CPU và RAM. Các ví dụ dùng số nhỏ, 1 ms bằng một phần nghìn giây.','Arpaci-Dusseau & Arpaci-Dusseau, Operating Systems: Three Easy Pieces · Virtualization và Concurrency.','Lập biểu đồ thời gian cho ba tiến trình có cặp (đến, thời lượng) là (0,8), (1,4), (2,2). Tính thời gian phản hồi, thời gian chờ trung bình của FCFS và SRTF.','Bỏ qua phí chuyển ngữ cảnh, FCFS có thời gian chờ 0, 7, 10. SRTF cho chạy P1, P2, P3, P2, P1 với các mốc 0, 1, 2, 4, 7, 14. Thời gian chờ lần lượt là 6, 2, 0.'],
['Truyền dữ liệu đầu cuối','Nhị phân, hàng đợi, xác suất cơ bản','Kurose & Ross, Computer Networking: A Top-Down Approach · chương 1–7. RFC 9293 về TCP và RFC 5681 về kiểm soát tắc nghẽn.','Một luồng TCP truyền trên đường 100 Mb/s với RTT 40 ms. Ước lượng cửa sổ để sử dụng hết đường truyền. So kết quả khi RTT tăng gấp đôi.','Tích băng thông và độ trễ bằng 4 triệu bit, tức 500 000 byte. RTT gấp đôi cần xấp xỉ 1 triệu byte. Đây là giới hạn lý tưởng khi bỏ qua tiêu đề, mất gói và nút thắt khác.'],
['Chứng minh và phân tích thuật toán','Đệ quy, ký hiệu tiệm cận, quy nạp','Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms, ấn bản 4 · phân tích thuật toán, sắp xếp, quy hoạch động, tham lam, đồ thị và khớp chuỗi.','So sánh bốn kiểu đầu vào gồm tăng, giảm, ngẫu nhiên và nhiều khóa trùng. Với mỗi thuật toán, đo phép so sánh, lần ghi, độ sâu ngăn xếp. Giải thích bằng bất biến vòng lặp hoặc truy hồi.','Phân biệt chi phí một lần chạy với cận xấu nhất. Quicksort chốt cuối gặp dãy tăng có tổng n(n−1)/2 phép so sánh. Merge sort cân bằng vẫn có Θ(log n) tầng.'],
['Tác tử, suy luận và quyết định','Đồ thị có trọng số, xác suất có điều kiện và truy hồi','Russell & Norvig, Artificial Intelligence: A Modern Approach, ấn bản 4 · tìm kiếm, trò chơi, CSP, logic, lập kế hoạch, suy luận xác suất, quyết định tuần tự và robot.','Cho robot đi bốn hướng với phí 1. Chứng minh khoảng cách Manhattan là heuristic nhất quán. Kiểm tra điều gì thay đổi khi cho phép đi chéo với phí 1.','Mỗi bước ngang hoặc dọc làm Manhattan giảm tối đa 1, nên h(u) ≤ 1 + h(v). Khi đi chéo, từ (1,1) đến (0,0) chỉ mất 1 dù h = 2. Có thể dùng khoảng cách Chebyshev trong trường hợp này.'],
['Huấn luyện và kiểm chứng mô hình','Đạo hàm nhiều biến, xác suất, đại số tuyến tính và lập trình mảng','James, Witten, Hastie, Tibshirani & Taylor, An Introduction to Statistical Learning with Applications in Python. Bishop, Pattern Recognition and Machine Learning. Sutton & Barto, Reinforcement Learning: An Introduction, ấn bản 2.','Chọn một tập dữ liệu có nhãn. Chia tập kiểm thử trước khi điền giá trị thiếu, chuẩn hóa hay chọn biến. So sánh mô hình cơ sở với ít nhất hai họ mô hình. Dùng 5 nếp trên tập huấn luyện để chọn siêu tham số và chỉ đánh giá tập kiểm thử khi đã chốt.','Nộp mã và hạt giống ngẫu nhiên, mô tả biến mục tiêu, kết quả từng nếp, trung bình và độ phân tán, cùng ít nhất ba mẫu dự đoán sai. Kiểm tra rò rỉ dữ liệu. Với chuỗi thời gian hãy chia theo mốc thời gian, với dữ liệu lặp theo người hãy chia theo nhóm.'],
['Tối ưu và biểu diễn học sâu','Nhân ma trận, đạo hàm hàm hợp, gradient và xác thực mô hình','Goodfellow, Bengio & Courville, Deep Learning · chương 6–10 và 14. Vaswani và cộng sự, Attention Is All You Need (2017).','Kiểm chứng lan truyền ngược bằng sai phân trung tâm. Với L(w) = (2w−3)², tính gradient tại w = 1 và so với [L(w+ε)−L(w−ε)]/(2ε) cho ε = 0,001.','Gradient đúng là −4. Với hàm bậc hai, sai phân trung tâm khớp trong số học chính xác. Khi kiểm tra mạng lớn, tắt dropout, tránh điểm gãy của ReLU và quan sát sai số làm tròn khi ε quá nhỏ.']
]
const mlGroups=[
 ['Nền tảng và đánh giá',[26,27,559,28,29,30,561,85,86,562]],
 ['Tiền xử lý và chọn mô hình',[560,125,126,127,128,129,563]],
 ['Hồi quy, tối ưu và bất định',[51,101,52,53,54,55,56,102,103,104,105,106,87,88,96,565,567]],
 ['Phân loại và biên quyết định',[57,107,58,59,60,61,62,63,64,108]],
 ['Cây quyết định và học tổ hợp',[65,66,67,68,69,70,71,98,99,100]],
 ['Phân cụm và ước lượng mật độ',[72,92,91,109,110,73,111,74,75,76,112,93]],
 ['Giảm chiều và phân rã ma trận',[77,78,79,80,95,97,113,114,115]],
 ['Bất thường, gợi ý và luật kết hợp',[81,82,83,116,84,94]],
 ['Học bán giám sát và giải thích mô hình',[130,131,132,566]],
 ['Mô hình chuỗi và trạng thái ẩn',[564,117,118,119,120]],
 ['Học tăng cường',[121,122,123,89,90,124]]
]
const groupsByChapter={0:archGroups,1:osGroups,2:netGroups,3:algoGroups,4:aiGroups,5:mlGroups,6:dlGroups}
for(const [family,ids] of [...archGroups,...osGroups,...netGroups,...algoGroups,...aiGroups,...mlGroups,...dlGroups])for(let i of ids)if(lessons[i])lessons[i].family=family
// Compare exactly what a reader sees, including a rewritten assembly listing.
function firstTraceChange(lesson,baseline,actual){
 const listing=seq=>seq[0].program?.lines||seq[0].listing||lesson.code
 const before=listing(baseline),after=listing(actual)
 for(let i=0;i<actual.length;i++){
  const a=baseline[i],b=actual[i]
  if(!a||a.line!==b.line||before[a.line]!==after[b.line]||a.msg!==b.msg||
     a.stats.length!==b.stats.length||a.stats.some((s,j)=>s!==b.stats[j]))return i
 }
 return actual.length<baseline.length?actual.length-1:-1
}
// An optional second problem. It neither replaces the opening quiz nor
// changes the learner's inputs until they explicitly load the case.
function reviewCase(article,task){
 if(!task)return
 const box=document.createElement('details')
 box.className='reviewCase'
 box.innerHTML='<summary>Thử sức · '+esc(task.title)+'</summary>'+
  '<p>'+esc(task.question)+'</p><div class="reviewAnswers">'+task.choices.map(s=>
  '<button aria-pressed="false">'+esc(s)+'</button>').join('')+'</div>'+
  '<div class="reviewResult" role="status" aria-atomic="true"></div>'+
  '<button class="reviewLaunch">Nạp dữ liệu và xem bước '+task.step+' '+icon('cube')+'</button>'
 article.querySelector('.worked').after(box)
 const choices=all('.reviewAnswers button',box)
 choices.forEach((button,i)=>button.onclick=()=>{
  choices.forEach(b=>b.setAttribute('aria-pressed',b===button))
  const result=box.querySelector('.reviewResult')
  result.innerHTML='<b>'+(i===task.answer?'Chính xác.':'Đáp án đúng là '+esc(task.choices[task.answer])+'.')+
   '</b> '+esc(task.why)+'<p>'+esc(task.limit)+'</p>'
 })
 box.querySelector('.reviewLaunch').onclick=()=>{
  panel.close()
  values=Object.fromEntries(L.params.map(p=>[p.name,task.inputs[p.name]??p.value]))
  inputs();calc(task.step);ping()
  $('counter').focus({preventScroll:true})
  if(small.matches&&!big.open)$('lab').scrollIntoView()
 }
}
function study(initial=0){
 const [title,need,reading,task,solution]=curriculum[chapter]
 const projects=[archProjects,osProjects,netProjects,algoProjects,aiProjects,mlProjects,dlProjects][chapter]
 const projectGroup=projects?groupsByChapter[chapter].findIndex(([,ids])=>ids.includes(index)):-1
 const [topic,project,guide]=projectGroup<0?[title,task,solution]:projects[projectGroup]
 const guided=!!groupsByChapter[chapter]
 const notes=guided?notebook(index):null
 const tabs=L.complexity?['Lý thuyết','Tính tay','Độ phức tạp','Mô phỏng','Đồ án']:guided?['Lý thuyết','Tính tay','Mô phỏng','Đồ án']:['Kiến thức','Phép tính','Đồ án môn']
 dialog(L.title,'<div class="readingbar">'+tabs.map(s=>'<button>'+s+'</button>').join('')+'</div><article></article>','reading')
 const article=content.lastChild,buttons=all('.readingbar button')
 const paragraph=s=>'<p>'+esc(s)+'</p>'
 const wording=L.reading?'<details class="formulaWords"'+(prefs.words?' open':'')+'><summary>Đọc công thức bằng lời</summary><p>'+guidedText(true)(L.reading)+'</p></details>':''
 const formula=guided?wording+'<div class="mathBlock">'+esc(notes.formula)+'</div>':''
 function theory(){
 const paragraphs=notes?.paragraphs||L.detail.split('\n').filter(Boolean)
 article.innerHTML='<h3>'+esc(L.family||topic)+'</h3>'+paragraph(paragraphs[0])+
 (guided?'<h4>Công thức và quy tắc tính</h4>'+formula+'<div class="studyLinks"><button class="readNext">Xem ví dụ tính tay '+icon('right')+'</button>'+(L.complexity?'<button class="costLink">'+(sortIds.includes(index)?'So sánh các cách sắp xếp':'Phân tích độ phức tạp')+' '+icon('right')+'</button>':'')+'</div>':'')+
 paragraphs.slice(1).map(paragraph).join('')+
 '<h4>Kiến thức nền</h4>'+paragraph(need)+'<h4>Đọc thêm</h4>'+paragraph(reading)
 if(guided)article.querySelector('.readNext').onclick=()=>show(1)
 if(guides[chapter]){
  const links=article.querySelector('.studyLinks')
  links.insertAdjacentHTML('beforeend','<button class="termsOpen">Tra thuật ngữ '+icon('book')+'</button>')
  links.querySelector('.termsOpen').onclick=()=>termDialog()
  guidedTrial(article)
  links.after(article.querySelector('.netTrial'))
 if(chapter===0||chapter===1)addLessonComparison(article,article.querySelector('.netTrial'))
 }
 if(L.complexity)article.querySelector('.costLink').onclick=()=>show(2)
 if(practice[index]){
 const [problem,solution]=practice[index]
 article.insertAdjacentHTML('beforeend','<h4>Bài tập tính tay</h4>'+paragraph(problem)+'<details><summary>Đối chiếu lời giải</summary>'+paragraph(solution)+'</details>')
 }
 }
 function example(){
 article.innerHTML='<h3>Ví dụ tính tay</h3>'+formula+(notes.lead?paragraph(notes.lead):'')+
 '<ol class="worked">'+notes.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>'+
 '<p class="readHint">Ví dụ này dùng số liệu cố định. Mở phần mô phỏng để tính theo dữ liệu đang chọn.</p><button class="primary">Xem các bước mô phỏng '+icon('right')+'</button>'
 reviewCase(article,L.review)
 article.querySelector('.primary').onclick=()=>show(tabs.length-2)
 }
 function trace(){
 const args=L.params.filter(p=>!p.hidden).map(p=>esc(p.label)+' = '+esc(p.options?p.options[values[p.name]]:values[p.name]))
 if(values.source)args.push('Mã hợp ngữ đã chỉnh sửa')
 const changed=guided&&L.params.some(p=>values[p.name]!==p.value)
 let compare='',first=-1
 if(changed){
 const sample=L.sim(Object.fromEntries(L.params.map(p=>[p.name,p.value])))
 const row=(title,seq)=>'<div><b>'+title+'</b><span>'+seq.at(-1).stats.map(esc).join(' · ')+'</span></div>'
 compare='<h4>Kết quả ở bước cuối</h4><div class="compare">'+row('Mẫu ban đầu',sample)+row('Đang chọn',frames)+'</div>'
 first=firstTraceChange(L,sample,frames)
 if(first>=0)compare+='<button class="firstDiff">Xem khác biệt đầu tiên · Bước '+first+icon('right')+'</button>'
 else compare+='<p class="readHint">Ở dữ liệu này, các bước và chỉ số hiển thị vẫn giống mẫu ban đầu.</p>'
 }
 article.innerHTML='<h3>Dữ liệu hiện tại</h3><p>'+args.join(' · ')+'</p>'+compare+
 '<button class="readObjects">Đọc mô hình và chọn vật thể '+icon('book')+'</button>'+
 '<p>Chọn một bước để mở mô hình tại thời điểm đó.</p>'+frames.map((f,i)=>'<button class="trace" aria-current="'+(pos===i)+'"><b>'+i+'</b><span>'+esc(f.msg)+'<code>'+esc(currentCode()[f.line]||'')+'</code><small>'+f.stats.map(esc).join(' · ')+'</small></span></button>').join('')
 article.querySelector('.readObjects').onclick=openSceneReader
 if(chapter===0||chapter===1)addLessonComparison(article,article.querySelector('.trace').previousElementSibling)
 const openFrame=i=>{panel.close();studio.tools.jump(i);if(small.matches&&!big.open)$('lab').scrollIntoView()}
 if(first>=0)article.querySelector('.firstDiff').onclick=()=>openFrame(first)
 all('.trace',article).forEach((b,i)=>b.onclick=()=>openFrame(i))
 }
 function show(tab){
 buttons.forEach((b,i)=>b.setAttribute('aria-current',i===tab))
 if(tab===0)theory()
 else if(guided&&tab===1)example()
 else if(L.complexity&&tab===2)showCosts(article)
 else if(tab===tabs.length-1)article.innerHTML='<h3>'+esc(topic)+'</h3>'+paragraph(project)+'<details><summary>Gợi ý và tiêu chí kiểm tra</summary>'+paragraph(guide)+'</details><h4>Đọc thêm</h4>'+paragraph(reading)
 else trace()
 if(tab===0||tab===1)linkFormulaTerms(article)
 panel.scrollTop=0
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i));show(initial)
}
// Further numerical checks are intentionally separate from the opening quiz.
const practice={
16:['Tìm một mục tiêu có đúng một bản sao, vị trí phân bố đều trên n ô. Số lần so sánh kỳ vọng là bao nhiêu?','Có xác suất 1/n cho mỗi chi phí từ 1 đến n. Kỳ vọng bằng (n+1)/2. Nếu xác suất mục tiêu vắng mặt là q, chi phí kỳ vọng tăng thành qn + (1−q)(n+1)/2.'],
17:['Một nghịch thế là cặp i < j nhưng a[i] > a[j]. Đếm nghịch thế trước khi chạy ví dụ. Vì sao bằng đúng số lần đổi chỗ?','Dãy 5,1,4,2,8 có các cặp (5,1), (5,4), (5,2), (4,2). Đổi hai phần tử kề nhau sai thứ tự loại đúng một nghịch thế mà không đổi quan hệ với phần tử thứ ba. Dãy đã sắp có 0 nghịch thế, nên phải đổi 4 lần.'],
18:['Xét dãy 1024 số. Vì sao cận số lần xét điểm giữa có thể là 11, không phải 10?','Mỗi lần thu hẹp còn tối đa ⌊n/2⌋ phần tử. Sau 10 lần vẫn có thể còn một phần tử phải kiểm tra. Với n dương, cận là ⌊log₂ n⌋ + 1. Đếm theo số lần lấy phần tử giữa.'],
19:['Nếu A và C trả 2 điểm mỗi việc còn B trả 8 điểm, lịch kết thúc sớm nhất có tối ưu?','A và C cùng đạt 4, thấp hơn B đứng riêng. Khi có trọng số, sắp tăng theo giờ kết thúc và dùng D[j] = max(D[j−1], wⱼ + D[p(j)]), p(j) là việc cuối trước j tương thích. Tìm p bằng tìm nhị phân.'],
20:['Với đồng 2 và 4, bài toán tổng 7 có gì khác?','Chỉ tổng chẵn tạo được. Khởi tạo dp[0] bằng 0, các ô khác bằng +∞. Chỉ chuyển từ trạng thái hữu hạn. Nếu dp[7] vẫn vô hạn thì trả về không có lời giải. Độ phức tạp theo giá trị tổng là giả đa thức so với số bit biểu diễn tổng.'],
49:['Sắp 8 phần tử phân biệt bằng cách chia đều. Trường hợp xấu nhất cần bao nhiêu phép so sánh khi trộn?','Tầng dưới có 4 lần trộn cặp, tầng giữa có 2 lần trộn cần tối đa 3 so sánh mỗi lần. Tầng cuối tối đa 7. Tổng là 4 + 6 + 7 = 17. Với n là lũy thừa của 2, cận là n log₂ n − n + 1.'],
50:['Khi mọi khóa đều bằng nhau, chọn ngẫu nhiên vị trí chốt có đủ để tránh Θ(n²) trong bản này?','Không. Điều kiện nhỏ hơn nghiêm ngặt luôn đưa chốt về biên trái, bất kể chỉ số chốt. Tách ba vùng nhỏ hơn, bằng và lớn hơn cho phép bỏ cả đoạn bằng nhau sau một lần phân hoạch.'],
51:['Sai số bình phương trung bình của OLS qua gốc trong ví dụ gốc là bao nhiêu?','Σy² = 100. Tại nghiệm OLS, SSE = 100 − 74²/55 = 24/55. MSE = 24/275 ≈ 0,0873.'],
52:['Chọn mức λ sao cho hệ số Ridge đúng bằng 1.','Với y cuối bằng 7, giải 74/(55+λ) = 1 được λ = 19. Với thanh trượt bước 5, kiểm tra nghiệm nằm giữa 15 và 20.'],
53:['Khi nào cột đặc trưng duy nhất bị bỏ hoàn toàn?','Với dữ liệu gốc, đặt λ ≥ 74 để S(74, λ) = 0. Thử lần lượt 70 và 75 rồi đối chiếu.'],
54:['Đặt λ = 10. Tính w rồi so với Lasso cùng λ.','Elastic Net có w = (74−5)/(55+5) = 1,15. Lasso cho w = 64/55 ≈ 1,164. Cùng λ nhưng hai dạng phạt có độ cong khác nhau.'],
55:['Viết hệ phương trình khi λ = 0.','Ma trận Gram có hàng đầu (55,225), hàng sau (225,979). Vế phải là (74,304). Định thức 3220. Tính w = (979×74−225×304)/3220 và b = (55×304−225×74)/3220.'],
56:['Hạ y cuối xuống 0. Trọng số Huber đầu tiên của điểm đó với δ = 1?','OLS cho w = 39/55. Phần dư cuối là −195/55 nên trọng số bằng 55/195 ≈ 0,282.'],
57:['Mẫu đầu thuộc A, logit ban đầu bằng 0. Sau bước đầu w, b là gì?','Với đặc trưng (−3,−1), nhãn 0 và p = 0,5, gradient trọng số là (−1,5;−0,5). Học suất 0,15 cho w = (0,225;0,075), b = −0,075.'],
58:['Vì sao một perceptron không biểu diễn được XOR trên bốn đỉnh hình vuông?','Bao lồi của mỗi lớp là một đường chéo. Hai đường chéo cắt nhau ở tâm, nên không có đường thẳng tách hai bao lồi với lề dương.'],
59:['Nếu điểm đã ở ngoài lề, tại sao w vẫn đổi?','Đạo hàm của phần hinge bằng 0 nhưng đạo hàm của λ‖w‖²/2 là λw. Vì vậy một bước nhân w với 1−0,15×0,2 = 0,97.'],
60:['Hai điểm cách nhau 2 với γ = 0,55 có độ tương tự bao nhiêu?','K = exp(−0,55×4) ≈ 0,111. Điểm so với chính nó luôn cho K = 1.'],
61:['Nếu hai lớp có cùng hiệp phương sai I và cùng tiên nghiệm, biên nằm đâu?','Hai lớp có điểm bằng nhau khi khoảng cách tới hai tâm bằng nhau. Khai triển hai bình phương và khử xᵀx, ta được mặt phẳng trung trực.'],
62:['Mỗi lớp trong d chiều cần bao nhiêu tham số hiệp phương sai?','Ma trận đối xứng có d(d+1)/2 phần tử độc lập. Trong 100 chiều đã cần 5050 tham số cho một lớp, chưa tính kỳ vọng và tiên nghiệm.'],
63:['Khi nào Naive Bayes Gaussian và QDA cho cùng quy tắc?','Khi các ma trận hiệp phương sai riêng đều chéo, cùng cách làm trơn và cùng tiên nghiệm. Khi đó hàm mật độ đa biến phân tích thành tích các mật độ riêng.'],
64:['Thông điệp có hai từ “quà” và một từ “mai”. Tỉ số hậu nghiệm bằng bao nhiêu?','Với tiên nghiệm bằng nhau, odds = (9/2)² × (2/4) = 10,125. Xác suất thư rác là 10,125/11,125 ≈ 0,910.'],
65:['So sánh hai ngưỡng 2,5 và 4,5.','Tại 2,5, nhánh phải chứa 5 dương và 1 âm. Gini có trọng số là (6/8)×2×5/36 ≈ 0,2083. Tại 4,5 giá trị là 0,1875, nên tốt hơn.'],
66:['Tính gain cho ngưỡng 4,5.','Entropy gốc H(5/8) ≈ 0,9544 bit. Entropy còn lại là ½H(1/4) + ½H(1) ≈ 0,4056. Độ lợi khoảng 0,5488 bit.'],
67:['Trung bình mỗi mẫu bootstrap bỏ ngoài bao nhiêu quan sát gốc?','Với 8 lần rút đều có hoàn lại từ 8 quan sát, số bị bỏ ngoài kỳ vọng là 8(7/8)⁸ ≈ 2,75.'],
68:['Trong mô hình phương sai bằng nhau, nếu ρ = 0,2 và B = 10 thì phương sai trung bình còn bao nhiêu?','Thay vào công thức được σ²(0,2+0,8/10) = 0,28σ². Khi số cây tăng vô hạn, phần 0,2σ² vẫn còn.'],
69:['Kiểm tra trọng số sau khi một trong tám mẫu bị dự đoán sai ở vòng đầu.','Mẫu sai nhân √7. Mỗi mẫu đúng nhân 1/√7. Sau chuẩn hóa, mẫu sai nhận 1/2 còn mỗi mẫu đúng nhận 1/14.'],
70:['Nếu một lá có phần dư −0,2 và 0,6, cập nhật tại lá với η = 0,5 bằng bao nhiêu?','Trung bình phần dư là 0,2. Cập nhật cộng 0,1 vào dự đoán của mỗi điểm trong lá.'],
71:['Tăng λ từ 1 lên 4 khi G = −3, H = 2.','Trọng số lá giảm từ 3/3 = 1 xuống 3/6 = 0,5. Khi η = 0,5, dự đoán được cộng thêm 0,25.'],
72:['Với cụm gồm (−3;−1), (−2;−1), (−2;0), (−3;0,5), tâm là gì?','Trung bình hai tọa độ cho (−2,5;−0,375). Chuyển một điểm từ cụm này sang cụm kia sẽ thay đổi cả hai tâm.'],
73:['Đặt điểm vàng tại (0;0). Với ε = 1,65, nó thuộc vùng nào?','Hai điểm gần nhất cách 2. Vì không có điểm lõi nào trong bán kính, điểm vàng là nhiễu.'],
74:['Gộp hai cụm A và B. Viết công thức tái sử dụng khoảng cách đến cụm C.','Liên kết đơn có D(A∪B,C) = min(D(A,C),D(B,C)). Với liên kết đầy đủ, thay min bằng max.'],
75:['Đặt mẫu tại gốc. Với tâm ban đầu và trọng số bằng nhau, trách nhiệm đầu tiên ra sao?','Bình phương khoảng cách tới mỗi tâm đều bằng 4. Hai trọng số chưa chuẩn hóa đều bằng 0,5 exp(−2). Chuẩn hóa được (0,5;0,5).'],
76:['Nếu băng thông tiến ra vô hạn, một bước Mean Shift đưa tâm tới đâu?','Trọng số mọi mẫu đều tiến tới 1. Trung bình có trọng số tiến về trung bình cộng của toàn bộ dữ liệu.']
}
