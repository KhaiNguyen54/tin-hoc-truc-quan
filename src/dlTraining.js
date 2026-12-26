// Small reproducible neural experiments. A frame holds the values that its scene draws.
;(()=>{
const blue='#398bd0',mint='#1eb297',gold='#ffb534',red='#eb6e5b',navy='#14374b',white='#fff4d6',ice='#94c8dc',purple='#9770b9'
const range=n=>Array.from({length:n},(_,i)=>i)
const sum=a=>a.reduce((s,x)=>s+x,0),avg=a=>sum(a)/a.length
const {exp,log,max,min,sqrt,abs,tanh,cos,PI}=Math
const sq=x=>x*x,sig=x=>1/(1+exp(-x)),relu=x=>max(0,x)
const fmt=(x,n=3)=>String(+x.toFixed(n)).replace('.',',').replace('-','−')
const vec=a=>'['+a.map(x=>fmt(x)).join(' • ')+']'
const soft=z=>{const e=z.map(x=>exp(x-max(...z)));return e.map(x=>x/sum(e))}
const slider=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const choice=(name,label,...options)=>({name,label,options,value:0})
const frame=(line,msg,stats,state)=>({line,msg,stats,state})
function lab(id,title,alias,intro,steps,code,theory,example,quiz,params,sim,model){
 const detail=[...theory,...example.map((s,i)=>'Bước '+(i+1)+'. '+s)].join('\n')
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),detail,quiz,params,sim}
 models[id]=model
}
function table(d,hint,elev=20,y=1.75){
 d.view(-7,elev,y,14);d.base();d.hint(hint)
 for(let i=-5;i<=5;i++)d.box(i,.015,0,.022,.02,5.5,'#508396')
 for(let j=-2;j<=2;j++)d.box(0,.015,j,11,.02,.024,'#508396')
}
function tag(d,x,y,z,t,bg=navy,g,h=.47){
 d.tag(x,y,z,t,h,bg===navy?white:navy,bg,g)
}
function rail(d,p,key,low,high,caption){
 const x=-4.6+9.2*(p[key]-low)/(high-low)
 d.box(0,.16,2.1,10,.26,.68,navy);d.box(0,.308,2.1,9.3,.05,.08,ice)
 for(let j=0;j<=10;j++)d.box(-4.6+j*.92,.31,2.24,.035,.05,.14,white)
 const g=d.group(x,.47,2.1,{name:'Đổi '+caption,id:key,plane:'xy',click:cycleParameter(d,p,key),drop:v=>d.set(key,low+(v+4.6)*(high-low)/9.2,true)})
 d.cyl(0,0,0,.32,.25,gold,g);d.cyl(0,.145,0,.14,.05,white,g)
 tag(d,0,-.58,.78,caption+' '+fmt(p[key]),white,g,.435)
}
function node(d,x,y,z,text,c,opts={}){
 const g=d.group(x,y,z,opts)
 d.ball(0,0,0,.34,c,g);d.cyl(0,-.33,0,.305,.08,navy,g)
 tag(d,0,.64,0,text,c,g)
 return [x,y,z]
}
function bars(d,values,names,opts={}){
 const {z=-1,colors=[],action=()=>({}),focus=-1,cap=max(...values.map(abs),.01),base=.3,height=2.5}=opts
 values.forEach((v,i)=>{
 const x=(i-(values.length-1)/2)*min(2.8,10/values.length),h=max(.06,abs(v)/cap*height)
 const g=d.group(x,base,z,action(i))
 d.box(0,0,0,1.14,.2,1.02,navy,g)
 d.box(0,h/2+.1,0,.88,h,.78,i===focus?gold:colors[i]||(v<0?red:mint),g)
 d.box(0,h+.12,0,.9,.05,.8,white,g)
 tag(d,0,h+.48,0,fmt(v),navy,g)
 tag(d,0,0,.96,names[i],navy,g,.41)
 })
}
function graph(d,pts,color,r=.05){
 for(let j=1;j<pts.length;j++)d.line(pts[j-1],pts[j],r,color)
}
const activate=[
 [sig,z=>sig(z)*(1-sig(z)),'σ = 1/(1 + exp(−z))','σ(1−σ)'],
 [tanh,z=>1-tanh(z)**2,'tanh(z)','1 − tanh²(z)'],
 [z=>max(z,.1*z),z=>z>0?1:.1,'max(z, 0,1z)','1 nếu z > 0, còn lại 0,1'],
 [z=>z*sig(z),z=>sig(z)*(1+z*(1-sig(z))),'zσ(z)','σ(z)[1+z(1−σ(z))]']
]
lab(163,'Sigmoid, tanh, Leaky ReLU và SiLU','swish activations vanishing gradient',
 'Một tín hiệu đi qua hàm kích hoạt. Độ dốc tại chính điểm đó quyết định phần gradient được truyền ngược.',
 'Chọn hàm rồi kéo điểm vàng trên đồ thị.|Tính giá trị và đạo hàm tại z.|Nhân với gradient đến từ lớp sau.',
 'a = f(z)|s = f′(z)|∂L/∂z = (∂L/∂a) × s',
 ['Hàm kích hoạt cho mạng khả năng biểu diễn quan hệ phi tuyến. Sigmoid nhận giá trị trong (0,1), tanh trong (−1,1). Khi |z| lớn, cả hai có đạo hàm gần 0. Nhân nhiều đạo hàm nhỏ có thể khiến các lớp đầu học chậm.',
 'Sigmoid có đạo hàm σ(1−σ), tanh có đạo hàm 1−tanh². Leaky ReLU dùng độ dốc 0,1 cho phía âm. Tại điểm gãy 0 bài này chọn 0,1 làm đạo hàm quy ước. SiLU(z) = zσ(z) có thể có độ dốc âm ở phía trái. Đường ngắn màu vàng biểu diễn tiếp tuyến, riêng điểm gãy biểu diễn độ dốc quy ước.',
 'Đọc thêm trong Goodfellow và cộng sự, Deep Learning, chương 6.'],
 ['Với sigmoid, z = 0 cho a = 1/(1+1) = 0,5.','Độ dốc bằng 0,5×(1−0,5) = 0,25. Đây là đạo hàm lớn nhất của sigmoid.','Nếu gradient từ trên xuống bằng 2 thì gradient truyền về là 2×0,25 = 0,5. Với tanh tại 0, kết quả bằng 2.'],
 ['Tại z = 0, đạo hàm sigmoid bằng bao nhiêu?',['0','0,25','1'],1,'σ(0) = 0,5 nên σ′(0) = 0,25.'],
 [choice('fn','Hàm','Sigmoid','tanh','Leaky ReLU','SiLU'),slider('z','z',0,-4,4,.25),slider('g','Gradient',2,-2,2,.5)],
 ({fn,z,g})=>{
 const [f,df,expr,der]=activate[fn],a=f(z),s=df(z)
 return [expr+' tại z = '+fmt(z)+' cho a ≈ '+fmt(a)+'.','Đạo hàm '+der+'. Độ dốc ≈ '+fmt(s)+'.','Gradient vào = '+fmt(g)+' × ('+fmt(s)+') ≈ '+fmt(g*s)+'.'].map((msg,i)=>frame(i,msg,['a '+fmt(a),...(i?['f′ '+fmt(s)]:[]),...(i===2?['∂L/∂z '+fmt(g*s)]:[])],{a,s,dz:g*s}))
 },(d,p,k,{state:s})=>{
 table(d,'Kéo quả cầu vàng dọc trục z. Chạm nó để đổi hàm.',13,2)
 const f=activate[p.fn][0],pt=(x,v)=>[1.22*x,1.52+v*.78,-.45]
 d.line(pt(-4.4,0),pt(4.4,0),.035,ice);d.line(pt(0,-1.6),pt(0,4.3),.035,ice)
 for(const x of [-4,-2,0,2,4])tag(d,1.22*x,.21,.55,x)
 graph(d,range(65).map(i=>pt(i/8-4,f(i/8-4))),mint,.068)
 if(k)graph(d,[-.81,.81].map(t=>pt(p.z+t,s.a+s.s*t)),gold)
 node(d,...pt(p.z,s.a),fmt(s.a),gold,{id:'a',plane:'xy',name:'z',drop:x=>d.set('z',x/1.22,true),click:()=>d.set('fn',(p.fn+1)%4,true)})
 if(k===2)tag(d,-3.6,3.65,0,'∂L/∂z = '+fmt(s.dz),white)
 })
