// Graph algorithms. Small, immutable trace snapshots are separate from the auxiliary-space bounds.
;(()=>{
const traversal='Duyệt và cấu trúc đồ thị',shortest='Đường đi ngắn nhất',spanning='Tập rời và cây khung',flowFamily='Luồng và ghép cặp'
const range=n=>Array.from({length:n},(_,i)=>i),zeros=n=>Array(n).fill(0)
const names='ABCDEF',V=range(6),vertices=V.map(i=>names[i])
const label=i=>names[i],path=a=>a.map(label).join(' → ')||'∅',letters=a=>a.map(label).join(' ')||'∅'
const pair=(i,j)=>names[i]+names[j],arc=(i,j)=>names[i]+'→'+names[j]
const edges=s=>s.split(' ').map(e=>[names.indexOf(e[0]),names.indexOf(e[1])])
const pretty=x=>x===Infinity?'∞':x===-Infinity?'−∞':x==null?'·':String(x).replace('-','−')
const pick=(name,label,options,value=0)=>({name,label,options,value})
const slide=(name,label,min,max,value)=>({name,label,min,max,value,step:1,slider:true})
const source=()=>pick('start','Gốc',vertices)
const frame=(line,msg,state,...stats)=>({line,msg,state,stats})
const example=(lead,a,b,c,ref)=>'\nVí dụ '+lead+'\nBước 1. '+a+'\nBước 2. '+b+'\nBước 3. '+c+'\nĐọc thêm. '+ref+'.'
const clrs='Cormen, Leiserson, Rivest và Stein, Introduction to Algorithms, ấn bản 4, mục '
const ink='#123541',navy='#122937',slate='#71939c',ice='#98d9e6',mint='#74e0b1',blue='#297fb7',teal='#147565',red='#b44737',orange='#ee8643',gold='#ffca56',paper='#fff9e5',purple='#976dc2'
const palette=[mint,gold,purple,ice,orange,blue]
const tag=(d,x,y,z,text,c=ink,h=.45,g)=>d.tag(x,y,z,String(text),h,paper,c,g)
const layout=[[-4.86,-.5],[-1.89,-2.04],[-1.89,1],[1.89,-2.04],[1.89,1],[4.86,-.5]]
function deck(d,help,el=44,y=.75,yaw=-4){
 d.view(yaw,el,y,13.8)
 d.base()
 d.hint(help)
}
function dial(d,p,param,x=0,z=2.17,w=5.8){
 const {name:key,label:txt,options:opts}=param
 const a=opts?0:param.min,b=opts?opts.length-1:param.max,v=p[key],left=x-w/2
 d.box(x,.09,z,w+.55,.18,.65,navy)
 d.box(x,.205,z,w,.04,.089,ice)
 for(let j=0;j<=b-a;j++)d.box(left+w*j/(b-a),.224,z-.155,.047,.038,.10,paper)
 const g=d.group(left+w*(v-a)/(b-a),.35,z,{name:txt,id:'dial'+key,drop:nx=>d.set(key,a+(nx-left)*(b-a)/w),click:()=>d.set(key,v>=b?a:v+1)})
 d.cyl(0,.01,0,.26,.21,orange,g)
 d.cyl(0,.153,0,.317,.13,gold,g)
 d.box(0,.236,0,.061,.049,.396,ink,g)
 tag(d,x,.20,z+.74,txt+' · '+(opts?opts[v]:pretty(v)),ink,.425)
}
function controls(d,p,id){
 const params=lessons[id].params
 params.forEach((v,i)=>dial(d,p,v,params.length===1?0:i?3:-3,2.12,params.length===1?6.9:4.32))
}
function wire(d,A,B,c=slate,r=.061,directed=false){
 const a=[A[0],.323,A[1]],b=[B[0],.323,B[1]],dx=b[0]-a[0],dz=b[2]-a[2],L=Math.hypot(dx,dz)||1
 d.line(a,b,r,c)
 if(!directed)return
 const at=t=>a.map((x,i)=>x+(b[i]-x)*t)
 const v=at(1-Math.min(.84,L*.42)/L),u=at(1-Math.min(1.18,L*.59)/L)
 for(const s of [-1,1])d.line(v,[u[0]+s*.164*dz/L,u[1],u[2]-s*.164*dx/L],Math.max(.055,r*.81),c)
}
function node(d,point,title,c=blue,active=false,options={},h=.52,background=ink){
 const [x,z]=point,g=d.group(x,0,z,options)
 d.cyl(0,.1,0,.658,.2,navy,g)
 d.cyl(0,.18+h/2,0,.529,h,c,g)
 d.cyl(0,.2+h,0,.596,.126,active?gold:c,g)
 d.cyl(0,.3+h,0,.434,.083,active?orange:ice,g)
 tag(d,0,.54+h,0,title,active?teal:background,.444,g)
}
// Weighted graphs expose the same parameters both on the rail and on their edge labels.
function links(d,E,pos,style,p){
 for(const [e,[u,v]] of E.entries()){
 const {color=slate,thick=false,dir=false,rev=false,text=null,bg=ink,edit=null}=style(e,u,v)
 const a=pos[rev?v:u],b=pos[rev?u:v]
 wire(d,a,b,color,thick?.106:.061,dir)
 if(text!=null){
 const vertical=Math.abs(a[0]-b[0])<.3
 const X=(a[0]+b[0])/2-(vertical&&dir?.48:0),Z=(a[1]+b[1])/2
 if(edit){
 const {name,label,min,max}=edit,v=p[name],h=.38
 const g=d.group(X,h,Z,{name:'Cạnh · '+label,plane:'xy',click:()=>d.set(name,v>=max?min:v+1),drop:(_,y)=>d.set(name,v+(y-h)*(max-min)/3.1)})
 d.cyl(0,0,0,.313,.16,orange,g)
 d.cyl(0,.105,0,.329,.09,gold,g)
 tag(d,0,.31,0,text,bg,.419,g)
 }else tag(d,X,.604,Z,text,bg,.406)
 }
 }
}
const header=(d,text)=>tag(d,0,2.35,-2.33,text,ink,.49)
function adj(E,directed,n=6){
 const g=range(n).map(()=>[])
 E.forEach(([a,b],e)=>{g[a].push([b,e]);if(!directed)g[b].push([a,e])})
 return g
}
function trace(parent,start,target){
 const list=[]
 for(let u=target;u>=0&&list.length<=parent.length;u=parent[u]){
 list.unshift(u);if(u===start)return list
 }
 return []
}
const onPath=(route,u,v)=>route.some((x,i)=>i>0&&route[i-1]===u&&x===v)
const rootClick=(d,i)=>({name:'Gốc '+names[i],click:()=>d.set('start',i)})
lessons[245]={
 family:traversal,title:'BFS theo lớp và đường ngắn nhất',alias:'Breadth-first search layers shortest path counting predecessor queue unweighted graph',
 intro:'Đi từ A tới F có mấy lộ trình ít cạnh nhất? Ta đếm mọi đường tối ưu nhưng chỉ lưu một cha để dựng lại một đường.',
 steps:['Đánh dấu ngay khi đưa đỉnh vào hàng FIFO.','Gặp đỉnh ở lớp kế tiếp thì cộng số đường từ đỉnh đang xét.','Lần theo cha từ F về nguồn để dựng một đường.'],
 code:['d[s] = 0, ways[s] = 1, Q = [s]','u ← lấy đầu Q','v mới ⇒ d[v] = d[u]+1, cha[v] = u','d[v] = d[u]+1 ⇒ ways[v] += ways[u]','lần theo cha từ F đến s'],
 formula:'d(v) = min số cạnh từ s đến v\nways(s) = 1\nways(v) = Σ ways(u) với d(u) = d(v)−1 và uv ∈ E',
 complexity:['Θ(V + E)','Θ(V)','Danh sách kề, hàng đợi FIFO và phép cộng đếm trong thời gian hằng. Nếu số đường quá lớn phải tính thêm chi phí số nguyên nhiều chữ số.'],
 detail:'Đồ thị vô hướng có các cạnh AB, AC, BD, CD, CE, DF, EF. Mỗi cạnh tốn một bước. Bảng trên đỉnh ghi tên, khoảng cách và số đường ngắn nhất. Tắt cạnh AC để xem đồng thời sự thay đổi của lớp và số đường.\nBất biến của BFS là khoảng cách trong hàng đợi không giảm và chỉ thuộc tối đa hai lớp liên tiếp. Khi một đỉnh lớp k được lấy ra, mọi đỉnh lớp k−1 đã được xử lý. Vì vậy lần đầu phát hiện v cho đúng khoảng cách, còn số đường chỉ đầy đủ sau khi quét xong toàn bộ lớp trước.\nMọi đường ngắn nhất đến v có đúng một đỉnh áp chót ở lớp trước. Cộng theo đỉnh đó vừa đủ và không đếm lặp. Mảng cha chỉ giữ lần phát hiện đầu tiên, phụ thuộc thứ tự danh sách kề. Với chi phí cạnh khác nhau, tối thiểu số cạnh có thể khác tối thiểu chi phí.'
 +example('từ A với tất cả bảy cạnh.','Sau A, hàng đợi là [B,C]. Hai đỉnh đều ở lớp 1, mỗi đỉnh có một đường.','B phát hiện D. C bổ sung một đường tới D rồi phát hiện E. Lớp 2 có ways(D) = 2 và ways(E) = 1.','D và E cùng đi tới F ở lớp 3. Có 2+1 = 3 đường ngắn nhất. Chuỗi cha cho A → B → D → F.',clrs+'20.2'),
 quiz:['Khi D vừa phát hiện F, vì sao chưa thể chốt số đường tới F?',['F chưa có cha','E cùng lớp với D vẫn có thể góp đường','Khoảng cách đến D sẽ giảm'],1,'Một đỉnh khác ở lớp 2 có thể nối tới F bằng một cạnh. Cần xử lý hết lớp 2 trước khi chốt số đường.'],
 params:[source(),pick('ac','Cạnh AC',['Bỏ','Giữ'],1)],
 sim(p){
 const E=edges(p.ac?'AB AC BD CD CE DF EF':'AB BD CD CE DF EF'),g=adj(E,false),s=p.start,Q=[s],dist=Array(6).fill(Infinity),ways=zeros(6),parent=Array(6).fill(-1),out=[],done=[]
 dist[s]=0;ways[s]=1
 function add(line,msg,u=-1,e=-1,route=[]){
 out.push(frame(line,msg,{E,u,e,route,dist:[...dist],ways:[...ways],parent:[...parent],Q:[...Q],done:[...done]},'Đã lấy '+done.length,'d(F) '+pretty(dist[5]),'Số đường '+ways[5]))
 }
 add(0,`Nguồn ${label(s)} có khoảng cách 0 và một đường rỗng. Nhãn đỉnh ghi khoảng cách / số đường.`,s)
 for(let head=0;head<Q.length;head++){
 const u=Q[head];done.push(u)
 add(1,`Lấy ${label(u)} ở lớp ${dist[u]}. Có ${ways[u]} đường ngắn nhất tới đây.`,u)
 for(const [v,e] of g[u]){
 if(dist[v]===Infinity){
 dist[v]=1+dist[u];parent[v]=u;Q.push(v)
 add(2,`Phát hiện ${label(v)} qua ${label(u)}. d = ${dist[u]} + 1 = ${dist[v]}. Đưa vào hàng đúng một lần.`,v,e)
 }
 if(dist[v]===dist[u]+1){
 const old=ways[v];ways[v]+=ways[u]
 add(3,`${arc(u,v)} đi sang lớp kế tiếp. Số đường tới ${label(v)} = ${old} + ${ways[u]} = ${ways[v]}.`,v,e)
 }
 }
 }
 const route=trace(parent,s,5)
 add(4,`Có ${ways[5]} đường ít cạnh nhất. Một đường là ${path(route)}, dài ${dist[5]} cạnh.`,5,-1,route)
 return out
 }
}
const dag=loop=>edges('AB AC BD CE DC DF EF'+(loop?' CB':''))
const loopParam=value=>pick('loop','Cung C→B',['Tắt','Bật'],value)
lessons[246]={
 family:traversal,title:'DFS và thời điểm vào, ra',alias:'Depth-first search discovery finish timestamps stack edge classification back edge',
 intro:'Chỉ với hai mốc thời gian trên mỗi đỉnh, ta biết đỉnh nào thuộc cây con nào và phát hiện được cung quay về tổ tiên.',
 steps:['Tăng đồng hồ khi vào đỉnh trắng.','Đệ quy sang đỉnh trắng, ghi nhận cung tới đỉnh xám.','Kết thúc sau toàn bộ con rồi tiếp tục với gốc chưa thăm.'],
 code:['trắng → xám, d[u] = ++t','xét cung u → v','nếu trắng, DFS(v)','nếu xám, ghi nhận cung ngược','xám → đen, f[u] = ++t'],
 formula:'u là tổ tiên thực sự của v ⇔ d[u] < d[v] < f[v] < f[u]\nCung u → v tới đỉnh xám khép một chu trình có hướng.',
 complexity:['Θ(V + E)','Θ(V)','Duyệt đủ rừng DFS bằng danh sách kề. Đồng hồ, màu, thời điểm và ngăn xếp đệ quy sâu tối đa V.'],
 detail:'Dùng đồ thị có hướng. Thứ tự cung là AB, AC, BD, CE, DC, DF, EF và tùy chọn CB. Ký hiệu AB ở đây chỉ A → B. Đồng hồ tăng khi bắt đầu và kết thúc mỗi đỉnh. Đỉnh trắng chưa thăm, đỉnh xám đang nằm trên ngăn xếp, đỉnh đen đã xử lý xong.\nBất biến là dãy đỉnh xám luôn tạo thành đường từ gốc cây DFS đến lời gọi hiện tại. Một lời gọi chỉ trả về sau tất cả lời gọi con. Vì thế hai khoảng thời gian hoặc lồng nhau hoặc rời nhau. Một cung tới tổ tiên xám kết hợp với đường cây từ tổ tiên tới đỉnh hiện tại tạo chu trình.\nMột cung đến đỉnh đã xong có thể là cung xuôi hoặc cung chéo, chưa đủ kết luận có chu trình. Bắt đầu ở đỉnh khác có thể đổi thời điểm, nhưng không đổi sự tồn tại chu trình. Sau gốc đã chọn, thuật toán tiếp tục theo thứ tự A đến F.'
 +example('từ A, bật C → B.','Theo A → B → D → C, đồng hồ vào lần lượt là 1, 2, 3, 4. Từ C đi E rồi F ở 5 và 6.','Thoát F và E ở 7, 8. Trở lại C gặp B vẫn xám. Đường B → D → C và cung C → B tạo chu trình.','Thoát C, D, B, A ở 9, 10, 11, 12. Khoảng của D là [3,10], chứa trọn khoảng [4,9] của C.',clrs+'20.3'),
 quiz:['Trong đồ thị có hướng, cung tới đỉnh xám chứng minh điều gì?',['Có chu trình','Đích không thể tới được','Hai đỉnh thuộc hai cây khác nhau'],0,'Đỉnh xám nằm trên đường gọi hiện tại. Cung quay về nó khép một chu trình.'],
 params:[source(),loopParam(1)],
 sim(p){
 const E=dag(p.loop),g=adj(E,true),dis=zeros(6),fin=zeros(6),stack=[],back=[],tree=[],out=[]
 let time=0
 const add=(line,msg,u=-1,e=-1)=>out.push(frame(line,msg,{E,u,e,stack:[...stack],tree:[...tree],back:[...back],dis:[...dis],fin:[...fin]},'t '+time,'Sâu '+stack.length,'Cung ngược '+back.length))
 function visit(u){
 stack.push(u);dis[u]=++time
 add(0,`Vào ${label(u)} lúc ${time}. Ngăn xếp ${path(stack)}.`,u)
 for(const [v,e] of g[u]){
 if(!dis[v]){tree.push(e);add(2,`${arc(u,v)} là cung cây. ${label(v)} chưa được thăm.`,u,e);visit(v)}
 else if(!fin[v]){
 back.push(e);add(3,`${arc(u,v)} gặp đỉnh xám. Chu trình ${path([...stack.slice(stack.indexOf(v)),v])}.`,u,e)
 }else add(1,`${arc(u,v)} tới đỉnh đã xong. Đây là cung ${dis[u]<dis[v]?'xuôi':'chéo'}.`,u,e)
 }
 fin[u]=++time;stack.pop()
 add(4,`Thoát ${label(u)}. Khoảng [${dis[u]}, ${fin[u]}] đã khép.`,u)
 }
 for(const u of [p.start,...V])if(!dis[u])visit(u)
 add(4,`Đồng hồ cuối 2 × 6 = ${time}. ${back.length?'Có chu trình do tồn tại cung ngược.':'Không có cung ngược, đồ thị không chu trình.'}`)
 return out
 }
}
lessons[247]={
 family:traversal,title:'Sắp xếp tô pô bằng Kahn',alias:'Topological sort Kahn indegree directed acyclic graph DAG prerequisites queue',
 intro:'Mỗi cung là một điều kiện tiên quyết. Tác vụ nào có thể làm ngay và làm sao nhận biết lịch không thể hoàn thành?',
 steps:['Đếm bậc vào và đưa các đỉnh bậc vào 0 vào hàng.','Lấy một đỉnh, ghi vào lịch rồi bỏ các cung ra của nó.','Nếu hết hàng mà chưa đủ đỉnh thì có chu trình.'],
 code:['d[v] ← số cung vào v','Q ← các v có d[v] = 0','u ← lấy khỏi Q, ghi u vào lịch','d[v]−−, thêm v nếu d[v] = 0','đủ V đỉnh ⇒ thành công'],
 formula:'d[v] = số cung từ các đỉnh chưa xuất vào v\n∀(u,v) ∈ E, vị trí(u) < vị trí(v) trong lịch hợp lệ.',
 complexity:['Θ(V + E)','Θ(V)','Đếm bậc rồi quét các danh sách kề. Bậc vào và hàng FIFO dùng bộ nhớ tuyến tính. Nếu ưu tiên theo tên bằng heap sẽ phát sinh chi phí logarit.'],
 detail:'Cạnh A → B nghĩa là phải hoàn tất A trước B. Đồ thị gồm A → B, A → C, B → D, C → E, D → C, D → F và E → F. Cung tùy chọn C → B tạo vòng phụ thuộc. Bộ đếm hiển thị trên mỗi đỉnh là bậc vào còn lại. Dấu # đánh số thứ tự các đỉnh đã xuất.\nBất biến sau mỗi lần bỏ xong một đỉnh là các đỉnh trong hàng không còn phụ thuộc chưa giải quyết. Chúng có thể được ghi tiếp mà không vi phạm điều kiện. Bỏ cung u → v làm giảm bậc vào v đúng một. Khi nhiều lựa chọn cùng sẵn sàng có thể có nhiều thứ tự tô pô.\nNếu hàng rỗng mà đồ thị dư còn đỉnh, mọi đỉnh dư có ít nhất một tiền nhiệm dư. Lần ngược hữu hạn tất phải gặp một đỉnh hai lần, tạo chu trình. Một số đỉnh bị kẹt có thể chỉ phụ thuộc vào chu trình.'
 +example('không có C → B.','Bậc vào theo A, B, C, D, E, F là (0,1,2,1,1,2). Đầu tiên chỉ A sẵn sàng.','Bỏ A làm B về 0 và C về 1. Bỏ B cho phép lấy D. Bỏ D làm C về 0 và F về 1.','Lần lượt lấy C, E, F. Lịch A, B, D, C, E, F hợp lệ. Nếu thêm C → B thì chỉ A được lấy.',clrs+'20.4'),
 quiz:['Khi bị kẹt, mọi đỉnh còn lại có nhất thiết nằm trên chu trình?',['Có, do bậc vào dương','Không, có thể chỉ phụ thuộc chu trình','Có, nếu có đúng một chu trình'],1,'Ví dụ đỉnh F có thể chờ tác vụ trong vòng phụ thuộc dù không có cung nào đi ra từ F.'],
 params:[loopParam(0)],
 sim(p){
 const E=dag(p.loop),g=adj(E,true),deg=zeros(6),order=[],Q=[],out=[],removed=[]
 for(const [,v] of E)deg[v]++
 const add=(line,msg,u=-1,e=-1)=>out.push(frame(line,msg,{E,u,e,deg:[...deg],order:[...order],Q:Q.slice(order.length),removed:[...removed],cycle:line===4?order.length<6:null},'Đã xuất '+order.length+'/6','Chờ '+(Q.length-order.length)))
 add(0,'Bậc vào ban đầu theo A đến F là ('+deg.join(', ')+').')
 for(const u of V)if(!deg[u])Q.push(u)
 add(1,'Hàng đợi ban đầu gồm '+letters(Q)+'.')
 for(let head=0;head<Q.length;head++){
 const u=Q[head];order.push(u)
 add(2,`Xuất ${label(u)}. Lịch hiện tại ${letters(order)}.`,u)
 for(const [v,e] of g[u]){
 removed.push(e)
 if(--deg[v]===0)Q.push(v)
 add(3,`Bỏ ${arc(u,v)}. Bậc vào ${label(v)} từ ${deg[v]+1} còn ${deg[v]}.`+(!deg[v]?' Đưa vào hàng.':''),v,e)
 }
 }
 add(4,order.length===6?'Đủ 6 tác vụ. Lịch '+letters(order)+' thỏa mọi ràng buộc.':'Hàng rỗng sau '+order.length+' tác vụ. Vẫn còn chu trình B → D → C → B.')
 return out
 }
}
const twins=extra=>edges('AB BC CA BD DE EF FD'+(extra?' EC':''))
lessons[248]={
 family:traversal,title:'Thành phần mạnh Kosaraju',alias:'Strongly connected components SCC Kosaraju Sharir transpose condensation graph',
 intro:'Có đường từ tam giác trái sang phải. Khi nào hai cụm tạo thành một vùng mà mọi cặp đỉnh đều đi lại được hai chiều?',
 steps:['DFS trên G, ghi đỉnh khi kết thúc.','Đảo hướng mọi cung và đọc danh sách từ cuối về đầu.','Mỗi cây mới trên đồ thị đảo là một thành phần mạnh.'],
 code:['DFS(G), thêm u vào L khi thoát','đảo mọi cung tạo Gᵀ','xét u theo thứ tự ngược của L','DFS(Gᵀ,u) trên các đỉnh chưa gán','trả các nhóm thu được'],
 formula:'u ∼ v ⇔ tồn tại cả u ⇝ v và v ⇝ u\nC → D giữa hai nhóm khác nhau ⇒ max f(C) > max f(D) trên G.',
 complexity:['Θ(V + E)','Θ(V + E)','Hai lượt DFS và một lần tạo danh sách kề đảo. Nếu đã có sẵn cả hai hướng, phần phụ còn Θ(V), gồm cả ngăn xếp.'],
 detail:'Thành phần liên thông mạnh là lớp tương đương theo quan hệ đi đến nhau trên đồ thị có hướng. Co mỗi lớp thành một đỉnh được đồ thị không chu trình. Nếu có chu trình giữa các lớp thì chúng phải nằm cùng một lớp lớn hơn.\nKhi có cung từ nhóm C sang nhóm D khác nó, thời điểm kết thúc lớn nhất ở C lớn hơn ở D. Nếu chạm C trước, ta có thể đi hết D rồi mới thoát C. Nếu chạm D trước, từ D không quay về được C, nên D kết thúc trước khi khám phá C.\nBất biến lượt hai là mỗi gốc mới thuộc nhóm nguồn trong đồ thị co còn lại của G. Trên G đảo, từ gốc đó không thể thoát ra nhóm chưa gán khác, còn mọi đỉnh cùng nhóm vẫn tới được. Đỉnh được thêm khi thoát nên chỉ cần đọc ngược danh sách, không phải sắp xếp lại bằng so sánh.'
 +example('với hai vòng A → B → C → A và D → E → F → D nối bởi B → D.','Bắt đầu từ A và xét B → C trước B → D. Thứ tự kết thúc là C, F, E, D, B, A.','Đảo cung. Xét thứ tự A, B, D, E, F, C. DFS từ A lấy A, C, B. Cung nối giờ là D → B nên không ra khỏi cụm trái.','Bỏ B đã gán và chạy từ D lấy D, F, E. Có hai nhóm. Thêm E → C vào G ban đầu tạo đường về nên cả sáu đỉnh cùng nhóm.',clrs+'20.5'),
 quiz:['Tại sao đồ thị co các thành phần mạnh không thể có chu trình?',['Vì số cung luôn ít hơn số đỉnh','Vì đã đảo mọi cung','Vì các nhóm trên vòng sẽ tới được nhau'],2,'Một vòng giữa nhiều nhóm tạo đường đi hai chiều giữa mọi cặp nhóm trên vòng. Khi đó chúng vốn là cùng thành phần mạnh.'],
 params:[source(),pick('extra','Cung E→C',['Tắt','Bật'])],
 sim(p){
 const E=twins(p.extra),g=adj(E,true),rev=adj(E.map(([a,b])=>[b,a]),true),seen=zeros(6),order=[],comp=zeros(6),out=[]
 let count=0
 const add=(line,msg,u=-1,e=-1)=>out.push(frame(line,msg,{E,u,e,rev:line>0,order:[...order],seen:[...seen],comp:[...comp],count},line?'Đồ thị đảo':'Lượt 1','Đã thoát '+order.length,'Nhóm '+count))
 function first(u){
 seen[u]=1
 for(const [v] of g[u])if(!seen[v])first(v)
 order.push(u)
 add(0,`Thoát ${label(u)}. Ghi vào cuối L, được ${letters(order)}.`,u)
 }
 function second(u,e){
 comp[u]=count
 add(3,`Gán ${label(u)} vào nhóm ${count}. Các đỉnh trong nhóm hiện tại là ${letters(V.filter(i=>comp[i]===count))}.`,u,e)
 for(const [v,i] of rev[u])if(!comp[v])second(v,i)
 }
 add(0,'Chạy DFS trên đồ thị gốc từ '+label(p.start)+'. Chỉ ghi tên khi kết thúc một đỉnh.',p.start)
 for(const u of [p.start,...V])if(!seen[u])first(u)
 const roots=order.slice().reverse()
 add(1,'Đảo tất cả cung. Thứ tự xét gốc là '+letters(roots)+'.')
 for(const u of roots)if(!comp[u]){
 count++;add(2,`${label(u)} chưa có nhóm. Mở cây DFS thứ ${count} trên đồ thị đảo.`,u)
 second(u,-1)
 }
 add(4,`Có ${count} thành phần mạnh gồm ${range(count).map(j=>letters(V.filter(i=>comp[i]===j+1))).join(' | ')}.`)
 return out
 }
}
lessons[249]={
 family:traversal,title:'Tarjan tìm cầu và đỉnh khớp',alias:'Tarjan low-link bridges articulation points cut vertices undirected DFS',
 intro:'Xóa một cạnh hoặc một đỉnh có thể làm mạng bị chia cắt. Hai phép so sánh low khác nhau ở dấu bằng, vì sao?',
 steps:['DFS đánh số vào tin và khởi tạo low.','Lan truyền low từ cạnh ngược và cây con.','So sánh low với tin của cha, xử lý riêng gốc DFS.'],
 code:['tin[u] = low[u] = ++t','ngược ⇒ low[u] = min(low[u], tin[v])','low[u] = min(low[u], low[v])','low[v] > tin[u] ⇒ uv là cầu','≥ và u khác gốc ⇒ u là khớp','gốc là khớp ⇔ có ít nhất 2 con'],
 formula:'low[u] = min(tin[u], tin[tổ tiên chạm qua cạnh ngược], low[con])\nCầu uv ⇔ low[v] > tin[u]\nĐỉnh khớp không gốc u ⇔ ∃ con v có low[v] ≥ tin[u].',
 complexity:['Θ(V + E)','Θ(V)','Danh sách kề vô hướng. Hai mảng thời gian, mảng đánh dấu, danh sách kết quả và ngăn xếp DFS chiếm bộ nhớ tuyến tính.'],
 detail:'Đồ thị vô hướng có hai tam giác ABC và DEF nối bằng BD. Mỗi nhãn là thời điểm vào / low. Khi kết thúc u, low[u] là thời điểm sớm nhất có thể tới bằng cách đi xuống cây DFS từ u rồi dùng nhiều nhất một cạnh ngược. Phải bỏ qua đúng cạnh cây vừa đi vào, không bỏ qua mọi cạnh song song tới cha.\nSau khi duyệt xong con v, nếu low[v] > tin[u], cây con v không thể quay về u hay cao hơn mà tránh cạnh uv. Vậy uv là cầu. Khi low[v] = tin[u], có đường khác về u nhưng nếu xóa chính u thì đường đó cũng mất. Đây là lý do tiêu chí đỉnh khớp có dấu bằng.\nGốc không có phần tổ tiên. Nó là đỉnh khớp khi và chỉ khi có ít nhất hai con trực tiếp trong cây DFS. Số con này khác số láng giềng của gốc trong đồ thị.'
 +example('với gốc A và chưa thêm EC.','Ghé A, B, C ở 1, 2, 3. Cạnh CA làm low[C] = 1. Quay lại B rồi ghé D, E, F ở 4, 5, 6.','Từ F có cạnh tới D nên low[F] = 4. Truyền lên có low[E] = low[D] = 4. Vì 4 > tin[B] = 2, cạnh BD là cầu và B là khớp.','low[E] = tin[D] = 4. DE không phải cầu nhưng D là khớp. Gốc A chỉ có một con DFS. Kết quả gồm một cầu và hai khớp.','Tarjan (1972), Depth-First Search and Linear Graph Algorithms'),
 quiz:['Nếu low[v] = tin[u] với con v của u khác gốc, ta kết luận gì?',['uv là cầu','u là khớp nhưng uv không là cầu','Cả u và v đều không là khớp'],1,'Cây con v có đường về u khác cạnh cây, nhưng không lên tới tổ tiên thực sự của u.'],
 params:[source(),pick('extra','Cạnh EC',['Bỏ','Giữ'])],
 sim(p){
 const E=twins(p.extra),g=adj(E,false),tin=zeros(6),low=zeros(6),bridges=[],cut=new Set(),out=[]
 let time=0
 const add=(line,msg,u=-1,e=-1)=>out.push(frame(line,msg,{E,u,e,tin:[...tin],low:[...low],bridges:[...bridges],cut:[...cut]},'Đã vào '+time,'Cầu '+bridges.length,'Khớp '+cut.size))
 function visit(u,via=-1){
 tin[u]=low[u]=++time
 add(0,`Vào ${label(u)}. tin = low = ${time}.`,u,via)
 let children=0
 for(const [v,e] of g[u]){
 if(e===via)continue
 if(tin[v]){
 if(tin[v]<tin[u]){
 const old=low[u];low[u]=Math.min(old,tin[v])
 add(1,`Cạnh ${pair(u,v)} về tổ tiên. low[${label(u)}] = min(${old}, ${tin[v]}) = ${low[u]}.`,u,e)
 }
 continue
 }
 children++;visit(v,e)
 const old=low[u];low[u]=Math.min(old,low[v])
 add(2,`Trở về từ ${label(v)}. low[${label(u)}] = min(${old}, ${low[v]}) = ${low[u]}.`,u,e)
 if(low[v]>tin[u]){
 bridges.push(e);add(3,`${low[v]} > ${tin[u]}. Xóa ${pair(u,v)} sẽ tách cây con ${label(v)}. Đây là cầu.`,u,e)
 }
 if(via!==-1&&low[v]>=tin[u]){
 cut.add(u);add(4,`${low[v]} ≥ ${tin[u]}. ${label(u)} khác gốc nên là đỉnh khớp.`,u,e)
 }
 }
 if(via===-1){
 if(children>=2)cut.add(u)
 add(5,`Gốc ${label(u)} có ${children} con trực tiếp nên ${children>=2?'là':'không phải'} đỉnh khớp.`,u)
 }
 }
 for(const u of [p.start,...V])if(!tin[u])visit(u)
 add(5,'Cầu gồm '+(bridges.map(e=>pair(...E[e])).join(', ')||'∅')+'. Đỉnh khớp gồm '+letters(V.filter(i=>cut.has(i)))+'.')
 return out
 }
}
for(let id=245;id<=249;id++)models[id]=(d,p,k,f)=>{
 const s=f.state,{E,u,e}=s
 deck(d,id===247?'Kéo hoặc chạm núm để thêm hay bỏ cung C → B.':'Chạm đỉnh để đổi gốc. Kéo núm vàng để thay đồ thị.')
 controls(d,p,id)
 links(d,E,layout,(j,a,b)=>{
 const active=j===e
 let c=slate
 if(id===245&&[onPath(s.route,a,b),onPath(s.route,b,a)].some(Boolean))c=mint
 if(id===246)c=s.back.includes(j)?orange:s.tree.includes(j)?mint:slate
 if(id===247)c=s.removed.includes(j)?navy:ice
 if(id===248&&s.comp[a]&&s.comp[a]===s.comp[b])c=palette[s.comp[a]-1]
 if(id===249&&s.bridges.includes(j))c=orange
 return {color:active?gold:c,thick:active||c===mint||c===orange,dir:id>=246&&id<=248,rev:s.rev}
 })
 for(const i of V){
 let c=blue,v='',h=.45,bg=ink
 if(id===245){
 v=pretty(s.dist[i])+'/'+s.ways[i];c=s.route.includes(i)?mint:s.done.includes(i)?teal:s.Q.includes(i)?orange:blue
 h+=Number.isFinite(s.dist[i])?.14*s.dist[i]:0
 }else if(id===246){
 v=(s.dis[i]||'·')+'/'+(s.fin[i]||'·');c=s.fin[i]?teal:s.dis[i]?orange:blue;h+=s.stack.includes(i)?.28:0
 }else if(id===247){
 const gone=s.order.includes(i)
 v=gone?'#'+(s.order.indexOf(i)+1):s.deg[i];c=gone?teal:s.cycle?red:s.deg[i]?blue:mint;h+=.19*s.deg[i]
 }else if(id===248){
 v=s.rev?(s.comp[i]?'G'+s.comp[i]:'·'):(s.order.indexOf(i)+1||'·');c=s.comp[i]?palette[s.comp[i]-1]:s.order.includes(i)?teal:blue
 }else{
 v=(s.tin[i]||'·')+'/'+(s.low[i]||'·');c=s.cut.includes(i)?orange:s.tin[i]?teal:blue
 if(s.cut.includes(i))bg=red
 }
 node(d,layout[i],label(i)+' '+v,c,i===u,id===247?{name:'Cung C→B '+label(i),click:()=>d.set('loop',1-p.loop)}:rootClick(d,i),h,bg)
 }
 header(d,id===245?s.route.length?'Đường · '+letters(s.route):'FIFO · '+letters(s.Q.slice(s.done.length)):id===246?(s.stack.length?'Ngăn xếp · '+letters(s.stack):'Vào / ra · '+s.back.length+' cung ngược'):id===247?'Lịch · '+letters(s.order):id===248?s.rev?'G đảo · '+s.count+' nhóm':'Thoát · '+letters(s.order):'tin / low · cam là cầu và khớp')
}
const five=range(5)
const weightedPos=[[-4.78,-.5],[-1.37,-2.03],[-1.37,1.03],[3.44,-2.03],[3.44,1.03]]
const parentEdges=(a,b,parent)=>parent[b]===a
lessons[250]={
 family:shortest,title:'Dijkstra và nhãn cố định',alias:'Dijkstra single source shortest paths nonnegative edge weights array implementation relaxation',
 intro:'Nhãn nào có thể chốt và nhãn nào chỉ là dự đoán tạm? Dựng cây đường ngắn nhất có hướng tới tất cả đỉnh.',
 steps:['Nguồn A bằng 0, các nhãn khác bằng vô cùng.','Quét mảng lấy đỉnh chưa chốt có nhãn nhỏ nhất.','Nới lỏng mọi cung ra rồi lần theo cha tới đích đã chọn.'],
 code:['d[A] = 0, d[v khác] = ∞','u ← argmin d trên tập chưa chốt','chốt u, xét từng cung u → v','nếu d[u]+w < d[v], đổi d[v], cha[v]','dựng đường theo cha'],
 formula:'d[v] ← min(d[v], d[u] + w(u,v))\nw(u,v) ≥ 0 ⇒ khi chốt u, d[u] = δ(A,u).',
 complexity:['Θ(V² + E)','Θ(V)','Bản này quét mảng V lần và dùng danh sách kề. Hàng đợi ưu tiên nhị phân có giảm khóa cho cận O((V+E) log V) và bộ nhớ phụ O(V).'],
 detail:'Có năm đỉnh với các cung A → B giá 6, A → C giá 2, C → B tùy chỉnh, B → D giá 3, C → D giá 6, C → E giá 9, D → E giá 1. Nhãn trên đỉnh biểu diễn chi phí từ A. Màu xanh lục đánh dấu các đỉnh đã chốt. Thay đích chỉ thay đường truy vết, thuật toán vẫn hoàn tất cây cho cả đồ thị.\nBất biến là mỗi nhãn hữu hạn mô tả một đường thật và mọi đỉnh đã chốt có giá tối ưu. Nếu còn đường tốt hơn tới u, xét đỉnh đầu tiên chưa chốt trên đường đó. Nhãn của nó đã được cập nhật từ phần đường trước và không lớn hơn tổng đường do phần sau có trọng số không âm. Điều này mâu thuẫn việc u có nhãn nhỏ nhất.\nGiá 0 vẫn hợp lệ. Với cạnh âm, một nhãn đã chốt có thể cần hạ tiếp. Khi hòa, mô phỏng ưu tiên đỉnh theo tên và chỉ đổi cha nếu chi phí giảm nghiêm ngặt.'
 +example('cung C → B giá 2 và đích E.','Chốt A, được d[B] = 6 và d[C] = 2. Chốt C trước B. Qua C, B giảm còn 2+2 = 4, D nhận 8, E nhận 11.','Chốt B, thử B → D cho 4+3 = 7 < 8. Chốt D, E giảm từ 11 còn 7+1 = 8.','Chốt E. Theo cha ngược được E, D, B, C, A. Đường A → C → B → D → E có giá 8.',clrs+'22.3'),
 quiz:['Khi B lần đầu nhận nhãn 6, có thể chốt ngay không?',['Có, vì 6 dương','Chưa, vì C có nhãn 2 nhỏ hơn','Có, nếu đích là B'],1,'Nhãn chỉ được chốt khi nhỏ nhất trong các đỉnh còn lại. Đường qua C có thể làm B rẻ hơn.'],
 params:[slide('w','Giá C→B',0,8,2),pick('target','Đích',vertices.slice(0,5),4)],
 sim(p){
 const E=[[0,1,6],[0,2,2],[2,1,p.w],[1,3,3],[2,3,6],[2,4,9],[3,4,1]],g=adj(E,true,5)
 const dist=[0,Infinity,Infinity,Infinity,Infinity],parent=Array(5).fill(-1),fixed=zeros(5),order=[],out=[]
 const add=(line,msg,u=-1,e=-1,route=[])=>out.push(frame(line,msg,{E,u,e,route,dist:[...dist],parent:[...parent],order:[...order]},'Đã chốt '+order.length+'/5','d('+label(p.target)+') '+pretty(dist[p.target])))
 add(0,'A có nhãn 0. Khởi tạo các đỉnh khác bằng ∞. Chỉ xét trọng số không âm.')
 for(let k=0;k<5;k++){
 let u=-1
 for(const j of five)if(!fixed[j]&&(u===-1||dist[j]<dist[u]))u=j
 if(u===-1||dist[u]===Infinity)break
 fixed[u]=1;order.push(u)
 add(1,`Quét mảng. Chốt ${label(u)} vì nhãn ${dist[u]} nhỏ nhất trong các đỉnh chưa chốt.`,u)
 for(const [v,e] of g[u]){
 const w=E[e][2],cand=dist[u]+w,old=dist[v]
 add(2,`${arc(u,v)}. Ứng viên ${dist[u]} + ${w} = ${cand}. Nhãn cũ của ${label(v)} là ${pretty(old)}.`,u,e)
 if(cand<old){dist[v]=cand;parent[v]=u}
 add(3,cand<old?`${cand} < ${pretty(old)}. Gán cha của ${label(v)} là ${label(u)}, nhãn mới ${cand}.`:`Giữ nhãn ${old} vì ${cand} ≥ ${old}.`,v,e)
 }
 }
 const route=trace(parent,0,p.target)
 add(4,`Chốt theo thứ tự ${letters(order)}. Đường ${path(route)} có tổng giá ${dist[p.target]}.`,-1,-1,route)
 return out
 }
}
lessons[251]={
 family:shortest,title:'Bellman–Ford và chu trình âm',alias:'Bellman-Ford negative weight cycle reachable shortest path relaxation',
 intro:'Đi nhiều vòng có thể khiến tổng giá giảm mãi. Hãy xác định những đỉnh thật sự bị ảnh hưởng từ nguồn đã chọn.',
 steps:['Thực hiện tối đa V−1 lượt nới lỏng toàn bộ cung.','Quét thêm một lượt để phát hiện giảm từ đỉnh tới được.','Lan từ các đỉnh giảm tới những đỉnh có chi phí không bị chặn.'],
 code:['d[s] = 0, các d khác = ∞','lặp tối đa V−1 lượt qua mọi cung','d[u] hữu hạn ⇒ nới lỏng u → v','quét thêm, ghi các đỉnh còn giảm','lan theo cung ra, đặt d = −∞'],
 formula:'d[v] ← min(d[v], d[u] + w(u,v)) khi d[u] hữu hạn\nSau V−1 lượt, còn giảm ⇒ có chu trình âm tới được từ s.',
 complexity:['O(VE + V)','Θ(V)','Quét danh sách cung, dừng sớm nếu không đổi. Với ít nhất một cung, thời gian xấu nhất Θ(VE). Lan ảnh hưởng bằng danh sách kề có sẵn và hàng đợi.'],
 detail:'Đồ thị có các cung A → B giá 2, A → C giá 7, B → C giá 3, C → D tùy chọn, D → B giá 1 và D → E giá 2. Ta quét từ các cung gần đích trước. Nhãn cập nhật ngay, nên đổi thứ tự có thể đổi số lượt cần thiết.\nSau lượt k, mọi nhãn không lớn hơn chi phí của bất kỳ đường nào từ nguồn có tối đa k cạnh. Điều này đúng theo quy nạp khi nới cạnh cuối. Nếu không có chu trình âm tới được thì một đường tối ưu có thể chọn đơn, dài nhất V−1 cạnh. Vì nhãn hữu hạn luôn từ một đường thật, sau V−1 lượt mọi khoảng cách đã đúng.\nNếu lượt tiếp theo còn giảm, các đỉnh thay đổi và mọi đỉnh đi tiếp được từ chúng nhận −∞. Đó là ký hiệu chi phí không có cận dưới. Đỉnh không tới được có nhãn +∞. Chọn E làm nguồn để thử trường hợp chu trình âm nằm ngoài vùng tới được.'
 +example('từ A, đặt C → D bằng −5.','Vòng B → C → D → B có giá 3−5+1 = −1. Từ A đi B mất 2.','Đi một vòng, tổng về B là 2−1 = 1. Đi k vòng, chi phí bằng 2−k. Sau 4 lượt quét, lượt kiểm tra vẫn hạ được nhãn.','B, C, D và E nhận −∞ vì có thể đi qua vòng rồi tới các đỉnh này. A vẫn bằng 0 vì không có đường trở về A.',clrs+'22.1'),
 quiz:['Có chu trình âm nhưng chọn E làm nguồn. Điều gì xảy ra?',['Mọi đỉnh đều có nhãn −∞','Chỉ E có nhãn −∞','E bằng 0, những đỉnh khác bằng ∞'],2,'E không có cung đi ra. Không thể tới chu trình âm từ E.'],
 params:[slide('w','Giá C→D',-8,3,-2),pick('start','Nguồn',vertices.slice(0,5))],
 sim(p){
 const E=[[3,4,2],[3,1,1],[2,3,p.w],[1,2,3],[0,2,7],[0,1,2]],g=adj(E,true,5)
 const dist=Array(5).fill(Infinity),parent=Array(5).fill(-1),bad=[],mark=zeros(5),out=[]
 let pass=0
 dist[p.start]=0
 const add=(line,msg,u=-1,e=-1)=>out.push(frame(line,msg,{E,u,e,pass,bad:[...bad],negative:bad.length>0,dist:[...dist],parent:[...parent]},'Lượt '+pass,'d(E) '+pretty(dist[4]),'Bị ảnh hưởng '+bad.length))
 add(0,`Nguồn ${label(p.start)}. Vòng B → C → D → B có trọng số 3 + (${pretty(p.w)}) + 1 = ${pretty(4+p.w)}.`,p.start)
 for(let i=1;i<=5;i++){
 pass=i
 const check=i===5
 let changes=0
 add(check?3:1,check?'Lượt kiểm tra sau V−1 = 4 lượt. Đánh dấu mọi đỉnh còn giảm.':'Lượt '+i+'. Quét DE, DB, CD, BC, AC, AB. Bỏ qua cung có đầu xuất phát chưa tới được.')
 for(const [e,[u,v,w]] of E.entries()){
 if(dist[u]===Infinity)continue
 const old=dist[v],cand=dist[u]+w
 if(cand>=old)continue
 changes++;dist[v]=cand;parent[v]=u
 if(check&&!mark[v]){mark[v]=1;bad.push(v)}
 add(check?3:2,`${arc(u,v)}. ${pretty(dist[u])} + (${pretty(w)}) = ${pretty(cand)} < ${pretty(old)}.`+(check?' Đánh dấu '+label(v)+'.':' Hạ nhãn.'),v,e)
 }
 if(!changes){
 add(check?3:1,'Không có nhãn nào giảm trong cả lượt. Có thể dừng.')
 break
 }
 }
 for(let i=0;i<bad.length;i++){
 const u=bad[i]
 for(const [v] of g[u])if(!mark[v]){bad.push(v);mark[v]=1}
 dist[u]=-Infinity
 add(4,`Không có cận dưới cho ${label(u)}. Đặt −∞ và đánh dấu các đỉnh đi tiếp được.`,u)
 }
 add(4,bad.length?'Có chu trình âm tới được. Nhóm bị ảnh hưởng gồm '+letters(five.filter(j=>mark[j]))+'.':'Không có chu trình âm tới được. Nhãn A đến E là '+dist.map(v=>pretty(v)).join(', ')+'.')
 return out
 }
}
for(const id of [250,251])models[id]=(d,p,k,f)=>{
 const s=f.state,{E,u,e,parent,dist}=s
 const pos=id===250?weightedPos:[[-4.88,-.46],[-1.65,-2.11],[-1.65,1.11],[1.61,-.46],[4.88,-.46]]
 deck(d,id===250?'Kéo dọc chốt vàng C→B đổi giá. Chạm đỉnh để chọn đích.':'Kéo dọc chốt vàng C→D đổi giá. Chạm đỉnh để chọn nguồn.',47)
 controls(d,p,id)
 links(d,E,pos,(j,a,b)=>{
 const used=id===250?onPath(s.route,a,b):s.bad.includes(a)&&s.bad.includes(b)
 const active=e===j,tree=parentEdges(a,b,parent)
 return {dir:true,text:pretty(E[j][2]),edit:j===2?lessons[id].params[0]:null,color:active?gold:used?(id===250?mint:orange):tree?ice:slate,thick:used||active,bg:active?teal:E[j][2]<0?red:ink}
 },p)
 for(const j of five){
 const bad=s.bad?.includes(j),fixed=s.order?.includes(j),v=dist[j]
 node(d,pos[j],label(j)+' '+pretty(v),bad?orange:fixed?teal:v===Infinity?slate:blue,u===j,
 {name:label(j),click:()=>d.set(id===250?'target':'start',j)},.5,bad?red:ink)
 }
 header(d,id===250?(s.route.length?'Đường · '+letters(s.route):'Đã chốt · '+letters(s.order)):(s.negative?'Chu trình âm tới được':'Giá vòng · '+pretty(4+p.w)))
}
lessons[252]={
 family:shortest,title:'Floyd–Warshall cho mọi cặp',alias:'Floyd Warshall all pairs shortest paths dynamic programming intermediate vertices distance matrix',
 intro:'Một đỉnh trung gian mới có thể cải thiện bao nhiêu cặp nguồn và đích? Theo dõi từng ô trong ma trận khoảng cách.',
 steps:['Khởi tạo đường chéo 0 và các cung trực tiếp.','Cho phép từng đỉnh k làm trung gian, xét mọi cặp i, j.','So sánh đường cũ với đường i → k → j.'],
 code:['D[i,j] ← giá cung, D[i,i] ← 0','với mỗi trung gian k','x = D[i,k] + D[k,j]','D[i,j] ← min(D[i,j], x)','trả D và kiểm tra đường chéo'],
 formula:'Dₖ(i,j) = min(Dₖ₋₁(i,j), Dₖ₋₁(i,k) + Dₖ₋₁(k,j))\nD(i,i) < 0 sau cùng ⇒ tồn tại chu trình âm.',
 complexity:['Θ(V³)','Θ(V²)','Ma trận kết quả và bảng bước kế cần bộ nhớ bậc hai. Nếu chỉ sửa ma trận đầu vào tại chỗ và không truy vết, bộ nhớ phụ ngoài ma trận là Θ(1).'],
 detail:'Bốn hàng là nguồn, bốn cột là đích. A → B có giá 3, A → C giá 9, B → C tùy chỉnh, B → D giá 7, C → D giá 1 và D → A giá 4. Các ô ngoài đường chéo chưa có cung trực tiếp bắt đầu bằng ∞.\nBất biến sau vòng ngoài k là mỗi ô chứa khoảng cách tối ưu nếu chỉ được dùng các đỉnh đã xét làm trung gian. Đường tối ưu hoặc tránh k hoặc tách tại k thành hai đường con dùng các trung gian trước đó. Khi không có chu trình âm, đường tối ưu có thể chọn đơn. Cập nhật tại chỗ an toàn vì hàng và cột k giữ nguyên khi D[k,k] = 0.\nVòng k phải ở ngoài để duy trì đúng ý nghĩa bài toán con. Cạnh âm vẫn hợp lệ. Nếu xuất hiện D[k,k] < 0 thì mọi cặp đi qua được k không có chi phí tối ưu hữu hạn. Các giá trong bài được giới hạn để không tạo vòng âm. Mô phỏng chỉ dừng ở những ô giảm.'
 +example('với B → C giá 2, cần khoảng cách A → D.','Ban đầu D[A,D] = ∞. Sau khi cho B làm trung gian, D[A,C] giảm từ 9 xuống 3+2 = 5 và D[A,D] thành 3+7 = 10.','Cho C làm trung gian. D[A,D] = min(10, 5+1) = 6. D[B,D] cũng giảm từ 7 xuống 2+1 = 3.','Qua D không cải thiện thêm cặp này. Bảng bước kế cho A → B → C → D, tổng giá 6.',clrs+'23.2'),
 quiz:['Vì sao k phải là vòng ngoài trong truy hồi này?',['Để cố định tập trung gian được phép','Để loại mọi cạnh âm','Để ma trận luôn đối xứng'],0,'Mỗi vòng k cần kết quả của tất cả cặp ở giai đoạn k−1. Đổi thứ tự tùy ý sẽ phá bất biến đó.'],
 params:[slide('w','Giá B→C',-2,8,2),pick('target','Từ A tới',['B','C','D'],2)],
 sim(p){
 const I=range(4),D=I.map(i=>I.map(j=>i===j?0:Infinity)),next=I.map(()=>Array(4).fill(-1)),out=[]
 for(const [u,v,w] of [[0,1,3],[0,2,9],[1,2,p.w],[1,3,7],[2,3,1],[3,0,4]]){D[u][v]=w;next[u][v]=v}
 const end=p.target+1
 let count=0
 const add=(line,msg,m=-1,i=-1,j=-1,route=[])=>out.push(frame(line,msg,{D:D.map(row=>[...row]),m,i,j,count,route},'k '+(label(m)||'—'),'Đổi '+count,'A→'+label(end)+' '+pretty(D[0][end])))
 add(0,'Khởi tạo ma trận. Đọc từ nguồn theo hàng tới đích theo cột. ∞ là chưa có đường.')
 for(const k of I){
 add(1,'Cho phép thêm '+label(k)+' làm trung gian. Xét 4 × 4 = 16 cặp.',k)
 for(const i of I)for(const j of I){
 const x=D[i][k]+D[k][j]
 if(x>=D[i][j])continue
 add(2,`Qua ${label(k)}. ${pretty(D[i][k])} + ${pretty(D[k][j])} = ${pretty(x)} < ${pretty(D[i][j])} cho ${arc(i,j)}.`,k,i,j)
 D[i][j]=x;next[i][j]=next[i][k];count++
 add(3,`Ghi D[${label(i)},${label(j)}] = ${pretty(x)}. Từ ${label(i)}, bước kế là ${label(next[i][j])}.`,k,i,j)
 }
 }
 const route=[0]
 while(route.at(-1)!==end&&route.length<=4)route.push(next[route.at(-1)][end])
 add(4,`Đường chéo toàn 0. Đường ${path(route)} có tổng giá ${pretty(D[0][end])}.`,-1,0,end,route)
 return out
 }
}
models[252]=(d,p,k,f)=>{
 deck(d,'Kéo núm đổi giá. Chạm ô bất kỳ ở cột B, C, D để chọn đích.',52,.55,0)
 controls(d,p,252)
 const {D,m,i,j,route}=f.state
 for(const [a,row] of D.entries()){
 const z=-2.02+a*1.044
 tag(d,-4.44,.49,z,label(a),a===m?teal:ink,.43)
 for(const [b,v] of row.entries()){
 const x=(b-1.5)*2.06,h=.2+(isFinite(v)?Math.max(0,v)*.027:0)
 const hot=a===i&&b===j,source=(a===i&&b===m)||(a===m&&b===j)
 if(!a)tag(d,x,.94,-2.88,label(b),b===m?teal:ink)
 const g=d.group(x,0,z,b?{name:arc(a,b),click:()=>d.set('target',b-1)}:{})
 d.box(0,h/2,0,1.89,h,.976,hot?orange:source?teal:blue,g)
 d.box(0,h,0,1.86,.065,.936,hot?gold:source?mint:a===m||b===m?ice:slate,g)
 tag(d,0,h+.32,0,pretty(v),hot?red:source?teal:ink,.422,g)
 }
 }
 tag(d,0,2.88,-2.33,route.length?'Đường · '+letters(route):m>=0?'Qua '+label(m):'Nguồn ↓   Đích →',ink,.472)
}
function sets(){
 const parent=[...V],size=V.map(()=>1)
 const find=x=>{
 let root=x
 while(parent[root]!==root)root=parent[root]
 while(x!==root){const next=parent[x];parent[x]=root;x=next}
 return root
 }
 const join=(a,b)=>{
 let x=find(a),y=find(b)
 if(x===y)return false
 if(size[x]<size[y])[x,y]=[y,x]
 parent[y]=x;size[x]+=size[y]
 return true
 }
 return {parent,size,find,join}
}
lessons[253]={
 family:spanning,title:'DSU và nén đường đi',alias:'Disjoint set union find union by size path compression inverse Ackermann forest',
 intro:'Hai phần tử có thuộc cùng nhóm? Hãy theo các liên kết cha và xem việc sửa đường đi giúp lần truy vấn sau ngắn hơn.',
 steps:['Khởi tạo mỗi đỉnh làm gốc riêng.','Hợp hai nhóm bằng cách treo gốc nhỏ dưới gốc lớn.','Tìm gốc và tùy chọn nối mọi đỉnh trên đường trực tiếp tới gốc.'],
 code:['parent[x] = x, size[x] = 1','a = find(u), b = find(v)','treo gốc nhỏ, cập nhật size gốc lớn','theo parent đến gốc r','nén đường đi về r và tìm lại'],
 formula:'find(x) = x nếu parent[x] = x, ngược lại tìm từ parent[x]\nCùng tập ⇔ find(x) = find(y)\nKhi nối b vào a, size[a] ← size[a] + size[b].',
 complexity:['O((V+m) α(V))','Θ(V)','Khởi tạo V phần tử và m thao tác find hoặc union với gộp theo cỡ kèm nén đường. Đây là cận khấu hao. Nếu bỏ nén, một lần tìm tốn O(log V).'],
 detail:'Cấu trúc tập rời biểu diễn mỗi nhóm bằng một cây có hướng lên gốc. Mỗi gốc tự trỏ vào chính nó. Chỉ size tại gốc mới là số phần tử hiện tại. Khi hai gốc bằng nhau, hợp lại không làm thay đổi nhóm. Với hai cây cùng cỡ, giữ gốc thứ nhất.\nKhi một cây nhỏ được treo dưới gốc cây lớn, kích thước nhóm của mỗi phần tử tăng độ sâu ít nhất gấp đôi so với nhóm cũ. Vì vậy độ sâu khi chưa nén không vượt ⌊log₂ V⌋. Nén đường chỉ thay liên kết cha bằng một tổ tiên cùng gốc, nên giữ nguyên phân hoạch.\nHàm α là nghịch đảo Ackermann, tăng rất chậm. Cận khấu hao áp dụng cho cả dãy thao tác, không hứa từng lần đều hằng. Bản tìm lặp cần thêm O(1) biến tạm. Mảng hiển thị đường đi trong mô phỏng giúp so sánh trước và sau nén.'
 +example('với các phép hợp AB, CD, AC, EF, AE rồi tìm D.','AB và CD tạo hai cây cỡ 2, gốc A và C. Hợp AC cho C trỏ A và D vẫn trỏ C. Nhóm A có 4 phần tử.','Sau EF rồi AE, A có cỡ 6. Tìm D theo D → C → A, tốn hai lần đi qua liên kết cha.','Nén đường đặt parent[D] = A. Lần sau D → A chỉ tốn một liên kết. F vẫn đi qua E vì không nằm trên đường vừa tìm.',clrs+'19.3 và 19.4'),
 quiz:['Sau khi nén đường D → C → A, nhóm của D thay đổi thế nào?',['D tách khỏi nhóm','D vẫn thuộc nhóm gốc A','D trở thành gốc mới'],1,'Nén đường thay cha trực tiếp bằng gốc cũ. Quan hệ cùng tập không đổi.'],
 params:[pick('query','Tìm',vertices,3),pick('compress','Nén',['Tắt','Bật'],1)],
 sim(p){
 const {parent,size,find,join}=sets(),out=[]
 let groups=6,before=0,after=0
 const add=(line,msg,route=[],u=-1)=>out.push(frame(line,msg,{parent:[...parent],size:[...size],groups,route,u,before,after},'Số nhóm '+groups,'Trước '+before,'Sau '+after))
 add(0,'Sáu phần tử tạo sáu cây một đỉnh. Nhãn gốc ghi tên và kích thước nhóm.')
 for(const [u,v] of edges('AB CD AC EF AE')){
 const a=find(u),b=find(v)
 add(1,`Hợp ${pair(u,v)}. Gốc ${label(a)} có ${size[a]} phần tử, gốc ${label(b)} có ${size[b]}.`,[a,b],u)
 if(join(a,b))groups--
 const r=parent[b]===b?b:a
 add(2,`Treo ${label(r===a?b:a)} dưới ${label(r)}. Kích thước mới của ${label(r)} là ${size[r]}.`,[],r)
 }
 const walk=()=>{
 const list=[p.query]
 while(parent[list.at(-1)]!==list.at(-1))list.push(parent[list.at(-1)])
 return list
 }
 const route=walk(),r=route.at(-1)
 before=route.length-1
 for(const [j,u] of route.entries())add(3,`Đang ở ${label(u)}. ${parent[u]===u?'Đây là gốc.':'Cha là '+label(parent[u])+'.'} Đã đi ${j} liên kết.`,route.slice(0,j+1),u)
 if(p.compress)for(const v of route)if(parent[v]!==r){
 parent[v]=r;add(4,`Nén đường bằng cách cho ${label(v)} trỏ thẳng tới ${label(r)}. Kích thước nhóm không đổi.`,[v,r],v)
 }
 const again=walk();after=again.length-1
 add(4,`Tìm lại ${path(again)}. Số liên kết đi qua lần đầu là ${before}, lần sau là ${after}.`,again,r)
 return out
 }
}
models[253]=(d,p,k,f)=>{
 deck(d,'Chạm một đỉnh để truy vấn. Kéo núm để đổi chế độ nén.',46)
 controls(d,p,253)
 const {parent,size,route,u}=f.state,kids=V.map(()=>[]),roots=[],points=[]
 for(const i of V)if(i===parent[i])roots.push(i);else kids[parent[i]].push(i)
 let leaves=0
 function place(v,level){
 for(const child of kids[v])place(child,level+1)
 const x=kids[v].length?(points[kids[v][0]][0]+points[kids[v].at(-1)][0])/2:leaves++
 points[v]=[x,-2.16+level*1.52]
 }
 roots.forEach(v=>place(v,0))
 const depth=roots.length===6?0:points.some(([,z])=>z>.4)?2:1
 for(const pt of points){
 pt[0]=(pt[0]-(leaves-1)/2)*Math.min(3,9.28/Math.max(1,leaves-1))
 if(!depth)pt[1]=-.91
 if(depth===1)pt[1]=pt[1]<-1?-1.95:.48
 }
 for(const i of V)if(i!==parent[i])wire(d,points[i],points[parent[i]],onPath(route,i,parent[i])?gold:ice,.085,true)
 for(const i of V){
 const root=i===parent[i]
 node(d,points[i],label(i)+(root?' · '+size[i]:''),root?teal:route.includes(i)?orange:blue,i===u,{name:'Tìm '+label(i),click:()=>d.set('query',i)},root?.52:.38)
 }
 if(!depth){
 for(const [j,[a,b]] of edges('AB CD AC EF AE').entries()){
 const X=(j-2)*1.92
 d.box(X,.14,.73,1.62,.27,.82,navy)
 tag(d,X,.54,.73,(j+1)+' · '+pair(a,b),ink,.4)
 }
 }
 header(d,!depth?'Thứ tự hợp các cặp':f.line===1?'Hai gốc · '+letters(route):route.length?'Tìm · '+path(route):'Rừng · '+roots.length+' gốc')
}
const network=(w,x)=>[[0,1,2],[0,2,4],[1,2,1],[1,3,w],[2,4,6],[3,4,3],[3,5,7],[4,5,2],[2,3,x]]
const mstText='Đồ thị vô hướng liên thông có hai tam giác ABC, DEF nối bằng BD, CE và CD. Trọng số cố định là AB = 2, AC = 4, BC = 1, CE = 6, DE = 3, DF = 7, EF = 2. Mặc định BD = 5 và CD = 8. Cây khung phải nối đủ sáu đỉnh bằng năm cạnh, không có chu trình.\n'
const bd=()=>slide('w','Giá BD',1,10,5)
lessons[254]={
 family:spanning,title:'Cây khung Kruskal',alias:'Kruskal minimum spanning tree MST disjoint set union cut property',
 intro:'Có thể nối tất cả trạm với tổng dây ít nhất bằng cách chọn từ danh sách cạnh đã sắp xếp. Làm sao tránh tạo vòng?',
 steps:['Sắp cạnh theo giá không giảm.','Dùng DSU kiểm tra hai đầu có cùng gốc không.','Chọn cạnh nối hai nhóm, dừng khi đủ V−1 cạnh.'],
 code:['sắp E tăng dần theo trọng số','với cạnh uv, lấy hai gốc a và b','a = b ⇒ bỏ uv','a ≠ b ⇒ chọn uv và hợp hai tập','đủ V−1 cạnh ⇒ trả cây'],
 formula:'Tối thiểu hóa Σₑ∈T w(e), |T| = |V|−1, T liên thông\nChọn uv ⇔ find(u) ≠ find(v) khi xét theo giá không giảm.',
 complexity:['O(V + E log E)','Θ(V + E)','Bản này tạo danh sách chỉ số cạnh để sắp bằng so sánh và dùng DSU nén đường. Khi sắp ngay trên đầu vào, có thể giảm phần phụ còn O(V) bằng heapsort.'],
 detail:mstText+'Kruskal duy trì một rừng. Bất biến là các cạnh đã chọn cùng nằm trong ít nhất một cây khung nhỏ nhất. Cạnh tiếp theo nối hai thành phần khác nhau là cạnh nhẹ nhất qua lát cắt tách một thành phần khỏi phần còn lại. Nếu một cây tối ưu đang xét chưa có cạnh này, thêm nó tạo một vòng. Bỏ cạnh khác của vòng cũng qua lát cắt không làm tổng tăng.\nDSU cho phép kiểm tra chu trình bằng hai gốc thay vì chạy lại DFS. Hòa giá được phá theo thứ tự cạnh đầu vào, nên cây trả về có thể là một trong nhiều cây tối ưu. Với đồ thị không liên thông, duyệt hết cạnh cho rừng khung nhỏ nhất.'
 +example('dùng trọng số mặc định.','Chọn BC giá 1, AB giá 2 và EF giá 2. Tổng 5, còn ba nhóm ABC, D và EF.','Chọn DE giá 3 để nhập D vào EF. Bỏ AC giá 4 vì A và C cùng nhóm. Tổng vẫn là 8.','BD giá 5 nối hai nhóm cuối. Đủ 5 cạnh, chi phí bằng 1+2+2+3+5 = 13.',clrs+'21.2'),
 quiz:['Khi đã có BC và AB, vì sao AC bị bỏ?',['AC có giá dương','AC làm đỉnh A có hai cạnh','Hai đầu đã cùng thành phần'],2,'Đã có đường A–B–C nên thêm AC tạo chu trình và không nối được thành phần mới.'],
 params:[bd(),slide('x','Giá CD',1,10,8)],
 sim(p){
 const E=network(p.w,p.x),sorted=range(E.length).sort((a,b)=>E[a][2]-E[b][2]||a-b)
 const {find,join}=sets(),chosen=[],rejected=[],out=[]
 let cost=0
 const add=(line,msg,e=-1)=>out.push(frame(line,msg,{E,e,chosen:[...chosen],rejected:[...rejected],comp:V.map(find),cost},'Cạnh '+chosen.length+'/5','Nhóm '+(6-chosen.length),'Tổng '+cost))
 add(0,'Giá theo thứ tự xét là '+sorted.map(j=>E[j][2]).join(', ')+'. Mỗi đỉnh bắt đầu ở nhóm riêng.')
 for(const e of sorted){
 const [a,b,w]=E[e],x=find(a),y=find(b)
 add(1,`Xét ${pair(a,b)} giá ${w}. Hai gốc hiện tại là ${label(x)} và ${label(y)}.`,e)
 if(x===y){
 rejected.push(e)
 add(2,`Bỏ ${pair(a,b)} vì hai đầu đã có đường nối trong nhóm ${label(x)}.`,e)
 }else{
 join(x,y);chosen.push(e);cost+=w
 add(3,`Chọn ${pair(a,b)}, hợp hai nhóm. Tổng giá = ${cost-w} + ${w} = ${cost}.`,e)
 if(chosen.length===5)break
 }
 }
 add(4,'Cây gồm '+chosen.map(e=>pair(...E[e])).join(', ')+'. Tổng trọng số '+cost+'.')
 return out
 }
}
lessons[255]={
 family:spanning,title:'Cây khung Prim',alias:'Prim minimum spanning tree MST key decrease cut growing tree dense graph',
 intro:'Từ một trạm khởi đầu, ta nối từng đỉnh mới vào cùng một cây. Khóa của đỉnh khác khoảng cách từ nguồn thế nào?',
 steps:['Đặt khóa của gốc bằng 0 và các khóa khác bằng vô cùng.','Chọn đỉnh ngoài cây có khóa nhỏ nhất.','Cập nhật khóa láng giềng bằng giá một cạnh nối với cây.'],
 code:['key[s] = 0, các khóa khác = ∞','u ← đỉnh ngoài có key nhỏ nhất','thêm u và cạnh cha vào cây','nếu w(u,v) < key[v], cập nhật v','trả tổng trọng số các cạnh cha'],
 formula:'key[v] = min { w(u,v) | u ∈ S, v ∉ S }\nChọn cạnh nhẹ nhất đi qua lát cắt (S, V ∖ S).',
 complexity:['Θ(V² + E)','Θ(V)','Quét mảng khóa để chọn V lần, mỗi cạnh vô hướng được thăm hai chiều. Với heap nhị phân có giảm khóa, cận là O((V + E) log V).'],
 detail:mstText+'Prim duy trì một tập đỉnh S đã nối thành cây. Sau khi xử lý hết láng giềng, khóa mỗi đỉnh ngoài cây bằng giá cạnh rẻ nhất nối nó với S, hoặc ∞ nếu chưa có. Giá khóa không bao gồm giá đi tới đầu cạnh đã nằm trong S.\nCạnh có khóa nhỏ nhất luôn nhẹ nhất qua lát cắt S. Nếu cây khung tối ưu chưa chứa cạnh này, thêm nó tạo vòng có một cạnh khác cũng băng qua lát cắt. Đổi hai cạnh không tăng chi phí và giữ mọi cạnh đã chốt. Vì vậy có thể mở rộng cây từng bước.\nPrim và Dijkstra đều có thể dùng hàng đợi ưu tiên nhưng mục tiêu và công thức cập nhật khác nhau. Prim vẫn dùng được với trọng số âm. Đổi đỉnh khởi đầu có thể đổi thứ tự lấy, nhưng tổng tối ưu không đổi.'
 +example('khởi đầu A, giá BD = 5.','Lấy A với khóa 0. B có khóa 2 và C có khóa 4. Lấy B, hạ C còn 1 qua BC và đặt khóa D bằng 5.','Lấy C với khóa 1, đặt E bằng 6. Lấy D với khóa 5, hạ E còn 3 và đặt F bằng 7.','Lấy E rồi hạ F còn 2. Cuối cùng lấy F. Tổng bằng 0+2+1+5+3+2 = 13.',clrs+'21.2'),
 quiz:['Đã nối A tới B bằng cạnh giá 2. BC giá 1. Khóa mới của C từ 4 là bao nhiêu?',['1','3','4'],0,'Prim quan tâm chi phí riêng cạnh nối vào cây. Khóa C trở thành min(4,1) = 1.'],
 params:[source(),bd()],
 sim(p){
 const E=network(p.w,8),g=adj(E,false),key=Array(6).fill(Infinity),parent=Array(6).fill(-1),inside=zeros(6),chosen=[],order=[],out=[]
 let cost=0
 key[p.start]=0
 const add=(line,msg,u=-1,e=-1)=>out.push(frame(line,msg,{E,u,e,key:[...key],order:[...order],chosen:[...chosen],cost},'Trong cây '+order.length+'/6','Tổng '+cost))
 add(0,`Khởi đầu ${label(p.start)} có khóa 0. Chưa chọn cạnh nào.`,p.start)
 for(let count=0;count<6;count++){
 let u=-1
 for(const j of V)if(!inside[j]&&(u===-1||key[j]<key[u]))u=j
 add(1,`Khóa nhỏ nhất ngoài cây là ${key[u]} của ${label(u)}.`,u,parent[u])
 inside[u]=1;order.push(u)
 if(parent[u]!==-1)chosen.push(parent[u])
 cost+=key[u]
 add(2,`Đưa ${label(u)} vào cây. Tổng = ${cost-key[u]} + ${key[u]} = ${cost}.`,u,parent[u])
 for(const [v,e] of g[u]){
 const w=E[e][2]
 if(inside[v]||w>=key[v])continue
 const old=key[v];key[v]=w;parent[v]=e
 add(3,`${pair(u,v)} có giá ${w}. Khóa ${label(v)} = min(${pretty(old)}, ${w}) = ${w}.`,v,e)
 }
 }
 add(4,'Thứ tự vào cây '+letters(order)+'. Tổng giá '+cost+'.')
 return out
 }
}
for(const id of [254,255])models[id]=(d,p,k,f)=>{
 const s=f.state,{E,chosen,e}=s,prim=id===255
 deck(d,prim?'Chạm đỉnh chọn gốc. Kéo dọc chốt vàng trên BD đổi giá.':'Kéo dọc chốt vàng trên BD và CD hoặc chạm để tăng giá.',46)
 controls(d,p,id)
 links(d,E,layout,(j,a,b)=>{
 const hot=j===e,used=chosen.includes(j),rejected=s.rejected?.includes(j)
 const edit=j===3?lessons[id].params[prim?1:0]:!prim&&j===8?lessons[id].params[1]:null
 return {text:E[j][2],edit,color:hot?gold:used?mint:rejected?navy:slate,thick:used||hot,bg:hot?teal:rejected?red:ink}
 },p)
 for(const i of V){
 const inside=s.order?.includes(i),c=prim?(inside?teal:blue):palette[s.comp[i]]
 const tagText=prim?label(i)+' '+(inside?'✓':pretty(s.key[i])):label(i)+' · '+label(s.comp[i])
 node(d,layout[i],tagText,c,prim?s.u===i:e>=0&&E[e].slice(0,2).includes(i),prim?rootClick(d,i):{},.42)
 }
 header(d,(prim?'Prim · ':'Kruskal · ')+chosen.length+' cạnh · giá '+s.cost)
}
const flowNames='SABCDT',flowPath=a=>a.map(i=>flowNames[i]).join(' → ')
lessons[256]={
 family:flowFamily,title:'Luồng cực đại Edmonds–Karp',alias:'Edmonds-Karp maximum flow minimum cut Ford Fulkerson residual network augmenting path BFS',
 intro:'Một đường đã dùng hết dung lượng lại cần nhường chỗ cho đường khác. Cung ngược trong mạng dư cho phép sửa quyết định cũ.',
 steps:['BFS trong mạng dư từ S đến T.','Lấy dung lượng dư nhỏ nhất trên đường vừa tìm.','Tăng cung xuôi, giảm cung ngược, lặp đến khi không còn đường.'],
 code:['khởi tạo f = 0','P ← BFS từ S tới T trên cung dư > 0','Δ ← min dung lượng dư trên P','cung xuôi cộng Δ, cung ngược trừ Δ','không có P ⇒ xuất luồng và lát cắt'],
 formula:'0 ≤ f(u,v) ≤ c(u,v) và tổng vào = tổng ra ở mỗi đỉnh trong\nDư xuôi = c(u,v)−f(u,v), dư ngược = f(u,v)\n|f*| = min c(S₀, V ∖ S₀) với S ∈ S₀ và T ∉ S₀.',
 complexity:['O(V E² + V)','Θ(V + E)','Danh sách kề chứa các cặp cung dư và chỉ số cung đối. BFS dùng hàng đợi và dấu lượt để không cần xóa cả V ô ở mỗi lần. Sau khởi tạo O(V+E), có O(VE) lần tăng, mỗi lần O(E) trên phần tới được.'],
 detail:'Các ống có hướng SA, SB, AC, AD, BC, CT và DT. Nhãn f/c ghi luồng hiện tại và dung lượng gốc. S là nguồn, T là đích. Tại A, B, C, D, tổng vào luôn bằng tổng ra sau mỗi lần tăng trọn đường. Khi đi ngược một ống, ta giảm luồng đã cấp trên ống gốc.\nBFS trên mạng dư chọn đường ít cung nhất, không nhất thiết có dung lượng lớn nhất. Mỗi lần tăng bằng nút thắt nên ít nhất một cung trên đường hết dư. Khoảng cách BFS không giảm sau mỗi lần tăng. Muốn cùng một cung lại trở thành nút thắt sau khi được mở qua cung ngược, khoảng cách tới đầu cung phải tăng ít nhất 2. Điều này đưa đến cận O(VE) lần tăng.\nKhi không tới được T, gọi S₀ là các đỉnh còn tới được từ S trong mạng dư. Mọi cung gốc từ S₀ ra ngoài đều bão hòa, mọi cung vào S₀ từ ngoài đều có luồng 0. Vì thế giá trị luồng bằng sức chứa lát cắt, chứng minh đồng thời tối ưu cả hai.'
 +example('mọi ống có dung lượng 2, thứ tự BFS ưu tiên A rồi C.','Chọn S → A → C → T, nút thắt min(2,2,2) = 2. Ống AC và CT đều đầy. Luồng hiện tại là 2.','Tìm đường S → B → C → A → D → T. C → A là cung dư ngược của AC, có dung lượng 2. Tăng 2 sẽ giảm luồng AC từ 2 về 0.','Hai nhánh qua AD và BC mỗi nhánh chuyển 2. Nguồn không còn cung dư đi ra. Lát cắt {S} có sức chứa 2+2 = 4, bằng luồng cực đại.',clrs+'24.2'),
 quiz:['Cung ngược C → A có dung lượng dư bằng gì khi AC đang chở 2/5?',['3','2','5'],1,'Chỉ có thể hủy tối đa 2 đơn vị đã đi từ A tới C. Dung lượng 3 là phần còn trống ở hướng xuôi.'],
 params:[slide('ac','Sức chứa AC',0,4,2),slide('sb','Sức chứa SB',1,4,2)],
 sim(p){
 const E=[[0,1,2],[0,2,p.sb],[1,3,p.ac],[1,4,2],[2,3,2],[3,5,2],[4,5,2]],g=V.map(()=>[]),f=zeros(E.length),out=[]
 E.forEach(([a,b],j)=>{g[a].push([b,j,1]);g[b].push([a,j,-1])})
 const spare=(j,dir)=>dir>0?E[j][2]-f[j]:f[j]
 const mark=zeros(6),prev=Array(6)
 let value=0,round=0,usedReverse=false
 const add=(line,msg,seen=[],route=[],active=[],delta=0,cut=null)=>out.push(frame(line,msg,{E,f:[...f],value,seen:[...seen],route,active,delta,cut,round,usedReverse},'Luồng '+value,'Lần tăng '+round,cut==null?'Δ '+delta:'Cắt '+cut))
 add(0,'Nhãn ống ghi luồng / sức chứa. Khởi đầu luồng 0. Ưu tiên A trước B, từ A ưu tiên C trước D.')
 while(true){
 const stamp=round+1,Q=[0]
 mark[0]=stamp
 for(let head=0;head<Q.length&&mark[5]!==stamp;head++){
 const u=Q[head]
 for(const [v,e,dir] of g[u]){
 if(mark[v]===stamp||spare(e,dir)<=0)continue
 mark[v]=stamp;prev[v]=[u,e,dir];Q.push(v)
 if(v===5)break
 }
 add(1,`BFS mở ${flowNames[u]}. Các đỉnh đã phát hiện theo thứ tự ${Q.map(i=>flowNames[i]).join(', ')}.`,Q)
 }
 if(mark[5]!==stamp){
 const cut=E.reduce((s,[u,v,c])=>s+(mark[u]===stamp&&mark[v]!==stamp?c:0),0)
 add(4,`Không tới T. Phía nguồn {${Q.map(i=>flowNames[i]).join(', ')}}. Sức chứa lát cắt ${cut} bằng giá trị luồng ${value}.`,Q,[],[],0,cut)
 return out
 }
 const active=[],route=[5]
 for(let v=5;v!==0;){
 const [u,e,dir]=prev[v];active.push([e,dir]);route.push(u);v=u
 }
 active.reverse();route.reverse()
 const capacities=active.map(([j,dir])=>spare(j,dir)),delta=Math.min(...capacities)
 add(2,`${flowPath(route)}. Nút thắt min(${capacities.join(', ')}) = ${delta}.`,Q,route,active,delta)
 let undo=''
 for(const [j,dir] of active){
 if(dir<0){
 usedReverse=true
 undo=` Hủy ${delta} trên ${flowNames[E[j][0]]}${flowNames[E[j][1]]} qua cung ngược.`
 }
 f[j]+=dir*delta
 }
 value+=delta;round++
 add(3,`Tăng trọn đường. Luồng = ${value-delta} + ${delta} = ${value}.`+undo,Q,route,active,delta)
 }
 }
}
models[256]=(d,p,k,f)=>{
 const {E,f:loads,seen,active,value,cut}=f.state
 const pos=layout.slice();[pos[3],pos[4]]=[pos[4],pos[3]]
 deck(d,'Kéo dọc chốt AC và SB. Cam là cung ngược hoặc lát cắt.',47)
 controls(d,p,256)
 links(d,E,pos,(j,a,b)=>{
 const dir=active.find(([i])=>i===j)?.[1],cross=cut!=null&&seen.includes(a)&&!seen.includes(b)
 const edit=j===1||j===2?lessons[256].params[2-j]:null
 return {dir:true,rev:dir===-1,edit,color:cross||dir===-1?orange:dir===1?gold:loads[j]?mint:slate,thick:!!dir||!!loads[j]||cross,text:loads[j]+'/'+E[j][2],bg:dir===-1||cross?red:ink}
 },p)
 for(const i of V)node(d,pos[i],flowNames[i],seen.includes(i)?teal:blue,i===0||i===5,{},i===0||i===5?.67:.43)
 header(d,cut==null?'Luồng · '+value:'Luồng '+value+' = lát cắt '+cut)
}
const pupils='ABCXYZ'
const showPair=(a,b)=>pupils[a]+pupils[b+3]
lessons[257]={
 family:flowFamily,title:'Ghép cặp lớn nhất hai phía',alias:'Bipartite maximum cardinality matching augmenting path Kuhn algorithm alternating path Berge lemma',
 intro:'Ba sinh viên chọn đề tài, mỗi đề tài chỉ nhận một người. Đổi một ghép cũ có thể giúp thêm người nhận đề tài.',
 steps:['Tìm từ một sinh viên chưa ghép, đi qua đề tài có thể nhận.','Nếu đề tài đã có người, thử chuyển người cũ sang lựa chọn khác.','Đảo trạng thái ghép trên cả đường khi đến đề tài trống.'],
 code:['bắt đầu với M = ∅','từ u tự do, DFS trên cạnh chưa ghép','qua cạnh đã ghép tới người cũ','gặp đích tự do ⇒ M ← M △ P','trả M khi xét xong mọi người'],
 formula:'P nối hai đầu tự do bằng cạnh xen kẽ ngoài và trong M\nM′ = (M ∖ P) ∪ (P ∖ M), |M′| = |M|+1\nM lớn nhất ⇔ không có đường tăng.',
 complexity:['O(V + |L| E)','Θ(V)','L là phía sinh viên. Mỗi lần tìm dùng dấu lượt trên đề tài, quét tối đa E cạnh. Cần mảng chủ sở hữu, đường hiện tại và ngăn xếp sâu tối đa số đỉnh.'],
 detail:'Sinh viên A, B, C và đề tài X, Y, Z là hai phía của đồ thị. Các cặp cho phép gồm AX, AY, BX, CY, CZ. Mỗi người và mỗi đề tài xuất hiện trong tối đa một cặp được chọn. Hai núm cho phép bỏ AY hoặc CZ. Đường tìm bắt đầu tại một người chưa ghép, đi sang đề tài theo cạnh chưa chọn rồi trở về người cũ theo cạnh đã chọn.\nBất biến sau khi xử lý từng sinh viên là ghép đang có lớn nhất trên phần đã xét. Khi thêm một người, kích thước tối ưu tăng nhiều nhất một. Một đường tăng phải xuất phát từ người mới, nếu không đã tồn tại trong phần cũ. Đổi trạng thái toàn đường bảo toàn bậc ghép của các đỉnh giữa và ghép thêm hai đầu.\nTheo bổ đề Berge, nếu có ghép lớn hơn, hiệu đối xứng giữa hai ghép chứa ít nhất một đường tăng. Một ghép chỉ không thể thêm trực tiếp cạnh nào vẫn có thể nhỏ hơn tối ưu. Trong bài này mục tiêu là số cặp lớn nhất.'
 +example('khi tất cả năm cặp đều được phép.','A chọn X, được {AX}. B chỉ nhận X nên không thể gắn trực tiếp.','Đường B → X → A → Y kết thúc tại Y tự do. Bỏ AX và thêm BX, AY. Kích thước từ 1 lên 2.','C thử Y nhưng không có cách chuyển người cũ. Thử Z thành công. Ghép {AY, BX, CZ} có 3 cặp, đạt cận trên bằng số sinh viên.',clrs+'24.3'),
 quiz:['Đường tăng gồm 5 cạnh, bắt đầu và kết thúc ở hai đỉnh tự do. Số cặp tăng bao nhiêu?',['1','2','3'],0,'Đường chứa 3 cạnh chưa ghép và 2 cạnh đã ghép. Đảo cả đường làm kích thước tăng 3−2 = 1.'],
 params:[pick('ay','Cặp AY',['Bỏ','Giữ'],1),pick('cz','Cặp CZ',['Bỏ','Giữ'],1)],
 sim(p){
 const g=[p.ay?[0,1]:[0],[0],p.cz?[1,2]:[1]],owner=[-1,-1,-1],visited=zeros(3),out=[],route=[]
 let size=0,root=-1
 const add=(line,msg)=>out.push(frame(line,msg,{g,owner:[...owner],route:[...route],root,size},'Cặp '+size+'/3','Đề tài trống '+(3-size)))
 add(0,'Bắt đầu chưa ghép ai. Đường xanh là cặp đã ghép, vàng là cạnh đang thử, cam là cạnh có thể thay.')
 function dfs(u){
 for(const v of g[u]){
 if(visited[v]===root+1||owner[v]===u)continue
 visited[v]=root+1
 route.push(3+v)
 add(1,`Thử ${showPair(u,v)}. Đề tài ${pupils[v+3]} ${owner[v]<0?'đang trống.':'đã thuộc '+pupils[owner[v]]+'.'}`)
 if(owner[v]<0)return true
 route.push(owner[v])
 add(2,`Đi ngược cặp ${showPair(owner[v],v)}. Tìm lựa chọn khác cho ${pupils[owner[v]]}.`)
 if(dfs(owner[v]))return true
 route.pop();route.pop()
 add(2,`Chưa thể đổi ${showPair(owner[v],v)} trên nhánh này. Quay lại ${pupils[u]}.`)
 }
 return false
 }
 for(root=0;root<3;root++){
 route.push(root)
 add(1,'Tìm đường tăng từ '+pupils[root]+'. Bắt đầu một lượt đánh dấu mới.')
 if(dfs(root)){
 for(let j=0;j<route.length;j+=2)owner[route[j+1]-3]=route[j]
 size++
 add(3,`Đảo đường ${route.map(i=>pupils[i]).join(' → ')}. Thêm ${route.length/2} cặp, bỏ ${route.length/2-1} cặp. Có ${size} cặp.`)
 }else add(2,'Không tìm được đường tăng từ '+pupils[root]+'. Giữ nguyên các cặp hiện có.')
 route.length=0
 }
 const pairs=owner.flatMap((u,v)=>u<0?[]:[showPair(u,v)])
 add(4,'Ghép lớn nhất gồm '+pairs.join(', ')+'. Tổng cộng '+size+' cặp.')
 return out
 }
}
models[257]=(d,p,k,f)=>{
 deck(d,'Kéo núm hoặc chạm A và C để bật, tắt các cạnh AY và CZ.',46)
 controls(d,p,257)
 const {g,owner,root,route,size}=f.state
 const pos=[[-4.02,-.45],[-4.02,-2.04],[-4.02,1.14],[4.02,-2.04],[4.02,-.45],[4.02,1.14]]
 for(const [u,vs] of g.entries())for(const v of vs){
 const a=pos[u],b=pos[v+3],forward=onPath(route,u,v+3),back=onPath(route,v+3,u),matched=owner[v]===u
 const tracing=f.line!==3&&(forward||back)
 const c=tracing?(back?orange:gold):matched?mint:slate
 wire(d,back&&tracing?b:a,back&&tracing?a:b,c,matched||tracing?.106:.052,tracing)
 if(matched)tag(d,(a[0]+b[0])/2,.54,(a[1]+b[1])/2,showPair(u,v),teal,.416)
 }
 for(const i of V){
 const assigned=i<3?owner.includes(i):owner[i-3]!==-1
 const [x,z]=pos[i],active=i===root||route.includes(i)
 if(i<3){
 const key=i===0?'ay':'cz'
 const g=d.group(x,0,z,i===1?{}:{name:'Lựa chọn '+pupils[i],click:()=>d.set(key,1-p[key])})
 d.cyl(0,.13,0,.52,.24,active?gold:navy,g)
 d.cyl(0,.43,0,.33,.46,assigned?teal:blue,g)
 d.ball(0,.8,0,.306,active?gold:paper,g)
 tag(d,-.88,.57,0,pupils[i],ink,.447,g)
 }else{
 d.box(x,.22,z,1.08,.4,1,assigned?teal:slate)
 d.box(x,.51,z,.93,.2,.86,active?gold:ice)
 tag(d,x+.9,.57,z,pupils[i],ink,.447)
 }
 }
 header(d,route.length?route.map(i=>pupils[i]).join(' → '):'Sinh viên · '+size+' cặp · Đề tài')
}
})()
