// From training-only preprocessing to model interpretation.
;(()=>{
const fmt=x=>String(+x.toFixed(3)).replace('.',','),sum=a=>a.reduce((s,x)=>s+x,0),mean=a=>sum(a)/a.length
const range=n=>Array.from({length:n},(_,i)=>i), list=a=>a.map(fmt).join(' · ')
const ink='#193947',cream='#fff9e7',teal='#13a995',blue='#4289ca',gold='#f0ab2d',red='#d85740'
const slider=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const option=(name,label,options)=>({name,label,value:0,options})
const step=(line,msg,stats,data)=>({line,msg,stats,...data})
function lab(id,title,alias,intro,steps,code,detail,quiz,params,sim,model){
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),detail,quiz,params,sim}
 models[id]=model
}
function base(d,hint){
 d.view(-9,23,1.8,14);d.base();d.hint(hint)
 for(const z of [-2,-1,0,1,2])d.box(0,.01,z,11,.014,.024,'#578892')
}
function bar(d,x,z,height,txt,c,opts={}){
 const g=d.group(x,0,z,opts),h=Math.max(.08,height)
 d.box(0,.09,0,1.02,.18,1,ink,g)
 d.box(0,.17+h/2,0,.8,h,.8,c,g)
 d.tag(0,h+.49,0,txt,.45,cream,ink,g)
}
function rail(d,p,key,lo,hi,label,step=1){
 const x=-4.5+9*(p[key]-lo)/(hi-lo)
 d.line([-4.5,.25,2],[4.5,.25,2],.06,cream)
 for(let n of [-4.5,4.5])d.cyl(n,.22,2,.15,.38,blue)
 const g=d.group(x,.33,2,{name:'Đổi '+label,plane:'xy',click:()=>d.set(key,p[key]>=hi?lo:p[key]+step,true),drop:v=>d.set(key,lo+(v+4.5)*(hi-lo)/9,true)})
 d.ball(0,0,0,.33,gold,g);d.tag(0,.67,0,label+' '+fmt(p[key]),.46,ink,cream,g)
}
lab(125,'Điền khuyết và chuẩn hóa','imputation standard scaler z-score rò rỉ dữ liệu',
 'Một cảm biến mất một lần đo. Dùng dữ liệu huấn luyện để điền ô trống và đổi đơn vị trước khi dự đoán.',
 'Tách phép đo mới khỏi bốn mẫu học.|Điền trung bình hoặc trung vị vào ô thiếu.|Đo điểm mới cách trung bình bao nhiêu độ lệch chuẩn.',
 'a = thống_kê(x đã biết)|X = [2, 4, a, 9]|μ = mean(X), σ² = mean((X−μ)²)|z = (x_mới − μ)/σ',
 'Chuẩn hóa giúp so sánh các biến khác đơn vị trong mô hình dùng khoảng cách hoặc phạt hệ số. Thống kê của bộ biến đổi phải được học lại trong mỗi nếp huấn luyện. Dùng cả tập kiểm tra để tính μ sẽ làm rò rỉ thông tin ngay cả khi chưa xem nhãn.\nĐiền một hằng số làm giảm độ phân tán và có thể làm sai quan hệ giữa các biến. Nếu việc mất dữ liệu mang thông tin, có thể thêm một biến chỉ báo thiếu. Trung vị ít bị kéo bởi giá trị cực đoan. Ở đây dùng phương sai tổng thể chia n. Với cột hằng, nên bỏ cột hoặc đặt hệ số chia bằng 1.\nVí dụ tính tay với chế độ trung vị.\n1. Sắp 2, 4, 9 nên a = 4. Tập hoàn chỉnh là (2, 4, 4, 9).\n2. μ = 19/4 = 4,75. σ² = (7,5625 + 0,5625 + 0,5625 + 18,0625)/4 = 6,6875.\n3. Điểm mới 8 có z = 3,25/√6,6875 ≈ 1,257. Kéo điểm mới và kiểm tra μ vẫn giữ nguyên.',
 ['Chuyển mẫu mới từ 8 lên 10, μ thay đổi ra sao?',['Tăng','Giữ nguyên','Giảm'],1,'Mẫu mới chỉ dùng ở bước biến đổi.'],
 [slider('x','Mẫu mới',8,0,12),option('mode','Điền bằng',['Trung vị','Trung bình'])],
 ({x,mode})=>{
 const a=mode?5:4,X=[2,4,a,9],mu=mean(X),v=mean(X.map(y=>(y-mu)**2)),sd=Math.sqrt(v),z=(x-mu)/sd
 return [mode?'(2 + 4 + 9)/3 = 5. Cột đứt là ô thiếu.':'Trung vị của 2, 4, 9 bằng 4. Cột đứt là ô thiếu.',
 'Thay giá trị thiếu bằng '+a+'. Mẫu vàng vẫn đứng riêng.',
 'μ = '+sum(X)+'/4 = '+fmt(mu)+'. σ = √'+fmt(v)+' ≈ '+fmt(sd)+'.',
 'z = ('+x+' − '+fmt(mu)+') / '+fmt(sd)+' ≈ '+fmt(z)+'.'].map((msg,i)=>step(i,msg,i<2?['Điền '+a,'Học 4','Mới '+x]:['μ '+fmt(mu),'σ '+fmt(sd),...(i===3?['z '+fmt(z)]:[])],{X,mu,z}))
 },(d,p,k,f)=>{
 base(d,'Kéo cột vàng. Chạm cột thứ ba để đổi cách điền.')
 ;[...f.X,p.x].forEach((v,i)=>{
 const x=2.05*i-4.1,opts=i===4?{name:'Đổi mẫu mới',plane:'xy',click:cycleParameter(d,p,'x'),drop:(_,y)=>d.set('x',p.x+y/.3,true)}:i===2?{name:'Đổi cách điền',click:()=>d.set('mode',1-p.mode,true)}:{}
 if(i===2&&!k){const g=d.group(x,0,0,opts);for(let j=0;j<4;j++)d.box(0,.24+j*.3,0,.8,.09,.8,cream,g);d.tag(x,1.65,0,'?')}
 if(i!==2||k)bar(d,x,0,v*.3,v,i===4?gold:i===2?teal:blue,opts)
 d.tag(x,.2,1.57,i===4?(k===3?'z '+fmt(f.z):'Mới'):'x'+(i+1))
 })
 if(k>=2)d.line([-5,.17+f.mu*.3,.51],[5,.17+f.mu*.3,.51],.045,red)
 })