lab(164,'Entropy chéo và làm trơn nhãn','cross entropy softmax label smoothing loss',
 'Một mạng phân ba lớp tạo ba điểm số. Nhìn xác suất thay đổi và kiểm tra đạo hàm của mất mát theo từng điểm.',
 'Trừ điểm lớn nhất để tính softmax ổn định.|Trộn nhãn đúng với phân phối đều.|Tính entropy chéo và gradient theo logit.',
 'p = softmax(z − max(z))|q = (1−ε)y + ε/3|L = −Σ qᵢ ln pᵢ|∂L/∂zᵢ = pᵢ − qᵢ',
 ['Logit là điểm chưa chuẩn hóa. Trừ cùng hằng số ở mọi lớp giữ nguyên xác suất. Với logarit tự nhiên, L = log Σ exp(zᵢ) − Σqᵢzᵢ vì Σqᵢ = 1. Lấy đạo hàm cho p−q. Tổng các gradient bằng 0 do tính bất biến với phép tịnh tiến.',
 'Nhãn đúng là lớp A. Làm trơn với ε phân bổ một phần khối lượng cho cả ba lớp. Điều này giới hạn động lực đẩy logit lớp đúng lên vô hạn nhưng có thể làm giảm độ tự tin cần thiết. Kiểm tra hiệu chuẩn trên dữ liệu chưa dùng để học.',
 'Tham khảo Szegedy và cộng sự, Rethinking the Inception Architecture for Computer Vision, 2016.'],
 ['Với z = (1,0,0), p = (e,1,1)/(e+2) ≈ (0,5761 • 0,2119 • 0,2119).','Chọn ε = 0,3. Nhãn mục tiêu q = (0,8 • 0,1 • 0,1).','L = ln(e+2)−0,8 ≈ 0,7514. Gradient lớp A ≈ 0,5761−0,8 = −0,2239. Hạ gradient sẽ tăng z của A.'],
 ['Khi ε = 0,3, lớp đúng nhận xác suất mục tiêu nào?',['0,7','0,8','1'],1,'Lớp đúng nhận 0,7 và thêm 0,3/3.'],
 [slider('x','Logit A',1,-3,4,.25),slider('e','ε',.3,0,.9,.1)],
 ({x,e})=>{
 const p=soft([x,0,0]),q=[1-2*e/3,e/3,e/3],v=p.map((t,i)=>-q[i]*log(t)),g=p.map((t,i)=>t-q[i]),loss=sum(v)
 return ['p = '+vec(p)+'. Hai lớp B và C có logit bằng 0.','Nhãn mềm q = '+vec(q)+'.','Cộng các phần đóng góp '+vec(v)+' được L ≈ '+fmt(loss)+'.','p − q = '+vec(g)+'. Đạo hàm âm kéo logit lên khi cập nhật.'].map((msg,i)=>frame(i,msg,['p(A) '+fmt(p[0]),...(i>1?['L '+fmt(loss)]:[]),...(i===3?['g(A) '+fmt(g[0])]:[])],{p,q,g,loss,v}))
 },(d,p,k,{state:s})=>{
 table(d,'Kéo nút vàng. Chạm một cột để xem xác suất, nhãn, lỗi hoặc gradient.')
 const data=[s.p,s.q,s.v,s.g][k]
 bars(d,data,['A','B','C'],{cap:max(1,...data.map(abs)),action:()=>({name:'Chuyển bước',click:()=>d.jump((k+1)%4)})})
 tag(d,0,3.85,-1.55,['Softmax','Nhãn mềm','−q ln p','Gradient p − q'][k],white)
 rail(d,p,'x',-3,4,'zA')
 })
lab(165,'Mạng MLP học XOR','multi-layer perceptron XOR nonlinear training',
 'Hai nơ-ron ẩn ReLU biến đổi bốn đỉnh hình vuông. Học trọng số đầu ra bằng toàn bộ bảng chân trị.',
 'Hai nút ẩn phát hiện x₁ > x₂ và x₂ > x₁.|Dùng chung w cho hai nhánh rồi cộng b.|Cập nhật w, b từ gradient của cả bốn mẫu.',
 'h = [ReLU(x₁−x₂), ReLU(x₂−x₁)]|p = σ(w(h₁+h₂) + b)|g = mean((p−y) × sum(h))|w ← w − ηg, b ← b − η mean(p−y)|L = mean(BCE(y,p))',
 ['XOR bằng 1 khi hai bit khác nhau. Một biên tuyến tính không tách được hai đường chéo. Với lớp ẩn cố định đã chọn, h₁+h₂ = |x₁−x₂|, nhãn trở nên tách được bằng một ngưỡng duy nhất. Mạng 2–2–1 này chỉ học lớp ra. Có thể học cả lớp ẩn bằng lan truyền ngược với khởi tạo phá đối xứng.',
 'BCE = −y ln p − (1−y) ln(1−p). Gradient ở đây là trung bình của bốn mẫu, trong đó hai mẫu có tổng kích hoạt 1. Đổi điểm đang quan sát không làm đổi tập huấn luyện. Lớp ra dùng chung w nên mỗi mẫu đóng góp (p−y)(h₁+h₂).',
 'Đọc thêm trong Goodfellow và cộng sự, Deep Learning, mục 6.1.'],
 ['Với đầu vào (1,0), h = (1,0). Đặt w = b = 0 thì p = 0,5 cho cả bốn đầu vào.','Gradient theo b bằng (0,5−0,5−0,5+0,5)/4 = 0. Gradient theo w bằng (0−0,5−0,5+0)/4 = −0,25.','Với η = 1, w mới bằng 0,25. Mẫu (1,0) được dự báo σ(0,25) ≈ 0,5622.'],
 ['Tổng hai kích hoạt ẩn khi x = (1,1) là bao nhiêu?',['0','1','2'],0,'Cả hai hiệu bằng 0 nên cả hai nhánh bị tắt.'],
 [choice('pair','Hai bit','1, 0','0, 1','0, 0','1, 1'),slider('eta','η',1,.25,2,.25)],
 ({pair,eta})=>{
 const [x,z]=[[1,0],[0,1],[0,0],[1,1]][pair],h=[relu(x-z),relu(z-x)],a=sum(h),out=[]
 let w=0,b=0
 function emit(line,msg,t){
 const p=sig(w*a+b),loss=-(log(sig(w+b))+log(1-sig(b)))/2
 out.push(frame(line,msg,['Vòng '+t,'p '+fmt(p),'BCE '+fmt(loss)],{x,z,h,w,b,p,loss}))
 }
 emit(0,'Hai hiệu trái dấu. Qua ReLU thu được h = '+vec(h)+'. Nhãn XOR là '+a+'.',0)
 for(let i=1;i<=5;i++){
 const g=(sig(w+b)-1)/2,gb=g+sig(b)/2
 emit(1,'Logit = '+fmt(w)+' × '+a+' + ('+fmt(b)+'). Xác suất hiện tại '+fmt(sig(w*a+b))+'.',i)
 emit(2,'Hai mẫu khác bit cho g = ('+fmt(sig(w+b))+' − 1)/2 ≈ '+fmt(g)+'. Gradient b ≈ '+fmt(gb)+'.',i)
 w-=eta*g;b-=eta*gb
 emit(3,'Sau cập nhật, w ≈ '+fmt(w)+', b ≈ '+fmt(b)+'.',i)
 }
 emit(4,'Hai nhóm có xác suất '+fmt(sig(b))+' và '+fmt(sig(w+b))+'. Ngưỡng phân lớp là 0,5.',5)
 return out
 },(d,p,k,{state:s})=>{
 table(d,'Chạm bit để lật. Kéo nút vàng để thay tốc độ học.')
 for(let i of [0,1]){
 const y=3.3-i*2.1
 node(d,-4,y,-1,'x'+(i+1)+' = '+[s.x,s.z][i],blue,{name:'Lật bit',click:()=>d.set('pair',[[2,3,0,1],[3,2,1,0]][i][p.pair],true)})
 node(d,0,y,-1.5,'h'+(i+1)+' = '+s.h[i],mint)
 for(let j of [0,1])d.line([-4,y,-1],[0,3.3-j*2.1,-1.5],.064,i===j?mint:red)
 d.line([0,y,-1.5],[4,2.15,-1],s.h[i] ? .093:.035,s.h[i]?gold:ice)
 }
 node(d,4,2.15,-1,'p '+fmt(s.p),gold,{name:'Xem kết quả',click:()=>d.jump(16)})
 tag(d,2.2,3.79,-1,'w '+fmt(s.w))
 rail(d,p,'eta',.25,2,'η')
 })
