// Memory management. Chosen units and simplified machine costs are local to each lab.
;(()=>{
const ink='#153548',blue='#4b99dc',ice='#acdbe3',mint='#4ad2a0',red='#f5826d',gold='#ffc357',paper='#fff2d7',violet='#bba3ec'
const slider=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const choice=(name,label,...options)=>({name,label,value:0,options})
const step=(line,msg,stats,state)=>({line,msg,stats,state})
const seq=n=>Array.from({length:n},(_,i)=>i)
const sum=a=>a.reduce((x,y)=>x+y,0)
const fmt=x=>String(+x.toFixed(4)).replace('.',',')
function lab(id,title,alias,intro,steps,code,formula,theory,example,quiz,params,trial,sim,scene){
 const detail=[...theory,...example.map((s,i)=>'Bước '+(i+1)+'. '+s)].join('\n')
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),formula,detail,quiz,params,trial,sim}
 models[id]=(d,p,k,{state:s})=>{
  d.view(0,34,1.1,14);d.base()
  const [a,b=a]=params,v=p[a.name],x=-4.5+9*(v-a.min)/(a.max-a.min)
  const cycle=q=>d.set(q.name,p[q.name]===(q.max??q.options.length-1)?q.min??0:p[q.name]+(q.step||1),true)
  const hint='Kéo ngang để đổi '+a.label+'. Chạm khối để đổi '+b.label+'.'
  d.hint(hint)
  const touch=(x,id,click=()=>cycle(b))=>({name:hint,id,plane:'xy',click,
   drop:X=>d.set(a.name,v+(X-x)*Math.max(a.step,(a.max-a.min)/9),true)})
  d.box(0,.14,2.2,10,.25,.62,ink)
  d.box(0,.27,2.2,9.08,.06,.12,ice)
  const g=d.group(x,.49,2.2,{...touch(x,'adjust',()=>cycle(a)),
   name:'Kéo để đổi '+a.label,drop:X=>d.set(a.name,a.min+(X+4.5)*(a.max-a.min)/9,true)})
  d.cyl(0,0,0,.4,.34,gold,g);d.box(0,.18,0,.09,.04,.52,ink,g)
  tag(d,0,.12,2.96,a.label+' · '+v,paper)
  scene(d,p,k,s,touch)
 }
}
function tag(d,x,y,z,text,c=ink,g,h=.48){d.tag(x,y,z,text,h,c===ink?paper:ink,c,g)}
function heading(d,text,c=paper){tag(d,0,3.08,-2.04,text,c,null,.55)}
function chip(d,touch,id,x,z,w,h,color,text,sub){
 const g=d.group(x,0,z,touch(x,id))
 d.box(0,.15,0,w,.27,1.15,ink,g)
 d.box(0,.27+h/2,0,w-.04,h,1.09,color,g)
 tag(d,0,.63+h,0,text,color,g,.5)
 if(sub!=null)tag(d,0,.27,.65,sub,ink,g,.44)
 return g
}
function chips(d,touch,items,z,key){
 const width=10.8/items.length
 items.forEach(([text,color,sub,h=.78],i)=>chip(d,touch,key+i,width*(i-(items.length-1)/2),z,width-.14,h,color,text,sub))
}
function marker(d,x,y,z,text,c=gold){
 const g=d.group(x,y,z,{id:'cursor'})
 d.box(0,0,0,1.55,.37,.55,c,g);tag(d,0,.11,.09,text,c,g,.45)
}
const holes=[4,9,3,6,8],names='ABCDE'
function allocate(mode){
 return p=>{
  const free=holes.slice(),f=[],picks=[]
  let cursor=(p.start??1)-1
  const add=(line,msg,i,n,scans,best=-1,done=false)=>{
   f.push(step(line,msg,['Cần '+n+' KiB','Xét '+scans,'Trống '+sum(free)],{free:free.slice(),i,n,scans,best,cursor,picks:picks.slice(),done}))
  }
  for(const n of mode==='next'?[p.n,4]:[p.n]){
   let scans=0,best=-1
   add(0,'Yêu cầu '+n+' KiB. Bắt đầu tại '+names[cursor]+'.',cursor,n,scans)
   for(let j=0;j<free.length;j++){
    const i=(cursor+j)%free.length,rem=free[i]-n
    if(!free[i])continue
    scans++
    if(rem<0){add(1,names[i]+' chỉ còn '+free[i]+' KiB, thiếu '+(-rem)+' KiB.',i,n,scans,best);continue}
    if(mode!=='compare'){
     best=i;add(2,names[i]+' đủ chỗ. Dừng sau '+scans+' lần xét.',i,n,scans,best);break
    }
    if(best<0||(p.worst?free[i]>free[best]:free[i]<free[best]))best=i
    add(2,names[i]+' còn dư '+rem+' KiB nếu cấp. Hiện chọn '+names[best]+'.',i,n,scans,best)
   }
   picks.push(best)
   if(best<0){add(3,'Không có vùng liền đủ lớn dù tổng trống là '+sum(free)+' KiB.',-1,n,scans,best,true);continue}
   free[best]-=n
   if(mode==='next')cursor=(best+(free[best]===0?1:0))%free.length
   add(3,'Cấp '+n+' KiB tại '+names[best]+', còn '+free[best]+' KiB.'+(mode==='next'?' Tìm tiếp từ '+names[cursor]+'.':''),best,n,scans,best,true)
  }
  return f
 }
}
function bins(d,p,k,s,touch){
 heading(d,(s.done?'Kết quả · '+s.picks.map(i=>names[i]||'hết chỗ').join(' → '):'Cần '+s.n+' KiB')+'   /   tổng trống '+sum(s.free)+' KiB')
 s.free.forEach((size,i)=>{
  const x=(i-2)*2.17,h=holes[i]*.27,z=-.76,g=d.group(x,0,z,touch(x,'region'+i))
  d.box(0,.12,0,1.83,.24,1.65,ink,g)
  const allocated=h-size*.27
  if(allocated>0)d.box(0,.26+allocated/2,0,1.68,allocated,1.42,blue,g)
  if(size)d.box(0,.26+allocated+size*.135,0,1.69,size*.27,1.42,i===s.best?mint:i===s.i?red:ice,g)
  tag(d,0,h+.67,0,size+' KiB',ink,g)
  tag(d,0,.38,.94,names[i],i===s.best?mint:i===s.i?gold:paper,g)
 })
 if(s.i>=0)marker(d,(s.i-2)*2.17,.32,1.2,p.start?'Từ '+names[s.cursor]:'Xét '+(s.scans||1))
}
lab(355,'Cấp phát liên tục với First Fit','contiguous allocation dynamic partitions heap vùng trống',
 'Tổng bộ nhớ còn nhiều, nhưng một yêu cầu liên tục chỉ dùng được một vùng đủ lớn. Nên dừng tìm ở đâu?',
 'Duyệt theo địa chỉ tăng dần.|Dừng tại vùng đầu đủ chỗ.|Cắt phần cần dùng, giữ phần dư.',
 'i = đầu danh sách|nếu trống[i] < n thì đi tiếp|chọn i rồi dừng|trống[i] -= n hoặc báo thiếu',
 'i* = min{i với Hᵢ ≥ n}\nSau cấp phát Hᵢ* còn Hᵢ* − n, nếu không có i* thì thất bại.',
 ['First Fit duyệt các vùng trống theo thứ tự địa chỉ và lấy vùng đầu tiên đủ lớn. Các cột A đến E là những khoảng trống tách nhau bởi vùng đang dùng. Màu xanh dương biểu thị phần vừa được cấp. Một KiB bằng 1024 byte.',
 'Trong danh sách m vùng, tốt nhất chỉ cần một phép thử, xấu nhất cần m. Ví dụ bỏ qua căn chỉnh và chi phí quản lý. Dung lượng còn lại được cộng từ mọi vùng trống, kể cả khi chúng cách xa nhau.'],
 ['Năm vùng A–E còn 4, 9, 3, 6, 8 KiB. Tổng là 30 KiB. Cần 5 KiB liên tục.','A thiếu 5−4 = 1 KiB. B có 9 ≥ 5 nên dừng sau 2 phép thử.','Phần dư của B là 9−5 = 4 KiB. Dãy trống mới là 4, 4, 3, 6, 8. Tổng còn 25 KiB.'],
 ['Yêu cầu 4 KiB sẽ vào đâu?',['A','B','D'],0,'A vừa đủ nên First Fit dừng ngay.'],
 [slider('n','Cần (KiB)',5,1,10)],['n',10,'Vì sao yêu cầu 10 KiB thất bại ngay cả khi tổng trống là 30 KiB?'],allocate('first'),bins)