lab(126,'Chọn biến bằng kiểm định χ²','chi squared feature selection Pearson',
 'Một từ xuất hiện thường xuyên hơn trong thư rác. So sánh số đếm quan sát với số đếm kỳ vọng nếu từ và nhãn độc lập.',
 'Lập bảng có từ và không có từ theo nhãn.|Tính kỳ vọng từ tổng hàng và cột.|Cộng đóng góp của bốn ô để xếp hạng biến.',
 'Eᵢⱼ = tổng_hàng × tổng_cột / n|cᵢⱼ = (Oᵢⱼ − Eᵢⱼ)² / Eᵢⱼ|χ² = Σ cᵢⱼ|df = (r − 1)(c − 1)',
 'Với một đặc trưng nhị phân và nhãn nhị phân, giả thuyết không là hai biến độc lập. Kiểm định Pearson so sánh bảng chéo với phân bố kỳ vọng dưới giả thuyết này. Giá trị lớn cho thấy chênh lệch lớn so với mức dao động kỳ vọng. Phương pháp chỉ xét từng biến nên có thể bỏ lỡ tương tác kiểu XOR.\nDùng phép xấp xỉ χ² không hiệu chỉnh khi các mẫu độc lập và số đếm kỳ vọng đủ lớn. Với ô hiếm cân nhắc kiểm định chính xác Fisher. Khi thử nhiều biến, cần kiểm soát sai số do nhiều phép thử. Chỉ chọn biến trong tập học.\nVí dụ với 20 thư mỗi lớp.\n1. Có từ trong 14 thư rác và 6 thư thường. Không có từ trong 6 thư rác và 14 thư thường. Mỗi ô có E = 20×20/40 = 10.\n2. Mỗi ô góp (±4)²/10 = 1,6. Tổng bằng 6,4.\n3. Với một bậc tự do, 6,4 > 3,841 nên bác bỏ độc lập ở mức 5% cho phép thử đơn này. Điều đó chưa chứng minh quan hệ nhân quả.',
 ['Khi cả hai nhóm đều có 6 thư chứa từ, χ² là bao nhiêu?',['1','6','0'],2,'Bảng quan sát bằng bảng kỳ vọng.'],
 [slider('a','Rác có từ',14,4,18),slider('b','Thường có từ',6,6,12)],
 ({a,b})=>{
 const O=[a,b,20-a,20-b],E=O.map((_,i)=>i<2?(a+b)/2:20-(a+b)/2)
 const c=O.map((v,i)=>(v-E[i])**2/E[i]),s=sum(c),data={O,E}
 return [step(0,'Mỗi lớp có 20 thư. Hàng có từ gồm '+(a+b)+' thư nên mỗi lớp kỳ vọng '+fmt(E[0])+'.',['n 40','E đầu '+fmt(E[0])],data),
 ...c.map((v,i)=>step(1,'Ô '+(i+1)+'. ('+O[i]+' − '+fmt(E[i])+')² / '+fmt(E[i])+' = '+fmt(v)+'.',['Ô '+(i+1),'Tổng '+fmt(sum(c.slice(0,i+1)))],data)),
 step(2,list(c)+' là các phần đóng góp. Tổng χ² ≈ '+fmt(s)+'.',['χ² '+fmt(s)],data),
 step(3,'df = 1. '+(s>3.841459?'Vượt mốc 3,841, bác bỏ':'Chưa vượt mốc 3,841, chưa bác bỏ')+' giả thuyết độc lập ở mức 5%.',['χ² '+fmt(s),'df 1'],data)]
 },(d,p,k,f)=>{
 base(d,'Chạm hoặc kéo một trong hai cột đầu. Vạch trắng là kỳ vọng. Dấu + chỉ thư có từ.')
 f.O.forEach((v,i)=>{
 const x=-4.2+i*2.8,key=i?'b':'a'
 bar(d,x,0,v*.2,v,k===i+1?gold:i%2?teal:blue,i<2?{plane:'xy',name:'Đổi số thư '+(i?'thường':'rác')+' có từ',click:()=>d.set(key,v>=(i?12:18)?(i?6:4):v+1,true),drop:(_,y)=>d.set(key,v+y/.2,true)}:{})
 d.box(x,.17+.2*f.E[i],0,1.14,.07,1.14,cream)
 d.tag(x,.2,1.65,['Rác +','Thường +','Rác −','Thường −'][i],.45)
 })
 })