lab(166,'Khởi tạo Xavier và He','Glorot Kaiming initialization variance',
 'Vì sao một mạng sâu mất tín hiệu trước cả lần học đầu tiên? Thử truyền mômen bậc hai qua sáu lớp có cùng chiều rộng.',
 'Chọn phương sai trọng số cho mạng ReLU.|Ước lượng E[z²] từ số đầu vào mỗi lớp.|Theo dõi E[a²] khi tín hiệu qua ReLU.',
 'v = Var(W), q₀ = 1|E[z²] = n v q|q ← E[z²] / 2|lặp qua 6 lớp',
 ['Giả sử trọng số độc lập với đầu vào, độc lập với nhau, đối xứng quanh 0 và không có độ lệch. Nếu các đầu vào cùng mômen bậc hai q, hạng chéo triệt tiêu trong kỳ vọng. Với z đối xứng, ReLU giữ một nửa mômen bậc hai. Đại lượng q = E[a²] khác phương sai khi E[a] khác 0.',
 'Xavier đặt v = 2/(fan_in + fan_out), tức 1/n khi hai chiều cùng bằng n. He đặt v = 2/n cho ReLU. Cột 3D dùng chiều cao theo logarit của 1+q để nhìn rõ cả tăng trưởng nhanh. Đây là tính toán theo kỳ vọng, từng lần khởi tạo thực có thể cho kết quả khác.',
 'Tham khảo Glorot & Bengio (2010) và He và cộng sự, Delving Deep into Rectifiers (2015).'],
 ['Cho n = 8, q₀ = 1. Xavier cho v = 1/8 nên E[z²] ở lớp đầu bằng 1.','Sau ReLU, q₁ = 1/2. Qua sáu lớp còn q₆ = (1/2)⁶ = 1/64.','He cho v = 2/8. Mỗi lớp nhân q với 8×(2/8)/2 = 1 nên q₆ = 1.'],
 ['Với fan_in = 8, phương sai He cho ReLU bằng bao nhiêu?',['0,125','0,25','2'],1,'2/8 = 0,25 là phương sai, độ lệch chuẩn bằng 0,5.'],
 [choice('init','Khởi tạo','Xavier','He','Cố định 0,25'),slider('n','Độ rộng',8,4,16,2)],
 ({init,n})=>{
 const v=[1/n,2/n,.25][init],q=range(7).map(i=>(n*v/2)**i)
 const out=[frame(0,'Phương sai mỗi trọng số là '+fmt(v)+'. Cột 0 biểu diễn tín hiệu vào.',['n '+n,'v '+fmt(v)],{v,q,i:0})]
 for(let i=1;i<=6;i++){
 const pre=2*q[i]
 out.push(frame(1,'Lớp '+i+'. E[z²] = '+n+' × '+fmt(v)+' × '+fmt(q[i-1])+' ≈ '+fmt(pre)+'.',['Lớp '+i,'E[z²] '+fmt(pre)],{v,q,i,pre}),
 frame(2,'Qua ReLU, E[a²] = '+fmt(pre)+' / 2 ≈ '+fmt(q[i])+'.',['Lớp '+i,'q '+fmt(q[i],5)],{v,q,i}))
 }
 out.push(frame(3,'Hệ số truyền mỗi lớp bằng '+fmt(n*v/2)+'. Sau sáu lớp q ≈ '+fmt(q[6],5)+'.',['v '+fmt(v),'q₆ '+fmt(q[6],5)],{q,v,i:6}))
 return out
 },(d,p,k,{state:s})=>{
 table(d,'Chạm cột để đến lớp đó. Kéo nút vàng để đổi độ rộng.')
 s.q.forEach((v,i)=>{
 const g=d.group((i-3)*1.58,.13,-.88,{name:'Lớp '+i,click:()=>d.jump(i*2)})
 const q=i===s.i?s.pre??v:v,h=i<=s.i ? .12+log(1+q)/log(1+max(2,...s.q.map(x=>2*x)))*2.9:.1
 d.cyl(0,h/2,0,.42,h,i===s.i?gold:i<s.i?mint:navy,g)
 tag(d,0,h+.33,0,i<=s.i?fmt(q):'…',navy,g,.415)
 tag(d,0,.15,1.22,i?'L'+i:'Vào',white,g,.42)
 })
 rail(d,p,'n',4,16,'n')
 })
function normalScene(d,p,k,{state:s}){
 table(d,'Chạm cột để xem giá trị gốc hoặc đầu ra. Kéo nút vàng để đổi x.')
 const a=[s.x,s.x.map(()=>s.m),s.x.map(v=>v-s.m),s.y,s.y][k]
 const top=max(...a.map(abs),1)
 bars(d,a,['1','2','3','4'],{colors:a.map(v=>v<0?red:mint),cap:top,action:()=>({name:'Đối chiếu',click:()=>d.jump(k===0?3:0)})})
 tag(d,0,3.98,-1.6,['Đầu vào','Tâm','Sau khi trừ tâm','Đầu ra','Suy luận'][k],white)
 rail(d,p,'x',0,10,'x₄')
}
lab(167,'Chuẩn hóa theo lô BatchNorm','Batch Normalization training inference',
 'Cùng một kênh của bốn mẫu được chuẩn hóa khi học. Khi dự đoán, mạng dùng thống kê đã lưu.',
 'Tính trung bình và phương sai trên lô.|Chuẩn hóa rồi co giãn bằng γ và dịch bằng β.|So với suy luận dùng μ và v cố định.',
 'X = [1, 3, 5, x₄]|μ = mean(X),  v = mean((X−μ)²)|σ = √(v + ε)|y = γ(X−μ)/σ + β|y_eval = γ(X−μ_lưu)/√(v_lưu+ε) + β',
 ['BatchNorm tính thống kê theo từng kênh trên các mẫu và cả vị trí không gian nếu là ảnh. Phương sai lúc học ở đây chia n, ε = 10⁻⁵ tránh chia cho 0. Hai hệ số học được γ và β có thể phục hồi quy mô tín hiệu. Bài này đặt β = 0.',
 'Suy luận dùng trung bình và phương sai tích lũy. Ta giả sử mô hình đã lưu μ = 3 và v = 4. Kéo mẫu cuối để kiểm tra mẫu đầu bị ảnh hưởng trong lúc học nhưng giữ nguyên ở chế độ suy luận. Lô nhỏ làm thống kê dao động mạnh.',
 'Đọc Ioffe & Szegedy, Batch Normalization (2015).'],
 ['X = (1,3,5,7), μ = 16/4 = 4. Độ lệch là (−3,−1,1,3).','v = (9+1+1+9)/4 = 5. Với γ = 1, β = 0, đầu ra thứ nhất là −3/√5,00001 ≈ −1,342.','Khi suy luận, mẫu đó cho (1−3)/√4,00001 ≈ −1. Không tính lại thống kê từ lô hiện tại.'],
 ['Khi suy luận chuẩn với thống kê đã lưu, đổi mẫu cuối có đổi đầu ra mẫu đầu?',['Có','Không','Chỉ khi γ = 1'],1,'Thống kê cố định loại bỏ phụ thuộc giữa các mẫu ở khâu này.'],
 [slider('x','Mẫu 4',7,0,10),slider('g','γ',1,.5,2,.25)],
 ({x,g})=>{
 const X=[1,3,5,x],m=avg(X),v=avg(X.map(t=>sq(t-m))),sd=sqrt(v+1e-5)
 const train=X.map(t=>g*(t-m)/sd),test=X.map(t=>g*(t-3)/sqrt(4+1e-5))
 return ['Bốn mẫu cùng kênh '+vec(X)+'.','μ = '+sum(X)+'/4 = '+fmt(m)+'. Phương sai lô là '+fmt(v)+'.','σ = √('+fmt(v)+' + 0,00001) ≈ '+fmt(sd)+'.','Lúc học, γ = '+fmt(g)+' cho y ≈ '+vec(train)+'.','Với μ lưu = 3 và v lưu = 4, y ≈ '+vec(test)+'.'].map((msg,i)=>frame(i,msg,i===4?['Học y₁ '+fmt(train[0]),'Suy luận y₁ '+fmt(test[0]),'y₄ '+fmt(test[3])]:['μ '+fmt(m),'v '+fmt(v),...(i===3?['y₁ '+fmt(train[0])]:[])],{x:X,m,v,train,y:i===4?test:train}))
 },normalScene)
lab(168,'LayerNorm và RMSNorm','Layer Normalization Root Mean Square normalization',
 'Chuẩn hóa bốn đặc trưng của một token. So sánh tác động của việc trừ trung bình trong các khối Transformer.',
 'Đọc một hàng đặc trưng của token.|LayerNorm trừ trung bình, RMSNorm giữ gốc 0.|Chia cho căn trung bình bình phương sau khi dịch.',
 'X = [1, 2, 3, x₄]|m = mean(X) hoặc 0|s = √(mean((X−m)²) + ε)|y = (X−m) / s',
 ['LayerNorm chuẩn hóa các chiều đặc trưng đã chọn trên cùng một mẫu. Trong Transformer, thường chuẩn hóa riêng từng token, nên độ dài chuỗi và cỡ lô không tham gia mẫu số. RMSNorm dùng căn trung bình bình phương của tín hiệu gốc, bỏ phép trừ trung bình.',
 'Bỏ qua phép affine học được, ε = 10⁻⁵. Cộng cùng hằng số vào bốn phần tử không đổi kết quả LayerNorm nhưng thường làm đổi RMSNorm. Cả hai dùng cùng cách tính trong huấn luyện và suy luận.',
 'Tham khảo Ba và cộng sự, Layer Normalization (2016), Zhang & Sennrich, Root Mean Square Layer Normalization (2019).'],
 ['Với (1,2,3,4), m = 2,5. Trung bình bình phương độ lệch là (2,25+0,25+0,25+2,25)/4 = 1,25.','LayerNorm cho y₁ ≈ −1,5/√1,25001 ≈ −1,342. Tổng bốn đầu ra bằng 0.','RMSNorm lấy m = 0, s ≈ √(30/4) = 2,739. Đầu ra đầu tiên ≈ 0,365 và vẫn dương.'],
 ['Khi mọi đặc trưng đều bằng 2, LayerNorm với độ lệch β = 0 cho gì?',['Toàn 2','Toàn 1','Toàn 0'],2,'Tất cả phần tử đều trùng với trung bình.'],
 [slider('x','x₄',4,0,10),choice('mode','Cách tính','LayerNorm','RMSNorm')],
 ({x,mode})=>{
 const X=[1,2,3,x],m=mode?0:avg(X),r=avg(X.map(t=>sq(t-m))),sd=sqrt(r+1e-5),y=X.map(t=>(t-m)/sd)
 return ['Một token có đặc trưng '+vec(X)+'.',mode?'RMSNorm giữ mốc 0.':'Lấy m = '+sum(X)+'/4 = '+fmt(m)+'.','Trừ m rồi tính s = √('+fmt(r)+' + 0,00001) ≈ '+fmt(sd)+'.','Chia từng phần tử cho s được '+vec(y)+'.'].map((msg,i)=>frame(i,msg,['m '+fmt(m),...(i>=2?['s '+fmt(sd)]:[]),...(i===3?['TB đầu ra '+fmt(avg(y))]:[])],{x:X,m,y}))
 },normalScene)
