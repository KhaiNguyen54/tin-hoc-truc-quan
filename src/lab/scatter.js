const pointGroup='Phân cụm & phân loại'
const pointText=pts=>pts.map(p=>p.join(' ')).join(', ')
const samplePoints=[[1,1],[8,4],[2,3],[5,2],[10,5],[8,1],[3,5],[6,5]]
function parsePoints(text){
 const pts=text.split(/[;,\n]+/).filter(s=>s.trim()).map(s=>numbers(s.trim()))
 if(pts.length<2||pts.length>14||pts.some(p=>p.length!==2||p.some((x,i)=>!Number.isInteger(x)||x<0||x>(i?6:10))))fail('Nhập 2–14 điểm nguyên x y. Chọn x từ 0–10 và y từ 0–6.')
 if(new Set(pts.map(p=>p.join())).size!==pts.length)fail('Có hai điểm trùng nhau. Hãy chọn vị trí khác.')
 return pts
}
const dist2=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2
const pointsField=()=>textField('points','Điểm x y · phân cách bằng dấu phẩy',pointText(samplePoints))
for(const med of [false,true]){
 register({id:med?'kmedoids':'kmeans',kind:'points',category:pointGroup,compare:'cluster',
  title:med?'K-Medoids · Tâm đại diện':'K-Means · Chia cụm',
  alias:med?'k medoids|kmedoids|k medoid|phan cum k medoids':'k means|kmeans|k mean|thuat toan k trung binh|phan cum k means',
  intro:med?'Mỗi cụm chọn một điểm có thật làm đại diện. Gán từng điểm vào cụm gần nhất rồi chọn lại đại diện.':'Các điểm gia nhập cụm có tâm gần nhất. Tính lại tọa độ trung bình của mỗi cụm rồi lặp.',
  rule:med?'Chọn m thuộc cụm C sao cho Σₓ∈C ‖x − m‖ nhỏ nhất.':'μ = (Σ xᵢ)/|C|. Mục tiêu là giảm tổng bình phương khoảng cách tới tâm.',
  cost:med?'O(nk + Σ |C|²) phép đo mỗi vòng. Dùng bước cập nhật xen kẽ trong cụm, không duyệt mọi hoán đổi như PAM.':'O(nk) phép đo trên dữ liệu hai chiều mỗi vòng khi cộng dồn theo cụm.',
  note:'K điểm đầu là tâm khởi tạo. Hòa thì lấy tâm đứng trước. Cụm rỗng giữ nguyên tâm. Dừng khi tâm không đổi hoặc đủ 15 vòng, có thể chưa đạt tối ưu toàn cục.',
  fields:[pointsField(),field('k','Số cụm',2,1,4)],
  trace({points,k}){
   const pts=parsePoints(points)
   if(pts.length<k)fail('Số cụm không được lớn hơn số điểm.')
   const code=['Tâm = k điểm đầu','Đo khoảng cách tới từng tâm','Gán điểm cho tâm gần nhất',
    med?'Chọn điểm có tổng khoảng cách nhỏ nhất':'Đặt tâm ở trung bình tọa độ','Dừng khi tâm không đổi']
   const frames=[],groups=pts.map(()=>-1)
   let centers=pts.slice(0,k),it=0,done=false
   const pair=p=>'('+p.map(x=>String(+x.toFixed(2))).join(' ; ')+')'
   function add(line,msg,active=-1,why=''){
    frames.push({line,msg,why,stats:['Vòng '+it,'Cụm '+k,'Điểm '+pts.length],state:{pts,centers,groups:[...groups],active,it}})
   }
   add(0,'Chọn '+k+' điểm đầu làm tâm. Kéo một quả cầu để thay đổi dữ liệu.')
   while(it<15&&!done){
    it++
    pts.forEach((p,i)=>{
     const d=centers.map(q=>Math.sqrt(dist2(p,q))),j=d.indexOf(Math.min(...d))
     groups[i]=j
     add(2,'Điểm '+(i+1)+' gần tâm '+(j+1)+' nhất, cách '+fmt(d[j])+'.',i,'Các khoảng cách theo thứ tự tâm là '+d.map(fmt).join(' · ')+'. Tính bằng √(Δx² + Δy²).')
    })
    const old=centers
    centers=seq(k).map(j=>{
     const set=pts.filter((_,i)=>groups[i]===j)
     if(!set.length)return old[j]
     if(!med)return [0,1].map(t=>set.reduce((a,p)=>a+p[t],0)/set.length)
     const sums=set.map(p=>set.reduce((a,q)=>a+Math.sqrt(dist2(p,q)),0))
     return set[sums.indexOf(Math.min(...sums))]
    })
    done=centers.every((p,i)=>dist2(p,old[i])<1e-12)
    add(3,'Tâm sau vòng '+it+' là '+centers.map(pair).join(', ')+'.',-1,
     centers.map((p,i)=>'Cụm '+(i+1)+' có '+groups.filter(g=>g===i).length+' điểm. Tâm từ '+pair(old[i])+' tới '+pair(p)+'.').join(' '))
   }
   add(4,done?'Các tâm đã ổn định. Thử kéo một điểm sang cụm khác.':'Đã đạt giới hạn 15 vòng.',-1,'Số điểm mỗi cụm là '+seq(k).map(j=>groups.filter(g=>g===j).length).join(', ')+'.')
   return {code,frames,result:centers.map(pair).join(' · ')}
  }
 })
}
register({id:'knn',kind:'points',title:'KNN · Láng giềng gần nhất',alias:'k nearest neighbors|knn|k nn|k lang gieng gan nhat|k nearest neighbours',
 category:pointGroup,intro:'Đo từ điểm cần phân loại tới từng mẫu đã biết nhãn. Lấy k mẫu gần nhất để bỏ phiếu.',
 rule:'d(p,q) = √((xₚ − xᵩ)² + (yₚ − yᵩ)²). Dự đoán nhãn có nhiều phiếu hơn.',
 cost:'O(n log n) thời gian do sắp xếp toàn bộ khoảng cách, bộ nhớ phụ O(n).',
 note:'Nhãn A và B lần lượt gán xen kẽ cho các điểm mẫu. Chọn k lẻ để tránh hòa. Nếu khoảng cách bằng nhau, lấy điểm đứng trước.',
 fields:[pointsField(),field('k','Số hàng xóm',3,1,13),field('x','Tọa độ x',4,0,10),field('y','Tọa độ y',3,0,6)],
 trace({points,k,x,y}){
  const pts=parsePoints(points),q=[x,y],groups=pts.map((_,i)=>i%2),frames=[],neighbors=[]
  if(k>pts.length||k%2===0)fail('Chọn k lẻ và không vượt số điểm mẫu.')
  const code=['Đặt điểm cần phân loại','Tính khoảng cách Euclid','Chọn k điểm gần nhất','Đếm phiếu A và B']
  const dist=pts.map(p=>Math.sqrt(dist2(q,p))),order=seq(pts.length).sort((a,b)=>dist[a]-dist[b])
  const votes=[0,0]
  function add(line,msg,active=-1){
   frames.push({line,msg,why:'Tọa độ điểm cần phân loại là ('+x+', '+y+'). Các điểm lẻ mang nhãn A, điểm chẵn mang nhãn B.',
    stats:['k = '+k,'Phiếu A '+votes[0],'Phiếu B '+votes[1]],state:{pts,centers:[q],groups,active,neighbors:[...neighbors]}})
  }
  add(0,'Kéo điểm vàng để đặt mẫu cần phân loại.')
  pts.forEach(([u,v],i)=>add(1,'Điểm '+(i+1)+'. √(('+u+' − '+x+')² + ('+v+' − '+y+')²) ≈ '+fmt(dist[i])+'.',i))
  for(const i of order.slice(0,k)){
   neighbors.push(i);votes[groups[i]]++
   add(2,'Điểm '+(i+1)+' cách '+fmt(dist[i])+', góp một phiếu cho '+(groups[i]?'B':'A')+'.',i)
  }
  const result=votes[0]>votes[1]?'A':'B'
  add(3,'Dự đoán nhãn '+result+' với '+Math.max(...votes)+' trên '+k+' phiếu.')
  return {code,frames,result}
 }})