lab(127,'Tạo mẫu thiểu số với SMOTE','oversampling class imbalance',
 'Tạo thêm một quan sát trong đoạn nối hai điểm thiểu số. Vị trí láng giềng quyết định vùng được bổ sung.',
 'Tìm hai điểm thiểu số gần A nhất.|Chọn một trong hai láng giềng làm điểm P.|Nội suy từng tọa độ với cùng hệ số u.',
 'dᵢ = ‖xᵢ − A‖₂|P ∈ kNN(A),  k = 2|Δ = u(P − A)|x_mới = A + Δ',
 'SMOTE dùng hình học cục bộ thay vì sao chép nguyên mẫu. Trong thực tế chọn ngẫu nhiên một trong k láng giềng cùng lớp và lấy u phân bố đều trong [0,1]. Bài này cố định điểm gốc và cho phép điều khiển cả hai lựa chọn để tái lập phép tính.\nChuẩn hóa bằng tập học trước khi tính khoảng cách. Chỉ tạo mẫu trong phần học của từng nếp. Nếu làm trước khi chia, các điểm gần như bản sao có thể xuất hiện ở phần đánh giá. SMOTE có thể nối qua vùng đa số hoặc khuếch đại nhiễu. Không nội suy trực tiếp mã số của biến danh mục.\nVí dụ với A = (1,1).\n1. Ba khoảng cách đến (3,2), (2,4), (5,4) lần lượt là √5, √10, 5.\n2. Chọn điểm gần nhất B = (3,2). Với u = 0,4 thì Δ = 0,4×(2,1) = (0,8; 0,4).\n3. Mẫu mới là (1,8; 1,4), mang nhãn thiểu số. Kéo u đến 1 để thấy điểm trùng B.',
 ['Nếu u bằng 0, điểm sinh ra ở đâu?',['Tại A','Tại B','Ở trung điểm'],0,'Độ dời bằng 0.'],
 [slider('u','Nội suy u',.4,0,1,.05),option('n','Láng giềng',['Gần nhất','Thứ hai'])],
 ({u,n})=>{
 const B=[[3,2],[2,4]][n],delta=B.map(v=>u*(v-1)),X=delta.map(v=>1+v)
 return ['Khoảng cách tăng dần là √5, √10 và 5. Chỉ giữ hai điểm đầu.','Chọn P = '+(n?'C':'B')+' = ('+list(B)+') trong hai láng giềng.',fmt(u)+' × ('+list(B.map(v=>v-1))+') = ('+list(delta)+').','Cộng vào A = (1, 1) thu được ('+list(X)+').'].map((msg,i)=>step(i,msg,['k 2','u '+fmt(u),...(i===3?['x '+fmt(X[0]),'y '+fmt(X[1])]:[])],{B,X}))
 },(d,p,k,f)=>{
 base(d,'Chạm B hoặc C để đổi láng giềng. Kéo nút vàng để nội suy.')
 d.view(-6,36,1.25,14)
 const pt=([x,y])=>[(x-3)*1.95,.5,(2.5-y)*1.15-.6]
 ;[[1,1],[3,2],[2,4],[5,4]].forEach((a,i)=>{
 const g=d.group(...pt(a),i===1||i===2?{name:'Chọn '+(i===1?'B':'C'),click:()=>d.set('n',i-1,true)}:{})
 d.ball(0,0,0,.31,i===p.n+1?blue:teal,g);d.tag(0,.72,0,'ABCD'[i],.46,cream,ink,g)
 if(i&&i<3)d.line(pt([1,1]),pt(a),i===p.n+1&&k?.07:.025,cream)
 })
 ;[[4,1],[4.8,1.6],[3.9,2.3],[1,3.2]].forEach(a=>d.box(...pt(a),.49,.49,.49,red))
 if(k>=2){
 const [x,y,z]=pt(f.X),g=d.group(x,y+.22,z,{id:'new'})
 d.ball(0,0,0,.26,gold,g);d.line([x,y,z],[x,y+1.6,z],.035,gold);d.tag(2,3.28,-1.8,'Mẫu mới  ('+list(f.X)+')',.47,ink,cream)
 }
 rail(d,p,'u',0,1,'u',.05)
 })