// Optimizers share the same loss and axes so paths can be compared.
function descent(d,p,k,{state:s}){
 table(d,'Kéo bi vàng đổi điểm đầu. Chạm mốc trắng để xem từng vòng.',24,1.4)
 const pt=(w,z=-.45)=>[1.7*(w-2),.27+.36*sq(w-2),z]
 for(const z of [-1.8,-.45,.9])graph(d,range(43).map(j=>pt(j/7-1,z)),z===-.45?mint:ice,.048)
 for(const w of [-1,0,1,2,3,4,5])d.line(pt(w,-1.8),pt(w,.9),.036,ice)
 tag(d,0,.17,1.55,'w* = 2')
 const start=d.group(...pt(p.start,1),{name:'Đổi điểm khởi tạo',plane:'xy',click:cycleParameter(d,p,'start'),drop:x=>d.set('start',2+x/1.7,true)})
 d.ball(0,0,0,.28,gold,start)
 const pos=s.path.map((w,i)=>pt(w,-1.65+.32*i))
 graph(d,pos,red,.056)
 pos.forEach((point,i)=>{
 const g=d.group(...point,{name:'Vòng '+i,click:()=>d.jump(i*3)})
 d.ball(0,0,0,.125,white,g)
 })
 const [x,y,z]=pos.at(-1)
 node(d,x,y+.31,z,'w '+fmt(s.w),mint,{id:'current'})
 tag(d,3.6,3.7,-1.5,'L = '+fmt(.5*sq(s.w-2)),white)
}
function optimizer(kind){
 return ({start,lr,mode=0,decay=0})=>{
 const out=[]
 let w=start,u=0,v=0,path=[w]
 function emit(line,msg,t){
 out.push(frame(line,msg,['Vòng '+t,'w '+fmt(w),'L '+fmt(.5*sq(w-2),4)],{w,u,v,path:[...path]}))
 }
 emit(0,'Dùng L = ½(w−2)². Bắt đầu tại w = '+fmt(w)+' và các bộ nhớ bằng 0.',0)
 for(let t=1;t<=6;t++){
 const at=kind===0&&mode?w-lr*.8*u:w,g=at-2
 emit(1,'Tính gradient tại '+fmt(at)+'. g = '+fmt(at)+' − 2 ≈ '+fmt(g)+'.',t)
 let delta
 if(kind===0){
 const old=u;u=.8*u+g
 emit(2,'Vận tốc = 0,8 × ('+fmt(old)+') + ('+fmt(g)+') ≈ '+fmt(u)+'.',t)
 delta=lr*u
 }else if(kind===1){
 v=mode ? .9*v+.1*g*g:v+g*g
 emit(2,'Bộ tích lũy v ≈ '+fmt(v)+'. Căn bậc hai ≈ '+fmt(sqrt(v))+'.',t)
 delta=lr*g/(sqrt(v)+1e-8)
 }else{
 u=.9*u+.1*g;v=.999*v+.001*g*g
 const mh=u/(1-.9**t),vh=v/(1-.999**t)
 emit(2,'Hiệu chỉnh thiên lệch cho m̂ ≈ '+fmt(mh)+', v̂ ≈ '+fmt(vh)+'. Phần co là '+fmt(lr*decay*w)+'.',t)
 delta=lr*(mh/(sqrt(vh)+1e-8)+decay*w)
 }
 const old=w;w-=delta;path.push(w)
 emit(3,'w mới ≈ '+fmt(old)+' − ('+fmt(delta)+') = '+fmt(w)+'.',t)
 }
 return out
 }
}
const optParams=()=>[slider('start','w₀',0,-.5,4.5,.25),slider('lr','η',.25,.05,.4,.05)]
lab(169,'Momentum và Nesterov','SGD accelerated gradient NAG',
 'Quả cầu tích lũy vận tốc qua mỗi lần cập nhật. Nesterov đo độ dốc sau một bước nhìn trước.',
 'Khởi tạo vận tốc bằng 0.|Đo gradient ở vị trí hiện tại hoặc vị trí dự kiến.|Cộng gradient vào bộ nhớ rồi trừ bước dịch.',
 'v = 0, β = 0,8|g = w − 2 hoặc (w − ηβv) − 2|v ← βv + g|w ← w − ηv',
 ['Momentum dùng tổng gradient có trọng số giảm theo cấp số nhân. Với cùng hướng dốc, các đóng góp cộng dồn. Khi gradient đổi dấu, quán tính có thể khiến quỹ đạo vượt đáy. Bài này dùng quy ước v tích lũy gradient, không nhân với 1−β.',
 'Nesterov dùng w−ηβv để đo gradient mới trước khi cập nhật. Với hàm bậc hai một biến, sự khác biệt nhìn thấy từ lần thứ hai. Mỗi chấm trắng ghi một vòng, chiều sâu của cảnh tách các thời điểm gần nhau.',
 'Tham khảo Sutskever và cộng sự, On the importance of initialization and momentum in deep learning (2013).'],
 ['w₀ = 0, v₀ = 0, η = 0,25. g₁ = −2 nên v₁ = −2, w₁ = 0,5.','Momentum dùng g₂ = −1,5 nên v₂ = −3,1 và w₂ = 1,275.','Nesterov nhìn trước tới 0,5−0,25×0,8×(−2) = 0,9. Với g₂ = −1,1, v₂ = −2,7 và w₂ = 1,175.'],
 ['Khi v₀ = 0, hai phương pháp bắt đầu khác nhau sớm nhất ở vòng nào?',['1','2','6'],1,'Điểm nhìn trước trùng điểm đầu ở lần đầu tiên.'],
 [choice('mode','Luật','Momentum','Nesterov'),...optParams()],optimizer(0),descent)
lab(170,'AdaGrad và RMSProp','adaptive gradient accumulator learning rates',
 'Những bước dốc lớn trong quá khứ ảnh hưởng đến bước hiện tại như thế nào? So sánh hai cách ghi nhớ bình phương gradient.',
 'Ghi một bộ nhớ cho mỗi tham số.|Cộng g² hoặc dùng trung bình trượt.|Chia gradient cho căn bộ nhớ trước khi dịch.',
 'v = 0, ε = 10⁻⁸|g = w − 2|v ← v + g² hoặc 0,9v + 0,1g²|w ← w − ηg/(√v + ε)',
 ['AdaGrad chia riêng từng tọa độ cho căn tổng bình phương gradient từ đầu. Bộ nhớ không giảm nên hệ số bước hiệu dụng không tăng. Cách này hữu ích cho đặc trưng thưa nhưng có thể khiến học quá chậm sau nhiều vòng.',
 'RMSProp quên dần gradient cũ, dùng β = 0,9 trong bài. Ở đây ε nằm ngoài căn, không có hiệu chỉnh thiên lệch. Do khởi tạo bộ nhớ bằng 0, độ lớn bước đầu RMSProp có thể lớn hơn η.',
 'Tham khảo Duchi và cộng sự (2011) và Goodfellow và cộng sự, Deep Learning, mục 8.5.'],
 ['Với w₀ = 0, g = −2 và η = 0,25, bình phương gradient là 4.','AdaGrad cập nhật v = 4. Bỏ qua ε rất nhỏ, w₁ ≈ 0,25×2/2 = 0,25.','RMSProp cho v = 0,4. Vậy w₁ ≈ 0,5/√0,4 ≈ 0,791.'],
 ['Bộ nhớ nào không giảm qua các vòng?',['AdaGrad','RMSProp','Cả hai'],0,'AdaGrad cộng số không âm, RMSProp có thể quên giá trị lớn.'],
 [choice('mode','Luật','AdaGrad','RMSProp'),...optParams()],optimizer(1),descent)
lab(171,'AdamW và suy giảm trọng số','decoupled weight decay Adam optimizer',
 'AdamW co trọng số riêng với bước đi thích nghi. So sánh λ = 0 và λ > 0 trên cùng hàm mục tiêu.',
 'Tính mômen từ gradient dữ liệu.|Hiệu chỉnh thiên lệch như Adam.|Trừ cả bước thích nghi và lượng co ηλw.',
 'm = v = 0|g = w − 2|m ← 0,9m+0,1g, v ← 0,999v+0,001g²|w ← (1−ηλ)w − ηm̂/(√v̂ + ε)',
 ['Ở SGD thường, thêm λ‖w‖²/2 vào mất mát cho đúng số hạng −ηλw. Nếu đưa λw vào gradient Adam, nó còn đi vào cả hai mômen và bị chia cho hệ số thích nghi. AdamW tách hai tác động đó.',
 'Dùng m̂ = m/(1−0,9ᵗ), v̂ = v/(1−0,999ᵗ), ε = 10⁻⁸. Đồ thị chỉ biểu diễn mất mát dữ liệu L = ½(w−2)². λ lớn có thể kéo trọng số ra khỏi nghiệm cực tiểu của L. Chọn mức phạt dựa vào dữ liệu xác thực.',
 'Đọc Loshchilov & Hutter, Decoupled Weight Decay Regularization (2019).'],
 ['Cho w₀ = 1, η = 0,1, λ = 0,2. Gradient dữ liệu bằng −1.','Vòng đầu m = −0,1 và v = 0,001. Hiệu chỉnh cho m̂ = −1, v̂ = 1.','w₁ ≈ (1−0,02)×1+0,1 = 1,08. Khi tắt suy giảm trọng số, kết quả xấp xỉ 1,1.'],
 ['Nếu w = 0, riêng số hạng co ηλw bằng bao nhiêu?',['λ','η','0'],2,'Suy giảm tỉ lệ với giá trị hiện tại của trọng số.'],
 [slider('start','w₀',1,0,4,.25),slider('lr','η',.1,.05,.3,.05),slider('decay','λ',.2,0,.5,.05)],optimizer(2),descent)
