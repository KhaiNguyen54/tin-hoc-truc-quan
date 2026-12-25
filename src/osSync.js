// Concurrency traces use one event at a time. Copy mutable queues before displaying them.
;(()=>{
const ink='#143746',gold='#ffc657',mint='#65dbb4',blue='#428ec4',ice='#b3dcea',red='#ff8765',paper='#fff3cc',violet='#b69ce4'
const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)),seq=n=>row(n,i=>i),sum=a=>a.reduce((s,v)=>s+v,0)
const num=(name,label,value,min,max)=>({name,label,value,min,max,slider:true})
const opt=(name,label,...options)=>({name,label,value:0,options})
const frame=(line,msg,stats,state)=>({line,msg,stats,state})
const P=i=>'P'+i
function lesson(id,title,alias,intro,steps,code,formula,theory,example,quiz,params,trial,sim,model){
 const detail=[...theory,...example.map((s,i)=>'Bước '+(i+1)+'. '+s)].join('\n')
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),formula,detail,quiz,params,trial,sim}
 models[id]=model
}
function board(d,hint,el=30,y=1.08,yaw=-5){d.view(yaw,el,y,14);d.base();d.hint(hint)}
function tag(d,x,y,z,s,c=ink,g,h=.5){d.tag(x,y,z,s,h,c===ink?paper:ink,c,g)}
function key(d,p,name,n){return {name:'Đổi phương án',click:()=>d.set(name,(p[name]+1)%n,true)}}
function rail(d,key,value,min,max,text){
 const x=-4.5+9*(value-min)/(max-min)
 d.box(0,.21,2.12,10,.32,.69,ink);d.box(0,.39,2.12,9.4,.06,.12,ice)
 const g=d.group(x,.55,2.12,{id:key,name:'Kéo để đổi '+text,plane:'xy',drop:x=>d.set(key,min+(x+4.5)*(max-min)/9,true),click:()=>d.set(key,value===max?min:value+1,true)})
 d.cyl(0,0,0,.46,.32,gold,g);tag(d,0,.05,.26,text,gold,g)
}
function worker(d,x,z,id,c,action={}){
 const g=d.group(x,0,z,{id,...action})
 d.cyl(0,.18,0,.54,.24,ink,g)
 d.cyl(0,.49,0,.43,.52,c,g)
 d.ball(0,1,0,.32,c,g)
 tag(d,0,1.65,0,id,c,g)
}
function tile(d,x,y,z,s,c=ice,w=1.27,opts={}){
 const g=d.group(x,y,z,opts)
 d.box(0,0,0,w,.49,.88,c,g)
 tag(d,0,.19,.09,s,c,g)
}
function strip(d,x,z,w,c){
 d.box(x,.12,z,w,.19,.88,ink);d.box(x,.23,z,w-.12,.08,.36,c)
}
const labels=['P0','P1']
lesson(371,'Loại trừ tương hỗ với Peterson','critical section mutual exclusion turn flag vùng găng',
 'Hai luồng đều muốn vào vùng tới hạn. Biến lượt và hai cờ quan tâm giúp phân xử khi cả hai cùng giơ cờ.',
 'Mỗi luồng dựng cờ rồi nhường lượt cho bên kia.|Chờ nếu bên kia muốn vào và đang được nhường.|Xóa cờ khi ra khỏi vùng tới hạn.',
 'flag[i] = 1|turn = 1−i|while flag[j] và turn = j: chờ|vào vùng tới hạn|flag[i] = 0',
 'Chờᵢ = flagⱼ ∧ (turn = j), j = 1−i\nTrong vùng tới hạn, I₀ + I₁ ≤ 1',
 ['Peterson dùng hai cờ và một biến lượt dùng chung. Cờ cho biết luồng còn muốn vào hay đang ở trong vùng tới hạn. Iᵢ bằng 1 khi luồng i đang ở bên trong. Nếu cả hai cờ đều bật thì turn chỉ có thể ưu tiên một luồng.',
 'Mô hình giả định từng lần đọc và ghi nguyên tử, thứ tự bộ nhớ nhất quán tuần tự và các luồng đều được tiếp tục chạy. Khi cả hai cùng đòi vào, luồng ghi turn cuối tự nhường. Nếu luồng kia ra rồi xin vào lại, nó phải nhường lượt cho người còn đợi. Mã chạy trên máy hiện đại cần thao tác nguyên tử và thứ tự bộ nhớ phù hợp.'],
 ['P0 và P1 lần lượt đặt cờ. Ta có flag = [1,1]. P0 ghi turn = 1 rồi P1 ghi turn = 0.',
 'P0 kiểm tra 1 ∧ (0 = 1) được 0 nên vào. P1 kiểm tra 1 ∧ (0 = 0) được 1 nên chờ. I₀+I₁ = 1.',
 'P0 ra, xóa flag₀. P1 thấy 0 ∧ (0 = 0) bằng 0 nên vào. Hai luồng đều đi qua sau hai lượt.'],
 ['Cả hai cờ đều bật. Nếu P0 ghi turn cuối, ai vào trước?',['P0','P1','Cả hai'],1,'P0 ghi turn = 1 nên nhường P1.'],
 [opt('first','Ghi lượt trước',...labels)],['first',1,'Để P1 ghi lượt trước. Luồng nào sẽ phải đợi?'],({first})=>{
 const f=[],flag=[0,0],order=[],second=1-first
 let turn=-1,inside=-1
 function add(line,msg){
 f.push(frame(line,msg,['Cờ '+flag.join(' '),'Lượt '+(turn<0?'—':turn),'Đã vào '+order.length],{flag:[...flag],turn,inside,order:[...order]}))
 }
 for(const i of [first,second]){
 flag[i]=1;add(0,P(i)+' muốn vào nên dựng cờ của mình.')
 turn=1-i;add(1,P(i)+' ghi turn = '+turn+', nhường cho '+P(turn)+'.')
 }
 for(const i of [first,second]){
 add(2,P(i)+' đi tiếp vì '+(flag[1-i]?'được nhường lượt. '+P(1-i)+' phải chờ.':'cờ bên kia đã hạ.'))
 inside=i;order.push(i);add(3,P(i)+' ở trong vùng tới hạn. Chỉ có một luồng bên trong.')
 inside=-1;flag[i]=0;add(4,P(i)+' rời vùng và hạ cờ.'+(i===second?' Thứ tự là '+order.map(P).join(' → ')+'.':''))
 }
 return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo nút vàng hoặc chạm một luồng để chọn bên ghi lượt trước.')
 d.cyl(0,.16,-.7,1.4,.3,s.inside<0?ink:mint)
 tag(d,0,2.52,-.7,'Vùng tới hạn')
 labels.forEach((name,i)=>{
 const side=i?1:-1,x=4.21*side
 d.cyl(x-side,.92,-1.69,.055,1.84,ink)
 d.box(x-side*1.38,s.flag[i]?1.73:.49,-1.69,.73,.51,.12,s.flag[i]?gold:ice)
 worker(d,s.inside===i?0:x,-.7,name,s.inside===i?mint:s.flag[i]?gold:ice,{name:'Cho '+name+' ghi lượt trước',click:()=>d.set('first',i,true)})
 tag(d,x,.27,.68,'Cờ '+s.flag[i])
 })
 rail(d,'first',p.first,0,1,P(p.first))
})
lesson(372,'Test-and-Set và Compare-and-Swap','TAS CAS atomic read modify write khóa nguyên tử',
 'Nhiều luồng cùng thử lấy một khóa đang rảnh. Hai lệnh nguyên tử bảo đảm chỉ một bên thắng nhưng số lần ghi logic có thể khác.',
 'Xếp các lệnh theo thứ tự nguyên tử.|TAS luôn ghi 1, CAS chỉ ghi khi thấy 0.|Chủ khóa thả bằng cách ghi 0.',
 'lock = 0|old = TAS(lock) hoặc CAS(lock,0,1)|thắng nếu giá trị cũ = 0|chủ khóa ghi lock = 0',
 'TAS(x) → (x_cũ, 1)\nCAS(x, a, b) → (x_cũ, x_cũ = a ? b : x_cũ)',
 ['TAS và CAS gộp kiểm tra với cập nhật vào một thao tác nguyên tử. Trong mô hình, cả hai trả giá trị cũ. CAS so với giá trị kỳ vọng 0 và chỉ đặt 1 khi khớp. Mỗi luồng thử đúng một lần trước khi chủ khóa thả.',
 'Phân biệt số lần ghi theo ngữ nghĩa lệnh với số giao dịch trên bộ nhớ đệm. CAS thất bại vẫn có thể tạo lưu lượng trên liên kết giữa các lõi. Một khóa thực tế còn cần ngữ nghĩa acquire khi chiếm và release khi thả.'],
 ['Bốn luồng cùng thử lấy khóa. P0 thấy 0, đặt 1 và trở thành chủ. P1, P2, P3 đều thấy 1.',
 'TAS thực hiện 1+3 = 4 lần ghi logic khi thử. Với CAS, chỉ P0 ghi, tổng là 1 lần.',
 'Tỉ lệ thắng bằng 1/4 = 25%. Tính cả lần thả thì số lần ghi là 5 với TAS và 2 với CAS.'],
 ['Với sáu luồng và TAS, bao nhiêu lần thử thất bại?',['0','1','5'],2,'Trong một vòng giữ khóa, chỉ lệnh đầu thấy giá trị cũ bằng 0.'],
 [num('n','Số luồng',4,2,6),opt('mode','Lệnh','TAS','CAS')],['mode',1,'Chuyển sang CAS. Số lần ghi khi thử khóa có giảm không?'],({n,mode})=>{
 const f=[]
 let lock=0,writes=0,tries=0
 function add(line,msg){f.push(frame(line,msg,['Khóa '+lock,'Thử '+tries,'Ghi khi thử '+writes],{lock,writes,tries}))}
 add(0,'Khóa ở trạng thái 0. Các lệnh được tuần tự hóa theo thứ tự P0 tới '+P(n-1)+'.')
 for(let i=0;i<n;i++){
 const old=lock
 if(!old||!mode){lock=1;writes++}
 tries++;add(1,P(i)+' đọc '+old+(old&&mode?' và CAS không ghi.':' và ghi 1 trong cùng thao tác.'))
 add(2,P(i)+(old?' không chiếm được khóa lần này.':' thắng và giữ khóa tới cuối vòng.'))
 }
 lock=0;add(3,'P0 ghi 0 để thả. Tổng cả lần thả là '+(writes+1)+' lần ghi logic.');return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo số luồng. Chạm khối khóa để đổi lệnh TAS hoặc CAS.')
 const x=i=>(i-(p.n-1)/2)*1.83
 for(let i=0;i<p.n;i++){
 const c=i>=s.tries?ice:i?red:mint
 tile(d,x(i),.49,.25,P(i),c,1.44)
 d.line([x(i),.22,.16],[0,.22,-1.62],.076,c)
 }
 const g=d.group(0,.97,-1.74,key(d,p,'mode',2))
 d.box(0,0,0,2.96,1.49,1.32,s.lock?gold:blue,g)
 tag(d,0,.21,.7,(p.mode?'CAS':'TAS')+' · '+s.lock,ink,g)
 tag(d,0,1.39,0,s.lock?'Chủ P0':'Khóa rảnh',paper,g)
 if(s.tries){
 const h=d.group(x(s.tries-1),1.24,.25,{id:'cursor'})
 d.ball(0,0,0,.21,gold,h)
 }
 rail(d,'n',p.n,2,6,p.n+' luồng')
})
// Segments are measured in scheduler time units, with the same scale in adjacent tracks.
function track(d,name,z,end,segments,now,action){
 const X=t=>-3.5+8.8*t/end
 if(action)tile(d,-4.63,.52,z,name,paper,1.73,action)
 else tag(d,-4.63,.52,z,name)
 strip(d,.9,z,9,ink)
 for(let [a,b,c] of segments){
 const w=X(b)-X(a)
 if(w>0)d.box((X(a)+X(b))/2,.46,z,w,.34,.77,c)
 }
 const g=d.group(X(now),.89,z,{id:'t'+name})
 d.ball(0,0,0,.17,gold,g)
}
lesson(373,'Khóa quay và mutex ngủ','spinlock sleeping mutex context switch chờ bận',
 'Luồng thứ hai nên quay chờ hay nhường lõi? So chi phí xử lý và thời điểm lấy được khóa trên máy có hai lõi.',
 'Chủ khóa giữ thêm H đơn vị.|Quay chờ tốn H, ngủ rồi thức tốn hai lần chuyển.|So riêng chi phí CPU và độ trễ.',
 't = 0|quay hoặc chuyển ra|đợi chủ khóa thả tại H|thức nếu đã ngủ|so chi phí CPU',
 'CPU_quay = H, CPU_ngủ = 2C\nT_lấy_quay = H, T_lấy_ngủ = H + C',
 ['Khóa quay liên tục kiểm tra cho tới khi lấy được khóa. Luồng bị chặn bởi mutex có thể ngủ để lõi chạy công việc khác. Nhiều mutex thực tế quay một lúc trước khi ngủ, còn bài này tách hai chính sách thuần túy.',
 'Giả sử chủ khóa chạy trên lõi riêng, thời gian giữ còn lại H ít nhất bằng phí chuyển C. Có việc khác sẵn sàng trên lõi thứ hai. Bỏ qua phí kiểm tra cuối, trễ đánh thức ngoài C và tranh chấp bộ nhớ đệm.'],
 ['Chủ giữ thêm H = 6 µs. Nếu quay liên tục, lõi thứ hai tốn 6 µs CPU, lấy khóa ở t = 6.',
 'Với C = 1 µs, chuyển ra và vào tốn 2×1 = 2 µs CPU. Lõi làm việc khác trong đoạn [1,6).',
 'Ngủ giảm 6−2 = 4 µs CPU chi phí nhưng lấy khóa ở 6+1 = 7 µs, chậm hơn 1 µs.'],
 ['Nếu H = 4 và C = 2, cách nào tốn ít CPU hơn?',['Quay','Ngủ','Bằng nhau'],2,'Chi phí bằng nhau ở H = 2C. Thời điểm lấy khóa vẫn khác nhau.'],
 [num('h','H (µs)',6,2,10),num('c','C (µs)',1,1,2)],['h',2,'Rút thời gian giữ xuống 2 µs. Lợi thế về chi phí CPU của cách ngủ còn bao nhiêu?'],({h,c})=>{
 const saving=h-2*c
 return ['Hai cách bắt đầu đợi lúc t = 0. Màu đỏ là CPU quay chờ, tím là phí chuyển.',
 'Đã qua '+c+' µs. Luồng ngủ đã nhường lõi. Đoạn xanh ngọc là thời gian làm việc khác.',
 'Ở t = '+h+', chủ thả khóa. Cách quay có thể lấy ngay, cách ngủ cần chuyển về.',
 'Luồng ngủ lấy khóa tại '+(h+c)+' µs. Tổng phí chuyển '+2*c+' µs.',
 'Chi phí quay trừ chi phí ngủ bằng '+h+' − '+2*c+' = '+saving+' µs.']
 .map((msg,i)=>frame(i,msg,['Quay '+h+' µs','Ngủ '+2*c+' µs','Chênh '+saving+' µs'],{t:[0,c,h,h+c,h+c][i],saving}))
},(d,p,k,{state:s})=>{
 board(d,'Kéo thời gian giữ. Chạm khối tím để thay phí mỗi lần chuyển.',39,.62)
 const {h,c}=p
 track(d,'Quay',-1.88,h+c,[[0,Math.min(h,s.t),red]],Math.min(s.t,h))
 track(d,'Ngủ',-.42,h+c,[[0,Math.min(c,s.t),violet],[c,Math.min(h,s.t),mint],[h,s.t,violet]],s.t)
 tile(d,-3.34,.42,.94,'C = '+c+' µs',violet,2.55,{name:'Đổi chi phí chuyển',click:()=>d.set('c',3-c,true)})
 tag(d,1.46,.46,.94,'t = '+s.t+' µs')
 rail(d,'h',h,2,10,h+' µs')
})
lesson(374,'Semaphore đếm','counting semaphore P V wait signal FIFO tài nguyên',
 'Năm tác vụ cùng muốn dùng một nhóm máy in. Theo dõi từng giấy phép trống và từng tác vụ phải ngủ.',
 'wait lấy một giấy phép nếu còn.|Hết phép thì xếp hàng FIFO.|signal trao trực tiếp cho đầu hàng hoặc tăng số phép trống.',
 'S = K|wait nếu S > 0 thì S -= 1|nếu hết, đưa vào hàng đợi|signal trao cho người kế|nếu không ai đợi, S += 1',
 'S + A = K, 0 ≤ S ≤ K\nQ_đỉnh = max(0, N − K)',
 ['Semaphore đếm lưu số giấy phép còn trống S. Mỗi tác vụ đang in giữ một giấy phép, tổng cộng A giấy phép đang dùng. Mô hình dùng quy ước S không âm và quản lý người ngủ bằng hàng đợi riêng.',
 'Thử và giảm S phải là một bước nguyên tử. Khi có người chờ, signal chuyển thẳng giấy phép cho họ trước khi người mới có thể chen vào. FIFO và việc người vào trước hoàn tất trước là giả định để lịch mô phỏng xác định.'],
 ['K = 2 máy, N = 5 tác vụ cùng đến. Hai lần wait đầu làm S từ 2 xuống 0.',
 'Ba tác vụ P2, P3, P4 xếp hàng. P0 in xong, phép trao cho P2 nên S vẫn bằng 0 và Q còn 2.',
 'Sau cả năm lần signal, không tác vụ nào giữ phép nữa. S = K−A = 2−0 = 2.'],
 ['Ba giấy phép và năm người cùng đến. Hàng đợi dài nhất?',['2','3','5'],0,'Ba người nhận phép, hai người phải đợi.'],
 [num('cap','Số máy',2,1,4)],['cap',4,'Tăng lên bốn máy. Hàng đợi dài nhất thay đổi thế nào?'],({cap})=>{
 const f=[],active=[],q=[],done=[],printers=Array(cap).fill(null)
 let peak=0
 function add(line,msg){
 const free=cap-active.length
 peak=Math.max(peak,q.length)
 f.push(frame(line,msg,['Trống '+free,'Đợi '+q.length,'Đã in '+done.length],{free,active:[...active],printers:[...printers],q:[...q],done:[...done],peak}))
 }
 add(0,'Có '+cap+' giấy phép trống. Cả năm tác vụ sắp gọi wait.')
 for(const i of seq(5)){
 if(active.length<cap){printers[active.length]=i;active.push(i);add(1,P(i)+' lấy một giấy phép và bắt đầu in.')}
 else{q.push(i);add(2,P(i)+' phải ngủ ở vị trí '+q.length+' trong hàng đợi.')}
 }
 while(active.length){
 const a=active.shift(),slot=printers.indexOf(a)
 printers[slot]=null;done.push(a)
 if(q.length){const b=q.shift();printers[slot]=b;active.push(b);add(3,P(a)+' in xong, chuyển phép cho '+P(b)+'. S vẫn bằng 0.')}
 else add(4,P(a)+' trả phép. Còn '+(cap-active.length)+' máy trống.')
 }
 return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo số máy in. Chạm mỗi tác vụ để xem lần gọi wait của nó.',36,1)
 row(p.cap,i=>{
 const x=(i-(p.cap-1)/2)*2.65
 d.box(x,.47,-1.71,2.04,.87,1.17,blue);d.box(x,.99,-1.85,1.35,.38,.21,paper)
 tag(d,x,1.67,-1.71,s.printers[i]!=null?'In '+P(s.printers[i]):'Trống',s.printers[i]!=null?mint:ice)
 })
 seq(5).forEach(i=>{
 const c=s.done.includes(i)?ice:s.active.includes(i)?mint:s.q.includes(i)?red:paper
 tile(d,(i-2)*2.08,.45,.43,P(i),c,1.6,{name:'Lần chờ của '+P(i),click:()=>d.jump(i+1)})
 if(s.q.includes(i))tag(d,(i-2)*2.08,1.21,.43,'Q'+(s.q.indexOf(i)+1))
 })
 rail(d,'cap',p.cap,1,4,p.cap+' máy')
})
lesson(375,'Bộ đệm hữu hạn','producer consumer bounded buffer circular queue semaphore nhà sản xuất tiêu thụ',
 'Một bên đặt sản phẩm vào vòng đệm, bên kia lấy ra theo thứ tự. Điều gì xảy ra khi con trỏ ghi bắt kịp con trỏ đọc?',
 'Bên ghi đợi ô trống, bên đọc đợi dữ liệu.|Giữ mutex khi cập nhật ô và con trỏ vòng.|Nhả mutex rồi báo cho phía đối diện.',
 'empty = N, full = 0|P: wait(empty) trước mutex|ghi vào w rồi tăng w mod N|P: unlock, signal(full)|C: wait(full) trước mutex|đọc r, tăng r, unlock, signal(empty)',
 'w = số lần ghi mod N, r = số lần đọc mod N\nfull + empty + số phép đang giữ = N',
 ['Hai semaphore đếm các ô trống và ô có dữ liệu. Mutex bảo vệ cập nhật vùng nhớ chung. Phải đợi semaphore thích hợp trước khi giữ mutex, nếu không bên kia có thể bị chặn khi cố tạo điều kiện đánh thức.',
 'Trong mô hình có một bên ghi và một bên đọc. Bên ghi được chạy đến khi hết chỗ, sau đó bên đọc lấy một phần tử để đánh thức nó. Mỗi bước giữ phép trước khi công bố thay đổi làm giảm tổng full + empty đi một đơn vị. Trong cảnh, r là vị trí đọc còn w là vị trí ghi tiếp theo. Hai con trỏ trùng nhau có thể là rỗng hoặc đầy.'],
 ['Có N = 3 ô đánh số 0, 1, 2. Ghi A, B, C rồi công bố, w = 3 mod 3 = 0, full = 3, empty = 0.',
 'Ghi D phải đợi. Lấy A ở ô 0, r thành 1, full = 2. Một phép trống được trao cho bên ghi.',
 'Ghi D vào ô 0, w = 1. Dù w = r = 1, full = 3. Thứ tự đọc tiếp là B, C, D.'],
 ['Có bốn ô, đã ghi 7 và đọc 5. Con trỏ ghi và đọc ở đâu?',['3 và 1','1 và 3','7 và 5'],0,'Lấy số lần thao tác theo modulo 4, được 7 mod 4 = 3 và 5 mod 4 = 1.'],
 [num('cap','Số ô',3,2,5),num('n','Sản phẩm',5,3,7)],['cap',5,'Tăng sức chứa lên năm ô. Còn lần nào bên ghi phải đợi không?'],({cap,n})=>{
 const f=[],buf=Array(cap).fill(''),out=[]
 let empty=cap,full=0,r=0,w=0,waits=0,held=''
 function add(line,msg){
 f.push(frame(line,msg,['Trống '+empty,'Đầy '+full,'Chờ '+waits],{empty,full,r,w,buf:[...buf],out:[...out],waits,held}))
 }
 function read(){
 full--;held='C';add(4,'Bên đọc lấy một phép full rồi khóa mutex để đọc ô '+r+'.')
 const v=buf[r];out.push(v);buf[r]='';r=(r+1)%cap;held='';empty++
 add(5,'Lấy '+v+' rồi nhả mutex. Báo thêm một ô trống. Con trỏ đọc tới '+r+'.')
 }
 add(0,'Vòng đệm có '+cap+' ô trống, con trỏ đọc và ghi cùng ở ô 0.')
 for(const v of 'ABCDEFG'.slice(0,n)){
 if(!empty){waits++;add(1,'Không còn ô trống. Bên ghi đợi để gửi '+v+', không giữ mutex.');read()}
 empty--;held='P';add(1,'Bên ghi có một phép empty rồi khóa mutex để ghi '+v+'.')
 const old=w;buf[w]=v;w=(w+1)%cap
 add(2,'Ghi '+v+' vào ô '+old+'. Con trỏ kế là ('+old+' + 1) mod '+cap+' = '+w+'.')
 held='';full++;add(3,'Mở khóa và công bố thêm một phần tử. full = '+full+'.')
 }
 while(full)read()
 return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo số ô. Chạm một ô để tăng số sản phẩm.',42,.75,0)
 row(p.cap,i=>{
 const a=2*Math.PI*i/p.cap,x=4.25*Math.sin(a),z=-.5-1.67*Math.cos(a)
 const g=d.group(x,0,z,{name:'Tăng số sản phẩm',click:()=>d.set('n',p.n===7?3:p.n+1,true)})
 d.cyl(0,.26,0,.86,.51,ink,g);d.cyl(0,.64,0,.67,.41,s.buf[i]?mint:ice,g)
 tag(d,0,.99,.08,i+' · '+(s.buf[i]||'–'),s.buf[i]?mint:ice,g)
 if(i===s.w||i===s.r)tag(d,0,1.83,0,i===s.w&&i===s.r?'r = w':i===s.w?'w':'r',gold,g)
 })
 tag(d,-3.48,2.81,-2.12,s.held?'Mutex · '+s.held:'Mutex rảnh',s.held?gold:ink)
 tag(d,3.24,2.81,-2.12,'Ra · '+(s.out.join('')||'–'))
 rail(d,'cap',p.cap,2,5,p.cap+' ô')
})
lesson(376,'Bài toán đọc và ghi','readers writers RW lock reader preference writer preference starvation',
 'Một người ghi đang xếp hàng khi vẫn còn người đọc. Nếu thêm người đọc mới, cho vào luôn hay bắt đợi?',
 'Các lượt đọc có thể chạy đồng thời.|Ghi cần toàn quyền truy cập.|Chọn có đóng cửa đọc khi đã có người ghi chờ.',
 'R0 đọc từ 0 đến 3|W đến ở 1, xếp hàng|R mới đến ở 2|khi hết người đọc, cho W ghi|sau ghi, đánh thức người đọc',
 'W ∈ {0,1}, W × R = 0\nChờ ghi = thời điểm bắt đầu ghi − thời điểm đến',
 ['Khóa đọc ghi cho nhiều người đọc cùng lúc nếu không có người ghi bên trong. Mô hình có một người ghi, R là số người đọc đang giữ khóa và W cho biết có đang ghi không.',
 'Ưu tiên đọc cho người mới nhập nhóm đang đọc. Nếu người đọc nối tiếp không dứt, người ghi có thể bị bỏ đói. Ưu tiên ghi chặn lượt đọc mới kể từ khi có người ghi đợi. Nếu luôn có yêu cầu ghi, chiều ngược lại cũng có thể bị đói.'],
 ['R0 giữ khóa từ t = 0 tới 3. W đến lúc 1, cần ghi 2 đơn vị. Hai người đọc mới đến lúc 2, cùng cần 4 đơn vị.',
 'Ưu tiên đọc cho cả hai vào lúc 2 và ra lúc 6. W bắt đầu tại 6, chờ 6−1 = 5 và kết thúc tại 8.',
 'Ưu tiên ghi cho W vào lúc 3, chờ 3−1 = 2. Độc giả mới vào lúc 5 và ra lúc 9, mỗi người đợi 5−2 = 3.'],
 ['R = 2 người đang đọc. W muốn ghi thì làm gì?',['Ghi cùng lúc','Chờ R = 0','Chỉ đợi một người'],1,'Không được để việc ghi chồng lấn với bất kỳ lượt đọc nào.'],
 [opt('mode','Ưu tiên','Đọc','Ghi'),num('dur','Thời gian đọc',4,2,6)],['mode',1,'Ưu tiên ghi. Ai được lợi và ai phải đợi thêm?'],({mode,dur})=>{
 const start=mode?3:2+dur,batch=mode?5:2,end=Math.max(start+2,batch+dur),f=[]
 function add(line,t,msg){
 const readers=+(t<3)+(t>=batch&&t<batch+dur?2:0),writer=+(t>=start&&t<start+2)
 f.push(frame(line,msg,['t '+t,'Đang đọc '+readers,'Ghi '+writer],{t,readers,writer,start,batch,end,wait:start-1}))
 }
 add(0,0,'R0 vào trước và sẽ đọc xong ở t = 3.')
 add(1,1,'W xin ghi khi R0 đang đọc nên phải đợi.')
 add(2,2,mode?'R1, R2 đến sau W nên đứng ngoài.':'R1 và R2 vào cùng R0. Tổng cộng ba người đọc.')
 if(!mode)add(3,3,'R0 đã xong, W vẫn chờ hai người đọc còn lại.')
 add(3,start,'Không còn ai đọc. W được ghi sau '+(start-1)+' đơn vị chờ.')
 add(4,start+2,mode?'W nhả khóa. R1 và R2 vào sau khi đợi ba đơn vị.':'W nhả khóa, toàn bộ công việc đã xong.')
 if(mode)add(4,end,'R1 và R2 hoàn thành tại '+end+'. Không còn ai giữ khóa.')
 return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo thời gian của R1 và R2. Chạm W để đổi ưu tiên. Đỏ là thời gian chờ.',43,.66,0)
 ;[['R0',0,3],['W',s.start,2],['R1,R2',s.batch,p.dur]].forEach(([name,start,dur],i)=>{
 const ready=i===1?1:i===2?2:0
 track(d,name,-2.25+i*1.39,s.end,[[ready,Math.min(s.t,start),red],[start,Math.min(s.t,start+dur),i===1?violet:mint]],s.t,i===1?key(d,p,'mode',2):null)
 })
 tag(d,0,1.55,-2.22,p.mode?'Ưu tiên ghi':'Ưu tiên đọc')
 rail(d,'dur',p.dur,2,6,'Đọc '+p.dur)
})
lesson(377,'Bữa tối của các triết gia','dining philosophers resource ordering circular wait phòng ngừa bế tắc',
 'Mỗi người cần hai chiếc đũa cạnh mình mới ăn được. Nếu ai cũng cầm một chiếc rồi chờ, làm sao phá thế vòng tròn?',
 'Cho mỗi người lần lượt thử lấy một đũa.|Chọn cùng chiều hoặc lấy số nhỏ trước.|Đủ đôi thì ăn và trả cả hai đũa.',
 'đũa của i = (i, (i+1) mod n)|chọn thứ tự|lấy nếu rảnh, nếu bận thì đợi|đủ đôi thì ăn và trả|không ai tiến và chưa xong → bế tắc',
 'Lᵢ = i, Rᵢ = (i+1) mod n\nQuy tắc có thứ tự buộc đũa đang giữ < đũa đang xin.',
 ['Mỗi đũa là một tài nguyên độc quyền. Giả sử người đã cầm một đũa sẽ giữ nó đến khi có đủ hai chiếc. Lịch mô phỏng quét từ P0 tới P cuối, mỗi lượt cho từng người lấy một chiếc hoặc ăn rồi trả.',
 'Ép lấy theo chỉ số tăng dần phá điều kiện chờ vòng. Một chu trình như vậy sẽ cần d₀ < d₁ < … < d₀, điều không thể. Chống bế tắc chưa đủ để bảo đảm không đói nếu các lượt ăn lặp lại không công bằng.'],
 ['Với n = 4, P0 cần (0,1), P1 cần (1,2), P2 cần (2,3), P3 cần (3,0).',
 'Lấy cùng chiều khiến bốn người giữ bốn đũa khác nhau. Số đũa rảnh là 4−4 = 0, không ai có đủ đôi.',
 'Lấy số nhỏ trước khiến P3 đợi đũa 0. Đũa 3 còn trống, P2 lấy được rồi ăn và trả 2, 3. Mọi người lần lượt hoàn thành.'],
 ['Theo thứ tự tăng, P4 cần đũa 4 và 0 thì lấy chiếc nào trước?',['4','0','Bất kỳ'],1,'Phải lấy số nhỏ trước để loại trừ vòng đợi.'],
 [num('n','Số người',4,3,6),opt('mode','Lấy đũa','Cùng chiều','Số nhỏ trước')],['mode',1,'Buộc mọi người lấy đũa số nhỏ trước. Ai sẽ ăn đầu tiên?'],({n,mode})=>{
 const f=[],hold=Array(n).fill(-1),done=[],want=seq(n).map(i=>{
 const pair=[i,(i+1)%n];return mode?pair.sort((a,b)=>a-b):pair
 })
 function add(line,msg,who=-1,dead=false){
 f.push(frame(line,msg,['Đũa rảnh '+hold.filter(i=>i<0).length,'Đã ăn '+done.length],{hold:[...hold],done:[...done],who,dead}))
 }
 add(0,'Mỗi người chỉ ăn một lần. Mỗi chiếc đũa chỉ thuộc một người tại một thời điểm.')
 add(1,mode?'P'+(n-1)+' xin đũa 0 trước vì 0 nhỏ hơn '+(n-1)+'.':'Mỗi người i đều xin đũa i trước.')
 while(done.length<n){
 let progress=false
 for(const i of seq(n))if(!done.includes(i)){
 const j=want[i].find(j=>hold[j]!==i)
 if(j===undefined){
 want[i].forEach(j=>hold[j]=-1);done.push(i);progress=true
 add(3,P(i)+' đủ đôi, ăn và trả đũa '+want[i].join(', ')+'.',i)
 }else if(hold[j]<0){
 hold[j]=i;progress=true;add(2,P(i)+' lấy đũa '+j+'.',i)
 }else add(2,P(i)+' đợi đũa '+j+' đang do '+P(hold[j])+' giữ.',i)
 }
 if(!progress){add(4,'Một vòng quét không có tiến triển. Mọi người đều giữ một đũa và đợi chiếc kia.',-1,true);break}
 }
 if(done.length===n)add(4,'Tất cả đã ăn xong theo thứ tự '+done.map(P).join(' → ')+'.')
 return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo số người. Chạm mặt bàn để đổi quy tắc lấy đũa.',56,.35,0)
 const g=d.group(0,.18,-.55,key(d,p,'mode',2));d.cyl(0,0,0,2.24,.35,ink,g)
 tag(d,0,.41,0,s.dead?'Bế tắc':p.mode?'Tăng dần':'Cùng chiều',s.dead?red:paper,g)
 row(p.n,i=>{
 const a=i*2*Math.PI/p.n,owner=s.hold[i],u=a-(owner<0?1:owner===i ? .37:1.63)*Math.PI/p.n
 const x=4.16*Math.sin(a),z=-.6-1.97*Math.cos(a)
 tile(d,x,.57,z,P(i),s.done.includes(i)?mint:s.who===i?gold:ice,1.32,{name:'Đổi quy tắc',click:()=>d.set('mode',1-p.mode,true)})
 const stick=d.group(2.77*Math.sin(u),.64,-.6-1.16*Math.cos(u),{id:'fork'+i})
 d.line([-.19,0,-.34],[.19,0,.34],.088,owner<0?paper:gold,stick)
 tag(d,0,.29,0,i,owner<0?ink:gold,stick,.41)
 })
 rail(d,'n',p.n,3,6,p.n+' người')
})
lesson(378,'Monitor và biến điều kiện','condition variable Mesa wait signal broadcast notifyAll spurious wakeup',
 'Bốn luồng ngủ vì hàng đợi rỗng. Khi được đánh thức cùng lúc, chúng có chắc mỗi người đều lấy được một món?',
 'Giữ khóa khi kiểm tra điều kiện.|wait nhả khóa và ngủ một cách nguyên tử.|Khi lấy lại khóa, dùng while để kiểm tra lại.',
 'lock(m)|while hoặc if trống: wait(cv,m)|bên ghi thêm k món và broadcast|lấy lại m rồi kiểm tra|nếu có, lấy một món, unlock(m)',
 'Số lần lấy thành công = min(k, n)\nSố người cần đợi tiếp = max(0, n−k)',
 ['Monitor gói trạng thái chung cùng các thao tác có loại trừ tương hỗ. Khi điều kiện chưa đúng, wait đăng ký chờ và nhả khóa một cách nguyên tử. Trước khi wait trả về, luồng phải chiếm lại khóa.',
 'Với ngữ nghĩa Mesa, đánh thức chỉ làm luồng có thể chạy lại. Một luồng khác có thể đã thay đổi dữ liệu trước khi nó giành được khóa. Dùng vòng while để kiểm tra lại cả khi nhận được thông báo thật lẫn khi thức dậy ngoài dự kiến.'],
 ['Bốn người gọi wait. Bên ghi thêm k = 2 món rồi đánh thức cả bốn, sau đó nhả khóa.',
 'P0 và P1 lần lượt chiếm khóa, mỗi người lấy một món. Số còn lại bằng 2−1−1 = 0.',
 'P2 và P3 kiểm tra lại, cả 4−2 = 2 người quay về hàng đợi. Với if một lần, có hai lượt định lấy từ hàng rỗng.'],
 ['Vì sao dùng while sau khi được đánh thức?',['Để giữ CPU','Vì điều kiện có thể đã đổi','Để bỏ qua khóa'],1,'Luồng khác có thể đã lấy mất món trước khi ta giành lại khóa.'],
 [num('items','Số món',2,1,4),opt('mode','Kiểm tra','while','if một lần')],['mode',1,'Dùng if một lần. Có bao nhiêu lượt cố lấy từ hàng rỗng?'],({items,mode})=>{
 const f=[],status=Array(4).fill('Đến')
 let left=0,errors=0,taken=0
 function add(line,msg,i=-1){
 f.push(frame(line,msg,['Còn '+left,'Đã lấy '+taken,'Sai '+errors],{left,errors,taken,status:[...status],i}))
 }
 add(0,'Hàng đợi rỗng. Các luồng lần lượt đi vào monitor.')
 for(let i=0;i<4;i++){status[i]='Ngủ';add(1,P(i)+' thấy rỗng nên wait và nhả khóa.',i)}
 left=items;status.fill('Đợi khóa');add(2,'Bên ghi thêm '+left+' món, broadcast và nhả khóa.')
 for(let i=0;i<4;i++){
 status[i]='Có khóa';add(3,P(i)+' giành lại khóa. '+(mode?'Đã qua if, bỏ qua kiểm tra.':'Kiểm tra lại, số món là '+left+'.'),i)
 if(left){left--;taken++;status[i]='Đã lấy';add(4,P(i)+' lấy một món rồi mở khóa.',i)}
 else if(mode){errors++;status[i]='Lỗi';add(4,P(i)+' định lấy khi hàng rỗng. Ghi nhận lỗi và kết thúc lượt.',i)}
 else{status[i]='Ngủ';add(1,P(i)+' thấy trống nên wait lần nữa.',i)}
 }
 return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo số món. Chạm một thẻ luồng để đổi while và if.',39,.74,0)
 s.status.forEach((st,i)=>{
 const x=2.78*(i-1.5),c=st==='Lỗi'?red:st==='Đã lấy'?mint:i===s.i?gold:ice
 tile(d,x,.57,.74,P(i),c,1.86,key(d,p,'mode',2));tag(d,x,1.43,.74,st,c)
 })
 strip(d,0,-1.67,7,ink)
 row(4,i=>tile(d,(i-1.5)*1.52,.53,-1.67,i<s.left?'●':'–',i<s.left?mint:ice))
 tag(d,0,2.01,-1.69,p.mode?'if một lần':'while')
 rail(d,'items',p.items,1,4,p.items+' món')
})
lesson(379,'Hàng rào đồng bộ','barrier parallel join straggler load imbalance',
 'Bốn luồng cùng tính một phần kết quả. Trước khi ghép, tất cả phải đợi luồng cuối cùng tới hàng rào.',
 'Các luồng bắt đầu đồng thời.|Mỗi luồng đến làm giảm số cần chờ.|Chỉ người cuối cùng mới mở rào cho cả nhóm.',
 'còn = n|mỗi luồng đến, còn -= 1|nếu còn > 0 thì đợi|nếu còn = 0 thì mở rào',
 'T = max tᵢ, wᵢ = T−tᵢ\nTổng đợi = nT−Σtᵢ, hiệu suất = Σtᵢ/(nT)',
 ['Hàng rào chia chương trình song song thành các pha. Luồng đã đến không được bắt đầu pha tiếp theo trước khi tất cả luồng tham gia đều đến. Một hàng rào có thể tái sử dụng cần phân biệt các thế hệ để tránh nhầm tín hiệu.',
 'Bốn luồng chạy trên bốn lõi, bỏ qua chi phí gọi hàng rào. Tổng thời gian các luồng đợi đo theo đơn vị luồng nhân thời gian. Chỉ số này khác thời gian thực của cả pha và có thể lớn hơn khi nhiều người cùng đợi.'],
 ['Thời gian tính của P0 đến P3 là 2, 4, 6 và 8 ms. Mốc mở rào T = max(2,4,6,8) = 8 ms.',
 'Thời gian đợi là 6, 4, 2, 0 ms. Cộng lại được 12 ms·luồng.',
 'Hiệu suất là (2+4+6+8)/(4×8) = 62,5%. Nếu chia lại thành bốn phần 5 ms thì không còn ai đợi.'],
 ['Các luồng mất 2, 4, 6, 4 ms. Mở rào lúc nào?',['4 ms','6 ms','16 ms'],1,'Mốc mở là thời điểm đến muộn nhất, bằng 6 ms.'],
 [num('slow','P3 (ms)',8,1,10)],['slow',3,'Rút P3 xuống 3 ms. Luồng nào quyết định thời gian toàn pha?'],({slow})=>{
 const times=[2,4,6,slow],T=Math.max(...times),f=[],wait=4*T-sum(times)
 let count=4
 function add(line,t,msg){
 const spent=sum(times.map(x=>Math.max(0,t-x)))
 f.push(frame(line,msg,['t '+t+' ms','Chưa tới '+count,'Tổng đợi '+spent],{times,T,wait,spent,t,count,open:line===3}))
 }
 add(0,0,'Bốn luồng bắt đầu cùng lúc. Đoạn xanh là tính toán, đoạn đỏ là đợi.')
 for(const t of [...new Set(times)].sort((a,b)=>a-b)){
 const ready=seq(4).filter(i=>times[i]===t)
 count-=ready.length
 add(1,t,ready.map(P).join(', ')+' tới hàng rào lúc '+t+' ms. Còn '+count+' luồng.')
 if(count)add(2,t,'Chưa đủ bốn luồng, những người đã tới phải đợi.')
 }
 add(3,T,'Mở rào. Tổng đợi '+wait+' ms·luồng. Hiệu suất '+(100*sum(times)/(4*T)).toFixed(1).replace('.',',')+'%.')
 return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo thời gian P3. Chạm mỗi đường để nhảy đến lúc luồng đó hoàn thành.',48,.42,0)
 const times=[...new Set(s.times)].sort((a,b)=>a-b)
 row(4,i=>{
 const z=-2.28+1.09*i
 track(d,P(i),z,s.T,[[0,Math.min(s.times[i],s.t),mint],[s.times[i],s.t,red]],s.t)
 const g=d.group(.68,.11,z,{name:'Mốc đến của '+P(i),click:()=>d.jump(1+times.indexOf(s.times[i])*2)})
 d.box(0,0,0,9.61,.14,.81,ink,g)
 tag(d,-2.93,.8,z,s.times[i],ice)
 })
 d.box(5.41,s.open ? .14:.64,-.68,.19,s.open ? .21:1.27,4.19,s.open?mint:red)
 rail(d,'slow',p.slow,1,10,'P3 · '+p.slow+' ms')
})
lesson(380,'Đảo ngược và kế thừa ưu tiên','priority inversion priority inheritance mutex preemption',
 'Luồng ưu tiên cao H đợi khóa của L. Vì sao một công việc M không hề cần khóa lại có thể kéo dài thời gian chờ của H?',
 'L đang giữ khóa thì H đến và bị chặn.|M chen ngang L nếu không có kế thừa.|Nâng tạm ưu tiên của L đến lúc nhả khóa.',
 'L lấy khóa|H đợi, M sẵn sàng|nếu kế thừa, nâng L lên H|chọn ưu tiên cao nhất sẵn sàng|L nhả khóa và hạ ưu tiên|chạy các việc còn lại',
 'π_hiệu_dụng(L) = max(π_gốc(L), π(H)) khi kế thừa\nW_H = R_L + B_M nếu M chen ngang, ngược lại W_H = R_L',
 ['Mô hình một lõi dùng lập lịch ưu tiên có ngắt, số lớn ưu tiên cao. L có mức 1, M mức 2, H mức 3. Luồng bị chặn không chiếm CPU. H không thể chạy tiếp cho tới khi L trả khóa nên việc M vượt L cũng gián tiếp giữ H ở hàng đợi.',
 'Với kế thừa ưu tiên, chủ khóa được nâng lên mức của người đang đợi nếu cao hơn. Trong công thức, R_L là thời gian L còn cần để nhả khóa, B_M là thời lượng của M. Khi nhả khóa, L trở về mức cũ trong ví dụ một khóa này. Kế thừa rút ngắn phần chờ do M chen ngang, không loại được thời gian phục vụ còn lại của L.'],
 ['L vào lúc 0 và cần 4 ms trong vùng tới hạn. Lúc 1, H cần khóa và M đến với thời lượng 5 ms. L còn 4−1 = 3 ms.',
 'Không kế thừa, M chạy từ 1 tới 6, L chạy tiếp tới 9. H chờ 9−1 = 8 ms.',
 'Kế thừa nâng L từ 1 lên 3. L nhả khóa tại 4, H đợi 4−1 = 3 ms. Chênh lệch bằng 5 ms của M.'],
 ['Kế thừa xong, M có ưu tiên 2. L giữ khóa ở mức nào khi H đợi?',['1','2','3'],2,'L tạm có mức 3 của H, cao hơn M.'],
 [num('m','M (ms)',5,1,8),opt('inherit','Kế thừa','Tắt','Bật')],['inherit',1,'Bật kế thừa ưu tiên. M chuyển tới đâu trên trục thời gian?'],({m,inherit})=>{
 const f=[],release=inherit?4:4+m,end=m+6,wait=release-1,segments=[]
 let t=0
 function add(line,msg){
 const priority=inherit&&line>=2&&t<release?3:1
 f.push(frame(line,msg,['t '+t,'Mức L '+priority,'H đợi '+Math.min(wait,Math.max(0,t-1))],{priority,release,t,end,wait,segments:[...segments]}))
 }
 function run(name,dt,line,msg){segments.push([name,t,t+dt]);t+=dt;add(line,msg)}
 add(0,'L đang giữ khóa. M và H chưa đến.')
 run('L',1,1,'H cần khóa nên phải đợi. M đã sẵn sàng. L còn 3 ms.')
 add(2,inherit?'L thừa hưởng mức 3 nên chạy trước M.':'M có mức 2, được chạy trước L ở mức 1.')
 if(!inherit)run('M',m,3,'M dùng '+m+' ms dù không cần khóa, H vẫn phải chờ L.')
 run('L',3,4,'L nhả khóa ở t = '+release+', trở về mức 1. H đã đợi '+wait+' ms.')
 run('H',2,5,'H chiếm khóa và chạy đủ 2 ms rồi trả khóa.')
 if(inherit)run('M',m,5,'M chạy cuối cùng. H không còn bị M làm chậm.')
 return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo thời lượng M. Chạm hàng L để bật hoặc tắt kế thừa ưu tiên.',43,.61,0)
 ;['H','M','L'].forEach((name,i)=>{
 const bars=s.segments.filter(([who])=>name===who).map(([,a,b])=>[a,b,[mint,violet,blue][i]])
 if(!i&&s.t>1)bars.push([1,Math.min(s.t,s.release),red])
 track(d,i===2?'L · '+s.priority:name,-2.18+1.31*i,s.end,bars,s.t,i===2?key(d,p,'inherit',2):null)
 })
 tag(d,0,1.55,-2.22,p.inherit?'Có kế thừa':'Không kế thừa')
 rail(d,'m',p.m,1,8,'M · '+p.m+' ms')
})
function arrow(d,a,b,c,bend=0){
 const [x,z]=a,dx=b[0]-x,dz=b[1]-z,len=Math.hypot(dx,dz),u=dx/len,v=dz/len
 const point=(t,off=0)=>[x+t*dx-v*off,.48,z+t*dz+u*off]
 d.line(point(0),point(.5,bend),.068,c)
 d.line(point(.5,bend),point(1),.068,c)
 for(let dir of [-1,1])d.line(point(.65,bend*.7),point(.65-.39/len,bend*(.7+.78/len)+dir*.24),.09,c)
}
lesson(381,'Chu trình chờ tài nguyên','wait-for graph WFG DFS back edge deadlock detection',
 'Một luồng đứng ngoài cũng bị kẹt sau nhóm bế tắc. Phân biệt người nằm trong vòng chờ với người chỉ phụ thuộc vào vòng đó.',
 'Vẽ cạnh từ bên đợi tới bên giữ khóa.|Duyệt sâu và đánh dấu đường đang xét.|Gặp lại đỉnh trên đường thì trích chu trình.',
 'đường = []|thêm đỉnh chưa thăm|đi theo cạnh chờ|gặp đỉnh trên đường → lấy chu trình|hết cạnh → có thể thoát',
 'Pᵢ → Pⱼ khi Pᵢ chờ khóa do Pⱼ giữ\nĐộ dài vòng = số đỉnh trên đường − vị trí đỉnh lặp (từ 0)',
 ['Đồ thị chờ rút gọn các đỉnh tài nguyên thành cạnh giữa tiến trình. Giả sử mỗi khóa chỉ có một chủ, không thu hồi cưỡng bức và tiến trình phải nhận đủ tài nguyên yêu cầu trước khi trả khóa đang giữ. Với giả định này, có chu trình đồng nghĩa có bế tắc.',
 'Một cạnh quay về đỉnh đang nằm trên ngăn xếp DFS khép kín vòng. Cạnh tới đỉnh đã xử lý xong không đủ kết luận. Toàn bộ phép duyệt bằng danh sách kề tốn O(V+E). Mô hình cho mỗi đỉnh tối đa một cạnh đi ra và P0 dẫn tới mọi đỉnh.'],
 ['Có chuỗi P0 → P1 → P2 → P3 → P4. Ngăn xếp gồm 5 đỉnh. Giả sử P4 lại đợi P1.',
 'Đỉnh P1 ở vị trí 1 tính từ 0. Vòng có 5−1 = 4 đỉnh, từ P1 tới P4.',
 'P0 ở ngoài vòng nhưng cũng bị kẹt. Nếu P4 không cần thêm khóa, chuỗi có thể tháo từ P4 về P0.'],
 ['Nếu P4 đợi P2 trong chuỗi trên, có mấy đỉnh trong vòng?',['2','3','5'],1,'Vòng gồm P2, P3 và P4. P0, P1 chỉ phụ thuộc vào vòng.'],
 [num('back','Đích (4 = tắt)',1,0,4)],['back',4,'Xóa cạnh đi ra từ P4. Việc tháo chuỗi có thể bắt đầu từ ai?'],({back})=>{
 const next=[1,2,3,4,back===4?-1:back],path=[],f=[]
 let i=0,cycle=[]
 function add(line,msg){f.push(frame(line,msg,['Đường '+path.length,'Trong vòng '+cycle.length],{next,path:[...path],cycle,i}))}
 add(0,'Mỗi mũi tên chỉ từ bên chờ sang bên giữ khóa mà nó cần.')
 while(i!==-1&&!path.includes(i)){
 path.push(i);add(1,'Thêm '+P(i)+' vào đường duyệt tại vị trí '+(path.length-1)+'.')
 const prev=i;i=next[i]
 if(i!==-1)add(2,P(prev)+' đang đợi '+P(i)+'. Lần theo cạnh này.')
 }
 if(i<0)add(4,'P4 không đợi ai nên có thể hoàn thành. Không phát hiện vòng.')
 else{
 cycle=path.slice(path.indexOf(i))
 add(3,P(i)+' xuất hiện lần nữa. Vòng chứa '+cycle.map(P).join(', ')+'. Còn '+(path.length-cycle.length)+' đỉnh bên ngoài.')
 }
 return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo đích của P4. Chạm một tiến trình để nối P4 tới đó, chạm P4 để ngắt.',44,.56,0)
 const nodes=[[-4.58,.65],[-3.18,-2.18],[.36,-2.18],[3.98,-2.18],[3.98,.67]]
 s.next.forEach((j,i)=>{
 if(j>=0)arrow(d,nodes[i],nodes[j],s.cycle.includes(i)?red:s.path.includes(i)?mint:ice,i===4&&j===3 ? .94:0)
 })
 nodes.forEach(([x,z],i)=>{
 const c=s.cycle.includes(i)?red:s.i===i?gold:s.path.includes(i)?mint:ice
 tile(d,x,.72,z,P(i),c,1.48,{name:'Chọn '+P(i),click:()=>d.set('back',i,true)})
 })
 rail(d,'back',p.back,0,4,p.back===4?'Ngắt':'→ '+P(p.back))
})
// Two resource types, three processes. The detection test consumes current
// requests, whereas Banker considers each process's remaining maximum claim.
const alloc=[[1,0],[0,1],[1,1]],maxClaim=[[2,1],[2,2],[1,2]]
const vec=a=>'('+a.join(',')+')',plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]),fits=(a,b)=>a.every((x,i)=>x<=b[i])
function matrixState(have,need,work,order,i,blocked){
 return {have,need,work,order:[...order],i,blocked}
}
function scan(have,need,work,add){
 const order=[]
 while(order.length<have.length){
 let i=0
 for(;i<need.length;i++){
 if(order.includes(i))continue
 if(fits(need[i],work))break
 const j=need[i].findIndex((v,h)=>v>work[h])
 add(0,P(i)+' cần '+need[i][j]+' '+['A','B'][j]+' nhưng chỉ có '+work[j]+'. Tạm bỏ qua.',matrixState(have,need,work,order,i,[]))
 }
 if(i===need.length)break
 add(0,P(i)+' có '+vec(need[i])+' ≤ '+vec(work)+'. Có thể hoàn tất.',matrixState(have,need,work,order,i,[]))
 const old=work;work=plus(work,have[i]);order.push(i)
 add(1,P(i)+' trả '+vec(have[i])+'. Work = '+vec(old)+' + '+vec(have[i])+' = '+vec(work)+'.',matrixState(have,need,work,order,i,[]))
 }
 const blocked=seq(have.length).filter(i=>!order.includes(i))
 return matrixState(have,need,work,order,-1,blocked)
}
function matrix(d,p,s,name,hint,control,action){
 board(d,hint,42,.51,0)
 const {i,have,need,work,order,blocked}=s
 const cols=[-4.59,-2.23,.33,3.55]
 ;['Luồng','Giữ',name,'Work '+vec(work)].forEach((t,j)=>tag(d,cols[j],1.04,-2.39,t,ink))
 for(let j=0;j<3;j++){
 const z=-1.44+j*1.13,n=order.indexOf(j)
 const c=blocked.includes(j)?red:n>=0?mint:j===i?gold:ice
 tile(d,cols[0],.46,z,P(j),c,1.53,action)
 tile(d,cols[1],.46,z,vec(have[j]),c,1.95,action)
 tile(d,cols[2],.46,z,vec(need[j]),c,1.95,action)
 tile(d,cols[3],.46,z,n>=0?'Xong '+(n+1):fits(need[j],work)?'Đủ':'Thiếu',c,2.33,action)
 }
 rail(d,...control)
}
lesson(382,'Bế tắc với nhiều bản sao tài nguyên','phát hiện bế tắc nhiều thể hiện deadlock detection multiple instances Allocation Request Work Finish',
 'Mỗi loại tài nguyên có nhiều bản sao. Một vòng phụ thuộc chưa đủ kết luận. Liệu tài nguyên trả từ nơi khác có cứu được cả nhóm?',
 'Lấy Work bằng số bản sao rảnh.|Tìm tiến trình đủ yêu cầu hiện tại, giả sử nó chạy xong.|Cộng lại phần đang giữ, lặp đến khi không còn tiến triển.',
 'Work = Available|chọn i chưa xong, Requestᵢ ≤ Work|Work += Allocationᵢ|liệt kê người còn giữ và đang kẹt',
 'Requestᵢ ≤ Work theo từng loại\nWork′ = Work − Requestᵢ + Requestᵢ + Allocationᵢ',
 ['Với nhiều bản sao, cần xét số lượng thay vì chỉ vẽ cạnh. Trong thuật toán phát hiện, Request là yêu cầu đang chờ. Giả sử khi yêu cầu được đáp ứng thì tiến trình có thể chạy xong và trả tài nguyên. Tiến trình không giữ gì không thể giữ chân người khác nên được đánh dấu xong ngay từ đầu.',
 'Mỗi cặp (A,B) mô tả hai loại tài nguyên. Cả ba tiến trình đều đang giữ ít nhất một bản sao. P0 cần thêm một B, còn P1 và P2 đều cần một A. Cột Giữ và Xin hiển thị ảnh chụp ban đầu, cột Work biến đổi theo từng lượt hoàn tất giả định.'],
 ['P0, P1, P2 đang giữ (1,0), (0,1), (1,1). Với Work = (0,0), chưa đáp ứng được ai. Có 3 người kẹt.',
 'Thêm một A rảnh cho Work = (1,0). P1 nhận đủ, chạy xong rồi trả B đang giữ. Work mới bằng (1,1).',
 'P0 xong cho Work = (2,1). P2 xong cho Work = (3,2). Không còn ai bị bế tắc.'],
 ['Work = (1,0) có đáp ứng yêu cầu (0,1) không?',['Có vì tổng bằng nhau','Không vì thiếu B','Có vì thừa A'],1,'Hai loại tài nguyên không thay thế cho nhau. B đang có 0, cần 1.'],
 [num('a','A rảnh',0,0,2),num('b','B rảnh',0,0,2)],['a',1,'Bổ sung một A rảnh. Tiến trình nào được chọn đầu tiên?'],({a,b})=>{
 const request=[[0,1],[1,0],[1,0]],f=[]
 function add(line,msg,s){f.push(frame(line,msg,['Work '+vec(s.work),'Xong '+s.order.length],s))}
 add(0,'Xét yêu cầu hiện tại. Bắt đầu với Work = '+vec([a,b])+'.',matrixState(alloc,request,[a,b],[],-1,[]))
 const state=scan(alloc,request,[a,b],(i,msg,s)=>add(i+1,msg,s))
 add(3,state.blocked.length?'Không thể thỏa thêm yêu cầu. Nhóm bế tắc gồm '+state.blocked.map(P).join(', ')+'.':'Không có bế tắc. Một thứ tự hoàn tất là '+state.order.map(P).join(' → ')+'.',state)
 return f
},(d,p,k,{state:s})=>matrix(d,p,s,'Xin','Kéo số A rảnh. Chạm một ô trong bảng để đổi số B rảnh.',['a',p.a,0,2,'A · '+p.a],key(d,p,'b',3)))
function safety(have,work,add){
 const need=maxClaim.map((a,i)=>minus(a,have[i]))
 return scan(have,need,work,add)
}
lesson(383,'Thuật toán an toàn Banker','Banker safety safe sequence Need Max Allocation trạng thái an toàn',
 'Nếu mọi tiến trình đều yêu cầu tối đa như đã khai báo, hệ thống còn thứ tự nào để tất cả có thể hoàn thành?',
 'Lấy Max trừ Allocation theo từng loại.|Chọn người còn cần không quá Work.|Giả sử người ấy trả tài nguyên rồi thử tiếp.',
 'Need = Max − Allocation|Work = Available|tìm i với Needᵢ ≤ Work|Work += Allocationᵢ|an toàn nếu xong hết',
 'Needᵢ = Maxᵢ − Allocationᵢ\nWorkₖ = Available + Σ Allocationᵢ của k tiến trình đã xong',
 ['Banker yêu cầu khai báo mức tối đa trước. Max của P0, P1, P2 lần lượt là (2,1), (2,2), (1,2). Cột Giữ là phân bổ hiện tại. Hiệu hai vector là số tối đa còn có thể cần. So sánh riêng từng thành phần A và B.',
 'Một thứ tự an toàn là chứng cứ mọi tiến trình có thể lần lượt đạt định mức rồi trả lại. Không tìm được thứ tự nghĩa là chưa thể bảo đảm trong tình huống xấu nhất. Hệ thống thực tại có thể chưa bế tắc vì các yêu cầu hiện tại nhỏ hơn Need.'],
 ['Với Giữ = [(1,0), (0,1), (1,1)], lấy Max trừ Giữ được Need = [(1,1), (2,1), (0,1)]. Khởi tạo Work = (1,1).',
 'P0 có thể xong và trả (1,0), Work tăng thành (2,1). P1 xong rồi trả (0,1), Work thành (2,2).',
 'P2 cần tối đa (0,1), có thể xong và trả (1,1). Work cuối (3,3). Một chuỗi an toàn là P0, P1, P2.'],
 ['Trạng thái không an toàn có chắc đang bế tắc?',['Luôn luôn','Không nhất thiết','Chỉ khi A còn trống'],1,'Need là nhu cầu tối đa còn lại, yêu cầu hiện tại có thể nhỏ hơn.'],
 [num('a','A rảnh',1,0,2),num('b','B rảnh',1,0,2)],['b',0,'Đặt B rảnh bằng 0. Có ai thỏa định mức còn lại không?'],({a,b})=>{
 const work=[a,b],need=maxClaim.map((v,i)=>minus(v,alloc[i])),f=[]
 function add(line,msg,s){f.push(frame(line,msg,['Work '+vec(s.work),'Xong '+s.order.length],s))}
 add(0,'Lấy Max trừ từng phần đang giữ. P1 còn cần (2,2) − (0,1) = (2,1).',matrixState(alloc,need,work,[],-1,[]))
 add(1,'Đặt Work = '+vec(work)+'. Xét từ P0, chọn người đầu tiên đủ định mức.',matrixState(alloc,need,work,[],-1,[]))
 const state=safety(alloc,work,(i,msg,s)=>add(i+2,msg,s))
 add(4,state.blocked.length?'Không có chuỗi an toàn. Đây là kiểm tra định mức tối đa.':'Có chuỗi an toàn '+state.order.map(P).join(' → ')+'.',state)
 return f
},(d,p,k,{state:s})=>matrix(d,p,s,'Còn cần','Kéo số B rảnh. Chạm một ô trong bảng để đổi số A rảnh.',['b',p.b,0,2,'B · '+p.b],key(d,p,'a',3)))
lesson(384,'Banker xét yêu cầu cấp phát','banker resource request tentative allocation rollback tránh bế tắc',
 'Tài nguyên đang rảnh và yêu cầu nằm trong định mức. Cấp ngay có làm mất chuỗi an toàn không?',
 'Kiểm tra yêu cầu của P1 với Need và Available.|Tạm cấp và chạy phép thử an toàn.|Chỉ ghi nhận cấp phát nếu còn chuỗi an toàn.',
 'nếu R > Need ở một loại, báo lỗi|nếu R > Available ở một loại, đợi|thử cấp R cho P1|chọn người có Need ≤ Work|cộng lại tài nguyên trả|chấp nhận hoặc hoàn tác',
 'A′ = Available − R, Allocation′₁ = Allocation₁ + R\nNeed′₁ = Need₁ − R',
 ['Giữ nguyên trạng thái Banker của bài trước với Available = (1,1). P1 đang có (0,1) trên định mức (2,2), nên còn được xin tối đa (2,1). Phân biệt yêu cầu vượt khai báo và yêu cầu hợp lệ nhưng tạm thời chưa đủ tài nguyên.',
 'Thuật toán chạy trên một bản sao tạm. Work cuối phép thử bao gồm cả những khoản trả giả định và không đại diện số rảnh thực tế sau cấp. Nếu không an toàn, hoàn tác cả ba thay đổi rồi để yêu cầu chờ.'],
 ['P1 xin R = (1,1). So với Need₁ = (2,1) và Available = (1,1), cả hai phép kiểm tra đều đạt.',
 'Thử cấp làm Available thành (0,0), P1 giữ (1,2), còn cần (1,0). P0 và P2 vẫn cần (1,1) và (0,1).',
 'Không tiến trình nào đạt định mức với Work = (0,0). Hoàn tác về Available = (1,1). Nếu chỉ xin (1,0), P2 có thể xong trước.'],
 ['P1 xin (2,0) khi còn rảnh (1,1). Xử lý thế nào?',['Cấp ngay','Vượt định mức','Chờ thêm A'],2,'Yêu cầu không vượt (2,1) nhưng số A rảnh nhỏ hơn 2.'],
 [num('a','P1 xin A',1,0,3),num('b','P1 xin B',1,0,2)],['b',0,'Cho P1 chỉ xin một A. Tìm chuỗi an toàn sau lần cấp thử.'],({a,b})=>{
 const r=[a,b],base=[1,1],start=maxClaim.map((v,i)=>minus(v,alloc[i])),f=[]
 const orig=matrixState(alloc,start,base,[],1,[])
 function add(line,msg,s,result='test'){f.push(frame(line,msg,['Xin '+vec(r),'Work '+vec(s.work),'Xong '+s.order.length],{...s,result}))}
 add(0,'Đối chiếu yêu cầu '+vec(r)+' của P1 với mức còn được xin (2,1).',orig)
 if(!fits(r,start[1])){add(0,'Yêu cầu '+vec(r)+' vượt phần còn được xin (2,1).',orig,'invalid');return f}
 add(0,'Yêu cầu '+vec(r)+' không vượt (2,1). Kiểm tra số rảnh.',orig)
 if(!fits(r,base)){add(1,'Thiếu tài nguyên rảnh. Giữ nguyên trạng thái và đợi.',orig,'wait');return f}
 add(1,'Có đủ bản sao rảnh. Cần kiểm tra thêm an toàn.',orig)
 const have=[alloc[0],plus(alloc[1],r),alloc[2]],work=minus(base,r),need=maxClaim.map((v,i)=>minus(v,have[i]))
 const proposal=matrixState(have,need,work,[],1,[])
 add(2,'Thử cấp. P1 giữ '+vec(have[1])+', còn cần '+vec(need[1])+'.',proposal)
 const state=safety(have,work,(i,msg,s)=>add(i+3,msg,s))
 if(state.blocked.length){
 add(3,'Work không đủ cho ai tiếp theo. Không có chuỗi an toàn.',state)
 add(5,'Hoàn tác. Available vẫn là (1,1), P1 phải đợi.',orig,'rollback')
 }else add(5,'Chuỗi '+state.order.map(P).join(' → ')+' an toàn. Chấp nhận, số rảnh thực là '+vec(work)+'.',proposal,'grant')
 return f
},(d,p,k,{state:s})=>matrix(d,p,s,'Còn cần','Kéo số A xin thêm. Chạm một ô trong bảng để thay số B xin thêm.',['a',p.a,0,3,'Xin A · '+p.a],key(d,p,'b',3)))
lesson(385,'Phục hồi sau bế tắc','deadlock recovery rollback victim selection abort checkpoint chi phí',
 'Ba tác vụ vướng vào một vòng khóa. Có cần hủy cả ba hay chỉ cần quay lui một tác vụ để phần còn lại chạy tiếp?',
 'Ước lượng phần công việc mất khi hủy.|Chọn một nạn nhân hoặc hủy tất cả.|Trả khóa, chạy tiếp phần còn lại và tính chi phí làm lại.',
 'phát hiện P0 → P1 → P2 → P0|chọn tập hủy V|hoàn tác và trả khóa|chạy người không còn bị chặn|tính tổng chi phí mất',
 'C(V) = Σᵢ∈V (tᵢ − checkpointᵢ)\nMột chu trình đơn có thể phá bằng một đỉnh.',
 ['Mỗi tiến trình Pi đang giữ khóa i và cần thêm khóa (i+1) mod 3. Giả định trạng thái có thể khôi phục nhất quán và mọi khóa do tiến trình bị hủy giữ đều được trả lại. Độ dài công việc kể từ điểm lưu cuối là chi phí làm lại.',
 'Với đúng một chu trình đơn và chi phí độc lập, chọn người có chi phí nhỏ nhất đủ phá vòng. Nhiều chu trình có thể đòi hỏi xét lại sau từng lần thu hồi. Chọn cùng một nạn nhân nhiều lần còn có thể gây đói nên hệ thống thực tế cần cân nhắc cả lịch sử quay lui.'],
 ['Ba tác vụ đã chạy 9, 10, 12 ms. Điểm lưu gần nhất ở 6, 6, 5 ms. Công việc có thể mất là 3, 4, 7 ms.',
 'Chọn P0 với min(3,4,7) = 3 ms. Khóa 0 rảnh, P2 hoàn tất và trả khóa 2, tiếp theo P1 hoàn tất.',
 'Nếu hủy cả ba, mất 3+4+7 = 14 ms. Chọn một nạn nhân tiết kiệm 14−3 = 11 ms làm lại.'],
 ['Nếu chi phí lần lượt 6, 4, 7 ms thì nên quay lui ai để mất ít nhất?',['P0','P1','P2'],1,'P1 có chi phí 4 ms, nhỏ nhất trên vòng.'],
 [num('lost','P0 mất (ms)',3,1,9),opt('mode','Hủy','Ít mất nhất','Tất cả')],['mode',1,'Thử hủy cả ba. Tổng thời gian cần làm lại tăng bao nhiêu?'],({lost,mode})=>{
 const costs=[lost,4,7],victims=mode?[0,1,2]:[costs.indexOf(Math.min(...costs))],f=[],done=[],aborted=[]
 let cost=0
 function add(line,msg){f.push(frame(line,msg,['Hủy '+aborted.length,'Xong '+done.length,'Mất '+cost+' ms'],{costs,victims,cost,aborted:[...aborted],done:[...done]}))}
 add(0,'Ba khóa tạo một chu trình. Công việc chưa lưu lần lượt là '+costs.join(', ')+' ms.')
 add(1,'Chọn '+victims.map(P).join(', ')+(mode?' để giải phóng đồng loạt.':' vì chi phí thấp nhất. Nếu hòa, lấy chỉ số nhỏ.'))
 aborted.push(...victims);cost=sum(victims.map(i=>costs[i]))
 add(2,'Hoàn tác, trả các khóa '+aborted.join(', ')+'. Chi phí mất '+cost+' ms.')
 while(done.length+aborted.length<3){
 const free=i=>done.includes(i)||aborted.includes(i)
 const i=seq(3).find(i=>!free(i)&&free((i+1)%3))
 done.push(i);add(3,P(i)+' lấy được khóa '+(i+1)%3+', hoàn tất và trả cả hai khóa.')
 }
 add(4,'Vòng chờ đã biến mất. Tiết kiệm '+(sum(costs)-cost)+' ms so với hủy cả ba.');return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo chi phí P0. Chạm một tiến trình để đổi chính sách hủy.',37,.83,0)
 const nodes=[[0,-2.02],[-4.37,.62],[4.37,.62]]
 const free=i=>s.done.includes(i)||s.aborted.includes(i)
 nodes.forEach(([x,z],i)=>{
 const j=(i+1)%3
 if(!free(i)&&!free(j))arrow(d,nodes[i],nodes[j],red)
 const c=s.aborted.includes(i)?red:s.done.includes(i)?mint:k>0&&s.victims.includes(i)?gold:ice
 tile(d,x,.64,z,P(i)+' · '+s.costs[i]+' ms',c,2.23,key(d,p,'mode',2))
 tag(d,x,1.62,z,s.aborted.includes(i)?'Hủy':s.done.includes(i)?'Xong':free(j)?'Sẵn sàng':'Đợi '+P(j),c)
 })
 rail(d,'lost',p.lost,1,9,p.lost+' ms')
})
})()
