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
extendChapters()
const groupsByChapter={0:archGroups,1:osGroups,2:netGroups,3:algoGroups,4:aiGroups,5:mlGroups,6:dlGroups}
extraChapters.forEach((c,i)=>{groupsByChapter[7+i]=c.groups;curriculum.push(c.curriculum)})
for(const [family,ids] of Object.values(groupsByChapter).flat())for(let i of ids)if(lessons[i])lessons[i].family=family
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
function study(initial=0){
 const [title,need,reading,task,solution]=curriculum[chapter]
 const projects=guides[chapter].projects
 const projectGroup=projects?groupsByChapter[chapter].findIndex(([,ids])=>ids.includes(index)):-1
 const [topic,project,guide]=projectGroup<0?[title,task,solution]:projects[projectGroup]
 const guided=!!groupsByChapter[chapter]
 const notes=guided?notebook(index):null
 const tabs=L.complexity?['Lý thuyết','Tính tay','Độ phức tạp','Mô phỏng','Đồ án']:guided?['Lý thuyết','Tính tay','Mô phỏng','Đồ án']:['Kiến thức','Phép tính','Đồ án môn']
 dialog(L.title,'<div class="readingbar">'+tabs.map(s=>'<button>'+s+'</button>').join('')+'</div><article></article>','reading')
 const article=content.lastChild,buttons=all('.readingbar button')
 const paragraph=s=>'<p>'+esc(s)+'</p>'
 const term=focusTerms[index]
 const concept=term?'<details class="lessonTerm"><summary>Thuật ngữ · '+esc(term)+'</summary><p>'+esc(guides[chapter].terms[term])+'</p></details>':''
 const sources=readingsFor(index)
 const readingList=sources.length?'<ul class="further">'+sources.map(([, ,name,url])=>
  '<li><a rel="noopener noreferrer" target="_blank" href="'+esc(url)+'">'+esc(name)+' ↗</a></li>').join('')+'</ul>':paragraph(reading)
 const foundation=L.needs?.length?'<div class="referenceButtons">'+L.needs.map(id=>
  '<button data-related="'+id+'">'+esc(lessons[id].title)+icon('right')+'</button>').join('')+'</div>':paragraph(need)
 const workshop=activeTrack||trackOf(index)
 const wording=L.reading?'<details class="formulaWords"'+(prefs.words?' open':'')+'><summary>Đọc công thức bằng lời</summary><p>'+guidedText(true)(L.reading)+'</p></details>':''
 const formula=guided?wording+'<div class="mathBlock">'+esc(notes.formula)+'</div>':''
 function theory(){
 const paragraphs=notes?.paragraphs||L.detail.split('\n').filter(Boolean)
 article.innerHTML='<h3>'+esc(L.family||topic)+'</h3>'+paragraph(paragraphs[0])+concept+
 (guided?'<h4>Công thức và quy tắc tính</h4>'+formula+'<div class="studyLinks"><button class="readNext">Xem ví dụ tính tay '+icon('right')+'</button>'+(L.complexity?'<button class="costLink">'+(sortIds.includes(index)?'So sánh các cách sắp xếp':'Phân tích độ phức tạp')+' '+icon('right')+'</button>':'')+'</div>':'')+
 paragraphs.slice(1).map(paragraph).join('')+
 '<h4>Kiến thức nền</h4>'+foundation+
 (workshop?'<a class="roomLink" href="'+roomHash(workshop)+'">'+icon('flask')+' '+workshop.room+icon('right')+'</a>':'')+
 '<h4>Đọc thêm</h4>'+readingList
 all('[data-related]',article).forEach(b=>b.onclick=()=>openRelated(+b.dataset.related))
 if(guided)article.querySelector('.readNext').onclick=()=>show(1)
 if(guides[chapter]){
  const links=article.querySelector('.studyLinks')
  links.insertAdjacentHTML('beforeend','<button class="reviewLink">Thử sức '+icon('bulb')+'</button>')
  links.querySelector('.reviewLink').onclick=openReview
  links.insertAdjacentHTML('beforeend','<button class="termsOpen">Tra thuật ngữ '+icon('book')+'</button>')
  links.querySelector('.termsOpen').onclick=()=>termDialog()
  guidedTrial(article)
  links.after(article.querySelector('.netTrial'))
 if(chapter===0||chapter===1)addLessonComparison(article,article.querySelector('.netTrial'))
 }
 addQuestion(article)
 if(L.scope)showScope(article)
 if(L.complexity)article.querySelector('.costLink').onclick=()=>show(2)
 handwork()
 }
 function handwork(){
 if(!L.handwork)return
 const {question,hint,solution}=L.handwork
 const reveal=(label,text)=>'<details><summary>'+label+'</summary>'+paragraph(text)+'</details>'
 article.insertAdjacentHTML('beforeend','<h4>Bài tập tính tay</h4>'+paragraph(question)+
  (hint?reveal('Gợi ý bước đầu',hint):'')+reveal('Đối chiếu lời giải',solution))
 }
 function example(){
 article.innerHTML='<h3>Ví dụ tính tay</h3>'+formula+(notes.lead?paragraph(notes.lead):'')+
 '<ol class="worked">'+notes.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>'+
 '<p class="readHint">Ví dụ này dùng số liệu cố định. Mở phần mô phỏng để tính theo dữ liệu đang chọn.</p><button class="primary">Xem các bước mô phỏng '+icon('right')+'</button>'
 handwork()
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
 const row=(title,seq)=>'<div><b>'+title+'</b><span>'+visibleStats(seq.at(-1)).map(esc).join(' · ')+'</span></div>'
 compare='<h4>Kết quả ở bước cuối</h4><div class="compare">'+row('Mẫu ban đầu',sample)+row('Đang chọn',frames)+'</div>'
 first=firstTraceChange(L,sample,frames)
 if(first>=0)compare+='<button class="firstDiff">Xem khác biệt đầu tiên · Bước '+first+icon('right')+'</button>'
 else compare+='<p class="readHint">Ở dữ liệu này, các bước và chỉ số hiển thị vẫn giống mẫu ban đầu.</p>'
 }
 article.innerHTML='<h3>Dữ liệu hiện tại</h3><p>'+args.join(' · ')+'</p>'+compare+
 '<button class="readObjects">'+(L.flat?'Đọc hình và đổi dữ liệu ':'Đọc mô hình và chọn vật thể ')+icon('book')+'</button>'+
 '<p>Chọn một bước để mở mô hình tại thời điểm đó.</p>'+frames.map((f,i)=>'<button class="trace" aria-current="'+(pos===i)+'"><b>'+i+'</b><span>'+esc(f.msg)+'<code>'+esc(currentCode()[f.line]||'')+'</code><small>'+visibleStats(f).map(esc).join(' · ')+'</small></span></button>').join('')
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
 else if(tab===tabs.length-1)article.innerHTML='<h3>'+esc(topic)+'</h3>'+paragraph(project)+'<details><summary>Gợi ý và tiêu chí kiểm tra</summary>'+paragraph(guide)+'</details><h4>Đọc thêm</h4>'+readingList
 else trace()
 if(tab===0||tab===1)linkFormulaTerms(article)
 panel.scrollTop=0
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i));show(initial)
}