lab(172,'Cắt theo chuẩn gradient','gradient norm clipping exploding gradient',
 'Một gradient lớn có thể làm bước cập nhật vượt xa vùng đang học. Giữ hướng và giới hạn độ dài bằng cùng một hệ số.',
 'Ghép hai thành phần thành véc-tơ g.|So độ dài với ngưỡng c.|Co đều cả hai thành phần nếu vượt c.',
 'g = (x, y)|r = √(x² + y²)|s = 1 nếu r = 0, khác thì min(1,c/r)|g′ = sg',
 ['Cắt theo chuẩn toàn cục xem toàn bộ gradient như một véc-tơ, khác với chặn từng tọa độ vào một khoảng. Khi vượt ngưỡng, nghiệm gần g nhất trong quả cầu bán kính c nằm cùng hướng trên biên. Đường tròn trong cảnh là lát cắt của quả cầu ấy.',
 'Với SGD thường, độ dài bước sau cắt tối đa ηc. Với Adam, các hệ số thích nghi thay đổi mức co từng tọa độ nên giới hạn này không còn đúng trực tiếp. Cắt không giải quyết hiện tượng tiêu biến gradient.',
 'Tham khảo Pascanu và cộng sự, On the difficulty of training recurrent neural networks (2013).'],
 ['Với g = (3,4), r = √(9+16) = 5.','Chọn c = 2, hệ số s = 2/5 = 0,4.','g′ = (1,2 • 1,6). Độ dài mới √(1,44+2,56) = 2. Với η = 0,1, bước SGD dài 0,2.'],
 ['Khi chuẩn nhỏ hơn ngưỡng, véc-tơ được nhân với bao nhiêu?',['0','1','c'],1,'Chỉ thu ngắn khi vượt ngưỡng.'],
 [slider('x','g₁',3,-4,4,.5),slider('y','g₂',4,-4,4,.5),slider('c','Ngưỡng',2,1,4,.5)],
 ({x,y,c})=>{
 const r=Math.hypot(x,y),s=r?min(1,c/r):1,g=[s*x,s*y]
 return ['Điểm vàng biểu diễn g = '+vec([x,y])+'.','r = √('+fmt(x*x)+' + '+fmt(y*y)+') ≈ '+fmt(r)+'.',r?'Hệ số min(1, '+fmt(c)+' / '+fmt(r)+') ≈ '+fmt(s)+'.':'Chuẩn bằng 0 nên giữ s = 1.','g′ = '+vec(g)+'. Độ dài mới ≈ '+fmt(r*s)+'.'].map((msg,i)=>frame(i,msg,['r '+fmt(r),'c '+fmt(c),...(i>=2?['s '+fmt(s)]:[])],{g,r,s}))
 },(d,p,k,{state:s})=>{
 table(d,'Kéo hoặc chạm đầu vàng. Đoạn xanh là gradient sau cắt.',52,.45)
 const v=(x,y)=>[x*.7,.28,-y*.7]
 graph(d,range(65).map(i=>v(p.c*cos(i*PI/32),p.c*Math.sin(i*PI/32))),ice,.035)
 for(let a of [-1,1])d.line(v(0,0),v(4*a,0),.027,white)
 d.line(v(0,-4),v(0,4),.027,white)
 d.line(v(0,0),v(p.x,p.y),.071,red)
 const g=d.group(...v(p.x,p.y),{name:s.r?'Thử gradient bằng 0':'Thử gradient (3, 4)',
  click:()=>d.set(s.r?{x:0,y:0}:{x:3,y:4},null,true),
  drop:(x,_,z)=>d.set({x:x/.7,y:-z/.7},null,true)})
 d.ball(0,0,0,.28,gold,g)
 if(k>=2){const [x,,z]=v(...s.g);d.line([0,.49,0],[x,.49,z],.086,mint);d.cyl(x,.5,z,.18,.22,mint)}
 tag(d,-4.28,.36,-1.75,'g '+vec([p.x,p.y]),white)
 if(k>=2)tag(d,4.25,.36,1.65,'g′ '+vec(s.g),white)
 })
lab(173,'Warmup và lịch cosine','cosine learning rate schedule',
 'Điều chỉnh tốc độ học theo bước tối ưu. Một đoạn tăng tuyến tính nối với nửa chu kỳ cosine.',
 'Bắt đầu ở 0, tăng tới η tối đa.|Tính tỉ lệ tiến độ sau warmup.|Giảm mềm tới 0 vào cuối lịch.',
 'T = 12,  η_max = 0,1|t ≤ W ⇒ η = η_max × t / W|u = (t−W)/(T−W)|η = η_max (1 + cos(πu))/2',
 ['Warmup giới hạn các cập nhật đầu tiên khi mômen của bộ tối ưu chưa ổn định. Sau W bước, mô phỏng giảm theo cosine không khởi động lại. Phải tính theo số lần cập nhật tham số, nhất là khi cộng dồn gradient qua nhiều lô.',
 'Tại điểm nối t = W, hai công thức cùng cho 0,1. Khi t = T, cos π = −1 nên tốc độ học bằng 0. Đây là một lịch cố định trước, không sử dụng sai số xác thực. Thay W cũng làm đổi thời gian còn lại của đoạn giảm.',
 'Tham khảo Loshchilov & Hutter, SGDR (2017) và Goyal và cộng sự, Accurate, Large Minibatch SGD (2017).'],
 ['Đặt W = 4. Tại t = 2, η = 0,1×2/4 = 0,05.','Tại t = 4, tốc độ học đạt 0,1. Tại t = 8, u = (8−4)/(12−4) = 0,5.','Khi đó cos(π/2) = 0 nên η = 0,05. Hai mốc 2 và 8 có cùng giá trị dù ở hai giai đoạn.'],
 ['Khi W = 4, lịch đạt đỉnh ở bước nào?',['4','8','12'],0,'Đoạn tăng kết thúc ở W, sau đó tốc độ bắt đầu giảm.'],
 [slider('w','Warmup W',4,1,8)],
 ({w})=>{
 const rates=range(13).map(t=>t<=w?.1*t/w:.05*(1+cos(PI*(t-w)/(12-w))))
 const out=[]
 rates.forEach((rate,t)=>{
 const u=(t-w)/(12-w),stats=['t '+t,'η '+fmt(rate,5)],data={rates,t}
 if(t>w)out.push(frame(2,'u = ('+t+' − '+w+') / (12 − '+w+') ≈ '+fmt(u)+'.',['t '+t,'u '+fmt(u)],data))
 out.push(frame(t===0?0:t<=w?1:3,(t<=w?'0,1 × '+t+' / '+w:'0,05 × (1 + cos(π × '+fmt(u)+'))')+' ≈ '+fmt(rate,5)+'.',stats,data))
 })
 return out
 },(d,p,k,{state:s})=>{
 table(d,'Kéo nút vàng để đổi W. Chạm một cột để đến bước tương ứng.')
 const pts=s.rates.map((v,i)=>[(i-6)*.815,.35+v*30,-.65])
 graph(d,pts,white,.042)
 pts.forEach(([x,y,z],i)=>{
 const g=d.group(x,0,z,{name:'Bước '+i,click:()=>d.jump(i+max(0,i-p.w))})
 d.box(0,y/2,0,.51,y,.58,i===s.t?gold:i<=p.w?blue:mint,g)
 if(i===s.t)tag(d,0,y+.49,0,fmt(s.rates[i],4),navy,g)
 if(i%2===0)tag(d,0,.16,.8,i,navy,g,.4)
 })
 rail(d,p,'w',1,8,'W')
 })
