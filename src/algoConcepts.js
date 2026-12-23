// Small executable examples. Complexity bounds refer to the algorithm without the teaching trace.
;(()=>{
const ink='#143746',gold='#ffbf4f',mint='#39c5a0',blue='#468dcc',ice='#a0d5dd',red='#f1775c',paper='#fff4ce',violet='#b596e0'
const {min,max,abs,floor,ceil,log2}=Math
const seq=n=>Array.from({length:n},(_,i)=>i)
const num=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const pick=(name,label,...options)=>({name,label,value:0,options})
const frame=(line,msg,stats,state)=>({line,msg,stats,state})
const arr=lessons[17].params[0],parse=s=>s.trim().split(/[, ]+/).map(Number)
function lab(id,title,alias,intro,steps,code,formula,complexity,theory,worked,quiz,params,sim,model){
 const detail=[...theory,...worked.map((s,i)=>'Bước '+(i+1)+'. '+s)].join('\n')
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),formula,complexity,detail,quiz,params,sim}
 models[id]=model
}
function board(d,hint,e=25,y=1.46,yaw=-5){d.view(yaw,e,y,14);d.base();d.hint(hint)}
function label(d,x,y,z,s,bg=ink,g,h=.48){d.tag(x,y,z,s,h,bg===ink?paper:ink,bg,g)}
function knob(d,p,key,lo,hi,name){
 const g=d.group(-4.55+9.1*(p[key]-lo)/(hi-lo),.46,2.16,{name:'Kéo để đổi '+name,id:key,plane:'xy',
 drop:x=>d.set(key,lo+(x+4.55)*(hi-lo)/9.1,true),click:()=>d.set(key,p[key]===hi?lo:p[key]+1,true)})
 d.box(0,.15,2.16,9.99,.26,.66,ink);d.box(0,.31,2.16,9.34,.04,.1,ice)
 for(let i=0;i<=hi-lo;i++)d.box(-4.55+9.1*i/(hi-lo),.31,2.36,.06,.06,.13,paper)
 d.cyl(0,0,0,.38,.23,gold,g);d.cyl(0,.13,0,.18,.08,paper,g);label(d,0,-.49,.68,name+' '+(key==='word'?patterns[p[key]]:p[key]),paper,g,.44)
}
function rods(d,p,a,active=[],done=[],ids=seq(a.length),notes=[]){
 a.forEach((v,i)=>{
 const dx=10.6/a.length,x=dx*(i-(a.length-1)/2),h=.32+v*.295
 function edit(j,u){
 const next=a.slice()
 if(i===j)next[i]=max(1,min(9,Math.round(u)))
 else [next[i],next[j]]=[next[j],next[i]]
 d.set('a',next.join(', '))
 }
 const g=d.group(x,h,-.6,{id:'rod'+ids[i],name:'Kéo cột để đổi số hoặc vị trí',plane:'xy',click:()=>edit(i,v%9+1),
 drop:(X,Y)=>edit(max(0,min(a.length-1,Math.round((X-x)/dx)+i)),(Y-.32)/.295)})
 const c=active.includes(i)?gold:done.includes(i)?mint:blue
 d.box(0,-h/2,0,dx*.77,h,1.21,c,g);d.box(0,0,0,dx*.78,.1,1.23,paper,g)
 label(d,0,.39,0,v,ink,g,.54);label(d,x,.18,.72,notes[i]??i,c)
 })
}
lab(271,'Đếm phép toán và Big O','Asymptotic analysis big omega theta nested loops',
 'Một vòng lặp lồng nhau tạo thành tam giác. Đếm chính xác số ô trước khi suy ra tốc độ tăng.',
 'Chọn phép toán đơn vị.|Đếm từng hàng i có i ô.|Cộng các hàng, so với n².',
 'C = 0|for i in 1..n:|  for j in 1..i: C += 1|return C',
 'C(n) = Σᵢ₌₁ⁿ i = n(n+1)/2\nn²/2 ≤ C(n) ≤ n² với n ≥ 1',
 ['Θ(n²) ở mọi đầu vào cùng n','Θ(1) ô nhớ phụ','Chỉ giữ i, j và bộ đếm trên mô hình RAM với từ máy đủ lớn. Mỗi ô ứng với một lần tăng, cả điều khiển vòng lặp cũng tốn Θ(n²).'],
 ['O(g) là cận trên tới một hệ số hằng khi n đủ lớn. Ω(g) là cận dưới tương ứng. Có cả hai thì viết Θ(g). Ký hiệu O tự nó không đồng nghĩa với trường hợp xấu nhất.',
 'Ghép hai bản sao tam giác ngược chiều thành hình chữ nhật n × (n+1). Từ đó suy ra công thức và hai hằng số 1/2, 1. Đây là số thao tác theo kích thước, không phải thời gian đo bằng giây.'],
 ['Đặt n = 5. Hai hàng đầu có 1 + 2 = 3 lần tăng.','Ba hàng cuối thêm 3 + 4 + 5 = 12. Tổng là 15 = 5×6/2.','Tăng n lên 10 cho 55 lần. Tỉ số 55/15 ≈ 3,67 và tiến tới 4 khi so C(2n) với C(n) ở n lớn.'],
 ['Với n = 8 có bao nhiêu lần tăng?',['16','36','64'],1,'Ghép hai tam giác được 8×9 ô nên một tam giác có 36 ô.'],
 [num('n','Kích thước',5,2,8)],({n})=>{
 let count=0
 const f=[],add=(l,m,i,j)=>f.push(frame(l,m,['n '+n,'C '+count,'n² '+n*n],{i,j,count,n}))
 add(0,'Ô xanh nhạt chưa được đếm. Hàng thứ i có i ô.',0,0)
 for(let i=1;i<=n;i++){
 add(1,'Mở hàng '+i+', đã đếm '+count+' ô ở các hàng trên.',i,0)
 for(let j=1;j<=i;j++){count++;add(2,'Hàng '+i+', ô '+j+'. C tăng từ '+(count-1)+' lên '+count+'.',i,j)}
 }
 add(3,n+' × '+(n+1)+' / 2 = '+count+' lần tăng.',n,n);return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo n. Chạm một ô để dừng đúng lần tăng bộ đếm.',51,.41)
 for(let i=1;i<=p.n;i++){
 const z=-2.56+(i-.5)*3.94/p.n
 for(let j=1;j<=i;j++){
 const n=i*(i-1)/2+j,on=n===s.count,h=on?.92:n<s.count?.49:.16
 const g=d.group((j-(p.n+1)/2)*8.46/p.n,0,z,{name:'Lần tăng '+n,click:()=>d.jump(n+i)})
 d.box(0,h/2,0,8/p.n,h,3.68/p.n,on?gold:n<s.count?mint:ice,g)
 if(on)label(d,0,h+.24,0,n,ink,g)
 }
 label(d,-4.86,.14,z,'i='+i,ink,null,.35)
 }
 knob(d,p,'n',2,8,'n')
})
lab(272,'Cây truy hồi và định lý Master','recurrence recursion tree divide and conquer master theorem',
 'Giữ cùng công việc tuyến tính tại mỗi nút, đổi số nhánh để thấy tầng nào quyết định tổng chi phí.',
 'Chia kích thước cho hai.|Tính tổng chi phí từng tầng.|Cộng cả lá và so với n.',
 'T(1) = 1|Nᵢ = aⁱ, mᵢ = n/2ⁱ|Wᵢ = Nᵢ × mᵢ|return sum(W)',
 'T(n) = aT(n/2) + n     T(1)=1\nWᵢ = n(a/2)ⁱ     T(n) = Σ Wᵢ với i từ 0 đến log₂ n',
 ['a = 1 cho Θ(n), a = 2 cho Θ(n log n), a = 3 cho Θ(n^log₂3)','Θ(log n) ngăn xếp khi xử lý tuần tự, mỗi lời gọi dùng Θ(1) ô cục bộ','Ở đây n là lũy thừa của hai. Tổng hình học giảm, không đổi hoặc tăng tùy a/2. Bộ nhớ phụ để trộn mảng nếu có phải tính thêm.'],
 ['Với T(n) = aT(n/b) + f(n), định lý Master so f(n) với n^log_b(a). Khi f khác một lũy thừa đa thức về bậc, chi phí thường do lá hoặc gốc chi phối. Trường hợp f lớn hơn còn cần điều kiện đều đặn a f(n/b) ≤ c f(n) với c < 1.',
 'Trong mô hình f(n)=n, b=2, một nút kích thước m trả m đơn vị ngoài các lời gọi con. Độ sâu d cho n = 2ᵈ. Cây vẽ toàn bộ lời gọi, có thể duyệt lần lượt để tiết kiệm ngăn xếp.'],
 ['Chọn a = 2, d = 3, n = 8. Tầng 0 tốn 8.','Tầng 1 tốn 2×4 = 8, tầng 2 tốn 4×2 = 8. Có 8 lá tốn 1 mỗi lá.','Tổng là 32 = 8(log₂8 + 1). Đổi a thành 1 thì chỉ còn 8+4+2+1 = 15.'],
 ['a = 3, n = 8. Chi phí tầng 2?',['9','18','27'],1,'Có 3² nút kích thước 2 nên tốn 18.'],
 [num('a','Số nhánh',2,1,3),num('depth','Độ sâu',3,1,3)],({a,depth})=>{
 const f=[],n=2**depth
 let total=0
 const add=(l,m,i)=>f.push(frame(l,m,['n '+n,'Tầng '+i,'Tổng '+total],{total,i}))
 add(0,'Chia đến khi mỗi nút lá có kích thước 1.',0)
 for(let i=0;i<=depth;i++){
 const N=a**i,w=n/2**i
 add(1,'Tầng '+i+' có '+N+' nút, mỗi nút cỡ '+w+'.',i)
 total+=N*w;add(2,'Cộng '+N+' × '+w+' = '+N*w+' đơn vị.',i)
 }
 add(3,'Tổng chi phí là '+total+'. '+['','Tầng đầu lớn nhất.','Các tầng bằng nhau.','Tầng lá lớn nhất.'][a],depth);return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo a để đổi số nhánh. Chạm nút để xem chi phí tầng.',13,1.93,0)
 const pt=(i,j)=>[((j+.5)/p.a**i-.5)*9.5,3.89-i*1.04,-1.8+i*.78]
 for(let i=0;i<=p.depth;i++){
 for(let j=0;j<p.a**i;j++){
 const point=pt(i,j),c=i===s.i?gold:i<s.i?mint:ice
 if(i)d.line(pt(i-1,floor(j/p.a)),point,.036,c)
 const g=d.group(...point,{name:'Tầng '+i,click:()=>d.jump(2*i+2)})
 d.ball(0,0,0,min(.4,3.9/p.a**i),c,g)
 }
 label(d,-5.34,pt(i,0)[1],pt(i,0)[2],2**(p.depth-i),ink,null,.41)
 }
 knob(d,p,'a',1,3,'a')
})
const ordered=[1,2,4,4,4,6,8]
function lineModel(d,p,k,{state:s}){
 board(d,'Chạm ô để đặt mục tiêu. Kéo nút dưới để đổi giá trị.',22,1.4)
 const a=s.a,dx=10.7/a.length
 a.forEach((v,i)=>{
 const x=(i-(a.length-1)/2)*dx,h=s.hot.includes(i)?1.73:s.live.includes(i)?1.03:.27
 const g=d.group(x,h,-.58,{id:'box'+i,name:'Chọn '+s.select[i],click:()=>d.set(s.key,s.select[i])})
 d.box(0,-h/2,0,.92*dx,h,1.63,s.hot.includes(i)?gold:s.live.includes(i)?mint:ice,g)
 label(d,0,.33,0,v,ink,g);label(d,x,.24,.71,i,ink,null,.4)
 if(s.labels[i])label(d,x,2.97,-1,s.labels[i],gold)
 })
 if(s.extra)label(d,0,3.88,-1,s.extra,paper)
 knob(d,p,s.key,s.lo,s.hi,s.key)
}
lab(273,'Biên trái và biên phải','lower bound upper bound binary search',
 'Tìm cả đoạn chứa một giá trị lặp bằng hai lần tìm kiếm nhị phân trên khoảng nửa mở.',
 'Tìm phần tử đầu tiên ≥ x.|Tìm phần tử đầu tiên > x.|Lấy hiệu hai vị trí biên.',
 'L = 0, R = n|while L < R: m = (L+R)//2|  if đi_qua(a[m]): L = m+1|  else: R = m|return L',
 'lo = min{i ∣ a[i] ≥ x}     hi = min{i ∣ a[i] > x}\nKhông có vị trí phù hợp thì lấy n. Số bản sao = hi − lo.',
 ['Θ(log(n+1)) khi n ≥ 1, cả khi nhiều khóa trùng','Θ(1) cho hai lần lặp','Mỗi lần xét giữa loại ít nhất một nửa đoạn ứng viên làm tròn xuống. Hai lượt có cùng bậc tăng. Cần dãy đã sắp và truy cập ngẫu nhiên.'],
 ['Trong tìm biên trái, bên trái L đều nhỏ hơn x, từ R trở đi đều lớn hơn hoặc bằng x. Khi gặp x vẫn phải thu R về m. Tìm biên phải chỉ đổi điều kiện đi qua thành ≤ x.',
 'Khi L = R, đoạn ứng viên rỗng và L là điểm chèn. Quy ước khoảng [lo,hi) bao gồm lo và loại hi, cho kết quả 0 nếu không có khóa.'],
 ['Với [1,2,4,4,4,6,8], x = 4. Tìm biên trái xét các chỉ số 3,1,2 rồi dừng tại 2.','Biên phải xét 3,5,4 rồi dừng tại 5.','Các vị trí 2,3,4 chứa 4. Tổng cộng 5−2 = 3 bản sao.'],
 ['Dãy mẫu có mấy số 5?',['0','1','2'],0,'Hai biên đều là 5, hiệu bằng 0.'],
 [num('x','Tìm',4,1,9)],({x})=>{
 const a=ordered,bounds=[],f=[]
 let l,r
 function add(line,msg,m){
 const names={};if(m!=null)names[m]='m'
 f.push(frame(line,msg,['L '+l,'R '+r,'Số lần '+(bounds.length===2?bounds[1]-bounds[0]:'?')],
 {a,bounds:bounds.slice(),labels:names,hot:m==null?[]:[m],live:seq(a.length).filter(i=>bounds.length===2?i>=bounds[0]&&i<bounds[1]:i>=l&&i<r),key:'x',lo:1,hi:9,select:a,extra:bounds.length===2?'['+bounds.join(', ')+')':bounds.length?'Biên phải · bỏ ≤ x':'Biên trái · bỏ < x'}))}
 for(let u of [false,true]){
 l=0;r=a.length;add(0,'Tìm biên '+(u?'phải':'trái')+' trên [0,7).')
 while(l<r){
 const m=(l+r)>>1
 add(1,'Xét giữa tại '+m+', giá trị '+a[m]+'.',m)
 if(u?a[m]<=x:a[m]<x){l=m+1;add(2,'Đã qua phần tử này. L = '+l+'.',m)}
 else{r=m;add(3,'Giữ m làm biên khả dĩ. R = '+r+'.',m)}
 }
 bounds.push(l);add(4,'Biên '+(u?'phải':'trái')+' là '+l+'.'+(u?' Có '+(l-bounds[0])+' bản sao.':''))
 }
 return f
},lineModel)
lab(274,'Hai con trỏ tìm tổng','two pointers pair sum sorted array',
 'Tìm hai vị trí khác nhau có tổng bằng x trong một dãy đã sắp.',
 'Đặt hai con trỏ ở hai đầu.|Tổng nhỏ thì tăng trái, lớn thì giảm phải.|Dừng khi bằng x hoặc gặp nhau.',
 'L = 0, R = n−1|while L < R: s = a[L] + a[R]|  if s == x: return (L,R)|  if s < x: L += 1|  else: R −= 1|return ∅',
 's < x ⇒ a[L] + a[j] < x với mọi j ≤ R\ns > x ⇒ a[i] + a[R] > x với mọi i ≥ L',
 ['Tốt nhất Θ(1), xấu nhất Θ(n)','Θ(1) bộ nhớ phụ','Sau mỗi lần không khớp, R−L giảm một. Tối đa n−1 tổng được xét. Với dãy chưa sắp, cần cộng chi phí sắp xếp và lưu chỉ số gốc nếu cần.'],
 ['Ở mỗi bước, mọi cặp còn có thể đạt mục tiêu đều nằm giữa hai con trỏ. Nếu số nhỏ nhất cộng số lớn nhất vẫn thiếu thì không đối tác nào trong đoạn có thể ghép với số nhỏ nhất. Trường hợp thừa đối xứng.',
 'Điều kiện L < R ngăn dùng lại một vị trí. Các phần tử bằng nhau ở hai vị trí khác nhau vẫn được phép.'],
 ['Dãy [1,2,4,5,7,9], x = 11. Tổng hai đầu 1+9 = 10 nên bỏ 1.','Tại L = 1 và R = 5, tổng 2 + 9 = 11.','Trả cặp (1,5) sau 2 phép thử. Vét cạn có tới 6×5/2 = 15 cặp.'],
 ['Tổng hai đầu quá lớn, dịch bên nào?',['Trái','Phải','Cả hai'],1,'Giữ đầu phải với số khác ở bên trái chỉ có thể làm tổng tăng hoặc bằng.'],
 [num('x','Tổng',11,2,18)],({x})=>{
 const a=[1,2,4,5,7,9],f=[]
 let l=0,r=5,tests=0
 const add=(line,msg)=>f.push(frame(line,msg,['L '+l,'R '+r,'Đã thử '+tests],{a,l,r,tests,found:line===2,labels:{[l]:'L',[r]:l===r?'L=R':'R'},hot:[l,r],live:seq(6).filter(i=>i>=l&&i<=r),key:'x',lo:2,hi:18,select:a.map(v=>v+1),extra:l<r?a[l]+' + '+a[r]+' = '+(a[l]+a[r]):'Hết cặp'}))
 add(0,'Hai con trỏ phải ở hai vị trí khác nhau. Chạm một ô để đặt x bằng giá trị ô cộng 1.')
 while(l<r){
 const s=a[l]+a[r];tests++;add(1,'Tổng hiện tại là '+s+', mục tiêu '+x+'.')
 if(s===x){add(2,'Tìm được cặp chỉ số ('+l+', '+r+').');return f}
 if(s<x){l++;add(3,'Tổng quá nhỏ. Dịch L sang phải.')}
 else{r--;add(4,'Tổng quá lớn. Dịch R sang trái.')}
 }
 add(5,'Không có cặp hợp lệ.');return f
},lineModel)
const row=[4,1,3,2,6,1,5]
lab(275,'Cửa sổ trượt','sliding window fixed length maximum sum',
 'Tìm tổng lớn nhất của k số liên tiếp. Chỉ cập nhật hai đầu khi cửa sổ dịch chuyển.',
 'Cộng k số đầu.|Trừ số rời đi, cộng số mới.|Lưu tổng lớn nhất đã thấy.',
 's = sum(a[0:k]), best = s|for i in range(k,n):|  s = s − a[i−k] + a[i]|  best = max(best,s)|return best',
 'Sᵢ₊₁ = Sᵢ − a[i] + a[i+k]     1 ≤ k ≤ n',
 ['Θ(n) với mọi 1 ≤ k ≤ n','Θ(1) khi đọc từ mảng','Tốn k lần đọc ban đầu và n−k lần dịch. Tính lại từ đầu tốn Θ(k(n−k+1)). Nếu đọc luồng một chiều cần hàng đợi Θ(k) để biết số rời cửa sổ.'],
 ['Hai cửa sổ liên tiếp giữ nguyên k−1 phần tử, chỉ có một số ra và một số vào. Sau khi cập nhật, best là tổng lớn nhất trong mọi cửa sổ đã qua.',
 'Kích thước cố định cho phép dùng cả số âm, miễn là khởi tạo bằng tổng thực của k số đầu. Đây là điều kiện khác với cách co cửa sổ theo ngưỡng tổng.'],
 ['Với [4,1,3,2,6,1,5] và k = 3, S₀ = 4+1+3 = 8.','S₁ = 8−4+2 = 6. S₂ = 6−1+6 = 11.','S₃ = 11−3+1 = 9. S₄ = 9−2+5 = 12 là đáp án.'],
 ['Dịch cửa sổ một ô cần thay bao nhiêu số khi k > 1?',['Hai đầu','Tất cả','Không số nào'],0,'Một số rời đi, một số đi vào.'],
 [num('k','Độ dài',3,1,7)],({k})=>{
 const a=row,f=[]
 let sum=a.slice(0,k).reduce((s,x)=>s+x),best=sum
 function add(l,m,i){f.push(frame(l,m,['Đầu '+i,'Tổng '+sum,'Kỷ lục '+best],{a,best,sum,hot:[i,i+k-1],live:seq(k).map(j=>i+j),key:'k',lo:1,hi:7,select:seq(7).map(x=>x+1),labels:{},extra:'Cửa sổ ['+i+', '+(i+k)+')'}))}
 add(0,'Tổng '+k+' ô đầu là '+sum+'. Chạm ô i để chọn k = i+1.',0)
 for(let i=k;i<a.length;i++){
 const old=sum;add(1,'Bỏ '+a[i-k]+', thêm '+a[i]+'.',i-k)
 sum+=a[i]-a[i-k];add(2,old+' − '+a[i-k]+' + '+a[i]+' = '+sum+'.',i-k+1)
 best=max(best,sum);add(3,'Tổng lớn nhất tính tới đây là '+best+'.',i-k+1)
 }
 add(4,'Có '+(a.length-k+1)+' cửa sổ. Giá trị lớn nhất là '+best+'.',a.length-k);return f
},lineModel)
lab(276,'Tổng tiền tố','prefix sums cumulative range query',
 'Lập bảng tích lũy một lần để trả lời nhanh nhiều câu hỏi về tổng đoạn.',
 'Đặt P[0] = 0.|Cộng dồn từng phần tử.|Trừ hai mốc bao quanh đoạn.',
 'P[0] = 0|for i in range(n):|  P[i+1] = P[i] + a[i]|return P[R] − P[L]',
 'P[t] = Σᵢ₌₀ᵗ⁻¹ a[i]     tổng [L,R) = P[R] − P[L]',
 ['Dựng Θ(n), mỗi truy vấn Θ(1), tổng Θ(n+q) cho q truy vấn','Θ(n) cho bảng P','Giá trị a[i] đóng góp vào mọi P[t] với t > i. Nếu cần thay đổi nhiều giá trị, cập nhật bảng tĩnh có thể tốn Θ(n) mỗi lần.'],
 ['P[t] chứa tổng đúng t phần tử đầu. Hai tổng P[R] và P[L] chia sẻ đoạn [0,L), nên phép trừ khử toàn bộ phần trước L. Dùng khoảng nửa mở tránh trường hợp đặc biệt khi L = 0.',
 'Hai nút L và R có thể đặt theo thứ tự bất kỳ. Mô hình lấy mốc nhỏ hơn làm đầu, cho phép hai mốc trùng nhau.'],
 ['Với [4,1,3,2,6,1,5], cần tổng [2,5). P[2] = 4+1 = 5.','P[5] = 4+1+3+2+6 = 16.','Lấy 16−5 = 11. Kiểm tra trực tiếp 3+2+6 cũng bằng 11.'],
 ['Tổng [4,4) bằng bao nhiêu?',['4','6','0'],2,'Hai mốc trùng nhau nên P[4] − P[4] = 0.'],
 [num('l','Mốc A',2,0,7),num('r','Mốc B',5,0,7)],p=>{
 const l=min(p.l,p.r),r=max(p.l,p.r),P=[0],f=[]
 function add(line,msg,i){f.push(frame(line,msg,['L '+l,'R '+r,'Tổng '+(line===3?P[r]-P[l]:'?')],{l,r,P:P.slice(),i,answer:line===3?P[r]-P[l]:null}))}
 add(0,'P[0] ứng với tổng rỗng. Hai mốc đang chọn là '+l+' và '+r+'.',0)
 row.forEach((x,i)=>{P.push(P[i]+x);add(2,'P['+(i+1)+'] = '+P[i]+' + '+x+' = '+P[i+1]+'.',i+1)})
 add(3,'Tổng ['+l+', '+r+') = '+P[r]+' − '+P[l]+' = '+(P[r]-P[l])+'.',-1);return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo mốc A hoặc B. Chạm một cột để xem bước cộng dồn.',19,1.48)
 const x=i=>1.405*(i-3.5)
 for(let i of seq(8)){
 const h=.14+(s.P[i]||0)*.117,g=d.group(x(i),0,-1.26,{name:'Tính P['+i+']',click:()=>d.jump(i)})
 d.box(0,h/2,0,1.1,h,1.13,s.i===i?gold:[s.l,s.r].includes(i)?mint:blue,g)
 label(d,0,h+.4,0,s.P[i]??'?',ink,g)
 if(i<7)label(d,x(i)+.7,.25,.32,row[i],i>=s.l&&i<s.r?gold:ice)
 }
 for(const [j,key] of ['l','r'].entries()){
 const v=p[key],z=1.38+j*1.02,g=d.group(x(v),.33,z,{id:key,name:'Mốc '+(j?'B':'A'),plane:'xy',drop:X=>d.set(key,X/1.405+3.5,true),click:()=>d.set(key,(v+1)%8,true)})
 d.box(0,.14,z,10.8,.17,.24,ink);d.box(0,0,0,1.16,.36,.63,j?red:mint,g)
 label(d,0,.24,.15,(j?'B':'A')+v,paper,g,.41)
 }
})
lab(277,'Chọn phần tử thứ k','Quickselect order statistics partition',
 'Tìm khóa nhỏ thứ k mà chỉ xử lý phía chứa thứ hạng cần tìm sau mỗi phân hoạch.',
 'Đặt chốt cuối vào vị trí đúng.|So vị trí chốt với k−1.|Thu hẹp về một phía.',
 'l = 0, r = n−1|v = a[r], b = l, duyệt j từ l tới r−1|  nếu a[j] < v: đổi với b, tăng b|đổi a[b], a[r]|if b == k−1: return a[b]|giữ phía chứa k−1',
 'T(n) = T(m) + Θ(n), m là độ dài phía giữ lại\nChỉ số đích theo thứ tự tăng là k−1.',
 ['Tốt Θ(n), kỳ vọng Θ(n) với hoán vị đều của khóa phân biệt, xấu Θ(n²)','Θ(1) với bản lặp tại chỗ','Mỗi phân hoạch tốn tuyến tính. Chốt chia cân bằng cho tổng n+n/2+… dưới 2n. Với chốt ngẫu nhiên, xác suất nằm ở nửa giữa xấp xỉ 1/2 nên số lượt chờ để co còn 3/4 là hằng theo kỳ vọng. Chốt cuối cố định có thể chỉ loại một phần tử.'],
 ['Sau phân hoạch Lomuto, bên trái b nhỏ hơn chốt, bên phải lớn hơn hoặc bằng. Chốt đứng đúng thứ hạng của một bản sao. Quickselect chỉ giữ miền có thể chứa lời giải, khác với việc phải sắp cả hai bên.',
 'Chỉ số bắt đầu từ 0, thứ hạng k bắt đầu từ 1. Ví dụ giữ quy tắc chọn chốt cuối để có thể dựng lại trường hợp xấu.'],
 ['Dãy [5,1,4,2,8], k = 3. Chốt 8 đứng ở chỉ số 4, bỏ phía cuối.','Chốt 2 chia đoạn còn lại thành [1], 2, [4,5]. Chỉ số 1 nhỏ hơn 2.','Chốt 5 ở chỉ số 3. Đoạn còn lại chỉ có 4 tại chỉ số 2 nên trả 4.'],
 ['Sau phân hoạch chốt ở chỉ số 2, muốn k = 2 thì tìm ở đâu?',['Bên trái','Ngay chốt','Bên phải'],0,'Đích có chỉ số 1, nhỏ hơn 2.'],
 [arr,num('k','Hạng',3,1,5)],p=>{
 const a=parse(p.a),ids=seq(5),f=[]
 let l=0,r=4,b=0,c=0
 function swap(i,j){[a[i],a[j]]=[a[j],a[i]];[ids[i],ids[j]]=[ids[j],ids[i]]}
 function add(line,msg,j){f.push(frame(line,msg,['Hạng '+p.k,'So sánh '+c,'Đích '+(line===4?a[b]:'?')],{l,r,b,j,a:a.slice(),ids:ids.slice(),result:line===4?a[b]:null}))}
 add(0,'Tìm thứ hạng '+p.k+', tức chỉ số '+(p.k-1)+'.',r)
 while(l<=r){
 b=l;const v=a[r];add(1,'Chọn '+v+' làm chốt cho đoạn '+l+'…'+r+'.',r)
 for(let j=l;j<r;j++){
 const x=a[j];c++;if(x<v)swap(b++,j)
 add(2,x+(x<v?' < ':' ≥ ')+v+'. Biên miền nhỏ hơn là '+b+'.',j)
 }
 swap(b,r);add(3,'Chốt '+v+' ở chỉ số '+b+'.',b)
 if(b===p.k-1){add(4,'Phần tử nhỏ thứ '+p.k+' là '+v+'.',b);return f}
 if(b<p.k-1)l=b+1;else r=b-1
 add(5,'Chỉ giữ đoạn '+l+'…'+r+'.',-1)
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo cột đổi số hoặc vị trí. Kéo nút chọn hạng k.',22,1.53)
 rods(d,p,s.a,[s.j],seq(5).filter(i=>i>=s.l&&i<=s.r),s.ids)
 knob(d,p,'k',1,5,'k')
})
lab(278,'Đoạn con lớn nhất Kadane','maximum subarray sum dynamic programming',
 'Chọn một đoạn liên tiếp không rỗng có tổng lớn nhất, kể cả khi dãy toàn số âm.',
 'Theo dõi tổng tốt nhất kết thúc tại i.|Chọn nối tiếp hoặc bắt đầu lại.|Giữ kỷ lục trên mọi vị trí.',
 'end = best = a[0]|for i in range(1,n):|  end = max(a[i], end + a[i])|  best = max(best, end)|return best',
 'Eᵢ = max(aᵢ, Eᵢ₋₁ + aᵢ)     Bᵢ = max(Bᵢ₋₁, Eᵢ)',
 ['Θ(n) cho dãy n ≥ 1','Θ(1) khi chỉ lưu tổng và mốc','Mỗi vị trí mới chỉ cần một tổng và hai lần so sánh. Để trả đoạn, giữ thêm chỉ số đầu của đoạn hiện tại và hai biên đoạn kỷ lục.'],
 ['Mọi đoạn không rỗng kết thúc tại i hoặc chỉ chứa a[i], hoặc nối vào một đoạn kết thúc tại i−1. Trong nhóm thứ hai ta chỉ cần đoạn tốt nhất trước đó. Một tổng âm đứng trước chỉ làm đoạn mới tệ hơn.',
 'Khởi tạo bằng phần tử đầu để loại đoạn rỗng. Khi bằng điểm, mô hình ưu tiên đoạn đã tìm được.'],
 ['Dãy [−2,3,−1,4,−5]. E₀ = −2, E₁ = max(3,1) = 3.','E₂ = max(−1,2) = 2. E₃ = max(4,6) = 6.','E₄ = max(−5,1) = 1. Kỷ lục là 6 do đoạn [3,−1,4].'],
 ['Dãy [−4,−2,−5] có tổng lớn nhất nào?',['0','−2','−11'],1,'Phải chọn ít nhất một phần tử nên lấy −2.'],
 [num('x','Ô giữa',-1,-5,5),pick('mode','Hai bên','Đan dấu','Đều âm')],p=>{
 const a=p.mode?[-2,-3,p.x,-4,-5]:[-2,3,p.x,4,-5],f=[]
 let end=a[0],best=end,l=0,L=0,R=0
 const add=(i,line,msg)=>f.push(frame(line,msg,['i '+i,'Cuối '+end,'Kỷ lục '+best],{a,i,l,L,R,best}))
 add(0,0,'Dùng số đầu '+a[0]+' cho cả hai tổng.')
 for(let i=1;i<a.length;i++){
 const ext=end+a[i];if(end<0)l=i
 end=max(a[i],ext);add(i,2,'So '+a[i]+' với '+ext+'. Đoạn tốt nhất kết thúc tại đây có tổng '+end+'.')
 if(end>best){best=end;L=l;R=i}
 add(i,3,'Đoạn kỷ lục là ['+L+', '+R+'] gồm cả hai đầu.')
 }
 add(4,4,'Đạt '+best+' từ chỉ số '+L+' đến '+R+'.');return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo cột giữa lên xuống. Chạm cột để xem tổng tại đó.',14,1.87)
 d.box(0,1.91,0,10.84,.08,.24,ink)
 s.a.forEach((v,i)=>{
 const h=v*.29,g=d.group((i-2)*2.1,1.91+h,0,{name:'Ô '+i,id:'kad'+i,click:()=>d.jump(2*i),...(i===2?{plane:'xy',drop:(_,y)=>d.set('x',(y-1.91)/.29,true)}:{})})
 d.box(0,-h/2,0,1.32,max(.07,abs(h)),1.03,i===s.i?gold:v<0?red:mint,g)
 label(d,0,v<0?-.32:.32,0,v,ink,g)
 label(d,(i-2)*2.1,.1,2.07,i,i>=s.L&&i<=s.R?mint:ice)
 })
})
lab(279,'Đếm nghịch thế khi trộn','inversion count divide conquer merge sort',
 'Đếm các cặp lệch thứ tự bằng cách cộng gộp nhiều cặp mỗi khi chọn một phần tử ở nửa phải.',
 'Chia và đếm trong hai nửa.|Trộn, ưu tiên trái khi bằng.|Lấy bên phải thì cộng số còn bên trái.',
 'if n ≤ 1: return 0|chia đôi, đếm và sắp hai nửa|if L[i] ≤ R[j]: lấy L[i++]|else: lấy R[j++], C += len(L)−i|chép phần dư và trả về',
 'I(a) = |{(i,j) ∣ i < j và a[i] > a[j]}|\nI(a) = I(L) + I(R) + I(chéo)',
 ['Θ(n log n) cho mọi dãy n ≥ 2','Θ(n) mảng tạm và Θ(log n) ngăn xếp','Mỗi tầng gộp đọc và ghi Θ(n) khóa. Một phép cộng thay cho việc đếm riêng từng cặp chéo. Cận lớn nhất của I là n(n−1)/2.'],
 ['Sau khi hai nửa đã sắp, nếu R[j] < L[i] thì R[j] nhỏ hơn mọi khóa chưa lấy bên trái. Đếm cùng lúc tất cả các cặp đó. Mỗi cặp được đếm đúng ở lần trộn đầu tiên tách hai đầu của nó sang hai nửa khác nhau.',
 'Nếu hai đầu bằng nhau cần lấy trái trước để tránh đếm thừa. I cũng là số lần đổi chỗ của Bubble Sort khi chỉ đổi cặp nghịch thế liền kề.'],
 ['Chia [5,1,4,2,8] thành [5,1] và [4,2,8]. Mỗi nửa có 1 nghịch thế.','Trộn [1,5] và [2,4,8]. Lấy 1 rồi lấy 2 trước 5, cộng 1.','Lấy 4 trước 5 cộng thêm 1, còn 5 và 8 đúng thứ tự. Tổng I = 1+1+1+1 = 4.'],
 ['Dãy giảm nghiêm ngặt có 5 số. Có bao nhiêu nghịch thế?',['4','5','10'],2,'Mọi cặp đều là nghịch thế, có 5×4/2 cặp.'],
 [arr],p=>{
 const values=parse(p.a),ids=seq(5),f=[]
 let count=0
 function add(l,m,hot=[],pair=[]){f.push(frame(l,m,['Số cặp '+count,'Tối đa 10'],{a:ids.map(i=>values[i]),ids:ids.slice(),count,hot,pair}))}
 function rec(l,r){
 if(r-l<2)return
 const mid=(l+r)>>1;add(1,'Tách ['+l+', '+r+') tại '+mid+'.',[l,mid])
 rec(l,mid);rec(mid,r)
 let i=l,j=mid
 const t=[]
 while(i<mid&&j<r){
 const pair=[i,j]
 if(values[ids[i]]<=values[ids[j]]){add(2,'Ưu tiên '+values[ids[i]]+' bên trái. Không có cặp mới.',pair);t.push(ids[i++])}
 else{count+=mid-i;add(3,'Lấy '+values[ids[j]]+' bên phải trước '+(mid-i)+' số bên trái. Cộng '+(mid-i)+'.',seq(mid-i).map(u=>i+u),[j]);t.push(ids[j++])}
 }
 ids.splice(l,r-l,...t,...ids.slice(i,mid),...ids.slice(j,r))
 add(4,'Gộp xong ['+l+', '+r+'). Đã đếm '+count+' nghịch thế.')
 }
 add(0,'Giữ màu vàng cho các khóa trái đang xét, xanh ngọc cho khóa phải tạo nghịch thế.')
 rec(0,5);return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo cột để đổi vị trí hoặc độ lớn. Chạm cột để tăng một.',19,1.6)
 rods(d,p,s.a,s.hot,s.pair,s.ids)
 label(d,0,.16,2.47,'Nghịch thế · '+s.count,paper)
})
lab(280,'Đệ quy Tháp Hà Nội','Tower of Hanoi recursion',
 'Chuyển một chồng đĩa từ A sang C qua B, không đặt đĩa lớn lên đĩa nhỏ.',
 'Dời n−1 đĩa trên sang trụ phụ.|Chuyển đĩa lớn nhất sang đích.|Đưa n−1 đĩa còn lại lên trên.',
 'move(n, a, b, c):|  if n == 0: return|  move(n−1, a, c, b)|  chuyển đĩa n từ a sang c|  move(n−1, b, a, c)',
 'T(0)=0     T(n)=2T(n−1)+1 = 2ⁿ−1',
 ['Θ(2ⁿ) lần chuyển','Θ(n) khung gọi khi phát từng bước','Độ sâu lời gọi bằng số đĩa. Nếu lưu toàn bộ danh sách nước đi thì riêng đầu ra đã cần Θ(2ⁿ) bản ghi.'],
 ['Trước khi đưa đĩa lớn nhất sang trụ đích, mọi đĩa nhỏ phải ở trụ thứ ba. Sau đó chúng phải được đưa về đích. Hai việc này cần ít nhất hai lần giải bài toán n−1 đĩa. Cách đệ quy đạt đúng cận dưới với ba trụ.',
 'Lời gọi con hoán đổi vai trò các trụ. Đánh số đĩa từ 1 là nhỏ nhất. Chạm đĩa để tới lần chuyển đầu tiên của nó.'],
 ['T(1) = 1. T(2) = 2×1+1 = 3.','Với 3 đĩa, ba bước đầu chuyển 1 từ A sang C, 2 từ A sang B, rồi 1 từ C sang B.','Bước 4 chuyển đĩa 3 từ A sang C. Cần 3 bước nữa nên T(3) = 7.'],
 ['Thêm đĩa thứ tư cần tổng cộng bao nhiêu bước?',['8','14','15'],2,'Hai lần chuyển chồng 3 đĩa cộng một lần chuyển đĩa 4.'],
 [num('n','Số đĩa',3,1,5)],({n})=>{
 const at=Array(n).fill(0),f=[]
 const add=(line,msg,v)=>f.push(frame(line,msg,['Đã chuyển '+f.length,'Tối thiểu '+(2**n-1)],{at:at.slice(),v}))
 function move(i,a,b,c){
 if(!i)return
 move(i-1,a,c,b)
 at[i-1]=c;add(3,'Chuyển đĩa '+i+' từ '+'ABC'[a]+' sang '+'ABC'[c]+'.'+(i===n?' Đĩa lớn nhất đã đúng chỗ.':''),i)
 move(i-1,b,a,c)
 }
 add(0,'Bắt đầu với '+n+' đĩa ở trụ A. Đích là C.',0);move(n,0,1,2);return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo nút đổi số đĩa. Chạm đĩa để xem lần di chuyển đầu.',22,1.45)
 const x=j=>(j-1)*3.78
 for(let j of seq(3)){
 d.cyl(x(j),.19,-.56,1.71,.35,ink);d.cyl(x(j),1.83,-.56,.124,3.02,gold)
 d.ball(x(j),3.37,-.56,.21,gold);label(d,x(j),3.87,-.56,'ABC'[j])
 }
 const h=[0,0,0]
 for(let i=p.n-1;i>=0;i--){
 const j=s.at[i],g=d.group(x(j),.61+.49*h[j]++,-.56,{id:'disk'+i,name:'Đĩa '+(i+1),click:()=>d.jump(2**i)})
 d.cyl(0,0,0,.59+.245*i,.45,[red,mint,violet,ice,blue][i],g)
 label(d,0,.02,.64+.245*i,i+1,s.v===i+1?gold:ink,g,.4)
 }
 knob(d,p,'n',1,5,'n')
})
// Both binary decision trees use the same coordinates. Nodes record real visits.
function decisionScene(d,p,k,{state:s}){
 board(d,'Chạm nút để xem quyết định. Kéo nút dưới để đổi giới hạn.',14,1.84,0)
 label(d,-3.57,3.88,-1.91,'← Chọn',mint)
 label(d,3.57,3.88,-1.91,'Bỏ →',ice)
 const pt=path=>{const i=path.length;return [10.6*((parseInt(path||'0',2)+.5)/2**i-.5),3.89-i*.865,-1.91+i*.66]}
 for(const node of s.nodes){
 const {path,mark,value,t}=node,V=pt(path),c=t===k?gold:mark==='cut'?red:mark==='best'?mint:ice
 const g=d.group(...V,{name:(path||'Gốc')+' · '+value,click:()=>d.jump(t)})
 if(path)d.line(pt(path.slice(0,-1)),V,.035,c)
 d.ball(0,0,0,path.length===4?.21:.29,c,g);label(d,0,0,.23,value,c,g,path.length===4?.36:.47)
 }
 knob(d,p,s.key,s.low,s.high,s.key==='b'?'Túi':'Đích')
}
function treeLog(key,low,high){
 const nodes=[],f=[]
 const visit=(path,value,mark,line,msg,stats,extra)=>{
 nodes.push({path,value,mark,t:f.length})
 f.push(frame(line,msg,stats,{nodes:nodes.slice(),path,key,low,high,...extra}))
 }
 return {visit,f}
}
lab(281,'Quay lui tìm tổng tập con','subset sum backtracking pruning',
 'Chọn một số phần tử của [2,3,4,6] để đạt tổng S. Dừng sớm khi tổng còn lại không đủ.',
 'Mỗi mức chọn hoặc bỏ một số.|Cắt nếu vượt S hoặc không thể đủ.|Dừng tại nghiệm đầu tiên.',
 'solve(i,s):|  if s == S: return true|  if s > S or s + còn < S: return false|  thử chọn a[i]|  nếu chưa đạt thì thử bỏ a[i]',
 's ≤ S ≤ s + Rᵢ là điều kiện cần\nRᵢ = Σⱼ≥ᵢ a[j] với các a[j] dương',
 ['Xấu nhất O(2ⁿ), có thể dừng sau một nhánh','Θ(n) cho ngăn xếp và tổng hậu tố','Mỗi nút sinh tối đa hai con, chiều sâu n. Giữ tổng còn lại bằng phép trừ, kiểm tra cận trong Θ(1). Cây đầy đủ có 2ⁿ⁺¹−1 nút.'],
 ['Nhánh trái chọn, nhánh phải bỏ. Nút ghi tổng đang có. Nút đỏ bị cắt vì không thể chứa nghiệm. Nút vàng chỉ lượt thăm hiện tại. Hai nhánh phủ hết mọi tập con vì mỗi phần tử được dùng tối đa một lần.',
 'Điều kiện cắt dựa trên các số dương. Nếu có số âm, s vượt S vẫn có thể được giảm bằng một phần tử tiếp theo.'],
 ['S = 9. Chọn 2 cho s = 2, còn 3+4+6 = 13. Khoảng [2,15] vẫn chứa 9.','Chọn 3, s = 5 và còn 10, nên tiếp tục.','Chọn 4 được 5+4 = 9. Trả [2,3,4] mà không cần quyết định thêm về 6.'],
 ['S = 10, s = 3, còn 6. Nên làm gì?',['Cắt','Chọn tiếp','Đã đạt'],0,'Tổng lớn nhất chỉ là 3 + 6 = 9.'],
 [num('S','Đích',9,1,16)],({S})=>{
 const a=[2,3,4,6],{visit,f}=treeLog('S',1,16)
 function rec(path,s,r){
 const i=path.length,ok=s===S,cut=s>S||s+r<S
 const selected=a.filter((v,j)=>path[j]==='0')
 const m=i?(path.at(-1)==='0'?'Chọn ':'Bỏ ')+a[i-1]+'. ':'Xét [2,3,4,6]. '
 visit(path,s,ok?'best':cut?'cut':'',ok?1:cut?2:i?path.at(-1)==='0'?3:4:0,m+(ok?'Đạt '+selected.join(' + ')+' = '+S+'.':'Khoảng ['+s+', '+(s+r)+'] '+(cut?'không chứa '+S+', cắt.':'còn khả thi.')),['Tổng '+s,'Còn '+r,'Nút '+(f.length+1)],{selected,ok})
 if(ok||cut)return ok
 return rec(path+'0',s+a[i],r-a[i])||rec(path+'1',s,r-a[i])
 }
 if(!rec('',0,15))f.at(-1).msg+=' Hết nhánh, không có nghiệm.'
 return f
},decisionScene)
lab(282,'Nhánh cận cho ba lô','branch and bound knapsack fractional relaxation',
 'Lấy nghiệm ba lô phân số làm cận trên cho bài 0/1. Đo số nút được bỏ qua khi đã có phương án tốt.',
 'Xếp món theo giá trị trên cân nặng.|Lấp phần trống bằng phân số để lấy cận.|Cắt nếu cận không hơn kỷ lục.',
 'sort theo giá trị / cân nặng giảm|if w > b: bỏ nhánh|best = max(best, v)|UB = v + phần_phân_số(b−w)|if UB ≤ best: cắt|thử lấy rồi thử bỏ',
 'UB = v + Σⱼ xⱼvⱼ với 0 ≤ xⱼ ≤ 1 và Σⱼ xⱼwⱼ ≤ b−w\nGiữ nhánh khi UB > best.',
 ['Xấu nhất O(n·2ⁿ) với cách quét lại cận tại mỗi nút','O(n) cho DFS, danh sách đã sắp và phương án tốt nhất','Sắp đầu vào tốn O(n log n). Quét cận mất O(n) mỗi nút. Mô hình duyệt sâu, cập nhật tổng khi đi xuống. Hàng đợi ưu tiên toàn cục có thể cần bộ nhớ lớn hơn.'],
 ['Bốn món A,B,C,D có (cân, điểm) lần lượt (2,8), (3,9), (4,8), (5,5). Đi trái là lấy, đi phải là bỏ. Số trong nút là điểm đã lấy, màu đỏ đánh dấu nhánh bị cắt.',
 'Mọi nghiệm nguyên đều khả thi trong bài cho phép chia nhỏ. Lấy theo tỉ số giảm dần cho cận trên vì có thể đổi chỗ phần khối lượng có tỉ số thấp với phần chưa lấy có tỉ số cao. Kỷ lục chỉ cập nhật từ phương án nguyên hợp lệ.'],
 ['Túi 6. Cận gốc là 8+9+¼×8 = 19.','Lấy A và B cho 17 điểm, nặng 5. Không thêm được C hoặc D.','Bỏ B sau khi lấy A cho cận 8+8 = 16. Bỏ A cho cận 9+¾×8 = 15. Cả hai không vượt 17, nên 17 tối ưu.'],
 ['Kỷ lục 17 và cận 16, phải làm gì?',['Duyệt cả hai con','Cắt nhánh','Chọn theo cận'],1,'Ngay cả nghiệm được chia nhỏ cũng không đủ tốt.'],
 [num('b','Sức chứa',6,2,12)],({b})=>{
 const a=[[2,8],[3,9],[4,8],[5,5]],{visit,f}=treeLog('b',2,12)
 let best=0,solution='∅',cuts=0
 function rec(path,w,v){
 const i=path.length,better=w<=b&&v>best
 if(better){best=v;solution=seq(i).filter(j=>path[j]==='0').map(j=>'ABCD'[j]).join('')}
 let cap=b-w,ub=v
 for(let j=i;j<a.length&&cap>0;j++){const [weight,gain]=a[j];ub+=gain*min(1,cap/weight);cap-=weight}
 const cut=w>b||ub<=best
 if(cut&&i<4)cuts++
 const m=i?(path.at(-1)==='0'?'Lấy ':'Bỏ ')+'ABCD'[i-1]+'. ':'A(2,8), B(3,9), C(4,8), D(5,5). '
 visit(path,v,better?'best':cut?'cut':'',w>b?1:better?2:cut?4:3,m+(w>b?'Quá tải, loại.':'Cận '+ub+(cut?' ≤ '+best+', dừng nhánh.':' > '+best+', xét tiếp.')),['Cân '+w,'Tốt nhất '+best,'Cắt '+cuts],{best,solution})
 if(!cut&&i<a.length){rec(path+'0',w+a[i][0],v+a[i][1]);rec(path+'1',w,v)}
 }
 rec('',0,0);f.at(-1).msg+=' Tối ưu '+solution+' được '+best+' điểm.';return f
},decisionScene)
lab(283,'Sinh hoán vị bằng quay lui','permutations derangements backtracking',
 'Sắp thẻ vào các vị trí. Bật điều kiện cấm đứng đúng chỗ để sinh các hoán vị không điểm cố định.',
 'Thử từng thẻ chưa dùng.|Bỏ ứng viên sai điều kiện.|Ghi một nghiệm rồi hoàn tác.',
 'gen(i):|  if i == n: xuất dãy, return|  for x chưa dùng:|    nếu cấm và x == i: bỏ qua|    chọn x, gen(i+1), bỏ chọn x',
 'P(n) = n!     D₀=1, D₁=0\nDₙ=(n−1)(Dₙ₋₁+Dₙ₋₂) khi n ≥ 2',
 ['Θ(n·n!) khi xuất mọi hoán vị độ dài n, O(n·n!) nếu lọc','Θ(n) khi xử lý từng nghiệm rồi bỏ','Có n! lá khi không lọc và mỗi lá xuất n ký hiệu. Số tiền tố không quá n! Σᵢ₌₀ⁿ 1/i! < e·n!. Mỗi nút thử tối đa n ký hiệu.'],
 ['Mỗi tiền tố gồm các thẻ khác nhau. Đánh dấu rồi hoàn tác đảm bảo hai nhánh con không thể sinh cùng một hoán vị. Nếu cấm thẻ x ở vị trí x, có thể loại ngay khi xây tiền tố.',
 'Để đếm Dₙ, chọn ảnh j của thẻ đầu theo n−1 cách. Nếu j trỏ lại thẻ đầu, xóa cặp này còn Dₙ₋₂. Nếu không, xóa thẻ đầu khỏi chu trình của nó còn Dₙ₋₁.'],
 ['Ba thẻ A,B,C không bị cấm có 3×2×1 = 6 cách.','Cấm vị trí cũ. A không thể đứng đầu. B đứng đầu chỉ cho BCA, C đứng đầu chỉ cho CAB.','D₃ = 2×(D₂+D₁) = 2×(1+0) = 2, đúng bằng hai dãy vừa sinh.'],
 ['Có mấy hoán vị 4 thẻ nếu không cấm gì?',['16','24','12'],1,'4! = 24.'],
 [num('n','Số thẻ',3,2,4),pick('ban','Vị trí cũ','Cấm','Cho phép')],({n,ban})=>{
 const a='ABCD'.slice(0,n),f=[]
 let count=0,last=''
 const add=(line,msg,path,x)=>f.push(frame(line,msg,['Sâu '+path.length,'Nghiệm '+count,'Gần nhất '+(last||'—')],{count,last,path,x}))
 function gen(path){
 if(path.length===n){count++;last=path;add(1,'Ghi nghiệm '+path+'. Quay lui để thử cách khác.',path);return}
 for(let x of a)if(!path.includes(x)){
 if(!ban&&x===a[path.length]){add(3,'Bỏ '+x+' vì trùng vị trí ban đầu.',path,x);continue}
 add(4,'Chọn '+x+' cho vị trí '+path.length+'.',path+x,x);gen(path+x)
 add(4,'Hoàn tác '+x+'.',path)
 }
 }
 add(0,'Các thẻ chưa dùng ở hàng trên. Điền lần lượt từ trái.', '')
 gen('');add(1,'Có '+count+' hoán vị thỏa điều kiện. Xem nghiệm cuối.',last);return f
},(d,p,k,{state:s})=>{
 board(d,'Chạm thẻ để bật hoặc tắt điều kiện cấm. Kéo n để đổi số thẻ.',23,1.6)
 for(let i of seq(p.n)){
 const x=j=>(j-(p.n-1)/2)*2.52,c='ABCD'[i],j=s.path.indexOf(c)
 const g=d.group(x(j<0?i:j),j<0?2.46:1.04,j<0?-1.47:.66,{id:c,name:'Đổi điều kiện vị trí',click:()=>d.set('ban',1-p.ban)})
 d.box(x(i),.11,.66,2.15,.2,1.45,ink)
 d.box(0,0,0,1.86,1.19,.6,s.x===c?gold:j<0?blue:mint,g)
 label(d,0,0,.34,c,ink,g,.67)
 label(d,x(i),3.55,-1.47,p.ban?'Ô '+i:'≠ '+c,paper)
 }
 knob(d,p,'n',2,4,'n')
})
const texts=['ABABAC','AAAAAA','ABCABA'],patterns=['ABAC','AAA','ABA','CAB']
const strParams=()=>[pick('text','Văn bản',...texts),pick('word','Mẫu',...patterns)]
function strings(p){
 const T=texts[p.text],P=patterns[p.word],f=[]
 let count=0,answer=-1
 const add=(line,msg,i,j,shift,info,extra={})=>f.push(frame(line,msg,['So khớp '+count,'Kết quả '+(answer===-1?'—':answer)],{T,P,i,j,shift,info,answer,count,...extra}))
 return {T,P,f,add,cmp:(i,j)=>{count++;return T[i]===P[j]},found:i=>{answer=i}}
}
function stringModel(d,p,k,{state:s}){
 board(d,'Kéo dãy mẫu để đổi mẫu. Chạm ký tự hàng trên để đổi văn bản.',18,1.64,0)
 const dx=1.67,x=i=>(i-2.5)*dx
 for(let i of seq(s.T.length)){
 const g=d.group(x(i),2.91,-1.23,{name:'Đổi văn bản',click:()=>d.set('text',(p.text+1)%texts.length)})
 d.box(0,0,0,1.45,1,.81,i===s.i?gold:i>=s.shift&&i<s.shift+s.j?mint:blue,g)
 label(d,0,0,.47,s.T[i],ink,g,.58);label(d,0,.89,0,i,paper,g,.39)
 }
 const start=x(min(s.shift,6-s.P.length)),g=d.group(start,1.34,.28,{name:'Đổi mẫu',id:'pattern',plane:'xy',click:()=>d.set('word',(p.word+1)%patterns.length),drop:u=>d.set('word',(p.word+(u>start?1:patterns.length-1))%patterns.length)})
 for(let j=0;j<s.P.length;j++){
 d.box(j*dx,0,0,1.45,1,.83,j===s.j?gold:j<s.j?mint:ice,g);label(d,j*dx,0,.48,s.P[j],ink,g,.53)
 }
 label(d,0,.28,2.06,s.info,ink)
}
lab(284,'Tìm mẫu trực tiếp','naive string matching brute force substring',
 'Trượt mẫu qua từng vị trí hợp lệ của văn bản. Đếm cả những ký tự phải so lại.',
 'Thử điểm đầu s từ trái sang phải.|So từng cặp đến khi sai.|Khớp đủ m ký tự thì trả s.',
 'for s in 0..n−m:|  j = 0|  while j < m và T[s+j] == P[j]: j++|  if j == m: return s|return −1',
 'Có n−m+1 điểm bắt đầu khi m ≤ n. C ≤ m(n−m+1).',
 ['Với 1 ≤ m ≤ n, tốt Θ(min(m,n−m+1)), xấu Θ(m(n−m+1))','Θ(1) chỉ số','Đếm so sánh ký tự khi tìm lần xuất hiện đầu tiên. Có thể khớp ngay sau m phép, hoặc sai ngay ở mọi điểm. Văn bản toàn A và mẫu kết thúc bằng B sau m−1 chữ A đạt cận xấu.'],
 ['Chỉ dịch mẫu một vị trí khi gặp ký tự khác, do đó không bỏ qua bất kỳ điểm bắt đầu nào. n là độ dài văn bản, m là độ dài mẫu. Ví dụ dùng bảng chữ cái nhỏ để dễ đếm số phép so khớp.',
 'Khi văn bản chứa nhiều đoạn lặp, phép thử mới có thể so lại các cặp đã biết gián tiếp. KMP tận dụng cấu trúc của mẫu để giảm phần việc này.'],
 ['T = ABABAC, P = ABAC. Tại s = 0, ba chữ ABA khớp rồi B khác C, tốn 4 phép.','Tại s = 1, B khác A ngay. Tổng đã là 5 phép.','Tại s = 2, khớp cả ABAC. Trả chỉ số 2 sau 9 phép.'],
 ['Văn bản dài 6, mẫu dài 4 có mấy vị trí thử?',['2','3','4'],1,'Từ chỉ số 0 tới 2, tính cả hai đầu.'],
 strParams(),p=>{
 const {T,P,f,add,cmp,found}=strings(p)
 for(let s=0;s<=T.length-P.length;s++){
 add(0,'Thử khớp mẫu ở vị trí '+s+'.',s,0,s,'Dịch '+s)
 let j=0
 for(;j<P.length;j++){
 const ok=cmp(s+j,j);add(2,T[s+j]+(ok?' = ':' ≠ ')+P[j]+(ok?'. Đi tiếp.':'. Bỏ lần thử này.'),s+j,j,s,'Đã khớp '+(j+Number(ok))+'/'+P.length)
 if(!ok)break
 }
 if(j===P.length){found(s);add(3,'Tìm thấy tại '+s+'.',-1,j,s,'Khớp đủ');return f}
 }
 add(4,'Đã thử mọi vị trí. Trả −1.',-1,0,T.length-P.length,'Không khớp');return f
},stringModel)
lab(285,'Khớp mẫu KMP','Knuth Morris Pratt prefix function failure function',
 'Dùng tiền tố cũng là hậu tố để tránh quay lại những ký tự đã đọc của văn bản.',
 'Tạo bảng tiền tố π của mẫu.|Khi sai, rút j về π[j−1].|Khớp đủ m chữ thì trả vị trí đầu.',
 'π = prefix(P), j = 0|for i in range(n):|  khi sai và j > 0: j = π[j−1]|  nếu khớp: j += 1|  if j == m: return i−m+1|return −1',
 'π[i] = max{k ≤ i ∣ P[0:k] = P[i+1−k:i+1]}\nLùi trên mẫu theo j ← π[j−1] khi j > 0.',
 ['Dựng π trong Θ(m), tìm O(n), tổng xấu nhất Θ(n+m)','Θ(m) cho bảng π','Mỗi lần tăng j đi kèm tiến một ký tự. Mỗi lần lùi giảm j ít nhất 1 nên tổng số lần lùi không vượt số lần tăng. Phân tích tương tự khi dựng π.'],
 ['π[i] là độ dài tiền tố thực sự dài nhất của P[0:i+1] cũng là hậu tố. Khi đã khớp j ký tự rồi gặp sai khác, hậu tố có độ dài π[j−1] vẫn khớp với đầu mẫu. Chỉ thử lại ký tự hiện tại.',
 'Bộ đếm so khớp chỉ đo lượt quét văn bản, tách riêng công dựng bảng để so với bài trực tiếp. Khi phần văn bản còn lại ngắn hơn mẫu còn thiếu, có thể dừng sớm. Đầu ra là vị trí đầu tiên hoặc −1.'],
 ['Với P = ABAC, π = [0,0,1,0]. Tiền tố ABA có biên A dài 1.','T = ABABAC. Khớp ABA rồi B khác C tại i = 3. Lùi j từ 3 về π[2] = 1.','Dùng lại A, so tiếp B, A, C. Kết thúc ở i = 5 nên s = 5−4+1 = 2, chỉ so văn bản 7 lần.'],
 ['Đã khớp ABA rồi sai, giữ được bao nhiêu chữ?',['0','1','3'],1,'Tiền tố thực sự dài nhất cũng là hậu tố của ABA là A.'],
 strParams(),p=>{
 const {T,P,f,add,cmp,found}=strings(p),pi=[0],m=P.length
 let j=0,i=0
 const emit=(l,msg)=>add(l,msg,i,j,i-j,'π  ['+pi.join('  ')+']',{pi:pi.slice()})
 emit(0,'π[0] = 0. Dựng bảng trên mẫu '+P+'.')
 for(let k=1;k<m;k++){
 let h=pi[k-1]
 while(h&&P[k]!==P[h])h=pi[h-1]
 pi.push(h+Number(P[k]===P[h]))
 emit(0,'Tiền tố '+P.slice(0,k+1)+' có biên dài nhất bằng '+pi[k]+'.')
 }
 while(i-j<=T.length-m){
 const ok=cmp(i,j)
 if(ok){emit(3,'Khớp '+T[i]+'. Độ dài tăng lên '+(j+1)+'.');i++;j++}
 else if(j){const old=j;j=pi[j-1];emit(2,'Sai tại i = '+i+'. Giữ i, lùi j từ '+old+' về '+j+'.')}
 else{emit(1,'Sai từ đầu mẫu. Tiến thêm một ký tự văn bản.');i++}
 if(j===m){found(i-j);emit(4,'Khớp tại '+(i-j)+'.');return f}
 }
 add(5,'Không còn đủ ký tự để khớp. Trả −1.',-1,0,T.length-m,'Không khớp',{pi});return f
},stringModel)
lab(286,'Hàm Z tìm chuỗi con','Z algorithm Z box string matching',
 'Ghép mẫu, dấu phân tách và văn bản để biến tìm kiếm thành bài đo tiền tố chung.',
 'Tạo S = P + # + T.|Tận dụng đoạn khớp [L,R).|Kéo dài rồi tìm Z[i] = m.',
 'S = P + "#" + T, L = R = 0|for i = 1 .. len(S)−1:|  Z[i] = i<R ? min(R−i,Z[i−L]) : 0|  kéo dài Z[i] khi còn khớp|  if i+Z[i] > R: L,R = i,i+Z[i]|  nếu Z[i] == m: ghi vị trí i−m−1',
 'Z[i] = max{k ∣ S[0:k] = S[i:i+k]} với i > 0\nVị trí trong T là i − (m+1).',
 ['Θ(n+m) khi tính toàn bộ bảng','Θ(n+m) cho chuỗi ghép và Z','Nếu phần sao chép kết thúc trước R, ký tự kế đã khác. Mọi lần mở rộng thành công còn lại làm tăng biên phải. Biên phải tăng tối đa n+m+1 lần, mỗi i có tối đa một lần so thất bại.'],
 ['Ký hiệu # không xuất hiện trong hai chuỗi. Trong [L,R), chuỗi con giống tiền tố cùng độ dài, nên tại i có thể sao chép Z[i−L] nhưng phải dừng tại R để kiểm chứng tiếp. Quy ước Z[0]=0.',
 'Mô phỏng giữ cả bảng và ghi lại lần xuất hiện đầu tiên, kể cả khi có nhiều lần chồng lấn.'],
 ['Ghép P = ABAC, T = ABABAC được ABAC#ABABAC. Văn bản bắt đầu ở chỉ số 5.','Tại i = 5 khớp ABA nên Z[5] = 3, R = 8. Tại i = 7 sao chép min(1,Z[2]) = 1.','Mở rộng được Z[7] = 4. Vị trí trong văn bản bằng 7−4−1 = 2.'],
 ['Dấu # dùng để làm gì?',['Tăng kích thước','Chặn khớp qua biên mẫu','Bỏ ký tự lặp'],1,'Ký hiệu riêng giới hạn độ dài khớp ở phần văn bản tới tối đa m.'],
 strParams(),p=>{
 const P=patterns[p.word],S=P+'#'+texts[p.text],Z=[0],f=[]
 let L=0,R=0,answer=-1
 function add(line,msg,i){f.push(frame(line,msg,['L '+L,'R '+R,'Vị trí '+(answer<0?'—':answer)],{S,Z:Z.slice(),i,L,R,answer}))}
 add(0,'Ghép '+S+'. Quy ước Z[0] = 0.',0)
 for(let i=1;i<S.length;i++){
 Z[i]=i<R?min(R-i,Z[i-L]):0;add(2,'Khởi tạo Z['+i+'] = '+Z[i]+(i<R?' từ vùng khớp cũ.':'.'))
 while(i+Z[i]<S.length&&S[Z[i]]===S[i+Z[i]])Z[i]++
 add(3,'Sau khi thử kéo dài, Z['+i+'] = '+Z[i]+'.',i)
 if(i+Z[i]>R){L=i;R=i+Z[i];add(4,'Cập nhật vùng ['+L+', '+R+').',i)}
 if(Z[i]===P.length&&answer<0){answer=i-P.length-1;add(5,'Đủ '+P.length+' ký tự, ghi vị trí '+answer+'.',i)}
 }
 add(5,answer<0?'Không có kết quả.':'Kết quả đầu tiên ở chỉ số '+answer+'.',answer<0?-1:answer+P.length+1);return f
},(d,p,k,{state:s})=>{
 board(d,'Chạm cột để xem Z tại đó. Kéo nút dưới để đổi mẫu.',19,1.52,0)
 const dx=10.95/s.S.length
 for(let i of seq(s.S.length)){
 const x=(i-(s.S.length-1)/2)*dx,h=.22+(s.Z[i]||0)*.55
 const g=d.group(x,0,-.39,{name:'Z tại '+i,click:()=>d.jump(i?frames.findIndex(f=>f.state.i===i&&f.line===3):0)})
 d.box(0,h/2,0,dx*.85,h,1.06,s.i===i?gold:i>=s.L&&i<s.R?mint:blue,g)
 label(d,0,h+.35,0,s.Z[i]??'?',ink,g,.4)
 label(d,0,.26,.83,s.S[i],s.S[i]==='#'?red:paper,g,.44)
 label(d,0,3.31,-.91,i,ink,g,.37)
 }
 knob(d,{word:p.word},'word',0,3,'Mẫu')
})
lab(287,'Bao lồi bằng chuỗi đơn điệu','Andrew monotone chain convex hull orientation cross product computational geometry',
 'Căng dây quanh các điểm. Dời điểm giữa để xem khi nào nó trở thành đỉnh của bao lồi.',
 'Sắp theo x rồi theo y.|Xóa đỉnh cuối khi không rẽ trái.|Ghép hai chuỗi, bỏ hai đầu trùng.',
 'sắp điểm tăng theo (x,y)|for p theo mỗi chiều:|  while có 2 đỉnh và cross ≤ 0: pop()|  push(p)|ghép hai chuỗi, bỏ đầu trùng',
 'cross(A,B,C) = (Bₓ−Aₓ)(Cᵧ−Aᵧ) − (Bᵧ−Aᵧ)(Cₓ−Aₓ)\ncross > 0 ⇔ A → B → C rẽ trái.',
 ['Θ(n log n) với sắp xếp trộn, Θ(n) nếu điểm đã có thứ tự','O(n) cho hai ngăn xếp','Mỗi điểm được đẩy đúng một lần và bị loại tối đa một lần trên mỗi chiều. Hai vòng lặp lồng nhau ở bước dựng chuỗi chỉ mất thời gian tuyến tính cộng dồn.'],
 ['Dựng biên dưới từ trái sang phải, biên trên theo chiều ngược lại. Khi ba điểm cuối không tạo góc rẽ trái, điểm giữa không thể là đỉnh cần giữ trên biên đang dựng. Lặp lại kiểm tra với điểm trước đó.',
 'Dùng ≤ 0 để loại cả các điểm nằm giữa một cạnh thẳng. Dữ liệu có sáu điểm phân biệt. Trục y trên mặt bàn tăng về phía sau.'],
 ['A(0,1), B(1,0), C(2,2), D(3,0), E(4,3), F(5,1). cross(A,B,C) = 1×1−(−1)×2 = 3 nên giữ C tạm thời.','Thêm D cho cross(B,C,D) = 1×0 − 2×2 = −4. Loại C. Biên dưới cuối cùng là A,B,D,F.','Biên trên từ phải về là F,E,A. Ghép được A,B,D,F,E với 5 đỉnh.'],
 ['Nếu cross = 0, quy tắc trong bài xử lý ra sao?',['Bỏ đỉnh giữa','Giữ mọi điểm','Dừng hẳn'],0,'Điểm giữa thẳng hàng không tạo một góc mới.'],
 [num('y','Tung độ C',2,-1,4),num('e','Tung độ E',3,0,4)],p=>{
 const Y=[1,0,p.y,0,p.e,1],N='ABCDEF',f=[]
 let chain=[],lower=[],hull=[],dir=0
 function add(line,msg,i){f.push(frame(line,msg,['Đỉnh '+(hull.length||chain.length),hull.length?'Đã ghép':dir?'Biên trên':'Biên dưới'],{Y,chain:chain.slice(),lower:lower.slice(),i,hull:hull.slice()}))}
 add(0,'Hoành độ tăng từ 0 đến 5. Hai điểm C và E có thể kéo.',-1)
 for(dir=0;dir<2;dir++){
 chain=[]
 for(const i of dir?seq(6).reverse():seq(6)){
 add(1,'Xét '+N[i]+'('+i+', '+Y[i]+').',i)
 while(chain.length>=2){
 const a=chain.at(-2),b=chain.at(-1),v=(b-a)*(Y[i]-Y[a])-(Y[b]-Y[a])*(i-a)
 if(v>0)break
 chain.pop();add(2,'cross('+N[a]+N[b]+N[i]+') = '+v+' ≤ 0. Loại '+N[b]+'.',i)
 }
 chain.push(i);add(3,'Giữ '+N[i]+'. Chuỗi '+chain.map(x=>N[x]).join(' → ')+'.',i)
 }
 if(!dir)lower=chain.slice()
 }
 hull=lower.slice(0,-1).concat(chain.slice(0,-1));add(4,'Bao lồi có '+hull.length+' đỉnh, theo thứ tự '+hull.map(i=>N[i]).join(' → ')+'.',-1);return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo C hoặc E về trước hoặc sau. Chạm để tăng tung độ.',47,.55)
 const pt=i=>[(i-2.5)*1.93,.44,(1.5-s.Y[i])*.88]
 for(let i=-1;i<=4;i++)d.box(0,.035,(1.5-i)*.88,10.52,.05,.027,ice)
 for(const path of [s.lower,s.chain])for(let j=1;j<path.length;j++)d.line(pt(path[j-1]),pt(path[j]),.077,s.hull.length?mint:gold)
 for(let i of seq(6)){
 const key=i===2?'y':i===4?'e':null
 const g=d.group(...pt(i),key?{name:'Đổi tung độ',id:key,drop:(_,y,z)=>d.set(key,1.5-z/.88,true),click:()=>d.set(key,p[key]===4?0:p[key]+1,true)}:{})
 d.cyl(0,-.23,0,.18,.45,ink,g);d.ball(0,0,0,.29,s.i===i?gold:key?red:blue,g)
 label(d,0,.63,0,'ABCDEF'[i]+' · '+s.Y[i],ink,g,.42)
 }
})
lab(288,'Quét đường thẳng tính độ phủ','sweep line interval union length events',
 'Tính tổng thời lượng có ít nhất một phòng bận. Đoạn trùng nhau chỉ được cộng một lần.',
 'Mở tại đầu trái, đóng tại đầu phải.|Sắp và gộp sự kiện cùng mốc.|Cộng độ dài nếu có đoạn đang mở.',
 'events = (l,+1), (r,−1) cho mỗi đoạn|sort(events), active = total = 0|if active > 0: total += x − prev|active += tổng thay đổi tại x|prev = x',
 'Độ phủ = Σᵢ (xᵢ₊₁−xᵢ) × 𝟙[activeᵢ > 0]',
 ['Θ(n log n) khi sắp 2n sự kiện, Θ(n) nếu đã sắp','Θ(n) để lưu các sự kiện','Tối đa 2n mốc phân biệt. Sau khi sắp, mỗi sự kiện được xử lý một lần. Thời gian không phụ thuộc độ lớn tọa độ trong mô hình so sánh đơn vị.'],
 ['Giữa hai mốc liên tiếp không thể có thay đổi về số đoạn bao phủ. Vì vậy trước khi cập nhật bộ đếm tại mốc mới, ta biết chính xác đoạn vừa quét có được tính hay không.',
 'Dùng các khoảng [l,r). Gộp sự kiện cùng thời điểm để một kết thúc và một bắt đầu không tạo khoảng trống giả. Mô hình cho phép các đoạn chứa nhau và tiếp giáp.'],
 ['A = [0,3), B = [2,5), C = [6,8). Mốc 0 mở A, tới 2 cộng 2.','Từ 2 tới 3 có hai phòng nhưng chỉ cộng 1. Từ 3 tới 5 cộng 2. Tổng là 5.','Khoảng [5,6) trống. Cộng 8−6 = 2 cho C, kết quả 7. Cộng riêng từng độ dài sẽ cho 8.'],
 ['[0,3) và [3,5) phủ bao nhiêu đơn vị?',['3','4','5'],2,'Tiếp giáp tại 3, tổng độ dài là 3 + 2.'],
 [num('a','A kết thúc',3,1,8),num('c','C bắt đầu',6,0,7)],p=>{
 const intervals=[[0,p.a],[2,5],[p.c,8]],events=Array(9).fill(0),marks=new Set(),f=[]
 let total=0,active=0,prev=0
 const add=(line,msg,x)=>f.push(frame(line,msg,['Mốc '+x,'Đang mở '+active,'Phủ '+total],{intervals,active,total,x}))
 for(let [l,r] of intervals){events[l]++;events[r]--;marks.add(l);marks.add(r)}
 add(0,'Mỗi đầu trái góp +1, mỗi đầu phải góp −1.',0)
 const sorted=[...marks].sort((a,b)=>a-b)
 add(1,'Các mốc '+sorted.join(', ')+'.',0)
 for(let x of sorted){
 if(x>prev){
 if(active)total+=x-prev
 add(2,'['+prev+', '+x+') có '+active+' đoạn. Cộng '+(active?x-prev:0)+' vào độ phủ.',x)
 }
 active+=events[x];prev=x
 add(3,'Mốc '+x+' thay đổi '+events[x]+'. Còn '+active+' đoạn mở.',x)
 }
 add(4,'Độ dài hợp ba đoạn là '+total+'.',8);return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo đầu phải A hoặc đầu trái C. Chạm nút để dời một đơn vị.',43,.54)
 const x=i=>1.24*(i-4)
 for(let i=0;i<=8;i++){d.box(x(i),.06,-.34,.028,.06,4.38,ice);label(d,x(i),.22,2.33,i)}
 s.intervals.forEach(([l,r],i)=>{
 const z=(i-1)*1.46-.34
 d.box(x((l+r)/2),.35,z,(r-l)*1.24,.58,.98,l<=s.x&&s.x<r?mint:blue)
 label(d,-5.4,.36,z,'ABC'[i],paper)
 if(i===1)return
 const key=i?'c':'a',g=d.group(x(i?l:r),.74,z,{name:'Đổi mốc',id:key,plane:'xy',drop:X=>d.set(key,X/1.24+4,true),click:()=>d.set(key,i?(l+1)%8:r%8+1,true)})
 d.cyl(0,0,0,.36,.34,gold,g)
 })
 d.line([x(s.x),1.02,-2.53],[x(s.x),1.02,1.88],.058,red)
})
})()
