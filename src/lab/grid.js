const gridFamily='Đường đi & lưới'
const mapInput=['...#.....','.#.#.###G','.#...6...','...#.#.#.','S#...#...','...#...#.'].join('\n')
function decodeMap(map,life=false){
 const rows=map.trim().split(/\r?\n/).map(s=>s.trim().toUpperCase())
 const w=rows[0].length,h=rows.length,cells=rows.join('')
 if(w<3||w>12||h<3||h>8||rows.some(s=>s.length!==w))fail('Bản đồ cần 3–8 hàng cùng chiều dài, mỗi hàng 3–12 ô.')
 if(life){
  if(/[^.#]/.test(cells))fail('Dùng # cho ô sống và dấu chấm cho ô trống.')
 }else{
  if(/[^.1-9#SG]/.test(cells)||cells.split('S').length!==2||cells.split('G').length!==2)
   fail('Bản đồ cần đúng một S và một G. Dùng dấu chấm, # hoặc trọng số 1–9 cho các ô khác.')
 }
 return {w,h,cells:[...cells],start:cells.indexOf('S'),goal:cells.indexOf('G')}
}
function mapString(cells,w){return seq(cells.length/w).map(y=>cells.slice(y*w,y*w+w).join('')).join('\n')}
function nearCells(i,w,h,diag=false){
 const x=i%w,y=Math.floor(i/w)
 const adj=[[1,0],[0,-1],[-1,0],[0,1]]
 if(diag)adj.push([1,1],[-1,1],[-1,-1],[1,-1])
 return adj.map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>a>=0&&b>=0&&a<w&&b<h).map(([a,b])=>b*w+a)
}
function pathGrid(id,title,alias,intro,rule,cost,note){
 const weighted=['astar','dijkstra-grid'].includes(id)
 const heuristic=['astar','greedy-grid'].includes(id)
 const queue=['bfs-grid','dfs-grid'].includes(id)
 const take=id==='bfs-grid'?'lấy đầu hàng đợi':id==='dfs-grid'?'lấy đỉnh ngăn xếp':id==='astar'?'chọn ô có g + h nhỏ nhất':heuristic?'chọn ô có h nhỏ nhất':'chọn ô có g nhỏ nhất'
 register({id,title,alias,category:gridFamily,kind:'grid',compare:'maze',intro,rule,cost,
  note:note+' Chỉ đi ngang hoặc dọc. Mỗi bước tốn 1, riêng ô có số tốn đúng số đó. Tọa độ ghi theo (cột, hàng), đếm từ 1.',
  fields:[textField('map','Bản đồ · S xuất phát, G đích, # tường',mapInput)],
  trace({map}){
   const {w,h,cells,start,goal}=decodeMap(map)
   const frames=[],front=[start],closed=new Set(),dist=Array(w*h).fill(Infinity),parent=[]
   const code=['Đưa S vào tập chờ, g(S) = 0',take,'Nếu gặp G, lần ngược đường đi','Xét các ô lân cận chưa đóng',weighted?'Nếu rẻ hơn, cập nhật g và ô cha':'Nhớ lần đầu gặp, thêm vào tập chờ','Kết luận chi phí và số bước']
   const show=i=>'('+(i%w+1)+', '+(Math.floor(i/w)+1)+')'
   const H=i=>Math.abs(i%w-goal%w)+Math.abs(Math.floor(i/w)-Math.floor(goal/w))
   const score=i=>(id==='greedy-grid'?0:dist[i])+(heuristic?H(i):0)
   const route=i=>{let path=[];for(;i!=null;i=parent[i])path.push(i);return path.reverse()}
   const explanation=i=>id==='astar'?'g = '+dist[i]+', h = '+H(i)+' nên f = '+score(i)+'. Hòa điểm thì chọn ô gần đích hơn.':
    id==='greedy-grid'?'Còn cách đích '+H(i)+' bước theo khoảng cách Manhattan. Ưu tiên này bỏ qua phí đã trả.':
    id==='bfs-grid'?'Hàng đợi xử lý các ô theo từng lớp. Lớp này cách S '+(route(i).length-1)+' bước.':
    id==='dfs-grid'?'Lấy ô vừa thêm gần nhất. Ghi nhớ ô cha để có thể dựng lại đường đi.':'Chi phí g = '+dist[i]+' là nhỏ nhất trong tập chờ trước khi chọn.'
   let result=null
   function step(line,msg,active=start,updates=[],why='',final=false){
    const path=final?(result===null?[]:route(goal)):route(active)
    frames.push({line,msg,why,stats:['Đã xét '+closed.size,'Đợi '+front.length,'Chi phí '+(final&&result===null?'—':dist[active])],
     state:{w,h,cells,start,goal,active,open:[...front],closed:[...closed],updates,path,final,result,g:dist[active],hScore:H(active)}})
   }
   dist[start]=0
   step(0,'Từ S '+show(start)+' đến G '+show(goal)+'. Chạm ô để đặt tường hoặc kéo cờ sang ô khác.',start,[],rule)
   while(front.length){
    if(!queue)front.sort((a,b)=>score(a)-score(b)||(heuristic?H(a)-H(b):0))
    const u=id==='dfs-grid'?front.pop():front.shift()
    closed.add(u)
    step(1,'Chọn '+show(u)+'. '+explanation(u),u,[],rule)
    if(u===goal){
     result=dist[u]
     step(2,'Đã tới G. Lần theo các ô cha về S để ghép đường đi.',u,[],route(u).map(show).join(' → '))
     break
    }
    const added=[],reasons=[]
    const around=nearCells(u,w,h)
    if(id==='dfs-grid')around.reverse()
    for(const v of around){
     if(cells[v]==='#'||closed.has(v))continue
     const cost=Number(cells[v])||1
     const next=dist[u]+cost
     if(dist[v]!==Infinity&&(!weighted||next>=dist[v]))continue
     parent[v]=u;dist[v]=next
     if(!front.includes(v))front.push(v)
     added.push(v)
     reasons.push(show(v)+'. '+dist[u]+' + '+cost+' = '+next+(heuristic?', h = '+H(v):''))
    }
    step(added.length?4:3,added.length?'Cập nhật '+added.length+' ô lân cận. '+reasons[0]+'.':'Không còn ô lân cận nào cần cập nhật.',u,added,
     reasons.join(' · ')||'Các ô bên cạnh đều là tường, đã xét hoặc không cải thiện đường đi.')
   }
   const count=result===null?0:route(goal).length-1
   const answer=result===null?'Không có đường đi':count+' bước · chi phí '+result
   step(5,result===null?'Tập chờ đã trống. Không có đường tới G. Thử gỡ một bức tường.':'Đã tìm thấy đường đi với '+count+' bước, tổng chi phí '+result+'.',
    result===null?start:goal,[],result===null?'Mọi ô có thể tới từ S đều đã được xét.':route(goal).map(show).join(' → '),true)
   return {code,frames,result:answer,metrics:{visited:closed.size,cost:result,steps:count}}
  }
 })
}
pathGrid('astar','A* · Tìm đường trên lưới','a*|a star|a sao|astar|thuat toan a sao|tim duong a*|a-star',
 'Đi từ cờ xanh S tới cờ đỏ G. Mỗi lượt chọn ô có tổng chi phí đã đi và ước lượng đường còn lại nhỏ nhất.',
 'f = g + h, h = |x − xG| + |y − yG|.',
 'V ô đi được. Bản sắp lại tập chờ mỗi lượt có cận O(V² log V), bộ nhớ thuật toán O(V).',
 'Khoảng cách Manhattan không vượt phí thật vì mỗi bước đi tốn ít nhất 1. Với ước lượng nhất quán này, A* tìm đường chi phí nhỏ nhất.')
pathGrid('dijkstra-grid','Dijkstra trên lưới','dijkstra tren luoi|dijkstra grid|dijkstra maze|dijkstra me cung',
 'Luôn mở ô có chi phí nhỏ nhất tính từ S, kể cả khi ô đó đang xa đích hơn.',
 'g(v) ← min(g(v), g(u) + phí vào v).',
 'O(V² log V) với cách sắp lại tập chờ ở đây. Bộ nhớ O(V).',
 'Tất cả chi phí đều dương. Khi chốt một ô, không còn đường nào rẻ hơn đi qua các ô chưa chốt.')
pathGrid('bfs-grid','BFS · Tìm theo lớp','bfs|breadth first search|tim theo chieu rong|duyet theo chieu rong|tim kiem theo chieu rong|bfs tren luoi',
 'Khám phá hết các ô cách S một bước trước khi sang lớp hai bước, rồi tiếp tục như vậy.',
 'Đưa cuối hàng đợi, lấy đầu hàng đợi.',
 'Với hàng đợi chuẩn O(V + E), bộ nhớ O(V). Bản minh họa dịch mảng có thể tốn O(V²).',
 'BFS tìm đường ít bước nhất. Khi ô có chi phí khác nhau, ít bước chưa chắc rẻ nhất.')
pathGrid('dfs-grid','DFS · Tìm theo chiều sâu','dfs|depth first search|tim theo chieu sau|duyet theo chieu sau|tim kiem theo chieu sau|dfs tren luoi',
 'Đi tiếp từ ô mới đưa vào ngăn xếp gần nhất. Khi không tiến được, thử một nhánh đang chờ.',
 'Thêm và lấy ra ở cùng một đầu ngăn xếp.',
 'O(V + E) thời gian với đánh dấu lần đầu, O(V) bộ nhớ.',
 'DFS có thể gặp đích sớm nhưng không bảo đảm đường đi ngắn nhất.')
pathGrid('greedy-grid','Greedy Best-First Search','greedy best first|gbfs|tim kiem tham lam tren luoi|greedy bfs',
 'Chọn ô có vẻ gần đích nhất, bất kể chi phí đã đi từ S.',
 'h = |x − xG| + |y − yG|.',
 'Với bản sắp lại tập chờ O(V² log V), bộ nhớ O(V).',
 'Tường chắn có thể làm thuật toán phải quay lại. So với A* để thấy vai trò của chi phí g.')

register({id:'life',title:'Conway · Game of Life',alias:'game of life|conway|automata te bao|tro choi su song|su song conway|cellular automata',
 category:gridFamily,kind:'life',intro:'Mỗi ô là một tế bào. Tất cả ô đồng thời chuyển trạng thái dựa trên tám ô láng giềng ở thế hệ trước.',
 rule:'Sinh khi có 3 láng giềng sống. Ô sống tồn tại khi có 2 hoặc 3 láng giềng sống.',
 cost:'Θ(h × w) mỗi thế hệ và Θ(h × w) bộ nhớ để giữ hai lưới.',
 note:'Ngoài biên luôn trống. Thử đặt ba ô sống thẳng hàng ở giữa để thấy hình dao động có chu kỳ 2.',
 fields:[textField('map','Lưới · # sống, dấu chấm trống','.........\n...#.....\n....#....\n..###....\n.........\n.........\n.........'),field('n','Số thế hệ',8,1,35)],
 trace({map,n}){
  const initial=decodeMap(map,true),{w,h}=initial,frames=[]
  const code=['Đặt các ô ở thế hệ 0','Đếm láng giềng theo lưới cũ','Cập nhật tất cả ô cùng lúc']
  let cells=initial.cells
  const count=c=>c.reduce((m,x)=>m+(x==='#'),0)
  function add(line,t,msg,born=[],dead=[]){
   frames.push({line,msg,why:born.length||dead.length?born.length+' ô mới và '+dead.length+' ô chết. Dân số thay đổi '+(born.length-dead.length)+' ô.':'Không tính các ô ngoài biên.',
    stats:['Thế hệ '+t,'Đang sống '+count(cells)],state:{w,h,cells,born,dead,t}})
  }
  add(0,0,'Chạm ô để thay đổi thế hệ đầu. Các cột xanh là ô sống.')
  for(let t=1;t<=n;t++){
   const born=[],dead=[]
   const next=cells.map((c,i)=>{
    const k=count(nearCells(i,w,h,true).map(j=>cells[j]))
    const v=k===3||c==='#'&&k===2?'#':'.'
    if(c!==v)(v==='#'?born:dead).push(i)
    return v
   })
   add(1,t-1,'Tính từ lưới hiện tại. Sẽ có '+born.length+' ô sinh ra và '+dead.length+' ô chết đi.',born,dead)
   cells=next
   add(2,t,'Hoàn thành thế hệ '+t+'. Có '+count(cells)+' tế bào sống.')
  }
  return {code,frames,result:count(cells)+' tế bào sống'}
 }})
