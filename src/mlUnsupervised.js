// Numerical demonstrations. A model reads the same immutable snapshot as the trace.
;(()=>{
const cluster='Phân cụm và ước lượng mật độ',reduce='Giảm chiều và phân rã ma trận'
const range=n=>Array.from({length:n},(_,i)=>i),sum=a=>a.reduce((s,x)=>s+x,0),mean=a=>sum(a)/a.length
const dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>Math.sqrt(dot(a,a))
const fmt=(x,k=3)=>Number(x.toFixed(k)).toString().replace('.',',').replace('-','−')
const labels='ABCDEFGH',param=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const opts=(name,label,...options)=>({name,label,value:0,options})
const trace=(line,msg,stats,state)=>({line,msg,stats:stats.filter(Boolean),state})
const dark='#143749',deep='#24526b',slate='#63889a',light='#fff4d7',red='#ee724f',teal='#3dccab',blue='#65b2eb',yellow='#ffc350',violet='#b498ee'
const palette=[blue,teal,violet,red,yellow]
function setup(d,hint,elevation=42,level=.55){
 d.view(-6,elevation,level,13.5);d.base();d.hint(hint)
 for(let x=-5;x<=5;x++)d.box(x,.015,0,.022,.025,5.54,'#598b92')
 for(let z=-2;z<=2;z++)d.box(0,.015,z,10.78,.025,.022,'#598b92')
}
function tag(d,x,y,z,text,bg=dark,parent,h=.45){
 d.tag(x,y,z,text,h,[dark,deep].includes(bg)?light:dark,bg,parent)
}
function rail(d,z,lo,hi,v,key,title,x0=-4.9,x1=4.9){
 d.box((x0+x1)/2,.14,z,x1-x0+.67,.24,.67,dark)
 d.box((x0+x1)/2,.27,z,x1-x0,.07,.075,slate)
 const g=d.group(x0+(v-lo)/(hi-lo)*(x1-x0),.51,z,{id:key,name:title,click:()=>d.set(key,v>=hi?lo:v+(hi-lo)/4),drop:X=>d.set(key,lo+(X-x0)*(hi-lo)/(x1-x0))})
 d.cyl(0,0,0,.34,.44,yellow,g)
 tag(d,0,.44,0,title+' '+fmt(v),yellow,g)
}
function polyline(d,points,c,r=.045){points.slice(1).forEach((p,i)=>d.line(points[i],p,r,c))}
const deepText=rows=>rows.join('\n')

lessons[109]={
family:cluster,alias:'FCM · Fuzzy C-means',title:'Phân cụm mờ Fuzzy C-means',
intro:'Một điểm ở giữa hai cụm có thể thuộc cả hai ở những mức khác nhau. Cột hai màu cho thấy hai mức thuộc cộng lại bằng 1.',
steps:['Khởi tạo hai tâm A = 1 và B = 9 trên trục số.','Điểm càng gần một tâm thì mức thuộc tâm đó càng lớn.','Lấy trung bình có trọng số uᵐ để dời tâm, rồi tính lại các mức thuộc.'],
code:['dᵢⱼ = |xᵢ − cⱼ|','uᵢA = 1 / (1 + (dᵢA/dᵢB)^(2/(m−1)))','uᵢB = 1 − uᵢA','cⱼ = Σ uᵢⱼᵐ xᵢ / Σ uᵢⱼᵐ','J = Σᵢ Σⱼ uᵢⱼᵐ dᵢⱼ²'],
detail:deepText([
'Fuzzy C-means tối thiểu hóa J = ΣᵢΣⱼ uᵢⱼᵐ‖xᵢ − cⱼ‖² dưới điều kiện uᵢⱼ ≥ 0 và tổng mức thuộc của mỗi điểm bằng 1. Hệ số m > 1 điều chỉnh độ mờ. Khi m tiến về 1 từ bên phải, quy tắc gán nghiêng mạnh về tâm gần nhất. Mức thuộc là trọng số tối ưu theo hàm mục tiêu, không nhất thiết là xác suất hậu nghiệm.',
'Bước 1. Dữ liệu mặc định là 0, 2, 4, 8, 10. Với m = 2 và hai tâm 1, 9, điểm 4 có dA = 3 và dB = 5. Do đó uA = 1/(1 + (3/5)²) = 25/34 ≈ 0,7353 và uB = 9/34. Nếu một điểm trùng hẳn một tâm, gán mức thuộc 1 cho tâm đó để tránh chia cho 0.',
'Bước 2. Tính tương tự cho cả năm mẫu, được mức thuộc A lần lượt là 0,9878, 0,98, 0,7353, 0,02 và 0,0122. Tổng uA² bằng 2,47736 và tổng uA²x bằng 4,08812. Tâm A mới bằng 1,65019. Tâm B mới bằng 17,72186 / 2,00678 ≈ 8,83101.',
'Bước 3. Dùng hai tâm mới để cập nhật lại toàn bộ mức thuộc. Mỗi nửa bước tối ưu một nhóm biến khi cố định nhóm kia nên J không tăng. Bài này chạy ba lượt. Khi huấn luyện, có thể dừng khi độ dịch chuyển tâm nhỏ hơn một ngưỡng và thử nhiều khởi tạo để giảm rủi ro cực tiểu cục bộ.',
'Bài tập. Giữ hai tâm ban đầu và đặt X = 5. Dù thay đổi m, vì sao cả hai mức thuộc luôn bằng 0,5 ở lần gán đầu? Hai khoảng cách cùng bằng 4 nên tỷ số bằng 1 với mọi số mũ dương.'
]),
quiz:['Với m = 2, dA = 1 và dB = 2, mức thuộc A bằng bao nhiêu?',['0,2','0,8','0,5'],1,'uA = 1/(1 + (1/2)²) = 0,8. Phần còn lại 0,2 thuộc B.'],
params:[param('x','Điểm X',4,3,7),param('m','Độ mờ m',2,1.5,3,.25)],
sim({x,m}){
 const xs=[0,2,x,8,10],out=[]
 let centers=[1,9],u
 const membership=v=>{
  const [a,b]=centers.map(c=>Math.abs(v-c))
  return !a&&!b?.5:!b?0:1/(1+(a/b)**(2/(m-1)))
 }
 function add(line,msg,it){
  const cost=sum(xs.map((v,i)=>sum(centers.map((c,j)=>(j?1-u[i]:u[i])**m*(v-c)**2))))
  out.push(trace(line,msg,['Lượt '+it,'uA '+fmt(u[2]),'J '+fmt(cost)],{xs,u,centers,cost}))
 }
 for(let it=1;it<=3;it++){
  const [a,b]=centers.map(c=>Math.abs(x-c))
  u=xs.map(membership)
  add(0,'Với X = '+x+', dA = |'+x+' − '+fmt(centers[0])+'| = '+fmt(a)+' và dB = '+fmt(b)+'.',it)
  add(1,'uA = 1 / (1 + ('+fmt(a)+' / '+fmt(b)+')^'+fmt(2/(m-1))+') ≈ '+fmt(u[2])+'.',it)
  add(2,'uB = 1 − '+fmt(u[2])+' ≈ '+fmt(1-u[2])+'. Phần xanh lam là uA, phần xanh lá là uB.',it)
  const weights=[u.map(v=>v**m),u.map(v=>(1-v)**m)]
  centers=weights.map(w=>dot(xs,w)/sum(w))
  add(3,'A = '+fmt(dot(xs,weights[0]))+' / '+fmt(sum(weights[0]))+' ≈ '+fmt(centers[0])+'. Tương tự, B ≈ '+fmt(centers[1])+'.',it)
 }
 u=xs.map(membership)
 add(4,'Gán lại bằng hai tâm cuối. Mức thuộc của X là '+fmt(u[2])+' với A và '+fmt(1-u[2])+' với B.',3)
 return out
}
}
models[109]=(d,{x},k,{state:{xs,centers,u}})=>{
 setup(d,'Kéo bi cam để thay X. Nhấn một tâm để xem lần cập nhật.',37,.83)
 const X=v=>v-5
 xs.forEach((v,i)=>{
  const xx=(i-2)*2.2,a=u[i]*2.1,b=2.1-a
  d.cyl(xx,.12,-1.05,.69,.22,dark)
  if(a>1e-6)d.cyl(xx,.23+a/2,-1.05,.55,a,blue)
  if(b>1e-6)d.cyl(xx,.23+a+b/2,-1.05,.55,b,teal)
  tag(d,xx,2.7,-1.05,fmt(100*u[i],1)+'%',i===2?yellow:light)
  tag(d,xx,.34,-.07,'x='+v,dark)
  d.line([xx,.13,-.43],[X(v),.15,1.62],.039,i===2?yellow:slate)
 })
 d.box(0,.11,1.95,10.74,.2,.72,dark)
 xs.forEach((v,i)=>{
  const g=d.group(X(v),.48,1.95,i===2?{name:'Điểm X',id:'sample',click:()=>d.set('x',x===7?3:x+1),drop:X=>d.set('x',X+5)}:{})
  d.ball(0,0,0,i===2?.34:.24,i===2?red:light,g)
 })
 centers.forEach((v,j)=>{
  const g=d.group(X(v),.38,1.28,{id:'center'+j,name:'Cập nhật tâm',click:()=>d.jump(Math.min(11,4*Math.floor(k/4)+3))})
  d.cyl(0,.03,0,.29,.34,j?teal:blue,g);tag(d,0,.56,0,(j?'B ':'A ')+fmt(v,2),j?teal:blue,g)
 })
}

const blank=()=>({n:0,ls:0,ss:0,values:[]})
const plus=(a,b)=>({n:a.n+b.n,ls:a.ls+b.ls,ss:a.ss+b.ss,values:a.values.concat(b.values)})
const center=c=>c.ls/c.n
const radius=c=>Math.sqrt(Math.max(0,c.ss/c.n-center(c)**2))
const closest=(xs,x)=>xs.reduce((a,b)=>Math.abs(center(a)-x)<=Math.abs(center(b)-x)?a:b)
lessons[110]={
family:cluster,alias:'BIRCH · CF-tree',title:'Cây đặc trưng cụm BIRCH',
intro:'Làm sao gom dữ liệu đến liên tục khi không thể giữ mọi mẫu? Một bộ ba số đủ để cập nhật tâm và bán kính của một cụm.',
steps:['Mỗi cụm con được tóm tắt bằng số điểm N, tổng LS và tổng bình phương SS.','Thử thêm mẫu vào cụm gần nhất. Chỉ gộp khi bán kính mới ≤ T.','Nếu lá có hơn hai mục, tách lá bằng hai tâm xa nhau nhất.'],
code:['CF(x) = (1, x, x²)','CF′ = CF + CF(x)','R = √(SS′ / N′ − (LS′ / N′)²)','nếu R ≤ T: gộp, nếu không: tạo mục','nếu số mục > 2: tách lá'],
detail:deepText([
'BIRCH (Zhang, Ramakrishnan và Livny, SIGMOD 1996) nén dữ liệu thành cây CF. Mỗi mục lưu CF = (N, LS, SS), trong đó LS là tổng véc-tơ và SS là tổng bình phương chuẩn. Hai cụm rời nhau được gộp bằng cách cộng từng thành phần CF. Trong một chiều, tâm bằng LS/N và bán kính căn trung bình bình phương bằng √(SS/N − (LS/N)²).',
'Mô hình minh họa giai đoạn xây cây, không thực hiện lần phân cụm toàn cục ở cuối BIRCH. Mỗi lá chứa tối đa hai mục và gốc có chỗ cho tám lá. Chọn lá gần nhất theo tâm tổng hợp của lá rồi chọn mục gần nhất trong lá. Nếu có nhiều khoảng cách bằng nhau, chọn mục xuất hiện trước.',
'Bước 1. Với ngưỡng 1,1, hai điểm 0 và 1 tạo CF = (2, 1, 1). Tâm là 0,5 và R = √(1/2 − 0,5²) = 0,5, nên chúng được gộp.',
'Bước 2. Thử thêm 3 sẽ cho CF = (3, 4, 10). Khi đó R = √(10/3 − (4/3)²) ≈ 1,247 > 1,1. Giữ nguyên mục cũ và mở mục mới chứa 3.',
'Bước 3. Mẫu 6 gần mục 3 nhất. Bán kính thử của cặp 3, 6 là 1,5 nên phải tạo mục thứ ba. Lá tràn và hai tâm xa nhất là 0,5 và 6. Mục có tâm 3 gần 0,5 hơn, nên lá thứ nhất chứa hai mục và lá thứ hai chứa 6.',
'Bài tập. Đặt T = 1,3 rồi chạy lại. Mẫu 3 được gộp vì 1,247 ≤ 1,3. Hãy thử đảo thứ tự đến. Việc chọn nhánh tham lam làm cấu trúc cây có thể phụ thuộc thứ tự.'
]),
quiz:['CF của ba mẫu 1, 2, 4 là gì?',['(3, 7, 49)','(3, 7, 21)','(3, 7, 7)'],1,'N = 3, LS = 1 + 2 + 4 = 7 và SS = 1² + 2² + 4² = 21.'],
params:[param('threshold','Ngưỡng T',1.1,.5,2,.1),opts('reverse','Thứ tự','Tăng dần','Giảm dần')],
sim({threshold,reverse}){
 const xs=[0,1,3,6,7,9,12,13],leaves=[[]],out=[]
 if(reverse)xs.reverse()
 function add(line,msg,i,focus=null){
  const n=leaves.filter(l=>l.length).length
  out.push(trace(line,msg,['Lá '+n,'Mục '+leaves.flat().length,'T '+fmt(threshold)],{xs,leaves:leaves.map(l=>[...l]),i,focus}))
 }
 add(0,'Cây rỗng. Đọc các mẫu '+xs.join(', ')+' theo thứ tự. Mỗi lá chứa tối đa 2 mục.',-1)
 xs.forEach((x,i)=>{
  const one={n:1,ls:x,ss:x*x,values:[x]}
  if(!i){leaves[0].push(one);add(0,'Tạo mục đầu tiên với CF = (1, '+x+', '+x*x+').',i,one);return}
  const groups=leaves.map(l=>l.reduce(plus,blank())),j=groups.indexOf(closest(groups,x)),leaf=leaves[j],old=closest(leaf,x),merged=plus(old,one),r=radius(merged)
  add(1,'Mẫu '+x+' gần tâm '+fmt(center(old))+' trong lá '+(j+1)+'. CF thử = ('+[merged.n,merged.ls,merged.ss].join(', ')+').',i,old)
  add(2,'R = √('+merged.ss+'/'+merged.n+' − ('+merged.ls+'/'+merged.n+')²) ≈ '+fmt(r)+(r<=threshold?' ≤ ':' > ')+fmt(threshold)+'.',i,old)
  if(r<=threshold){
   leaf[leaf.indexOf(old)]=merged
   add(3,'Gộp thành mục có N = '+merged.n+' và tâm '+merged.ls+' / '+merged.n+' ≈ '+fmt(center(merged))+'.',i,merged)
  }else{
   leaf.push(one)
   add(3,'Vượt ngưỡng. Thêm mục mới có tâm '+x+' vào lá '+(j+1)+'.',i,one)
   if(leaf.length>2){
    const sorted=[...leaf].sort((a,b)=>center(a)-center(b)),seeds=[sorted[0],sorted.at(-1)]
    leaves.splice(j,1,...seeds.map(s=>leaf.filter(c=>closest(seeds,center(c))===s)))
    add(4,'Tách lá tại hai tâm xa nhất là '+fmt(center(seeds[0]))+' và '+fmt(center(seeds[1]))+'. Phân lại từng mục theo tâm gần hơn.',i,one)
   }
  }
 })
 return out
}
}
models[110]=(d,{threshold},k,{state:{leaves,xs,i,focus}})=>{
 setup(d,'Kéo núm vàng đổi T. Chạm cụm con để xem mẫu đầu tiên.',50,.57)
 const cursor=i<0?0:i
 xs.forEach((v,j)=>{
  const x=(j-3.5)*1.31
  d.box(x,.21,-2.23,1.16,.42,.86,j===cursor?yellow:j<cursor?teal:slate)
  tag(d,x,.55,-2.23,v,j===cursor?yellow:dark)
 })
 d.cyl(0,.35,-.91,.6,.7,deep)
 tag(d,0,.86,-.91,'N '+sum(leaves.flat().map(c=>c.n)),light)
 const n=leaves.flat().length,w=10.72/(n+.35*(leaves.length-1)||1)
 let start=-5.36
 leaves.forEach((leaf,j)=>{
  if(!leaf.length)return
  const x=start+leaf.length*w/2
  d.line([0,.52,-.91],[x,.52,.12],.056,slate)
  d.box(x,.2,.56,leaf.length*w,.39,1.66,deep)
  leaf.forEach((c,h)=>{
   const xx=start+(h+.5)*w
   const g=d.group(xx,.37,.72,{id:'cf'+c.values[0],name:'Mẫu '+c.values.join(', '),click:()=>{
    const frames=lessons[110].sim({threshold,reverse:+(xs[0]!==0)})
    d.jump(frames.findIndex(f=>f.state.leaves.flat().some(o=>o.values.includes(c.values[0]))))
   }})
   d.box(0,.31,0,Math.min(2.4,w-.15),.62,1.1,focus===c?yellow:palette[j%5],g)
   tag(d,0,.85,-.17,fmt(center(c),1),focus===c?yellow:light,g,.435)
   tag(d,0,.5,.55,'N '+c.n,dark,g,.39)
  })
  start+=(leaf.length+.35)*w
 })
 rail(d,2.41,.5,2,threshold,'threshold','T')
}

lessons[111]={
family:cluster,alias:'OPTICS · reachability plot',title:'Thứ tự mật độ OPTICS',
intro:'Các thung lũng trên biểu đồ tiếp cận cho thấy những vùng điểm dày. OPTICS cho phép thử nhiều độ cao cắt trên cùng một thứ tự.',
steps:['Tính khoảng cách lõi đến láng giềng thứ m, tính cả chính điểm đang xét.','Cập nhật khoảng cách tiếp cận của các điểm chưa xử lý.','Lấy điểm có giá trị nhỏ nhất và thử cắt ở ngưỡng ε.'],
code:['N = các điểm trong bán kính 4','core(p) = d thứ m trong N','r = max(core(p), d(p,q))','R(q) = min(R(q), r)','lấy điểm có R nhỏ nhất, rồi cắt'],
detail:deepText([
'OPTICS (Ankerst và cộng sự, SIGMOD 1999) sinh một thứ tự xử lý và khoảng cách tiếp cận R cho từng điểm. Ở đây bán kính tìm kiếm tối đa là 4. Điểm có ít hơn m mẫu trong bán kính đó không có khoảng cách lõi hữu hạn và không thể mở rộng vùng. Dấu ∞ ứng với giá trị chưa xác định.',
'Bước 1. Với m = 3, các điểm 0, 1, 2, 5, 8, 9, 10, 16 lần lượt mang tên A đến H. Bắt đầu từ A có R chưa xác định. Ba khoảng cách đầu là 0, 1, 2 nên core(A) = 2. Bao gồm chính điểm đang xét trong bước đếm.',
'Bước 2. R(B) = max(2, 1) = 2 và R(C) = max(2, 2) = 2. Phá hòa theo chỉ số nên B được chọn trước. Khi đó core(B) = 1 và R(C) giảm từ 2 xuống min(2, max(1, 1)) = 1.',
'Bước 3. Tại ε = 2, khi R vượt ngưỡng, chỉ mở cụm mới nếu core ≤ ε. Nếu cả hai đều vượt ngưỡng, đánh dấu nhiễu. Nếu R ≤ ε, nối điểm vào cụm đang mở. Đây là cách trích cụm theo ngưỡng kiểu DBSCAN, khác cách trích theo độ dốc ξ.',
'Bài tập. Cắt ở 2 rồi nâng lên 3. Tại 2, ABC và EFG là hai cụm, D và H là nhiễu. Tại 3, D nối hai vùng, còn H vẫn đứng riêng. Việc thay độ cao cắt không làm thay đổi thứ tự OPTICS.'
]),
quiz:['R cũ bằng 5. Điểm lõi có core = 2 và cách mẫu đang xét 3. R mới bằng bao nhiêu?',['2','3','5'],1,'Ứng viên là max(2, 3) = 3. Giữ min(5, 3) = 3.'],
params:[param('cut','Ngưỡng ε',2,1,4,.5),param('minPts','m',3,2,4)],
sim({cut,minPts}){
 const xs=[0,1,2,5,8,9,10,16],ids=range(8),core=xs.map(x=>xs.map(v=>Math.abs(v-x)).filter(a=>a<=4).sort((a,b)=>a-b)[minPts-1]??Infinity)
 const R=ids.map(()=>Infinity),order=[],out=[],str=x=>isFinite(x)?fmt(x):'∞'
 let clusters=0
 const tags=[]
 function add(line,msg,i=-1){
  out.push(trace(line,msg,['Xét '+order.length+'/8','ε '+fmt(cut),tags.length?'Cụm '+clusters:'m '+minPts],{xs,core,R:[...R],order:[...order],tags:[...tags],i}))
 }
 add(0,'Bán kính tìm kiếm 4. Dấu ∞ chỉ khoảng cách tiếp cận chưa xác định. Kéo vạch vàng để đổi ngưỡng cắt.')
 while(order.length<8){
  const i=ids.filter(j=>!order.includes(j)).reduce((a,b)=>R[a]<=R[b]?a:b)
  order.push(i)
  add(1,'Chọn '+labels[i]+' = '+xs[i]+'. R = '+str(R[i])+', khoảng cách lõi thứ '+minPts+' là '+str(core[i])+'.',i)
  if(isFinite(core[i]))for(const j of ids){
   const dist=Math.abs(xs[i]-xs[j]),r=Math.max(dist,core[i])
   if(!order.includes(j)&&dist<=4&&r<R[j]){
    const old=R[j];R[j]=r
    add(3,'Từ '+labels[i]+' đến '+labels[j]+', R mới = min('+str(old)+', max('+core[i]+', '+dist+')) = '+r+'.',j)
   }
  }
 }
 for(const i of order){
  if(R[i]>cut)tags.push(core[i]<=cut?++clusters:0)
  else tags.push(clusters)
 }
 add(4,'Cắt ở '+fmt(cut)+' cho '+clusters+' cụm, '+tags.filter(t=>!t).length+' điểm nhiễu. Cột xám là nhiễu.')
 return out
}
}
models[111]=(d,{cut},k,{state:{xs,R,order,tags,i}})=>{
 setup(d,'Kéo vạch vàng lên xuống để thay ngưỡng cắt ε.',32,.86)
 const seq=order.concat(range(8).filter(j=>!order.includes(j)))
 seq.forEach((j,t)=>{
  const x=(t-3.5)*1.31,y=isFinite(R[j])?.59*R[j]:2.89
  const c=tags.length?(tags[t]?palette[tags[t]-1]:slate):i===j?yellow:t<order.length?teal:slate
  d.box(x,y/2+.11,-.71,1.02,y,1.57,c)
  tag(d,x,y+.44,-.71,isFinite(R[j])?R[j]:'∞',light)
  tag(d,x,.35,1.66,labels[j]+'·'+xs[j],dark)
 })
 const g=d.group(0,.11+.59*cut,.39,{name:'Ngưỡng ε',plane:'xy',click:()=>d.set('cut',cut===4?1:cut+.5),drop:(X,Y)=>d.set('cut',(Y-.11)/.59)})
 d.box(0,0,0,10.84,.098,.16,yellow,g);d.cyl(-5.32,0,0,.22,.34,yellow,g)
 tag(d,-5,.39,0,'ε '+fmt(cut),yellow,g)
}
const gaussian=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)
lessons[112]={
family:cluster,alias:'KDE · Kernel density estimation',title:'Ước lượng mật độ hạt nhân',
intro:'Đặt một đường chuông trên mỗi quan sát. Khi cộng và chuẩn hóa các đường này, ta có một ước lượng mật độ liên tục.',
steps:['Đổi khoảng cách từ x tới mỗi mẫu thành số lần băng thông h.','Tính giá trị hạt nhân Gauss tại từng khoảng cách đã chuẩn hóa.','Chia tổng cho n × h để diện tích toàn đường cong bằng 1.'],
code:['zᵢ = (x − xᵢ) / h','K(zᵢ) = exp(−zᵢ²/2) / √(2π)','f̂(x) = Σ K(zᵢ) / (nh)'],
detail:deepText([
'KDE là phương pháp phi tham số ước lượng mật độ xác suất. Với n quan sát và băng thông h dương, đặt một hạt nhân Gauss có độ lệch chuẩn h tại từng quan sát. Hệ số 1/h bù lại sự thay đổi độ rộng để diện tích mỗi hạt nhân sau khi co giãn vẫn bằng 1.',
'Bước 1. Với các mẫu −2, 0, 2, điểm truy vấn x = 1 và h = 1, khoảng cách có dấu sau chuẩn hóa là 3, 1, −1.',
'Bước 2. K(3) = exp(−4,5)/√(2π) ≈ 0,004432 và K(1) = K(−1) ≈ 0,241971. Tổng ba giá trị bằng 0,488373.',
'Bước 3. Chia tổng cho 3 × 1 được mật độ 0,162791. Đây là giá trị trên một đơn vị trục x. Xác suất của một khoảng là tích phân mật độ trên khoảng đó. Với khoảng rất ngắn rộng 0,02 quanh 1, xấp xỉ là 0,02 × 0,162791 ≈ 0,00326.',
'Bài tập. Giảm h xuống 0,5. Các đối số trở thành 6, 2, −2 và mật độ tại 1 giảm còn khoảng 0,07199. Băng thông nhỏ cho phép thấy cấu trúc cục bộ nhưng dễ phản ánh nhiễu. Khi làm việc với dữ liệu mới, có thể chọn h bằng xác thực chéo.'
]),
quiz:['Với n = 3 và h = 0,5, phải chia tổng ba K cho số nào?',['1,5','3','6'],0,'Mẫu số là n × h = 3 × 0,5 = 1,5.'],
params:[param('x','Điểm x',1,-4,4,.25),param('h','Băng thông',1,.5,2,.25)],
sim({x,h}){
 const xs=[-2,0,2],terms=xs.map(v=>gaussian((x-v)/h)),density=sum(terms)/(3*h),out=[]
 const add=(line,msg,j=-1)=>out.push(trace(line,msg,['h '+fmt(h),'x '+fmt(x),line===2?'f̂ '+fmt(density,5):'n = 3'],{xs,terms,density,j}))
 add(0,'Ba chuông tại −2, 0, 2. Đường vàng cho mật độ sau khi cộng và chia cho 3h.')
 xs.forEach((v,j)=>{
  const z=(x-v)/h
  add(0,'Mẫu '+fmt(v)+'. z = ('+fmt(x)+' − ('+fmt(v)+')) / '+fmt(h)+' = '+fmt(z)+'.',j)
  add(1,'K('+fmt(z)+') = exp(−'+fmt(z*z/2)+') / √(2π) ≈ '+fmt(terms[j],7)+'.',j)
 })
 add(2,'f̂('+fmt(x)+') = '+fmt(sum(terms),6)+' / (3 × '+fmt(h)+') ≈ '+fmt(density,6)+'.')
 return out
}
}
models[112]=(d,{x,h},k,{state:{xs,density,j}})=>{
 setup(d,'Kéo cọc cam để đọc mật độ ở một điểm khác.',31,.92)
 const X=v=>v*1.25,Y=v=>.23+v*9.1
 const points=range(49).map(i=>i/6-4)
 xs.forEach((v,i)=>{
  const z=-2.04+i*.95
  polyline(d,points.map(t=>[X(t),Y(gaussian((t-v)/h)/(3*h)),z]),i===j?red:palette[i],.044)
  tag(d,X(v),.35,z,v,palette[i])
 })
 polyline(d,points.map(t=>[X(t),Y(sum(xs.map(v=>gaussian((t-v)/h)))/(3*h)),1.04]),yellow,.066)
 d.box(0,.125,1.85,10.61,.25,.71,dark)
 const g=d.group(X(x),0,1.85,{id:'density',name:'Điểm x',drop:X=>d.set('x',X/1.25),click:()=>d.set('x',x===4?-4:x+.25)})
 d.cyl(0,.33,0,.29,.25,red,g)
 d.line([0,.16,-.81],[0,Y(density),-.81],.083,red,g)
 d.ball(0,Y(density),-.81,.163,red,g)
 tag(d,0,Y(density)+.51,-.81,fmt(density,4),light,g)
 tag(d,0,.25,.79,'x '+fmt(x),yellow,g)
}

// Symmetric Jacobi rotations. Eigenvectors are columns of Q.
function eigen(M){
 const ids=range(M.length),A=M.map(r=>[...r]),Q=ids.map(i=>ids.map(j=>+(i===j)))
 for(let n=0;n<350;n++){
  let p=0,q=1
  for(const i of ids)for(const j of ids)if(j>i&&Math.abs(A[i][j])>Math.abs(A[p][q])){p=i;q=j}
  if(Math.abs(A[p][q])<1e-12)break
  const a=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(a),s=Math.sin(a)
  for(const mat of [A,Q])for(const i of ids){
   const x=mat[i][p],y=mat[i][q]
   mat[i][p]=c*x-s*y;mat[i][q]=s*x+c*y
  }
  for(const j of ids){
   const x=A[p][j],y=A[q][j]
   A[p][j]=c*x-s*y;A[q][j]=s*x+c*y
  }
 }
 return ids.map(j=>({value:A[j][j],v:Q.map(r=>r[j]*(Q[0][j]>0?-1:1))})).sort((a,b)=>a.value-b.value)
}
function mds(D,dims){
 const squares=D.map(row=>row.map(x=>x*x)),avg=squares.map(mean),all=mean(avg)
 const B=squares.map((row,i)=>row.map((v,j)=>(avg[i]+avg[j]-all-v)/2))
 const pairs=eigen(B).reverse()
 const coords=D.map((_,i)=>pairs.slice(0,dims).map(({value,v})=>v[i]*Math.sqrt(Math.max(0,value))))
 return {B,pairs,coords,avg,all}
}
const distances=X=>X.map(p=>X.map(q=>norm(sub(p,q))))
function pathLab(d,X,edges,coords,click,active=[]){
 const maxX=Math.max(...X.map(p=>Math.abs(p[0])))||1,maxZ=Math.max(...X.map(p=>Math.abs(p[1])))||1
 const x=i=>-2.94+X[i][0]*1.87/maxX,z=i=>1.72*X[i][1]/maxZ
 for(const [i,j] of edges){
  const hit=active.some((a,k)=>k&&((a===i&&active[k-1]===j)||(a===j&&active[k-1]===i)))
  d.line([x(i),.37,z(i)],[x(j),.37,z(j)],hit?.105:.06,hit?yellow:steelColor)
 }
 d.box(2.73,.14,0,5.02,.26,4.83,dark)
 d.line([.49,.33,0],[4.99,.33,0],.037,slate)
 const maxC=Math.max(...coords.map(p=>Math.abs(p[0])))||1
 coords.forEach((r,i)=>{
  const c=palette[i%5],highlight=active.includes(i)
  const g=d.group(x(i),.37,z(i),click(i))
  d.ball(0,0,0,.244,highlight?yellow:c,g)
  tag(d,0,.53,0,labels[i],highlight?yellow:dark,g,.4)
  const h=d.group(2.74+r[0]*1.95/maxC,.53,(r[1]||0)*.87,{id:'v'+i,...click(i)})
  d.ball(0,0,0,.195,c,h)
  tag(d,0,i%2?.46:-.02,i%2?-.34:.55,labels[i],light,h,.39)
 })
}
const steelColor='#81aab8'
lessons[113]={
family:reduce,alias:'Classical MDS · Multidimensional scaling',title:'Khôi phục tọa độ bằng MDS',
intro:'Cho khoảng cách giữa bốn góc sân nhưng chưa biết tọa độ. MDS cổ điển dựng lại hình từ ma trận khoảng cách.',
steps:['Bình phương từng khoảng cách giữa các cặp.','Trừ trung bình theo hàng và cột, cộng trung bình toàn bảng rồi nhân −½.','Lấy véc-tơ riêng nhân căn trị riêng dương để tạo tọa độ.'],
code:['Δᵢⱼ = dᵢⱼ²','Bᵢⱼ = −½(Δᵢⱼ − rᵢ − rⱼ + g)','B = VΛVᵀ','Y = Vₚ √Λₚ','d̂ᵢⱼ = ‖Yᵢ − Yⱼ‖'],
detail:deepText([
'MDS cổ điển tìm một cấu hình có tâm ở gốc. Nếu Y đã được căn giữa, tích vô hướng B = YYᵀ xác định dᵢⱼ² = Bᵢᵢ + Bⱼⱼ − 2Bᵢⱼ. Phép căn giữa kép B = −½HΔH với H = I − 11ᵀ/n loại các hạng phụ thuộc riêng hàng hoặc cột.',
'Bước 1. Bốn điểm A, B, C, D theo thứ tự quanh hình chữ nhật 4 × 2. Hàng A của ma trận bình phương khoảng cách là [0, 16, 20, 4]. Trung bình mỗi hàng và trung bình chung đều bằng 10.',
'Bước 2. BAA = −½(0 − 10 − 10 + 10) = 5. BAB = −½(16 − 10 − 10 + 10) = −3. Phân rã đối xứng cho hai trị riêng dương là 16 và 4.',
'Bước 3. Với hai chiều có thể chọn A = (−2, −1), B = (2, −1), C = (2, 1), D = (−2, 1). Tịnh tiến, quay hoặc phản chiếu không làm đổi các khoảng cách. Mô hình có thể đảo chiều trục.',
'Bài tập. Giữ một chiều. Trục dài bảo toàn AB = 4 nhưng khoảng cách AD từ 2 về 0. Tỷ lệ tổng trị riêng dương được giữ là 16/20 = 80%. Đây là tỷ lệ năng lượng phổ, không phải phần trăm số khoảng cách được bảo toàn. Với dữ liệu phi Euclid, trị riêng âm đáng kể cho thấy không thể khôi phục chính xác bằng tọa độ Euclid.'
]),
quiz:['Khi trị riêng bằng 16, cột véc-tơ riêng chuẩn hóa được nhân với bao nhiêu?',['16','4','8'],1,'Nhân với √16 = 4 để tích vô hướng của tọa độ mới có đúng trị riêng 16.'],
params:[param('width','Cạnh AB',4,3,5,.5),opts('dim','Số chiều','2D','1D')],
sim({width:w,dim}){
 const X=[[-w/2,-1],[w/2,-1],[w/2,1],[-w/2,1]],D=distances(X),{B,pairs,coords,all}=mds(D,2-dim),Y=distances(coords)
 const kept=sum(pairs.slice(0,2-dim).map(a=>a.value))/(w*w+4)
 const msgs=['Hàng A sau bình phương là [0, '+fmt(w*w)+', '+fmt(w*w+4)+', 4]. Trung bình bằng '+fmt(all)+'.',
 'B(A,B) = −½('+fmt(w*w)+' − '+fmt(all)+' − '+fmt(all)+' + '+fmt(all)+') = '+fmt(B[0][1])+'.',
 'Hai trị riêng dương là '+fmt(pairs[0].value)+' và '+fmt(pairs[1].value)+'. Các trị riêng còn lại bằng 0.',
 'Nhân cột riêng đầu với √'+fmt(w*w)+' = '+fmt(w)+'. Tọa độ đầu của A bằng '+fmt(coords[0][0])+'.',
 'Sau khi giữ '+(2-dim)+' chiều, AB = '+fmt(Y[0][1])+', AD = '+fmt(Y[0][3])+'. Giữ '+fmt(100*kept,1)+'% tổng trị riêng dương.']
 return msgs.map((msg,line)=>trace(line,msg,['AB '+fmt(w),'AD 2','Giữ '+(2-dim)+'D'],{X,coords,B,D,Y}))
}
}
models[113]=(d,{width:w,dim},k,{state:{X,coords}})=>{
 setup(d,'Kéo núm thay cạnh AB. Nhấn một đỉnh để đổi 1D hoặc 2D.',51,.45)
 const x=i=>-2.85+X[i][0]*.85,z=i=>X[i][1]*1.57-.22
 const xx=i=>2.85+coords[i][0]*.85,zz=i=>(coords[i][1]||0)*1.57-.22
 d.box(2.83,.12,-.29,5.25,.23,4.49,dark)
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  d.line([x(i),.46,z(i)],[x(j),.46,z(j)],.079,slate)
  if(i===0||!dim)d.line([xx(i),.46,zz(i)],[xx(j),.46,zz(j)],.085,teal)
  const g=d.group(x(i),.46,z(i),{name:'Đổi số chiều',click:()=>d.set('dim',1-dim)})
  d.ball(0,0,0,.26,palette[i],g);tag(d,0,.57,0,labels[i],dark,g)
  if(!dim||i<2){
   d.ball(xx(i),.46,zz(i),.26,palette[i])
   tag(d,xx(i),1,zz(i),dim?['A,D','B,C'][i]:labels[i],light)
  }
 }
 if(k===0)d.line([x(0),.45,z(0)],[x(2),.45,z(2)],.05,yellow)
 if(k===1){
  d.line([x(0),.49,z(0)],[-2.85,.49,-.22],.075,yellow)
  d.line([x(1),.49,z(1)],[-2.85,.49,-.22],.075,yellow)
  d.ball(-2.85,.49,-.22,.15,red)
 }
 if(k===2){
  d.line([.42,.3,-.22],[5.28,.3,-.22],.035,yellow)
  d.line([2.85,.3,-2.27],[2.85,.3,1.83],.035,blue)
 }
 if(k===3)tag(d,2.85,.51,-.22,'√λ₁ = '+fmt(w),yellow)

 rail(d,2.48,3,5,w,'width','AB',-4.95,-.73)
 tag(d,2.8,.42,2.37,'MDS · '+(dim?'1D':'2D'),light)
}
const arc=[[-1,-1],[-1,0],[-1,1],[0,1],[1,1],[1,0],[1,-1]]
lessons[114]={
family:reduce,alias:'Isomap · Geodesic embedding',title:'Khoảng cách dọc mặt với Isomap',
intro:'Hai đầu chữ U ở gần nhau trong không gian nhưng cách xa nếu đi theo đường cong. Isomap thay khoảng cách thẳng bằng độ dài đường đi.',
steps:['Nối các mẫu có khoảng cách không vượt bán kính r.','Tìm đường ngắn nhất cho mọi cặp bằng Floyd–Warshall.','Chạy MDS trên bảng khoảng cách đường đi để trải hình xuống một trục.'],
code:['Gᵢⱼ = dᵢⱼ nếu dᵢⱼ ≤ r, ngược lại ∞','với mỗi đỉnh trung gian k','    Dᵢⱼ = min(Dᵢⱼ, Dᵢₖ + Dₖⱼ)','B = −½ H D² H','Y = √λ₁ v₁'],
detail:deepText([
'Isomap (Tenenbaum, de Silva và Langford, Science 2000) coi khoảng cách đường đi ngắn nhất trong đồ thị lân cận là xấp xỉ khoảng cách trắc địa trên đa tạp. Cạnh mang độ dài Euclid, nên một bước chéo có giá khác bước ngang.',
'Bước 1. Bảy mẫu chạy từ A đến G quanh chữ U, mỗi hai điểm liên tiếp cách nhau 1. Hai đầu A và G cách thẳng 2. Với bán kính 1,1, chỉ các điểm kế tiếp được nối.',
'Bước 2. Ban đầu D(A,C) vô hạn. Cho phép đi qua B, thu được min(∞, 1 + 1) = 2. Sau khi xét các đỉnh trung gian còn lại, đường A → B → C → D → E → F → G có chiều dài 6.',
'Bước 3. Chạy MDS cổ điển với bình phương từng phần tử của ma trận đường đi. Vì đây là đường thẳng khi trải ra, một tọa độ đủ để biểu diễn −3, −2, −1, 0, 1, 2, 3. Trị riêng lớn nhất là tổng các bình phương, bằng 28.',
'Bài tập. Đặt r = 2. Cạnh A–G xuất hiện, làm đường ngắn nhất giảm từ 6 còn 2. Đồ thị có lối tắt và phép nhúng một chiều có thể méo. Nếu r nhỏ hơn 1 thì các đỉnh bị tách rời. Khi đó cần xử lý thành phần liên thông trước MDS.'
]),
quiz:['Khi r = 1,1, khoảng cách đường đi từ A đến G bằng bao nhiêu?',['2','6','7'],1,'Có sáu cạnh độ dài 1 nối bảy đỉnh trên chữ U.'],
params:[param('r','Bán kính r',1.1,1,2.2,.1),opts('target','Đích','G','F','E')],
sim({r,target}){
 const t=6-target,ids=range(7),direct=distances(arc),D=direct.map(row=>row.map(v=>v<=r?v:Infinity)),edges=[]
 const path=D.map((row,i)=>row.map((x,j)=>isFinite(x)?[i,j]:[]))
 ids.forEach(i=>ids.forEach(j=>{if(i<j&&isFinite(D[i][j]))edges.push([i,j])}))
 const snapshots=[],partial=[]
 for(const b of ids){
  let updates=0,example='',via=[]
  for(const i of ids)for(const j of ids)if(D[i][j]>D[i][b]+D[b][j]+1e-10){
   D[i][j]=D[i][b]+D[b][j];path[i][j]=path[i][b].concat(path[b][j].slice(1))
   if(i<j){updates++;if(!example){via=path[i][j];example=labels[i]+labels[j]+' = '+fmt(D[i][b])+' + '+fmt(D[b][j])+' = '+fmt(D[i][j])}}
  }
  if(updates)partial.push(via)
  if(updates)snapshots.push('Qua '+labels[b]+', cải thiện '+updates+' cặp. Ví dụ '+example+'.')
 }
 const {coords,pairs}=mds(D,1),dist=D[0][t],route=path[0][t]
 const msgs=['Với r = '+fmt(r)+', đồ thị có '+edges.length+' cạnh. Độ dài thẳng A–'+labels[t]+' bằng '+fmt(direct[0][t])+'.', ...snapshots,
 'Đường '+route.map(v=>labels[v]).join(' → ')+' dài '+fmt(dist)+'. Bình phương khoảng cách này là '+fmt(dist*dist)+'.',
 'MDS có λ₁ ≈ '+fmt(pairs[0].value)+'. Sau khi trải một chiều, hai đầu đã chọn cách '+fmt(Math.abs(coords[0][0]-coords[t][0]))+'.']
 return msgs.map((msg,i)=>trace(i===0?0:i<=snapshots.length?2:i===msgs.length-2?3:4,msg,['r '+fmt(r),'Đích '+labels[t],i>snapshots.length?'D '+fmt(dist):''],{edges,coords,route,D,current:!i?[0,t]:partial[i-1]||route}))
}
}
models[114]=(d,{r},k,{state:{edges,coords,current}})=>{
 setup(d,'Kéo núm chọn bán kính. Chạm E, F hoặc G để đổi đích.',51,.43)
 pathLab(d,arc,edges,coords,i=>({name:labels[i],click:()=>i>=4?d.set('target',6-i):d.jump(0)}),current)
 rail(d,2.42,1,2.2,r,'r','r',-4.83,-.83)
 tag(d,2.83,.42,2.42,'Trục Isomap',light)
}