lab(174,'Tinh chỉnh hạng thấp LoRA','low-rank adaptation fine tuning PEFT',
 'Một ma trận lớn giữ nguyên. Nhánh phụ đi qua một nút thắt nhỏ để điều chỉnh đầu ra với ít tham số hơn.',
 'Tính nhánh nền W₀x.|Nén x qua A, nâng lại bằng B.|Cộng hiệu chỉnh đã nhân α/r vào nhánh nền.',
 'h = W₀x|u = Ax|v = Bu|y = h + (α/r)v|số tham số học = r(d_in+d_out)',
 ['Đặt W = W₀ + (α/r)BA, với A có r hàng, B có r cột và r nhỏ hơn hai chiều của W₀. Ta giữ cố định W₀ rồi huấn luyện A, B. Tích BA có hạng tối đa r. Khi suy luận có thể gộp phần cập nhật vào W₀. Bài này mô phỏng một lượt truyền xuôi sau khi đã có các trọng số.',
 'Chọn W₀ = I₄, r = 1, A = [1,−1,0,1] và B = [1,0,−1,2]ᵀ. Nhánh nền sao chép tín hiệu. Nhánh phụ chỉ có thể dịch đầu ra dọc hướng B, bất kể x. Hệ số α lớn có thể khuếch đại nhiễu. Trên mô hình lớn, đếm riêng chi phí lưu trọng số nền.',
 'Đọc Hu và cộng sự, LoRA: Low-Rank Adaptation of Large Language Models (2022).'],
 ['x = (2,1,0,1) và W₀ = I nên h = x. Tích Ax = 2−1+0+1 = 2.','Nâng lại được Bu = (2,0,−2,4). Với α = 0,5 và r = 1, hiệu chỉnh là (1,0,−1,2).','y = (3,1,−1,3). A và B có 4+4 = 8 tham số học, so với 4×4 = 16 khi cập nhật toàn ma trận.'],
 ['Nếu α bằng 0, đầu ra là gì?',['Vectơ 0','W₀x','Ax'],1,'Nhánh phụ bị nhân với 0.'],
 [slider('x','x₁',2,0,4),slider('a','α',.5,0,2,.25)],
 ({x,a})=>{
 const h=[x,1,0,1],u=x-1+1,v=[u,0,-u,2*u],y=h.map((z,i)=>z+a*v[i])
 return ['Nhánh xanh giữ nguyên h = '+vec(h)+'.','Nút thắt u = '+x+' − 1 + 0 + 1 = '+u+'.','B nhân u cho '+vec(v)+'.','Cộng h với '+fmt(a)+' × v cho y = '+vec(y)+'.','8 trọng số ở nhánh phụ. Tỉ lệ so với 16 trọng số nền là 50%.'].map((msg,i)=>frame(i,msg,['u '+u,'α '+fmt(a),...(i>2?['y₁ '+fmt(y[0]),'y₄ '+fmt(y[3])]:[])],{h,u,v,y}))
 },(d,p,k,{state:s})=>{
 table(d,'Kéo nút vàng để chỉnh α. Chạm đầu ra để xem phép cộng.',22,1.65)
 const mid=node(d,0,1.34,.14,'r = 1 · '+(k?s.u:'?'),gold,{name:'Nút thắt',click:()=>d.jump(1)})
 for(let i=0;i<4;i++){
 const z=-2+i*.94,y=2.12-.4*i
 const a=[-4.45,y,z],b=[4.45,y,z]
 const g=d.group(...a,{name:'Dữ liệu vào',click:()=>d.jump(0)})
 d.ball(0,0,0,.22,blue,g);tag(d,-.85,.17,0,s.h[i],navy,g,.4)
 const q=d.group(...b,{name:'Phép cộng',click:()=>d.jump(3)})
 d.ball(0,0,0,.22,mint,q);tag(d,.85,.17,0,k>=3?s.y[i]:'?',navy,q,.4)
 graph(d,[a,[-2.4,3,z],[2.4,3,z],b],blue,.045)
 d.line(a,mid,.048,k?gold:ice);d.line(mid,b,.048,k>=2?mint:ice)
 }
 tag(d,0,3.79,-.6,'W₀ · cố định',white)
 rail(d,p,'a',0,2,'α')
 })
lab(175,'Chưng cất tri thức','knowledge distillation teacher student KL',
 'Mạng nhỏ học cả quan hệ giữa những lớp sai từ một mạng lớn. Nhiệt độ T làm mềm phân phối của hai mạng.',
 'Chia logit của thầy và trò cho T.|Tính KL từ phân phối thầy sang trò.|Nhân T² rồi kết hợp với lỗi nhãn thật.',
 'p = softmax(z_thầy / T)|q = softmax(z_trò / T)|D = Σ pᵢ ln(pᵢ / qᵢ)|CE = −ln softmax(z_trò)₁|L = (1−α)CE + αT²D',
 ['Thầy giữ nguyên trọng số, trò tối ưu theo nhãn cứng và mục tiêu mềm. Thầy cho logit [2,0], trò cho [s,0]. Nhãn thật là lớp 1. KL(p‖q) đo mức lệch có hướng, bằng 0 khi hai phân phối trùng nhau. Nhánh nhãn cứng luôn dùng nhiệt độ 1.',
 'Nhiệt độ cao làm lộ tương quan giữa các lớp có điểm thấp. Nhân T² bù cho độ lớn gradient của nhánh mềm thường giảm xấp xỉ theo 1/T² ở nhiệt độ cao. Mô phỏng tính hàm mục tiêu của một mẫu. Khi học thật cần đánh giá chất lượng thầy và độ lệch phân phối.',
 'Đọc Hinton, Vinyals & Dean, Distilling the Knowledge in a Neural Network (2015).'],
 ['Đặt T = 2, s = 0, α = 0,5. Lớp 1 có p = σ(1) ≈ 0,7311 và q = 0,5.','KL = 0,7311 ln(0,7311/0,5) + 0,2689 ln(0,2689/0,5) ≈ 0,11094.','CE = ln 2 ≈ 0,69315. L ≈ 0,5×0,69315 + 0,5×4×0,11094 = 0,56845.'],
 ['Khi hai mạng có logit giống nhau, KL là bao nhiêu?',['1','T²','0'],2,'Từng tỉ số pᵢ/qᵢ bằng 1 nên logarit bằng 0.'],
 [slider('t','T',2,1,5,.5),slider('s','Logit trò',0,-2,4,.5),slider('a','α',.5,0,1,.1)],
 ({t,s,a})=>{
 const p=soft([2/t,0]),q=soft([s/t,0]),terms=p.map((v,i)=>v*log(v/q[i])),kl=sum(terms),ce=-log(sig(s)),loss=(1-a)*ce+a*t*t*kl
 return ['Thầy cho p = '+vec(p)+'.','Trò cho q = '+vec(q)+'.','Cộng hai phần '+vec(terms)+' được KL ≈ '+fmt(kl,5)+'.','Nhãn thật cho CE = −ln σ('+fmt(s)+') ≈ '+fmt(ce)+'.','L ≈ '+fmt((1-a)*ce)+' + '+fmt(a*t*t*kl)+' = '+fmt(loss)+'.'].map((msg,i)=>frame(i,msg,['T '+fmt(t),...(i>=2?['KL '+fmt(kl,5)]:[]),...(i===4?['L '+fmt(loss)]:[])],{p,q,kl,ce,loss}))
 },(d,p,k,{state:s})=>{
 table(d,'Kéo nút vàng để đổi T. Chạm cột thầy hoặc trò để xem xác suất.')
 bars(d,[...s.p,...s.q],['Thầy 1','Thầy 2','Trò 1','Trò 2'],{cap:1,colors:[blue,blue,mint,mint],action:i=>({name:i<2?'Thầy':'Trò',click:()=>d.jump(i<2?0:1)})})
 if(k>=2)tag(d,0,3.77,-1.4,'KL '+fmt(s.kl,5),white)
 rail(d,p,'t',1,5,'T')
 })
lab(176,'Định tuyến chuyên gia MoE','mixture of experts sparse top k router',
 'Bộ định tuyến chọn một hoặc hai mạng con cho mỗi token. Theo dõi các đường được bật và cách các đầu ra được trộn.',
 'Xếp ba logit định tuyến.|Lấy softmax trên các chuyên gia được chọn.|Cộng đầu ra theo trọng số đã chuẩn hóa.',
 's = [x, 0, −x]|S = top_k(s)|a = softmax(s trên S)|y = Σᵢ∈S aᵢ Eᵢ(x)',
 ['Mỗi chuyên gia trong Transformer thường là một mạng truyền thẳng. Bài này dùng ba hàm nhỏ E₁ = x+1, E₂ = 2x, E₃ = 1−x để cô lập phép định tuyến. Ba logit là x, 0 và −x. Khi hòa, ưu tiên chỉ số nhỏ.',
 'Chỉ tính chuyên gia thuộc top-k. Cách chuẩn hóa lại trên tập đã chọn cho tổng trọng số bằng 1. Khi k = 1, trọng số bằng 1 trong biến thể này. Mô hình thực có thể giữ cổng chưa chuẩn hóa lại, bổ sung mất mát cân bằng tải và giới hạn số token tới từng chuyên gia. Ít phép tính hơn mỗi token chưa chắc giảm bộ nhớ chứa các chuyên gia.',
 'Đọc Shazeer và cộng sự, Outrageously Large Neural Networks (2017).'],
 ['Cho x = 2, k = 2. Ba logit (2,0,−2) giữ chuyên gia 1 và 2.','Trọng số là e²/(e²+1) ≈ 0,881 và 1/(e²+1) ≈ 0,119.','Hai chuyên gia trả 3 và 4. Tổng có trọng số ≈ 0,881×3 + 0,119×4 = 3,119.'],
 ['Theo quy ước bài này, top-1 cho chuyên gia thắng trọng số bao nhiêu?',['1','1/3','0'],0,'Softmax của một phần tử luôn bằng 1.'],
 [slider('x','Token x',2,-3,3,.5),slider('n','Top k',2,1,3)],
 ({x,n})=>{
 const s=[x,0,-x],ids=[0,1,2].sort((a,b)=>s[b]-s[a]).slice(0,n),a=soft(ids.map(i=>s[i])),w=s.map((_,i)=>a[ids.indexOf(i)]??0)
 const y=sum(ids.map((i,j)=>a[j]*[v=>v+1,v=>2*v,v=>1-v][i](x)))
 return ['Điểm định tuyến '+vec(s)+'.','Chọn E'+ids.map(i=>i+1).join(', E')+' theo thứ tự điểm giảm dần.','Trọng số theo số thứ tự chuyên gia '+vec(w)+'.','Tổng đầu ra có trọng số ≈ '+fmt(y)+'.'].map((msg,i)=>frame(i,msg,['x '+fmt(x),'k '+n,...(i===3?['y '+fmt(y)]:[])],{s,ids,w,y}))
 },(d,p,k,{state:s})=>{
 table(d,'Kéo x để đổi đường đi. Chạm chuyên gia để xem trọng số.',16,2)
 const a=node(d,-4.4,2,-1,'x '+fmt(p.x),blue),b=node(d,4.4,2,-1,'y '+(k===3?fmt(s.y):'?'),mint)
 s.w.forEach((w,i)=>{
 const c=!k?ice:w?gold:ice,pt=node(d,0,3.56-1.46*i,-1,'E'+(i+1)+' · '+fmt(k>=2?w:s.s[i]),c,{name:'Định tuyến',click:()=>d.jump(2)})
 d.line(a,pt,k ? .035+w*.095:.06,c)
 if(k===3&&w)d.line(pt,b,.04+w*.1,mint)
 })
 rail(d,p,'x',-3,3,'x')
 })
