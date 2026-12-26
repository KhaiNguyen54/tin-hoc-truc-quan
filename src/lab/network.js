const graphFamily='Đồ thị có trọng số'
const vertex=i=>String.fromCharCode(65+i)
const edgeName=e=>vertex(e.u)+(e.directed?' → ':'–')+vertex(e.v)
function graphSample(n,unweighted=false){
 const pairs=[]
 for(let u=0;u<n-1;u++)pairs.push([u,u+1,(u*5+3)%7+1])
 for(let u=0;u<n-2;u++)pairs.push([u,u+2,(u*4+1)%8+1])
 return graphText(pairs.map(([u,v,w])=>({u,v,w,unweighted})))
}
function graphText(edges){return edges.map(e=>vertex(e.u)+' '+vertex(e.v)+(e.unweighted?'':' '+e.w)).join(', ')}
function readGraph({n,edges,start,end},{directed=false,negative=false,unweighted=false}={}){
 const read=x=>{
  const k=/^\d+$/.test(x)?Number(x)-1:x.trim().toUpperCase().charCodeAt(0)-65
  if(!Number.isInteger(k)||k<0||k>=n)fail('Đỉnh cần nằm trong A–'+vertex(n-1)+' hoặc 1–'+n+'.')
  return k
 }
 const links=[],seen=new Set()
 for(const s of edges.split(/[;,\n]+/).filter(s=>s.trim())){
  const m=s.trim().match(/^([a-i1-9])(?:\s+|\s*(?:->|[-–→])\s*)([a-i1-9])(?:(?:\s+|\s*[:=]\s*)(-?\d{1,2}))?$/i)
  if(!m||!unweighted&&m[3]==null)fail(unweighted?'Nhập các cặp đỉnh như A B, B C.':'Mỗi cạnh cần hai đỉnh và trọng số nguyên. Ví dụ A B 4, B C 2.')
  if(!directed&&/->|→/.test(s))fail('Mẫu này dùng cạnh vô hướng. Hãy chọn mẫu có hướng để dùng mũi tên.')
  const u=read(m[1]),v=read(m[2]),w=Number(m[3]??1),key=directed?u+'>'+v:[u,v].sort().join('-')
  if(w<0&&!negative)fail('Trọng số cần từ 0 đến 99. Dùng Bellman–Ford cho cạnh âm.')
  if(unweighted&&w!==1)fail('Mẫu này chỉ đếm số cạnh. Hãy nhập cặp đỉnh không kèm trọng số.')
  if(u===v||seen.has(key))fail('Mỗi cạnh nối hai đỉnh khác nhau và chỉ nhập một lần.')
  seen.add(key);links.push({u,v,w,k:links.length,directed,unweighted})
 }
 if(!links.length||links.length>18)fail('Dùng từ 1 đến 18 cạnh cho một mô hình.')
 return {links,src:read(start),dst:read(end),n,directed}
}
function graphFields(unweighted=false,example=graphSample(6,unweighted)){
 return [field('n','Số đỉnh',6,2,9),textField('start','Xuất phát','A',1,1),textField('end','Đích','F',1,1),
  textField('edges',unweighted?'Cạnh · mỗi cặp là hai đỉnh':'Cạnh · mỗi bộ là đỉnh, đỉnh, trọng số',example)]
}
function network(id,title,alias,intro,rule,cost,note,tree=false){
 register({id,title,category:graphFamily,kind:'graph',alias,intro,rule,cost,note:note+' Minh họa trên đồ thị vô hướng có trọng số không âm.',
  compare:tree?'mst':'shortest',
  fields:graphFields(),
  trace:inputs=>graphTrace(id,readGraph(inputs),tree)})
}
function graphTrace(id,{links,n,src,dst,directed},tree){
 const frames=[],nodes=seq(n),used=new Set(),chosen=[],dist=Array(n).fill(Infinity),prev=[]
 const adj=nodes.map(v=>links.filter(e=>v===e.u||!directed&&v===e.v))
 let cost=0,front=[],result='',code
 const other=(e,u)=>e.u===u?e.v:e.u
 function add(line,msg,active=-1,edge=-1,why='',path=[]){
  frames.push({line,msg,why,stats:tree?['Cạnh '+chosen.length,'Tổng '+cost]:['Đỉnh đã xét '+used.size,'Tới '+vertex(dst)+' · '+fmt(dist[dst])],
   state:{links,n,src,dst,tree,directed,used:[...used],dist:dist.slice(),front:[...front],chosen:[...chosen],active,edge,why,path,cost}})
 }
 if(!tree){
  const queue=id==='spfa'
  code=['d[nguồn] = 0, còn lại = ∞',queue?'Lấy đầu hàng đợi':'Chọn đỉnh có d nhỏ nhất chưa chốt','Thử d[u] + w(u,v)','Nếu nhỏ hơn, cập nhật d[v] và cha',queue?'Đưa v vào hàng nếu chưa có':'Lặp đến khi chốt đích','Lần theo cha để dựng đường đi']
  dist[src]=0;front=[src]
  add(0,'Từ '+vertex(src)+' đến '+vertex(dst)+'. Chạm nhãn trên cạnh để đổi trọng số.',src)
  while(front.length){
   if(!queue)front.sort((a,b)=>dist[a]-dist[b]||a-b)
   const u=front.shift();used.add(u)
   add(1,(queue?'Lấy ':'Chốt ')+vertex(u)+' với d = '+dist[u]+'.',u,-1,queue?'Đỉnh vừa lấy có thể vào hàng lại nếu tìm thấy đường tốt hơn.':'Mọi trọng số đều không âm. Nhãn nhỏ nhất chưa chốt đã là khoảng cách ngắn nhất.')
   if(!queue&&u===dst)break
   for(const e of adj[u]){
    const v=other(e,u)
    if(!queue&&used.has(v))continue
    const candidate=dist[u]+e.w,old=dist[v],better=candidate<old
    const why='d['+vertex(u)+'] + w = '+dist[u]+' + '+e.w+' = '+candidate+(better?' < ':' ≥ ')+fmt(old)+'.'
    if(better){
     dist[v]=candidate;prev[v]=e
     if(!front.includes(v))front.push(v)
    }
    add(better?3:2,'Thử '+vertex(u)+' → '+vertex(v)+'. '+why+(better?' Đổi nhãn của '+vertex(v)+'.':' Giữ nhãn cũ.'),v,e.k,
     better?'Ghi nhớ '+vertex(u)+' làm cha để dựng đường về sau.':'Chỉ cập nhật khi tổng mới nhỏ hơn chi phí đã biết.')
   }
  }
  const path=[],names=[vertex(dst)]
  for(let v=dst;prev[v];){const e=prev[v];path.push(e.k);v=other(e,v);names.push(vertex(v))}
  result=Number.isFinite(dist[dst])?names.reverse().join(' → ')+' · chi phí '+dist[dst]:'Không có đường đi'
  add(5,result+'.',dst,-1,'Xanh lá đánh dấu các cạnh của đường đi. Chi phí bằng tổng trọng số trên đường.',path)
 }else{
  const parents=nodes.slice()
  function root(k){while(parents[k]!==k){parents[k]=parents[parents[k]];k=parents[k]}return k}
  const byWeight=(a,b)=>a.w-b.w||a.k-b.k
  function take(e){
   const a=root(e.u),b=root(e.v)
   if(a===b){add(2,'Bỏ cạnh '+edgeName(e)+' vì sẽ tạo chu trình.',-1,e.k,'Hai đầu đã thuộc cùng thành phần.');return false}
   parents[b]=a
   chosen.push(e.k);used.add(e.u);used.add(e.v);cost+=e.w
   add(3,'Chọn '+edgeName(e)+'. Tổng = '+(cost-e.w)+' + '+e.w+' = '+cost+'.',-1,e.k,'Cạnh nối hai thành phần khác nhau nên số thành phần giảm một.')
   return true
  }
  code=['Khởi tạo rừng chưa có cạnh',id==='prim'?'Tìm cạnh nhẹ nhất băng qua biên':id==='boruvka'?'Tìm cạnh nhẹ nhất ra khỏi mỗi thành phần':'Duyệt cạnh theo trọng số tăng dần','Bỏ qua nếu tạo chu trình','Gộp hai thành phần, cộng trọng số','Kiểm tra số cạnh và tổng trọng số']
  if(id==='prim')used.add(src)
  add(0,id==='prim'?'Bắt đầu từ '+vertex(src)+'.':'Mỗi đỉnh là một thành phần riêng biệt.')
  if(id==='kruskal'){
   for(const e of [...links].sort(byWeight)){
    add(1,'Xét cạnh '+edgeName(e)+' trọng số '+e.w+'.',-1,e.k)
    take(e);if(chosen.length===n-1)break
   }
  }else if(id==='prim'){
   while(used.size<n){
    const e=links.filter(e=>used.has(e.u)!==used.has(e.v)).sort(byWeight)[0]
    if(!e){
     const u=nodes.find(v=>!used.has(v));used.add(u)
     add(1,'Không có cạnh nối. Bắt đầu thành phần mới tại '+vertex(u)+'.',u)
     continue
    }
    add(1,'Cạnh nhẹ nhất nối ra ngoài là '+edgeName(e)+' với trọng số '+e.w+'.',-1,e.k)
    take(e)
   }
  }else{
   while(chosen.length<n-1){
    const best=new Map()
    for(const e of links){
     const a=root(e.u),b=root(e.v)
     if(a===b)continue
     for(const c of [a,b])if(!best.has(c)||byWeight(e,best.get(c))<0)best.set(c,e)
    }
    if(!best.size)break
    const list=[...new Set(best.values())]
    add(1,'Các cạnh được đề cử trong lượt này là '+list.map(edgeName).join(', ')+'.',-1,-1,
     'Chọn cạnh nhẹ nhất của mỗi thành phần cùng lúc. Một cạnh có thể được cả hai phía đề cử.',list.map(e=>e.k))
    for(const e of list)take(e)
   }
  }
  result=(chosen.length===n-1?'Cây khung':'Rừng khung')+' · '+chosen.length+' cạnh · tổng '+cost
  add(4,result+'.',-1,-1,chosen.length===n-1?'Cây liên thông trên n đỉnh có n − 1 cạnh.':'Đồ thị không liên thông nên không tồn tại cây bao trùm mọi đỉnh.')
 }
 return {code,frames,result,metrics:tree?{cost,edges:chosen.length}:{cost:dist[dst],visited:used.size}}
}
network('dijkstra','Dijkstra','dijkstra|dijsktra|dijkstra shortest path|duong di ngan nhat tren do thi',
 'Gắn nhãn chi phí cho mỗi đỉnh. Luôn chốt đỉnh có nhãn nhỏ nhất rồi thử đi tiếp qua từng cạnh kề.',
 'd[v] ← min(d[v], d[u] + w(u,v)).',
 'Dùng đống nhị phân O((V+E) log V). Bản nhỏ này sắp lại danh sách chờ mỗi lượt, tốn O(V² log V + VE) cả lúc tạo danh sách kề.',
 'Trọng số không âm bảo đảm một đường qua đỉnh chưa chốt không thể cải thiện đỉnh đang chốt.')