lab(356,'Best Fit và Worst Fit','dynamic partitions best fit worst fit external fragmentation',
 'Giữa nhiều vùng đủ chỗ, hãy thử để lại phần dư nhỏ nhất rồi đổi sang phần dư lớn nhất.',
 'Bỏ các vùng quá nhỏ.|So sánh phần dư của các ứng viên.|Cấp tại vùng tốt nhất theo luật.',
 'chọn = rỗng|bỏ qua nếu H[i] < n|giữ phần dư nhỏ nhất hoặc lớn nhất|cắt vùng đã chọn nếu có',
 'Dᵢ = Hᵢ − n ≥ 0\nBest Fit lấy D nhỏ nhất, Worst Fit lấy D lớn nhất.',
 ['Best Fit cố giữ lại các vùng lớn để đáp ứng yêu cầu sau. Worst Fit cố để lại phần dư còn đủ dùng. Cả hai đều có thể gây phân mảnh ngoài, tùy thứ tự cấp và giải phóng.',
 'Các vùng trống được xếp theo địa chỉ. Mô hình quét đủ m vùng, mất Θ(m) thời gian và Θ(1) bộ nhớ phụ để giữ ứng viên. Khi hòa, giữ ứng viên đến trước. Có thể dùng cấu trúc được sắp theo kích thước để thay đổi chi phí tìm.'],
 ['Với 4, 9, 3, 6, 8 KiB và n = 5, loại A và C vì nhỏ hơn 5.','Tại B, D, E, phần dư lần lượt bằng 9−5 = 4, 6−5 = 1 và 8−5 = 3 KiB.','Best Fit chọn D và còn 1 KiB. Worst Fit chọn B và còn 4 KiB. Cả hai vẫn còn tổng cộng 25 KiB.'],
 ['Best Fit với n = 8 KiB chọn vùng nào?',['B','D','E'],2,'E vừa đủ, không để lại phần dư.'],
 [slider('n','Cần (KiB)',5,1,10),choice('worst','Quy tắc','Best Fit','Worst Fit')],['worst',1,'Khi ưu tiên phần dư lớn nhất, sau lần cấp đầu tiên còn vùng 9 KiB nào không?'],allocate('compare'),bins)
lab(357,'Next Fit và con trỏ vòng','roving pointer circular first fit cấp phát liên tục',
 'Lần cấp sau không nhất thiết phải quét từ đầu. Con trỏ vòng sẽ ghé vùng nào tiếp theo?',
 'Bắt đầu từ con trỏ đã nhớ.|Quay về A khi qua E.|Đặt con trỏ tại phần dư hoặc vùng kế.',
 'i = con_trỏ|thử tối đa một vòng|dừng tại H[i] ≥ n|cấp, cập nhật con_trỏ nếu thành công',
 'iⱼ = (c + j) mod m với 0 ≤ j < m\nNếu cấp hết vùng i thì c′ = (i+1) mod m, nếu còn dư thì c′ = i.',
 ['Next Fit là First Fit có trạng thái. Con trỏ c ghi nơi kết thúc lần cấp trước. Khi quét qua cuối danh sách, bộ cấp phát quay lại đầu và dừng sau nhiều nhất một vòng.',
 'Mô hình giữ nhãn A–E để theo dõi và bỏ qua vị trí đã cấp hết. Hai yêu cầu đến nối tiếp, lần hai luôn cần 4 KiB. Nếu lần đầu thất bại, con trỏ giữ nguyên. Cận xấu nhất vẫn là O(m) cho m vùng.'],
 ['Cho các vùng 4, 9, 3, 6, 8 KiB. Bắt đầu ở D, tức chỉ số 3 nếu A có chỉ số 0.','Yêu cầu 6 KiB dùng trọn D. Con trỏ sang (3+1) mod 5 = 4 tức E.','Yêu cầu 4 KiB lấy tại E, phần dư 8−4 = 4 KiB. Con trỏ vẫn ở E dù A vừa đủ.'],
 ['Cấp vừa hết E thì lần sau tìm từ đâu?',['E','A','D'],1,'Sau chỉ số 4 là (4+1) mod 5 = 0, tức A.'],
 [slider('n','Lần 1 (KiB)',6,1,10),slider('start','Bắt đầu A=1',4,1,5)],['n',8,'Sau khi lấy trọn E, yêu cầu thứ hai sẽ được chuyển về vùng nào?'],allocate('next'),bins)
