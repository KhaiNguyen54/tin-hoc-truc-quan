// Recurrent cells and token representations. Simulations keep full precision until display.
;(()=>{
const recurrent='Mạng hồi tiếp và chuỗi',transformers='Biểu diễn từ và Transformer'
const slider=(name,label,min,max,value,step=1,hidden=false)=>({name,label,min,max,value,step,slider:true,hidden})
const fmt=(x,n=3)=>x==null?'…':String(Number(x.toFixed(n))).replace('.',',').replace('-','−')
const vec=(a,n=3)=>'('+a.map(v=>fmt(v,n)).join(' · ')+')'
const snap=(line,msg,state,...stats)=>({line,msg,state,stats})
const sum=a=>a.reduce((x,y)=>x+y,0),dot=(a,b)=>sum(a.map((x,i)=>x*b[i]))
const sigmoid=x=>1/(1+Math.exp(-x)),tanh=Math.tanh
function softmax(x){
 const m=Math.max(...x),e=x.map(v=>Math.exp(v-m)),z=sum(e)
 return e.map(v=>v/z)
}
const example=(lead,a,b,c,ref)=>'\nVí dụ '+lead+'\nBước 1. '+a+'\nBước 2. '+b+'\nBước 3. '+c+'\nĐọc thêm. '+ref+'.'
const ink='#123849',navy='#0e2938',muted='#658596',ice='#99daea',blue='#297eb7',teal='#147564',mint='#66dbb1',red='#b04736',orange='#ec8445',gold='#ffca55',white='#fff7e5',purple='#9761bd'
const tag=(d,x,y,z,s,c=ink,size=.46,g)=>d.tag(x,y,z,s,size,white,c,g)
const xs=[-3.85,0,3.85],indices=[0,1,2]
function stage(d,hint,elevation=41,y=.78){
 d.view(-5,elevation,y,13.7)
 d.base()
 d.hint(hint)
}
function arrow(d,a,b,c=ice,r=.06){
 const at=t=>a.map((x,i)=>x+(b[i]-x)*t),dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1
 d.line(a,b,r,c)
 for(const s of [-1,1]){
 const p=at(.56)
 d.line(at(.67),[p[0]+s*.145*dz/l,p[1],p[2]-s*.145*dx/l],r*.85,c)
 }
}
function chip(d,x,z,label,c=blue,lit=false,h=.48,w=1.9){
 d.box(x,.11,z,w+.17,.2,1.06,navy)
 d.box(x,.20+h/2,z,w,h,.94,c)
 d.box(x,.23+h,z,w,.074,.91,lit?gold:ice)
 if(lit)for(const sign of [-1,1])d.ball(x+sign*(w/2-.13),.32+h,z+.26,.09,gold)
 tag(d,x,.58+h,z,label,lit?teal:ink)
}
function input(d,p,key,x,z,label,scale=1,step=.25,limit=1,c=orange){
 const v=p[key],h=.62
 const g=d.group(x,h,z,{name:label,plane:'xy',drop:(_,y)=>d.set(key,v+(y-h)*scale,true),
 click:()=>d.set(key,v>=limit?-limit:v+step,true)})
 d.cyl(0,-.5,0,.64,.23,navy,g)
 d.cyl(0,-.25,0,.53,.29,c,g)
 d.cyl(0,-.05,0,.59,.18,gold,g)
 tag(d,0,.33,0,label+' '+fmt(v),ink,.46,g)
}
function rail(d,p,key,x,z,width,label,lo,hi,step){
 const left=x-width/2,v=p[key],px=left+width*(v-lo)/(hi-lo)
 d.box(x,.10,z,width+.46,.19,.66,ink)
 d.box(x,.205,z,width,.047,.1,ice)
 for(let i=0;i<=10;i++)d.box(left+width*i/10,.22,z-.16,.045,.044,.10,white)
 const g=d.group(px,.36,z,{name:label,click:()=>d.set(key,v>=hi?lo:v+step,true),drop:nx=>d.set(key,lo+(hi-lo)*(nx-left)/width,true)})
 d.cyl(0,0,0,.24,.21,orange,g)
 d.cyl(0,.15,0,.3,.12,gold,g)
 d.box(0,.23,0,.068,.052,.39,ink,g)
 tag(d,x,.19,z+.73,label+' '+fmt(v))
}
const traceParams=()=>[slider('x2','x₂',-1,1,-.5,.25),slider('u','U',-2,2,.8,.1),slider('x1','x₁',-1,1,1,.25,true),slider('x3','x₃',-1,1,.75,.25,true)]
const seq=p=>[p.x1,p.x2,p.x3]
function recurrentTrace(p,back){
 const x=seq(p),h=[0],out=[],grad=Array(3).fill(null),u=p.u
 const add=(line,msg,t,...stats)=>out.push(snap(line,msg,{h:[...h],grad:[...grad],t,back},...stats))
 add(0,'Dùng chung U = '+fmt(u)+' ở cả ba ô. Trạng thái ban đầu h₀ bằng 0. Kéo đĩa vàng để đổi tín hiệu.',-1,'U '+fmt(u),'h₀ 0')
 for(const t of indices){
 const a=x[t]+u*h[t]
 if(!back)add(1,`Ô ${t+1} nhận x và bộ nhớ trước. a = ${fmt(x[t])} + ${fmt(u)} × ${fmt(h[t])} ≈ ${fmt(a)}.`,t,'t '+(t+1),'a '+fmt(a))
 h.push(tanh(a))
 add(back?0:2,`h${t+1} = tanh(${fmt(x[t])} + ${fmt(u)} × ${fmt(h[t])}) ≈ ${fmt(h[t+1],5)}.`,t,'t '+(t+1),'a '+fmt(a),'h '+fmt(h[t+1],5))
 }
 let g=h[3]-.5,du=0
 const loss=.5*g*g
 if(!back){
 add(3,`Dự báo h₃ ≈ ${fmt(h[3],5)}. Với đích 0,5, mất mát ½ × (${fmt(h[3])} − 0,5)² ≈ ${fmt(loss,5)}.`,2,'h₃ '+fmt(h[3],5),'L '+fmt(loss,5))
 }else{
 add(1,`L ≈ ${fmt(loss,5)}. Đạo hàm theo trạng thái cuối g₃ = ${fmt(h[3])} − 0,5 ≈ ${fmt(g,5)}.`,2,'g₃ '+fmt(g,5),'∂L/∂U 0')
 for(let t=2;t>=0;t--){
 const delta=g*(1-h[t+1]**2)
 grad[t]=delta
 add(2,`Ô ${t+1}. δ = ${fmt(g,5)} × (1 − (${fmt(h[t+1],5)})²) ≈ ${fmt(delta,5)}.`,t,'δ '+fmt(delta,5),'∂L/∂U '+fmt(du,5))
 const old=du
 du+=delta*h[t]
 add(3,`Cộng đóng góp của ô ${t+1}. ${fmt(old,5)} + ${fmt(delta,5)} × ${fmt(h[t],5)} ≈ ${fmt(du,5)}.`,t,'δ '+fmt(delta,5),'∂L/∂U '+fmt(du,5))
 g=u*delta
 add(4,`Truyền về h${t}. g = ${fmt(u)} × ${fmt(delta,5)} ≈ ${fmt(g,5)}.`+(t?'':' Đã cộng đủ ba lần dùng U.'),t,'g'+t+' '+fmt(g,5),'∂L/∂U '+fmt(du,5))
 }
 out.at(-1).state.du=du
 }
 return out
}
const rnnTheory='Trải mạng theo thời gian tạo một đồ thị không chu trình. Cùng ma trận W nhân đầu vào và U nhân trạng thái trước ở mọi vị trí. Với xₜ có d chiều và hₜ có m chiều, W có kích thước m × d, U có kích thước m × m. Một bước tốn O(md + m²). Phòng thực hành dùng một chiều, W = 1, b = 0, h₀ = 0 và chỉ đọc h₃.\n'
lessons[143]={
 family:recurrent,title:'RNN và hàm tanh',alias:'Elman vanilla recurrent neural network mạng nơ ron hồi quy trạng thái ẩn chuỗi thời gian',
 intro:'Một cảm biến gửi ba số. Sau lần đọc cuối, mạng còn giữ được bao nhiêu thông tin từ lần đầu?',
 steps:['Trải cùng một ô nhớ thành ba vị trí.','Cộng tín hiệu mới với U lần bộ nhớ cũ rồi dùng tanh.','So sánh dự báo cuối với giá trị đích 0,5.'],
 code:['h₀ = 0, W = 1, b = 0','aₜ = Wxₜ + Uhₜ₋₁ + b','hₜ = tanh(aₜ)','L = ½(h₃ − 0,5)²'],
 detail:rnnTheory+'Hàm tanh đưa mỗi thành phần vào khoảng (−1,1). Đạo hàm 1−h² gần 0 ở vùng bão hòa, vì thế tín hiệu quá lớn có thể che mất khác biệt nhỏ giữa các đầu vào. Nếu U = 0, đầu ra cuối chỉ phụ thuộc x₃. Khi U âm, tác động từ quá khứ có thể đổi dấu qua từng bước.\nỞ bài toán phân loại từng từ, ta đọc một phân phối nhãn từ mỗi hₜ. Trong dự báo, chỉ dùng các quan sát đã có trước thời điểm cần dự đoán. Hãy đặt U = 0 rồi thay x₁ để kiểm tra phụ thuộc theo thời gian.'
 +example('với x = (1, −0,5, 0,75) và U = 0,8.','a₁ = 1+0,8×0 = 1. Suy ra h₁ = tanh(1) ≈ 0,76159.','a₂ ≈ −0,5+0,8×0,76159 = 0,10927. Vậy h₂ ≈ 0,10884.','a₃ ≈ 0,75+0,8×0,10884 = 0,83707. Dự báo h₃ ≈ 0,68426 nên L ≈ 0,01698.','Elman (1990), Finding Structure in Time'),
 quiz:['Nếu U = 0 và chỉ tăng x₁, h₃ thay đổi thế nào?',['Tăng','Giữ nguyên','Giảm'],1,'Khi U bằng 0, h₃ = tanh(x₃). Không có đường truyền từ x₁ đến h₃.'],
 params:traceParams(),sim:p=>recurrentTrace(p,false)
}
lessons[144]={
 family:recurrent,title:'Lan truyền ngược theo thời gian',alias:'BPTT backpropagation through time vanishing exploding gradient gradient clipping',
 intro:'Một trọng số được dùng ba lần. Khi cập nhật nó, ta cộng những đạo hàm nào từ quá khứ?',
 steps:['Lưu trạng thái trong lượt tiến.','Đi từ cuối về đầu, nhân gradient với đạo hàm tanh.','Cộng đóng góp của từng lần dùng U trước khi cập nhật.'],
 code:['hₜ = tanh(xₜ + Uhₜ₋₁)','g₃ = h₃ − 0,5, D = 0','δₜ = gₜ(1 − hₜ²)','D ← D + δₜhₜ₋₁','gₜ₋₁ = Uδₜ'],
 detail:rnnTheory+'Với L = ½(h₃−0,5)², ký hiệu gₜ = ∂L/∂hₜ và δₜ = ∂L/∂aₜ, trong đó aₜ là đầu vào của tanh. Quy tắc dây chuyền cho gₜ₋₁ = Uδₜ. Vì U được chia sẻ, ∂L/∂U là tổng các đạo hàm cục bộ δₜhₜ₋₁. Với vectơ, đóng góp này là tích ngoài δₜhₜ₋₁ᵀ và tín hiệu truyền lùi là Uᵀδₜ.\nTích nhiều thừa số U(1−hₜ²) có thể tắt dần hoặc bùng nổ. Cắt chuẩn gradient giúp hạn chế bước cập nhật quá lớn. BPTT rút gọn chỉ truyền lùi trong cửa sổ hữu hạn, tiết kiệm bộ nhớ nhưng bỏ các đường đạo hàm dài hơn cửa sổ.'
 +example('từ lượt tiến có h = (0,76159, 0,10884, 0,68426), U = 0,8.','g₃ ≈ 0,18426, δ₃ ≈ 0,18426×(1−0,68426²) ≈ 0,09799. Đóng góp cuối ≈ 0,01067.','g₂ ≈ 0,8×0,09799 = 0,07839. δ₂ ≈ 0,07746. Cộng 0,07746×0,76159 được D ≈ 0,06966.','δ₁ ≈ 0,02603 nhân h₀ = 0. Với tốc độ học 0,1, U mới ≈ 0,8−0,1×0,06966 = 0,79303.','Werbos (1990), Backpropagation Through Time'),
 quiz:['Vì sao ô đầu đóng góp trực tiếp bằng 0 vào ∂L/∂U?',['δ₁ luôn bằng 0','U không được chia sẻ','h₀ bằng 0'],2,'Đạo hàm cục bộ là δ₁h₀. Tín hiệu δ₁ vẫn có thể khác 0 và dùng để học W.'],
 params:traceParams(),sim:p=>recurrentTrace(p,true)
}
models[143]=models[144]=(d,p,k,f)=>{
 const {t,h,grad,back}=f.state
 stage(d,'Kéo đĩa x lên hoặc xuống để đổi tín hiệu ở từng thời điểm.')
 for(const [i,x] of xs.entries()){
 const a=t===i,b=back&&f.line>0,v=h[i+1]
 input(d,p,'x'+(i+1),x,2.02,'x'+(i+1))
 arrow(d,[x,.3,1.8],[x,.3,.2],a?gold:ice)
 if(i)arrow(d,[xs[i-1],.54,back?0:-2],[x,.54,0],a&&!b?gold:ice,.083)
 chip(d,x,back?0:-2,'h'+(i+1)+' '+fmt(v),v==null?muted:v<0?purple:blue,a&&(back||f.line>=2),.36+.36*Math.abs(v||0))
 if(back){
 if(i)arrow(d,[x,.44,-2],[xs[i-1],.44,-2],a&&b?gold:muted,.08)
 arrow(d,[x,.3,-.12],[x,.3,-1.89],b&&a?orange:muted)
 chip(d,x,-2,'δ'+(i+1)+' '+fmt(grad[i],4),grad[i]==null?muted:orange,a&&b,.39,2.18)
 }else{
 const z=seq(p)[i]+p.u*h[i]
 arrow(d,[x,.28,-.23],[x,.27,-1.92],a?gold:muted)
 chip(d,x,0,'a'+(i+1)+' '+fmt(i<=t?z:null),i<=t?teal:muted,a&&f.line===1,.4)
 }
 }
 tag(d,0,2.5,-2.25,back?'BPTT · U = '+fmt(p.u):'tanh · U = '+fmt(p.u),ink,.5)
}
lessons[145]={
 family:recurrent,title:'GRU và hai cổng nhớ',alias:'gated recurrent unit update reset gate RNN cổng đặt lại cập nhật',
 intro:'Một ô GRU có thể giữ nguyên ký ức cũ nhưng đồng thời thử một nội dung thay thế. Hai cổng phối hợp ra sao?',
 steps:['Tính cổng đặt lại r và cổng cập nhật z bằng sigmoid.','Dùng r để chọn phần ký ức đi vào ứng viên.','Trộn ứng viên với trạng thái cũ theo z.'],
 code:['r = σ(x − h)','z = σ(x + h)','n = tanh(x + r h)','h′ = (1−z) h + z n'],
 detail:'Trong GRU, hai cổng sigmoid trả về các hệ số từ 0 đến 1 cho từng chiều ẩn. Mô phỏng dùng vô hướng và chọn trọng số sao cho r = σ(x−h), z = σ(x+h), với σ(a) = 1/(1+e⁻ᵃ). Trong mạng đầy đủ, mỗi cổng có ma trận riêng nhân x và h cùng một độ lệch.\nCổng r gần 0 cho phép tính ứng viên n gần như chỉ từ đầu vào x. Theo quy ước ở đây z là tỉ lệ dành cho ứng viên. Một số thư viện đặt z trước h cũ, nên cần kiểm tra phương trình khi so sánh trọng số. Phép nhân giữa cổng và trạng thái là theo từng phần tử.\nKhi z gần 0, đường truyền trực tiếp từ h đến h′ có hệ số gần 1, giúp duy trì ký ức. Đạo hàm đầy đủ còn có các hạng do r và z cũng phụ thuộc h. Thử kéo h lên khi x cố định để quan sát hai cổng đổi theo hai chiều.'
 +example('với đầu vào x = 0,5 và h cũ = −0,2.','r = σ(0,5−(−0,2)) ≈ 0,66819. z = σ(0,5−0,2) ≈ 0,57444.','r h ≈ −0,13364. Ứng viên n = tanh(0,5−0,13364) ≈ 0,35081.','h′ ≈ 0,42556×(−0,2) + 0,57444×0,35081 ≈ 0,11641. Kết quả nằm giữa h và n.','Cho và cộng sự (2014), Learning Phrase Representations using RNN Encoder–Decoder'),
 quiz:['Theo quy ước của bài, nếu z tiến về 0 thì h′ tiến về đâu?',['h cũ','Ứng viên n','Luôn bằng 0'],0,'Hệ số của h là 1−z, tiến tới 1. Cổng r vẫn có thể thay đổi ứng viên.'],
 params:[slider('x','Đầu vào x',-2,2,.5,.1),slider('h','Nhớ cũ h',-1,1,-.2,.1)],
 sim({x,h}){
 const r=sigmoid(x-h),z=sigmoid(x+h),n=tanh(x+r*h),v=(1-z)*h+z*n
 const lines=[`Đặt lại. r = σ(${fmt(x)} − (${fmt(h)})) ≈ ${fmt(r,5)}.`,`Cập nhật. z = σ(${fmt(x)} + (${fmt(h)})) ≈ ${fmt(z,5)}. Phần giữ lại ≈ ${fmt(1-z,5)}.`,`Ứng viên n = tanh(${fmt(x)} + ${fmt(r)} × (${fmt(h)})) ≈ ${fmt(n,5)}.`,`h′ ≈ ${fmt(1-z)} × (${fmt(h)}) + ${fmt(z)} × (${fmt(n)}) ≈ ${fmt(v,5)}.`]
 return lines.map((msg,i)=>snap(i,msg,{r,z,n,v},'r '+fmt(r),i?'z '+fmt(z):'h '+fmt(h),i===3?'h′ '+fmt(v,5):i===2?'n '+fmt(n):'x '+fmt(x)))
 }
}
models[145]=(d,p,k,f)=>{
 stage(d,'Kéo x hoặc h theo chiều dọc. Chiều cao cổng biểu diễn độ mở.')
 const {r,z,n,v}=f.state
 for(const x of [-4.35,-1.35])for(const w of [-4.35,-1.35])arrow(d,[x,.32,2],[w,.45,-.67],k===(w<-3?0:1)?gold:muted)
 input(d,p,'x',-4.35,2,'x',1,.1,2)
 input(d,p,'h',-1.35,2,'h',1,.1)
 for(const [i,w] of [-4.35,-1.35].entries()){
 const q=i?z:r,h=.35+1.6*q
 d.cyl(w,.12,-.8,.85,.22,navy)
 d.cyl(w,.2+h/2,-.8,.63,h,i?purple:blue)
 d.cyl(w,.22+h,-.8,.72,.16,k===i?gold:ice)
 tag(d,w,.7+h,-.8,(i?'z ':'r ')+fmt(k>=i?q:null))
 tag(d,w,2.69,-2.25,i?'Cập nhật':'Đặt lại',ink,.48)
 }
 arrow(d,[-4.35,.33,-1.13],[-4.35,.33,-2.12],ice)
 arrow(d,[-4.35,.33,-2.12],[1.56,.33,-2.12],k===2?gold:ice)
 arrow(d,[-1.35,.45,-.8],[4.14,.45,.52],k===3?gold:ice)
 arrow(d,[1.56,.45,-2.12],[4.14,.45,.52],k===3?gold:mint)
 arrow(d,[-1.35,.32,2],[4.14,.32,.52],k===3?gold:ice)
 chip(d,1.56,-2.12,'n '+fmt(k>=2?n:null),teal,k===2,.54,2.13)
 chip(d,4.14,.52,'h′ '+fmt(k===3?v:null),orange,k===3,.86,2.24)
 tag(d,1.6,.84,1.78,'1 − z '+fmt(k>=1?1-z:null))
 tag(d,2.31,2.28,-2.15,'n = tanh(x + r h)')
}
lessons[146]={
 family:recurrent,title:'RNN hai chiều',alias:'bidirectional RNN BiRNN BRNN forward backward tagging gán nhãn chuỗi',
 intro:'Để gán nhãn cho một từ ở giữa câu, ta có thể đọc cả phần trước lẫn phần sau. Điều này thay đổi dự đoán thế nào?',
 steps:['Quét từ trái sang phải để mã hóa tiền tố.','Quét độc lập từ phải sang trái để mã hóa hậu tố.','Ghép hai trạng thái cùng vị trí và phân loại.'],
 code:['f₀ = 0, b₄ = 0','fₜ = tanh(xₜ + U fₜ₋₁)','bₜ = tanh(xₜ + U bₜ₊₁)','c₂ = [f₂, b₂]','P(y₂ = 1) = σ(f₂ + b₂)'],
 detail:'RNN hai chiều có hai mạng hồi tiếp độc lập chạy ngược hướng. Với m chiều mỗi hướng, biểu diễn cₜ sau nối có 2m chiều. Dù thứ tự xử lý khác nhau, hai dãy đầu ra phải thẳng hàng theo vị trí gốc khi ghép. Hai lượt đều là tính xuôi của mô hình. Việc lấy đạo hàm để học các tham số là bước riêng.\nBài thực hành dùng cùng giá trị U cho hai hướng để dễ so sánh, xₜ là đặc trưng một chiều của từ và đầu phân loại có trọng số (1,1). Thông thường hai bộ trọng số khác nhau. Biểu diễn tại vị trí 2 biết x₃ qua nhánh ngược nên thích hợp gán nhãn câu hoàn chỉnh. Khi dự báo trực tuyến, đọc tương lai như vậy sẽ gây rò rỉ dữ liệu.\nKéo x₃ từ dương sang âm. Hãy dự đoán nhánh nào của c₂ giữ nguyên và giải thích bằng tập chỉ số ở mỗi truy hồi.'
 +example('với ba đặc trưng (1, −0,5, 0,75), U = 0,8.','Nhánh thuận có f₁ = tanh(1) ≈ 0,76159 và f₂ = tanh(−0,5+0,8f₁) ≈ 0,10884.','Nhánh ngược có b₃ = tanh(0,75) ≈ 0,63515 và b₂ = tanh(−0,5+0,8b₃) ≈ 0,00812.','Nối c₂ ≈ (0,10884, 0,00812). Điểm lớp dương là 0,11696, xác suất σ(0,11696) ≈ 0,52921.','Schuster và Paliwal (1997), Bidirectional Recurrent Neural Networks'),
 quiz:['Khi chỉ sửa x₃, đại lượng nào chắc chắn giữ nguyên?',['b₂','f₂','b₃'],1,'f₂ chỉ đọc x₁ và x₂ trong lượt thuận. Nhánh ngược tại vị trí 2 đã đọc x₃.'],
 params:traceParams(),
 sim(p){
 const x=seq(p),u=p.u,F=[0],B=[null,null,null,null,0],out=[]
 const add=(line,msg,t,...s)=>out.push(snap(line,msg,{F:[...F],B:[...B],t},...s))
 add(0,'Hàng sau chạy sang phải từ f₀ = 0. Hàng trước chạy sang trái từ b₄ = 0. Cùng đọc ba đĩa ở giữa.',0,'U '+fmt(u),'T = 3')
 for(const rev of [false,true]){
 const h=rev?B:F,prefix=rev?'b':'f'
 for(const t of rev?[3,2,1]:[1,2,3]){
 const prev=h[t+(rev?1:-1)]
 h[t]=tanh(x[t-1]+u*prev)
 add(rev?2:1,`${rev?'Ngược':'Thuận'}. ${prefix}${t} = tanh(${fmt(x[t-1])} + ${fmt(u)} × ${fmt(prev)}) ≈ ${fmt(h[t],5)}.`,t,'t '+t,prefix+t+' '+fmt(h[t],5))
 }
 }
 const c=F[2]+B[2]
 add(3,`Nối c₂ ≈ ${vec([F[2],B[2]],5)}. Hai thành phần giữ riêng thông tin từ hai hướng.`,2,'f₂ '+fmt(F[2],5),'b₂ '+fmt(B[2],5))
 add(4,`Xác suất lớp 1 tại vị trí 2 là σ(${fmt(F[2])} + ${fmt(B[2])}) ≈ ${fmt(sigmoid(c),5)}.`,2,'Điểm '+fmt(c),'P '+fmt(sigmoid(c),5))
 return out
 }
}
models[146]=(d,p,k,f)=>{
 stage(d,'Kéo x₃ lên hoặc xuống rồi so sánh f₂ với b₂.',48)
 const {F,B,t}=f.state
 for(const [i,x] of xs.entries()){
 input(d,p,'x'+(i+1),x,0,'x'+(i+1))
 for(const b of [0,1]){
 const z=b?2:-2,a=f.line>=3?i===1:f.line===1+b&&i===t-1,v=(b?B:F)[i+1]
 if(i!==2-b*2)arrow(d,[x,.39,z],[xs[i+1-2*b],.39,z],f.line===1+b?gold:ice,.078)
 arrow(d,[x,.23,0],[x,.34,z],a?gold:muted)
 chip(d,x,z,(b?'b':'f')+(i+1)+' '+fmt(v),v==null?muted:b?teal:blue,a,.47)
 }
 }
 tag(d,0,2.58,-2.16,f.line<3?'Hai hướng · U = '+fmt(p.u):f.line===3?'Nối tại vị trí 2':'P = '+fmt(sigmoid(F[2]+B[2]),5),ink,.5)
}
lessons[147]={
 family:recurrent,title:'Seq2Seq với attention',alias:'encoder decoder cross attention Luong alignment dịch máy căn chỉnh chuỗi',
 intro:'Mỗi lần sinh một từ, bộ giải mã nhìn lại câu nguồn. Từ nào của câu nguồn đóng góp nhiều nhất cho lần sinh kế tiếp?',
 steps:['Dùng trạng thái giải mã chấm điểm từng vị trí nguồn.','Chuẩn hóa và trộn các trạng thái nguồn.','Cập nhật bộ giải mã rồi đưa từ vừa sinh vào lượt sau.'],
 code:['eᵢ = sₜ₋₁ hᵢ','α = softmax(e)','cₜ = Σᵢ αᵢ hᵢ','sₜ = tanh(0,5sₜ₋₁ + cₜ + vₜ₋₁)','P(A) = σ(2sₜ), P(B) = 1 − P(A)'],
 detail:'Mô hình chuỗi sang chuỗi phân rã xác suất câu đích thành tích các xác suất của từng từ khi đã biết nguồn và tiền tố đích. Bộ mã hóa tạo một trạng thái hᵢ cho mỗi từ nguồn. Ở đây ta bắt đầu từ ba trạng thái đã tính, dùng truy vấn s trước đó và điểm tích vô hướng. Khóa và giá trị cùng là hᵢ.\nỞ mỗi bước, softmax chuẩn hóa theo các vị trí nguồn hợp lệ. Tổng trọng số bằng 1 nên ngữ cảnh vô hướng nằm giữa hai cực trị của h. Nếu truy vấn bằng 0 thì ba trọng số đều bằng 1/3. Chi phí đối chiếu nguồn dài S với đích dài T là O(STd) cho chiều khóa d.\nMô phỏng sinh đúng hai ký hiệu, chọn A khi hòa, với vectơ đầu câu bằng 0, A được mã hóa 0,2 và B là −0,2. Lúc huấn luyện có thể cấp từ đích thật ở bước trước. Khi suy diễn phải dùng ký hiệu đã sinh nên một lỗi có thể ảnh hưởng cả phần sau.'
 +example('với h = (0,2, 0,6, −0,4), s₀ = 0,5.','Điểm ở lượt đầu là (0,1, 0,3, −0,2). Mũ hóa rồi chia cho tổng thu α ≈ (0,33758, 0,41233, 0,25009).','c₁ ≈ 0,33758×0,2+0,41233×0,6−0,25009×0,4 = 0,21488. Do đó s₁ = tanh(0,25+c₁) ≈ 0,43405.','P(A) = σ(0,86810) ≈ 0,70435. Chọn A và cấp 0,2 cho bước hai. Trọng số mới cho c₂ ≈ 0,20453 và s₂ ≈ 0,55221.','Luong, Pham và Manning (2015), Effective Approaches to Attention-based Neural Machine Translation'),
 quiz:['Ba điểm attention đều bằng 0 thì c bằng gì?',['Tổng ba h','Luôn bằng 0','Trung bình ba h'],2,'Mỗi số mũ bằng 1. Chia đều trọng số cho ba vị trí nên c bằng trung bình cộng.'],
 params:[slider('s','s₀',-1,1,.5,.1),slider('b','h₂',-1,1,.6,.1),slider('a','h₁',-1,1,.2,.1,true),slider('c','h₃',-1,1,-.4,.1,true)],
 sim(p){
 const h=[p.a,p.b,p.c],out=[]
 let s=p.s,v=0,text=''
 for(let t=1;t<=2;t++){
 const q=s,e=h.map(x=>x*q),a=softmax(e),c=dot(h,a)
 const add=(line,msg,stat)=>out.push(snap(line,msg,{q,a,c,s,text,t},'Lượt '+t,'q '+fmt(q),stat))
 add(0,`Lấy s = ${fmt(q)} nhân từng hᵢ. Điểm nguồn e ≈ ${vec(e)}.`,'Đích '+(text||'∅'))
 add(1,`α = softmax(e) ≈ ${vec(a,4)}. Tổng α = 1.`,'α lớn nhất '+fmt(Math.max(...a)))
 add(2,`c ≈ ${a.map((w,i)=>fmt(w)+'×('+fmt(h[i])+')').join(' + ')} ≈ ${fmt(c,5)}.`,'c '+fmt(c,5))
 s=tanh(.5*q+c+v)
 add(3,`s${t} = tanh(0,5 × ${fmt(q)} + ${fmt(c)} + ${fmt(v)}) ≈ ${fmt(s,5)}.`,'s '+fmt(s,5))
 const prob=sigmoid(2*s)
 text+=prob>=.5?'A':'B';v=prob>=.5?.2:-.2
 add(4,`P(A) = σ(2 × ${fmt(s)}) ≈ ${fmt(prob,5)}. Chọn ${text.at(-1)}. Đích hiện tại là ${text}.`,'Đích '+text)
 }
 return out
 }
}
models[147]=(d,p,k,f)=>{
 stage(d,'Kéo h₁, h₂ hoặc h₃ lên xuống để phân phối lại độ chú ý.',43)
 const {a,c,q,s,t,text}=f.state
 for(const [i,x] of xs.entries()){
 const h=.24+a[i]*1.42
 input(d,p,['a','b','c'][i],x,-2.14,'h'+(i+1),1,.1)
 arrow(d,[x,.26,-2],[x,.25,-.14],ice)
 arrow(d,[x,.24,0],[0,.32,2],f.line>=2?gold:ice,.025+a[i]*.19)
 d.cyl(x,h/2,0,.65,h,blue)
 d.cyl(x,h,0,.70,.14,a[i]===Math.max(...a)?gold:mint)
 tag(d,x,h+.46,0,'α '+fmt(f.line?a[i]:null))
 }
 arrow(d,[-4,.41,2],[0,.41,2],ice)
 arrow(d,[0,.41,2],[4,.41,2],f.line>=3?gold:ice)
 chip(d,-4,2,'q '+fmt(q),purple,f.line===0)
 chip(d,0,2,'c '+fmt(f.line>=2?c:null),teal,f.line===2)
 chip(d,4,2,'s'+t+' '+fmt(f.line>=3?s:null),orange,f.line>=3)
 tag(d,0,2.44,-2.25,'Giải mã '+t+' · Đích '+(text||'∅'),ink,.52)
}
lessons[148]={
 family:transformers,title:'Word2Vec và lấy mẫu âm',alias:'skip-gram with negative sampling SGNS embedding từ vựng nhúng từ',
 intro:'Với từ trung tâm “đọc”, ta muốn kéo “sách” lại gần và giảm điểm của hai từ nhiễu. Một bước học đổi các vectơ ra sao?',
 steps:['So từ trung tâm với một từ thật và hai mẫu âm.','Tính xác suất nhị phân, mất mát và gradient cho từng cặp.','Cập nhật đồng thời cả hai bảng nhúng.'],
 code:['sᵢ = vᵀuᵢ, pᵢ = σ(sᵢ)','Lᵢ = −ln σ((2yᵢ−1)sᵢ)','gᵥ = Σᵢ(pᵢ−yᵢ)uᵢ','v′ = v − ηgᵥ, uᵢ′ = uᵢ − η(pᵢ−yᵢ)v','L′ = Σᵢ Lᵢ(v′, uᵢ′)'],
 detail:'Skip-gram học một bảng vectơ trung tâm v và một bảng vectơ ngữ cảnh u. Mỗi cặp thật trong cửa sổ gắn nhãn 1. Với mỗi cặp đó, ta rút K ngữ cảnh nhiễu gắn nhãn 0, thường từ tần suất unigram lũy thừa 3/4 rồi chuẩn hóa. Ví dụ giữ hai mẫu âm cố định để có thể lặp lại phép tính.\nMỗi cặp có một hồi quy logistic riêng. Ba xác suất ở đây không cần cộng thành 1. Mục tiêu SGNS phân biệt dữ liệu với nhiễu, khác với cực đại hóa hợp lý softmax trên từ điển. Chi phí tính điểm một bước là O((K+1)d) với d chiều nhúng.\nMất mát tổng là tổng entropy chéo nhị phân. Đạo hàm theo điểm sᵢ bằng pᵢ−yᵢ. Hãy lưu v và u cũ trước khi tính cả hai cập nhật. Nếu sửa v ngay trước khi tính gradient u, ta đã đổi quy tắc tối ưu.'
 +example('với v đọc = (1, 0,5), u sách = (0,5, 1), u mưa = (−1, 0), u đá = (0, −1).','Tích vô hướng bằng 1, −1 và −0,5. Sigmoid cho p ≈ (0,73106, 0,26894, 0,37754).','L = −2 ln σ(1) − ln σ(0,5) ≈ 1,10060. Các sai số p−y là −0,26894, 0,26894 và 0,37754.','gᵥ ≈ (−0,40341, −0,64648). Với η = 0,2, v′ ≈ (1,08068, 0,62930) và u′ sách ≈ (0,55379, 1,02689).','Mikolov và cộng sự (2013), Distributed Representations of Words and Phrases and their Compositionality'),
 quiz:['Với một mẫu âm, đạo hàm của mất mát theo điểm s là gì?',['σ(s)','σ(s) − 1','−σ(s)'],0,'Nhãn mẫu âm y = 0 nên p−y = σ(s). Hạ gradient trực tiếp theo s sẽ giảm điểm.'],
 params:[slider('x','v₁ đọc',-2,2,1,.1),slider('lr','η',.05,1,.2,.05)],
 sim(p){
 const v=[p.x,.5],U=[[.5,1],[-1,0],[0,-1]],words=['sách','mưa','đá'],out=[],g=[0,0]
 const logits=U.map(u=>dot(v,u)),probs=logits.map(sigmoid),err=probs.map((q,i)=>q-(i===0?1:0))
 let loss=0
 for(const i of indices){
 const state={v,probs,i,U}
 out.push(snap(0,`“${words[i]}”. ${vec(v)} · ${vec(U[i])} = ${fmt(logits[i])}. Sigmoid cho ${fmt(probs[i],5)}.`,state,'y '+(i?0:1),'p '+fmt(probs[i],5)))
 const q=i?1-probs[i]:probs[i],L=-Math.log(q)
 loss+=L
 out.push(snap(1,`−ln(${fmt(q,5)}) ≈ ${fmt(L,5)}. Sai số p − y ≈ ${fmt(err[i],5)}.`,state,'L cộng dồn '+fmt(loss,5)))
 for(const j of [0,1])g[j]+=err[i]*U[i][j]
 out.push(snap(2,`Cộng ${fmt(err[i])} × ${vec(U[i])} vào gradient trung tâm. gᵥ ≈ ${vec(g,5)}.`,state,'g₁ '+fmt(g[0]),'g₂ '+fmt(g[1])))
 }
 const newV=v.map((w,i)=>w-p.lr*g[i]),newU=U.map((u,i)=>u.map((w,j)=>w-p.lr*err[i]*v[j]))
 const updated=newU.map(u=>sigmoid(dot(newV,u))),newLoss=-sum(updated.map((q,i)=>Math.log(i?1-q:q)))
 const state={v:newV,U:newU,probs:updated,i:-1,loss,newLoss}
 out.push(snap(3,`η = ${fmt(p.lr)}. Cập nhật đồng thời v′ ≈ ${vec(newV,5)}, u′ sách ≈ ${vec(newU[0],5)}.`,state,'η '+fmt(p.lr),'L cũ '+fmt(loss,5)))
 out.push(snap(4,`Tính lại trên cùng ba cặp. L từ ${fmt(loss,5)} thành ${fmt(newLoss,5)}. P(cặp thật | đọc, sách) ≈ ${fmt(updated[0],5)}.`,state,'L cũ '+fmt(loss,5),'L mới '+fmt(newLoss,5)))
 return out
 }
}
models[148]=(d,p,k,f)=>{
 stage(d,'Kéo núm vàng để đổi tọa độ thứ nhất của vectơ “đọc”.',36,1)
 const {v,probs,i}=f.state
 for(const [j,x] of xs.entries()){
 const h=.28+probs[j]*1.95,active=j===i||i<0
 arrow(d,[0,.37,.62],[x,.35,-1.55],active?gold:ice,active?.096:.046)
 d.cyl(x,.1,-1.64,.79,.2,navy)
 d.cyl(x,.19+h/2,-1.64,.66,h,j?orange:mint)
 d.cyl(x,.21+h,-1.64,.73,.16,active?gold:ice)
 tag(d,x,.69+h,-1.64,['+ sách','− mưa','− đá'][j]+' '+fmt(probs[j]),j?red:teal)
 }
 chip(d,0,.65,'đọc '+vec(v,2),blue,false,.47,3.24)
 rail(d,p,'x',0,2,9.4,'v₁ ban đầu',-2,2,.1)
}
lessons[149]={
 family:transformers,title:'Mã hóa vị trí xoay RoPE',alias:'rotary position embedding RoFormer relative positions positional encodings query key',
 intro:'Hai từ cùng dịch sang phải ba vị trí. Vì sao tích vô hướng giữa truy vấn và khóa vẫn giữ nguyên?',
 steps:['Tách truy vấn và khóa thành các cặp tọa độ.','Xoay mỗi cặp với góc bằng vị trí nhân tần số.','Đối chiếu tích vô hướng với góc lệch tương đối.'],
 code:['θⱼ = 10000^(−2j/d)','q′ = R(mθⱼ) q','k′ = R(nθⱼ) k','q′ᵀ k′ = qᵀ R((n−m)θⱼ) k','(n+c) − (m+c) = n−m'],
 detail:'Trong attention, nội dung và thứ tự đều quan trọng. RoPE áp dụng phép quay lên truy vấn q và khóa k trước khi nhân vô hướng. Với chiều đầu d chẵn, chia d tọa độ thành d/2 cặp. Cặp j có tần số θⱼ với j bắt đầu từ 0. Các cặp chậm hơn biểu diễn biến thiên trên thang vị trí dài hơn.\nR(φ) biến (a,b) thành (a cosφ−b sinφ, a sinφ+b cosφ). Đây là ma trận trực giao nên bảo toàn chuẩn, có chuyển vị bằng R(−φ). Nhân R(mθ)ᵀR(nθ) được R((n−m)θ). Do đó khi giữ nguyên nội dung, phần phụ thuộc vị trí của điểm chỉ còn phụ thuộc khoảng cách có dấu.\nHai mặt số hiển thị cặp đầu tiên j = 0, với q = k = (1,0). Điểm thô là cos(n−m) vì θ₀ = 1 radian mỗi vị trí. Mạng đầy đủ cộng đóng góp của mọi cặp rồi chia √d trước softmax. Do tính tuần hoàn, điểm một cặp không giảm đơn điệu theo khoảng cách.'
 +example('với m = 1, n = 3 và θ₀ = 1 radian.','Xoay q góc 1 radian được (cos 1, sin 1) ≈ (0,54030, 0,84147).','Xoay k góc 3 radian được (−0,98999, 0,14112). Tích vô hướng ≈ 0,54030×(−0,98999)+0,84147×0,14112 = −0,41615.','Dịch cả hai thêm 2 vị trí. Hiệu vẫn là 5−3 = 2, do đó điểm cos 2 ≈ −0,41615.','Su và cộng sự (2021), RoFormer: Enhanced Transformer with Rotary Position Embedding'),
 quiz:['Thêm 2 vào cả m lẫn n và giữ q, k gốc. Điểm RoPE thay đổi thế nào?',['Tăng 2','Giữ nguyên','Đổi dấu'],1,'Cả hai vectơ cùng được quay thêm một góc ở mỗi cặp tọa độ. Tích vô hướng được bảo toàn.'],
 params:[slider('m','Vị trí m',0,6,1),slider('n','Vị trí n',0,6,3)],
 sim({m,n}){
 const rot=a=>[Math.cos(a),Math.sin(a)],q=rot(m),k=rot(n),score=dot(q,k),shift=dot(rot(m+2),rot(n+2))
 const msgs=[`Cặp j = 0 có θ₀ = 1 radian. Hai kim chỉ vị trí m = ${m} và n = ${n}.`,`q′ = (cos ${m}, sin ${m}) ≈ ${vec(q,5)}. Độ dài bằng ${fmt(Math.hypot(...q))}.`,`k′ = (cos ${n}, sin ${n}) ≈ ${vec(k,5)}. Độ dài bằng ${fmt(Math.hypot(...k))}.`,`${fmt(q[0])} × (${fmt(k[0])}) + ${fmt(q[1])} × (${fmt(k[1])}) ≈ ${fmt(score,5)} = cos(${n-m}) sau làm tròn.`,`Dịch thêm 2. Vị trí mới ${m+2} và ${n+2} vẫn lệch ${n-m}. Điểm mới ≈ ${fmt(shift,5)}.`]
 return msgs.map((msg,i)=>snap(i,msg,{q,k,score,shift},'m '+m,'n '+n,i<3?'Δ '+(n-m):'Điểm '+fmt(score,5)))
 }
}
models[149]=(d,p,k,f)=>{
 stage(d,'Kéo đầu kim theo vòng tròn để chọn m hoặc n từ 0 đến 6.',56,.55)
 for(const [i,x] of [-2.94,2.94].entries()){
 const key=i?'n':'m',v=p[key],r=1.79,c=i?mint:gold
 d.cyl(x,.13,0,2.49,.23,navy)
 d.cyl(x,.265,0,2.37,.091,i?teal:blue)
 const pos=(a,l,y=.33)=>[x+l*Math.cos(a),y,-l*Math.sin(a)]
 for(let j=0;j<=6;j++){
 d.line(pos(j,1.94),pos(j,2.22),.052,j===v?gold:white)
 if(j%2===0&&j!==6)tag(d,...pos(j,2.28,.45),''+j,ink,.394)
 }
 d.line(pos(0,-1.86),pos(0,1.86),.021,ice)
 d.line(pos(Math.PI/2,-1.86),pos(Math.PI/2,1.86),.021,ice)
 if(f.line===4)d.line([x,.4,0],pos(v+2,r,.4),.056,white)
 d.line([x,.5,0],pos(v,r,.5),.096,c)
 d.cyl(x,.5,0,.22,.42,orange)
 const g=d.group(...pos(v,r,.52),{name:'Kim '+key,click:()=>d.set(key,(v+1)%7,true),drop:(nx,_,nz)=>{
 const a=Math.atan2(-nz,nx-x)
 const best=[0,1,2,3,4,5,6].reduce((b,u)=>Math.cos(u-a)>Math.cos(b-a)?u:b)
 d.set(key,best,true)
 }})
 d.ball(0,0,0,.275,c,g)
 tag(d,x,1.21,-2.52,(i?'Khóa k · n = ':'Truy vấn q · m = ')+v,ink,.49)
 tag(d,x,.25,2.70,vec(i?f.state.k:f.state.q,4),ink,.44)
 }
 tag(d,0,1.21,-2.52,k===4?'Trắng +2':k===3?'Tích '+fmt(f.state.score):'Δ = '+(p.n-p.m),ink,.42)
}
lessons[150]={
 family:transformers,title:'Attention đa đầu',alias:'multi-head self-attention MHA scaled dot product transformer QKV projection concat',
 intro:'Hai đầu đọc cùng ba token nhưng chú ý tới các vị trí khác nhau. Phép chiếu nào tạo ra khác biệt này?',
 steps:['Mỗi đầu tạo Q, K và V bằng phép chiếu riêng.','Tính softmax trên ba khóa trong từng đầu.','Nối hai kết quả rồi dùng ma trận chiếu đầu ra.'],
 code:['sⱼ = qⱼ Kⱼᵀ / √dₖ','aⱼ = softmax(sⱼ)','zⱼ = aⱼ Vⱼ','z = [z₁, z₂]','o = z Wᴼ'],
 detail:'Cho X gồm ba hàng (1,0), (0,1) và (1,1). Ta tính đầu ra tại hàng 3. Mỗi đầu có dₖ = dᵥ = 1. Đầu 1 dùng cột đầu X làm khóa K₁, cột sau làm giá trị V₁. Đầu 2 đổi vai hai cột. Truy vấn q₁ bằng hệ số a nhân tọa độ thứ nhất của x₃, q₂ bằng b nhân tọa độ thứ hai.\nVới dₖ chiều có phương sai gần 1 và độc lập, phương sai tích vô hướng tăng gần tuyến tính theo dₖ. Chia √dₖ giúp điểm ít đẩy softmax vào vùng bão hòa. Mỗi hàng của mỗi đầu chuẩn hóa độc lập nên các đầu có thể học các quan hệ khác nhau.\nỞ đây Wᴼ có hai hàng (1,1) và (1,−1). Đầu ra là tổng và hiệu của hai đầu. Mạng thực học cả Wᴼ cùng các phép chiếu Q, K, V. Với H đầu, chiều mỗi đầu d/H và T token, phép tính điểm đầy đủ tốn O(T²d), còn việc lưu tất cả trọng số cần O(HT²) phần tử.'
 +example('với q₁ = 1, q₂ = −1.','Đầu 1 có điểm (1,0,1), trọng số ≈ (0,42232, 0,15536, 0,42232). Tích với V₁ = (0,1,1) cho z₁ ≈ 0,57768.','Đầu 2 có điểm (0,−1,−1), trọng số ≈ (0,57612, 0,21194, 0,21194). Với V₂ = (1,0,1), z₂ ≈ 0,78806.','Nối hai đầu, nhân Wᴼ thu (0,57768+0,78806, 0,57768−0,78806) ≈ (1,36574, −0,21038).','Vaswani và cộng sự (2017), Attention Is All You Need, mục 3.2'),
 quiz:['Đặt cả hai truy vấn bằng 0. Mỗi đầu sẽ trả về giá trị nào?',['0','1/3','2/3'],2,'Softmax cho ba trọng số bằng 1/3. Mỗi cột giá trị chứa hai số 1 và một số 0.'],
 params:[slider('a','q₁',-3,3,1,.25),slider('b','q₂',-3,3,-1,.25)],
 sim(p){
 const K=[[1,0,1],[0,1,1]],q=[p.a,p.b],out=[],A=[],Z=[]
 const add=(line,msg,j,o)=>out.push(snap(line,msg,{j,A:[...A],Z:[...Z],o},'z₁ '+fmt(Z[0]),'z₂ '+fmt(Z[1]),j<0?'Chiếu':'Đầu '+(j+1)))
 for(const j of [0,1]){
 const e=K[j].map(w=>q[j]*w)
 add(0,`Đầu ${j+1}. Điểm = ${fmt(q[j])} × ${vec(K[j])} / √1 = ${vec(e)}.`,j)
 A.push(softmax(e))
 add(1,`Đầu ${j+1}. Chuẩn hóa ba khóa được ${vec(A[j],5)}. Tổng bằng 1.`,j)
 Z.push(dot(A[j],K[1-j]))
 add(2,`Đầu ${j+1}. Nhân các trọng số với V = ${vec(K[1-j])} rồi cộng được z ≈ ${fmt(Z[j],5)}.`,j)
 }
 const o=[sum(Z),Z[0]-Z[1]]
 add(3,`Ghép hai đầu thành vectơ hàng z ≈ ${vec(Z,5)}.`,-1)
 add(4,`Nhân Wᴼ. Tổng ${fmt(Z[0])} + ${fmt(Z[1])} ≈ ${fmt(o[0],5)}, hiệu ≈ ${fmt(o[1],5)}.`,-1,o)
 return out
 }
}
models[150]=(d,p,k,f)=>{
 stage(d,'Kéo núm vàng của từng đầu để thay đổi truy vấn riêng.',38,.83)
 const {A,Z,j,o}=f.state
 for(const [i,x] of [-2.95,2.95].entries()){
 const weights=A[i]||softmax(i?[0,p.b,p.b]:[p.a,0,p.a])
 for(const r of indices){
 const X=x+(r-1)*1.73,h=.24+weights[r]*1.7
 d.cyl(X,h/2,-1.61,.52,h,i?purple:blue)
 d.cyl(X,h,-1.61,.59,.14,weights[r]===Math.max(...weights)?gold:mint)
 tag(d,X,h+.43,-1.61,fmt(weights[r]),ink,.425)
 arrow(d,[X,.23,-1.42],[x,.34,.48],j===i?gold:ice,.037+weights[r]*.091)
 }
 chip(d,x,.52,(o?'o':'z')+(i+1)+' '+fmt(o?o[i]:Z[i],4),i?purple:blue,i===j,.39,2.2)
 rail(d,p,i?'b':'a',x,1.94,4.18,'q'+(i+1),-3,3,.25)
 }
 tag(d,0,2.89,-2.13,o?'Chiếu · tổng và hiệu':'Trọng số · token 1, 2, 3',ink,.48)
}
// Tiny single-block encoders and decoders. Row i of each matrix is a token position.
const words=['tôi','nghe','nhạc','.']
const plus=(a,b)=>a.map((x,i)=>x+b[i])
function norm(x){
 const mean=sum(x)/x.length,v=sum(x.map(a=>(a-mean)**2))/x.length
 return x.map(a=>(a-mean)/Math.sqrt(v+1e-5))
}
const gelu=x=>.5*x*(1+tanh(Math.sqrt(2/Math.PI)*(x+.044715*x**3)))
function transformer(p,causal){
 const t=p.t-1,src=words.slice(0,3),out=[]
 if(!causal)src[t]='[MASK]'
 const X=indices.map(i=>indices.map(j=>((causal||i!==t)&&i===j?1:0)+(i===j?.2:j===(i+1)%3?.1:0)))
 const H=X.map(norm)
 const scores=H.map(q=>H.map(k=>p.g*dot(q,k)/Math.sqrt(3)))
 const A=scores.map((s,i)=>softmax(s.map((v,j)=>causal&&j>i?-Infinity:v)))
 const context=indices.map(j=>dot(A[t],H.map(h=>h[j])))
 const res=plus(causal?X[t]:H[t],context),fInput=norm(res)
 const ff=fInput.map(v=>.5*gelu(v))
 const y=norm(plus(causal?res:fInput,ff))
 const z=causal?y:norm(y.map(gelu))
 const logits=causal?[-.6,...z]:[...z,-.6],probs=softmax(logits),best=probs.indexOf(Math.max(...probs)),target=t+(causal?1:0)
 const loss=-Math.log(probs[target])
 const state={src,t,A,context,y,z,logits,probs,best,loss,target,X,H,scores,res,fInput,ff}
 const add=(line,msg,s)=>out.push(snap(line,msg,state,'Hàng '+(t+1),s,'Đích '+words[target]))
 add(0,`${causal?'Đọc tiền tố đến':'Thay bằng [MASK] tại'} vị trí ${t+1}. Tổng nhúng từ và vị trí x = ${vec(X[t])}.`,causal?'Nhân quả':'Hai chiều')
 add(0,`Chuẩn hóa ba tọa độ. h = ${vec(H[t],4)}. Truy vấn q = ${fmt(p.g)} × h, khóa kⱼ = hⱼ.`,'g '+fmt(p.g))
 for(const j of indices){
 const skip=causal&&j>t
 add(1,skip?`Khóa ${j+1} ở tương lai. Đặt điểm −∞ trước softmax để trọng số chính xác bằng 0.`:`Khóa ${j+1}. Điểm = ${fmt(p.g)} × ${fmt(dot(H[t],H[j]),4)} / √3 ≈ ${fmt(scores[t][j],5)}.`,'Khóa '+(j+1))
 }
 add(1,`Sau softmax trên hàng ${t+1}, trọng số α ≈ ${vec(A[t],5)}. Tổng bằng 1.`,'Σα = 1')
 add(2,`Cộng ba vectơ hⱼ theo trọng số αⱼ. Ngữ cảnh c ≈ ${vec(context,5)}.`,'Trộn V')
 add(2,`Cộng đường tắt được ${vec(res,4)}. Chuẩn hóa cho u ≈ ${vec(fInput,4)}.`,'Cộng dư')
 add(3,`FFN = 0,5 × GELU(u) ≈ ${vec(ff,4)}. Cộng dư và chuẩn hóa cho y ≈ ${vec(y,4)}.`,'FFN')
 add(4,`${causal?'Đầu dự đoán từ kế':'Đầu dự đoán từ che'} cho logits ≈ ${vec(logits,4)}. Thứ tự tôi, nghe, nhạc, dấu chấm.`,'Chiếu')
 add(4,`Softmax ≈ ${vec(probs,4)}. Chọn “${words[best]}”. Mất mát tại đích −ln(${fmt(probs[target],5)}) ≈ ${fmt(loss,5)}.`,'L '+fmt(loss,5))
 return out
}
const tokenParams=causal=>[slider('t',causal?'Tiền tố':'Vị trí che',1,3,2),slider('g','Hệ số Q',-2,2,1,.25)]
const toyBlock='Để tự tính, ta dùng một khối ba chiều, một đầu attention và trọng số minh họa tự đặt. Ba từ “tôi”, “nghe”, “nhạc” lần lượt có vectơ đơn vị e₁, e₂, e₃. Vị trí i thêm 0,2eᵢ + 0,1eᵢ₊₁ với e₄ = e₁. Gọi x là tổng nhúng và h = LN(x). LayerNorm trừ trung bình ba chiều rồi chia căn của phương sai cộng 10⁻⁵.\nTruy vấn qᵢ = g hᵢ, các khóa và giá trị đều là hⱼ. Lấy softmax theo từng hàng sau khi chia điểm cho √3. Cột j là nơi cung cấp thông tin, hàng i là vị trí nhận. Mạng truyền thẳng dùng FFN(u) = 0,5 GELU(u) với xấp xỉ GELU bằng tanh. Mô hình nhỏ cho thấy đường tính toán, không phản ánh chất lượng dự đoán của mô hình đã huấn luyện.\n'
lessons[151]={
 family:transformers,title:'BERT và dự đoán từ bị che',alias:'bidirectional encoder representations transformers masked language modeling MLM bidirectional self attention',
 intro:'Trong câu “tôi [MASK] nhạc”, bộ mã hóa có thể dùng thông tin cả bên trái và bên phải để khôi phục từ bị che.',
 steps:['Thay một từ bằng [MASK] và cộng nhúng vị trí.','Cho mỗi vị trí đọc cả ba khóa, rồi cộng dư và chuẩn hóa.','Tính xác suất từ vựng và mất mát tại ô bị che.'],
 code:['h = LN(E + P), q = gh','A = softmax(QKᵀ / √3)','u = LN(h + A V)','y = LN(u + FFN(u))','p = softmax(MLM(yₜ))'],
 detail:'BERT dùng bộ mã hóa Transformer hai chiều. Mục tiêu mô hình ngôn ngữ có mặt nạ (MLM) yêu cầu dự đoán từ gốc tại những vị trí đã chọn. Trong BERT gốc, 15% vị trí được chọn, trong đó 80% thay bằng [MASK], 10% thay bằng từ ngẫu nhiên và 10% giữ nguyên. Bài này chỉ mô phỏng trường hợp thay bằng [MASK].\n'+toyBlock+'Từ [MASK] có nhúng bằng 0, phần vị trí vẫn còn. Ô [MASK] được phép chú ý cả chính nó. Sau mỗi lớp con, BERT cộng đường tắt rồi chuẩn hóa. Đầu MLM ở đây lấy ba tọa độ LN(GELU(yₜ)) làm điểm ba từ theo thứ tự trên, thêm điểm −0,6 cho dấu chấm. Hàm mất mát là âm log xác suất từ gốc. Thử g = 0 để phân biệt che nội dung với chặn một cạnh attention.'
 +example('với câu “tôi [MASK] nhạc”, đích là “nghe”, g = 1.','Tại vị trí 2, x₂ = (0, 0,2, 0,1) nên h₂ ≈ (−1,2238, 1,2238, 0). Ba điểm sau chia √3 là −1,42964, 1,72946 và −0,12997.','Softmax cho hàng 2 ≈ (0,03544, 0,83457, 0,12999). Trộn ba giá trị được c ≈ (−1,05109, 0,89602, 0,15507). Chuẩn hóa h₂+c cho u ≈ (−1,2656, 1,1793, 0,0863).','Sau FFN, cộng dư và đầu MLM, các điểm là (−0,8096, 1,4090, −0,5994, −0,6). Xác suất “nghe” ≈ 0,72616, do đó L ≈ 0,31998.','Devlin và cộng sự (2019), BERT, mục 3.1'),
 quiz:['Nếu g = 0, ô [MASK] ở giữa dành bao nhiêu trọng số cho từ cuối?',['0','1/3','1/2'],1,'Cả ba khóa đều được phép tham gia. Mọi điểm bằng 0 nên softmax chia đều cho ba vị trí.'],
 params:tokenParams(false),sim:p=>transformer(p,false)
}
lessons[152]={
 family:transformers,title:'GPT và giải mã nhân quả',alias:'causal autoregressive decoder-only Transformer next token prediction language modeling pre-norm GPT-2',
 intro:'GPT dự báo từ kế tiếp mà không đọc trước đáp án. Mặt nạ tam giác chặn những đường truyền nào trong mỗi lớp?',
 steps:['Đặt từ đích lệch sang phải một vị trí.','Chặn mọi khóa j > i trước khi chuẩn hóa hàng i.','Cộng dư qua attention và FFN, rồi dự báo từ tiếp theo.'],
 code:['x = E + P, h = LN(x)','A = softmax(QKᵀ / √3 + M)','r = x + A V, u = LN(r)','y = LN(r + FFN(u))','pₜ₊₁ = softmax(yₜ W + b)'],
 detail:'Mô hình tự hồi quy phân tích P(w₁…wₙ) thành tích P(wₜ | w trước t). Đầu ra tại vị trí i dự báo từ i+1. Ma trận M có 0 nếu j ≤ i và −∞ nếu j > i. Sau softmax, mọi khóa tương lai có trọng số đúng bằng 0. Áp dụng mặt nạ ở từng lớp giúp huấn luyện các vị trí song song mà vẫn giữ điều kiện nhân quả.\n'+toyBlock+'Bài dùng biến thể chuẩn hóa trước như GPT-2. Mỗi lớp con nhận đầu vào đã chuẩn hóa rồi cộng kết quả với nhánh đi tắt. Sau chuẩn hóa cuối, điểm bốn từ “tôi”, “nghe”, “nhạc”, “.” lần lượt là −0,6, y₁, y₂, y₃ của hàng đang đọc. Khi sinh tự do, ta thêm từ vừa chọn vào tiền tố và lặp lại. Có thể lưu khóa và giá trị cũ để tránh tính lại chúng cho mỗi token.\nKéo con trỏ đến hàng 1. Khóa hợp lệ duy nhất là chính vị trí 1 nên xác suất chú ý bằng 1 với mọi g. Hàng 3 vẫn hiện trong bảng để so sánh, nhưng không truyền dữ liệu cho hàng 1.'
 +example('với tiền tố “tôi nghe”, từ kế tiếp là “nhạc”, g = 1.','h₂ ≈ (−0,7971, 1,4102, −0,6131). Sau khi chặn tương lai, ba điểm ở hàng 2 là (−0,866, 1,73199, −∞).','Softmax cho (0,06927, 0,93073, 0). Ngữ cảnh c ≈ (−0,64417, 1,27004, −0,62587). Cộng x₂ = (0, 1,2, 0,1) được r ≈ (−0,64417, 2,47004, −0,52587).','Sau FFN và chuẩn hóa cuối, logits ≈ (−0,6, −0,7402, 1,4137, −0,6735). Xác suất “nhạc” ≈ 0,72803 nên L = −ln(0,72803) ≈ 0,31741.','Radford và cộng sự (2019), Language Models are Unsupervised Multitask Learners, mục 2.3'),
 quiz:['Ở hàng 2, khi g = 0 thì ba trọng số attention là gì?',['(1/2, 1/2, 0)','(1/3, 1/3, 1/3)','(1, 0, 0)'],0,'Chỉ có hai khóa hợp lệ. Hai điểm bằng nhau nên mỗi khóa nhận 1/2. Khóa thứ ba vẫn bị chặn.'],
 params:tokenParams(true),sim:p=>transformer(p,true)
}
function attentionBoard(d,p,k,f,causal){
 stage(d,causal?'Kéo nút vàng dọc các hàng để thay đổi độ dài tiền tố.':'Kéo thẻ vàng dọc các hàng để chuyển vị trí [MASK].',51,.64)
 const {src,A,t,best,probs,X,H,scores,context,fInput,ff,logits}=f.state
 const focus=k>=2&&k<=4?k-2:-1
 const layers=['Nhúng x','Chuẩn hóa h','Điểm s₁','Điểm s₂','Điểm s₃','Trọng số α','Ngữ cảnh c','Đầu vào u','FFN','Logit',causal?'Kế tiếp':'Khôi phục']
 const side=[X[t],H[t],scores[t],scores[t],scores[t],A[t],context,fInput,ff,logits,probs][k]
 tag(d,0,2.45,-2.42,causal?'GPT · mặt nạ nhân quả':'BERT · hai chiều',ink,.5)
 const z=i=>(i-1)*1.65+.33,x=i=>(i-1)*2.32+.07
 d.box(-4.58,.12,.33,.28,.22,4.36,navy)
 for(const i of indices){
 tag(d,x(i),.87,-2.54,src[i],i===t?teal:ink,.47)
 d.box(-.04,.073,z(i),7.08,.144,1.47,i===t?orange:ink)
 for(const j of indices){
 const locked=causal&&j>i,a=A[i][j],hot=i===t&&focus===j,h=.16+.85*a+(hot?.22:0)
 d.box(x(j),.15+h/2,z(i),2.09,h,1.23,locked?navy:i===t?teal:blue)
 d.box(x(j),.17+h,z(i),2.05,.059,1.19,hot?orange:locked?muted:i===t?gold:ice)
 tag(d,x(j),.53+h,z(i),locked?'×':fmt(a),locked?red:hot?red:i===t?teal:ink,.438)
 }
 const g=d.group(-4.58,.36,z(i),{name:'Hàng '+(i+1),drop:(_,y,nz)=>d.set('t',2+(nz-.33)/1.65,true),click:()=>d.set('t',i+1,true)})
 d.cyl(0,0,0,.58,.25,i===t?orange:muted,g)
 d.cyl(0,.18,0,.64,.14,i===t?gold:ice,g)
 tag(d,0,.55,0,causal?'t = '+(i+1):src[i],i===t?teal:ink,.43,g)
 }
 tag(d,-4.58,.87,-2.54,causal?'Tiền tố':'Từ che')
 tag(d,4.69,.87,-2.54,layers[k],ink,.428)
 d.box(4.67,.18,.33,1.81,.34,4.55,navy)
 for(let j=0;j<side.length;j++){
 const wz=side.length===3?z(j):-1.28+j*1.08,hot=k>=9?j===best:j===focus
 const locked=focus>=0&&causal&&j>t
 const value=locked?'−∞':k===10?words[j]+' '+fmt(probs[j]*100,1)+'%':k===9?words[j]+' '+fmt(logits[j],2):fmt(side[j],4)
 d.box(4.67,.422,wz,1.66,.17,.85,hot?gold:muted)
 tag(d,4.67,.87,wz,value,locked?red:hot?teal:ink,.399)
 }
}
models[151]=(d,p,k,f)=>attentionBoard(d,p,k,f,false)
models[152]=(d,p,k,f)=>attentionBoard(d,p,k,f,true)
})()
