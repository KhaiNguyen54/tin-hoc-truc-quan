// Mô hình ẩn, lọc tín hiệu và học tuần tự. Mỗi khung hình chứa một bản chụp số liệu riêng.
;(()=>{
const seqFamily='Mô hình chuỗi và trạng thái ẩn',rlFamily='Học tăng cường'
const slider=(name,label,min,max,value,step=1)=>({name,label,min,max,value,step,slider:true})
const choice=(name,label,...options)=>({name,label,options,value:0})
const snap=(line,msg,state,...stats)=>({line,msg,state,stats})
const sum=a=>a.reduce((s,x)=>s+x,0)
const fmt=(v,n=3)=>v.toFixed(n).replace(/\.?0+$/,'').replace('.',',').replace(/^\-0$/,'0')
const clamp=(v,a,b)=>Math.min(Math.max(v,a),b)
const copy=table=>table.map(row=>[...row])
const ink='#153443',black='#102c38',slate='#65899b',ice='#93cad7',blue='#267fb9',mint='#69d7ab',green='#137761',red='#cd5439',gold='#ffc34d',amber='#e88735',white='#fff7df',violet='#9064bd'
const tag=(d,x,y,z,value,h=.47,c=ink,g)=>d.tag(x,y,z,String(value),h,white,c,g)
function plinth(d,x,z,w,dep,c=ink){
 d.box(x,.10,z,w,.19,dep,black)
 d.box(x,.23,z,w-.06,.12,dep-.06,c)
}
function dial(d,x,z,width,label,key,min,max,v,c=gold,keep=true){
 const left=x-width/2,px=left+(v-min)*width/(max-min)
 d.box(x,.12,z,width+.60,.20,.63,ink)
 d.box(x,.22,z,width,.042,.12,ice)
 for(let i=0;i<=10;i++)d.box(left+width*i/10,.24,z-.145,.034,.034,.092,white)
 const knob=d.group(px,.30,z,{name:label,drop:nx=>d.set(key,min+(nx-left)*(max-min)/width,keep),click:()=>d.set(key,v<max?v+1:min,keep)})
 d.cyl(0,.02,0,.26,.16,amber,knob)
 d.cyl(0,.14,0,.33,.14,c,knob)
 d.box(0,.23,0,.066,.044,.41,ink,knob)
 tag(d,x,.21,z+.72,label,.445)
}
function link(d,a,b,c,width=.065){
 d.line(a,b,width,c)
 const v=a.map((x,i)=>b[i]-x),at=t=>a.map((x,i)=>x+t*v[i])
 const u=at(.62),n=Math.hypot(v[0],v[2])||1
 for(const sign of [1,-1]){
 const w=at(.54)
 d.line(u,[w[0]+sign*.13*v[2]/n,w[1],w[2]-sign*.13*v[0]/n],width*.82,c)
 }
}
// Hai trạng thái ẩn. M = mưa, N = nắng, ký hiệu 1 nếu người quan sát thấy ô.
const states=[0,1],label=['M','N'],binary=q=>[q,1-q]
const hmmParams=()=>[slider('stay','M→M (%)',10,95,70,5),slider('show','Ô | M (%)',25,95,80,5),{name:'obs',value:5,hidden:true}]
const hmmData='Hai trạng thái ẩn M (mưa) và N (nắng) có xác suất ban đầu π = (0,6, 0,4). Xác suất ngày mai mưa khi hôm nay mưa hoặc nắng lần lượt là 0,7 và 0,25. Mỗi hàng của ma trận chuyển A có tổng bằng 1. Xác suất thấy người mang ô khi trời mưa là 0,8, khi nắng là 0,2. Ba quan sát mặc định là có ô, không ô, có ô.\n'
const observation=(emit,j,t,bits)=>bits[t]?emit[j]:1-emit[j]
function hmm(p){
 const prior=[.6,.4],T=[binary(p.stay/100),binary(.25)],emit=[p.show/100,.2]
 const bits=[0,1,2].map(i=>(p.obs>>i)&1)
 return {prior,T,emit,bits}
}
function dynamic(model,bestOnly){
 const {prior,T,emit,bits}=model
 const scores=[prior.map((q,i)=>q*observation(emit,i,0,bits))],prev=[[-1,-1]]
 for(let t=1;t<bits.length;t++){
 const back=[],row=[]
 for(const j of states){
 const x=states.map(i=>scores[t-1][i]*T[i][j])
 back[j]=x[0]>=x[1]?0:1
 row[j]=(bestOnly?x[back[j]]:sum(x))*observation(emit,j,t,bits)
 }
 scores.push(row);prev.push(back)
 }
 return {scores,prev}
}
function traceHMM(p,decode){
 const model=hmm(p),{prior,T,emit,bits}=model,{scores,prev}=dynamic(model,decode)
 const result=[],visible=bits.map(()=>[null,null]),active=[]
 function add(line,msg,t,j,trail=[]){
 const [m,n]=visible[t]
 result.push(snap(line,msg,{bits,t,j,decode,table:copy(visible),prev,trail:[...trail]},'Ngày '+(t+1),'M '+(m==null?'—':fmt(m,5)),'N '+(n==null?'—':fmt(n,5))))
 }
 add(0,'Ba đĩa phía trước là quan sát. Kéo đĩa lên để có ô, xuống để bỏ ô. Hai hàng biểu diễn mưa và nắng.',0,-1)
 for(let t=0;t<3;t++)for(const j of states){
 const e=observation(emit,j,t,bits)
 if(!t){
 visible[0][j]=scores[0][j]
 add(0,`Ngày 1, ${label[j]}. ${fmt(prior[j])} × ${fmt(e)} = ${fmt(scores[0][j],5)}.`,0,j)
 }else{
 const factors=states.map(i=>fmt(scores[t-1][i],5)+' × '+fmt(T[i][j]))
 const x=scores[t-1].map((v,i)=>v*T[i][j]),v=decode?Math.max(...x):sum(x)
 const term=decode?'max('+factors.join(' hoặc ')+')':factors.join(' + ')
 add(1,`Đến ${label[j]} ngày ${t+1}. ${term} ≈ ${fmt(v,6)}.`,t,j)
 visible[t][j]=scores[t][j]
 add(2,`Nhân xác suất quan sát. ${fmt(v,6)} × ${fmt(e)} ≈ ${fmt(scores[t][j],6)}.`+(decode?' Lưu nút cha '+label[prev[t][j]]+'.':''),t,j)
 }
 }
 const [a,b]=scores[2]
 if(!decode){
 add(3,`Xác suất chuỗi quan sát là ${fmt(a,6)} + ${fmt(b,6)} ≈ ${fmt(a+b,6)}.`,2,-1)
 add(4,`Khi biết cả ba quan sát, xác suất ngày 3 mưa là ${fmt(a,6)} / ${fmt(a+b,6)} ≈ ${fmt(a/(a+b)*100,2)}%.`,2,0)
 result.at(-1).stats=['P(chuỗi) '+fmt(a+b,6),'P(mưa) '+fmt(a/(a+b)*100,2)+'%']
 }else{
 let j=a>=b?0:1
 active[2]=j
 add(3,`Kết thúc ở ${label[j]} vì điểm lớn nhất là ${fmt(Math.max(a,b),6)}. Nếu bằng nhau, ưu tiên M.`,2,j,active)
 for(let t=1;t>=0;t--){
 j=prev[t+1][j];active[t]=j
 const path=active.slice(t).map(v=>label[v]).join(' → ')
 add(4,`Lần theo nút cha về ngày ${t+1}. ${path}.`+(t===0?' Xác suất đồng thời ≈ '+fmt(Math.max(a,b),6)+'.':''),t,j,active)
 }
 result.at(-1).stats=['Đường đi '+active.map(v=>label[v]).join(' → '),'P '+fmt(Math.max(a,b),6)]
 }
 return result
}
lessons[117]={
 family:seqFamily,title:'Thuật toán Forward cho HMM',alias:'Hidden Markov model forward algorithm mô hình Markov ẩn likelihood lọc xác suất',
 intro:'Bạn chỉ thấy người đi đường mang ô hay không. Dưới một mô hình thời tiết đã biết, chuỗi quan sát đó có xác suất bao nhiêu?',
 steps:['Gọi αₜ(j) là xác suất thấy dữ liệu đến ngày t và kết thúc ở trạng thái j.','Cộng đóng góp từ mọi trạng thái trước rồi nhân xác suất quan sát.','Cộng hàng cuối để tìm xác suất chuỗi. Chuẩn hóa để suy ra thời tiết.'],
 code:['α₁(j) = πⱼ bⱼ(o₁)','uⱼ = Σᵢ αₜ₋₁(i) Aᵢⱼ','αₜ(j) = uⱼ bⱼ(oₜ)','L = Σⱼ αₜ(j)','P(Mₜ | o₁…oₜ) = αₜ(M) / L'],
 detail:hmmData+'Trong mô hình Markov ẩn (HMM), khi đã biết trạng thái hôm nay, trạng thái ngày mai độc lập với các ngày trước. Quan sát tại ngày t chỉ phụ thuộc trạng thái của chính ngày đó. Gọi bⱼ(o) là xác suất trạng thái j phát ra o. Đại lượng αₜ(j) = P(o₁,…,oₜ, Sₜ = j) là xác suất đồng thời, chưa chuẩn hóa.\nNgày 1 thấy ô nên α₁ = (0,6 × 0,8, 0,4 × 0,2) = (0,48, 0,08). Tổng 0,56 là xác suất thấy ô ngày đầu. Xác suất trời mưa khi đã thấy ô là 0,48/0,56 ≈ 85,71%.\nNgày 2 không có ô. Phần của M là (0,48 × 0,7 + 0,08 × 0,25) × 0,2 = 0,0712. Phần của N là (0,48 × 0,3 + 0,08 × 0,75) × 0,8 = 0,1632.\nNgày 3 lại thấy ô. Tính tương tự được α₃ = (0,072512, 0,028752). Xác suất của cả chuỗi bằng 0,101264. Chia 0,072512 cho tổng này cho xác suất mưa ngày 3 xấp xỉ 71,61%.\nVới T bước và K trạng thái, quy hoạch động tốn O(TK²) thời gian và O(K) bộ nhớ nếu chỉ cần hàng mới nhất. Chuỗi dài dễ tràn dưới. Có thể chuẩn hóa mỗi hàng và cộng log các hệ số chuẩn hóa để khôi phục log xác suất.\nTự kiểm tra bằng cách bỏ ô ngày cuối. Khi đó hai xác suất chuỗi khác nhau ở quan sát cuối phải cộng lại thành 0,2344, chính là xác suất hai ngày đầu.',
 quiz:['Ngày 1 thấy ô. α₁(M) với π(M) = 0,6 và P(ô | M) = 0,8 là bao nhiêu?',['0,48','0,56','0,80'],0,'Đây là xác suất đồng thời. Nhân 0,6 với 0,8 được 0,48. Tổng 0,56 gồm cả trường hợp nắng.'],
 params:hmmParams(),sim:p=>traceHMM(p,false)
}
lessons[118]={
 family:seqFamily,title:'Giải mã Viterbi',alias:'Viterbi decoding HMM max product MAP Markov ẩn truy vết',
 intro:'Chuỗi thời tiết nào giải thích tốt nhất ba lần quan sát? Viterbi lưu đường có xác suất cao nhất đến mỗi trạng thái.',
 steps:['Khởi tạo từ xác suất ban đầu và quan sát đầu tiên.','Giữ giá trị lớn nhất thay cho phép cộng của Forward. Ghi lại nút cha.','Chọn nút cuối có điểm cao nhất rồi truy ngược toàn bộ đường đi.'],
 code:['δ₁(j) = πⱼ bⱼ(o₁)','uⱼ = maxᵢ δₜ₋₁(i) Aᵢⱼ','δₜ(j) = uⱼ bⱼ(oₜ), lưu argmax','s cuối = argmaxⱼ δₜ(j)','sₜ₋₁ = cha[t, sₜ]'],
 detail:hmmData+'Giải mã tìm chuỗi trạng thái s* cực đại hóa P(s | o). Vì P(o) cố định và dương, ta có thể tối đa hóa P(s,o). Nếu hai tiền tố cùng kết thúc tại một trạng thái, phần tương lai nhân cùng hệ số nên chỉ cần giữ tiền tố tốt hơn. Mỗi nút nhớ chỉ số tiền nhiệm thắng cuộc.\nNgày 1, δ₁ = (0,48, 0,08). Ngày 2, đến M cho max(0,48 × 0,7, 0,08 × 0,25) × 0,2 = 0,0672. Đến N cho max(0,48 × 0,3, 0,08 × 0,75) × 0,8 = 0,1152. Hai nút cùng chọn M làm cha.\nNgày 3, đến M cho max(0,0672 × 0,7, 0,1152 × 0,25) × 0,8 = 0,037632. Đến N cho 0,01728. Lần theo các nút cha của M được M → M → M. Dù ngày 2 có điểm N cao hơn M, đường tốt nhất của cả chuỗi vẫn đi qua M ở ngày đó.\nĐiểm 0,037632 là xác suất đồng thời của đường và dữ liệu. Muốn biết xác suất đường khi đã thấy dữ liệu, chia cho kết quả Forward 0,101264, được khoảng 37,16%.\nThực hành. Hạ xác suất M → M rồi quan sát thời điểm đường tối ưu đổi. Với T ngày, K trạng thái, chi phí tính là O(TK²), bảng nút cha cần O(TK). Có thể cộng log xác suất thay cho nhân để tránh tràn dưới.',
 quiz:['Điểm tốt nhất đến M ngày 2 là 0,0672 và đến N là 0,1152. Có thể chốt N chưa?',['Có, N lớn hơn','Chưa, còn phải xét ngày 3','Có, nếu ngày 1 là M'],1,'N thắng tại ngày 2 nhưng chuyển từ M sang M ngày 3 thuận lợi hơn. Phải truy vết sau khi tính đến cuối.'],
 params:hmmParams(),sim:p=>traceHMM(p,true)
}
const xDay=t=>(t-1)*3.55
function obsKnob(d,p,i,z){
 const flag=(p.obs>>i)&1,x=xDay(i),h=flag?.65:.28
 const set=on=>d.set('obs',on?p.obs|(1<<i):p.obs&~(1<<i),true)
 const g=d.group(x,h,z,{name:'Ngày '+(i+1)+' · kéo lên có ô, xuống không ô',plane:'xy',click:()=>set(!flag),drop:(_,y)=>set(y>.46)})
 d.cyl(0,0,0,.45,.24,flag?gold:slate,g)
 d.cyl(0,.152,0,.33,.09,flag?amber:ice,g)
 tag(d,0,-.045,.50,(i+1)+' · '+(flag?'Có ô':'Không ô'),.429,ink,g)
}
function trellis(d,p,k,f){
 d.base();d.view(-4,39,.64,13.48)
 const {table,prev,t,j,decode,trail}=f.state
 const zState=i=>i?.67:-1.58
 for(let c=0;c<2;c++)for(const a of states)for(const b of states){
 const winner=trail[c]===a&&trail[c+1]===b
 const active=c+1===t&&b===j&&(!decode||a===prev[t][b])&&!trail.length
 link(d,[xDay(c),.26,zState(a)],[xDay(c+1),.26,zState(b)],winner?mint:active?gold:slate,winner||active?.095:.041)
 }
 for(let u=0;u<3;u++){
 for(const i of states){
 const current=u===t&&i===j,v=table[u][i],h=.30+1.7*Math.sqrt(v||0)
 const g=d.group(xDay(u),0,zState(i),{name:'Ngày '+(u+1)+' · '+label[i],click:()=>d.jump(u?4+(u-1)*4+i*2:i+1)})
 d.cyl(0,h/2,0,.59,h,i?amber:blue,g)
 d.cyl(0,h,0,.66,.16,trail[u]===i?mint:current?gold:ice,g)
 tag(d,0,h+.40,0,v==null?'…':fmt(v,5),.439,trail[u]===i?green:ink,g)
 }
 obsKnob(d,p,u,2.19)
 }
 tag(d,-5.13,.65,zState(0),'Mưa',.449)
 tag(d,-5.13,.65,zState(1),'Nắng',.449)
 tag(d,0,2.74,-1.93,decode?'Viterbi · max':'Forward · tổng',.51)
 d.hint('Kéo đĩa ngày lên để có ô, xuống để bỏ ô. Chạm cột để xem bước.')
}
models[117]=models[118]=trellis
lessons[119]={
 family:seqFamily,title:'Ước lượng Baum–Welch',alias:'Baum Welch EM expectation maximization forward backward latent states HMM',
 intro:'Không có nhãn thời tiết thật, có thể học xác suất chuyển từ dữ liệu mang ô không? Baum–Welch dùng số đếm kỳ vọng.',
 steps:['Bước E kết hợp xác suất tiến α và lùi β để ước lượng trạng thái ẩn.','Tính γ cho từng trạng thái và ξ cho từng cặp ngày kề nhau.','Bước M chuẩn hóa các số đếm rồi tính lại xác suất chuỗi.'],
 code:['L = Σⱼ α cuối(j), β cuối(j) = 1','βₜ(i) = Σⱼ Aᵢⱼ bⱼ(oₜ₊₁) βₜ₊₁(j)','γₜ = αₜβₜ/L, ξₜ = αₜ A b βₜ₊₁/L','ước lượng lại π, A và b','tính L mới bằng Forward'],
 detail:hmmData+'Baum–Welch là thuật toán kỳ vọng – cực đại hóa (EM) cho HMM. Trong mỗi lượt, bước E giữ cố định tham số cũ và tính xác suất hậu nghiệm của biến ẩn. Bước M dùng các xác suất đó như số đếm phân số để ước lượng lại tham số. Mô phỏng thực hiện một lượt đầy đủ.\nBước E. Chạy Forward được L = 0,101264. Đại lượng βₜ(i) là xác suất các quan sát sau ngày t nếu trạng thái ngày t bằng i. Bắt đầu β₃ = (1,1), ta có β₂(M) = 0,7 × 0,8 + 0,3 × 0,2 = 0,62. Tương tự β₂(N) = 0,35 và β₁ = (0,1708, 0,241).\nXác suất ở M ngày 1 khi biết cả chuỗi là γ₁(M) = 0,48 × 0,1708 / L ≈ 0,80961. Xác suất chuyển M → M giữa hai ngày đầu là ξ₁(M,M) = 0,48 × 0,7 × 0,2 × 0,62 / L ≈ 0,41144. Đây là xác suất đồng thời của hai trạng thái điều kiện theo quan sát.\nBước M. Cập nhật π bằng γ₁. Lấy tổng ξₜ(i,j) chia tổng γₜ(i) đến ngày áp chót để tìm Aᵢⱼ. Ví dụ A mới của M → M bằng (0,41144 + 0,39374)/(0,80961 + 0,43593) ≈ 0,64645. Xác suất thấy ô khi mưa bằng tổng γₜ(M) ở các ngày có ô chia tổng γₜ(M) cả ba ngày, được khoảng 0,77777.\nKiểm tra. Chạy Forward với toàn bộ tham số mới thu L ≈ 0,154505. Một lượt EM chính xác không làm giảm hợp lý của dữ liệu học. Chuỗi ngắn vẫn có thể dẫn đến quá khớp, các cực đại cục bộ và khả năng hoán đổi tên trạng thái. Hãy cho cả ba ngày cùng có ô để thấy xác suất phát xạ mới chạm biên.',
 quiz:['Với ba ngày quan sát, mẫu số cập nhật A(M,M) cộng γₜ(M) ở ngày nào?',['Ngày 1, 2 và 3','Ngày 2 và 3','Ngày 1 và 2'],2,'Ngày cuối không có lần chuyển tiếp nào trong chuỗi nên không tham gia mẫu số ước lượng A.'],
 params:hmmParams(),
 sim(p){
 const model=hmm(p),{prior,T,emit,bits}=model,{scores:a}=dynamic(model,false)
 const L=sum(a[2]),b=[[],[],[1,1]],gamma=[],xi=[],out=[]
 const original=[prior[0],T[0][0],T[1][0],...emit],values=[...original]
 const add=(line,msg,focus=-1,Lnew=null)=>out.push(snap(line,msg,{original,values:[...values],focus,L,Lnew},'L cũ '+fmt(L,5),Lnew==null?(line<3?'Bước E':'Bước M'):'L mới '+fmt(Lnew,5)))
 add(0,`Forward cho L ≈ ${fmt(a[2][0],6)} + ${fmt(a[2][1],6)} ≈ ${fmt(L,6)}. Đặt β cuối bằng 1.`)
 for(let t=1;t>=0;t--){
 b[t]=states.map(i=>sum(states.map(j=>T[i][j]*observation(emit,j,t+1,bits)*b[t+1][j])))
 add(1,`β ngày ${t+1} ở M = ${fmt(T[0][0])} × ${fmt(observation(emit,0,t+1,bits))} × ${fmt(b[t+1][0])} + ${fmt(T[0][1])} × ${fmt(observation(emit,1,t+1,bits))} × ${fmt(b[t+1][1])} ≈ ${fmt(b[t][0],5)}.`)
 }
 for(let t=0;t<3;t++){
 gamma[t]=states.map(i=>a[t][i]*b[t][i]/L)
 add(2,`γ ngày ${t+1} ở M = ${fmt(a[t][0],6)} × ${fmt(b[t][0],5)} / ${fmt(L,6)} ≈ ${fmt(gamma[t][0],5)}.`,0)
 if(t<2){
 xi[t]=states.map(i=>states.map(j=>a[t][i]*T[i][j]*observation(emit,j,t+1,bits)*b[t+1][j]/L))
 add(2,`ξ ngày ${t+1} cho M → M = ${fmt(a[t][0],5)} × ${fmt(T[0][0])} × ${fmt(observation(emit,0,t+1,bits))} × ${fmt(b[t+1][0])} / ${fmt(L,6)} ≈ ${fmt(xi[t][0][0],5)}.`,1)
 }
 }
 values[0]=gamma[0][0]
 add(3,`π mới của M bằng γ ngày đầu, tức ${fmt(values[0],5)}. Phần còn lại thuộc về N.`,0)
 for(const i of states){
 const n=xi[0][i][0]+xi[1][i][0],den=gamma[0][i]+gamma[1][i]
 values[1+i]=n/den
 add(3,`A mới cho ${label[i]} → M. Số lần chuyển kỳ vọng ${fmt(n,5)} / ${fmt(den,5)} ≈ ${fmt(values[1+i],5)}.`,1+i)
 }
 for(const i of states){
 const c=sum(bits.map((v,t)=>v*gamma[t][i])),den=sum(gamma.map(g=>g[i]))
 values[3+i]=c/den
 add(3,`P(ô | ${label[i]}) mới = ${fmt(c,5)} / ${fmt(den,5)} ≈ ${fmt(values[3+i],5)}.`,3+i)
 }
 const refit={prior:binary(values[0]),T:[binary(values[1]),binary(values[2])],emit:values.slice(3),bits}
 const Lnew=sum(dynamic(refit,false).scores[2])
 add(4,`Kiểm tra sau một lượt EM. L tăng từ ${fmt(L,6)} lên ${fmt(Lnew,6)}, chênh lệch ${fmt(Lnew-L,6)}.`,-1,Lnew)
 return out
 }
}
models[119]=(d,p,k,f)=>{
 d.base();d.view(-6,30,1.1,13.7)
 const {original,values,focus}=f.state
 plinth(d,0,-.43,10.76,2.86)
 tag(d,-2.84,3.31,-1.95,'Xanh · ban đầu',.47)
 tag(d,2.56,3.31,-1.95,'Vàng · cập nhật',.47)
 const names=['π(M)','M → M','N → M','Ô | M','Ô | N']
 names.forEach((name,i)=>{
 const x=(i-2)*2.04
 for(let n=0;n<2;n++){
 const v=n?values[i]:original[i],h=.065+2.42*v
 const g=d.group(x+(n?.432:-.432),.295,-.62,{name:'Xem cập nhật '+name,click:()=>d.jump(8+i)})
 d.cyl(0,h/2,0,.357,h,n?gold:blue,g)
 d.cyl(0,h,0,.39,.088,n?amber:ice,g)
 tag(d,0,h+.334,0,fmt(v,2),.393,ink,g)
 }
 tag(d,x,.4,.70,name,.442,i===focus?green:ink)
 })
 for(let i=0;i<3;i++)obsKnob(d,p,i,2.07)
 d.hint('Kéo đĩa để đổi quan sát. Chạm cặp cột để xem phép cập nhật.')
}
lessons[120]={
 family:seqFamily,title:'Bộ lọc Kalman một chiều',alias:'Kalman filter scalar Gaussian estimation uncertainty state space Bayesian filtering',
 intro:'Một cảm biến đo vị trí có nhiễu. Kalman kết hợp dự báo và số đo, dành trọng số cao hơn cho nguồn có độ bất định thấp hơn.',
 steps:['Dự báo vị trí giữ nguyên. Phương sai tăng thêm Q mỗi bước.','Tính độ lợi K từ phương sai dự báo và phương sai đo R.','Dùng phần sai lệch giữa số đo và dự báo để hiệu chỉnh cả vị trí lẫn phương sai.'],
 code:['x⁻ = x, P⁻ = P + Q','K = P⁻ / (P⁻ + R)','e = z − x⁻','x = x⁻ + K × e','P = (1 − K) × P⁻'],
 detail:'Trạng thái là vị trí x theo mét. Mô hình chuyển xₜ = xₜ₋₁ + wₜ và mô hình đo zₜ = xₜ + vₜ có nhiễu Gauss trung bình 0, độc lập với nhau, độc lập theo thời gian và độc lập với trạng thái đầu. Phương sai của w là Q = 1 m² và của v là R = 3 m². Bắt đầu ở ước lượng 5 m với phương sai P = 2 m². Số đo lần lượt là 9, 8 và 6 m.\nBước dự báo. Giá trị dự kiến chưa đổi vì nhiễu có trung bình 0. Cộng phương sai độc lập được P⁻ = 2 + 1 = 3. Độ lợi K = 3/(3 + 3) = 0,5. Số đo 9 lệch dự báo 5 đúng 4 m. Hiệu chỉnh cho x = 5 + 0,5 × 4 = 7 m và P = (1 − 0,5) × 3 = 1,5 m².\nỞ lần thứ hai, P⁻ = 2,5, K = 2,5/5,5 ≈ 0,45455. Từ z = 8, ước lượng tăng lên 7,45455 m, phương sai giảm còn 1,36364 m². Mỗi bước chỉ cần phân phối hậu nghiệm của bước trước.\nĐộ dài hai bên thanh xanh bằng một độ lệch chuẩn √P. Con số này có đơn vị mét, khác với phương sai. Với mô hình Gauss đúng, khoảng ±1 độ lệch chuẩn chứa khoảng 68% khối lượng xác suất.\nThử tăng R từ 3 lên 9. Ở bước đầu K giảm còn 3/12 = 0,25 và x mới bằng 6 m. Với R giữ nguyên, đổi riêng số đo đầu làm quỹ đạo x thay đổi nhưng không tác động chuỗi P. Mô hình này có hệ số quan sát và hệ số chuyển đều bằng 1.',
 quiz:['Với P⁻ = 3, R = 3, dự báo 5 và số đo 9, ước lượng mới bằng bao nhiêu?',['5 m','7 m','9 m'],1,'K = 3/(3+3) = 0,5 nên hiệu chỉnh một nửa khoảng cách 9 − 5.'],
 params:[slider('first','Số đo 1',1,11,9),slider('r','R',1,12,3)],
 sim({first,r}){
 const out=[],obs=[first,8,6]
 let x=5,P=2
 function add(line,msg,t,prior,P0,Pm,K=null){
 out.push(snap(line,msg,{t,prior,P0,Pm,K,x,P,obs,r},'Lần '+(t+1),'x '+fmt(x),'P '+fmt(P)))
 }
 for(let t=0;t<3;t++){
 const prior=x,P0=P,Pm=P+1,z=obs[t],K=Pm/(Pm+r),e=z-prior
 if(!t)add(0,'Dự báo ban đầu 5 m. Kéo cảm biến vàng trên thước để đổi số đo lần 1.',t,prior,P0,Pm)
 P=Pm
 add(0,`Lần ${t+1}. x⁻ = ${fmt(prior)} m. P⁻ = ${fmt(P0)} + 1 ≈ ${fmt(Pm)} m².`,t,prior,P0,Pm)
 add(1,`Độ lợi K = ${fmt(Pm)} / (${fmt(Pm)} + ${r}) ≈ ${fmt(K,4)}.`,t,prior,P0,Pm,K)
 add(2,`Sai lệch đo e = ${z} − ${fmt(prior)} ≈ ${fmt(e)} m.`,t,prior,P0,Pm,K)
 x=prior+K*e
 add(3,`Vị trí mới ≈ ${fmt(prior)} + ${fmt(K,4)} × (${fmt(e)}) ≈ ${fmt(x)} m.`,t,prior,P0,Pm,K)
 P=(1-K)*Pm
 add(4,`P = (1 − ${fmt(K,4)}) × ${fmt(Pm)} ≈ ${fmt(P)} m². Độ lệch chuẩn ≈ ${fmt(Math.sqrt(P))} m.`,t,prior,P0,Pm,K)
 }
 return out
 }
}
models[120]=(d,p,k,f)=>{
 d.base();d.view(-4,41,.59,13.5)
 const {t,prior,x,P,K,obs}=f.state
 const pos=n=>(n-6)*.78
 tag(d,-3.05,1.45,-2.22,'Lần '+(t+1)+' · z = '+obs[t]+' m',.5)
 tag(d,2.75,1.45,-2.22,K==null?'Tính độ lợi':'K = '+fmt(K,3),.5)
 const rows=[[prior,-1.35,blue,'Dự báo'],[obs[t],-.05,gold,'Đo '+(t+1)],[x,1.24,mint,'Ước lượng']]
 rows.forEach(([value,z,c,name],i)=>{
 d.box(0,.17,z,10.16,.26,.57,ink)
 for(let j=0;j<=12;j++)d.box(pos(j),.314,z,.046,.031,j%2?.18:.42,ice)
 const g=d.group(pos(value),.34,z,{id:'k'+i,name:i===1?'Kéo số đo thứ nhất':'Xem phép tính',...(i===1?{drop:x=>d.set('first',6+x/.78),click:()=>d.jump(0)}:{click:()=>d.jump(1+t*5+(i===0?0:4))})})
 d.cyl(0,.22,0,.265,.41,c,g);d.cyl(0,.44,0,.345,.088,white,g)
 tag(d,0,.94,0,name+' '+fmt(value,2),.439,ink,g)
 })
 const sd=Math.sqrt(P)
 d.line([pos(x-sd),.45,1.23],[pos(x+sd),.45,1.23],.093,mint)
 for(const s of [-1,1])d.cyl(pos(x+s*sd),.46,1.23,.089,.40,mint)
 for(let i=0;i<=12;i+=2)tag(d,pos(i),.23,2.19,i+' m',.399)
 d.hint('Kéo cảm biến vàng để đổi số đo đầu. Thanh xanh biểu thị ±1σ.')
}
lessons[121]={
 family:rlFamily,title:'Khám phá với UCB1',alias:'Upper Confidence Bound multi-armed bandit exploration exploitation regret Bernoulli',
 intro:'Ba máy cho phần thưởng 0 hoặc 1. Nên chọn máy có kết quả tốt hay máy ít được thử? UCB1 cộng một khoản thưởng cho độ bất định.',
 steps:['Thử mỗi máy một lần để có số đếm dương.','Trước lượt t, tính trung bình cộng căn bậc hai của 2 ln(t) chia số lần thử.','Chọn chỉ số lớn nhất rồi cập nhật đúng máy vừa thử.'],
 code:['thử mỗi máy một lần','μᵢ = tổng thưởngᵢ / nᵢ','Uᵢ = μᵢ + √(2 ln(t) / nᵢ)','i = argmax U, quan sát r','nᵢ += 1, tổng thưởngᵢ += r'],
 detail:'Bài toán bandit nhiều tay kéo giả sử mỗi máy i tạo phần thưởng độc lập từ một phân phối cố định trên [0,1] có kỳ vọng chưa biết μᵢ. Sau mỗi lần chọn, người chơi chỉ quan sát kết quả của máy đã chọn. UCB1 dùng trung bình thực nghiệm cộng phần bù bất định. Với nᵢ lần thử, phần bù là √(2 ln(t)/nᵢ). ln là logarit tự nhiên. Chỉ số này có thể lớn hơn 1 vì nó dùng để xếp hạng, không phải xác suất.\nĐể tái hiện từng bước, mỗi máy có sẵn một dãy kết quả tương ứng các lần kéo chính máy đó. Dãy A là 101101101011, B là 011001010100, C là 100101110101. Mô phỏng có tối đa 12 lượt và cho phép sửa kết quả đầu tiên của từng máy. Không dùng các kết quả chưa quan sát để chọn máy.\nBa lượt đầu nhận 1, 0, 1. Trước lượt 4, n = (1,1,1) và √(2 ln 4) ≈ 1,665. Các chỉ số là 2,665, 1,665 và 2,665. Nếu ưu tiên A khi hòa, ta chọn A. Lần thứ hai A cho 0 nên trung bình mới của A bằng 1/2.\nTrước lượt 5, chỉ số của A là 0,5 + √(2 ln(5)/2) ≈ 1,769. B được 1,794 và C được 2,794 nên chọn C. Mỗi lần thử tiếp làm giảm bất định của máy đó khi so tại cùng t.\nTự kiểm tra. Lật kết quả đầu của B lên 1 rồi thay đổi thứ tự phá hòa. Hãy phân biệt tổng thưởng thực nhận với tiếc nuối kỳ vọng Tμ* − Σᵢ μᵢ E[nᵢ(T)]. Muốn tính đại lượng sau cần biết các kỳ vọng thật và phân phối số lần chọn. Một quỹ đạo ngắn chưa đủ để ước lượng đáng tin cậy.',
 quiz:['Máy có trung bình 0,5 và đã thử 2 lần. Chỉ số UCB1 trước lượt 5 gần bằng?',['0,500','1,769','2,294'],1,'Cộng 0,5 với √(2 ln(5)/2) ≈ 1,269 được 1,769.'],
 params:[slider('rounds','Số lượt',4,12,8),choice('tie','Ưu tiên','A, B, C','B, C, A','C, A, B'),{name:'bits',value:5,hidden:true}],
 sim({rounds,tie,bits}){
 const tapes=['101101101011','011001010100','100101110101'],n=[0,0,0],reward=[0,0,0],out=[],names='ABC'
 let t=1,mean=[0,0,0],bonus=[0,0,0],U=[0,0,0]
 function emit(line,msg,arm=-1,r=null){
 out.push(snap(line,msg,{t,n:[...n],reward:[...reward],mean:[...mean],bonus:[...bonus],U:[...U],arm,r},'Lượt '+t+'/'+rounds,'Thưởng '+sum(reward),'n '+n.join('/')))
 }
 emit(0,'Ba máy chưa có dữ liệu. Kéo đồng xu của một máy lên hoặc xuống để đổi kết quả lần thử đầu.')
 for(t=1;t<=rounds;t++){
 let arm=t-1
 if(t>3){
 mean=reward.map((s,i)=>s/n[i]);bonus=n.map(c=>Math.sqrt(2*Math.log(t)/c));U=mean.map((x,i)=>x+bonus[i])
 const preferred=[0,1,2].map(i=>(i+tie)%3)
 arm=preferred.find(i=>U[i]===Math.max(...U))
 emit(1,`Trước lượt ${t}, trung bình A, B, C lần lượt là ${mean.map(v=>fmt(v)).join(' · ')}.`)
 emit(2,`Máy ${names[arm]} có U = ${fmt(mean[arm])} + √(2 ln(${t}) / ${n[arm]}) ≈ ${fmt(U[arm])}, cao nhất.`,arm)
 }
 const r=n[arm]?Number(tapes[arm][n[arm]]):(bits>>arm)&1
 emit(t<=3?0:3,`Lượt ${t}. ${t<=3?'Khởi tạo':'Chọn'} máy ${names[arm]}. Lần kéo thứ ${n[arm]+1} của máy này nhận ${r}.`,arm,r)
 reward[arm]+=r;n[arm]++
 mean=reward.map((v,i)=>n[i]?v/n[i]:0);bonus=[0,0,0];U=[0,0,0]
 emit(4,`Trung bình ${names[arm]} = ${reward[arm]} / ${n[arm]} ≈ ${fmt(mean[arm])}. Tổng thưởng sau ${t} lượt là ${sum(reward)}.`,arm,r)
 }
 return out
 }
}
models[121]=(d,p,k,f)=>{
 d.base();d.view(-5,32,1.25,13.58)
 const {n,mean,bonus,arm,r,U}=f.state,show=f.line===2||f.line===3
 tag(d,-2.89,3.45,-2,'Xanh · trung bình',.46)
 tag(d,2.64,3.45,-2,'Vàng · phần bù',.46)
 for(let i=0;i<3;i++){
 const x=(i-1)*3.56
 plinth(d,x,-.42,2.94,2.60,i===arm?gold:slate)
 d.cyl(x,.47,-.49,1.01,.39,ink)
 const h=.78*mean[i],b=show?.78*bonus[i]:0
 d.cyl(x,.69+h/2,-.49,.73,.059+h,mint)
 if(b)d.cyl(x,.73+h+b/2,-.49,.714,b,gold)
 d.cyl(x,.779+h+b,-.49,.75,.074,show?amber:green)
 tag(d,x,1.18+h+b,-.49,show?'U '+fmt(U[i]):n[i]?'μ '+fmt(mean[i]):'Chưa thử',.463)
 tag(d,x,.60,.80,'ABC'[i]+' · n = '+n[i],.455,i===arm?green:ink)
 const bit=(p.bits>>i)&1,set=on=>d.set('bits',on?p.bits|(1<<i):p.bits&~(1<<i),true)
 const coin=d.group(x,bit?.70:.30,2.04,{name:'Kết quả đầu của '+'ABC'[i],plane:'xy',click:()=>set(!bit),drop:(_,y)=>set(y>.50)})
 d.cyl(0,.0,0,.44,.16,bit?gold:slate,coin);d.cyl(0,.11,0,.35,.10,bit?amber:ice,coin)
 tag(d,0,.20,0,bit,.41,ink,coin)
 if(i===arm&&r!==null)tag(d,x+1.03,1.1,.12,'+'+r,.40,green)
 }
 d.hint('Kéo xu lên để nhận 1 lần đầu, xuống để nhận 0. Chạm để đảo.')
}
// Hai quỹ đạo có lặp trạng thái A. Phần thưởng ở chỉ số t nằm trên cạnh đi ra từ trạng thái t.
const dataRL='Hai ván ghi lại dưới cùng một chính sách đều theo đường A → B → A → đích. Ba phần thưởng mặc định của ván đầu là 0, 1, 4 và của ván sau là 0, 1, 2. Hệ số chiết khấu γ = 0,9. Giá trị ban đầu của mọi trạng thái là 0. Đây là hai quỹ đạo mẫu. Vị trí đầu và vị trí thứ ba dùng chung giá trị V(A).\n'
const traces=p=>[[0,1,p.end],[0,1,2]]
const letters=['A','B','A','Đích'],site=[0,1,0]
const gam=()=>slider('gamma','γ (%)',0,100,90,5)
const finalReward=()=>({name:'end',value:4,min:0,max:6,step:1,hidden:true})
lessons[122]={
 family:rlFamily,title:'Học giá trị với TD(0)',alias:'temporal difference prediction bootstrapping value function policy evaluation reinforcement learning TD0',
 intro:'TD(0) học giá trị của một trạng thái sau mỗi lần chuyển. Mục tiêu dùng phần thưởng vừa nhận và ước lượng tại trạng thái kế tiếp.',
 steps:['Đặt giá trị của trạng thái kết thúc bằng 0.','Tính sai số δ giữa mục tiêu một bước và ước lượng cũ.','Cộng αδ vào giá trị trạng thái vừa rời. Dùng bảng mới ngay ở bước tiếp theo.'],
 code:['quan sát s → s′ và r','y = r + γV(s′)','δ = y − V(s)','V(s) ← V(s) + αδ','nếu s′ là đích thì dừng ván'],
 detail:dataRL+'Mục tiêu đánh giá chính sách là Vπ(s) = Eπ[Gₜ | Sₜ = s], với Gₜ bằng tổng phần thưởng tương lai đã chiết khấu. TD(0) dùng y = r + γV(s′) làm mẫu cho vế phải của phương trình Bellman. Cách dùng một ước lượng để sửa ước lượng khác được gọi là bootstrap. Trong bài này, hành động đã được chọn theo chính sách nên không lấy max như Q-learning.\nVán 1, đặt α = 0,5. Lần A → B đầu tiên cho y = 0 + 0,9 × 0 = 0. V(A) vẫn bằng 0. Khi B → A, y = 1, δ = 1 và V(B) thành 0,5. Bước A → đích cho y = 4 vì không còn phần thưởng tương lai. V(A) tăng lên 0 + 0,5 × 4 = 2.\nVán 2, bước A → B dùng bảng đã học nên y = 0,9 × 0,5 = 0,45. Ta có V(A) = 2 + 0,5 × (0,45 − 2) = 1,225. Tiếp theo V(B) = 0,5 + 0,5 × (1 + 0,9 × 1,225 − 0,5) = 1,30125. Cuối ván V(A) = 1,6125.\nBài tập. Đặt γ bằng 0. Khi rời A lần đầu, phần thưởng tức thời bằng 0 nên mô hình không truyền thông tin từ B về A. So với Monte Carlo, TD học sớm hơn và thường giảm phương sai nhưng mục tiêu có thể chệch khi bảng giá trị còn sai. Hai ván với α cố định chưa đủ để kết luận hội tụ.',
 quiz:['V(A) = 2, V(B) = 0,5. Với r = 0, γ = 0,9, α = 0,5, V(A) mới bằng?',['0,45','1,225','2,45'],1,'Mục tiêu là 0,45. Cộng một nửa sai số 0,45 − 2 vào 2 được 1,225.'],
 params:[slider('alpha','α (%)',5,100,50,5),gam(),finalReward()],
 sim(p){
 const V=[0,0],out=[],a=p.alpha/100,g=p.gamma/100
 traces(p).forEach((rewards,ep)=>{
 const emit=(line,msg,t,target=null,delta=null)=>out.push(snap(line,msg,{ep,t,rewards,V:[...V],target,delta,td:true},'Ván '+(ep+1),'A '+fmt(V[0],4),'B '+fmt(V[1],4)))
 for(let t=0;t<3;t++){
 const s=site[t],next=t===2?0:V[site[t+1]],r=rewards[t],old=V[s],target=r+g*next,delta=target-old
 emit(0,`Ván ${ep+1}. ${letters[t]} → ${letters[t+1]} nhận ${r}. Giá trị đang lưu tại ${letters[t]} là ${fmt(old,4)}.`,t)
 emit(1,`Mục tiêu y = ${r} + ${fmt(g)} × ${fmt(next,4)} ≈ ${fmt(target,4)}.`+(t===2?' Giá trị tại đích bằng 0.':''),t,target)
 emit(2,`Sai số TD δ ≈ ${fmt(target,4)} − ${fmt(old,4)} = ${fmt(delta,4)}.`,t,target,delta)
 V[s]+=a*delta
 emit(3,`V(${letters[t]}) ≈ ${fmt(old,4)} + ${fmt(a)} × (${fmt(delta,4)}) ≈ ${fmt(V[s],4)}.`,t,target,delta)
 }
 emit(4,`Hết ván ${ep+1}. V(A) ≈ ${fmt(V[0],5)} và V(B) ≈ ${fmt(V[1],5)}.`,3)
 })
 return out
 }
}
lessons[123]={
 family:rlFamily,title:'Đánh giá bằng Monte Carlo',alias:'Monte Carlo policy evaluation first visit every visit return discounted rewards reinforcement learning MC',
 intro:'Sau khi kết thúc một ván, ta biết chính xác các phần thưởng đã nhận. Monte Carlo dùng tổng thưởng từ mỗi lần ghé để học giá trị.',
 steps:['Đợi hết ván. Tính ngược tổng thưởng G từ đích về đầu.','Chọn lần ghé đầu hoặc mọi lần ghé của từng trạng thái trong ván.','Cập nhật giá trị bằng trung bình các tổng thưởng đã chọn qua nhiều ván.'],
 code:['G = 0 ở cuối ván','đi ngược, Gₜ = rₜ₊₁ + γGₜ₊₁','bỏ qua nếu chỉ lấy lần đầu và đã gặp','N(s) ← N(s) + 1','V(s) ← V(s) + (Gₜ − V(s))/N(s)'],
 detail:dataRL+'Đánh giá Monte Carlo ước lượng kỳ vọng tổng thưởng dưới chính sách đã tạo dữ liệu. Khác với TD(0), mục tiêu của mỗi mẫu dùng toàn bộ phần thưởng thực nhận đến khi kết thúc. Để tránh lẫn hướng thời gian, ta tính các tổng thưởng từ cuối về đầu rồi duyệt xuôi để chọn lần ghé.\nVán 1, G₂ = 4. Tại B, G₁ = 1 + 0,9 × 4 = 4,6. Tại A đầu tiên, G₀ = 0 + 0,9 × 4,6 = 4,14. Nếu chỉ lấy lần ghé đầu, mẫu của A là 4,14. Nếu lấy mọi lần ghé thì A có hai mẫu 4,14 và 4, trung bình 4,07. Các lần ghé trong cùng ván có thể tương quan.\nVán 2 cho G₂ = 2, G₁ = 2,8, G₀ = 2,52. Lấy lần ghé đầu cho V(A) = (4,14 + 2,52)/2 = 3,33. Lấy mọi lần ghé cho V(A) = (4,14 + 4 + 2,52 + 2)/4 = 3,165. Cả hai cách đều cho V(B) = 3,7.\nBài tập. Nếu γ = 1, G₀ của hai ván là 5 và 3 nên trung bình lần đầu tại A bằng 4. Công thức cập nhật tăng dần chỉ cần giữ số đếm và trung bình, không cần lưu mọi tổng thưởng cũ. Với bài toán không có đích, phải chọn cách cắt quỹ đạo và đánh giá sai số do cắt trước khi áp dụng cách tính này.',
 quiz:['Ván có thưởng 0, 1, 4 và γ = 0,9. Tổng thưởng từ A đầu tiên là bao nhiêu?',['4','4,6','4,14'],2,'Tính từ cuối về đầu. G₂ = 4, G₁ = 4,6 rồi G₀ = 0,9 × 4,6 = 4,14.'],
 params:[choice('every','Ghé','Lần đầu','Mọi lần'),gam(),finalReward()],
 sim(p){
 const V=[0,0],N=[0,0],g=p.gamma/100,out=[]
 traces(p).forEach((rewards,ep)=>{
 const G=[null,null,null,0],seen=new Set()
 const emit=(line,msg,t)=>out.push(snap(line,msg,{ep,t,rewards,V:[...V],N:[...N],G:[...G],td:false},'Ván '+(ep+1),'A '+fmt(V[0],4),'B '+fmt(V[1],4)))
 emit(0,`Hết ván ${ep+1}. Thưởng ghi được là ${rewards.join(', ')}. Bắt đầu tại đích với G = 0.`,3)
 for(let t=2;t>=0;t--){
 G[t]=rewards[t]+g*G[t+1]
 emit(1,`Tại ${letters[t]}, G${'₀₁₂'[t]} = ${rewards[t]} + ${fmt(g)} × ${fmt(G[t+1])} ≈ ${fmt(G[t],4)}.`,t)
 }
 for(let t=0;t<3;t++){
 const s=site[t]
 if(!p.every&&seen.has(s)){emit(2,'A đã được lấy mẫu ở đầu ván. Bỏ qua lần ghé sau trong chế độ chỉ lấy lần đầu.',t);continue}
 seen.add(s);N[s]++
 emit(3,`Thêm mẫu G = ${fmt(G[t],4)} cho ${letters[t]}. Tổng số mẫu của trạng thái này là ${N[s]}.`,t)
 const old=V[s]
 V[s]+=(G[t]-old)/N[s]
 emit(4,`V(${letters[t]}) ≈ ${fmt(old,4)} + (${fmt(G[t],4)} − ${fmt(old,4)})/${N[s]} ≈ ${fmt(V[s],4)}.`,t)
 }
 })
 return out
 }
}
function walkScene(d,p,k,f){
 const {t,ep,td,rewards,V,G,N,target,delta}=f.state
 d.base();d.view(-4,38,.72,13.6)
 const px=i=>(i-1.5)*3.06
 for(let i=0;i<3;i++){
 const live=t===i
 link(d,[px(i),.26,-.94],[px(i+1),.26,-.94],live?gold:ice,.083)
 const marker=d.group((px(i)+px(i+1))/2,.53+.166*rewards[i],-.90,i===2?{name:'Thưởng cuối ván 1',plane:'xy',click:()=>d.set('end',(p.end+1)%7),drop:(_,y)=>d.set('end',clamp(Math.round((y-.53)/.166),0,6))}:{})
 d.cyl(0,0,0,.32,.24,i===2?gold:slate,marker)
 tag(d,0,.34,0,'+'+rewards[i],.439,ink,marker)
 }
 for(let j=0;j<4;j++){
 const x=px(j)
 d.cyl(x,.25,-.94,.69,.43,j===t?gold:slate)
 d.cyl(x,.52,-.94,.62,.15,j===3?red:j===1?green:blue)
 tag(d,x,.69,-.04,letters[j],.45)
 if(!td&&G[j]!=null)tag(d,x,1.88,-1.44,'G '+fmt(G[j]),.424)
 }
 const token=d.group(px(t),.72,-.95,{id:'walk'})
 d.ball(0,.17,0,.34,gold,token);d.cyl(0,.112,0,.38,.101,amber,token)
 tag(d,0,2.63,-1.92,td?'TD(0) · ván '+(ep+1):'Monte Carlo · ván '+(ep+1),.502)
 V.forEach((v,i)=>{
 const x=(i?1:-1)*2.58
 plinth(d,x,1.54,4.42,1.26)
 d.box(x,.40,1.54,4.04,.17,.48,slate)
 if(v>0)d.box(x-2.02+v*.27,.53,1.54,v*.54,.14,.49,i?mint:ice)
 tag(d,x,.33,2.43,'V('+'AB'[i]+') '+fmt(v,4)+(N?' · n '+N[i]:''),.44)
 })
 if(td&&target!=null)tag(d,-3.44,2.58,-1.90,delta==null?'y '+fmt(target):'δ '+fmt(delta),.45,green)
 d.hint('Kéo xu vàng cuối lên hoặc xuống để đổi thưởng cuối ván 1.')
}
models[122]=models[123]=walkScene
lessons[124]={
 family:rlFamily,title:'Gradient chính sách REINFORCE',alias:'policy gradient stochastic Bernoulli Williams REINFORCE Monte Carlo học tăng cường',
 intro:'Học trực tiếp xác suất chọn hành động. Sau một ván, REINFORCE điều chỉnh chính sách bằng tổng thưởng và đạo hàm log xác suất.',
 steps:['Xác suất chọn phải p = sigmoid(θ). Lấy mẫu hai hành động với cùng θ.','Tính tổng thưởng Gₜ từ từng thời điểm. Với a bằng 1 khi đi phải, đạo hàm log là a − p.','Cộng đóng góp đã chiết khấu rồi cập nhật θ theo chiều tăng.'],
 code:['p = 1 / (1 + exp(−θ))','aₜ = 1 nếu uₜ < p, ngược lại 0','Gₜ = rₜ₊₁ + γGₜ₊₁','g = Σₜ γᵗ Gₜ(aₜ − p)','θ mới = θ + 0,2g'],
 detail:'Chính sách Bernoulli dùng chung tham số θ ở cả hai bước. Hành động phải có xác suất p = σ(θ) và được mã hóa 1, trái là 0. Tại bước đầu, đi phải nhận −1, trái nhận 0. Tại bước thứ hai, phải nhận −2, trái nhận +4 rồi kết thúc. Để dễ tái hiện, mô phỏng cố định hai số đều u₀ = 0,2 và u₁ = 0,75. Chọn phải nếu u < p.\nMục tiêu là kỳ vọng của r₁ + γr₂. Với π(a) = pᵃ(1−p)¹⁻ᵃ, đạo hàm log π theo θ là a − p. Nhân đạo hàm này với tổng thưởng tính từ hành động đó, thêm γᵗ để quy về mốc thời gian đầu. Dùng cùng tham số cũ trong mọi hạng của gradient.\nVí dụ. Với θ = 0 thì p = 0,5, hành động lần lượt phải và trái. Với γ = 0,9, ta có G₁ = 4 và G₀ = −1 + 0,9 × 4 = 2,6. Đóng góp đầu bằng 2,6 × (1 − 0,5) = 1,3. Đóng góp sau bằng 0,9 × 4 × (0 − 0,5) = −1,8. Tổng gradient mẫu g = −0,5. Tốc độ học 0,2 cho θ mới bằng −0,1 và p mới ≈ 0,475.\nKiểm tra bằng kỳ vọng. Trong ví dụ này J(θ) = −p + γ(4 − 6p). Gradient thật là −(1 + 6γ)p(1 − p), bằng −1,6 ở thông số mặc định. Gradient một ván khác với kỳ vọng vì có nhiễu lấy mẫu. Muốn ước lượng trung bình phải rút lại các số ngẫu nhiên ở mỗi ván. Có thể giảm phương sai bằng cách trừ một đường cơ sở không phụ thuộc hành động đang lấy mẫu.',
 quiz:['Với g = −0,5, θ = 0 và tốc độ học 0,2, θ mới là bao nhiêu?',['−0,1','0,1','−0,5'],0,'Vì cần cực đại hóa thưởng, cộng 0,2 × (−0,5) vào θ để được −0,1.'],
 params:[slider('theta','θ',-2,2,0,.1),gam()],
 sim({theta,gamma}){
 const sigmoid=x=>1/(1+Math.exp(-x)),prob=sigmoid(theta),g=gamma/100,u=[.2,.75],a=u.map(x=>+(x<prob)),rewards=[-a[0],a[1]?-2:4],G=[rewards[0]+g*rewards[1],rewards[1]],out=[]
 let grad=0
 function add(line,msg,t,th=theta){out.push(snap(line,msg,{t,th,prob,u,a,rewards,G,grad},'θ '+fmt(th,4),'p '+fmt(sigmoid(th),4),'g '+fmt(grad,4)))}
 add(0,`Với θ = ${fmt(theta)}, xác suất đi phải là σ(θ) ≈ ${fmt(prob,4)}. Hai bước dùng chung tham số.`,-1)
 for(let t=0;t<2;t++)add(1,`Bước ${t+1}. ${fmt(u[t])} ${a[t]?'<':'≥'} ${fmt(prob,4)} nên đi ${a[t]?'phải':'trái'}, nhận ${rewards[t]}.`,t)
 add(2,`Bước cuối nhận ${rewards[1]}, do đó G₁ = ${G[1]}.`,1)
 add(2,`G₀ = ${rewards[0]} + ${fmt(g)} × (${G[1]}) = ${fmt(G[0])}.`,0)
 for(let t=0;t<2;t++){
 const w=t?g:1,c=w*G[t]*(a[t]-prob)
 grad+=c
 add(3,`Hạng ${t+1} = ${fmt(w)} × (${fmt(G[t])}) × (${a[t]} − ${fmt(prob,4)}) ≈ ${fmt(c,4)}. Cộng dồn g ≈ ${fmt(grad,4)}.`,t)
 }
 const next=theta+.2*grad
 add(4,`θ mới ≈ ${fmt(theta)} + 0,2 × (${fmt(grad,4)}) ≈ ${fmt(next,4)}. Xác suất phải mới ≈ ${fmt(sigmoid(next),4)}.`,-1,next)
 return out
 }
}
models[124]=(d,p,k,f)=>{
 d.base();d.view(-6,36,.92,13.66)
 const {t,u,a,prob,th}=f.state
 const q=f.line===4?1/(1+Math.exp(-th)):prob
 for(let i=0;i<2;i++){
 const x=(i===0?-1:1)*2.84
 plinth(d,x,-.68,5.22,3.89,t===i?green:ink)
 tag(d,x,2.87,-1.82,'Bước '+(i+1)+' · u = '+fmt(u[i]),.467)
 for(let j=0;j<2;j++){
 const xx=x+(j?1:-1)*1.12,h=.24+1.49*(j?q:1-q),active=f.line>0&&a[i]===j
 const item=d.group(xx,.29,-.89,{name:'Chọn thông số ưu tiên '+(j?'phải':'trái'),click:()=>d.set('theta',j?1.6:-1.6,true)})
 d.cyl(0,h/2,0,.70,h,j?blue:mint,item);d.cyl(0,h,0,.76,.13,active?gold:slate,item)
 tag(d,0,h+.37,0,fmt(j?q:1-q),.442,ink,item)
 tag(d,0,.218,1.25,(j?'Phải ':'Trái ')+(i===0?(j?'−1':'0'):(j?'−2':'+4')),.42,active?green:ink,item)
 }
 }
 dial(d,0,1.86,7.9,'θ đầu = '+fmt(p.theta), 'theta',-2,2,p.theta)
 d.hint('Kéo nút vàng để đổi θ. Vành vàng đánh dấu hành động đã lấy mẫu.')
}
})();
