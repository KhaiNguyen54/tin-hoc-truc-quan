// Finite constraint problems, inference and knowledge representation.
;(()=>{
const csp='Thỏa mãn ràng buộc',logic='Logic và suy diễn',knowledge='Biểu diễn tri thức'
const slider=(name,label,min,max,value,step=1)=>({name,label,min,max,value,step,slider:true})
const pick=(name,label,options,value=0)=>({name,label,options,value})
const snap=(line,msg,state,...stats)=>({line,msg,state,stats})
const fmt=(x,n=3)=>String(Number(x.toFixed(n))).replace('.',',')
const range=n=>Array.from({length:n},(_,i)=>i)
const setText=a=>a.length?'{'+a.join(', ')+'}':'∅'
const sum=a=>a.reduce((x,y)=>x+y,0)
const worked=(lead,a,b,c,ref)=>'\nVí dụ '+lead+'\nBước 1. '+a+'\nBước 2. '+b+'\nBước 3. '+c+'\nĐọc thêm. '+ref+'.'
const aima='Russell và Norvig, Artificial Intelligence: A Modern Approach, ấn bản 4, chương '
const ink='#133a48',navy='#0e2838',slate='#648390',ice='#9fddec',blue='#237daf',teal='#127765',mint='#6cdbac',red='#b54134',orange='#e98342',gold='#ffcb57',paper='#fff8e6',purple='#9368bb'
const tag=(d,x,y,z,s,c=ink,h=.46,g)=>d.tag(x,y,z,String(s),h,paper,c,g)
function stage(d,hint,el=41,y=.72,yaw=-5){
 d.view(yaw,el,y,13.8)
 d.base()
 d.hint(hint)
}
function arrow(d,a,b,c=ice,r=.064){
 const at=t=>a.map((x,i)=>x+(b[i]-x)*t),dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1
 d.line(a,b,r,c)
 for(const s of [-1,1]){
 const p=at(.54)
 d.line(at(.65),[p[0]+s*.15*dz/l,p[1],p[2]-s*.15*dx/l],r*.87,c)
 }
}
function tile(d,x,z,label,c=blue,w=2,h=.44,lit=false){
 d.box(x,.11,z,w+.14,.2,1.12,navy)
 d.box(x,.2+h/2,z,w,h,1.02,c)
 d.box(x,.24+h,z,w,.10,.96,lit?gold:ice)
 tag(d,x,.6+h,z,label,lit?teal:ink)
}
function knob(d,p,key,x,z,w,label,lo,hi,names,suffix=''){
 const left=x-w/2,v=p[key],px=left+w*(v-lo)/(hi-lo)
 d.box(x,.11,z,w+.59,.20,.64,navy)
 d.box(x,.22,z,w,.045,.12,ice)
 const n=Math.min(10,hi-lo)
 for(let j=0;j<=n;j++)d.box(left+w*j/n,.23,z-.155,.052,.04,.107,paper)
 const g=d.group(px,.35,z,{name:label,drop:nx=>d.set(key,lo+(hi-lo)*(nx-left)/w),click:()=>d.set(key,v>=hi?lo:v+1)})
 d.cyl(0,.01,0,.25,.21,orange,g)
 d.cyl(0,.15,0,.31,.13,gold,g)
 d.box(0,.24,0,.064,.049,.39,ink,g)
 tag(d,x,.18,z+.77,label+' '+(names?names[v]:v)+suffix)
}
const vars=['A','B','C','D'],neighbors=[[1,2],[0,2,3],[0,1],[1]]
const examText='Bốn lớp A, B, C, D cần xếp ca thi. Hai lớp chung sinh viên không được trùng ca. Các cạnh là AB, AC, BC và BD. Miền của B và D là {1, 2}. A và C cùng được dùng ca 3 và một ca sớm s do bạn chọn. Ba chốt trên mỗi bệ tương ứng ba ca từ trái sang phải. Chốt xám là ca đã bị loại.\n'
function schedule(p,forward){
 const initial=[[p.s,3],[1,2],[p.s,3],[1,2]],out=[]
 let tries=0,undos=0
 function search(a,domains){
 const free=range(4).filter(i=>!a[i])
 const nbr=i=>neighbors[i].filter(j=>!a[j])
 const avail=domains.map((row,i)=>a[i]?[a[i]]:forward?row:row.filter(v=>neighbors[i].every(j=>a[j]!==v)))
 const add=(line,msg,i=-1,aa=a,dd=avail)=>out.push(snap(line,msg,{a:aa,D:dd,i,forward,tries,undos},'Đã gán '+aa.filter(Boolean).length+'/4','Thử '+tries,'Lùi '+undos))
 if(!free.length){
 add(4,'Lịch hợp lệ. '+vars.map((v,j)=>v+' = '+a[j]).join(', ')+'. Bốn cạnh đều có hai đầu khác ca.')
 return true
 }
 if(!a.some(Boolean))add(0,`A và C dùng ${setText(initial[0])}. B và D dùng {1, 2}. B có ba láng giềng, nhiều nhất trong đồ thị.`)
 if(forward||p.order===0)free.sort((x,y)=>avail[x].length-avail[y].length||nbr(y).length-nbr(x).length||x-y)
 const i=free[0],name=vars[i],values=[...avail[i]],cost=v=>nbr(i).filter(j=>avail[j].includes(v)).length
 add(forward?0:1,`Chọn ${name}. Miền hợp lệ ${setText(values)}, còn ${nbr(i).length} láng giềng chưa gán.`,i)
 if(!values.length){
 add(3,`Miền của ${name} rỗng. Nhánh này không thể hoàn thành.`,i)
 return false
 }
 if(forward){
 if(!p.order)values.sort((u,v)=>cost(u)-cost(v)||u-v)
 add(1,`Số lựa chọn bị loại nếu gán ${name}. ${values.map(v=>'Ca '+v+' mất '+cost(v)).join(', ')}. Thử ca ${values[0]} trước.`,i)
 }
 for(const v of values){
 const next=[...a];next[i]=v;tries++
 const reduced=avail.map((row,j)=>j===i?[v]:nbr(i).includes(j)?row.filter(w=>w!==v):row)
 const changed=nbr(i).filter(j=>reduced[j].length<avail[j].length)
 add(2,`Gán ${name} = ${v}. ${changed.length?'Miền hợp lệ mới của '+changed.map(j=>vars[j]+' '+setText(reduced[j])).join(', ')+'.':'Các miền khác giữ nguyên.'}`,i,next,reduced)
 const empty=forward&&nbr(i).find(j=>!reduced[j].length)
 if(forward&&empty!==undefined)add(3,`Kiểm tra trước phát hiện ${vars[empty]} không còn ca. Dừng nhánh ngay tại ${name}.`,empty,next,reduced)
 else if(search(next,forward?reduced:initial))return true
 undos++
 add(3,`Hoàn tác ${name} = ${v}. Khôi phục các miền trước lần gán này.`,i)
 }
 return false
 }
 search([0,0,0,0],initial)
 return out
}
lessons[193]={
 formula:'i* = argminᵢ (|Dᵢ|, −degᵢ, i)\nƯu tiên miền nhỏ nhất, rồi bậc lớn nhất trong các biến chưa gán.',
 family:csp,title:'Quay lui với MRV và bậc',alias:'backtracking minimum remaining values degree heuristic variable ordering CSP',
 intro:'Khi lịch thi chưa đầy, nên xếp lớp ít lựa chọn hay lớp có nhiều liên hệ trước? Quan sát lúc một nhánh buộc phải quay lui.',
 steps:['Đếm số ca hợp lệ của từng lớp chưa xếp.','Ưu tiên miền nhỏ nhất, nếu hòa thì chọn bậc còn lại lớn nhất.','Thử ca tăng dần, lùi khi hết lựa chọn.'],
 code:['Dᵢ = các ca còn hợp lệ của i','i = argminᵢ (|Dᵢ|, −bậcᵢ, i)','thử aᵢ = v với v ∈ Dᵢ','nếu thất bại, bỏ aᵢ rồi thử tiếp','trả về lịch đủ và hợp lệ'],
 detail:examText+'MRV chọn biến có ít giá trị hợp lệ nhất để phát hiện bế tắc sớm. Khi hòa, ưu tiên biến liên quan nhiều biến chưa gán nhất. Nếu vẫn hòa, dùng thứ tự chữ cái. Bậc còn lại thay đổi qua từng phép gán. Ở đây ta tính lại miền từ dữ liệu ban đầu tại mỗi lời gọi.\nQuay lui duyệt theo chiều sâu, bảo toàn tính nhất quán của phần đã gán. Hai tiêu chí chỉ đổi thứ tự xét, nên với miền hữu hạn và thử đủ lựa chọn, thuật toán vẫn đầy đủ. Trường hợp xấu có thể cần duyệt O(dⁿ) lá với n biến và không quá d giá trị mỗi biến. Đổi sang thứ tự chữ cái để xem MRV có luôn ít lần thử hơn không.'
 +worked('với ca sớm s = 1 và thứ tự MRV.','Bốn miền cùng có 2 giá trị. Bậc của A, B, C, D lần lượt là 2, 3, 2, 1. Chọn B.','B = 1 buộc cả A lẫn C phải chọn 3. Sau A = 3 thì C rỗng do cạnh AC. Hoàn tác A rồi B.','Thử B = 2. MRV chọn D = 1, tiếp theo A = 1, C = 3. Lịch (1, 2, 3, 1) hợp lệ sau 6 lần thử.',aima+'6'),
 quiz:['Khi hai biến có miền nhỏ nhất bằng nhau, bậc nào được dùng ở đây?',['Số giá trị đã xóa','Số láng giềng chưa gán','Số láng giềng đã gán'],1,'Bậc còn lại đo số liên hệ có thể ảnh hưởng đến những quyết định sau.'],
 params:[slider('s','Ca sớm',1,2,1),pick('order','Chọn biến',['MRV + bậc','A → D'])],sim:p=>schedule(p,false)
}
lessons[194]={
 formula:'c(v) = Σⱼ∈N(i) chưa gán 𝟙[v ∈ Dⱼ]\nv* ∈ argmin c(v)     Dⱼ′ = Dⱼ ∖ {v*}',
 family:csp,title:'Kiểm tra trước và LCV',alias:'forward checking least constraining value LCV CSP domain pruning',
 intro:'Hai ca đều hợp lệ cho B, nhưng một ca làm ba lớp mất lựa chọn. Ta tính trước tác động này ra sao?',
 steps:['Chọn lớp theo MRV và bậc còn lại.','Xếp các ca theo số giá trị sẽ bị loại ở láng giềng.','Gán ca, lọc miền, khôi phục nếu có miền rỗng.'],
 code:['i ← MRV rồi xét bậc','c(v) = Σⱼ∈N(i) 𝟙[v ∈ Dⱼ]','aᵢ = v, Dⱼ ← Dⱼ ∖ {v}','Dⱼ = ∅ ⇒ lùi, khôi phục miền','trả về lịch đầy đủ'],
 detail:examText+'LCV chọn giá trị ít hạn chế nhất. Với ràng buộc khác ca, chi phí là số láng giềng chưa gán có chứa ca đang xét. Trong CSP tổng quát ta đếm tất cả cặp láng giềng và giá trị bị mất. Hòa điểm thì chọn ca nhỏ hơn. LCV quyết định thứ tự giá trị, còn MRV quyết định thứ tự biến.\nKiểm tra trước loại ngay các giá trị xung đột với phép gán mới và dừng nhánh nếu một miền rỗng. Mỗi nhánh phải lưu riêng miền hoặc lưu nhật ký để hoàn tác. Không có miền rỗng vẫn chưa đảm bảo có nghiệm, vì hai biến chưa gán có thể mâu thuẫn với nhau. Hãy tắt LCV để thấy bế tắc xuất hiện sau lựa chọn kế tiếp.'
 +worked('với s = 1 và B được chọn trước.','Thử tính chi phí cho B = 1. Ba miền A, C, D đều chứa 1, do đó c(1) = 1+1+1 = 3.','Với B = 2, chỉ D mất ca 2. c(2) = 1 nên LCV chọn 2. Miền mới của D chỉ còn {1}.','Gán D = 1. A và C cùng có {1, 3}. Chọn A = 1 sẽ loại 1 ở C nên C = 3. Không phải lùi.',aima+'6'),
 quiz:['B = 1 làm A và C cùng còn {3}. Kiểm tra trước có dừng ngay không?',['Có, hai miền bằng nhau','Có, vì chỉ còn một ca','Chưa, chưa có miền rỗng'],2,'Kiểm tra trước chỉ lan từ biến vừa được gán. Cạnh AC chỉ gây miền rỗng sau khi gán A hoặc C.'],
 params:[slider('s','Ca sớm',1,2,1),pick('order','Chọn ca',['LCV','Tăng dần'])],sim:p=>schedule(p,true)
}
models[193]=models[194]=(d,p,k,f)=>{
 stage(d,'Kéo núm đổi ca sớm. Chạm B để đổi quy tắc chọn.',42)
 const {a,D,i,forward}=f.state,pts=[[-3.85,-1.9],[0,-.27],[-3.85,.79],[3.85,-.27]]
 for(const [u,[x,z]] of pts.entries())for(const v of neighbors[u])if(v>u){
 const [X,Z]=pts[v]
 d.line([x,.27,z],[X,.27,Z],.085,[u,v].includes(i)?gold:a[u]&&a[v]?mint:ice)
 }
 for(const [j,[x,z]] of pts.entries()){
 const c=!D[j].length?red:a[j]?teal:i===j?orange:blue
 const g=d.group(x,0,z,j===1?{name:'Đổi quy tắc chọn',click:()=>d.set('order',1-p.order)}:{})
 d.box(0,.19,0,2.39,.37,1.26,c,g)
 for(let v=1;v<=3;v++){
 const active=D[j].includes(v)
 d.cyl(.74*(v-2),.42,0,.299,.19,active?[null,orange,mint,purple][v]:slate,g)
 if(active)tag(d,.74*(v-2),.68,0,String(v),ink,.39,g)
 }
 tag(d,0,1.37,0,vars[j]+(a[j]?' = '+a[j]:forward?' · '+setText(D[j]):' · '+D[j].length+' ca'),i===j?teal:ink,.46,g)
 }
 tag(d,1.48,1.75,-2.16,forward?(p.order?'Ca tăng dần':'LCV · ít loại nhất'):(p.order?'Theo chữ cái':'MRV · ưu tiên bậc'),ink,.5)
 knob(d,p,'s',.86,2.02,5.6,'Ca sớm',1,2)
}
const chain=['X','Y','Z']
lessons[195]={
 formula:'Dᵢ′ = {x ∈ Dᵢ ∣ ∃y ∈ Dⱼ thỏa Cᵢⱼ(x,y)}\nNếu Dᵢ′ ⊊ Dᵢ, xét lại các cung (k,i) với k ≠ j.',
 family:csp,title:'Nhất quán cung với AC-3',alias:'arc consistency revise AC3 constraint propagation hàng đợi hỗ trợ',
 intro:'Ba công đoạn phải làm theo thứ tự X < Y < Z. Khi hạn cuối đổi, một ngày từng hợp lệ có thể mất toàn bộ ngày hỗ trợ.',
 steps:['Đưa cả hai hướng của từng cạnh vào hàng đợi.','Xóa giá trị không có hỗ trợ ở đầu kia.','Khi miền thu hẹp, xét lại các cung đi vào biến vừa đổi.'],
 code:['Q ← mọi cung có hướng','(i,j) ← lấy đầu Q','Dᵢ ← {x ∈ Dᵢ | ∃y ∈ Dⱼ: Cᵢⱼ(x,y)}','nếu Dᵢ đổi, thêm (k,i), k ≠ j','dừng nếu có miền rỗng hoặc Q hết'],
 detail:'Với cung X → Y, giá trị x cần ít nhất một y sao cho x < y. Đảo chiều thành Y → X vẫn kiểm tra x < y, nay từng y cần một x nhỏ hơn nó. Các giá trị hỗ trợ những x khác nhau không nhất thiết giống nhau.\nCông đoạn X được phép bắt đầu từ ngày s đến ngày 3. Y có miền 1 đến 4, Z có miền 1 đến ngày chót b. REVISE chỉ xóa khỏi miền nguồn. Khi miền nguồn giảm, một giá trị ở láng giềng khác có thể mất hỗ trợ nên ta xếp lại cung tương ứng. Hàng đợi bỏ qua cung đã có.\nMỗi lần sửa thành công loại ít nhất một giá trị, bảo đảm kết thúc. Với e ràng buộc nhị phân, miền cỡ d, bản cơ bản có thời gian xấu nhất O(ed³). Miền rỗng chứng minh vô nghiệm. Trên đồ thị có chu trình, tất cả cung nhất quán vẫn có thể vô nghiệm, chẳng hạn tô tam giác bằng hai màu.'
 +worked('với ngày đầu 1 và hạn cuối 4.','Ban đầu X = {1, 2, 3}, Y = Z = {1, 2, 3, 4}. X → Y chưa loại gì. Y → X loại 1 vì không có x < 1.','Y → Z loại 4 vì không có z > 4. Khi đó Y = {2, 3}. Z → Y chỉ giữ 3 và 4.','X → Y được xét lại. Ngày 3 mất hỗ trợ, còn X = {1, 2}. Có thể chọn lịch (2, 3, 4).','Mackworth (1977), Consistency in Networks of Relations'),
 quiz:['Y thu hẹp sau khi xét Y → Z. Cung nào cần được kiểm tra lại?',['X → Y','Y → X','Y → Z'],0,'Giá trị của X có thể mất hỗ trợ ở Y. Việc xóa khỏi Y không làm mất hỗ trợ của chính các giá trị Y còn lại ở Z.'],
 params:[slider('first','Ngày đầu',1,3,1),slider('end','Hạn cuối',2,5,4)],
 sim(p){
 const D=[[1,2,3].filter(v=>v>=p.first),[1,2,3,4],range(p.end).map(i=>i+1)],Q=[[0,1],[1,0],[1,2],[2,1]],out=[]
 let count=0,i=-1,j=-1
 const add=(line,msg)=>out.push(snap(line,msg,{D:D.map(a=>[...a]),i,j,q:Q.map(([a,b])=>chain[a]+'→'+chain[b])},'Cung chờ '+Q.length,'Đã xóa '+count))
 add(0,'Khởi tạo bốn cung. Khi kiểm tra ngược, vẫn phải giữ đúng thứ tự X < Y < Z.')
 while(Q.length){
 ;[i,j]=Q.shift()
 add(1,`Lấy ${chain[i]} → ${chain[j]}. Mỗi ngày của ${chain[i]} cần một ngày ${i<j?'lớn':'nhỏ'} hơn ở ${chain[j]}.`)
 const removed=D[i].filter(x=>!D[j].some(y=>i<j?x<y:x>y))
 D[i]=D[i].filter(x=>!removed.includes(x));count+=removed.length
 add(2,(removed.length?'Bỏ '+setText(removed)+' vì thiếu hỗ trợ. ':'Mọi ngày đều có hỗ trợ. ')+chain[i]+' còn '+setText(D[i])+'.')
 if(!D[i].length){add(4,'Miền '+chain[i]+' rỗng. Không có lịch thỏa cả hai bất đẳng thức.');return out}
 if(removed.length)for(const k of [i-1,i+1]){
 if(k<0||k>2||k===j||Q.some(([u,v])=>u===k&&v===i))continue
 Q.push([k,i])
 add(3,`Đưa ${chain[k]} → ${chain[i]} trở lại hàng đợi vì miền ${chain[i]} vừa thu hẹp.`)
 }
 }
 i=j=-1
 add(4,'Hết cung chờ. Một lịch hợp lệ cho chuỗi này là '+D.map(a=>a[0]).join(' < ')+'.')
 return out
 }
}
models[195]=(d,p,k,f)=>{
 stage(d,'Kéo núm hoặc chạm ngày trên X và Z để đổi hai mốc.',45)
 const {D,i,j,q}=f.state
 for(const [a,x] of [-3.85,0,3.85].entries()){
 const active=a===i
 d.box(x,.30,-.6,3.22,.6,1.53,active?orange:a===j?teal:blue)
 for(const v of [1,2,3,4,5]){
 const c=D[a].includes(v)
 const editable=a===0&&v<=3||a===2&&v>=2
 const g=d.group(x+(v-3)*.608,0,-.6,editable?{name:chain[a]+' · ngày '+v,click:()=>d.set(a===0?'first':'end',v)}:{})
 d.cyl(0,c?.82:.64,0,.256,c?.5:.14,c?mint:slate,g)
 tag(d,0,c?1.23:.78,0,v,c?ink:slate,.39,g)
 }
 tag(d,x,1.95,-.6,chain[a]+' · '+D[a].length+' ngày',D[a].length?ink:red)
 }
 if(i>=0)arrow(d,[(i-1)*3.85,.17,.57],[(j-1)*3.85,.17,.57],gold,.097)
 tag(d,0,2.07,-2.4,'Đợi · '+(q.join('   ')||'∅'),ink,.478)
 knob(d,p,'first',-2.94,1.86,4.27,'Ngày đầu',1,3)
 knob(d,p,'end',2.94,1.86,4.27,'Hạn cuối',2,5)
}
const attacks=(i,r,j,s)=>i!==j&&(r===s||Math.abs(r-s)===Math.abs(i-j))
const collisions=a=>a.flatMap((r,i)=>a.flatMap((s,j)=>i<j&&attacks(i,r,j,s)?[[i,j]]:[]))
lessons[196]={
 formula:'gᵢ(r) = Σⱼ≠ᵢ 𝟙[aⱼ = r hoặc |aⱼ−r| = |j−i|]\naᵢ′ ∈ argminᵣ gᵢ(r)',
 family:csp,title:'N hậu với min-conflicts',alias:'min conflicts repair local search N queens heuristic tìm kiếm cục bộ',
 intro:'Bàn cờ đã có đủ hậu nhưng còn các cặp tấn công nhau. Mỗi lần chỉ được sửa một cột, nên đặt hậu ở hàng nào?',
 steps:['Mỗi cột giữ một hậu, đếm các cặp cùng hàng hoặc đường chéo.','Chọn một hậu đang xung đột, thử điểm ở mọi hàng.','Chọn hàng có điểm nhỏ nhất và kiểm tra lại.'],
 code:['C ← các cặp hậu tấn công nhau','i ← chọn một cột đang xung đột','g(r) = Σⱼ≠ᵢ 𝟙[tấn công (j,aⱼ)]','aᵢ ← chọn trong argminᵣ g(r)','dừng khi C = ∅ hoặc hết lượt'],
 detail:'Biểu diễn một cấu hình bằng aᵢ là hàng của hậu cột i. Mỗi cột chỉ có một hậu nên hai hậu xung đột khi aᵢ = aⱼ hoặc |aᵢ−aⱼ| = |i−j|. Hàm mục tiêu đếm từng cặp đúng một lần. Bảng điểm bên phải chỉ đếm các cặp liên quan đến hậu được chọn.\nMin-conflicts bắt đầu ở một gán đầy đủ. Ta rút một cột đang xung đột, thử mọi hàng kể cả hàng cũ rồi chọn trong tập đạt điểm thấp nhất. Bộ sinh giả ngẫu nhiên dùng cùng hạt giống để bạn phát lại được. Kéo một hậu tạo cấu hình đầu mới từ bàn cờ đang xem.\nBản trực tiếp dùng O(n²) phép so sánh cho một lượt. Có thể lưu bộ đếm hàng và hai họ đường chéo để chấm toàn bộ hàng trong O(n). Các bước bằng điểm có thể gây lặp. Hết ngân sách không chứng minh vô nghiệm, khi đó hãy thử khởi động lại.'
 +worked('trên bàn 4 × 4 với hàng các cột là (2, 4, 1, 1).','Chỉ hai hậu ở cột 3 và 4 cùng hàng 1. Cấu hình có một cặp xung đột. Giả sử chọn cột 4.','Đặt hậu cột 4 lần lượt vào bốn hàng cho điểm (1, 3, 0, 1). Ở hàng 2 nó gặp cột 1 trên cùng hàng, gặp cột 2 và 3 trên hai đường chéo.','Hàng 3 có điểm 0. Dời hậu tới đó được (2, 4, 1, 3). Không còn cặp nào xung đột.','Minton và cộng sự (1992), Minimizing Conflicts: A Heuristic Repair Method for Constraint Satisfaction and Scheduling Problems'),
 quiz:['Hết lượt mà còn hai cặp xung đột cho phép kết luận gì?',['Bài toán vô nghiệm','Chưa tìm được nghiệm','Phải bỏ hai hậu'],1,'Tìm kiếm cục bộ không duyệt hết không gian. Đổi cấu hình đầu hoặc tăng số lượt có thể tìm được nghiệm.'],
 params:[slider('n','Số hậu',4,6,5),slider('limit','Số lượt',1,20,12),{name:'board',value:111111,hidden:true}],
 sim(p){
 const n=p.n,a=range(n).map(i=>Math.min(n,Number(String(p.board)[i])||1)),out=[]
 let seed=64051
 const select=pool=>{seed=(seed*16807)%2147483647;return pool[Math.floor(seed/2147483647*pool.length)]}
 for(let turn=0;turn<=p.limit;turn++){
 const pairs=collisions(a)
 const add=(line,msg,i=-1,cost=[],r=0)=>out.push(snap(line,msg,{a:[...a],pairs,i,cost,r,turn},'Đã sửa '+turn,'Xung đột '+pairs.length))
 add(0,`Bàn ${n} × ${n}. Hàng theo thứ tự cột là (${a.join(', ')}). Có ${pairs.length} cặp xung đột.`)
 if(!pairs.length||turn===p.limit){
 add(4,!pairs.length?'Đã có nghiệm. Mỗi cột một hậu và không còn cặp nào tấn công nhau.':'Hết ngân sách sửa. Hãy kéo một quân để bắt đầu lại từ cấu hình khác.')
 return out
 }
 const i=select([...new Set(pairs.flat())]),cost=range(n).map(r=>a.filter((s,j)=>attacks(i,r+1,j,s)).length)
 add(1,`Chọn cột ${i+1}. Hậu ở hàng ${a[i]} đang gặp ${cost[a[i]-1]} hậu khác.`,i)
 const low=Math.min(...cost),best=range(n).map(v=>v+1).filter(r=>cost[r-1]===low)
 add(2,`Điểm theo hàng từ 1 đến ${n} là (${cost.join(', ')}). Nhỏ nhất bằng ${low} tại ${setText(best)}.`,i,cost)
 const r=select(best)
 add(3,`Chọn hàng ${r} cho cột ${i+1}. Số cặp sau bước này = ${pairs.length} − ${cost[a[i]-1]} + ${low} = ${pairs.length-cost[a[i]-1]+low}.`,i,cost,r)
 a[i]=r
 }
 }
}
models[196]=(d,p,k,f)=>{
 stage(d,'Kéo hậu dọc cột để xếp lại bàn. Chạm hậu để đổi hàng.',56,.52,-3)
 const {a,pairs,i,cost,r}=f.state,n=p.n,t=5.55/n,X=j=>-1.6+(j-(n-1)/2)*t,Z=u=>(u-(n+1)/2)*t
 d.box(-1.6,.08,0,5.8,.14,5.8,navy)
 for(const [j,v] of a.entries()){
 for(let u=1;u<=n;u++)d.box(X(j),.18,Z(u),t*.98,.13,t*.98,j===i&&u===r?mint:i===j?gold:(u+j)%2?ice:slate)
 tag(d,X(j),.47,3,j+1,ink,.39)
 const setRow=u=>{
 const next=[...a];next[j]=Math.min(n,Math.max(1,Math.round(u)))
 d.set('board',Number(next.join('').padEnd(6,'1')))
 }
 const g=d.group(X(j),.27,Z(v),{name:'Hậu cột '+(j+1),drop:(_,y,z)=>setRow(z/t+(n+1)/2),click:()=>setRow(v===n?1:v+1)})
 const c=i===j?gold:pairs.some(pair=>pair.includes(j))?orange:mint
 d.cyl(0,.1,0,t*.34,.19,c,g)
 d.cyl(0,.32,0,t*.15,.37,c,g)
 d.cyl(0,.55,0,t*.255,.13,c,g)
 for(let k=0;k<5;k++)d.ball(t*.20*Math.cos(k*1.257),.69,t*.2*Math.sin(k*1.257),.095,c,g)
 d.ball(0,.75,0,.125,paper,g)
 }
 for(let u=1;u<=n;u++){
 tag(d,-5.07,.42,Z(u),u,ink,.39)
 d.box(3.55,.13,Z(u),3.49,.23,t*.84,navy)
 const value=cost[u-1]
 if(value)d.box(2.04+value*.28,.32,Z(u),value*.56,.21,t*.47,orange)
 tag(d,4.23,.5,Z(u),'H'+u+' · '+(value??'—'),value===Math.min(...cost)?teal:ink,.406)
 }
 for(const [l,h] of pairs)d.line([X(l),.87,Z(a[l])],[X(h),.87,Z(a[h])],.042,red)
 tag(d,3.59,1.45,-2.78,i>=0?'Điểm cột '+(i+1):pairs.length+' cặp lỗi',ink,.46)
}
const names=['P','Q','R'],facts=[1,2,-1],lit=x=>(x<0?'¬':'')+names[Math.abs(x)-1]
const clause=c=>c.length?c.map(lit).join(' ∨ '):'□'
const truth=(x,v)=>x<0?!v[-x-1]:!!v[x-1]
const formulas=p=>[[-1,2],[-2,3],[facts[p.fact]]]
const kbParams=(fact=0,ask=2)=>[pick('fact','Dữ kiện',facts.map(lit),fact),pick('ask','Hỏi',names,ask)]
const kbText='P nghĩa là trời mưa, Q là đường ướt và R là xe đi chậm. Cơ sở tri thức KB gồm P → Q, Q → R và một dữ kiện bạn chọn. Đây là các giả thiết logic của bài, không phải khẳng định phổ quát về giao thông. Ký hiệu ¬ là phủ định, ∨ là hoặc bao hàm, ∧ là và.\n'
function kbControls(d,p){
 knob(d,p,'fact',-3,1.96,4.18,'Dữ kiện',0,2,facts.map(lit))
 knob(d,p,'ask',3,1.96,4.18,'Hỏi',0,2,names)
}
lessons[197]={
 formula:'KB ⊨ α ⇔ Mod(KB) ⊆ Mod(α)\nSố phản ví dụ = Σₘ 𝟙[m ⊨ KB ∧ ¬α]',
 family:logic,title:'Kiểm tra mô hình mệnh đề',alias:'propositional logic truth table model checking entailment bảng chân trị phản mô hình',
 intro:'Biết mưa làm ướt đường có đủ để kết luận đường ướt là do mưa? Một hàng trong bảng chân trị có thể bác bỏ suy luận.',
 steps:['Liệt kê tám phép gán cho P, Q, R.','Chỉ xét các hàng làm đúng toàn bộ KB.','Tìm hàng khiến câu hỏi sai hoặc xác nhận không có hàng nào.'],
 code:['M ← mọi bộ trong {0,1}³','KB = (¬P ∨ Q) ∧ (¬Q ∨ R) ∧ F','phản ví dụ ⇔ KB ∧ ¬α','KB ⊨ α ⇔ không có phản ví dụ'],
 detail:kbText+'Một mô hình là phép gán chân trị làm công thức đúng. KB kéo theo α khi mọi mô hình của KB cũng là mô hình của α. Phép kéo theo vật chất P → Q tương đương ¬P ∨ Q, chỉ sai ở P đúng và Q sai. Mỗi cột đứng trong mô phỏng là một phép gán, đọc ba chữ số lần lượt theo P, Q, R.\nHàng KB sai không liên quan đến phép kiểm tra. Một phản ví dụ là đủ bác bỏ hệ quả, nhưng ở đây ta vẫn duyệt hết để đếm mô hình. Với n biến và kích thước công thức m, liệt kê trực tiếp mất O(2ⁿm) thời gian. Nếu KB vô nghiệm, mọi câu hỏi đều là hệ quả theo logic cổ điển.\nKhông suy ra α khác với suy ra ¬α. Muốn khẳng định phủ định, cần kiểm tra KB ⊨ ¬α riêng.'
 +worked('với dữ kiện Q và câu hỏi P.','Có 2³ = 8 phép gán. Q phải bằng 1. Từ Q → R suy ra R cũng bằng 1.','Còn hai bộ (0,1,1) và (1,1,1). Cả hai thỏa P → Q vì Q đúng.','Ở bộ (0,1,1), P sai nên KB không kéo theo P. Bộ còn lại cho P đúng nên cũng không suy ra ¬P.',aima+'7'),
 quiz:['Phép gán nào là phản ví dụ cho KB ⊨ α?',['KB sai, α đúng','KB đúng, α sai','KB và α cùng sai'],1,'Phản ví dụ phải thỏa toàn bộ giả thiết nhưng vi phạm kết luận.'],
 params:kbParams(1,0),
 sim(p){
 const out=[],C=formulas(p),rows=[]
 let count=0,bad=0
 const add=(line,msg,j=-1)=>out.push(snap(line,msg,{rows:[...rows],j,count,bad,entails:line===3?bad===0:null},'Mô hình '+count,'Phản ví dụ '+bad))
 add(0,`Có 8 bộ PQR. Dữ kiện ${lit(facts[p.fact])}, hỏi ${names[p.ask]}. Mỗi bộ dùng 1 cho đúng và 0 cho sai.`)
 for(let j=0;j<8;j++){
 const v=[2,1,0].map(b=>(j>>b)&1),ok=C.map(c=>c.some(x=>truth(x,v))),kb=ok.every(Boolean),q=v[p.ask]
 rows.push({v,kb,q})
 if(kb){count++;if(!q)bad++}
 add(kb?2:1,`Bộ ${v.join('')}. Hai luật và dữ kiện lần lượt là ${ok.map(Number).join(', ')}. ${!kb?'Bỏ qua vì KB sai.':q?'KB đúng, câu hỏi đúng.':'KB đúng nhưng câu hỏi sai. Phản ví dụ!'}`,j)
 }
 add(3,`Có ${count} mô hình KB và ${bad} phản ví dụ. KB ${bad?'không ':''}kéo theo ${names[p.ask]}.`)
 return out
 }
}
models[197]=(d,p,k,f)=>{
 stage(d,'Kéo núm để đổi câu hỏi. Chạm cột để xem phép gán đó.',40,.83)
 const {rows,j}=f.state
 for(let i=0;i<8;i++){
 const x=(i-3.5)*1.33,row=rows[i],h=row?.kb?1.36:.39
 const c=!row?blue:!row.kb?slate:row.q?mint:orange
 const g=d.group(x,0,0,{name:'PQR '+i.toString(2).padStart(3,'0'),click:()=>d.jump(i+1)})
 d.box(0,.18,-.64,1.18,.35,2.66,i===j?gold:navy,g)
 d.box(0,.35+h/2,-1,1.02,h,1.31,c,g)
 d.box(0,.38+h,-1,1.04,.1,1.34,i===j?gold:c,g)
 tag(d,0,.76+h,-1,!row?'…':!row.kb?'×':row.q?'Đúng':'Sai',row?.kb?(row.q?teal:red):ink,.404,g)
 tag(d,0,.53,.44,i.toString(2).padStart(3,'0'),ink,.422,g)
 }
 tag(d,0,2.27,-2.21,'P Q R · × bỏ qua · đỏ là phản ví dụ',ink,.465)
 kbControls(d,p)
}
lessons[198]={
 formula:'(A ∨ ℓ), (B ∨ ¬ℓ) ⊢ A ∨ B\nKB ⊨ α ⇔ CNF(KB ∧ ¬α) dẫn tới □',
 family:logic,title:'Hợp giải bằng phản chứng',alias:'resolution refutation clauses CNF propositional logic empty clause mệnh đề rỗng',
 intro:'Thêm phủ định của điều cần chứng minh vào các giả thiết. Hai vế đối nhau có thể dẫn đến mệnh đề rỗng không?',
 steps:['Đổi các luật sang dạng hội các mệnh đề tuyển rồi thêm ¬α.','Bỏ một cặp đối nhau, hợp phần còn lại.','Dừng khi có mệnh đề rỗng hoặc không còn kết quả mới.'],
 code:['S ← CNF(KB) ∪ {¬α}','chọn A ∨ l và B ∨ ¬l','C ← A ∨ B, bỏ phần tử lặp','C = □ ⇒ KB ⊨ α','bão hòa, không có □ ⇒ KB ⊭ α'],
 detail:kbText+'Dạng chuẩn hội (CNF) là một hội của các mệnh đề tuyển. Một literal là biến hoặc phủ định của nó. Ta lưu mỗi tuyển bằng tập literal. Hợp giải chọn đúng một cặp bù nhau l và ¬l rồi lấy hợp phần còn lại. Nếu l đúng thì B phải đúng, nếu l sai thì A phải đúng. Vậy A ∨ B là hệ quả của hai tiền đề.\nMột tuyển chứa cả x và ¬x luôn đúng nên có thể bỏ qua. Tuyển rỗng □ không có cách nào đúng. Suy ra □ từ KB ∧ ¬α chứng minh không có phản mô hình. Với logic mệnh đề hữu hạn, hợp giải đầy đủ cho phản chứng nếu xét mọi cặp cần thiết đến bão hòa.\nMô phỏng chỉ ghi các tuyển mới, loại trùng bằng thứ tự chuẩn. Với n biến có tối đa 3ⁿ tuyển không hằng đúng, kể cả □, vì mỗi biến có thể vắng mặt, dương hoặc âm.'
 +worked('với dữ kiện P và câu hỏi R.','Bắt đầu từ {¬P ∨ Q, ¬Q ∨ R, P, ¬R}. Hai tuyển cuối lần lượt là dữ kiện và phủ định câu hỏi.','Hợp giải P với ¬P ∨ Q cho Q. Sau đó Q với ¬Q ∨ R cho R.','Hợp giải R với ¬R được □. Vì KB ∧ ¬R vô nghiệm, KB ⊨ R. Thứ tự chọn cặp có thể cho một chứng minh khác.',aima+'7'),
 quiz:['Hợp giải P ∨ Q với ¬P ∨ R trên P được gì?',['Q ∧ R','□','Q ∨ R'],2,'Loại P và ¬P, giữ hai literal còn lại trong cùng một tuyển.'],
 params:kbParams(),
 sim(p){
 const db=[],out=[],seen=new Set()
 const store=c=>{
 const id=c.join(',')
 if(seen.has(id))return false
 seen.add(id);db.push(c);return true
 }
 for(const c of [...formulas(p),[-p.ask-1]])store(c)
 const add=(line,msg,a,b,x=0,r=null)=>out.push(snap(line,msg,{a,b,x,r,n:db.length,entails:line===3?true:line===4?false:null},'Số tuyển '+db.length,x?'Trục '+lit(Math.abs(x)):'Hỏi '+names[p.ask]))
 add(0,`Giữ ¬P ∨ Q, ¬Q ∨ R, dữ kiện ${lit(facts[p.fact])}. Thêm ${lit(-p.ask-1)} rồi loại trùng.`,[facts[p.fact]],[-p.ask-1])
 for(let j=1;j<db.length;j++)for(let i=0;i<j;i++){
 const a=db[i],b=db[j]
 for(const x of a){
 if(!b.includes(-x))continue
 const r=[...new Set([...a.filter(l=>l!==x),...b.filter(l=>l!==-x)])].sort((u,v)=>Math.abs(u)-Math.abs(v))
 if(r.some(l=>r.includes(-l))||seen.has(r.join(',')))continue
 add(1,`Chọn tuyển ${i+1} và ${j+1}. Cặp bù nhau là ${lit(x)} và ${lit(-x)}.`,a,b,x)
 store(r)
 if(!r.length){
 add(3,`${clause(a)} và ${clause(b)} cho □. Phủ định câu hỏi mâu thuẫn với KB nên suy ra ${names[p.ask]}.`,a,b,x,r)
 return out
 }
 add(2,`Bỏ cặp bù. Tuyển thứ ${db.length} là ${clause(r)}.`,a,b,x,r)
 }
 }
 const {a,b,x,r}=out.at(-1).state
 add(4,`Đã xét hết cặp trong ${db.length} tuyển khác nhau. Không có □. KB không kéo theo ${names[p.ask]}.`,a,b,x,r)
 return out
 }
}
models[198]=(d,p,k,f)=>{
 stage(d,'Kéo hoặc chạm núm để thay dữ kiện và mệnh đề cần chứng minh.',40)
 const {a,b,x,r}=f.state
 for(const [i,c] of [a,b].entries()){
 const X=i?3.4:-3.4
 arrow(d,[X,.28,-1.87],[0,.3,.49],x?gold:ice,.084)
 d.box(X,.24,-1.83,3.85,.45,1.37,navy)
 for(const [j,l] of c.entries()){
 const cx=X+(j-(c.length-1)/2)*1.78,active=x&&Math.abs(x)===Math.abs(l)
 d.box(cx,.69,-1.83,1.56,.49,1.12,active?orange:l<0?purple:blue)
 tag(d,cx,1.27,-1.83,lit(l),active?red:ink,.5)
 }
 }
 tag(d,0,1.37,-1.84,x?'Khử '+lit(Math.abs(x)):'F và ¬α')
 tile(d,0,.44,r?clause(r):'…',r?.length===0?red:r?teal:slate,3.16,.58,!!r)
 if(f.line>=3)tag(d,0,2.55,-2.45,f.line===3?'Có mâu thuẫn':'Đã bão hòa',ink,.48)
 kbControls(d,p)
}
const rules=[
 {body:['P','Q'],head:'R'},{body:['R'],head:'S'},{body:['S','Q'],head:'T'},
 {body:['T'],head:'R'},{body:['U'],head:'S'}
]
const seeds=[['P','Q'],['P'],['Q','U'],['U']],goals=['R','S','T']
const hornParams=()=>[pick('base','Sự kiện',seeds.map(a=>a.join(', '))),pick('dest','Đích',goals,2)]
const hornText='Ở một xưởng, P là thấy khói, Q là cảm biến sẵn sàng, U là nút dừng khẩn đã nhấn, R là báo động, S là dừng máy và T là gửi tin. Các luật lần lượt là P ∧ Q → R, R → S, S ∧ Q → T, T → R và U → S. Luật thứ tư tạo một chu trình có chủ ý.\n'
const ruleText=r=>r.body.join(' ∧ ')+' → '+r.head
function infer(p,back){
 const initial=seeds[p.base],target=goals[p.dest],known=new Set(initial),out=[]
 const add=(line,msg,focus='',rule=-1,path=[],cnt=[])=>{
 const result=line===4?known.has(target):null
 out.push(snap(line,msg,{focus,rule,known:[...known],path:[...path],cnt:[...cnt],target,back,result},'Đích '+target,'Đã biết '+known.size,back?'Sâu '+path.length:'Chờ '+path.length))
 }
 if(!back){
 const queue=[...initial],cnt=rules.map(r=>r.body.length)
 add(0,'Đưa các sự kiện '+setText(queue)+' vào hàng đợi. Bộ đếm ban đầu là ('+cnt.join(', ')+').','',-1,queue,cnt)
 while(queue.length){
 const fact=queue.shift()
 add(1,`Lấy ${fact} khỏi hàng đợi. Xem các luật có ${fact} trong tiền đề.`,fact,-1,queue,cnt)
 for(const [i,r] of rules.entries()){
 if(!r.body.includes(fact))continue
 cnt[i]--
 add(2,`Luật ${i+1}, ${ruleText(r)}. Số tiền đề chưa xử lý từ ${cnt[i]+1} còn ${cnt[i]}.`,fact,i,queue,cnt)
 if(!cnt[i]&&!known.has(r.head)){
 known.add(r.head);queue.push(r.head)
 add(3,`Đủ tiền đề. Thêm ${r.head} vào tập đã biết và hàng đợi. Mỗi sự kiện chỉ thêm một lần.`,r.head,i,queue,cnt)
 }
 }
 }
 }else{
 add(0,`Bắt đầu tại đích ${target}. Sự kiện có sẵn là ${setText(initial)}.`,target)
 function prove(g,stack){
 const path=[...stack,g]
 if(known.has(g)){add(0,g+' đã được chứng minh hoặc có sẵn. Trả về thành công.',g,-1,path);return true}
 if(stack.includes(g)){add(1,`${path.join(' → ')} lặp lại ${g}. Ngừng nhánh vòng, vẫn thử các luật khác.`,g,-1,path);return false}
 for(const [i,r] of rules.entries()){
 if(r.head!==g)continue
 add(2,`Để có ${g}, thử luật ${i+1} có dạng ${ruleText(r)}. Cần đủ ${r.body.length} tiền đề.`,g,i,path)
 if(r.body.every(x=>prove(x,path))){
 known.add(g)
 add(3,`Đã chứng minh ${r.body.join(' và ')}. Lưu kết quả ${g} theo luật ${i+1}.`,g,i,path)
 return true
 }
 add(2,`Luật ${i+1} chưa chứng minh được ${g}. Tìm cách khác nếu có.`,g,i,path)
 }
 add(1,`Không còn cách chứng minh ${g} trên nhánh này. Trở về mục tiêu cha.`,g,-1,path)
 return false
 }
 prove(target,[])
 }
 add(4,(known.has(target)?'Suy ra '+target+'.':'Chưa suy ra '+target+'. Điều đó chưa chứng minh ¬'+target+'.')+' Tập đã biết '+setText([...known])+'.',target)
 return out
}
lessons[199]={
 formula:'cᵢ = |TiềnĐềᵢ ∖ ĐãXửLý|\ncᵢ = 0 ⇒ thêm kết luận của luật i vào tập đã biết',
 family:logic,title:'Suy diễn tiến với luật Horn',alias:'forward chaining propositional Horn clauses agenda modus ponens data driven inference',
 intro:'Từ tín hiệu của nhà xưởng, luật nào đủ điều kiện kích hoạt? Theo dõi từng tiền đề bằng bộ đếm để tránh suy diễn lặp.',
 steps:['Xếp các sự kiện vào hàng đợi.','Mỗi lần lấy một sự kiện, giảm bộ đếm của luật liên quan.','Khi bộ đếm về 0, thêm kết luận mới nếu chưa biết.'],
 code:['Q ← sự kiện, cᵢ ← |tiền đềᵢ|','p ← lấy đầu Q','p ∈ tiền đềᵢ ⇒ cᵢ ← cᵢ − 1','cᵢ = 0 ⇒ thêm kết luận mới','Q hết ⇒ kiểm tra đích trong bao đóng'],
 detail:hornText+'Một mệnh đề Horn có nhiều nhất một literal dương. Bài này dùng luật xác định với đúng một kết luận dương. Quy tắc modus ponens tổng quát cho phép thêm kết luận khi tất cả tiền đề của một luật đã đúng.\nTập sự kiện đã biết tăng đơn điệu. Ta tiếp tục đến điểm bất động, thu mô hình nhỏ nhất của tập luật xác định. Bộ đếm phản ánh các tiền đề chưa được lấy ra xử lý, kể cả sự kiện đang chờ trong hàng đợi. Khi gặp một kết luận cũ, không xếp lại nên chu trình không thể khiến quá trình lặp vô hạn.\nVới chỉ mục từ sự kiện đến danh sách luật chứa nó, thời gian tuyến tính theo tổng số lần xuất hiện literal. Mô phỏng duyệt năm luật trực tiếp để dễ kiểm tra. Thử chỉ có U để thấy vì sao S một mình chưa đủ cho T.'
 +worked('với P và Q có sẵn, cần hỏi T.','Lấy P ra, bộ đếm luật P ∧ Q → R giảm từ 2 còn 1. Lấy Q ra làm nó về 0 và thêm R. Luật S ∧ Q → T còn thiếu S.','Xử lý R sinh S. Xử lý S giảm bộ đếm luật thứ ba từ 1 về 0, sinh T.','T → R có đủ tiền đề nhưng R đã biết. Hàng đợi hết với bao đóng {P, Q, R, S, T}.',aima+'7'),
 quiz:['Chỉ có U ban đầu. Vì sao không sinh T sau khi có S?',['Thiếu Q','Chưa xóa U','Vì luật có chu trình'],0,'Luật thứ ba là phép hội. Cần cả S và Q mới suy ra T.'],
 params:hornParams(),sim:p=>infer(p,false)
}
lessons[200]={
 formula:'Chứng minh g nếu g đã biết hoặc tồn tại luật (A₁ ∧ … ∧ Aₖ → g) với mọi Aᵢ được chứng minh.',
 family:logic,title:'Suy diễn lùi theo mục tiêu',alias:'backward chaining goal directed Horn proof AND OR recursion cycle detection',
 intro:'Muốn biết đã gửi tin chưa, ta có thể truy ngược từ T về các điều kiện đủ, ngay cả khi luật tạo thành vòng.',
 steps:['Đặt câu hỏi làm mục tiêu gốc.','Thử các luật có kết luận trùng đích, chứng minh đủ tiền đề.','Chặn vòng trên đường hiện tại và thử luật khác khi cần.'],
 code:['g đã biết ⇒ thành công','g đang trên nhánh ⇒ bỏ nhánh','thử từng luật A₁ ∧ … ∧ Aₖ → g','mọi Aᵢ đúng ⇒ ghi nhớ g','trả kết quả cho đích ban đầu'],
 detail:hornText+'Cây chứng minh có hai kiểu nút. Nút OR chọn bất kỳ luật nào có kết luận là mục tiêu. Nút AND yêu cầu thành công ở mọi tiền đề của luật đó. Thứ tự thử ở đây là thứ tự luật đã liệt kê, từ trái sang phải trong mỗi tiền đề.\nMô phỏng ghi nhớ mục tiêu đã chứng minh. Nếu gặp lại một mục tiêu đang nằm trên ngăn xếp, chỉ dừng nhánh vòng. Không lưu thất bại đó như một phủ định toàn cục, vì một luật khác có thể tạo chứng minh hữu hạn. Không chứng minh được T cũng không tự động chứng minh ¬T.\nSuy diễn lùi có thể bỏ qua các luật không liên quan đến đích. Tệ nhất, việc thử lại nhiều nhánh thất bại có thể tốn thời gian theo hàm mũ. Với cùng bộ luật xác định hữu hạn, kết luận về đích phải khớp suy diễn tiến.'
 +worked('với Q, U có sẵn và cần T.','Luật S ∧ Q → T đặt ra hai mục tiêu con S và Q. Để có S, thử R → S trước.','Để có R, luật P ∧ Q → R thất bại vì thiếu P. Thử T → R sẽ quay về T trên nhánh T → S → R → T, nên cắt nhánh đó.','Quay lại S, chọn U → S. U đã biết nên S thành công. Q cũng có sẵn. Kết luận T theo luật thứ ba.',aima+'7'),
 quiz:['Khi gặp lại mục tiêu đang nằm trên nhánh hiện tại, nên làm gì?',['Kết luận phủ định toàn cục','Vẫn gọi đệ quy mãi','Cắt nhánh đó, thử cách khác'],2,'Một vòng không tự cung cấp bằng chứng. Một luật khác vẫn có thể nối mục tiêu với dữ kiện ban đầu.'],
 params:hornParams(),sim:p=>infer(p,true)
}
models[199]=models[200]=(d,p,k,f)=>{
 stage(d,'Kéo núm để đổi dữ kiện. Chạm R, S hoặc T để chọn đích.',44,.77)
 const {focus,rule,known,path,cnt,target,back,result}=f.state
 const pts={P:[-4.85,-1.83],Q:[-4.85,.42],R:[-1.71,-1.22],S:[.81,-1.22],T:[4.7,-.24],U:[-.48,.42]}
 for(const [i,r] of rules.entries()){
 const [X,Z]=pts[r.head],active=i===rule,c=active?gold:slate,b=[X,.31,Z]
 // One shared junction per conjunction, to distinguish A∧B→C from two separate rules.
 if(r.body.length===2){
 const gate=i===0?[-3.43,.32,-.52]:[2.79,.32,.31]
 for(const v of r.body){
 const [x,z]=pts[v],a=[x,.31,z]
 if(i===2&&v==='Q'){
 d.line(a,[-3.74,.25,1.27],.06,c)
 d.line([-3.74,.25,1.27],[2.01,.25,1.27],.06,c)
 d.line([2.01,.25,1.27],gate,.06,c)
 }else d.line(a,gate,.065,c)
 }
 arrow(d,gate,b,c,active?.097:.054)
 d.cyl(gate[0],.38,gate[2],.392,.23,active?orange:purple)
 tag(d,gate[0],.69,gate[2],'∧',ink,.4)
 continue
 }
 for(const v of r.body){
 const [x,z]=pts[v],a=[x,.31,z]
 if(i===3){
 d.line(a,[x,.28,-2.38],.056,c)
 arrow(d,[x,.28,-2.38],[X,.28,-2.38],c)
 d.line([X,.28,-2.38],b,.056,c)
 }else arrow(d,a,b,c,active?.097:.054)
 }
 }
 for(const [v,[x,z]] of Object.entries(pts)){
 const yes=known.includes(v),hot=v===focus,h=yes?.66:.34
 const g=d.group(x,0,z,goals.includes(v)?{name:'Đích '+v,click:()=>d.set('dest',goals.indexOf(v))}:{})
 d.cyl(0,h/2,0,.65,h,yes?teal:blue,g)
 d.cyl(0,h+.02,0,.7,.13,hot?gold:yes?mint:ice,g)
 tag(d,0,h+.46,0,v+(yes?' ✓':v===target?' ?':''),yes?teal:ink,.46,g)
 }
 const label=result!=null?(result?'Suy ra ':'Chưa suy ra ')+target:back?'Nhánh · '+(path.join(' → ')||target):'Đếm · '+cnt.join('  ')
 tag(d,0,2.2,-2.19,label,ink,.492)
 if(rule>=0)tag(d,3.71,1.43,-1.92,ruleText(rules[rule]),teal,.415)
 knob(d,p,'base',-3,1.96,4.04,'Sự kiện',0,3,seeds.map(a=>a.join(', ')))
 knob(d,p,'dest',3,1.96,4.04,'Đích',0,2,goals)
}
// Terms are constants, variables or tuples [function, ...arguments].
const leftTerms=[['R','x',['f','x']],['R','x','y'],['R','x',['f','y']]]
const rightTerms=[['R','A','y'],['R','A',['f','B']],['R','x','x'],['R','y',['f','A']]]
const term=t=>Array.isArray(t)?t[0]+'('+t.slice(1).map(term).join(',')+')':t
const variable=t=>t==='x'||t==='y'
const occurs=(v,t)=>v===t||Array.isArray(t)&&t.slice(1).some(s=>occurs(v,s))
function apply(t,theta){
 if(Array.isArray(t))return [t[0],...t.slice(1).map(s=>apply(s,theta))]
 return theta[t]?apply(theta[t],theta):t
}
const bindings=m=>Object.entries(m).map(([k,v])=>k+' ↦ '+term(v))
lessons[201]={
 formula:'θ(t) = θ(u)     θ′ = {x ↦ v} ∘ θ khi x ∉ vars(v)\nf(t₁,…,tₙ) = f(u₁,…,uₙ) ⇒ tᵢ = uᵢ với mọi i',
 family:logic,title:'Hợp nhất trong logic vị từ',alias:'unification first order logic FOL substitution most general unifier MGU occurs check phép thế',
 intro:'Làm sao để hai biểu thức quan hệ trở thành giống hệt nhau? Hãy tìm phép thế mà không gán thừa cho các biến.',
 steps:['Tách hai biểu thức cùng ký hiệu thành cặp đối số.','Thế biến nhất quán và kiểm tra biến không nằm trong hạng thay nó.','Dừng khi hết cặp hoặc gặp xung đột.'],
 code:['E ← {(t, u)}, θ ← {}','rút (a, b), áp dụng θ, bỏ nếu a = b','f(s) = f(t) ⇒ ghép từng cặp con','x ∉ vars(t) ⇒ θ ← {x ↦ t} ∘ θ','trả θ hoặc báo không hợp nhất'],
 detail:'Ở đây R là quan hệ hai ngôi, f là hàm một ngôi, A và B là hằng, x và y là biến. Tên biến giống nhau ở hai biểu thức chỉ cùng một biến. Với hai luật độc lập, cần đổi tên biến cục bộ trước để tránh vô tình đồng nhất chúng.\nPhép thế θ hợp nhất t và u nếu tθ và uθ giống hệt về cú pháp. Một phép hợp nhất tổng quát nhất (MGU) giữ lại nhiều tự do nhất, nghĩa là mọi phép hợp nhất khác đều nhận được bằng cách thế tiếp vào nó. Khi thêm liên kết mới, phải cập nhật cả các liên kết cũ.\nHai hằng khác nhau hoặc hai hàm khác tên hay số đối số không thể hợp nhất theo cú pháp. Kiểm tra xuất hiện ngăn x ↦ f(x) vì không có hạng hữu hạn nào bằng hàm của chính nó trong đại số hạng tự do. Thử đặt vế phải R(x,x) để thấy lỗi này.'
 +worked('với R(x,f(x)) và R(A,y).','Cùng quan hệ R hai ngôi nên tạo các phương trình x = A và f(x) = y.','Liên kết x ↦ A. Áp dụng vào phương trình còn lại được f(A) = y. Vì y không xuất hiện trong f(A), liên kết y ↦ f(A).','Cả hai vế trở thành R(A,f(A)). MGU là {x ↦ A, y ↦ f(A)}. Nếu đổi y bên phải thành f(B) thì A và B xung đột.',aima+'9'),
 quiz:['Vì sao x = f(x) thất bại với hạng hữu hạn?',['Vì f chỉ có một đối số','Vì x xuất hiện bên trong f(x)','Vì x là hằng'],1,'Thế x bằng f(x) sẽ tiếp tục mở rộng x vô hạn. Kiểm tra xuất hiện loại liên kết này.'],
 params:[pick('left','Vế trái',leftTerms.map(term)),pick('right','Vế phải',rightTerms.map(term))],
 sim(p){
 const a=leftTerms[p.left],b=rightTerms[p.right],pending=[[a,b]],theta={},out=[]
 const add=(line,msg,eq='',ok=null)=>out.push(snap(line,msg,{a:apply(a,theta),b:apply(b,theta),theta:{...theta},eq,ok},'Cặp chờ '+pending.length,'Liên kết '+Object.keys(theta).length))
 add(0,`Khởi tạo ${term(a)} = ${term(b)} với phép thế rỗng.`)
 while(pending.length){
 let [s,t]=pending.shift().map(v=>apply(v,theta))
 const eq=term(s)+' = '+term(t)
 if(term(s)===term(t)){add(1,eq+' đã đúng. Bỏ cặp mà không thêm liên kết.',eq);continue}
 add(1,'Sau phép thế hiện tại, cần giải '+eq+'.',eq)
 if(variable(s)||variable(t)){
 if(!variable(s))[s,t]=[t,s]
 if(occurs(s,t)){
 add(4,`${s} nằm trong ${term(t)}. Kiểm tra xuất hiện thất bại, không có phép thế hữu hạn.`,eq,false)
 return out
 }
 theta[s]=t
 for(const v of Object.keys(theta))theta[v]=apply(theta[v],theta)
 add(3,`Thêm ${s} ↦ ${term(t)}. Hợp thành phép thế ${setText(bindings(theta))}.`,eq)
 }else if(Array.isArray(s)&&Array.isArray(t)&&s[0]===t[0]&&s.length===t.length){
 const pairs=s.slice(1).map((v,i)=>[v,t[i+1]])
 pending.unshift(...pairs)
 add(2,`Cùng ký hiệu ${s[0]}. Tách thành ${pairs.map(([u,v])=>term(u)+' = '+term(v)).join(' và ')}.`,eq)
 }else{
 add(4,`Không thể đồng nhất ${term(s)} và ${term(t)} vì khác ký hiệu cứng.`,eq,false)
 return out
 }
 }
 add(4,`MGU là ${setText(bindings(theta))}. Sau thế, hai vế cùng bằng ${term(apply(a,theta))}.`,'',true)
 return out
 }
}
models[201]=(d,p,k,f)=>{
 stage(d,'Kéo hoặc chạm núm dưới mỗi cây để đổi biểu thức gốc.',43)
 const {a,b,theta,eq,ok}=f.state
 for(const [i,X] of [-3.03,3.03].entries()){
 const t=i?b:a
 for(const sign of [-1,1]){
 const x=X+sign*1.25,v=t[sign<0?1:2]
 arrow(d,[X,.42,-1.96],[x,.34,.26],ok===false?orange:ice)
 tile(d,x,.31,term(v),variable(v)?purple:Array.isArray(v)?teal:blue,2.12,.39,ok===true)
 }
 tile(d,X,-1.96,'R',i?orange:blue,1.64,.34)
 }
 tag(d,0,2.52,-2.16,ok===false?'Không hợp nhất':ok?'Hai vế trùng nhau':eq||'Hợp nhất',ok===false?red:ink,.465)
 tag(d,0,.26,1.13,'θ = '+setText(bindings(theta)).replaceAll('↦','→'),teal,.43)
 knob(d,p,'left',-3,2.02,4.29,'Trái',0,2,leftTerms.map(term))
 knob(d,p,'right',3,2.02,4.29,'Phải',0,3,rightTerms.map(term))
}
// The three finite CNFs differ only in the last clauses.
function puzzle(mode){
 const common=[[1,2],[-1,2],[1,-2],[-2,3]]
 return mode===2?common:mode===1?[...common,[-1,-2]]:[...common,[-3,2]]
}
const assignment=a=>a.map(v=>v===0?'·':v>0?'1':'0').join('')
const satModes=['Đủ 5 tuyển','Mâu thuẫn','Có literal thuần']
lessons[202]={
 formula:'SAT(F) ⇔ SAT(F[x ← 1]) ∨ SAT(F[x ← 0])\nSAT(∅) = đúng     □ ∈ F ⇒ SAT(F) = sai',
 family:logic,title:'DPLL cho bài toán SAT',alias:'Davis Putnam Logemann Loveland SAT solver unit propagation CNF pure literal branching backtracking',
 intro:'Một tuyển chỉ còn duy nhất một cách làm đúng. Tận dụng điều đó để tìm phép gán thỏa mãn trước khi phải thử hai nhánh.',
 steps:['Bỏ tuyển đã đúng, loại literal đã sai.','Lan truyền tuyển đơn, gán literal thuần nếu có.','Khi còn phân vân, tách hai nhánh và quay lui nếu cần.'],
 code:['F ← rút gọn CNF theo phép gán','F = ∅ ⇒ SAT, □ ∈ F ⇒ lùi','{l} ∈ F ⇒ đặt l đúng','l thuần ⇒ đặt l đúng','thử hai giá trị của biến chưa gán'],
 detail:'SAT hỏi có tồn tại phép gán làm đúng mọi tuyển hay không. Ba biến P, Q, R nhận 0 hoặc 1. Bốn tuyển chung là P ∨ Q, ¬P ∨ Q, P ∨ ¬Q, ¬Q ∨ R. Chế độ đầu thêm ¬R ∨ Q. Chế độ mâu thuẫn thay tuyển cuối bằng ¬P ∨ ¬Q. Chế độ thứ ba chỉ dùng bốn tuyển chung.\nDấu ✓ đánh dấu tuyển đã đúng, □ là tuyển đã mất mọi literal. Một tuyển rỗng khiến nhánh thất bại, còn không còn tuyển nào cần thỏa thì nhánh thành công. Literal đơn là bắt buộc. Literal thuần chỉ xuất hiện một dấu trong công thức còn lại, cho nó đúng bảo toàn khả năng có nghiệm nhưng có thể bỏ một số nghiệm.\nDPLL thử biến chưa gán đầu tiên theo P, Q, R sau khi rút gọn. Hai nhánh của một biến phủ hết khả năng, bảo đảm tính đầy đủ. Thời gian xấu nhất vẫn theo hàm mũ. Nếu thành công với vài biến tự do, mô phỏng điền 0 vào các vị trí đó.'
 +worked('với đủ năm tuyển và thử 0 trước.','Gán P = 0. P ∨ Q rút thành Q, còn P ∨ ¬Q rút thành ¬Q. Gán Q = 1 theo tuyển đơn đầu tiên làm tuyển kia rỗng.','Lùi về gốc và thử P = 1. ¬P ∨ Q buộc Q = 1. Khi đó ¬Q ∨ R buộc R = 1.','Bộ (1,1,1) thỏa cả năm tuyển nên kết quả là SAT. Thay tuyển cuối bằng ¬P ∨ ¬Q sẽ loại cả nhánh P = 1.',aima+'7'),
 quiz:['Trong DPLL, một tuyển rỗng xuất hiện có nghĩa gì?',['Nhánh hiện tại thất bại','Toàn bộ công thức đã đúng','Cần gán ngẫu nhiên'],0,'Tuyển rỗng là phép hoặc không còn literal đúng tiềm năng. Phép gán hiện tại không thể mở rộng thành nghiệm.'],
 params:[pick('mode','Hệ luật',satModes),pick('first','Thử trước',['0','1'])],
 sim(p){
 const clauses=puzzle(p.mode),out=[]
 const reduce=a=>clauses.map(c=>c.some(l=>a[Math.abs(l)-1]===Math.sign(l))?null:c.filter(l=>!a[Math.abs(l)-1]))
 const add=(line,msg,a,level,focus=-1,sat=null)=>{
 const rows=reduce(a)
 out.push(snap(line,msg,{rows,a:[...a],focus,sat,level},'PQR '+assignment(a),'Còn '+rows.filter(Boolean).length,'Độ sâu '+level))
 }
 function search(a,level){
 const rows=reduce(a),live=rows.filter(Boolean)
 add(0,`PQR = ${assignment(a)}. Còn ${live.length}/${rows.length} tuyển chưa đúng. Dấu · chỉ biến tự do.`,a,level)
 if(!live.length){
 const full=a.map(v=>v||-1)
 add(1,`SAT. PQR = ${assignment(full)} làm đúng mọi tuyển.`,full,level,-1,true)
 return true
 }
 if(live.some(c=>!c.length)){
 add(1,'Có tuyển rỗng □. Phép gán hiện tại dẫn tới mâu thuẫn.',a,level)
 return false
 }
 const singles=live.find(c=>c.length===1),all=live.flat()
 const l=singles?singles[0]:all.find(x=>!all.includes(-x))
 if(l){
 const j=Math.abs(l)-1,next=[...a];next[j]=Math.sign(l)
 add(singles?2:3,`${singles?'Tuyển đơn':'Literal thuần'} ${lit(l)}. Đặt ${names[j]} = ${l>0?1:0} để ${lit(l)} đúng.`,a,level,j)
 return search(next,level)
 }
 const j=a.findIndex(v=>!v)
 for(const bit of [p.first,1-p.first]){
 const next=[...a];next[j]=bit?1:-1
 add(4,`Không còn tuyển đơn hoặc literal thuần. Thử ${names[j]} = ${bit}.`,a,level,j)
 if(search(next,level+1))return true
 add(4,`Nhánh ${names[j]} = ${bit} thất bại. Khôi phục PQR = ${assignment(a)}.`,a,level,j)
 }
 return false
 }
 if(!search([0,0,0],0))add(1,'UNSAT. Mọi nhánh đã dẫn tới mâu thuẫn.',[0,0,0],0,-1,false)
 return out
 }
}
models[202]=(d,p,k,f)=>{
 stage(d,'Kéo hoặc chạm núm để đổi hệ tuyển và thứ tự phân nhánh.',39)
 const {a,rows,focus,sat}=f.state
 for(const [j,x] of [-3.55,0,3.55].entries())tile(d,x,-1.95,names[j]+' = '+(a[j]?Number(a[j]>0):'?'),a[j]===0?slate:a[j]>0?teal:purple,1.94,.49,focus===j)
 for(const [i,c] of rows.entries()){
 const x=(i-(rows.length-1)/2)*2.26,h=c?.length===1?.79:.39
 tile(d,x,.34,c===null?'✓':clause(c),c===null?teal:!c.length?red:c.length===1?orange:blue,1.99,h)
 tag(d,x,.2,1.12,'C'+(i+1),ink,.39)
 }
 tag(d,0,2.44,-2.11,sat==null?'DPLL · '+assignment(a):sat?'SAT':'UNSAT',sat===false?red:ink,.49)
 knob(d,p,'mode',-3,2.02,4.23,'Hệ',0,2,['5 tuyển','Mâu thuẫn','4 tuyển'])
 knob(d,p,'first',3,2.02,4.23,'Thử trước',0,1)
}
const bound=x=>Math.max(0,Math.min(1,x))
const levels=[0,25,50,75,100],shapes=[[1,.5,0,0,0],[0,.5,1,.5,0],[0,0,0,.5,1]],speed=['Chậm','Vừa','Nhanh']
lessons[203]={
 formula:'μ(y) = maxᵣ min(αᵣ,Bᵣ(y))\ny* = Σᵧ yμ(y) / Σᵧ μ(y) khi tổng mức thuộc dương',
 family:knowledge,title:'Suy luận mờ Mamdani',alias:'fuzzy logic fuzzy sets controller membership function centroid defuzzification luật mờ giải mờ trọng tâm',
 intro:'Một phòng vừa hơi ấm vừa khá ẩm. Làm thế nào biến các mô tả có mức độ thành một lệnh tốc độ quạt cụ thể?',
 steps:['Mờ hóa nhiệt độ và độ ẩm thành các độ thuộc.','Dùng min hoặc max cho điều kiện, cắt từng tập đầu ra.','Gộp bằng max rồi tính trọng tâm rời rạc.'],
 code:['μ ← mờ hóa T và H','α = (mát, min(ấm,khô), max(nóng,ẩm))','μᵣ(y) = min(αᵣ, Bᵣ(y))','μ(y) = maxᵣ μᵣ(y)','y* = Σ yμ(y) / Σ μ(y)'],
 detail:'Độ thuộc trong [0,1] diễn tả mức phù hợp với một khái niệm mờ. Nhiệt độ có thể vừa ấm vừa nóng. Các độ thuộc không bắt buộc là xác suất. Ký hiệu c(x) là chặn x vào [0,1]. Độ mát = c((25−T)/5), ấm = c(1−|T−25|/5), nóng = c((T−25)/5). Độ ẩm cao w = c((H−40)/40), độ khô = 1−w.\nBa luật điều khiển là mát thì chậm, ấm VÀ khô thì vừa, nóng HOẶC ẩm thì nhanh. Dùng min cho VÀ và max cho HOẶC. Với lưới tốc độ 0, 25, 50, 75, 100%, ba tập kết luận là (1, 0,5, 0, 0, 0), (0, 0,5, 1, 0,5, 0) và (0, 0, 0, 0,5, 1).\nMamdani cắt mỗi tập kết luận ở mức kích hoạt của luật rồi gộp bằng max. Trọng tâm ở đây tính trên năm điểm rời rạc. Hệ liên tục dùng tích phân trên toàn miền. Nếu không có luật nào kích hoạt, mẫu số bằng 0 và cần quy tắc dự phòng. Ba luật trên luôn có ít nhất một mức dương trong miền điều khiển.'
 +worked('với T = 28 °C và H = 60%.','Độ mát, ấm, nóng lần lượt là 0, 0,4 và 0,6. Độ ẩm cao bằng (60−40)/40 = 0,5, độ khô cũng 0,5.','Ba mức kích hoạt là 0, min(0,4, 0,5) = 0,4 và max(0,6, 0,5) = 0,6. Cắt và gộp được μ = (0, 0,4, 0,4, 0,5, 0,6).','Tổng độ thuộc = 1,9. Tổng có trọng số = 25×0,4+50×0,4+75×0,5+100×0,6 = 127,5. Tốc độ quạt ≈ 67,11%.','Mamdani và Assilian (1975), An Experiment in Linguistic Synthesis with a Fuzzy Logic Controller'),
 quiz:['Hai luật cho độ thuộc 0,4 và 0,5 tại 75%. Khi gộp bằng max được bao nhiêu?',['0,9','0,4','0,5'],2,'Max lấy giá trị lớn hơn tại cùng một điểm đầu ra nên không cộng hai độ thuộc.'],
 params:[slider('temp','T (°C)',15,40,28),slider('humid','H (%)',0,100,60)],
 sim({temp,humid}){
 const cool=bound((25-temp)/5),mild=bound(1-Math.abs(temp-25)/5),hot=bound((temp-25)/5),wet=bound((humid-40)/40)
 const alpha=[cool,Math.min(mild,1-wet),Math.max(hot,wet)],out=[],mu=levels.map(()=>0)
 const list=a=>'('+a.map(v=>fmt(v)).join(' · ')+')'
 const add=(line,msg,idx=-1,bars=mu,answer=null)=>out.push(snap(line,msg,{alpha,mu:[...mu],bars:[...bars],idx,answer},'T '+temp+' °C','H '+humid+'%',answer==null?'Σμ '+fmt(sum(mu)):'Quạt '+fmt(answer,2)+'%'))
 add(0,`T = ${temp} °C. Độ mát, ấm, nóng là ${list([cool,mild,hot])}. H = ${humid}% cho độ ẩm cao ${fmt(wet)}.`)
 add(1,`Cường độ luật. Chậm ${fmt(cool)}, vừa min(${fmt(mild)}, ${fmt(1-wet)}) = ${fmt(alpha[1])}, nhanh max(${fmt(hot)}, ${fmt(wet)}) = ${fmt(alpha[2])}.`)
 for(const [i,b] of shapes.entries()){
 const cut=b.map(v=>Math.min(v,alpha[i]))
 add(2,`Cắt tập “${speed[i]}” tại ${fmt(alpha[i])} cho ${list(cut)}.`,i,cut)
 cut.forEach((v,j)=>mu[j]=Math.max(v,mu[j]))
 add(3,`Lấy max theo từng mức tốc độ. Tập gộp sau luật ${i+1} là ${list(mu)}.`,i)
 }
 const terms=mu.map((v,j)=>levels[j]*v),numerator=sum(terms),denominator=sum(mu),answer=numerator/denominator
 add(4,`Tổng yμ = ${terms.map(v=>fmt(v)).join(' + ')} = ${fmt(numerator)}. Tổng μ = ${fmt(denominator)}.`)
 add(4,`Trọng tâm = ${fmt(numerator)} / ${fmt(denominator)} ≈ ${fmt(answer,2)}%. Đây là lệnh tốc độ quạt.`,-1,mu,answer)
 return out
 }
}
models[203]=(d,p,k,f)=>{
 stage(d,'Kéo hoặc chạm hai núm để điều chỉnh nhiệt độ và độ ẩm.',36,.92)
 const {alpha,bars,idx,answer}=f.state
 for(const [i,x] of [-3.69,0,3.69].entries()){
 const c=[blue,teal,orange][i]
 d.box(x,.16,-2.13,3.12,.31,.83,navy)
 if(alpha[i])d.box(x+1.42*(alpha[i]-1),.42,-2.13,2.84*alpha[i],.23,.62,idx===i?gold:c)
 tag(d,x,1.23,-2.13,speed[i]+' '+fmt(alpha[i]),idx===i?teal:ink,.44)
 }
 for(const [j,v] of bars.entries()){
 const x=(j-2)*2.15,h=.17+v*1.46
 d.cyl(x,.13,.28,.71,.25,navy)
 d.cyl(x,.19+h/2,.28,.55,h,f.line===2?[blue,teal,orange][idx]:blue)
 d.cyl(x,.21+h,.28,.62,.12,f.line===2?gold:mint)
 tag(d,x,.63+h,.28,fmt(v),ink,.44)
 tag(d,x,.17,1.09,levels[j]+'%',ink,.39)
 }
 if(answer!=null){
 const x=(answer-50)*.086
 d.line([x,.06,.27],[x,2.67,.27],.045,orange)
 d.ball(x,2.71,.27,.153,gold)
 }
 tag(d,0,2.56,-2.21,answer!=null?'Trọng tâm · '+fmt(answer,2)+'%':f.line===2?'Tập bị cắt':'Tập gộp · μ(y)',ink,.48)
 knob(d,p,'temp',-3,2.09,4.42,'Nhiệt',15,40,null,' °C')
 knob(d,p,'humid',3,2.09,4.42,'Ẩm',0,100,null,'%')
}
const categories=['Sẻ','Cánh cụt','Cá'],attributes=['Bay','Đẻ trứng','Hô hấp']
const taxonomy={
 'Sẻ':{parent:'Chim'},'Cánh cụt':{parent:'Chim',Bay:false},'Cá':{parent:'Động vật',Bay:false},
 'Chim':{parent:'Động vật',Bay:true,'Đẻ trứng':true},'Động vật':{'Hô hấp':true}
}
lessons[204]={
 formula:'k* = min{k ≥ 0 ∣ lớp cha bậc k khai báo a}\nGiá trị a lấy từ lớp k*, nếu tập rỗng thì chưa biết.',
 family:knowledge,title:'Mạng ngữ nghĩa và kế thừa',alias:'semantic networks knowledge representation is-a instance-of inheritance defaults exceptions nonmonotonic reasoning ontology',
 intro:'Biết chim thường bay, vì sao ta vẫn kết luận chim cánh cụt không bay? Hãy lần theo nguồn của từng thuộc tính.',
 steps:['Nối cá thể Mi với lớp trực tiếp.','Tìm thuộc tính từ lớp cụ thể lên lớp tổng quát.','Dùng khai báo gần nhất, phân biệt giá trị sai với chưa biết.'],
 code:['v ← lớp trực tiếp của Mi','nếu v có thuộc tính a, đọc v[a]','nếu chưa có, v ← lớp cha của v','dừng ở khai báo gần nhất','hết lớp ⇒ chưa biết'],
 detail:'Một mạng ngữ nghĩa gồm các nút khái niệm, cá thể và các cạnh có nhãn. Mi là một cá thể, nối tới lớp bằng quan hệ thuộc lớp. “Cánh cụt là một loại Chim” dùng cạnh lớp con. Phân biệt hai quan hệ vì một lớp con đại diện cho tập cá thể, còn Mi chỉ là một phần tử.\nMạng trong bài có một cha cho mỗi lớp. Động vật có thuộc tính hô hấp. Chim mặc định bay và đẻ trứng. Sẻ không khai báo thêm. Cánh cụt ghi đè thuộc tính bay thành sai. Cá cũng ghi bay là sai nhưng mạng không ghi thuộc tính đẻ trứng cho Cá. Đây là cơ sở tri thức minh họa có chủ ý bỏ trống một số thuộc tính.\nƯu tiên khai báo gần nhất là kế thừa mặc định, một dạng suy luận phi đơn điệu. Bổ sung thông tin cụ thể có thể rút lại kết luận cũ. Trên cây cao h, tra cứu mất O(h) bước. Với đa kế thừa cần có chính sách cho các cha mâu thuẫn, với đồ thị có vòng cần đánh dấu nút đã thăm.'
 +worked('khi Mi thuộc lớp Cánh cụt.','Hỏi Bay. Cánh cụt khai báo trực tiếp Bay = sai, nên dừng ngay sau một lớp. Mặc định ở Chim không ghi đè ngoại lệ.','Hỏi Đẻ trứng. Cánh cụt không định nghĩa, đi lên Chim và nhận đúng sau hai lớp.','Hỏi Hô hấp. Đi tiếp qua Chim tới Động vật, nhận đúng sau ba lớp. Đổi Mi sang Cá rồi hỏi Đẻ trứng để thấy kết quả chưa biết.','Brachman và Levesque (2004), Knowledge Representation and Reasoning, chương 10 về mạng kế thừa'),
 quiz:['Không tìm thấy thuộc tính ở bất kỳ lớp cha nào. Kết quả ở đây là gì?',['Chưa biết','Sai','Đúng'],0,'Mạng dùng giả định thế giới mở. Thiếu thông tin không tương đương với một khai báo phủ định.'],
 params:[pick('kind','Lớp',categories,1),pick('attr','Thuộc tính',attributes)],
 sim(p){
 const out=[],visited=[],attr=attributes[p.attr]
 let node=categories[p.kind]
 const add=(line,msg,value=null)=>out.push(snap(line,msg,{visited:[...visited],node,value,attr,source:value==null?null:node},'Mi · '+categories[p.kind],'Đã xét '+visited.length+' lớp'))
 add(0,`Mi thuộc lớp ${node}. Cần tìm thuộc tính “${attr}”. Đi theo cạnh lớp cha nếu chưa có khai báo.`)
 while(node&&!visited.includes(node)){
 visited.push(node)
 const info=taxonomy[node]
 if(Object.hasOwn(info,attr)){
 const yes=info[attr]
 add(1,`Tìm thấy “${attr}” tại ${node}. Giá trị được ghi trực tiếp là ${yes?'đúng':'sai'}.`,yes)
 add(3,`Kết luận Mi có thuộc tính ${attr} = ${yes?'đúng':'sai'}. Nguồn gần nhất là ${node}, sau ${visited.length} lớp.`,yes)
 return out
 }
 add(1,`${node} chưa ghi “${attr}”. Thiếu khai báo ở một lớp chưa xác định giá trị của thuộc tính.`)
 if(!info.parent)break
 node=info.parent
 add(2,`Đi từ ${visited.at(-1)} lên lớp cha ${node}. Tiếp tục hỏi “${attr}”.`)
 }
 add(4,`Không có khai báo “${attr}” trên đường ${visited.join(' → ')}. Kết quả là chưa biết.`)
 return out
 }
}
models[204]=(d,p,k,f)=>{
 stage(d,'Kéo Mi sang lớp khác hoặc chạm để đổi lớp. Núm đổi câu hỏi.',44,.73,-4)
 const {visited,node,value,attr}=f.state,px=[-4.14,-.86,3.65],loc={'Động vật':[1.27,-2.13],'Chim':[-2.5,-1.03],'Sẻ':[px[0],.55],'Cánh cụt':[px[1],.55],'Cá':[px[2],.55]}
 for(const [v,[x,z]] of Object.entries(loc)){
 const parent=taxonomy[v].parent
 if(parent){
 const [X,Z]=loc[parent]
 arrow(d,[x,.27,z],[X,.27,Z],visited.includes(v)&&(visited.includes(parent)||node===parent)?gold:ice,.073)
 }
 }
 for(const [v,[x,z]] of Object.entries(loc)){
 const active=v===node
 tile(d,x,z,v,active&&value===false?red:visited.includes(v)?teal:blue,v.length>6?2.38:1.9,.38,active)
 }
 const x=px[p.kind],g=d.group(x,.33,2.16,{name:'Cá thể Mi',click:()=>d.set('kind',(p.kind+1)%3),drop:nx=>d.set('kind',range(3).reduce((a,b)=>Math.abs(px[a]-nx)<Math.abs(px[b]-nx)?a:b))})
 arrow(d,[x,.23,2.03],[x,.27,.59],gold)
 d.cyl(0,0,0,.55,.31,orange,g)
 d.cyl(0,.19,0,.59,.14,gold,g)
 tag(d,0,.59,0,'Mi',ink,.46,g)
 tag(d,-2.45,2.12,-2.26,attr+' · '+(value==null?f.line===4?'chưa biết':'?':value?'đúng':'sai'),value===false?red:ink,.48)
 knob(d,p,'attr',p.kind===2?-2.53:2.48,2.03,3.49,'Hỏi',0,2,attributes)
}
})()