lab(128,'Tìm kiếm lưới với Grid Search','hyperparameter tuning cross validation',
 'Chọn mức phạt Ridge bằng dự đoán trên mẫu chưa tham gia khớp. Mỗi cột là một ứng viên, mỗi hàng là một nếp.',
 'Đặt ba mức λ và chia bốn mẫu thành hai nếp.|Khớp lại trên nếp đối diện rồi tính MSE.|So sánh lỗi trung bình và học lại trên cả bốn mẫu.',
 'Λ = {0, 2, 10}|w = Σxy / (Σx² + λ)|MSE = mean((wx − y)²)|λ* = argmin mean(MSE)|w* = fit(tất_cả, λ*)',
 'Grid Search duyệt tích Descartes của các miền rời rạc. Với m tổ hợp và K nếp, cần mK lần khớp để chọn cấu hình và một lần nữa để học mô hình cuối. Các ứng viên phải dùng đúng cùng cách chia. Nếu bằng nhau, bài này chọn λ nhỏ hơn.\nChọn giá trị thấp nhất trong nhiều lỗi xác thực có thể gây thiên lệch lạc quan. Hãy đánh giá lại bằng tập kiểm thử độc lập hoặc kiểm định chéo lồng nhau. Mô phỏng dùng Ridge một biến đi qua gốc với phạt λw² cộng vào tổng bình phương phần dư.\nVí dụ với (1,1), (2,3), (3,4), (4,8).\n1. Giữ hai mẫu đầu để kiểm tra. Với λ = 2, học từ hai mẫu cuối được w = (12+32)/(9+16+2) = 44/27.\n2. MSE đầu = [(44/27−1)² + (88/27−3)²]/2 ≈ 0,232. Đổi vai hai nếp thu được w = 7/7 = 1, MSE sau = (1+16)/2 = 8,5.\n3. Trung bình ≈ 4,366. So sánh với các cột khác trước khi khớp lại. Mỗi lỗi ứng viên dùng hai dự đoán ở từng nếp.',
 ['Ba ứng viên, hai nếp và một lần học lại cần mấy lần khớp?',['3','6','7'],2,'3×2 + 1 = 7.'],
 [slider('y','Nhãn cuối',8,0,12)],
 ({y})=>{
 const X=[1,2,3,4],Y=[1,3,4,y],A=[0,2,10],folds=[[0,1],[2,3]]
 const fit=(ids,l)=>sum(ids.map(i=>X[i]*Y[i]))/(sum(ids.map(i=>X[i]**2))+l)
 const errors=A.map(l=>folds.map((test,j)=>mean(test.map(i=>(X[i]*fit(folds[1-j],l)-Y[i])**2))))
 const scores=errors.map(mean),best=scores.indexOf(Math.min(...scores)),w=fit(range(4),A[best])
 const frames=[step(0,'Hai hàng kiểm tra lần lượt cặp đầu và cặp cuối. Nhãn y = 1, 3, 4, '+y+'.',['Ứng viên 3','Nếp 2'],{errors,A})]
 A.forEach((l,i)=>folds.forEach((test,j)=>{
 const v=fit(folds[1-j],l),stats=['λ '+l,'Nếp '+(j+1),'w '+fmt(v)],data={errors,A,i,j}
 frames.push(step(1,'Học trên cặp '+(j?'đầu':'cuối')+'. w = '+(j?7:12+4*y)+' / ('+(j?5:25)+' + '+l+') = '+fmt(v)+'.',stats,data),
 step(2,'MSE = ('+test.map(t=>'('+fmt(X[t]*v)+' − '+Y[t]+')²').join(' + ')+') / 2 ≈ '+fmt(errors[i][j])+'.',[...stats,'MSE '+fmt(errors[i][j])],data))
 }))
 frames.push(step(3,'Lỗi trung bình theo cột là '+list(scores)+'. Chọn λ = '+A[best]+'.',['λ* '+A[best],'MSE '+fmt(scores[best])],{errors,A,best,scores}),
 step(4,'Học lại trên cả bốn mẫu. w* = '+(19+4*y)+' / '+(30+A[best])+' ≈ '+fmt(w)+'.',['λ* '+A[best],'w* '+fmt(w)],{errors,A,best,scores}))
 return frames
 },(d,p,k,f)=>{
 base(d,'Chạm ô để xem lỗi của nếp. Kéo nút vàng để đổi nhãn cuối.')
 const max=Math.max(...f.errors.flat())
 f.errors.forEach((col,i)=>{
 const x=(i-1)*3.6
 d.tag(x,3.85,-1.7,'λ '+f.A[i]+(f.scores?' · '+fmt(f.scores[i]):''),.49,cream,f.best===i?'#096450':ink)
 col.forEach((v,j)=>{
 const t=2+4*i+j*2,show=k>=t
 bar(d,x+j*1.2-.6,j*1.9-1.35,show?2.36*v/max:.1,show?fmt(v):'N'+(j+1),f.best===i?teal:i===f.i&&j===f.j?gold:j?blue:teal,{name:'Xem nếp '+(j+1)+' tại λ '+f.A[i],click:()=>d.jump(t)})
 })
 })
 rail(d,p,'y',0,12,'y')
 })
