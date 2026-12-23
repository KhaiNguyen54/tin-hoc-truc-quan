
// Each record retains its identity across comparisons, auxiliary arrays and moves.
;(()=>{
 const keys=s=>String(s).trim().split(/[,\s]+/).map(Number)
 const letters='ABCDE'
 const identity=r=>r.v+letters[r.id]
 const summary=a=>'['+a.map(r=>r.v).join(', ')+']'
 const param=wide=>({
   name:'a',label:'Dãy số',value:wide?'25, 11, 24, 12, 18':'5, 1, 4, 2, 8',
   pattern:wide?'^\\s*[1-9][0-9]?(?:[ ,]+[1-9][0-9]?){4}\\s*$':'^\\s*[1-9](?:[ ,]+[1-9]){4}\\s*$',
   hint:'Nhập 5 số từ 1 đến '+(wide?99:9)+', cách nhau bằng dấu phẩy hoặc khoảng trắng.'
 })
 const note=(theory,lead,b1,b2,b3,more,ref)=>[theory,'Ví dụ '+lead,'Bước 1. '+b1,'Bước 2. '+b2,'Bước 3. '+b3,more,'Đọc thêm '+ref+'.'].join('\n')
 const knuth='Knuth, The Art of Computer Programming, tập 3, mục 5.2.'
 const clrs='Cormen, Leiserson, Rivest và Stein, Introduction to Algorithms, ấn bản 4, chương '
 const common='dãy [5, 1, 4, 2, 8]. Các chỉ số bắt đầu từ 0. Chữ A đến E ghi vị trí gốc của bản ghi.'
 const swapHelp='Chỉ tính phép so sánh khóa. Một lần đổi hai ô khác nhau ghi hai bản ghi.'
 function recorder(input){
   let a=keys(input).map((v,id)=>({v,id})),comparisons=0,writes=0
   const out=[]
   function emit(line,msg,extra={}){
     const data=extra.data||a,{data:ignored,...view}=extra
     const state={sorted:data.map(r=>r.v),ids:data.map(r=>r.id),comparisons,writes,active:[],...view}
     out.push({line,msg,stats:['So sánh '+comparisons,'Ghi '+writes,...(extra.badge?[extra.badge]:[])],state})
   }
   function compare(x,y){comparisons++;return x.v-y.v}
   function swap(i,j){if(i!==j){[a[i],a[j]]=[a[j],a[i]];writes+=2}}
   function store(arr,i,r){arr[i]=r;writes++}
   function finish(line,extra={}){
     emit(line,'Kết quả '+summary(a)+'. Có '+comparisons+' phép so sánh khóa và '+writes+' lần ghi bản ghi.',{...extra,done:true})
     return out
   }
   return {get a(){return a},replace(b){a=b},compare,emit,swap,store,finish}
 }
 function register(id,lesson,sort,model=conveyor){
   lessons[id]={...lesson,params:[param(id===238)],sim:({a})=>sort(recorder(a))}
   models[id]=(d,p,k,f)=>model(d,p,f.state,id)
 }
 register(232,{
   title:'Sắp xếp chọn',alias:'Selection Sort · minimum selection',
   intro:'Mỗi lượt chỉ đổi chỗ tối đa một lần. Đổi lại, ta phải đọc hết phần chưa xếp để xác nhận khóa nhỏ nhất.',
   steps:['Chọn vị trí i đầu tiên chưa cố định. Gọi m là chỉ số nhỏ nhất tạm thời.','Quét j từ i + 1 đến cuối. Gặp khóa nhỏ hơn thì đổi m.','Đổi a[i] với a[m] nếu khác vị trí rồi tăng i.'],
   code:['for i = 0 .. n−2:','  m = i','  for j = i+1 .. n−1:','    if a[j] < a[m]: m = j','  if m ≠ i: swap(i,m)','return a'],
   formula:'C(n) = Σᵢ₌₀ⁿ⁻² (n−1−i) = n(n−1)/2\nSố lần đổi chỗ ≤ n−1, số lần ghi ≤ 2(n−1)',
   stable:false,complexity:['Θ(n²) trong cả ba trường hợp','Θ(1)','Luôn quét hết hậu tố. Đổi xa có thể đảo hai khóa bằng nhau. Với [2A, 2B, 1C], đổi đầu và cuối cho [1C, 2B, 2A].'],
   detail:note('Trước lượt i, đoạn a[0..i) chứa đúng i khóa nhỏ nhất theo thứ tự tăng không nghiêm ngặt. Trong vòng quét, m luôn trỏ tới phần tử nhỏ nhất của đoạn đã xem. Khi hết lượt, đưa phần tử ấy vào ô i sẽ mở rộng đoạn cố định thêm một ô mà không phá hỏng các ô trước.',common,
     'Giữ 5A làm cực tiểu ban đầu. So 1B với 5A, cập nhật m = 1. So tiếp 4C, 2D và 8E với 1B. Sau bốn lần so sánh, đổi ô 0 và 1 để được [1, 5, 4, 2, 8].',
     'Ở i = 1, cực tiểu lần lượt là 5, 4 rồi 2. Đổi 5A với 2D, được [1, 2, 4, 5, 8]. Đã dùng 4 + 3 = 7 phép so sánh và 4 lần ghi.',
     'Hai lượt cuối vẫn thực hiện 2 + 1 phép so sánh dù toàn dãy đã có thứ tự. Cả hai đều có m = i nên không ghi thêm. Tổng cộng 10 lần so sánh, 4 lần ghi.',
     swapHelp+' Khác với đổi chỗ trực tiếp, việc thấy một khóa nhỏ hơn chỉ thay chỉ số m. Đây là lý do nên cân nhắc sắp xếp chọn khi việc ghi bản ghi tốn kém.',knuth+'3'),
   quiz:['Với năm phần tử đã tăng dần, sắp xếp chọn vẫn so sánh bao nhiêu lần?',['4','10','0'],1,'Các lượt dài 4, 3, 2, 1. Tổng bằng 10 dù không cần đổi chỗ.']
 },({a,compare,swap,emit,finish})=>{
   for(let i=0;i<a.length-1;i++){
     let m=i
     const pose=(j=i)=>({i,m,j,active:[m,j],prefix:i,badge:'m = '+m})
     emit(0,'Đoạn cố định có '+i+' phần tử. Tìm khóa nhỏ nhất từ ô '+i+' đến ô 4.',pose())
     emit(1,'Chọn m = '+m+', khóa tạm thời là '+identity(a[m])+'.',pose())
     for(let j=i+1;j<a.length;j++){
       const smaller=compare(a[j],a[m])<0
       emit(2,'So '+identity(a[j])+' với '+identity(a[m])+'. '+(smaller?'Đã có khóa nhỏ hơn.':'Cực tiểu hiện tại vẫn hợp lệ.'),pose(j))
       if(smaller){
         m=j
         emit(3,'m ← '+m+'. Chỉ đổi chỉ số, chưa ghi vào dãy.',pose(j))
       }
     }
     const value=identity(a[m])
     swap(i,m)
     emit(4,(m!==i?'Đổi ô '+i+' và '+m+'. ':'Không đổi chỗ. ')+value+' đã cố định. '+summary(a)+'.',{prefix:i+1,i,m:i,active:[i]})
   }
   return finish(5)
 })
 register(234,{
   title:'Đổi chỗ trực tiếp',alias:'Interchange Sort · Direct Exchange Sort',
   intro:'Mỗi lần tìm thấy khóa nhỏ hơn, đưa ngay nó về ô đầu của đoạn đang xét. So số lần ghi với sắp xếp chọn.',
   steps:['Cố định ô i ở đầu phần chưa xếp.','So khóa hiện ở i với từng ô j phía sau. Nếu lớn hơn thì đổi ngay.','Kết thúc lượt, ô i đã chứa khóa nhỏ nhất của hậu tố.'],
   code:['for i = 0 .. n−2:','  for j = i+1 .. n−1:','    if a[i] > a[j]:','      swap(i,j)','return a'],
   formula:'C(n) = n(n−1)/2\n0 ≤ số lần đổi ≤ n(n−1)/2\nSố lần ghi = 2 × số lần đổi',
   stable:false,complexity:['Tốt, trung bình và xấu đều Θ(n²)','Θ(1)','Mỗi cặp chỉ số i < j được xét đúng một lần. Đổi không liền kề có thể đẩy 2A qua 2B trong [2A, 2B, 1C].'],
   detail:note('Ô i đóng vai trò bộ nhớ cực tiểu. Sau khi xét đến j, ô i chứa khóa nhỏ nhất trong các ô từ i đến j. Nếu a[j] nhỏ hơn khóa đang giữ, phép đổi đưa khóa mới vào i ngay. Mỗi lượt cố định một vị trí. Hai ô được so có thể cách nhau nhiều bước.',common,
     'Lượt i = 0, so 5A với 1B rồi đổi ngay. Dãy thành [1, 5, 4, 2, 8]. Ba phép so còn lại giữ 1B ở đầu.',
     'Lượt i = 1, đổi 5A với 4C để được [1, 4, 5, 2, 8]. Tiếp tục đổi 4C với 2D để được [1, 2, 5, 4, 8]. Lượt này ghi bốn lần thay vì hai lần như sắp xếp chọn.',
     'Lượt i = 2 đổi 5A và 4C. So tiếp với 8E rồi xét cặp cuối. Tổng cộng 4 + 3 + 2 + 1 = 10 so sánh, 4 lần đổi và 8 lần ghi.',
     swapHelp+' Với khóa phân biệt, ngay trước khi đổi, mọi phần tử ở giữa đều lớn hơn khóa ở i. Mỗi lần đổi vì thế xóa đúng một nghịch thế. Nếu có khóa bằng nhau, lập luận này cần điều chỉnh.',knuth+'2, các phương pháp đổi chỗ'),
   quiz:['Sự khác nhau chính giữa đổi chỗ trực tiếp và chọn cực tiểu là gì?',['Chỉ xét hai ô liền kề','Có dùng đệ quy','Đổi ngay khi thấy khóa nhỏ hơn'],2,'Sắp xếp chọn chỉ nhớ vị trí ứng viên rồi đổi một lần ở cuối lượt.']
 },({a,compare,swap,emit,finish})=>{
   for(let i=0;i<a.length-1;i++){
     emit(0,'Giữ ô '+i+' làm đầu đoạn. Khóa hiện tại là '+identity(a[i])+'.',{i,prefix:i,active:[i]})
     for(let j=i+1;j<a.length;j++){
       const attrs={i,j,prefix:i,active:[i,j],badge:'i = '+i}
       const greater=compare(a[i],a[j])>0
       emit(2,identity(a[i])+(greater?' > ':' ≤ ')+identity(a[j])+(greater?' nên phải đổi ngay.':' nên giữ nguyên.'),attrs)
       if(greater){
         swap(i,j)
         emit(3,'Đổi ô '+i+' và '+j+'. Khóa ở ô '+i+' trở thành '+identity(a[i])+'. '+summary(a)+'.',attrs)
       }
     }
     emit(1,'Đã quét hết phần sau. Cố định ô '+i+' với '+identity(a[i])+'.',{i,prefix:i+1})
   }
   return finish(4)
 })
 // Insertion variants keep the record in a scalar. The display puts it above the open slot.
 function insertion(t,kind){
   const {a,compare,emit,store,finish}=t
   const binary=kind===243,shell=kind===235
   for(let h=shell?Math.floor(a.length/2):1;h;h=Math.floor(h/2)){
     emit(0,shell?'Bước nhảy h = '+h+'. Các ô cách nhau '+h+' vị trí thuộc cùng một nhóm chèn.':'Đoạn chứa riêng '+identity(a[0])+' đã có thứ tự. Bắt đầu chèn từ ô 1.',{h,prefix:shell?0:1})
     for(let i=h;i<a.length;i++){
       const key=a[i]
       let gap=i,lo=0,hi=i
       const pose=(j=gap)=>({h,i,lo,hi,gap,active:[gap,j],data:a.map((r,k)=>k===gap?key:r),badge:shell?'h = '+h:'Khóa '+identity(key)})
       emit(1,'Nhấc '+identity(key)+' khỏi ô '+i+'. '+(binary?'Tìm chỗ chèn trong [0, '+i+').':'Ô trống ban đầu có chỉ số '+i+'.'),pose())
       if(binary)while(lo<hi){
         const m=Math.floor((lo+hi)/2),left=compare(key,a[m])<0
         emit(2,'Đoạn ['+lo+', '+hi+'), giữa m = '+m+'. '+identity(key)+(left?' < ':' ≥ ')+identity(a[m])+(left?' nên hi ← '+m:' nên lo ← '+(m+1))+'.',pose(m))
         if(left)hi=m
         else lo=m+1
       }
       while(gap>=h){
         const j=gap-h
         if(binary){if(gap<=lo)break}
         else{
           const shift=compare(a[j],key)>0
           emit(2,identity(a[j])+(shift?' > ':' ≤ ')+identity(key)+(shift?' nên dịch khóa ở ô '+j+' sang ô '+gap+'.':' nên dừng dịch.'),pose(j))
           if(!shift)break
         }
         const old=gap
         store(a,gap,a[j]);gap=j
         emit(3,'Ghi '+identity(a[old])+' vào ô '+old+'. Ô trống chuyển về '+gap+'.',pose(old))
       }
       store(a,gap,key)
       emit(4,'Chèn '+identity(key)+' vào ô '+gap+'. '+summary(a)+'.',{h,i,lo,hi,prefix:h===1?i+1:0,active:[gap],badge:shell?'h = '+h:'Chèn ở '+gap})
     }
   }
   return finish(5,{h:1})
 }
 register(233,{
   title:'Sắp xếp chèn',alias:'Insertion Sort · straight insertion',
   intro:'Một tiền tố đã có thứ tự đóng vai trò bộ bài trên tay. Nhấc khóa kế tiếp, dịch các khóa lớn hơn rồi đặt nó vào chỗ trống.',
   steps:['Giữ phần tử ở i trong biến tạm.','Từ ô ngay bên trái, dịch sang phải khi khóa lớn hơn biến tạm.','Khi gặp khóa nhỏ hơn hoặc bằng, đặt biến tạm vào ô trống.'],
   code:['for i = 1 .. n−1:','  x = a[i], j = i','  while j > 0 and a[j−1] > x:','    a[j] = a[j−1], j -= 1','  a[j] = x','return a'],
   formula:'I = số cặp (i, j) có i < j và a[i] > a[j]\nSố lần dịch = I, số lần ghi = I + n − 1\nT(n) = Θ(n + I)',
   stable:true,complexity:['Tốt Θ(n), trung bình và xấu Θ(n²)','Θ(1)','Trung bình xét hoán vị đều của các khóa phân biệt. Chỉ dịch khi khóa đứng trước lớn hơn, nên hai khóa bằng nhau giữ thứ tự gốc.'],
   detail:note('Trước khi xét i, tiền tố a[0..i) đã được sắp. Biến tạm giữ bản ghi cần chèn. Trong mô hình, cột màu được nhấc lên để đánh dấu khóa này. Ô trống đi về trái, còn các khóa lớn hơn dịch sang phải. Đặt lại bản ghi vào ô trống sẽ tạo tiền tố đã sắp dài i + 1. Một nghịch thế là cặp khóa đứng sai thứ tự.',common,
     'Nhấc 1B. So 5A > 1B, dịch 5A sang ô 1 rồi đặt 1B ở ô 0. Có một lần so và hai lần ghi.',
     'Nhấc 4C. Dịch 5A và dừng ở 1B. Nhấc tiếp 2D. Dịch 5A rồi 4C, dừng ở 1B. Tiền tố thành [1, 2, 4, 5]. Hai lượt này dùng 2 + 3 phép so và 2 + 3 lần ghi.',
     'Khóa 8E không cần dịch nhưng vẫn được ghi trả lại. Tổng số nghịch thế ban đầu I = 4 cho 4 + 4 = 8 lần ghi. Tổng so sánh là 1 + 2 + 3 + 1 = 7.',
     'Mô phỏng tính cả thao tác đặt lại khóa khi nó ở đúng vị trí. Không tính phép gán biến cục bộ. Với hoán vị ngẫu nhiên đều, xác suất một cặp phân biệt bị đảo là 1/2 nên kỳ vọng I bằng n(n−1)/4.',clrs+'2'),
   quiz:['Vì sao vòng dịch dùng dấu > thay cho ≥?',['Để giữ thứ tự các khóa bằng nhau','Để bỏ biến tạm','Để luôn chỉ ghi một lần'],0,'Dùng ≥ sẽ đẩy bản ghi bằng khóa nhưng xuất hiện trước sang phía sau khóa vừa chèn.']
 },t=>insertion(t,233))
 register(235,{
   title:'Sắp xếp Shell',alias:'Shellsort · Shell Sort · diminishing increment sort',
   intro:'Dùng bước nhảy lớn để đưa các khóa ở xa về gần vị trí đúng. Giảm dần bước nhảy đến 1 để hoàn tất bằng chèn thông thường.',
   steps:['Chọn h = ⌊n/2⌋. Nhóm các chỉ số cùng phần dư khi chia cho h.','Chèn từng khóa trong nhóm bằng cách dịch qua h ô.','Chia đôi h, lấy phần nguyên. Sau lượt h = 1, toàn bộ dãy đã có thứ tự.'],
   code:['for h = n//2, h//2, …, 1:','  for i = h .. n−1: x = a[i], j = i','    while j ≥ h and a[j−h] > x:','      a[j] = a[j−h], j -= h','    a[j] = x','return a'],
   formula:'h₀ = ⌊n/2⌋, hₖ₊₁ = ⌊hₖ/2⌋\nSau lượt h, a[i−h] ≤ a[i] với mọi i ≥ h',
   stable:false,complexity:['Tốt Θ(n log n), xấu Θ(n²)','Θ(1)','Dùng đúng lịch chia đôi của Shell. Trung bình phụ thuộc lịch bước và phân bố, có cận trên O(n²). Phép dịch xa có thể vượt qua một khóa bằng ở nhóm khác.'],
   detail:note('Một dãy gọi là h-đã-sắp khi từng dãy con có chỉ số cách nhau h đều tăng không nghiêm ngặt. Chèn giãn cách duy trì bất biến này trong phần đã xử lý của từng nhóm. Chỉ khi h = 1, các bất đẳng thức mới ràng buộc mọi cặp liền kề.',common,
     'Với n = 5, bắt đầu h = 2. Nhóm chỉ số chẵn là [5, 4, 8], nhóm lẻ là [1, 2]. Ở i = 2, dịch 5A sang ô 2, chèn 4C ở ô 0.',
     'Khóa 2D đứng sau 1B trong nhóm lẻ, 8E đứng sau 5A trong nhóm chẵn. Kết thúc lượt h = 2 được [4, 1, 5, 2, 8], tốn 3 lần so và 4 lần ghi.',
     'Giảm h = 1. Chèn 1B trước 4C, giữ 5A, chèn 2D trước 4C và giữ 8E. Lượt này có 6 lần so và 7 lần ghi. Tổng hai lượt là 9 lần so và 11 lần ghi.',
     'Với [2A, 2B, 1C, 3D, 4E], bước 2 đưa 1C qua 2A và đẩy 2A ra sau 2B. Phép chèn ổn định ở bước 1 không khôi phục được thứ tự cũ. Mô phỏng dùng lịch Shell gốc, không áp dụng cận của lịch khác.',knuth+'1'),
   quiz:['Sau lượt h = 2, điều nào luôn đúng với năm phần tử?',['a[0] ≤ a[1]','a[0] ≤ a[2] ≤ a[4]','Ô cuối chứa cực đại'],1,'Ba ô 0, 2, 4 cùng phần dư nên thuộc cùng một dãy con đã được sắp.']
 },t=>insertion(t,235))
 register(243,{
   title:'Chèn nhị phân',alias:'Binary Insertion Sort · stable upper bound',
   intro:'Tìm vị trí chèn bằng cách chia đôi đoạn đã sắp. Phép tìm nhanh hơn, nhưng một khóa nhỏ vẫn khiến nhiều bản ghi phải dịch.',
   steps:['Nhấc khóa x. Tìm trong đoạn nửa mở [lo, hi) của tiền tố.','Nếu x < a[m], hạ hi xuống m. Nếu không, nâng lo tới m + 1.','Dịch đoạn từ lo sang phải rồi chèn x sau các khóa bằng nó.'],
   code:['for i = 1 .. n−1:','  x = a[i], lo = 0, hi = i','  p = upper_bound(a, lo, hi, x)','  for j = i .. p+1 ↓: a[j] = a[j−1]','  a[p] = x','return a'],
   formula:'m = ⌊(lo + hi)/2⌋\nx < a[m] ⇒ hi ← m, còn lại lo ← m + 1\nSố lần ghi = số nghịch thế + n − 1',
   stable:true,complexity:['Tốt Θ(n log n), trung bình và xấu Θ(n²)','Θ(1)','Tìm nhị phân lặp cho mọi khóa kể cả dãy đã tăng. Trung bình với hoán vị đều, việc dịch vẫn tốn Θ(n²). Chèn bên phải các khóa bằng giữ tính ổn định.'],
   detail:note('Trong tiền tố đã sắp, mọi ô trước lo đều có khóa ≤ x, mọi ô từ hi đến trước i đều có khóa > x. Khi lo = hi, đó là vị trí đầu tiên có khóa lớn hơn x hoặc cuối tiền tố. Cài đặt upper_bound bằng vòng lặp, không dùng ngăn xếp đệ quy.',common,
     'Chèn 1B vào [5A]. Một phép so đưa hi về 0. Chèn 4C vào [1B, 5A]. So với 5A rồi 1B, được lo = hi = 1.',
     'Chèn 2D vào [1B, 4C, 5A]. Đầu tiên m = 1 và 2 < 4 nên hi = 1. Tiếp theo m = 0, ta có 2 ≥ 1 nên lo = 1. Dịch 5A rồi 4C trước khi chèn.',
     'Với 8E, hai lần so ở chỉ số 2 và 3 đưa lo tới 4. Tổng 1 + 2 + 2 + 2 = 7 lần so. Bốn nghịch thế và bốn lần đặt khóa cho 8 lần ghi.',
     'Số phép so khóa chỉ tăng theo Θ(n log n), nhưng dữ liệu nằm trong mảng liên tục nên các phép dịch có thể chi phối. Khi cả năm khóa bằng nhau, nhánh lo = m + 1 luôn đưa khóa mới về sau các khóa đã có.',knuth+'1'),
   quiz:['Chèn 2C vào [1A, 2B, 4D] bằng upper_bound. Vị trí chèn là chỉ số nào?',['1','3','2'],2,'Ô 2 là ô đầu tiên có khóa lớn hơn 2. Chèn tại đó giữ 2B trước 2C.']
 },t=>insertion(t,243))


 register(236,{
   title:'Sắp xếp vun đống',alias:'Heap Sort · Heapsort · Floyd heap construction',
   intro:'Biểu diễn mảng bằng cây nhị phân gần đầy. Đưa phần tử lớn nhất lên gốc rồi lần lượt chuyển nó sang đuôi đã xếp.',
   steps:['Từ nút trong cuối về gốc, vun xuống để tạo đống cực đại.','Đổi gốc với ô cuối của đống rồi thu kích thước đi một.','Chọn con lớn hơn. Nếu con lớn hơn cha thì đổi rồi tiếp tục vun xuống.'],
   code:['for i = n//2−1 .. 0 ↓: sift(i,n)','sift(i,m): c = con lớn hơn của i','  nếu không có c hoặc a[c] ≤ a[i]: dừng','  swap(i,c), i = c, lặp lại','for m = n−1 .. 1 ↓: swap(0,m), sift(0,m)','return a'],
   formula:'Con trái = 2i + 1, con phải = 2i + 2\nCha(i) = ⌊(i−1)/2⌋ với i > 0\nDựng đống Θ(n), lấy cực đại O(log n) mỗi lần',
   stable:false,complexity:['Tốt Θ(n) nếu toàn khóa bằng, trung bình và xấu Θ(n log n)','Θ(1)','Vun xuống bằng vòng lặp, dừng khi cha ≥ con. Trung bình xét hoán vị đều khóa phân biệt. Đổi gốc với cuối có thể đảo các khóa bằng nhau, kể cả khi toàn dãy bằng nhau.'],
   detail:note('Đống cực đại có bất biến cha không nhỏ hơn từng con. Nhờ vậy gốc luôn là cực đại, còn hai nhánh có thể xen lẫn về giá trị. Vun từ dưới lên bảo đảm hai cây con đã hợp lệ trước khi xét cha. Sau mỗi lần tách gốc, hậu tố cố định chứa các khóa lớn nhất theo đúng thứ tự.',common,
     'Với n = 5, cha cuối là ⌊5/2⌋ − 1 = 1. Hai con có khóa 2 và 8, chọn 8 rồi đổi với 1. Từ gốc 5 chọn con 8 thay vì 4 và đổi. Vun tiếp, 5 đã lớn hơn 2 và 1. Đống là [8, 5, 4, 2, 1].',
     'Đổi 8 với 1 và loại ô 4 khỏi đống. Đưa 1 xuống qua 5 rồi 2, được [5, 2, 4, 1 | 8]. Lần lấy này thêm 3 phép so và 3 lần đổi kể cả đổi gốc.',
     'Lấy tiếp 5, 4 và 2. Dãy cuối [1, 2, 4, 5, 8]. Dựng đống cần 6 phép so và 2 lần đổi. Các lần lấy cần 3 + 2 + 1 + 0 phép so và 8 lần đổi. Tổng 12 phép so và 20 lần ghi.',
     'Khoảng một nửa số nút là lá, không cần vun. Số nút có chiều cao h giảm cỡ n/2ʰ nên tổng chi phí dựng đống bị chặn bởi hằng số nhân n × Σ h/2ʰ. Phần lấy cực đại mới tạo cận xấu Θ(n log n).',clrs+'6'),
   quiz:['Mảng đánh số từ 0. Hai con của nút chỉ số 1 là những ô nào?',['2 và 3','3 và 4','0 và 2'],1,'Thay i = 1 vào 2i + 1 và 2i + 2 được 3 và 4.']
 },({a,emit,compare,swap,finish})=>{
   const sift=(i,m)=>{
     const pose=(...active)=>({active,m,i,badge:'Đống '+m})
     while(2*i+1<m){
       let c=2*i+1
       if(c+1<m){
         const right=compare(a[c+1],a[c])>0
         emit(1,'Hai con của ô '+i+' là '+identity(a[c])+' và '+identity(a[c+1])+'. Chọn ô '+(right?c+1:c)+'.',pose(c,c+1))
         if(right)c++
       }else emit(1,'Ô '+i+' chỉ có con trái ở '+c+'.',pose(i,c))
       const down=compare(a[c],a[i])>0
       emit(2,'Con '+identity(a[c])+(down?' > ':' ≤ ')+'cha '+identity(a[i])+(down?' nên đổi chỗ.':' nên dừng vun.'),pose(i,c))
       if(!down)break
       swap(i,c)
       emit(3,'Đổi cha '+i+' và con '+c+'. Vun tiếp từ ô '+c+'.',pose(i,c))
       i=c
     }
   }
   for(let i=Math.floor(a.length/2)-1;i>=0;i--){
     emit(0,'Vun cây con gốc '+i+'. Chỉ số con trái là 2 × '+i+' + 1 = '+(2*i+1)+'.',{m:a.length,active:[i],i})
     sift(i,a.length)
   }
   for(let m=a.length-1;m>0;m--){
     const top=identity(a[0])
     swap(0,m)
     emit(4,'Chuyển cực đại '+top+' tới ô '+m+'. Giảm đống còn '+m+' nút rồi vun gốc mới.',{m,active:[0,m],badge:'Đống '+m})
     sift(0,m)
   }
   return finish(5,{m:0})
 },heapScene)
 register(240,{
   title:'Nổi bọt hai chiều',alias:'Cocktail Shaker Sort · bidirectional bubble sort',
   intro:'Lượt xuôi đẩy phần tử lớn nhất về phải. Lượt ngược kéo phần tử nhỏ nhất về trái để thu hẹp đoạn chưa xếp từ cả hai phía.',
   steps:['Quét từ trái sang phải và đổi các cặp kề sai thứ tự.','Cố định biên phải. Quét ngược rồi cố định biên trái.','Nếu một lượt không đổi chỗ nào thì dừng sớm.'],
   code:['L = 0, R = n−1','while L < R:','  quét xuôi L..R, R -= 1','  nếu không đổi thì dừng','  quét ngược R..L, L += 1, xét dừng','return a'],
   formula:'Mỗi lượt đi qua R − L cặp kề\nSố lần đổi = số nghịch thế I\nTối đa n(n−1)/2 phép so sánh',
   stable:true,complexity:['Tốt Θ(n), trung bình và xấu Θ(n²)','Θ(1)','Dừng sớm khi một lượt không đổi chỗ. Trung bình tính trên hoán vị đều. Chỉ đổi hai ô liền kề có thứ tự sai nghiêm ngặt nên các khóa bằng không vượt nhau.'],
   detail:note('Trước mỗi lượt, mọi khóa ngoài [L, R] đã ở đúng vị trí cuối cùng. Theo chiều xuôi, cực đại của phần đã quét luôn ở ô phải của cặp vừa xét. Theo chiều ngược, cực tiểu ở ô trái. Mỗi lần đổi một cặp kề sai thứ tự xóa đúng một nghịch thế.',common,
     'Quét xuôi qua bốn cặp. Khóa 5A đổi với 1B, 4C và 2D rồi dừng trước 8E. Dãy là [1, 4, 2, 5, 8]. Cố định ô 4.',
     'Quét ngược trong [0, 3]. So 2 với 5, đổi 4 với 2 rồi so 1 với 2. Dãy là [1, 2, 4, 5, 8]. Cố định ô 0.',
     'Còn đoạn [1, 3]. Hai phép so 2 ≤ 4 và 4 ≤ 5 không dẫn đến đổi chỗ, nên dừng. Tổng 4 + 3 + 2 = 9 phép so và 2 × 4 = 8 lần ghi.',
     'Thử dãy [2, 3, 4, 5, 1]. Trong một lượt xuôi, khóa 1 chỉ lùi được một ô. Lượt ngược tiếp theo đưa nó qua nhiều ô ngay trong một lần quét. Đó là lợi ích của đổi chiều.',knuth+'2'),
   quiz:['Vì sao có thể dừng sau một lượt quét trọn đoạn không đổi chỗ?',['Vì mọi cặp kề đã đúng thứ tự','Vì chỉ còn đúng hai phần tử','Vì đã quét đủ n lượt'],0,'Mọi cặp kề đều không giảm. Theo tính bắc cầu, cả đoạn đã sắp, còn hai biên ngoài đã cố định.']
 },({a,compare,swap,emit,finish})=>{
   let L=0,R=a.length-1,dir=1
   emit(0,'Đoạn chưa xếp là [0, 4]. Quét xuôi để tìm khóa lớn nhất.',{L,R,dir})
   while(L<R){
     const line=dir>0?2:4
     const pose=(active=[])=>({L,R,dir,active,badge:dir>0?'Xuôi':'Ngược'})
     let changed=false
     emit(1,'Quét '+(dir>0?'xuôi':'ngược')+' trong ['+L+', '+R+']. Có '+(R-L)+' cặp kề.',pose())
     for(let k=0;k<R-L;k++){
       const i=dir>0?L+k:R-1-k,j=i+1,wrong=compare(a[i],a[j])>0
       emit(line,identity(a[i])+(wrong?' > ':' ≤ ')+identity(a[j])+(wrong?' nên đổi hai ô liền kề.':' nên giữ nguyên.'),pose([i,j]))
       if(wrong){
         swap(i,j);changed=true
         emit(line,'Sau khi đổi ô '+i+' và '+j+', dãy là '+summary(a)+'.',pose([i,j]))
       }
     }
     if(!changed){emit(3,'Không đổi cặp nào. Mọi cặp kề đều đã đúng thứ tự, dừng sớm.',pose());break}
     const fixed=dir>0?R--:L++
     emit(line,'Cố định '+identity(a[fixed])+' ở ô '+fixed+'. Đoạn còn lại là ['+L+', '+R+'].',pose())
     dir=-dir
   }
   return finish(5,{L:0,R:4,dir})
 })
 register(241,{
   title:'Sắp xếp lược',alias:'Comb Sort · shrink factor 1.3',
   intro:'Hai răng lược so các khóa cách xa nhau rồi thu hẹp dần khoảng cách. Ở bước 1, phải quét đến khi không còn đổi chỗ.',
   steps:['Khởi tạo khoảng cách g = n, chia cho 1,3 rồi lấy phần nguyên, tối thiểu là 1.','Quét từng cặp (i, i + g). Đổi nếu ô trái lớn hơn.','Chỉ dừng khi g = 1 và cả lượt không có lần đổi nào.'],
   code:['g = n','repeat: g = max(1, ⌊g/1.3⌋)','  for i = 0 .. n−g−1:','    if a[i] > a[i+g]: swap(i,i+g)','until g = 1 and không đổi','return a'],
   formula:'gₖ₊₁ = max(1, ⌊gₖ / 1,3⌋)\nSố so sánh trong một lượt = n − g\nC = Σ theo từng lượt (n − g)',
   stable:false,complexity:['Tốt Θ(n log n), xấu O(n²)','Θ(1)','Pha thu g có Θ(log n) lượt, sau đó tối đa O(n) lượt kề. Trung bình cũng có cận trên O(n²), không khẳng định cận chặt. Đổi xa có thể đảo hai khóa bằng.'],
   detail:note('Một lượt với khoảng cách g chỉ so mỗi cặp cách nhau g đúng một lần. Khác với Shell, ta không chèn từng phần tử cho đến khi nhóm đã sắp. Lượt không đổi khi g > 1 chưa đủ để kết luận. Khi g = 1, mỗi lần đổi giảm đúng một nghịch thế nên quá trình kết thúc.',common,
     'Từ g = 5 giảm xuống ⌊5/1,3⌋ = 3. So ô 0 với 3, đổi 5A và 2D. So tiếp 1B với 8E. Dãy thành [2, 1, 4, 5, 8].',
     'Giảm g xuống 2. Ba cặp (0,2), (1,3), (2,4) đều đúng thứ tự. Dù không có phép đổi, cặp 2 và 1 ở đầu vẫn bị đảo.',
     'Ở g = 1, đổi 2D với 1B để được dãy tăng. Cần thêm một lượt g = 1 không đổi để dừng. Tổng 2 + 3 + 4 + 4 = 13 phép so và 4 lần ghi.',
     'Hệ số 1,3 là lựa chọn thực nghiệm. Mô phỏng tính chính xác phần nguyên bằng ⌊10g/13⌋ để tránh sai số thập phân. Với [2A, 2B, 3C, 1D, 4E], phép đổi cách ba ô đã làm 2A đứng sau 2B.','Lacey và Box, A Fast, Easy Sort, Byte, 1991'),
   quiz:['Một lượt g = 2 không đổi chỗ. Mảng đã chắc chắn tăng chưa?',['Chắc chắn tăng','Chỉ khi n là số lẻ','Chưa, cặp kề có thể sai'],2,'Ví dụ [2, 1, 4, 5, 8] không có nghịch thế ở khoảng cách 2 nhưng vẫn có 2 > 1.']
 },({a,emit,compare,swap,finish})=>{
   let h=a.length,changed=true
   emit(0,'Bắt đầu g = '+h+', hệ số co là 1,3.',{h})
   while(h>1||changed){
     const old=h
     h=Math.max(1,Math.floor(h*10/13));changed=false
     const pose=(...active)=>({h,active,badge:'g = '+h})
     emit(1,'g ← max(1, ⌊'+old+'/1,3⌋) = '+h+'. Lượt này có '+(a.length-h)+' cặp.',pose())
     for(let i=0;i+h<a.length;i++){
       const j=i+h,wrong=compare(a[i],a[j])>0
       emit(2,'Cặp ('+i+', '+j+'). '+identity(a[i])+(wrong?' > ':' ≤ ')+identity(a[j])+(wrong?' nên đổi.':' nên giữ nguyên.'),pose(i,j))
       if(wrong){swap(i,j);changed=true;emit(3,'Đổi hai khóa cách nhau '+h+' ô, được '+summary(a)+'.',pose(i,j))}
     }
     emit(4,h>1?'Khoảng cách còn lớn hơn 1. Tiếp tục thu lược.':changed?'g = 1 nhưng vừa có đổi chỗ. Cần quét lại.':'g = 1 và không đổi chỗ. Có thể dừng.',pose())
   }
   return finish(5,{h})
 })
 register(242,{
   title:'Sắp xếp Gnome',alias:'Gnome Sort · garden gnome sort',
   intro:'Người làm vườn chỉ nhìn hai chậu kề nhau. Cặp đúng thì bước tới, cặp sai thì đổi chỗ rồi bước lùi để kiểm tra lại.',
   steps:['Đứng tại i = 1. Tiền tố trước i đã được sắp.','Nếu ở mép trái hoặc a[i−1] ≤ a[i], bước tới một ô.','Nếu không, đổi cặp kề rồi lùi một ô. Dừng khi i = n.'],
   code:['i = 1','while i < n:','  if i = 0 or a[i−1] ≤ a[i]: i += 1','  else: swap(i−1,i), i -= 1','return a'],
   formula:'Số lần đổi = I, số lần ghi = 2I\nSố bước di chuyển = n − 1 + 2I\nT(n) = Θ(n + I)',
   stable:true,complexity:['Tốt Θ(n), trung bình và xấu Θ(n²)','Θ(1)','Trung bình với hoán vị đều có Θ(n²) nghịch thế. Chỉ đổi cặp kề khi trái lớn hơn phải, do đó bảo toàn thứ tự khóa bằng.'],
   detail:note('Bất biến là đoạn a[0..i) đã có thứ tự. Bước tới mở rộng đoạn này khi cặp kề hợp lệ. Nếu cặp sai, đổi rồi lùi để loại ô còn chưa chắc chắn khỏi đoạn đã sắp. Mỗi lần lùi xóa một nghịch thế, nên tổng số bước lùi bằng số nghịch thế ban đầu I.',common,
     'Tại i = 1, đổi 5A với 1B và lùi về 0. Không có phần tử bên trái, ta trở lại 1 mà không so khóa. Sau khi xác nhận 1 ≤ 5, bước tới 2.',
     'Tại 2, đổi 5A với 4C rồi lùi, tiến lại đến 3. Sau đó 2D lần lượt vượt 5A và 4C bằng hai lần đổi kề. Tổng cộng đã có bốn lần lùi.',
     'Dãy [1, 2, 4, 5, 8] được xác nhận bằng các bước tới còn lại. Tổng số bước từ i = 1 tới i = 5 là 4 + 2 × 4 = 12. Một bước ở i = 0 không so khóa nên có 11 phép so và 8 lần ghi.',
     'So với chèn bằng dịch, Gnome điều khiển đơn giản và không cần lưu khóa chờ. Đổi từng cặp yêu cầu hai lần ghi. Thử dãy giảm dần để quan sát con trỏ liên tục quay về trái.','Dick Grune, Gnome Sort'),
   quiz:['Khi i = 0, thao tác đúng là gì?',['Đi thẳng tới i = 1','Đọc a[−1]','Kết thúc thuật toán'],0,'Ở biên trái không có cặp để so. Bước tới không làm tăng bộ đếm so sánh khóa.']
 },({a,compare,emit,swap,finish})=>{
   let i=1
   const pose=(...active)=>({i,active,prefix:i,badge:'i = '+i})
   emit(0,'Bắt đầu ở i = 1. Ô 0 tạo thành một đoạn đã có thứ tự.',pose(1))
   while(i<a.length){
     if(!i){i++;emit(2,'Ở biên trái, đi tới i = 1 mà không so sánh khóa.',pose(i));continue}
     const ok=compare(a[i-1],a[i])<=0
     emit(1,'Tại i = '+i+', '+identity(a[i-1])+(ok?' ≤ ':' > ')+identity(a[i])+(ok?' nên đi tới.':' nên đổi rồi lùi.'),pose(i-1,i))
     if(ok){i++;emit(2,'Tiến tới i = '+i+'. Tiền tố đã xếp dài '+i+'.',pose())}
     else{swap(i-1,i);i--;emit(3,'Đổi cặp rồi lùi về '+i+'. '+summary(a)+'.',{...pose(i,i+1),dir:-1})}
   }
   return finish(4,{i:4})
 })


 function distribute(t,radix){
   const {store,emit,finish}=t
   const base=radix?10:9
   let last
   for(const factor of radix?[1,10]:[1]){
     const digit=r=>radix?Math.floor(r.v/factor)%10:r.v-1
     const name=k=>k+(radix?0:1),label=radix?(factor===1?'Đơn vị':'Chục'):'Khóa'
     const C=Array(base).fill(0),B=Array(t.a.length).fill(null)
     const pose=(stage,k=-1,i=-1,slot=-1)=>({
       factor,label,stage,k,slot,badge:label,C:C.slice(),dest:B.slice(),active:i<0?[]:[i]
     })
     emit(0,radix?'Lượt hàng '+(factor===1?'đơn vị':'chục')+'. Chữ số của v là ⌊v/'+factor+'⌋ mod 10.':'Khởi tạo chín bộ đếm bằng 0 cho các khóa từ 1 đến 9.',pose('freq'))
     t.a.forEach((r,i)=>{
       const k=digit(r)
       C[k]++
       emit(1,identity(r)+' thuộc cột '+name(k)+'. Tăng tần số từ '+(C[k]-1)+' lên '+C[k]+'.',pose('freq',k,i))
     })
     for(let k=1;k<base;k++){
       const v=C[k]
       C[k]+=C[k-1]
       emit(2,'C['+name(k)+'] = '+C[k-1]+' + '+v+' = '+C[k]+'. Có '+C[k]+' bản ghi thuộc các cột đến '+name(k)+'.',pose('prefix',k))
     }
     for(let i=t.a.length-1;i>=0;i--){
       const r=t.a[i],k=digit(r),slot=--C[k]
       store(B,slot,r)
       emit(3,'Từ phải qua trái, đọc '+identity(r)+'. C['+name(k)+'] giảm từ '+(slot+1)+' xuống '+slot+'. Ghi vào B['+slot+'].',pose('output',k,i,slot))
     }
     t.replace(B)
     last=pose('result')
     emit(4,(radix?'Sau lượt hàng '+(factor===1?'đơn vị':'chục'):'Đọc mảng kết quả')+' được '+summary(B)+'. '+(radix&&factor===1?'Dùng làm đầu vào lượt sau.':'Không cần chép ngược.'),last)
   }
   return finish(5,last)
 }
 register(237,{
   title:'Sắp xếp đếm',alias:'Counting Sort · stable prefix counts',
   intro:'Biết trước miền khóa nhỏ cho phép xác định vị trí mà không so từng cặp. Tần số tích lũy cho ta biên phải của mỗi nhóm.',
   steps:['Đếm số lần xuất hiện của mỗi khóa.','Lấy tổng tiền tố để biết có bao nhiêu khóa không lớn hơn v.','Đọc dãy từ phải sang trái. Giảm C[v] đi một và ghi bản ghi vào ô vừa xác định.'],
   code:['C[1..K] = 0, B = mảng n ô','for x in a: C[x.key] += 1','for v = 2..K: C[v] += C[v−1]','for x in reverse(a): B[--C[x.key]] = x','a = B','return a'],
   formula:'C[v] = Σₖ₌₁ᵛ tần_số(k)\nTrước khi xuất, nhóm khóa v chiếm [C[v−1], C[v])\nQuy ước C[0] = 0',
   stable:true,complexity:['Tốt, trung bình và xấu Θ(n + K)','Θ(n + K)','K là số khóa khả dĩ. Mảng đếm dùng Θ(K), mảng đầu ra dùng Θ(n). Quét ngược và cấp ô từ cuối nhóm giúp bảo toàn thứ tự khóa bằng.'],
   detail:note('Cho các khóa nguyên trong [1, K], ở đây K = 9. Sau khi cộng dồn, C[v] là số bản ghi có khóa ≤ v. Dùng chỉ số từ 0 nên ô cuối dành cho khóa v có chỉ số C[v] − 1. Mỗi lần xuất một bản ghi, ta giảm biên phải này trước khi ghi. Dòng B cho biết các ô đã xuất, còn dòng a là dãy đang đọc. Không so sánh khóa với khóa.',common,
     'Đếm từ trái qua phải. Với các cột 1 đến 9 ta được tần số [1, 1, 0, 1, 1, 0, 0, 1, 0]. Tổng tần số bằng 5.',
     'Cộng dồn để được C = [1, 2, 2, 3, 4, 4, 4, 5, 5]. Chẳng hạn có ba khóa ≤ 4, nên 4C sẽ vào ô 2.',
     'Quét ngược. Ghi 8E vào ô 4, 2D vào ô 1, 4C vào ô 2, 1B vào ô 0 và 5A vào ô 3. Kết quả [1, 2, 4, 5, 8]. Có 0 so sánh khóa và 5 lần ghi bản ghi.',
     'Bộ đếm số lần ghi chỉ tính bản ghi dữ liệu, không tính thay đổi tần số hay chỉ số. Trả thẳng mảng B. Thử [3A, 1B, 3C, 2D, 1E] bằng cách nhập 3,1,3,2,1 để thấy thứ tự 1B trước 1E và 3A trước 3C. Nếu K lớn hơn n rất nhiều, chi phí khởi tạo mảng đếm có thể chi phối.',clrs+'8'),
   quiz:['Khi dùng chỉ số từ 0 và C[4] = 3, bản ghi khóa 4 tiếp theo vào ô nào?',['3','2','4'],1,'Giảm C[4] từ 3 xuống 2 trước khi ghi. Ô có chỉ số 2 là ô thứ ba.']
 },t=>distribute(t,false),distributionScene)
 register(238,{
   title:'Sắp xếp cơ số LSD',alias:'LSD Radix Sort · least significant digit first',
   intro:'Sắp theo hàng đơn vị trước, hàng chục sau. Tính ổn định ở mỗi lượt bảo toàn kết quả đã có từ các chữ số ít quan trọng hơn.',
   steps:['Xem mọi số như có hai chữ số. Số một chữ số có hàng chục bằng 0.','Dùng đếm ổn định theo hàng đơn vị, sau đó theo hàng chục.','Sau mỗi lượt, lấy mảng đầu ra làm đầu vào cho lượt tiếp theo.'],
   code:['for p in [1,10]: C[0..9] = 0','  đếm d = (x.key // p) % 10','  cộng dồn C từ cột 1 tới cột 9','  duyệt ngược: B[--C[d]] = x','  a = B','return a'],
   formula:'dⱼ(x) = ⌊x/bʲ⌋ mod b\nSau j lượt, dãy đã sắp theo x mod bʲ\nThời gian Θ(D(n + b)) với D chữ số',
   stable:true,complexity:['Cả ba trường hợp Θ(D(n + b))','Θ(n + b)','b là cơ số, D là số chữ số đã ấn định. Mỗi lượt đếm ổn định giữ nguyên thứ tự trong cùng chữ số. Hai mảng được dùng luân phiên.'],
   detail:note('Trong cơ số b, chữ số thứ j tính từ phải có trọng số bʲ. Giả sử sau j lượt các bản ghi đã tăng theo j chữ số cuối. Lượt tiếp theo nhóm theo chữ số mới và giữ nguyên thứ tự cũ trong mỗi nhóm. Do đó dãy tăng theo j + 1 chữ số cuối. Ở đây b = 10, D = 2 và các số từ 1 đến 99 đều hợp lệ.',
     'dãy [25, 11, 24, 12, 18]. Các chữ A, B, C, D, E gắn với bản ghi ban đầu. Mỗi lượt dùng đếm cộng dồn rồi quét ngược như sắp xếp đếm. Dòng B chứa đầu ra, còn dòng a là dãy đang đọc.',
     'Lấy phần dư khi chia cho 10, được [5, 1, 4, 2, 8]. Sau lượt ổn định thứ nhất, dãy là [11B, 12D, 24C, 25A, 18E]. Khóa 18 vẫn đứng sau 25 vì mới xét hàng đơn vị.',
     'Hàng chục lần lượt là [1, 1, 2, 2, 1]. Tần số nhóm 1 bằng 3 và nhóm 2 bằng 2. Biên phải sau cộng dồn là C[1] = 3 và C[2] = 5.',
     'Quét ngược lần nữa. Đặt 18E vào ô 2, 25A vào ô 4, 24C vào ô 3, 12D vào ô 1 và 11B vào ô 0. Dãy [11, 12, 18, 24, 25] dùng 2 × 5 = 10 lần ghi bản ghi và 0 lần so khóa.',
     'Cố định hai lượt kể cả khi mọi khóa đều nhỏ hơn 10. Tăng cơ số có thể giảm số lượt nhưng làm mảng đếm lớn hơn. Mô phỏng không tính những lần cập nhật bộ đếm là ghi bản ghi.',clrs+'8'),
   quiz:['Sau lượt đơn vị, 12 đứng trước 18. Vì sao lượt chục phải giữ thứ tự này?',['Hai số cùng hàng chục','12 và 18 cùng hàng đơn vị','Không cần xét hàng chục'],0,'Hai khóa cùng chữ số 1 ở hàng chục. Tính ổn định giữ thứ tự 2 trước 8 đã thiết lập ở lượt trước.']
 },t=>distribute(t,true),distributionScene)
 register(239,{
   title:'Sắp xếp theo thùng',alias:'Bucket Sort · stable bucket insertion',
   intro:'Chia miền khóa thành các khoảng rời nhau. Sắp xếp từng thùng nhỏ rồi nối theo thứ tự khoảng, không cần trộn giữa các thùng.',
   steps:['Đưa các khóa 1–3, 4–6 và 7–9 vào ba thùng theo thứ tự đọc.','Dùng sắp xếp chèn ổn định trong từng thùng.','Đọc từ thùng trái sang phải và ghi lại vào mảng kết quả.'],
   code:['b = [[], [], []]','for x in a: b[(x.key−1)//3].push(x)','for q in b:','  insertion_sort(q)','a = nối lần lượt từng thùng','return a'],
   formula:'j(x) = ⌊(x−1)/3⌋ với 1 ≤ x ≤ 9\nT = Θ(n + B + Σ Iⱼ), Iⱼ là nghịch thế ở thùng j\nE[T] = O(n + B + n²/B) khi phân thùng đều, độc lập',
   stable:true,complexity:['Tốt Θ(n + B), xấu Θ(n² + B)','Θ(n + B)','Với B = Θ(n) thùng và chọn thùng đều độc lập, kỳ vọng Θ(n). Mô hình chỉ có ba thùng. Thêm vào cuối và chèn ổn định giữ thứ tự khóa bằng.'],
   detail:note('Hàm chia thùng đơn điệu bảo đảm mọi khóa ở thùng trái đều không lớn hơn mọi khóa ở thùng phải. Sau khi sắp riêng từng thùng, chỉ cần nối theo chỉ số tăng. Trong mỗi thùng, đọc các thẻ từ dưới lên. Dòng B cho biết thứ tự nối. Với B thùng và kích thước nⱼ, chi phí chèn trong thùng j có cận O(nⱼ²). Nếu dữ liệu dồn vào một thùng, không còn lợi thế chia nhỏ.',common,
     'Theo j = ⌊(v−1)/3⌋, khóa 5 vào thùng 1, khóa 1 vào thùng 0. Phân phối tiếp được thùng 0 chứa [1B, 2D], thùng 1 chứa [5A, 4C] và thùng 2 chứa [8E]. Đã ghi 5 bản ghi.',
     'Trong thùng 0, so 1 ≤ 2 rồi đặt lại 2D. Trong thùng 1, so 5 > 4, dịch 5A và chèn 4C ở đầu. Thùng 2 chỉ có một phần tử. Cần 2 lần so, 3 lần ghi trong các thùng.',
     'Nối [1, 2], [4, 5] và [8] được [1, 2, 4, 5, 8]. Ghi ra thêm 5 bản ghi. Tổng 5 + 3 + 5 = 13 lần ghi và 2 lần so khóa.',
     'Với các chỉ số thùng độc lập, phân bố đều, xác suất hai bản ghi cùng thùng là 1/B. Suy ra E[Σ nⱼ²] = n + n(n−1)/B. Ba thùng cố định trong mô phỏng không đủ để suy ra thời gian tuyến tính khi n tăng. Số lần ghi tính các thao tác logic trên bản ghi, bỏ qua sao chép do cấp phát động.',clrs+'8'),
   quiz:['Khóa 7 được đưa vào thùng nào nếu dùng chỉ số từ 0?',['0','1','2'],2,'⌊(7−1)/3⌋ = 2. Thùng này nhận các khóa từ 7 đến 9.']
 },t=>{
   const {a,compare,emit,store,finish}=t,bins=[[],[],[]],dest=Array(a.length).fill(null)
   function pose(b=-1,active=[],gap=-1,held=null){
     const binsCopy=bins.map((bin,i)=>bin.map((r,j)=>i===b&&j===gap?held:r))
     return {b,bins:binsCopy,active,gap,dest:dest.slice(),badge:b<0?'3 thùng':'Thùng '+b}
   }
   emit(0,'Ba thùng rỗng nhận lần lượt các khoảng 1–3, 4–6 và 7–9.',pose())
   a.forEach((r,i)=>{
     const b=Math.floor((r.v-1)/3)
     store(bins[b],bins[b].length,r)
     emit(1,identity(r)+' có chỉ số thùng ⌊('+r.v+'−1)/3⌋ = '+b+'. Thùng '+b+' trở thành '+summary(bins[b])+'.',pose(b,[i]))
   })
   bins.forEach((bin,b)=>{
     emit(2,'Thùng '+b+' có '+bin.length+' phần tử. '+(bin.length<2?'Bỏ qua bước chèn.':'Sắp bằng phép chèn.'),pose(b))
     for(let i=1;i<bin.length;i++){
       const r=bin[i]
       let j=i
       while(j>0){
         const shift=compare(bin[j-1],r)>0
         emit(3,'Thùng '+b+'. '+identity(bin[j-1])+(shift?' > ':' ≤ ')+identity(r)+(shift?' nên dịch sang phải.':' nên dừng dịch.'),pose(b,[r.id],j,r))
         if(!shift)break
         store(bin,j,bin[j-1]);j--
         emit(3,'Dịch '+identity(bin[j+1])+' sang ô '+(j+1)+' trong thùng '+b+'.',pose(b,[r.id],j,r))
       }
       store(bin,j,r)
       emit(3,'Đặt '+identity(r)+' ở ô '+j+'. Thùng '+b+' là '+summary(bin)+'.',pose(b,[r.id]))
     }
   })
   let i=0
   bins.forEach((bin,b)=>bin.forEach(r=>{
     store(dest,i,r)
     emit(4,'Đọc '+identity(r)+' từ thùng '+b+' vào ô kết quả '+i+'.',pose(b,[r.id]))
     i++
   }))
   t.replace(dest)
   return finish(5,pose())
 },distributionScene)
 register(244,{
   title:'Sắp xếp nhanh ba miền',alias:'Three-way Quicksort · Dutch national flag · 3-way partition',
   intro:'Tách một đoạn thành ba miền nhỏ hơn, bằng và lớn hơn chốt. Mọi khóa bằng chốt sẽ hoàn tất trong một lần phân hoạch.',
   steps:['Chọn khóa đầu làm chốt p. Khởi tạo lt = L, i = L + 1, gt = R.','So khóa ở i với p. Nhỏ thì đổi sang trái, lớn thì đổi sang phải, bằng thì tiến i.','Chỉ sắp tiếp hai miền ngoài.'],
   code:['p = a[L], lt = L, i = L+1, gt = R','while i ≤ gt:','  if a[i] < p: swap(lt++,i++)','  elif a[i] > p: swap(i,gt--)','  else: i += 1','sort(L,lt−1), sort(gt+1,R)'],
   formula:'[L, lt) < p, [lt, i) = p, [i, gt] chưa xét, (gt, R] > p\nT(n) = T(n<) + T(n>) + Θ(n)',
   stable:false,complexity:['Tốt Θ(n) nếu toàn khóa bằng, xấu Θ(n²)','Ngăn xếp TB Θ(log n), xấu Θ(n)','Trung bình Θ(n log n) với hoán vị đều các khóa phân biệt. Chọn chốt đầu, đệ quy cả hai phía. Đổi xa có thể đảo hai bản ghi bằng nhau.'],
   detail:note('Đây là phép phân hoạch ba miền của bài toán cờ Hà Lan. Duy trì bốn đoạn liên tiếp gồm nhỏ hơn, bằng, chưa xét và lớn hơn chốt p. Trước mỗi lần lặp, độ dài đoạn chưa xét bằng gt − i + 1. Mỗi nhánh giảm đại lượng này đi một. Khóa chuyển từ phải về ô i chưa được kiểm tra, nên nhánh lớn hơn không tăng i.',common+' Mỗi kiểm tra < hoặc > giữa hai khóa được tính riêng. Không ghi khi đổi một ô với chính nó.',
     'Chốt đầu p = 5. Ba khóa 1, 4, 2 đều nhỏ hơn 5. Sau ba lần đổi với ô lt, dãy là [1, 4, 2, 5, 8], lt = 3, i = 4, gt = 4.',
     'Khóa 8 không nhỏ hơn nhưng lớn hơn 5. Giảm gt còn 3 mà không ghi vì i = gt trước phép đổi. Miền bằng chỉ có 5. Đoạn trái [1, 4, 2] dùng chốt 1, đổi 4 với 2 và kiểm tra lại 2 ở cùng vị trí.',
     'Đoạn [2, 4] dùng chốt 2. Cả ba lần phân hoạch cần lần lượt 5, 4 và 2 phép so khóa. Tổng 11 phép so, 4 phép đổi thực và 8 lần ghi. Kết quả [1, 2, 4, 5, 8].',
     'Thử năm khóa 3. Mỗi khóa ngoài chốt cần hai phép so, tổng 8 và không có lần ghi. Tất cả thuộc miền bằng nên không cần chia tiếp. Ngược lại, với [1A, 2B, 2C], nhánh lớn hơn có thể đảo 2B và 2C.','Sedgewick và Wayne, Algorithms, ấn bản 4, mục 2.3'),
   quiz:['Sau khi đổi một khóa lớn hơn chốt với ô gt, vì sao không tăng i ngay?',['Ô i đã đúng vị trí','Khóa mới ở i chưa được xét','Phải đổi lại hai khóa'],1,'Bản ghi vừa chuyển từ phía phải nằm trong miền chưa xét. Cần so nó với chốt.']
 },({a,emit,compare,swap,finish})=>{
   const fixed=Array(a.length).fill(false)
   function sort(L,R){
     if(L>R)return
     if(L===R){fixed[L]=true;return}
     const pivot=a[L]
     let lt=L,i=L+1,gt=R
     const pose=(...active)=>({L,R,lt,i,gt,pivot:pivot.v,active,fixed:fixed.slice(),badge:'Chốt '+pivot.v})
     emit(0,'Đoạn ['+L+', '+R+']. Lấy '+identity(pivot)+' làm chốt. Còn '+(gt-i+1)+' ô chưa xét.',pose(L))
     while(i<=gt){
       const x=a[i],small=compare(x,pivot)<0
       emit(1,'Ô '+i+'. '+identity(x)+(small?' < ':' ≥ ')+pivot.v+(small?' nên đưa sang trái.':' nên kiểm tra tiếp dấu >.'),pose(i,lt))
       if(small){
         const l=lt,j=i
         swap(lt++,i++)
         emit(2,'Đổi ô '+l+' và '+j+'. lt = '+lt+', i = '+i+'. '+summary(a)+'.',pose(l,j))
       }else{
         const large=compare(x,pivot)>0
         emit(3,identity(x)+(large?' > ':' = ')+pivot.v+(large?' nên đưa sang ô '+gt+'.':' nên mở rộng miền bằng.'),pose(i,gt))
         if(large){
           const old=gt
           swap(i,gt--)
           emit(3,(old===i?'Cùng một ô nên không ghi. ':'Đổi ô '+i+' và '+old+'. ')+'gt = '+gt+'. '+(i<=gt?'Xét lại ô '+i+'.':'Hết ô chưa xét.'),pose(i,old))
         }else{i++;emit(4,'Tăng i lên '+i+'. Miền bằng chốt có '+(i-lt)+' bản ghi.',pose(i-1))}
       }
     }
     for(let x=lt;x<=gt;x++)fixed[x]=true
     emit(5,'Cố định các ô '+lt+' đến '+gt+'. Hai miền ngoài có '+(lt-L)+' và '+(R-gt)+' phần tử.',pose())
     sort(L,lt-1);sort(gt+1,R)
   }
   sort(0,a.length-1)
   return finish(5,{fixed})
 })


 // The alphabetic part of a label identifies an input record even when the keys tie.
 const ink='#113447',slate='#356477',soft='#a1bec3',paper='#fff4da',brass='#e4a444',lemon='#ffd56f',mint='#92f1bc',sky='#a5dfff',red='#f36c56',aqua='#259e95',violet='#bfabef'
 const colors=['#f98868','#51cfb0','#67b7f4','#cc9ce9','#ffbb56']
 const X=i=>(i-2)*2.011
 const txt=(d,x,y,z,t,bg=ink,size=.434,g)=>d.tag(x,y,z,String(t),size,bg===ink||bg===slate?paper:ink,bg,g)
 const rod=(d,a,b,r,c,g)=>d.line(a,b,r,c,g)
 function stage(d,elev,target,yaw=-5){
   d.base()
   d.view(yaw,elev,target,14.32)
   d.hint('Kéo ngang đổi chỗ, dọc sửa khóa. Chạm tăng. A–E là thứ tự gốc.')
 }
 function record(d,p,s,id,i,x,y,z,scale,slotX=X){
   const input=keys(p.a),index=s.ids[i],max=id===238?99:9
   const change=v=>{
     const a=input.slice()
     a[index]=Math.min(max,Math.max(1,Math.round(v)))
     d.set('a',a.join(', '))
   }
   return d.group(x,y,z,{
     id:'rod'+index,name:'Khóa '+letters[index]+' = '+input[index],plane:'xy',
     drop:(xx,yy)=>{
       const dx=Math.abs(xx-x)
       if(dx>.76&&dx>Math.abs(yy-y)){
         let dest=i
         for(let j=0;j<5;j++)if(Math.abs(xx-slotX(j))<Math.abs(xx-slotX(dest)))dest=j
         const a=input.slice(),peer=s.ids[dest]
         a[index]=input[peer];a[peer]=input[index]
         d.set('a',a.join(', '))
       }else change(input[index]+(yy-y)/scale)
     },
     click:()=>change(input[index]===max?1:input[index]+1)
   })
 }
 function dial(d,x,y,z,r,c,parent){
   d.cyl(x,y+.066,z,r,.14,ink,parent)
   d.cyl(x,y+.153,z,r*.948,.092,c,parent)
   d.cyl(x,y+.202,z,r*.739,.044,slate,parent)
 }
 function arrow(d,x1,x2,y,z,c,g){
   const sign=Math.sign(x2-x1)
   rod(d,[x1,y,z],[x2,y,z],.066,c,g)
   for(const dy of [-.158,.158])rod(d,[x2-sign*.285,y+dy,z],[x2,y,z],.059,c,g)
 }
 function trim(d,z,y,w,depth=.75){
   d.box(0,y,z,w,.287,depth,ink)
   d.box(0,y+.123,z,w-.065,.1,depth-.052,brass)
   d.box(0,y+.202,z,w-.135,.111,depth-.122,slate)
 }
 function pupil(d,x,z,dir){
   const g=d.group(x,.327,z,{id:'gnome'})
   d.cyl(0,.261,0,.25,.41,red,g)
   d.ball(0,.57,0,.281,paper,g)
   for(let j=0;j<4;j++)d.cyl(0,.799+.105*j,0,.338-.074*j,.138,red,g)
   d.ball(0,1.2,0,.092,lemon,g)
   for(const sign of [-1,1]){
     d.ball(.175*sign,.074,.072,.151,ink,g)
     d.ball(.115*sign,.607,.232,.051,ink,g)
   }
   d.ball(0,.519,.287,.092,brass,g)
   arrow(d,.326*dir,.894*dir,.467,0,lemon,g)
 }
 function conveyor(d,p,s,id){
   stage(d,30,1.489,-4)
   const {i=0,h=1,gap,done}=s,bin=id===243,tri=id===244
   const selected=s.active,held=gap!==undefined
   const fixed=j=>done||j<(s.prefix||0)||(id===240&&(j<s.L||j>s.R))||s.fixed?.[j]
   function shade(j){
     if(fixed(j))return mint
     if(tri){
       if(j<s.L||j>s.R)return slate
       if(j<s.lt)return sky
       if(j<s.i)return lemon
       if(j>s.gt)return violet
       return paper
     }
     if(j===gap)return red
     if(id===232&&s.m===j)return lemon
     if(selected.includes(j))return lemon
     if(bin&&held&&j>=s.lo&&j<s.hi)return sky
     if(id===235&&h>1&&j%h===i%h)return violet
     return soft
   }
   const label={
     232:'Cực tiểu'+(s.m!=null?'  ·  m = '+s.m:''),
     233:held?'Chèn  ·  '+s.sorted[gap]+letters[s.ids[gap]]:'Chèn vào tiền tố',
     234:'Đổi trực tiếp  ·  i = '+i,
     235:'Chèn cách quãng  ·  h = '+h,
     240:s.dir===1?'Quét xuôi  ·  ['+s.L+', '+s.R+']':'Quét ngược  ·  ['+s.L+', '+s.R+']',
     241:'Lược  ·  g = '+h,
     242:'Gnome  ·  i = '+i,
     243:held?s.lo<s.hi?'Tìm trong ['+s.lo+', '+s.hi+')':'Vị trí chèn  ·  '+s.lo:'Chèn nhị phân',
     244:'Ba miền  ·  p = '+s.pivot
   }[id]
   trim(d,-.133,.186,10.768,2.104)
   d.box(0,.192,1.781,10.71,.365,1.448,slate)
   d.box(0,.244,2.481,10.4,.101,.097,brass)
   for(const k of [-1,1]){
     const x=k*5.149
     d.cyl(x,.365,-1.56,.36,.7,ink)
     d.cyl(x,2.206,-1.56,.132,3.71,brass)
     d.cyl(x,3.953,-1.56,.239,.428,slate)
     d.ball(x,4.193,-1.56,.115,lemon)
     rod(d,[x,.296,.29],[x,1.315,-1.56],.089,soft)
   }
   rod(d,[-5.159,3.98,-1.56],[5.159,3.98,-1.56],.163,slate)
   rod(d,[-5.133,3.721,-1.56],[5.133,3.721,-1.56],.06,brass)
   for(let k=-20;k<=20;k++){
     d.box(k*.236,3.965,-1.387,.031,k%4===0?.19:.094,.023,soft)
   }
   txt(d,0,4.401,-1.538,done?'Đã sắp xếp':label,done?mint:ink,.489)
   const pair=[...new Set(selected)]
   if(!done&&pair.length){
     const left=Math.min(...pair),right=Math.max(...pair)
     if(right>left){
       const arm=d.group((X(left)+X(right))/2,3.68,-1.419,{id:'arm'})
       const dist=X(right)-X(left)
       d.box(0,0,0,dist+.44,.136,.252,id===241?lemon:sky,arm)
       if(id===241)for(let q=0;q<=2*(right-left);q++)d.box(-dist/2+q*1.0055,-.123,0,.064,.246,.13,lemon,arm)
     }
     pair.forEach((m,j)=>{
       const g=d.group(X(m),3.82,-1.45,{id:'head'+j})
       const c=gap===m||id===234&&j===0?red:lemon
       d.box(0,.013,0,.659,.446,.517,c,g)
       d.cyl(0,-.292,0,.129,.251,ink,g)
       d.cyl(0,-.475,0,.178,.127,c,g)
       d.ball(0,.036,.255,.096,ink,g)
       const headY=.786+.223*s.sorted[m]+(m===gap?.392:0)
       if(headY<3.16)rod(d,[X(m),3.307,-1.437],[X(m),headY,-.19],.023,c)
     })
   }
   for(let j=0;j<5;j++){
     const v=s.sorted[j],origin=s.ids[j],x=X(j),c=colors[origin],top=shade(j),up=j===gap
     dial(d,x,.454,-.101,.794,top)
     const y=.711+(up?.392:0),height=.275+.223*v
     const g=record(d,p,s,id,j,x,y,-.101,.223)
     d.cyl(0,height/2,0,.563,height,c,g)
     d.cyl(0,.054,0,.604,.108,ink,g)
     d.cyl(0,.145,0,.587,.055,soft,g)
     d.cyl(0,height-.055,0,.591,.113,ink,g)
     d.cyl(0,height+.031,0,.565,.089,c,g)
     d.cyl(0,height+.086,0,.404,.037,top,g)
     d.box(-.262,height*.52,.487,.088,Math.max(.094,height-.297),.045,paper,g)
     txt(d,0,height*.523,.612,v+letters[origin],up?red:fixed(j)?mint:ink,.493,g)
     if(j===s.m&&id===232&&!done){
       for(const dx of [-.229,0,.229])d.ball(dx,height+.194,0,.095,lemon,g)
       d.cyl(0,height+.114,0,.334,.107,brass,g)
     }
     if(up)d.cyl(x,.835,-.101,.195,.262,red)
     d.box(x,.449,1.79,1.614,.221,1.029,ink)
     d.box(x,.553,1.822,1.438,.082,.756,top)
     let desc=''+j
     if(fixed(j))desc='✓ '+j
     else if(tri){
       const z=j<s.L||j>s.R?'':j<s.lt?'<':j<s.i?'=':j>s.gt?'>':'?'
       desc=z+' '+j
     }else if(j===gap)desc='Ô '+j
     else if(j===s.m&&id===232)desc='m '+j
     else if(bin&&held&&s.lo<s.hi&&selected[1]===j)desc='m '+j
     else if((id===232||id===234)&&j===s.i)desc='i '+j
     else if((id===232||id===234)&&j===s.j)desc='j '+j
     txt(d,x,.665,1.858,desc,top===soft?ink:top,.425)
   }
   if(id===242&&!done)pupil(d,X(Math.min(4,i))-.913,1.286,s.dir||1)
   if(id===240&&!done){
     const dir=s.dir
     arrow(d,-dir*2.97,dir*2.97,.185,2.726,lemon)
   }
   if(bin&&held){
     const a=X(s.lo)-.898,b=s.lo===s.hi?a+.105:X(s.hi)-1.112
     rod(d,[a,.409,2.468],[b,.409,2.468],.06,lemon)
     for(const x of [a,b])d.ball(x,.41,2.468,.103,lemon)
   }
   if(tri&&!done){
     txt(d,-3.61,.213,2.698,'lt = '+s.lt,sky)
     txt(d,0,.213,2.698,'i = '+s.i,lemon)
     txt(d,3.61,.213,2.698,'gt = '+s.gt,violet)
   }
 }
 function heapScene(d,p,s,id){
   stage(d,47,.981,-4)
   const pos=[[0,-1.947],[-2.68,-.315],[2.68,-.315],[-4.22,1.105],[-1.13,1.105]]
   const y=i=>i===0?1.14:i<3?.777:.433
   trim(d,2.368,.115,10.737,.912)
   for(let j=1;j<5;j++){
     const parent=(j-1)>>1,[x,z]=pos[j],[u,w]=pos[parent]
     rod(d,[x,y(j),z],[u,y(parent),w],.081,j>=s.m?slate:s.active.includes(j)?lemon:soft)
   }
   txt(d,-3.73,.612,-2.228,'Đống  ·  '+s.m,sky,.481)
   txt(d,3.716,.61,-2.228,'Đã xếp  ·  '+(5-s.m),mint,.481)
   for(let j=0;j<5;j++){
     const [x,z]=pos[j],h=y(j),inHeap=j<s.m,index=s.ids[j],color=colors[index]
     const target=inHeap?s.active.includes(j)?lemon:sky:mint
     d.cyl(x,h/2,z,.176,h,slate)
     d.cyl(x,h,z,.527,.16,inHeap?target:slate)
     const rail=X(j)
     d.box(rail,.407,2.37,1.765,.119,.729,inHeap?slate:mint)
     if(inHeap)txt(d,rail,.609,2.37,j,ink,.404)
     const g=record(d,p,s,id,j,inHeap?x:rail,inHeap?h+.081:.487,inHeap?z:2.37,.264,k=>k<s.m?pos[k][0]:X(k))
     d.cyl(0,.224,0,.496,.413,color,g)
     d.cyl(0,.415,0,.513,.117,ink,g)
     d.cyl(0,.483,0,.399,.076,target,g)
     txt(d,0,.567,0,s.sorted[j]+letters[index],target,.461,g)
     if(inHeap)txt(d,.694,.052,.015,j,ink,.395,g)
   }
   if(s.m===0)txt(d,0,1.975,-1.95,'Đã lấy hết',mint)
 }
 function distributionScene(d,p,s,id){
   const bucket=id===239,radix=id===238
   stage(d,43,.885,-3)
   const labels={freq:'Tần số',prefix:'Cộng dồn',output:'Xuất ngược',result:'Chỉ số đầu nhóm'}
   const caption=bucket?'Thùng  ·  Chèn ổn định':s.label+'  ·  '+labels[s.stage]
   txt(d,0,bucket?2.808:2.572,-2.283,s.done?(bucket?'Đã sắp xếp':'C  ·  Chỉ số đầu nhóm'):caption,s.done?mint:ink,.472)
   if(bucket){
     for(let b=0;b<3;b++){
       const x=(b-1)*3.706,z=-1.39,c=b===s.b?lemon:sky
       d.box(x,.225,z,3.419,.446,2.023,slate)
       d.box(x,.436,z,3.236,.133,1.852,ink)
       for(const dir of [-1,1]){
         d.box(x+dir*1.618,.573,z,.119,.414,2.045,c)
         d.cyl(x+dir*1.316,.824,z-.629,.057,.943,brass)
       }
       txt(d,x,.668,z+.888,(b*3+1)+'–'+(b*3+3)+'  ·  '+s.bins[b].length,c,.414)
       s.bins[b].forEach((r,j)=>{
         const y=.679+.405*j,xx=x+(j%2?-.506:.506)
         d.box(xx,y,z-.22,1.316,.385,.915,colors[r.id])
         txt(d,xx,y+.074,z+.065,identity(r),s.gap===j&&s.b===b?lemon:ink,.409)
       })
     }
   }else{
     const count=s.C.length
     for(let j=0;j<count;j++){
       const val=s.C[j],x=(j-(count-1)*.5)*(radix?1.091:1.198),z=-1.65,color=s.k===j?lemon:s.stage==='freq'?sky:s.stage==='prefix'?violet:mint
       dial(d,x,.083,z,.489,color)
       const h=.125+val*.312
       d.cyl(x,h*.5+.298,z,.314,h,slate)
       for(let t=0;t<val;t++)d.cyl(x,.528+t*.312,z,.349,.241,color)
       d.cyl(x,h+.27,z,.357,.084,brass)
       txt(d,x,h+.587,z,val,color,.417)
       txt(d,x,.267,-.629,j+(radix?0:1),s.k===j?lemon:ink,.414)
     }
   }
   trim(d,2.026,.109,10.66,1.318)
   txt(d,-5.373,.309,.591,'B',mint,.426)
   txt(d,-5.373,.506,2.044,'a',paper,.426)
   for(let j=0;j<5;j++){
     const x=X(j),r=s.dest[j],active=s.active.includes(j),v=s.sorted[j],index=s.ids[j]
     const mark=s.done?mint:active?lemon:sky
     d.box(x,.14,.591,1.817,.283,.824,r?colors[r.id]:slate)
     txt(d,x,.346,.598,r?identity(r):'B['+j+']',s.slot===j?lemon:r?mint:ink,.422)
     const g=record(d,p,s,id,j,x,.39,2.044,radix?.063:.266)
     d.cyl(0,.081,0,.572,.171,mark,g)
     d.cyl(0,.293,0,.492,.338,colors[index],g)
     d.cyl(0,.481,0,.46,.081,ink,g)
     txt(d,0,.62,0,v+letters[index],mark,radix?.419:.459,g)
     if(active&&!s.done){
       const u=bucket?(s.b-1)*3.706:(s.k-(s.C.length-1)*.5)*(radix?1.091:1.198)
       if(bucket?s.b>=0:s.k>=0){
         rod(d,[x,.34,1.367],[u,.352,-.201],.041,lemon)
         d.ball(u,.358,-.201,.097,lemon)
       }
     }
   }
 }
})()
