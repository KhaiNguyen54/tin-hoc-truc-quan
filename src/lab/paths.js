// Directed paths, visits and dependency ordering all use the same editable
// graph scene. A frame carries only the labels and sets that change.
function graphExperiment(spec,compute){
 const {directed=false,unweighted=false}=spec
 register({category:directed?'Đồ thị có hướng':'Duyệt đồ thị',kind:'graph',
  fields:graphFields(unweighted,spec.example),...spec,trace:raw=>compute(readGraph(raw,spec))})
}
graphExperiment({id:'dijkstra-directed',directed:true,title:'Dijkstra · Đồ thị có hướng',alias:'dijkstra co huong|directed dijkstra',
 compare:'directed-path',intro:'Chốt đỉnh chưa xét có khoảng cách nhỏ nhất. Chỉ đi theo chiều mũi tên của các cung đi ra từ đỉnh đó.',
 rule:'d[v] ← min(d[v], d[u] + w(u,v)) khi có cung u → v.',
 cost:'Đống nhị phân cho thời gian O((V + E) log V). Bản nhỏ sắp lại hàng chờ mỗi lượt với cận O(V² log V + VE).',
 note:'Đổi vị trí nguồn và đích để thấy đường ngược lại có thể không tồn tại. Mọi trọng số phải không âm.'},
 g=>graphTrace('dijkstra-directed',g,false))

function recordGraph({n,links,src,dst,directed},label='d'){
 const frames=[],used=new Set(),dist=Array(n).fill(Infinity),front=[],chosen=[],prev=[]
 const adj=seq(n).map(()=>[])
 for(const e of links){
  adj[e.u].push(e)
  if(!directed)adj[e.v].push(e)
 }
 const other=(e,u)=>e.u===u?e.v:e.u
 function add(line,msg,active=-1,edge=-1,why='',path=[],stats){
  frames.push({line,msg,why,stats:stats||['Đã xét '+used.size,'Đợi '+front.length,'Tới '+vertex(dst)+' · '+fmt(dist[dst])],
   state:{links,n,src,dst,directed,tree:false,used:[...used],dist:dist.slice(),front:front.slice(),chosen:chosen.slice(),active,edge,path,label}})
 }
 function finish(code,line,why,unit){
  const path=[],names=[vertex(dst)],cost=dist[dst]
  if(Number.isFinite(cost)){
   let v=dst
   while(v!==src){
    const e=prev[v]
    if(!e||path.length>=n-1)fail('Chưa dựng được đường đi hợp lệ.')
    path.push(e.k);v=other(e,v);names.push(vertex(v))
   }
  }
  const result=cost===-Infinity?'Không có cực tiểu hữu hạn. Chu trình âm có thể dẫn tới '+vertex(dst)+' (−∞)':
   cost===Infinity?'Không có đường từ '+vertex(src)+' tới '+vertex(dst):names.reverse().join(' → ')+' · '+unit+cost
  add(line,result+'.',dst,-1,cost===Infinity?'Không thể đến đích từ nguồn trên đồ thị này.':why,path)
  return {code,frames,result,metrics:{cost,visited:used.size}}
 }
 return {frames,used,dist,front,chosen,prev,adj,other,add,finish}
}

