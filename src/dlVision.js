
// Image operators and vision networks. Keep numerical traces and 3D geometry in sync.
;(()=>{
 const family='Tích chập và thị giác máy tính'
 const rows=n=>Array.from({length:n},(_,i)=>i)
 const sum=x=>x.reduce((a,b)=>a+b,0)
 const fmt=(x,n=4)=>String(+x.toFixed(n)).replace('.',',').replace('-','−')
 const integer=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')
 const vec=(a,n=3)=>'['+a.map(x=>fmt(x,n)).join(' · ')+']'
 const sq=x=>x*x
 const clamp=(x,n,m)=>Math.min(m,Math.max(n,x))
 const num=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
 const menu=(name,label,value,options)=>({name,label,value,options})
 const fr=(line,msg,stats,state)=>({line,msg,stats,state})
 const dark='#153849',slate='#2e6272',ice='#b7e1fb',blue='#398dd3',green='#23aa8e',mint='#abecd8',gold='#ffc552',coral='#ec7357',cream='#fff1c9',steel='#9dbcc4',purple='#9682d7'
 function desk(d,hint,az=-7,el=36,y=.86,w=14.36){
   d.base();d.hint(hint);d.view(az,el,y,w)
 }
 function tag(d,x,y,z,text,bg=dark,g,h=.444){
   d.tag(x,y,z,String(text),h,bg===dark||bg===slate?cream:dark,bg,g)
 }
 function rod(d,a,b,on=false,color=steel,r=.055,g){
   d.line(a,b,on?r*1.34:r,on?gold:color,g)
   if(on)d.ball(...a.map((x,i)=>(x+b[i])*.5),r*2.3,cream,g)
 }
 function route(d,pts,on,color,r){
   for(let j=1;j<pts.length;j++)rod(d,pts[j-1],pts[j],on,color,r)
 }
 function stack(d,x,z,h,copies,color,title,ops,on=false,width=.84){
   const g=d.group(x,0,z,ops)
   const dy=.116
   d.box(0,.076,0,width+.24,.151,1.17,on?gold:dark,g)
   for(let i=0;i<copies;i++){
     const offset=i-(copies-1)*.5
     d.box(offset*dy,.163+h/2,-offset*.122,width,h,.132,on&&i===copies-1?gold:color,g)
   }
   tag(d,0,h+.598,0,title,on?gold:dark,g,.433)
   return g
 }
 function lid(d,x,z,width,depth,on,opts){
   const g=d.group(x,.59,z,opts)
   const c=on?gold:steel
   for(const a of [-1,1]){
     d.box(a*width/2,0,0,.094,.165,depth+.077,c,g)
     d.box(0,0,a*depth/2,width+.077,.165,.094,c,g)
   }
   d.ball(-width/2,.106,-depth/2,.176,c,g)
   return g
 }
 const gridPos=(i,n,x,z,dx)=>[x+(i%n-(n-1)/2)*dx,z+(Math.floor(i/n)-(n-1)/2)*dx]
 const patch=(i,n,k,w)=>Math.floor(i/k)*n+i%k+Math.floor(w/(n-k+1))*n+w%(n-k+1)
 lessons[133]={
   family,alias:'Convolution · stride · zero padding · atrous dilated convolution',
   title:'Bước trượt, đệm và độ giãn',
   intro:'Cùng chín trọng số nhưng bộ lọc có thể nhìn xa hơn hoặc đi nhanh hơn. Hãy phân biệt khoảng cách lấy mẫu với bước dịch cả cửa sổ.',
   steps:['Đệm P ô 0 mỗi phía của ảnh 5×5.','Nhân 3×3 với độ giãn D phủ bề rộng Kₑ = 1 + 2D. Bước S dịch cả khung.','Tính số vị trí vừa khít rồi cộng chín ô được lấy mẫu tại từng vị trí.'],
   code:['Kₑ = D(K − 1) + 1','M = ⌊(N + 2P − Kₑ)/S⌋ + 1','r = iS − P,  c = jS − P','Yᵢⱼ = ∑ X[r+aD, c+bD]'],
   detail:'Trong tương quan chéo hai chiều, mỗi tọa độ đầu ra dùng cùng một nhân K×K. Độ giãn D làm hai điểm liên tiếp trên nhân cách nhau D điểm ảnh. Bước trượt S là khoảng dịch của gốc cửa sổ giữa hai đầu ra. Với đệm 0, mọi chỉ số ngoài ảnh đều trả về 0. Mô hình dùng nhân toàn số 1, một kênh và không có độ lệch.\nVí dụ ảnh vuông N = 5 có X[r,c] = r+c với chỉ số bắt đầu từ 0. Đặt K = 3, D = 2, S = 1, P = 1.\nBước 1. Chiều rộng hữu hiệu Kₑ = 2 × (3 − 1) + 1 = 5. Hai ô đệm làm bề rộng khả dụng thành 7. Số cột đầu ra M = ⌊(7 − 5)/1⌋ + 1 = 3, số hàng cũng bằng 3.\nBước 2. Tại đầu ra [0,0], các chỉ số hàng và cột là −1, 1, 3. Bỏ năm ô đệm bằng 0. Bốn ô còn lại cho 2 + 4 + 4 + 6 = 16.\nBước 3. Tại [1,1], mỗi chiều lấy các chỉ số 0, 2, 4. Tổng ba hàng bằng 6 + 12 + 18 = 36. Đổi S thành 2 thì chỉ còn 2×2 vị trí và cửa sổ ở giữa không được xét.\nĐộ giãn tăng phạm vi không gian mà số trọng số vẫn là 9. Ghép nhiều tầng dùng cùng độ giãn có thể bỏ sót đều đặn một số vị trí. Thử đổi D về 1 và kiểm tra ô nào trước đây bị bỏ qua.\nĐọc thêm Dumoulin và Visin, A Guide to Convolution Arithmetic for Deep Learning, 2016.',
   quiz:['N = 5, K = 3, D = 2, P = 1 và S = 2. Đầu ra rộng bao nhiêu ô?',['2','3','4'],0,'Nhân phủ 5 ô. Đặt được ⌊(5 + 2 − 5)/2⌋ + 1 = 2 vị trí.'],
   params:[num('s','Bước S',1,1,2),menu('mode','Đệm · Giãn',3,['0 · 1','1 · 1','0 · 2','1 · 2'])],
   sim({s,mode}){
     const P=mode%2,D=mode<2?1:2,N=5+2*P,E=2*D+1,M=Math.floor((N-E)/s)+1
     const X=rows(N*N).map(i=>{const r=Math.floor(i/N)-P,c=i%N-P;return Math.min(r,c)<0||Math.max(r,c)>4?0:r+c})
     const lists=rows(M*M).map(i=>rows(9).map(j=>(Math.floor(i/M)*s+Math.floor(j/3)*D)*N+i%M*s+j%3*D))
     const Y=lists.map(a=>sum(a.map(v=>X[v]))),state={X,Y,P,D,N,E,M,lists,t:0}
     const out=[fr(0,'Khoảng cách giữa hai ô được lấy là '+D+'. Nhân phủ 1 + 2 × '+D+' = '+E+' ô mỗi chiều.',['K = 3','D = '+D,'Kₑ = '+E],state),
       fr(1,'M = ⌊('+N+' − '+E+') / '+s+'⌋ + 1 = '+M+'. Có '+M*M+' vị trí trên ảnh đã đệm.',['S = '+s,'P = '+P,'Đầu ra '+M+'×'+M],state)]
     Y.forEach((v,t)=>{
       const i=Math.floor(t/M),j=t%M,stats=['Vị trí '+(t+1)+'/'+Y.length,'Y['+i+','+j+'] = '+v]
       if(t===0)out.push(fr(2,'Gốc cửa sổ là ('+fmt(-P)+'; '+fmt(-P)+') theo tọa độ ảnh gốc. Ô ngoài ảnh cho giá trị 0.',stats.slice(0,1),state))
       out.push(fr(3,'Y['+i+','+j+'] = '+lists[t].map(q=>X[q]).join(' + ')+' = '+v+'.',stats,{...state,t}))
     })
     return out
   }
 }
 models[133]=(d,p,k,{state:q})=>{
   desk(d,'Kéo chốt vàng sang vùng khác. Chạm ô đầu ra để truy vết.',-4,60,.42,14.0)
   const {P,D,X,Y,N,E,M,t,lists}=q,dx=5/N,dy=4.56/M
   X.forEach((v,i)=>{
     const [x,z]=gridPos(i,N,-3.04,0,dx),on=lists[t].includes(i),padded=P&&Math.min(i%N,Math.floor(i/N),N-1-i%N,N-1-Math.floor(i/N))===0
     d.box(x,.179,z,dx*.936,.302,dx*.936,on?gold:padded?slate:ice)
     tag(d,x,.36,z,v,on?gold:padded?slate:dark,null,.39)
   })
   const origin=-3.04+dx*(E-N)/2,oz=dx*(E-N)/2
   const jump=(x,z)=>d.jump(3+M*clamp(Math.round((z-oz)/dx/p.s),0,M-1)+clamp(Math.round((x-origin)/dx/p.s),0,M-1))
   lid(d,origin+(t%M)*p.s*dx,oz+Math.floor(t/M)*p.s*dx,E*dx,E*dx,true,{name:'Vùng lấy mẫu',id:'region',drop:jump,click:()=>d.jump(3+(t+1)%Y.length)})
   Y.forEach((v,i)=>{
     const [x,z]=gridPos(i,M,3.15,0,dy),g=d.group(x,0,z,{name:'Ô đầu ra '+(i+1),click:()=>d.jump(3+i)})
     const side=Math.min(dy*.9,1.67)
     d.box(0,.19,0,side,.352,side,i===t?gold:i<t?green:slate,g)
     tag(d,0,.455,0,k>=3&&i<=t?v:'?',i===t?gold:dark,g,.416)
   })
   tag(d,-3.03,.74,-2.84,'D = '+D+'  ·  P = '+P,cream)
   tag(d,3.15,.74,-2.84,'Y · '+M+'×'+M,mint)
 }
 lessons[134]={
   family,alias:'Max pooling · average pooling · backward pass · subsampling',
   title:'Gộp cực đại và trung bình',
   intro:'Lớp gộp rút gọn bản đồ đặc trưng. Phép gộp cũng quyết định vị trí nhận gradient khi huấn luyện.',
   steps:['Chia ảnh 4×4 thành bốn cửa sổ 2×2 không chồng lấn.','Lấy số lớn nhất hoặc trung bình trong từng cửa sổ.','Đặt gradient đầu ra bằng 1 và theo dõi đường truyền ngược tới mỗi ô nguồn.'],
   code:['A = X[2i:2i+2, 2j:2j+2]','y = max(A) hoặc tổng(A)/4','g = ∂L/∂y = 1','dA = g × one_hot(argmax A) hoặc g/4'],
   detail:'Pooling xử lý riêng từng kênh. Với cửa sổ 2×2, bước 2 và không đệm, mỗi chiều không gian giảm một nửa còn số kênh giữ nguyên. Cực đại giữ phản hồi mạnh nhất. Trung bình thể hiện mức phản hồi chung nên có thể làm mờ một đỉnh hẹp.\nVí dụ cửa sổ đầu có hai hàng [1, 3] và [2, 4]. Đặt mất mát L bằng tổng bốn đầu ra nên mỗi đạo hàm theo đầu ra bằng 1.\nBước 1. Gộp cực đại cho y = 4. Chỉ số được lưu là hàng 1, cột 1 theo quy ước từ 0. Gộp trung bình cho y = (1 + 3 + 2 + 4)/4 = 2,5.\nBước 2. Với cực đại duy nhất, tăng phần tử thắng thêm h nhỏ làm y tăng h. Thay đổi nhỏ ở các ô còn lại không làm y đổi. Gradient theo hàng là [0, 0] rồi [0, 1].\nBước 3. Với trung bình, mỗi phần tử đóng góp 1/4 nên gradient ở cả bốn ô đều là 0,25. Tổng gradient trong cửa sổ bằng 1 ở cả hai chế độ.\nKéo giá trị 4 về 3 để tạo hai cực đại. Tại điểm hòa, hàm max không khả vi theo nghĩa thông thường. Mô phỏng chọn ô đầu tiên theo thứ tự hàng rồi cột để nhận toàn bộ gradient, một lựa chọn hợp lệ trong tập đạo hàm dưới. Nếu các cửa sổ chồng lấn, cần cộng các đóng góp cùng đến một điểm ảnh.\nĐọc thêm Goodfellow, Bengio và Courville, Deep Learning, chương 9.3.',
   quiz:['Gộp trung bình 2×2 nhận gradient 2 từ lớp sau. Mỗi ô nguồn nhận bao nhiêu?',['2','0,5','0,25'],1,'Đạo hàm của trung bình theo mỗi ô là 1/4. Nhân với 2 được 0,5.'],
   params:[menu('avg','Cách gộp',0,['Cực đại','Trung bình']),num('v','Ô vàng',4,0,9)],
   sim({avg,v}){
     const X=[1,3,7,2,2,v,5,1,0,2,3,4,5,1,2,8]
     const ids=rows(4).map(i=>[0,1,4,5].map(j=>j+(i%2)*2+Math.floor(i/2)*8))
     const A=ids.map(t=>t.map(j=>X[j])),Y=A.map(a=>avg?sum(a)/4:Math.max(...a)),G=A.map(a=>a.map((x,j)=>avg?.25:+(a.indexOf(Math.max(...a))===j)))
     const out=[fr(0,'Bốn vùng không giao nhau. Vùng trên trái có các số '+vec(A[0])+'.',['Ảnh 4×4','Cửa sổ 2×2','Bước 2'],{X,Y,ids,G,i:0})]
     A.forEach((a,i)=>out.push(fr(1,(avg?'('+a.join(' + ')+') / 4':'max '+vec(a))+' = '+fmt(Y[i])+'. Ghi vào ô thứ '+(i+1)+'.',['Ô '+(i+1)+'/4','y = '+fmt(Y[i])],{X,Y,ids,G,i})))
     out.push(fr(2,'L = '+Y.map(x=>fmt(x)).join(' + ')+' = '+fmt(sum(Y))+'. Đạo hàm theo mỗi đầu ra là 1.',['L = '+fmt(sum(Y)),'g = 1'],{X,Y,ids,G,i:0}))
     G.forEach((g,i)=>out.push(fr(3,'Vùng '+(i+1)+' nhận gradient '+vec(g)+'. '+(avg?'Chia đều cho 4 ô.':'Ô cực đại đầu tiên nhận 1.'),['Vùng '+(i+1)+'/4','Tổng dA = '+sum(g)],{X,Y,ids,G,i})))
     return out
   }
 }
 models[134]=(d,p,k,{state:s,line:l})=>{
   desk(d,'Kéo cột vàng lên xuống. Chạm ô kết quả để xem gradient.',-6,57,.69,14.4)
   s.X.forEach((v,i)=>{
     let [x,z]=gridPos(i,4,-2.84,0,1.16)
     const g=d.group(x,.21+.107*v,z,i===5?{name:'Giá trị ô [1,1]',id:'value',plane:'xy',drop:(x,y)=>d.set('v',(y-.21)/.107,true),click:()=>d.set('v',(v+1)%10,true)}:{})
     const j=s.ids[s.i].indexOf(i),on=j!==-1
     d.box(0,-.0535*v,0,1.04,.19+.107*v,1.04,i===5?gold:on?green:blue,g)
     tag(d,0,.23,0,l===3&&on?fmt(s.G[s.i][j]):v,i===5?gold:on?mint:dark,g,.41)
   })
   s.Y.forEach((v,i)=>{
     const [x,z]=gridPos(i,2,3.11,0,1.87)
     const g=d.group(x,.25,z,{name:'Xem lan truyền ngược',click:()=>d.jump(6+i)})
     d.box(0,0,0,1.64,.39,1.64,i===s.i?gold:green,g)
     tag(d,0,.42,0,l===3?'g = 1':k&&i<k?fmt(v):'?',i===s.i?gold:dark,g,.48)
   })
   tag(d,-2.84,1.66,-2.52,l===3?'Gradient vùng '+(s.i+1):'Đầu vào',ice)
   tag(d,3.11,1.35,-2.18,p.avg?'Trung bình':'Cực đại',mint)
   tag(d,.27,.54,.04,l===3?'←':'→',cream,null,.56)
 }


 lessons[135]={
   family,alias:'Convolutional backpropagation · gradient kernel · weight sharing',
   title:'Gradient của bộ lọc tích chập',
   intro:'Một trọng số được dùng tại nhiều vị trí ảnh. Khi học, mỗi vị trí gửi về một phần gradient để cùng sửa trọng số đó.',
   steps:['Áp nhân 2×2 lên ảnh 3×3 với bước 1, không đệm.','Chọn L bằng nửa tổng bình phương đầu ra. Mỗi ô có gradient bằng chính đầu ra.','Nhân từng vùng với gradient tại đó, cộng dồn rồi cập nhật nhân.'],
   code:['Yᵢⱼ = tổng(X_vùng ⊙ W)','L = ½ ∑ Yᵢⱼ²,  G = Y','dW += Gᵢⱼ × X_vùng','W′ = W − η dW','L′ = ½ ∑ (X ⋆ W′)²'],
   detail:'Phép ⋆ ở đây là tương quan chéo theo cách các thư viện học sâu thường cài đặt tích chập. Dùng một mẫu, một kênh vào, một kênh ra và không có độ lệch. Với phần tử W[a,b], đạo hàm của Y[i,j] theo W[a,b] chính là X[i+a,j+b]. Vì vậy dW[a,b] = Σᵢⱼ G[i,j]X[i+a,j+b]. Ký hiệu ⊙ biểu thị nhân theo từng phần tử.\nVí dụ ảnh 3×3 chứa các số 1 đến 9 theo từng hàng. Bộ lọc có hai hàng [1, 0] và [0, −1]. Tốc độ học η = 0,001.\nBước 1. Ô đầu cho 1 × 1 + 2 × 0 + 4 × 0 + 5 × (−1) = −4. Ba ô còn lại cũng bằng −4. Do đó L = ½ × 4 × 16 = 32 và toàn bộ G bằng −4.\nBước 2. Trọng số góc trên trái nhân với các số 1, 2, 4, 5 ở bốn vùng. Gradient tương ứng bằng −4 × (1 + 2 + 4 + 5) = −48. Tính tương tự được hai hàng dW là [−48, −64] và [−96, −112].\nBước 3. Trừ 0,001 lần dW khỏi W. Hai hàng mới là [1,048; 0,064] và [0,096; −0,888]. Giá trị đầu ra đầu tiên đổi thành 1,048 + 0,128 + 0,384 − 4,44 = −2,88. Chạy lại toàn bộ phép tính để kiểm tra mức giảm của L.\nThử đổi điểm ảnh giữa. Điểm này có mặt ở cả bốn vùng nhưng nhân với bốn trọng số khác nhau. Mục tiêu đưa mọi đầu ra về 0 được chọn để tách riêng phép lấy đạo hàm. Trong mạng phân loại, G đến từ những lớp phía sau.\nĐọc thêm Goodfellow, Bengio và Courville, Deep Learning, chương 9.5.',
   quiz:['Nếu một trọng số được dùng tại bốn vùng, gradient của nó được tính thế nào?',['Chỉ lấy vùng đầu','Cộng bốn đóng góp','Lấy giá trị lớn nhất'],1,'Quy tắc dây chuyền cộng gradient qua mọi nhánh dùng cùng một tham số.'],
   params:[num('center','Ô giữa',5,1,9),num('rate','η × 1000',1,1,2,.25)],
   sim({center,rate}){
     const X=[1,2,3,4,center,6,7,8,9],W=[1,0,0,-1],eta=rate/1000
     const ids=rows(4).map(i=>rows(4).map(j=>patch(j,3,2,i))),A=ids.map(row=>row.map(j=>X[j]))
     const run=w=>A.map(row=>sum(row.map((v,i)=>v*w[i]))),cost=y=>sum(y.map(sq))/2
     const Y=run(W),L=cost(Y),base={X,W,ids,Y,L},out=[]
     Y.forEach((v,i)=>out.push(fr(0,'Vùng '+(i+1)+' cho '+A[i][0]+' × 1 + 0 + 0 − '+A[i][3]+' = '+fmt(v)+'.',['Vùng '+(i+1)+'/4','y = '+fmt(v)],{...base,i})))
     out.push(fr(1,'L = ½ × ('+Y.map(sq).join(' + ')+') = '+fmt(L)+'. G = '+vec(Y)+'.',['L = '+fmt(L),'G = Y'],{...base,i:0}))
     let grad=[0,0,0,0]
     A.forEach((row,i)=>{
       const prev=grad[0]
       grad=grad.map((g,j)=>g+Y[i]*row[j])
       out.push(fr(2,'Vùng '+(i+1)+' cập nhật dW[0,0] = '+fmt(prev)+' + ('+fmt(Y[i])+') × '+row[0]+' = '+fmt(grad[0])+'.',['Vùng '+(i+1),'dW '+vec(grad)],{...base,i,grad}))
     })
     const U=W.map((v,j)=>v-eta*grad[j]),result=run(U),L2=cost(result)
     out.push(fr(3,'W′[0,0] = 1 − '+fmt(eta,5)+' × ('+fmt(grad[0])+') = '+fmt(U[0],5)+'. Cập nhật đủ bốn trọng số.',['η = '+fmt(eta,5),'dW₀₀ = '+fmt(grad[0])],{...base,W:U,grad,i:0}))
     out.push(fr(4,'Đầu ra mới ≈ '+vec(result)+'. L chuyển từ '+fmt(L)+' xuống '+fmt(L2)+'.',['L = '+fmt(L),'L′ ≈ '+fmt(L2)],{...base,W:U,grad,Y:result,i:0,L2}))
     return out
   }
 }
 models[135]=(d,p,k,{state:s,line:l})=>{
   desk(d,'Kéo ô giữa lên xuống. Chạm đầu ra để cộng gradient.',-5,52,.85,14.2)
   s.X.forEach((v,i)=>{
     const [x,z]=gridPos(i,3,-3.78,.1,1.073),active=s.ids[s.i].includes(i)
     const g=d.group(x,.22+.097*v,z,i===4?{name:'Ô ảnh giữa',id:'center',plane:'xy',drop:(u,y)=>d.set('center',(y-.22)/.097,true),click:()=>d.set('center',v===9?1:v+1,true)}:{})
     d.box(0,-.0485*v,0,.985,.185+.097*v,.985,i===4?gold:active?green:blue,g)
     tag(d,0,.214,0,v,i===4?gold:active?mint:dark,g)
   })
   s.W.forEach((w,i)=>{
     const [x,z]=gridPos(i,2,.32,.1,1.35)
     d.box(x,.42,z,1.22,.76,1.25,l===2?gold:purple)
     tag(d,x,.966,z,l===2?fmt(s.grad[i]):fmt(w,4),l===2?gold:cream,null,.404)
   })
   s.Y.forEach((v,i)=>{
     const [x,z]=gridPos(i,2,4.05,.1,1.38)
     const g=d.group(x,.37,z,{name:'Đóng góp vùng '+(i+1),click:()=>d.jump(5+i)})
     d.box(0,0,0,1.22,.69,1.27,i===s.i?gold:slate,g)
     tag(d,0,.516,0,fmt(v,3),i===s.i?gold:cream,g,.416)
   })
   tag(d,-3.78,1.26,-2.08,'X · vùng '+(s.i+1),ice)
   tag(d,.32,1.26,-2.08,l===2?'dW':l>=3?'W′':'W',cream)
   tag(d,4.05,1.26,-2.08,l===2?'G':l===4?'Y′':'Y',mint)
   tag(d,0,.31,2.34,l===2?'← Cộng theo vị trí':'Tương quan chéo →',dark)
 }

 lessons[136]={
   family,alias:'LeNet-5 · VGG · CNN architecture · parameter count',
   title:'Xếp tầng CNN từ LeNet đến VGG',
   intro:'Thay một nhân 5×5 bằng hai tầng 3×3 ảnh hưởng thế nào đến số tham số, vùng tiếp nhận và kích thước đầu ra?',
   steps:['Chọn hai khối kiểu LeNet hoặc VGG thu nhỏ. Theo dõi kích thước H×W×C.','Đếm trọng số và độ lệch mỗi lớp. Sau mỗi khối, gộp 2×2 bước 2.','Trải phẳng đầu ra, nối với 10 lớp và cộng tổng số tham số.'],
   code:['H′ = H + 2P − K + 1','tham_số = (K²Cᵢₙ + 1) × Cₒᵤₜ','H_gộp = ⌊H′/2⌋','n = H²C','tham_số_cuối = (n + 1) × 10'],
   detail:'Hai cấu hình minh họa cách xếp tầng, đã thu nhỏ để tính tay. Kiểu LeNet ở đây dùng nhân 5×5 không đệm, 6 rồi 16 kênh. Kiểu VGG dùng hai lớp 3×3 đệm 1 mỗi khối, 8 rồi 16 kênh. Mỗi lớp tích chập đi kèm ReLU, mỗi khối kết thúc bằng gộp cực đại. Đầu phân loại chỉ có một lớp tuyến tính 10 đầu ra. Các cấu hình không tái tạo toàn bộ kiến trúc gốc.\nVí dụ ảnh xám 32×32×1 qua cấu hình kiểu LeNet. Mỗi kênh đầu ra có một độ lệch riêng.\nBước 1. Nhân 5×5 cho 28×28×6 với (25 × 1 + 1) × 6 = 156 tham số. Gộp còn 14×14×6 và không thêm tham số.\nBước 2. Khối sau cho 10×10×16 với (25 × 6 + 1) × 16 = 2.416 tham số. Gộp tiếp được 5×5×16, tương ứng 400 phần tử khi trải phẳng.\nBước 3. Lớp cuối cần (400 + 1) × 10 = 4.010 tham số. Tổng bằng 156 + 2.416 + 4.010 = 6.582. Tăng cạnh ảnh có thể làm lớp cuối tăng mạnh dù số trọng số tích chập không đổi.\nHai lớp 3×3 bước 1 có vùng tiếp nhận lý thuyết bằng một lớp 5×5 tại vùng trong ảnh. Nếu cùng C kênh vào, giữa và ra, hai lớp cần 18C² trọng số so với 25C² và cho thêm một lần phi tuyến. Không thể dùng so sánh này trực tiếp nếu thay cả số kênh hoặc cách đệm.\nĐọc thêm LeCun và cộng sự, Gradient-Based Learning Applied to Document Recognition, 1998. Simonyan và Zisserman, Very Deep Convolutional Networks for Large-Scale Image Recognition, 2015.',
   quiz:['Tích chập 5×5 nhận 6 kênh và cho 16 kênh. Kể cả độ lệch có bao nhiêu tham số?',['2.400','2.416','25.600'],1,'Mỗi kênh đầu ra có 150 trọng số và một độ lệch, tổng 151 × 16.'],
   params:[menu('vgg','Kiểu',0,['LeNet','VGG']),num('size','Cạnh ảnh',32,24,48,4)],
   sim({vgg,size}){
     let h=size,c=1,total=0
     const a=[{name:'Ảnh',h,c,total,n:0,code:0,msg:'Ảnh xám '+size+'×'+size+' có 1 kênh. Chọn từng chồng khối để xem kích thước.'}]
     for(let b=0;b<2;b++){
       const C=b?16:vgg?8:6,K=vgg?3:5,P=vgg?1:0
       for(let j=0;j<(vgg?2:1);j++){
         const old=h;h+=2*P-K+1
         const n=(K*K*c+1)*C;total+=n
         a.push({name:'Conv '+K,h,c:C,n,total,code:1,msg:old+' + '+2*P+' − '+K+' + 1 = '+h+'. Thêm ('+K*K+' × '+c+' + 1) × '+C+' = '+integer(n)+' tham số.'})
         c=C
       }
       const old=h;h=Math.floor(h/2)
       a.push({name:'Gộp',h,c,n:0,total,code:2,msg:'Gộp 2×2. Cạnh '+old+' / 2 = '+h+', giữ nguyên '+c+' kênh. Không thêm trọng số.'})
     }
     const width=h*h*c,n=(width+1)*10
     a.push({name:'Phẳng',h:1,c:width,n:0,total,code:3,msg:'Trải '+h+' × '+h+' × '+c+' = '+width+' giá trị thành véc-tơ.'})
     total+=n
     a.push({name:'Lớp',h:1,c:10,n,total,code:4,msg:'Lớp cuối cần ('+width+' + 1) × 10 = '+integer(n)+' tham số. Tổng mạng có '+integer(total)+'.'})
     return a.map((v,i)=>fr(v.code,v.msg,[v.h>1?v.h+'×'+v.h+'×'+v.c:v.c+' số','Tổng '+integer(v.total)],{a,i}))
   }
 }
 models[136]=(d,p,k,{state:s})=>{
   desk(d,'Kéo chồng ảnh lên xuống. Chạm từng tầng để xem phép tính.',-11,26,1.12,14.74)
   const X=i=>-5.05+10.1*i/(s.a.length-1)
   s.a.forEach(({name,h,c,code},i)=>{
     const height=i===0?.071*h:code>=3?code===3?2.13:.71:.57+h*.055
     const opts=i===0?{name:'Cạnh ảnh',plane:'xy',drop:(x,y)=>d.set('size',p.size+y/.071,true),click:()=>d.set('vgg',1-p.vgg)}:{name:name+' · '+i,click:()=>d.jump(i)}
     if(i)rod(d,[X(i-1),.53,0],[X(i),.53,0],k===i)
     const g=stack(d,X(i),0,height,code>=3?1:c===1?1:c<16?3:4,[ice,blue,green,purple,coral][code],name,opts,i===k,.76)
     tag(d,0,.21,1.37,h===1?integer(c):h+'²',i===k?gold:dark,g,.392)
     if(h>1)tag(d,0,.21,2.22,'C'+c,i===k?gold:ice,g,.391)
   })
   tag(d,1.49,3.25,-1.9,p.vgg?'VGG thu nhỏ':'LeNet thu nhỏ',cream)
 }

 lessons[137]={
   family,alias:'ResNet · residual connection · skip connection · identity',
   title:'Đường tắt trong ResNet',
   intro:'Đường tắt cộng trực tiếp đầu vào vào đầu ra của nhánh học. Khi truyền ngược, chính phép cộng này tạo thêm một đường cho gradient.',
   steps:['Tính nhánh dư F(x) = w × ReLU(x).','Bật đường tắt để cộng x, hoặc tắt để so sánh. Chọn L = y²/2.','Nhân gradient đầu ra với đạo hàm từng nhánh rồi cộng hai đóng góp.'],
   code:['F = w × max(0,x)','y = F + s × x','L = y²/2,  g = y','dF/dx = w × 𝟙[x > 0]','dL/dx = g × (dF/dx + s)'],
   detail:'Mô hình dùng phép cộng trước khi qua bất kỳ kích hoạt nào khác. Đặt s = 1 để có đường tắt đồng nhất, s = 0 để loại đường tắt. Với véc-tơ x, Jacobian của khối đồng nhất là I + J_F. Gradient ngược bằng (I + J_F)ᵀ nhân gradient từ lớp sau. Nếu F và x khác kích thước, cần phép chiếu hoặc cách khớp dạng phù hợp trước khi cộng.\nVí dụ chọn x = 2, w = 0,5, s = 1 và mất mát L = y²/2.\nBước 1. Nhánh học cho F = 0,5 × max(0, 2) = 1. Đường tắt mang nguyên giá trị 2. Tổng y = 1 + 2 = 3.\nBước 2. L = 3²/2 = 4,5. Gradient đi vào nút cộng là 3. Nhánh dư có đạo hàm theo x bằng 0,5, còn nhánh tắt có đạo hàm bằng 1.\nBước 3. Cộng hai đóng góp 3 × 0,5 + 3 × 1 = 4,5. Tắt đường tắt, y mới bằng 1 nên chính gradient đầu vào nút cộng cũng đổi. Kết quả dL/dx khi tắt là 1 × 0,5 = 0,5.\nThử x âm. ReLU làm nhánh dư có đạo hàm 0 nhưng đường đồng nhất vẫn truyền gradient nếu được bật. Tại x = 0, ví dụ chọn đạo hàm ReLU bằng 0. Đường tắt không bảo đảm gradient luôn lớn vì hai nhánh vẫn có thể triệt tiêu nhau.\nĐọc thêm He và cộng sự, Deep Residual Learning for Image Recognition, CVPR 2016.',
   quiz:['Tại x > 0, w = 0,5 và bật đường tắt, đạo hàm dy/dx bằng bao nhiêu?',['0,5','1','1,5'],2,'Nhánh học đóng góp 0,5 còn đường đồng nhất đóng góp 1.'],
   params:[num('x','Đầu vào x',2,-3,3,.5),menu('skip','Đường tắt',1,['Tắt','Bật']),{name:'w',value:.5,min:-1,max:1,step:.25,hidden:true}],
   sim({x,w,skip}){
     const F=w*Math.max(0,x),y=F+skip*x,L=y*y/2,J=x>0?w:0,grad=y*(J+skip),state={F,y,L,J,grad}
     const msgs=['F = '+fmt(w)+' × max(0, '+fmt(x)+') = '+fmt(F)+'.','y = '+fmt(F)+' + '+skip+' × ('+fmt(x)+') = '+fmt(y)+'.','L = ('+fmt(y)+')² / 2 = '+fmt(L)+'. Nút cộng nhận g = '+fmt(y)+'.','Nhánh học có đạo hàm '+fmt(J)+'. Phần gradient truyền về qua nhánh này bằng '+fmt(y*J)+'.','dL/dx = '+fmt(y)+' × ('+fmt(J)+' + '+skip+') = '+fmt(grad)+'.']
     return msgs.map((msg,j)=>fr(j,msg,['w = '+fmt(w),'s = '+skip,j===4?'dL/dx = '+fmt(grad):j>=1?'y = '+fmt(y):'F = '+fmt(F)],state))
   }
 }
 models[137]=(d,p,k,{state:s})=>{
   desk(d,'Kéo x lên xuống. Chạm w đổi hệ số, chạm s bật đường tắt.',-6,42,1.02,14.28)
   const y=1.75+p.x*.345,A=[-4.47,y,0],B=[2.14,1.54,0]
   route(d,[A,[-2.57,1.44,-1.62],[.09,1.44,-1.62],B],k===0||k===3,blue,.09)
   route(d,[A,[-2.57,.67,1.89],[.09,.67,1.89],B],p.skip&&(k===1||k===4),p.skip?green:slate,.093)
   const input=d.group(...A,{id:'x',name:'Đầu vào x',plane:'xy',drop:(x,v)=>d.set('x',(v-1.75)/.345,true),click:()=>d.set('x',p.x>=3?-3:p.x+.5,true)})
   d.cyl(-4.47,y/2,0,.072,y,steel);d.ball(0,0,0,.52,gold,input);tag(d,0,.88,0,'x '+fmt(p.x),gold,input)
   const w=d.group(-1.29,1.43,-1.62,{name:'Đổi hệ số w',click:()=>d.set('w',p.w>=1?-1:p.w+.25,true)})
   d.box(0,0,0,2.2,1.06,1.05,blue,w);tag(d,0,.73,0,'w = '+fmt(p.w),ice,w)
   tag(d,0,.03,.62,k>=3?'J = '+fmt(s.J):'F = '+fmt(s.F),dark,w)
   const g=d.group(-1.29,.66,1.89,{name:'Công tắc đường tắt',click:()=>d.set('skip',1-p.skip,true)})
   d.box(0,0,0,2.01,.55,.92,p.skip?green:coral,g);tag(d,0,.57,0,'s = '+p.skip,cream,g)
   d.ball(...B,.527,green);tag(d,2.14,2.44,0,'+',cream,null,.55)
   rod(d,B,[4.53,1.54,0],k>=2)
   d.ball(4.53,1.54,0,.53,coral)
   tag(d,4.53,2.49,0,'y '+(k?fmt(s.y):'?'),cream)
   if(k>=2)tag(d,2.75,.31,2.08,k===4?'dL/dx = '+fmt(s.grad):'g = '+fmt(s.y),gold)
 }


 lessons[138]={
   family,alias:'Inception v1 · GoogLeNet · bottleneck · multi-scale CNN',
   title:'Inception và tích chập 1×1',
   intro:'Đưa cùng một bản đồ qua bốn nhánh song song. Nhân 1×1 có thể giảm số kênh trước phép lọc 3×3 hoặc 5×5 đắt hơn.',
   steps:['Tách đầu vào 16×16×32 cho bốn nhánh.','Chọn số kênh trung gian cho nhánh 3×3 và 5×5. Đếm các trọng số, bỏ qua độ lệch.','Ghép theo chiều kênh. So với phương án bỏ hai phép giảm kênh.'],
   code:['A = 32 × 8','B = 32b + 9b × 16','C = 32c + 25c × 8','D = 32 × 8 sau gộp','W = A+B+C+D,  Cₒᵤₜ = 8+16+8+8'],
   detail:'Khối Inception kiểu GoogLeNet khai thác nhiều kích thước vùng tiếp nhận tại cùng một tầng. Tất cả nhánh trong ví dụ dùng bước 1. Nhân 3×3 và gộp cực đại 3×3 đệm 1, nhân 5×5 đệm 2. Nhờ vậy bốn đầu ra có cùng kích thước không gian. Phép ghép nối đặt chúng cạnh nhau theo trục kênh.\nVí dụ đầu vào 16×16×32, hai số kênh trung gian b = 8 và c = 4. Bỏ qua độ lệch, phép kích hoạt và chi phí so sánh khi gộp.\nBước 1. Nhánh A dùng tích chập 1×1 cho 8 kênh, cần 32 × 8 = 256 trọng số. Nhánh B giảm còn 8 kênh bằng nhân 1×1 rồi lọc 3×3 cho 16 kênh, cần 32 × 8 + 9 × 8 × 16 = 1.408 trọng số.\nBước 2. Nhánh C giảm còn 4 kênh rồi lọc 5×5 cho 8 kênh. Chi phí là 32 × 4 + 25 × 4 × 8 = 928 trọng số. Nhánh D gộp trước, sau đó dùng 1×1 cho 8 kênh, thêm 256 trọng số.\nBước 3. Ghép bốn kết quả cho 16×16×40. Tổng 256 + 1.408 + 928 + 256 = 2.848 trọng số. Bỏ hai lớp giảm kênh, khối cần 256 + 4.608 + 6.400 + 256 = 11.520 trọng số.\nTăng b hoặc c không đổi số kênh cuối nhưng làm tăng chi phí. Nếu cả hai cùng bằng 32, hai tầng 1×1 chỉ tăng chi phí vì không còn giảm chiều. Hãy tính ngưỡng b để riêng nhánh B rẻ hơn 3×3 trực tiếp. Điều kiện 176b < 4.608 cho b nguyên tối đa 26.\nĐọc thêm Szegedy và cộng sự, Going Deeper with Convolutions, CVPR 2015.',
   quiz:['Bốn nhánh có 8, 16, 8, 8 kênh và cùng kích thước ảnh. Sau khi ghép có bao nhiêu kênh?',['8','16','40'],2,'Ghép theo trục kênh cộng số kênh từng nhánh, được 40.'],
   params:[num('b','Kênh b',8,4,32,4),num('c','Kênh c',4,4,32,4)],
   sim({b,c}){
     const counts=[32*8,32*b+9*b*16,32*c+25*c*8,32*8],total=sum(counts),direct=32*(8+9*16+25*8+8),pct=100*(1-total/direct)
     const msgs=['A dùng 1×1, cần 32 × 8 = '+counts[0]+' trọng số.','B cần 32 × '+b+' + 9 × '+b+' × 16 = '+integer(counts[1])+' trọng số.','C cần 32 × '+c+' + 25 × '+c+' × 8 = '+integer(counts[2])+' trọng số.','D gộp từng kênh rồi chiếu từ 32 về 8. Cần 32 × 8 = 256 trọng số.','Ghép thành 40 kênh. '+integer(total)+' so với '+integer(direct)+' trọng số, '+(pct>=0?'giảm ':'tăng ')+fmt(Math.abs(pct),2)+'%.']
     return msgs.map((msg,i)=>fr(i,msg,['Tổng '+integer(sum(counts.slice(0,i+1))),i<4?'Nhánh '+'ABCD'[i]:'16×16×40'],{counts,total,direct,pct}))
   }
 }
 models[138]=(d,p,k,f)=>{
   desk(d,'Kéo khối b hoặc c lên xuống. Chạm từng nhánh để chọn.',-5,49,.87,14.42)
   stack(d,-4.86,0,1.68,4,ice,'32 kênh',{name:'Đầu vào',click:()=>d.jump(0)},false,.86)
   const colors=[blue,green,purple,coral]
   const names=['1×1 · 8','3×3 · 16','5×5 · 8','1×1 · 8']
   ;[-2.1,-.7,.7,2.1].forEach((z,i)=>{
     const on=i===k||k===4
     route(d,[[-4.8,.66,0],[-3.3,.66,z],[2.49,.66,z],[4.46,.66,0]],on,colors[i],.068)
     if(i===1||i===2){
       const key=i===1?'b':'c',v=p[key],g=d.group(-1.41,.69,z,{name:'Kênh '+key,id:key,plane:'xy',drop:(x,y)=>d.set(key,v+(y-.69)*12,true),click:()=>d.jump(i)})
       d.box(0,0,0,1.06+v*.032,.64,.87,gold,g)
       tag(d,0,.36,.1,key+' = '+v,gold,g,.416)
     }else if(i===3){
       d.box(-1.41,.69,z,1.77,.62,.89,steel)
       tag(d,-1.41,1.07,z,'Gộp',cream)
     }
     const r=d.group(1.23,.67,z,{name:'Nhánh '+'ABCD'[i],click:()=>d.jump(i)})
     d.box(0,0,0,1.94,.64,.89,on?gold:colors[i],r)
     tag(d,0,.386,.04,names[i],on?gold:dark,r,.426)
   })
   const g=d.group(4.59,0,0,{name:'Ghép kênh',click:()=>d.jump(4)})
   colors.forEach((c,i)=>d.box(0,.428+.425*i,0,1.17,.39,1.43,c,g))
   tag(d,0,2.35,0,'40 kênh',k===4?gold:mint,g)
   tag(d,-4.32,.27,2.34,'Σ '+integer(sum(f.state.counts.slice(0,k+1))),cream)
 }

 lessons[139]={
   family,alias:'MobileNet v1 · depthwise separable convolution · pointwise · MACs',
   title:'Tách tích chập kiểu MobileNet',
   intro:'Tách phép lọc không gian khỏi việc trộn kênh có thể giảm mạnh chi phí. So sánh hai cách xử lý cùng bản đồ 14×14.',
   steps:['Tính chi phí tích chập chuẩn 3×3 từ M kênh đến N kênh.','Lọc riêng từng kênh bằng 3×3, sau đó trộn M kênh bằng nhân 1×1.','So trọng số và số phép nhân tích lũy MAC trên toàn bản đồ.'],
   code:['W_chuẩn = 9MN','W_riêng = 9M','W_trộn = MN','W_tách = 9M + MN','MAC = 14² × W,  tỉ_số = 1/N + 1/9'],
   detail:'Tích chập chuẩn học một nhân không gian riêng cho từng cặp kênh vào và ra. Tích chập depthwise ở đây dùng đúng một nhân trên mỗi kênh vào. Tầng pointwise thực hiện một phép biến đổi tuyến tính M chiều sang N chiều tại mỗi vị trí. Ví dụ bỏ độ lệch, chuẩn hóa và kích hoạt, dùng bước 1 và đệm 1 cho nhân 3×3.\nVí dụ bản đồ 14×14 có M = 8 kênh đầu vào, N = 16 kênh đầu ra. Quy ước một phép nhân cộng tích lũy là một MAC.\nBước 1. Tích chập chuẩn có 3 × 3 × 8 × 16 = 1.152 trọng số. Có 196 vị trí nên cần 196 × 1.152 = 225.792 MAC.\nBước 2. Tầng lọc riêng dùng 9 × 8 = 72 trọng số. Tầng trộn kênh dùng 8 × 16 = 128 trọng số. Tổng là 200, tương ứng 39.200 MAC trên toàn bản đồ.\nBước 3. Tỉ số chi phí là 200/1.152 = 1/16 + 1/9 ≈ 17,36%. Số MAC giảm khoảng 82,64%. Tỉ số này phụ thuộc N nhưng không phụ thuộc M khi giữ cùng độ phân giải.\nHạn chế của dạng tách là với mỗi kênh vào, mọi đầu ra cùng dùng một mẫu lọc không gian trước khi trộn. Không phải mọi nhân chuẩn đều biểu diễn được theo cách này. Số MAC nhỏ hơn cũng không bảo đảm thời gian thực thi giảm cùng tỉ lệ vì còn băng thông bộ nhớ và hiện thực trên phần cứng.\nĐọc thêm Howard và cộng sự, MobileNets: Efficient Convolutional Neural Networks for Mobile Vision Applications, 2017.',
   quiz:['Với M = 8, mỗi kênh có một bộ lọc riêng 3×3. Cần bao nhiêu trọng số ở bước này?',['72','128','1.152'],0,'Mỗi kênh cần 9 trọng số và có 8 kênh, tổng 72. Chưa tính phép trộn.'],
   params:[num('m','Kênh M',8,4,16,4),num('n','Kênh N',16,8,32,8)],
   sim({m,n}){
     const full=9*m*n,dw=9*m,pw=m*n,total=dw+pw,ratio=total/full
     const msgs=['Chuẩn 3×3 cần 9 × '+m+' × '+n+' = '+integer(full)+' trọng số.','Lọc độc lập '+m+' kênh nên cần 9 × '+m+' = '+dw+' trọng số.','Trộn bằng 1×1. Cần '+m+' × '+n+' = '+integer(pw)+' trọng số.','Cộng hai tầng, '+dw+' + '+pw+' = '+total+'. Chỉ còn '+fmt(100*ratio,2)+'% số trọng số.','Ở 196 vị trí, chi phí giảm từ '+integer(196*full)+' xuống '+integer(196*total)+' MAC.']
     return msgs.map((msg,i)=>fr(i,msg,['M = '+m,'N = '+n,i<4?'W = '+integer([full,dw,pw,total][i]):'Giảm '+fmt(100*(1-ratio),2)+'%'],{full,dw,pw,total,ratio}))
   }
 }
 models[139]=(d,p,k,{state:s})=>{
   desk(d,'Kéo khối đầu hoặc cuối lên xuống để đổi số kênh.',-8,44,.96,14.5)
   const count=p.m/4,zpos=i=>(i-(count-1)/2)*1.24
   for(const [x,key] of [[-4.71,'m'],[4.71,'n']]){
     const inc=key==='m'?4:8,v=p[key]
     const g=stack(d,x,0,.97+.34*v/inc,1+v/inc,key==='m'?ice:mint,key.toUpperCase()+' = '+v,{name:'Số kênh '+key,plane:'xy',drop:(u,y)=>d.set(key,v+y*inc/.43,true),click:()=>d.set(key,v===4*inc?inc:v+inc,true)},false,.89)
     tag(d,0,.2,1.53,key==='m'?'Vào':'Ra',cream,g)
   }
   for(let i=0;i<count;i++){
     const z=zpos(i),color=[green,blue,coral,purple][i]
     route(d,[[-4.6,.79,0],[-3.42,.79,z],[-.92,.79,z],[1.38,.79,0]],k===1,color,.065)
     const g=d.group(-1.98,.79,z,{name:'Lọc riêng từng kênh',click:()=>d.jump(1)})
     d.box(0,0,0,1.15,.24,1.06,color,g)
     rows(9).forEach(q=>d.box((q%3-1)*.307,.17,(Math.floor(q/3)-1)*.294,.262,.1,.252,k===1?gold:cream,g))
   }
   stack(d,1.44,0,1.87,3,purple,'1×1',{name:'Trộn kênh',click:()=>d.jump(2)},k===2)
   rod(d,[1.44,.91,0],[4.58,.91,0],k===2,green,.13)
   tag(d,-1.93,1.51,-2.46,'3×3 · '+s.dw,ice)
   tag(d,1.46,.22,1.44,s.pw+' hệ số',mint)
   tag(d,-.42,.27,2.59,k===0?'Chuẩn · '+integer(s.full):'Mỗi tấm 3×3 đại diện 4 kênh',cream,null,.407)
 }

 lessons[140]={
   family,alias:'U-Net · semantic segmentation · encoder decoder · skip concatenation',
   title:'U-Net và phân đoạn ảnh',
   intro:'Dự đoán lớp cho từng điểm ảnh cần cả ngữ cảnh lẫn vị trí. U-Net ghép thông tin chi tiết từ nhánh mã hóa vào nhánh giải mã.',
   steps:['Tích chập giữ kích thước rồi gộp để giảm mỗi chiều còn một nửa.','Phóng lớn bằng tích chập chuyển vị. Ghép đặc trưng cùng độ phân giải nếu bật nối tắt.','Tích chập 1×1 tạo điểm số từng lớp ở mỗi điểm ảnh.'],
   code:['E = Conv3×3(X, 8)','B = Conv3×3(Pool2(E), 16)','U = ConvT2×2(B, 8, stride=2)','D = Conv3×3(ghép(U, E nếu bật), 8)','Y = Conv1×1(D, 3)'],
   detail:'Mô phỏng là U-Net thu nhỏ có một lần giảm kích thước. Nhân 3×3 dùng đệm 1 nên chiều cao, chiều rộng không đổi. Phép gộp lấy cực đại 2×2 bước 2. Lớp chuyển vị dùng nhân 2×2 bước 2, không đệm. Ở đây mọi đầu vào đều có cạnh chẵn. Nếu kích thước hai nhánh khác nhau, phải điều chỉnh bằng cắt, đệm hoặc thay đổi cách lấy mẫu trước khi ghép.\nVí dụ ảnh đơn kênh 64×64. Bật nối tắt, dùng ba lớp phân đoạn và bỏ qua mọi độ lệch khi đếm trọng số.\nBước 1. Đầu ra mã hóa E có dạng 64×64×8. Gộp và tích chập cho B = 32×32×16. Hai lớp tích chập dùng 3² × 1 × 8 + 3² × 8 × 16 = 1.224 trọng số.\nBước 2. Tích chập chuyển vị cần 2² × 16 × 8 = 512 trọng số. Đầu ra U có dạng 64×64×8. Ghép với E được 64×64×16, không có phép cộng giữa các kênh tương ứng. Tích chập sau ghép cần 3² × 16 × 8 = 1.152 trọng số.\nBước 3. Phép chiếu 1×1 cần 8 × 3 = 24 trọng số. Toàn mạng có 1.224 + 512 + 1.152 + 24 = 2.912 trọng số và cho 64 × 64 × 3 = 12.288 logit. Muốn có nhãn, lấy chỉ số logit lớn nhất tại từng điểm ảnh.\nThử tắt nối tắt. Bộ giải mã chỉ còn 8 kênh đầu vào cho lớp 3×3, giảm 576 trọng số nhưng mất đường truyền chi tiết trực tiếp. Bài này theo dõi dạng tensor và chi phí, chưa khớp trọng số trên dữ liệu phân đoạn.\nĐọc thêm Ronneberger, Fischer và Brox, U-Net: Convolutional Networks for Biomedical Image Segmentation, MICCAI 2015.',
   quiz:['Hai tensor 64×64×8 ghép theo kênh tạo tensor nào?',['128×64×8','64×64×16','64×64×8'],1,'Hai chiều không gian giữ nguyên. Số kênh là 8 + 8 = 16.'],
   params:[num('n','Cạnh ảnh',64,32,128,16),menu('skip','Ghép E',1,['Tắt','Bật'])],
   sim({n,skip}){
     const ch=8*(1+skip),w=[9*8,9*8*16,4*16*8,9*ch*8,8*3],logits=n*n*3
     const msgs=['Giữ cạnh '+n+'. Tích chập 3×3 từ 1 lên 8 kênh cần 9 × 1 × 8 = 72 trọng số.','Gộp còn '+n+'/2 = '+(n/2)+'. Tích chập 8 → 16 kênh cần 9 × 8 × 16 = 1 152 trọng số.','Phóng lên ('+n/2+' − 1) × 2 + 2 = '+n+'. Lớp chuyển vị cần 4 × 16 × 8 = 512 trọng số.',(skip?'Ghép 8 + 8 = 16 kênh.':'Bỏ nhánh E, còn 8 kênh.')+' Lớp 3×3 cần 9 × '+ch+' × 8 = '+integer(w[3])+' trọng số.','Chiếu 1×1 thêm 8 × 3 = 24 trọng số. Có '+n+'² × 3 = '+integer(logits)+' logit.']
     return msgs.map((msg,i)=>fr(i,msg,[(i===1?n/2:n)+'² × '+[8,16,8,8,3][i],'Tổng '+integer(sum(w.slice(0,i+1)))],{ch,w,logits}))
   }
 }
 models[140]=(d,p,k,{state:s})=>{
   desk(d,'Kéo khối E lên xuống đổi cạnh ảnh. Chạm cầu nối để bật tắt.',-5,42,1.01,14.72)
   const scale=1.31+p.n*.0074
   const cfg=[[-4.55,-.72,scale,'E · 8',blue],[-2.4,1.81,scale*.56,'B · 16',purple],[.04,1.81,scale,'U · 8',green], [2.33,-.72,scale,'D · 8',green],[4.76,-.72,scale,'Y · 3',coral]]
   cfg.forEach(([x,z,h,name,color],i)=>{
     const g=stack(d,x,z,h,[3,5,3,3,2][i],color,name,i?{name,click:()=>d.jump(i)}:{name:'Cạnh ảnh E',plane:'xy',drop:(u,y)=>d.set('n',p.n+y*32,true),click:()=>d.jump(0)},i===k,.89)
     if(i)rod(d,[cfg[i-1][0],.61,cfg[i-1][1]],[x,.61,z],k===i,steel,.077)
     tag(d,0,.21,1.00,(i===1?p.n/2:p.n)+'²',cream,g,.41)
   })
   const g=d.group(0,0,0,{name:'Bật tắt ghép E',click:()=>d.set('skip',1-p.skip,true)})
   const track=[[-4.55,1.07,-.72],[-3.34,1.95,-1.84],[1.20,1.95,-1.84],[2.33,1.07,-.72]]
   for(let i=1;i<4;i++)rod(d,track[i-1],track[i],p.skip&&k===3,p.skip?mint:slate,.11,g)
   d.box(-1.05,1.96,-1.84,2.38,.4,.72,p.skip?gold:steel,g)
   tag(d,-1.05,2.21,-1.84,p.skip?'Ghép E':'Bỏ E',p.skip?gold:cream,g)
   tag(d,3.31,.31,2.23,s.ch+' kênh vào D',mint)
 }


 lessons[141]={
   family,alias:'YOLO · bounding box · Intersection over Union · Non-Maximum Suppression · NMS',
   title:'YOLO, IoU và lọc hộp trùng',
   intro:'Một vật có thể được dự đoán bởi nhiều hộp. Hãy kéo một hộp qua vật bên cạnh để thấy khi nào thuật toán NMS loại một phát hiện.',
   steps:['Đổi tâm và kích thước mỗi hộp sang hai góc. Xếp điểm tin cậy giảm dần.','Giữ hộp đứng đầu. Tính diện tích giao và hợp với các hộp còn lại cùng lớp.','Loại hộp có IoU vượt ngưỡng rồi lặp đến khi hết ứng viên.'],
   code:['x₁ = cx − w/2,  x₂ = cx + w/2','chọn hộp có điểm cao nhất','I = max(0, Δx) × max(0, Δy)','IoU = I / (S₁ + S₂ − I)','nếu IoU > τ thì loại hộp điểm thấp'],
   detail:'Mô phỏng bước hậu xử lý của một bộ phát hiện một giai đoạn kiểu YOLO. Đầu vào là ba hộp đã giải mã về cùng hệ tọa độ ảnh, cùng lớp và đã qua ngưỡng điểm. Bài này không chạy bộ trích đặc trưng. NMS tham lam ưu tiên ứng viên điểm cao rồi bỏ dự đoán quá trùng với hộp đã giữ. Khi có nhiều lớp, một cách phổ biến là lọc riêng từng lớp.\nVí dụ hộp A có điểm 0,92, B có điểm 0,81 và C có điểm 0,74. Ba hộp cùng trải từ y = 1 đến y = 4. Dùng tọa độ liên tục nên chiều dài bằng hiệu hai đầu, không cộng 1.\nBước 1. A có tâm (3; 2,5), rộng 4 và cao 3, nên x chạy từ 1 đến 5. B có tâm (4; 2,5) và kích thước như A, nên x chạy từ 2 đến 6. C có x từ 7 đến 9. Giữ A trước vì điểm 0,92 lớn nhất.\nBước 2. Giao của A và B rộng min(5,6) − max(1,2) = 3, cao 3. Diện tích giao bằng 9, diện tích hợp bằng 12 + 12 − 9 = 15. IoU = 9/15 = 0,6.\nBước 3. Tại τ = 0,5, B bị loại vì 0,6 > 0,5. Hộp C có IoU bằng 0 với A nên được giữ. Tăng ngưỡng lên đúng 0,6 thì B được giữ vì quy tắc ở đây dùng dấu lớn hơn nghiêm ngặt.\nLọc mạnh có thể xóa nhầm hai vật thật ở gần nhau. Lọc yếu dễ giữ nhiều dự đoán cho cùng một vật. Chọn ngưỡng trên dữ liệu xác thực. Soft-NMS là một biến thể giảm điểm theo độ chồng lấn thay vì xóa ngay.\nĐọc thêm Redmon và cộng sự, You Only Look Once, CVPR 2016. Bodla và cộng sự, Soft-NMS, ICCV 2017.',
   quiz:['Hộp A và B có diện tích 12 mỗi hộp, giao nhau 9. IoU bằng bao nhiêu?',['0,375','0,75','0,6'],2,'Diện tích hợp là 12 + 12 − 9 = 15. Lấy 9/15 được 0,6.'],
   params:[num('left','Cạnh trái B',2,0,6,.25),num('tau','Ngưỡng τ',.5,.1,.9,.05)],
   sim({left,tau}){
     const boxes=[[3,4,.92],[left+2,4,.81],[8,2,.74]].map(([cx,w,score],i)=>({id:'ABC'[i],i,score,cx,x1:cx-w/2,x2:cx+w/2,area:3*w}))
     const kept=[],removed=[],todo=boxes.slice().sort((a,b)=>b.score-a.score),out=[]
     const emit=(line,msg,stats,a=null,b=null,extra={})=>out.push(fr(line,msg,stats,{boxes,kept:kept.slice(),removed:removed.slice(),a,b,...extra}))
     emit(0,'B có tâm x = '+fmt(left+2)+', rộng 4. Hai cạnh x là '+fmt(left)+' và '+fmt(left+4)+'.',['3 hộp','τ = '+fmt(tau)])
     while(todo.length){
       const a=todo.shift()
       kept.push(a.id)
       emit(1,'Giữ '+a.id+' với điểm '+fmt(a.score)+'. '+(todo.length?'So với '+todo.length+' hộp còn lại.':'Hết ứng viên. Kết quả gồm '+kept.join(', ')+'.'),['Giữ '+kept.join(' · '),'Loại '+removed.length],a)
       for(let j=0;j<todo.length;){
         const b=todo[j],lo=Math.max(a.x1,b.x1),hi=Math.min(a.x2,b.x2),dx=Math.max(0,hi-lo),I=3*dx,U=a.area+b.area-I,iou=I/U
         const compare=a.id+' ∩ '+b.id,extra={lo,hi,I,U,iou}
         emit(2,'Bề rộng giao = max(0, '+fmt(hi)+' − '+fmt(lo)+') = '+fmt(dx)+'. Diện tích giao = '+fmt(dx)+' × 3 = '+fmt(I)+'.',[compare,'Giao '+fmt(I)],a,b,extra)
         emit(3,'Hợp = '+a.area+' + '+b.area+' − '+fmt(I)+' = '+fmt(U)+'. IoU = '+fmt(I)+' / '+fmt(U)+' ≈ '+fmt(iou)+'.',[compare,'IoU ≈ '+fmt(iou)],a,b,extra)
         const discard=iou>tau+1e-10
         if(discard){removed.push(b.id);todo.splice(j,1)}else j++
         emit(4,'IoU '+(discard?'vượt':'không vượt')+' ngưỡng '+fmt(tau)+'. '+(discard?'Loại '+b.id+' vì có điểm thấp hơn '+a.id+'.':b.id+' còn trong danh sách.'),['Đã giữ '+kept.length,'Đã loại '+removed.length],a,b,extra)
       }
     }
     return out
   }
 }
 models[141]=(d,p,k,{state:s})=>{
   desk(d,'Kéo cạnh vàng B theo chiều ngang để thay đổi độ trùng.',-4,63,.55,14.0)
   const X=v=>v-5
   d.box(0,.091,0,10.4,.15,5.17,slate)
   for(let i=0;i<=10;i++)d.box(X(i),.184,0,.022,.018,4.98,steel)
   for(let j=0;j<=5;j++)d.box(0,.183,j-2.5,10,.018,.02,steel)
   // Two toy objects are solely landmarks. The input detections are specified above.
   for(const [x,w] of [[-1.89,2.19],[3,1.17]]){
     d.box(x,.451,0,w,.53,1.54,cream)
     d.box(x,.774,0,w*.88,.14,1.42,ice)
     d.box(x,.892,.12,w*.54,.077,.69,blue)
     for(const j of [-1,1])d.cyl(x+j*w*.34,.874,-.45,.122,.116,coral)
   }
   if(s.I>0)d.box(X((s.lo+s.hi)/2),.222,0,s.hi-s.lo,.039,2.94,'#e39d52')
   s.boxes.forEach(({id,i,score,x1,x2,cx})=>{
     const gone=s.removed.includes(id),retained=s.kept.includes(id),w=x2-x1
     const g=d.group(X(cx),[.47,1.09,.57][i],0,i===1?{id:'B',name:'Hộp B',drop:x=>d.set('left',x+3,true),click:()=>d.set('left',p.left>=6?0:p.left+.5,true)}:{name:'Xem các hộp đầu vào',click:()=>d.jump(0)})
     const color=gone?steel:[mint,gold,'#fa9881'][i]
     for(const a of [-1,1]){
       d.box(0,0,a*1.5,w+.10,.112,gone?.055:.105,color,g)
       d.box(a*w/2,0,0,gone?.055:.105,.112,3,color,g)
       if(i===1)d.ball(a*w/2,0,-1.5,.164,gold,g)
     }
     tag(d,0,.223,i===1?1.86:-1.92,id+' '+(gone?'×':fmt(score)+(retained?' ✓':'')),gone?dark:color,g,.439)
   })
   if(s.iou!==undefined)tag(d,-4.07,.25,2.26,'IoU '+fmt(s.iou,3),cream)
 }

 lessons[142]={
   family,alias:'ViT · Vision Transformer · patch embedding · CLS · self attention',
   title:'Vision Transformer',
   intro:'Thay vì đọc từng điểm ảnh, Vision Transformer chia ảnh thành mảnh rồi xử lý như một chuỗi. Kích thước mảnh quyết định chi phí chú ý.',
   steps:['Chia ảnh xám 8×8 thành các mảnh vuông cạnh P không chồng lấn.','Trải phẳng từng mảnh, chiếu về D chiều và cộng mã vị trí.','Thêm thẻ lớp CLS. Đếm số cặp truy vấn và khóa trong mỗi đầu chú ý.'],
   code:['N = (8/P)²','A = reshape(X, N, P²)','Z = AW + b,  W có dạng P² × D','T = [CLS, Z] + E_vị_trí','S = QKᵀ / √d,  kích thước (N+1)²'],
   detail:'Vision Transformer dùng cùng một ma trận chiếu cho mọi mảnh. Cột đầu trong mô phỏng lấy trung bình mức xám. Các cột sau dùng các mẫu dấu của ma trận Hadamard. Khi số chiều vượt số phần tử của mảnh, mẫu dấu được lặp lại. Đây là trọng số cố định để kiểm tra phép toán. ViT thực tế học phép chiếu, mã vị trí và các tham số của khối Transformer từ dữ liệu.\nVí dụ X[r,c] = r+c với r,c từ 0 đến 7. Chọn P = 2, D = 4. Ma trận chiếu có độ lệch ban đầu bằng 0. Thẻ CLS khởi tạo bằng 0 trong ví dụ. Mã vị trí chỉ cộng j/100 vào tọa độ thứ nhất của thẻ ở vị trí j, bắt đầu đếm CLS từ 0.\nBước 1. Số mảnh là (8/2)² = 16. Mảnh đầu trải theo hàng cho [0, 1, 1, 2]. Chiếu bằng ma trận 4×4 có cột đầu toàn 1/4 cho giá trị đầu (0+1+1+2)/4 = 1. Tính cả độ lệch, lớp chiếu có 4 × 4 + 4 = 20 tham số.\nBước 2. Cộng mã vị trí thứ nhất, tọa độ đầu trở thành 1 + 0,01 = 1,01. Thêm thẻ lớp ở đầu khiến độ dài chuỗi tăng từ 16 lên 17. Ma trận thẻ có dạng 17×4.\nBước 3. Mỗi đầu chú ý tính 17 × 17 = 289 điểm tương đồng. Tăng P lên 4 làm số mảnh giảm xuống 4, chuỗi chỉ dài 5 và ma trận điểm còn 25 ô. Lớp chiếu lúc này lại có 16 × 4 + 4 = 68 tham số.\nVới ảnh màu C kênh, véc-tơ mỗi mảnh dài P²C. Trong một đầu có chiều d, phép nhân QKᵀ tốn O((N+1)²d). Mô phỏng đếm điểm chú ý và tính véc-tơ đầu vào, chưa chạy bộ phân loại hay huấn luyện. Mảnh lớn làm giảm chi phí chú ý nhưng gom nhiều chi tiết không gian vào cùng một thẻ.\nĐọc thêm Dosovitskiy và cộng sự, An Image Is Worth 16x16 Words, ICLR 2021.',
   quiz:['Ảnh 8×8 chia mảnh 4×4. Thêm một CLS thì mỗi đầu chú ý có bao nhiêu cặp?',['16','25','64'],1,'Bốn mảnh và một CLS tạo chuỗi năm vị trí. Mỗi vị trí xét cả năm khóa.'],
   params:[menu('grid','Cạnh P',0,['2','4']),num('dim','Chiều D',4,2,8,2),{name:'piece',hidden:true,value:0}],
   sim({grid,dim,piece}){
     const P=grid?4:2,n=8/P,N=n*n,T=N+1,Q=P*P,t=piece%N
     const X=rows(64).map(i=>Math.floor(i/8)+i%8)
     const A=rows(N).map(i=>rows(Q).map(j=>X[(Math.floor(i/n)*P+Math.floor(j/P))*8+i%n*P+j%P]))
     const sign=(i,j)=>{let v=i&j,s=1;while(v){s=-s;v&=v-1}return s}
     const Z=A.map(a=>rows(dim).map(j=>sum(a.map((x,i)=>sign(i,j)*x))/Q))
     const U=Z.map((u,i)=>u.map((v,j)=>v+(j?0:(i+1)/100)))
     const state={P,n,N,T,Q,t,X,A,Z,U},params=(Q+1)*dim
     const msgs=['Cạnh mảnh '+P+'. Mỗi hàng có 8/'+P+' = '+n+' mảnh. Tổng '+n+'² = '+N+'.','Mảnh '+(t+1)+' trải thành '+Q+' mức xám. Tổng là '+sum(A[t])+'. Ma trận A có dạng '+N+'×'+Q+'.','Chiếu cột đầu, '+sum(A[t])+' / '+Q+' = '+fmt(Z[t][0])+'. Số tham số chiếu ('+Q+' + 1) × '+dim+' = '+params+'.','Cộng vị trí '+(t+1)+'. Tọa độ đầu = '+fmt(Z[t][0])+' + '+fmt((t+1)/100)+' = '+fmt(U[t][0])+'. Chuỗi có '+T+' thẻ.','Mỗi đầu có '+T+' truy vấn và '+T+' khóa nên cần '+T+'² = '+T*T+' điểm tương đồng.']
     return msgs.map((msg,i)=>fr(i,msg,['P = '+P,'D = '+dim,i<3?'Mảnh '+(t+1)+'/'+N:'Chuỗi '+T+'×'+dim],state))
   }
 }
 models[142]=(d,p,k,{state:s})=>{
   desk(d,'Kéo khung vàng sang mảnh khác. Chạm một thẻ để chọn.',-4,55,.54,14.37)
   const {P,n,N,T,t,X,U,Z}=s,dx=.57,x0=-3.23
   X.forEach((v,i)=>{
     const [x,z]=gridPos(i,8,x0,0,dx),j=Math.floor(i/8/P)*n+Math.floor(i%8/P)
     const g=d.group(x,.11+.021*v,z,{name:'Mảnh '+(j+1),click:()=>d.set('piece',j,true)})
     d.box(0,0,0,.515,.16+.036*v,.515,j===t?gold:[slate,blue,green,ice][Math.floor(v/4)],g)
   })
   const [cx,cz]=gridPos(t,n,x0,0,P*dx)
   const coord=(x,o)=>clamp(Math.floor((x-o)/(P*dx)+n/2),0,n-1)
   lid(d,cx,cz,P*dx,P*dx,true,{name:'Chọn mảnh',id:'patch',drop:(x,y,z)=>d.set('piece',coord(z,0)*n+coord(x,x0),true),click:()=>d.set('piece',(t+1)%N,true)})
   tag(d,x0,1.18,-2.48,'Ảnh · 8×8',cream)
   tag(d,x0,.38,2.55,'Mảnh '+(t+1)+'/'+N,gold)
   const dim=p.dim
   const values=k>=3?U[t]:Z[t]
   const step=Math.min(.715,4.38/dim)
   rows(dim).forEach(i=>{
     const z=(i-(dim-1)/2)*step
     d.box(.62,.3,z,1.48,.57,step*.87,i===0?gold:purple)
     tag(d,.62,.69,z,k<2?'·':fmt(values[i],2),i===0?gold:dark,null,.394)
   })
   tag(d,.62,1.18,-2.48,'D = '+dim,ice)
   rows(N).forEach(i=>{
     const [x,z]=gridPos(i,n,3.86,.25,3.12/n)
     const g=d.group(x,.27,z,{name:'Thẻ '+(i+1),click:()=>d.set('piece',i,true)})
     d.box(0,0,0,2.72/n,.48,2.72/n,i===t?gold:green,g)
     tag(d,0,.434,0,i+1,i===t?gold:dark,g,.408)
   })
   tag(d,3.86,1.19,-2.48,k>=3?'CLS + '+N:'Thẻ mảnh',mint)
   if(k>=3){
     d.box(3.86,.251,-1.85,1.37,.48,.594,coral)
     tag(d,3.86,.588,-1.85,'CLS',cream)
   }
   tag(d,3.86,.33,2.35,k===4?T+'² = '+T*T:'P = '+P,cream)
 }
})();
