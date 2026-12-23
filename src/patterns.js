// Outlier scoring, collaborative filtering and association mining.
;(()=>{
const family='Bất thường, gợi ý và luật kết hợp'
const range=n=>Array.from({length:n},(_,i)=>i)
const sum=xs=>xs.reduce((a,b)=>a+b,0),mean=xs=>sum(xs)/xs.length
const fmt=(v,n=3)=>String(+v.toFixed(n)).replace('.',',')
const step=(line,msg,stats,state)=>({line,msg,stats:stats.filter(Boolean),state})
const param=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const options=(name,label,...options)=>({name,label,value:0,options})
const ink='#173446',marine='#36677b',mint='#36c9a8',amber='#ffc258',coral='#eb7750',ice='#579fd5',violet='#b18acf',snow='#fff9de',steel='#89afbc'
const dataX=(v,max)=>10*(v/max-.5)
function plate(d,angle=39,center=.48){
 d.view(-6,angle,center,13.52);d.base()
 for(let i=-5;i<=5;i++)d.box(i,.014,0,.023,.026,5.54,'#5c909a')
 for(let i=-2;i<=2;i++)d.box(0,.014,i,10.83,.026,.023,'#5c909a')
}
function samples(d,values,top,z,neighbors=[],focus=-1){
 const x=v=>dataX(v,top)
 d.box(0,.11,z,10.76,.18,.93,ink)
 for(let j=0;j<=top;j++)d.box(x(j),.22,z,.05,.09,.79,steel)
 values.forEach((v,i)=>{
  const chosen=i===values.length-1
  const g=d.group(x(v),.39,z,chosen?{id:'query',name:'Điểm X',click:()=>d.set('x',v===top?i:v+1),drop:X=>d.set('x',(X/10+.5)*top)}:{name:'Điểm '+v,click:()=>d.jump(i+1)})
  const color=chosen?coral:i===focus?amber:neighbors.includes(i)?mint:ice
  d.cyl(0,-.14,0,.31,.13,color,g)
  d.ball(0,.19,0,chosen?.38:.29,color,g)
  d.tag(0,-.12,.82,v,.405,chosen?ink:snow,chosen?amber:ink,g)
 })
}
lessons[81]={
family,alias:'Local Outlier Factor · LOF',title:'Ngoại lệ cục bộ với LOF',
intro:'Một điểm có thể nằm xa trung tâm mà vẫn thuộc một cụm dày. LOF so sánh mật độ tại điểm đó với mật độ của các láng giềng.',
steps:['Chọn các điểm trong bán kính đến láng giềng thứ k, kể cả đồng hạng.','Mật độ tiếp cận là nghịch đảo khoảng cách tiếp cận trung bình.','LOF lớn hơn 1 nghĩa là vùng quanh X thưa hơn vùng lân cận.'],
code:['N = láng_giềng_k(X)','r(X,o) = max(d(X,o), dₖ(o))','LRD(X) = 1 / mean(r(X,o))','tỉ_số[o] = LRD(o) / LRD(X)','LOF(X) = mean(tỉ_số)'],
detail:'Local Outlier Factor (Breunig và cộng sự, SIGMOD 2000) cho điểm ngoại lệ tương đối. Phòng thí nghiệm dùng khoảng cách tuyệt đối trên một trục và tính cả X khi xác định láng giềng của những điểm khác. Mỗi điểm luôn loại chính nó khỏi danh sách. Cột phía sau biểu diễn mật độ LRD.\nGọi dₖ(o) là khoảng cách từ o tới điểm gần thứ k. Khoảng cách tiếp cận từ X tới o lấy giá trị lớn hơn giữa d(X,o) và dₖ(o). Việc dùng bán kính của o, không phải của X, giúp hạn chế tác động của các khoảng cách rất nhỏ trong một cụm. Đại lượng này có thể bất đối xứng.\nVí dụ. Với dữ liệu 0, 1, 2, 3, 4, 9 và k = 2, hai láng giềng của 9 là 4 và 3. Khoảng cách tiếp cận lần lượt là 5 và 6, nên LRD(9) = 2/11. Cả LRD(4) và LRD(3) đều bằng 2/3. LOF(9) = (2/3) / (2/11) = 11/3 ≈ 3,67.\nBài tập. Kéo X về 5, giữ k = 2. Điểm ở rìa cụm có nhất thiết được đúng 1 không?\nLời giải. LRD(5) = 2/3, LRD(4) = 2/3, LRD(3) = 1, nên LOF(5) = 1,25. Cần chọn ngưỡng theo bài toán và chi phí báo nhầm. Với dữ liệu nhiều chiều, hãy kiểm tra thang đo các đặc trưng trước khi tính khoảng cách.',
quiz:['LRD(X) = 0,2. Mật độ hai láng giềng là 0,4 và 0,8. LOF(X) bằng bao nhiêu?',['0,6','3','6'],1,'Lấy mật độ láng giềng trung bình 0,6 chia cho 0,2, được 3.'],
params:[param('x','X',9,5,11),param('k','Láng giềng k',2,2,4)],
sim({x,k}){
 const values=[0,1,2,3,4,x],out=[]
 const dist=values.map(v=>values.map(w=>Math.abs(v-w)))
 const ranks=values.map((_,i)=>range(6).filter(j=>j!==i).sort((a,b)=>dist[i][a]-dist[i][b]||a-b))
 const kth=ranks.map((r,i)=>dist[i][r[k-1]])
 const near=ranks.map((r,i)=>r.filter(j=>dist[i][j]<=kth[i]))
 const reach=near.map((r,i)=>r.map(j=>Math.max(dist[i][j],kth[j])))
 const density=reach.map(r=>1/mean(r))
 const local=near[5],score=mean(local.map(i=>density[i]/density[5]))
 function add(line,msg,focus=-1){
  out.push(step(line,msg,['k = '+k,'LRD(X) '+(line>=2?fmt(density[5]):'…'),'LOF '+(line===4?fmt(score):'…')],{values,local,density,focus,score}))
 }
 add(0,'X = '+x+'. Láng giềng của X gồm '+local.map(i=>values[i]).join(', ')+'. Kéo bi màu cam để thay đổi X.')
 local.forEach(j=>add(1,'Với o = '+values[j]+', khoảng cách tiếp cận là max('+dist[5][j]+', '+kth[j]+') = '+Math.max(dist[5][j],kth[j])+'.',j))
 add(2,'LRD(X) = '+local.length+' / ('+reach[5].join(' + ')+') ≈ '+fmt(density[5])+'. Các cột cho biết mật độ tại mỗi điểm.',5)
 local.forEach(j=>add(3,'Điểm '+values[j]+' có LRD ≈ '+fmt(density[j])+'. Tỷ số với mật độ tại X là '+fmt(density[j]/density[5])+'.',j))
 add(4,'Trung bình các tỷ số cho LOF(X) ≈ '+fmt(score)+'. Thử tăng k và so sánh kết quả.')
 return out
}
}
models[81]=(d,{x},k,{state:{values,local,density,focus,score},line})=>{
 plate(d,37,.72)
 d.hint('Kéo bi cam để đổi X. Nhấn cột để xét một láng giềng.')
 samples(d,values,11,1.91,local,focus)
 values.forEach((v,i)=>{
  const px=(i-2.5)*1.88,h=2.03*density[i],active=i===focus
  const g=d.group(px,0,-1.14,{name:'Mật độ tại '+v,click:()=>d.jump(i===5?local.length+1:local.includes(i)?local.indexOf(i)+1:0)})
  d.cyl(0,.15,0,.71,.3,ink,g);d.cyl(0,.29+h/2,0,.54,h,active?amber:i===5?coral:local.includes(i)?mint:ice,g)
  d.cyl(0,.32+h,0,.55,.08,snow,g)
  d.tag(0,h+.66,0,fmt(density[i],2),.47,ink,active?amber:snow,g)
  d.tag(0,.37,.95,'x='+v,.41,snow,ink,g)
  if(active||i===5)d.line([px,.1,-.5],[dataX(v,11),.15,1.8],.046,i===5?coral:amber)
 })
 if(line===4)d.tag(3.66,2.52,-1.17,'LOF '+fmt(score,2),.52,ink,amber)
}
const correction=n=>n<=1?0:2*sum(range(n-1).map(i=>1/(i+1)))-2*(n-1)/n
lessons[82]={
family,alias:'Isolation Forest · iForest',title:'Rừng cô lập',
intro:'Một điểm nằm tách biệt thường dễ bị cô lập bằng ít nhát cắt ngẫu nhiên. Rừng cô lập lấy trung bình độ sâu trên nhiều cây.',
steps:['Chia miền giá trị tại một ngưỡng ngẫu nhiên và đi theo nhánh chứa X.','Dừng khi còn một điểm hoặc đạt giới hạn độ sâu.','Hiệu chỉnh lá nhiều điểm rồi chuẩn hóa độ dài đường đi trung bình.'],
code:['lặp trên từng cây cô lập','    ngưỡng ∼ đều(min, max)','    giữ nhánh chứa X','    h = độ_sâu + c(cỡ_lá)','điểm = 2^(−mean(h) / c(8))'],
detail:'Isolation Forest (Liu, Ting và Zhou, ICDM 2008) dùng các cây nhị phân tạo bởi đặc trưng và ngưỡng chọn ngẫu nhiên. Mỗi cây trong bài dùng cả tám điểm một chiều, giới hạn độ sâu ⌈log₂8⌉ = 3 và một chuỗi số giả ngẫu nhiên cố định để có thể tua lại. Chỉ đường dẫn chứa X được dựng vì nhánh khác không ảnh hưởng đến điểm của X.\nGọi Hₙ = 1 + 1/2 + … + 1/n. Với m > 1, đặt c(m) = 2Hₘ₋₁ − 2(m − 1)/m và c(1) = 0. Đây là độ dài kỳ vọng dùng để ước lượng phần đường đi còn thiếu khi dừng sớm ở một lá chứa m điểm.\nVí dụ. Với n = 8, c(8) ≈ 3,436. Nếu X đi qua ba phép chia và lá còn hai điểm, h = 3 + c(2) = 4. Nếu mọi cây đều cô lập X ngay ở nhát cắt đầu, điểm xấp xỉ 2^(−1/3,436) = 0,817. Điểm gần 1 biểu thị đường đi ngắn.\nBài tập. Điểm bằng bao nhiêu khi độ dài trung bình đúng bằng c(8)?\nLời giải. Thay vào công thức được 2⁻¹ = 0,5. Con số này là điểm chuẩn của cách chuẩn hóa, không phải xác suất X là ngoại lệ. Khi triển khai, chọn ngưỡng bằng dữ liệu kiểm định và ưu tiên nghiệp vụ.',
quiz:['Với cùng cỡ mẫu, điểm nào thường nhận điểm bất thường lớn hơn?',['Điểm có đường đi ngắn','Điểm có đường đi dài','Điểm có nhiều láng giềng'],0,'Số mũ âm của điểm bất thường giảm khi độ dài đường đi trung bình tăng.'],
params:[param('x','X',14,7,15),param('trees','Số cây',5,3,7)],
sim({x,trees}){
 const values=[0,1,2,3,4,5,6,x],out=[],lengths=[]
 const add=(line,msg,tree,trace=[])=>{
  const score=lengths.length?2**(-mean(lengths)/correction(8)):null
  out.push(step(line,msg,['X = '+x,'Cây '+lengths.length+'/'+trees,'Điểm '+(score?fmt(score):'…')],{values,tree,trace:[...trace],lengths:[...lengths],score}))
 }
 add(0,'Tám điểm, mỗi cây cao tối đa ba tầng chia. Các cây dùng hạt giống cố định để có thể phát lại.',0)
 for(let j=0;j<trees;j++){
  let seed=(20837+18731*j)>>>0,remain=values,trace=[]
  while(trace.length<3&&remain.length>1){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   const threshold=remain[0]+(seed+.5)/4294967296*(x-remain[0])
   const next=remain.filter(v=>v>=threshold)
   trace.push({threshold,size:next.length})
   add(2,'Cây '+(j+1)+' chia tại '+fmt(threshold)+'. Nhánh chứa X còn '+next.length+' điểm.',j,trace)
   remain=next
  }
  const h=trace.length+correction(remain.length);lengths.push(h)
  add(3,'Cây '+(j+1)+' dừng với '+remain.length+' điểm. h = '+trace.length+' + '+fmt(correction(remain.length))+' = '+fmt(h)+'.',j,trace)
 }
 add(4,'Độ dài trung bình '+fmt(mean(lengths))+'. Điểm bất thường bằng '+fmt(2**(-mean(lengths)/correction(8)))+'.',trees-1,out.at(-1).state.trace)
 return out
}
}
models[82]=(d,{trees},k,{state:{values,tree,trace,lengths,score},line})=>{
 plate(d,32,.92)
 d.hint('Kéo bi cam để đổi X. Nhấn thân cây để xem độ dài.')
 samples(d,values,15,1.96)
 range(trees).forEach(j=>{
  const x=(j-(trees-1)/2)*(10.4/trees),on=j===tree
  const g=d.group(x,0,-1.17,{name:'Cây '+(j+1),click:()=>{
   const idx=lessons[82].sim({trees,x:values[7]}).findIndex(f=>f.state.tree===j&&f.line===3)
   d.jump(idx)
  }})
  d.cyl(0,.14,0,.6,.26,on?amber:ink,g)
  d.cyl(0,.64,0,.121,.9,'#ad7445',g)
  const n=on?trace.length:Math.min(3,Math.floor(lengths[j]??0))
  for(let b=0;b<3;b++){
   const y=2.67-.58*b
   d.line([0,y,0],[-.47,y-.37,.12],.05,steel,g)
   d.line([0,y,0],[0,y-.58,0],.071,b<n?amber:steel,g)
   d.ball(-.47,y-.37,.12,.126,b<n?ice:marine,g)
   d.ball(0,y,0,.158,b<n?mint:steel,g)
  }
  d.ball(0,2.67-.58*n,0,.206,on?coral:mint,g)
  d.tag(0,.46,.77,'C'+(j+1),.45,ink,on?amber:snow,g)
  d.tag(0,3.12,0,lengths[j]===undefined?'…':fmt(lengths[j],2),.425,ink,on?amber:snow,g)
 })
 if(trace.length&&line===2){
  const t=trace.at(-1).threshold,x=dataX(t,15)
  d.box(x,.97,1.87,.066,1.68,1.22,amber)
  d.tag(x,1.55,1.91,fmt(t,2),.44,ink,amber)
 }

}

const dot=(p,q)=>sum(p.map((a,i)=>a*q[i]))
lessons[83]={
family,alias:'Matrix factorization · SGD',title:'Phân rã ma trận gợi ý',
intro:'Mai đã chấm điểm hai phim. Có thể dự đoán hai ô còn thiếu từ cách những người khác chấm các phim này không?',
steps:['Mỗi người và mỗi phim có một véc-tơ ẩn hai chiều.','Tích vô hướng dự đoán điểm. Chỉ học từ các ô đã có đánh giá.','Chỉnh cả hai véc-tơ theo sai số, rồi xếp hạng phim Mai chưa xem.'],
code:['r̂ = pᵀq','e = r − r̂','p′ = p + η(e q − λ p)','q′ = q + η(e p − λ q)','gợi_ý = argmax(pᵀq của phim mới)'],
detail:'Hàng Mai có điểm [5, 1, ?, ?], hàng An [5, 2, 5, 1] và hàng Tú [1, 5, 1, 5]. Hai dấu hỏi bị loại khỏi hàm mất mát. Biến ô trống thành điểm 0 sẽ làm sai ý nghĩa của dữ liệu.\nMỗi cặp đã chấm có mất mát ½(r − pᵀq)² + λ/2 (‖p‖² + ‖q‖²). Hạ gradient ngẫu nhiên (SGD) cập nhật p và q bằng giá trị cũ của cả hai véc-tơ. Bài này dùng η = 0,05, duyệt các ô theo hàng trong 8 lượt, không dùng hệ số chệch. Hệ số λ giúp hạn chế véc-tơ có độ lớn quá cao.\nKhởi tạo ba người lần lượt bằng (1, 0,5), (1, 0,5), (0,5, 1). Bốn phim lần lượt có véc-tơ (1, 0,5), (0,5, 1), (0,9, 0,4), (0,4, 0,9). Hai chiều ẩn được học từ đánh giá. Không nên tự gán tên thể loại cho từng chiều.\nVí dụ. Mai chấm phim 1 là 5. Dự đoán đầu tiên là 1 × 1 + 0,5 × 0,5 = 1,25. Với λ = 0,02, sai số 3,75 đưa tọa độ đầu của p lên 1 + 0,05 × (3,75 − 0,02) = 1,1865.\nBài tập. Tính tọa độ thứ hai của p sau cùng bước cập nhật. Có thể dùng sai số huấn luyện để bảo đảm chất lượng xếp hạng không?\nLời giải. Tọa độ đó là 0,5 + 0,05 × (3,75 × 0,5 − 0,02 × 0,5) = 0,59325. Cần đánh giá trên điểm chưa dùng để huấn luyện. Với mục tiêu xếp hạng, có thể dùng Recall@K hoặc NDCG@K trên tập kiểm định chia theo thời gian.',
quiz:['Mai chưa chấm phim 3. Ô này đóng góp bao nhiêu lần vào cập nhật mỗi lượt?',['Một lần với điểm 0','Một lần với điểm trung bình','Không lần nào'],2,'Mô hình chỉ cập nhật từ các đánh giá đã quan sát. Điểm phim 3 của Mai được suy ra từ các véc-tơ ẩn.'],
params:[param('rating','Mai · Phim 1',5,1,5),options('reg','λ','0,02','0,2','0')],
sim({rating,reg}){
 const R=[[rating,1,null,null],[5,2,5,1],[1,5,1,5]],P=[[1,.5],[1,.5],[.5,1]],Q=[[1,.5],[.5,1],[.9,.4],[.4,.9]]
 const lambda=[.02,.2,0][reg],eta=.05,seen=[],out=[]
 R.forEach((row,u)=>row.forEach((r,i)=>{if(r!==null)seen.push([u,i,r])}))
 const add=(line,msg,epoch,focus=false)=>{
  const predictions=[dot(P[0],Q[2]),dot(P[0],Q[3])],rmse=Math.sqrt(mean(seen.map(([u,i,r])=>(r-dot(P[u],Q[i]))**2)))
  out.push(step(line,msg,['Lượt '+epoch,'RMSE '+fmt(rmse),'λ '+fmt(lambda)],{R,predictions,epoch,focus,p:[...P[0]],q:[...Q[0]],rmse}))
 }
 add(0,'Ba người, bốn phim. Các ô viền vàng là dự đoán cho hai phim Mai chưa chấm. RMSE chỉ tính trên 10 ô đã biết.',0)
 for(let epoch=1;epoch<=8;epoch++){
  for(const [u,i,r] of seen){
   const e=r-dot(P[u],Q[i]),p=P[u],q=Q[i],first=epoch===1&&!u&&!i
   if(first)add(1,'Mai chấm phim 1 là '+rating+'. Dự đoán 1,25 nên sai số e = '+fmt(e)+'.',0,true)
   P[u]=p.map((v,j)=>v+eta*(e*q[j]-lambda*v))
   Q[i]=q.map((v,j)=>v+eta*(e*p[j]-lambda*v))
   if(first)add(2,'Sau cập nhật đầu, véc-tơ Mai và phim 1 cùng bằng ('+P[0].map(x=>fmt(x,5)).join(' và ')+').',0,true)
  }
  add(3,'Hết lượt '+epoch+'. Dự đoán cho Mai ở phim 3 và 4 lần lượt là '+fmt(dot(P[0],Q[2]))+' và '+fmt(dot(P[0],Q[3]))+'.',epoch)
 }
 const [a,b]=out.at(-1).state.predictions
 add(4,Math.abs(a-b)<1e-10?'Hai phim đồng hạng.':'Gợi ý phim '+(a>b?3:4)+' vì dự đoán cao hơn '+fmt(Math.abs(a-b))+' điểm. Đây là điểm mô hình, chưa phải đánh giá thật.',8)
 return out
}
}
models[83]=(d,p,k,{state:{R,predictions,focus},line})=>{
 plate(d,57,.61)
 d.hint('Kéo nút trên cột Mai × 1 để đổi điểm. Nhấn ô dự đoán.')
 R.forEach((row,u)=>{
  const z=(u-1)*1.72
  d.tag(-4.82,.68,z,['Mai','An','Tú'][u],.52,ink,snow)
  row.forEach((r,i)=>{
   const missing=r===null,value=missing?predictions[i-2]:r,h=Math.max(.14,.21*value),x=(i-1.5)*2.27+.88
   const best=missing&&line===4&&value===Math.max(...predictions)
   const c=missing?(best?mint:amber):[ice,violet,mint][u]
   const g=d.group(x,0,z,{click:()=>missing?d.jump(11):d.jump(1),name:'Phim '+(i+1)+' · '+fmt(value,2)})
   d.box(0,.11,0,2.06,.22,1.52,missing||focus&&!u&&!i?amber:ink,g)
   d.box(0,.25+h/2,0,1.74,h,1.2,c,g)
   if(!u&&!i){
    const handle=d.group(x,.25+h,z,{id:'star',name:'Điểm phim 1',plane:'xy',click:()=>d.set('rating',r%5+1),drop:(X,Y)=>d.set('rating',(Y-.25)/.21)})
    d.box(0,.08,0,1.81,.22,1.27,amber,handle)
    d.tag(0,.36,0,r,.52,ink,snow,handle)
   }else d.tag(0,.52+h,0,missing?'≈ '+fmt(value,2):r,.48,ink,missing?c:snow,g)
   if(u===2)d.tag(x,.28,2.71,'Phim '+(i+1),.46,snow,ink)
  })
 })
}
const baskets=['ABC','AB','AC','ABC','BC','AD'],rules=[['A','B'],['B','A'],['B','C'],['AB','C']]
const contains=(basket,items)=>[...items].every(item=>basket.includes(item))
const count=items=>baskets.filter(b=>contains(b,items)).length
const joinItems=(a,b)=>[...new Set(a+b)].sort().join('')
lessons[84]={
family,alias:'Apriori · Association rules',title:'Luật kết hợp với Apriori',
intro:'Hai mặt hàng thường bán cùng nhau. Liệu một mặt hàng có thực sự xuất hiện nhiều hơn khi người mua đã chọn mặt hàng kia?',
steps:['Đếm số giỏ chứa từng tập mặt hàng và bỏ các tập dưới ngưỡng.','Ghép các tập phổ biến. Nếu một tập con bị loại, bỏ luôn ứng viên.','Tính độ hỗ trợ, độ tin cậy và lift của luật đã chọn.'],
code:['L₁ = các mặt hàng đủ ngưỡng','Cₖ = ghép và tỉa từ Lₖ₋₁','Lₖ = {S ∈ Cₖ : đếm(S) ≥ ngưỡng}','conf = đếm(X ∪ Y) / đếm(X)','lift = conf / support(Y)'],
detail:'Sáu giỏ có nội dung ABC, AB, AC, ABC, BC, AD. Các chữ A, B, C, D có thể xem là sữa, bánh mì, trứng và cà phê. Mỗi giỏ chỉ ghi có hay không có mặt hàng, không ghi số lượng.\nĐộ hỗ trợ support(S) là tỷ lệ giỏ chứa toàn bộ tập S. Nếu S là tập con của T thì mọi giỏ chứa T đều chứa S. Do đó support(T) ≤ support(S). Đây là tính chất cho phép Apriori loại nhiều ứng viên trước khi quét dữ liệu. Trong tình huống xấu nhất số tập ứng viên vẫn tăng theo hàm mũ.\nVí dụ. Ngưỡng 3 giỏ loại D ngay vòng đầu. Ba cặp AB, AC, BC đều có mặt trong 3 giỏ. Tập ABC chỉ có trong 2 giỏ nên bị loại. Với A → B, support = 3/6, confidence = 3/5 và lift = (3/5)/(4/6) = 0,9. Dù 60% người mua A có mua B, tỷ lệ này thấp hơn tỷ lệ mua B trong toàn bộ mẫu.\nBài tập. Đảo luật thành B → A. Độ tin cậy và lift có đổi không?\nLời giải. Độ tin cậy là 3/4 = 75%, nhưng lift vẫn bằng (3/4)/(5/6) = 0,9. Lift đối xứng do bằng P(A ∩ B)/(P(A)P(B)). Giá trị lớn hơn 1 chỉ báo sự đồng xuất hiện vượt mức độc lập. Sáu giỏ quá ít để kết luận quan hệ nhân quả.\nĐọc thêm Agrawal và Srikant, Fast Algorithms for Mining Association Rules, VLDB 1994.',
quiz:['Trong 6 giỏ, A có trong 5 giỏ, B trong 4 giỏ và AB trong 3. Conf(A → B)?',['60%','75%','50%'],0,'Trong 5 giỏ đã có A, có 3 giỏ chứa cả B. Độ tin cậy là 3/5 = 60%.'],
params:[param('min','Số giỏ tối thiểu',3,2,5),options('rule','Luật','A → B','B → A','B → C','AB → C')],
sim({min,rule}){
 const out=[],[a,b]=rules[rule],items=joinItems(a,b)
 const conf=count(items)/count(a),lift=conf/(count(b)/baskets.length)
 const add=(line,msg,candidates)=>{
  const freq=candidates.filter(t=>count(t)>=min)
  out.push(step(line,msg,['Ngưỡng '+min+'/6',line<3?'Đủ ngưỡng '+freq.length:'Conf '+fmt(100*conf,1)+'%',line===4?'Lift '+fmt(lift):''],{candidates,freq,items,conf,lift}))
 }
 let candidates=['A','B','C','D']
 add(0,'Đếm 6 giỏ. A có 5, B có 4, C có 4, D có 1. Giữ các mặt hàng có mặt trong ít nhất '+min+' giỏ.',candidates)
 for(let size=2;size<=4;size++){
  const prev=candidates.filter(t=>count(t)>=min)
  const next=new Set()
  for(const x of prev)for(const y of prev){
   const s=joinItems(x,y)
   if(s.length===size&&[...s].every(ch=>prev.includes(s.replace(ch,''))))next.add(s)
  }
  candidates=[...next]
  if(!candidates.length){add(1,'Không thể ghép thêm tập '+size+' mặt hàng thỏa điều kiện tập con. Dừng sinh ứng viên.',prev);break}
  add(1,'Ứng viên cỡ '+size+': '+candidates.join(', ')+'. Mọi tập con cỡ '+(size-1)+' đều đủ ngưỡng.',candidates)
  const freq=candidates.filter(t=>count(t)>=min)
  add(2,freq.length?'Giữ '+freq.join(', ')+'. Mỗi tập này xuất hiện trong ít nhất '+min+' giỏ.':'Không có ứng viên cỡ '+size+' nào đạt ngưỡng.',candidates)
  if(!freq.length)break
 }
 add(3,(count(items)>=min?'Luật đủ hỗ trợ. ':'Luật bị loại, vẫn tính để đối chiếu. ')+count(items)+' trong '+count(a)+' giỏ chứa '+a+' cũng có '+b+'. Conf = '+fmt(100*conf,1)+'%.',[a,b,items])
 add(4,'Support = '+count(items)+'/6. Lift = '+fmt(conf)+' ÷ ('+count(b)+'/6) ≈ '+fmt(lift)+'. '+(lift>1?'Cùng xuất hiện nhiều hơn mức độc lập.':lift===1?'Đúng bằng mức độc lập.':'Thấp hơn mức độc lập.'),[a,b,items])
 return out
}
}
models[84]=(d,{min,rule},k,{state:{candidates,items},line})=>{
 plate(d,41,.77)
 d.hint('Kéo đường vàng đổi ngưỡng. Chạm giỏ để chuyển luật.')
 baskets.forEach((b,i)=>{
  const x=-4.51+i*1.81
  const g=d.group(x,0,-1.59,{name:'Giỏ '+(i+1)+' · '+b,click:()=>d.set('rule',(rule+1)%rules.length)})
  d.box(0,.27,0,1.66,.54,1.72,line>=3&&contains(b,items)?amber:marine,g)
  d.box(0,.56,0,1.54,.11,1.46,ink,g)
  ;[...b].forEach((ch,j)=>{
   const t='ABCD'.indexOf(ch),xx=.46*(j-(b.length-1)/2)
   d.cyl(xx,.91,0,.206,.7,[ice,coral,mint,violet][t],g)
   d.cyl(xx,1.29,0,.205,.1,snow,g)
  })
  d.tag(0,1.71,0,b,.51,ink,line>=3&&contains(b,items)?amber:snow,g)
 })
 const w=9.92/candidates.length
 candidates.forEach((key,j)=>{
  const x=(j-(candidates.length-1)/2)*w,n=count(key)
  d.box(x,.12,1.47,w-.25,.24,1.68,ink)
  d.box(x,.27+.215*n,1.47,w-.48,.43*n,1.29,n>=min?mint:coral)
  d.tag(x,.36,2.56,key+' · '+n,.47,ink,snow)
 })
 const g=d.group(0,.27+.43*min,2.22,{name:'Số giỏ tối thiểu',plane:'xy',click:()=>d.set('min',min===5?2:min+1),drop:(X,Y)=>d.set('min',(Y-.27)/.43)})
 d.box(0,0,0,10.7,.102,.102,amber,g)
 d.cyl(-5.23,0,0,.25,.33,amber,g)
 d.tag(-5.23,.23,0,min,.44,ink,amber,g)
}

const clustering='Phân cụm và ước lượng mật độ'
const groupColor=[ice,mint,violet],positions=[0,1,2,6,7,8,12]
const nearest=(v,centers)=>centers.reduce((a,b)=>Math.abs(v-b)<Math.abs(v-a)?b:a)
lessons[91]={
family:clustering,alias:'K-medoids · PAM',title:'K-medoids với PAM',
intro:'Nếu phải chọn hai điểm giao hàng ngay tại nhà khách, vị trí trung bình có thể không hợp lệ. Medoid luôn là một mẫu có thật.',
steps:['Đo chi phí bằng tổng khoảng cách đến đại diện gần nhất.','Thử đổi mỗi đại diện với từng điểm chưa được chọn.','Chấp nhận cặp đổi giúp giảm chi phí nhiều nhất. Dừng khi không còn cải thiện.'],
code:['M = BUILD(X, k) hoặc hai điểm đầu','J(M) = Σ min |x − m|, m ∈ M','M′ = cặp đổi có J nhỏ nhất','nếu J(M′) < J(M): M = M′','nếu không: dừng'],
detail:'Partitioning Around Medoids (PAM) dùng đại diện lấy trực tiếp từ tập mẫu. Hàm mục tiêu J là tổng độ bất tương đồng tới medoid gần nhất. Chọn khoảng cách tuyệt đối trên một trục giúp tính tay. Trong ứng dụng, có thể dùng một ma trận khoảng cách cho dữ liệu không có phép lấy trung bình tự nhiên.\nBUILD chọn điểm đầu có tổng khoảng cách đến mọi mẫu nhỏ nhất. Mỗi bước sau thêm điểm làm J giảm mạnh nhất. SWAP thử mọi cặp gồm một medoid và một điểm chưa chọn. Với n = 7 và k = 2, mỗi vòng xét 2 × 5 = 10 cặp. Nếu bằng nhau, mô hình ưu tiên ứng viên xuất hiện trước.\nVí dụ. Với X = [0, 1, 2, 6, 7, 8, 12], BUILD chọn 6 vì đó là trung vị, J = 24. Thêm 1 đưa J về 11. Đổi 6 thành 7 cho J = 1 + 0 + 1 + 1 + 0 + 1 + 5 = 9.\nBài tập. Đặt hai tâm là 1 và 8. Chi phí có thay đổi so với 1 và 7 không?\nLời giải. J = 1 + 0 + 1 + 2 + 1 + 0 + 4 = 9. Có thể có nhiều lời giải đồng hạng. Vì mỗi lần đổi được nhận đều giảm nghiêm ngặt J và số tập đại diện là hữu hạn, thuật toán sẽ dừng. Tối ưu cục bộ theo phép đổi đơn chưa bảo đảm tối ưu toàn cục.',
quiz:['Với 7 điểm và 2 medoid, một vòng SWAP phải thử bao nhiêu cặp?',['5','10','14'],1,'Có 2 lựa chọn medoid bị thay và 5 điểm chưa chọn để đưa vào, nên có 2 × 5 = 10 cặp.'],
params:[param('x','Điểm cuối',12,9,15),options('init','Khởi tạo','BUILD','Hai đầu','Hai điểm đầu')],
sim({x,init}){
 const values=[...positions.slice(0,-1),x],out=[]
 const cost=m=>sum(values.map(v=>Math.abs(v-nearest(v,m))))
 const best=list=>list.reduce((a,b)=>cost(a)<=cost(b)?a:b)
 let meds=init?[0,init===1?x:1]:best(values.map(v=>[v]))
 function add(line,msg,trial=[]){
  out.push(step(line,msg,['M = '+meds.join(', '),'J = '+cost(meds),trial.length?'Thử '+cost(trial):''],{values,meds:[...meds],trial,price:cost(meds)}))
 }
 add(0,init?'Chọn hai đại diện ban đầu là '+meds.join(' và ')+'.':'BUILD chọn '+meds[0]+' làm đại diện đầu tiên vì tổng khoảng cách nhỏ nhất.')
 if(!init){
  meds=best(values.filter(v=>!meds.includes(v)).map(v=>[...meds,v]))
  add(1,'Thêm điểm '+meds[1]+' giúp chi phí còn '+cost(meds)+'. Mỗi điểm được gán cho đại diện gần nhất.')
 }
 while(true){
  const trials=meds.flatMap((_,i)=>values.filter(v=>!meds.includes(v)).map(v=>meds.map((m,j)=>i===j?v:m)))
  const next=best(trials)
  add(2,'Thử 10 phép đổi. Cặp tốt nhất sau khi đổi là '+next.join(' và ')+', chi phí '+cost(next)+'.',next)
  if(cost(next)>=cost(meds))break
  const delta=cost(meds)-cost(next)
  meds=next;add(3,'Chấp nhận phép đổi. Tổng khoảng cách giảm '+delta+' đơn vị.')
 }
 add(4,'Dừng ở hai đại diện '+meds.join(' và ')+'. Không có phép đổi đơn nào giảm được J.')
 return out
}
}
models[91]=(d,{x,init},k,{state:{values,meds,trial}})=>{
 plate(d,42,.68)
 d.hint('Kéo điểm cam để đổi dữ liệu. Nhấn đại diện để đổi khởi tạo.')
 const X=v=>dataX(v,15)
 d.line([-5.34,.18,1.94],[5.34,.18,1.94],.078,ink)
 values.forEach((v,j)=>{
  const m=nearest(v,meds),color=groupColor[meds.indexOf(m)]
  const g=d.group(X(v),.4,1.94,j===6?{name:'Điểm cuối',id:'tail',click:()=>d.set('x',x===15?9:x+1),drop:X=>d.set('x',(X/10+.5)*15)}:{name:'Đổi khởi tạo',click:()=>d.set('init',(init+1)%3)})
  d.ball(0,0,0,.28,j===6?coral:color,g)
  d.tag(0,.05,.78,v,.405,ink,snow,g)
  d.line([X(v),.31,1.67],[X(m),.6,-.72],.046,color)
 })
 meds.forEach((m,j)=>{
  const g=d.group(X(m),0,-1.1,{name:'Đổi cách khởi tạo',id:'medoid'+j,click:()=>d.set('init',(init+1)%3)})
  d.cyl(0,.16,0,.5,.31,ink,g)
  d.cyl(0,.81,0,.275,1.38,groupColor[j],g)
  d.ball(0,1.65,0,.43,groupColor[j],g)
  d.tag(0,2.29,0,m,.53,ink,amber,g)
 })
 if(trial.length){
  const changed=trial.find(c=>!meds.includes(c))
  d.cyl(X(changed),.26,-1.05,.32,.51,amber)
  d.tag(X(changed),.97,-1.05,'Thử '+changed,.45,ink,amber)
 }
}
lessons[92]={
family:clustering,alias:'K-means++ · D² sampling',title:'Khởi tạo K-means++',
intro:'Hai tâm ban đầu quá gần nhau có thể làm K-means khó tìm được cụm tốt. K-means++ ưu tiên những điểm còn ở xa các tâm.',
steps:['Chọn đều một mẫu làm tâm đầu tiên.','Với mỗi điểm, tính bình phương khoảng cách tới tâm gần nhất.','Lấy mẫu theo trọng số D², cập nhật khoảng cách rồi lặp tới khi đủ k tâm.'],
code:['C = {tâm đầu}','wᵢ = min (xᵢ − c)² với c ∈ C','r = u × Σ wᵢ','j = vị trí đầu có Σ₁ʲ wᵢ > r','thêm xⱼ vào C'],
detail:'K-means++ (Arthur và Vassilvitskii, SODA 2007) thực hiện bước gieo tâm trước các vòng gán cụm và tính trung bình của Lloyd. Mô hình cố định ba tâm, cho phép chọn mẫu đầu và phân vị ngẫu nhiên u ở lần rút thứ hai. Lần rút thứ ba dùng u = 0,55 để có thể so sánh giữa các lần chạy. Trong thuật toán gốc, các lần rút dùng số ngẫu nhiên độc lập và đều trên [0, 1).\nVí dụ. Khi tâm đầu là 0 và X = [0, 1, 2, 6, 7, 8, 12], trọng số là 0, 1, 4, 36, 49, 64, 144. Tổng bằng 298 nên xác suất chọn 12 là 144/298 ≈ 48,32%. Điểm xa nhất không nhất thiết được chọn.\nVới u = 0,5, r = 149. Tổng lũy tích qua điểm 7 là 90, qua điểm 8 là 154, nên tâm tiếp theo là 8. Khoảng cách tới tâm gần nhất phải được tính lại.\nBài tập. Tính trọng số mới của 12 và xác suất chọn nó ở lần rút cuối.\nLời giải. Với C = {0, 8}, trọng số lần lượt là 0, 1, 4, 4, 1, 0, 16. Điểm 12 có trọng số min(12², 4²) = 16 nên xác suất là 16/26 ≈ 61,54%. Thuật toán cần O(nkd) nếu lưu khoảng cách nhỏ nhất cho n mẫu d chiều và k tâm.',
quiz:['Một mẫu đã được chọn làm tâm sẽ có trọng số D² nào?',['1','Bằng trọng số cũ','0'],2,'Khoảng cách từ điểm đã chọn đến chính nó là 0. Nó không thể được chọn lại khi tổng trọng số còn dương.'],
params:[param('u','Phân vị u',.5,0,.99,.01),options('first','Tâm đầu',...positions.map(String))],
sim({u,first}){
 const out=[],centers=[positions[first]]
 const weights=()=>positions.map(v=>(v-nearest(v,centers))**2)
 let w=weights()
 function add(line,msg,selected=-1,draw=u){
  out.push(step(line,msg,['Tâm '+centers.join(', '),'Σ D² = '+sum(w),'u '+fmt(draw)],{centers:[...centers],w,selected,draw}))
 }
 add(0,'Tâm đầu là '+centers[0]+'. Chạm một cột để chọn tâm đầu khác.')
 for(let round=0;round<2;round++){
  const draw=round?.55:u
  w=weights()
  add(1,'Độ cao các cột bằng trọng số D². Tổng hiện bằng '+sum(w)+'.',-1,draw)
  const r=draw*sum(w)
  add(2,'Rút u = '+fmt(draw)+'. Mốc chọn trên phân phối tích lũy là '+fmt(r)+'.',-1,draw)
  let acc=0
  const j=w.findIndex(weight=>(acc+=weight)>r)
  add(3,'Tổng lũy tích đầu tiên vượt '+fmt(r)+' là '+acc+'. Chọn điểm '+positions[j]+'.',j,draw)
  centers.push(positions[j]);w=weights()
  add(4,round?'Ba tâm là '+centers.join(', ')+'. Đây là khởi tạo cho các bước của Lloyd.':'Thêm '+positions[j]+' rồi cập nhật D² của mọi mẫu.',j,draw)
 }
 return out
}
}
models[92]=(d,{u},k,{state:{centers,w,selected,draw}})=>{
 plate(d,35,.8)
 d.hint('Kéo núm vàng để đổi u. Chạm cột để chọn tâm đầu.')
 positions.forEach((v,i)=>{
  const x=(i-3)*1.55,h=.16+2.32*w[i]/144,chosen=centers.includes(v)
  const g=d.group(x,0,-.97,{name:'Chọn tâm '+v,click:()=>d.set('first',i)})
  d.cyl(0,.12,0,.62,.24,ink,g)
  d.cyl(0,.23+h/2,0,.48,h,i===selected?amber:chosen?mint:ice,g)
  d.tag(0,h+.56,0,w[i],.45,ink,i===selected?amber:snow,g)
  d.tag(0,.42,1,'x='+v,.41,chosen?ink:snow,chosen?mint:ink,g)
 })
 let edge=0
 w.forEach((weight,j)=>{
  const width=10*weight/sum(w)
  if(width)d.box(edge+width/2-5,.18,1.34,width,.28,.55,[ice,coral,mint,violet][j%4])
  edge+=width
 })
 d.box(dataX(draw,1),.53,1.34,.066,.62,.78,amber)
 d.box(0,.11,2.28,10.42,.19,.6,ink)
 const g=d.group(dataX(u,1),.43,2.3,{name:'Phân vị lần rút thứ hai',click:()=>d.set('u',(u+.1)%1),drop:X=>d.set('u',X/10+.5)})
 d.cyl(0,0,0,.3,.42,amber,g);d.tag(0,.04,.7,'u '+fmt(u),.43,ink,amber,g)
}
// Jacobi diagonalization of a real symmetric Laplacian; each column of V
// follows the orthogonal rotations applied to the working matrix.
function eigenpairs(matrix){
 const n=matrix.length,A=matrix.map(row=>[...row]),V=range(n).map(i=>range(n).map(j=>+(i===j)))
 for(let iter=0;iter<250;iter++){
  let a=0,b=1
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>Math.abs(A[a][b])){a=i;b=j}
  if(Math.abs(A[a][b])<1e-12)break
  const theta=.5*Math.atan2(2*A[a][b],A[b][b]-A[a][a]),c=Math.cos(theta),s=Math.sin(theta)
  for(const M of [A,V])for(let i=0;i<n;i++){
   const x=M[i][a],y=M[i][b];M[i][a]=c*x-s*y;M[i][b]=s*x+c*y
  }
  for(let j=0;j<n;j++){
   const x=A[a][j],y=A[b][j];A[a][j]=c*x-s*y;A[b][j]=s*x+c*y
  }
 }
 return range(n).map(i=>({value:A[i][i],vector:V.map(row=>row[i]*(V[0][i]>0?-1:1))})).sort((a,b)=>a.value-b.value)
}
lessons[93]={
family:clustering,alias:'Spectral clustering · Fiedler',title:'Phân cụm phổ trên đồ thị',
intro:'Hai nhóm đỉnh có thể nằm gần nhau nhưng chỉ nối bằng một cạnh yếu. Phổ của ma trận Laplace giúp tìm ra ranh giới đó.',
steps:['Biểu diễn sáu đỉnh bằng ma trận trọng số đối xứng W.','Lấy ma trận bậc D trừ W, rồi tìm véc-tơ riêng ứng với trị riêng nhỏ thứ hai.','Chia sáu tọa độ của véc-tơ đó thành hai cụm bằng K-means một chiều.'],
code:['Dᵢᵢ = Σⱼ Wᵢⱼ','L = D − W','λ₁ ≤ λ₂ ≤ … ≤ λ₆','L v₂ = λ₂ v₂','nhãn = K_means(v₂, k = 2)'],
detail:'Mô hình dùng đồ thị đường đi vô hướng gồm sáu đỉnh. Mỗi cạnh có trọng số 1 trừ cạnh được chọn có trọng số w > 0. Đồ thị luôn liên thông. Ma trận Laplace chưa chuẩn hóa L = D − W đối xứng, có các hàng cộng bằng 0 và trị riêng nhỏ nhất bằng 0.\nVới mọi véc-tơ v, vᵀLv = Σ wᵢⱼ(vᵢ − vⱼ)² khi mỗi cạnh chỉ được tính một lần. Tối thiểu biểu thức này dưới các ràng buộc ‖v‖₂ = 1 và Σvᵢ = 0 cho véc-tơ Fiedler v₂. Các đỉnh nối bằng cạnh mạnh bị phạt nhiều nếu tọa độ cách xa nhau.\nBài này giải trị riêng bằng phép quay Jacobi. Sau khi sắp xếp sáu tọa độ theo thứ tự tăng, thuật toán thử cả năm điểm chia, chọn điểm làm tổng bình phương sai số trong từng cụm nhỏ nhất. Đổi dấu cả véc-tơ không thay đổi phân hoạch tối ưu.\nVí dụ. Khi w = 1, λ₂ = 2 − 2cos(π/6) ≈ 0,268. Đồ thị đối xứng nên hai cụm là {1, 2, 3} và {4, 5, 6}. Giảm cạnh 2–3 xuống 0,1 rồi quan sát hai nhóm có kích thước khác nhau.\nBài tập. Nếu w bằng 0 chính xác, trị riêng 0 có bội số bao nhiêu?\nLời giải. Đồ thị tách thành hai thành phần liên thông, mỗi thành phần đóng góp một véc-tơ chỉ báo độc lập trong không gian nghiệm của Lv = 0. Bội số bằng 2.',
quiz:['Vì sao véc-tơ toàn số 1 là véc-tơ riêng của L với trị riêng 0?',['Mỗi hàng L có tổng bằng 0','Mọi cạnh có cùng trọng số','L có sáu hàng'],0,'Bậc của đỉnh bằng tổng trọng số các cạnh kề nên D·1 = W·1. Lấy hiệu cho L·1 = 0.'],
params:[param('weight','Trọng số',.1,.05,1,.05),options('bridge','Cạnh','2–3','3–4','4–5')],
sim({weight,bridge}){
 const edges=range(5).map(i=>i===bridge+1?weight:1)
 const degrees=range(6).map(i=>(edges[i-1]||0)+(edges[i]||0))
 const L=range(6).map(i=>range(6).map(j=>i===j?degrees[i]:Math.abs(i-j)===1?-edges[Math.min(i,j)]:0))
 const pairs=eigenpairs(L),{value,vector}=pairs[1],ordered=range(6).sort((a,b)=>vector[a]-vector[b])
 function sse(ids){const mu=mean(ids.map(j=>vector[j]));return sum(ids.map(j=>(vector[j]-mu)**2))}
 const splits=range(5).map(i=>[ordered.slice(0,i+1),ordered.slice(i+1)])
 const cost=splits.map(([a,b])=>sse(a)+sse(b)),best=cost.indexOf(Math.min(...cost)),labels=range(6).map(i=>+splits[best][1].includes(i))
 const state={edges,degrees,L,value,vector,labels}
 return [
 'Đỉnh '+(bridge+2)+' và '+(bridge+3)+' có bậc '+fmt(weight+1)+'. Kéo nút cam để thay cạnh.',
 'L có đường chéo là bậc. Cặp phần tử đối xứng cho cạnh đang xét cùng bằng −'+fmt(weight)+'.',
 'Trị riêng nhỏ nhất là 0. Trị riêng nhỏ thứ hai λ₂ ≈ '+fmt(value,4)+'.',
 'Các cột biểu diễn v₂. Mốc ngang là 0. Cột thấp hơn mốc có tọa độ âm.',
 'Phân hoạch tốt nhất có '+splits[best][0].length+' và '+splits[best][1].length+' đỉnh. Tổng sai số bình phương là '+fmt(cost[best],4)+'.'
 ].map((msg,line)=>step(line,msg,['w = '+fmt(weight),line>=2?'λ₂ '+fmt(value,4):'',line===4?'Hai cụm':''],state))
}
}
models[93]=(d,{weight,bridge},k,{state:{edges,degrees,vector,labels}})=>{
 plate(d,34,1.06)
 d.hint('Kéo nút cam sang cạnh khác. Kéo dọc nút vàng để đổi w.')
 const X=i=>(i-2.5)*1.88
 d.line([-5.18,1.5,-.8],[5.18,1.5,-.8],.035,snow)
 edges.forEach((w,j)=>{
  d.line([X(j),.47,1.65],[X(j+1),.47,1.65],.048+.107*w,j===bridge+1?coral:steel)
 })
 range(6).forEach(j=>{
  const x=X(j),c=k===4?groupColor[labels[j]]:k===3&&vector[j]<0?violet:ice
  d.cyl(x,.15,1.65,.51,.29,ink)
  d.ball(x,.54,1.65,.393,c)
  d.tag(x,.5,2.57,j+1,.44,ink,snow)
  const val=k<3?degrees[j]:vector[j],h=k<3?val*.91:1.5+val*2.12
  d.box(x,h/2,-.81,.97,h,1.19,c)
  d.tag(x,h+.33,-.81,fmt(val,2),.445,ink,snow)
 })
 const g=d.group(X(bridge+1)+.94,.54,1.65,{name:'Chọn cạnh',id:'bridge',click:()=>d.set('bridge',(bridge+1)%3),drop:X=>d.set('bridge',1+X/1.88)})
 d.ball(0,.06,0,.263,coral,g)
 d.cyl(0,1.08+weight/2,-2.2,.075,2.08+weight,steel)
 d.cyl(0,.09,-2.2,.39,.18,ink)
 const h=d.group(0,2.08+weight,-2.2,{name:'Trọng số',plane:'xy',click:()=>d.set('weight',weight>=1?.1:weight+.1),drop:(X,Y)=>d.set('weight',Y-2.08)})
 d.cyl(0,0,0,.42,.26,amber,h);d.tag(0,.43,0,'w '+fmt(weight),.49,ink,amber,h)
}

// Each row carries its multiplicity. A conditional FP-tree is built from
// the ancestors of each occurrence of its suffix, excluding the suffix.
function fpTree(rows,min){
 const freq={}
 rows.forEach(([s,n])=>[...s].forEach(c=>freq[c]=(freq[c]||0)+n))
 const order=Object.keys(freq).filter(c=>freq[c]>=min).sort((a,b)=>freq[b]-freq[a]||a.localeCompare(b))
 const nodes={},history=[]
 rows.forEach(([s,n])=>{
  let prefix=''
  for(const c of order)if(s.includes(c)){
   prefix+=c;nodes[prefix]=(nodes[prefix]||0)+n
  }
  history.push({path:prefix,nodes:{...nodes}})
 })
 return {nodes,order,freq,history}
}
function prefixes(tree,c){
 return Object.entries(tree.nodes).filter(([path])=>path.endsWith(c)&&path.length>1).map(([path,n])=>[path.slice(0,-1),n])
}
function fpMine(tree,min,suffix=''){
 const result={}
 for(const c of [...tree.order].reverse()){
  const s=c+suffix,key=[...s].sort().join('')
  result[key]=tree.freq[c]
  const cond=fpTree(prefixes(tree,c),min)
  if(cond.order.length)Object.assign(result,fpMine(cond,min,s))
 }
 return result
}
lessons[94]={
family,alias:'FP-growth · Frequent Pattern Tree',title:'Khai phá mẫu với FP-growth',
intro:'Khi nhiều giỏ có chung phần đầu, một cây tiền tố có thể lưu số lần xuất hiện và giúp tìm tập phổ biến mà không sinh toàn bộ ứng viên.',
steps:['Loại hàng hiếm rồi sắp mỗi giỏ theo tần số giảm dần.','Chia sẻ nút cho các tiền tố giống nhau và tăng bộ đếm trên đường đi.','Lấy các tiền tố theo hậu tố đã chọn, dựng cây điều kiện và khai phá đệ quy.'],
code:['F = các mục đủ ngưỡng theo tần số','với giỏ G: chèn G theo thứ tự F','B = tiền_tố_có_trọng_số(hậu_tố)','T = dựng_cây_điều_kiện(B)','khai_phá(T, hậu_tố)'],
detail:'FP-growth (Han, Pei và Yin, SIGMOD 2000) bắt đầu bằng một lượt đếm tần số. Lượt tiếp theo dựng cây FP. Giỏ ABC, AB, AC, ABC, BC, AD cho tần số A = 5, B = 4, C = 4 và D = 1. Khi ngưỡng là 3, bỏ D và xếp B trước C do quy ước phá hòa theo bảng chữ cái.\nTừ gốc có nhánh A mang số 5 và nhánh B mang số 1. Nút B dưới A mang số 3, vì chỉ ba giỏ có tiền tố AB. Không nên nhầm bộ đếm của một nút với tần số toàn cục của mặt hàng. Tổng trên mọi nút B mới là 4.\nVới hậu tố C, lần theo mọi nút C lên gốc. Cơ sở mẫu điều kiện gồm AB với trọng số 2, A với trọng số 1 và B với trọng số 1. Trong dữ liệu điều kiện, cả A và B đều có tần số 3. Vì thế AC và BC là hai tập phổ biến có chứa C. ABC chỉ xuất hiện 2 lần.\nBài tập. Giảm ngưỡng từ 3 xuống 2. Tập phổ biến nào được bổ sung?\nLời giải. ABC được giữ vì đạt ngưỡng 2. D vẫn bị loại. Cây FP tận dụng tiền tố chung, nhưng nếu mọi tập con đều phổ biến thì riêng số tập cần xuất cũng có thể tăng theo hàm mũ.',
quiz:['Trong cây điều kiện của C, tiền tố AB có trọng số 2. A đóng góp bao nhiêu?',['0','1','2'],2,'Tiền tố AB đại diện cho hai giỏ có chứa ABC. Do đó cả A và B đều nhận hai lần đếm.'],
params:[param('min','Số giỏ tối thiểu',3,2,4),options('tail','Hậu tố','C','B','A')],
sim({min,tail}){
 const suffix='CBA'[tail],tree=fpTree(baskets.map(b=>[b,1]),min),out=[]
 const base=prefixes(tree,suffix),conditional=fpTree(base,min),all=fpMine(tree,min)
 const withTail=fpMine(conditional,min,suffix),full=tree.nodes
 const add=(line,msg,nodes,path='',mode='full')=>out.push(step(line,msg,['Ngưỡng '+min,'Hậu tố '+suffix,line===4?'Tập phổ biến '+Object.keys(all).length:'Nút '+Object.keys(nodes).length],{nodes,path,mode,suffix,all,base}))
 add(0,'Lọc D vì chỉ xuất hiện một lần. Dùng thứ tự A, B, C. Nhấn nhãn để chọn hậu tố.',{})
 tree.history.forEach(({nodes,path},i)=>add(1,'Giỏ '+(i+1)+' gồm '+baskets[i]+'. Chèn đường '+[...path].join(' → ')+' và tăng các bộ đếm trên đường này.',nodes,path))
 add(2,base.length?'Tiền tố của '+suffix+' gồm '+base.map(([s,n])=>s+' × '+n).join(', ')+'.':'Không có tiền tố đứng trước '+suffix+' trong cây này.',full)
 add(3,conditional.order.length?'Cây điều kiện giữ '+conditional.order.join(', ')+'. Ghép từng mẫu tìm được với '+suffix+'.':'Không còn mặt hàng nào đạt ngưỡng trong cây điều kiện.',conditional.nodes,'','conditional')
 const keys=Object.keys(withTail)
 add(4,(keys.length?'Tập sinh từ hậu tố này: '+keys.map(s=>s+'×'+withTail[s]).join(', ')+'.':'Không có tập mở rộng với hậu tố này.')+' Toàn bộ cây cho '+Object.keys(all).length+' tập phổ biến.',full)
 return out
}
}
models[94]=(d,{min,tail},k,{state:{nodes,path,mode,suffix},line})=>{
 plate(d,47,.68)
 d.hint('Kéo núm vàng đổi ngưỡng. Chạm nút A, B hoặc C chọn hậu tố.')
 const coord={'':[-1,-2.27],A:[-2.92,-.83],B:[1.05,-.83],AB:[-4.45,.62],AC:[-1.48,.62],BC:[1.05,.62],ABC:[-4.45,2.19]}
 const color={A:ice,B:mint,C:violet}
 const trunk=(s,n)=>{
  const [x,z]=coord[s],j=s.slice(-1)
  if(s){
   const [px,pz]=coord[s.slice(0,-1)]
   d.line([px,.66,pz],[x,.66,z],.071,path.startsWith(s)?amber:steel)
  }
  const mark=s&&(path.startsWith(s)||line>=2&&j===suffix)
  const g=d.group(x,0,z,s?{name:'Hậu tố '+j,click:()=>d.set('tail','CBA'.indexOf(j))}:{name:'Dựng cây',click:()=>d.jump(6)})
  d.cyl(0,.29,0,.66,.58,s?color[j]:marine,g)
  d.tag(0,.99,0,s?j+' · '+n:mode==='conditional'?'Gốc | '+suffix:'Gốc',.5,ink,mark?amber:snow,g)
 }
 if(!k){
  baskets.forEach((basket,i)=>{
   const group=d.group(-4.12+i%3*2.38,0,-.48+Math.floor(i/3)*1.57,{name:'Chèn giỏ '+(i+1),click:()=>d.jump(i+1)})
   d.box(0,.27,0,2,.5,1.24,marine,group)
   d.tag(0,.66,0,(i+1)+' · '+basket,.46,ink,snow,group)
  })
 }
 trunk('',0)
 Object.entries(nodes).forEach(([s,n])=>trunk(s,n))
 const order=['A','B','C']
 order.forEach((c,i)=>{
  const g=d.group(3.31,0,(i-1)*1.44,{name:'Hậu tố '+c,click:()=>d.set('tail',2-i)})
  d.box(0,.38,0,1.63,.76,1.14,color[c],g)
  d.tag(0,.92,0,c+' × '+count(c),.48,ink,suffix===c?amber:snow,g)
 })
 d.box(4.95,.15,0,.43,.28,4.62,ink)
 range(3).forEach(i=>d.tag(5.52,.49,(i-1)*1.64,4-i,.42,snow,ink))
 const h=d.group(4.95,.52,(3-min)*1.64,{id:'threshold',name:'Ngưỡng hỗ trợ',click:()=>d.set('min',min===4?2:min+1),drop:(X,Y,Z)=>d.set('min',3-Z/1.64)})
 d.cyl(0,0,0,.39,.42,amber,h)
 d.tag(-1.13,.43,2.28,mode==='conditional'?'Điều kiện '+suffix:'Hậu tố '+suffix,.45,ink,snow)
}
})();
