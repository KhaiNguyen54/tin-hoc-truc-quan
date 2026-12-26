// Interactive game trees, symbolic plans and robot navigation.
;(()=>{
const blue='#4296cd',mint='#39c5a3',gold='#ffbd4b',red='#e77462',navy='#14374b',white='#fff4d6',ice='#94c8dc',purple='#b993d9'
const {min,max,sqrt,log,abs,hypot}=Math
const fmt=x=>x==null?'?':String(+x.toFixed(3)).replace('.',',').replace('-','−')
const range=n=>Array.from({length:n},(_,i)=>i)
const slider=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const choice=(name,label,...options)=>({name,label,options,value:0})
const frame=(line,msg,stats,state)=>({line,msg,stats,state})
function lab(id,title,alias,intro,steps,code,formula,theory,example,quiz,params,sim,model){
 const detail=[...theory,...example.map((s,i)=>'Bước '+(i+1)+'. '+s)].join('\n')
 lessons[id]={title,alias,intro,formula,steps:steps.split('|'),code:code.split('|'),detail,quiz,params,sim}
 models[id]=model
}
function tag(d,x,y,z,t,bg=navy,g,h=.49){
 d.tag(x,y,z,t,h,bg===navy?white:navy,bg,g)
}
function table(d,hint,e=23,y=1.5,yaw=-6){
 d.view(yaw,e,y,14);d.base();d.hint(hint)
}
function rail(d,p,key,low,high,caption){
 const g=d.group(-4.4+8.8*(p[key]-low)/(high-low),.44,2.2,{id:key,name:'Kéo để đổi '+caption,plane:'xy',
 drop:x=>d.set(key,low+(x+4.4)*(high-low)/8.8,true),click:()=>d.set(key,p[key]>=high?low:high,true)})
 d.box(0,.16,2.2,9.6,.25,.55,navy);d.box(0,.32,2.2,9,.06,.08,ice)
 for(let j=0;j<=10;j++)d.box(-4.4+j*.88,.3,2.36,.034,.04,.14,white)
 d.cyl(0,0,0,.36,.25,gold,g);d.cyl(0,.15,0,.15,.06,white,g)
 tag(d,0,-.57,.72,caption+' '+(key==='x'?p[key]+1:fmt(p[key])),white,g,.44)
}
const side=['A','B']
const payoffs=p=>[p.a,5,p.b,9]
const treeParams=()=>[slider('a','Lá A₁',3,0,9),slider('b','Lá B₁',2,0,9)]
function tree(d,p,k,{state:s}){
 table(d,'Kéo lá A₁, B₁ lên xuống. Nhấn nút nhánh để xem bước tính.',17,2)
 const root=[0,3.8,-1.8],leaves=payoffs(p)
 d.box(...root,1.65,.62,.8,gold)
 tag(d,0,3.8,-1.4,'MAX '+fmt(s.root))
 for(let j of [0,1]){
 const x=j?2.85:-2.85,c=s.win===j?mint:s.focus===j?gold:blue
 const g=d.group(x,2.55,-.52,{name:'Xem nhánh '+side[j],click:()=>d.jump(s.at[j])})
 d.line(root,[x,2.55,-.52],.07,c)
 if(s.chance)d.cyl(0,0,0,.78,.6,c,g)
 else d.box(0,0,0,1.65,.67,.9,c,g)
 tag(d,0,.05,.43,side[j]+' '+s.op+' '+fmt(s.mid[j]),navy,g)
 for(let i=2*j;i<2*j+2;i++){
 const v=leaves[i],key=j?'b':'a',px=x+(i%2?1.34:-1.34),y=.49+.115*v
 const color=s.skip===i?red:s.leaf===i?gold:s.seen.includes(i)?mint:ice
 const leaf=d.group(px,y,1.47,i%2?{}:{name:'Kéo lên xuống để đổi điểm',id:key,plane:'xy',drop:(_,b)=>d.set(key,(b-.49)/.115,true),click:()=>d.set(key,(v+1)%10,true)})
 d.line([x,2.55,-.52],[px,y,1.47],.051,color)
 d.cyl(0,-y/2,0,.28,y,color,leaf);d.ball(0,0,0,.35,color,leaf)
 tag(d,0,-.03,.36,s.skip===i?'Cắt':String(v),color,leaf)
 tag(d,px,.13,2.46,side[j]+(i%2?'₂':'₁')+(s.chance?' · '+(i%2?100-p.prob:p.prob)+'%':''),navy,null,.43)
 }
 }
}
lab(217,'Cắt tỉa Alpha–Beta','alpha beta pruning minimax',
 'Bỏ qua lá không thể cải thiện quyết định của MAX. Đổi thứ tự duyệt để đo phần việc tiết kiệm.',
 'Duyệt một nhánh MIN trước.|Nâng cận dưới α ở gốc.|Cắt phần còn lại khi β ≤ α.',
 'α = −∞|for j in thứ_tự: β = +∞|  β = min(β, lá kế)|  if β ≤ α: break|  α = max(α, β)|return α',
 'α ← max(α, v_MAX)     β ← min(β, v_MIN)\nβ ≤ α ⇒ dừng duyệt các con còn lại',
 ['Xét trò chơi tổng bằng không, hai người luân phiên, biết đủ thông tin. MAX đã bảo đảm được α ở một nhánh. Tại nút MIN, chỉ một lá có điểm không quá α đã đủ chứng minh nhánh đó không thể cho MAX kết quả tốt hơn.',
 'Khi cắt, β lưu một cận trên cho nhánh MIN. Không được coi nó là giá trị chính xác nếu chưa xét hết con. Điểm gốc vẫn trùng Minimax, quy ước giữ nước đầu khi hòa.',
 'Với b nước mỗi lượt, độ sâu d, chi phí xấu nhất O(bᵈ). Nếu sắp nước lý tưởng chỉ cần cỡ O(bᵈᐟ²). Đổi thứ tự A, B trong cùng ví dụ để kiểm chứng.'],
 ['Xét A trước với 3 và 5. MIN trả min(3,5) = 3.','Cập nhật α = 3. Lá đầu của B cho β = 2 ≤ 3. Bỏ qua lá 9.','MAX giữ A với 3 điểm, chỉ đọc 3/4 lá. Xét B trước sẽ phải đọc đủ 4 lá.'],
 ['Sau khi thấy B₁ = 2 và α = 3, cần đọc B₂?',['Cần','Có thể cắt','Chỉ khi B₂ < 2'],1,'MIN luôn có thể chọn 2. B không thể tốt hơn A.'],
 [...treeParams(),choice('order','Duyệt trước','A','B')],p=>{
 const f=[],seen=[],mid=[],v=payoffs(p),at=p.order?[7,3]:[3,7]
 let root=null,win,skip
 function add(l,msg,j,leaf){f.push(frame(l,msg,['Đọc '+seen.length+'/4','α '+(root??'−∞'),'β '+(mid[j]??'+∞')],{mid:mid.slice(),seen:seen.slice(),root,win,skip,focus:j,leaf,at,op:'MIN'}))}
 add(0,'Gốc chưa có phương án. Mỗi nhánh bắt đầu với β = +∞.')
 for(const j of [p.order,1-p.order]){
 add(1,'Đến '+side[j]+'. Đặt lại cận trên cho MIN.',j)
 for(const i of [2*j,2*j+1]){
 seen.push(i);mid[j]=min(mid[j]??Infinity,v[i]);add(2,'Đọc '+v[i]+'. Cận trên của '+side[j]+' còn '+mid[j]+'.',j,i)
 if(i%2===0&&root!==null&&mid[j]<=root){skip=i+1;add(3,'β = '+mid[j]+' ≤ α = '+root+'. Cắt lá kế tiếp.',j);break}
 }
 if(root===null||mid[j]>root){root=mid[j];win=j}
 add(4,'MAX bảo đảm ít nhất '+root+' điểm nhờ '+side[win]+'.',j)
 }
 add(5,'Chọn '+side[win]+'. Bỏ qua '+(4-seen.length)+' lá, giữ nguyên kết quả Minimax.',win);return f
},tree)
function evaluateGame(p){
 const chance=p.prob!==undefined,q=p.prob/100,v=payoffs(p),f=[],mid=[],seen=[]
 function add(line,msg,focus,leaf,root,win){
 f.push(frame(line,msg,['A '+fmt(mid[0]),'B '+fmt(mid[1]),'Gốc '+fmt(root)],{mid:mid.slice(),seen:seen.slice(),root,win,focus,leaf,at:[2,4],chance,op:chance?'E':'đối thủ'}))}
 add(0,chance?'Mỗi nhánh có hai kết quả với tổng xác suất bằng 1.':'Lá ghi điểm của người ở gốc. Một tầng phía trên thuộc đối thủ.')
 for(const j of [0,1]){
 const a=v[2*j],b=v[2*j+1];seen.push(2*j)
 add(1,chance?'Đóng góp đầu là '+fmt(q)+' × '+a+' = '+fmt(q*a)+'.':'Đổi dấu điểm đầu thành '+fmt(-a)+' ở góc nhìn đối thủ.',j,2*j)
 seen.push(2*j+1);mid[j]=chance?q*a+(1-q)*b:max(-a,-b)
 add(2,(chance?fmt(q*a)+' + '+fmt(1-q)+' × '+b:'max('+fmt(-a)+', '+fmt(-b)+')')+' = '+fmt(mid[j])+'.',j,2*j+1)
 }
 const u=mid.map(x=>chance?x:-x),win=+(u[1]>u[0])
 add(3,'So '+fmt(u[0])+' và '+fmt(u[1])+' từ góc nhìn gốc. Chọn '+side[win]+'.',win,null,u[win],win)
 return f
}
lab(218,'Expectimax và nút cơ hội','expectiminimax chance node',
 'So sánh hai lựa chọn có kết quả ngẫu nhiên khi biết phân phối xác suất.',
 'Gán xác suất cho mỗi kết quả.|Tính trung bình có trọng số.|MAX chọn kỳ vọng cao hơn.',
 'p = P(lá đầu)|u = p × lá₁|E = u + (1−p) × lá₂|return max(E_A, E_B)',
 'V(cơ hội) = Σᵢ pᵢVᵢ     V(MAX) = maxₐ Vₐ',
 ['Một lượt gieo xúc xắc tạo nút cơ hội. Giá trị lan lên là kỳ vọng theo phân phối đã biết. Nút quyết định của tác tử vẫn lấy cực đại. Nếu có thêm đối thủ tối ưu, chèn nút MIN để được Expectiminimax.',
 'Các xác suất đi ra từ cùng một nút cơ hội phải không âm và có tổng bằng 1. Nếu tung đồng xu lệch, dùng đúng hai trọng số p và 1−p. Chỉ khi hai mặt đồng khả năng thì trung bình cộng không trọng số mới cho đúng kỳ vọng.',
 'Ví dụ dùng điểm tuyến tính theo lợi ích. Với tác tử ngại rủi ro, thay điểm bằng độ hữu dụng trước khi tính trung bình. Một giá trị rất lớn dù hiếm vẫn có thể đổi quyết định, nên quy tắc cắt α–β thông thường không áp dụng trực tiếp tại nút cơ hội.'],
 ['Cả hai nhánh có p = 0,5 cho lá đầu. A cho 3 hoặc 5.','E(A) = 0,5×3 + 0,5×5 = 4. E(B) = 0,5×2 + 0,5×9 = 5,5.','Chọn B. Nếu p = 1, hai kỳ vọng còn 3 và 2 nên chọn A.'],
 ['p = 0,5, nhánh B cho 2 hoặc 9. E(B) bằng bao nhiêu?',['2','5,5','9'],1,'Mỗi điểm có trọng số 1/2, tổng là 11/2.'],
 [...treeParams(),slider('prob','p (%)',50,0,100,5)],evaluateGame,tree)
lab(220,'Negamax và phép đổi dấu','zero sum minimax negamax',
 'Dùng cùng một phép lấy cực đại ở mọi tầng bằng cách đổi góc nhìn sau mỗi lượt.',
 'Đánh giá lá cho bên sắp đi.|Đổi dấu khi qua một cạnh.|Tìm điểm cao nhất cho bên hiện tại.',
 'if lá: return điểm_của_bên_đi|for con: u = −negamax(con)|  v = max(v, u)|return v',
 'N(s) = maxₐ [−N(T(s,a))]     u₁ = −u₂',
 ['Hai người có lợi ích đối nhau và luân phiên đi. Tại trạng thái con, người đối diện tối đa hóa điểm của họ. Lấy số đối chuyển điểm đó về phía ta. Đồng nhất thức −max(−a,−b) = min(a,b) giải thích sự tương đương với Minimax.',
 'Ở độ sâu giới hạn, hàm lượng giá cũng phải đổi dấu theo bên đi. Nếu một hành động cho cùng người chơi thêm lượt, không đổi dấu trên cạnh đó. Chi phí của cây đầy đủ vẫn là O(bᵈ).'],
 ['Ở A đối thủ thấy −3 và −5, chọn −3.','Ở B đối thủ thấy −2 và −9, chọn −2.','Trở về gốc, lấy max(−(−3),−(−2)) = 3, chọn A.'],
 ['Đối thủ có giá trị −4. Gốc nhận bao nhiêu?',['−4','0','4'],2,'Qua một lượt trong trò chơi tổng bằng không, đổi dấu đúng một lần.'],
 treeParams(),evaluateGame,tree)
lab(219,'Tìm kiếm cây Monte Carlo','MCTS UCT rollout multi armed bandit',
 'Chia ngân sách thử nghiệm cho hai lối đi. Quan sát UCT cân bằng thăm dò và khai thác.',
 'Mở nhánh mới hoặc chọn UCT cao.|Mô phỏng đến thưởng 0 hoặc 1.|Cộng thưởng và lượt lên gốc.',
 'N = W = 0 trên từng nút|j = chưa_thử hoặc argmax UCT|r = int(u < p[j])|N += 1, W += r trên đường đi|return argmax N_con',
 'UCTⱼ = Wⱼ/Nⱼ + c√(ln N_cha / Nⱼ)     Nⱼ > 0',
 ['MCTS lặp bốn pha chọn đường, mở rộng, mô phỏng và cập nhật ngược. Mỗi nút lưu số lần ghé N và tổng thưởng W. Số hạng căn ưu tiên các nhánh ít được thử. Giá trị c lớn tăng mức thăm dò.',
 'Cây này có một tầng quyết định, sau đó là một bước ngẫu nhiên đến đích. A thắng với xác suất 0,4 và B với 0,7. Bộ chọn chỉ thấy thưởng mẫu. Dãy số cố định giúp lặp lại thí nghiệm, hòa thì ưu tiên A. Với trò đối kháng sâu hơn cần tính điểm theo lượt người chơi.',
 'Kết thúc bằng nhánh được thăm nhiều nhất là quy tắc thực nghiệm. Một ngân sách hữu hạn vẫn có thể chọn sai. Tham khảo Kocsis & Szepesvári, Bandit Based Monte-Carlo Planning (2006).'],
 ['Hai số đầu là 0,8 và 0,3. A thua, B thắng. Sau hai lượt N = 2, W = 1.','Với c = 1, UCT(A) = 0 + √ln 2 ≈ 0,833. UCT(B) ≈ 1,833.','Chọn B. Mẫu 0,9 cho thưởng 0. B có N = 2, W = 1 nên trung bình còn 0,5.'],
 ['Nhánh chưa thử có N = 0. Xử lý ra sao?',['Bỏ qua','Ưu tiên thử','Chia cho 0'],1,'Mở nhánh mới trước khi dùng công thức có mẫu N.'],
 [slider('c','Thăm dò c',1,0,3,.25),slider('n','Số lượt',8,3,12)],p=>{
 const N=[0,0],W=[0,0],f=[],u=[.8,.3,.9,.17,.44,.52,.71,.33,.04,.87,.58,.26]
 function add(l,m,j,r){f.push(frame(l,m,['Lượt '+(N[0]+N[1]),'A '+W[0]+'/'+N[0],'B '+W[1]+'/'+N[1]],{j,r,N:N.slice(),W:W.slice()}))}
 add(0,'Hai cửa chưa được thử. Mỗi lần mô phỏng mở một đường đến lá.')
 for(let t=0;t<p.n;t++){
 const score=N.map((n,j)=>n?W[j]/n+p.c*sqrt(log(t)/n):null)
 const j=t<2?t:+(score[1]>score[0]),r=+(u[t]<[.4,.7][j])
 add(1,t<2?'Mở nhánh '+side[j]+'.':'UCT lần lượt '+score.map(fmt).join(' và ')+'. Chọn '+side[j]+'.',j)
 add(2,'u = '+fmt(u[t])+(r?' < ':' ≥ ')+fmt([.4,.7][j])+'. Nhận '+r+' điểm.',j,r)
 N[j]++;W[j]+=r;add(3,'Cập nhật '+side[j]+' và gốc. Trung bình nhánh là '+fmt(W[j]/N[j])+'.',j,r)
 }
 const win=+(N[1]>N[0]);add(4,'Chọn '+side[win]+' với '+N[win]+' lượt thăm.',win);return f
},(d,p,k,{state:s})=>{
 table(d,'Kéo c để đổi mức thăm dò. Nhấn cửa A hoặc B để xem lần thử đầu.',16,1.8)
 const r=[0,3.65,-2];d.ball(...r,.54,gold);tag(d,0,3.8,-1.5,'N = '+(s.N[0]+s.N[1]))
 for(let j of [0,1]){
 const x=j?2.85:-2.85,c=s.j===j?gold:ice,g=d.group(x,2,-.86,{name:'Lần thử đầu '+side[j],click:()=>d.jump(j*3+1)})
 d.line(r,[x,2,-.86],.04+s.N[j]*.016,c);d.box(0,0,0,1.95,.72,.76,c,g)
 tag(d,0,0,.41,side[j]+' · '+s.W[j]+'/'+s.N[j],navy,g)
 for(let t of [0,1]){
 const a=x+(t?1.2:-1.2),v=t?s.W[j]:s.N[j]-s.W[j],h=.2+.09*v
 d.line([x,2,-.86],[a,h,.7],s.r===t&&s.j===j?.12:.035,s.r===t&&s.j===j?gold:ice)
 d.cyl(a,h/2,.7,.56,h,t?mint:red);tag(d,a,h+.31,.71,(t?'Thắng ':'Thua ')+v,navy,null,.42)
 }
 }
 rail(d,p,'c',0,3,'c')
})
lab(221,'Cân bằng Nash hỗn hợp','mixed Nash equilibrium matrix game minimax',
 'Hai người chọn hàng và cột đồng thời. Tìm tỉ lệ trộn khiến đối thủ không có lợi khi đổi chiến lược.',
 'Ghi lợi ích của người hàng.|Cho hai cột cùng kỳ vọng.|Làm tương tự với hai hàng.',
 'M = [[a,0],[0,b]]|p = b / (a+b)|q = b / (a+b)|v = a × p',
 'ap = b(1−p)     aq = b(1−q)     v = ab/(a+b)',
 ['Trong trò chơi tổng bằng không, hàng tối đa hóa và cột tối thiểu hóa cùng một giá trị. Với a,b > 0 ở đường chéo, không có điểm yên ngựa thuần. Chọn hàng đầu với xác suất p để cả hai cột cho kỳ vọng bằng nhau, tương tự cho cột đầu với xác suất q.',
 'Tại cân bằng không bên nào có thể cải thiện bằng cách đơn phương đổi chiến lược. Công thức này dành cho ma trận chéo 2×2 với hai phần thưởng dương. Trường hợp tổng quát có thể giải bằng quy hoạch tuyến tính.'],
 ['Đặt a = 3, b = 2. Nếu cột chọn trái, hàng nhận trung bình 3p. Chọn phải cho 2(1−p).','Giải 3p = 2−2p được p = 2/5. Tương tự q = 2/5.','Giá trị v = 3×0,4 = 1,2. Nếu p tăng lên 0,5, cột chọn phải và ép xuống 1.'],
 ['a = b = 4. Nên chọn hàng đầu bao nhiêu lần?',['25%','50%','100%'],1,'4p = 4(1−p) nên p = 0,5.'],
 [slider('a','Ô trên',3,1,8),slider('b','Ô dưới',2,1,8)],({a,b})=>{
 const p=b/(a+b),v=a*p
 return ['Hàng muốn điểm cao, cột muốn điểm thấp. Hai ô ngoài đường chéo đều bằng 0.',
 a+'p = '+b+'(1−p). Chọn hàng đầu với p = '+fmt(p)+'.',
 a+'q = '+b+'(1−q). Chọn cột trái với q = '+fmt(p)+'.',
 'Giá trị cân bằng là '+a+' × '+b+' / '+(a+b)+' = '+fmt(v)+'.'].map((msg,i)=>frame(i,msg,['p '+fmt(i>=1?p:null),'q '+fmt(i>=2?p:null),'v '+fmt(i===3?v:null)],{p,v}))
},(d,p,k,{state:s})=>{
 table(d,'Kéo tháp chéo lên xuống để đổi điểm. Chạm cột xác suất để xem bước.',30,1.26)
 for(let i of range(4)){
 const key=i===0?'a':'b',x=i%2?.5:-3.15,z=i<2?-1.44:1.44,v=i%3?0:p[key],h=.26+v*.32
 const g=d.group(x,h,z,v?{id:key,name:'Đổi '+key,plane:'xy',click:()=>d.set(key,v%8+1,true),drop:(_,y)=>d.set(key,(y-.26)/.32,true)}:{})
 d.box(0,-h/2,0,3,h,2.25,v?i?mint:gold:blue,g);tag(d,0,.13,0,String(v),navy,g)
 }
 for(let j of [0,1]){
 const g=d.group(3.12+j*1.64,0,.1,{name:'Xác suất '+['hàng','cột'][j],click:()=>d.jump(j+1)})
 const h=k>j?3*s.p:.05
 d.cyl(0,h/2,0,.55,h,j?mint:gold,g);d.cyl(0,(3+h)/2,0,.55,3-h,ice,g)
 tag(d,0,3.5,0,(j?'q':'p')+'₁',white,g);tag(d,0,.16,1.27,k>j?fmt(s.p):'?',navy,g,.43)
 }
})
lab(222,'Ghép cặp Gale–Shapley','deferred acceptance stable matching',
 'Phân công ba sinh viên cho ba phòng thí nghiệm. Một phòng có thể thay người đang tạm giữ.',
 'Người tự do đề xuất theo ưu tiên.|Phòng giữ người ưa thích hơn.|Người bị loại thử nơi kế tiếp.',
 'Q = [A,B,C]|s = pop_front(Q)|r = nơi kế của s|giữ người hạng cao tại r|đưa người bị loại về Q|return ghép cặp',
 'Cặp chặn (s,r) ⇔ r ≻ₛ μ(s) và s ≻ᵣ μ(r)     số đề xuất ≤ n²',
 ['Một ghép cặp ổn định không có cặp chặn, tức hai bên cùng thích nhau hơn người đang ghép. Với hai nhóm cùng cỡ, mỗi bên xếp hạng đầy đủ và nghiêm ngặt, thuật toán kết thúc sau tối đa n² đề xuất. Mỗi phòng chỉ thay người theo hướng tốt hơn nên người từng bị loại không thể tạo cặp chặn với phòng đó.',
 'Ở đây A thích XYZ, B thích XZY, C thích YZX. Y xếp ACB, Z xếp CBA. X có thể đổi thứ tự. Kết quả tối ưu cho phía đề xuất trong các ghép ổn định. Đổi phía đề xuất có thể đổi nghiệm.'],
 ['X xếp BAC. A đề xuất tới X trước và được giữ.','B cũng xin X. X giữ B, loại A. C xin Y và tạm được nhận.','A xin Y, thay C. C xin Z. Sau 5 đề xuất, ghép A–Y, B–X, C–Z.'],
 ['X xếp BAC, đang giữ A. Nếu B xin vào?',['Giữ A','Giữ B','Loại cả hai'],1,'X xếp B trên A. A sẽ thử nơi tiếp theo.'],
 [choice('x','Ưu tiên X','BAC','ABC','CBA')],p=>{
 const ranking=[['BAC','ABC','CBA'][p.x],'ACB','CBA'],queue=[0,1,2],pairs=[-1,-1,-1],n=[0,0,0],f=[]
 let count=0
 const add=(l,m,i,j)=>f.push(frame(l,m,['Đề xuất '+count,'Đã ghép '+pairs.filter(v=>v>=0).length+'/3','Chờ '+queue.length],{i,j,ranking,pairs:pairs.slice(),count}))
 add(0,'Ba phòng đều trống. Chữ đứng trước có ưu tiên cao hơn.')
 while(queue.length){
 const i=queue.shift(),a='ABC'[i],j=[[0,1,2],[0,2,1],[1,2,0]][i][n[i]++],b='XYZ'[j],t=pairs[j]
 add(1,'Đến lượt '+a+'.',i);count++;add(2,a+' đề xuất với '+b+'.',i,j)
 const accept=t<0||ranking[j].indexOf(a)<ranking[j].indexOf('ABC'[t]),out=accept?t:i
 if(accept)pairs[j]=i
 add(3,b+' giữ '+'ABC'[pairs[j]]+' theo ưu tiên '+ranking[j]+'.',i,j)
 if(out>=0){queue.push(out);add(4,'ABC'[out]+' trở lại cuối hàng.',out)}
 }
 add(5,'Ghép ổn định sau '+count+' lần đề xuất.');return f
},(d,p,k,{state:s})=>{
 table(d,'Kéo nút đổi ưu tiên X. Chạm một phòng để xem lần đề xuất đầu.',21,1.66)
 const y=i=>3.56-i*1.37
 for(let i of range(3)){
 const h=d.group(-4.15,y(i),-.45,{name:'Ưu tiên của '+'ABC'[i]})
 d.ball(0,0,0,.5,s.i===i?gold:ice,h);tag(d,0,0,.48,'ABC'[i]+' · '+['XYZ','XZY','YZX'][i],navy,h)
 const g=d.group(4.15,y(i),-.45,{name:'Phòng '+'XYZ'[i],click:()=>d.jump(frames.findIndex(f=>f.state.j===i))})
 d.box(0,0,0,2.42,.89,1,i===s.j?gold:blue,g);tag(d,0,.08,.55,'XYZ'[i]+' · '+s.ranking[i],navy,g)
 if(s.pairs[i]>=0)d.line([-3.2,y(s.pairs[i]),-.5],[3,y(i),-.5],.105,mint)
 }
 if(s.j!=null)d.line([-3,y(s.i),.12],[3,y(s.j),.12],.05,gold)
 rail(d,p,'x',0,2,'X · '+s.ranking[0]+' · mẫu')
})
// Precondition, add and delete lists. The robot and its parcel move between two sites.
const actions=[
 ['Nhặt','KH','C','H'],['Đi','K','N','K'],['Về','N','K','N'],['Giao','NC','G','C']
]
const facts={K:'ở kho',N:'ở nhà',H:'hàng trong kho',C:'cầm hàng',G:'đã giao'}
const has=(s,q)=>[...q].every(x=>s.includes(x))
const change=(s,add,del)=>[...'KNHCG'].filter(x=>add.includes(x)||s.includes(x)&&!del.includes(x)).join('')
const start=p=>(p.site?'N':'K')+(p.hold?'C':'H')
const delivery=()=>[choice('site','Vị trí','Kho','Nhà'),choice('hold','Kiện hàng','Trong kho','Đang cầm')]
const rules='K và N chỉ robot ở kho và ở nhà. H là hàng trong kho, C là đang cầm, G là đã giao. Nhặt đòi K,H rồi thay H bằng C. Đi và Về hoán đổi K,N. Giao đòi N,C và thay C bằng G. Mỗi hành động tốn một đơn vị.'
function actionName(i){return actions[i][0]}
function plan(p,back){
 const init=start(p),f=[],queue=[[back?'G':init,[]]],visited=new Set(queue.map(x=>x[0]))
 function add(l,m,s,path){
 const steps=back?path.slice().reverse():path
 f.push(frame(l,m,['Tập '+s,'Chi phí '+path.length,'Chờ '+queue.length],{s,back,steps,robot:back?init:s}))
 }
 add(0,back?'Muốn G. Truy ngược các điều kiện phải đúng trước đó.':'Đầu vào '+init+'. Đích là G, hàng đã giao.',queue[0][0],[])
 while(queue.length){
 const [s,path]=queue.shift()
 add(1,'Xét '+s+' gồm '+[...s].map(x=>facts[x]).join(', ')+'.',s,path)
 if(back?has(init,s):has(s,'G')){
 const steps=back?path.slice().reverse():path
 add(4,'Kế hoạch ngắn nhất là '+steps.map(actionName).join(' → ')+'.',s,path);break
 }
 for(let [i,[name,pre,pos,neg]] of actions.entries()){
 if(back?(!s.includes(pos)||s.includes(neg)):!has(s,pre))continue
 const next=back?change(s,pre,pos):change(s,pos,neg)
 if(visited.has(next)||has(next,'KN')||has(next,'CH'))continue
 visited.add(next);queue.push([next,path.concat(i)])
 add(2,(back?'Hồi quy qua ':'Áp dụng ')+name+'. '+s+' → '+next+'.',next,path.concat(i))
 }
 if(queue.length)add(3,'Còn '+queue.length+' tập trong hàng đợi. Xét đường ngắn trước.',s,path)
 }
 return f
}
function parcelScene(d,p,k,{state:s}){
 table(d,'Kéo robot sang kho hoặc nhà. Chạm kiện hàng để đổi trạng thái đầu.',22,1.42)
 for(let i of range(2)){
 const x=i?4:-4
 d.box(x,.22,0,3.1,.4,3.4,i?mint:blue)
 d.box(x,1.44,-1.58,3,2,.24,ice);d.box(x,2.53,-1.38,3.35,.26,1,i?mint:gold)
 for(let j of [-1,1])d.cyl(x+j*1.36,1.41,-1,.1,2.06,navy)
 tag(d,x,2.96,-1.25,i?'N · Nhà':'K · Kho')
 }
 d.box(0,.16,0,5,.26,1.16,navy)
 for(let i=-2;i<=2;i++)d.box(i,.31,0,.55,.04,.1,white)
 const x=s.robot.includes('K')?-4:4,g=d.group(x,1.06,.55,{name:'Đổi vị trí xuất phát',id:'robot',plane:'xy',drop:v=>d.set('site',+(v>0)),click:()=>d.set('site',1-p.site)})
 d.box(0,.33,0,1.03,.78,.75,white,g);d.box(0,.31,.39,.79,.36,.1,navy,g)
 for(let j of [-1,1]){d.ball(j*.2,.32,.47,.088,mint,g);d.ball(j*.36,-.38,0,.25,navy,g)}
 d.cyl(0,-.17,0,.53,.33,blue,g)
 const held=s.robot.includes('C'),crate=d.group(held?x+.83:s.robot.includes('G')?3:-3,held?1.45:.84,1.18,{id:'box',name:'Đổi vị trí kiện hàng',click:()=>d.set('hold',1-p.hold)})
 d.box(0,0,0,.73,.75,.72,gold,crate);d.box(0,0,0,.18,.78,.75,red,crate)
 tag(d,0,2.14,-.76,s.label||(s.back?'Cần ':'Có ')+s.s,gold)
 for(let [j,i] of s.steps.entries()){
 const x=(j-(s.steps.length-1)/2)*2.72
 d.box(x,.24,2.34,2.55,.36,.8,navy)
 tag(d,x,.46,2.34,(j+1)+' · '+actionName(i),s.active===j?gold:mint)
 }
}
lab(223,'Lập kế hoạch tiến STRIPS','progression classical planning BFS',
 'Chuyển các mệnh đề đúng thành trạng thái mới bằng danh sách thêm và xóa.',
 'Kiểm tra điều kiện hành động.|Xóa điều cũ rồi thêm điều mới.|Duyệt theo số hành động.',
 'Q = [S₀]|S = lấy đầu Q|S′ = (S ∖ Del) ∪ Add|đưa trạng thái mới vào Q|if G ⊆ S: return đường',
 'Pre(a) ⊆ S ⇒ T(S,a) = (S ∖ Del(a)) ∪ Add(a)',
 ['STRIPS biểu diễn trạng thái bằng tập sự kiện đúng. Mệnh đề vắng mặt xem như sai. Hành động có hiệu ứng xác định, các sự kiện không được thêm hay xóa giữ nguyên. Duyệt theo chiều rộng với tập đã thấy bảo đảm ít bước nhất khi mọi chi phí bằng nhau.',rules,'Nếu có m mệnh đề, tối đa 2ᵐ tập cần xét. Ràng buộc vật lý làm nhiều tập không đạt được. Thử để robot đi trước khi nhặt và kiểm tra số bước để quay lại.'],
 ['Từ KH, Nhặt xóa H và thêm C nên còn KC.','Đi xóa K và thêm N, được NC. Đã đủ hai điều kiện của Giao.','Giao thay C bằng G, đạt NG. Chi phí 1 + 1 + 1 = 3.'],
 ['Sau khi Nhặt ở kho, điều gì đúng?',['KH','KC','NG'],1,'Vị trí K không đổi. H được thay bằng C.'],delivery(),p=>plan(p,false),parcelScene)
lab(224,'Hồi quy mục tiêu','regression backward planning',
 'Từ mục tiêu giao hàng, tìm điều kiện cần thỏa ngay trước mỗi hành động.',
 'Chọn hành động tạo một đích.|Loại hành động xóa mục tiêu.|Thêm tiền điều kiện và lùi tiếp.',
 'Q = [G]|Y = lấy đầu Q|Y′ = (Y ∖ Add) ∪ Pre|đưa tập hợp lệ mới vào Q|if Y ⊆ S₀: đảo đường',
 'Add(a) ∩ Y ≠ ∅, Del(a) ∩ Y = ∅\nRegress(Y,a) = (Y ∖ Add(a)) ∪ Pre(a)',
 ['Nút tìm kiếm là tập yêu cầu có thể thỏa bởi nhiều trạng thái. Một hành động liên quan phải đạt ít nhất một yêu cầu và giữ các yêu cầu khác. Tập yêu cầu cũng phải nhất quán, ví dụ không thể vừa ở nhà vừa ở kho.',rules,'Khi tập yêu cầu là tập con của trạng thái ban đầu, đọc ngược chuỗi hành động đã chọn để thi hành. Trong hình, robot giữ nguyên vị trí đầu, hàng nhãn bên dưới là kế hoạch còn phải làm.'],
 ['G chỉ được tạo bởi Giao. Thay G bằng NC, có 2 yêu cầu.','Hồi quy NC qua Đi cho KC. Nhặt tại N không hợp lệ vì sẽ đòi cả K và N.','Hồi quy KC qua Nhặt cho KH, trùng đầu vào. Đảo 3 hành động được Nhặt → Đi → Giao.'],
 ['Cần NC ngay trước khi Giao. Hồi quy qua Đi cho tập nào?',['KC','KH','G'],0,'Đi tạo N và cần K. C vẫn phải có.'],delivery(),p=>plan(p,true),parcelScene)
lab(225,'Graphplan và loại trừ','planning graph mutex cake persistence',
 'Có thể vừa sở hữu bánh vừa từng ăn bánh sau mấy tầng hành động? Kiểm tra cặp loại trừ.',
 'Mở rộng các hành động đạt được.|Đánh dấu xung đột và duy trì.|Truy vết hai đích tương thích.',
 'S₀ = {Có}|A₀ = {Ăn, Giữ}|S₁ = {Có, Đã ăn} với mutex|A₁ = {Nướng, Giữ đã ăn,…}|S₂: kiểm tra hỗ trợ và truy vết',
 'Mutex(x,y) ⇔ mọi cặp hành động tạo x và y đều loại trừ nhau (với hai đích dương khác nhau)',
 ['Đồ thị lập kế hoạch xen kẽ tầng sự kiện và hành động. Bao gồm cả hành động duy trì sự kiện. Hai hành động xung đột nếu hiệu ứng trái nhau, phá tiền điều kiện của nhau hoặc cần các điều kiện loại trừ. Hai đích có thể xuất hiện trên cùng tầng nhưng chưa thể đồng thời đúng.',
 'Ban đầu có một bánh. Ăn xóa Có và thêm Đã ăn. Nướng cần Đã ăn và tạo Có. Hai đích là Có và Đã ăn. Hình chỉ giữ các nhánh liên quan đến chứng minh. Với nhiều đích, hết mutex từng cặp vẫn cần bước tìm tập hành động tương thích bằng quay lui.'],
 ['Tầng 0 có 1 sự kiện là Có. Ăn và Giữ có thể chạy riêng lẻ.','Tầng 1 có 2 sự kiện nhưng Ăn xóa Có, xung đột với Giữ. Có 1 cặp mutex.','Nướng cùng duy trì Đã ăn cho 2 sự kiện, 0 mutex ở tầng 2. Kế hoạch là Ăn rồi Nướng.'],
 ['Có cả hai nhãn ở tầng 1 đã đạt đích chưa?',['Đã đạt','Chưa','Tùy điểm'],1,'Mọi cách hỗ trợ hai đích ở tầng đó đều xung đột.'],
 [choice('oven','Lò nướng','Mở','Khóa'),slider('limit','Số tầng',2,1,2)],p=>{
 const f=[],add=(l,m,t,mutex,ok=false)=>f.push(frame(l,m,['Tầng '+t,'Mutex '+mutex,ok?'Đạt đích':'Chưa đạt'],{t,mutex,ok}))
 add(0,'Ban đầu chỉ có bánh, chưa ăn.',0,0)
 add(1,'Ăn xóa Có, phá điều kiện của Giữ. Hai hành động loại trừ nhau.',0,1)
 add(2,'Tầng 1 có hai sự kiện. Cạnh đỏ đánh dấu cặp không thể cùng đúng.',1,1)
 if(p.limit===2){
 add(3,p.oven?'Lò khóa. Mọi cách giữ lại Có đều xung đột với việc ăn hoặc đã ăn.':'Nướng và duy trì Đã ăn cùng dựa vào một sự kiện nên tương thích.',1,1)
 add(4,p.oven?'Cặp mutex còn nguyên. Không thể có lại bánh sau khi ăn.':'Truy vết từ hai đích, chọn Ăn rồi Nướng. Đủ sau 2 tầng.',2,p.oven,!p.oven)
 }
 return f
},(d,p,k,{state:s})=>{
 table(d,'Chạm lò để bật hoặc khóa. Kéo nút để giới hạn số tầng.',18,1.8)
 for(let j=0;j<=s.t;j++){
 const x=-4.4+4.4*j
 d.cyl(x,2.53,-.96,.65,.61,gold);d.cyl(x,2.84,-.96,.66,.14,white);d.ball(x,3.06,-.96,.19,red)
 tag(d,x,3.66,-.96,'S'+j+' · Có')
 if(!j)continue
 d.cyl(x,.51,-.96,.65,.15,ice);tag(d,x,.92,-.78,'Đã ăn',mint)
 d.line([x,.92,-.96],[x,2.45,-.96],.064,j===2&&s.ok?mint:red)
 d.line([x-4.4,2.53,-.96],[x,j===1?.52:2.53,-.96],.067,gold)
 if(j===1)d.line([x-4.4,2.53,-.96],[x,2.53,-.96],.05,blue)
 if(j===2){
 d.line([0,.52,-.96],[x,.52,-.96],.05,blue)
 if(s.ok)d.line([0,.52,-.96],[x,2.53,-.96],.067,mint)
 }
 }
 if(k)tag(d,-2.2,1.55,-.6,'Ăn',gold)
 const g=d.group(2.2,1.55,-.85,{name:'Bật hoặc khóa lò',click:()=>d.set('oven',1-p.oven,true)})
 d.box(0,0,0,1.69,1.12,.94,p.oven?red:mint,g);tag(d,0,0,.5,p.oven?'Khóa':'Nướng',navy,g)
 rail(d,p,'limit',1,2,'Tầng')
})
lab(226,'Heuristic h_max và h_add','delete relaxation relaxed planning heuristic',
 'Cùng một chiếc chìa mở hai cửa. So ước lượng chi phí khi lấy cực đại và khi cộng các mục tiêu.',
 'Bỏ hiệu ứng xóa.|Tính chi phí tới mỗi cửa.|So với kế hoạch dùng chung chìa.',
 'h(chìa) = k|h(A) = k + a|h(B) = k + b|h_max = max(h(A), h(B))|h_add = h(A) + h(B)',
 'h(p) = minₐ [c(a) + g(Pre(a))] với a tạo p\ng = max cho h_max, g = Σ cho h_add, g(∅) = 0',
 ['Bài toán nới lỏng bỏ hiệu ứng xóa nên sự kiện đã đạt vẫn đúng. Sự kiện ban đầu có chi phí 0. Xét chi phí hành động không âm và kế hoạch tuần tự, h_max là cận dưới vì phải đạt cả đích đắt nhất. h_add có thể đếm nhiều lần cùng tiền điều kiện.',
 'Để mở cả hai cửa, lấy chìa một lần rồi lần lượt mở A và B. Chi phí tối ưu ở đây tính được trực tiếp. Hai thanh ước lượng ở bên phải minh họa vì sao h_add không bảo đảm nghiệm tối ưu cho A*.'],
 ['Lấy chìa tốn 2. Mở A tốn 1, mở B tốn 3. Chi phí riêng là 3 và 5.','h_max = max(3,5) = 5. h_add = 3 + 5 = 8.','Chi phí thật là 2 + 1 + 3 = 6. Phép cộng đếm thừa đúng 2.'],
 ['Khi k = 0, h_add cho ví dụ này thế nào?',['Bằng chi phí thật','Luôn lớn hơn','Bằng 0'],0,'Không còn chi phí lấy chìa bị đếm lặp.'],
 [slider('key','Lấy chìa',2,0,5),slider('b','Mở B',3,1,5)],({key,b})=>{
 const costs=[key,key+1,key+b,max(key+1,key+b),key+1+key+b,key+1+b]
 return ['Lấy chìa tốn '+key+'.','Cửa A tốn thêm 1, tổng '+costs[1]+'.','Cửa B tốn thêm '+b+', tổng '+costs[2]+'.','h_max giữ cửa đắt nhất với '+costs[3]+'.','h_add = '+costs[4]+'. Kế hoạch thật tốn '+costs[5]+', dùng lại chìa giúp tiết kiệm '+key+'.'].map((m,i)=>frame(i,m,i===4?['Max '+costs[3],'Cộng '+costs[4],'Thật '+costs[5]]:['Chìa '+key,'A '+fmt(i?costs[1]:null),'B '+fmt(i>1?costs[2]:null)],{costs}))
},(d,p,k,{state:s})=>{
 table(d,'Kéo nút đổi phí lấy chìa. Chạm cột để xem phép tính.',18,1.72)
 s.costs.forEach((v,i)=>{
 const h=i>k&&k<4?.08:.1+v*.217,g=d.group(-4.64+i*1.85,0,-.69,{name:'Xem bước tính',click:()=>d.jump(min(4,i))})
 d.box(0,h/2,0,1.3,h,1.2,[gold,blue,blue,purple,red,mint][i],g)
 tag(d,0,h+.41,0,h<.1?'?':v,white,g);tag(d,0,.24,1.08,['Chìa','A','B','Max','Cộng','Thật'][i],navy,g,.45)
 })
 rail(d,p,'key',0,5,'Chìa')
})
lab(227,'Lập kế hoạch phân cấp HTN','hierarchical task networks decomposition',
 'Tách nhiệm vụ giao hàng thành việc con. Phương pháp nào áp dụng được phụ thuộc vị trí robot.',
 'Phân rã nhiệm vụ cấp cao.|Chọn phương pháp theo trạng thái.|Thi hành lần lượt các tác vụ cơ sở.',
 'việc = [Giao hàng]|thay bằng [Chuẩn bị, Giao]|phân rã Chuẩn bị theo S|kiểm tra Pre và thực hiện|return hành động cơ sở',
 'T → (t₁,…,tₖ) khi S ⊨ điều kiện phương pháp\nSᵢ₊₁ = (Sᵢ ∖ Delᵢ) ∪ Addᵢ',
 ['HTN dùng phương pháp do chuyên gia cung cấp để phân rã nhiệm vụ trừu tượng. Lá là hành động có thể thi hành. Ví dụ dùng thứ tự toàn phần. Nếu phương pháp thất bại, bộ lập kế hoạch tổng quát có thể phải quay lui để chọn phương pháp khác.',rules,
 'Chuẩn bị đòi robot cầm hàng tại nhà. Nếu đã cầm, chỉ đi khi đang ở kho. Nếu chưa cầm, về kho khi cần rồi nhặt và đi. Tri thức miền giúp giảm tìm kiếm nhưng có thể bỏ sót phương án hợp lệ ngoài thư viện phương pháp.'],
 ['Tách Giao hàng thành 2 việc là Chuẩn bị và Giao.','Từ KH, Chuẩn bị tách thành Nhặt và Đi. Chuỗi có 3 lá.','Áp dụng Nhặt, Đi, Giao lần lượt cho KC, NC, NG. Nếu ban đầu ở nhà và đã cầm, chỉ cần 1 lá.'],
 ['Robot ở nhà và đã cầm hàng. Còn mấy hành động?',['0','1','3'],1,'Chuẩn bị không cần hành động, nhưng vẫn phải Giao.'],
 delivery(),p=>{
 const f=[],steps=p.hold?(p.site?[3]:[1,3]):(p.site?[2,0,1,3]:[0,1,3])
 let robot=start(p)
 const add=(l,label,m,n,active)=>f.push(frame(l,m,['Tập '+robot,'Số lá '+n,'Đã làm '+(active==null?0:active+1)],{robot,label,steps:steps.slice(0,n),active}))
 add(0,'Giao hàng','Bắt đầu với một nhiệm vụ trừu tượng.',0)
 add(1,'Chuẩn bị → Giao','Tách thành Chuẩn bị rồi Giao.',0)
 add(2,'Phân rã','Trạng thái '+robot+' cho chuỗi '+steps.map(actionName).join(' → ')+'.',steps.length)
 steps.forEach((i,j)=>{
 const [name,pre,pos,neg]=actions[i]
 if(!has(robot,pre))throw Error('HTN '+name)
 robot=change(robot,pos,neg)
 add(3,robot,name+' cần '+pre+'. Sau khi thực hiện có '+robot+'.',steps.length,j)
 })
 add(4,'Đã giao','Hoàn tất với '+steps.length+' hành động.',steps.length,steps.length-1);return f
},parcelScene)
lab(228,'Lặp giá trị trên hành lang','finite horizon value iteration dynamic programming MDP',
 'Robot có thể dừng lấy 2 điểm hoặc thử đi về đích 8 điểm. Thời gian còn lại làm thay đổi chính sách.',
 'Khởi tạo giá trị chân trời 0.|Dùng đồng thời bảng lượt trước.|Chọn dừng hoặc đi ở từng ô.',
 'V₀ = [0,0,0]|for t in 1..H:|  Qᵢ = −1 + pGᵢ + (1−p)Vᵢ|  V′ᵢ = max(2, Qᵢ)|  V = V′',
 'Gᵢ = Vₜ₋₁(i+1) nếu i < 3, G₃ = 8\nVₜ(i) = max{2, −1 + pGᵢ + (1−p)Vₜ₋₁(i)}',
 ['Với t quyết định còn lại, tác tử dừng nhận 2 ngay hoặc trả 1 để thử tiến một ô. Thất bại giữ nguyên vị trí. Thành công từ ô 3 thưởng 8 và kết thúc. Nếu hết thời gian giữa đường thì không được thêm điểm. Chân trời hữu hạn cho phép dùng γ = 1.',
 'Mọi ô dùng chung bảng lượt trước để tránh nhìn trước nhiều bước. Lưu cả hành động tối ưu theo t vì chính sách có thể thay đổi theo thời gian. Khi bằng nhau ta dừng. Với H lượt và ba trạng thái, mỗi lượt tính ba kỳ vọng.'],
 ['Đặt p = 0,75. V₀ = (0,0,0). Từ ô 3 đi nhận −1 + 0,75×8 = 5.','V₁ = (2,2,5). Từ ô 2 với hai lượt, đi có giá trị −1 + 0,75×5 + 0,25×2 = 3,25.','V₂ theo thứ tự ba ô là [2 • 3,25 • 6,25]. Với 3 lượt, ở ô 1 đi được −1 + 0,75×3,25 + 0,25×2 = 1,9375 nên dừng.'],
 ['Còn một lượt tại ô 2. Nên làm gì?',['Dừng','Đi','Như nhau'],0,'Đi chưa thể chạm đích ngay và phải trả 1. Dừng được 2.'],
 [slider('prob','p (%)',75,0,100,5),slider('n','Lượt',5,1,8)],p=>{
 const q=p.prob/100,f=[]
 let V=[0,0,0],Q=[],t=0
 function add(l,msg,i){f.push(frame(l,msg,['t '+t,...V.map((v,j)=>'V'+(j+1)+' '+fmt(v))],{i,t,V:V.slice(),Q:Q.slice()}))}
 add(0,'Chưa có lượt nào, ba ô đều có giá trị 0.')
 for(t=1;t<=p.n;t++){
 Q=[];add(1,'Tính bảng cho '+t+' lượt từ cùng bảng cũ.')
 for(let i=0;i<3;i++){
 const b=V[i+1]??8
 Q[i]=-1+q*b+(1-q)*V[i]
 add(2,'Ô '+(i+1)+'. Đi được −1 + '+fmt(q)+' × '+fmt(b)+' + '+fmt(1-q)+' × '+fmt(V[i])+' = '+fmt(Q[i])+'.',i)
 }
 V=Q.map(x=>max(2,x));add(3,'Giữ điểm tốt hơn giữa đi và dừng tại từng ô.')
 add(4,'Với '+t+' lượt, từ ô 1 nên '+(Q[0]>2?'đi':'dừng')+'.')
 }
 return f
},(d,p,k,{state:s})=>{
 table(d,'Kéo p để đổi độ trượt. Chạm một ô để xem kỳ vọng của ô đó.',20,1.48)
 for(let i of range(4)){
 const v=s.V[i]??8,h=.26+.378*v,x=i*2.85-4.28
 const g=d.group(x,0,-.68,i===3?{}:{name:'Kỳ vọng ô '+(i+1),click:()=>d.jump(max(s.t-1,0)*6+2+i)})
 d.box(0,h/2,0,2.3,h,1.9,i===3?gold:s.i===i?purple:s.Q[i]>2?mint:blue,g)
 tag(d,0,h+.45,0,fmt(v),white,g);tag(d,0,.22,1.48,i===3?'Đích':(i+1)+' · '+(s.Q[i]==null?'?':s.Q[i]>2?'Đi':'Dừng'),navy,g)
 }
 rail(d,p,'prob',0,100,'p %')
})
lab(229,'Định vị bằng bộ lọc lưới','histogram Markov localization Bayes filter',
 'Ước lượng vị trí trên hành lang vòng tròn khi bánh xe trượt và cảm biến màu có nhiễu.',
 'Dịch phân phối trước sang phải.|Nhân độ hợp lý của cảm biến.|Chuẩn hóa xác suất về tổng 1.',
 'b = [0.4,0.3,0.2,0.1]|mᵢ = p bᵢ₋₁ + (1−p)bᵢ|wᵢ = P(z ∣ i) mᵢ|b′ = w / sum(w)',
 'bel′(i) = η P(z ∣ i) Σⱼ P(i ∣ j,u)bel(j)\nη = 1 / Σᵢ wᵢ',
 ['Lọc Bayes rời rạc giữ xác suất trên tất cả ô, thích hợp khi nhiều vị trí có quan sát giống nhau. Sau lệnh tiến, robot sang ô kế với xác suất p hoặc đứng yên. Đi tiếp từ D quay về A. A và C màu vàng, B và D xanh.',
 'Cảm biến báo đúng màu với xác suất 0,8. Giả sử quan sát độc lập quá khứ khi đã biết vị trí. Các cột thể hiện khối lượng xác suất, ở bước nhân là trọng số chưa chuẩn hóa. So với lọc hạt, lưới mịn nhiều chiều đòi hỏi bộ nhớ lớn.'],
 ['Với p = 0,8, xác suất mới của A là 0,8×0,1 + 0,2×0,4 = 0,16. Các ô tiếp theo là 0,38 rồi 0,28 rồi 0,18.','Báo vàng cho trọng số 0,128, 0,076, 0,224 và 0,036. Tổng bằng 0,464.','C lớn nhất với 0,224/0,464 ≈ 0,483. A vẫn có khoảng 0,276.'],
 ['Vì sao A vẫn có thể đúng khi C có xác suất cao nhất?',['A cũng vàng','D không tồn tại','A chắc chắn đúng'],0,'Hai ô cùng màu cho cùng độ hợp lý quan sát.'],
 [slider('p','Tiến (%)',80,0,100,5),choice('z','Đọc màu','Vàng','Xanh')],p=>{
 const q=p.p/100,b=[.4,.3,.2,.1],m=b.map((x,i)=>(1-q)*x+q*b[(i+3)%4])
 const w=m.map((x,i)=>x*(i%2===p.z?.8:.2)),z=w.reduce((a,b)=>a+b),a=w.map(x=>x/z)
 return [b,m,w,a].map((v,i)=>frame(i,['Phân phối đầu trên bốn ô. Từ D đi tới A.','Dồn '+p.p+'% mỗi cột sang ô kế, giữ '+(100-p.p)+'% tại chỗ.','Nhân 0,8 nếu cùng màu, 0,2 nếu khác. Tổng trọng số là '+fmt(z)+'.','Chia cho '+fmt(z)+'. Ô có xác suất cao nhất là '+'ABCD'[a.indexOf(max(...a))]+'.'][i],v.map((x,j)=>'ABCD'[j]+' '+fmt(x)),{v,z}))
},(d,p,k,{state:s})=>{
 table(d,'Chạm cột để đổi màu quan sát. Kéo nút chỉnh xác suất tiến.',25,1.52)
 s.v.forEach((v,i)=>{
 const x=-4.35+2.9*i,h=.14+4.6*v
 const g=d.group(x,0,-.84,{name:'Chọn màu của ô '+'ABCD'[i],click:()=>d.set('z',i%2,true)})
 d.cyl(0,h/2,0,.85,h,i%2?blue:gold,g);d.cyl(0,h,0,.86,.095,p.z===i%2?mint:white,g)
 tag(d,0,h+.43,0,fmt(v),navy,g)
 tag(d,0,.1,1.37,'ABCD'[i]+' → '+'BCDA'[i],white,g)
 })
 rail(d,p,'p',0,100,'Tiến %')
})
const samples=[[3,0],[2,2],[4,2],[6,2],[8,0],[6,-2],[4,-2],[2,-2],[8,0],[7,1],[8,0],[8,0]]
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
function blocked(a,b,h){
 const t=max(0,min(1,((4-a[0])*(b[0]-a[0])+(h-a[1])*(b[1]-a[1]))/(dist(a,b)**2||1)))
 return dist([4,h],a.map((v,i)=>v+t*(b[i]-v)))<=1.12
}
lab(230,'Cây khám phá nhanh RRT','rapidly exploring random tree motion planning',
 'Trồng cây đường đi liên tục quanh cột chắn. Thử kéo vật cản để kiểm tra lại cả đoạn nối.',
 'Tìm đỉnh gần mẫu nhất.|Tiến tối đa ε về phía mẫu.|Chỉ giữ cạnh không va chạm.',
 'T = {(0,0)}|q = nearest(T, mẫu)|q′ = steer(q, mẫu, ε)|if free(q,q′): T.add(q′)|if q′ = đích: truy cha',
 'q′ = q + min(1, ε/‖x−q‖)(x−q)\nd(tâm, đoạn qq′) > r ⇒ chấp nhận',
 ['RRT mở rộng về mẫu trong không gian cấu hình. Vùng thưa có thể được khám phá sớm vì vùng Voronoi của các nút biên lớn. Bài dùng robot điểm, đĩa cấm bán kính 1,12 và 12 mẫu đặt sẵn, bao gồm các lần thử nối tới đích (8,0).',
 'Phải kiểm tra mọi điểm trên đoạn bằng cách chiếu tâm lên đường thẳng rồi chặn hệ số chiếu trong [0,1]. Chỉ kiểm tra hai đầu sẽ bỏ sót cạnh xuyên vật cản. Khi trùng đỉnh cũ, bỏ mẫu. Hết mẫu chưa chứng tỏ vô nghiệm. RRT cơ bản không bảo đảm đường ngắn nhất.'],
 ['Với ε = 2 và mẫu (3,0), từ (0,0) tiến đến (2,0). Khoảng cách tới tâm (4,0) là 2 > 1,12.','Mẫu (2,2) gần (2,0) nhất. Thêm (2,2) rồi đến (4,2), tổng độ dài 6.','Nối đến (6,2). Mẫu (8,0) cách √8 nên chỉ tiến 2, tới x ≈ 7,414 và z ≈ 0,586.'],
 ['Tại sao phải kiểm tra cả đoạn?',['Để tăng ε','Để tránh xuyên cột','Để giảm bán kính'],1,'Hai đầu có thể an toàn trong khi giữa đoạn cắt đĩa cấm.'],
 [slider('h','Tâm cột',0,-1.5,1.5,.5),slider('step','Bước ε',2,1,3,.5)],p=>{
 const pts=[[0,0]],parents=[-1],f=[]
 let path=[],length=0
 const add=(l,m,x,i,v,bad)=>f.push(frame(l,m,['Đỉnh '+pts.length,'ε '+fmt(p.step),'Đường '+(path.length?fmt(length):'—')],{pts:pts.slice(),parents:parents.slice(),path:path.slice(),length,x,i,v,bad}))
 add(0,'Bắt đầu ở (0,0). Đích vàng nằm tại (8,0).')
 for(const x of samples){
 const ds=pts.map(a=>dist(a,x)),i=ds.indexOf(min(...ds)),q=pts[i]
 add(1,'Mẫu ('+x.join(' • ')+') gần đỉnh '+i+' nhất, khoảng cách '+fmt(ds[i])+'.',x,i)
 if(ds[i]<1e-8)continue
 const v=q.map((a,j)=>a+(x[j]-a)*min(1,p.step/ds[i])),bad=blocked(q,v,p.h)
 add(2,'Đề xuất ('+v.map(fmt).join(' • ')+'). Kiểm tra toàn đoạn.',x,i,v,bad)
 if(!bad){pts.push(v);parents.push(i)}
 add(3,bad?'Đoạn cắt đĩa cấm, bỏ mẫu.':'Thêm đỉnh '+(pts.length-1)+' với cha '+i+'.',x,i,v,bad)
 if(!bad&&dist(v,[8,0])<1e-7){
 for(let j=pts.length-1;j>0;j=parents[j]){path.push(j);length+=dist(pts[j],pts[parents[j]])}
 break
 }
 }
 add(4,path.length?'Tới đích. Lần ngược '+path.length+' cạnh, dài '+fmt(length)+'.':'Hết mẫu. Thử tăng ε hoặc dời cột.');return f
},(d,p,k,{state:s})=>{
 table(d,'Kéo cột đỏ theo chiều sâu. Chạm đích để xem kết quả.',48,.6)
 const pt=([x,z])=>[(x-4)*1.18,.35,z*1.18]
 const g=d.group(0,.8,p.h*1.18,{id:'obstacle',name:'Dời cột chắn',drop:(_,y,z)=>d.set('h',z/1.18,true),click:()=>d.set('h',p.h>=1.5?-1.5:p.h+.5,true)})
 d.cyl(0,0,0,1.12*1.18,1.6,red,g);tag(d,0,.87,0,'z '+fmt(p.h),navy,g)
 for(let [i,q] of s.pts.entries()){
 if(i)d.line(pt(q),pt(s.pts[s.parents[i]]),.075,s.path.includes(i)?gold:mint)
 d.ball(...pt(q),.19,i===s.i?gold:white)
 }
 if(s.v)d.line(pt(s.pts[s.i]),pt(s.v),.084,s.bad?red:mint)
 if(s.x){d.cyl(pt(s.x)[0],.44,pt(s.x)[2],.28,.12,purple);tag(d,pt(s.x)[0],.9,pt(s.x)[2],'Mẫu')}
 tag(d,-4.72,.98,0,'S',ice)
 const end=d.group(4.72,.2,0,{name:'Xem đường',click:()=>d.jump(frames.length-1)})
 d.cyl(0,0,0,.45,.26,gold,end);tag(d,0,.35,0,'G',gold,end)
})
lab(231,'Đặt chỗ theo thời gian','multi agent path finding MAPF cooperative space time BFS prioritized planning',
 'Hai robot đổi đầu hành lang qua ô tránh. Tìm lịch không trùng vị trí và không đổi chỗ trên một cạnh.',
 'Lập lịch cho robot ưu tiên.|Ghi chỗ và cạnh theo thời gian.|BFS cho robot còn lại, cho phép chờ.',
 'A = đường ưu tiên|Q = [(B₀,0)]|for v in kề(u) ∪ {u}:|  bỏ trùng ô và ngược cạnh|  thêm (v,t+1) vào Q|return lịch đầu tới đích',
 'bₜ₊₁ ≠ aₜ₊₁     (bₜ,bₜ₊₁) ≠ (aₜ₊₁,aₜ)',
 ['Sáu ô hành lang đánh số 0 đến 5. Robot A đi từ 0 sang 5, B đi ngược. Ô P nằm bên cạnh ô 2 hoặc 3. Robot ưu tiên đi thẳng và giữ đích mãi. Robot kia tìm trong không gian (ô, thời gian), mỗi giây đi một cạnh hoặc chờ.',
 'Khi cùng muốn qua một cửa, kiểm tra cả đỉnh lẫn cạnh. Hai robot không thể hoán đổi qua một cạnh trong cùng nhịp. Tìm đến t = 10 là giới hạn thí nghiệm. Ưu tiên cố định có thể bỏ sót lịch hợp lệ cần robot đầu nhường bước.'],
 ['A đi trước, P nối ô 3. Sau 2 nhịp A ở 2 và B ở 3.','Nhịp 3, B chờ sẽ đụng A, đi đến 2 sẽ đổi chỗ. B vào P rồi quay lại 3 ở nhịp 4.','B qua 2,1,0 ở nhịp 5,6,7. A tới đích ở nhịp 5. Tổng thời gian di chuyển là 12 nhịp, lịch dài 7 nhịp.'],
 ['A đi 2 → 3, B đi 3 → 2. Có hợp lệ?',['Có','Không','Tùy màu'],1,'Đây là xung đột cạnh dù hai đích khác nhau.'],
 [choice('lead','Đi trước','A','B'),slider('bay','Ô tránh',3,2,3)],p=>{
 const a=t=>p.lead?max(0,5-t):min(t,5),queue=[[a(5)]],seen=new Set(),f=[]
 let path=null
 const add=(l,m,t,b)=>f.push(frame(l,m,['t '+t,'Ưu tiên '+(p.lead?'B':'A'),'Đã tìm '+seen.size],{t,a:a(t),b,path}))
 add(0,'Robot '+(p.lead?'B':'A')+' đặt trước đường thẳng, đến đích sau 5 nhịp.',0,a(5))
 add(1,'Xét các cặp vị trí và thời gian cho robot còn lại.',0,a(5))
 while(queue.length){
 const route=queue.shift(),t=route.length,u=route.at(-1)
 if(u===a(0)){path=route;break}
 if(t>10)continue
 const next=u===6?[p.bay]:[u-1,u+1].filter(v=>v>=0&&v<=5)
 if(u===p.bay)next.push(6)
 for(let v of next.concat(u)){
 if(v===a(t)||u===a(t)&&v===a(t-1)||seen.has(v+','+t))continue
 seen.add(v+','+t);queue.push(route.concat(v))
 }
 }
 if(!path){add(3,'Không tìm thấy lịch trong 10 nhịp. Dời ô tránh hoặc đổi ưu tiên.',0,a(5));return f}
 path.forEach((b,t)=>add(t===path.length-1?5:b===6?3:t?4:2,t===path.length-1?'Hoàn tất sau '+t+' nhịp.':b===6?'Vào P để tránh cả xung đột ô và xung đột cạnh.':'Nhịp '+t+'. Robot ưu tiên ở '+a(t)+', robot còn lại ở '+b+'.',t,b))
 return f
},(d,p,k,{state:s})=>{
 table(d,'Kéo bệ P ngang để đổi ô tránh. Chạm robot để đổi ưu tiên.',34,.9)
 const x=i=>(i-2.5)*1.8
 for(let i of range(6)){
 d.box(x(i),.19,.86,1.73,.36,1.75,blue);tag(d,x(i),.12,2.24,i)
 }
 const b=d.group(x(p.bay),.2,-1.36,{id:'bay',name:'Dời ô tránh',drop:u=>d.set('bay',u/1.8+2.5,true),click:()=>d.set('bay',5-p.bay,true)})
 d.box(0,0,0,1.73,.37,2.4,gold,b);tag(d,0,.35,-.85,'P',white,b)
 for(let [i,v] of (p.lead?[s.b,s.a]:[s.a,s.b]).entries()){
 const g=d.group(x(v===6?p.bay:v),.91,v===6?-1.06:.86,{id:'bot'+i,name:'Ưu tiên '+side[i],click:()=>d.set('lead',i)})
 d.cyl(0,-.22,0,.61,.52,navy,g);d.box(0,.26,0,1.1,.8,.9,i?mint:red,g)
 tag(d,0,.44,.47,side[i]+(i===p.lead?' ★':''),navy,g)
 }
})
})()
