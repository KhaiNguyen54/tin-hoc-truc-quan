
;(()=>{
  const family='Giảm chiều và phân rã ma trận'
  const range=n=>Array.from({length:n},(_,i)=>i)
  const fmt=(v,n=3)=>String(+(v.toFixed(n))).replace('.',',').replace('-','−')
  const clip=(x,a,b)=>Math.max(a,Math.min(b,x))
  const sum=a=>a.reduce((s,x)=>s+x,0),mean=a=>sum(a)/a.length,dot=(a,b)=>sum(a.map((x,i)=>x*b[i]))
  const transpose=a=>a[0].map((v,i)=>a.map(row=>row[i]))
  const multiply=(a,b)=>{const cols=transpose(b);return a.map(row=>cols.map(col=>dot(row,col)))}
  const error=(a,b)=>sum(a.map((row,i)=>sum(row.map((x,j)=>(x-b[i][j])**2))))
  const mul=(u,s)=>u.map(x=>x*s),sub=(u,v)=>u.map((x,i)=>x-v[i])
  const line=(i,msg,stats,state)=>({line:i,msg,stats,state})
  const param=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
  const dark='#15404f',teal='#17a288',mint='#9aebc6',red='#e6654f',gold='#ffbe45',cream='#fff6da',ice='#9ad3ef',blue='#2881d1',violet='#aa89d9',navy='#143245',metal='#80a5a8'
  function tag(d,x,y,z,s,c=navy,g,h=.445){
    d.tag(x,y,z,String(s),h,c===navy||c===dark?cream:navy,c,g)
  }
  function plate(d,hint,yaw=-7,el=47,y=.56,w=14.15){
    d.view(yaw,el,y,w);d.hint(hint);d.base()
  }
  function grid(d,x,z,w,h,n,m){
    d.box(x,.07,z,w+.17,.12,h+.17,dark)
    for(let i=0;i<=n;i++)d.box(x+(i/n-.5)*w,.134,z,.022,.018,h,i*2===n?cream:metal)
    for(let i=0;i<=m;i++)d.box(x,.134,z+(i/m-.5)*h,w,.018,.022,i*2===m?cream:metal)
  }
  function axes(a,b,c){
    // Dominant eigenpair of [[a,b],[b,c]], and its perpendicular direction.
    const θ=.5*Math.atan2(2*b,a-c),gap=Math.hypot(a-c,2*b)
    const u=[Math.cos(θ),Math.sin(θ)]
    return {u,v:[-u[1],u[0]],lambda:[(a+c+gap)/2,Math.max(0,(a+c-gap)/2)]}
  }
  lessons[77]={
    family,alias:'Principal Component Analysis · PCA · eigendecomposition',
    title:'Thành phần chính PCA',
    intro:'Chọn một trục để biểu diễn đám mây hai chiều bằng một tọa độ mỗi mẫu. PCA tìm hướng giữ phương sai lớn nhất.',
    steps:['Trừ trung bình từng cột. Dùng mẫu số n − 1 để tính hiệp phương sai mẫu.','Tìm véc-tơ riêng đơn vị u ứng với trị riêng lớn nhất.','Chiếu mỗi mẫu lên u và đo phần phương sai còn lại sau phép chiếu.'],
    code:['X₀ = X − trung_bình_cột(X)','C = X₀ᵀ X₀ / (n − 1)','Cu = λ₁u,  ‖u‖ = 1','t = X₀u,  X̂₀ = tuᵀ','tỉ_lệ = λ₁ / tổng(λ)'],
    detail:'Đặt u là một hướng đơn vị. Phương sai của dữ liệu sau phép chiếu là uᵀCu. Tối đa biểu thức này dưới ràng buộc uᵀu = 1 cho phương trình Cu = λu. Vì C đối xứng nửa xác định dương, hướng có trị riêng lớn nhất đạt cực đại. Đổi dấu u chỉ đảo chiều tọa độ.\nVới dữ liệu mặc định, hai cột đều có trung bình 0. Tổng các bình phương là 10 và 4, tổng tích chéo là 6. Do đó C có hai hàng [2,5; 1,5] và [1,5; 1]. Trị riêng là (3,5 ± √11,25)/2. Thành phần thứ nhất giữ khoảng 97,9% phương sai.\nPhép chiếu trực giao cũng tối thiểu hóa sai số tái tạo bình phương trong các không gian con cùng số chiều. Phần mất đi ở đây bằng (n−1)λ₂ ≈ 0,292. Để tái tạo trong hệ tọa độ ban đầu, cộng lại trung bình sau khi nhân với uᵀ.\nThử tăng thang đo trục x gấp đôi. Phương sai của x tăng bốn lần, hiệp phương sai tăng hai lần. Trong ứng dụng, cân nhắc chuẩn hóa các đặc trưng khác đơn vị và chỉ khớp phép chuẩn hóa, PCA trên tập huấn luyện. PCA tối ưu phương sai, chưa chắc tối ưu khả năng phân loại.',
    quiz:['Tập đã định tâm có các trị riêng 9 và 1. Một thành phần đầu giữ bao nhiêu?',['10%','90%','100%'],1,'Phương sai giữ lại bằng 9/(9+1) = 0,9.'],
    params:[param('last','y cuối',1,-2,2,.25),param('scale','Thang x',1,.5,2,.25)],
    sim({last,scale}){
      const data=[-1,-1,0,1,last].map((v,i)=>[(i-2)*scale,v]),mu=transpose(data).map(mean),centered=data.map(pt=>sub(pt,mu))
      const C=multiply(transpose(centered),centered).map(row=>mul(row,.25))
      const {u,v,lambda}=axes(C[0][0],C[0][1],C[1][1])
      const proj=centered.map(a=>mul(u,dot(u,a))),loss=error(centered,proj),pct=100*lambda[0]/sum(lambda)
      const state={data,mu,centered,C,u,v,lambda,proj,loss,pct}
      const msgs=['Dịch gốc đến tâm mẫu (0; '+fmt(mu[1])+'). Kéo điểm vàng để thay đổi tập dữ liệu.','Chia tổng tích chéo cho 4. C₁₁ = '+fmt(C[0][0])+', C₁₂ = '+fmt(C[0][1])+', C₂₂ = '+fmt(C[1][1])+'.','Trục vàng là hướng riêng u ≈ ('+fmt(u[0])+'; '+fmt(u[1])+') có phương sai lớn nhất.','Hạ vuông góc từng điểm xuống trục vàng. Tổng bình phương khoảng cách ≈ '+fmt(loss)+'.','Giữ một trục bảo toàn '+fmt(pct,1)+'% phương sai. Thử thay đơn vị đo của trục x.']
      return msgs.map((msg,i)=>line(i,msg,['n = 5',...(i>1?['λ₁ ≈ '+fmt(lambda[0]),'λ₂ ≈ '+fmt(lambda[1])]:['Tâm y = '+fmt(mu[1])])],state))
    }
  }
  models[77]=(d,p,k,{state:s})=>{
    plate(d,'Kéo điểm vàng theo trục y để xoay hướng chính.',-4,59,.43,13.96)
    grid(d,-1.11,0,8,5.32,8,6)
    const scale=Math.min(4.01/Math.max(...s.centered.map(q=>Math.abs(q[0]))),2.57/Math.max(...s.centered.map(q=>Math.abs(q[1]))),1.72)
    const pos=(pt,h=.28)=>[-1.11+pt[0]*scale,h,-pt[1]*scale]
    if(k>=2){
      for(const [i,u] of [s.u,s.v].entries()){
        const r=Math.min(4.05/Math.abs(u[0]),2.6/Math.abs(u[1]))/scale
        d.line(pos(mul(u,-r)),pos(mul(u,r)),i?.032:.059,i?red:gold)
      }
    }
    s.centered.forEach((pt,i)=>{
      const xp=pos(pt,.47),finish=pos(s.proj[i],.47)
      if(k>=3){d.line(xp,finish,.035,cream);d.ball(...finish,.135,mint)}
      const g=d.group(...xp,i===4?{name:'Điểm cuối',id:'last',drop:(x,y,z)=>d.set('last',-z/scale+s.mu[1],true),click:()=>d.set('last',p.last>=2?-2:p.last+.25,true)}:{name:'Hiện hình chiếu',click:()=>d.jump(3)})
      d.ball(0,0,0,i===4?.245:.202,i===4?gold:blue,g)
      d.cyl(0,-.225,0,.062,.26,cream,g)
    })
    tag(d,4.33,.33,-2.05,'Phương sai')
    for(let i=0;i<2;i++){
      const h=.13+(k>=2?2.4*s.lambda[i]/sum(s.lambda):.08)
      d.cyl(3.75+i*1.23,h/2,.65,.395,h,i?red:gold)
      tag(d,3.75+i*1.23,.41,1.49,i?'λ₂':'λ₁')
    }
    tag(d,4.34,.26,2.38,k===4?'Giữ '+fmt(s.pct,1)+'%':'n = 5',k===4?mint:cream)
  }

  lessons[78]={
    family,alias:'Singular Value Decomposition · SVD · xấp xỉ hạng thấp',
    title:'Phân rã giá trị kỳ dị SVD',
    intro:'Một ma trận biến đường tròn đơn vị thành elip. Hai bán trục tiết lộ mức kéo giãn theo các phương đặc biệt.',
    steps:['Chọn ma trận A có hai hàng [3, b] và [0, 2].','Tìm hướng riêng vᵢ của AᵀA. Căn các trị riêng là giá trị kỳ dị σᵢ.','Tính uᵢ = Avᵢ/σᵢ. Cộng các thành phần hạng một theo thứ tự σ giảm dần.'],
    code:['B = AᵀA','Bvᵢ = σᵢ² vᵢ','uᵢ = Avᵢ / σᵢ','Aᵣ = tổng(σᵢuᵢvᵢᵀ, i ≤ r)','sai_số = ‖A − Aᵣ‖²_F'],
    detail:'Trong SVD, A = UΣVᵀ. Hàng và cột của các ma trận trực giao biểu diễn các hệ trục trước và sau phép co giãn. Dữ liệu ở đây có định thức 6 nên hai giá trị kỳ dị luôn dương. Với ma trận suy biến, chỉ dùng uᵢ = Avᵢ/σᵢ ở các σᵢ dương.\nKhi b = 1, AᵀA có các hàng [9, 3] và [3, 5]. Phương trình đặc trưng là λ² − 14λ + 36 = 0. Hai nghiệm 7 ± √13 cho σ₁ ≈ 3,257 và σ₂ ≈ 1,842. Tích σ₁σ₂ bằng |det A| = 6.\nĐịnh lý Eckart–Young–Mirsky cho biết giữ r thành phần đầu tạo xấp xỉ hạng r tốt nhất theo chuẩn Frobenius. Bình phương sai số tối ưu bằng tổng σᵢ² bị bỏ. Với r = 1 và b = 1, sai số này xấp xỉ 3,394. Chọn r = 2 để khôi phục chính xác.\nSVD của ma trận đã trừ trung bình cũng cho các hướng PCA. Trong phần mềm số, thường phân rã trực tiếp A để tránh bình phương số điều kiện khi lập AᵀA. Thử b = 0. Khi đó hai trục elip trùng trục tọa độ, có độ dài 3 và 2.',
    quiz:['Nếu các giá trị kỳ dị là 5 và 2, xấp xỉ hạng 1 có sai số Frobenius bình phương nào?',['2','4','25'],1,'Bỏ thành phần thứ hai, nên tổng bình phương giá trị bị bỏ là 2² = 4.'],
    params:[param('b','Hệ số b',1,-2,2,.25),param('rank','Hạng r',1,1,2)],
    sim({b,rank}){
      const A=[[3,b],[0,2]],B=multiply(transpose(A),A)
      const {u,v,lambda}=axes(B[0][0],B[0][1],B[1][1])
      const V=[u,v],sigma=lambda.map(Math.sqrt),U=V.map((e,j)=>A.map(row=>dot(e,row)/sigma[j]))
      const R=range(2).map(i=>range(2).map(j=>sum(range(rank).map(t=>sigma[t]*U[t][i]*V[t][j]))))
      const loss=error(A,R),state={A,B,V,U,sigma,R,loss}
      const msgs=['Dựng AᵀA. Đường tròn bên trái là các véc-tơ có độ dài 1.','Hai căn trị riêng là '+fmt(sigma[0])+' và '+fmt(sigma[1])+'. Các đường kính chỉ hướng v₁, v₂.','Ánh xạ hai hướng qua A cho các bán trục vuông góc của elip bên phải.','Nét vàng cho ảnh qua xấp xỉ hạng '+rank+'. '+(rank===1?'Chỉ còn một đoạn thẳng.':'Đường xấp xỉ trùng elip.'),'Bình phương chuẩn Frobenius của phần bị bỏ ≈ '+fmt(loss)+'.']
      return msgs.map((msg,i)=>line(i,msg,['r = '+rank,...(i?['σ₁ ≈ '+fmt(sigma[0]),'σ₂ ≈ '+fmt(sigma[1])]:['b = '+fmt(b)])],state))
    }
  }
  models[78]=(d,p,k,{state:s})=>{
    plate(d,'Kéo nút b để biến đổi elip. Chạm elip để đổi hạng.',-3,59,.53,14.1)
    const pos=(x,v,r,y=.27)=>[x+v[0]*r,y,-.35-v[1]*r]
    const dest=d.group(0,0,0,{name:'Đổi hạng',click:()=>d.set('rank',3-p.rank,true)})
    const outline=(x,r,M,c,h,g)=>{
      let prev
      for(let i=0;i<=36;i++){
        const angle=Math.PI*i/18,v=[Math.cos(angle),Math.sin(angle)],pt=pos(x,M?M.map(row=>dot(row,v)):v,r,h)
        if(i>0)d.line(prev,pt,.057,c,g)
        prev=pt
      }
    }
    grid(d,-3.21,-.35,3.68,3.68,4,4)
    grid(d,2.35,-.35,5.49,3.68,6,4)
    outline(-3.21,1.53,null,ice,.29)
    outline(2.35,.706,s.A,mint,.29,dest)
    if(k>=3)outline(2.35,.706,s.R,gold,.47,dest)
    for(let i=0;i<2;i++){
      const color=i?red:gold
      if(k>=1)d.line(pos(-3.21,s.V[i],-1.53),pos(-3.21,s.V[i],1.53),.061,color)
      if(k>=2){
        const span=.706*s.sigma[i]
        d.line(pos(2.35,s.U[i],-span),pos(2.35,s.U[i],span),.071,color,dest)
        d.ball(...pos(2.35,s.U[i],span),.161,color,dest)
      }
    }
    tag(d,-3.18,.64,-2.53,'Đường tròn',ice)
    tag(d,2.38,.64,-2.53,k<3?'Ảnh qua A':'Hạng '+p.rank,mint)
    d.line([-3.71,.3,2.29],[3.71,.3,2.29],.056,metal)
    const g=d.group(p.b*1.86,.3,2.29,{name:'Hệ số b',id:'svd',drop:x=>d.set('b',x/1.86,true),click:()=>d.set('b',p.b===2?-2:p.b+.25,true)})
    d.box(0,0,0,.63,.46,.73,gold,g)
    tag(d,0,.47,0,'b = '+fmt(p.b),gold,g)
  }


  lessons[79]={
    family,alias:'Nonnegative Matrix Factorization · NMF · non-negative matrix factorisation',
    title:'Phân rã không âm NMF',
    intro:'Một ma trận cường độ không âm có thể xấp xỉ bằng tổng các thành phần không âm. Mỗi thành phần chỉ cộng tín hiệu vào mẫu.',
    steps:['Khởi tạo hai ma trận dương W và H có chiều trong r.','Nhân từng phần tử H và W với tỉ số cập nhật tương ứng. Dùng H mới để cập nhật W.','So độ cao cột dữ liệu X với WH. Theo dõi tổng bình phương sai số.'],
    code:['W, H > 0','H ← H ⊙ (WᵀX / (WᵀWH + ε))','W ← W ⊙ (XHᵀ / (WHHᵀ + ε))','E = ‖X − WH‖²_F'],
    detail:'Với X kích thước m×n, NMF tìm W kích thước m×r và H kích thước r×n sao cho X ≈ WH, mọi phần tử đều không âm. Cột j của X được xấp xỉ bằng tổ hợp các cột W với hệ số lấy từ cột j của H. Dữ liệu ví dụ là ma trận cường độ 3×3. Độ cao của cột cho biết giá trị trong ô.\nMục tiêu bình phương là lồi theo từng thừa số khi giữ thừa số kia cố định nhưng không lồi chung theo cả hai. Với H, gradient của ½‖X − WH‖²_F là WᵀWH − WᵀX. Quy tắc nhân dùng hai hạng của biểu thức này, chia theo từng phần tử và thêm ε = 10⁻⁹ vào mẫu số. Khởi tạo dương tránh việc phần tử 0 bị kẹt qua mọi lần nhân.\nThử trường hợp r = 1 với W gồm ba số 1. Nếu X có cột đầu là [4, 3, 0]ᵀ, cập nhật H ở cột này cho 7/3 khi bỏ qua ε. Đó là trung bình của cột. Bảng mô phỏng dùng khởi tạo khác để bạn so sánh.\nVới r = 2, tăng số vòng và so E với r = 1. Kết quả sau bốn vòng chưa chắc là cực tiểu toàn cục. Nếu nhân một cột W với 2 và chia hàng tương ứng của H cho 2 thì WH không đổi. Vì vậy các thừa số không duy nhất. Xem Lee và Seung, Algorithms for Non-negative Matrix Factorization, NeurIPS 2000.',
    quiz:['X có kích thước 3×3, W có kích thước 3×2. H cần có kích thước nào?',['2×3','3×2','2×2'],0,'Hai chiều trong bằng 2 để phép nhân xác định. Tích phải có ba cột như X.'],
    params:[param('x','Ô đầu X',4,0,6),param('rank','Hạng r',2,1,2)],
    sim({x,rank}){
      const X=[[x,3,0],[3,4,1],[0,1,5]]
      let W=[[1,.2],[.8,.6],[.2,1]].map(row=>row.slice(0,rank)),H=[[2,2,.4],[.3,.8,2]].slice(0,rank)
      const times=(a,b,c)=>a.map((row,i)=>row.map((v,j)=>v*b[i][j]/(c[i][j]+1e-9)))
      const out=[]
      function emit(j,t,msg){
        const R=multiply(W,H),E=error(X,R)
        out.push(line(j,msg,['Vòng '+t,'r = '+rank,'E ≈ '+fmt(E)],{W,H,X,R,E,t}))
      }
      emit(0,0,'So hai bảng X và WH. Hai bảng nhỏ ở giữa là W và H, khởi tạo dương.')
      for(let t=1;t<=4;t++){
        const WT=transpose(W)
        H=times(H,multiply(WT,X),multiply(multiply(WT,W),H))
        emit(1,t,'Giữ W cố định. Sau khi cập nhật H, ô đầu H ≈ '+fmt(H[0][0])+'.')
        const HT=transpose(H)
        W=times(W,multiply(X,HT),multiply(multiply(W,H),HT))
        emit(2,t,'Dùng H mới để cập nhật W. Ô đầu W ≈ '+fmt(W[0][0])+'.')
        emit(3,t,'Kết thúc vòng '+t+'. So từng ô WH với X rồi cộng bình phương phần chênh lệch.')
      }
      return out
    }
  }
  models[79]=(d,p,k,{state:s,line:j})=>{
    plate(d,'Kéo cột vàng lên xuống đổi X. Chạm W hoặc H đổi hạng.',-9,41,1.05,14.7)
    const draw=(M,x,gap,title,col,on,scale=.47)=>{
      const n=M[0].length,m=M.length
      d.box(x,.09,0,n*gap+.24,.17,m*1.1+.18,on?gold:navy)
      M.forEach((row,i)=>row.forEach((v,a)=>{
        const input=i===0&&a===0&&title==='X',cx=x+(a-(n-1)/2)*gap,cz=(i-(m-1)/2)*1.1
        const h=.12+scale*v
        let ops={}
        if(input)ops={name:'X₁₁',plane:'xy',id:'nmf',drop:(u,y)=>d.set('x',(y-.29)/scale,true),click:()=>d.set('x',(p.x+1)%7,true)}
        else if(title==='H'||title==='W')ops={name:'Đổi hạng',click:()=>d.set('rank',3-p.rank,true)}
        const g=d.group(cx,h+.17,cz,ops)
        d.box(0,-h/2,0,gap*.86,h,.85,input?gold:col,g)
        d.box(0,.02,0,gap*.88,.089,.88,input?gold:cream,g)
        if(i===0&&a===0)tag(d,0,.37,0,fmt(v,2),input?gold:navy,g)
      }))
      tag(d,x,.22,2.08,title,on?gold:cream)
    }
    draw(s.X,-4.2,.78,'X',blue,false)
    draw(s.W,-1.52,.69,'W',violet,j===2,.63)
    draw(s.H,1.04,.75,'H',teal,j===1,.44)
    draw(s.R,4.04,.78,'WH',mint,j===3)
  }

  const norm2=(a,b)=>sum(a.map((x,i)=>(x-b[i])**2))
  function affinities(X,perp){
    // Binary search on inverse bandwidth, with a stable rowwise normalization.
    const n=X.length,cond=X.map((x,i)=>{
      const distances=X.map((y,j)=>i===j?Infinity:norm2(x,y)),min=Math.min(...distances)
      let lo=0,hi=256,p
      for(let t=0;t<48;t++){
        const beta=(lo+hi)/2,a=distances.map((d,j)=>i===j?0:Math.exp(-beta*(d-min))),z=sum(a)
        p=a.map(u=>u/z)
        const H=-sum(p.map(u=>u?u*Math.log(u):0))
        if(H>Math.log(perp))lo=beta
        else hi=beta
      }
      return p
    })
    return cond.map((row,i)=>row.map((p,j)=>(p+cond[j][i])/(2*n)))
  }
  function student(P,Y){
    const w=Y.map((a,i)=>Y.map((b,j)=>i===j?0:1/(1+norm2(a,b))))
    const z=sum(w.map(sum)),Q=w.map(row=>row.map(v=>v/z))
    const KL=sum(P.map((row,i)=>sum(row.map((p,j)=>p?p*Math.log(p/Q[i][j]):0))))
    const grad=Y.map((y,i)=>y.map((v,col)=>4*sum(Y.map((b,j)=>(P[i][j]-Q[i][j])*w[i][j]*(v-b[col])))))
    return {Q,KL,grad}
  }
  lessons[80]={
    family,alias:'t-distributed stochastic neighbor embedding · t-SNE · TSNE',
    title:'Lân cận và t-SNE',
    intro:'t-SNE đặt các mẫu nhiều chiều lên bản đồ hai chiều bằng cách cố giữ những cặp có mức tương đồng cao ở gần nhau.',
    steps:['Đổi khoảng cách gốc thành xác suất lân cận P. Perplexity điều khiển phạm vi lân cận.','Dùng phân phối Student để lập Q từ bản đồ hiện tại.','Giảm KL(P‖Q) bằng gradient. Thử đổi vị trí khởi tạo rồi so kết quả.'],
    code:['pᵢⱼ = (pⱼ|ᵢ + pᵢ|ⱼ) / (2n)','wᵢⱼ = 1 / (1 + ‖yᵢ−yⱼ‖²)','qᵢⱼ = wᵢⱼ / tổng(w), i ≠ j','gᵢ = 4Σⱼ(pᵢⱼ−qᵢⱼ)wᵢⱼ(yᵢ−yⱼ)','Y ← Y − ηg'],
    detail:'Bên trái là sáu véc-tơ ba chiều, bên phải là tọa độ hai chiều đang tối ưu. Từ mỗi mẫu i, đặt pⱼ|ᵢ tỉ lệ với exp(−‖xᵢ−xⱼ‖²/(2σᵢ²)), loại chính mẫu đó rồi chuẩn hóa hàng. Dùng tìm kiếm nhị phân để entropy Hᵢ = −Σ pⱼ|ᵢ ln pⱼ|ᵢ cho exp(Hᵢ) bằng perplexity mong muốn. Nếu chỉ hai láng giềng có xác suất ½, perplexity bằng 2.\nĐối xứng hóa P rồi so với Q lấy từ nhân Student một bậc tự do, chuẩn hóa trên mọi cặp có thứ tự i ≠ j. Cả hai đường chéo đều bằng 0. Mất mát KL = Σpᵢⱼ ln(pᵢⱼ/qᵢⱼ). Cặp có p lớn mà q nhỏ đóng góp mạnh. Nhân đuôi dài giúp giảm hiện tượng chen chúc trên bản đồ.\nMô phỏng tính đủ 30 cặp có thứ tự và chạy 10 bước hạ gradient trực tiếp, bỏ qua tăng cường lực hút đầu kỳ và quán tính thường dùng trong thư viện. Các đoạn nối trên bản đồ đánh dấu láng giềng mạnh nhất của từng điểm theo P. Màu chỉ để theo dõi mẫu, không tham gia tối ưu.\nThử perplexity 1,5 và 4,5. Khi số lân cận hiệu dụng tăng, mức ưu tiên cho riêng một láng giềng giảm. Khoảng cách giữa tâm các nhóm và diện tích nhóm trên bản đồ không phải thước đo đáng tin cho dữ liệu gốc. Phiên bản chính xác cần O(n²) bộ nhớ để lưu ma trận cặp. Đọc thêm van der Maaten và Hinton, JMLR 2008.',
    quiz:['Khi tám láng giềng có xác suất đều 1/8, perplexity của phân phối đó là gì?',['1/8','8','64'],1,'Entropy bằng ln 8. Lấy hàm mũ cho kết quả 8.'],
    params:[param('perp','Perplexity',2,1.5,4.5,.5),param('eta','Bước η',3,1,5),{name:'u',hidden:true,value:-.6},{name:'v',hidden:true,value:.6}],
    sim({perp,eta,u,v}){
      const X=[[-1.65,.83,1],[-1.21,1.66,.3],[-.69,.48,.22],[.72,1.42,-.43],[1.73,2.12,-1.14],[1.05,2.74,-.65]]
      let Y=[[u,v],[.34,-.62],[-.87,-.51],[.57,.43],[.98,-.42],[-.1,1]]
      const P=affinities(X,perp),out=[]
      for(let t=0;t<=10;t++){
        const {Q,KL,grad}=student(P,Y),state={X,Y,P,Q,KL,grad,t}
        const emit=(i,msg)=>out.push(line(i,msg,['t = '+t,'KL ≈ '+fmt(KL),'P₁₂ ≈ '+fmt(P[0][1])],state))
        if(!t){
          emit(0,'Tìm bề rộng Gaussian riêng cho từng điểm. Đối xứng hóa để được P trên 30 cặp có thứ tự.')
          emit(1,'Trên bản đồ, hạt nhân Student gán trọng số lớn hơn cho các cặp gần nhau.')
          emit(2,'Chuẩn hóa để có Q. Xác suất của cặp 1 và 2 trên bản đồ là '+fmt(Q[0][1])+'.')
          emit(3,'Gradient điểm vàng ≈ ('+fmt(grad[0][0])+'; '+fmt(grad[0][1])+'). Dùng các gradient để dịch đồng thời sáu điểm.')
        }else emit(4,'Sau '+t+' bước, KL ≈ '+fmt(KL)+'. Cặp 1 và 2 có q₁₂ ≈ '+fmt(Q[0][1])+'.')
        Y=Y.map((y,i)=>sub(y,mul(grad[i],eta)))
      }
      const radius=Math.max(1.45,...out.flatMap(f=>f.state.Y.flat().map(Math.abs)))
      out.forEach(f=>f.state.radius=radius)
      return out
    }
  }
  models[80]=(d,p,k,{state:s})=>{
    plate(d,'Kéo điểm vàng bên phải để đổi vị trí ban đầu.',-6,48,.83,14.35)
    const colors=[gold,'#fb925f',red,mint,teal,blue],scale=2.13/s.radius
    grid(d,-2.9,.38,4.23,4.26,4,4)
    grid(d,2.66,.38,4.66,4.66,4,4)
    const flat=([x,y])=>[2.66+x*scale,.39,.38-y*scale]
    tag(d,-2.9,1.73,-2.28,'Dữ liệu 3D',ice)
    tag(d,2.66,1.38,-2.43,'Bản đồ · t = '+s.t,mint)
    const pairs=new Set()
    s.X.forEach(([x,y,z],i)=>{
      d.cyl(-2.9+x,y/2+.09,z+.38,.043,y,metal)
      d.ball(-2.9+x,y+.09,z+.38,.208,colors[i])
      const best=s.P[i].indexOf(Math.max(...s.P[i])),id=[i,best].sort().join(',')
      if(!pairs.has(id))d.line(flat(s.Y[i]),flat(s.Y[best]),.029,cream)
      pairs.add(id)
      const g=d.group(...flat(s.Y[i]),i===0?{id:'t0',name:'Vị trí khởi tạo',drop:(u,y,v)=>d.set({u:clip((u-2.66)/scale,-2,2),v:clip((.38-v)/scale,-2,2)}),click:()=>d.jump(k===13?0:13)}:{id:'t'+i,name:'Mẫu '+(i+1),click:()=>d.jump(0)})
      d.ball(0,0,0,i?.178:.24,colors[i],g)
      if(!i)d.cyl(0,-.126,0,.304,.04,navy,g)
    })
  }

  // Jacobi sweeps suffice for the small real symmetric Gram matrix.
  function diagonalize(C){
    const n=C.length,A=C.map(row=>row.slice()),V=range(n).map(i=>range(n).map(j=>+(i===j)))
    for(let t=0;t<100;t++){
      let a=0,b=1
      for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>Math.abs(A[a][b])){a=i;b=j}
      if(Math.abs(A[a][b])<1e-12)break
      const angle=.5*Math.atan2(2*A[a][b],A[a][a]-A[b][b]),c=Math.cos(angle),s=Math.sin(angle)
      const rot=row=>{const u=row[a],v=row[b];row[a]=c*u+s*v;row[b]=-s*u+c*v}
      A.forEach(rot)
      V.forEach(rot)
      for(let j=0;j<n;j++){const u=A[a][j],v=A[b][j];A[a][j]=c*u+s*v;A[b][j]=-s*u+c*v}
    }
    return transpose(V).map((u,j)=>({u:u[0]<0?mul(u,-1):u,lambda:A[j][j]})).sort((a,b)=>b.lambda-a.lambda)
  }
  lessons[95]={
    family,alias:'Kernel Principal Component Analysis · Kernel PCA · KPCA · RBF',
    title:'PCA hạt nhân',
    intro:'PCA hạt nhân tìm thành phần chính trong không gian đặc trưng phi tuyến chỉ từ những độ tương đồng giữa các mẫu.',
    steps:['Tạo ma trận Gram với nhân Gaussian RBF.','Định tâm bằng cách trừ trung bình hàng, cột rồi cộng trung bình chung.','Lấy cặp riêng lớn nhất của ma trận đã định tâm để tính tọa độ mới cho từng mẫu.'],
    code:['Kᵢⱼ = exp(−γ(xᵢ−xⱼ)²)','H = I − 11ᵀ/n,  C = HKH','Cu = λu,  ‖u‖ = 1','t = √λ × u','tỉ_lệ = λ / trace(C)'],
    detail:'Giả sử k(x,z) = φ(x)ᵀφ(z). Thay vì dựng trực tiếp φ, ta chỉ tính ma trận Gram K. Phép nhân H bên trái và bên phải thực hiện định tâm trong không gian đặc trưng. Sau bước này, tổng từng hàng và từng cột của C bằng 0. Các ô âm là bình thường dù K ban đầu dương từng phần tử.\nNếu C có trị riêng λ dương với véc-tơ riêng đơn vị u, hướng chính trong không gian đặc trưng là tổ hợp các φ đã định tâm với hệ số u/√λ. Chiếu lại tập huấn luyện cho t = Cu/√λ = √λu. Trị riêng của hiệp phương sai mẫu tương ứng là λ/(n−1), không phải λ.\nĐặt γ = 1. Hai mẫu cách nhau 1 có độ tương đồng e⁻¹ ≈ 0,368, còn cách 2 chỉ có e⁻⁴ ≈ 0,0183. Với hai mẫu đó, ma trận định tâm có đường chéo (1−e⁻¹)/2 và ngoài đường chéo đối dấu. Trị riêng dương bằng 1−e⁻¹.\nThử giảm γ rồi quan sát các cột. Khi γ tiến về 0, K gần ma trận toàn 1 và phép định tâm loại gần hết tín hiệu. Khi γ quá lớn với các mẫu phân biệt, K gần ma trận đơn vị. Phân rã đặc đầy đủ cần O(n³) thời gian và O(n²) bộ nhớ. Mô phỏng dùng phép quay Jacobi cho ma trận 5×5.',
    quiz:['Sau khi định tâm K ở cả hai phía, tổng mỗi hàng bằng bao nhiêu?',['1','n','0'],2,'H nhân véc-tơ toàn 1 cho véc-tơ 0. Vì vậy HKH nhân véc-tơ toàn 1 cũng bằng 0.'],
    params:[param('gamma','Hệ số γ',1,.25,3,.25),param('mid','Mẫu giữa',0,-.75,.75,.25)],
    sim({gamma,mid}){
      const X=[-2,-1,mid,1,2],K=X.map(x=>X.map(v=>Math.exp(-gamma*(x-v)**2)))
      const row=K.map(mean),all=mean(row),C=K.map((r,i)=>r.map((v,j)=>v-row[i]-row[j]+all))
      const {u,lambda}=diagonalize(C)[0],scores=mul(u,Math.sqrt(lambda)),trace=sum(C.map((r,i)=>r[i])),pct=100*lambda/trace
      const msgs=['Năm mẫu đầu vào tạo 25 độ tương đồng. Đường chéo K bằng 1, K₁₂ ≈ '+fmt(K[0][1])+'.','Trừ hai trung bình rồi cộng lại trung bình chung. C₁₁ ≈ '+fmt(C[0][0])+'. Cột đỏ chỉ giá trị âm.','Trị riêng lớn nhất ≈ '+fmt(lambda)+'. Bên phải là năm phần tử của véc-tơ riêng đơn vị.','Nhân véc-tơ riêng với √λ để có tọa độ thành phần chính. Tổng các tọa độ gần bằng 0.','Giữ một chiều trong không gian đặc trưng bảo toàn '+fmt(pct,1)+'% phương sai ở đó.']
      return msgs.map((msg,j)=>line(j,msg,['γ = '+fmt(gamma),'n = 5',j>=2?'λ ≈ '+fmt(lambda):'K₁₂ ≈ '+fmt(K[0][1])],{X,K,C,u,lambda,scores,pct}))
    }
  }
  models[95]=(d,p,k,{state:s})=>{
    plate(d,'Kéo núm vàng để thay γ. Chạm cột giữa để đổi mẫu.',-8,37,1,14.4)
    const A=k?s.C:s.K,values=k<2?s.X:k===2?s.u:s.scores
    d.box(-2.96,.11,-.36,4.34,.18,4.22,navy)
    A.forEach((row,i)=>row.forEach((v,j)=>{
      const x=-4.58+.81*j,z=-1.96+i*.8,h=.08+1.92*Math.abs(v)
      const g=d.group(x,.22,z,{name:(k?'C':'K')+'['+(i+1)+', '+(j+1)+'] = '+fmt(v),click:()=>d.jump(k?0:1)})
      d.box(0,h/2,0,.711,h,.70,v<0?red:i===j?mint:teal,g)
      d.box(0,h,0,.71,.048,.69,v<0?'#fd9987':cream,g)
    }))
    tag(d,-2.86,3.02,-1.76,k?'HKH':'K',mint)
    tag(d,2.72,3.02,-1.76,k<2?'Dữ liệu x':k===2?'Véc-tơ u':'Tọa độ t',ice)
    d.box(2.68,1.31,-.67,4.96,.091,.51,metal)
    values.forEach((v,i)=>{
      const x=.74+i*.966,h=.022+Math.abs(v)*(k<2?.535:1.24)
      const g=d.group(x,1.31,-.67,i===2?{name:'Đổi mẫu giữa',click:()=>d.set('mid',p.mid>=.75?-.75:p.mid+.25,true)}:{name:'Xem tọa độ',click:()=>d.jump(3)})
      d.cyl(0,v<0?-h/2:h/2,0,.238,h,v<0?red:blue,g)
      d.ball(0,v<0?-h:h,0,.23,i===2?gold:cream,g)
      tag(d,0,-1.13,1.56,fmt(v,1),navy,g,.39)
    })
    d.line([.62,.25,2.28],[4.84,.25,2.28],.085,metal)
    const g=d.group(.62+4.22*(p.gamma-.25)/2.75,.25,2.28,{name:'Độ tập trung γ',id:'gamma',drop:x=>d.set('gamma',.25+2.75*(x-.62)/4.22,true),click:()=>d.set('gamma',p.gamma>=3?.25:p.gamma+.25,true)})
    d.box(0,0,0,.58,.4,.64,gold,g)
    tag(d,0,.39,0,'γ '+fmt(p.gamma),gold,g)
  }

  lessons[96]={
    family:'Hồi quy và tối ưu hóa',alias:'Gaussian Process Regression · GPR · Gaussian processes',
    title:'Hồi quy quá trình Gaussian',
    intro:'Hồi quy quá trình Gaussian cho cả dự đoán trung bình và độ bất định tại từng điểm. Dữ liệu gần đó giúp thu hẹp khoảng dự đoán.',
    steps:['Chọn hàm trung bình 0 và nhân RBF có thang dài ℓ.','Cộng phương sai nhiễu vào đường chéo rồi giải hệ tuyến tính.','Dùng phân phối Gaussian có điều kiện để tính trung bình và phương sai của hàm tại x mới.'],
    code:['Kᵢⱼ = exp(−(xᵢ−xⱼ)² / (2ℓ²))','B = K + 0,04I','giải Bα = y,  Bv = k*','μ* = k*ᵀ α','s² = 1 − k*ᵀ v'],
    detail:'Quá trình Gaussian gán phân phối Gaussian đồng thời cho giá trị hàm tại mọi tập hữu hạn các đầu vào. Ví dụ có x = [−1, 1], nhãn mặc định [−1, 1], phương sai tín hiệu 1 và nhiễu quan sát Gaussian độc lập có phương sai 0,04. Véc-tơ k* chứa hai độ tương đồng giữa điểm mới và các điểm học.\nVới ℓ = 1, phần tử ngoài đường chéo là ρ = e⁻² ≈ 0,1353. Tại x* = 0, hai phần tử của k* đều bằng exp(−0,5) ≈ 0,6065. Do nhãn đối xứng nên μ* = 0. Phương sai hàm bằng 1 − 2e⁻¹/(1,04 + ρ) ≈ 0,374. Khi dự đoán một quan sát nhiễu mới, cộng thêm 0,04 vào phương sai này.\nĐường bao tại từng điểm là μ* ± 1,96s, ứng với khoảng xác suất hậu nghiệm xấp xỉ 95% cho giá trị hàm tại điểm ấy, có điều kiện theo các siêu tham số. Đây không phải dải đồng thời 95% cho toàn bộ đường cong.\nKéo nhãn bên phải và giữ nguyên ℓ. Trung bình thay đổi, nhưng độ rộng dải ở mỗi x không đổi vì công thức s² chỉ phụ thuộc các đầu vào, nhân và nhiễu. Ví dụ giải hệ 2×2 bằng công thức trực tiếp. Với n mẫu, thường dùng phân rã Cholesky có chi phí O(n³) và O(n²) bộ nhớ. Xem Rasmussen và Williams, Gaussian Processes for Machine Learning, chương 2.',
    quiz:['Phương sai hậu nghiệm của hàm là 0,20. Nhiễu mới độc lập có phương sai 0,04. Tổng là?',['0,16','0,24','0,80'],1,'Phương sai của hai biến độc lập cộng lại. Kết quả là 0,20 + 0,04 = 0,24.'],
    params:[param('len','Thang ℓ',1,.25,2,.25),param('right','Nhãn phải',1,-1.5,1.5,.25),{name:'query',hidden:true,value:0}],
    sim({len,right,query}){
      const kernel=(a,b)=>Math.exp(-.5*((a-b)/len)**2),rho=kernel(-1,1),diag=1.04,D=diag**2-rho**2
      const solve=([a,b])=>[(diag*a-rho*b)/D,(diag*b-rho*a)/D]
      const alpha=solve([-1,right])
      const point=x=>{
        const r=[kernel(x,-1),kernel(x,1)],v=solve(r),mu=dot(r,alpha),variance=Math.max(0,1-dot(r,v))
        return {x,mu,variance,r,v,sd:Math.sqrt(variance)}
      }
      const target=point(query),curve=range(41).map(i=>point(-2.5+i/8))
      const msgs=['Hai điểm học cách nhau 2. Với nhân RBF hiện tại, k(−1, 1) ≈ '+fmt(rho)+'.','Cộng phương sai 0,04. Hai phần tử đường chéo bằng 1,04. Định thức ≈ '+fmt(D)+'.','Giải hệ cho α ≈ ('+fmt(alpha[0])+'; '+fmt(alpha[1])+'). Hệ thứ hai dùng k* làm vế phải.','Dự đoán trung bình tại x* = '+fmt(query)+' là '+fmt(target.mu)+'.','Phương sai hàm ≈ '+fmt(target.variance)+'. Hai đường xanh nhạt đánh dấu μ ± 1,96s tại mỗi x.']
      return msgs.map((msg,j)=>line(j,msg,['x* = '+fmt(query),...(j>=3?['μ ≈ '+fmt(target.mu),'s ≈ '+fmt(target.sd)]:['ℓ = '+fmt(len)])],{rho,alpha,curve,target}))
    }
  }
  models[96]=(d,p,k,{state:s})=>{
    plate(d,'Kéo nhãn vàng lên xuống hoặc trượt núm x* theo chiều ngang.',-6,18,2.1,14.1)
    const X=x=>1.92*x,Y=y=>2.71+.78*y
    d.box(0,2.73,-.93,10.49,5.19,.12,navy)
    for(let i=-2;i<=2;i++){
      d.box(X(i),2.73,-.845,.022,5.12,.018,metal)
      d.box(0,Y(i),-.84,10.25,.019,.018,i?metal:cream)
      tag(d,-5.48,Y(i),-.8,fmt(i),navy,null,.39)
      tag(d,X(i),.2,-.24,fmt(i),navy,null,.40)
    }
    const bound=(pt,t)=>Y(pt.mu+t*1.96*pt.sd)
    for(const j of k>=4?[-1,1,0]:[0])s.curve.forEach((a,i)=>{
      if(!i)return
      const b=s.curve[i-1]
      d.line([X(b.x),k>=3?bound(b,j):Y(0),-.43],[X(a.x),k>=3?bound(a,j):Y(0),-.43],j?.038:.068,j?ice:mint)
    })
    d.ball(X(-1),Y(-1),-.21,.202,red)
    const g=d.group(X(1),Y(p.right),-.21,{name:'Nhãn phải',id:'target',plane:'xy',drop:(x,y)=>d.set('right',(y-2.71)/.78,true),click:()=>d.set('right',p.right>=1.5?-1.5:p.right+.25,true)})
    d.ball(0,0,0,.233,gold,g)
    labelTrack()
    function labelTrack(){
      d.line([-4.8,.32,2.29],[4.8,.32,2.29],.061,metal)
      const u=d.group(X(p.query),.32,2.29,{name:'Điểm dự đoán',id:'query',drop:x=>d.set('query',clip(Math.round(x/1.92*8)/8,-2.5,2.5),true),click:()=>d.set('query',p.query>=2.5?-2.5:Math.min(p.query+.5,2.5),true)})
      d.box(0,0,0,.56,.43,.59,gold,u)
      tag(d,0,.34,0,'x* '+fmt(p.query),gold,u)
      const h=k>=3?Y(s.target.mu):Y(0)
      d.line([X(p.query),.24,-.17],[X(p.query),h,-.17],.03,gold)
      d.ball(X(p.query),h,-.17,.135,cream)
    }
  }

  lessons[97]={
    family,alias:'Independent Component Analysis · FastICA · ICA · blind source separation',
    title:'Tách nguồn bằng FastICA',
    intro:'Hai cảm biến thu các hỗn hợp khác nhau của hai nguồn độc lập. ICA tìm hướng chiếu có thể tách riêng từng tín hiệu.',
    steps:['Định tâm và làm trắng hỗn hợp để hiệp phương sai bằng I.','Chiếu lên hướng w, rồi dùng bước điểm bất động với hàm g(u) = u³.','Chuẩn hóa và so với hướng cũ, cho phép đảo dấu. Lấy hướng vuông góc để tách nguồn còn lại.'],
    code:['Z = làm_trắng(X),   ‖w‖ = 1','u = Zw','v = Zᵀ(u³)/n − 3 × mean(u²) × w','w_mới = v / ‖v‖','dừng nếu |w_mới · w| gần 1'],
    detail:'Ví dụ dùng tám cặp từ tích Descartes của hai nguồn độc lập. Nguồn S₁ nhận ±1 với xác suất bằng nhau. Nguồn S₂ nhận −√2, 0, √2 với xác suất ¼, ½, ¼. Cả hai có trung bình 0 và phương sai 1 theo mẫu số n. Trộn bằng ma trận quay trực giao giữ nguyên hiệp phương sai I, nên ở đây dữ liệu đã trắng. Với dữ liệu thô, thường định tâm rồi dùng PCA để làm trắng trước khi chạy ICA.\nPCA chỉ yêu cầu không tương quan. Vì mọi hướng trong dữ liệu trắng đều có phương sai 1, tiêu chuẩn phương sai không phân biệt hướng nguồn. FastICA với g(u) = u³ sử dụng thông tin bậc bốn. Độ nhọn dư E[S⁴] − 3 của hai nguồn lần lượt bằng −2 và −1. Với nguồn Gaussian chuẩn, đại lượng này bằng 0.\nHai cặp điểm trùng nhau do S₂ lặp giá trị 0. Tại góc trộn 30° và khởi tạo 0°, hướng đầu có tương quan tuyệt đối √3/2 ≈ 0,866 với S₁ và 0,5 với S₂. Tính các hệ số mới trong hệ nguồn bằng cách nhân lập phương tương quan có dấu với độ nhọn dư, sau đó chuẩn hóa. Hướng sẽ tiến gần S₁. Đổi góc khởi tạo để tìm S₂.\nHướng q và −q mô tả cùng tín hiệu khi cho phép đảo dấu. Ví dụ chọn dấu gần hướng trước để tránh nhấp nháy. Trong hai chiều, sau khi tách một nguồn trên dữ liệu trắng, hướng vuông góc cho nguồn kia. Thứ tự và dấu không xác định từ hỗn hợp. Mô hình ICA tuyến tính chuẩn cần nguồn độc lập và tối đa một nguồn Gaussian để nhận diện. Xem Hyvärinen và Oja, Independent Component Analysis, Algorithms and Applications, 2000.',
    quiz:['Vì sao FastICA xét trị tuyệt đối của tích vô hướng giữa hai hướng liên tiếp?',['Để tăng phương sai','Để bỏ qua đảo dấu','Để ép dữ liệu dương'],1,'Hai hướng đối nhau cho cùng thành phần với dấu đảo ngược, nên đều có thể xem là hội tụ.'],
    params:[param('mix','Góc trộn',30,0,90,5),param('start','Góc đầu',0,0,90,5)],
    sim({mix,start}){
      const angle=x=>x*Math.PI/180,cs=Math.cos(angle(mix)),sn=Math.sin(angle(mix))
      const sources=[-1,1].flatMap(a=>[-Math.SQRT2,0,0,Math.SQRT2].map(b=>[a,b]))
      const Z=sources.map(([a,b])=>[cs*a-sn*b,sn*a+cs*b])
      let w=[Math.cos(angle(start)),Math.sin(angle(start))]
      const out=[]
      for(let t=0;t<8;t++){
        const signal=Z.map(z=>dot(z,w)),other=Z.map(z=>dot(z,[-w[1],w[0]]))
        const v=transpose(Z).map((col,i)=>dot(col,signal.map(x=>x**3))/8-3*dot(signal,signal)*w[i]/8)
        let next=mul(v,1/Math.hypot(...v))
        if(dot(next,w)<0)next=mul(next,-1)
        const align=Math.abs(dot(next,w)),r=transpose(sources).map(s=>Math.abs(dot(s,signal)/8))
        const deg=Math.atan2(w[1],w[0])*180/Math.PI
        const emit=(lineNo,msg)=>out.push(line(lineNo,msg,['t = '+t,'|r₁| '+fmt(r[0]),'|r₂| '+fmt(r[1])],{Z,w,signal,other,r,t,deg,sources,align}))
        if(t===0)emit(0,'Hai nguồn chuẩn hóa được trộn bằng phép quay. Hiệp phương sai theo mẫu số n vẫn là I.')
        if(!t)emit(1,'Hướng ban đầu tạo góc '+fmt(deg,1)+'°. Chiếu tám điểm để lấy tín hiệu u.')
        if(!t)emit(2,'Bước điểm bất động cho véc-tơ v ≈ ('+fmt(v[0])+'; '+fmt(v[1])+').')
        if(1-align<1e-8||t===7){
          emit(4,(1-align<1e-8?'Đã hội tụ. ':'Đạt giới hạn lặp. ')+'Thành phần này gần nguồn '+(r[0]>r[1]?'S₁':'S₂')+' hơn. Thử đổi góc khởi tạo.')
          break
        }
        w=next
        const fresh=Z.map(z=>dot(z,w)),rem=Z.map(z=>dot(z,[-w[1],w[0]])),corr=transpose(sources).map(s=>Math.abs(dot(s,fresh)/8))
        const a=Math.atan2(w[1],w[0])*180/Math.PI
        out.push(line(3,'Chuẩn hóa và chọn dấu gần hướng trước. Góc hiện tại là '+fmt(a,2)+'°, độ khớp hai hướng là '+fmt(align,5)+'.',['t = '+(t+1),'|r₁| '+fmt(corr[0]),'|r₂| '+fmt(corr[1])],{Z,w,signal:fresh,other:rem,r:corr,t:t+1,deg:a,sources,align}))
      }
      return out
    }
  }
  models[97]=(d,p,k,{state:s,line:j})=>{
    plate(d,'Kéo đầu vàng để đặt góc đầu 0–90°. Chạm nguồn đổi góc trộn.',-4,49,.84,14.06)
    grid(d,-3.02,0,4.56,4.56,4,4)
    const xy=(a,b,h)=>[-3.02+a,h,-b]
    s.Z.forEach(([a,b],i)=>{
      const g=d.group(...xy(a,b,.31),{name:'Thay góc trộn',click:()=>d.set('mix',p.mix>=90?0:p.mix+5)})
      d.ball(0,0,0,.166,s.sources[i][0]<0?ice:red,g)
    })
    const end=xy(...mul(s.w,2.05),.51)
    const g=d.group(...end,{name:'Góc khởi tạo',id:'ica',drop:(x,y,z)=>d.set('start',Math.atan2(Math.max(0,-z),Math.max(0,x+3.02))*180/Math.PI),click:()=>d.set('start',p.start>=90?0:p.start+5)})
    d.ball(0,0,0,.228,gold,g)
    d.line(xy(...mul(s.w,-2.05),.51),end,.052,gold)
    if(j===4){
      const u=[-s.w[1],s.w[0]]
      d.line(xy(...mul(u,-2.05),.47),xy(...mul(u,2.05),.47),.042,mint)
    }
    tag(d,-3.02,.4,2.53,'θ = '+fmt(s.deg,1)+'°',gold)
    for(const [i,signal] of [s.signal,s.other].entries()){
      const z=i===0?-1.1:1.34,col=i===0?gold:mint
      d.line([.08,1.1,z],[5.28,1.1,z],.026,metal)
      signal.forEach((v,r)=>{
        const x=.41+r*.645,h=(j===4||!i?v:0)*.485
        d.box(x,1.1+h*.5,z,.413,Math.abs(h)+.023,.59,col)
        d.ball(x,1.1+h,z,.092,cream)
      })
      tag(d,2.68,2.48,z,i===0?'Hình chiếu u':j===4?'Thành phần 2':'Trục vuông góc',i===0?gold:mint)
    }
  }
})();