// Solve a small regularized neighborhood system with pivoted elimination.
function solve(M,b){
 const A=M.map((r,i)=>[...r,b[i]])
 for(let i=0;i<A.length;i++){
  let top=i
  for(let j=i+1;j<A.length;j++)if(Math.abs(A[j][i])>Math.abs(A[top][i]))top=j
  ;[A[i],A[top]]=[A[top],A[i]]
  const pivot=A[i][i]
  A[i]=A[i].map(v=>v/pivot)
  for(let j=0;j<A.length;j++)if(j!==i){
   const f=A[j][i]
   A[j]=A[j].map((v,k)=>v-f*A[i][k])
  }
 }
 return A.map(row=>row.at(-1))
}
lessons[115]={
family:reduce,alias:'LLE · Locally Linear Embedding',title:'Nhúng tuyến tính cục bộ LLE',
intro:'Nếu mỗi mẫu được dựng lại từ vài láng giềng, ta có thể tìm tọa độ mới sao cho các trọng số dựng lại ấy vẫn phù hợp.',
steps:['Chọn k láng giềng gần nhất cho mỗi điểm.','Tìm bộ trọng số tổng bằng 1 làm sai số dựng lại nhỏ nhất.','Giữ các trọng số, tìm tọa độ một chiều bằng bài toán trị riêng.'],
code:['Nᵢ = k điểm gần nhất, bỏ chính nó','C = Z Zᵀ với Zⱼ = xⱼ − xᵢ','a = (C + δI)⁻¹ 1, w = a / Σa','M = (I − W)ᵀ(I − W)','Y = véc-tơ riêng thứ hai của M'],
detail:deepText([
'LLE (Roweis và Saul, Science 2000) tìm biểu diễn thấp chiều bảo toàn quan hệ tuyến tính cục bộ. Hàng i của W có tổng 1 nên phép dựng lại không đổi sai số khi tịnh tiến đồng thời mọi điểm. Các trọng số có thể âm.',
'Bước 1. Với A = (−2, 0), B = (−1, 1), C = (0, 1,5), D = (1, 1), E = (2, 0), hai láng giềng gần nhất của C là B và D. Hai hàng của Z là (−1, −0,5) và (1, −0,5).',
'Bước 2. Cục bộ, ma trận ZZᵀ có đường chéo 1,25 và hai phần tử ngoài đường chéo −0,75. Để tránh suy biến, cộng δ = 0,01 × tr(ZZᵀ) = 0,025 vào đường chéo. Hệ số hai hàng bằng nhau nên sau chuẩn hóa thu được trọng số 0,5 và 0,5. Dựng lại C thành (0, 1), sai số bình phương bằng 0,25.',
'Bước 3. Lặp cho mọi điểm để có W. Cực tiểu ‖Y − WY‖² với tổng tọa độ bằng 0 và chuẩn bằng 1 dẫn tới ma trận M đối xứng nửa xác định dương. Véc-tơ hằng là nghiệm tầm thường ứng với trị riêng 0. Bài lấy véc-tơ kế tiếp theo thứ tự trị riêng tăng dần.',
'Bài tập. Hạ C xuống độ cao 1, vẫn chọn hai láng giềng. Trọng số 0,5 và 0,5 nay dựng lại C chính xác. Khi có nhiều láng giềng cách đều ở biên, mô hình chọn theo thứ tự chữ cái. Thử tăng k để xem liên kết xa làm thay đổi phép nhúng.'
]),
quiz:['Vì sao yêu cầu tổng trọng số mỗi hàng bằng 1?',['Để mọi trọng số dương','Để bỏ hết điểm xa','Để bất biến với tịnh tiến'],2,'Cộng cùng một véc-tơ t vào mọi điểm làm tổ hợp tăng đúng t × Σw = t, giữ nguyên sai số.'],
params:[param('height','Độ cao C',1.5,1,2.5,.25),param('k','Láng giềng k',2,2,3)],
sim({height,k}){
 const X=[[-2,0],[-1,1],[0,height],[1,1],[2,0]],D=distances(X),idx=range(5)
 const near=idx.map(i=>idx.filter(j=>j!==i).sort((a,b)=>D[i][a]-D[i][b]||a-b).slice(0,k))
 let C,delta,weights
 const W=near.map((N,i)=>{
  const rows=N.map(j=>sub(X[j],X[i])),gram=rows.map(v=>rows.map(w=>dot(v,w))),reg=.01*sum(gram.map((r,j)=>r[j]))
  const a=solve(gram.map((r,j)=>r.map((v,l)=>v+(j===l?reg:0))),N.map(()=>1)),w=a.map(v=>v/sum(a))
  if(i===2){C=gram;delta=reg;weights=w}
  return idx.map(j=>N.includes(j)?w[N.indexOf(j)]:0)
 })
 const A=W.map((row,i)=>row.map((v,j)=>+(i===j)-v)),M=idx.map(i=>idx.map(j=>sum(idx.map(l=>A[l][i]*A[l][j]))))
 const {value,v}=eigen(M)[1],coords=v.map(t=>[t])
 const reconstructed=[0,1].map(l=>dot(W[2],X.map(v=>v[l]))),error=norm(sub(reconstructed,X[2]))**2
 const msgs=['C có '+k+' láng giềng '+near[2].map(j=>labels[j]).join(', ')+'. Khoảng cách đầu là '+fmt(D[2][near[2][0]])+'.',
 'Tích vô hướng hai hàng đầu là '+fmt(C[0][1])+'. Cộng δ = 0,01 × '+fmt(delta*100)+' = '+fmt(delta)+' vào đường chéo.',
 'Trọng số của C là '+weights.map(v=>fmt(v)).join(' và ')+'. Sai số dựng lại bình phương ≈ '+fmt(error)+'.',
 'Ghép 5 hàng trọng số. Từ M = (I − W)ᵀ(I − W) được M₁₁ ≈ '+fmt(M[0][0])+'.',
 'Bỏ trị riêng 0 của véc-tơ hằng. λ₂ ≈ '+fmt(value,6)+'. Tọa độ mới của C là '+fmt(v[2])+'.']
 return msgs.map((msg,line)=>trace(line,msg,['k '+k,'C cao '+fmt(height),line>1?'Lỗi '+fmt(error):''],{X,near,coords,W,M,weights,value}))
}
}
models[115]=(d,{height,k},pos,{state:{X,near,coords,weights}})=>{
 setup(d,'Kéo C về sau để nâng điểm. Nhấn điểm khác để đổi k.',52,.44)
 const view=X.map(([a,b])=>[a,1.25-b]),edges=near[2].map(j=>[2,j])
 pathLab(d,view,edges,coords,i=>i===2?{name:'Độ cao C',drop:(x,y,z)=>d.set('height',1.25-z*1.25/1.72),click:()=>d.set('height',height>=2.5?1:height+.25)}:{name:'Đổi k',click:()=>d.set('k',5-k)},[2])
 if(pos===1)near[2].forEach(i=>d.line([-2.94,.46,(1.25-height)*1.72/1.25],[-2.94+X[i][0]*.935,.46,(1.25-X[i][1])*1.72/1.25],.073,yellow))
 if(pos===2)near[2].forEach((i,j)=>tag(d,-2.94+X[i][0]*.935,1.52,(1.25-X[i][1])*1.72/1.25,fmt(weights[j],2),yellow))
 if(pos===3)near.forEach((N,i)=>N.forEach(j=>{
  if(i!==2)d.line([-2.94+X[i][0]*.935,.22,(1.25-X[i][1])*1.72/1.25],[-2.94+X[j][0]*.935,.22,(1.25-X[j][1])*1.72/1.25],.043,slate)
 }))
 tag(d,-2.99,.39,2.56,'C và '+k+' láng giềng',light)
 tag(d,2.64,.39,2.56,'Trục LLE',light)
}
lessons[116]={
family:'Bất thường, gợi ý và luật kết hợp',alias:'Item-based collaborative filtering · adjusted cosine',title:'Gợi ý theo độ giống giữa phim',
intro:'Mai chưa xem phim D. Dùng đánh giá của những người đã xem cả bốn phim để đo xem D giống các phim A, B, C đến đâu.',
steps:['Trừ trung bình riêng từng người để giảm khác biệt trong cách chấm.','Tính cosine hiệu chỉnh trên những người đã chấm cả hai phim.','Chọn k phim có độ giống tuyệt đối cao nhất để dự đoán điểm D.'],
code:['bᵤ = trung bình điểm đã biết của u','vᵤᵢ = rᵤᵢ − bᵤ','sᵢD = (vᵢᵀvD) / (‖vᵢ‖‖vD‖)','N = top k theo |sᵢD|','r̂D = b + Σ sᵢD(rᵢ−b) / Σ |sᵢD|'],
detail:deepText([
'Lọc cộng tác theo mục dựa trên quan hệ giữa các sản phẩm. Mỗi cặp phim dùng giao những người đã chấm cả hai phim. Cosine hiệu chỉnh trừ trung bình điểm của từng người trên các ô họ đã chấm. Mô hình chọn láng giềng theo độ lớn tuyệt đối để dùng cả các quan hệ ngược chiều.',
'Bước 1. Mai chấm A, B, C lần lượt 5, 1, 3. Ô D chưa có điểm nên trung bình của Mai là 3. Ba người khác chấm đủ bốn phim. An chấm [5, 2, 1, 4], Tú chấm [1, 5, 4, 2], Vy chấm [4, 1, 2, 5]. Cả ba có trung bình 3.',
'Bước 2. Trên ba người cùng xem, véc-tơ đã căn giữa cho A là (2, −2, 1) và cho D là (1, −1, 2). Tích vô hướng bằng 6, hai chuẩn là 3 và √6, vậy sAD = 6/√54 ≈ 0,8165. Tương tự sBD = −7/√54 ≈ −0,9526 và sCD = −5/6 ≈ −0,8333.',
'Bước 3. Với k = 3, dự đoán bằng 3 + [0,8165 × 2 + (−0,9526) × (−2) + (−0,8333) × 0] / (0,8165 + 0,9526 + 0,8333) ≈ 4,36. Dùng trị tuyệt đối ở mẫu số để các quan hệ trái dấu không triệt tiêu nhau.',
'Bài tập. Giảm k xuống 1. Phim B được chọn. Vì Mai chấm B dưới trung bình 2 điểm và quan hệ là âm nên dự đoán D bằng 5. Trên dữ liệu thưa, cần kiểm soát số người cùng chấm và có phương án dự phòng khi mẫu số bằng 0. Muốn đánh giá, hãy giấu những điểm có thật rồi so dự đoán với điểm gốc.'
]),
quiz:['Độ tương tự âm nhân với độ lệch điểm âm sẽ tác động thế nào?',['Hạ dự đoán','Nâng dự đoán','Luôn bị bỏ qua'],1,'Tích của hai số âm là số dương, nên phần đóng góp đẩy dự đoán lên trên mức cơ sở.'],
params:[param('rating','Mai chấm A',5,1,5),param('k','Số phim k',3,1,3)],
sim({rating,k}){
 const rows=[[rating,1,3,null],[5,2,1,4],[1,5,4,2],[4,1,2,5]],means=rows.map(r=>mean(r.filter(v=>v!==null)))
 const V=range(4).map(i=>rows.slice(1).map((r,j)=>r[i]-means[j+1]))
 const sim=V.slice(0,3).map(v=>dot(v,V[3])/(norm(v)*norm(V[3])))
 const N=range(3).sort((i,j)=>Math.abs(sim[j])-Math.abs(sim[i])).slice(0,k)
 const b=means[0],numerator=sum(N.map(i=>sim[i]*(rows[0][i]-b))),denominator=sum(N.map(i=>Math.abs(sim[i]))),prediction=b+numerator/denominator
 const out=[]
 const add=(line,msg,focus=-1)=>out.push(trace(line,msg,['k '+k,'TB '+fmt(b),line===4?'D '+fmt(prediction,2):''],{rows,sim,N,prediction,focus}))
 add(0,'Điểm nền của Mai = ('+rating+' + 1 + 3) / 3 ≈ '+fmt(b)+'. Bỏ ô D chưa biết.')
 add(1,'Ba người đã xem D có điểm nền 3. Cột D sau khi trừ nền bằng (1, −1, 2).')
 sim.forEach((s,i)=>add(2,'Phim '+labels[i]+'. Tích vô hướng '+dot(V[i],V[3])+', tích hai chuẩn '+fmt(norm(V[i])*norm(V[3]))+', cosine ≈ '+fmt(s,4)+'.',i))
 add(3,'Chọn '+N.map(i=>labels[i]).join(', ')+' theo độ lớn |s|. Tổng |s| ≈ '+fmt(denominator,4)+'.')
 add(4,'Điểm dự đoán = '+fmt(b)+' + ('+fmt(numerator,4)+') / '+fmt(denominator,4)+' ≈ '+fmt(prediction,3)+'.')
 return out
}
}
models[116]=(d,{rating,k},pos,{state:{rows,sim,N,prediction,focus},line})=>{
 setup(d,'Kéo cột Mai × A lên xuống. Nhấn điểm khác để đổi k.',57,.48)
 rows.forEach((row,j)=>{
  const z=(j-1.5)*1.26+.19
  tag(d,-4.81,.38,z,['Mai','An','Tú','Vy'][j],light)
  row.forEach((v,i)=>{
   const x=(i-1.5)*2.28+.86,missing=v===null,h=.148*(missing?line===4?prediction:0:v)+.09
   const color=i===focus?yellow:missing?red:i===3?violet:line>=3&&N.includes(i)?teal:blue
   d.box(x,.1,z,2,.2,1.12,dark)
   d.box(x,.19+h/2,z,1.84,h,.99,color)
   const g=d.group(x,.21+h,z,!j&&!i?{name:'Điểm Mai × A',id:'rate',plane:'xy',drop:(X,Y)=>d.set('rating',(Y-.3)/.148),click:()=>d.set('rating',rating===5?1:rating+1)}:{name:'Đổi k',click:()=>d.set('k',k%3+1)})
   d.box(0,.046,0,1.83,.102,.91,!i&&!j?yellow:color,g)
   tag(d,0,.23,0,missing?line===4?fmt(prediction,2):'?':v,missing?yellow:light,g,.425)
   if(!j)tag(d,x,1.46,-2.49,labels[i]+(i<3&&line>=2?' '+fmt(sim[i],2):''),dark)
  })
 })
}
})();