network('spfa','SPFA · Cải thiện nhãn','spfa|shortest path faster algorithm|bellman ford cai tien',
 'Đưa các đỉnh vừa có khoảng cách tốt hơn vào hàng đợi. Một đỉnh có thể được xét nhiều lần.',
 'Nếu d[u] + w(u,v) < d[v], giảm d[v] và xếp v vào hàng nếu cần.',
 'Bản chuẩn O(VE) trong trường hợp xấu, với hàng đợi và cờ kiểm tra O(1). Bộ nhớ O(V+E).',
 'SPFA là cách tổ chức lại việc nới lỏng cạnh của Bellman–Ford. Bản này dùng mảng nhỏ và không xử lý cạnh âm.')
network('prim','Prim','prim|cay khung prim|prim mst',
 'Bắt đầu từ một đỉnh. Mỗi lần thêm cạnh rẻ nhất nối cây hiện tại với một đỉnh chưa lấy.',
 'Chọn min w(u,v) với u trong cây và v ngoài cây.',
 'Dùng đống nhị phân O(E log V) trên đồ thị liên thông. Bản sắp cạnh mỗi lượt tốn O(VE log E).',
 'Có thể tồn tại nhiều cây cùng tổng. Nếu hết cạnh nối ra ngoài thì tiếp tục trên thành phần khác.',true)
