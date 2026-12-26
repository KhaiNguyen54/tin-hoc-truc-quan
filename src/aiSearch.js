
// Search and optimization. All examples are deterministic so each step can be rewound.
;(()=>{
 const graphFamily='Tác tử và tìm kiếm trên đồ thị',optFamily='Tìm kiếm cục bộ và tiến hóa'
 const sum=a=>a.reduce((x,y)=>x+y,0),clip=(x,lo,hi)=>Math.max(lo,Math.min(hi,x))
 const fmt=(v,n=3)=>String(+v.toFixed(n)).replace('.',',').replace('-','−')
 const factor=v=>v<0?'('+fmt(v)+')':fmt(v)
 const num=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
 const options=(name,label,value,options)=>({name,label,value,options})
 const frame=(line,msg,stats,state)=>({line,msg,stats,state})
 const ink='#153645',slate='#345c6d',sky='#a2def8',mint='#a6edc8',blue='#388bd0',green='#2ba78f',gold='#ffbd48',cream='#fff3d6',coral='#eb7257',purple='#ab90d5',metal='#96b8b9'
 function desk(d,hint,az=-7,el=43,h=.84,w=14.46){
   d.base();d.view(az,el,h,w);d.hint(hint)
 }
 function text3(d,x,y,z,s,c=ink,g,size=.428){
   d.tag(x,y,z,String(s),size,c===ink||c===slate?cream:ink,c,g)
 }
 function stick(d,a,b,c=metal,r=.059,g){d.line(a,b,r,c,g)}
 function flag(d,x,y,z,c,g){
   const pole=d.group(x,y,z,{},g)
   d.cyl(0,.37,0,.038,.86,cream,pole)
   d.ball(0,.81,0,.067,gold,pole)
   d.box(.256,.59,0,.514,.306,.068,c,pole)
 }
 function disc(d,x,y,z,r,c,g){
   d.cyl(x,y+.05,z,r*1.07,.117,ink,g)
   d.cyl(x,y+.166,z,r,.163,c,g)
   d.cyl(x,y+.26,z,r*.74,.036,cream,g)
 }
 function probe(d,x,y,z,c=gold,opts={},parent){
   const g=d.group(x,y,z,opts,parent)
   d.cyl(0,.115,0,.33,.228,ink,g)
   d.cyl(0,.263,0,.286,.138,c,g)
   d.box(0,.516,0,.669,.441,.556,c,g)
   d.box(0,.52,.281,.527,.274,.063,ink,g)
   for(const a of [-1,1]){
     d.ball(.139*a,.537,.32,.054,mint,g)
     d.cyl(.335*a,.499,0,.086,.18,metal,g)
   }
   d.cyl(0,.81,0,.029,.19,ink,g)
   d.ball(0,.925,0,.063,coral,g)
   return g
 }
 function rail(d,opts){
   const {left=-4,right=4,z=2.42,key,label,value,min,max,step=1,keep=false}=opts
   stick(d,[left,.258,z],[right,.258,z],metal,.073)
   for(const x of [left,right])d.cyl(x,.15,z,.123,.288,ink)
   const g=d.group(left+(right-left)*(value-min)/(max-min),.266,z,{name:label,id:key,drop:x=>d.set(key,min+(max-min)*(x-left)/(right-left),keep),click:()=>d.set(key,value>=max?min:value+step,keep)})
   d.box(0,0,0,.69,.366,.612,gold,g)
   text3(d,0,.423,0,label+' '+fmt(value),gold,g)
 }
 function pathContains(path,x,y){return path?.some((a,i)=>i&&((path[i-1]===x&&a===y)||(path[i-1]===y&&a===x)))}
 const roadGraph=(ag=8,sb=1)=>({S:[['A',3],['B',sb]],A:[['G',ag]],B:[['C',1]],C:[['G',3]],G:[]})
 const heuristic=hA=>({S:3,A:hA,B:4,C:3,G:0})
 const roadPos={S:[-4.71,-.34],A:[-.75,-1.96],B:[-2.21,1.05],C:[1.74,1.05],G:[4.63,-.34]}
 const agParam=()=>num('ag','Phí A→G',5,2,8)
 function pathPrice(seq,e){return sum(seq.slice(1).map((v,i)=>e[seq[i]].find(([u])=>u===v)[1]))}
 function frontier(mode,p){
   const e=roadGraph(p.ag,p.sb),h=heuristic(p.ha??1),out=[],cost={S:0},parents={},open=['S'],done=[]
   const score=u=>mode==='ucs'?cost[u]:mode==='greedy'?h[u]:cost[u]+p.w*h[u]
   const route=u=>{const a=[];for(let n=u;n;n=parents[n])a.unshift(n);return a}
   const emit=(line,msg,u,v=null,path=null)=>{
     open.sort((a,b)=>score(a)-score(b)||a.localeCompare(b))
     const queue=open.map(n=>[n,score(n)])
     out.push(frame(line,msg,['g('+u+') = '+fmt(cost[u]),'Chờ '+open.length,'Đã lấy '+done.length],{e,h,cost:{...cost},done:done.slice(),queue,u,v,path,mode}))
   }
   emit(0,mode==='ucs'?'Đặt g(S) = 0. Các nút chưa có đường tới được xem như có chi phí vô cùng.':mode==='greedy'?'Khởi tạo S với h(S) = 3. Hàng đợi chỉ so h, vẫn lưu g để báo chi phí thật.':'Tại S, f = 0 + '+fmt(p.w)+' × 3 = '+fmt(3*p.w)+'.', 'S')
   while(open.length){
     const u=open.shift()
     done.push(u)
     const why=mode==='ucs'?'g = '+cost[u]:mode==='greedy'?'h = '+h[u]:'f = '+cost[u]+' + '+fmt(p.w)+' × '+h[u]+' = '+fmt(score(u))
     emit(1,'Lấy '+u+' vì '+why+' nhỏ nhất trong hàng đợi.',u)
     if(u==='G'){
       const path=route(u),price=cost[u],opt=Math.min(3+p.ag,(p.sb??1)+4)
       emit(2,'Đường '+path.join(' → ')+' tốn '+price+'. '+(price===opt?'Đạt chi phí tối thiểu.':'Đường rẻ nhất tốn '+opt+', chênh '+(price-opt)+'.'),u,null,path)
       break
     }
     for(const [v,w] of e[u]){
       const prev=cost[v],next=cost[u]+w
       emit(3,'Thử '+u+' → '+v+'. Chi phí mới = '+cost[u]+' + '+w+' = '+next+'. '+(prev===undefined?'Chưa có đường cũ.':'Chi phí đang lưu là '+prev+'.'),u,v)
       if(prev===undefined||next<prev){
         parents[v]=u;cost[v]=next
         if(!open.includes(v))open.push(v)
         const key=mode==='ucs'?'g = '+next:mode==='greedy'?'h = '+h[v]:'f = '+next+' + '+fmt(p.w)+' × '+h[v]+' = '+fmt(score(v))
         emit(4,'Ghi cha của '+v+' là '+u+'. Ưu tiên '+key+'. '+(v==='G'?'Phải đợi lấy G ra mới dừng.':''),u,v)
       }else emit(4,'Giữ đường cũ tới '+v+' vì '+next+' không nhỏ hơn '+prev+'.',u,v)
     }
   }
   return out
 }
 function drawRoad(d,p,k,{state:s}){
   desk(d,'Kéo trụ A→G dọc, núm giữa ngang. Chạm nút để xem lần xét đầu.',-3,44,.9,14.21)
   const {e,u,v,queue,done,mode,h,path}=s
   for(const [a,edges] of Object.entries(e))for(const [b,w] of edges){
     const [x,z]=roadPos[a],[X,Z]=roadPos[b],active=(a===u&&b===v)||pathContains(path,a,b)
     const dx=X-x,dz=Z-z,dist=Math.hypot(dx,dz),mx=(x+X)/2,mz=(z+Z)/2
     const color=active?gold:path?slate:metal
     stick(d,[x,.258,z],[X,.258,Z],color,active?.118:.073)
     for(const sign of [-1,1]){
       const tip=[x+.75*dx,.319,z+.75*dz]
       stick(d,tip,[tip[0]-(dx*.26+sign*.161*dz)/dist,.319,tip[2]-(dz*.26-sign*.161*dx)/dist],color,.054)
     }
     if(a==='A'){
       const y=.53+w*.19
       const g=d.group(mx,y,mz,{name:'Phí A → G',id:'ag',plane:'xy',drop:(a,y)=>d.set('ag',(y-.53)/.19),click:()=>d.set('ag',p.ag===8?2:p.ag+1)})
       d.cyl(0,-(y-.29)/2,0,.159,y-.29,gold,g)
       d.cyl(0,0,0,.336,.26,gold,g)
       text3(d,0,.37,0,w,gold,g,.46)
     }else text3(d,mx,.56,mz,w,active?gold:cream)
   }
   for(const [name,[x,z]] of Object.entries(roadPos)){
     const on=name===u,known=done.includes(name),waiting=queue.some(([n])=>n===name)
     const c=path?.includes(name)?mint:on?gold:waiting?blue:known?green:slate
     const g=d.group(x,0,z,{name:'Xét '+name,click:()=>{const frames=lessons[roadIds[mode]].sim(p),at=frames.findIndex(f=>f.state.u===name||f.state.v===name);d.jump(at<0?frames.length-1:at)}})
     disc(d,0,0,0,.516,c,g)
     if(on)probe(d,0,.296,0,gold,{},g)
     else d.ball(0,.427,0,.196,c,g)
     const tagText=mode==='ucs'?name+' · '+(s.cost[name]??'∞'):name+' · h'+h[name]
     text3(d,0,on?1.56:.92,0,tagText,on?gold:known?mint:ink,g)
     if(name==='G')flag(d,.58,.01,-.28,coral,g)
   }
   // The same map makes it possible to compare the three priority rules.
   const dial=mode==='weighted'?['w','w',1,3,.25]:mode==='greedy'?['ha','h(A)',0,6,1]:['sb','S→B',1,4,1]
   const [key,label,min,max,step]=dial,value=p[key]
   const z=-.355,dx=1.78
   d.box(-.121,.109,z,2.524,.204,.728,slate)
   stick(d,[-1.011,.247,z],[.769,.247,z],metal,.066)
   const knob=d.group(-1.011+dx*(value-min)/(max-min),.328,z,{name:label,id:'dial',drop:x=>d.set(key,min+(max-min)*(x+1.011)/dx),click:()=>d.set(key,value>=max?min:value+step)})
   d.cyl(0,.032,0,.266,.31,mode==='weighted'?purple:mode==='greedy'?sky:mint,knob)
   text3(d,0,.476,0,label+' = '+fmt(value),mode==='weighted'?purple:mode==='greedy'?sky:mint,knob,.402)
   const cap=mode==='idsA'?'Ngưỡng '+s.bound:mode==='ucs'?'Chờ · g':mode==='greedy'?'Chờ · h':'Chờ · f'
   text3(d,-4.57,.19,2.35,cap,cream)
   if(path)text3(d,1.08,.23,2.39,path.join(' → ')+'   ·   '+pathPrice(path,e),mint,null,.481)
   else if(!queue.length)text3(d,-2.73,.22,2.37,'∅',ink)
   else queue.forEach(([n,val],j)=>{
     const x=-2.07+j*2.09
     d.box(x,.133,2.39,1.83,.204,.694,j===0?gold:slate)
     text3(d,x,.378,2.39,n+' · '+fmt(val),j===0?gold:ink)
   })
 }
 const roadIds={ucs:181,greedy:184,idsA:185,weighted:186}
 lessons[181]={
   formula:'g(S) = 0, g(v) = ∞ với v ≠ S\nu = arg min g(v) trên hàng chờ\ng(v) ← min{g(v), g(u) + c(u,v)}',
   family:graphFamily,alias:'Uniform Cost Search · UCS · Dijkstra',
   title:'Tìm kiếm chi phí đồng nhất',
   intro:'Đường ít cạnh có thể đắt hơn đường vòng. UCS ưu tiên chi phí đã trả và chỉ kết luận khi lấy đích khỏi hàng đợi.',
   steps:['Đặt g(S) = 0 và đưa S vào hàng ưu tiên.','Lấy nút có g nhỏ nhất. Nếu đó là đích, truy lại các nút cha.','Cộng phí từng cạnh đi ra. Gặp đường rẻ hơn thì đổi cha và giảm khóa.'],
   code:['Q = {(S, 0)}','u = lấy_min(Q, g)','nếu u = G thì trả đường đi','t = g[u] + phí(u,v)','nếu t < g[v] thì cập nhật v'],
   detail:'UCS giải bài toán đường đi ít chi phí trên đồ thị có trọng số không âm. Khi lấy nút u có g nhỏ nhất khỏi hàng ưu tiên, mọi đường chưa xét muốn đi tới u đều phải qua một nút đang chờ có chi phí ít nhất bằng g(u). Cạnh không âm bảo đảm phần đường còn lại không làm tổng giảm. Bất biến này giải thích vì sao kiểm tra đích khi lấy ra là an toàn.\nVí dụ các cung một chiều S→A = 3, S→B = 1, B→C = 1, C→G = 3 và A→G = 5. Nhãn mỗi nút ghi giá trị g tốt nhất đang biết. Hòa chi phí thì lấy tên đứng trước theo bảng chữ cái.\nBước 1. Mở S cho g(A) = 3 và g(B) = 1. Lấy B trước rồi cập nhật g(C) = 1 + 1 = 2. Hàng chờ xếp C trước A.\nBước 2. Từ C đặt g(G) = 2 + 3 = 5. Tuy đã phát hiện đích, A vẫn có khóa 3 nên được lấy trước. Đường qua A có tổng 3 + 5 = 8, không cải thiện g(G).\nBước 3. Lấy G có khóa 5 và truy cha G ← C ← B ← S. Đường ba cạnh tốn 5, ít hơn đường hai cạnh tốn 8. Tăng phí S→B lên 4 và giảm A→G còn 3 để thấy tuyến được chọn thay đổi.\nMô phỏng lưu tối đa một khóa mỗi nút và sắp lại danh sách nhỏ sau từng thao tác. Với danh sách kề và đống nhị phân hỗ trợ giảm khóa, độ phức tạp điển hình là O((V+E) log V). Trên không gian vô hạn, điều kiện phí bước có cận dưới dương và số con hữu hạn giúp bảo đảm tính đầy đủ.\nĐọc thêm Russell và Norvig, Artificial Intelligence: A Modern Approach, ấn bản 4, chương 3.',
   quiz:['G đã vào hàng với phí 5 nhưng A còn chờ với phí 3. UCS lấy nút nào trước?',['G','A','Nút vào hàng gần nhất'],1,'UCS chọn g nhỏ nhất. Phát hiện G chưa đủ để xác nhận đường tối ưu.'],
   params:[agParam(),num('sb','Phí S→B',1,1,4)],
   sim:p=>frontier('ucs',p)
 }
 models[181]=drawRoad
 lessons[184]={
   formula:'f(n) = h(n)\nu = arg min f(n) trên hàng chờ\nChi phí thực g(v) = g(cha(v)) + c(cha(v),v)',
   family:graphFamily,alias:'Greedy best-first search · GBFS · heuristic search',
   title:'Tìm kiếm tham lam theo h',
   intro:'Chỉ nhìn khoảng cách ước lượng còn lại, tác tử có thể đến đích rất nhanh nhưng bỏ lỡ tuyến rẻ hơn.',
   steps:['Đặt h là ước lượng phí còn lại từ mỗi đỉnh.','Lấy đỉnh có h nhỏ nhất trong hàng chờ. Vẫn ghi g để tính phí thực.','Dừng khi lấy G. So kết quả với đường có tổng phí nhỏ nhất.'],
   code:['Q = {(S,h(S))}','u = lấy_min(Q, h)','nếu u = G thì trả g[G]','t = g[u] + phí(u,v)','nếu t < g[v] thì lưu cha, thêm v'],
   detail:'Tìm kiếm tham lam theo nút tốt nhất dùng f(n) = h(n). Giá trị h dự đoán phần đường còn lại. Chi phí g đã trả không tham gia khóa ưu tiên. Mô phỏng vẫn giữ đường rẻ nhất đã thấy tới mỗi nút và ưu tiên tên theo thứ tự chữ cái nếu hòa.\nVí dụ h(S) = 3, h(A) = 1, h(B) = 4, h(C) = 3, h(G) = 0. Các cạnh S→A, S→B, A→G, B→C, C→G lần lượt tốn 3, 1, 5, 1, 3.\nBước 1. Sau khi mở S, hàng chờ có A với h = 1 và B với h = 4. Chọn A dù đã tốn 3 để đến A, cao hơn phí 1 để đến B.\nBước 2. A sinh G với g(G) = 3 + 5 = 8. Vì h(G) = 0 nhỏ hơn h(B) = 4, G được lấy ra ngay và tìm kiếm dừng.\nBước 3. Tuyến S→B→C→G chỉ tốn 1 + 1 + 3 = 5. Phần chi phí tăng thêm là 8 − 5 = 3, tương đương 60% so với tối ưu. Nâng h(A) lên 5 để thử thứ tự ngược lại.\nỞ cấu hình gốc, h không hề vượt chi phí thật còn lại. Tính chấp nhận được này vẫn chưa bảo đảm tối ưu cho chiến lược tham lam. Trên đồ thị hữu hạn, loại bỏ lần thăm lặp vô ích giúp thuật toán kết thúc. Trên cây vô hạn, một nhánh luôn có h nhỏ có thể khiến các nhánh khác chờ mãi.\nĐọc thêm Russell và Norvig, Artificial Intelligence: A Modern Approach, ấn bản 4, chương 3.',
   quiz:['A có (g,h) = (3,1), B có (1,4). Tìm kiếm tham lam chọn nút nào?',['A','B','Hòa'],0,'Chiến lược này so h, nên 1 thắng 4 bất kể chi phí đã đi.'],
   params:[agParam(),num('ha','Ước lượng h(A)',1,0,6)],
   sim:p=>frontier('greedy',p)
 }
 models[184]=drawRoad
 lessons[185]={
   formula:'f(n) = g(n) + h(n), T₀ = h(S)\nTₖ₊₁ = min{f(n) | n bị cắt vì f(n) > Tₖ}',
   family:graphFamily,alias:'Iterative Deepening A* · IDA* · contour search',
   title:'IDA* và ngưỡng chi phí',
   intro:'IDA* dùng bộ nhớ theo đường đi hiện tại. Mỗi lượt duyệt sâu chỉ đi qua những nút có tổng chi phí ước tính không vượt ngưỡng.',
   steps:['Đặt ngưỡng đầu bằng h(S). Duyệt sâu, xét A trước B.','Cắt nhánh nếu f = g + h vượt ngưỡng. Nhớ f nhỏ nhất đã vượt.','Nếu chưa tìm được đích, dùng giá trị vượt nhỏ nhất làm ngưỡng mới.'],
   code:['T = h(S)','f = g + h','nếu f > T thì ghi min_vượt, lùi','nếu là G thì trả đường, nếu không DFS','T = min_vượt rồi duyệt lại'],
   detail:'IDA* thay hàng ưu tiên lớn của A* bằng những lần duyệt sâu có giới hạn f. Gọi T là ngưỡng của lượt hiện tại. Khi f vượt T, ta cắt nhánh trước khi kiểm tra đích. Giá trị f nhỏ nhất bị loại là ngưỡng kế tiếp. Trong mô phỏng, thanh dưới hiển thị ngăn xếp từ gốc đến nút đang xét, cùng f của mỗi nút.\nVí dụ h(S,A,B,C,G) = (3,1,4,3,0). Phí các cung S→A, S→B, A→G, B→C, C→G lần lượt là 3, 1, 5, 1, 3. Tại S luôn thử A trước B.\nBước 1. Đặt T = 3. Tại A có f = 3 + 1 = 4 và tại B có f = 1 + 4 = 5. Cả hai bị cắt. Giá trị nhỏ nhất vượt ngưỡng là 4.\nBước 2. Khi T = 4, đi qua A nhưng G có f = 3 + 5 = 8 nên phải lùi. B có f = 5 cũng bị cắt. Ngưỡng mới là min(8, 5) = 5.\nBước 3. Khi T = 5, tuyến qua A vẫn quá đắt. Ở nhánh B, f(B) = 5, f(C) = 2 + 3 = 5 và f(G) = 5. Trả về S→B→C→G với phí 5.\nVới heuristic chấp nhận được, phí bước có cận dưới dương và số nhánh hữu hạn, ngưỡng không nhảy qua phí tối ưu trước khi tìm được lời giải. Nếu duyệt từng con khi cần và chỉ giữ tập đỉnh trên đường hiện tại, bộ nhớ phụ theo độ sâu là O(d). Cái giá phải trả là mở lại nhiều nút qua các lượt.\nĐọc thêm Korf, Depth-First Iterative-Deepening: An Optimal Admissible Tree Search, Artificial Intelligence, 1985.',
   quiz:['Một lượt cắt các nhánh có f bằng 8, 5 và 7. Ngưỡng kế tiếp của IDA* là gì?',['8','7','5'],2,'Ngưỡng mới là f nhỏ nhất đã vượt ngưỡng cũ, bằng 5.'],
   params:[agParam(),num('sb','Phí S→B',1,1,4)],
   sim(p){
     const e=roadGraph(p.ag,p.sb),h=heuristic(1),out=[]
     let bound=h.S,turn=0
     while(turn<12){
       turn++
       let next=Infinity
       const done=[],queue=[]
       function emit(line,msg,u,path=null){
         out.push(frame(line,msg,['Lượt '+turn,'T = '+bound,'Độ sâu '+Math.max(0,queue.length-1)],{e,h,done:done.slice(),queue:queue.slice(),u,path,mode:'idsA',bound}))
       }
       emit(0,'Lượt '+turn+' bắt đầu ở S với ngưỡng T = '+bound+'.','S')
       function dfs(u,g){
         const f=g+h[u]
         queue.push([u,f]);done.push(u)
         emit(1,'Tại '+u+', f = '+g+' + '+h[u]+' = '+f+'. Ngưỡng hiện tại là '+bound+'.',u)
         if(f>bound){
           next=Math.min(next,f)
           emit(2,'Cắt '+u+' vì '+f+' > '+bound+'. Giá trị vượt nhỏ nhất hiện là '+next+'.',u)
         }else if(u==='G'){
           const path=queue.map(item=>item[0])
           emit(3,'G nằm trong ngưỡng. '+path.join(' → ')+' tốn '+g+' sau '+turn+' lượt.',u,path)
           return true
         }else{
           for(const [v,w] of e[u])if(!queue.some(([n])=>n===v)&&dfs(v,g+w))return true
         }
         queue.pop()
         return false
       }
       if(dfs('S',0)||!Number.isFinite(next))break
       emit(4,'Chưa có đường thỏa ngưỡng. Thay T = '+bound+' bằng '+next+' rồi quay lại S.','S')
       bound=next
     }
     return out
   }
 }
 models[185]=drawRoad
 lessons[186]={
   formula:'f(n) = g(n) + w h(n), w ≥ 1\nVới h chấp nhận được và cho phép mở lại nút, C ≤ w C*',
   family:graphFamily,alias:'Weighted A* · WA* · bounded suboptimal search',
   title:'A* có trọng số',
   intro:'Tăng ảnh hưởng của heuristic có thể giảm số nút phải xét nhưng làm lời giải đắt hơn. Hãy tìm trọng số khiến tuyến đường đổi.',
   steps:['Dùng khóa f = g + w × h với w ≥ 1.','Mở nút có khóa nhỏ nhất. Nếu gặp g tốt hơn, cập nhật và cho phép mở lại.','Lấy đích ra rồi đối chiếu chi phí với nghiệm tối ưu và cận w lần.'],
   code:['Q = {(S, w × h(S))}','u = lấy_min(Q, g + w × h)','nếu u = G thì trả g[G]','t = g[u] + phí(u,v)','nếu t < g[v] thì đưa lại v vào Q'],
   detail:'Weighted A* dùng w ≥ 1 để khuếch đại ước lượng chi phí còn lại. Tại w = 1 ta thu được A*. Số hạng g vẫn có mặt ở mọi w hữu hạn. Mỗi khi tìm thấy đường rẻ hơn tới một nút, mô phỏng cập nhật g và cho nút đó vào lại hàng nếu cần. Các khóa hòa được giải theo thứ tự tên.\nVí dụ w = 2, h(A) = 1, h(B) = 4, h(C) = 3, h(G) = 0. Cạnh S→A tốn 3, A→G tốn 5. Nhánh S→B→C→G tốn lần lượt 1, 1, 3.\nBước 1. Hai khóa đầu là f(A) = 3 + 2 × 1 = 5 và f(B) = 1 + 2 × 4 = 9. Thuật toán lấy A.\nBước 2. Từ A sinh G với f(G) = 3 + 5 + 2 × 0 = 8. Vì 8 < 9, G được lấy trước B. Phí lời giải là 8.\nBước 3. Nghiệm tối ưu có giá 5. Tỉ số thực tế 8/5 = 1,6 nằm dưới cận 2. Đổi w về 1. G vẫn được sinh từ A trước nhưng B còn chờ với khóa 5, nên lần này vẫn có cơ hội cải thiện G.\nKhi h chấp nhận được, h(G) = 0 và nút được mở lại khi cần, trên đường tối ưu luôn có một nút biên n đã biết g tối ưu cho đến khi tìm thấy đích. Khóa của n thỏa g*(n) + wh(n) ≤ wC* do g* không âm. Khi lấy G theo khóa nhỏ nhất, ta có g(G) ≤ wC*. Cận này không hứa tốc độ tăng theo w.\nĐọc thêm Pohl, Heuristic Search Viewed as Path Finding in a Graph, Artificial Intelligence, 1970.',
   quiz:['Với w = 2, g = 1 và h = 4, khóa ưu tiên bằng bao nhiêu?',['5','9','10'],1,'Khóa bằng 1 + 2 × 4 = 9. Chỉ h được nhân với trọng số.'],
   params:[agParam(),num('w','Trọng số w',2,1,3,.25)],
   sim(p){
     const out=frontier('weighted',p),last=out.at(-1),v=last.state.cost.G
     last.msg='Đường '+last.state.path.join(' → ')+' tốn '+v+'. Tỉ số '+v+'/5 = '+fmt(v/5)+' ≤ w = '+fmt(p.w)+'.'
     return out
   }
 }
 models[186]=drawRoad


 const tree={S:['A','B'],A:['C','D'],B:['E','F'],C:['H'],D:[],E:[],F:['G'],H:[],G:[]}
 const treePos={S:[-4.78,-.03],A:[-2.09,-1.48],B:[-2.09,1.28],C:[.86,-2.12],D:[.86,-.74],E:[.86,.65],F:[.86,2.03],H:[4.29,-2.09],G:[4.29,2.03]}
 const treeGoals=['C','D','E','F','H','G']
 lessons[182]={
   formula:'L = 0, 1, …, d\nSố lượt thăm tối đa trên cây b nhánh đến độ sâu d\nN = Σᵢ₌₀ᵈ (d − i + 1) bⁱ',
   family:graphFamily,alias:'Iterative deepening search · depth limited DFS · IDS · IDDFS',
   title:'Tìm sâu dần IDS',
   intro:'Khi chưa biết đích ở sâu đến đâu, ta có thể duyệt sâu nhiều lần. Mỗi lần cho phép đi xa thêm một cạnh trước khi quay lại.',
   steps:['Bắt đầu với giới hạn L = 0 và chạy DFS từ gốc.','Kiểm tra đích trước khi cắt tại độ sâu L. Xét các con từ trên xuống dưới.','Nếu còn nhánh bị cắt, tăng L và chạy lại đến khi tìm thấy đích hoặc hết mức cho phép.'],
   code:['với L từ 0 đến L_tối_đa','    DFS(u, sâu = d)','    nếu u là đích thì trả đường','    nếu d = L thì lùi','    duyệt từng con ở độ sâu d+1'],
   detail:'Tìm kiếm sâu dần lặp lại tìm kiếm theo chiều sâu có giới hạn. Nút ở đúng giới hạn vẫn được kiểm tra đích nhưng không sinh thêm con. Một lượt có thể kết thúc vì tìm thấy lời giải, vì hết mọi nhánh hoặc vì phải cắt ở biên. Trường hợp cuối chưa cho phép kết luận rằng đích không tồn tại.\nVí dụ cây có gốc S, các con A, B. A có C, D. B có E, F. C dẫn tới H, còn F dẫn tới G. Đích là G, giới hạn tối đa bằng 3. Đếm một lượt thăm mỗi lần một nút được kiểm tra kể cả khi nút đã xuất hiện ở vòng trước.\nBước 1. Giới hạn 0 thăm S một lần. Giới hạn 1 thăm S, A, B. Tổng đến đây là 1 + 3 = 4 lần kiểm tra.\nBước 2. Giới hạn 2 thăm S, A, C, D, B, E, F theo đúng thứ tự DFS. Có 7 lần nữa. C và F chưa thể đi tới con nên phải tăng giới hạn.\nBước 3. Giới hạn 3 thăm S, A, C, H, D, B, E, F, G. Kết quả S→B→F→G có ba cạnh. Tổng số lượt thăm là 1 + 3 + 7 + 9 = 20, nhiều hơn số đỉnh phân biệt là 9.\nVới hệ số phân nhánh b > 1 và lời giải nông nhất ở độ sâu d, tổng công việc trên cây đều có bậc O(bᵈ). Giữ ngăn xếp đệ quy và sinh từng con khi cần chỉ tốn O(d) bộ nhớ đường đi. IDS cho đường ít cạnh nhất khi chi phí mỗi cạnh bằng nhau. Nếu áp dụng lên đồ thị có chu trình, cần kiểm tra lặp trên đường hiện tại hoặc quản lý độ sâu còn lại thận trọng.\nĐọc thêm Korf, Depth-First Iterative-Deepening: An Optimal Admissible Tree Search, 1985.',
   quiz:['Đỉnh đích nằm đúng độ sâu L. Tìm kiếm có giới hạn xử lý ra sao?',['Bỏ qua đỉnh đó','Chờ lượt L+1','Kiểm tra đích ngay'],2,'Vẫn kiểm tra đỉnh ở độ sâu L. Giới hạn chỉ chặn việc sinh thêm con.'],
   params:[options('goal','Đích',5,treeGoals),num('limit','Mức tối đa',3,0,3)],
   sim({goal,limit}){
     const target=treeGoals[goal],out=[]
     let visits=0
     for(let bound=0;bound<=limit;bound++){
       const seen=[],branch=[]
       let cut=false
       const emit=(line,msg,event='walk')=>out.push(frame(line,msg,['L = '+bound,'Thăm '+visits,'Đích '+target],{target,bound,seen:[...seen],branch:[...branch],visits,event}))
       emit(0,'Mở lượt L = '+bound+'. S ở độ sâu 0. Chi phí mỗi cạnh bằng 1.','init')
       function walk(u,d){
         seen.push(u);branch.push(u);visits++
         emit(1,'Thăm '+u+' ở độ sâu '+d+'. Ngăn xếp '+branch.join(' → ')+'. Đây là lượt thăm thứ '+visits+'.')
         if(u===target){
           emit(2,'Đã đến '+u+'. Đường '+branch.join(' → ')+' dài '+d+' cạnh. Tổng '+visits+' lần kiểm tra.','goal')
           return true
         }
         if(d===bound&&tree[u].length){
           cut=true
           emit(3,'Độ sâu '+d+' chạm giới hạn '+bound+'. '+u+' còn '+tree[u].length+' con chưa xét. Quay lại.','cut')
         }else if(d<bound){
           for(const v of tree[u])if(walk(v,d+1))return true
         }
         branch.pop()
         return false
       }
       if(walk('S',0))break
       if(!cut||bound===limit){
         emit(3,cut?'Hết giới hạn '+limit+' sau '+visits+' lượt thăm. Chưa thể kết luận đích không tồn tại.':'Đã duyệt hết cây mà không gặp đích.','stop')
         break
       }
       emit(4,'Vừa kiểm tra '+seen.length+' nút trong lượt này. Tăng từ '+bound+' lên '+(bound+1)+' rồi bắt đầu lại ở S.','next')
     }
     return out
   }
 }
 models[182]=(d,p,k,{state:s})=>{
   desk(d,'Kéo cờ vàng tới đỉnh mới. Chạm đỉnh để thăm theo DFS.',-4,52,.63,14.45)
   const layerX=[-4.78,-2.09,.86,4.29]
   const here=s.branch.at(-1)
   const depth=Object.fromEntries(Object.keys(treePos).map(a=>[a,layerX.indexOf(treePos[a][0])]))
   for(let j=0;j<4;j++){
     const x=layerX[j]
     d.box(x,.06,0,.25,.11,4.95,s.bound===j?gold:slate)
     text3(d,x,.722,-2.926,'d = '+j,s.bound===j?gold:ink,null,.406)
   }
   for(const [a,children] of Object.entries(tree)){
     for(const b of children){
       const [x,z]=treePos[a],[u,v]=treePos[b]
       stick(d,[x,.263,z],[u,.263,v],pathContains(s.branch,a,b)?gold:depth[b]>s.bound?slate:metal,.08)
     }
   }
   for(const [a,[x,z]] of Object.entries(treePos)){
     const marked=s.seen.includes(a),on=a===here
     const g=d.group(x,0,z,{name:'Đỉnh '+a,click:()=>{
       const at=lessons[182].sim(p).findIndex(f=>f.state.branch.at(-1)===a&&f.state.bound>=s.bound)
       if(at>=0)d.jump(at)
       else if(treeGoals.includes(a))d.set('goal',treeGoals.indexOf(a))
       else d.jump(0)
     }})
     disc(d,0,0,0,.419,on?s.event==='cut'?coral:gold:marked?green:depth[a]<=s.bound?blue:slate,g)
     if(on)d.ball(0,.49,0,.204,gold,g)
     text3(d,0,on?.94:.619,0,a,on?gold:marked?mint:ink,g)
   }
   const [x,z]=treePos[s.target]
   const goal=d.group(x+.702,.132,z,{name:'Đích '+s.target,id:'flag',drop:(u,y,v)=>{
     const dist=n=>(treePos[n][0]+.702-u)**2+(treePos[n][1]-v)**2
     const nearest=treeGoals.reduce((a,b)=>dist(a)<dist(b)?a:b)
     d.set('goal',treeGoals.indexOf(nearest))
   },click:()=>d.set('goal',(p.goal+1)%treeGoals.length)})
   d.cyl(0,.09,0,.25,.191,gold,goal)
   flag(d,0,.19,0,gold,goal)
   text3(d,-4.43,.43,2.28,s.event==='stop'?'Tới hạn':'L = '+s.bound,cream)
 }

 const biPos={S:[-4.7,-.32],A:[-2.52,-1.79],B:[-2.52,1.12],C:[-.16,-1.79],D:[-.16,1.12],E:[2.18,-1.79],F:[2.18,1.12],G:[4.62,-.32]}
 const biGoals=['G','F','E']
 lessons[183]={
   formula:'m = arg min [dF(v) + dB(v)] trên hai vùng giao nhau\nD = dF(m) + dB(m)',
   family:graphFamily,alias:'Bidirectional BFS · breadth-first search · two frontiers',
   title:'BFS hai chiều',
   intro:'Hai đội tìm đường cùng lúc từ điểm đi và điểm đến. Khi hai vùng đã thăm chạm nhau, ta nối hai chuỗi cha thành một tuyến.',
   steps:['Tạo hai hàng đợi riêng cho S và đích. Mỗi cạnh dài một đơn vị.','Luân phiên mở trọn một lớp cùng khoảng cách. Ghi cha riêng ở hai phía.','Kiểm tra các đỉnh chung sau mỗi lớp. Nối hai đường có tổng khoảng cách nhỏ nhất.'],
   code:['F = {S}, B = {đích}','mở hết lớp kế của một phía','ghi khoảng cách và cha nếu mới','m = argmin(dF[v]+dB[v]), v chung','nối đường S→m và m→đích'],
   detail:'BFS hai chiều áp dụng khi đã biết một đích cụ thể và có thể duyệt ngược từ đó. Mô hình dùng đồ thị vô hướng không trọng số. Nếu đồ thị có hướng, hàng từ đích phải đi theo cung đảo. Từng phía có bảng khoảng cách và bảng cha độc lập. Mở hết một lớp giúp duy trì thứ tự khoảng cách và tránh dừng tùy tiện giữa hai lượt mở nút.\nVí dụ có hai hành lang S–A–C–E–G và S–B–D–F–G. Mỗi cạnh dài 1. Chưa bật cầu chéo A–F. Thử từ S trước rồi lần lượt đổi phía.\nBước 1. Từ S khám phá A và B với dF = 1. Từ G khám phá E và F với dB = 1. Chưa có đỉnh nào được thăm từ cả hai đầu.\nBước 2. Phía S đi thêm một lớp và ghi dF(C) = dF(D) = 2. Phía G cũng đi thêm một lớp và ghi dB(C) = dB(D) = 2. Hai đỉnh chung đều có tổng 2 + 2 = 4.\nBước 3. Khi hòa, chọn tên đứng trước nên điểm gặp là C. Theo cha bên trái ta có C←A←S. Theo cha bên phải ta có C→E→G. Nối lại thành S→A→C→E→G, chiều dài 4.\nBật cầu A–F. Độ dài mới bằng 3 qua S→A→F→G. Với cây đều, hai phía có hệ số phân nhánh b tương tự và khoảng cách d, mỗi phía thường chỉ cần vươn tới gần d/2 nên khối lượng lý tưởng cỡ O(b^(d/2)). Trên đồ thị hữu hạn lưu bằng danh sách kề, cận xấu nhất vẫn là O(V+E).\nĐọc thêm Russell và Norvig, Artificial Intelligence: A Modern Approach, ấn bản 4, chương 3.',
   quiz:['Đỉnh chung C có dF = 2 và dB = 2. Tuyến qua C dài bao nhiêu cạnh?',['4','2','5'],0,'Hai số đếm là số cạnh ở mỗi phía. Nối tại C cho 2 + 2 = 4, không thêm cạnh.'],
   params:[options('goal','Đích',0,biGoals),options('bridge','Cầu A–F',0,['Tắt','Bật'])],
   sim({goal,bridge}){
     const target=biGoals[goal],edges=['SA','SB','AC','BD','CE','DF','EG','FG',...(bridge?['AF']:[])]
     const edgesAt=a=>edges.filter(pair=>pair.includes(a)).map(pair=>pair.replace(a,'')).sort()
     const seen=[{S:0},{[target]:0}],parents=[{},{}],q=[['S'],[target]],out=[]
     const emit=(line,msg,u='',path=[],meet='')=>out.push(frame(line,msg,['Từ S '+Object.keys(seen[0]).length,'Từ '+target+' '+Object.keys(seen[1]).length,...(path.length?['Dài '+(path.length-1)]:[])],{edges,target,F:{...seen[0]},B:{...seen[1]},front:[...q[0]],back:[...q[1]],u,path,meet}))
     emit(0,'Khởi tạo dF(S) = 0 và dB('+target+') = 0. '+(bridge?'Có cầu nối A–F.':'Hai hành lang độc lập.'))
     for(let t=0;t<12;t++){
       const side=t%2,layer=q[side],dist=seen[side],dir=side?'B':'F'
       if(!layer.length)break
       emit(1,'Phía '+(side?target:'S')+' mở lớp '+dist[layer[0]]+' gồm '+layer.join(', ')+'.')
       q[side]=[]
       for(const u of layer){
         const fresh=[]
         for(const v of edgesAt(u))if(dist[v]===undefined){
           dist[v]=dist[u]+1;parents[side][v]=u;q[side].push(v);fresh.push(v)
         }
         emit(2,'Từ '+u+(fresh.length?' ghi '+fresh.join(', ')+' với d'+dir+' = '+dist[u]+' + 1 = '+(dist[u]+1)+'.':', mọi đỉnh kề đã được ghi ở phía này.'),u)
       }
       const length=v=>seen[0][v]+seen[1][v]
       const both=Object.keys(seen[0]).filter(v=>seen[1][v]!==undefined).sort((a,b)=>length(a)-length(b)||a.localeCompare(b))
       if(both.length){
         const m=both[0],chain=i=>{let u=m,path=[];while(u){path.push(u);u=parents[i][u]}return path}
         const path=chain(0).reverse().concat(chain(1).slice(1))
         emit(3,'Tập chung gồm '+both.join(', ')+'. Chọn '+m+' với tổng khoảng cách '+seen[0][m]+' + '+seen[1][m]+' = '+length(m)+'.',m,[],m)
         emit(4,'Nối tại '+m+' được '+path.join(' → ')+', dài '+(path.length-1)+' cạnh.',m,path,m)
         break
       }
       emit(3,'Hai vùng chưa có đỉnh chung. Đổi sang phía '+(side?'S':target)+'.')
     }
     return out
   }
 }
 models[183]=(d,p,k,{state:s})=>{
   desk(d,'Kéo công tắc sang hai phía. Chạm G, E hoặc F để đổi đích.',-4,47,.74,14.48)
   for(const edge of s.edges){
     const [a,b]=edge,[x,z]=biPos[a],[X,Z]=biPos[b],on=pathContains(s.path,a,b)
     const color=on?gold:edge==='AF'?purple:s.F[a]!=null&&s.F[b]!=null?blue:s.B[a]!=null&&s.B[b]!=null?coral:metal
     stick(d,[x,.39,z],[X,.39,Z],color,on?.127:.083)
     if(edge==='AF')d.ball((x+X)/2,.39,(z+Z)/2,.15,purple)
   }
   for(const [n,[x,z]] of Object.entries(biPos)){
     const a=s.F[n],b=s.B[n],both=a!=null&&b!=null
     const g=d.group(x,0,z,{name:'Đỉnh '+n,click:()=>biGoals.includes(n)?d.set('goal',biGoals.indexOf(n)):d.jump(Math.max(0,lessons[183].sim(p).findIndex(f=>f.state.u===n)))})
     const color=both?gold:a!=null?blue:b!=null?coral:slate
     disc(d,0,0,0,.5,color,g)
     d.cyl(0,.38,0,.321,.255,color,g)
     if(s.u===n)d.ball(0,.614,0,.188,gold,g)
     const value=both?a+'+'+b:a??b??'–'
     text3(d,0,.998,0,n+' · '+value,both?gold:a!=null?sky:b!=null?cream:ink,g)
     if(n===s.target||n==='S')flag(d,n==='S'?-.65:.56,.1,-.38,n==='S'?blue:coral,g)
   }
   text3(d,-4.07,.26,2.625,'S · '+(s.front.join(',')||'∅'),sky)
   text3(d,4.03,.26,2.625,s.target+' · '+(s.back.join(',')||'∅'),cream)
   stick(d,[-1.13,.219,2.34],[1.13,.219,2.34],ink,.159)
   const sw=d.group(p.bridge?1.13:-1.13,.291,2.34,{id:'bridge',name:'Cầu chéo A–F',drop:x=>d.set('bridge',+(x>=0)),click:()=>d.set('bridge',1-p.bridge)})
   d.box(0,0,0,1.291,.451,.639,p.bridge?purple:metal,sw)
   text3(d,0,.324,0,p.bridge?'Bật':'Tắt',gold,sw)
 }


 const score=[1,4,7,5,3,6,9,8,5]
 const neighbors=x=>[x-1,x+1].filter(i=>i>=0&&i<score.length).sort((a,b)=>score[b]-score[a]||a-b)
 const startParam=(x=2)=>num('start','Xuất phát',x,0,8)
 function landscape(d,p,k,{state:s}){
   desk(d,'Kéo rô-bốt hoặc chạm cột để chọn điểm xuất phát.',-5,37,1.14,14.19)
   const X=i=>(i-4)*1.215,Y=i=>.166+score[i]*.296
   for(let i=0;i<9;i++){
     const z=-.61,x=X(i),y=Y(i),locked=s.lock?.includes(i)
     const color=s.x===i?gold:s.try===i?coral:locked?purple:i===s.best?mint:blue
     const g=d.group(x,0,z,{name:'Chọn x = '+i,click:()=>d.set('start',i)})
     d.box(0,y/2,0,1.048,y,1.64,slate,g)
     d.box(0,y-.117,0,1.075,.245,1.68,color,g)
     d.box(0,y/2,.812,.823,y-.14,.059,color,g)
     text3(d,0,y-.144,.897,score[i],color===blue?sky:color,g,.449)
     text3(d,0,.165,1.542,'x'+i,locked?purple:i===s.x?gold:ink,g,.392)
     if(i===s.best)flag(d,-.422,y,-.544,mint,g)
     if(locked)d.box(0,y+.16,0,.76,.239,.24,purple,g)
   }
   probe(d,X(s.x),Y(s.x),-.61,gold,{id:'traveller',name:'Điểm xuất phát',drop:x=>d.set('start',x/1.215+4),click:()=>d.set('start',(s.x+1)%9)})
   if(s.try!=null&&s.try!==s.x){
     const a=[X(s.x),Y(s.x)+.452,-.52],b=[X(s.try),Y(s.try)+.425,-.52]
     stick(d,a,b,coral,.071)
     d.ball(...b,.216,coral)
   }
   if(s.temp!=null){
     d.box(-3.4,.108,2.625,3.69,.196,.402,slate)
     const span=s.temp*3.6/8
     d.box(-5.2+span/2,.231,2.625,span,.128,.254,coral)
     text3(d,0,.34,2.625,'T = '+fmt(s.temp,2),cream)
     text3(d,3.61,.34,2.625,'P = '+(s.prob==null?'–':fmt(s.prob,3)),gold)
   }else if(s.lock){
     text3(d,-2.76,.26,2.625,'Cấm về '+(s.lock.length?s.lock.map(x=>'x'+x).join(', '):'∅'),purple)
     text3(d,2.62,.26,2.625,'Tốt nhất x'+s.best+' · '+score[s.best],mint)
   }else{
     text3(d,-2.71,.295,2.625,'Lượt leo '+s.round,gold)
     text3(d,2.52,.295,2.625,'Tốt nhất x'+s.best+' · '+score[s.best],mint)
   }
 }
 models[187]=models[188]=models[189]=landscape
 const terrain='Ví dụ bảng điểm H tại x từ 0 đến 8 lần lượt là [1, 4, 7, 5, 3, 6, 9, 8, 5]. Mục tiêu là cực đại hóa H bằng các bước sang trái hoặc phải một ô. Cờ xanh đánh dấu nghiệm tốt nhất đã gặp.'
 const restart=[null,5,8,0]
 lessons[187]={
   formula:'y = arg max H(z) với z ∈ N(x)\nChuyển đến y khi H(y) > H(x)\nP(thành công sau r lượt độc lập) = 1 − (1 − q)ʳ',
   family:optFamily,alias:'Steepest ascent hill climbing · random restart · local maxima',
   title:'Leo đồi và khởi động lại',
   intro:'Đi tới hàng xóm tốt nhất có thể khiến ta mắc kẹt ở một đỉnh thấp. Thử leo lần nữa từ một sườn khác và giữ kỷ lục.',
   steps:['Tìm ô kề có điểm lớn nhất.','Chỉ đi nếu điểm tăng nghiêm ngặt. Nếu hết bước tăng, ghi nhận đỉnh cục bộ.','Bắt đầu lại tại vị trí đã chọn và giữ nghiệm tốt nhất qua hai lượt.'],
   code:['x = điểm bắt đầu của lượt','y = argmax H(z), z kề x','nếu H(y) > H(x) thì x = y','nếu không thì dừng lượt leo','trả nghiệm tốt nhất mọi lượt'],
   detail:'Leo đồi dốc nhất xét toàn bộ lân cận N(x) rồi chọn y có H(y) lớn nhất. Điều kiện H(y) > H(x) ngăn chu trình trên không gian hữu hạn. Tại điểm dừng ta chỉ biết H(x) ≥ H(y) với mọi y thuộc N(x). Một thung lũng có thể ngăn cách điểm dừng với đỉnh toàn cục.\n'+terrain+'\nBước 1. Bắt đầu ở x = 1 có H = 4. Hai hàng xóm x = 0 và x = 2 có điểm 1 và 7. Chuyển đến 2, tăng 7 − 4 = 3 điểm.\nBước 2. Tại x = 2, hai điểm kề có H = 4 và 5. Vì max(4, 5) = 5 < 7, lượt đầu dừng ở đỉnh cục bộ 2. Không thể vượt thung lũng bằng các bước tăng liên tục.\nBước 3. Khởi động lại tại 5, điểm bằng 6. Ô 6 có điểm 9 lớn hơn cả 6 lẫn điểm 3 của ô 4. Leo lên 6 rồi dừng vì hai phía chỉ đạt 6 và 8. Giữ 9 thay vì 7.\nTrong mô phỏng ta tự chọn điểm khởi động lại để đối chiếu các miền hội tụ. Nếu mỗi lần chọn điểm độc lập ngẫu nhiên và xác suất đến đỉnh toàn cục là q thì xác suất thành công sau r lần là 1 − (1 − q)ʳ. Công thức không áp dụng trực tiếp cho các lần chọn cố định. Thử khởi động lại ở 0 để thấy hai lần có thể về cùng một đỉnh.\nĐọc thêm Russell và Norvig, Artificial Intelligence: A Modern Approach, ấn bản 4, chương 4.',
   quiz:['Điểm hiện tại bằng 7, hai hàng xóm được 4 và 5. Leo đồi nghiêm ngặt làm gì?',['Đi tới 5','Dừng lượt leo','Nhảy đến đỉnh 9'],1,'Cả hai hàng xóm đều kém hơn 7. Chỉ một lần khởi động lại mới có thể đổi miền tìm kiếm.'],
   params:[startParam(1),options('reset','Leo lại',1,['Tắt','x = 5','x = 8','x = 0'])],
   sim({start,reset}){
     const out=[]
     let best=start,round=0,x=start
     const emit=(line,msg,y)=>out.push(frame(line,msg,['Lượt '+round,'H = '+score[x],'Kỷ lục '+score[best]],{x,best,round,try:y}))
     for(const a of [start,restart[reset]]){
       if(a==null)break
       round++;x=a
       if(score[x]>score[best])best=x
       emit(0,(round===1?'Xuất phát':'Khởi động lại')+' ở x = '+x+', H = '+score[x]+'. Điểm cao nhất đã gặp là '+score[best]+'.')
       for(let j=0;j<9;j++){
         const n=neighbors(x),y=n[0]
         emit(1,n.map(i=>'H('+i+') = '+score[i]).join(', ')+'. Láng giềng tốt nhất là '+y+'.',y)
         if(score[y]<=score[x]){
           emit(3,'H('+y+') = '+score[y]+' ≤ '+score[x]+'. Dừng tại đỉnh cục bộ x = '+x+'.')
           break
         }
         const prev=x
         x=y
         if(score[x]>score[best])best=x
         emit(2,'Đi từ '+prev+' tới '+x+'. Mức tăng '+score[x]+' − '+score[prev]+' = '+(score[x]-score[prev])+'.')
       }
     }
     emit(4,'Sau '+round+' lượt, chọn x = '+best+' với H = '+score[best]+'. '+(best===6?'Đây là điểm cao nhất trên bảng.':'Bảng còn đỉnh cao hơn ở x = 6.'))
     return out
   }
 }
 lessons[188]={
   formula:'Δ = H(y) − H(x)\nP(nhận) = min{1, exp(Δ/T)}\nTₖ₊₁ = 0,8 Tₖ',
   family:optFamily,alias:'Simulated annealing · Metropolis acceptance · SA',
   title:'Mô phỏng tôi luyện',
   intro:'Chấp nhận một bước giảm điểm đôi khi giúp vượt qua thung lũng. Nhiệt độ điều khiển mức sẵn lòng thử nước đi mạo hiểm.',
   steps:['Chọn ngẫu nhiên một ô kề y và tính Δ = H(y) − H(x).','Chấp nhận với xác suất min(1, exp(Δ/T)). So với số u trong [0,1).','Hạ nhiệt T ← 0,8T sau mỗi lần thử và giữ nghiệm tốt nhất.'],
   code:['đặt T = T₀ và x = x₀','y = ô kề, Δ = H(y) − H(x)','P = min(1, exp(Δ/T))','nếu u < P thì x = y','T = 0,8 × T'],
   detail:'Mô phỏng tôi luyện dùng quy tắc Metropolis để điều khiển việc nhận bước đi kém hơn. Với mục tiêu cực đại, Δ = H(y) − H(x). Bước không giảm điểm luôn được nhận. Khi Δ < 0, xác suất nhận exp(Δ/T) gần 1 nếu T lớn và tiến về 0 khi T giảm về 0.\n'+terrain+' Để tái hiện thí nghiệm, tám hướng thử cố định là phải, phải, phải, phải, trái, phải, trái, trái. Ở biên chỉ còn một hướng hợp lệ. Dãy u là 0,4 / 0,4 / 0,6 / 0,1 / 0,8 / 0,45 / 0,5 / 0,3.\nBước 1. Từ x = 2 đi thử sang 3 ở T = 4. Hiệu điểm 5 − 7 = −2 cho P = exp(−2/4) ≈ 0,607. Vì 0,4 < 0,607 nên nhận bước đi, nhưng kỷ lục vẫn là 7.\nBước 2. Hạ T xuống 4 × 0,8 = 3,2. Đi thử từ 3 sang 4 cho Δ = 3 − 5 = −2. Xác suất còn exp(−2/3,2) ≈ 0,535. Lần rút 0,4 vẫn đủ nhỏ để qua đáy.\nBước 3. Tại T = 2,56, đi từ 4 sang 5 cho Δ = 3 nên P = 1. Tiếp tục đến 6 cũng tăng 3 điểm và nâng kỷ lục lên 9. Lần thử lùi từ 6 về 5 có P ≈ 0,160 nhỏ hơn 0,8 nên bị từ chối.\nThử T ban đầu bằng 1. Xác suất nhận bước giảm đầu tiên chỉ còn exp(−2) ≈ 0,135. Lịch hạ nhiệt theo cấp số nhân dễ triển khai nhưng không bảo đảm tìm được cực trị toàn cục sau số bước hữu hạn.\nĐọc thêm Kirkpatrick, Gelatt và Vecchi, Optimization by Simulated Annealing, Science, 1983.',
   quiz:['Với Δ = −2 và T = 4, xác suất nhận bước giảm xấp xỉ bao nhiêu?',['0,135','1','0,607'],2,'exp(−2/4) = exp(−0,5) ≈ 0,607. Khi T giảm, bước giảm này khó được nhận hơn.'],
   params:[startParam(),num('heat','Nhiệt T₀',4,1,8)],
   sim({start,heat}){
     const out=[],u=[.4,.4,.6,.1,.8,.45,.5,.3]
     let x=start,best=start,temp=heat,prob=null
     const emit=(line,msg,y)=>out.push(frame(line,msg,['x = '+x,'H = '+score[x],'Kỷ lục '+score[best]],{x,best,temp,prob,try:y}))
     emit(0,'Bắt đầu tại '+x+' với T = '+heat+'. Tám lần thử dùng cùng một dãy số để so sánh nhiệt độ.')
     ;[1,1,1,1,-1,1,-1,-1].forEach((dir,i)=>{
       const y=score[x+dir]==null?x-dir:x+dir,delta=score[y]-score[x]
       prob=Math.min(1,Math.exp(delta/temp))
       emit(1,'Thử '+(i+1)+'. Từ '+x+' sang '+y+' có Δ = '+score[y]+' − '+score[x]+' = '+fmt(delta)+'.',y)
       emit(2,delta>=0?'Điểm không giảm nên P = 1.':'P = exp('+fmt(delta)+' / '+fmt(temp)+') ≈ '+fmt(prob,5)+'.',y)
       const yes=u[i]<prob
       if(yes)x=y
       if(score[x]>score[best])best=x
       emit(3,'u = '+fmt(u[i])+(yes?' < ':' ≥ ')+fmt(prob,5)+(yes?' nên chuyển sang ':' nên ở lại ')+x+'. Điểm là '+score[x]+'.')
       const old=temp
       temp*=.8;prob=null
       emit(4,i===7?'Kết thúc tám lần thử. Trả về x = '+best+' với H = '+score[best]+'.':'Hạ nhiệt từ '+fmt(old)+' xuống '+fmt(old)+' × 0,8 ≈ '+fmt(temp)+'.')
     })
     return out
   }
 }
 lessons[189]={
   formula:'A = {y ∈ N(x) | y ∉ Tabu hoặc H(y) > H*}\nx′ = arg max H(y) trên A nếu A ≠ ∅',
   family:optFamily,alias:'Tabu search · aspiration criterion · tenure',
   title:'Tìm kiếm Tabu',
   intro:'Một bộ nhớ ngắn hạn ngăn tác tử quay lại đỉnh vừa rời. Nhờ đó tác tử có thể đi xuống sườn rồi tìm một đỉnh cao hơn.',
   steps:['Sắp các ô kề theo điểm giảm dần.','Chọn ô tốt nhất không bị cấm, kể cả khi điểm giảm. Phá lệ nếu vượt kỷ lục.','Cấm quay về ô vừa rời trong L bước tiếp theo. Luôn giữ nghiệm tốt nhất.'],
   code:['tabu = hàng đợi rỗng','A = {y kề x | y tự do hoặc H(y)>H*}','nếu A rỗng thì dừng','y = argmax H(A)','thêm x vào tabu, giữ L ô, x = y'],
   detail:'Tìm kiếm Tabu chấp nhận bước giảm điểm và dùng bộ nhớ gần để tránh lặp. Ở đây thuộc tính bị cấm là vị trí vừa rời, thời hạn bằng L lần chọn tiếp theo. Tập hợp lệ A gồm y thuộc N(x) sao cho y không bị cấm hoặc H(y) vượt kỷ lục H*. Nếu A rỗng, phiên bản này dừng. Nếu có nhiều lựa chọn bằng điểm thì ưu tiên chỉ số nhỏ.\n'+terrain+' Các ô tím đang bị cấm. Với H cố định, ô đã thăm không thể vượt kỷ lục nên ngoại lệ phá cấm không kích hoạt. Trong bài toán lớn, lệnh cấm thường đặt trên thuộc tính của phép đổi và có thể chặn cả nghiệm mới tốt hơn.\nBước 1. Tại x = 2, điểm hiện tại bằng 7. Hai ô kề 1 và 3 có điểm 4 và 5. Chọn 3 dù mất 2 điểm. Với L = 2, danh sách cấm sau bước đầu là [2].\nBước 2. Tại 3, ô 2 đạt 7 nhưng đang bị cấm và không vượt kỷ lục. Phải sang 4, được 3 điểm. Danh sách mới là [2, 3].\nBước 3. Từ 4, loại ô 3 và chọn 5 có điểm 6. Thêm 4 rồi bỏ 2 đã hết hạn, còn [3, 4]. Từ 5 sang 6 nâng kỷ lục từ 7 lên 9. Các bước sau có thể giảm điểm nên cần lưu riêng vị trí tốt nhất.\nĐặt L = 0 để quan sát chu trình 2→3→2. Thời hạn dài hơn có thể tăng khả năng khám phá nhưng cũng có thể làm hết nước đi hợp lệ. Mô phỏng dừng sau tối đa bảy lần di chuyển.\nĐọc thêm Glover, Tabu Search—Part I, ORSA Journal on Computing, 1989.',
   quiz:['Với L = 2, đã lần lượt rời 2, 3, 4. Danh sách cấm hiện tại là gì?',['[3, 4]','[2, 3]','[2, 3, 4]'],0,'Hàng đợi chỉ giữ hai vị trí vừa rời gần nhất. Lệnh cấm ô 2 đã hết hạn.'],
   params:[startParam(),num('tenure','Thời hạn L',2,0,3)],
   sim({start,tenure}){
     let x=start,best=start
     const lock=[],out=[],emit=(line,msg,y)=>out.push(frame(line,msg,['x = '+x,'H = '+score[x],'Kỷ lục '+score[best]],{x,best,lock:lock.slice(),try:y}))
     emit(0,'Khởi tạo ở '+x+', danh sách cấm rỗng. Thời hạn mỗi lệnh cấm là '+tenure+' bước.')
     for(let t=1;t<=7;t++){
       const n=neighbors(x),valid=y=>!lock.includes(y)||score[y]>score[best],y=n.find(valid)
       emit(1,'Lượt '+t+'. '+n.map(i=>'H('+i+') = '+score[i]+(valid(i)?' hợp lệ':' bị cấm')).join(', ')+'.',y)
       if(y==null){
         emit(2,'Hết nước đi hợp lệ. Dừng và giữ x = '+best+' với H = '+score[best]+'.')
         break
       }
       emit(3,'Chọn '+y+'. Chênh lệch điểm '+score[y]+' − '+score[x]+' = '+fmt(score[y]-score[x])+'.',y)
       lock.push(x)
       if(lock.length>tenure)lock.shift()
       x=y
       if(score[x]>score[best])best=x
       emit(4,'Đến '+x+'. Danh sách cấm ['+lock.join(', ')+']. '+(t===7?'Hết ngân sách. ':'')+'Nghiệm tốt nhất là '+best+', H = '+score[best]+'.')
     }
     return out
   }
 }


 const oneMax=word=>sum([...word].map(Number))
 const blend=(a,b,i)=>a.slice(0,i)+b.slice(i)
 const invert=(word,i)=>word.slice(0,i)+(1-Number(word[i]))+word.slice(i+1)
 lessons[190]={
   formula:'F(b) = Σᵢ bᵢ, bᵢ ∈ {0,1}\nCon 1 = a[0:k] + b[k:4]\nCon 2 = b[0:k] + a[k:4]',
   family:optFamily,alias:'Genetic algorithm · GA · OneMax · crossover · mutation',
   title:'Giải thuật di truyền',
   intro:'Quần thể chuỗi bit tiến hóa qua chọn lọc, lai ghép và đột biến. Hãy đổi điểm cắt để ghép hai nửa tốt thành một cá thể mới.',
   steps:['Đếm số bit 1 trong mỗi chuỗi. Giữ hai cá thể điểm cao nhất.','Cắt hai chuỗi tại cùng vị trí và đổi đuôi để tạo hai con.','Thử lật một bit của con đầu. Thế hệ mới gồm hai bố mẹ và hai con.'],
   code:['P = [1100, 0011, 1000, 0100]','a,b = hai chuỗi nhiều bit 1 nhất','c,d = a[:k]+b[k:], b[:k]+a[k:]','nếu m > 0 thì lật c[m−1]','P = [a,b,c,d], đánh giá lại'],
   detail:'Bài toán OneMax yêu cầu cực đại hóa F(b) = Σᵢ bᵢ trên chuỗi nhị phân. Một chuỗi dài bốn bit mã hóa một nghiệm trong 2⁴ = 16 khả năng. Mỗi hàng là một cá thể, ô sáng là alen 1, còn cột i là vị trí gen i. Màu nền xanh và tím cho biết đoạn gen đến từ bố mẹ nào trong lúc lai. Phiên bản này chọn lọc cắt ngọn, giữ hai cá thể có F cao nhất, ưu tiên cá thể đứng trước khi hòa.\nVí dụ quần thể ban đầu gồm 1100, 0011, 1000 và 0100. Điểm cắt k = 2, chưa bật đột biến. Theo dõi cả điểm cao nhất và điểm trung bình để phân biệt chất lượng cá thể với chất lượng quần thể.\nBước 1. Bốn điểm thích nghi lần lượt là 2, 2, 1, 1. Trung bình bằng (2 + 2 + 1 + 1)/4 = 1,5. Giữ a = 1100 và b = 0011.\nBước 2. Cắt sau bit thứ hai. Đổi đuôi của 11|00 và 00|11 tạo c = 1111 với F = 4, d = 0000 với F = 0. Hai con có chất lượng rất khác nhau dù tổng điểm trước đột biến được bảo toàn.\nBước 3. Thế hệ mới [1100, 0011, 1111, 0000] đạt điểm trung bình (2 + 2 + 4 + 0)/4 = 2. Vì 4 là cận trên nên kết thúc. Nếu lật bit 3 của c, chuỗi 1101 chỉ có điểm 3 và cần xét thêm thế hệ.\nGiữ bố mẹ là chiến lược tinh hoa, giúp điểm tốt nhất không giảm. Đổi lại, quần thể nhỏ có thể mất đa dạng nhanh. Mô phỏng cố định vị trí đột biến của con đầu và dừng sau tối đa ba thế hệ. Trong triển khai ngẫu nhiên với xác suất lật độc lập μ cho mỗi bit, số bit đổi kỳ vọng là 4μ, còn xác suất không đổi bit nào là (1 − μ)⁴.\nĐọc thêm Goldberg, Genetic Algorithms in Search, Optimization, and Machine Learning, 1989.',
   quiz:['Lai 1100 và 0011 sau bit thứ hai, chưa đột biến. Hai con là gì?',['1100 và 0011','1111 và 0000','1001 và 0110'],1,'Ghép tiền tố 11 với đuôi 11, rồi tiền tố 00 với đuôi 00.'],
   params:[num('cut','Cắt sau bit',2,1,3),options('mut','Lật bit con 1',0,['Tắt','1','2','3','4'])],
   sim({cut,mut}){
     let pop=['1100','0011','1000','0100'],gen=0
     const out=[]
     const emit=(line,msg,phase)=>{
       const grades=pop.map(oneMax)
       out.push(frame(line,msg,['Đời '+gen,'Max '+Math.max(...grades),'TB '+fmt(sum(grades)/4)],{pop:pop.slice(),grades,gen,phase}))
     }
     emit(0,'Tổng số bit 1 là 2 + 2 + 1 + 1 = 6. Độ thích nghi trung bình bằng 6/4 = 1,5.','pop')
     for(let i=0;i<3;i++){
       pop.sort((a,b)=>oneMax(b)-oneMax(a))
       const [a,b]=pop
       emit(1,'Chọn '+a+' với F = '+oneMax(a)+' và '+b+' với F = '+oneMax(b)+'. Hai hàng cuối sẽ được thay thế.','parents')
       const c=blend(a,b,cut),d=blend(b,a,cut)
       pop=[a,b,c,d]
       emit(2,'Cắt sau bit '+cut+'. Con 1 ghép '+a.slice(0,cut)+' với '+b.slice(cut)+' thành '+c+'. Con 2 là '+d+'.','cross')
       if(mut)pop[2]=invert(c,mut-1)
       emit(3,mut?'Lật bit '+mut+' của '+c+' được '+pop[2]+'. Điểm đổi từ '+oneMax(c)+' thành '+oneMax(pop[2])+'.':'Đột biến tắt. Giữ hai con '+c+' và '+d+'.','mut')
       const m=Math.max(...pop.map(oneMax)),avg=sum(pop.map(oneMax))/4
       gen++
       emit(4,'Thế hệ '+gen+' có F trung bình '+fmt(avg)+'. '+(m===4?'Đã có chuỗi tối ưu 1111.':gen===3?'Hết ba thế hệ, kỷ lục là '+m+'/4.':'Điểm cao nhất là '+m+'/4. Chọn lọc lại.'),'pop')
       if(m===4)break
     }
     return out
   }
 }
 models[190]=(d,p,k,{state:s})=>{
   desk(d,'Kéo vạch cắt. Chạm một gen để chọn vị trí đột biến.',-4,54,.68,14.23)
   const pos=i=>(i-1.5)*1.84
   for(let j=0;j<4;j++){
     const z=-1.91+j*1.318
     const baby=j>=2&&(s.phase==='cross'||s.phase==='mut'||s.gen>0&&s.phase==='pop')
     const label=baby?'Con '+(j-1):s.phase!=='pop'&&j<2?'P'+(j+1):'Cá thể '+(j+1)
     d.box(0,.118,z,10.67,.213,1.131,j<2&&s.phase!=='pop'?green:slate)
     text3(d,-4.58,.425,z,label,j<2?mint:cream)
     text3(d,4.49,.425,z,'F = '+s.grades[j],s.grades[j]===4?gold:cream)
     for(let i=0;i<4;i++){
       const val=Number(s.pop[j][i]),isMut=p.mut===i+1&&j===2
       const g=d.group(pos(i),.353,z,{name:'Đột biến bit '+(i+1),click:()=>d.set('mut',p.mut===i+1?0:i+1,true)})
       const fromB=baby?(j===2?i>=p.cut:i<p.cut):j===1
       const c=fromB?purple:sky
       d.box(0,0,0,1.376,.219,.901,isMut?coral:c,g)
       d.cyl(0,.19,0,.315,.182,val?gold:ink,g)
       text3(d,0,.37,0,val,val?gold:ink,g,.434)
       if(isMut)for(const a of [-1,1])d.ball(.53*a,.167,0,.096,coral,g)
     }
   }
   const g=d.group((p.cut-2)*1.84,.517,0,{name:'Điểm cắt',id:'cut',drop:x=>d.set('cut',x/1.84+2,true),click:()=>d.set('cut',p.cut%3+1,true)})
   stick(d,[0,.1,-2.51],[0,.1,2.58],gold,.079,g)
   for(const z of [-2.51,2.58])d.box(0,.17,z,.446,.534,.42,gold,g)
   text3(d,0,.761,-2.51,'Cắt '+p.cut,gold,g)
 }
 const initX=[-3,0,4],velLimit=4
 const rndPairs=[[.5,.5],[.7,.4],[.3,.7],[.55,.8],[.6,.35]]
 lessons[191]={
   formula:'f(x) = (x − a)²\nv′ = ωv + c₁r₁(p − x) + c₂r₂(g − x)\nv′ ← clip(v′, −4, 4), x′ = clip(x + v′, −5, 5)',
   family:optFamily,alias:'Particle swarm optimization · PSO · personal best · global best',
   title:'Tối ưu bầy đàn PSO',
   intro:'Ba hạt dò tìm cực tiểu trên một trục. Chúng phối hợp quán tính, ký ức tốt nhất của từng hạt và nghiệm tốt nhất cả bầy.',
   steps:['Tính sai số bình phương. Lưu vị trí tốt nhất của từng hạt và của cả bầy.','Cộng quán tính, lực kéo cá nhân và lực kéo xã hội vào vận tốc.','Di chuyển đồng thời, đánh giá lại rồi cập nhật hai bộ nhớ.'],
   code:['f(x) = (x − a)², p = x, g = best(p)','u = ωv + 1,5r₁(p−x) + 1,5r₂(g−x)','v = clip(u, −4, 4)','x = clip(x+v, −5, 5)','cập nhật p rồi chọn lại g'],
   detail:'Trong PSO, hạt i có vị trí xᵢ, vận tốc vᵢ và kỷ lục riêng pᵢ. Vị trí g tốt nhất trong các pᵢ là thông tin chia sẻ. Trên mỗi đường ray, đĩa tròn đánh dấu pᵢ, quả cầu biểu diễn xᵢ và mũi tên chỉ bước sắp đi. Khi tối thiểu hóa f, chỉ cập nhật kỷ lục nếu giá trị mới nhỏ hơn. Tất cả hạt trong một vòng dùng cùng ảnh chụp trạng thái cũ, tránh việc thứ tự duyệt hạt làm thay đổi kết quả.\nVí dụ f(x) = (x − 1)². Khởi tạo ba hạt ở −3, 0, 4 với vận tốc 0. Chọn ω = 0,5, c₁ = c₂ = 1,5 và lần rút đầu r₁ = r₂ = 0,5. Công thức vận tốc là v′ = ωv + c₁r₁(p − x) + c₂r₂(g − x).\nBước 1. Ba giá trị mục tiêu là 16, 1 và 9. Suy ra g = 0. Ở vòng đầu p = x nên lực kéo cá nhân bằng 0 cho mọi hạt.\nBước 2. Hạt 1 có v′ = 0,75 × (0 − (−3)) = 2,25, hạt 2 đứng yên, hạt 3 có v′ = 0,75 × (0 − 4) = −3. Cộng vận tốc cho ba vị trí mới −0,75 / 0 / 1.\nBước 3. Bình phương sai lệch mới lần lượt là 3,0625 / 1 / 0. Hạt 3 lập kỷ lục toàn bầy tại g = 1. Vòng sau quán tính vẫn có thể đẩy hạt này đi xa, nhưng bộ nhớ vẫn giữ nghiệm tốt.\nMô phỏng chặn v trong [−4, 4] và chiếu x về [−5, 5]. Để dễ tính tay, ba hạt dùng chung một cặp hệ số r cố định theo từng vòng. PSO thường lấy mẫu độc lập cho từng hạt và từng chiều. Quan sát khi tăng ω lên 0,9. Vận tốc cũ duy trì lâu hơn, có thể dẫn đến dao động quanh nghiệm.\nĐọc thêm Kennedy và Eberhart, Particle Swarm Optimization, IEEE International Conference on Neural Networks, 1995.',
   quiz:['x = 4, g = 0, v = 0, p = 4, c₂r₂ = 0,75. Sau một bước, x bằng bao nhiêu?',['−3','4','1'],2,'Vận tốc mới là 0,75 × (0 − 4) = −3. Cộng với x = 4 được vị trí mới bằng 1.'],
   params:[num('target','Đích a',1,-2,3),num('omega','Quán tính ω',.5,.2,.9,.1)],
   sim({target,omega}){
     const loss=v=>(v-target)**2,getBest=a=>a.reduce((b,t)=>loss(t)<loss(b)?t:b)
     let x=initX.slice(),v=[0,0,0],best=x.slice(),g=getBest(best),t=0
     const out=[]
     const emit=(line,msg,i=-1,arrows=[])=>out.push(frame(line,msg,['Vòng '+t,'g = '+fmt(g),'f(g) = '+fmt(loss(g),4)],{x:[...x],v:[...v],best:[...best],g,i,arrows:[...arrows],t}))
     emit(0,'Sai số bình phương '+x.map(loss).join(' / ')+'. Hạt '+(best.indexOf(g)+1)+' giữ g = '+fmt(g)+'.')
     for(const [r1,r2] of rndPairs){
       t++
       const next=[]
       for(let i=0;i<3;i++){
         const inertia=omega*v[i],own=1.5*r1*(best[i]-x[i]),social=1.5*r2*(g-x[i]),u=inertia+own+social
         next[i]=clip(u,-velLimit,velLimit)
         emit(1,'Hạt '+(i+1)+' với r = ('+fmt(r1)+' / '+fmt(r2)+'). v′ ≈ '+fmt(inertia)+' + '+factor(own)+' + '+factor(social)+' = '+fmt(u)+'.',i,next)
       }
       v=next
       emit(2,'Sau khi chặn trong [−4, 4], vận tốc mới là '+v.map(z=>fmt(z)).join(' / ')+'.',-1,v)
       x=x.map((z,i)=>clip(z+v[i],-5,5))
       emit(3,'Cộng vận tốc rồi giới hạn miền. Vị trí mới là '+x.map(z=>fmt(z)).join(' / ')+'.')
       best=best.map((z,i)=>loss(x[i])<loss(z)?x[i]:z)
       g=getBest(best)
       emit(4,'Sai số mới '+x.map(z=>fmt(loss(z),4)).join(' / ')+'. Kỷ lục cả bầy g = '+fmt(g)+', f(g) ≈ '+fmt(loss(g),5)+'.')
     }
     return out
   }
 }
 models[191]=(d,p,k,{state:s})=>{
   desk(d,'Kéo cờ vàng để đổi đích. Chạm hạt để xem vận tốc.',-3,49,.77,14.19)
   const colors=[sky,mint,purple],X=x=>x*.845
   for(let j=-5;j<=5;j++){
     const x=X(j)
     d.box(x,.061,0,.042,.081,4.34,slate)
     text3(d,x,.251,2.5,fmt(j),j===p.target?gold:cream,null,.39)
   }
   for(let i=0;i<3;i++){
     const z=(i-1)*1.398,h=s.i===i,color=colors[i],x=X(s.x[i]),px=X(s.best[i])
     d.box(0,.137,z,8.854,.176,.818,h?green:slate)
     stick(d,[-4.23,.289,z],[4.23,.289,z],metal,.064)
     text3(d,-5.02,.393,z,'H'+(i+1),h?gold:color)
     text3(d,5.041,.424,z,fmt(s.x[i],2),h?gold:cream,null,.414)
     d.cyl(px,.338,z,.387,.08,color)
     d.cyl(px,.394,z,.29,.051,ink)
     const mover=d.group(x,.658,z,{id:'part'+i,name:'Hạt '+(i+1),click:()=>d.jump(1+6*Math.max(s.t-1,0)+i)})
     d.ball(0,0,0,.308,h?gold:color,mover)
     d.cyl(0,0,0,.313,.091,ink,mover)
     d.ball(.02,.123,.247,.068,cream,mover)
     if(s.arrows[i]){
       const dx=X(clip(s.x[i]+s.arrows[i],-5,5))-x,sign=Math.sign(dx),ax=x+dx
       if(Math.abs(dx)>.35){
         stick(d,[x,.658,z],[ax,.658,z],gold,.051)
         for(const a of [-1,1])stick(d,[ax,.658,z],[ax-sign*.239,.658,z+a*.169],gold,.054)
       }
     }
   }
   const g=d.group(X(p.target),.218,-2.197,{id:'target',name:'Đích a',drop:x=>d.set('target',x/.845),click:()=>d.set('target',p.target===3?-2:p.target+1)})
   d.cyl(0,.062,0,.294,.291,gold,g)
   flag(d,0,.208,0,gold,g)
   stick(d,[0,.02,0],[0,.02,4.238],gold,.047,g)
   text3(d,0,1.367,0,'a = '+p.target,gold,g)
   text3(d,-3.809,.638,-2.41,'g = '+fmt(s.g,2),mint)
 }


 const draws=[[.2,.6,.8],[.1,.74,.92],[.04,.64,.78],[.55,.31,.95]]
 lessons[192]={
   formula:'wᵢ = τᵢ/Lᵢ², Pᵢ = wᵢ / Σⱼ wⱼ\nτᵢ′ = (1 − ρ)τᵢ + 4nᵢ/Lᵢ',
   family:optFamily,alias:'Ant colony optimization · ACO · Ant System · pheromone',
   title:'Tối ưu đàn kiến ACO',
   intro:'Mỗi con kiến chọn lối đi dựa trên độ dài và dấu mùi của đàn. Tuyến được nhiều kiến chọn sẽ để lại dấu mùi đậm hơn ở vòng sau.',
   steps:['Đặt dấu mùi τ ban đầu bằng 1 ở cả hai lối. Tính trọng số τ/L².','Ba kiến cùng dùng xác suất đã chuẩn hóa để chọn lối theo số u.','Cho mùi bay hơi rồi cộng lượng mùi mỗi kiến để lại. Lặp bốn vòng.'],
   code:['τ = [1, 1], L = [4, Lᴮ]','wᵢ = τᵢ/Lᵢ², Pᴬ = wᴬ/(wᴬ+wᴮ)','mỗi kiến chọn A nếu u < Pᴬ','τᵢ = (1−ρ)τᵢ + 4nᵢ/Lᵢ','tính lại Pᴬ cho vòng sau'],
   detail:'Ant System dùng phản hồi dương để tăng xác suất tái sử dụng cạnh có chất lượng tốt. Tại một chỗ rẽ, trọng số của lựa chọn i thường là τᵢ^α ηᵢ^β với dấu mùi τ, thông tin cục bộ η và hai số mũ α, β. Mô hình thu gọn mỗi tuyến S→G thành một lựa chọn có độ dài L đã biết. Chọn η = 1/L, α = 1 và β = 2. Độ dày đường biểu diễn mức mùi, còn độ dài được ghi trên nhãn.\nVí dụ Lᴬ = 4, Lᴮ = 6, τᴬ = τᴮ = 1 và hệ số bay hơi ρ = 0,5. Mỗi vòng có ba kiến, mỗi kiến hoàn thành tuyến i gửi lại Q/Lᵢ với Q = 4. Cả ba kiến dùng cùng xác suất trước khi cập nhật đồng loạt.\nBước 1. Trọng số wᴬ = 1/16, wᴮ = 1/36. Chuẩn hóa cho Pᴬ = (1/16)/(1/16 + 1/36) = 9/13 ≈ 0,6923. Phần còn lại là Pᴮ = 4/13.\nBước 2. Ba lần rút u là 0,2 / 0,6 / 0,8. Hai giá trị đầu nhỏ hơn 9/13, nên có hai kiến chọn A và một kiến chọn B. Tổng lượng mùi gửi lại lần lượt bằng 2 × 4/4 = 2 và 1 × 4/6 = 2/3.\nBước 3. Sau bay hơi và bổ sung, τᴬ = 0,5 × 1 + 2 = 2,5, τᴮ = 0,5 × 1 + 2/3 ≈ 1,167. Xác suất chọn A vòng tiếp theo là (2,5/16)/(2,5/16 + (7/6)/36) = 135/163 ≈ 0,8282.\nTăng ρ khiến mùi cũ mất nhanh hơn. Khi một tuyến ít được chọn, phản hồi dương có thể làm cả đàn sớm tập trung vào lựa chọn kém. Thử đổi Lᴮ xuống 3 để đảo lợi thế. Mô phỏng phát lại bốn bộ số u cố định, không dùng các lần rút khác nhau giữa các lần chạy.\nĐọc thêm Dorigo, Maniezzo và Colorni, Ant System: Optimization by a Colony of Cooperating Agents, IEEE Transactions on Systems, Man, and Cybernetics B, 1996.',
   quiz:['Hai lối có cùng τ, độ dài 4 và 6, β = 2. Xác suất đi lối dài 4 là bao nhiêu?',['1/2','4/13','9/13'],2,'Chuẩn hóa nghịch đảo bình phương độ dài cho 36/(36 + 16) = 9/13.'],
   params:[num('len','Độ dài B',6,3,9),num('rho','Bay hơi ρ',.5,.1,.9,.1)],
   sim({len,rho}){
     const lens=[4,len],out=[]
     let tau=[1,1],t=0,choices=[]
     const weights=()=>tau.map((a,j)=>a/lens[j]**2)
     const probability=()=>weights()[0]/sum(weights())
     const emit=(line,msg)=>out.push(frame(line,msg,line===4?['τA '+fmt(tau[0]),'τB '+fmt(tau[1]),'P(A) '+fmt(probability())]:['Vòng '+t,'A '+choices.filter(x=>x===0).length,'B '+choices.filter(x=>x===1).length],{t,tau:[...tau],choices:[...choices],prob:probability(),lens}))
     emit(0,'Khởi tạo τ = (1, 1). Độ dài A bằng 4, B bằng '+len+'. Hệ số bay hơi ρ = '+fmt(rho)+'.')
     for(const batch of draws){
       t++;choices=[]
       const [a,b]=weights(),prob=probability()
       emit(1,'wA ≈ '+fmt(a,5)+', wB ≈ '+fmt(b,5)+'. P(A) = wA/(wA + wB) ≈ '+fmt(prob,4)+'.')
       batch.forEach((u,i)=>{
         const j=+(u>=prob)
         choices.push(j)
         emit(2,'Kiến '+(i+1)+' rút u = '+fmt(u)+(j?' ≥ ':' < ')+fmt(prob,5)+', chọn tuyến '+(j?'B':'A')+' có L = '+lens[j]+'.')
       })
       const add=tau.map((a,j)=>4*choices.filter(x=>x===j).length/lens[j])
       const next=tau.map((a,j)=>(1-rho)*a+add[j])
       const explain=j=>'τ'+(j?'B':'A')+'′ ≈ '+fmt(1-rho)+'×'+fmt(tau[j])+' + '+fmt(add[j])+' ≈ '+fmt(next[j])
       const calculation=explain(0)+'. '+explain(1)+'.'
       tau=next
       emit(3,calculation)
       emit(4,'P(A) sau vòng '+t+' là '+fmt(probability(),4)+', P(B) là '+fmt(1-probability(),4)+'. '+(t===4?'Kết thúc sau 12 lượt kiến.':'Dùng cho ba kiến tiếp theo.'))
     }
     return out
   }
 }
 function ant(d,x,z,i,route,c){
   const a=d.group(x,.861,z,{id:'ant'+i})
   d.ball(-.233,0,0,.198,ink,a)
   d.ball(.029,0,0,.149,c,a)
   d.ball(.241,.023,0,.158,ink,a)
   for(const side of [-1,1]){
     for(const dx of [-.183,0,.183]){
       stick(d,[0,0,0],[dx,.015,.26*side],ink,.027,a)
       stick(d,[dx,.015,.26*side],[1.4*dx,-.214,.387*side],ink,.028,a)
     }
     stick(d,[.296,.096,0],[.471,.204,.146*side],ink,.023,a)
     d.ball(.47,.205,.146*side,.041,gold,a)
   }
   if(route!=null)text3(d,0,.485,0,i+1,c,a,.385)
 }
 models[192]=(d,p,k,{state:s})=>{
   desk(d,'Kéo thanh Lᴮ. Chạm đĩa A hoặc B để đổi độ bay hơi.',-5,46,.871,14.43)
   const colors=[mint,sky]
   for(let j=0;j<2;j++){
     const z=j?1.177:-1.761,c=colors[j],r=.067+.077*Math.sqrt(s.tau[j])
     const track=[[-4.47,.48,-.31],[-2.59,.48,z],[2.59,.48,z],[4.47,.48,-.31]]
     for(let i=1;i<track.length;i++)stick(d,track[i-1],track[i],c,r)
     for(const x of [-2.59,2.59]){
       const next=j?Math.min(.9,p.rho+.1):Math.max(.1,p.rho-.1)
       const g=d.group(x,0,z,next===p.rho?{name:'Bay hơi đã ở giới hạn '+fmt(next,1)}:
        {name:j?'Tăng bay hơi':'Giảm bay hơi',click:()=>d.set('rho',next,true)})
       disc(d,0,0,0,.528,c,g)
       d.cyl(0,.398,0,.322,.363,c,g)
       text3(d,0,.882,0,x<0?(j?'B · ':'A · ')+s.lens[j]:'τ '+fmt(s.tau[j],2),c,g)
     }
   }
   for(const x of [-4.482,4.482]){
     disc(d,x,0,-.31,.731,gold)
     d.cyl(x,.355,-.31,.516,.347,cream)
     if(x>0)flag(d,x,.54,-.31,coral)
     text3(d,x,x<0?2.579:1.683,-.31,x<0?'S':'G',gold)
   }
   for(let i=0;i<3;i++){
     const j=s.choices[i]
     if(j==null)ant(d,-4.717+.196*i,-1.175+i*.846,i,j,gold)
     else ant(d,(i-1)*1.103,j?1.177:-1.761,i,j,colors[j])
   }
   text3(d,-2.47,.228,-.33,'P(A) '+fmt(s.prob,3),mint)
   text3(d,2.47,.228,-.33,'P(B) '+fmt(1-s.prob,3),sky)
   rail(d,{key:'len',label:'Lᴮ',value:p.len,min:3,max:9,left:-3.175,right:3.175,z:2.53})
 }
})()