lab(358,'Phân mảnh và dồn bộ nhớ','compaction relocation phân mảnh ngoài external fragmentation',
 'Có 7 KiB trống nhưng vùng lớn nhất chỉ dài 3 KiB. Dời tiến trình có giúp cấp một khối 6 KiB?',
 'Đo tổng trống và vùng lớn nhất.|Dời các khối về địa chỉ thấp.|Cập nhật địa chỉ rồi thử cấp lại.',
 'tổng = sum(vùng_trống)|nếu vừa thì cấp ngay|dồn các khối có thể dời|thử cấp tại vùng trống mới',
 'F = Σ Hᵢ, M = max Hᵢ\nM < n ≤ F cho thấy phân mảnh ngoài gây thất bại. Chi phí dời tỉ lệ số byte phải chép.',
 ['Phân mảnh ngoài xuất hiện khi các khoảng trống bị ngăn bởi dữ liệu đang dùng. Phân mảnh trong là phần dung lượng đã cấp nhưng không dùng hết bên trong một khối. Dồn bộ nhớ xử lý trường hợp đầu.',
 'Dồn về trái giữ nguyên thứ tự tiến trình. Hệ điều hành cần cập nhật ánh xạ sau khi di chuyển. Giả sử mọi khối đều dời được và không có giao dịch thiết bị đang ghim địa chỉ. Nếu tổng trống đã thiếu, dồn không thể giúp.'],
 ['RAM 16 KiB chứa P dài 3, trống 2, Q dài 4, trống 3, R dài 2, trống 2. Cần 6 KiB.','Có 2+3+2 = 7 KiB trống, lớn nhất là 3. Dời Q từ 5 về 3, R từ 12 về 7. Tổng phải chép 4+2 = 6 KiB.','Vùng cuối từ 9 đến trước 16 dài 7 KiB. Cấp 6 KiB xong còn 1 KiB.'],
 ['Cần 8 KiB, dồn đủ không?',['Đủ ngay','Đủ sau khi dồn','Vẫn thiếu'],2,'Tổng trống chỉ 7 KiB, dồn chỉ đổi vị trí các vùng.'],
 [slider('n','Cần (KiB)',6,1,9),choice('move','Dồn bộ nhớ','Cho phép','Cấm dời')],['move',1,'Nếu có khối bị ghim và không thể dồn, yêu cầu 6 KiB có thành công?'],({n,move})=>{
 const size=[3,4,2],at=[0,5,12],f=[]
 let copied=0
 const gaps=()=>at.map((a,i)=>[a+size[i],(at[i+1]??16)-a-size[i]])
 const add=(l,m,start=-1,largest=null)=>f.push(step(l,m,['Còn '+(7-(start>=0?n:0))+' KiB','Chép '+copied+' KiB'],{at:[...at],size,copied,start,largest}))
 add(0,'Ba khoảng trống 2, 3, 2 KiB. Tổng trống 7 KiB.')
 const largest=gaps().reduce((a,b)=>a[1]>=b[1]?a:b)
 add(1,'Vùng lớn nhất bắt đầu ở '+largest[0]+' KiB, dài '+largest[1]+' KiB. So với yêu cầu '+n+' KiB.',-1,largest)
 const fit=()=>gaps().find(([,len])=>len>=n)?.[0]??-1
 if(fit()>=0)add(1,'Có chỗ tại '+fit()+' KiB. Cấp ngay, không cần dời khối.',fit())
 else if(move||n>7)add(1,n>7?'Yêu cầu lớn hơn tổng trống. Dồn cũng không đủ.':'Vùng lớn nhất chỉ 3 KiB, không được dồn.')
 else{
  for(let i=1;i<=2;i++){
   const old=at[i];at[i]=at[i-1]+size[i-1];copied+=size[i]
   add(2,'Dời '+'PQR'[i]+' từ '+old+' về '+at[i]+'. Chép thêm '+size[i]+' KiB.')
  }
  add(3,'Vùng cuối dài 7 KiB. Cấp '+n+' KiB tại địa chỉ '+fit()+' KiB.',fit())
 }
 return f
},(d,p,k,s,t)=>{
 heading(d,'RAM · 16 KiB    /    đã dời '+s.copied+' KiB')
 const dx=.65
 d.box(0,.17,-.4,10.68,.27,1.8,ink)
 for(let j=0;j<16;j++)d.box((j-7.5)*dx,.37,-.4,.59,.13,1.42,ice)
 function block(i,a,n,c,label){
  const x=(a+n/2-8)*dx,g=d.group(x,0,-.4,t(x,'mem'+i))
  d.box(0,.92,0,n*dx-.06,1,1.4,c,g);tag(d,0,1.83,0,label,c,g)
  tag(d,(1-n)*dx/2,.26,1.21,a,ink,g)
 }
 s.at.forEach((x,i)=>block(i,x,s.size[i],[blue,violet,blue][i],'PQR'[i]))
 if(s.largest)block(3,...s.largest,gold,s.largest[1]+' KiB trống')
 if(s.start>=0)block(3,s.start,p.n,mint,'Mới')
})
lab(359,'Hệ khối đôi Buddy','buddy allocator split coalesce internal fragmentation XOR',
 'Từ một khối 32 KiB, chia đôi đến cỡ vừa đủ. Sau khi giải phóng có thể ghép lại tới đâu?',
 'Làm tròn lên lũy thừa hai.|Tách đôi và cấp khối trái.|Giải phóng rồi ghép với khối đôi rảnh.',
 'S = 2^ceil(log₂ n)|while B > S: split(B)|allocate(S)|free(S)|while buddy_free: merge()',
 'S = 2^⌈log₂ n⌉, dư trong = S − n\nĐịa chỉ khối đôi của khối căn biên b là b XOR S, cùng một đơn vị.',
 ['Buddy quản lý khối theo các bậc kích thước. Khi không có khối vừa cỡ, nó tách khối lớn hơn thành hai nửa bằng nhau. Mô hình dùng KiB và khối nhỏ nhất 2 KiB. Màu xanh dương đánh dấu phần dùng thực, màu vàng đánh dấu phần dư bên trong và màu đỏ chỉ khối đôi đang bận.',
 'Khi trả khối, chỉ ghép hai nửa cùng cha và cùng rảnh. Hai khối kề nhau bất kỳ chưa chắc là đôi. Một lần tách hoặc ghép đi qua tối đa log₂(32/2) = 4 bậc trong ví dụ này.'],
 ['Yêu cầu 6 KiB cần làm tròn thành 8 KiB vì 4 < 6 ≤ 8.','Tách 32 thành 16+16 rồi tách nửa trái thành 8+8. Cấp khối đầu, dư trong 8−6 = 2 KiB.','Trả khối tại 0. Khối đôi ở 0 XOR 8 = 8. Ghép thành 16, tiếp tục với khối tại 16 để khôi phục 32 KiB.'],
 ['Cần 9 KiB, dư trong là bao nhiêu?',['1 KiB','7 KiB','9 KiB'],1,'Khối nhỏ nhất đủ chứa là 16 KiB.'],
 [slider('n','Cần (KiB)',6,2,32),choice('busy','Khối đôi','Rảnh','Đã cấp nếu có')],['busy',1,'Nếu khối đôi tại 8 KiB đã cấp cho tiến trình khác, ta ghép được mấy lần?'],({n,busy})=>{
 const S=2**Math.ceil(Math.log2(n)),sizes=[32],f=[]
 let merges=0
 const add=(l,m,used=false,taken=false)=>f.push(step(l,m,['Cỡ '+S,'Khối '+sizes.length,'Ghép '+merges],{S,sizes:sizes.slice(),merges,used,taken,waste:S-n}))
 add(0,'Cỡ nhỏ nhất đủ chứa '+n+' KiB là '+S+' KiB.')
 while(sizes[0]>S){
  const b=sizes[0]/2;sizes.splice(0,1,b,b)
  add(1,'Tách '+2*b+' KiB thành hai khối '+b+' KiB.')
 }
 const taken=busy===1&&sizes.length>1
 add(2,'Dư trong '+S+' − '+n+' = '+(S-n)+' KiB.'+(taken?' Khối đôi cũng đã được cấp.':''),true,taken)
 add(3,'Trả khối '+S+' KiB tại địa chỉ 0.',false,taken)
 if(taken)add(4,'Dừng vì khối đôi tại '+S+' KiB đang bận.',false,true)
 else while(sizes.length>1){
  const b=sizes[0];sizes.splice(0,2,b*2);merges++
  add(4,'Ghép hai khối tại 0 và '+b+' thành '+2*b+' KiB.')
 }
 return f
},(d,p,k,s,t)=>{
 heading(d,s.used?'Dư trong '+s.waste+' KiB':'Khối đầu · '+s.sizes[0]+' KiB')
 let at=0
 s.sizes.forEach((n,i)=>{
  const w=10.4*n/32,x=-5.2+10.4*at/32+w/2,g=d.group(x,0,-.7,t(x,'buddy'+at))
  const c=i===0&&s.used?gold:i===1&&s.taken?red:mint
  d.box(0,.65,0,w-.04,1.25,1.65,c,g);tag(d,0,1.75,0,n,ink,g)
  tag(d,0,.3,1.31,at,paper,g,.4)
  if(i===0&&s.used)d.box((p.n-n)*.1625,1.35,0,p.n*.325-.04,.16,1.5,blue,g)
  at+=n
 })
})
lab(360,'Phân đoạn và kiểm tra biên','segmentation base limit bounds check protection MMU',
 'Một con trỏ gồm số đoạn và độ lệch. Chỉ cộng với địa chỉ nền sau khi kiểm tra giới hạn.',
 'Tra cặp địa chỉ nền và độ dài.|So độ lệch với chiều dài đoạn.|Dịch địa chỉ hoặc báo lỗi.',
 'base, limit = bảng_đoạn[s]|nếu d ≥ limit: báo lỗi|trả về base + d',
 'Địa chỉ vật lý PA = base[s] + d nếu 0 ≤ d < limit[s]\nByte hợp lệ cuối cùng ở base[s] + limit[s] − 1.',
 ['Phân đoạn chia không gian địa chỉ theo các đơn vị logic như mã, dữ liệu và ngăn xếp. Mỗi đoạn trong mô hình chiếm một vùng liên tục, nhưng các đoạn khác nhau có thể nằm xa nhau.',
 'Bộ quản lý bộ nhớ MMU kiểm tra giới hạn và quyền truy cập trước khi dùng địa chỉ. Ví dụ chỉ đọc một byte, các đoạn đều cho phép đọc và dùng độ lệch tăng dần. Với yêu cầu dài k byte, cần d + k ≤ limit.'],
 ['Chọn đoạn dữ liệu có địa chỉ nền 1200 và dài 64 byte. Khoảng hợp lệ là 1200–1263.','Độ lệch 42 thỏa 0 ≤ 42 < 64 nên truy cập được.','Địa chỉ vật lý là 1200+42 = 1242. Tăng độ lệch lên 64 thì vi phạm giới hạn.'],
 ['Đoạn dài 32 byte, độ lệch cuối hợp lệ?',['31','32','33'],0,'Byte đầu có độ lệch 0, byte thứ 32 có độ lệch 31.'],
 [slider('off','Độ lệch',42,0,128),choice('seg','Đoạn','Dữ liệu','Mã','Ngăn xếp')],['off',64,'Độ lệch bằng đúng chiều dài đoạn. MMU có thực hiện phép cộng không?'],({off,seg})=>{
 const base=[1200,512,2048][seg],limit=[64,128,32][seg],ok=off<limit,pa=ok?base+off:null
 const f=[],add=(l,m,stage)=>f.push(step(l,m,['Nền '+base,'Dài '+limit,'Lệch '+off],{base,limit,ok,pa:stage==='read'?pa:null,stage}))
 add(0,'Tra bảng đoạn, lấy địa chỉ nền '+base+' và giới hạn '+limit+' byte.')
 add(1,'Độ lệch hợp lệ từ 0 đến '+(limit-1)+'. Vùng này chiếm các địa chỉ '+base+' đến '+(base+limit-1)+'.','bounds')
 add(1,ok?off+' < '+limit+' nên đọc được.':off+' ≥ '+limit+'. Dừng trước khi đọc RAM.','check')
 if(ok)add(2,'Địa chỉ vật lý '+base+' + '+off+' = '+pa+'.','read')
 return f
},(d,p,k,s,t)=>{
 d.view(0,40,1.05,14)
 const bound=s.stage==='bounds',failed=s.stage==='check'&&!s.ok
 heading(d,!k?'Độ lệch '+p.off:bound?'Địa chỉ '+s.base+'…'+(s.base+s.limit-1):failed?'Vi phạm giới hạn':s.stage==='read'?'PA = '+s.pa:'Trong giới hạn',failed?red:paper)
 chips(d,t,[['Dữ liệu',0],['Mã',1],['Ngăn xếp',2]].map(([n,i])=>[n,p.seg===i?gold:ice,[1200,512,2048][i]+' + '+[64,128,32][i]+' B']),-1.52,'seg')
 const width=9.6*s.limit/128
 d.box(0,.18,.89,9.8,.31,.72,ink)
 d.box(-4.8+width/2,.4,.89,width,.24,.7,blue)
 const offset=bound?s.limit-1:p.off
 marker(d,-4.8+offset*9.6/128,.91,.89,offset,!k||bound?gold:s.ok?mint:red)
})
lab(361,'Phân trang hai cấp','multilevel paging page directory page table VPN PTE PFN offset',
 'Thay một bảng trang lớn bằng thư mục và các bảng con. Ba nhóm bit địa chỉ dẫn tới byte cần đọc.',
 'Tách chỉ số cấp 1, cấp 2 và độ lệch.|Tra thư mục rồi bảng con.|Giữ độ lệch khi đổi trang sang khung.',
 'trang, d = divmod(VA, 256)|i, j = divmod(trang, 16)|bảng = thư_mục[i]|khung = bảng[j]|PA = khung × 256 + d',
 'VA = i × 4096 + j × 256 + d\nPA = f × 256 + d với f = bảng[thư_mục[i]][j]',
 ['Máy giả lập có địa chỉ ảo 16 bit và trang 256 byte. Tám bit cuối là độ lệch. Tám bit còn lại chia đều cho hai cấp nên mỗi bảng có 16 mục. Chỉ cấp bảng con cho các vùng có ánh xạ để tiết kiệm bộ nhớ khi địa chỉ dùng thưa.',
 'Không có TLB, cần hai lần đọc bảng và một lần đọc dữ liệu nếu trang đã hiện diện. Ví dụ giả sử mọi mục hợp lệ, mỗi dòng trỏ tới bảng con riêng. Giá trị khung được điền sẵn theo quy tắc minh họa, bộ xử lý chỉ đọc các mục.'],
 ['Địa chỉ 4660 = 18×256 + 52 nên trang 18 có độ lệch 52.','Tách 18 = 1×16 + 2. Tra mục 1 của thư mục rồi mục 2 trong bảng con, nhận khung 7.','Địa chỉ vật lý là 7×256+52 = 1844. Tám bit độ lệch giữ nguyên.'],
 ['Bảng con 16 mục cần mấy bit chỉ số?',['2','4','8'],1,'2⁴ = 16.'],
 [slider('page','Trang ảo',18,0,255),slider('off','Độ lệch',52,0,255)],['page',34,'Trang 18 và 34 cùng chỉ số cấp hai. Vì sao chúng dẫn tới hai khung khác nhau?'],({page,off})=>{
 const va=page*256+off,i=page>>4,j=page%16
 const dir=seq(16).map(v=>'T'+v),table=seq(16).map(x=>(i*5+x)%32),frame=table[j],pa=frame*256+off
 return [va+' = '+page+' × 256 + '+off+'.',page+' = '+i+' × 16 + '+j+'.','Thư mục['+i+'] trỏ tới bảng '+dir[i]+'.',dir[i]+'['+j+'] cho số khung '+frame+'.',frame+' × 256 + '+off+' = '+pa+'.'].map((m,k)=>step(k,m,['VA '+va,'Trang '+page,'Lệch '+off],{i,j,frame,pa,va}))
},(d,p,k,s,t)=>{
 d.view(0,44,1,14)
 heading(d,'VA '+s.va+'    →    '+(k===4?'PA '+s.pa:'tách bit 4 · 4 · 8'))
 chips(d,t,[[s.i.toString(2).padStart(4,'0'),k===2?gold:blue,'i = '+s.i],[s.j.toString(2).padStart(4,'0'),k===3?gold:violet,'j = '+s.j],[p.off.toString(2).padStart(8,'0'),mint,'d = '+p.off]],-1.91,'bits')
 chips(d,t,[['Thư mục',k>=2?blue:ice,null,.4],['T'+s.i,k>=3?violet:ice,null,.4],['Khung '+(k>=3?s.frame:'?'),k===4?mint:ice,null,.4]],.9,'walk')
})
function costModel(d,p,k,s,t){
 heading(d,s.caption)
 const scale=2.25/Math.max(1,...s.values)
 s.values.forEach((v,i)=>{
  chip(d,t,'time'+i,3.54*(i-1),-.68,2.72,k<i? .15:.15+v*scale,k<i?ice:[blue,violet,mint][i],k<i?'…':fmt(v)+' ns',s.labels[i])
 })
}
lab(362,'TLB và thời gian truy cập','translation lookaside buffer effective access time EAT MMU hit miss',
 'Một lần tra nhanh có thể tiết kiệm bao nhiêu thời gian nếu chỉ 9 trong 10 địa chỉ tìm thấy trong TLB?',
 'Tính chi phí khi tra trúng.|Cộng chi phí bảng trang khi trượt.|Lấy trung bình theo xác suất.',
 'hit = t + m|miss = t + (k+1)×m|EAT = h×hit + (1−h)×miss',
 'EAT = t + m + (1 − h) × k × m\nt là thời gian tra TLB, m là một lần đọc RAM, k là số cấp bảng trang.',
 ['TLB là bộ nhớ đệm các ánh xạ từ trang ảo sang khung vật lý. Tra trúng bỏ qua việc đi qua các cấp bảng. Tra trượt có thể chỉ cần đọc bảng trong RAM, chưa chắc gây lỗi trang.',
 'Mô hình tra TLB nối tiếp với đọc bộ nhớ. Mỗi lần đọc RAM tốn 100 ns, tra TLB tốn 10 ns và mọi trang đã hiện diện. Bỏ qua bộ nhớ đệm dữ liệu, thời gian điền TLB và các truy cập chồng lấp.'],
 ['Với t = 10 ns và m = 100 ns, tra trúng tốn 10+100 = 110 ns.','Bảng trang hai cấp làm một lần trượt tốn 10+3×100 = 310 ns.','Với h = 90%, EAT = 0,9×110 + 0,1×310 = 130 ns.'],
 ['Tra trúng 100% thì EAT là gì?',['10 ns','100 ns','110 ns'],2,'Vẫn phải tra TLB rồi đọc dữ liệu trong RAM.'],
 [slider('hit','Trúng (%)',90,0,100),slider('levels','Số cấp',2,1,4)],['hit',99,'Nâng tỉ lệ trúng lên 99% giảm bao nhiêu ns trong mỗi lần truy cập trung bình?'],({hit,levels})=>{
 const miss=10+(levels+1)*100,avg=(110*hit+miss*(100-hit))/100
 return ['Tra trúng cần 10 + 100 = 110 ns.','Tra trượt cần 10 + '+(levels+1)+' × 100 = '+miss+' ns.',hit+'% × 110 + '+(100-hit)+'% × '+miss+' = '+avg+' ns.'].map((m,k)=>step(k,m,['Trúng '+hit+'%','Trượt '+(100-hit)+'%'],{avg,miss,values:[110,miss,avg],labels:['Trúng','Trượt','Trung bình'],caption:['TLB → RAM','Đọc '+levels+' cấp bảng','EAT · '+avg+' ns'][k]}))
},costModel)
lab(363,'Nạp trang theo yêu cầu','demand paging page fault dirty bit swap effective access time EAT',
 'Một lỗi trang mất vài mili giây. Liệu chỉ mười lỗi trên một triệu truy cập có làm chậm đáng kể?',
 'Xác định thiếu trang hợp lệ.|Ghi trang bẩn nếu cần rồi nạp trang.|Cập nhật ánh xạ và tính chi phí.',
 'nếu hiện_diện: trả dữ liệu|nếu bẩn: ghi trang cũ|đọc trang, cập nhật bảng|thử lại lệnh|EAT = T + p × chi_phí_thêm',
 'EAT = (1−p)T + p(T+F) = T+pF\n1 ms = 1 000 000 ns. F là chi phí thêm khi thiếu trang.',
 ['Nạp theo yêu cầu trì hoãn việc đọc một trang tới lần truy cập đầu tiên. Nếu địa chỉ hợp lệ nhưng trang chưa ở RAM, hệ điều hành tiếp nhận lỗi trang và cấp khung hoặc chọn trang nạn nhân. Nếu trang đã sửa, có thể phải ghi lại trước khi tái sử dụng khung.',
 'EAT là thời gian truy cập trung bình. Gọi p là xác suất lỗi trang, T là thời gian truy cập khi trang đã có sẵn. Mọi lần truy cập đều tốn T, nhưng chỉ một phần p phải trả thêm F. Đổi các thời gian về cùng đơn vị trước khi cộng.',
 'Ví dụ chỉ xét lỗi cần đọc từ thiết bị lưu trữ. Đọc thêm 5 ms, ghi trang bẩn thêm 3 ms và truy cập RAM cuối cùng mất 100 ns. Bỏ qua chi phí nhân hệ điều hành, hàng đợi thiết bị và chồng lấp I/O. Một số lỗi trang thực tế được xử lý hoàn toàn trong RAM.'],
 ['Có 10 lỗi trong một triệu truy cập, p = 10/1 000 000 = 0,00001. Trang bị thay sạch.','Phụ phí đọc là 5 ms = 5 000 000 ns. Mỗi lỗi tốn tổng 5 000 100 ns.','EAT = 100+0,00001×5 000 000 = 150 ns. Nếu phải ghi trang bẩn cho mọi lỗi, EAT tăng lên 180 ns.'],
 ['Với 0 lỗi, EAT bằng bao nhiêu?',['100 ns','5 ms','0 ns'],0,'Mỗi lần truy cập RAM bình thường vẫn tốn 100 ns.'],
 [slider('rate','Lỗi/triệu',10,0,50),choice('dirty','Trang cũ','Sạch','Bẩn')],['dirty',1,'Thêm một lần ghi 3 ms cho mỗi lỗi làm EAT tăng bao nhiêu?'],({rate,dirty})=>{
 const f=[],extra=5+dirty*3,avg=100+rate*extra
 const add=(l,m,t,at)=>f.push(step(l,m,['Lỗi '+rate+'/triệu','RAM 100 ns'],{extra,avg,t,at}))
 add(0,rate?'Trong một triệu truy cập, xét một lần thiếu trang.':'Mọi trang đã sẵn trong RAM.','Kiểm tra trang',0)
 if(rate){
  add(1,dirty?'Ghi trang đã sửa ra đĩa, thêm 3 ms.':'Trang sạch, không cần ghi ra đĩa.',dirty?'Ghi · 3 ms':'Bỏ qua ghi',dirty?2:1)
  add(2,'Nạp trang tốn 5 ms. Tổng phụ phí '+extra+' ms.','Đọc · 5 ms',2)
  add(3,'Đánh dấu hiện diện. Thực hiện lại lệnh mất 100 ns.','Đọc RAM',1)
 }
 add(4,'EAT = 100 + '+rate+' × '+extra+' = '+avg+' ns.','EAT · '+avg+' ns',0)
 return f
},(d,p,k,s,t)=>{
 heading(d,s.t)
 chips(d,t,['CPU','RAM','Ổ đĩa'].map((v,i)=>[v,s.at===i?gold:i===1&&k<2&&p.dirty?red:ice,null,1]),-.98,'device')
 d.line([-3.58,.27,.79],[3.58,.27,.79],.1,ink)
 marker(d,3.6*(s.at-1),.51,.79,'Trang',mint)
})
lab(364,'Sao chép khi ghi','copy on write COW fork shared private page fault',
 'Sau fork, cha và con nhìn thấy cùng dữ liệu. Khi con ghi vào một trang, bản của cha có thay đổi?',
 'Cùng ánh xạ các khung chỉ đọc.|Bắt lần ghi đầu vào trang chung.|Sao chép rồi sửa ánh xạ của con.',
 'fork: chia sẻ N khung|nếu con ghi trang chung: bẫy|copy(frame), sửa ánh xạ|ghi vào bản riêng|đếm số khung vật lý',
 'N trang ban đầu, k trang khác nhau do con ghi\nKhung vật lý = N+k. Tiết kiệm so với chép hết = (N−k) × cỡ trang.',
 ['Copy-on-write (COW) cho phép fork tạo không gian địa chỉ con mà chưa phải sao chép tất cả trang dữ liệu riêng của cha. Hai bảng trang có thể cùng trỏ đến các khung được bảo vệ khỏi ghi trực tiếp.',
 'Khi con ghi và khung vẫn được chia sẻ, hệ điều hành cấp bản sao riêng cho con rồi cho phép ghi. Lần ghi kế tiếp trên bản riêng không cần sao chép nữa. Mô hình giả sử cha không ghi và không tính bộ nhớ dành cho bảng trang. Màu tím chỉ bản riêng của con, màu xanh lá cho biết hai ánh xạ còn dùng chung khung.'],
 ['Cha có 4 trang 4 KiB, tổng 16 KiB. Ngay sau fork vẫn chỉ có 4 khung dữ liệu.','Con ghi vào hai trang khác nhau. Cần thêm 2×4 = 8 KiB, nâng tổng lên 24 KiB.','Chép toàn bộ khi fork cần 32 KiB. COW tiết kiệm 32−24 = 8 KiB. Ghi lần nữa vào trang đã tách vẫn chỉ dùng 24 KiB.'],
 ['Con ghi ba lần vào cùng một trang chung, phải chép mấy lần?',['3','1','0'],1,'Sau lần đầu, trang đã thuộc riêng tiến trình con.'],
 [slider('writes','Số lần ghi',2,0,4),choice('same','Vị trí','Khác trang','Cùng trang')],['same',1,'Ghi hai lần vào trang đầu tiên thì số khung tăng mấy lần?'],({writes,same})=>{
 const f=[],split=[]
 const add=(l,m,at=-1)=>f.push(step(l,m,['Khung '+(4+split.length),'RAM '+(16+4*split.length)+' KiB'],{split:[...split],at,saved:(4-split.length)*4}))
 add(0,'Cha và con chia sẻ 4 khung, tổng 16 KiB.')
 for(let j=0;j<writes;j++){
  const i=same?0:j
  if(!split.includes(i)){
   add(1,'Con định ghi trang '+i+' đang dùng chung. Tạm dừng lệnh ghi.',i)
   split.push(i);add(2,'Sao chép trang '+i+' sang khung '+(3+split.length)+'.',i)
  }
  add(3,'Lần ghi '+(j+1)+' vào bản riêng của con. Cha vẫn đọc bản cũ.',i)
 }
 add(4,'Có 4 + '+split.length+' khung, tiết kiệm '+(4-split.length)*4+' KiB.')
 return f
},(d,p,k,s,t)=>{
 heading(d,'Cha và con   ·   '+s.split.length+' trang đã tách')
 for(let i=0;i<4;i++){
  const x=2.7*(i-1.5),split=s.split.includes(i),c=s.at===i?gold:blue
  chip(d,t,'parent'+i,x,-1.56,2.39,.65,c,'Cha · '+i)
  d.line([x,.4,-1.15],[x,.4,.48],.1,split?violet:mint)
  const g=d.group(x,split?.35:.22,.79,t(x,'child'+i))
  d.box(0,0,0,2.25,split?.69:.21,1,split?violet:mint,g)
  tag(d,0,.45,0,split?'Con · '+(4+i):'Chung '+i,ink,g)
 }
})
lab(365,'Clock và cơ hội thứ hai','second chance clock reference bit R page replacement',
 'Mỗi khung có một bit đánh dấu vừa dùng. Kim đồng hồ sẽ dừng ở đâu khi tất cả khung đều đã đầy?',
 'Kiểm tra bit tại vị trí kim.|Nếu bit bằng 1, xóa và đi tiếp.|Thay trang đầu có bit 0 rồi tiến kim.',
 'đọc R[kim]|while R[kim] == 1:|  R[kim] = 0, tiến kim|thay trang, đặt R = 1|tiến kim thêm một ô',
 'Vị trí sau j lần tiến = (c + j) mod m\nVới m khung đầy và không có truy cập xen kẽ, số lần xét từ 1 tới m+1.',
 ['Clock xếp các khung thành vòng. Mỗi lần truy cập trang, phần cứng hoặc hệ điều hành đặt bit tham chiếu R của trang đó thành 1. Bit này chỉ cho biết có lần dùng kể từ lần xóa gần nhất.',
 'Khi thiếu trang, kim quét các khung và cho trang vừa dùng thêm một cơ hội. Nếu mọi bit đều bằng 1, kim xóa đủ một vòng rồi gặp lại ô đầu có bit 0. Đây là cách xấp xỉ LRU với một bit mỗi khung và một con trỏ.'],
 ['Các khung 0–3 chứa trang 1, 2, 3, 4 với R = [1,0,1,1]. Cần nạp trang 5, kim bắt đầu ở 0.','Tại 0 xóa bit 1 rồi chuyển sang 1. Tại 1 bit đã bằng 0 nên loại trang 2.','Ghi trang 5 vào khung 1, đặt R = 1 và dịch kim tới (1+1) mod 4 = 2. Tổng cộng xét 2 lần.'],
 ['Bốn bit ban đầu đều bằng 1. Xét mấy lần?',['1','4','5'],2,'Xóa bốn bit rồi xét lại ô đầu ở lần thứ năm.'],
 [slider('hand','Kim đầu',0,0,3),choice('all','Bit R','1 0 1 1','1 1 1 1','0 0 0 0')],['all',1,'Vì sao kim quay một vòng rồi quay lại đúng nơi xuất phát để thay trang?'],({hand,all})=>{
 const pages=[1,2,3,4],bits=[[1,0,1,1],[1,1,1,1],[0,0,0,0]][all],f=[]
 let checks=0,victim=null
 const add=(l,m)=>f.push(step(l,m,['Kim '+hand,'Xét '+checks,'Cần 5'],{hand,bits:[...bits],pages:[...pages],checks,victim}))
 add(0,'Không có trang 5. Bắt đầu từ khung '+hand+'.')
 for(;;){
  checks++
  add(1,'Xét khung '+hand+' với R = '+bits[hand]+'.')
  if(!bits[hand])break
  bits[hand]=0
  const prev=hand;hand=(hand+1)%4
  add(2,'Xóa R ở khung '+prev+', cho trang '+pages[prev]+' thêm cơ hội. Tiến tới '+hand+'.')
 }
 victim=pages[hand];pages[hand]=5;bits[hand]=1
 add(3,'Thay trang '+victim+' bằng trang 5 và đặt R = 1.')
 hand=(hand+1)%4
 add(4,'Lần tìm sau bắt đầu từ khung '+hand+'.')
 return f
},(d,p,k,s,t)=>{
 d.view(0,41,1,14)
 heading(d,'Trang / bit tham chiếu   ·   cần nạp 5')
 const point=i=>[i===0||i===3?-3.47:3.47,i<2?-1.96:.66]
 s.pages.forEach((page,i)=>{
  const [x,z]=point(i)
  chip(d,t,'clock'+i,x,z,2.62,.54,s.hand===i?gold:s.bits[i]?ice:mint,'K'+i+' · Trang '+page,'R = '+s.bits[i])
 })
 d.cyl(0,.48,-.52,.56,.83,ink)
 const [x,z]=point(s.hand)
 d.line([0,.95,-.52],[x*.59,.95,-.52+(z+.52)*.59],.105,gold)
 d.ball(x*.59,.95,-.52+(z+.52)*.59,.2,gold)
 tag(d,0,1.06,-.52,'K'+s.hand,gold)
})
lab(366,'LFU và tuổi của bộ đếm','Least Frequently Used aging decay page replacement',
 'Một trang từng rất phổ biến có thể giữ khung quá lâu. Thử giảm một nửa bộ đếm để ưu tiên các lần dùng gần đây.',
 'Tăng đếm trang mỗi lần dùng.|Tùy chọn giảm đếm theo chu kỳ.|Thay trang có đếm thấp nhất.',
 'nếu thiếu và đầy: loại min(đếm, lúc_nạp)|nạp nếu thiếu, khởi tạo 0|đếm[trang] += 1|mỗi K lần: đếm = floor(đếm/2)',
 'LFU chọn trang có tần suất nhỏ nhất trong các khung\nKhi làm cũ, cᵢ ← ⌊cᵢ/2⌋ sau mỗi K lần truy cập.',
 ['LFU lưu số lần dùng của mỗi trang kể từ khi được nạp. Một trang có lịch sử dài có thể giữ giá trị cao dù đã hết được sử dụng. Khi đếm bằng nhau, mô hình loại trang nạp sớm hơn.',
 'Để giảm ảnh hưởng lịch sử, có thể chia đôi mọi số đếm sau K lần truy cập. Bộ đếm được khởi tạo lại khi nạp. Mô hình quét ba khung để tìm giá trị nhỏ nhất và dùng thời điểm nạp để phá hòa.'],
 ['Với 3 khung, đọc 1,1,1,1,2,2,3,3. LFU thuần có bộ đếm [4,2,2]. Yêu cầu trang 4 sẽ loại trang 2.','Nếu K = 4, sau bốn lần đầu số đếm của 1 từ 4 xuống 2. Sau bốn lần nữa cả ba đều là 2 trước khi chia.','Sau lần chia thứ hai, [2,2,2] thành [1,1,1]. Khi cần 4, hòa nên loại trang 1 nạp sớm nhất.'],
 ['Hai trang cùng đếm thấp nhất, mô hình loại ai?',['Nạp muộn hơn','Nạp sớm hơn','Có số trang nhỏ hơn'],1,'Dùng thứ tự nạp để phá hòa.'],
 [slider('period','Chu kỳ K',4,2,8),choice('plain','Giảm đếm','Bật','Tắt')],['plain',1,'Nếu không chia đôi bộ đếm, trang 1 có được giữ lại khi nạp trang 4?'],({period,plain})=>{
 const refs=[1,1,1,1,2,2,3,3,4],pages=[],counts=[],entered=[],f=[]
 let victim=null,faults=0
 const add=(l,m,i,j)=>f.push(step(l,m,['Lượt '+(i+1),'Lỗi '+faults],{pages:pages.slice(),counts:counts.slice(),refs,i,j,victim,faults}))
 refs.forEach((v,i)=>{
  let j=pages.indexOf(v)
  if(j<0){
   faults++
   if(pages.length===3){
    j=[0,1,2].sort((a,b)=>counts[a]-counts[b]||entered[a]-entered[b])[0]
    victim=pages[j];add(0,'Tần suất nhỏ nhất '+counts[j]+'. Loại trang '+victim+' theo quy tắc phá hòa nếu cần.',i,j)
   }else j=pages.length
   pages[j]=v;counts[j]=0;entered[j]=i
   add(1,'Nạp trang '+v+' vào khung '+j+', đặt bộ đếm về 0.',i,j)
  }
  counts[j]++;add(2,'Đọc trang '+v+', bộ đếm tăng lên '+counts[j]+'.',i,j)
  if(!plain&&(i+1)%period===0){
   counts.forEach((c,j)=>counts[j]=Math.floor(c/2))
   add(3,'Hết chu kỳ '+period+' lượt, chia đôi và lấy phần nguyên. Còn '+counts.join(', ')+'.',i,-1)
  }
 })
 return f
},(d,p,k,s,t)=>{
 heading(d,s.refs.map((v,i)=>i===s.i?'['+v+']':v).join('  '))
 chips(d,t,seq(3).map(i=>[s.pages[i]?'Trang '+s.pages[i]:'Trống',s.j===i?gold:i<s.pages.length?blue:ice,'Đếm '+(s.counts[i]||0),.32+.42*(s.counts[i]||0)]),-.55,'lfu')
})
function referenceStrip(d,refs,i){
 heading(d,refs.map((v,j)=>i===j?'['+v+']':v).join('  '))
}
function pageRow(d,t,id,z,caption,ram,size,active,hit){
 d.view(0,40,1.03,14)
 const w=8.3/size
 tag(d,-4.48,.78,z,caption,paper)
 for(let j=0;j<size;j++)chip(d,t,id+j,-2.99+(j+.5)*w,z,w-.14,.53,j===active?hit?mint:gold:ram[j]==null?ice:blue,ram[j]??'–')
}
lab(367,'Nghịch lý Bélády','Belady anomaly FIFO LRU stack inclusion page faults',
 'Cùng dãy truy cập, thêm một khung đôi khi lại gây nhiều lỗi hơn. Chạy song song hai bộ nhớ để tìm thời điểm đảo chiều.',
 'Bắt đầu với hai RAM rỗng.|Cùng đọc một trang theo cùng luật.|So số lỗi tích lũy sau mỗi lần.',
 'khởi tạo m và m+1 khung|trúng: cập nhật nếu dùng LRU|thiếu: tăng lỗi, nạp và thay nếu đầy|Δ = lỗi[m+1] − lỗi[m]',
 'Δ(m) = F(m+1) − F(m)\nΔ > 0 là nghịch lý Bélády với dãy tham chiếu đang xét.',
 ['FIFO loại trang được nạp trước. Khi thay đổi số khung, thứ tự bị loại có thể khác hoàn toàn. Ở mỗi lượt, hai bộ nhớ đều nhận cùng một yêu cầu. Màu xanh lá đánh dấu trúng, màu vàng đánh dấu vừa nạp. Nhãn bên trái cho biết số khung và số lỗi của mỗi bên.',
 'Với LRU chính xác, m trang gần nhất luôn nằm trong tập m+1 trang gần nhất nên không có nghịch lý này nếu cùng bắt đầu rỗng. Một dãy phản ví dụ đủ cho thấy FIFO thiếu bảo đảm đó.'],
 ['Đọc 1,2,3,4,1,2,5. FIFO 3 khung bị 7 lỗi, FIFO 4 khung bị 5 lỗi.','Với 1,2,3,4 tiếp theo, ba khung chỉ thiếu 3 và 4. Bốn khung lần lượt thiếu cả bốn. Hai bên đều có 9 lỗi.','Trang cuối 5 còn trong RAM 3 khung nhưng đã rời RAM 4 khung. Tổng lỗi 9 và 10, Δ = 10−9 = 1.'],
 ['Δ = −2 cho biết điều gì?',['Có nghịch lý','Hai bên hòa','Thêm khung giảm 2 lỗi'],2,'Số lỗi của bộ lớn trừ bộ nhỏ bằng −2.'],
 [slider('m','Khung ít',3,2,4),choice('lru','Quy tắc','FIFO','LRU')],['lru',1,'Chuyển cả hai bộ nhớ sang LRU. Chênh lệch số lỗi cuối cùng còn dương không?'],({m,lru})=>{
 const refs=[1,2,3,4,1,2,5,1,2,3,4,5],ram=[[],[]],age=[[],[]],faults=[0,0],f=[]
 function add(l,msg,i,idx=[],hits=[]){
  const delta=faults[1]-faults[0]
  f.push(step(l,msg,[m+' khung '+faults[0],m+1+' khung '+faults[1],'Δ '+delta],{refs,i,idx,hits,ram:ram.map(a=>a.slice()),faults:faults.slice(),delta}))
 }
 add(0,'Đặt hai bộ nhớ rỗng cạnh nhau và đọc cùng một dãy.',-1)
 refs.forEach((v,i)=>{
  const hits=[],idx=[]
  for(let j=0;j<=1;j++){
   const r=ram[j],a=age[j]
   let slot=r.indexOf(v)
   hits.push(slot>=0)
   if(slot<0){
    faults[j]++
    slot=r.length<m+j?r.length:a.indexOf(Math.min(...a))
    r[slot]=v;a[slot]=i
   }else if(lru)a[slot]=i
   idx.push(slot)
  }
  add(hits.every(Boolean)?1:2,'Đọc '+v+'. '+hits.map((h,j)=>(m+j)+' khung '+(h?'trúng':'thiếu')).join(', ')+'.',i,idx,hits)
 })
 add(3,faults[1]+' − '+faults[0]+' = '+(faults[1]-faults[0])+'. '+(faults[1]>faults[0]?'Có nghịch lý.':'Không tăng số lỗi.'),refs.length)
 return f
},(d,p,k,s,t)=>{
 referenceStrip(d,s.refs,s.i)
 for(let j=0;j<2;j++)pageRow(d,t,'set'+j,j? .79:-1.58,(p.m+j)+' · '+s.faults[j]+' lỗi',s.ram[j],p.m+j,s.idx[j],s.hits[j])
})
lab(368,'Tập làm việc và tải trang','working set model thrashing locality đa chương trình',
 'Hai tiến trình cùng hoạt động. Ước lượng tổng số trang cần giữ để hạn chế việc nạp và đẩy trang liên tục.',
 'Giữ cửa sổ Δ tham chiếu gần nhất.|Đếm trang phân biệt của mỗi tiến trình.|So tổng nhu cầu với số khung.',
 'cập nhật cửa sổ của A và B|Wᵢ = tập trang trong cửa sổ|D = tổng kích thước Wᵢ|nếu D > m: xem xét giảm tải',
 'Wᵢ(t,Δ) = tập các trang trong Δ tham chiếu gần nhất của i\nD = Σ |Wᵢ|. Số khung thiếu ước tính = max(0, D − m).',
 ['Tính cục bộ khiến tiến trình thường quay lại một số ít trang trong khoảng ngắn. Cửa sổ quá ngắn bỏ sót trang còn cần dùng, cửa sổ quá dài có thể giữ cả những trang của giai đoạn đã kết thúc.',
 'Mô hình quan sát một lượt của mỗi tiến trình tại từng mốc và giả sử không chia sẻ trang. Khi nhu cầu thường xuyên vượt số khung, hệ thống có nguy cơ dành phần lớn thời gian cho việc đổi trang (thrashing). Một lần vượt ngưỡng chưa đủ kết luận hiện tượng này.'],
 ['Với Δ = 3, ba tham chiếu cuối của A là 3,4,3. Tập làm việc là {3,4}, cần 2 khung.','Ba tham chiếu cuối của B là 6,7,8. Tập {6,7,8} cần 3 khung.','D = 2+3 = 5. Nếu chỉ có 4 khung thì thiếu 1, có thể cân nhắc tạm dừng một tiến trình.'],
 ['Cửa sổ chỉ có 2,2,2 thì cần mấy trang?',['1','2','3'],0,'Ba lần đọc cùng số trang chỉ tạo một phần tử trong tập.'],
 [slider('delta','Cửa sổ',3,1,6),slider('m','Khung RAM',4,2,8)],['delta',5,'Với cửa sổ dài hơn, những trang cũ nào được tính trở lại vào nhu cầu cuối?'],({delta,m})=>{
 const refs=[[1,2,1,3,4,3],[5,6,5,6,7,8]],f=[]
 for(let end=1;end<=6;end++){
  const windows=refs.map(r=>r.slice(Math.max(0,end-delta),end))
  const sets=windows.map(w=>[...new Set(w)]),need=sum(sets.map(a=>a.length)),lack=Math.max(0,need-m)
  const add=(l,msg)=>f.push(step(l,msg,['Mốc '+end,'Cần '+need,'Thiếu '+lack],{windows,sets,need,lack,end,l}))
  add(0,'Cửa sổ A gồm '+windows[0].join(', ')+'. B gồm '+windows[1].join(', ')+'.')
  add(1,'Sau khi bỏ trùng, A cần '+sets[0].length+' trang, B cần '+sets[1].length+' trang.')
  add(2,sets[0].length+' + '+sets[1].length+' = '+need+' khung. '+(lack?'Vượt RAM hiện có.':'Nằm trong dung lượng.'))
  if(lack)add(3,'Thiếu '+lack+' khung. Theo dõi xu hướng và cân nhắc giảm mức đa chương trình.')
 }
 return f
},(d,p,k,s,t)=>{
 heading(d,s.l<2?'Mốc '+s.end+'   ·   '+(s.l?'đã bỏ trùng':'tham chiếu'):'Cần '+s.need+' / '+p.m+' khung',s.l>=2&&s.lack?red:paper)
 for(const i of [0,1]){
  const a=(s.l?s.sets:s.windows)[i]
  pageRow(d,t,'proc'+i,i?.76:-1.56,'AB'[i]+' · '+a.length,a,p.delta,a.length-1,s.l>0)
 }
})
function service(ram,v,limit){
 const idx=ram.indexOf(v),hit=idx!==-1
 if(hit)ram.splice(idx,1)
 else if(ram.length===limit)ram.shift()
 ram.push(v)
 return hit
}
lab(369,'Tần suất lỗi trang PFF','page fault frequency dynamic resident set lower upper bound',
 'Làm sao quyết định tăng hoặc giảm số khung khi tiến trình chuyển sang giai đoạn truy cập khác?',
 'Đếm lỗi trong từng nhóm bốn lượt.|So với hai ngưỡng 25% và 50%.|Tăng, giữ hoặc trả lại một khung.',
 'hit = đọc_trang_LRU()|PFF = số_lỗi / 4|nếu PFF > 50%: thêm khung|nếu PFF < 25%: bớt khung|nếu không: giữ nguyên',
 'PFF = F / N, mỗi đợt N = 4\nPFF > 0,5 thì tăng 1 khung. PFF < 0,25 thì giảm 1. Giới hạn 1–4 khung.',
 ['Page Fault Frequency dùng tỉ lệ lỗi trang để điều chỉnh số khung thay vì luôn cấp cố định. Hai ngưỡng tách nhau nhằm hạn chế việc liên tục tăng rồi giảm. Bằng một trong hai ngưỡng thì giữ nguyên.',
 'Mô hình bắt đầu trống, dùng LRU. Các khung xếp trái sang phải từ lâu dùng nhất đến mới dùng nhất. Nếu cần thu hồi một khung đầy, trả trang bên trái. Giả sử có khung dự trữ để tăng tới 4. Trong hệ thống thiếu khung, có thể phải giảm số tiến trình đang chạy.'],
 ['Ban đầu 2 khung. Đọc 1,2,3,1 đều thiếu nên F = 4. Tỉ lệ 4/4 = 100% > 50%, tăng lên 3 khung.','Bốn lượt tiếp theo 1,2,3,1 chỉ thiếu trang 2. PFF = 1/4 = 25%, vẫn giữ 3 khung.','Bốn lần đọc 1 đều trúng. PFF = 0 < 25%, thu hồi một khung, còn 2.'],
 ['Có 2 lỗi trong 4 lượt, xử lý thế nào?',['Tăng','Giảm','Giữ'],2,'Tỉ lệ 50% bằng ngưỡng trên chứ chưa vượt ngưỡng.'],
 [slider('initial','Khung đầu',2,1,4),choice('phase','Đợt cuối','Đổi trang','Lặp trang 1')],['phase',1,'Nếu đợt cuối tiếp tục dùng trang 1, bao nhiêu khung được trả lại?'],({initial,phase})=>{
 const refs=[1,2,3,1,1,2,3,1,1,1,1,1,...(phase?[1,1,1,1]:[4,5,6,7])],f=[],ram=[],history=[]
 let limit=initial,faults=0,total=0
 refs.forEach((v,i)=>{
  const hit=service(ram,v,limit)
  if(!hit){faults++;total++}
  const add=(l,m)=>f.push(step(l,m,['Khung '+limit,'Lỗi đợt '+faults,'Tổng lỗi '+total],{ram:[...ram],history:[...history],total,limit,hit,faults,i,refs}))
  add(0,'Đọc trang '+v+' '+(hit?'trúng.':'bị lỗi trang.')+' Khung bên phải được dùng gần nhất.')
  if(i%4!==3)return
  add(1,'Đợt '+(i+1)/4+' có '+faults+'/4 = '+25*faults+'% lỗi trang.')
  const delta=faults>2?1:faults<1?-1:0,before=limit
  limit=Math.min(4,Math.max(1,limit+delta))
  if(ram.length>limit)ram.shift()
  history.push(limit)
  add(delta>0?2:delta<0?3:4,(before===limit?delta?'Đã chạm giới hạn.':'Tỉ lệ nằm trong dải.':delta>0?'Vượt 50%.':'Dưới 25%.')+' Số khung từ '+before+' thành '+limit+'.')
  faults=0
 })
 return f
},(d,p,k,s,t)=>{
 referenceStrip(d,s.refs.slice(s.i-s.i%4,s.i-s.i%4+4),s.i%4)
 pageRow(d,t,'pff',-1.63,'LRU',s.ram,s.limit,s.ram.length-1,s.hit)
 chips(d,t,seq(4).map(i=>['Đợt '+(i+1)+' · '+(s.history[i]??'–'),s.history[i]?mint:ice,null,.19+(s.history[i]||0)*.2]),.85,'plot')
})
lab(370,'Cấp phát khung và thay trang cục bộ','global vs local replacement frame allocation LRU quota',
 'Một tiến trình đọc dữ liệu mới. Vì sao tiến trình khác có thể mất trang dù chưa chạy thêm lệnh nào?',
 'Chia bốn khung ban đầu cho A và B.|Chọn phạm vi tìm trang nạn nhân.|So lỗi của từng tiến trình.',
 'nếu trúng: đánh dấu vừa dùng|lọc ứng viên theo phạm vi|thay trang lâu dùng nhất|đếm lỗi riêng theo tiến trình',
 'Ban đầu m_B = 4 − m_A\nNạn nhân = argmin thời điểm dùng cuối trong tập ứng viên. F = F_A + F_B.',
 ['Thay cục bộ giữ số khung của từng tiến trình cố định. Khi A thiếu trang, chỉ trang khác của A được xét. Thay toàn cục cho phép xét cả khung của B, hữu ích khi nhu cầu thay đổi nhưng giảm khả năng cách ly.',
 'Giả sử cả bốn khung đã đầy. Mỗi bên sở hữu các trang bắt đầu từ 1, tất cả trang của B được dùng trước các trang của A. Trong cùng một bên, số lớn hơn được dùng sau. Thứ tự được cập nhật bằng LRU, không tính lỗi lúc chuẩn bị.'],
 ['Hai khung mỗi bên. Thứ tự cũ đến mới là B1, B2, A1, A2. Đọc A3, B1, B2, A3.','Cục bộ thay A1 khi cần A3. B1, B2 và A3 sau đó đều trúng. Tổng 1 lỗi của A.','Toàn cục thay B1 rồi B2 rồi A1. Lần cuối A3 trúng. Có 1 lỗi của A và 2 lỗi của B, tổng 3.'],
 ['A thiếu trang, thay cục bộ được loại trang nào?',['Chỉ trang của A','Chỉ trang của B','Trang bất kỳ'],0,'Phạm vi tìm nạn nhân bị giới hạn bởi chủ sở hữu khung.'],
 [slider('quota','Khung A',2,1,3),choice('global','Phạm vi','Cục bộ','Toàn cục')],['global',1,'B đã mất những trang nào khi bộ thay trang được phép xét cả bốn khung?'],({quota,global})=>{
 const refs=['A3','B1','B2','A3'],ram=[...seq(4-quota).map(i=>'B'+(i+1)),...seq(quota).map(i=>'A'+(i+1))]
 const faults=[0,0],f=[]
 function add(l,m,i,idx=-1){
  f.push(step(l,m,['Lỗi A '+faults[0],'Lỗi B '+faults[1],'Tổng '+sum(faults)],{refs,i,idx,ram:[...ram],faults:[...faults]}))
 }
 add(0,'Bên trái là trang lâu chưa dùng nhất. A có '+quota+' khung, B có '+(4-quota)+' khung.',-1)
 refs.forEach((v,i)=>{
  let idx=ram.indexOf(v)
  if(idx<0){
   idx=global?0:ram.findIndex(x=>x[0]===v[0])
   add(1,'Thiếu '+v+'. Tìm trong '+(global?'cả hai tiến trình':'khung của '+v[0])+', chọn '+ram[idx]+'.',i,idx)
   const old=ram.splice(idx,1)[0];ram.push(v)
   add(2,'Thay '+old+' bằng '+v+', đưa '+v+' sang phải.',i,3)
   faults[Number(v[0]==='B')]++
   add(3,'Thêm một lỗi cho '+v[0]+'. Tổng cộng '+sum(faults)+' lỗi.',i,3)
  }else{
   ram.splice(idx,1);ram.push(v)
   add(0,'Đã có '+v+'. Cập nhật thời điểm dùng mà không thay trang.',i,3)
  }
 })
 return f
},(d,p,k,s,t)=>{
 referenceStrip(d,s.refs,s.i)
 tag(d,0,2.25,-1.71,(p.global?'Toàn cục':'Cục bộ')+'   ·   Lỗi A '+s.faults[0]+'    B '+s.faults[1])
 s.ram.forEach((v,i)=>chip(d,t,'lru'+v,2.7*(i-1.5),-.48,2.54,1.18,s.idx===i?gold:v[0]==='A'?blue:violet,v,i===0?'Cũ nhất':i===3?'Mới nhất':'LRU '+(i+1)))
})
})()