lab(129,'Hiệu chuẩn bằng hồi quy đẳng điệu','isotonic regression probability calibration PAVA',
 'Điểm càng cao cần đi kèm xác suất không giảm. Gộp các nhóm lân cận đang vi phạm thứ tự này.',
 'Xếp các nhóm theo điểm mô hình tăng dần.|Gộp hai khối kề nhau khi khối trái cao hơn.|Gán tần suất chung cho từng phần tử trong khối.',
 'rᵢ = số_dương / cỡ_nhóm|tìm khối có rᵢ > rᵢ₊₁|r = (n₁r₁ + n₂r₂)/(n₁+n₂)|pᵢ = r của khối chứa i',
 'PAVA tối thiểu hóa Σ nᵢ(pᵢ−rᵢ)² với p₁ ≤ … ≤ pₘ. Trong một khối bị ép bằng nhau, đặt đạo hàm theo giá trị chung bằng 0 cho trung bình có trọng số. Sau khi gộp phải kiểm tra lại phía trái. Với ngăn xếp, thời gian tuyến tính sau sắp xếp.\nHiệu chuẩn học trên dự đoán ngoài mẫu và nhãn thật, sau đó cần kiểm tra bằng Brier score trên dữ liệu độc lập. Với ít mẫu, các bậc thang có thể quá khớp. Mỗi cột ở đây ứng với 10 dự đoán cùng điểm.\nVí dụ năm nhóm.\n1. Tần suất là 0,1 • 0,7 • 0,5 • 0,3 • 0,9. Gộp nhóm 2 và 3 được 12/20 = 0,6.\n2. 0,6 > 0,3 nên gộp tiếp. Khối mới có 15 ca dương trên 30, cho 0,5.\n3. Dãy đã hiệu chuẩn là (0,1 • 0,5 • 0,5 • 0,5 • 0,9). Nhóm đầu và nhóm cuối không bị kéo vào khối giữa.',
 ['Khối 20 mẫu có 12 dương gộp với khối 10 mẫu có 3 dương cho tỉ lệ nào?',['0,45','0,5','0,6'],1,'Cộng số ca và cỡ mẫu trước khi chia.'],
 [slider('a','Dương nhóm 2',7,0,10),slider('b','Dương nhóm 4',3,0,10)],
 ({a,b})=>{
 const orig=[1,a,5,b,9],blocks=orig.map((s,i)=>({s,n:10,ids:[i]})),out=[]
 const rate=t=>t.s/t.n
 function push(line,msg,ids=[]){
 const rates=blocks.flatMap(t=>t.ids.map(()=>rate(t)))
 out.push(step(line,msg,['Khối '+blocks.length,'p₂ '+fmt(rates[1]),'p₄ '+fmt(rates[3])],{rates,ids,orig}))
 }
 push(0,'Mỗi nhóm có 10 mẫu. Số dương lần lượt là '+list(orig)+'.')
 for(;;){
 const i=blocks.findIndex((t,j)=>j>0&&rate(t)<rate(blocks[j-1]))
 if(i<0)break
 const l=blocks[i-1],r=blocks[i],ids=l.ids.concat(r.ids)
 push(1,fmt(rate(l))+' > '+fmt(rate(r))+'. Hai khối màu vàng vi phạm tính không giảm.',ids)
 blocks.splice(i-1,2,{s:l.s+r.s,n:l.n+r.n,ids})
 push(2,'Gộp ('+l.s+' + '+r.s+') / ('+l.n+' + '+r.n+') = '+fmt(rate(blocks[i-1]))+'. Kiểm tra lại.',ids)
 }
 push(3,'Xác suất không giảm. Chấm đỏ giữ lại tần suất gốc để đối chiếu.')
 return out
 },(d,p,k,f)=>{
 base(d,'Chạm hoặc kéo cột 2 hay 4 để đổi số dương. Chấm đỏ là tỉ lệ gốc.')
 const pt=(v,i)=>[2.1*i-4.2,.17+v*3.2,.51]
 f.rates.forEach((v,i)=>{
 const x=pt(v,i)[0],key=i===1?'a':'b'
 bar(d,x,0,3.2*v,fmt(v),f.ids.includes(i)?gold:i%2?blue:teal,i%2?{name:'Đổi số dương nhóm '+(i+1),plane:'xy',click:()=>d.set(key,(p[key]+1)%11),drop:(_,y)=>d.set(key,10*v+y/.32)}:{})
 d.ball(...pt(f.orig[i]/10,i),.13,red)
 if(i)d.line(pt(f.rates[i-1],i-1),pt(v,i),.04,cream)
 d.tag(x,.15,1.72,'G'+(i+1))
 })
 })