network('kruskal','Kruskal','kruskal|cay khung kruskal|kruskal mst',
 'Duyệt các cạnh nhẹ trước. Chọn cạnh khi hai đầu chưa nằm trong cùng thành phần liên thông.',
 'Chọn (u,v) khi find(u) ≠ find(v), rồi hợp hai tập.',
 'O(E log E) với phép hợp theo hạng và nén đường đi. Bản nhỏ nén đường đi và dùng thứ tự cạnh để hợp.',
 'Mỗi lần thêm cạnh không tạo chu trình. Nếu mọi đỉnh liên thông, chỉ cần đúng V − 1 cạnh.',true)
network('boruvka','Borůvka','boruvka|boruvka mst|sollin|cay khung boruvka',
 'Trong mỗi lượt, từng thành phần cùng đề cử cạnh nhẹ nhất đi ra ngoài. Gộp các thành phần theo những cạnh đã chọn.',
 'Mỗi thành phần C chọn min w(u,v) với u ∈ C và v ∉ C.',
 'O(E log V) với cách gán lại nhãn thành phần theo từng lượt trên đồ thị liên thông.',
 'Khi các trọng số bằng nhau, phá hòa theo thứ tự nhập. Bỏ đề cử trùng hoặc đã tạo vòng sau các phép gộp trước.',true)
