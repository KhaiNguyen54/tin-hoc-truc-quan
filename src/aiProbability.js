// Small, reproducible probabilistic models. All scenes are derived from trace state.
;(()=>{
const exact='Xác suất và suy luận chính xác',sample='Lấy mẫu và lọc trạng thái',decide='Ra quyết định khi có bất định'
const seq=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((v,x)=>v+x,0),sq=x=>x*x
const f=(v,n=4)=>String(+v.toFixed(n)).replace('.',',').replace('-','−')
const pct=(v,n=1)=>f(100*v,n)+'%'
const num=(name,label,value,min,max,step)=>({name,label,value,min,max,step,slider:true})
const choice=(name,label,...options)=>({name,label,options,value:0})
const frame=(line,msg,stats,state)=>({line,msg,stats:stats.filter(Boolean),state})
const trace=(state,rows)=>rows.map(([l,m,s,extra])=>frame(l,m,s,{...state,...extra}))
const lab=(id,l,model)=>{l.detail=l.detail.join('\n');lessons[id]=l;models[id]=model}
const dark='#173746',ink='#214958',sky='#5bb8eb',green='#43c9a2',violet='#bb95ef',orange='#f37d4d',gold='#ffc459',paper='#fff4de',metal='#7099a6'
const hues=[sky,violet,green,orange]
function board(d,help,tilt=41,y=.66,yaw=-6){
 d.view(yaw,tilt,y,13.58);d.base();d.hint(help)
 for(const z of [-2,-1,0,1,2])d.box(0,.02,z,10.92,.02,.025,'#5b8890')
}
function tag(d,x,y,z,s,bg=dark,g,size=.45){
 d.tag(x,y,z,String(s),size,[dark,ink].includes(bg)?paper:dark,bg,g)
}
function slider(d,p,key,title,min,max,z=2.26,x1=-4.6,x2=4.6,inc=(max-min)/4){
 const x=x1+(x2-x1)*(p[key]-min)/(max-min),mid=(x1+x2)/2
 d.box(mid,.16,z,x2-x1+.74,.3,.64,dark)
 for(let i=0;i<=10;i++)d.box(x1+i*(x2-x1)/10,.32,z,.04,.038,.43,metal)
 const g=d.group(x,.48,z,{id:key,name:title,drop:X=>d.set(key,min+(X-x1)*(max-min)/(x2-x1),true),click:()=>d.set(key,p[key]>=max?min:p[key]+inc,true)})
 d.cyl(0,.02,0,.328,.425,gold,g);d.cyl(0,.235,0,.21,.04,orange,g)
 tag(d,0,.045,.63,title+' '+f(p[key],3),paper,g,.422)
}
function block(d,x,z,w,depth,h,color,s,opts={},hot=false){
 const g=d.group(x,0,z,opts)
 d.box(0,.124,0,w,.246,depth,dark,g)
 d.box(0,.24+h/2,0,w-.11,h,depth-.12,color,g)
 if(hot)d.box(0,h+.26,0,w-.2,.055,depth-.28,gold,g)
 if(s!==null)tag(d,0,.53+h,0,s,hot?gold:paper,g,.425)
 return g
}
function node(d,x,z,title,value,c,opts={},hot=false,r=.9){
 const g=d.group(x,0,z,opts)
 d.cyl(0,.162,0,r,.32,dark,g)
 d.cyl(0,.4,0,r*.9,.27,hot?gold:c,g)
 d.cyl(0,.572,0,r*.77,.125,ink,g)
 tag(d,0,1.11,-.24,title,hot?gold:dark,g,.46)
 tag(d,0,.64,.42,value,paper,g,.448)
 return g
}
function arrow(d,a,b,c=metal,r=.068){
 const [x,y,z]=b,t=Math.atan2(z-a[2],x-a[0])
 d.line(a,b,r,c)
 for(const s of [-1,1])d.line(b,[x-.36*Math.cos(t+s*.54),y,z-.36*Math.sin(t+s*.54)],r,c)
}
function token(d,x,z,c=gold){
 const g=d.group(x,.87,z,{id:'message'})
 d.ball(0,0,0,.185,c,g)
}
function meter(d,x,z,w,prob,title){
 const g=d.group(x,0,z)
 d.box(0,.17,0,w,.31,.76,dark,g)
 if(prob>.00001)d.box(-(1-prob)*(w-.15)/2,.42,0,(w-.15)*prob,.22,.59,green,g)
 if(prob<.99999)d.box(prob*(w-.15)/2,.42,0,(w-.15)*(1-prob),.22,.59,metal,g)
 tag(d,0,.78,0,title+' '+pct(prob),paper,g)
}
function cloud(d,x,z,rain){
 const g=d.group(x,0,z)
 for(const [a,h,s] of [[-.56,1.88,.39],[0,2.03,.57],[.52,1.87,.44]])d.ball(a,h,0,s,rain?sky:paper,g)
 d.box(0,1.72,0,1.51,.33,.6,rain?sky:paper,g)
 if(rain)for(const i of [-.57,0,.57])d.line([i,1.38,0],[i-.12,1.07,0],.053,sky,g)
 else d.ball(.63,2.25,-.22,.47,gold,g)
}
const bern=(v,p)=>v?p:1-p
const wet=[.05,.8,.9,.98],bits=['00','01','10','11']
const causes=seq(4).map(i=>[i>>1,i&1])
const lawn=(p,s,likelihood=wet)=>{
 const weights=causes.map(([r,w],i)=>bern(r,p)*bern(w,s)*likelihood[i]),evidence=sum(weights)
 return {weights,evidence,posterior:(weights[2]+weights[3])/evidence}
}
const prior=num('p','P(mưa)',.2,.1,.8,.05)
const sprinkler=num('s','P(tưới)',.3,.1,.9,.05)
const cpt='R là mưa, S là bật vòi tưới và W là sân ướt. Mỗi biến nhận 1 khi có và 0 khi không. Theo thứ tự RS = 00, 01, 10, 11, bảng P(W = 1 | R,S) lần lượt là 0,05, 0,8, 0,9 và 0,98.'
const networks='Đọc thêm Russell và Norvig, Artificial Intelligence: A Modern Approach, ấn bản 4, chương 13 về suy luận xác suất.'
const sampling='Đọc thêm Koller và Friedman, Probabilistic Graphical Models: Principles and Techniques, MIT Press 2009.'

lab(205,{
 formula:'P(mưa ∣ +) = pa / [pa + (1−p)b]\na = P(+ ∣ mưa)     b = P(+ ∣ khô)',
 family:exact,title:'Cập nhật xác suất Bayes',alias:'Bayesian update · posterior · base rate',
 intro:'Dự báo cho biết trời sắp mưa. Để tính khả năng trời thực sự mưa, cần xét cả tỷ lệ cảnh báo nhầm và tần suất mưa ban đầu.',
 steps:['Đặt xác suất mưa trước khi xem dự báo là p.','Tính xác suất đồng thời báo mưa với trời mưa, rồi với trời khô.','Chia phần báo đúng cho tổng xác suất báo mưa.'],
 code:['a = P(+) khi mưa = 0,8','b = P(+) khi khô','u = p × a, v = (1 − p) × b','P(+) = u + v','P(mưa | +) = u / (u + v)'],
 detail:[
 'Định lý Bayes đảo chiều điều kiện nhờ xác suất đồng thời. Gọi R là sự kiện mưa và + là dự báo mưa. P(+|R) mô tả khả năng phát hiện mưa. P(R|+) trả lời câu hỏi của người nhận dự báo. Hai đại lượng chỉ tình cờ bằng nhau trong một số cấu hình.',
 'Vì mưa và khô loại trừ nhau và bao trùm mọi khả năng, P(+) = P(+|R)P(R) + P(+|khô)P(khô). Nếu xác suất bằng chứng bằng 0, phép chia cho bằng chứng không xác định. Các thanh trượt tránh trường hợp này.',
 'Ví dụ trong 1.000 ngày, tỷ lệ mưa là 20%. Dự báo phát hiện 80% ngày mưa và cảnh báo nhầm 10% ngày khô.',
 'Bước 1. Có 200 ngày mưa và 800 ngày khô theo tần suất kỳ vọng. Dự báo đúng mưa trong 200 × 0,8 = 160 ngày.',
 'Bước 2. Số cảnh báo nhầm là 800 × 0,1 = 80. Tổng số ngày nhận cảnh báo là 160 + 80 = 240, tương ứng P(+) = 0,24.',
 'Bước 3. Trong các ngày được báo mưa, tỷ lệ mưa thật là 160/240 = 2/3 ≈ 66,67%. Đây là xác suất hậu nghiệm.',
 'Thử cố định chất lượng dự báo và giảm p. Dù xác suất báo nhầm trên từng ngày khô giữ nguyên, số ngày khô chiếm tỷ trọng lớn hơn làm tỷ lệ cảnh báo nhầm trong nhóm nhận cảnh báo tăng.',
 'Đọc thêm Russell và Norvig, Artificial Intelligence: A Modern Approach, ấn bản 4, chương 12.'
 ],
 quiz:['Trong 240 cảnh báo có 160 lần mưa thật. Xác suất mưa khi đã nhận cảnh báo?',['80%','66,67%','20%'],1,'Không gian tham chiếu gồm 240 ngày nhận cảnh báo. Có 160 ngày thỏa đồng thời hai điều kiện.'],
 params:[prior,num('fp','Báo nhầm',.1,.05,.5,.05)],
 sim({p,fp}){
  const u=.8*p,v=(1-p)*fp,evidence=u+v,posterior=u/evidence
  return trace({u,v,evidence,posterior},[
   [0,'Theo tỷ lệ kỳ vọng, 1.000 ngày có '+f(1000*p)+' ngày mưa và '+f(1000*(1-p))+' ngày khô.',['P(mưa) '+pct(p),'P(khô) '+pct(1-p)]],
   [1,'Khi trời khô, dự báo vẫn báo mưa với xác suất '+pct(fp)+'.',['Báo đúng 80%','Báo nhầm '+pct(fp)]],
   [2,'u = '+f(p)+' × 0,8 = '+f(u)+'. v = '+f(1-p)+' × '+f(fp)+' = '+f(v)+'.',['Đúng '+f(1000*u),'Nhầm '+f(1000*v)]],
   [3,'P(+) = '+f(u)+' + '+f(v)+' = '+f(evidence)+'.',['Cảnh báo '+f(1000*evidence)+'/1000']],
   [4,'P(mưa | +) = '+f(u)+' / '+f(evidence)+' ≈ '+pct(posterior,2)+'.',['Tiên nghiệm '+pct(p),'Hậu nghiệm '+pct(posterior,2)]]
  ])
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo p để đổi tỷ lệ mưa. Nhấn cột khô để đổi báo nhầm.',37,.76)
 for(const j of [0,1]){
  const x=j?1.02:-4.36,z=-1.26
  cloud(d,x,z,!j)
  tag(d,x,.43,z+.64,j?'Khô':'Mưa',paper)
  const q=j?1-p.p:p.p,b=j?s.v:s.u
  block(d,x+1.95,z,1.48,1.49,.1+q*2.33,j?metal:sky,f(1000*q),j?{name:'Đổi báo nhầm',click:()=>d.set('fp',p.fp>=.5?.05:p.fp+.05,true)}:{name:'Xem ban đầu',click:()=>d.jump(0)},k===0)
  block(d,x+3.56,z,1.47,1.49,.1+b*2.33,j?orange:green,f(1000*b),{name:'Xem cảnh báo',click:()=>d.jump(2)},k===2)
  tag(d,x+1.95,.23,.09,'Ngày');tag(d,x+3.56,.23,.09,j?'Nhầm':'Đúng')
 }
 meter(d,0,1.12,8.5,k===4?s.posterior:p.p,k===4?'Sau dự báo':'Trước dự báo')
 slider(d,p,'p','p',.1,.8)
})

lab(206,{
 formula:'uᵣₛ = P(r)P(s)P(W=1 ∣ r,s)\nP(R=1 ∣ W=1) = (u₁₀ + u₁₁) / Σᵣₛ uᵣₛ',
 family:exact,title:'Liệt kê trong mạng Bayes',alias:'Bayesian network · inference by enumeration',
 intro:'Sân ướt có thể do mưa, do tưới hoặc cả hai. Liệt kê bốn tình huống để tính xác suất trời đã mưa khi thấy sân ướt.',
 steps:['Hai biến gốc mưa R và tưới S độc lập trước quan sát.','Nhân xác suất hai gốc với khả năng sân ướt W trong từng cấu hình.','Cộng hai hàng R = 1, rồi chia cho tổng bốn hàng.'],
 code:['P(r,s,w) = P(r)P(s)P(w|r,s)','uᵣₛ = P(r)P(s)P(W=1|r,s)','Z = Σᵣ Σₛ uᵣₛ','P(R=1|W=1) = (u₁₀+u₁₁)/Z'],
 detail:[
 cpt,
 'Mạng có cấu trúc R → W ← S. Nếu không quan sát S, ta phải cộng trên cả hai giá trị của S. Gán S = 0 sẽ trả lời một truy vấn khác. Liệt kê là suy luận chính xác, nhưng với n biến nhị phân chưa biết, số cấu hình có thể lên đến 2ⁿ.',
 'Ví dụ đặt P(R) = 0,2, P(S) = 0,3 và quan sát W = 1.',
 'Bước 1. Khi trời khô, hai khối xác suất là u₀₀ = 0,8 × 0,7 × 0,05 = 0,028 và u₀₁ = 0,8 × 0,3 × 0,8 = 0,192.',
 'Bước 2. Khi mưa, u₁₀ = 0,2 × 0,7 × 0,9 = 0,126 và u₁₁ = 0,2 × 0,3 × 0,98 = 0,0588. Tổng khi có mưa và sân ướt là 0,1848.',
 'Bước 3. P(W) = 0,028 + 0,192 + 0,126 + 0,0588 = 0,4048. P(R|W) = 0,1848 / 0,4048 ≈ 0,45652.',
 'Giữ tần suất mưa và tăng tần suất tưới. Hãy giải thích vì sao quan sát sân ướt cung cấp ít bằng chứng hơn cho giả thuyết mưa.',
 networks
 ],
 quiz:['Nếu chưa biết vòi tưới có bật không, làm gì với biến S?',['Đặt S = 0','Chọn S dễ xảy ra hơn','Cộng trên cả hai giá trị'],2,'Lấy tổng xác suất đồng thời trên S = 0 và S = 1 để thu được xác suất biên.'],
 params:[prior,sprinkler],
 sim({p,s}){
  const state=lawn(p,s),{weights:w,evidence:z,posterior:q}=state
  const rows=[[0,'Bốn cột là RS = 00, 01, 10, 11. Chiều cao tỷ lệ với xác suất đồng thời và W = 1.',['P(R) '+f(p),'P(S) '+f(s)]]]
  causes.forEach(([r,t],i)=>rows.push([1,'RS = '+bits[i]+'. '+f(bern(r,p))+' × '+f(bern(t,s))+' × '+f(wet[i])+' = '+f(w[i],6)+'.',['RS '+bits[i],'Khối '+f(w[i],6)],{focus:i}]))
  rows.push([2,'P(W) = '+w.map(v=>f(v,6)).join(' + ')+' = '+f(z,6)+'.',['P(W) '+f(z,6)]],[3,'P(R|W) = '+f(w[2]+w[3],6)+' / '+f(z,6)+' ≈ '+pct(q,2)+'.',['P(R,W) '+f(w[2]+w[3],5),'P(R|W) '+pct(q,2)]])
  return trace(state,rows)
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo p đổi xác suất mưa. Nhấn cột để xét từng cấu hình.',37,.78)
 node(d,-4.47,-1.66,'Mưa R',pct(p.p),sky,{click:()=>d.jump(0)},false,.76)
 node(d,-4.47,.56,'Tưới S',pct(p.s),green,{name:'Đổi xác suất tưới',click:()=>d.set('s',p.s>=.9?.1:p.s+.1,true)},false,.76)
 for(const z of [-1.66,.56])arrow(d,[-3.72,.48,z],[-3.07,.48,-.55],gold)
 node(d,-2.2,-.55,'Ướt W',pct(s.evidence),violet,{click:()=>d.jump(5)},k===5,.75)
 const mx=Math.max(...s.weights)
 s.weights.forEach((v,i)=>{
  const x=-.52+1.63*i
  block(d,x,-.68,1.48,1.72,.12+2.21*v/mx,i<2?metal:green,f(v,4),{name:'RS '+bits[i],click:()=>d.jump(i+1)},s.focus===i)
  tag(d,x,.43,.72,'RS '+bits[i],k===6&&i>=2?gold:dark)
 })
 slider(d,p,'p','p',.1,.8)
})

lab(207,{
 formula:'uᵣₛ = P(r)P(s)P(e ∣ r,s)\nP(R=1 ∣ e,S=1) = u₁₁ / (u₀₁ + u₁₁)',
 family:exact,title:'D-separation và nút hội tụ',alias:'D-separation · Collider · Explaining away',
 intro:'Trước khi nhìn sân, biết vòi tưới bật không làm thay đổi xác suất mưa. Sau khi thấy sân ướt, mối liên hệ có thể xuất hiện.',
 steps:['Xét đường R → W ← S có hai mũi tên hội tụ tại W.','Quan sát W hoặc hậu duệ của W có thể mở đường này.','Đối chiếu xác suất mưa trước và sau khi biết thêm S = 1.'],
 code:['ℓᵣₛ = P(bằng chứng | r,s)','uᵣₛ = P(r)P(s)ℓᵣₛ','q = (u₁₀ + u₁₁) / Σu','q′ = u₁₁ / (u₀₁ + u₁₁)','Δ = q′ − q'],
 detail:[
 cpt,
 'Đường nối R với S đi qua W là một đường hội tụ. Khi không quan sát W hoặc hậu duệ của nó, đường bị chặn. Quan sát W hay tín hiệu từ cảm biến D ở sau W có thể làm đường hoạt động. D-separation bảo đảm độc lập có điều kiện khi tất cả đường đều bị chặn. Đường mở cho phép phụ thuộc nhưng chưa khẳng định độ lớn hay dấu.',
 'Ở chế độ cảm biến, P(D = 1|W = 1) = 0,9 và P(D = 1|W = 0) = 0,1. Lấy tổng trên W cho ℓ = 0,1 + 0,8P(W = 1|R,S). Quan sát D khác với ép buộc W nhận một giá trị bằng can thiệp.',
 'Ví dụ P(R) = 0,2 và P(S) = 0,3. Dùng bằng chứng trực tiếp là sân ướt.',
 'Bước 1. Trước khi quan sát, P(R|S) = P(R) = 0,2 do hai biến gốc độc lập. Chỉ biết W = 1 làm xác suất mưa tăng lên 0,1848 / 0,4048 ≈ 0,45652.',
 'Bước 2. Biết thêm S = 1, chỉ còn hai khối 0,192 và 0,0588. Hậu nghiệm mưa bằng 0,0588 / (0,192 + 0,0588) ≈ 0,23445.',
 'Bước 3. Độ thay đổi bằng 0,23445 − 0,45652 ≈ −0,22207, giảm 22,21 điểm phần trăm. Vòi tưới cung cấp một cách giải thích khác cho sân ướt.',
 networks
 ],
 quiz:['Ở đường R → W ← S → T, quan sát riêng W ảnh hưởng ra sao tới đường R–S?',['Mở đường','Chặn đường','Xóa cạnh S–T'],0,'W là nút hội tụ. Quan sát W mở đường qua nút này.'],
 params:[choice('e','Bằng chứng','Sân ướt','Chưa có','Cảm biến','Sân khô'),prior],
 sim({p,e}){
  const ell=wet.map(a=>[a,1,.1+.8*a,1-a][e])
  const {weights:w,evidence:z,posterior:q}=lawn(p,.3,ell),q2=w[3]/(w[1]+w[3]),delta=q2-q
  return trace({ell,weights:w,q,q2,delta},[
   [0,['Quan sát W = 1, giữ nguyên bảng khả năng ướt.','Không có bằng chứng. Đường hội tụ bị chặn, mọi ℓ đều bằng 1.','Quan sát D = 1. ℓ₀₀ = 0,1 + 0,8 × 0,05 = 0,14.','Quan sát W = 0. ℓ₀₀ = 1 − 0,05 = 0,95.'][e],['Đường '+(e===1?'chặn':'mở')]],
   [1,'Hai khối khi S = 1 là '+f(w[1],6)+' và '+f(w[3],6)+'.',['u₀₁ '+f(w[1],5),'u₁₁ '+f(w[3],5)]],
   [2,'Chưa biết S. P(mưa | bằng chứng) = '+f(w[2]+w[3],6)+' / '+f(z,6)+' ≈ '+pct(q,2)+'.',['q '+pct(q,2)]],
   [3,'Biết S = 1. Xác suất mưa là '+f(w[3],6)+' / '+f(w[1]+w[3],6)+' ≈ '+pct(q2,2)+'.',['q′ '+pct(q2,2)]],
   [4,'Chênh lệch '+f(100*delta,2)+' điểm phần trăm. '+(e===1?'R và S độc lập.':'Đường qua W đang mở.'),['q '+pct(q,2),'q′ '+pct(q2,2)]]
  ])
 }
},(d,p,k,{state:s})=>{
 board(d,'Chạm nút W để đổi bằng chứng. Kéo p để đổi tiên nghiệm.',42,.68)
 const toggle={name:'Đổi bằng chứng',click:()=>d.set('e',(p.e+1)%4,true)}
 node(d,-4.42,-1.62,'R',pct(p.p),sky,toggle)
 node(d,-4.42,.72,'S',k>=3?'Bật':'?',green,toggle,k>=3)
 for(const z of [-1.62,.72])arrow(d,[-3.49,.53,z],[-2.31,.53,-.42],p.e===1?metal:gold)
 node(d,-1.33,-.42,'W',['Ướt','?','?','Khô'][p.e],violet,toggle,p.e===0||p.e===3)
 arrow(d,[-.37,.43,-.42],[.5,.43,-.42],p.e===2?gold:metal)
 node(d,1.4,-.42,'D',p.e===2?'Báo':'?',orange,toggle,p.e===2,.77)
 ;[s.q,s.q2].forEach((v,i)=>{
  const x=3.31+1.46*i
  block(d,x,-.55,1.3,1.34,.12+v*2.28,i?green:sky,pct(v),{click:()=>d.jump(i+2)},k===i+2)
  tag(d,x,.36,.79,i?'S = 1':'S ?')
 })
 slider(d,p,'p','p',.1,.8)
})

const rainy=[.1,.8],water=[.5,.1]
const cloudPrior=num('cloud','P(mây)',.4,.1,.9,.05)
lab(208,{
 formula:'u(r) = Σ꜀ Σₛ P(c)P(r ∣ c)P(s ∣ c)P(W=1 ∣ r,s)\nP(R=1 ∣ W=1) = u(1) / [u(0) + u(1)]',
 family:exact,title:'Khử biến trong mạng Bayes',alias:'Variable elimination · factor multiplication · sum-out',
 intro:'Khi mây ảnh hưởng cả mưa và tưới, hai biến này không còn độc lập. Thử hai thứ tự khử để tính cùng một hậu nghiệm.',
 steps:['Cố định W = 1 và lập các bảng nhân tử cho mây C, mưa R và tưới S.','Chỉ nhân những bảng có chứa biến cần khử rồi cộng trên biến đó.','Khử biến ẩn còn lại và chuẩn hóa hai giá trị của R.'],
 code:['F = P(C) P(R|C) P(S|C) P(W=1|R,S)','g = tổng tích theo biến ẩn thứ nhất','u(r) = tổng tích theo biến ẩn còn lại','Z = u(0) + u(1)','P(R=1|W=1) = u(1) / Z'],
 detail:[
 cpt,
 'Bổ sung C = có mây. Khi C = 0, xác suất mưa là 0,1 và xác suất tưới là 0,5. Khi C = 1, hai xác suất đó là 0,8 và 0,1. Mưa và tưới độc lập khi biết C. Với bằng chứng W, cần cộng trên C và S.',
 'Khử C trước cho g(r,s) = Σ꜀P(c)P(r|c)P(s|c). Khử S trước cho g(r,c) = ΣₛP(s|c)P(W|r,s). Tổng cuối cùng không đổi do tính phân phối. Hai thứ tự đều tạo bảng bốn ô ở đây. Trong mạng lớn, số biến trong bảng trung gian lớn nhất quyết định chi phí theo cấp số nhân.',
 'Ví dụ P(C) = 0,4 và khử C trước.',
 'Bước 1. g(0,0) = 0,6 × 0,9 × 0,5 + 0,4 × 0,2 × 0,9 = 0,342. Tính tương tự được g(0,1) = 0,278, g(1,0) = 0,318 và g(1,1) = 0,062.',
 'Bước 2. u(0) = 0,342 × 0,05 + 0,278 × 0,8 = 0,2395. u(1) = 0,318 × 0,9 + 0,062 × 0,98 = 0,34696.',
 'Bước 3. Z = 0,2395 + 0,34696 = 0,58646. Hậu nghiệm mưa bằng 0,34696 / 0,58646 ≈ 0,59162. Hãy đổi thứ tự khử và so sánh bốn ô trung gian.',
 networks
 ],
 quiz:['Sau khi khử C trước, bảng g(r,s) chứa bao nhiêu ô?',['2','4','8'],1,'Mỗi biến còn lại có hai trạng thái, nên có 2 × 2 = 4 cấu hình.'],
 params:[cloudPrior,choice('order','Khử trước','Mây C','Tưới S')],
 sim({cloud:p,order}){
  const pieces=causes.map(([r,j])=>[0,1].map(t=>order?bern(t,water[j])*wet[2*r+t]:bern(t,p)*bern(r,rainy[t])*bern(j,water[t])))
  const g=pieces.map(sum),prod=g.map((v,i)=>v*(order?bern(i%2,p)*bern(i>>1,rainy[i%2]):wet[i]))
  const u=[prod[0]+prod[1],prod[2]+prod[3]],z=sum(u),posterior=u[1]/z
  const rows=[[0,'Cố định W = 1. Khử '+(order?'S để lập g(R,C).':'C để lập g(R,S).'),['Thứ tự '+(order?'S → C':'C → S')]]]
  g.forEach((v,i)=>rows.push([1,'g('+bits[i]+') = '+pieces[i].map(x=>f(x,6)).join(' + ')+' = '+f(v,6)+'.',['Ô '+bits[i],'g '+f(v,6)],{focus:i}]))
  u.forEach((v,i)=>rows.push([2,'u('+i+') = '+f(prod[2*i],7)+' + '+f(prod[2*i+1],7)+' = '+f(v,7)+'.',['R = '+i,'u '+f(v,6)],{row:i}]))
  rows.push([3,'Hằng số chuẩn hóa Z = '+f(u[0],6)+' + '+f(u[1],6)+' = '+f(z,6)+'.',['Z '+f(z,6)]],[4,'Xác suất mưa = '+f(u[1],6)+' / '+f(z,6)+' ≈ '+pct(posterior,2)+'.',['P(R|W) '+pct(posterior,2)]])
  return trace({g,prod,u,z,posterior},rows)
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo P(C). Chạm một ô giữa để xem cách cộng nhân tử.',49,.7)
 tag(d,-3.42,.48,-2.38,p.order?'g(R,C)':'g(R,S)',paper)
 tag(d,.36,.48,-2.38,'Tích',paper)
 tag(d,4.27,.48,-2.38,'Tổng u',paper)
 for(const [col,arr] of [s.g,s.prod].entries())arr.forEach((v,i)=>{
  const z=(i>>1)*1.72-1.12,x=-4.35+(i%2)*1.77+3.77*col
  block(d,x,z,1.68,1.43,.2+.83*v,hues[i],f(v,3),{name:'Ô '+bits[i],click:()=>d.jump(i+1)},i===s.focus||s.row===(i>>1))
  tag(d,x,.34,z+.68,bits[i],dark,undefined,.39)
 })
 s.u.forEach((v,i)=>{
  const z=i*1.72-1.12
  arrow(d,[2.1,.42,z],[3.03,.42,z],s.row===i?gold:metal)
  block(d,4.27,z,2.23,1.34,.22+v,i?green:sky,f(v,5),{name:'Khử lần hai',click:()=>d.jump(5+i)},s.row===i)
  tag(d,4.27,.32,z+.65,'R = '+i)
 })
 slider(d,p,'cloud','P(C)',.1,.9,2.48)
})

lab(209,{
 formula:'m(r) = P(W ∣ r)P(V ∣ r)     m(c) = Σᵣ P(r ∣ c)m(r)\nb(c) ∝ P(c)m(c)     b(r) ∝ m(r) Σ꜀ P(c)P(r ∣ c)',
 family:exact,title:'Lan truyền niềm tin trên cây',alias:'Belief propagation · sum-product · message passing',
 intro:'Trên cây, mỗi nhánh chỉ cần gửi một bảng nhỏ tới nút kế bên. Hai cảm biến cùng cung cấp bằng chứng cho khả năng có mưa.',
 steps:['Mây C ảnh hưởng mưa R. Mưa tác động lên hai cảm biến W và V.','Nhân thông điệp từ hai lá tại R rồi cộng trên R để gửi lên C.','Kết hợp với tiên nghiệm và chuẩn hóa ở từng nút.'],
 code:['m(R) = P(W|R) P(V|R)','m(C) = Σᵣ P(r|C) m(r)','b(C) ∝ P(C) m(C)','π(R) = Σ꜀ P(c) P(R|c)','b(R) ∝ π(R) m(R)'],
 detail:[
 'Đồ thị C → R, R → W, R → V là một cây. W báo mặt đường ướt và V báo tầm nhìn kém. Giả sử hai cảm biến độc lập có điều kiện khi biết R. Xác suất báo W lần lượt là 0,2 và 0,9 cho trời khô và mưa. Với V, hai giá trị tương ứng là 0,1 và 0,7.',
 'Trên cây, thuật toán tổng–tích truyền mỗi thông điệp theo hướng tới nút đích mà không gửi ngược chính thông tin vừa nhận. Có thể nhân một thông điệp với hằng số dương chung rồi chuẩn hóa ở cuối. Trên đồ thị có chu trình, lặp lại cùng quy tắc không bảo đảm hội tụ hoặc chính xác.',
 'Ví dụ P(C) = 0,4, P(R|C = 0) = 0,1 và P(R|C = 1) = 0,8. Cả hai cảm biến cùng báo.',
 'Bước 1. Hai thông điệp tại R nhân theo từng trạng thái. m(0) = 0,2 × 0,1 = 0,02 và m(1) = 0,9 × 0,7 = 0,63.',
 'Bước 2. Gửi ngược về C. m(C = 0) = 0,9 × 0,02 + 0,1 × 0,63 = 0,081. m(C = 1) = 0,2 × 0,02 + 0,8 × 0,63 = 0,508. Xác suất bằng chứng là 0,6 × 0,081 + 0,4 × 0,508 = 0,2518.',
 'Bước 3. Thông điệp từ C tới R cho π(R = 1) = 0,6 × 0,1 + 0,4 × 0,8 = 0,38. Hậu nghiệm mưa bằng 0,38 × 0,63 / 0,2518 ≈ 0,95075.',
 'Đọc thêm Pearl, Probabilistic Reasoning in Intelligent Systems, 1988.'
 ],
 quiz:['Nếu V không được quan sát, thông điệp từ lá V về R là gì?',['[0, 0]','[0,1 và 0,7]','[1, 1]'],2,'Cộng cả hai trạng thái của V tại mỗi giá trị R cho tổng xác suất bằng 1.'],
 params:[cloudPrior,choice('obs','Cảm biến V','Báo','Không báo','Chưa biết')],
 sim({cloud:p,obs}){
  const v=[[.1,.7],[.9,.3],[1,1]][obs],m=[.2*v[0],.9*v[1]],up=rainy.map(r=>(1-r)*m[0]+r*m[1])
  const z=(1-p)*up[0]+p*up[1],bc=p*up[1]/z,priorR=.1*(1-p)+.8*p,posterior=priorR*m[1]/z
  return trace({v,m,up,z,bc,priorR,posterior},[
   [0,'W gửi [0,2 | 0,9]. V gửi ['+v.map(x=>f(x)).join(' | ')+']. Mỗi cặp theo thứ tự khô rồi mưa.',['P(C) '+pct(p)]],
   [0,'Tích hai thông điệp là ['+m.map(x=>f(x)).join(' | ')+'].',['Khô '+f(m[0]),'Mưa '+f(m[1])]],
   [1,'Khi C = 0, thông điệp bằng 0,9 × '+f(m[0])+' + 0,1 × '+f(m[1])+' = '+f(up[0])+'.',['mC₀ '+f(up[0])]],
   [1,'Khi C = 1, thông điệp bằng 0,2 × '+f(m[0])+' + 0,8 × '+f(m[1])+' = '+f(up[1])+'.',['mC₁ '+f(up[1])]],
   [2,'Z = '+f(1-p)+' × '+f(up[0])+' + '+f(p)+' × '+f(up[1])+' = '+f(z,6)+'.',['P(C|bằng chứng) '+pct(bc)]],
   [3,'Trước bằng chứng, π(R) = '+f(1-p)+' × 0,1 + '+f(p)+' × 0,8 = '+f(priorR)+'.',['π(R) '+pct(priorR)]],
   [4,'Hậu nghiệm mưa = '+f(priorR)+' × '+f(m[1])+' / '+f(z,6)+' ≈ '+pct(posterior,2)+'.',['Mưa '+pct(posterior),'Mây '+pct(bc)]]
  ])
 }
},(d,p,k,{state:s})=>{
 board(d,'Chạm V để đổi quan sát. Kéo núm để đổi xác suất mây.',44,.64)
 node(d,-4.16,-.51,'Mây C',pct(k>=4?s.bc:p.cloud),sky,{click:()=>d.jump(4)},k===4)
 node(d,0,-.51,'Mưa R',pct(k>=6?s.posterior:s.priorR),violet,{click:()=>d.jump(6)},k===1||k===6)
 node(d,4.06,-1.81,'W','Báo',green,{click:()=>d.jump(1)},k===0,.76)
 node(d,4.06,.7,'V',['Báo','Tắt','?'][p.obs],orange,{name:'Đổi V',click:()=>d.set('obs',(p.obs+1)%3,true)},k===0,.76)
 for(const z of [-1.81,.7])arrow(d,[3.18,.53,z],[.98,.53,-.51],k<=1?gold:metal)
 const route=[[-1.02,.42,-.51],[-3.19,.42,-.51]]
 arrow(d,...(k>=5?route.reverse():route),gold)
 tag(d,-1.98,.58,-1.33,k>=5?'π(R)':'m(C)',paper)
 token(d,[3.04,1.29,-1.8,-2.62,-3.26,-2.11,-.89][k],-.51)
 slider(d,p,'cloud','P(C)',.1,.9)
})

// Same uniforms for the first two estimators, so their sample paths can be compared.
const tape=[[.1,.6,.3],[.7,.1,.5],[.4,.7,.4],[.8,.8,.94],[.16,.25,.16],[.43,.5,.3],[.24,.09,.5],[.88,.43,.88],[.08,.4,.99],[.69,.1,.65],[.22,.17,.91],[.6,.1,.27]]
const smParams=[prior,num('n','Số mẫu',8,4,12,1)]
function sampleSim({p,n},weighted){
 const out=[],draws=[],exact=lawn(p,.3).posterior
 let den=0,num=0,w2=0
 function add(line,msg){
  const estimate=den?num/den:null,ess=w2?den**2/w2:0
  out.push(frame(line,msg,['Mẫu '+draws.length+'/'+n,(weighted?'Σw ':'Giữ ')+f(den),den?'Ước lượng '+pct(estimate):''],{draws:[...draws],den,num,ess,estimate,exact}))
 }
 add(0,'Cùng một dãy số giả ngẫu nhiên cố định để so sánh hai phương pháp. Mục tiêu chính xác là '+pct(exact,2)+'.')
 tape.slice(0,n).forEach(([u,v,t],j)=>{
  const r=+(u<p),s=+(v<.3),likelihood=wet[2*r+s],w=weighted?likelihood:+(t<likelihood)
  draws.push({r,s,likelihood,w,u,v,t});den+=w;num+=w*r;w2+=w*w
  add(weighted?1:w?2:1,'Mẫu '+(j+1)+' có RS = '+r+s+'. '+(weighted?'Trọng số '+f(w)+'. Tử số '+f(num)+', mẫu số '+f(den)+'.':'u = '+f(t)+(w?' < ':' ≥ ')+f(likelihood)+(w?' nên giữ.':' nên loại.')))
 })
 add(3,'Ước lượng = '+f(num)+' / '+f(den)+' ≈ '+pct(num/den,2)+'. '+(weighted?'Cỡ mẫu hiệu dụng ≈ '+f(den**2/w2,2)+'.':'Tỷ lệ giữ '+pct(den/n)+'.'))
 add(4,'Đối chiếu '+pct(exact,2)+'. Sai lệch tuyệt đối là '+f(100*Math.abs(num/den-exact),2)+' điểm phần trăm.')
 return out
}
function drawSamples(d,p,k,s,weighted){
 board(d,'Kéo p để đổi mẫu mưa. Chạm một thẻ để xem lần rút đó.',46,.77)
 const count=s.draws.length
 seq(p.n).forEach(i=>{
  const x=(i%6-2.5)*1.78,z=i<6?-1.58:.58,draw=s.draws[i],current=i===count-1
  const c=!draw?metal:!draw.w?orange:draw.r?green:sky
  const g=block(d,x,z,1.68,1.58,.15+(draw?.w||0)*(weighted?1.05:.43),c,draw?('RS '+draw.r+draw.s):'№ '+(i+1),{name:'Mẫu '+(i+1),click:()=>d.jump(i+1)},current)
  if(draw)tag(d,0,.39,.94,weighted?'w '+f(draw.w):draw.w?'Giữ':'Loại',draw.w?paper:gold,g,.398)
 })
 slider(d,p,'p','p',.1,.8,2.45)
}
lab(210,{
 formula:'q̂ = Σᵢ 𝟙[Rᵢ=1 ∧ Wᵢ=1] / Σᵢ 𝟙[Wᵢ=1]\nChỉ tính khi có ít nhất một mẫu được giữ.',
 family:sample,title:'Lấy mẫu loại bỏ',alias:'Rejection sampling · prior sampling',
 intro:'Sinh các ngày thời tiết giả lập, rồi chỉ giữ những ngày khớp bằng chứng sân ướt. Trong nhóm giữ lại, bao nhiêu ngày có mưa?',
 steps:['Sinh R, S từ hai biến gốc độc lập.','Sinh W theo bảng điều kiện. Loại mẫu nếu W = 0.','Tỷ lệ R = 1 trong các mẫu được giữ xấp xỉ xác suất mưa khi sân ướt.'],
 code:['R = [u₁ < p], S = [u₂ < 0,3]','W = [u₃ < P(W=1|R,S)]','nếu W: giữ mẫu và cộng R','q̂ = Σ R W / Σ W','sai lệch = |q̂ − q|'],
 detail:[
 cpt,
 'Mỗi lần rút dùng ba số đều trong [0, 1). So sánh từng số với xác suất thành công để sinh biến nhị phân theo thứ tự mạng. Sau khi lọc, các mẫu được chấp nhận tuân theo phân phối có điều kiện nếu dãy số được lấy độc lập đúng luật.',
 'Các thẻ xanh lá là ngày mưa được giữ, xanh lam là ngày khô được giữ và cam là ngày bị loại. Bài dùng dãy cố định để tua lại. Nếu không có mẫu nào đạt điều kiện, tỷ số chưa xác định. Số mẫu giữ lại kỳ vọng bằng nP(W), có thể rất nhỏ với bằng chứng hiếm.',
 'Ví dụ p = 0,2, P(S) = 0,3, dùng tám lần rút cố định.',
 'Bước 1. Ba số đầu tiên là 0,1, 0,6 và 0,3. Vì 0,1 < 0,2 nên R = 1. Vì 0,6 ≥ 0,3 nên S = 0. Tra RS = 10 được xác suất ướt 0,9, nên 0,3 < 0,9 và mẫu được giữ.',
 'Bước 2. Lặp đến tám mẫu. Các lần 1, 2, 5, 7 được giữ. Chỉ lần 1 và 5 có mưa. Tỷ lệ chấp nhận là 4/8 = 0,5.',
 'Bước 3. Ước lượng P(R|W) = 2/4 = 0,5. Giá trị đúng 0,1848/0,4048 ≈ 0,45652 nên sai lệch tuyệt đối khoảng 4,35 điểm phần trăm.',
 sampling
 ],
 quiz:['Trong 100 mẫu, có 20 mẫu khớp bằng chứng và 7 mẫu trong số đó có mưa. Ước lượng?',['7%','20%','35%'],2,'Chỉ 20 mẫu được giữ tham gia mẫu số, nên tỷ lệ là 7/20.'],
 params:smParams,sim:p=>sampleSim(p,false)
},(d,p,k,{state})=>drawSamples(d,p,k,state,false))
lab(211,{
 formula:'wᵢ = P(W=1 ∣ Rᵢ,Sᵢ)     q̂ = Σᵢ Rᵢwᵢ / Σᵢ wᵢ\nESS = (Σᵢ wᵢ)² / Σᵢ wᵢ²',
 family:sample,title:'Lấy mẫu có trọng số',alias:'Likelihood weighting · effective sample size',
 intro:'Thay vì rút lại trạng thái sân ướt, giữ W = 1 và cân từng mẫu theo khả năng tạo ra quan sát này.',
 steps:['Rút R và S từ tiên nghiệm giống bài lấy mẫu loại bỏ.','Gắn trọng số w = P(W = 1 | R, S).','Cộng trọng số của ngày mưa rồi chia tổng trọng số của mọi ngày.'],
 code:['R = [u₁ < p], S = [u₂ < 0,3]','w = P(W=1 | R,S)','T += R w, Z += w','q̂ = T/Z, ESS = Z² / Σ w²','sai lệch = |q̂ − q|'],
 detail:[
 cpt,
 'Likelihood weighting cố định các biến bằng chứng rồi nhân xác suất quan sát chúng theo cha mẹ đã lấy mẫu. Với một bằng chứng ở lá, đây là lấy mẫu quan trọng tự chuẩn hóa từ phân phối tiên nghiệm của hai nguyên nhân. Ước lượng tỷ số có thể chệch ở cỡ mẫu hữu hạn nhưng nhất quán trong điều kiện thông thường.',
 'Các cột xanh lá biểu thị R = 1 và xanh lam biểu thị R = 0. Chiều cao tăng theo trọng số. ESS = (Σw)²/Σw² cho một phép đo gần đúng mức tập trung trọng số. ESS bằng n khi mọi trọng số bằng nhau và có thể gần 1 khi một mẫu chi phối.',
 'Ví dụ dùng cùng tám cặp số đầu để sinh R, S với P(R) = 0,2 và P(S) = 0,3.',
 'Bước 1. Mẫu đầu có RS = 10 nên w = 0,9. Mẫu thứ hai có RS = 01 nên w = 0,8. Không cần rút u₃ cho W.',
 'Bước 2. Tám trọng số là 0,9, 0,8, 0,05, 0,05, 0,98, 0,05, 0,8, 0,05. Tổng bằng 3,68. Hai mẫu mưa đóng góp 0,9 + 0,98 = 1,88.',
 'Bước 3. Ước lượng bằng 1,88/3,68 ≈ 0,51087. Tổng bình phương trọng số bằng 3,0604 nên ESS = 3,68²/3,0604 ≈ 4,43. Với đúng tám mẫu này, sai số vẫn có thể lớn hơn phương pháp loại bỏ.',
 sampling
 ],
 quiz:['Nếu bốn trọng số đều bằng 0,2 thì ESS bằng bao nhiêu?',['4','0,8','1'],0,'ESS = (4 × 0,2)² / (4 × 0,2²) = 4. Chuẩn hóa không thay đổi ESS.'],
 params:smParams,sim:p=>sampleSim(p,true)
},(d,p,k,{state})=>drawSamples(d,p,k,state,true))

const sweepTape=[[.4,.2],[.7,.85],[.18,.54],[.63,.1],[.45,.88],[.1,.97],[.84,.99],[.26,.3]]
lab(212,{
 formula:'P(r ∣ S,W) ∝ P(r)P(W ∣ r,S)\nP(s ∣ R,W) ∝ P(s)P(W ∣ R,s)',
 family:sample,title:'Lấy mẫu Gibbs',alias:'Gibbs sampling · MCMC · Markov blanket',
 intro:'Biết sân ướt, ta luân phiên cập nhật hai nguyên nhân. Mỗi lần chỉ cần xét phân phối của một biến khi giữ biến còn lại cố định.',
 steps:['Bắt đầu ở RS = 00 và luôn giữ W = 1.','Rút R theo S hiện tại. Sau đó rút S theo giá trị R vừa cập nhật.','Bỏ lượt đầu rồi đếm tỷ lệ R = 1 sau mỗi lượt quét hoàn chỉnh.'],
 code:['R = 0, S = 0, W = 1','P(r|S,W) ∝ P(r) P(W|r,S)','P(s|R,W) ∝ P(s) P(W|R,s)','sau lượt đầu: ghi lại R','q̂ = số lượt R = 1 / số lượt giữ'],
 detail:[
 cpt,
 'Gibbs là phương pháp Monte Carlo chuỗi Markov. Phân phối có điều kiện đầy đủ của một nút chỉ phụ thuộc cha, con và các cha khác của con, gọi là bao Markov. Trong đồ thị này, W được cố định. Khi cập nhật R, ta giữ S và tính hai khối chưa chuẩn hóa. Sau đó dùng ngay R mới để cập nhật S.',
 'Các mẫu liên tiếp thường tương quan. Bỏ một số lượt đầu có thể giảm ảnh hưởng của khởi tạo nhưng không chứng minh chuỗi đã trộn tốt. Bài dùng một dãy số cố định và tối đa tám lượt để tính tay. Khi phân tích thực tế, cần theo dõi nhiều chuỗi dài và kiểm tra hội tụ.',
 'Ví dụ p = 0,2, P(S) = 0,3. Khởi tạo RS = 00 và dùng sáu lượt quét.',
 'Bước 1. Khi S = 0, hai khối cho R = 0 và 1 lần lượt là 0,8 × 0,05 = 0,04 và 0,2 × 0,9 = 0,18. Xác suất chọn R = 1 bằng 0,18 / 0,22 ≈ 0,81818. Số rút 0,4 đưa R tới 1.',
 'Bước 2. Khi R = 1, xác suất S = 1 bằng (0,3 × 0,98) / (0,7 × 0,9 + 0,3 × 0,98) ≈ 0,31818. Số rút 0,2 đưa S tới 1. Bỏ lượt đầu này.',
 'Bước 3. Năm trạng thái tiếp theo là 01, 10, 11, 00, 10. Có ba lần R = 1 nên ước lượng bằng 3/5 = 0,6. Đối chiếu với xác suất chính xác xấp xỉ 0,45652.',
 sampling
 ],
 quiz:['Sau khi vừa rút R mới, phải dùng giá trị nào để rút S trong cùng lượt quét?',['R ban đầu','R mới nhất','Trung bình các R'],1,'Gibbs quét tuần tự cập nhật từng biến dựa trên trạng thái hiện hành của các biến khác.'],
 params:[prior,num('n','Lượt quét',6,3,8,1)],
 sim({p,n}){
  let r=0,s=0
  const states=[],out=[],exact=lawn(p,.3).posterior
  const add=(line,msg,turn=0)=>{
   const kept=states.slice(1),count=sum(kept.map(v=>v>>1)),estimate=kept.length?count/kept.length:null
   out.push(frame(line,msg,['Lượt '+turn,'RS '+r+s,estimate===null?'Chưa giữ':'Ước lượng '+pct(estimate)],{r,s,states:[...states],turn,count,estimate,exact}))
  }
  add(0,'Đặt RS = 00. Mỗi lượt rút R trước rồi rút S. Vòng đầu dùng để khởi động.')
  sweepTape.slice(0,n).forEach(([u,v],j)=>{
   const a=p*wet[2+s],b=(1-p)*wet[s],q=a/(a+b)
   r=+(u<q)
   add(1,'R: '+f(a)+' / '+f(a+b)+' ≈ '+f(q)+'. Số rút '+f(u)+(r?' < ':' ≥ ')+f(q)+' nên R = '+r+'.',j+1)
   const c=.3*wet[2*r+1],d=.7*wet[2*r],z=c/(c+d)
   s=+(v<z)
   add(2,'S: '+f(c)+' / '+f(c+d)+' ≈ '+f(z)+'. Số rút '+f(v)+(s?' < ':' ≥ ')+f(z)+' nên S = '+s+'.',j+1)
   states.push(2*r+s)
   add(3,j?'Lưu trạng thái '+r+s+' sau lượt '+(j+1)+'. Đã giữ '+j+' lượt.':'Kết thúc lượt đầu ở '+r+s+'. Chưa đưa vào thống kê.',j+1)
  })
  const count=out.at(-1).state.count
  add(4,'Ước lượng '+count+'/'+(n-1)+' ≈ '+pct(count/(n-1),2)+'. Giá trị đúng là '+pct(exact,2)+'.',n)
  return out
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo p để đổi tiên nghiệm. Chạm lịch sử để xem lượt quét.',50,.6)
 const x=i=>-4.25+i*2.1,z=i=>-1.7+i*2.1
 for(let i=0;i<2;i++){
  d.line([x(i),.18,z(0)],[x(i),.18,z(1)],.1,metal)
  d.line([x(0),.18,z(i)],[x(1),.18,z(i)],.1,metal)
 }
 causes.forEach(([r,t],j)=>{
  const active=r===s.r&&t===s.s
  block(d,x(r),z(t),1.48,1.43,.23,r?green:sky,bits[j],{name:'Tìm trạng thái '+bits[j],click:()=>{
   const frames=lessons[212].sim(p),index=frames.findIndex(v=>v.state.r===r&&v.state.s===t)
   d.jump(index<0?frames.length-1:index)
  }},active)
 })
 const g=d.group(x(s.r),1.13,z(s.s),{id:'state'})
 d.ball(0,0,0,.23,orange,g)
 tag(d,2.46,.69,-2.21,'Lịch sử RS',paper)
 seq(8).forEach(j=>{
  const X=.46+j%4*1.35,Z=-.88+Math.floor(j/4)*1.51
  block(d,X,Z,1.27,1.21,.32,j===0?orange:s.states[j]===undefined?metal:s.states[j]>>1?green:sky,bits[s.states[j]]??'—',{name:'Lượt '+(j+1),click:()=>d.jump(Math.min(p.n,j+1)*3)},j===s.turn-1)
 })
 tag(d,2.43,.27,1.58,'Cam · bỏ lượt đầu')
 slider(d,p,'p','p',.1,.8,2.45)
})

lab(213,{
 formula:'wᵢ ∝ exp[−(y−xᵢ′)²/(2σ²)]     Σᵢ wᵢ = 1\nx̄ = Σᵢ wᵢxᵢ′     ESS = 1 / Σᵢ wᵢ²',
 family:sample,title:'Bộ lọc hạt định vị',alias:'Particle filter · sequential Monte Carlo · systematic resampling',
 intro:'Robot không biết chính xác mình đang ở đâu. Sáu hạt giữ sáu giả thuyết vị trí, sau đó một phép đo sẽ thay đổi trọng số từng hạt.',
 steps:['Dự đoán vị trí bằng mô hình di chuyển một chiều.','Nhân trọng số với khả năng thu được phép đo. Chuẩn hóa để tổng bằng 1.','Tạo sáu hạt trọng số đều bằng lấy mẫu lại có hệ thống.'],
 code:['xᵢ′ = xᵢ + bướcᵢ','wᵢ ∝ exp(−(y−xᵢ′)² / (2σ²))','wᵢ ≔ wᵢ / Σwⱼ, x̄ = Σ wᵢxᵢ′','ESS = 1 / Σwᵢ²','uⱼ = (j+0,5)/6, chọn từ CDF'],
 detail:[
 'Lọc hạt biểu diễn niềm tin bằng tổng các khối xác suất tại những trạng thái cụ thể. Ở đây các hạt ban đầu có cùng trọng số, mô hình đề xuất cũng là mô hình chuyển trạng thái. Trọng số sau dự đoán tỉ lệ với hàm hợp lý Gauss của cảm biến. Hằng số chung của mật độ triệt tiêu khi chuẩn hóa.',
 'Ở bước lấy mẫu lại có hệ thống, ta chọn một điểm đầu trong khoảng từ 0 đến 1/N rồi tiến theo bước 1/N trên hàm phân phối tích lũy CDF. Bài cố định điểm đầu là trung điểm 1/(2N) để tái hiện kết quả. Trong thuật toán ngẫu nhiên, điểm đầu thường được chọn đều. Lấy mẫu lại có thể làm mất đa dạng, vì vậy nhiều hệ thống chỉ thực hiện khi ESS thấp.',
 'Ví dụ sáu vị trí ban đầu là 0, 1, 2, 2, 4, 5. Phép đo y = 3 và độ lệch chuẩn σ = 1.',
 'Bước 1. Cộng các bước 1, 1, 0, 1, 1, 1 để được 1, 2, 2, 3, 5, 6. Hạt đầu có trọng số thô exp(−4/2) ≈ 0,13534. Hạt thứ tư khớp phép đo nên có trọng số thô 1.',
 'Bước 2. Tổng trọng số thô ≈ 2,49484. Trọng số chuẩn hóa của hạt thứ tư bằng 1/2,49484 ≈ 0,40083. Trung bình có trọng số xấp xỉ 2,52713 và ESS xấp xỉ 3,51.',
 'Bước 3. Các mốc lấy mẫu lần lượt là 1/12, 3/12, 5/12, 7/12, 9/12, 11/12. Tra CDF thu được 2, 2, 2, 3, 3, 3. Trung bình sau lấy mẫu là 2,5, có thể khác ước lượng trước khi lấy mẫu lại.',
 'Đọc thêm Thrun, Burgard và Fox, Probabilistic Robotics, chương 4, MIT Press 2005.'
 ],
 quiz:['Sáu hạt có trọng số 1/6 mỗi hạt. ESS bằng bao nhiêu?',['1','3','6'],2,'Tổng bình phương trọng số bằng 6 × (1/6)² = 1/6. Lấy nghịch đảo được 6.'],
 params:[num('y','Đo y',3,1,6,.5),num('sigma','σ',1,.5,2,.25)],
 sim({y,sigma}){
  const initial=[0,1,2,2,4,5],x=initial.map((v,i)=>v+ +(i!==2))
  const raw=x.map(v=>Math.exp(-sq(y-v)/(2*sigma*sigma))),z=sum(raw),w=raw.map(v=>v/z)
  const mean=sum(x.map((v,i)=>v*w[i])),ess=1/sum(w.map(sq)),cdf=w.map((_,i)=>sum(w.slice(0,i+1)))
  const selected=x.map((_,i)=>cdf.findIndex(t=>t>=(i+.5)/6)),after=selected.map(j=>x[j])
  const rows=[[0,'Hạt ở vị trí 0, 1, 2, 2, 4, 5. Mỗi hạt có trọng số 1/6.',['Hạt 6','y '+f(y)]],
   [0,'Chỉ hạt thứ ba đứng yên. Vị trí dự đoán là '+x.join(', ')+'.',['Hạt 6','σ '+f(sigma)]]]
  raw.forEach((v,i)=>rows.push([1,'Hạt '+(i+1)+' ở '+x[i]+'. Trọng số thô = exp(−'+f(sq(y-x[i])/(2*sigma*sigma))+') ≈ '+f(v,6)+'.',['Hạt '+(i+1),'w thô '+f(v,6)],{focus:i}]))
  rows.push([2,'Chia từng trọng số cho '+f(z,5)+'. Trung bình Σwᵢxᵢ′ ≈ '+f(mean,5)+'.',['Tổng w 1','Vị trí '+f(mean)]],
   [3,'ESS = 1 / '+f(sum(w.map(sq)),6)+' ≈ '+f(ess,3)+' trên 6 hạt.',['ESS '+f(ess,3)]])
  after.forEach((v,i)=>rows.push([4,'Mốc '+(2*i+1)+'/12 ≈ '+f((i+.5)/6)+' rơi vào hạt '+(selected[i]+1)+', sao chép vị trí '+v+'.',['Sao chép '+(i+1)+'/6'],{copied:i+1,focus:selected[i]}]))
  rows.push([4,'Sáu hạt mới là '+after.join(', ')+'. Trung bình sau lấy mẫu ≈ '+f(sum(after)/6)+'.',['Trước '+f(mean,3),'Sau '+f(sum(after)/6,3)],{copied:6}])
  return trace({initial,x,w,mean,ess,cdf,after},rows)
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo núm đo y. Chạm một hạt để xem trọng số của nó.',47,.82)
 const x=v=>-4.66+v*1.55
 for(let j=0;j<=6;j++){
  d.box(x(j),.1,-.3,.052,.16,3.94,j===p.y?gold:metal)
  tag(d,x(j),.32,1.56,j,dark)
 }
 const prev={}
 ;(k?s.x:s.initial).forEach((v,i)=>{
  const h=k>=2?.21+s.w[i]*2:.42,Z=prev[v]?-.55:-1.73
  prev[v]=true
  const g=d.group(x(v),.18,Z,{id:'particle'+i,name:'Hạt '+(i+1),click:()=>d.jump(i+2)})
  d.cyl(0,h/2,0,.35,h,s.focus===i?gold:sky,g)
  tag(d,0,h+.28,0,k<2?'P'+(i+1):pct(s.w[i],0),s.focus===i?gold:paper,g,.401)
 })
 const copies={}
 s.after.slice(0,s.copied||0).forEach((v,i)=>{
  const h=copies[v]||0;copies[v]=h+1
  const g=d.group(x(v),.32+.26*h,.72,{id:'copy'+i})
  d.cyl(0,0,0,.37,.242,green,g)
 })
 d.line([x(p.y),.28,-2.54],[x(p.y),.28,1.1],.055,gold)
 slider(d,p,'y','y',1,6,2.49,x(1),x(6))
})

lab(214,{
 formula:'L(p) = min(2,10p)     EVPI = L(p) − 2p\nEVSI = L(p) − Σₛ P(s)L(P(mưa ∣ s))',
 family:decide,title:'Giá trị của thông tin',alias:'Expected utility · EVSI · EVPI · value of information',
 intro:'Mang áo mưa có một chi phí nhỏ. Đi tay không có thể tốn nhiều hơn nếu mưa. Nên trả bao nhiêu để biết thêm dự báo?',
 steps:['Chọn hành động có tổn thất kỳ vọng thấp nhất trước khi xem dự báo.','Cập nhật xác suất mưa riêng cho hai tín hiệu. Tối ưu lại trong từng nhánh.','Lấy trung bình theo xác suất tín hiệu rồi trừ phí mua thông tin.'],
 code:['L(p) = min(2, 10p)','P(+) = 0,8p + 0,1(1 − p)','L₁ = Σₛ P(s) L(P(mưa|s))','EVSI = L(p) − L₁','EVPI = L(p) − 2p'],
 detail:[
 'Đặt tiện ích bằng âm tổn thất. Mang áo luôn tốn 2 đơn vị. Không mang tốn 10 khi mưa và 0 khi khô. Tối đa hóa tiện ích kỳ vọng tương đương chọn tổn thất thấp nhất. Nếu xác suất mưa vượt 0,2, mang áo tốt hơn.',
 'Dự báo có độ nhạy 0,8 và xác suất báo nhầm 0,1. EVSI đo lợi ích kỳ vọng của nguồn thông tin này trước khi tính phí. EVPI giả sử biết trước thời tiết chính xác, là cận trên của EVSI nếu thông tin không thay đổi thế giới và có thể bỏ qua. Phải tối ưu hành động sau khi thấy từng tín hiệu rồi mới lấy trung bình.',
 'Ví dụ p = 0,3 và giá dự báo bằng 0,5.',
 'Bước 1. Không xem dự báo thì mang áo tốn 2, còn đi tay không tốn trung bình 10 × 0,3 = 3. Chọn mang áo. Xác suất dự báo mưa là 0,8 × 0,3 + 0,1 × 0,7 = 0,31.',
 'Bước 2. Nếu báo mưa thì hậu nghiệm là 0,24/0,31 ≈ 0,77419, nên mang áo. Nếu báo khô thì hậu nghiệm là 0,06/0,69 ≈ 0,08696, nên không mang. Tổn thất kỳ vọng sau thông tin bằng 0,31 × 2 + 0,69 × 10 × 0,06/0,69 = 1,22.',
 'Bước 3. EVSI = 2 − 1,22 = 0,78. Trả phí 0,5 còn lợi 0,28. EVPI = 2 − 2 × 0,3 = 1,4. Nếu giá cao hơn 0,78 thì bỏ qua dự báo.',
 'Đọc thêm Russell và Norvig, Artificial Intelligence: A Modern Approach, ấn bản 4, chương 16 về quyết định dưới bất định.'
 ],
 quiz:['EVSI bằng 0,78 và phí xem dự báo là 1. Lợi ích ròng nếu mua bằng bao nhiêu?',['−0,22','0,78','1,78'],0,'Lợi ích ròng bằng 0,78 − 1 = −0,22. Với hai lựa chọn, bỏ qua dự báo tốt hơn.'],
 params:[num('p','P(mưa)',.3,.05,.95,.05),num('fee','Phí',.5,0,2,.1)],
 sim({p,fee}){
  const cost=q=>Math.min(2,10*q),act=q=>q>=.2?'mang':'không mang'
  const plus=.8*p+.1*(1-p),wetP=.8*p/plus,dryP=.2*p/(1-plus),before=cost(p),after=plus*cost(wetP)+(1-plus)*cost(dryP)
  const evsi=Math.max(0,before-after),evpi=before-2*p,net=evsi-fee
  return trace({before,after,plus,wetP,dryP,evsi,evpi,net},[
   [0,'Chưa biết dự báo. min(2, '+f(10*p)+') = '+f(before)+'. Chọn '+act(p)+' áo.',['L₀ '+f(before)]],
   [1,'Xác suất báo mưa = 0,8 × '+f(p)+' + 0,1 × '+f(1-p)+' = '+f(plus)+'.',['Báo mưa '+pct(plus),'Báo khô '+pct(1-plus)]],
   [2,'Nếu báo mưa, hậu nghiệm = '+f(.8*p)+' / '+f(plus)+' ≈ '+f(wetP)+'. Chọn '+act(wetP)+' áo.',['L(+) '+f(cost(wetP))]],
   [2,'Nếu báo khô, hậu nghiệm = '+f(.2*p)+' / '+f(1-plus)+' ≈ '+f(dryP)+'. Chọn '+act(dryP)+' áo.',['L(−) '+f(cost(dryP))]],
   [3,'L₁ ≈ '+f(plus)+' × '+f(cost(wetP))+' + '+f(1-plus)+' × '+f(cost(dryP))+' ≈ '+f(after)+'.',['EVSI '+f(evsi)]],
   [4,'EVPI = '+f(before)+' − '+f(2*p)+' = '+f(evpi)+'. Lợi ròng '+f(evsi)+' − '+f(fee)+' = '+f(net)+'.',['Ròng '+f(net),Math.abs(net)<1e-9?'Ngang nhau':net>0?'Nên mua':'Bỏ qua']]
  ])
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo núm để đổi phí. Nhấn nhánh dự báo để chọn bước.',44,.81)
 node(d,-4.35,-.51,'Trước',f(s.before),violet,{click:()=>d.jump(0)},!k)
 ;[s.wetP,s.dryP].forEach((v,i)=>{
  const z=i?.64:-1.66
  arrow(d,[-3.38,.46,-.51],[-2.21,.46,z],k===i+2?gold:metal)
  node(d,-1.2,z,i?'Báo khô':'Báo mưa',pct(v),i?sky:green,{click:()=>d.jump(i+2)},k===i+2,.87)
  arrow(d,[-.2,.45,z],[.75,.45,z],k===4?gold:metal)
  block(d,1.71,z,1.79,1.36,.39,v>=.2?green:orange,v>=.2?'Mang':'Bỏ',{click:()=>d.jump(i+2)})
 })
 node(d,4.09,-.5,'EVSI',f(s.evsi),s.net>=0?green:orange,{click:()=>d.jump(5)},k>=4)
 slider(d,p,'fee','Phí',0,2)
})

lab(215,{
 formula:'(I − γPπ)Vπ = rπ\nπ′(s) ∈ argmaxₐ [r(s,a) + γ Σₛ′ P(s′ ∣ s,a)Vπ(s′)]',
 family:decide,title:'Lặp chính sách trong MDP',alias:'MDP · Howard policy iteration · Bellman evaluation',
 intro:'Một robot ở hai trạm có thể ở lại nhận thưởng hoặc đổi trạm. Đánh giá chính sách hiện tại rồi tìm hành động tốt hơn.',
 steps:['Khởi tạo ở lại tại cả A và B. Phần thưởng ở lại lần lượt là 1 và 0,5.','Giải hệ Bellman của chính sách. A → B cho 0, B → A cho r.','So sánh hai hành động ở mỗi trạm, cập nhật đồng thời và dừng khi ổn định.'],
 code:['π = [ở, ở]','(I − γPπ)V = rπ','Q(s,a) = r(s,a) + γV(s′)','π′(s) = argmax Q(s,a)','nếu π′ = π: trả về π, V'],
 detail:[
 'MDP có hai trạng thái quan sát đầy đủ, hai hành động và chuyển trạng thái tất định. Phần thưởng được nhận ngay khi thực hiện hành động. Tổng mục tiêu là r₀ + γr₁ + γ²r₂ + … với 0 ≤ γ < 1. Trong ma trận Pπ, mỗi hàng đặt xác suất 1 tại trạng thái kế tiếp mà chính sách chọn.',
 'Lặp chính sách tách việc giải chính xác Vπ khỏi bước cải thiện tham lam. Cả hai trạng thái dùng cùng bảng Vπ khi so sánh hành động. Nếu hai hành động ngang nhau, giữ hành động cũ. Chính sách không đổi nghĩa là thỏa phương trình tối ưu Bellman. Bài này có bốn chính sách tất định, giải hệ hai ẩn bằng định thức.',
 'Ví dụ γ = 0,8 và thưởng khi đi từ B về A là 3.',
 'Bước 1. Chính sách ở lại cho V(A) = 1/0,2 = 5 và V(B) = 0,5/0,2 = 2,5. Tại A, đổi trạm chỉ được 0,8 × 2,5 = 2. Tại B, đi về A được 3 + 0,8 × 5 = 7, tốt hơn 2,5. Chỉ B đổi hành động.',
 'Bước 2. Đánh giá lại chính sách mới được V(A) = 5 và V(B) = 7. Từ A, đổi trạm được 0,8 × 7 = 5,6, cao hơn ở lại. B vẫn chọn đi về A.',
 'Bước 3. Giải V(A) = 0,8V(B), V(B) = 3 + 0,8V(A). Suy ra V(A) = 2,4/(1 − 0,64) ≈ 6,6667 và V(B) ≈ 8,3333. Hai hành động ở lại chỉ đạt khoảng 6,3333 và 7,1667, nên chính sách đổi trạm ở cả hai trạng thái đã ổn định.',
 'Đọc thêm Sutton và Barto, Reinforcement Learning: An Introduction, ấn bản 2, mục 4.1–4.3.'
 ],
 quiz:['Chính sách luôn ở lại A cho thưởng 1 mỗi bước. Nếu γ = 0,8 thì V(A) bằng bao nhiêu?',['1','5','8'],1,'V(A) = 1 + 0,8V(A). Giải được V(A) = 1/0,2 = 5.'],
 params:[num('gamma','Chiết khấu γ',.8,.2,.95,.05),num('reward','Thưởng B → A',3,1,5,.5)],
 sim({gamma:g,reward:r}){
  const out=[],name=a=>a?'đổi':'ở',both=v=>v.map(a=>f(a,3)).join(' | ')
  let pi=[0,0]
  for(let iteration=1;iteration<=4;iteration++){
   const [a,b]=pi
   const A=1-g*(1-a),B=-g*a,C=-g*b,D=1-g*(1-b),rhs=[a?0:1,b?r:.5],det=A*D-B*C
   const V=[(rhs[0]*D-B*rhs[1])/det,(A*rhs[1]-C*rhs[0])/det]
   const Q=[[1+g*V[0],g*V[1]],[.5+g*V[1],r+g*V[0]]]
   const next=Q.map(([stay,go],i)=>Math.abs(stay-go)<1e-9?pi[i]:+(go>stay))
   const stable=next.every((v,i)=>v===pi[i])
   const add=(line,msg,stats,focus=-1)=>out.push(frame(line,msg,stats,{pi,V,Q,next,stable,iteration,focus,det}))
   add(0,'Vòng '+iteration+'. Tại A chọn '+name(a)+', tại B chọn '+name(b)+'. Thưởng tức thời là '+both(rhs)+'.',['Vòng '+iteration,'A '+name(a),'B '+name(b)])
   add(1,'Định thức '+f(A)+' × '+f(D)+' − ('+f(B)+') × ('+f(C)+') = '+f(det)+'. Giải hệ được V = '+both(V)+'.',['V(A) '+f(V[0]),'V(B) '+f(V[1])])
   Q.forEach((q,i)=>add(2,'Tại '+'AB'[i]+', ở lại được '+f(q[0])+', đổi trạm được '+f(q[1])+'. Chọn '+name(next[i])+'.',['Ở '+f(q[0]),'Đổi '+f(q[1])],i))
   add(stable?4:3,stable?'Không còn hành động tốt hơn. Giá trị tối ưu tại A và B là '+both(V)+'.':'Cập nhật đồng thời hai hành động. Lặp lại bước giải hệ Bellman.',['A '+name(next[0]),'B '+name(next[1]),stable?'Ổn định':'Cải thiện'])
   if(stable)break
   pi=next
  }
  return out
 }
},(d,p,k,{state:s,line})=>{
 board(d,'Kéo γ để đổi chiết khấu. Nhấn một trạm để xem Q.',40,.89)
 const policy=line===3?s.next:s.pi
 for(let i=0;i<2;i++){
  const sign=i?1:-1,x=3.51*sign,z=i?.29:-1.48,act=policy[i]
  node(d,x,-.56,'Trạm '+'AB'[i],line?'V '+f(s.V[i],3):act?'Đổi':'Ở',i?green:sky,{click:()=>d.jump(5*(s.iteration-1)+2+i)},s.focus===i,1.1)
  arrow(d,[2.52*sign,.56,z],[-2.52*sign,.56,z],act?gold:metal,act?.109:.05)
  tag(d,0,.98,z,i?'B → A  +'+f(p.reward):'A → B  +0',act?gold:dark)
  const col=act?metal:gold
  const points=seq(13).map(j=>[x+sign*(.75+.9*Math.sin(3.14*j/12)),.24,-.55+1.24*Math.cos(3.14*j/12)])
  points.slice(1).forEach((q,j)=>d.line(points[j],q,.062,col))
  tag(d,x,.46,1.12,i?'Ở +0,5':'Ở +1',act?dark:gold)
 }
 const pos=s.focus<0?(s.iteration%2?0:1):s.focus
 token(d,pos?2.36:-2.36,pos?.29:-1.48)
 slider(d,p,'gamma','γ',.2,.95,2.36)
})

lab(216,{
 formula:'b′(s) = b P(s ∣ hổ trái) / P(s)\nV(b) = max{V₀(b), −1 + Σₛ P(s)V₀(b′(s))}',
 family:decide,title:'Quyết định POMDP với niềm tin',alias:'POMDP · Tiger problem · belief state · alpha vectors',
 intro:'Có hổ sau một trong hai cửa. Ta chỉ biết xác suất hổ ở trái. Nên mở cửa, rời đi hay trả phí để nghe thêm một lần?',
 steps:['Biểu diễn trạng thái chưa biết bằng b = P(hổ trái). Mở đúng cửa an toàn được 10, gặp hổ mất 100.','Có thể nghe một lần với phí 1. Cập nhật b theo từng tiếng động.','So sánh mở ngay, rời đi nhận 0 và nghe rồi quyết định.'],
 code:['U(trái) = 10 − 110b','U(phải) = 110b − 100','V₀(b) = max(0, U(trái), U(phải))','b′(s) ∝ P(s|hổ trái) b','V = max(V₀, −1 + Σₛ P(s)V₀(b′))'],
 detail:[
 'POMDP tách trạng thái ẩn, hành động và quan sát. Phân phối niềm tin b lưu thông tin cần cho quyết định tiếp theo khi mô hình chuyển trạng thái và cảm biến đã biết. Với hai trạng thái, chỉ cần xác suất hổ trái, xác suất hổ phải bằng 1 − b.',
 'Đây là biến thể hữu hạn của bài toán hổ. Mở cửa hoặc rời đi kết thúc trò chơi. Nghe tốn 1, không đổi vị trí hổ và chỉ được chọn một lần. Sau khi nghe phải mở hoặc rời đi. Cảm biến đối xứng, báo đúng phía có hổ với xác suất q. Không chiết khấu trong hai giai đoạn này.',
 'Ví dụ b = 0,5, q = 0,95. Cả hai cửa ban đầu có nguy cơ như nhau.',
 'Bước 1. Mở ngay cửa trái có tiện ích kỳ vọng 10 × 0,5 − 100 × 0,5 = −45. Cửa phải cũng bằng −45, còn rời đi được 0. V₀(0,5) = 0.',
 'Bước 2. Nghe trái có xác suất 0,5 × 0,95 + 0,5 × 0,05 = 0,5. Khi đó b′ = 0,475/0,5 = 0,95. Mở cửa phải được 110 × 0,95 − 100 = 4,5. Nếu nghe phải, b′ = 0,05 nên mở trái cũng được 4,5.',
 'Bước 3. Giá trị nghe là −1 + 0,5 × 4,5 + 0,5 × 4,5 = 3,5. Vì 3,5 > 0 nên nghe trước. Hạ q xuống 0,9 khiến cả hai quan sát đều chưa đủ an toàn và rời đi ngay trở thành tối ưu.',
 'Giá trị tối ưu trên không gian niềm tin hữu hạn giai đoạn là đường bao trên của các hàm tuyến tính theo niềm tin, mỗi hàm ứng với một kế hoạch có điều kiện.',
 'Đọc thêm Kaelbling, Littman và Cassandra, Planning and Acting in Partially Observable Stochastic Domains, Artificial Intelligence, 1998.'
 ],
 quiz:['Hổ bên trái với xác suất 0,95. Khi hết lượt nghe, hành động tốt nhất là gì?',['Mở trái','Mở phải','Rời đi'],1,'Mở phải cho 0,95 × 10 − 0,05 × 100 = 4,5. Rời đi được 0, còn mở trái có kỳ vọng âm.'],
 params:[num('belief','Hổ trái b',.5,.01,.99,.01),num('q','Độ đúng q',.95,.5,1,.01)],
 sim({belief:b,q}){
  const policy=v=>{
   const left=10-110*v,right=110*v-100,value=Math.max(0,left,right)
   return {left,right,value,act:value<=0?'Rời đi':left>right?'Mở trái':'Mở phải'}
  }
  const now=policy(b),prob=[b*q+(1-b)*(1-q),b*(1-q)+(1-b)*q]
  const post=[b*q/prob[0],b*(1-q)/prob[1]],actions=post.map(policy)
  const listen=-1+sum(prob.map((v,i)=>v*actions[i].value)),value=Math.max(now.value,listen)
  const decision=listen>now.value+1e-10?'Nghe':now.act
  const rows=[
   [0,'Mở trái = 10 − 110 × '+f(b)+' = '+f(now.left)+'.',['Mở trái '+f(now.left)]],
   [1,'Mở phải = 110 × '+f(b)+' − 100 = '+f(now.right)+'.',['Mở phải '+f(now.right)]],
   [2,'Khi không nghe, max(0, '+f(now.left)+', '+f(now.right)+') = '+f(now.value)+'. '+now.act+'.',['V₀ '+f(now.value),now.act]]
  ]
  post.forEach((v,i)=>rows.push([3,'Nghe '+(i?'phải':'trái')+'. b′ = '+f(b*(i?1-q:q))+' / '+f(prob[i])+' ≈ '+f(v)+'. '+actions[i].act+' được '+f(actions[i].value)+'.',['P(s) '+pct(prob[i]),'b′ '+pct(v,2)],{observed:i}]))
  rows.push([4,'Nghe = −1 + '+f(prob[0])+' × '+f(actions[0].value)+' + '+f(prob[1])+' × '+f(actions[1].value)+' ≈ '+f(listen)+'.',['Nghe '+f(listen),'Ngay '+f(now.value)]],
   [4,'Phương án tối ưu là '+decision.toLowerCase()+', giá trị '+f(value)+'. Nếu ngang nhau, ưu tiên không nghe.',[decision,'V '+f(value)]])
  return trace({now,prob,post,actions,listen,value,decision},rows)
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo b đổi niềm tin. Nhấn một cửa để nghe về phía đó.',32,1.02)
 const active=s.observed,belief=active==null?p.belief:s.post[active]
 const policy=active==null?s.now:s.actions[active]
 for(let i=0;i<2;i++){
  const x=i?3.64:-3.64,risk=i?1-belief:belief
  const g=d.group(x,0,-.77,{name:i?'Nghe phải':'Nghe trái',click:()=>d.jump(i+3)})
  d.box(0,1.38,0,2.49,2.76,.54,dark,g)
  d.box(0,1.34,.3,2.13,2.52,.23,policy.act===(i?'Mở phải':'Mở trái')?green:metal,g)
  d.box(0,.87,.44,1.44,1.22,.12,ink,g)
  d.ball(i?-.74:.74,1.41,.56,.12,gold,g)
  tag(d,0,3.06,0,i?'Cửa phải':'Cửa trái',active===i?gold:paper,g)
  tag(d,0,1.94,.56,'Hổ '+pct(risk),paper,g)
  tag(d,0,.8,.6,'U '+f(i?policy.right:policy.left,2),dark,g)
 }
 node(d,0,-.34,k===6?'Tối ưu':'Cảm biến',k===6?s.decision:'q '+pct(p.q),violet,{name:'So sánh',click:()=>d.jump(6)},k===6,1.17)
 if(active!==undefined)arrow(d,[active?2.31:-2.31,1.25,-.41],[active?1.15:-1.15,.88,-.41],gold)
 meter(d,0,1.18,4.5,belief,'P(trái)')
 slider(d,p,'belief','b',.01,.99,2.37)
})
})();