lab(130,'Lan truyền nhãn trên đồ thị','label propagation semi-supervised learning',
 'Hai đầu đường đi đã biết lớp. Các nút ở giữa trao đổi xác suất qua cạnh, với trọng số thể hiện độ tương đồng.',
 'Giữ cố định nhãn hai đầu là 0 và 1.|Lấy trung bình có trọng số từ các láng giềng.|Cập nhật đồng thời và xem sai lệch còn lại.',
 'p₀ = 0, p₄ = 1|p′ᵢ = Σ wᵢⱼpⱼ / Σ wᵢⱼ|p ← p′, giữ hai đầu|δ = max abs(p′ᵢ − pᵢ) trước khi gán',
 'Học bán giám sát giả định hai mẫu nối mạnh thường cùng lớp. Giữ cố định nhãn đã biết và giảm năng lượng Σ wᵢⱼ(pᵢ−pⱼ)² trên các cạnh. Đặt đạo hàm theo từng nút chưa biết bằng 0 cho phương trình trung bình có trọng số.\nNghiệm điều hòa duy nhất khi mỗi thành phần liên thông có nút đã gán nhãn và trọng số cạnh dương. Với các nút không chạm nhãn nào, cần thêm tiên nghiệm. Điểm ở đây có thể hiểu là xác suất bước đi ngẫu nhiên chạm đầu 1 trước đầu 0. Mô phỏng giới hạn 12 vòng và dùng cập nhật đồng thời.\nVí dụ đặt mọi cạnh bằng 1.\n1. Khởi tạo (0 • 0,5 • 0,5 • 0,5 • 1).\n2. Nút 1 nhận (0+0,5)/2 = 0,25. Nút 2 vẫn nhận (0,5+0,5)/2 = 0,5. Nút 3 nhận (0,5+1)/2 = 0,75.\n3. Lần sau nút 2 lấy (0,25+0,75)/2 = 0,5. Cả ba nút không đổi nên δ = 0. Tăng trọng số cạnh đầu và quan sát ảnh hưởng của nhãn 0.',
 ['Tăng trọng số cạnh nối với đầu 0 làm p₁ vòng đầu ra sao?',['Giảm','Tăng','Không đổi'],0,'Tử số vẫn là 0,5 nhưng mẫu tăng.'],
 [slider('w','Cạnh đầu',1,.5,5,.5)],
 ({w})=>{
 let a=[0,.5,.5,.5,1],out=[step(0,'Nút xanh và đỏ đã biết nhãn. Ba nút giữa bắt đầu ở 0,5.',['Nhãn 2','Chưa biết 3'],{a})]
 for(let t=1;t<=12;t++){
 const b=[0,a[2]/(w+1),(a[1]+a[3])/2,(a[2]+1)/2,1],delta=Math.max(...a.map((v,i)=>Math.abs(v-b[i])))
 const stats=['Vòng '+t,'δ '+fmt(delta)]
 out.push(step(1,'p₁ mới = ('+fmt(w)+'×0 + '+fmt(a[2])+') / '+fmt(w+1)+' ≈ '+fmt(b[1])+'. Các nút dùng cùng trạng thái cũ.',['Vòng '+t,'p₁ cũ '+fmt(a[1])],{a}))
 a=b;out.push(step(2,'Gán đồng thời ba giá trị '+list(b.slice(1,4))+'.',stats,{a}))
 if(delta<.001||t===12){out.push(step(3,(delta<.001?'Đạt ngưỡng δ < 0,001.':'Đã chạy 12 vòng.')+' Nút càng cao càng nghiêng về lớp 1.',[...stats,'p₁ '+fmt(a[1]),'p₂ '+fmt(a[2])],{a}));break}
 }
 return out
 },(d,p,k,f)=>{
 base(d,'Chạm hoặc kéo nút vàng để đổi trọng số cạnh đầu. Độ cao biểu thị p.')
 const pt=i=>[2.25*i-4.5,.56+2.5*f.a[i],i%2?-.95:-.48]
 f.a.forEach((v,i)=>{
 if(i)d.line(pt(i-1),pt(i),i===1?.056*p.w:.065,i===1?gold:cream)
 const [x,y,z]=pt(i);d.cyl(x,y/2,z,.08,y,ink)
 const g=d.group(x,y,z,{id:'node'+i})
 d.ball(0,0,0,.37,i===0?blue:i===4?red:teal,g)
 d.tag(0,.72,0,'p'+i+' · '+fmt(v),.43,cream,ink,g)
 })
 rail(d,p,'w',.5,5,'w',.5)
 })