lab(177,'Mạng Q sâu DQN và Double DQN','deep Q network target replay TD',
 'Từ một chuyển tiếp đã lưu, dùng mạng trực tuyến và mạng đích để tính mục tiêu rồi cập nhật giá trị hành động vừa làm.',
 'Lấy một mẫu (s,a,r,s′) từ bộ nhớ.|Dùng mạng đích để đánh giá hành động kế.|Giữ mục tiêu cố định khi hạ gradient.',
 'a* = argmax Q_đích hoặc Q_online tại s′|y = r + γ Q_đích(s′,a*)|L = (Q(s,a) − y)²/2|w ← w − η(Q − y)h',
 ['DQN dùng mạng nơ-ron để xấp xỉ Q. Bộ nhớ phát lại tái sử dụng chuyển tiếp, mạng đích thay đổi chậm để mục tiêu ổn định hơn. Mô phỏng một mẫu không kết thúc với r = 1, γ = 0,9, hai hành động A và B. Chỉ huấn luyện trọng số đầu ra w của hành động đã làm trên đặc trưng ẩn cố định h = 2, w ban đầu 1.',
 'DQN lấy cực đại ở mạng đích. Double DQN chọn hành động bằng mạng trực tuyến, rồi đánh giá bằng mạng đích để giảm thiên lệch do tối đa hóa. Mạng trực tuyến tại s′ trả (3,2), mạng đích trả (1,b). Hòa chọn A. Với mẫu kết thúc, mục tiêu chỉ là r.',
 'Tham khảo Mnih và cộng sự (2015) và van Hasselt và cộng sự, Deep Reinforcement Learning with Double Q-learning (2016).'],
 ['Với b = 4, DQN chọn B. Mục tiêu y = 1+0,9×4 = 4,6, Q = 1×2 = 2.','L = (2−4,6)²/2 = 3,38. Gradient theo w là (2−4,6)×2 = −5,2. Với η = 0,1, w′ = 1,52.','Double DQN chọn A theo mạng trực tuyến. y = 1+0,9×1 = 1,9. Khi đó w′ = 1−0,1×0,1×2 = 0,98.'],
 ['Trong Double DQN, mạng nào chọn hành động tiếp theo?',['Mạng đích','Mạng trực tuyến','Cả hai bỏ phiếu'],1,'Mạng đích tính giá trị cho hành động mà mạng trực tuyến chọn.'],
 [choice('dd','Luật','DQN','Double DQN'),slider('b','Đích B',4,0,5,.5)],
 ({b,dd})=>{
 const action=dd?0:Number(b>1),y=1+.9*(action?b:1),loss=sq(2-y)/2,w=1-.2*(2-y)
 return [(dd?'Mạng trực tuyến [3 • 2]':'Mạng đích [1 • '+fmt(b)+']')+' chọn '+(action?'B':'A')+'.','y = 1 + 0,9 × '+fmt(action?b:1)+' = '+fmt(y)+'.','L = (2 − '+fmt(y)+')² / 2 ≈ '+fmt(loss)+'.','w′ = 1 − 0,1 × ('+fmt(2-y)+') × 2 ≈ '+fmt(w)+'.'].map((msg,i)=>frame(i,msg,['Chọn '+(action?'B':'A'),'y '+fmt(y),...(i===3?['Q mới '+fmt(2*w)]:[])],{action,y,loss,w}))
 },(d,p,k,{state:s})=>{
 table(d,'Kéo cột cuối để sửa Q đích. Chạm cột để chọn mạng lấy cực đại.')
 bars(d,[3,2,1,p.b],['Online A','Online B','Đích A','Đích B'],{cap:5,colors:[blue,blue,mint,mint],focus:(p.dd?0:2)+s.action,action:i=>({plane:'xy',name:'Chọn luật',click:()=>d.set('dd',+(i<2),true),...(i===3?{drop:(_,y)=>d.set('b',p.b+(y-.3)*2,true)}:{})})})
 tag(d,0,3.92,-1.1,k===0?'Chọn '+(s.action?'B':'A'):'Mục tiêu '+fmt(s.y),white)
 if(k===3)tag(d,0,.4,2.22,'Q = 2   →   '+fmt(2*s.w),white)
 })
lab(178,'Tối ưu chính sách PPO','proximal policy optimization clipped surrogate actor critic',
 'Một hành động đã được lấy theo chính sách cũ. Thay đổi xác suất mới để xem phần nào của mục tiêu bị chặn.',
 'Chia xác suất mới cho xác suất cũ.|Nhân tỉ số và phiên bản đã chặn với lợi thế A.|Chọn giá trị nhỏ hơn để tối đa hóa.',
 'r = π_mới(a ∣ s) / π_cũ(a ∣ s)|u = r × A|v = clip(r, 1−ε, 1+ε) × A|J = min(u, v)',
 ['Mục tiêu PPO-Clip dùng các mẫu do chính sách cũ sinh ra. Lợi thế A đo mức tốt hơn kỳ vọng của hành động. Tỉ số được tính trên cùng trạng thái và cùng hành động. Mô phỏng lấy π cũ = 0,5, ε = 0,2 và một lợi thế đã cho.',
 'Với A dương, nhánh phẳng xuất hiện khi r > 1,2. Với A âm, nhánh phẳng ở r < 0,8. Phép min chỉ hạn chế động lực cải thiện quá xa trên mẫu, không ép chính sách tuân thủ khoảng đó. Khi dùng bộ tối ưu cực tiểu hóa, lấy số đối của mục tiêu trung bình. Huấn luyện đầy đủ còn có mất mát của mạng giá trị và có thể có thưởng entropy.',
 'Tham khảo Schulman và cộng sự, Proximal Policy Optimization Algorithms (2017).'],
 ['Xác suất cũ 0,5 và mới 0,8 cho r = 1,6. Với ε = 0,2, tỉ số chặn bằng 1,2.','Nếu A = 2 thì hai nhánh là 3,2 và 2,4. J = min(3,2 và 2,4) = 2,4.','Nếu A = −2, hai nhánh là −3,2 và −2,4. J = −3,2. Dấu của lợi thế quyết định phía bị chặn.'],
 ['Khi A > 0 và r > 1,2, tăng r tiếp làm J thế nào?',['Giảm','Tăng','Giữ nguyên'],2,'Nhánh chặn 1,2A nhỏ hơn rA.'],
 [slider('p','π mới',.8,.05,.95,.05),slider('a','A',2,-2,2,.5)],
 ({p,a})=>{
 const r=p/.5,u=r*a,v=min(1.2,max(.8,r))*a,J=min(u,v)
 return ['r = '+fmt(p)+' / 0,5 = '+fmt(r)+'.','Chưa chặn, rA = '+fmt(u)+'.','Sau chặn, clip(r)A = '+fmt(v)+'.','Chọn giá trị nhỏ hơn, J = '+fmt(J)+'.'].map((msg,i)=>frame(i,msg,['r '+fmt(r),'A '+fmt(a),...(i===3?['J '+fmt(J)]:[])],{r,u,v,J}))
 },(d,p,k,{state:s})=>{
 table(d,'Kéo quả cầu vàng. Chạm chốt 0,8 hoặc 1,2 để xem tại biên.',13,1.9)
 const xy=(r,v)=>[(r-1)*5,1.98+.55*v,-.6]
 d.line(xy(0,0),xy(2,0),.032,ice)
 for(const r of [.8,1.2]){
 const x=(r-1)*5
 const g=d.group(x,0,-.6,{name:'Biên '+fmt(r),click:()=>d.set('p',r/2,true)})
 d.cyl(0,2,0,.058,4,ice,g);tag(d,0,.03,.5,fmt(r),white,g)
 }
 const fn=r=>min(r*p.a,min(1.2,max(.8,r))*p.a)
 graph(d,[0,.8,1.2,2].map(r=>xy(r,r*p.a)),red,.04)
 if(k>=2)graph(d,[0,.8,1.2,2].map(r=>xy(r,fn(r))),mint,.079)
 node(d,...xy(s.r,k===3?s.J:s.u),fmt(k===3?s.J:s.u),gold,{name:'Đổi tỉ số',plane:'xy',click:cycleParameter(d,p,'p'),drop:x=>d.set('p',(x/5+1)/2,true)})
 tag(d,-3.48,4.32,0,'rA',white)
 })
