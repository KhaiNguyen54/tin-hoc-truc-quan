// Chapter 4: stable lesson IDs. The three sorting groups also drive the lab comparison.
const sortGroups=[
 ['Sắp xếp cơ bản',[17,289,232,234,233,243,240,242]],
 ['Sắp xếp so sánh nâng cao',[235,241,236,49,290,50,244,291]],
 ['Sắp xếp theo phân phối',[237,238,239]]
]
const sortIds=sortGroups.flatMap(g=>g[1])
const algoGroups=[
 ['Đo chi phí và phân tích truy hồi',[271,542,543,272]],
 ['Tìm kiếm và xử lý dãy',[16,18,273,274,275,276]],
 ...sortGroups,
 ['Chia để trị và chọn phần tử',[277,279,280]],
 ['Tra cứu và cập nhật dữ liệu',[544,545,546,547]],
 ['Tham lam và lập lịch',[19,268,269,270]],
 ['Quy hoạch động trên dãy và bảng',[258,20,259,260,278,261,262,263]],
 ['Quy hoạch động trên khoảng, lưới và tập',[264,265,266,267]],
 ['Quay lui và nhánh cận',[283,281,282]],
 ['Duyệt và cấu trúc đồ thị',[245,246,247,248,249]],
 ['Đường đi ngắn nhất',[250,251,252]],
 ['Tập rời và cây khung',[253,254,255]],
 ['Luồng và ghép cặp',[256,549,257]],
 ['Tìm mẫu trong chuỗi',[284,285,286,548]],
 ['Hình học tính toán và quét sự kiện',[287,288]],
 ['Xấp xỉ và quy dẫn',[550,551]]
]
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