lab(131,'Tầm quan trọng qua hoán vị','permutation feature importance PFI explainability',
 'Phá liên hệ giữa một cột và nhãn trong tập đánh giá. Mức tăng sai số cho biết mô hình dựa vào cột đó đến đâu.',
 'Tính MSE gốc với mô hình cố định.|Đảo vị trí một cột, giữ nguyên các nhãn.|Đo chênh lệch MSE qua ba hoán vị.',
 'ŷ = 2x + z|L₀ = mean((ŷ − y)²)|X′[:,j] = X[π,j]|Iⱼ = mean(L′ − L₀)',
 'Tầm quan trọng qua hoán vị là đại lượng toàn cục phụ thuộc mô hình, dữ liệu và hàm mất mát. Dùng mô hình đã huấn luyện, giữ nguyên mọi tham số. Với thước đo càng cao càng tốt, lấy điểm gốc trừ điểm sau khi đảo.\nMô phỏng dùng ba phép dịch vòng khác đồng nhất trên bốn dòng để tính tay, không lấy trung bình trên mọi hoán vị. Thực tế thường lặp nhiều hoán vị ngẫu nhiên và báo độ phân tán. Các biến tương quan có thể thay thế nhau hoặc sinh tổ hợp ngoài miền khi đảo. Kết quả không đo tác động nhân quả.\nVí dụ x = (1,2,3,4), z = (0,1,0,1).\n1. y = (2,5,6,9) nên mô hình cố định có MSE gốc bằng 0.\n2. Dịch x sang trái một ô, dự đoán thành (4,7,8,3). MSE = (4+4+4+36)/4 = 12.\n3. Hai lần dịch khác cho 16 và 12. Độ quan trọng x = 40/3 ≈ 13,333. Chuyển sang z và so sánh.',
 ['Khi hoán vị một cột mô hình hoàn toàn bỏ qua, MSE thay đổi thế nào?',['Tăng gấp đôi','Không đổi','Về 0'],1,'Cùng dự đoán và cùng nhãn nên chênh lệch bằng 0.'],
 [option('j','Cột',['x','z']),slider('last','Nhãn cuối',9,4,12)],
 ({j,last})=>{
 const x=[1,2,3,4],z=[0,1,0,1],y=[2,5,6,last],out=[],diff=[]
 let orig=0
 for(let r=0;r<4;r++){
 const a=x.map((v,i)=>2*x[j?i:(i+r)%4]+z[j?(i+r)%4:i]),l=mean(a.map((v,i)=>(v-y[i])**2))
 if(!r){orig=l;out.push(step(0,'Dự đoán gốc là '+list(a)+'. Nhãn là '+list(y)+'.',['Mẫu 4'],{a,y,r}),step(1,'MSE gốc = ('+(9-last)+')² / 4 = '+fmt(l)+'.',['MSE '+fmt(l)],{a,y,r}))}
 else {diff.push(l-orig);out.push(step(2,'Dịch '+(j?'z':'x')+' sang trái '+r+' ô. MSE = ('+a.map((v,i)=>(v-y[i])**2).join('+')+')/4 = '+fmt(l)+'.',['Dịch '+r,'Δ '+fmt(l-orig)],{a,y,r}))}
 }
 out.push(step(3,'Trung bình ba độ tăng ('+list(diff)+') ≈ '+fmt(mean(diff))+'.',['MSE gốc '+fmt(orig),'I '+fmt(mean(diff))],{a:out[0].a,y,r:0,diff}))
 return out
 },(d,p,k,f)=>{
 base(d,'Chạm cột để đổi biến. Kéo chấm đỏ cuối để chỉnh nhãn.')
 if(f.diff){
 d.hint('Chạm giá trị Δ để xem phép dịch. Kéo chấm đỏ cuối để đổi nhãn.')
 f.diff.forEach((v,i)=>{
 const x=(i-1)*3.5
 const g=d.group(x,3.85,-1.55,{name:'Phép dịch '+(i+1),click:()=>d.jump(i+2)})
 d.box(0,0,0,2.55,.68,.3,ink,g)
 d.tag(0,0,.21,'Δ'+(i+1)+' = '+fmt(v),.445,cream,ink,g)
 })
 }
 f.a.forEach((v,i)=>{
 const x=(i-1.5)*2.55
 bar(d,x,0,v*.3,'ŷ '+v,p.j?teal:blue,{name:'Đổi cột hoán vị',click:()=>d.set('j',1-p.j,true)})
 const y=.17+.3*f.y[i]
 d.line([x,y,.61],[x,.17+.3*v,.61],.044,gold)
 const g=d.group(x,y,.61,i===3?{name:'Đổi nhãn cuối',plane:'xy',click:cycleParameter(d,p,'last'),drop:(_,v)=>d.set('last',(v-.17)/.3,true)}:{})
 d.ball(0,0,0,.19,red,g)
 const j=(i+f.r)%4,t=d.group(x,.2,1.9,{id:'cell'+j})
 d.tag(0,0,0,(p.j?'z '+j%2:'x '+(j+1)),.5,ink,cream,t)
 })
 })
