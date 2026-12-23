// Deep learning labs. Small reproducible models expose the intermediate
// quantities without depending on a remote model or a random-number stream.
;(()=>{
const family='Mô hình sinh',diff='Mô hình khuếch tán',graph='Học sâu trên đồ thị',contrast='Học tương phản và đa phương thức'
const {sqrt,exp,log,abs,PI,sin,cos}=Math
const seq=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((s,v)=>s+v,0),mean=a=>sum(a)/a.length
const dot=(a,b)=>sum(a.map((v,i)=>v*b[i])),sigmoid=x=>1/(1+exp(-x))
const fmt=(x,n=3)=>String(+x.toFixed(n)).replace('.',',').replace('-','−')
const num=(name,label,value,min,max,step)=>({name,label,min,max,step,value,slider:true})
const options=(name,label,...options)=>({name,label,value:0,options})
const lesson=(i,props)=>{props.detail=props.detail.join('\n');lessons[i]=props}
const frames=(rows,state)=>rows.map(([line,msg,stats,extra])=>({line,msg,stats,state:{...state,...extra}}))
const dark='#163546',deep='#224e69',steel='#7498aa',sun='#ffbc40',light='#fff6da',ice='#68bfff',coral='#ff8358',green='#36c9a3',violet='#b794ef'
const colors=[ice,green,violet,coral]
function begin(d,hint,elevation=40,level=.63,yaw=-7){
 d.base();d.view(yaw,elevation,level,13.6);d.hint(hint)
 seq(5).forEach(i=>d.box(0,.015,i-2,10.74,.022,.012,'#537e8c'))
}
function label(d,x,y,z,txt,bg=dark,g,h=.46){
 d.tag(x,y,z,String(txt),h,[dark,deep].includes(bg)?light:dark,bg,g)
}
function chain(d,p,c=steel,r=.052){
 for(let j=1;j<p.length;j++)d.line(p[j-1],p[j],r,c)
}
function arrow(d,a,b,c=steel,r=.065){
 d.line(a,b,r,c)
 const theta=Math.atan2(b[2]-a[2],b[0]-a[0])
 for(const side of [-1,1]){
  const ang=theta+side*.52
  d.line([b[0]-.35*cos(ang),b[1],b[2]-.35*sin(ang)],b,r,c)
 }
}
function slider(d,p,key,name,min,max,z=2.23,left=-4.72,right=4.72,keep=false){
 const move=x=>d.set(key,x,keep)
 const g=d.group(left+(p[key]-min)/(max-min)*(right-left),.42,z,{
  name,id:'drag'+key,click:()=>move(p[key]>=max?min:p[key]+(max-min)/4),drop:x=>move(min+(x-left)/(right-left)*(max-min))
 })
 d.box((left+right)/2,.13,z,right-left+.78,.25,.66,dark)
 seq(11).forEach(i=>d.box(left+i*(right-left)/10,.27,z,.045,.04,.42,steel))
 d.box((left+right)/2,.29,z,right-left,.045,.085,steel)
 d.cyl(0,0,0,.345,.42,sun,g);d.cyl(0,.22,0,.23,.046,coral,g)
 label(d,0,.07,.66,name+' '+fmt(p[key]),light,g,.43)
}
function disk(d,x,z,name,value,c,hot=false,opts={},r=.77){
 const g=d.group(x,0,z,opts)
 d.cyl(0,.15,0,r,.29,dark,g)
 d.cyl(0,.41,0,r*.84,.25,hot?sun:c,g)
 d.cyl(0,.58,0,r*.72,.12,deep,g)
 label(d,0,1.11,-.12,name,hot?sun:dark,g)
 label(d,0,.62,.48,value,light,g,.485)
 return g
}
function signal(d,coords,k){
 const [x,y,z]=coords[Math.min(k,coords.length-1)]
 const g=d.group(x,y,z,{id:'signal'});d.ball(0,0,0,.171,sun,g)
}
function net(d,x,z,c,flip=false){
 const layers=[3,2].map((n,i)=>seq(n).map(j=>[x+(i-.5)*(flip?-.75:.75),.97+j*.32,z+(j-(n-1)/2)*.72]))
 for(const a of layers[0])for(const b of layers[1])d.line(a,b,.038,steel)
 for(const layer of layers)for(const pos of layer)d.ball(...pos,.21,c)
 d.box(x,.136,z,1.23,.27,2.43,dark)
}
lesson(153,{
 family,title:'Mã hóa tự biến phân VAE',alias:'Variational Autoencoder · ELBO · reparameterization',
 intro:'Một đầu vào có thể ứng với nhiều mã ẩn. VAE học cả vị trí lẫn độ phân tán của các mã, rồi lấy mẫu để tái tạo dữ liệu.',
 steps:['Bộ mã hóa trả về trung bình μ và độ lệch chuẩn σ.','Ghép nhiễu chuẩn ε vào mã z để gradient đi qua μ và σ.','Cân bằng lỗi tái tạo với độ lệch KL so với phân phối tiên nghiệm.'],
 code:['q(z|x) = N(μ, σ²), p(z) = N(0,1)','z = μ + σ ε','x̂ = 1,2z, R = ½(x − x̂)²','KL = ½(μ² + σ² − 1 − ln σ²)','L = R + KL'],
 detail:[
 'Bộ mã hóa xấp xỉ hậu nghiệm p(z|x) bằng qφ(z|x). Bộ giải mã định nghĩa pθ(x|z). Cận dưới bằng chứng ELBO bằng kỳ vọng log xác suất tái tạo trừ KL(qφ‖p). Tối đa hóa cận này tương đương tối thiểu hóa giá trị đối dấu.',
 'Với nhiễu ε lấy từ N(0,1), phép tái tham số hóa z = μ + σε cho ∂z/∂μ = 1 và ∂z/∂σ = ε. Bài dùng một chiều ẩn, một mẫu nhiễu có thể chọn và bộ giải mã Gauss phương sai 1. R bỏ hằng số ½ ln(2π). L là ước lượng theo một mẫu của âm ELBO sau khi bỏ hằng số.',
 'Ví dụ với đầu vào x = 2, bộ mã hóa trả μ = 1, σ = 0,5. Cố định ε = 1 để đối chiếu từng phép tính.',
 'Bước 1. Lấy mẫu z = 1 + 0,5 × 1 = 1,5. Giải mã được x̂ = 1,2 × 1,5 = 1,8.',
 'Bước 2. Sai số bằng 2 − 1,8 = 0,2 nên R = 0,5 × 0,2² = 0,02. KL = 0,5 × (1 + 0,25 − 1 − ln 0,25) ≈ 0,81815.',
 'Bước 3. Cộng hai phần cho L ≈ 0,83815. Đổi ε thành −1 sẽ làm z đổi thành 0,5 và R thành 0,98. KL giữ nguyên vì phân phối của bộ mã hóa không đổi.',
 'Thử giảm σ. Một bộ mã hóa gần như xác định có thể giảm nhiễu tái tạo, nhưng −ln σ² tăng rất nhanh. Ở chiều ngược lại, nếu bộ giải mã bỏ qua z, hậu nghiệm có thể tiến về tiên nghiệm và KL tiến về 0.',
 'Đọc thêm Kingma và Welling, Auto-Encoding Variational Bayes, ICLR 2014.'
 ],
 quiz:['Giữ μ, σ cố định và đổi ε. Đại lượng nào chắc chắn không đổi?',['Mã z','Độ lệch KL','Giá trị giải mã'],1,'KL trong ví dụ so sánh hai phân phối Gauss. Nó phụ thuộc μ và σ, không phụ thuộc lần lấy mẫu ε.'],
 params:[num('eps','Nhiễu ε',1,-2,2,.25),num('sigma','Độ lệch σ',.5,.25,1.5,.25)],
 sim({eps,sigma}){
  const z=1+sigma*eps,pred=1.2*z,R=.5*(2-pred)**2,v=sigma*sigma,kl=.5*(v-log(v)),loss=R+kl
  return frames([
   [0,'Đầu vào x = 2. Bộ mã hóa cho μ = 1 và σ² = '+fmt(sigma)+'² = '+fmt(v,4)+'.',['x = 2','μ = 1','σ '+fmt(sigma)]],
   [1,'Mã ẩn z = 1 + '+fmt(sigma)+' × ('+fmt(eps)+') = '+fmt(z,4)+'.',['ε '+fmt(eps),'z '+fmt(z,4)]],
   [2,'Giải mã x̂ = 1,2 × ('+fmt(z,4)+') = '+fmt(pred)+'. R = ½(2 − x̂)² ≈ '+fmt(R,5)+'.',['x̂ '+fmt(pred),'R '+fmt(R,5)]],
   [3,'KL = ½('+fmt(v,4)+' − ln '+fmt(v,4)+') ≈ '+fmt(kl,5)+'.',['σ² '+fmt(v,4),'KL '+fmt(kl,5)]],
   [4,'L ≈ '+fmt(R,5)+' + '+fmt(kl,5)+' ≈ '+fmt(loss,5)+'. Đổi ε để so sánh các lần lấy mẫu.',['R '+fmt(R,4),'KL '+fmt(kl,4),'L '+fmt(loss,4)]]
  ],{z,pred,R,kl,loss})
 }
})
models[153]=(d,p,k,{state:s})=>{
 begin(d,'Kéo núm ε để lấy mẫu khác. Nhấn σ để đổi độ phân tán.',40,.72)
 slider(d,p,'eps','ε',-2,2,2.34,-4.6,4.6,true)
 net(d,-3.15,-.65,ice);net(d,3.15,-.65,green,true)
 label(d,-3.17,2.25,-1.23,'Mã hóa');label(d,3.12,2.25,-1.23,'Giải mã')
 disk(d,-4.85,-.65,'x',2,ice,k===0,{name:'Đầu vào',click:()=>d.jump(0)},.64)
 disk(d,4.85,-.65,'x̂',fmt(s.pred),green,k>=2,{name:'Đầu ra',click:()=>d.jump(2)},.66)
 const z=.68*p.eps
 for(const x of [-1,1])d.line([2.76*x,1.23,-.62],[0,1.13,z-.56],.057,k===1?sun:steel)
 d.box(0,.13,-.59,1.56,.25,3.8,dark)
 d.line([0,.64,-2.29],[0,.64,1.05],.067,steel)
 const g=d.group(0,.77,z-.56,{id:'latent',name:'Mã ẩn z',click:()=>d.jump(1),drop:(X,Y,Z)=>d.set('eps',(Z+.56)/.68,true)})
 d.ball(0,0,0,.4,sun,g);label(d,0,.69,0,'z '+fmt(s.z),light,g)
 const h=d.group(-1.8,.46,1.1,{name:'Đổi σ',click:()=>d.set('sigma',p.sigma>=1.5?.25:p.sigma+.25,true)})
 d.box(0,0,0,1.78,.65,.79,violet,h);label(d,0,.5,0,'σ '+fmt(p.sigma),light,h)
 label(d,1.92,.73,1.08,'KL '+fmt(s.kl),k===3?sun:dark)
 signal(d,[[-4.12,.78,-.67],[-1.19,1.16,(z-1.19)/2],[1.26,1.15,(z-1.19)/2],[1.83,1.18,.83],[4.06,.78,-.67]],k)
}

lesson(154,{
 family,title:'Mạng đối sinh GAN',alias:'Generative Adversarial Network · non-saturating loss',
 intro:'Bộ sinh tạo mẫu giả. Bộ phân biệt học cách nhận ra chúng. Quan sát điều gì xảy ra khi hai bên lần lượt cập nhật tham số.',
 steps:['Cho mẫu thật 1,5 và mẫu giả θ qua D(x) = sigmoid(wx).','Cập nhật w bằng mất mát phân loại, giữ θ cố định.','Dùng w mới để tính gradient cho θ và bước về phía mẫu khó phân biệt hơn.'],
 code:['D(x) = sigmoid(wx), G(z) = θ','Lᴅ = −ln D(1,5) − ln(1−D(θ))','w′ = w − η ∂Lᴅ/∂w','Lɢ = −ln D′(θ)','θ′ = θ − η w′(D′(θ) − 1)'],
 detail:[
 'GAN ghép bộ sinh G và bộ phân biệt D trong một trò chơi hai bên. Bộ phân biệt học từ nhãn thật và giả. Bộ sinh nhận gradient truyền qua bộ phân biệt để tăng điểm thật của mẫu mình tạo ra.',
 'Bài thu gọn vào một đầu vào ẩn cố định, với G(z) = θ và D(x) = sigmoid(wx). Mất mát D là tổng hai số hạng, không chia đôi. Bước G dùng mục tiêu không bão hòa −ln D(G(z)), giúp giữ gradient khi D nhận ra mẫu giả với độ tin cậy cao. Ký hiệu D′ là bộ phân biệt sau cập nhật.',
 'Ví dụ chọn mẫu thật x = 1,5, mẫu giả θ = −0,5, w = 1 và tốc độ học η = 0,2.',
 'Bước 1. D(1,5) ≈ 0,81757 và D(−0,5) ≈ 0,37754. Mất mát D bằng −ln 0,81757 − ln(1 − 0,37754) ≈ 0,67549.',
 'Bước 2. Đạo hàm theo w bằng 1,5 × (0,81757 − 1) + (−0,5) × 0,37754 ≈ −0,46241. Cập nhật w′ = 1 − 0,2 × (−0,46241) ≈ 1,09248.',
 'Bước 3. Tính lại D′(θ) ≈ 0,36674. Gradient của G là w′ × (0,36674 − 1) ≈ −0,69183. Giá trị mới θ′ = −0,5 − 0,2 × (−0,69183) ≈ −0,36163.',
 'Một mẫu và một vòng cập nhật chỉ minh họa cơ chế truyền gradient. Để kiểm tra hiện tượng sụp đổ đa dạng, cần quan sát nhiều mã ẩn và nhiều chế độ của phân phối dữ liệu.',
 'Đọc thêm Goodfellow và cộng sự, Generative Adversarial Nets, NeurIPS 2014.'
 ],
 quiz:['Ở bước cập nhật bộ sinh, cần tính gradient qua bộ phân biệt như thế nào?',['Bỏ qua D','Cập nhật luôn w','Giữ w, truyền đạo hàm qua D'],2,'Tham số D đứng yên trong bước G, nhưng đạo hàm của đầu ra D theo mẫu giả vẫn cần cho quy tắc dây chuyền.'],
 params:[num('theta','Mẫu giả θ',-.5,-2,2,.25),num('w','Trọng số w',1,-1,2,.25)],
 sim({theta,w}){
  const real=sigmoid(1.5*w),fake=sigmoid(w*theta),ld=-log(real)-log(1-fake),dw=1.5*(real-1)+theta*fake
  const w1=w-.2*dw,d1=sigmoid(w1*theta),lg=-log(d1),grad=w1*(d1-1),theta1=theta-.2*grad
  return frames([
   [0,'Mẫu thật có điểm sigmoid('+fmt(1.5*w)+') ≈ '+fmt(real)+'. Mẫu giả có điểm sigmoid('+fmt(theta*w)+') ≈ '+fmt(fake)+'.',['D thật '+fmt(real),'D giả '+fmt(fake)]],
   [1,'Lᴅ = −ln '+fmt(real,4)+' − ln(1 − '+fmt(fake,4)+') ≈ '+fmt(ld,5)+'.',['Lᴅ '+fmt(ld,5),'w '+fmt(w)]],
   [2,'∂Lᴅ/∂w = 1,5 × ('+fmt(real)+' − 1) + ('+fmt(theta)+') × '+fmt(fake)+' ≈ '+fmt(dw,5)+'.',['Gradient '+fmt(dw,4)]],
   [2,'w′ = '+fmt(w)+' − 0,2 × ('+fmt(dw,4)+') ≈ '+fmt(w1,5)+'. Giữ mẫu giả cố định.',['w′ '+fmt(w1,4),'θ '+fmt(theta)]],
   [3,'Tính lại D′(θ) ≈ '+fmt(d1,5)+'. Lɢ = −ln D′(θ) ≈ '+fmt(lg,5)+'.',['D′ giả '+fmt(d1),'Lɢ '+fmt(lg,4)]],
   [4,'Gradient G ≈ '+fmt(grad,5)+'. θ′ = '+fmt(theta)+' − 0,2 × ('+fmt(grad,4)+') ≈ '+fmt(theta1,5)+'.',['θ cũ '+fmt(theta),'θ mới '+fmt(theta1,4)]]
  ],{real,fake,ld,dw,w1,d1,lg,theta1})
 }
})
models[154]=(d,p,k,{state:s})=>{
 begin(d,'Kéo mẫu giả trên trục. Nhấn D để xem bước cập nhật.',37,.78)
 const th=k===5?s.theta1:p.theta,w=k>=3?s.w1:p.w
 disk(d,-4.43,-1.58,'Thật','1,5',green,k<2,{click:()=>d.jump(0)})
 disk(d,-4.43,.76,'G',fmt(th),coral,k>=4,{click:()=>d.jump(4)})
 for(const z of [-1.58,.76])arrow(d,[-3.54,.66,z],[-1.12,.66,-.66],z<0?green:coral)
 disk(d,0,-.66,'D','w '+fmt(w,2),violet,k===3,{name:'Bước của D',click:()=>d.jump(3)},1.08)
 ;[1.5,th].forEach((x,i)=>{
  const v=sigmoid(w*x),xx=2.53+1.88*i
  d.box(xx,.16,-.73,1.43,.29,1.6,dark)
  d.box(xx,.3+v,-.73,1.06,2*v,1.23,i?coral:green)
  label(d,xx,.69+2*v,-.73,fmt(v),light);label(d,xx,.52,.52,i?'D giả':'D thật')
 })
 arrow(d,[1.1,.56,-.72],[1.8,.56,-.72],sun)
 d.box(0,.12,2.04,9.87,.24,.72,dark)
 d.cyl(3,.31,2.04,.32,.22,green);label(d,3,.32,2.84,'Thật',green)
 const g=d.group(2*th,.46,2.04,{id:'generated',name:'Mẫu giả',click:()=>d.jump(5),drop:X=>d.set('theta',X/2)})
 d.ball(0,0,0,.36,coral,g);label(d,0,.63,0,'θ '+fmt(th),sun,g)
}

lesson(155,{
 family,title:'WGAN với phạt gradient',alias:'WGAN-GP · Wasserstein GAN · critic',
 intro:'WGAN dùng một hàm chấm điểm thực. WGAN-GP kiểm soát độ dốc của hàm đó tại những điểm nằm giữa mẫu thật và giả.',
 steps:['Nội suy giữa mẫu giả 0 và mẫu thật 2 để được x̃.','Đo độ lớn đạo hàm theo đầu vào tại x̃.','Cộng phí phạt khi độ dốc lệch khỏi 1 vào mất mát của hàm chấm điểm.'],
 code:['F(x) = ax²/2','x̃ = α × 2 + (1−α) × 0','g = |∂F/∂x| tại x̃ = |a x̃|','GP = 10(g − 1)²','L = F(0) − F(2) + GP'],
 detail:[
 'Trong WGAN, critic F trả về điểm thực. Dạng đối ngẫu của khoảng cách Wasserstein bậc một tối đa hóa chênh lệch kỳ vọng giữa dữ liệu thật và giả trên các hàm 1-Lipschitz. Khi viết dưới dạng tối thiểu hóa, phần chênh lệch đổi dấu.',
 'WGAN-GP thêm λ E[(‖∇F(x̃)‖₂ − 1)²] trên các mẫu nội suy. Đại lượng được phạt là gradient theo đầu vào x̃. Đạo hàm theo tham số mạng được dùng khi tối ưu toàn bộ mất mát. Ràng buộc mềm này không bảo đảm mọi điểm trong không gian đều thỏa điều kiện Lipschitz.',
 'Ví dụ F(x) = 1,5x²/2 với hai mẫu 0 và 2. Chọn α = 0,5 và λ = 10.',
 'Bước 1. F(0) = 0 và F(2) = 3. Phần mất mát chưa phạt bằng 0 − 3 = −3. Điểm nội suy x̃ = 0,5 × 2 + 0,5 × 0 = 1.',
 'Bước 2. F′(x) = 1,5x nên độ lớn gradient tại 1 bằng 1,5. Phí phạt là 10 × (1,5 − 1)² = 2,5.',
 'Bước 3. L = −3 + 2,5 = −0,5. Nếu vẫn giữ a = 1,5 và chọn α = 1/3 thì x̃ = 2/3 cho gradient đúng bằng 1 tại điểm đó, nhưng F′(2) vẫn bằng 3.',
 'Mô hình xét một cặp mẫu với một lần nội suy. Khi huấn luyện, hệ số nội suy thường được rút đều cho mỗi cặp và các số hạng được lấy trung bình trên lô.',
 'Đọc thêm Gulrajani và cộng sự, Improved Training of Wasserstein GANs, NeurIPS 2017.'
 ],
 quiz:['Nếu ‖∇F‖ = 0,5 và λ = 10, phí phạt bằng bao nhiêu?',['2,5','5','0'],0,'10 × (0,5 − 1)² = 2,5. Cả độ lớn thấp hơn lẫn cao hơn 1 đều chịu phạt.'],
 params:[num('a','Hệ số a',1.5,.25,2,.25),num('alpha','Nội suy α',.5,0,1,.05)],
 sim({a,alpha}){
  const x=2*alpha,g=abs(a*x),gp=10*(g-1)**2,loss=gp-2*a
  return frames([
   [0,'F(2) = '+fmt(a)+' × 2² / 2 = '+fmt(2*a)+'. F(0) = 0.',['F thật '+fmt(2*a),'F giả 0']],
   [1,'x̃ = '+fmt(alpha)+' × 2 + '+fmt(1-alpha)+' × 0 = '+fmt(x)+'.',['α '+fmt(alpha),'x̃ '+fmt(x)]],
   [2,'Độ dốc tại x̃ là |'+fmt(a)+' × '+fmt(x)+'| = '+fmt(g)+'. Đường vàng là tiếp tuyến.',['g '+fmt(g),'Đích 1']],
   [3,'GP = 10 × ('+fmt(g)+' − 1)² = '+fmt(gp,5)+'.',['GP '+fmt(gp,4)]],
   [4,'L = 0 − '+fmt(2*a)+' + '+fmt(gp,5)+' = '+fmt(loss,5)+'.',['Chênh '+fmt(-2*a),'L '+fmt(loss,4)]]
  ],{x,g,gp,loss})
 }
})
models[155]=(d,{a},k,{state:{x,g,gp}})=>{
 begin(d,'Kéo điểm vàng trên đường cong để đổi hệ số nội suy.',30,1.16)
 const X=t=>-4.86+t*3.34,Y=t=>.27+.69*a*t*t/2
 chain(d,seq(33).map(i=>[X(i/16),Y(i/16),-.22]),ice,.08)
 d.line([X(0),.21,-.22],[X(2),.21,-.22],.056,steel)
 for(const t of [0,2]){
  d.ball(X(t),Y(t),-.22,.19,t?green:coral)
  label(d,X(t),.45,1.43,t?'Thật · 2':'Giả · 0')
 }
 const h=d.group(X(x),Y(x),-.22,{id:'probe',name:'Điểm nội suy',click:()=>d.jump(2),drop:X=>d.set('alpha',(X+4.86)/6.68,true)})
 d.ball(0,0,0,.265,sun,h);label(d,0,.54,0,'x̃ '+fmt(x),sun,h)
 d.line([X(x),.1,-.22],[X(x),Y(x),-.22],.052,light)
 d.line([X(x)-1.03,Y(x)-1.03*.69*g/3.34,-.11],[X(x)+1.03,Y(x)+1.03*.69*g/3.34,-.11],.076,k>=2?sun:steel)
 const v=Math.min(g,4)*.7
 d.box(4.11,.15,-.15,1.69,.29,1.4,dark);d.cyl(4.11,.31+v/2,-.15,.46,v+.028,green)
 d.box(4.11,1.01,-.15,1.49,.05,1.33,sun)
 label(d,4.11,v+.75,-.15,'g '+fmt(g),light);label(d,4.11,.48,1.46,'GP '+fmt(gp,2),k>=3?sun:dark)
 label(d,-1.56,.46,2.28,'F(x) = '+fmt(a)+'x² / 2',deep)
}

lesson(156,{
 family,title:'Luồng chuẩn hóa khả nghịch',alias:'Normalizing flows · RealNVP · affine coupling',
 intro:'Khi kéo giãn một miền, mật độ xác suất tại đó giảm. Quan sát lưới bị biến dạng và dùng định thức để tính mật độ mới.',
 steps:['Bắt đầu với z gồm hai biến Gauss chuẩn độc lập.','Giữ tọa độ đầu, dùng nó để co giãn và dịch tọa độ còn lại.','Kiểm tra phép nghịch đảo rồi trừ log định thức khỏi log mật độ gốc.'],
 code:['x₁ = z₁, s = b^z₁','x₂ = s z₂ + z₁','z₂ = (x₂ − x₁) / b^x₁','ln |det J| = ln s','ln pₓ = ln p𝓏 − ln s'],
 detail:[
 'Luồng chuẩn hóa ghép các biến đổi khả nghịch để đưa mẫu từ phân phối cơ sở sang phân phối phức tạp. Với chiều sinh x = f(z), công thức đổi biến cho pₓ(x) = p𝓏(z)/|det Jf(z)|. Khi tính ngược từ x về z, có thể dùng dấu cộng với log định thức của phép nghịch đảo.',
 'Tầng ghép affine trong bài có hệ số co giãn s = b^z₁ với b > 0. Đạo hàm của x₁ theo z₂ bằng 0, nên ma trận Jacobi tam giác dưới có đường chéo 1 và s. Hạng ngoài đường chéo là 1 + z₂s ln b. Khi ghép nhiều tầng, tổng log định thức thay cho tích các định thức.',
 'Ví dụ z = (1, 0,5) lấy từ phân phối chuẩn hai chiều và b = 2.',
 'Bước 1. s = 2¹ = 2. Biến đổi cho x₁ = 1 và x₂ = 2 × 0,5 + 1 = 2. Tính ngược được z₂ = (2 − 1)/2 = 0,5.',
 'Bước 2. Định thức bằng 1 × 2 = 2. Một ô đủ nhỏ quanh z có diện tích sau biến đổi xấp xỉ gấp đôi, nhưng xác suất của nó vẫn được bảo toàn.',
 'Bước 3. ln p𝓏 = −ln(2π) − (1² + 0,5²)/2 ≈ −2,46288. Trừ ln 2 được ln pₓ ≈ −3,15602. Mật độ giảm từ 0,08519 xuống 0,04259.',
 'Thử b = 1. Lưới vẫn bị trượt do phần dịch nhưng diện tích cục bộ giữ nguyên. Với mô hình nhiều tầng, có thể hoán đổi vai trò các tọa độ để mọi thành phần đều được biến đổi.',
 'Đọc thêm Dinh, Sohl-Dickstein và Bengio, Density Estimation Using Real NVP, ICLR 2017.'
 ],
 quiz:['Định thức của phép biến đổi thuận bằng 4. Mật độ mới bằng bao nhiêu lần mật độ cũ?',['4 lần','1/4 lần','Không đổi'],1,'Công thức đổi biến chia mật độ gốc cho trị tuyệt đối của định thức thuận.'],
 params:[num('b','Cơ số b',2,.5,2,.25),num('z','Tọa độ z₁',1,-1,1,.1)],
 sim({b,z}){
  const s=b**z,x2=.5*s+z,logdet=log(s),logp=-log(2*PI)-(z*z+.25)/2,logpx=logp-logdet
  return frames([
   [0,'Đặt z₂ = 0,5. Hệ số s = '+fmt(b)+'^('+fmt(z)+') ≈ '+fmt(s,5)+'.',['z₁ '+fmt(z),'s '+fmt(s)]],
   [1,'x₂ = '+fmt(s,4)+' × 0,5 + ('+fmt(z)+') ≈ '+fmt(x2,5)+'.',['x₁ '+fmt(z),'x₂ '+fmt(x2,4)]],
   [2,'Đảo phép biến đổi. ('+fmt(x2,4)+' − ('+fmt(z)+')) / '+fmt(s,4)+' ≈ 0,5.',['z₂ 0,5','Bảo toàn mẫu']],
   [3,'Đường chéo Jacobi là 1 và '+fmt(s,5)+'. ln |det J| ≈ '+fmt(logdet,5)+'.',['det J '+fmt(s,4)]],
   [4,'ln pₓ ≈ '+fmt(logp,4)+' − ('+fmt(logdet,4)+') ≈ '+fmt(logpx,5)+'.',['p𝓏 '+fmt(exp(logp),5),'pₓ '+fmt(exp(logpx),5)]]
  ],{s,x2,logdet,logp,logpx,density:exp(logpx)})
 }
})
models[156]=(d,{b,z},k,{state:{s,x2}})=>{
 begin(d,'Kéo bi vàng trên lưới trái. Nhấn bi bên phải để đổi b.',52,.45)
 for(const right of [false,true]){
  const x0=right?2.95:-2.95
  const P=(a,v)=>[x0+2.1*a,.82+.52*v,-.8*(right?b**a*v+a:v)]
  const color=right?green:ice
  for(const a of [-1,-.5,0,.5,1]){
   d.line(P(a,-1),P(a,1),.043,color)
   chain(d,seq(13).map(i=>P(-1+i/6,a)),color,.041)
  }
  const opt=right?{name:'Đổi b',click:()=>d.set('b',b>=2?.5:b+.25,true)}:
   {name:'Mẫu z',id:'z',click:()=>d.jump(1),drop:X=>d.set('z',(X-x0)/2.1,true)}
  const g=d.group(...P(z,.5),opt);d.ball(0,0,0,.247,sun,g)
  label(d,0,.49,0,right?'x₂ '+fmt(x2,2):'z₁ '+fmt(z),light,g)
  label(d,x0,.29,2.46,right?'det J = '+fmt(s,2):'Gauss chuẩn',right&&k===3?sun:dark)
 }
 if(k===2)arrow(d,[.68,.92,0],[-.68,.92,0],sun)
 else arrow(d,[-.68,.92,0],[.68,.92,0],sun)
}

// A fixed 5×5 sample lets the forward and reverse examples be replayed.
// The selected center pixel is the scalar followed in all equations.
const source=seq(25).map(i=>[2,7,10,11,12,13,14,17,22].includes(i)?1:-1)
const noise=[-.6,.08,-.58,.77,-1.38,.41,1.42,-.22,-.13,.96,-1.12,-.89,.5,1.54,.03,.24,-1.53,.19,.83,.52,1.08,.31,.48,-1.21,-.47]
function tile(d,x,values,title,color,hot,opts={}){
 const g=d.group(x,0,-.54,opts)
 d.box(0,.14,0,3.14,.27,3.13,dark,g)
 values.forEach((v,i)=>{
  const h=.18+.39*(Math.max(-2,Math.min(2,v))+2)
  const c=i===12?sun:v>.45?color:v>-.25?steel:deep
  d.box((i%5-2)*.57,.27+h/2,(Math.floor(i/5)-2)*.57,.531,h,.53,c,g)
 })
 label(d,0,2.25,-1.26,title,hot?sun:dark,g,.48)
 label(d,0,.4,1.93,fmt(values[12],4),light,g,.48)
}
lesson(157,{
 family:diff,title:'DDPM và quá trình thêm nhiễu',alias:'Forward diffusion · Gaussian noise schedule',
 intro:'Có thể chọn một mốc nhiễu và tạo ngay ảnh ở mốc đó. Ô vàng là điểm ảnh được dùng cho từng phép tính.',
 steps:['Đặt β là phương sai nhiễu thêm ở mỗi bước.','Tích các hệ số α = 1 − β cho mức tín hiệu còn lại ᾱₜ.','Nhân tín hiệu với √ᾱₜ rồi cộng nhiễu có độ lệch chuẩn √(1 − ᾱₜ).'],
 code:['α = 1 − β','ᾱₜ = αᵗ','m = √ᾱₜ x₀','σ = √(1 − ᾱₜ)','xₜ = m + σ ε'],
 detail:[
 'DDPM định nghĩa một chuỗi Markov thuận với q(xₜ|xₜ₋₁) = N(√αₜ xₜ₋₁, βₜI). Hệ số αₜ = 1 − βₜ. Sau nhiều bước độc lập, tính chất cộng phương sai của các biến Gauss cho q(xₜ|x₀) = N(√ᾱₜ x₀, (1 − ᾱₜ)I), với ᾱₜ là tích các αᵢ từ 1 đến t.',
 'Bài dùng lịch β cố định để thấy rõ phép nhân tích lũy. Ảnh là dấu cộng 5 × 5, có nền −1 và nét +1. Các thanh biểu diễn giá trị pixel, ô vàng ở giữa có x₀ = 1. Khi đổi t, mô phỏng giữ nguyên một mẫu nhiễu tổng hợp để so sánh các phân phối biên. Các ảnh đó không phải một quỹ đạo Markov dùng nhiễu mới sau từng bước.',
 'Ví dụ đặt β = 0,2, t = 2 và ε = 0,5 tại ô giữa.',
 'Bước 1. α = 1 − 0,2 = 0,8. Tích đến mốc 2 là ᾱ₂ = 0,8² = 0,64. Biên độ tín hiệu giảm còn √0,64 = 0,8.',
 'Bước 2. Phương sai có điều kiện là 1 − 0,64 = 0,36, nên độ lệch chuẩn bằng 0,6. Thành phần nhiễu ở ô giữa là 0,6 × 0,5 = 0,3.',
 'Bước 3. x₂ = 0,8 × 1 + 0,3 = 1,1. Nếu lấy lại nhiều mẫu ε chuẩn độc lập, trung bình ô giữa tiến về 0,8 chứ không nhất thiết bằng lần lấy mẫu này.',
 'Thử tăng t. Tỷ số hệ số công suất tín hiệu trên nhiễu ᾱₜ/(1 − ᾱₜ) giảm. Khi huấn luyện, công thức biên cho phép sinh xₜ trực tiếp từ x₀ ở một mốc t ngẫu nhiên.',
 'Đọc thêm Ho, Jain và Abbeel, Denoising Diffusion Probabilistic Models, NeurIPS 2020.'
 ],
 quiz:['Nếu α = 0,8 cố định và t = 2, phương sai của x₂ khi biết x₀ bằng bao nhiêu?',['0,2','0,6','0,36'],2,'Phương sai là 1 − 0,8² = 0,36. Căn bậc hai của giá trị đó mới là độ lệch chuẩn.'],
 params:[num('t','Mốc t',2,1,6,1),num('beta','β',.2,.05,.45,.05)],
 sim({t,beta}){
  const a=1-beta,abar=a**t,m=sqrt(abar),sigma=sqrt(1-abar),xt=source.map((x,i)=>m*x+sigma*noise[i])
  return frames([
   [0,'Mỗi bước giữ α = 1 − '+fmt(beta)+' = '+fmt(a)+'. Ô vàng của ảnh gốc có giá trị 1.',['β '+fmt(beta),'α '+fmt(a)]],
   [1,'Tích ᾱₜ = '+fmt(a)+'^'+t+' ≈ '+fmt(abar,6)+'.',['t '+t,'ᾱ '+fmt(abar,5)]],
   [2,'Tín hiệu tại tâm ảnh là √'+fmt(abar,5)+' × 1 ≈ '+fmt(m,5)+'.',['Hệ số '+fmt(m,5)]],
   [3,'σ = √(1 − '+fmt(abar,5)+') ≈ '+fmt(sigma,5)+'. Nhiễu tại tâm là '+fmt(sigma,5)+' × 0,5.',['σ '+fmt(sigma,4),'ε 0,5']],
   [4,'Ô giữa sau thêm nhiễu là '+fmt(m,5)+' + '+fmt(sigma*.5,5)+' ≈ '+fmt(xt[12],5)+'.',['xₜ '+fmt(xt[12],4),'SNR '+fmt(abar/(1-abar))]]
  ],{a,abar,m,sigma,xt,x:xt[12]})
 }
})
models[157]=(d,p,k,{state:{xt,m,sigma}})=>{
 begin(d,'Kéo núm để đổi t. Nhấn ảnh nhiễu để tăng β.',40,.9)
 tile(d,-3.79,source,'Ảnh x₀',ice,k===0,{name:'Tín hiệu',click:()=>d.jump(2)})
 tile(d,0,noise,'Nhiễu ε',violet,k===3,{name:'Đổi β',click:()=>d.set('beta',p.beta>=.45?.05:p.beta+.05,true)})
 tile(d,3.79,xt,'Ảnh x'+p.t,green,k===4,{name:'Xem tổng',click:()=>d.jump(4)})
 slider(d,p,'t','t',1,6,2.46,-4.46,4.46,true)
}
lesson(158,{
 family:diff,title:'DDPM và bước khử nhiễu',alias:'Reverse diffusion · DDPM posterior · epsilon prediction',
 intro:'Mạng ước lượng phần nhiễu trong xₜ. Dùng dự đoán đó để tính trung bình bước ngược, rồi thêm đúng lượng nhiễu còn lại.',
 steps:['Dùng β = 0,2 và α = 0,8 để tính hệ số nhiễu tích lũy.','Trừ phần nhiễu do mạng ước lượng rồi chia cho √α.','Dùng phương sai hậu nghiệm β̃ₜ. Tới t = 1, bỏ nhiễu ngẫu nhiên.'],
 code:['ᾱₜ = αᵗ','c = β / √(1−ᾱₜ)','μ = (xₜ − c ε̂) / √α','β̃ₜ = β(1 − ᾱₜ₋₁)/(1 − ᾱₜ)','xₜ₋₁ = μ + √β̃ₜ z'],
 detail:[
 'DDPM thường dùng một mạng dự đoán ε̂θ(xₜ,t). Từ dự đoán này, ta xây dựng trung bình phân phối chuyển ngược. Bài xét một bước sinh với phương sai cố định bằng β̃ₜ của hậu nghiệm thuận khi biết x₀. Các biến thể khác có thể học phương sai.',
 'Ba mô hình là ảnh đầu vào, dự đoán nhiễu và kết quả. Ô vàng của ảnh đầu vào được cố định bằng 1. Dự đoán ở ô đó thay đổi bằng thanh kéo. Các ô xung quanh dùng một trường nhiễu minh họa đã cố định, không chạy một mạng đã huấn luyện. Từng mốc t được thử riêng trên cùng đầu vào.',
 'Ví dụ lấy t = 2, β = 0,2, x₂ = 1, ε̂ = 0,3 và nhiễu mới z = 0,5. Dùng ᾱ₀ = 1.',
 'Bước 1. ᾱ₂ = 0,8² = 0,64. Hệ số của dự đoán nhiễu là c = 0,2/√(1 − 0,64) = 1/3.',
 'Bước 2. Trung bình ngược μ = (1 − 0,3/3)/√0,8 ≈ 1,00623. Phương sai β̃₂ = 0,2 × (1 − 0,8)/(1 − 0,64) = 1/9.',
 'Bước 3. Lấy mẫu x₁ = μ + (1/3) × 0,5 ≈ 1,17290. Khi t = 1, tử số của β̃₁ chứa 1 − ᾱ₀ = 0 nên đầu ra chính là μ.',
 'Với xₜ và t cố định, tăng ε̂ thêm Δ sẽ làm μ giảm cΔ/√α. Đó là độ nhạy của bước ngược với sai số dự đoán nhiễu. Khi sinh toàn bộ ảnh, bước ngược được lặp từ nhiễu chuẩn đến dữ liệu.',
 'Đọc thêm Ho, Jain và Abbeel, Denoising Diffusion Probabilistic Models, NeurIPS 2020, thuật toán 2.'
 ],
 quiz:['Tại t = 1, vì sao mô hình trả về đúng μ?',['Vì β̃₁ = 0','Vì x₁ luôn bằng 0','Vì ε̂ luôn bằng 0'],0,'ᾱ₀ = 1 làm phương sai hậu nghiệm ở bước cuối bằng 0.'],
 params:[num('eps','Dự đoán ε̂',.3,-1,1,.1),num('t','Mốc t',2,1,6,1)],
 sim({eps,t}){
  const abar=.8**t,c=.2/sqrt(1-abar),variance=.2*(1-.8**(t-1))/(1-abar)
  const input=source.map((v,i)=>i===12?1:.8*v+.6*noise[i])
  const estimated=noise.map(v=>v*2*eps),mu=input.map((v,i)=>(v-c*estimated[i])/sqrt(.8))
  const fresh=[1.61,.47,-.31,.74,-.59,-.11,.94,1.15,.8,.53,-1.75,.28,.5,.92,-1.41,.39,-.34,.51,.07,-.64,.41,-1.17,-.24,-.48,1.54]
  const output=mu.map((v,i)=>v+sqrt(variance)*fresh[i])
  return frames([
   [0,'Giữ xₜ = 1 tại tâm. ᾱₜ = 0,8^'+t+' ≈ '+fmt(abar,5)+'.',['t '+t,'xₜ 1']],
   [1,'c = 0,2 / √(1 − '+fmt(abar,5)+') ≈ '+fmt(c,5)+'.',['ε̂ '+fmt(eps),'c '+fmt(c,4)]],
   [2,'μ = (1 − '+fmt(c,5)+' × ('+fmt(eps)+')) / √0,8 ≈ '+fmt(mu[12],5)+'.',['μ '+fmt(mu[12],5)]],
   [3,'β̃ₜ = 0,2 × (1 − '+fmt(.8**(t-1),5)+') / (1 − '+fmt(abar,5)+') ≈ '+fmt(variance,5)+'.',['β̃ '+fmt(variance,5),'σ '+fmt(sqrt(variance),4)]],
   [4,t===1?'Bước cuối có β̃₁ = 0. Trả lại trung bình '+fmt(mu[12],5)+'.':'xₜ₋₁ ≈ '+fmt(mu[12],5)+' + '+fmt(sqrt(variance),5)+' × 0,5 ≈ '+fmt(output[12],5)+'.',['t → '+(t-1),'Đầu ra '+fmt(output[12],5)]]
  ],{input,estimated,mu,variance,output,x:output[12],c})
 }
})
models[158]=(d,p,k,{state:s})=>{
 begin(d,'Kéo núm để đổi ε̂. Nhấn ảnh trái để đổi mốc t.',40,.9)
 tile(d,-3.79,s.input,'Ảnh x'+p.t,ice,k===0,{name:'Đổi t',click:()=>d.set('t',p.t%6+1,true)})
 tile(d,0,s.estimated,'Ước lượng ε̂',violet,k===1,{name:'Xem hệ số',click:()=>d.jump(1)})
 tile(d,3.79,k===2||k===3?s.mu:s.output,k===2||k===3?'Trung bình μ':'Ảnh x'+(p.t-1),green,k>=2,{name:'Đầu ra',click:()=>d.jump(4)})
 slider(d,p,'eps','ε̂',-1,1,2.46,-4.4,4.4,true)
}

lesson(159,{
 family:graph,title:'Tích chập trên đồ thị GCN',alias:'Graph Convolutional Network · GCN · message passing',
 intro:'Các đỉnh có số hàng xóm khác nhau. GCN dùng bậc của cả hai đầu cạnh để cân bằng thông tin truyền tới từng đỉnh.',
 steps:['Nối mỗi đỉnh với chính nó. Tính bậc d của từng đỉnh sau khi thêm vòng.','Nhân thông điệp từ j tới i với 1/√(dᵢdⱼ).','Cộng thông điệp, nhân trọng số chung rồi áp dụng ReLU.'],
 code:['Ã = A + I','dᵢ = Σⱼ Ãᵢⱼ','Sᵢⱼ = Ãᵢⱼ / √(dᵢdⱼ)','m = S h','h′ = ReLU(m W)'],
 detail:[
 'Tầng GCN dùng H′ = ReLU(D̃⁻¹ᐟ² Ã D̃⁻¹ᐟ² H W). Mỗi hàng H là véc-tơ đặc trưng của một đỉnh. Thêm vòng tự nối cho phép đỉnh giữ thông tin của mình trong khi nhận thông điệp từ hàng xóm. Bài dùng một đặc trưng vô hướng, W = 1 và không có hệ số chệch.',
 'Chuẩn hóa đối xứng không nhất thiết cho các hàng có tổng bằng 1. Nó giảm ảnh hưởng của các đỉnh có nhiều cạnh và bảo toàn tính đối xứng của đồ thị vô hướng. Khi đổi nhãn đỉnh và hoán vị ma trận kề tương ứng, đầu ra cũng hoán vị theo.',
 'Ví dụ đồ thị A–B–C có hA = 1, hB = 2 và hC = 4.',
 'Bước 1. Sau khi thêm vòng tự nối, ba bậc lần lượt là 2, 3 và 2. Tại B, hệ số từ A và C đều bằng 1/√6 ≈ 0,40825. Hệ số của chính B bằng 1/3.',
 'Bước 2. Tổng tại B là 1/√6 + 2/3 + 4/√6 ≈ 2,70791. Giá trị dương nên ReLU giữ nguyên. Cùng phép tính ở A và C cho 1,31650 và 2,81650.',
 'Bước 3. Nối thêm A–C, tất cả các bậc đều bằng 3. Mỗi hàng của S có ba số 1/3. Cả ba đầu ra bằng (1 + 2 + 4)/3 = 7/3 ≈ 2,33333.',
 'Sau nhiều tầng, đặc trưng của các đỉnh có thể trở nên quá giống nhau. Trường hợp tam giác trong bài cho thấy hiện tượng này ngay ở một tầng khi mọi đỉnh có cùng tập hàng xóm.',
 'Đọc thêm Kipf và Welling, Semi-Supervised Classification with Graph Convolutional Networks, ICLR 2017.'
 ],
 quiz:['Trong đường A–B–C đã thêm vòng, hệ số từ A tới B bằng bao nhiêu?',['1/3','1/2','1/√6'],2,'Sau khi thêm vòng, dA = 2 và dB = 3. Hệ số đối xứng bằng 1/√(2 × 3).'],
 params:[num('c','Giá trị C',4,-4,6,.5),options('triangle','Cạnh AC','Không nối','Có nối')],
 sim({c,triangle}){
  const h=[1,2,c],A=[[1,1,triangle],[1,1,1],[triangle,1,1]],degree=A.map(sum)
  const S=A.map((r,i)=>r.map((v,j)=>v/sqrt(degree[i]*degree[j]))),m=S.map(r=>dot(r,h)),out=m.map(v=>Math.max(0,v))
  const state={h,A,degree,S,m,out}
  return frames([
   [0,'Thêm vòng AA, BB và CC. Tổng số cạnh không tính vòng là '+(2+triangle)+'.',['C '+fmt(c),'AC '+(triangle?'có':'không')]],
   [1,'Cộng từng hàng của Ã. Bậc A, B, C lần lượt là '+degree.join(', ')+'.',degree.map((v,j)=>'d'+'ABC'[j]+' '+v)],
   [2,'Hệ số A → B = 1/√('+degree[0]+' × 3) ≈ '+fmt(S[1][0],5)+'. B → B = 1/3.',['Sᴮᴬ '+fmt(S[1][0]),'Sᴮᴮ 0,333']],
   [3,'Tại B, '+fmt(S[1][0],4)+' + 2/3 + ('+fmt(S[1][2]*c,4)+') ≈ '+fmt(m[1],5)+'.',['mB '+fmt(m[1],5)]],
   [4,'Với W = 1, h′B = max(0, '+fmt(m[1],4)+') ≈ '+fmt(out[1],4)+'.',out.map((v,j)=>'ABC'[j]+' '+fmt(v))]
  ],state)
 }
})
function vertex(d,pos,c,name,v,hot=false,opts={}){
 const g=d.group(...pos,opts)
 d.cyl(0,-.22,0,.5,.16,dark,g)
 d.ball(0,.09,0,.395,hot?sun:c,g)
 label(d,0,.78,0,name+' '+fmt(v),hot?sun:light,g,.43)
 return g
}
models[159]=(d,p,k,{state:{h,out,A}})=>{
 begin(d,'Kéo thanh để đổi C. Chạm một đỉnh để bật hoặc tắt AC.',45,.71)
 const coords=[[-1.65,.63,.4],[0,.63,-1.58],[1.65,.63,.4]]
 for(let side of [-1,1]){
  const x=side*2.84
  const pts=coords.map(([a,y,z])=>[a+x,y,z])
  pts.forEach((a,i)=>{
   for(let j=0;j<i;j++)if(A[i][j])d.line(a,pts[j],.075,(i===1||j===1)&&k===3?sun:steel)
   const loop=seq(13).map(j=>[a[0]+.36*cos(PI*j/6),a[1]+.01,a[2]+.36+.42*sin(PI*j/6)])
   chain(d,loop,k===0?sun:deep,.051)
   vertex(d,a,colors[i],'ABC'[i],side<0?h[i]:out[i],i===1&&k>1,{name:'Đổi cạnh AC',click:()=>d.set('triangle',1-p.triangle,true)})
  })
  label(d,x,.52,1.59,side<0?'Đầu vào h':'Đầu ra h′',side<0?ice:green)
 }
 arrow(d,[-.82,.58,-1.14],[.82,.58,-1.14],sun)
 slider(d,p,'c','C',-4,6,2.57,-2.2,2.2,true)
}

const softmax=scores=>{
 const m=Math.max(...scores),ex=scores.map(v=>exp(v-m)),den=sum(ex)
 return ex.map(v=>v/den)
}
lesson(160,{
 family:graph,title:'Chú ý trên đồ thị GAT',alias:'Graph Attention Network · GAT · softmax',
 intro:'Cùng là hàng xóm nhưng mỗi đỉnh có thể đóng góp khác nhau. GAT học một hệ số chú ý cho từng liên kết đến đỉnh đích.',
 steps:['Đỉnh A nhận từ chính nó, B và C. Dùng cùng một phép chiếu cho cả ba.','Chấm điểm từng cặp bằng LeakyReLU rồi chuẩn hóa softmax.','Lấy tổng đặc trưng có trọng số. Cạnh càng dày, trọng số càng lớn.'],
 code:['zᵢ = W hᵢ','rⱼ = −zA + zⱼ','eⱼ = max(rⱼ, a rⱼ)','αⱼ = exp(eⱼ) / Σ exp(eₖ)','h′A = Σ αⱼ zⱼ'],
 detail:[
 'Một đầu chú ý GAT chiếu đặc trưng zᵢ = Whᵢ rồi chấm điểm các cặp kề bằng một véc-tơ học được trên hai đặc trưng ghép nối. Bài lấy W = 1, véc-tơ chấm điểm (−1, 1) và hàm kích hoạt đầu ra đồng nhất. Chỉ tính tại A. Biểu tượng A thứ hai là thông điệp tự nối.',
 'LeakyReLU giữ nguyên phần dương và nhân phần âm với độ dốc a. Softmax được tính riêng trên tập hàng xóm của đỉnh nhận, không dùng chung cho toàn bộ đồ thị. Trong tính toán số, trừ điểm lớn nhất trước khi lấy mũ để tránh tràn.',
 'Ví dụ hA = 1, hB = 2, hC = −1, độ dốc a = 0,2.',
 'Bước 1. Trừ hA khỏi từng đặc trưng cho 0, 1, −2. Sau LeakyReLU thu được 0, 1, −0,4.',
 'Bước 2. Tổng các số mũ bằng 1 + exp(1) + exp(−0,4) ≈ 4,38860. Chia từng số mũ cho tổng, ta có αA ≈ 0,22786, αB ≈ 0,61940 và αC ≈ 0,15274.',
 'Bước 3. h′A = 0,22786 × 1 + 0,61940 × 2 + 0,15274 × (−1) ≈ 1,31391. Các hệ số đều dương và tổng bằng 1 nên đầu ra nằm giữa giá trị nhỏ nhất và lớn nhất.',
 'Thử giảm hB xuống dưới hA. Cạnh mang thông điệp B thay đổi cả độ dày lẫn giá trị truyền đi. Trong GAT nhiều đầu, mỗi đầu có bộ tham số riêng và đầu ra có thể ghép hoặc lấy trung bình.',
 'Đọc thêm Veličković và cộng sự, Graph Attention Networks, ICLR 2018.'
 ],
 quiz:['Nếu cả ba điểm chú ý đều bằng 2, trọng số của mỗi cạnh là bao nhiêu?',['1/3','2/3','2'],0,'Ba số mũ bằng nhau nên mỗi cạnh nhận một phần ba tổng trọng số.'],
 params:[num('b','Giá trị B',2,-2,4,.25),num('a','Dốc âm a',.2,0,1,.1)],
 sim({a,b}){
  const h=[1,b,-1],r=h.map(v=>v-1),e=r.map(v=>Math.max(v,a*v)),alpha=softmax(e),out=dot(h,alpha)
  const list=x=>x.map(v=>fmt(v,4)).join(' | ')
  return frames([
   [0,'Với W = 1, ba đặc trưng sau chiếu là '+list(h)+'.',['A 1','B '+fmt(b),'C −1']],
   [1,'Từ cặp (A, j), tính rⱼ = hⱼ − 1. Kết quả là '+list(r)+'.',['rB '+fmt(r[1]),'rC −2']],
   [2,'Nhân các điểm âm với '+fmt(a)+'. Ba điểm mới là '+list(e)+'.',['eB '+fmt(e[1]),'eC '+fmt(e[2])]],
   [3,'Mẫu số softmax ≈ '+fmt(sum(e.map(exp)),5)+'. Trọng số là '+list(alpha)+'.',['Σα 1','αB '+fmt(alpha[1],4)]],
   [4,'Cộng các đóng góp '+list(alpha.map((v,i)=>v*h[i]))+' được h′A ≈ '+fmt(out,5)+'.',['h′A '+fmt(out,5)]]
  ],{h,r,e,alpha,out})
 }
})
models[160]=(d,p,k,{state:{h,r,e,alpha,out}})=>{
 begin(d,'Kéo núm đổi B. Chạm đỉnh bên phải để xem tổng.',47,.7)
 h.forEach((v,i)=>{
  const z=-2.01+i*1.68,pt=[-4.32,.68,z]
  const p1=[-.79,.71,z],p2=[3.06,.79,-.35]
  arrow(d,[-3.68,.68,z],[-1.66,.68,z],k===1?sun:steel)
  d.line(p1,p2,.045+.23*alpha[i],colors[i])
  vertex(d,pt,colors[i],'ABC'[i],v,k===0,{name:'Tính điểm',click:()=>d.jump(1)})
  const caption=k<2?'r '+fmt(r[i]):k===2?'e '+fmt(e[i]):'α '+fmt(alpha[i],3)
  const g=d.group(...p1,{name:'Xem chuẩn hóa',click:()=>d.jump(3)})
  d.box(0,0,0,1.6,.55,1,colors[i],g)
  label(d,0,.43,0,caption,k===3?sun:light,g)
 })
 disk(d,3.85,-.35,'Đích A',fmt(out,4),green,k===4,{name:'Đầu ra A',click:()=>d.jump(4)},1.12)
 slider(d,p,'b','B',-2,4,2.58,-3.15,4.53,true)
}

const angle=a=>a*PI/180,unit=a=>[cos(angle(a)),sin(angle(a))]
lesson(161,{
 family:contrast,title:'Học tương phản SimCLR',alias:'SimCLR · NT-Xent · contrastive learning',
 intro:'Hai góc nhìn từ cùng ảnh phải gần nhau trên không gian biểu diễn. Mỗi góc nhìn còn được so với các ảnh khác trong lô.',
 steps:['Tạo hai phiên bản cho mỗi ảnh. Chuẩn hóa bốn véc-tơ về độ dài 1.','Chọn A làm điểm neo. B là cặp dương, C và D là cặp âm.','Loại chính điểm neo rồi tính xác suất của B bằng softmax và lấy âm log.'],
 code:['sᵢⱼ = zᵢᵀzⱼ, ‖zᵢ‖ = 1','lᵢⱼ = sᵢⱼ / τ, j ≠ i','pᵢⱼ = exp(lᵢⱼ) / Σₖ≠ᵢ exp(lᵢₖ)','Lᵢ = −ln pᵢ,positive','L = mean(Lᵢ)'],
 detail:[
 'SimCLR tạo hai biến đổi ngẫu nhiên của mỗi ảnh. Các góc nhìn đi qua cùng bộ mã hóa và đầu chiếu. Mục tiêu NT-Xent so sánh các véc-tơ đầu chiếu sau chuẩn hóa L2. Với N ảnh, mỗi điểm neo có 1 cặp dương và 2N − 2 cặp âm. Không đưa độ giống với chính điểm neo vào mẫu số.',
 'Mô hình bắt đầu sau bước chiếu. Để thấy rõ hình học, bốn véc-tơ nằm trên đường tròn đơn vị. A và B là hai góc nhìn của ảnh thứ nhất. C và D là hai góc nhìn của ảnh thứ hai. C đối diện A, D đối diện B. Xoay B cũng xoay D theo để giữ cấu hình đối xứng.',
 'Ví dụ chọn góc A–B bằng 60° và nhiệt độ τ = 0,5.',
 'Bước 1. Tích vô hướng của A với B, C, D là cos 60° = 0,5, cos 180° = −1 và cos 240° = −0,5. Chia cho τ được các điểm 1, −2 và −1.',
 'Bước 2. Xác suất chọn B trong ba ứng viên là exp(1)/(exp(1) + exp(−2) + exp(−1)) ≈ 0,84379. Đóng góp của điểm neo A là −ln 0,84379 ≈ 0,16985.',
 'Bước 3. Lặp lại với B, C, D làm điểm neo. Do cấu hình đối xứng, bốn số hạng bằng nhau và trung bình vẫn là 0,16985. Với dữ liệu tổng quát phải tính từng hàng riêng.',
 'Kéo góc vượt 90°. Lúc này có cặp âm giống điểm neo hơn cặp dương. Giảm nhiệt độ sẽ làm chênh lệch bất lợi này lớn hơn. Phép biến đổi ảnh cần giữ thông tin liên quan đến nhiệm vụ để cặp dương có ý nghĩa.',
 'Đọc thêm Chen và cộng sự, A Simple Framework for Contrastive Learning of Visual Representations, ICML 2020.'
 ],
 quiz:['Lô có 8 ảnh, mỗi ảnh có hai góc nhìn. Mỗi điểm neo có bao nhiêu cặp âm?',['7','15','14'],2,'Có 16 góc nhìn. Trừ chính điểm neo và góc nhìn cùng ảnh, còn 14 cặp âm.'],
 params:[num('angle','Góc AB',60,20,140,5),num('tau','Nhiệt độ τ',.5,.1,1,.1)],
 sim({angle:a,tau}){
  const vec=[0,a,180,180+a].map(unit)
  const scores=vec.map((u,i)=>vec.map((v,j)=>({s:dot(u,v),j})).filter(t=>t.j!==i))
  const logit=scores.map(row=>row.map(t=>t.s/tau)),probs=logit.map(softmax)
  const losses=scores.map((row,i)=>-log(probs[i][row.findIndex(t=>t.j===(i^1))]))
  const loss=mean(losses),p=probs[0][0],list=row=>row.map(v=>fmt(v,4)).join(' | ')
  return frames([
   [0,'Neo A. Độ giống với B, C và D lần lượt là '+list(scores[0].map(t=>t.s))+'.',['Góc '+a+'°','sAB '+fmt(scores[0][0].s)]],
   [1,'Bỏ cột A, chia ba độ giống cho '+fmt(tau)+'. Các điểm mới là '+list(logit[0])+'.',['τ '+fmt(tau),'Ứng viên 3']],
   [2,'Softmax cho B, C và D lần lượt là '+list(probs[0])+'.',['pAB '+fmt(p,6),'Σp 1']],
   [3,'Mất mát tại A bằng −ln('+fmt(p,7)+') ≈ '+fmt(losses[0],6)+'.',['L(A) '+fmt(losses[0],6)]],
   [4,'Trung bình bốn điểm neo bằng '+fmt(sum(losses),5)+' / 4 ≈ '+fmt(loss,6)+'.',['Cặp dương 2','L '+fmt(loss,6)]]
  ],{vec,scores,probs,p,losses,loss})
 }
})
models[161]=(d,p,k,{state:{vec,probs,scores}})=>{
 begin(d,'Kéo điểm B trên vòng tròn để đổi góc. Nhấn cột để đổi τ.',55,.49,-4)
 const P=v=>[-2.65+v[0]*2.31,.42,-2.31*v[1]]
 chain(d,seq(49).map(i=>P(unit(i*7.5))),steel,.048)
 vec.forEach((v,i)=>{
  const a=P(v),c=i<2?green:coral
  d.line([-2.65,.42,0],a,.066,c)
  const g=d.group(...a,i===1?{id:'positive',name:'Góc B',drop:(x,y,z)=>d.set('angle',Math.atan2(-z,x+2.65)*180/PI,true),click:()=>d.jump(2)}:{name:'Véc-tơ '+'ABCD'[i],click:()=>d.jump(0)})
  d.ball(0,0,0,.264,i===1?sun:c,g)
  label(d,0,.54,0,'ABCD'[i],i===1?sun:light,g,.42)
 })
 d.line(P(vec[0]),P(vec[1]),.046,sun)
 label(d,-2.65,.65,0,p.angle+'°',dark)
 ;[0,1,2].forEach(j=>{
  const val=k===0?scores[0][j].s:probs[0][j],height=.18+(k===0?val+1:2.44*val)
  const g=d.group(1.44+1.62*j,0,-.14,{name:'Đổi nhiệt độ',click:()=>d.set('tau',p.tau>=1?.1:p.tau+.1,true)})
  d.box(0,.13,0,1.33,.26,1.21,dark,g)
  d.box(0,.26+height/2,0,1.09,height,1.06,j?coral:green,g)
  label(d,0,.63+height,0,fmt(val,3),light,g,.406)
  label(d,0,.49,1.31,'BCD'[j],dark,g)
 })
 label(d,3,.24,2.26,k===0?'Cosine':'Xác suất',light)
}

lesson(162,{
 family:contrast,title:'Ghép ảnh và chữ với CLIP',alias:'CLIP · vision-language model · dual encoder',
 intro:'Mỗi ảnh có một mô tả đúng trong lô. CLIP học cả hai hướng, từ ảnh tìm chữ và từ chữ tìm ảnh.',
 steps:['Hai bộ mã hóa đưa ảnh và văn bản về các véc-tơ đơn vị cùng chiều.','Lập bảng tích vô hướng, chia cho nhiệt độ τ. Cặp đúng nằm trên đường chéo.','Áp dụng softmax theo hàng và theo cột rồi lấy trung bình hai mất mát.'],
 code:['Sᵢⱼ = ảnhᵢᵀ chữⱼ / τ','P = softmax theo hàng của S','Q = softmax theo cột của S','Lₐ = −mean ln Pᵢᵢ, Lₜ = −mean ln Qᵢᵢ','L = (Lₐ + Lₜ) / 2'],
 detail:[
 'CLIP dùng hai bộ mã hóa riêng và một không gian biểu diễn chung. Huấn luyện trên lô N cặp tạo N² điểm tương đồng. Theo hướng ảnh sang chữ, mỗi hàng là một bài phân loại N ứng viên. Hướng ngược lại dùng từng cột. Chuẩn hóa L2 khiến tích vô hướng bằng cosine.',
 'Mô hình cho sẵn đầu ra bộ mã hóa, không nhận diện hình bằng một mô hình đã huấn luyện. Ảnh mặt trời và ảnh núi có véc-tơ (1, 0) và (0, 1). Mô tả thứ nhất có véc-tơ (1, 0), mô tả thứ hai có véc-tơ (cos θ, sin θ). Kéo góc để thay mức độ khớp của mô tả thứ hai.',
 'Ví dụ θ = 60° và τ = 0,5. Thứ tự hai hàng và hai cột đều là mặt trời rồi núi.',
 'Bước 1. Bảng cosine có hai hàng [1, 0,5] và [0, 0,86603]. Chia cho 0,5 được bảng điểm S có hai hàng [2, 1] và [0, 1,73205].',
 'Bước 2. Theo hàng, mất mát của ảnh thứ nhất là ln(1 + exp(1 − 2)) ≈ 0,31326. Ảnh thứ hai có mất mát ln(1 + exp(−1,73205)) ≈ 0,16290. Trung bình Lₐ ≈ 0,23808.',
 'Bước 3. Theo cột, hai mất mát là ln(1 + exp(−2)) ≈ 0,12693 và ln(1 + exp(1 − 1,73205)) ≈ 0,39266. Trung bình Lₜ ≈ 0,25980. Mục tiêu đối xứng bằng (0,23808 + 0,25980)/2 ≈ 0,24894.',
 'Khi dùng để phân loại không cần ví dụ huấn luyện cho nhãn mới, có thể mã hóa một câu mô tả cho mỗi nhãn và chọn mô tả phù hợp nhất. Kết quả còn phụ thuộc cách diễn đạt và dữ liệu huấn luyện.',
 'Đọc thêm Radford và cộng sự, Learning Transferable Visual Models From Natural Language Supervision, ICML 2021.'
 ],
 quiz:['Cố định một mô tả và chọn giữa các ảnh. Cần chuẩn hóa theo chiều nào?',['Theo cột','Theo hàng','Trên cả bảng'],0,'Mỗi cột cố định một mô tả. Các hàng trong cột là các ảnh ứng viên.'],
 params:[num('angle','Góc chữ 2',60,0,120,5),num('tau','Nhiệt độ τ',.5,.1,1,.1)],
 sim({angle:a,tau}){
  const text=[unit(0),unit(a)],S=[[1,0],[0,1]].map(u=>text.map(v=>dot(u,v)/tau))
  const P=S.map(softmax),columns=[0,1].map(j=>softmax(S.map(row=>row[j])))
  const Q=[0,1].map(i=>columns.map(c=>c[i]))
  const nll=M=>-.5*(log(M[0][0])+log(M[1][1]))
  const imageLoss=nll(P),textLoss=nll(Q),loss=(imageLoss+textLoss)/2
  return frames([
   [0,'Chữ “núi” có tọa độ ('+fmt(text[1][0])+', '+fmt(text[1][1])+'). Điểm S₂₂ = '+fmt(text[1][1])+' / '+fmt(tau)+' ≈ '+fmt(S[1][1])+'.',['τ '+fmt(tau),'S₂₂ '+fmt(S[1][1])]],
   [1,'Softmax từng hàng cho xác suất đúng '+fmt(P[0][0],5)+' và '+fmt(P[1][1],5)+'.',['Ảnh → chữ','Lₐ '+fmt(imageLoss,5)]],
   [2,'Softmax từng cột cho xác suất đúng '+fmt(Q[0][0],5)+' và '+fmt(Q[1][1],5)+'.',['Chữ → ảnh','Lₜ '+fmt(textLoss,5)]],
   [3,'Hai mất mát lấy trung bình âm log trên đường chéo. Lₐ ≈ '+fmt(imageLoss,5)+' và Lₜ ≈ '+fmt(textLoss,5)+'.',['Lₐ '+fmt(imageLoss,5),'Lₜ '+fmt(textLoss,5)]],
   [4,'L = ('+fmt(imageLoss,5)+' + '+fmt(textLoss,5)+') / 2 ≈ '+fmt(loss,5)+'.',['L '+fmt(loss,5),'Cặp 2']]
  ],{S,P,Q,imageLoss,textLoss,loss})
 }
})
models[162]=(d,p,k,{state:{S,P,Q}})=>{
 begin(d,'Kéo núm đổi góc chữ “núi”. Nhấn ô để xem xác suất.',49,.57,-5)
 const table=k===1?P:k===2?Q:S
 label(d,-4.2,.61,-2.18,'Ảnh',light)
 for(let i=0;i<2;i++){
  const z=i*1.86-.78
  const g=d.group(-4.15,.06,z,{name:'Ảnh → chữ',click:()=>d.jump(1)})
  d.box(0,.16,0,2.18,.3,1.53,dark,g)
  d.box(0,.35,0,1.96,.1,1.31,ice,g)
  if(i){
   for(const x of [-.39,.39]){
    for(let j=0;j<7;j++){
     const width=.89-j*.12
     d.box(x,.45+j*.072,.42-j*.14,width,.105,.2,j>=5?light:green,g)
    }
   }
  }else{
   d.cyl(0,.54,0,.42,.31,sun,g)
   seq(8).forEach(j=>d.line([.48*cos(j*PI/4),.5,.48*sin(j*PI/4)],[.68*cos(j*PI/4),.5,.68*sin(j*PI/4)],.051,sun,g))
  }
  label(d,-2.05,.61,z,'Ảnh '+(i+1))
  for(let j=0;j<2;j++){
   const x=.76+3*j
   const h=d.group(x,.11,z,{name:'Xem xác suất',click:()=>d.jump(k===1?2:1)})
   d.box(0,.19,0,2.64,.36,1.41,i===j?green:steel,h)
   const height=.09+.46*(k===1||k===2?table[i][j]:Math.abs(table[i][j])*p.tau)
   d.box(0,.37+height/2,0,2.21,height,1.15,i===j?green:deep,h)
   label(d,0,.73+height,0,fmt(table[i][j],3),i===j?light:dark,h)
  }
  label(d,.76+3*i,.82,-2.18,i?'Núi':'Mặt trời',k===2?sun:light)
 }
 slider(d,p,'angle','θ',0,120,2.54,-4.53,4.55,true)
}
})();
