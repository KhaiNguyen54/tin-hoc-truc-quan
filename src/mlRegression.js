
// Supervised learning: worked examples and 3D instruments use the same numeric state.
;(()=>{
  const family='Hồi quy, tối ưu và bất định', classFamily='Phân loại và biên quyết định'
  const range=n=>Array.from({length:n},(_,i)=>i)
  const sum=a=>a.reduce((s,x)=>s+x,0), mean=a=>sum(a)/a.length
  const dot=(a,b)=>sum(a.map((x,i)=>x*b[i])), sq=x=>x*x
  const fmt=(v,n=3)=>String(+v.toFixed(n)).replace('.',',').replace('-','−')
  const likelihood=v=>v>0&&v<.0001?v.toExponential(3).replace('.',',').replace('e-','×10^−'):fmt(v,7)
  const factor=v=>v<0?'('+fmt(v)+')':fmt(v)
  const setText=(a,n=3)=>'['+a.map(v=>fmt(v,n)).join(' · ')+']'
  const frame=(line,msg,stats,state)=>({line,msg,stats,state})
  const param=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
  const choice=(name,label,value,options)=>({name,label,value,options})
  const navy='#183349',dark='#16485a',metal='#77a2ad',cream='#fff3cf',ice='#a6dcf6',teal='#27af96',mint='#abefc7',blue='#388dd3',gold='#ffc251',salmon='#ed715c',violet='#a18adb'
  function plate(d,hint,az=-7,el=32,y=1,w=14.2){
    d.base();d.view(az,el,y,w);d.hint(hint)
  }
  function tag(d,x,y,z,t,bg=navy,g,h=.45){
    d.tag(x,y,z,String(t),h,bg===navy||bg===dark?cream:navy,bg,g)
  }
  function bar(d,x,z,h,w,c,g){
    d.box(x,.10+h/2,z,w,h,w,c,g)
    d.box(x,.14+h,z,w+.018,.093,w+.018,cream,g)
    d.box(x,.079,z,w+.11,.148,w+.11,navy,g)
  }
  function knob(d,x,z,left,right,key,v,min,max,step,name){
    d.line([left,.27,z],[right,.27,z],.068,metal)
    for(const a of [left,right])d.cyl(a,.16,z,.113,.32,navy)
    const g=d.group(x,.29,z,{id:key,name,drop:a=>d.set(key,min+(max-min)*(a-left)/(right-left),true),click:()=>d.set(key,v>=max?min:v+step,true)})
    d.box(0,0,0,.69,.4,.59,gold,g)
    tag(d,0,.41,0,name+' '+fmt(v),gold,g)
  }
  function graph(d,x0,x1,y0,y1,n,m,z=-1.07){
    const w=x1-x0,h=y1-y0
    d.box((x0+x1)/2,(y0+y1)/2,z,w+.19,h+.2,.17,navy)
    for(let i=0;i<=n;i++)d.box(x0+i*w/n,(y0+y1)/2,z+.102,.02,h,.018,i?dark:metal)
    for(let j=0;j<=m;j++)d.box((x0+x1)/2,y0+j*h/m,z+.102,w,.021,.018,j?dark:metal)
  }
  lessons[101]={
    family,alias:'multiple linear regression · multivariable OLS · hồi quy tuyến tính đa biến',
    title:'Hồi quy tuyến tính bội',
    intro:'Hai đầu vào cùng giải thích một đầu ra. Thử đổi một quan sát ở góc và nhìn mặt phẳng dự đoán nghiêng theo cả hai hướng.',
    steps:['Ghép cột 1 với x và z để lập ma trận thiết kế X.','Giải hệ XᵀXβ = Xᵀy. Ở bốn góc đối xứng, ba cột trực giao nên hệ tách thành ba phép chia.','Thay x và z của mẫu mới vào phương trình mặt phẳng.'],
    code:['X = [1, x, z]','G = XᵀX,  c = Xᵀy','Gβ = c','ŷ = β₀ + β₁x + β₂z','SSE = tổng((yᵢ − ŷᵢ)²)'],
    detail:'Mô hình tuyến tính bội dùng nhiều biến giải thích cho một đầu ra. Hệ số β₁ đo độ thay đổi của dự đoán khi tăng x một đơn vị và giữ z cố định. Diễn giải có điều kiện này cần dữ liệu phù hợp. Nó không tự chứng minh quan hệ nhân quả.\nBước 1. Bốn mẫu (x, z, y) là (−1, −1, 2), (1, −1, 6), (−1, 1, 4), (1, 1, 8). Cột hằng số, cột x và cột z đều có bình phương độ dài bằng 4. Tổng x, tổng z và tổng xz đều bằng 0 nên XᵀX = 4I.\nBước 2. Đạo hàm của ‖y − Xβ‖² theo β là 2Xᵀ(Xβ − y). Đặt bằng 0. Ba phần tử của Xᵀy là 2+6+4+8 = 20, −2+6−4+8 = 8 và −2−6+4+8 = 4. Chia cả ba cho 4 được β = [5, 2, 1].\nBước 3. Mẫu mới (0,5; 0,5) có dự đoán 5 + 2 × 0,5 + 1 × 0,5 = 6,5. Cả bốn điểm học nằm trên mặt phẳng nên tổng bình phương phần dư SSE bằng 0.\nThử kéo y cuối lên 10. Hệ số trở thành [5,5; 2,5; 1,5]. Bốn phần dư có độ lớn 0,5 nên SSE = 1. Hãy thử thêm biến tương tác xz trên giấy. Biến này khớp hết phần dư, nhưng bốn hệ số cho bốn mẫu không còn bậc tự do để ước lượng phương sai nhiễu.\nỞ dữ liệu tổng quát, XᵀX không nhất thiết chéo. Dùng QR hoặc SVD để giải bình phương tối thiểu, nhất là khi các biến gần phụ thuộc tuyến tính.',
    quiz:['Với β = [5, 2, 1], tăng x một đơn vị và giữ z cố định làm ŷ thay đổi bao nhiêu?',['Tăng 1','Tăng 2','Tăng 5'],1,'Lấy hiệu hai dự đoán. Hệ số chặn và phần chứa z triệt tiêu, còn β₁ × 1 = 2.'],
    params:[param('last','y cuối',8,4,12,.5),param('x','x mới',.5,-1,1,.25)],
    sim({last,x}){
      const X=[[1,-1,-1],[1,1,-1],[1,-1,1],[1,1,1]],y=[2,6,4,last]
      const c=range(3).map(i=>sum(X.map((a,j)=>a[i]*y[j]))),beta=c.map(v=>v/4)
      const yhat=X.map(row=>dot(row,beta)),pred=dot([1,x,.5],beta),loss=sum(y.map((v,i)=>sq(v-yhat[i])))
      const state={X,y,c,beta,yhat,pred,loss},result=[]
      result.push(frame(0,'Bốn điểm có x, z bằng ±1. Cột hằng số 1 cho phép mặt phẳng dịch lên hoặc xuống.',['4 mẫu','3 hệ số'],state))
      result.push(frame(1,'XᵀX = 4I. Nhân ba cột của X với y rồi cộng theo từng cột được c = '+setText(c)+'.',['Tổng y '+fmt(c[0]),'Tổng xy '+fmt(c[1]),'Tổng zy '+fmt(c[2])],state))
      beta.forEach((b,j)=>result.push(frame(2,'Hệ số β'+['₀','₁','₂'][j]+' = '+fmt(c[j])+' / 4 = '+fmt(b)+'. '+['Đặt độ cao tại tâm.','Nghiêng theo trục x.','Nghiêng thêm theo trục z.'][j],['β đã tính',setText(beta.slice(0,j+1))],{...state,j})))
      result.push(frame(3,'ŷ = '+fmt(beta[0])+' + '+fmt(beta[1])+' × '+factor(x)+' + '+fmt(beta[2])+' × 0,5 = '+fmt(pred)+'.',['x = '+fmt(x),'z = 0,5','ŷ = '+fmt(pred)],state))
      result.push(frame(4,'Bốn phần dư là '+setText(y.map((v,i)=>v-yhat[i]))+'. Bình phương rồi cộng lại cho SSE = '+fmt(loss)+'.',['ŷ = '+fmt(pred),'SSE = '+fmt(loss)],state))
      return result
    }
  }
  models[101]=(d,p,k,{state:s})=>{
    plate(d,'Kéo quả cầu vàng theo chiều đứng hoặc trượt điểm dự đoán.',-17,31,1.54,14.8)
    const xyz=(x,z,y)=>[x*3.96,.31+y*.291,-z*1.81]
    const plane=(x,z)=>s.beta[0]+(k<3?0:s.beta[1]*x)+(k<4?0:s.beta[2]*z)
    for(let j=0;j<=8;j++){
      const v=j/4-1
      for(const swap of [false,true]){
        const points=[-1,1].map(t=>swap?[v,t]:[t,v])
        const edge=h=>points.map(([x,z])=>xyz(x,z,h?plane(x,z):0))
        d.line(...edge(false),.023,metal)
        if(k>=2)d.line(...edge(true),j%4?.031:.054,j%4?mint:teal)
      }
    }
    s.X.forEach(([,x,z],i)=>{
      const a=xyz(x,z,s.y[i])
      d.line(xyz(x,z,0),a,.065,i===3?gold:ice)
      if(k===6)d.line(a,xyz(x,z,s.yhat[i]),.107,salmon)
      const g=d.group(...a,i===3?{id:'corner',name:'Nhãn ở góc cuối',plane:'xy',drop:(u,y)=>d.set('last',(y-.31)/.291,true),click:()=>d.set('last',p.last>=12?4:p.last+1,true)}:{name:'Xem phần dư',click:()=>d.jump(6)})
      d.ball(0,0,0,i===3?.315:.241,i===3?gold:blue,g)
      tag(d,0,.545,0,'y '+fmt(s.y[i]),i===3?gold:navy,g)
    })
    if(k>=4){
      const g=d.group(...xyz(p.x,.5,s.pred),{name:'Điểm dự đoán',id:'prediction',plane:'xy',drop:x=>d.set('x',x/3.96,true),click:()=>d.jump(5)})
      d.ball(0,0,0,.242,salmon,g)
      tag(d,0,.57,0,'ŷ '+fmt(s.pred),cream,g)
    }
    tag(d,.07,.25,2.41,'x →',cream)
    tag(d,-5.06,.25,-.07,'z ↑',ice)
  }

  lessons[102]={
    family,alias:'quantile regression · pinball loss · mất mát phân vị',
    title:'Hồi quy phân vị',
    intro:'Khi báo thời gian chờ, dự đoán quá thấp có thể đắt hơn dự đoán quá cao. Phân vị τ cho phép đặt hai mức phạt khác nhau.',
    steps:['Chia mẫu theo x = 0 ngoài giờ cao điểm và x = 1 trong giờ cao điểm.','Tìm phân vị thực nghiệm τ của từng nhóm bằng thứ hạng ⌈nτ⌉.','Nối hai phân vị bằng đường q(x). Cộng mất mát bất đối xứng trên cả hai nhóm.'],
    code:['e = y − q(x)','ρτ(e) = max(τe, (τ−1)e)','qⱼ = y đã sắp ở hạng ⌈nⱼτ⌉','q(x) = q₀ + (q₁ − q₀)x','L = tổng(ρτ(yᵢ − q(xᵢ)))'],
    detail:'Hồi quy phân vị tuyến tính tìm β để tối thiểu hóa tổng mất mát pinball của eᵢ = yᵢ − xᵢᵀβ. Với e dương, dự đoán thiếu một phút tốn τ. Với e âm, dự đoán thừa một phút tốn 1−τ. Ở τ = 0,5, bài toán tương đương tối thiểu hóa tổng độ lệch tuyệt đối.\nBước 1. Thời gian chờ ngoài giờ cao điểm là [1, 2, 3, 5, 8] phút, trong giờ cao điểm là [3, 5, 6, 8, 12]. Biến x chỉ nhận 0 hoặc 1. Có hệ số chặn và một hệ số dốc nên ta có thể chọn độc lập dự đoán cho từng nhóm. Nhờ vậy bài này có nghiệm trực tiếp từ hai phân vị mẫu.\nBước 2. Chọn τ = 0,75, hạng nhỏ nhất đạt mức tích lũy yêu cầu là ⌈5 × 0,75⌉ = 4. Lấy phần tử thứ tư theo thứ tự tăng, được q₀ = 5 và q₁ = 8. Đường hồi quy là q(x) = 5 + 3x.\nBước 3. Nhóm 0 có mất mát 0,25 × (4 + 3 + 2) + 0,75 × 3 = 4,5. Nhóm 1 có mất mát 0,25 × (5 + 3 + 2) + 0,75 × 4 = 5,5. Tổng bằng 10. Chỉ có một quan sát lớn hơn dự đoán ở mỗi nhóm vì mẫu gồm năm giá trị rời rạc.\nĐặt τ = 0,4 để gặp trường hợp nτ nguyên. Bất kỳ giá trị nào từ phần tử thứ hai đến phần tử thứ ba đều tối ưu trong mỗi nhóm. Mô phỏng chọn đầu trái. Khi biến giải thích liên tục, thường phải giải bài toán tối ưu lồi từng đoạn thay vì chia riêng từng giá trị x.',
    quiz:['Với τ = 0,75, dự đoán thiếu 4 phút chịu mức mất mát bao nhiêu?',['3','1','4'],0,'Phần dư dương nên chi phí là 0,75 × 4 = 3.'],
    params:[param('tau','Phân vị τ',.75,.1,.95,.05),param('peak','Chờ lâu nhất',12,8,15)],
    sim({tau,peak}){
      const rows=[[1,2,3,5,8],[3,5,6,8,peak]],rank=Math.ceil(5*tau-1e-10),q=rows.map(a=>a[rank-1])
      const cost=rows.map((row,j)=>sum(row.map(v=>Math.max(tau*(v-q[j]),(tau-1)*(v-q[j])))))
      const state={rows,q,rank,cost},b=q[1]-q[0]
      const out=[frame(0,'Hai nhóm đã sắp tăng. Nếu chờ '+peak+' phút và dự đoán '+q[1]+' phút, phần dư e = '+peak+' − '+q[1]+' = '+(peak-q[1])+'.',['2 nhóm','5 mẫu / nhóm'],state)]
      out.push(frame(1,'Thiếu một phút tốn '+fmt(tau)+', thừa một phút tốn '+fmt(1-tau)+'. Với e = '+(peak-q[1])+', mức phạt là '+fmt(tau*(peak-q[1]))+'.',['τ = '+fmt(tau),'1−τ = '+fmt(1-tau)],state))
      q.forEach((v,i)=>out.push(frame(2,'Nhóm '+i+' lấy hạng ⌈5 × '+fmt(tau)+'⌉ = '+rank+'. Phần tử thứ '+rank+' là '+v+' phút.',['x = '+i,'Hạng '+rank,'q = '+v],{...state,i})))
      out.push(frame(3,'Hệ số dốc bằng '+q[1]+' − '+q[0]+' = '+b+'. Phân vị dự đoán q(x) = '+q[0]+' + '+b+'x.',['q₀ = '+q[0],'q₁ = '+q[1]],state))
      out.push(frame(4,'Cộng mất mát của hai nhóm, L = '+fmt(cost[0])+' + '+fmt(cost[1])+' = '+fmt(sum(cost))+'.',['τ = '+fmt(tau),'L = '+fmt(sum(cost))],state))
      return out
    }
  }
  models[102]=(d,p,k,{state:s})=>{
    plate(d,'Kéo cột vàng lên xuống. Chạm cột khác để chọn hạng.',-7,29,1.42,14.4)
    const x=(j,i)=>-5.04+j*5.81+i*1.056,Y=h=>.23+h*.241
    s.rows.forEach((a,j)=>{
      a.forEach((v,i)=>{
        const cx=x(j,i),on=s.rank===i+1
        const g=d.group(cx,Y(v),-.09,j===1&&i===4?{name:'Thời gian chờ lớn nhất',id:'peak',plane:'xy',drop:(u,y)=>d.set('peak',(y-.23)/.241,true),click:()=>d.set('peak',v>=15?8:v+1,true)}:{name:'Chọn hạng '+(i+1),click:()=>d.set('tau',.1+.2*i,true)})
        d.cyl(0,-v*.12,0,.342,v*.241,j?teal:blue,g)
        d.cyl(0,0,0,.38,.132,j===1&&i===4?gold:on?mint:cream,g)
        tag(d,0,.42,0,v,j===1&&i===4?gold:on?mint:navy,g)
        if(k===5)d.line([cx,Y(v),.51],[cx,Y(s.q[j]),.51],.05,v<s.q[j]?ice:salmon)
      })
      if(k>=2&&(s.i===undefined||s.i===j)){
        d.line([x(j,0)-.39,Y(s.q[j]),.6],[x(j,4)+.39,Y(s.q[j]),.6],.066,gold)
        d.ball(x(j,s.rank-1),Y(s.q[j]),.6,.165,gold)
      }
      tag(d,x(j,2),.29,1.82,j?'Cao điểm':'Ngoài cao điểm',j?mint:ice)
    })
    if(k>=4)d.line([x(0,4)+.39,Y(s.q[0]),.6],[x(1,0)-.39,Y(s.q[1]),.6],.042,cream)
  }


  lessons[103]={
    family,alias:'Poisson regression · generalized linear model GLM · log link',
    title:'Hồi quy Poisson',
    intro:'Cần dự đoán số cuộc gọi trong một ca trực ngắn. Tách tốc độ gọi mỗi giờ khỏi thời lượng quan sát để so sánh các ca.',
    steps:['Ước lượng tốc độ ở hai ca bằng tổng số cuộc gọi chia số giờ.','Dùng liên kết log để biểu diễn tốc độ dương từ biến chỉ báo ca.','Nhân với thời lượng t rồi tính xác suất có đúng k cuộc gọi trong ca thứ hai.'],
    code:['λⱼ = tổng(yⱼ) / tổng(tⱼ)','β₀ = ln λ₀, β₁ = ln(λ₁/λ₀)','μ = t × exp(β₀ + β₁x)','P(0) = exp(−μ)','P(k) = P(k−1) × μ / k'],
    detail:'Hồi quy Poisson mô hình hóa số đếm có điều kiện Y | x,t với kỳ vọng μ = t exp(β₀ + β₁x). Đại lượng ln t là số hạng bù có hệ số cố định bằng 1. Một mô hình Poisson chuẩn giả định phương sai có điều kiện bằng kỳ vọng. Nếu phương sai lớn hơn nhiều, nên kiểm tra dị biệt giữa ca và cân nhắc hồi quy nhị thức âm.\nBước 1. Với mỗi nhóm, tổng số sự kiện là N trong thời lượng T. Bỏ các hằng số không phụ thuộc λ, log hợp lý bằng N ln λ − Tλ. Cho đạo hàm N/λ − T bằng 0 ta được λ = N/T. Ca x = 0 có 6 cuộc trong 3 giờ, ca x = 1 có 12 cuộc trong 3 giờ. Tốc độ ước lượng là 2 và 4 cuộc mỗi giờ.\nBước 2. β₀ = ln 2 ≈ 0,693 và β₁ = ln(4/2) ≈ 0,693. Tỉ số tốc độ exp(β₁) = 2, nghĩa là với cùng thời lượng, ca thứ hai có số cuộc gọi kỳ vọng gấp đôi. Với ca thứ hai kéo dài nửa giờ, μ = 0,5 × 4 = 2.\nBước 3. Xác suất P(Y = k) = exp(−μ) μᵏ/k!. Ta có P(0) ≈ 0,1353, P(1) = P(0) × 2 ≈ 0,2707 và P(2) = P(1) × 2/2 ≈ 0,2707. Cột cuối gộp tất cả khả năng từ 10 cuộc trở lên nên tổng các cột bằng 1.\nTăng thời lượng lên một giờ. Kỳ vọng thành 4 nhưng xác suất đúng hai cuộc giảm còn 8 exp(−4) ≈ 0,1465. Xác suất một kết quả cụ thể có thể giảm khi số sự kiện trung bình tăng.',
    quiz:['Tốc độ là 4 cuộc mỗi giờ. Trong 15 phút, số cuộc kỳ vọng bằng bao nhiêu?',['4','2','1'],2,'15 phút bằng 0,25 giờ. Kỳ vọng là 4 × 0,25 = 1.'],
    params:[param('time','Số giờ',.5,.25,1.5,.25),param('count','Số cuộc k',2,0,9)],
    sim({time,count}){
      const rates=[6/3,12/3],b0=Math.log(rates[0]),b1=Math.log(rates[1]/rates[0]),mu=time*Math.exp(b0+b1)
      const pmf=[Math.exp(-mu)]
      for(let i=1;i<=9;i++)pmf.push(pmf[i-1]*mu/i)
      pmf.push(Math.max(0,1-sum(pmf)))
      const state={mu,pmf}
      const out=[
        frame(0,'Ca 0 có 6/3 = 2 cuộc mỗi giờ. Ca 1 có 12/3 = 4 cuộc mỗi giờ.',['λ₀ = 2','λ₁ = 4'],state),
        frame(1,'β₀ = ln 2 ≈ '+fmt(b0)+'. β₁ = ln(4/2) ≈ '+fmt(b1)+'. Tỉ số tốc độ là 2.',['β₀ ≈ '+fmt(b0),'β₁ ≈ '+fmt(b1)],state),
        frame(2,'Chọn ca 1. Trong '+fmt(time)+' giờ, kỳ vọng μ = '+fmt(time)+' × 4 = '+fmt(mu)+' cuộc.',['t = '+fmt(time),'μ = '+fmt(mu)],state),
        frame(3,'P(0) = exp(−'+fmt(mu)+') ≈ '+fmt(pmf[0],6)+'. Cột 10+ gộp phần đuôi còn lại.',['μ = '+fmt(mu),'P(0) ≈ '+fmt(pmf[0],6)],{...state,i:0})]
      for(let i=1;i<=count;i++){
        out.push(frame(4,'P('+i+') = P('+(i-1)+') × '+fmt(mu)+' / '+i+' ≈ '+likelihood(pmf[i-1])+' × '+fmt(mu)+' / '+i+' ≈ '+likelihood(pmf[i])+'.',['μ = '+fmt(mu),'k = '+i,'P ≈ '+likelihood(pmf[i])],{...state,i}))
      }
      return out
    }
  }
  models[103]=(d,p,k,{state:s})=>{
    plate(d,'Kéo núm giờ để đổi kỳ vọng. Chạm cột 0–9 để chọn k.',-5,26,1.16,14.36)
    const X=i=>i-5
    const scale=3.3/Math.max(...s.pmf),active=s.i??p.count
    s.pmf.forEach((v,i)=>{
      const g=d.group(X(i),0,-.53,i<10?{name:'Xác suất '+i+' cuộc',click:()=>{d.set('count',i);d.jump(3+i)}}:{name:'Xác suất từ 10 cuộc',click:()=>d.jump(3)})
      const h=.087+v*scale
      bar(d,0,0,h,.71,i===active?gold:i===10?violet:i<active?teal:blue,g)
      tag(d,0,.22,.89,i===10?'10+':i,i===active?gold:navy,g,.423)
      if(i===active)tag(d,0,h+.6,0,v<.0001?'< 0,01%':fmt(v*100,2)+'%',cream,g)
    })
    knob(d,-3.91+7.82*(p.time-.25)/1.25,2.46,-3.91,3.91,'time',p.time,.25,1.5,.25,'Giờ')
    tag(d,-4.99,.36,2.38,'0,25')
    tag(d,4.99,.36,2.38,'1,5')
  }

  lessons[104]={
    family,alias:'RANSAC · random sample consensus · robust regression · kháng ngoại lệ',
    title:'Hồi quy bền vững RANSAC',
    intro:'Một cảm biến đôi khi báo sai rất xa. RANSAC thử các đường qua hai điểm rồi tìm đường được nhiều quan sát ủng hộ.',
    steps:['Lấy hai mẫu khác hoành độ để dựng một đường ứng viên.','Đếm mẫu có phần dư tuyệt đối theo trục y không quá ngưỡng δ.','Chọn nhóm đồng thuận lớn nhất. Khớp lại bằng bình phương tối thiểu trên nhóm đó.'],
    code:['a = (yⱼ−yᵢ)/(xⱼ−xᵢ), b = yᵢ−axᵢ','I = {i : |yᵢ − axᵢ − b| ≤ δ}','giữ I lớn nhất, hòa thì xét SSE','a* = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)²','b* = ȳ − a*x̄'],
    detail:'Khi khớp đường thẳng có hệ số chặn, hai điểm có hoành độ khác nhau xác định một giả thuyết. RANSAC thường lấy mẫu ngẫu nhiên. Ở đây bốn cặp đã được cố định để chạy lại đúng từng bước. Tiêu chuẩn đồng thuận dùng sai số dọc vì ta xem x là đầu vào chính xác. Khi cả hai trục có nhiễu, khoảng cách vuông góc có thể thích hợp hơn.\nBước 1. Các hoành độ là [0, 1, 2, 3, 4, 5], các tung độ là [1; 2,1; 2,9; 4,1; 5; 8]. Đường qua hai đầu là y = 1,4x + 1. Với δ = 0,25, ngay mẫu x = 1 đã lệch |2,1 − 2,4| = 0,3. Chỉ hai điểm đầu mút ủng hộ đường này.\nBước 2. Đường qua x = 0 và x = 4 là y = x + 1. Năm điểm đầu có độ lệch 0; 0,1; 0,1; 0,1; 0. Điểm x = 5 lệch 2 nên bị loại. Nếu hai đường có cùng số phiếu, chọn đường có SSE nhỏ hơn trên chính nhóm của nó. Nếu vẫn hòa, giữ đường xuất hiện trước.\nBước 3. Trên năm mẫu được chọn, x̄ = 2, ȳ = 3,02. Tổng tích chéo sau định tâm là 10 và tổng bình phương x sau định tâm cũng là 10. Đường khớp lại là y = x + 1,02. SSE trên nhóm này bằng 0,028. So với đường khớp cả sáu mẫu, đường mới bớt bị kéo lên bởi quan sát cuối.\nNếu xác suất một lần lấy được toàn mẫu tốt là p, sau N lần độc lập xác suất thành công ít nhất một lần là 1 − (1 − p)ᴺ. Với đúng 5 mẫu tốt trong 6, lấy hai mẫu khác nhau cho p = 10/15. Cần ít nhất 5 lần độc lập để xác suất vượt 99%. Bốn cặp cố định ở đây chỉ để minh họa.',
    quiz:['Với y = x + 1 và δ = 0,25, điểm (5, 8) có được tính vào nhóm đồng thuận?',['Có, vì x dương','Không, vì lệch 2','Có, vì lệch 0,2'],1,'Đường dự đoán 6 ở x = 5. Phần dư tuyệt đối bằng 2 và vượt 0,25.'],
    params:[param('delta','Ngưỡng δ',.25,.05,1,.05),param('last','y cuối',8,2,10,.25)],
    sim({delta,last}){
      const Y=[1,2.1,2.9,4.1,5,last],out=[]
      let best
      ;[[0,5],[2,5],[0,4],[1,3]].forEach(([i,j],r)=>{
        const a=(Y[j]-Y[i])/(j-i),b=Y[i]-a*i
        const residual=Y.map((v,x)=>Math.abs(v-a*x-b)),I=range(6).filter(x=>residual[x]<=delta+1e-9)
        const loss=sum(I.map(x=>sq(residual[x]))),s={a,b,Y,i,j,I,loss,r}
        out.push(frame(0,'Cặp x = '+i+' và '+j+'. a = ('+fmt(Y[j])+' − '+fmt(Y[i])+') / '+(j-i)+' = '+fmt(a)+', b = '+fmt(b)+'.',['Cặp '+(r+1)+'/4','a = '+fmt(a),'b = '+fmt(b)],s))
        out.push(frame(1,'So độ lệch '+setText(residual,2)+' với δ = '+fmt(delta)+'. Có '+I.length+' điểm đạt ngưỡng.',['Đạt '+I.length+'/6','SSE ≈ '+fmt(loss)],s))
        const better=!best||I.length>best.I.length||I.length===best.I.length&&loss<best.loss-1e-9
        if(better)best=s
        out.push(frame(2,(better?'Đổi sang':'Giữ')+' cặp '+(best.r+1)+'. Nhóm đang dẫn có '+best.I.length+' mẫu và SSE ≈ '+fmt(best.loss)+'.',['Dẫn đầu '+(best.r+1),'Đạt '+best.I.length+'/6'],best))
      })
      const I=best.I,mx=mean(I),my=mean(I.map(i=>Y[i])),num=sum(I.map(i=>(i-mx)*(Y[i]-my))),den=sum(I.map(i=>sq(i-mx))),a=num/den,b=my-a*mx
      const loss=sum(I.map(i=>sq(Y[i]-a*i-b)))
      out.push(frame(3,'Trên nhóm tốt nhất, hệ số dốc mới là '+fmt(num)+' / '+fmt(den)+' ≈ '+fmt(a)+'.',['x̄ = '+fmt(mx),'ȳ = '+fmt(my),'a* ≈ '+fmt(a)],best))
      out.push(frame(4,'b* = '+fmt(my)+' − '+fmt(a)+' × '+fmt(mx)+' ≈ '+fmt(b)+'. Đường xanh là kết quả khớp lại.',['a* ≈ '+fmt(a),'b* ≈ '+fmt(b),'SSE ≈ '+fmt(loss)],{...best,a,b,loss}))
      return out
    }
  }
  models[104]=(d,p,k,{state:s,line:j})=>{
    plate(d,'Kéo điểm cuối lên xuống. Chạm một cặp để thử lại.',-6,21,1.68,14.3)
    const X=i=>-4.56+1.83*i,Y=v=>.37+.425*v
    graph(d,X(0),X(5),Y(0),Y(10),5,10)
    for(let v=2;v<=10;v+=2)tag(d,-5.12,Y(v),-.88,v,navy,null,.395)
    // Clip candidate lines at the plot's bounds even for very steep sampled pairs.
    for(const h of [-p.delta,0,p.delta]){
      const intercept=s.b+h
      let left=0,right=5
      if(Math.abs(s.a)>1e-9){
        const roots=[-intercept/s.a,(10-intercept)/s.a]
        left=Math.max(0,Math.min(...roots));right=Math.min(5,Math.max(...roots))
      }else if(intercept<0||intercept>10)continue
      if(left<=right)d.line([X(left),Y(s.a*left+intercept),-.54],[X(right),Y(s.a*right+intercept),-.54],h?.025:.073,h?ice:j===4?teal:cream)
    }
    s.Y.forEach((v,i)=>{
      const passed=s.I.includes(i),cx=X(i)
      const g=d.group(cx,Y(v),-.28,i===5?{name:'Giá trị y cuối',id:'outlier',plane:'xy',drop:(x,y)=>d.set('last',(y-.37)/.425,true),click:()=>d.set('last',v>=10?2:v+.5,true)}:{name:'Xem đồng thuận',click:()=>d.jump(3*s.r+1)})
      d.ball(0,0,0,i===5?.258:.205,j===0?(i===s.i||i===s.j?gold:blue):passed?teal:salmon,g)
      if(i===5)d.cyl(0,0,0,.31,.069,gold,g)
      tag(d,cx,.22,-.23,i,navy,null,.404)
    })
    for(let i=0;i<4;i++){
      const g=d.group(-3.93+i*2.62,.18,2.12,{name:'Cặp '+(i+1),click:()=>d.jump(i*3)})
      d.box(0,0,0,2.05,.29,1,i===s.r?gold:metal,g)
      tag(d,0,.26,0,'Cặp '+(i+1),i===s.r?gold:navy,g)
    }
  }


  lessons[105]={
    family,alias:'support vector regression · epsilon SVR · ε-insensitive loss',
    title:'Hồi quy véc-tơ hỗ trợ SVR',
    intro:'Một độ lệch nhỏ có thể chấp nhận được. SVR đặt một dải dung sai quanh đường dự đoán và chỉ phạt phần vượt ra ngoài.',
    steps:['Dùng bốn mẫu đối xứng để xét đường ŷ = wx qua gốc.','Đặt dung sai ε. Tính phần sai số vượt dải và cộng chi phí độ dốc.','Tìm cực tiểu trên từng khoảng giữa các điểm gãy rồi chọn nghiệm tốt nhất.'],
    code:['ℓᵢ = max(0, |yᵢ − wxᵢ| − ε)','J(w) = w²/2 + C × tổng(ℓᵢ)','mốc = (yᵢ ± ε) / xᵢ','wⱼ = giới_hạn(−C × sⱼ, khoảng j)','w* = argmin J(wⱼ)'],
    detail:'SVR tuyến tính thường học cả hệ số chặn và hệ số dốc. Bốn mẫu (−2, −3), (−1, −1), (1, 1), (2, 3) đối xứng qua gốc. Với w cố định, mất mát là hàm lồi chẵn theo hệ số chặn nên chọn chặn bằng 0 là tối ưu. Mô phỏng giải đúng trường hợp một chiều này.\nBước 1. Với ε = 0,25, hai mẫu có |x| = 1 không bị phạt khi 0,75 ≤ w ≤ 1,25. Với |x| = 2, khoảng không phạt là từ 1,375 đến 1,625. Không có w nào thỏa đồng thời cả hai khoảng.\nBước 2. Giữa hai mốc, tổng mất mát là hàm tuyến tính có độ dốc s. Vì J′(w) = w + Cs, nghiệm trên từng khoảng là −Cs nếu nằm trong khoảng, hoặc đầu mút gần nhất. Trước mốc 1,25, hai mẫu |x| = 2 đóng góp s = −4. Ngay sau mốc ấy, hai mẫu |x| = 1 cộng thêm 2 nên s = −2.\nBước 3. Với C = 0,5, đạo hàm trái và phải tại 1,25 lần lượt bằng −0,75 và 0,25. Hàm lồi đạt cực tiểu tại w = 1,25. Hai điểm ngoài dải bị phạt mỗi điểm 0,25. J = 1,25²/2 + 0,5 × 0,5 = 1,03125.\nĐổi C xuống 0,125 để xem mô hình ưu tiên độ dốc nhỏ. Tăng ε làm dải rộng hơn. Các mẫu nằm hẳn bên trong dải không đóng góp vào gradient của mất mát. Mẫu trên biên cũng có thể là véc-tơ hỗ trợ. Ở nhiều chiều, có thể giải bài toán quy hoạch toàn phương hoặc dạng đối ngẫu dùng hàm nhân.',
    quiz:['Nếu |y − ŷ| = 0,5 và ε = 0,25, phần mất mát trước khi nhân C là bao nhiêu?',['0,25','0,5','0,75'],0,'Chỉ phạt phần vượt dải nên mất mát bằng 0,5 − 0,25 = 0,25.'],
    params:[param('eps','Dung sai ε',.25,0,.75,.125),param('cost','Phạt C',.5,.125,1,.125)],
    sim({eps,cost}){
      const pts=[[-2,-3],[-1,-1],[1,1],[2,3]]
      function assess(w){
        const losses=pts.map(([x,y])=>Math.max(0,Math.abs(y-w*x)-eps))
        const L=sum(losses),J=sq(w)/2+cost*L
        return {pts,w,losses,L,J}
      }
      const marks=[...new Set(pts.flatMap(([x,y])=>[(y-eps)/x,(y+eps)/x]))].sort((a,b)=>a-b)
      const base=assess(1),out=[
        frame(0,'Thử w = 1. Mẫu (2, 3) có mất mát max(0, |3 − 2| − '+fmt(eps)+') = '+fmt(base.losses[3])+'.',['ε = '+fmt(eps),'w = 1'],base),
        frame(1,'J(1) = 1/2 + '+fmt(cost)+' × '+fmt(base.L)+' ≈ '+fmt(base.J,5)+'.',['Tổng ℓ '+fmt(base.L),'J ≈ '+fmt(base.J,5)],base),
        frame(2,'Độ dốc làm một mẫu chạm biên dải là (y ± ε)/x. Các mốc phân biệt '+setText(marks,4)+'.',['Số mốc '+marks.length],base)]
      const ends=[-Infinity,...marks,Infinity],candidates=[]
      for(let i=0;i<ends.length-1;i++){
        const a=ends[i],b=ends[i+1],m=!isFinite(a)?b-1:!isFinite(b)?a+1:(a+b)/2
        const slope=sum(pts.map(([x,y])=>Math.abs(y-m*x)>eps?-x*Math.sign(y-m*x):0))
        const w=Math.max(a,Math.min(b,-cost*slope)),r=assess(w)
        candidates.push(r)
        const interval=(isFinite(a)?fmt(a,4):'−∞')+' đến '+(isFinite(b)?fmt(b,4):'+∞')
        out.push(frame(3,'Từ '+interval+', s = '+fmt(slope)+'. Giới hạn −Cs = '+fmt(-cost*slope)+' vào khoảng cho w = '+fmt(w,4)+'.',['w = '+fmt(w,4),'Tổng ℓ '+fmt(r.L,4),'J ≈ '+fmt(r.J,5)],r))
      }
      const best=candidates.reduce((u,v)=>v.J<u.J?v:u)
      out.push(frame(4,'Chọn w = '+fmt(best.w,4)+'. J = '+fmt(best.w,4)+'²/2 + '+fmt(cost)+' × '+fmt(best.L,4)+' ≈ '+fmt(best.J,5)+'.',['w* = '+fmt(best.w,4),'J ≈ '+fmt(best.J,5)],best))
      for(const f of out)f.state.lastFrame=out.length-1
      return out
    }
  }
  models[105]=(d,p,k,{state:s})=>{
    plate(d,'Kéo núm vàng để mở dải ε. Chạm mẫu để xem nghiệm.',-5,19,1.76,14.1)
    const X=x=>2.18*x,Y=y=>2.58+.484*y
    graph(d,-4.77,4.77,Y(-4.8),Y(4.8),8,8)
    d.line([-4.77,Y(0),-.85],[4.77,Y(0),-.85],.02,metal)
    for(const side of [-1,0,1])d.line([X(-2),Y(-2*s.w+side*p.eps),-.48],[X(2),Y(2*s.w+side*p.eps),-.48],side?.043:.064,side?ice:teal)
    s.pts.forEach(([x,y],i)=>{
      const g=d.group(X(x),Y(y),-.31,{name:'Chọn nghiệm',click:()=>d.jump(s.lastFrame)})
      const e=y-s.w*x,loss=s.losses[i]
      d.ball(0,0,0,.204,loss>0?salmon:gold,g)
      if(loss>0)d.line([0,0,0],[0,-Math.sign(e)*loss*.484,0],.058,salmon,g)
      tag(d,x<0?-.59:.6,.04,0,fmt(loss,4),loss?cream:mint,g,.409)
    })
    tag(d,-2.39,4.27,-.47,'w = '+fmt(s.w,4),cream)
    knob(d,-4+8*p.eps/.75,2.24,-4,4,'eps',p.eps,0,.75,.125,'ε')
  }

  lessons[106]={
    family,alias:'KNN regression · k-nearest neighbors · k-NN · local regression',
    title:'Hồi quy k láng giềng',
    intro:'Muốn dự đoán một giá trị liên tục, ta có thể lấy trung bình nhãn của những mẫu gần nhất thay vì bỏ phiếu theo lớp.',
    steps:['Tính khoảng cách từ x mới đến từng hoành độ đã biết.','Xếp tăng theo khoảng cách rồi chọn k mẫu gần nhất. Nếu hòa, ưu tiên x nhỏ.','Lấy trung bình k nhãn. Đổi k để quan sát độ nhạy của dự đoán.'],
    code:['dᵢ = |xᵢ − x*|','giữ k chỉ số có d nhỏ nhất','S ← S + yᵢ với mỗi láng giềng','ŷ = S / k'],
    detail:'Hồi quy k láng giềng gần nhất là phương pháp phi tham số. Để dự đoán tại x*, ta tìm tập Nₖ gồm k quan sát gần nhất theo khoảng cách trên đặc trưng. Trung bình của nhãn trong tập này là nghiệm tối ưu của bài toán khớp hằng số bằng bình phương tối thiểu cục bộ.\nBước 1. Với x = [0, 1, 2, 3, 4, 5], y = [2, 1, 4, 7, 6, 9] và x* = 2,2, khoảng cách là [2,2; 1,2; 0,2; 0,8; 1,8; 2,8]. Ta chỉ dùng hoành độ để đo gần xa vì nhãn mới chưa biết.\nBước 2. Chọn k = 3. Các láng giềng theo thứ tự là x = 2, 3, 1. Nhãn của chúng lần lượt là 4, 7, 1. Tử số S = 4 + 7 + 1 = 12 nên ŷ = 12/3 = 4.\nBước 3. Kéo x* sang 2,6. Ba láng giềng bây giờ là 3, 2, 4. Nhãn 6 thay thế nhãn 1 khiến dự đoán nhảy lên 17/3 ≈ 5,667. Đường dự đoán vì vậy có thể gián đoạn dù đầu vào thay đổi rất ít.\nKhi k = 1, dự đoán đi theo từng mẫu và dễ phản ứng với nhiễu. Khi k = 6, dự đoán luôn bằng 29/6 vì dùng toàn bộ tập. Chọn k bằng xác thực chéo. Nếu có nhiều đặc trưng, hãy khớp phép chuẩn hóa riêng trong từng tập huấn luyện. Biến thể trọng số nghịch đảo khoảng cách cần xử lý riêng mẫu trùng truy vấn để tránh chia cho 0.',
    quiz:['Ba láng giềng gần nhất mang nhãn 4, 7 và 1. Hồi quy k-NN đều trọng số cho gì?',['7','12','4'],2,'Tổng 12 chia cho 3 bằng 4. Mỗi mẫu được tính đúng một lần.'],
    params:[param('query','Điểm x*',2.2,0,5,.1),param('k','Số mẫu k',3,1,6)],
    sim({query,k}){
      const Y=[2,1,4,7,6,9],dist=Y.map((_,i)=>Math.abs(query-i)),near=range(6).sort((a,b)=>Math.abs(dist[a]-dist[b])<1e-9?a-b:dist[a]-dist[b]).slice(0,k)
      const total=sum(near.map(i=>Y[i])),est=total/k,state={Y,dist,near,total,est}
      const out=[
        frame(0,'Khoảng cách tới x* = '+fmt(query)+' theo thứ tự x từ 0 đến 5 là '+setText(dist)+'.',['x* = '+fmt(query),'k = '+k],state),
        frame(1,'Chọn '+k+' hoành độ gần nhất '+setText(near)+'. Khoảng cách xa nhất được chọn là '+fmt(dist[near.at(-1)])+'.',['Gần nhất '+near[0],'k = '+k],state)]
      let q=0
      near.forEach((i,j)=>{
        const old=q
        q+=Y[i]
        out.push(frame(2,'Ở x = '+i+', d = |'+i+' − '+fmt(query)+'| = '+fmt(dist[i])+'. Cộng nhãn '+Y[i]+' vào tổng, S = '+old+' + '+Y[i]+' = '+q+'.',['Mẫu '+(j+1)+'/'+k,'S = '+q],{...state,i}))
      })
      out.push(frame(3,'Dự đoán bằng trung bình '+k+' nhãn. ŷ = '+total+' / '+k+' ≈ '+fmt(est)+'.',['S = '+total,'k = '+k,'ŷ ≈ '+fmt(est)],state))
      return out
    }
  }
  models[106]=(d,p,k,{state:s,line:j})=>{
    plate(d,'Kéo con trượt vàng để đổi x*. Chạm cột để đặt x*.',-8,25,1.23,14.44)
    const X=x=>-4.61+1.844*x,Y=y=>.15+y*.39
    s.Y.forEach((v,i)=>{
      const near=k&&s.near.includes(i),c=s.i===i?gold:near?teal:blue
      const g=d.group(X(i),0,-.87,{name:'Đặt x* = '+i,click:()=>d.set('query',i,true)})
      bar(d,0,0,v*.39,.89,c,g)
      tag(d,0,Y(v)+.4,0,'y '+v,near?mint:cream,g)
      tag(d,0,.16,1.0,'x '+i,navy,g,.42)
      if(near)d.line([X(i),.35,-.37],[X(p.query),.36,2.13],.043,s.i===i?gold:mint)
    })
    if(j===3){
      d.line([-4.95,Y(s.est),.39],[4.97,Y(s.est),.39],.055,gold)
      d.ball(X(p.query),Y(s.est),.39,.167,gold)
      tag(d,p.query<2.5?4.36:-4.36,.29,2.17,'ŷ '+fmt(s.est),gold)
    }
    knob(d,X(p.query),2.28,X(0),X(5),'query',p.query,0,5,.1,'x*')
  }


  lessons[107]={
    family:classFamily,alias:'multinomial logistic regression · multiclass classification · cross entropy',
    title:'Softmax đa lớp',
    intro:'Ba lớp cùng cạnh tranh cho một mẫu. Softmax biến ba điểm số thành xác suất có tổng bằng 1 rồi dùng nhãn thật để sửa trọng số.',
    steps:['Nhân từng hàng W với đầu vào x để có điểm số z.','Trừ điểm lớn nhất rồi lấy mũ và chuẩn hóa. Tính mất mát bằng âm log xác suất lớp B.','Tính gradient theo từng hàng và cập nhật W với tốc độ 0,5.'],
    code:['z = Wx','eᵢ = exp(zᵢ − max(z))','pᵢ = eᵢ / tổng(e),  L = −ln p_B','gᵢ = (pᵢ − 𝟙[i = B]) × x','Wᵢ ← Wᵢ − 0,5 × gᵢ'],
    detail:'Hồi quy logistic đa lớp mô hình hóa xác suất của các lớp loại trừ nhau. Ví dụ bỏ hệ số chặn cho gọn. Ma trận W có ba hàng tương ứng lớp A, B, C với giá trị [1, 0], [0, 1], [−1, −1]. Nhãn đúng là B. Các giá trị trước softmax gọi là logit và chưa phải xác suất.\nBước 1. Với x = [1, 0], ta có z = [1, 0, −1]. Trừ giá trị lớn nhất 1 cho cả ba rồi lấy mũ được [1; 0,367879; 0,135335]. Cộng một hằng số vào tất cả logit không ảnh hưởng xác suất vì thừa số chung triệt tiêu khi chuẩn hóa.\nBước 2. Tổng các số mũ là 1,503215. Chia từng số cho tổng được p ≈ [0,665241; 0,244728; 0,090031]. A có xác suất lớn nhất trong khi nhãn đúng là B. Mất mát entropy chéo L = −ln(0,244728) ≈ 1,407606.\nBước 3. Vì L = ln Σexp(zᵢ) − z_B, đạo hàm theo zᵢ bằng pᵢ trừ chỉ báo lớp thật. Gradient hàng B là [−0,755272; 0]. Trừ 0,5 lần gradient cho hàng mới [0,377636; 1]. Làm tương tự với hai hàng còn lại, ba logit mới xấp xỉ [0,66738; 0,37764; −1,04502].\nThử x = [0, 0]. Cả ba xác suất bằng 1/3 và gradient theo W đều bằng 0. Nếu mô hình có thêm hệ số chặn, đạo hàm theo hệ số chặn vẫn có thể khác 0. Thước đo xác suất có thể cải thiện ngay cả khi lớp đứng đầu chưa thay đổi.',
    quiz:['Cộng 100 vào cả ba logit rồi chuẩn hóa lại. Xác suất lớp B thay đổi thế nào?',['Không đổi','Tăng lên 1','Giảm về 0'],0,'Tử và mẫu cùng nhân exp(100) nên tỉ số giữ nguyên.'],
    params:[param('x','Đầu vào x₁',1,-2,2,.25),param('z','Đầu vào x₂',0,-2,2,.25)],
    sim({x,z}){
      const X=[x,z],W=[[1,0],[0,1],[-1,-1]],names=['A','B','C']
      function pass(M){
        const logits=M.map(row=>dot(row,X)),m=Math.max(...logits),e=logits.map(v=>Math.exp(v-m))
        const D=sum(e),prob=e.map(v=>v/D),loss=-Math.log(prob[1])
        return {logits,m,e,D,prob,loss}
      }
      const a=pass(W),grad=a.prob.map((p,i)=>X.map(v=>(p-Number(i===1))*v))
      const U=W.map((row,i)=>row.map((v,j)=>v-.5*grad[i][j])),b=pass(U),state={...a,W,grad}
      const out=[
        frame(0,'W nhân '+setText(X)+' cho logit '+setText(a.logits)+'. Lớp đúng là B.',['x₁ = '+fmt(x),'x₂ = '+fmt(z)],state),
        frame(1,'Trừ max = '+fmt(a.m)+' trước khi lấy mũ. Ba số mũ ≈ '+setText(a.e)+'.',['Tổng ≈ '+fmt(a.D)],state)]
      names.forEach((n,i)=>out.push(frame(2,'p'+n+' ≈ '+fmt(a.e[i],5)+' / '+fmt(a.D,5)+' ≈ '+fmt(a.prob[i],5)+'.',['Lớp '+n,'Xác suất '+fmt(a.prob[i]*100,2)+'%'],{...state,i})))
      out.push(frame(2,'Nhãn thật B nên L = −ln('+fmt(a.prob[1],5)+') ≈ '+fmt(a.loss,5)+'.',['pB ≈ '+fmt(a.prob[1]),'L ≈ '+fmt(a.loss)],{...state,i:1}))
      names.forEach((n,i)=>out.push(frame(3,'g'+n+' ≈ ('+fmt(a.prob[i])+' − '+Number(i===1)+') × '+setText(X)+' ≈ '+setText(grad[i])+'.',['Lớp '+n,'η = 0,5'],{...state,i})))
      out.push(frame(4,'Hàng B mới ≈ '+setText(U[1])+'. Tính lại xác suất cho L mới ≈ '+fmt(b.loss)+', trước đó là '+fmt(a.loss)+'.',['pB ≈ '+fmt(b.prob[1]),'L ≈ '+fmt(b.loss)],{...b,W:U,grad,i:1}))
      return out
    }
  }
  models[107]=(d,p,k,{state:s,line:j})=>{
    plate(d,'Kéo nút x trên lưới. Chạm tháp để xem xác suất từng lớp.',-7,38,1.11,14.4)
    const pos=(x,z)=>[-3.2+x,.27,-z]
    d.box(-3.2,.071,0,4.42,.13,4.42,navy)
    for(let i=-2;i<=2;i++){
      d.line(pos(i,-2),pos(i,2),i?.019:.041,i?metal:cream)
      d.line(pos(-2,i),pos(2,i),i?.019:.041,i?metal:cream)
    }
    const g=d.group(...pos(p.x,p.z),{name:'Véc-tơ x',id:'query',drop:(x,y,z)=>d.set({x:x+3.2,z:-z},null,true),click:()=>d.set('x',p.x>=2?-2:p.x+.25,true)})
    d.ball(0,.18,0,.26,gold,g)
    tag(d,0,.82,0,'x',gold,g)
    tag(d,-3.22,.29,2.44,'x₁ →',cream)
    tag(d,-3.22,.66,-2.38,'x₂ ↑',cream)
    s.prob.forEach((p0,i)=>{
      const cx=.25+i*2.27,name='ABC'[i],height=.17+3.64*p0
      const tower=d.group(cx,0,-.15,{name:'Xác suất lớp '+name,click:()=>d.jump(i+2)})
      d.cyl(0,.15,0,.806,.27,s.i===i?gold:navy,tower)
      d.cyl(0,.26+height/2,0,.608,height,[blue,teal,violet][i],tower)
      d.cyl(0,.29+height,0,.645,.087,s.i===i?gold:cream,tower)
      tag(d,0,.72+height,0,j===0?'z '+fmt(s.logits[i]):j===1?'e '+fmt(s.e[i],2):fmt(100*p0,1)+'%',s.i===i?gold:navy,tower,.424)
      tag(d,0,.24,1.52,i===1?'B ✓':name,i===1?mint:cream,tower)
    })
  }

  lessons[108]={
    family:classFamily,alias:'Bernoulli Naive Bayes · BernoulliNB · binary text classification',
    title:'Bayes Bernoulli',
    intro:'Một từ không có mặt cũng là bằng chứng. Bayes Bernoulli dùng cả sự xuất hiện lẫn sự vắng mặt để phân loại thư.',
    steps:['Đếm số thư có mỗi từ trong từng lớp rồi làm trơn bằng α.','Với từ có mặt, dùng xác suất θ. Với từ vắng mặt, dùng 1 − θ.','Nhân các xác suất với tiên nghiệm rồi chia cho tổng hai điểm để có hậu nghiệm.'],
    code:['θⱼc = (Nⱼc + α)/(Nc + 2α)','fⱼc = θⱼc nếu có, nếu vắng lấy 1−θⱼc','s_c = P(c) × f₁c × f₂c','P(rác | x) = s_rác / tổng(s)'],
    detail:'Với mỗi từ, đặc trưng chỉ nhận 0 hoặc 1. Số lần lặp lại cùng một từ trong một thư không làm thay đổi đặc trưng. Mô hình giả định các đặc trưng độc lập khi đã biết lớp. Đây là điểm khác với Bayes đa thức, nơi số lần xuất hiện có thể ảnh hưởng đến dự đoán.\nBước 1. Tập học có 6 thư rác và 6 thư thường nên tiên nghiệm mỗi lớp bằng 1/2. Ở nhóm rác, 4 thư có từ “quà” và 1 thư có từ “họp”. Ở nhóm thường, các số đếm tương ứng là 1 và 3. Với α = 1, mẫu số là 6 + 2 = 8 vì có hai trạng thái có và vắng.\nBước 2. Thư mới có “quà” và vắng “họp”. Xác suất có “quà” ở hai lớp lần lượt là 5/8 và 2/8. Xác suất vắng “họp” là 1 − 2/8 = 6/8 và 1 − 4/8 = 4/8. Không thể bỏ thừa số của từ vắng mặt.\nBước 3. Điểm rác bằng ½ × 5/8 × 6/8 = 30/128. Điểm thường bằng ½ × 2/8 × 4/8 = 8/128. Chuẩn hóa cho xác suất rác bằng 30/38 ≈ 78,95%. Nếu thêm “họp”, hai tử số cùng mẫu 128 trở thành 10 và 8 nên xác suất rác giảm còn 10/18 ≈ 55,56%.\nVới bộ từ vựng lớn, cộng log xác suất thay vì nhân trực tiếp để tránh làm tròn tích rất nhỏ thành 0. Việc nhân các bằng chứng có tương quan cao có thể làm mô hình quá tự tin. Hãy kiểm tra độ hiệu chuẩn và chọn ngưỡng trên tập xác thực theo chi phí gắn nhầm thư thường.',
    quiz:['Nếu P(có “họp” | rác) = 2/8, từ “họp” vắng mặt đóng góp thừa số nào?',['2/8','6/8','1'],1,'Đặc trưng Bernoulli vắng mặt có xác suất bù bằng 1 − 2/8 = 6/8.'],
    params:[choice('mask','Thư mới',1,['Không từ nào','Quà','Họp','Cả hai']),param('alpha','Làm trơn α',1,0,3,.5)],
    sim({mask,alpha}){
      const counts=[[4,1],[1,3]],labels=['rác','thường'],words=['quà','họp'],has=[mask&1,(mask>>1)&1]
      const den=6+2*alpha,theta=counts.map(row=>row.map(n=>(n+alpha)/den)),terms=theta.map(row=>row.map((v,i)=>has[i]?v:1-v))
      const scores=terms.map(row=>.5*row[0]*row[1]),prob=scores[0]/sum(scores)
      const state={counts,has,theta,terms,scores,prob},out=[]
      labels.forEach((c,i)=>words.forEach((w,j)=>{
        out.push(frame(0,'Thư '+c+', từ “'+w+'”. θ = ('+counts[i][j]+' + '+fmt(alpha)+') / '+fmt(den)+' ≈ '+fmt(theta[i][j],4)+'.',['Lớp '+c,'N = 6','α = '+fmt(alpha)],{...state,i,j}))
      }))
      words.forEach((w,j)=>out.push(frame(1,'Thư mới '+(has[j]?'có':'vắng')+' “'+w+'” nên dùng '+(has[j]?'θ':'1 − θ')+'. Thừa số cho rác và thường ≈ '+setText(terms.map(row=>row[j]))+'.',['Quà '+has[0],'Họp '+has[1]],{...state,j})))
      labels.forEach((c,i)=>out.push(frame(2,'Điểm '+c+' ≈ 0,5 × '+fmt(terms[i][0],4)+' × '+fmt(terms[i][1],4)+' ≈ '+fmt(scores[i],5)+'.',['Lớp '+c,'Điểm '+fmt(scores[i],5)],{...state,i})))
      out.push(frame(3,'P(rác | x) ≈ '+fmt(scores[0],5)+' / '+fmt(sum(scores),5)+' ≈ '+fmt(prob*100,2)+'%.',['Rác '+fmt(prob*100,2)+'%','Thường '+fmt((1-prob)*100,2)+'%'],state))
      return out
    }
  }
  models[108]=(d,p,k,{state:s,line:l})=>{
    plate(d,'Kéo thẻ về phía “Có” hoặc “Vắng”. Chạm để bật tắt từ.',-6,43,.79,14.36)
    d.box(-3.25,.065,-1.3,4.43,.111,2.24,teal)
    d.box(-3.25,.065,1.3,4.43,.111,2.24,metal)
    tag(d,-3.25,.28,-2.33,'Có',mint)
    tag(d,-3.25,.28,2.32,'Vắng',cream)
    for(const j of [0,1]){
      const w=['Quà','Họp'][j],bit=1<<j
      const g=d.group(-4.26+j*2.1,.34,s.has[j]?-1.02:1.02,{name:'Từ '+w,id:'word'+j,drop:(x,y,z)=>d.set('mask',z<0?p.mask|bit:p.mask&~bit,true),click:()=>d.set('mask',p.mask^bit,true)})
      d.box(0,0,0,1.78,.34,1.17,s.j===j?gold:cream,g)
      tag(d,0,.27,0,w,s.j===j?gold:navy,g)
    }
    for(const i of [0,1]){
      const x=.71+i*3.19
      tag(d,x,2.56,-1.98,['Thư rác','Thư thường'][i],i?ice:mint)
      for(const j of [0,1]){
        const v=(l===0?s.theta:s.terms)[i][j],active=s.j===j&&(s.i===undefined||i===s.i)
        const g=d.group(x+(j-.5)*1.29,0,-.63,{name:'Xem xác suất',click:()=>d.jump(i*2+j)})
        bar(d,0,0,v*2.22,.83,active?gold:i?blue:teal,g)
        tag(d,0,v*2.22+.54,0,fmt(v,2),active?gold:navy,g,.408)
        tag(d,0,.25,1.36,['Quà','Họp'][j],cream,g,.411)
      }
      const val=l===3?fmt(100*(i?1-s.prob:s.prob),2)+'%':l===2?'s '+fmt(s.scores[i],4):'P = 0,5'
      tag(d,x,.22,2.04,val,l===3?gold:navy)
    }
  }
})();