lab(179,'Lấy mẫu token với top-k và top-p','temperature nucleus sampling next token decoding',
 'Một mô hình ngôn ngữ đưa ra năm logit. Thay đổi nhiệt độ và cách lọc để thấy token nào còn cơ hội xuất hiện.',
 'Tính xác suất sau khi chia logit cho nhiệt độ.|Giữ k mục hoặc tiền tố ngắn nhất đạt ngưỡng p.|Chuẩn hóa lại rồi lấy mẫu bằng một số u.',
 'P = softmax(z / T)|S = top_k hoặc nucleus(p)|Qᵢ = Pᵢ / Σⱼ∈S Pⱼ nếu i ∈ S|chọn i đầu tiên có Σⱼ≤ᵢ Qⱼ > u',
 ['Đầu vào đã xếp giảm dần theo logit, tương ứng với logarit các trọng số (40,25,20,10,5). Nhiệt độ dương nhỏ làm phân phối tập trung, nhiệt độ cao làm phân phối đều hơn. Top-k cố định số ứng viên, top-p giữ cả token làm tổng tích lũy chạm hoặc vượt ngưỡng.',
 'Ta chọn riêng từng phương pháp và dùng một số u trong [0,1) có thể kéo để tái hiện phép lấy mẫu nghịch đảo. Khi sinh thực tế, u thường là số đều mới ở mỗi bước. Lọc và chuẩn hóa lại làm thay đổi phân phối của mô hình.',
 'Đọc Holtzman và cộng sự, The Curious Case of Neural Text Degeneration (2020).'],
 ['Khi T = 1, P = (0,4 • 0,25 • 0,2 • 0,1 • 0,05). Với top-p = 0,8, tổng hai token đầu là 0,65, thêm C được 0,85.','Chuẩn hóa trên A, B, C cho Q = (8/17 • 5/17 • 4/17). Tổng đến B bằng 13/17 ≈ 0,765.','Với u = 0,7, khoảng thứ hai chứa u nên lấy B. Nếu chỉ giữ hai token, xác suất của B tăng từ 5/17 lên 5/13.'],
 ['T = 1, top-p = 0,8 giữ bao nhiêu token?',['2','3','4'],1,'Cộng lần lượt 0,4 rồi 0,65 rồi 0,85.'],
 [choice('mode','Lọc','Top-p 0,8','Top-k 2','Top-p 0,95','Không lọc'),slider('t','T',1,.25,2,.25),slider('u','u',.7,0,.99,.01)],
 ({mode,t,u})=>{
 const p=soft([40,25,20,10,5].map(x=>log(x)/t)),acc=a=>a.map((_,i)=>sum(a.slice(0,i+1)))
 const n=mode===1?2:mode===3?5:acc(p).findIndex(v=>v+1e-12>=(mode===0 ? .8:.95))+1
 const mass=sum(p.slice(0,n)),q=p.map((v,i)=>i<n?v/mass:0),a=acc(q),j=a.findIndex(v=>v>u+1e-12)
 return ['Xác suất A đến E là '+vec(p)+'.','Giữ '+n+' token đầu, tổng ≈ '+fmt(mass)+'.','Chuẩn hóa trên tập giữ lại cho '+vec(q)+'.','u = '+fmt(u)+' thuộc khoảng ['+fmt(a[j-1]||0,4)+' • '+fmt(a[j],4)+'). Lấy '+('ABCDE'[j])+'.'].map((msg,i)=>frame(i,msg,['T '+fmt(t),...(i?['Giữ '+n]:[]),...(i===3?['Chọn '+'ABCDE'[j]]:[])],{p,q,n,j}))
 },(d,p,k,{state:s})=>{
 table(d,'Kéo u để lấy mẫu. Chạm một cột để xem xác suất sau lọc.')
 const colors=[blue,mint,purple,red,ice]
 bars(d,k>=2?s.q:s.p,[...'ABCDE'],{cap:1,height:2.55,focus:k===3?s.j:-1,colors:colors.map((c,i)=>k&&i>=s.n?navy:c),action:()=>({name:'Xem sau lọc',click:()=>d.jump(2)})})
 let x=-4.6
 ;(k>=2?s.q:s.p).forEach((v,i)=>{if(v)d.box(x+4.6*v,.23,1.39,v*9.2,.18,.36,colors[i]);x+=9.2*v})
 rail(d,p,'u',0,1,'u')
 })
lab(180,'Giải mã chùm Beam Search','greedy decoding beam search language model',
 'Lựa chọn tốt nhất ngay lúc này có thể làm hỏng cả chuỗi. Giữ nhiều nhánh và so sánh xác suất của từng đường đi.',
 'Khởi đầu với hai token A và B.|Giữ các tiền tố có tổng log xác suất cao nhất.|Mở rộng đồng thời và chọn chuỗi hai token tốt nhất.',
 's(A) = ln p, s(B) = ln(1−p)|B₁ = top_b(s)|s(uv) = s(u) + ln P(v ∣ u)|B₂ = top_b(s), trả chuỗi đầu',
 ['Beam Search chỉ giữ b tiền tố ở mỗi thời điểm. Với b = 1 nó chọn tham lam. Bài này dùng hai bước bằng nhau về độ dài, nên cộng log xác suất tương đương so sánh tích xác suất, không cần phạt độ dài. Khi hòa, ưu tiên thứ tự chữ cái.',
 'Ở bước hai, A sinh X hoặc Y với xác suất 0,55 và 0,45. B sinh X hoặc Y với xác suất 0,95 và 0,05. Thay đổi p = P(A) và quan sát lúc nhánh thắng đổi. Độ rộng lớn tăng chi phí và trên chuỗi dài vẫn có thể bỏ mất nghiệm tốt nhất.',
 'Tham khảo Sutskever, Vinyals & Le, Sequence to Sequence Learning with Neural Networks (2014).'],
 ['P(A) = 0,6 và P(B) = 0,4. Tham lam chỉ giữ A, sau đó chọn X cho 0,6×0,55 = 0,33.','Với b = 2, xét thêm BX = 0,4×0,95 = 0,38 và BY = 0,4×0,05 = 0,02. AY có xác suất 0,27.','BX thắng với log xác suất ln 0,38 ≈ −0,968, cao hơn ln 0,33 ≈ −1,109.'],
 ['Với P(A) = 0,6 và b = 2, chuỗi thắng là gì?',['AX','AY','BX'],2,'BX đạt 0,38, vượt AX với 0,33.'],
 [slider('p','P(A)',.6,.1,.9,.05),slider('b','Độ rộng',2,1,2)],
 ({p,b})=>{
 const root=[p,1-p],rank=(i,j)=>root[j]-root[i]||i-j,ids=[0,1].sort(rank).slice(0,b)
 const paths=ids.flatMap(i=>[0,1].map(j=>({name:'AB'[i]+'XY'[j],i,j,score:log(root[i])+log([[.55,.45],[.95,.05]][i][j])}))).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name))
 const best=paths[0],data={root,paths,ids,best}
 return [frame(0,'Log xác suất đầu = '+vec(root.map(x=>log(x)))+'.',['P(A) '+fmt(p)],data),
 frame(1,'Giữ '+ids.map(i=>'AB'[i]).join(' và ')+'. Chỉ mở rộng các nhánh này.',['b '+b],data),
 ...paths.map(v=>frame(2,v.name+' có log xác suất '+fmt(log(root[v.i]))+' + ('+fmt(v.score-log(root[v.i]))+') ≈ '+fmt(v.score)+'.',['P('+v.name+') '+fmt(exp(v.score),4)],{...data,focus:v.name})),
 frame(3,'Sau khi xếp hạng, '+best.name+' thắng với xác suất '+fmt(exp(best.score),4)+'.',['Chuỗi '+best.name,'Log P '+fmt(best.score),'P '+fmt(exp(best.score),4)],data)]
 },(d,p,k,{state:s,line})=>{
 table(d,'Kéo P(A) để đổi nhánh thắng. Chạm lá để xem log xác suất.',12,1.98)
 const root=node(d,-4.6,2.04,-1,'Bắt đầu',blue)
 s.root.forEach((v,i)=>{
 const live=!k||s.ids.includes(i),a=node(d,-1.2,3.02-i*1.96,-1,'AB'[i]+' '+fmt(v),live?mint:ice,{name:'Độ rộng chùm',click:()=>d.set('b',3-p.b,true)})
 d.line(root,a,.079,live?mint:ice)
 })
 s.paths.forEach(({name,i,j,score},idx)=>{
 const a=[-1.2,3.02-i*1.96,-1],y=3.82-1.12*(2*i+j),on=line===3?idx===0:s.focus===name
 const b=node(d,3.58,y,-1,name+(k>=2?' '+fmt(exp(score),4):''),on?gold:ice,{name,click:()=>d.jump(idx+2)})
 d.line(a,b,on ? .085:.04,on?gold:ice)
 })
 rail(d,p,'p',.1,.9,'P(A)')
 })
})()
