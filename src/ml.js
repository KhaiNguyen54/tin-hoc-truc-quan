// Numerical laboratories. Small datasets keep each computation reproducible by hand.
;(()=>{
const range=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((s,x)=>s+x,0),mean=a=>sum(a)/a.length
const sq=x=>x*x,abs=Math.abs,exp=Math.exp,log=Math.log,sqrt=Math.sqrt,clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const fmt=x=>Number(x.toFixed(3)).toString().replace('.',','),dot=(x,y)=>sum(x.map((v,i)=>v*y[i]))
const step=(line,msg,stats,state)=>({line,msg,stats,...state})
const param=(name,label,value,min,max,inc=1)=>({name,label,value,min,max,step:inc,slider:true})
const choice=(name,label,value,...options)=>({name,label,value,options})
const ink='#193c4c',gold='#e89a22',aqua='#16a98a',red='#df5947',blue='#3b82cd',violet='#8867b2',snow='#fff8e5',colors=[blue,red,aqua,gold,violet]
let family=''
function add(id,title,intro,steps,code,detail,quiz,params,sim,model,alias=''){
 lessons[id]={title,intro,steps:steps.split('|'),code:code.split('|'),detail,quiz,params,sim,alias,family}
 models[id]=model
}
function grid(d){
 d.base()
 for(let x=-5;x<=5;x++)d.box(x,.01,0,.018,.014,5.6,'#669697')
 for(let z=-2;z<=2;z++)d.box(0,.01,z,11.2,.015,.022,'#669697')
}
const path3=(d,pts,c,r=.047)=>pts.slice(1).forEach((q,i)=>d.line(pts[i],q,r,c))
function pillar(d,x,z,val,c,label,opts={},scale=1){
 const h=.19+abs(val)*scale
 const g=d.group(x,0,z,opts)
 d.cyl(0,.075,0,.51,.15,ink,g);d.cyl(0,.11+h/2,0,.42,h,c,g);d.cyl(0,h+.12,0,.43,.055,snow,g)
 d.tag(0,h+.44,0,label,.48,snow,ink,g);return g
}
family='Hồi quy và tối ưu hóa'
const yData=param('y','Điểm cuối',7,0,10)
const regData=[
 ['Bình phương tối thiểu','OLS','Giảm tổng bình phương phần dư. Điểm có x lớn ảnh hưởng mạnh đến độ dốc.','w = Σxy / Σx²','Đạo hàm của ½Σ(y−wx)² là wΣx²−Σxy. Với Σx² > 0, đạo hàm bậc hai dương nên nghiệm duy nhất là w = Σxy/Σx². Trong mô hình nhiều biến, có thể dùng QR hoặc SVD để tránh nghịch đảo trực tiếp.','Khi tăng y ở x = 5 thêm 1, w tăng bao nhiêu?',['1/55','5/55','1'],1,'Σxy tăng 5, mẫu số vẫn là 55.'],
 ['Hồi quy Ridge','L2','Phạt độ lớn bình phương của hệ số để giảm phương sai, chấp nhận một phần độ chệch.','w = Σxy / (Σx² + λ)','Ridge cộng λw²/2 vào nửa tổng bình phương phần dư. Đạo hàm tăng λw. Trong nhiều chiều, XᵀX + λI khả nghịch khi λ > 0, kể cả khi các cột phụ thuộc tuyến tính. Chuẩn hóa đặc trưng trước khi phạt và thường bỏ qua hệ số chặn.','Tăng λ trong ví dụ một biến làm gì với |w|?',['Giảm','Tăng','Không đổi'],0,'Tử số cố định, mẫu tăng.'],
 ['Hồi quy Lasso','L1','Chuẩn L1 có thể đưa hệ số về đúng 0, phù hợp khi giả thiết chỉ vài đặc trưng hữu ích.','w = S(Σxy, λ) / Σx²','Với phạt λ|w|, hàm không khả vi tại 0. Điều kiện dưới vi phân cho nghiệm 0 là |Σxy| ≤ λ. Toán tử ngưỡng mềm S(t,λ) = sign(t) max(|t|−λ,0). Ở nhiều chiều ta có thể cập nhật từng tọa độ trên phần dư đã trừ các biến còn lại.','Khi |Σxy| ≤ λ, hệ số Lasso bằng gì?',['1','λ','0'],2,'Khoảng dưới vi phân tại gốc chứa 0 nên đây là nghiệm tối ưu.'],
 ['Elastic Net','L1 + L2','Kết hợp khả năng chọn biến của Lasso và co hệ số của Ridge.','w = S(Σxy, λ/2) / (Σx² + λ/2)','Đặt tỉ lệ pha α = ½. Cộng λ[α|w| + (1−α)w²/2] vào nửa tổng bình phương lỗi. Phần L1 tạo ngưỡng mềm và phần L2 làm tăng mẫu số. L2 dương giúp nghiệm duy nhất ngay cả khi các đặc trưng đồng tuyến.','Với α = 1, phạt trở thành dạng nào?',['Ridge','Lasso','Không phạt'],1,'Thành phần (1−α)w²/2 biến mất.'],
 ['Hồi quy đa thức','Polynomial regression','Bổ sung x² để khớp độ cong. Hàm phi tuyến theo x nhưng vẫn tuyến tính theo các hệ số.','[w, b] = solve(XᵀX + λI, Xᵀy)','Dùng hai cột x và x², không có hệ số tự do. Định thức hệ phương trình là (Σx²+λ)(Σx⁴+λ)−(Σx³)². Dùng quy tắc Cramer trong mô phỏng hai chiều. Khi tăng bậc cần theo dõi lỗi xác thực và điều kiện số, vì các lũy thừa thường tương quan mạnh.','Thêm cột x² có làm bài toán phi tuyến theo hệ số?',['Có','Không','Tùy y'],1,'Dự đoán là tổ hợp tuyến tính w·x + b·x².'],
 ['Hồi quy Huber','Robust regression','Giới hạn ảnh hưởng của phần dư lớn bằng cách chuyển từ mất mát bậc hai sang tuyến tính.','uᵢ = min(1, δ / abs(rᵢ))','Mất mát Huber là r²/2 nếu |r|≤δ và δ(|r|−δ/2) nếu vượt ngưỡng. Đạo hàm theo r được chặn tại ±δ. Mô phỏng dùng bình phương nhỏ nhất có trọng số lặp lại, mỗi bước đặt u = 1 cho phần dư bằng 0. Huber không loại bỏ mọi ảnh hưởng của điểm có đòn bẩy lớn.','Khi |r| vượt δ, độ lớn đạo hàm theo r là?',['δ','|r|','0'],0,'Đoạn tuyến tính có độ dốc không đổi về độ lớn.']
]
regData.forEach(([title,alias,intro,formula,deep,q,ans,ok,why],j)=>{
 const id=51+j
 add(id,title,intro,'Lấy x từ 1 đến 5, kéo điểm cuối để sửa nhãn.|Tính tổng tích xy và tổng bình phương x.|Khớp đường qua gốc rồi kiểm tra sai số từng điểm.','X = [1,2,3,4,5]|s = Σxy, t = Σx²|'+formula+'|'+(j===5?'w = Σuxy / Σux²':'ŷ = wx'+(j===4?' + bx²':''))+'|MSE = Σ(y − ŷ)² / n',deep+'\nVí dụ dùng x = (1,2,3,4,5), y = (1,3,4,5,7). Có Σx² = 55 và Σxy = 74 nên OLS qua gốc có w = 74/55 ≈ 1,345. Đây là bài toán có ràng buộc đường đi qua gốc. MSE hiển thị chỉ đo lỗi trên mẫu, không gồm số hạng phạt.\nThực hành. Hạ điểm cuối về 0. So sánh độ dốc và MSE với OLS. Giải thích vì sao không nên chọn mức phạt chỉ theo lỗi huấn luyện.',[q,ans,ok,why],j?[yData,j===5?param('l','Ngưỡng δ',1,.25,3,.25):param('l','Phạt λ',10,0,100,5)]:[yData],
 ({y,l=0})=>{
 const xs=[1,2,3,4,5],ys=[1,3,4,5,y],s=dot(xs,ys),t=55,f=[]
 function frame(i,msg,w=0,b=0){
 let pred=xs.map(x=>w*x+b*x*x),mse=mean(ys.map((v,k)=>sq(v-pred[k])))
 f.push(step(i,msg,['w = '+fmt(w),...(j===4?['b = '+fmt(b)]:[]),'MSE '+fmt(mse)],{ys,w,b,pred}))}
 frame(0,'Điểm vàng là mẫu có thể kéo. Đường ban đầu dự đoán 0 cho mọi x.')
 frame(1,'Σxy = '+s+', Σx² = 55. Ước lượng OLS qua gốc bằng '+fmt(s/t)+'.')
 let w=[s/t,s/(t+l),Math.max(0,s-l)/t,Math.max(0,s-l/2)/(t+l/2),0,s/t][j],b=0
 if(j===4){let u=dot(xs.map(sq),ys),det=(55+l)*(979+l)-225**2;w=((979+l)*s-225*u)/det;b=((55+l)*u-225*s)/det}
 if(j===5){for(let i=0;i<5;i++){let u=ys.map((v,k)=>Math.min(1,l/(abs(v-w*xs[k])||1e-10)));frame(2,'Vòng '+(i+1)+'. Trọng số điểm cuối là '+fmt(u[4])+'.',w)
 w=dot(xs.map((x,k)=>x*u[k]),ys)/dot(xs.map((x,k)=>x*u[k]),xs);frame(3,'Khớp lại đường với trọng số mới.',w)}}
 else{frame(2,'Hệ số độ dốc là '+fmt(w)+(j===4?', hệ số x² là '+fmt(b):'')+'.',w,b);frame(3,'Tại x = 5, dự đoán là '+fmt(5*w+25*b)+'.',w,b)}
 frame(4,'Đoạn đỏ là phần dư. MSE lấy trung bình bình phương các độ lệch này.',w,b)
 return f
 },(d,p,k,f)=>{
 d.view(-13,17,2.02,13.35);grid(d);d.hint('Kéo điểm vàng theo chiều dọc để thay nhãn y.')
 const xy=(x,y)=>[-5+x*1.96,.24+y*.47,0]
 d.line(xy(0,0),xy(0,10.4),.045,gold);d.line(xy(0,0),xy(5.15,0),.045,gold)
 for(let i=0;i<=10;i+=2)d.tag(-5.4,.24+i*.47,0,i,.37)
 path3(d,range(31).map(i=>xy(i/6,i/6*f.w+sq(i/6)*f.b)),aqua,.069)
 f.ys.forEach((y,i)=>{
 const [x,h]=xy(i+1,y)
 d.tag(x,.1,1.25,i+1,.42)
 if(k>=2)d.line([x,h,0],xy(i+1,f.pred[i]),.041,red)
 const g=d.group(x,h,0,i!==4?{}:{plane:'xy',name:'Nhãn mẫu cuối',drop:(_,y)=>d.set('y',(y-.24)/.47,true),click:()=>d.set('y',(p.y+1)%11,true)})
 d.ball(0,0,0,.29,i===4?gold:blue,g);d.tag(0,.56,0,y,.45,snow,ink,g)
 })
 },alias)
})
family='Phân loại và biên quyết định'
const classifier=[
 ['Hồi quy logistic','Logistic regression','Biến điểm tuyến tính thành xác suất và tối thiểu hóa entropy chéo nhị phân.','p = σ(w·x + b)|g = (p − y)·x|w ← w − ηg, b ← b − η(p − y)','Với σ(t) = 1/(1+exp(−t)), đạo hàm của −y log p − (1−y) log(1−p) theo logit bằng p−y. Mỗi bước dùng một mẫu, η = 0,15. Xác suất gần 0,5 thể hiện phân vân của mô hình, không đảm bảo xác suất đã hiệu chỉnh.','Nếu logit bằng 0, p bằng bao nhiêu?',['0','0,5','1'],1,'exp(0) = 1 nên σ(0) = 1/2.'],
 ['Perceptron','Perceptron','Sửa vectơ trọng số mỗi khi mẫu nằm sai phía biên tuyến tính hoặc đúng trên biên.','m = y(w·x + b)|nếu m ≤ 0: w ← w + yx|            b ← b + y','Nhãn dùng −1 và +1. Quy tắc cập nhật đẩy điểm theo chiều tăng biên có dấu. Nếu dữ liệu tách tuyến tính với lề dương và chuẩn đầu vào bị chặn, thuật toán hội tụ sau hữu hạn lần sửa. Trên XOR, một mặt phẳng không đủ.','Mẫu có y(w·x+b) = 2 thì làm gì?',['Giữ nguyên','Đảo nhãn','Xóa mẫu'],0,'Biên đã dương nên không cập nhật.'],
 ['SVM tuyến tính','Support vector machine hinge','Tìm siêu phẳng có lề lớn bằng mất mát bản lề và phạt chuẩn trọng số.','m = y(w·x + b)|w ← (1 − ηλ)w|nếu m < 1: w += ηyx, b += ηy','Với mục tiêu λ‖w‖²/2 + max(0,1−m), điểm đã đúng lớp nhưng nằm trong lề vẫn tạo lực đẩy. Mô phỏng dùng một lượt dưới gradient với η = 0,15 và λ = 0,2. Đây là quá trình tối ưu sơ bộ, chưa phải nghiệm đối ngẫu tối ưu.','Điểm có m = 0,6 chịu mất mát bao nhiêu?',['0','0,4','1,6'],1,'max(0,1−0,6) = 0,4.'],
 ['SVM với nhân RBF','Kernel SVM radial','Thay tích vô hướng bằng độ tương tự Gaussian để tạo đường phân chia phi tuyến.','K(a,b) = exp(−γ‖a−b‖²)|g = Σ αᵢ yᵢ K(xᵢ,x)|αᵢ ← 0,97αᵢ + η·I[mᵢ < 1]','Khai triển w trong không gian đặc trưng theo các mẫu. Mỗi lần cập nhật dưới gradient của hinge, co mọi hệ số cũ với 1−ηλ = 0,97 rồi cộng 0,15 cho hệ số của mẫu hiện tại nếu biên nhỏ hơn 1. Dùng b cố định bằng 0. Đây là một lượt tối ưu trong không gian nhân, không giải đầy đủ bài toán đối ngẫu.','Tăng γ làm vùng ảnh hưởng của một mẫu thế nào?',['Rộng hơn','Không đổi','Hẹp hơn'],2,'Với khoảng cách dương cố định, exp(−γd²) giảm khi γ tăng.'],
 ['Phân biệt tuyến tính LDA','Linear discriminant analysis','Giả sử hai lớp Gaussian dùng chung ma trận hiệp phương sai. Hiệu hai điểm log tạo biên tuyến tính.','μₖ = trung bình lớp k|Σ = hiệp phương sai gộp|gₖ = −½d²Σ(x, μₖ) + log πₖ','Dùng ước lượng hợp lý cực đại cho hiệp phương sai gộp và cộng 0,2I để ổn định phép đảo. Với hai tiên nghiệm bằng nhau, ta chọn lớp gần hơn theo khoảng cách Mahalanobis. Hạng xᵀΣ⁻¹x triệt tiêu khi lấy hiệu nên biên tuyến tính.','Hai lớp trong LDA chia sẻ đại lượng nào?',['Trung bình','Hiệp phương sai','Nhãn'],1,'Cùng ma trận hiệp phương sai cho phép triệt tiêu hạng bậc hai.'],
 ['Phân biệt bậc hai QDA','Quadratic discriminant analysis','Cho mỗi lớp một ma trận hiệp phương sai riêng để mô hình hóa đám mây khác hình dạng.','μₖ, Σₖ = ước lượng từng lớp|q = d²Σₖ(x, μₖ) + log det Σₖ|gₖ = −q/2 + log πₖ','Ma trận riêng làm tăng số tham số theo bậc hai của số chiều. Hạng log định thức phạt lớp có độ phân tán lớn. Dùng 0,2I để tránh ma trận suy biến. Biên có thể là đường cong, nhưng trở lại tuyến tính nếu hai hiệp phương sai bằng nhau.','Khi ít mẫu và nhiều chiều, QDA dễ gặp gì?',['Ma trận suy biến','Thiếu nhãn dự đoán','Luôn khớp tốt'],0,'Hạng của hiệp phương sai mẫu không vượt số mẫu trong lớp trừ một.'],
 ['Naive Bayes Gaussian','Gaussian NB','Tách mật độ mỗi lớp thành tích các mật độ một chiều theo giả thiết độc lập có điều kiện.','ước lượng μ, σ² cho từng lớp|gₖ = log πₖ + Σ log p(xⱼ ∣ k)|chọn lớp có g lớn nhất','Mỗi đặc trưng có phân phối chuẩn riêng cho từng lớp. Đây là QDA với ma trận hiệp phương sai chéo. Dùng log để chuyển phép nhân thành cộng và cộng 0,2 vào phương sai nhằm tránh chia cho 0. Hai đặc trưng tương quan mạnh có thể khiến bằng chứng bị tính hai lần.','Giả thiết độc lập áp dụng khi nào?',['Khi đã biết lớp','Với mọi mẫu','Khi bỏ nhãn'],0,'Điều kiện là lớp đã cho. Từng cặp đặc trưng không nhất thiết độc lập biên.']
]
const data=[[-3,-1],[-2,1],[-1,-1],[1,.5],[2,-1],[3,1.5]]
const query=[param('x','x',1,-4,4,.5),param('z','z',1,-2,2,.5)]
function field(d,p,k,f){
 d.view(-7,39,1.03,13.65);grid(d);d.hint('Kéo viên vàng trên lưới để phân loại điểm mới.')
 const score=f.score
 for(let i=-8;i<=8;i++)for(let j=-4;j<=4;j++){
 const v=score(i/2,j/2),h=.07+Math.min(1.2,abs(v)*.34)
 d.box(i*.6,h/2,j*.59,.57,h,.56,v===0?'#9ba4a0':v<0?'#578fcc':'#e78166')
 }
 data.forEach(([x,z],i)=>{
 const h=1.78+(f.focus===i?.36:0)
 d.line([x*1.2,0,z*1.18],[x*1.2,h,z*1.18],.036,ink)
 d.ball(x*1.2,h,z*1.18,.23,i<3?'#1240b7':'#cc2812')
 if(f.focus===i)d.tag(x*1.2,h+.64,z*1.18,'Mẫu '+(i+1),.44)
 })
 let g=d.group(p.x*1.2,1.92,p.z*1.18,{name:'Điểm cần dự đoán',drop:(x,y,z)=>d.set({x:x/1.2,z:z/1.18},null,true),click:()=>d.set('x',-p.x,true)})
 d.cyl(0,-.7,0,.054,1.55,gold,g);d.ball(0,0,0,.34,gold,g)
 d.tag(0,.62,0,f.guess,.47,ink,snow,g)
}
classifier.forEach(([title,alias,intro,code,deep,q,ans,ok,why],j)=>{
 add(57+j,title,intro,'Ba mẫu xanh thuộc lớp A, ba mẫu đỏ thuộc B.|Màu ô chỉ lớp dự đoán. Độ cao mã hóa độ lớn điểm số có giới hạn.|Di chuyển điểm vàng qua biên và so hai phía.',code,deep+'\nDữ liệu (x,z) của lớp A là (−3,−1), (−2,1), (−1,−1). Lớp B có (1; 0,5), (2; −1), (3; 1,5). Điểm g dương chọn B, âm chọn A. Khi bằng 0, mô phỏng báo hòa.\nThực hành. Xét hai điểm (0, 1) và (0, −1). So kết quả với các phương pháp lân cận. Không dùng chính sáu mẫu học để kết luận thuật toán nào tổng quát tốt hơn.',[q,ans,ok,why],query,({x,z})=>{
 let f=[]
 function emit(line,msg,fn,focus=-1){
 const v=fn(x,z),guess=v>0?'B':v<0?'A':'Hòa'
 f.push(step(line,msg,['g = '+fmt(v),j===0?'P(B) = '+fmt(1/(1+exp(-v))):'Dự đoán '+guess],{score:fn,focus,guess}))}
 emit(0,'Mặt lưới chưa có quyết định. Các quả cầu là mẫu học.',()=>0)
 if(j<4){
 let w=0,u=0,b=0,alpha=data.map(()=>0)
 for(let i=0;i<6;i++){
 const [a,c]=data[i],y=i<3?-1:1
 const fn=f.at(-1).score,v=fn(a,c),m=y*v
 let s=j===0?.15*(+(y>0)-1/(1+exp(-v))):j===1?+(m<=0)*y:.15*y*+(m<1)
 if(j>=2){w*=.97;u*=.97}
 w+=s*a;u+=s*c;b+=s;alpha=alpha.map((h,k)=>.97*h+(k===i?s:0))
 const make=(w,u,b,alpha)=>(x,z)=>j===3?sum(data.map(([a,c],k)=>alpha[k]*exp(-.55*(sq(a-x)+sq(c-z))))):x*w+z*u+b
 emit(1,'Mẫu '+(i+1)+' có điểm trước cập nhật '+fmt(v)+'. '+(j===0?'Hiệu chỉnh theo sai lệch xác suất.':'Biên có dấu m = '+fmt(m)+'.'),fn,i)
 emit(2,j===3?'Cập nhật khai triển nhân RBF với γ = 0,55.':'w = ('+fmt(w)+' | '+fmt(u)+'), b = '+fmt(b)+'.',make(w,u,b,alpha),i)
 }
 }else{
 const mu=[],cov=[]
 for(let i=0;i<2;i++){
 let a=data.slice(i*3,i*3+3),x=mean(a.map(v=>v[0])),z=mean(a.map(v=>v[1]));mu.push([x,z]);cov.push([mean(a.map(v=>sq(v[0]-x)))+.2,mean(a.map(v=>sq(v[1]-z)))+.2,j===6?0:mean(a.map(v=>(v[0]-x)*(v[1]-z)))])
 emit(0,'Tâm lớp '+(i?'B':'A')+' có x = '+fmt(x)+', z = '+fmt(z)+'.',()=>0,i*3)
 }
 if(j===4)cov[0]=cov[1]=cov[0].map((v,i)=>(v+cov[1][i])/2)
 function g(i,x,z){const [a,b,c]=cov[i],det=a*b-c*c,t=x-mu[i][0],u=z-mu[i][1];return -.5*(log(det)+(b*t*t+a*u*u-2*c*t*u)/det)}
 emit(1,'Ước lượng độ phân tán với hai tiên nghiệm bằng nhau.',(x,z)=>g(1,x,z)-g(0,x,z))
 emit(2,'Lấy g(B) trừ g(A). Màu xanh chỉ lớp A, đỏ chỉ lớp B.',f.at(-1).score)
 }
 return f
 },field,alias)
})
add(64,'Naive Bayes đa thức','Bộ lọc thư rác có thể dùng tần suất từ để tính tỉ số xác suất giữa hai lớp.','Từ điển gồm “quà”, “họp” và “mai”.|Làm trơn mỗi số đếm bằng cách cộng 1.|Cộng bằng chứng theo số lần xuất hiện từng từ.','P(t∣c) = (Nₜ꜀ + 1)/(N꜀ + 3)|s = log P(rác)/P(thường)|s += nₜ log [P(t∣rác)/P(t∣thường)]|chọn rác nếu s > 0','Kho từ của thư rác có số đếm [8, 1, 1], thư thường [1, 6, 3]. Giả sử hai lớp có tiên nghiệm bằng nhau. Với thư chứa một từ “quà”, tỉ số hợp lý là (9/13)/(2/13) = 4,5. Mỗi lần lặp lại từ này làm tăng log odds thêm ln(4,5).\nLàm trơn Laplace tránh việc một từ chưa gặp triệt tiêu xác suất của cả văn bản. Mô hình bỏ thứ tự từ và giả định các lần sinh từ độc lập khi đã biết lớp và độ dài. Thử xem bao nhiêu lần “họp” sẽ lấn át hai lần “quà”.',['Xác suất “quà” trong lớp rác sau làm trơn là gì?',['8/10','9/13','8/13'],1,'Cộng một cho từ đang xét và cộng kích thước từ điển vào mẫu số.'],[param('x','Quà',2,0,6),param('y','Họp',1,0,6)],({x,y})=>{
 let s=0,counts=[x,y,1],f=[]
 const emit=(l,msg,i)=>f.push(step(l,msg,['Log odds '+fmt(s),s>0?'Rác':s<0?'Thường':'Hòa'],{counts,i}))
 emit(0,'Thư có một từ “mai”. Kéo hai cột đầu để sửa số đếm.',-1)
 emit(1,'Hai tiên nghiệm bằng nhau nên log odds ban đầu là 0.',-1)
 counts.forEach((v,i)=>{let u=v*log([9/2,2/7,2/4][i]);s+=u;emit(2,'Từ “'+['quà','họp','mai'][i]+'” đóng góp '+fmt(u)+' vào log odds.',i)})
 emit(3,'Xác suất thư rác theo mô hình là '+fmt(1/(1+exp(-s)))+'.',-1);return f
},(d,p,k,f)=>{
 grid(d);d.hint('Kéo hai cột đầu lên xuống để sửa số lần xuất hiện.')
 f.counts.forEach((n,i)=>{let x=(i-1)*3.3;pillar(d,x,0,n,i===f.i?gold:colors[i],n,i===2?{}:{name:'Số từ',plane:'xy',drop:(_,y)=>d.set(i?'y':'x',n+y*2,true),click:()=>d.set(i?'y':'x',(n+1)%7,true)},.54);d.tag(x,.25,1.8,['quà','họp','mai'][i],.51)})
},'Multinomial Naive Bayes')
family='Cây quyết định và học tổ hợp'
const train=[[1,3,0],[2,1,0],[3,4,1],[4,2,0],[5,5,1],[6,4,1],[7,2,1],[8,3,1]]
function treeScene(d,p,k,f){
 d.view(-8,23,1.69,13.6);grid(d);d.hint('Kéo nút vàng dọc theo hàng để đổi đặc trưng x.')
 const branches=f.branches
 branches.forEach((a,i)=>{
 let x=(i-(branches.length-1)/2)*(10.65/branches.length),w=4.65/branches.length
 let yes=p[a.axis?'z':'x']<=a.t
 d.box(x,.12,-1.1,2*w,.24,2.1,'#325b64')
 d.line([x,3.23,-1.22],[x,.1,-1.22],.076,ink)
 for(let sign of [-1,1]){
 let xx=x+sign*w*.68,h=1.27,val=sign===-1?a.l:a.r
 d.line([x,3.23,-1.22],[xx,h,-.67],.066,yes===(sign===-1)?gold:'#c4aa84')
 d.ball(xx,h,-.67,.36,yes===(sign===-1)?gold:colors[sign===-1?0:1])
 d.tag(xx,h+.02,-.39,fmt(val),.46)
 }
 d.tag(x,3.32,-1.22,(a.axis?'z':'x')+' ≤ '+fmt(a.t),.48,snow,i===f.active?red:tealColor)
 })
 for(let i=1;i<=8;i++){let x=(i-4.5)*1.32;d.cyl(x,.23,1.87,.33,.46,train[i-1][2]?red:blue);d.tag(x,.13,2.72,i,.38)}
 const g=d.group((p.x-4.5)*1.32,1.08,1.87,{name:'Mẫu thử',drop:x=>d.set('x',x/1.32+4.5,true),click:()=>d.set('x',p.x%8+1,true)})
 d.ball(0,0,0,.38,gold,g);d.tag(0,.67,0,'x = '+p.x,.42)
}
const tealColor='#16665f'
const treeParams=[param('x','x',4,1,8),param('z','z',3,1,5)]
const treeInfo=[
 ['CART và chỉ số Gini','Tìm một ngưỡng nhị phân làm độ hỗn tạp có trọng số của hai nút con nhỏ nhất.','Gini = 1 − Σ pₖ²|thử các ngưỡng giữa hai mẫu|J = Σ (nᵢ/n) Gini(i)|giữ ngưỡng có J nhỏ nhất','Với tỉ lệ lớp 1 là p, Gini nhị phân bằng 2p(1−p). Tại nút gốc p = 5/8 nên Gini là 30/64. Khi x ≤ 4,5, bên trái có 1 dương trong 4 còn bên phải toàn dương, Gini có trọng số bằng 0,1875. Cây sâu tiếp tục chia đệ quy và thường cần cắt tỉa.','Gini của nút có p = 0,5?',['0,25','0,5','1'],1,'1 − 0,5² − 0,5² = 0,5.'],
 ['ID3 và entropy','Đo lượng thông tin thu được sau khi chọn một thuộc tính nhị phân.','H = −Σ pₖ log₂ pₖ|tạo thuộc tính x ≤ t|gain = H(gốc) − Σ pᵢ H(i)|chọn gain lớn nhất','ID3 nguyên bản làm việc với thuộc tính rời rạc. Ở đây mỗi ngưỡng được mã hóa thành một thuộc tính đúng hoặc sai. Quy ước 0 log 0 = 0. Nút thuần có entropy bằng 0. Thuộc tính nhiều giá trị có thể được ưu ái quá mức, C4.5 dùng gain ratio để giảm thiên lệch này.','Entropy nhị phân lớn nhất là bao nhiêu bit?',['0','1','2'],1,'Hai khả năng đồng xác suất cho entropy log₂ 2 = 1.'],
 ['Bagging','Lấy mẫu có hoàn lại nhiều lần, học các cây riêng rồi bỏ phiếu để giảm phương sai.','lặp qua mẫu bootstrap|học cây một lần chia|phiếu = Σ dự đoán|chọn đa số','Mỗi cây dùng 8 lần rút từ 8 mẫu, nên có thể lặp chỉ số. Xác suất một quan sát bị bỏ ngoài bằng (7/8)⁸ ≈ 0,344. Những mẫu ngoài túi giúp ước lượng sai số mà không dùng tập kiểm thử. Nếu các cây quá tương quan, lợi ích giảm phương sai sẽ nhỏ.','Bootstrap cho phép một mẫu xuất hiện mấy lần?',['Chỉ 1','Luôn 2','0 hoặc nhiều'],2,'Mỗi lần rút đều trả lại mẫu.'],
 ['Rừng ngẫu nhiên','Random Forest kết hợp lấy mẫu có hoàn lại với chọn ngẫu nhiên tập đặc trưng tại nút.','rút mẫu có hoàn lại|lấy một đặc trưng x hoặc z|chia theo Gini nhỏ nhất|bỏ phiếu các cây','Minh họa dùng ba cây sâu 1, mỗi nút chọn một trong hai đặc trưng theo dãy rút cố định x, z, x. Đặt mtry = 1 giúp các cây bớt giống nhau. Nếu phương sai mỗi cây là σ² và tương quan cặp là ρ, trung bình B cây có phương sai σ²[ρ+(1−ρ)/B].','Với hai biến và mtry = 1, mỗi nút thử bao nhiêu biến?',['1','2','3'],0,'Ngưỡng vẫn được tối ưu trên biến đã rút.'],
 ['AdaBoost','Tăng trọng số các quan sát bị phân loại sai để cây tiếp theo tập trung vào chúng.','ε = Σ wᵢ I[sai]|α = ½ log((1−ε)/ε)|wᵢ *= exp(−αyᵢhᵢ), chuẩn hóa|lấy dấu của Σ αh(x)','Dùng nhãn ±1 và cây một lần chia, tối thiểu hóa lỗi phân loại có trọng số. Ở vòng 1 có thể tách sai 1 trong 8 điểm. Với ε = 1/8, α = ln(7)/2 ≈ 0,973. Mẫu sai nhận một nửa khối lượng sau khi chuẩn hóa. Thuật toán dễ nhạy cảm với nhãn nhiễu.','Nếu ε = 0,5 thì α bằng?',['1','0','−1'],1,'Logarit của 1 bằng 0, cây bỏ phiếu không trọng lượng.'],
 ['Gradient Boosting','Học từng cây trên phần dư của mô hình hiện tại để giảm lỗi bình phương.','F₀ = trung bình y|rᵢ = yᵢ − F(xᵢ)|khớp cây h vào r|F ← F + ηh','Với mất mát (y−F)²/2, phần dư chính là gradient âm theo dự đoán. Tại mỗi lá, giá trị tối ưu là trung bình phần dư. Ở đây hồi quy trên nhãn 0 và 1 với tốc độ 0,5. Đầu ra là điểm hồi quy, chưa phải xác suất được hiệu chỉnh. Thử so với mô hình chỉ có một cây.','Nếu y = 1, F = 0,6 thì gradient âm là?',['−0,4','0,6','0,4'],2,'Gradient theo F là F−y nên hướng giảm là y−F.'],
 ['XGBoost và độ lợi','Dùng đạo hàm bậc hai của hàm mất mát để ước lượng giá trị lá có phạt L2.','G = Σ(F−y), H = n tại lá|w = −G/(H+λ)|gain = ½(Σ Gᵢ²/(Hᵢ+λ) − G²/(H+λ))|F ← F + ηw','Trong ví dụ mất mát bình phương, Hessian từng mẫu bằng 1. Đặt λ = 1, γ = 0, η = 0,5. Xét tất cả ngưỡng và chọn mức giảm mục tiêu lớn nhất. Cây chỉ có một lần chia để nhìn rõ trọng số lá. Không mô phỏng các tối ưu hệ thống như histogram hay phân tán.','Với G = −3, H = 2, λ = 1 thì w bằng?',['1','1,5','−1'],0,'−G/(H+λ) = 3/3 = 1.']
]
treeInfo.forEach(([title,intro,code,detail,q,ans,ok,why],j)=>{
 add(65+j,title,intro,'Dùng 8 mẫu có hai đặc trưng x, z và nhãn 0 hoặc 1.|Nút gốc ghi điều kiện. Nhánh trái áp dụng khi điều kiện đúng.|Theo dõi đường vàng và giá trị lá.',code,detail+'\nBảng dữ liệu theo thứ tự x = 1,…,8. Giá trị z lần lượt là 3,1,4,2,5,4,2,3. Nhãn là 0,0,1,0,1,1,1,1. Chấm xanh là 0 và đỏ là 1. Các cây dùng ngưỡng giữa hai giá trị liên tiếp. Nếu hai ngưỡng cùng điểm, chọn ngưỡng gặp trước.\nThử thay đổi x khi giữ z = 3. So với dự đoán khi z = 1. Biến nào thật sự được dùng trong các nút chia?',[q,ans,ok,why],treeParams,p=>{
 const f=[],all=range(8),branches=[],target=train.map(v=>v[2]),w=all.map(()=>1/8),pred=all.map(()=>mean(target))
 const result=(a,i=-1)=>(i<0?p[a.axis?'z':'x']:train[i][a.axis])<=a.t?a.l:a.r
 const imp=r=>j===1?-[r,1-r].reduce((s,z)=>s+(z?z*Math.log2(z):0),0):2*r*(1-r)
 let score=j>=5?mean(target):0
 function emit(line,msg,bs,s){f.push(step(line,msg,s,{branches:[...bs],active:bs.length-1}))}
 for(let round=0;round<(j<2?1:3);round++){
 let ids=j===2||j===3?[[0,0,1,2,3,5,6,7],[0,1,1,3,4,4,7,7],[1,2,2,4,5,6,6,7]][round]:all
 let best=null
 for(let axis of (j<2?[0]:j===3?[round%2]:[0,1])){
 let xs=[...new Set(ids.map(i=>train[i][axis]))].sort((x,y)=>x-y)
 for(let u=1;u<xs.length;u++){
 const t=(xs[u]+xs[u-1])/2,part=[ids.filter(i=>train[i][axis]<=t),ids.filter(i=>train[i][axis]>t)],a={axis,t};let cost=0
 part.forEach((ii,n)=>{
 const n1=sum(ii.map(i=>w[i]*target[i])),tot=sum(ii.map(i=>w[i])),r=n1/tot,g=sum(ii.map(i=>target[i]-pred[i])),h=ii.length+(j===6?1:0)
 a[n?'r':'l']=j>=5?g/h:+(r>.5)
 cost+=j<4?tot*imp(r):j===4?Math.min(n1,tot-n1):-g*g/h
 })
 if(j<2)emit(2,'Thử x ≤ '+fmt(t)+'. Hai lá lần lượt dự đoán '+a.l+' và '+a.r+'.',[a],[j?'Gain '+fmt(imp(5/8)-cost):'Gini '+fmt(cost)])
 if(!best||cost<best.cost-1e-10)best={...a,cost}
 }}
 const b=best,h=result(b);branches.push(b)
 if(j<2){emit(3,'Chọn x ≤ '+fmt(b.t)+' cho độ hỗn tạp còn lại nhỏ nhất.',branches,['Dự đoán '+h]);break}
 if(j===2||j===3){
 score+=h;emit(0,'Cây '+(round+1)+' dùng các mẫu '+ids.map(i=>i+1).join(', ')+'.',branches,['Cây '+(round+1)])
 emit(2,'Nút chia theo '+(b.axis?'z':'x')+' cho phiếu '+h+'.',branches,['Phiếu 1 = '+score])
 }else if(j===4){
 const alpha=.5*log((1-b.cost)/Math.max(1e-9,b.cost));score+=alpha*(2*h-1)
 emit(0,'Lỗi phân loại có trọng số bằng '+fmt(b.cost)+'.',branches,['α = '+fmt(alpha)])
 all.forEach(i=>w[i]*=exp(result(b,i)===target[i]?-alpha:alpha));const norm=sum(w);all.forEach(i=>w[i]/=norm)
 emit(2,'Đã chuẩn hóa. Trọng số mẫu lớn nhất là '+fmt(Math.max(...w))+'.',branches,['Điểm '+fmt(score)])
 }else{
 const gain=(-b.cost-sq(sum(all.map(i=>target[i]-pred[i])))/(8+(j===6?1:0)))/2
 emit(2,'Cây '+(round+1)+' có độ lợi '+fmt(gain)+' trước khi nhân tốc độ học.',branches,['F = '+fmt(score)])
 score+=.5*h;all.forEach(i=>pred[i]+=.5*result(b,i));emit(3,'Cộng một nửa giá trị lá vào dự đoán hiện tại.',branches,['F = '+fmt(score),'MSE '+fmt(mean(pred.map((v,i)=>sq(target[i]-v))))])
 }
 }
 if(j>=2&&j<=4)emit(3,'Tổng hợp ba cây theo '+(j===4?'dấu của tổng có trọng số.':'phiếu đa số.'),branches,['Dự đoán '+(+(score>(j===4?0:1.5)))])
 return f
 },treeScene,['Decision Tree','Information gain','Bootstrap aggregation','Random Forest','Adaptive Boosting','GBDT','Extreme Gradient Boosting'][j])
})
family='Phân cụm và ước lượng mật độ'
const clusterData=[
 ['K-means','Tối thiểu hóa tổng bình phương khoảng cách đến tâm gần nhất bằng cách luân phiên gán và cập nhật.','chọn 2 tâm|gán về tâm gần nhất|tâm ← trung bình các điểm|lặp đến khi nhãn không đổi','Với nhãn cố định, tâm tối ưu là trung bình cộng vì đạo hàm của tổng bình phương sai lệch bằng 0 tại đó. Hai bước đều không tăng mục tiêu. Kết quả có thể là cực tiểu địa phương. Đặt tâm đầu ở (−2, 0) và (2, 0). Quy ước giữ tâm cũ nếu cụm rỗng.','Tâm của 2 và 6 trên trục số?',['2','4','6'],1,'Trung bình cộng là 4.'],
 ['DBSCAN','Xác định vùng dày đặc bằng bán kính ε và số láng giềng tối thiểu, cho phép điểm nhiễu.','N = láng giềng trong ε|lõi nếu số điểm ≥ 3|mở rộng từ từng lõi|đánh dấu nhiễu còn lại','Dùng khoảng cách Euclid với ε = 1,65 và minPts = 3 gồm cả chính điểm đang xét. Điểm biên được gán cụm nếu nằm gần lõi, nhưng không tự mở rộng cụm. Điểm biên thuộc nhiều cụm được gán theo thứ tự duyệt. Mật độ các cụm rất khác nhau làm việc chọn một ε chung khó khăn.','Có hai điểm khác trong bán kính thì điểm xét là gì?',['Lõi','Nhiễu','Luôn là biên'],0,'Đếm cả chính nó được 3.'],
 ['Phân cụm phân cấp','Bắt đầu từ các cụm đơn và gộp hai cụm có khoảng cách liên kết đơn nhỏ nhất.','mỗi mẫu là một cụm|D(A,B) = min d(a,b)|gộp cặp có D nhỏ nhất|dừng khi còn 2 cụm','Liên kết đơn dùng cặp gần nhất giữa hai cụm. Cách này có thể nối hai vùng xa qua chuỗi điểm trung gian. Liên kết đầy đủ thay min bằng max, có xu hướng thích cụm gọn. Mô phỏng lưu quan hệ gộp bằng các cạnh, tương ứng cắt cây phân cấp khi còn hai nhóm.','Có 8 điểm, cần mấy lần gộp để còn 2 cụm?',['4','6','7'],1,'Mỗi lần gộp giảm đúng một cụm.'],
 ['Hỗn hợp Gaussian và EM','Mỗi mẫu có xác suất thuộc từng thành phần Gaussian. EM luân phiên ước lượng trách nhiệm và tham số.','E: rᵢₖ ∝ πₖ exp(−d²/2)|chuẩn hóa r theo k|M: μₖ = Σrᵢₖxᵢ / Σrᵢₖ|πₖ = Σrᵢₖ/n','Mô hình có hai phân phối chuẩn với ma trận hiệp phương sai cố định I. Trách nhiệm là xác suất hậu nghiệm thuộc thành phần k. Khác với K-means, mọi điểm đóng góp vào cả hai tâm. Màu biểu diễn thành phần có xác suất lớn hơn, độ cao biểu diễn mức chắc chắn. Khởi tạo khác có thể cho cực trị khác nhau.','Tổng trách nhiệm của một điểm bằng mấy?',['0','1','2'],1,'Đó là một phân phối xác suất theo các thành phần.'],
 ['Mean Shift','Đưa một điểm dò về đỉnh mật độ bằng cách lặp trung bình có trọng số theo khoảng cách.','chọn tâm dò m|wᵢ = exp(−d²/(2h²))|m ← Σwᵢxᵢ / Σwᵢ|lặp đến khi dịch chuyển nhỏ','Dùng nhân Gaussian với băng thông h = 1,25. Vectơ từ vị trí hiện tại đến trung bình mới cùng hướng với gradient ước lượng mật độ. Một điểm dò chỉ cho một đỉnh cục bộ. Muốn phân cụm cần khởi chạy từ nhiều điểm rồi hợp nhất các đỉnh gần nhau. Băng thông lớn có thể làm mất đỉnh nhỏ.','Điểm càng xa tâm dò thì trọng số thế nào?',['Càng cao','Càng thấp','Bằng nhau'],1,'Khoảng cách bình phương xuất hiện trong số mũ âm.']
]
clusterData.forEach(([title,intro,code,detail,q,ans,ok,why],j)=>{
 add(72+j,title,intro,j===4?'Dùng 7 điểm cố định và một tâm dò màu vàng.|Tính trọng số từ tâm đến từng điểm.|Xem quỹ đạo tiến tới đỉnh mật độ.':'Bắt đầu với hai đám điểm và một mẫu màu vàng.|So sánh các cụm ở từng bước theo màu chân đế.|Thử đưa điểm vàng vào khoảng giữa hai đám.',code,detail+'\nBảy mẫu cố định trên mặt phẳng (x,z) là (−3;−1), (−2;−1), (−2;0), (−3;0,5), (2;0), (3;0), (2;1). Kéo viên vàng để thay đổi thí nghiệm.\nBài tập. Dự đoán điều gì xảy ra ở (0;0) khi hai vùng gần như đối xứng. So sánh tác động của một ngoại lệ với K-means và DBSCAN.',[q,ans,ok,why],query,({x,z})=>{
 const pts=[[-3,-1],[-2,-1],[-2,0],[-3,.5],[2,0],[3,0],[2,1]]
 if(j!==4)pts.push([x,z])
 const d2=(a,b)=>sq(a[0]-b[0])+sq(a[1]-b[1]),f=[],n=pts.length,ids=range(n)
 let centers=[[-2,0],[2,0]],labels=ids.map(()=>-1),edges=[],heights=ids.map(()=>.4)
 const emit=(l,m,s)=>f.push(step(l,m,s,{pts,labels:[...labels],centers:[...centers],edges:[...edges],heights:[...heights]}))
 if(j===0||j===3){
 let pri=[.5,.5];emit(0,'Khởi tạo hai tâm. Hai cụm có cùng mức ưu tiên.',['K = 2'])
 for(let i=0;i<8;i++){
 let r=pts.map(a=>{let [u,v]=centers.map((b,t)=>pri[t]*exp(-d2(a,b)/2)),s=j===0?+(v>u):v/(u+v);return [1-s,s]})
 const old=labels;labels=r.map(v=>+(v[1]>.5));heights=r.map(v=>.3+abs(v[0]-v[1])*.84)
 const cost=()=>sum(pts.map((v,m)=>d2(v,centers[labels[m]])))
 emit(1,j===0?'Gán mỗi điểm cho tâm gần nhất.':'Xác suất điểm vàng thuộc cụm đỏ là '+fmt(r.at(-1)[1])+'.',['Vòng '+(i+1),j===0?'SSE '+fmt(cost()):'P(đỏ) '+fmt(r.at(-1)[1])])
 centers=centers.map((v,c)=>{let w=r.map(a=>a[c]);return sum(w)?[0,1].map(t=>dot(w,pts.map(a=>a[t]))/sum(w)):v})
 if(j===3)pri=centers.map((_,c)=>mean(r.map(a=>a[c])))
 emit(j===3?3:2,j===0?'Di chuyển tâm đến trung bình các điểm cùng cụm.':'Cập nhật hai tâm và trọng số hỗn hợp.',['Vòng '+(i+1),j===0?'SSE '+fmt(cost()):'π đỏ '+fmt(pri[1])])
 if(j===0&&labels.every((v,i)=>v===old[i])){emit(3,'Không có điểm đổi cụm. Thuật toán dừng.',['SSE '+fmt(cost())]);break}
 }
 }else if(j===1){
 centers=[];const neighbors=pts.map(a=>ids.filter(i=>d2(a,pts[i])<=1.65**2)),core=i=>neighbors[i].length>=3;let c=0
 emit(0,'Tính số láng giềng của từng điểm, kể cả chính nó.',['ε = 1,65','minPts = 3'])
 heights=ids.map(i=>core(i)?1.15:.34)
 emit(1,'Các cột cao là điểm lõi.',['Lõi '+ids.filter(core).length])
 for(let i of ids)if(core(i)&&labels[i]===-1){
 let queue=[i];labels[i]=c
 for(const u of queue){for(const v of neighbors[u])if(labels[v]<0){labels[v]=c;edges.push([pts[u],pts[v]]);if(core(v))queue.push(v)}
 emit(2,'Mở rộng cụm từ điểm lõi thứ '+(u+1)+' trong danh sách mẫu.',['Cụm '+(c+1)])}
 c++}
 emit(3,'Các chân đế xám còn lại biểu thị nhiễu.',['Cụm '+c,'Nhiễu '+labels.filter(v=>v<0).length])
 }else if(j===2){
 centers=[];labels=ids;emit(0,'Bắt đầu với tám cụm riêng biệt.',['Cụm 8'])
 for(let t=8;t>2;t--){let v=Infinity,u,m
 for(let i of ids)for(let h of ids)if(labels[i]!==labels[h]&&d2(pts[i],pts[h])<v){u=i;m=h;v=d2(pts[i],pts[h])}
 edges.push([pts[u],pts[m]]);labels=labels.map(i=>i===labels[m]?labels[u]:i)
 emit(2,'Gộp qua cạnh nối mẫu '+(u+1)+' và '+(m+1)+'.',['Cụm '+(t-1),'D '+fmt(sqrt(v))])}
 }else{
 centers=[[x,z]];emit(0,'Đặt tâm dò vàng ở vị trí ban đầu.',['h = 1,25'])
 for(let t=1;t<=15;t++){
 let a=centers[0],w=pts.map(b=>exp(-d2(a,b)/(2*1.25**2))),b=[0,1].map(q=>dot(w,pts.map(v=>v[q]))/sum(w))
 heights=w.map(v=>.23+v);labels=ids.map(()=>0);centers=[b];edges.push([a,b])
 let delta=sqrt(d2(a,b));emit(2,'Tâm mới có x = '+fmt(b[0])+', z = '+fmt(b[1])+'.',['Vòng '+t,'Dịch '+fmt(delta)])
 if(delta<.01){emit(3,'Dịch chuyển dưới 0,01. Dừng tại đỉnh cục bộ.',['Δ '+fmt(delta)]);break}}
 }
 return f
 },(d,p,k,f)=>{
 grid(d);d.view(-9,47,.55,13.8);d.hint('Kéo viên vàng trên mặt phẳng để chạy lại thí nghiệm.')
 const pos=(v,y)=>[v[0]*1.17,y,v[1]*1.16]
 f.edges.forEach(([a,b])=>d.line(pos(a,.14),pos(b,.14),.055,gold))
 const pick={name:'Điểm di động',drop:(x,y,z)=>d.set({x:x/1.17,z:z/1.16}),click:()=>d.set('x',p.x===4?-4:p.x+.5)}
 f.pts.forEach((v,i)=>{
 const c=f.labels[i]<0?'#879499':[...colors,'#a3a838','#5744c7','#b12b85'][f.labels[i]],h=f.heights[i]
 let g=d.group(...pos(v,0),i===7?pick:{})
 d.cyl(0,h/2,0,.23,h,c,g);d.cyl(0,.1,0,.395,.18,c,g);d.ball(0,h+.18,0,.314,i===7?gold:c,g)
 })
 f.centers.forEach((v,i)=>{
 const g=d.group(...pos(v,0),j===4?pick:{})
 d.cyl(0,.94,0,.06,1.9,gold,g);d.box(0,1.98,0,.61,.59,.61,j===4?gold:colors[i],g)
 d.tag(0,2.48,0,j===4?'m':'μ'+(i+1),.46,snow,ink,g)
 })
 },['Kmeans Lloyd','Density-based clustering','Agglomerative single linkage','GMM expectation maximization','Mean shift'][j])
})
family='Ước lượng và bất định'
add(87,'Hạ gradient ngẫu nhiên','SGD cập nhật tham số từ từng mẫu, thay vì chờ tính hết gradient của toàn bộ tập học.','Mô hình dự đoán hằng số w cho bốn mẫu.|Mỗi bước đi ngược chiều gradient của một mẫu.|So sánh quỹ đạo w với nghiệm trung bình.', 'i = hoán_vị[t]|g = w − yᵢ|w ← w − ηg|J = trung bình (w − y)² / 2','Với bốn quan sát 1, 3, 5, 7 thì nghiệm tối ưu là trung bình 4. Trên một mẫu, gradient ngẫu nhiên w−y dao động quanh gradient đầy đủ w−4 nếu chọn đều độc lập. Mô phỏng dùng hai lượt với hai hoán vị cố định để bạn lặp lại kết quả.\nKhi η = 1, w mới bằng chính nhãn vừa thấy. Bước lớn làm kết quả rất nhạy thứ tự. Hãy giảm η và quan sát sai số cuối mỗi lượt. Trong huấn luyện thực tế thường dùng lô nhỏ để giảm phương sai và tận dụng xử lý song song.',['Nếu η = 1, một bước SGD cho w mới bằng?',['w cũ','yᵢ','0'],1,'w − (w − yᵢ) = yᵢ.'],[param('w','w₀',2,0,8),param('eta','η',.5,.1,1,.1)],({w,eta})=>{
 let f=[],ys=[1,3,5,7],path=[w]
 const put=(l,msg,i)=>f.push(step(l,msg,['w = '+fmt(w),'J = '+fmt(mean(ys.map(v=>sq(v-w)))/2)],{i,ys,path:[...path]}))
 put(0,'Bắt đầu tại w₀. Đường ngang là nghiệm w = 4.',-1)
 for(let i of [2,0,3,1,1,3,0,2]){
 let g=w-ys[i];put(1,'Lấy mẫu y = '+ys[i]+'. Gradient riêng bằng '+fmt(g)+'.',i);w-=eta*g;path.push(w);put(2,'Cập nhật w rồi đo lại lỗi trên cả bốn mẫu.',i)}
 put(3,'Kết thúc hai lượt. Hãy thử thay đổi tốc độ học.',-1);return f
},(d,p,k,f)=>{
 grid(d);d.view(-12,23,1.8,13.7);d.hint('Kéo điểm đầu màu vàng lên xuống để đặt w₀.')
 f.ys.forEach((v,i)=>pillar(d,i*2.4-3.6,-1.75,v,i===f.i?red:blue,v,{},.41))
 const pts=f.path.map((v,i)=>[-4+i, .17+.53*v,1.45])
 d.line([-4.7,2.29,1.45],[4.7,2.29,1.45],.027,aqua);path3(d,pts,ink)
 pts.forEach(([x,y,z],i)=>{const g=d.group(x,y,z,i?{}:{plane:'xy',name:'Khởi tạo',drop:(_,y)=>d.set('w',(y-.17)/.53),click:()=>d.set('w',(p.w+1)%9)});d.ball(0,0,0,i?.17:.34,i?red:gold,g)})
},'SGD stochastic gradient descent')
add(88,'Hồi quy Bayes','Cập nhật cả phân phối của hệ số sau mỗi lần quan sát để theo dõi độ bất định.','Đặt tiên nghiệm chuẩn cho w và phương sai nhiễu bằng 1.|Cộng độ chính xác x² rồi cập nhật trung bình hậu nghiệm.|So sánh độ rộng phân phối trước và sau khi học.','τ = 1 / σ², m = 0|τ′ = τ + x²|m′ = (τm + xy) / τ′|w ∣ D ~ N(m′, 1/τ′)','Với y = wx + ε, ε chuẩn tắc độc lập, nhân mật độ tiên nghiệm Gaussian với hàm hợp lý rồi hoàn thành bình phương cho ta công thức liên hợp trên. Độ chính xác bằng nghịch đảo phương sai.\nNếu m = 0, τ = 1, x = 1 và y = 2, hậu nghiệm có m mới bằng 1 và phương sai 1/2. Phương sai dự đoán tại x* là 1 + x*²/τ, bao gồm cả nhiễu quan sát. Phân biệt nó với phương sai của w.\nThử tăng y cuối. Với x cố định, trung bình thay đổi nhưng phương sai hậu nghiệm không đổi.',['Khi thêm mẫu x = 2, τ tăng bao nhiêu?',['1','2','4'],2,'Phương sai nhiễu bằng 1 nên lượng cộng là x².'],[param('v','σ²',1,.5,3,.5),param('y','y cuối',5,1,8)],({v,y})=>{
 let t=1/v,m=0,f=[]
 const emit=(l,msg)=>f.push(step(l,msg,['m = '+fmt(m),'σ = '+fmt(sqrt(1/t))],{m,t}))
 emit(0,'Đường cong là mật độ tiên nghiệm, trục ngang biểu diễn w.')
 for(let [x,z] of [[1,2],[2,3],[3,y]]){let nt=t+x*x;emit(1,'Quan sát ('+x+'; '+z+'). Độ chính xác mới bằng '+fmt(nt)+'.');m=(t*m+x*z)/nt;t=nt;emit(2,'Cập nhật phân phối. Độ lệch chuẩn hiện là '+fmt(sqrt(1/t))+'.')}
 emit(3,'Phương sai dự đoán tại x = 2 bằng '+fmt(1+4/t)+'.');return f
},(d,p,k,f)=>{
 grid(d);d.hint('Kéo cột vàng lên xuống để sửa y của mẫu cuối.');d.view(-9,20,1.75,13.7)
 path3(d,range(71).map(i=>[-5.2+i*.13,.12+2.7*sqrt(f.t/6.283)*exp(-.5*f.t*sq(i/10-3-f.m)),0]),aqua,.072)
 for(let i=-3;i<=4;i++)d.tag(-5.2+(i+3)*1.3,.12,1.2,i,.39)
 pillar(d,4.85,.2,p.y,gold,p.y,{plane:'xy',name:'Nhãn cuối',drop:(_,y)=>d.set('y',p.y+y*2,true),click:()=>d.set('y',p.y%8+1,true)},.43)
},'Bayesian regression')
})()