lab(132,'Giải thích dự đoán với SHAP','Shapley values additive explanations',
 'Chia chênh lệch của một dự đoán cho hai đặc trưng khi chúng tương tác. Thử thêm từng biến theo cả hai thứ tự.',
 'Chọn mốc (0, 0) và tính đủ bốn tổ hợp.|Đo đóng góp khi một biến vào trước hoặc sau.|Lấy trung bình và kiểm tra tổng đóng góp.',
 'f(x,z) = 1 + 2x + z + xz|Δₓ = f(x,z) − f(0,z)|φₓ = (f(x,0) − f(0,0) + Δₓ)/2|φ_z = (f(0,z) − f(0,0) + f(x,z) − f(x,0))/2|f = f(0,0) + φₓ + φ_z',
 'Giá trị Shapley của biến j là trung bình đóng góp cận biên v(S∪{j})−v(S) trên các thứ tự vào của biến. S gồm các biến đứng trước j. Bài này tính đúng cho hai biến với phân bố nền tập trung ở (0,0). Khi một biến vắng mặt, thay nó bằng tọa độ nền.\nĐổi nền có thể đổi lời giải thích. SHAP với nền nhiều dòng lấy trung bình đầu ra sau thay thế, còn cách dùng phân bố có điều kiện xử lý phụ thuộc khác đi. Giải thích cục bộ không xác nhận quan hệ nhân quả. Liệt kê mọi tập con cần 2ᵈ giá trị nên mô hình lớn thường cần thuật toán chuyên biệt hoặc xấp xỉ.\nVí dụ x = 2, z = 1.\n1. f(0,0) = 1, f(2,0) = 5, f(0,1) = 2 và f(2,1) = 8.\n2. Theo thứ tự x rồi z, đóng góp là 4 và 3. Theo thứ tự z rồi x, z góp 1 và x góp 6.\n3. φₓ = (4+6)/2 = 5, φ_z = (1+3)/2 = 2. Khôi phục 1+5+2 = 8. Mỗi biến nhận một nửa của tương tác xz.',
 ['Với x = 2, z = 1, phần tương tác mỗi biến nhận là bao nhiêu?',['0','1','2'],1,'Mỗi biến vào sau trong một nửa số thứ tự nên nhận xz/2.'],
 [slider('x','Biến x',2,0,3),slider('z','Biến z',1,0,3)],
 ({x,z})=>{
 const a=1+2*x,b=1+z,y=a+z+x*z,u=(a-1+y-b)/2,v=(b-1+y-a)/2
 return ['Bốn giá trị f lần lượt là 1, '+a+', '+b+', '+y+'.',
 'Nếu z đã có mặt, x đóng góp '+y+' − '+b+' = '+(y-b)+'.',
 'φₓ = ('+(a-1)+' + '+(y-b)+')/2 = '+fmt(u)+'.',
 'φ_z = ('+(b-1)+' + '+(y-a)+')/2 = '+fmt(v)+'.',
 'Kiểm tra tính cộng. 1 + '+fmt(u)+' + '+fmt(v)+' = '+y+'.'].map((msg,i)=>step(i,msg,['Nền 1','f '+y,...(i>1?['φₓ '+fmt(u)]:[]),...(i>2?['φ_z '+fmt(v)]:[])],{a,b,y,u,v}))
 },(d,p,k,f)=>{
 base(d,'Kéo cột x hoặc z theo chiều dọc. Chạm cột cuối để xem tổng.')
 const items=[1,f.a,f.b,f.y],scale=.21
 if(k>=2)d.tag(-3.75,3.37,-1.5,'φₓ = '+fmt(f.u),.52,cream,'#256599')
 if(k>=3)d.tag(.12,3.37,-1.5,'φ_z = '+fmt(f.v),.52,cream,'#096450')
 items.forEach((v,i)=>{
 const x=(i-1.5)*2.54
 const opts=i===1||i===2?{plane:'xy',name:i===1?'Đổi giá trị x':'Đổi giá trị z',click:cycleParameter(d,p,i===1?'x':'z'),drop:(_,h)=>d.set(i===1?'x':'z',(v-1+h/scale)/(i===1?2:1),true)}:i===3?{name:'Kiểm tra tổng',click:()=>d.jump(4)}:{}
 if(i!==3||k<2)bar(d,x,0,v*scale,v,[ink,blue,teal,gold][i],opts)
 else {
 const g=d.group(x,0,0,opts);let h=.17
 ;[1,f.u,f.v].forEach((u,j)=>{if(u)d.box(0,h+scale*u/2,0,1,scale*u,1,[ink,blue,teal][j],g);h+=scale*u})
 d.tag(x,h+.36,0,v)
 }
 d.tag(x,.16,1.76,['Nền','x = '+p.x,'z = '+p.z,'x và z'][i],.48)
 })
 })
})()