graphExperiment({id:'bellman-ford',title:'Bellman–Ford',alias:'bellman ford|bellmanford|duong di ngan nhat canh am',directed:true,negative:true,
 compare:'directed-path',example:'A B 5, A C 2, B D -4, C B 1, C E 6, D F 3, E F -1',
 intro:'Cho phép cạnh âm. Mỗi lượt duyệt hết các cung, tìm đường rẻ hơn qua đỉnh đã đến được. Sau đó kiểm tra ảnh hưởng của chu trình âm.',
 rule:'Nếu d[u] hữu hạn và d[u] + w(u,v) < d[v], hạ nhãn v và lưu u làm cha.',
 cost:'Tối đa V − 1 lượt quét E cung, sau đó lan truyền ảnh hưởng trong O(V + E). Tổng O(VE + V) thời gian, O(V + E) bộ nhớ.',
 note:'Chỉ các đỉnh đi tới được từ một chu trình âm mà nguồn đến được mới có chi phí −∞. Thử thêm D B 1 vào ví dụ.'},g=>{
 const {n,links,src}=g
 const {dist,used,prev,adj,front,add,finish}=recordGraph(g)
 const code=['d[nguồn] = 0, các đỉnh khác = ∞','Lặp tối đa V − 1 lượt','Xét mỗi cung u → v từ đỉnh đã đến',
  'Nếu d[u] + w < d[v] thì hạ nhãn v','Dừng sớm nếu không có thay đổi','Đánh dấu đầu nhận của cung còn giảm được',
  'Lan truyền −∞ dọc theo cung đi ra','Kiểm tra đích và dựng đường từ các cha']
 dist[src]=0
 add(0,'Gán d['+vertex(src)+'] = 0. Đọc các cạnh theo thứ tự nhập.',src)
 for(let pass=1;pass<n;pass++){
  let changed=false
  add(1,'Lượt '+pass+' / '+(n-1)+'.',-1,-1,'Đường đơn có nhiều nhất V − 1 cạnh. Một lượt có thể truyền qua nhiều cạnh nếu thứ tự thuận lợi.')
  for(const e of links){
   const {u,v,w,k}=e
   if(!Number.isFinite(dist[u])){add(2,'Bỏ qua '+edgeName(e)+' vì chưa tới được '+vertex(u)+'.',u,k);continue}
   used.add(u)
   const alt=dist[u]+w,better=alt<dist[v]
   const message=edgeName(e)+' · '+dist[u]+(w<0?' − '+(-w):' + '+w)+' = '+alt+(better?' < ':' ≥ ')+fmt(dist[v])
   if(better){dist[v]=alt;prev[v]=e;changed=true}
   add(better?3:2,message+(better?'. Đổi nhãn.':'. Giữ nguyên.'),v,k,better?'Lưu '+vertex(u)+' làm cha của '+vertex(v)+'.':'Cung này chưa tạo ra đường ngắn hơn.')
  }
  if(!changed){add(4,'Không nhãn nào giảm. Kết thúc các lượt quét.');break}
 }
 const marked=new Set()
 for(const e of links)if(dist[e.u]!==Infinity&&dist[e.u]+e.w<dist[e.v]&&!marked.has(e.v)){
  marked.add(e.v);front.push(e.v)
  add(5,edgeName(e)+' vẫn hạ được chi phí. Đánh dấu '+vertex(e.v)+'.',e.v,e.k,'Vẫn giảm được sau V − 1 lượt là dấu hiệu có chu trình âm đến được từ nguồn.')
 }
 while(front.length){
  const u=front.shift()
  dist[u]=-Infinity
  for(const {v} of adj[u])if(!marked.has(v)){marked.add(v);front.push(v)}
  add(6,vertex(u)+' nhận nhãn −∞.',u,-1,'Có thể lặp chu trình âm thêm nhiều lần trước khi tới đây.')
 }
 return finish(code,7,marked.has(g.dst)?'Có thể lặp qua chu trình âm rồi đi tới đích với chi phí nhỏ tùy ý.':
  marked.size?'Có chu trình âm nhưng không ảnh hưởng đến đích này.':'Lần theo cha từ đích về nguồn rồi đảo lại.','chi phí ')
})
for(const directed of [false,true])for(const dfs of [false,true]){
 const name=dfs?'DFS':'BFS',id=name.toLowerCase()+(directed?'-directed':'-graph')
 graphExperiment({id,directed,unweighted:true,title:name+' · Đồ thị '+(directed?'có hướng':'vô hướng'),
  alias:name+(directed?' co huong|directed '+name:' do thi|'+name+' graph'),
  compare:directed?'visit-directed':'visit',
  intro:dfs?'Dùng ngăn xếp lưu đường đang khám phá. Đi sâu theo cạnh chưa thăm đầu tiên và quay lui khi hết lối.':
   'Dùng hàng đợi. Từ nguồn mở rộng từng lớp, mỗi lớp cách nguồn thêm một cạnh.',
  rule:dfs?'Đẩy đỉnh mới lên đỉnh ngăn xếp, lấy ra khi hết láng giềng chưa thăm.':'Khi gặp v lần đầu từ u, đặt d[v] = d[u] + 1 rồi thêm vào cuối hàng đợi.',
  cost:'O(V + E) thời gian và O(V + E) bộ nhớ với danh sách kề và hàng đợi hoặc ngăn xếp.',
  note:(directed?'Chỉ đi theo chiều mũi tên. ':'Mỗi cạnh có thể đi theo cả hai chiều. ')+
   (dfs?'Độ sâu trong cây DFS phụ thuộc thứ tự cạnh. Đường tìm được có thể dài hơn BFS.':'BFS tối thiểu hóa số cạnh. Dùng Dijkstra nếu cần tính tổng trọng số không âm.')},g=>{
  const {src,dst}=g
  const {dist,front,prev,adj,other,used,add,finish}=recordGraph(g,'h')
  const code=['Đưa nguồn vào danh sách chờ',dfs?'Xem đỉnh trên cùng':'Lấy đầu hàng đợi','Bỏ qua đỉnh đã phát hiện',
   'Gán độ sâu và lưu cha lần đầu',dfs?'Hết lối thì quay lui':'Thêm vào cuối hàng đợi','Lần theo cha từ đích']
  dist[src]=0;front.push(src)
  add(0,'Bắt đầu tại '+vertex(src)+'. Nhãn h là số cạnh đi từ nguồn trên cây duyệt.',src)
  const cursor=seq(g.n).fill(0)
  while(front.length){
   const u=dfs?front.at(-1):front.shift()
   used.add(u)
   add(1,(dfs?'Đỉnh ngăn xếp là ':'Lấy đầu hàng ')+vertex(u)+'.',u)
   if(u===dst)break
   let advanced=false
   while(cursor[u]<adj[u].length){
    const e=adj[u][cursor[u]++],v=other(e,u)
    if(dist[v]!==Infinity){add(2,vertex(v)+' đã có nhãn. Bỏ qua.',v,e.k);continue}
    prev[v]=e;dist[v]=dist[u]+1;front.push(v)
    add(3,'Đi từ '+vertex(u)+' tới '+vertex(v)+'. h = '+dist[u]+' + 1 = '+dist[v]+'.',v,e.k,
     dfs?'Tiếp tục đi sâu từ đỉnh mới.':'Gặp lần đầu nên đây là số cạnh ít nhất để tới đỉnh này.')
    if(dfs){advanced=true;break}
    add(4,'Cuối hàng đợi là '+vertex(v)+'.',v,e.k,'Các đỉnh được lấy ra theo thứ tự phát hiện.')
   }
   if(dfs&&!advanced){front.pop();add(4,'Quay lui khỏi '+vertex(u)+'.',u)}
  }
  return finish(code,5,dfs?'Đây là đường đầu tiên tìm được theo thứ tự nhập cạnh.':'Mỗi cạnh tính một bước. BFS luôn tới đích theo một đường ít cạnh nhất.','số cạnh ')
 })
}
graphExperiment({id:'kahn',title:'Kahn · Sắp xếp tô pô',alias:'kahn|topological ordering|topological sort|topo sort|sap xep topo|sap xep to po',
 directed:true,unweighted:true,topo:true,example:'A B, A C, B D, C D, C E, D F, E F',
 intro:'Một đỉnh chỉ được xếp khi mọi điều kiện trước nó đã hoàn tất. Đưa các đỉnh không còn cung vào vào hàng đợi.',
 rule:'Lấy u ra, giảm bậc vào của mỗi v nhận cung từ u. Khi bậc vào về 0, đưa v vào hàng.',
 cost:'O(V + E) thời gian, O(V + E) bộ nhớ với danh sách kề và hàng đợi.',
 note:'Nếu hàng đợi trống trước khi xếp đủ V đỉnh thì đồ thị có chu trình. Đỉnh bị kẹt có thể chỉ phụ thuộc vào chu trình.'},g=>{
 const {used,front,dist,adj,chosen,frames,add}=recordGraph(g,'vào')
 const code=['Đếm số cung vào mỗi đỉnh','Xếp mọi đỉnh bậc vào 0 vào hàng','Lấy đỉnh u đầu hàng, ghi ra',
 'Loại mỗi cung u → v, giảm bậc vào v','Nếu còn 0 thì thêm v vào hàng','Đủ V đỉnh thì trả thứ tự, nếu thiếu có chu trình']
 const step=(line,msg,active=-1,edge=-1,why='')=>add(line,msg,active,edge,why,[],['Đã xếp '+used.size+' / '+g.n,'Đợi '+front.length])
 dist.fill(0)
 for(const {v} of g.links)dist[v]++
 step(0,'Đếm số cung vào. Nhãn trên mỗi đỉnh là số điều kiện còn thiếu.',-1,-1,'Số lần tên đỉnh xuất hiện ở đầu nhận chính là bậc vào.')
 for(const i of seq(g.n))if(!dist[i])front.push(i)
 step(1,front.length?'Bắt đầu với '+front.map(vertex).join(', ')+'.':'Không có đỉnh bậc vào 0.')
 while(front.length){
  const u=front.shift()
  used.add(u)
  step(2,'Ghi '+vertex(u)+'. Thứ tự hiện tại là '+[...used].map(vertex).join(', ')+'.',u)
  for(const e of adj[u]){
   chosen.push(e.k)
   const v=e.v
   dist[v]--
   step(3,'Loại '+edgeName(e)+'. Bậc vào của '+vertex(v)+' giảm từ '+(dist[v]+1)+' còn '+dist[v]+'.',v,e.k)
   if(!dist[v]){front.push(v);step(4,vertex(v)+' đã sẵn sàng. Đưa vào cuối hàng.',v,e.k)}
  }
 }
 const cycle=used.size<g.n
 const result=cycle?'Có chu trình. Không thể xếp đủ các đỉnh.':'Thứ tự hợp lệ · '+[...used].map(vertex).join(' → ')
 step(5,result,-1,-1,cycle?'Mỗi đỉnh còn lại đều đang chờ một điều kiện chưa hoàn tất.':'Mỗi cung đều đi từ đỉnh đứng trước đến đỉnh đứng sau trong kết quả.')
 return {code,frames,result,metrics:{cycle,order:[...used]}}
})
