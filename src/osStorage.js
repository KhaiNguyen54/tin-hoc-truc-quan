// Storage experiments. A disk seek is measured in cylinders, file blocks start at zero.
;(()=>{
const ink='#143644',ice='#bfe0ef',mint='#5ad6aa',gold='#ffbf52',red='#f47e6b',paper='#fff1ca',purple='#c7aff4',blue='#458ac2'
const num=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const pick=(name,label,...options)=>({name,label,options,value:0})
const seq=n=>Array.from({length:n},(_,i)=>i)
const fmt=n=>String(+n.toFixed(3)).replace('.',',')
const F=(line,msg,stats,state)=>({line,msg,stats,state})
const tag=(d,x,y,z,t,c=ink,g,h=.47)=>d.tag(x,y,z,t,h,c===ink?paper:ink,c,g)
const jump=(d,i)=>({name:'Xem bước '+(i+1),click:()=>d.jump(i)})
const cycle=(d,field,value)=>({name:'Đổi '+field.label,click:()=>d.set(field.name,(value+1)%field.options.length,true)})
function lab(id,title,alias,intro,steps,code,formula,theory,worked,quiz,params,trial,sim,model){
 const detail=[...theory,...worked.map((s,i)=>'Bước '+(i+1)+'. '+s)].join('\n')
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),formula,detail,quiz,params,trial,sim}
 models[id]=(d,p,k,{state:s})=>{
  d.view(-3,31,1.17,14);d.base()
  const {name,label,min,max,step}=params[0],v=p[name]
  const x=-4.45+8.9*(v-min)/(max-min)
  d.box(0,.15,2.19,10,.3,.66,ink)
  d.box(0,.31,2.19,9.1,.05,.09,ice)
  const marks=Math.min(16,(max-min)/step)
  for(let i=0;i<=marks;i++)d.box(-4.45+8.9*i/marks,.32,2.36,.06,.06,.12,paper)
  const g=d.group(x,.55,2.19,{id:'knob',name:'Kéo để đổi '+label,plane:'xy',
   click:()=>d.set(name,v===max?min:v+step,true),drop:x=>d.set(name,min+(x+4.45)*(max-min)/8.9,true)})
  d.cyl(0,0,0,.41,.34,gold,g);d.box(0,.18,0,.1,.07,.53,ink,g)
  tag(d,0,.1,3.04,label+' · '+v,paper)
  d.hint('Kéo núm vàng đổi '+label+'. Chạm vật thể để xem từng bước.')
  model(d,p,k,s,params)
 }
}
function card(d,x,y,z,w,text,c,action,h=.46){
 const g=d.group(x,y,z,action)
 d.box(0,-.19,0,w,.18,1.01,ink,g)
 d.box(0,.08,0,w,.47,.98,c,g)
 tag(d,0,.26,.23,text,c===blue?ink:c,g,h)
 return g
}
lab(386,'Độ trễ ổ đĩa từ','HDD disk seek rotational latency transfer RPM I/O',
 'Đầu đọc đã đến đúng rãnh. Vì sao vẫn phải chờ trước khi đọc được dữ liệu?',
 'Dịch đầu đọc đến rãnh đích.|Đợi cung từ quay đến đầu đọc.|Cộng thời gian truyền dữ liệu.',
 'seek = 4 ms|period = 60 000 / rpm|wait = period / 2|transfer = size / rate|return seek + wait + transfer',
 'T̄ = t_tìm + 30 000/RPM + 1 000 S/R (ms)\nS tính bằng MB và R bằng MB/s',
 ['Trên đĩa từ, các rãnh là những vòng tròn đồng tâm. Bộ truyền động đưa đầu đọc đến rãnh cần thiết. Tiếp đó, mặt đĩa quay cho đến khi phần dữ liệu cần đọc nằm dưới đầu đọc.',
 'Với vị trí góc ban đầu phân bố đều và độc lập, trung bình phải chờ nửa vòng. Bài lấy thời gian tìm rãnh 4 ms, tốc độ đọc liên tục 200 MB/s và 1 MB = 1 000 kB. Bỏ qua hàng đợi, bộ đệm và thời gian xử lý lệnh.'],
 ['Đĩa 7 200 vòng/phút có chu kỳ 60 000/7 200 ≈ 8,333 ms.','Thời gian chờ quay trung bình là 4,167 ms. Đọc 200 kB mất 0,2/200 × 1 000 = 1 ms.','Cộng cả tìm rãnh, mất trung bình 4 + 4,167 + 1 ≈ 9,167 ms.'],
 ['Đĩa 6 000 vòng/phút. Chờ quay trung bình bao lâu?',['5 ms','10 ms','6 ms'],0,'Một vòng mất 10 ms, trung bình đợi nửa vòng.'],
 [num('rpm','Vòng/phút',7200,3600,10800,600),num('size','Đọc (kB)',200,100,800,100)],
 ['rpm',3600,'Khi số vòng mỗi phút giảm một nửa, thành phần nào của độ trễ tăng gấp đôi?'],
 ({rpm,size})=>{
  const period=60000/rpm,wait=period/2,transfer=size/200,total=4+wait+transfer
  return ['Đầu đọc dịch đến rãnh đích trong 4 ms.','Một vòng mất 60 000 / '+rpm+' ≈ '+fmt(period)+' ms.',
   'Chờ trung bình nửa vòng, tức '+fmt(wait)+' ms.','Tốc độ 200 kB/ms. Đọc '+size+' kB mất '+fmt(transfer)+' ms.',
   'Tổng 4 + '+fmt(wait)+' + '+fmt(transfer)+' ≈ '+fmt(total)+' ms.']
  .map((msg,i)=>F(i,msg,['Tìm 4 ms','Quay '+fmt(wait)+' ms','Đọc '+fmt(transfer)+' ms'],{period,wait,transfer,total}))
 },(d,p,k,s)=>{
  d.view(-3,40,.85,14)
  const disc=d.group(-3.1,0,-.74,jump(d,2))
  d.cyl(0,.21,0,2.14,.41,ink,disc)
  for(let i=0;i<7;i++)d.cyl(0,.441+i*.018,0,2.03-i*.265,.032,i%2?ice:blue,disc)
  d.cyl(0,.59,0,.31,.22,gold,disc)
  const x=k<2?-4.58:-1.62
  const sector=d.group(x,.64,-.74,{id:'sector',...jump(d,3)})
  d.box(0,0,0,.3,.12,.73,mint,sector)
  d.line([-.97,1,-2.31],[-1.62,.88,-.74],.105,paper)
  d.cyl(-.97,.51,-2.31,.32,1,ink)
  tag(d,-3.3,2.29,-1.74,p.rpm+' RPM')
  ;[['Tìm',4],['Quay',s.wait],['Đọc',s.transfer]].forEach(([name,t],i)=>{
   const j=[0,2,3][i],w=4.93*t/8.4,z=-1.89+i*1.17
   const g=d.group(2.65,.46,z,jump(d,j))
   d.box(0,0,0,5.02,.56,.82,ink,g)
   d.box((w-4.93)/2,.31,0,w,.15,.76,j===k?gold:j<k?mint:blue,g)
   tag(d,0,.5,0,name+' '+fmt(t)+' ms',j===k?gold:ink,g)
  })
 })
const queues=[[65,15,90,35,75,5],[40,60,20,80,30,10],[20,25,5,15,40,35]]
const queueParams=()=>[num('head','Đầu đọc',50,0,100,5),pick('q','Dãy','A','B','C')]
// Use a closed batch. Stop immediately when the last request has been serviced.
function schedule(id,{head,q,dir}){
 const a=queues[q],route=[{x:head,kind:'start'}],sign=dir?-1:1
 const visit=(x,kind='read')=>route.push({x,kind})
 if(id===387)a.forEach(x=>visit(x))
 else if(id===388){
  const pending=[...a]
  while(pending.length){
   const h=route.at(-1).x
   const nearest=pending.reduce((b,x)=>Math.abs(x-h)<Math.abs(b-h)?x:b)
   visit(nearest);pending.splice(pending.indexOf(nearest),1)
  }
 }else{
  const circular=id===390||id===392,edge=dir?0:100
  const along=(x,y)=>sign*(x-y)
  const first=a.filter(x=>along(x,head)>=0).sort(along),rest=a.filter(x=>along(x,head)<0).sort(along)
  first.forEach(x=>visit(x))
  if(rest.length){
   if(id<=390&&route.at(-1).x!==edge)visit(edge,'edge')
   if(id===390)visit(100-edge,'wrap')
   if(!circular)rest.reverse()
   rest.forEach((x,i)=>visit(x,id===392&&!i?'jump':'read'))
  }
 }
 let distance=0,count=0
 return route.map(({x,kind},i)=>{
  const before=route[i-1]?.x??x,travel=Math.abs(x-before),read=kind==='read'||kind==='jump'
  distance+=travel
  if(read)count++
  const verb=kind==='edge'?'Đến biên':kind==='wrap'?'Quay về biên đối diện':kind==='jump'?'Nhảy đến yêu cầu':id===388?'Gần nhất là':'Phục vụ'
  const msg=i?verb+' '+x+'. '+(distance-travel)+' + |'+x+' − '+before+'| = '+distance+' trụ.'+(count===6?' Hết yêu cầu.':''):'Bắt đầu ở trụ '+head+'. Thứ tự đến là '+a.join(', ')+'.'
  return F(!i?0:!read||kind==='jump'?2:3,msg,['Trụ '+x,'Đọc '+count+'/6','Đã đi '+distance],{route,x,distance,travel,count,kind})
 })
}
function routeModel(d,p,k,s,params){
 d.hint('Kéo mốc đầu hoặc núm vàng để đổi trụ xuất phát. Chạm mốc để xem bước, chạm dãy trên để đổi hàng đợi.')
 const n=s.route.length,xyz=i=>[-4.69+.0938*s.route[i].x,3.24-i*2.92/(n-1),-1.99+i*3/(n-1)]
 const b=d.group(0,4.1,-1.84,cycle(d,params[1],p.q))
 tag(d,0,0,0,'ABC'[p.q]+'   '+queues[p.q].join(' · '),paper,b,.46)
 for(const [i,v] of s.route.entries()){
  const [x,y,z]=xyz(i)
  if(i)d.line(xyz(i-1),[x,y,z],.064,i<=k?mint:blue)
  const g=d.group(x,y,z,i?jump(d,i):{...jump(d,0),name:'Kéo trụ xuất phát',plane:'xy',drop:X=>d.set('head',(X+4.69)/.0938,true)})
  const c=i===k?gold:['edge','wrap','jump'].includes(v.kind)?purple:i<k?mint:ice
  d.cyl(0,0,0,.37,.23,c,g)
  tag(d,0,.14,0,v.x,c,g,.42)
 }
 const [x,y,z]=xyz(k)
 const head=d.group(x,y,z,{id:'arm'})
 d.box(0,0,0,1.13,.27,.52,gold,head)
 d.line([x,.06,z],[x,y,z],.045,gold)
 d.box(x,.075,z,.62,.15,.37,gold)
}
const batch='Xét cố định sáu yêu cầu trên các trụ từ 0 đến 100, không có yêu cầu mới. Đọc hình từ trên xuống. Vị trí ngang là số trụ, mốc đầu là vị trí đầu đọc. Lấy trị tuyệt đối của độ dời trên từng chặng rồi cộng lại. Dừng khi xử lý xong yêu cầu cuối. Bài đo quãng đường, bỏ qua thời gian quay và truyền.'
function disk(id,title,alias,intro,steps,code,rule,theory,worked,quiz,trial){
 const params=queueParams()
 if(id>=389)params.push(pick('dir','Hướng','Tăng','Giảm'))
 lab(id,title,alias+' disk scheduling I/O HDD',intro,steps,code,
 'D = Σ |xᵢ − xᵢ₋₁|, x₀ là trụ đầu\n'+rule,[theory,batch],worked,quiz,params,trial,
 p=>schedule(id,p),routeModel)
}
disk(387,'FCFS trên đĩa từ','First Come First Served FIFO',
 'Nếu phục vụ theo thứ tự đến, đầu đọc có phải liên tục đổi hướng giữa hai đầu đĩa?',
 'Ghi dãy theo thời điểm đến.|Lấy lần lượt từ đầu hàng đợi.|Cộng số trụ đi qua ở mỗi chặng.',
 'x = head, D = 0|while queue not empty:|  next = pop_front(queue)|  D += abs(next − x), x = next',
 'xᵢ = yêu cầu đến thứ i',
 'FCFS phục vụ yêu cầu đến trước. Hệ điều hành chỉ cần lưu một hàng đợi FIFO. Chính sách này giữ thứ tự đến nhưng không xét vị trí tương đối giữa các yêu cầu. Khoảng cách lớn làm các yêu cầu sau phải chờ lâu.',
 ['Bắt đầu ở 50. Đi đến 65 rồi 15, tổng 15 + 50 = 65 trụ.',
 'Đi tiếp 15 → 90 → 35, cộng 75 + 55 = 130, tổng 195.',
 'Cuối cùng 35 → 75 → 5 mất 40 + 70 = 110. Cả lượt đi 305 trụ.'],
 ['Từ 50 đến 65 rồi đến 15, đầu đọc đi bao xa?',['35','65','80'],1,'Hai chặng ngược hướng vẫn cộng 15 + 50 = 65.'],
 ['head',65,'Bắt đầu ngay ở yêu cầu đầu tiên. Những chặng sau có thay đổi không?'])
disk(388,'SSTF và yêu cầu gần nhất','Shortest Seek Time First starvation',
 'Chọn yêu cầu có quãng dịch ngắn nhất tại mỗi lượt có luôn cho tổng đường đi nhỏ nhất?',
 'So khoảng cách tới mọi yêu cầu chờ.|Nếu hòa, chọn yêu cầu đến trước.|Cập nhật vị trí và lặp lại.',
 'x = head, D = 0|while pending:|  next = pop_nearest(x)|  D += abs(next − x), x = next',
 'xᵢ = argmin |q − xᵢ₋₁| với q còn chờ',
 'SSTF ước lượng thời gian tìm rãnh bằng khoảng cách từ vị trí hiện tại. Chọn gần nhất chỉ tối ưu bước tiếp theo. Nếu dòng yêu cầu mới liên tục tập trung một vùng, yêu cầu xa có thể bị trì hoãn vô hạn.',
 ['Từ 50, cả 65 và 35 đều cách 15 trụ. Yêu cầu 65 đến trước nên được chọn.',
 'Từ 65 đi qua 75 đến 90. Quãng đường tích lũy là 15 + 10 + 15 = 40.',
 'Đi tiếp 90 → 35 → 15 → 5 mất 55 + 20 + 10 = 85. Tổng 125 trụ.'],
 ['Đầu đọc ở 65, còn 15, 90, 35, 75, 5. Chọn trụ nào?',['90','35','75'],2,'75 chỉ cách 10 trụ, gần hơn tất cả yêu cầu khác.'],
 ['head',45,'Dịch đầu đọc gần 35 hơn. Yêu cầu nào được chọn đầu tiên và tổng quãng đường tăng hay giảm?'])
disk(389,'SCAN và hành trình tới biên','SCAN elevator algorithm',
 'Đầu đọc đi như thang máy. Nếu còn việc ở hướng ngược lại, nó đổi hướng ở đâu?',
 'Phục vụ các trụ theo hướng quét.|Nếu còn việc, đi tới biên đĩa.|Đảo chiều và quét nốt.',
 'x = head, D = 0|order = sweep(direction)|if pending: go(edge), reverse()|visit_next_and_add_distance()',
 'Nếu đi lên rồi đảo chiều, D = (100 − x₀) + (100 − x_min)',
 'SCAN phục vụ mọi yêu cầu gặp trên đường quét. Nếu còn yêu cầu phía sau, đầu đọc tới biên vật lý trước khi đổi chiều. Trụ ở biên chỉ là điểm quay khi không có dữ liệu cần đọc tại đó. Trên hình, mốc tím biểu thị đoạn chuyển hướng hoặc quay vòng.',
 ['Quét lên từ 50 qua 65, 75, 90 hết 40 trụ.',
 'Dù yêu cầu cao nhất ở 90, SCAN đi thêm 10 trụ tới biên 100.',
 'Quay xuống qua 35, 15 và 5 mất 95 trụ. Tổng 40 + 10 + 95 = 145.'],
 ['Đang đi lên ở 90, còn yêu cầu 15. Điểm quay là gì?',['100','90','15'],0,'SCAN đi tới biên 100 rồi mới quay xuống.'],
 ['dir',1,'Nếu đi về 0 trước, trụ cuối cùng được phục vụ là trụ nào?'])
disk(390,'C-SCAN và quét vòng','Circular SCAN unidirectional',
 'Nếu chỉ phục vụ khi quét theo một chiều, đầu đọc phải quay lại bao xa để bắt đầu lượt tiếp theo?',
 'Phục vụ theo một hướng.|Tới biên rồi quay về biên đối diện.|Quét tiếp theo hướng ban đầu.',
 'x = head, D = 0|order = sweep(direction)|if pending: go(edge), wrap()|visit_next_and_add_distance()',
 'Nếu đi lên và quay vòng, D = (100 − x₀) + 100 + x_cuối',
 'C-SCAN chỉ phục vụ theo một chiều để thời gian giữa các lượt quét qua mỗi vùng đồng đều hơn. Khi còn việc phía sau, đầu đọc đi tới biên rồi trở về biên kia mà không phục vụ trên đoạn trở về. Chi phí quay vòng được tính đầy đủ.',
 ['Đi từ 50 qua 65, 75, 90 rồi tới biên 100. Tổng 50 trụ.',
 'Quay về 0 mất 100 trụ, không xử lý yêu cầu nào trên đường về.',
 'Quét 0 → 5 → 15 → 35 mất 35. Tổng 50 + 100 + 35 = 185 trụ.'],
 ['Đổi từ biên 100 về biên 0 tính bao nhiêu trụ?',['0','99','100'],2,'Khoảng cách vật lý là |0 − 100| = 100.'],
 ['dir',1,'Khi quét xuống trước, sau đoạn quay vòng còn bao nhiêu trụ cần đi?'])
disk(391,'LOOK và điểm quay sớm','LOOK elevator scheduling',
 'Nếu biết trụ xa nhất đang chờ, có thể tránh đi hết tới biên đĩa không?',
 'Quét theo hướng ban đầu.|Quay ngay khi hết việc phía trước.|Phục vụ nốt theo hướng ngược.',
 'x = head, D = 0|order = sweep(direction)|if pending: reverse()|visit_next_and_add_distance()',
 'Nếu có yêu cầu hai phía và đi lên trước, D = (x_max − x₀) + (x_max − x_min)',
 'LOOK dùng thông tin hàng đợi để bỏ đoạn đường trống ở cuối mỗi lượt quét. Nếu phía trước không có yêu cầu, đầu đọc có thể quay ngay tại vị trí hiện tại. Nếu đã hết việc thì dừng.',
 ['Từ 50 quét lên 65, 75, 90, đi được 40 trụ.',
 'Quay ngay tại 90. Đi qua 35, 15 đến 5 mất 90 − 5 = 85 trụ.',
 'Tổng 125 trụ. So với SCAN, bỏ được hai đoạn 90 ↔ 100, tiết kiệm 20 trụ.'],
 ['Đang đi lên, trụ lớn nhất chờ là 85. LOOK đổi hướng tại đâu?',['100','85','0'],1,'Hết yêu cầu ở phía trước ngay sau khi xử lý trụ 85.'],
 ['q',2,'Hàng C nằm hoàn toàn phía dưới 50. LOOK có phải đi tới 100 không?'])
disk(392,'C-LOOK và bước nhảy vòng','Circular LOOK',
 'Không quét tới biên và chỉ phục vụ một hướng, đầu đọc quay về trụ nào khi hết việc phía trước?',
 'Quét tới yêu cầu cuối theo hướng đã chọn.|Nhảy tới yêu cầu xa nhất ở đầu kia.|Quét tiếp cùng hướng, tính cả bước nhảy.',
 'x = head, D = 0|order = sweep(direction)|if pending: jump_to_other_end()|visit_next_and_add_distance()',
 'Khi đi lên và có việc hai phía, D = (x_max − x₀) + (x_max − x_min) + (x_cuối − x_min)',
 'C-LOOK duy trì một hướng phục vụ như C-SCAN nhưng hai đầu vòng là các yêu cầu thực. Khi đang quét tăng, đầu đọc quay từ yêu cầu cao nhất về thấp nhất còn chờ. Bài tính quãng dịch này dù không phục vụ yêu cầu dọc bước nhảy.',
 ['Đi từ 50 đến 90 hết 40 trụ. Các yêu cầu còn lại là 35, 15 và 5.',
 'Nhảy từ 90 xuống 5 hết 85 trụ. Tại 5, phục vụ yêu cầu đầu của lượt mới.',
 'Từ 5 tiếp tục tăng tới 15 rồi 35 mất 30. Tổng 40 + 85 + 30 = 155 trụ.'],
 ['Lượt tăng dừng ở 90. Còn 35, 5, 15. Nhảy tới đâu?',['5','35','0'],0,'Yêu cầu thấp nhất là 5 nên không cần tới biên 0.'],
 ['head',95,'Không có yêu cầu cao hơn 95. Đầu đọc bắt đầu lượt mới từ trụ nào?'])
lab(393,'SSD và thu gom rác','NAND flash FTL write amplification garbage collection erase block',
 'Máy tính chỉ ghi ba trang mới. Vì sao ổ SSD lại phải ghi đến tám trang vật lý?',
 'Đếm trang còn hiệu lực trong khối.|Chép các trang đó sang nơi trống.|Xóa khối cũ rồi ghi dữ liệu mới.',
 'live = 8 − invalid|copy_valid_pages(live)|erase(block)|write_new(invalid)|WA = (live + invalid) / invalid',
 'V = P − I,  WA = (V + I)/I = P/I\nP trang mỗi khối, I trang hết hiệu lực',
 ['Flash NAND ghi theo trang nhưng xóa theo khối lớn hơn. Khi ghi đè địa chỉ logic, bộ ánh xạ FTL có thể trỏ tới một trang vật lý mới. Phiên bản cũ không còn hiệu lực, song chỉ xóa được cùng cả khối.',
 'Mô hình chọn một khối tám trang đã ghi kín và có sẵn một khối dự phòng. Sau khi chuyển các trang còn hiệu lực và cập nhật ánh xạ, bộ điều khiển xóa khối cũ rồi ghi thêm đúng I trang mới. Hệ số khuếch đại ghi WA chỉ đếm ghi trang, chưa tính siêu dữ liệu, đọc và xóa.'],
 ['Ba trang hết hiệu lực nên phải giữ 8 − 3 = 5 trang.',
 'Chép 5 trang sang khối dự phòng, xóa khối cũ rồi ghi 3 trang mới vào khối vừa xóa.',
 'Máy chủ yêu cầu 3 lần ghi nhưng flash ghi 5 + 3 = 8 lần. WA = 8/3 ≈ 2,667.'],
 ['Cả 8 trang đều hết hiệu lực. WA là bao nhiêu?',['8','1','0'],1,'Không phải chép trang cũ. Tám lần ghi mới ứng với tám lần ghi vật lý.'],
 [num('invalid','Trang hết hiệu lực',3,1,8)],
 ['invalid',7,'Nếu bảy trang đã hết hiệu lực, cần chép bao nhiêu trang trước khi xóa khối?'],
 ({invalid})=>{
  const live=8-invalid,wa=8/invalid,out=[]
  function snap(line,msg,copied,fresh=0){
   out.push(F(line,msg,['Chép '+copied,'Ghi mới '+fresh,'Vật lý '+(copied+fresh)],{live,wa,copied,fresh,erased:line>=2}))
  }
  snap(0,'Đỏ là '+invalid+' trang hết hiệu lực. Còn '+live+' trang xanh cần giữ.',0)
  for(let i=1;i<=live;i++)snap(1,'Chép trang '+i+' và chuyển ánh xạ sang khối dự phòng.',i)
  snap(2,'Đã bảo toàn '+live+' trang. Xóa toàn bộ khối nguồn.',live)
  for(let i=1;i<=invalid;i++)snap(3,'Ghi trang mới thứ '+i+'. Tổng số lần ghi vật lý là '+(live+i)+'.',live,i)
  snap(4,'WA = ( '+live+' + '+invalid+' ) / '+invalid+' ≈ '+fmt(wa)+'.',live,invalid)
  return out
 },(d,p,k,s)=>{
  ;['Nguồn','Dự phòng'].forEach((name,j)=>{
   const z=-1.58+2.04*j
   tag(d,-4.61,.72,z,name)
   d.box(.91,.2,z,9.26,.35,1.44,ink)
   for(let i=0;i<8;i++){
    const c=j?(i<s.copied?mint:blue):s.erased?(i<s.fresh?gold:blue):i<s.copied||i>=s.live?red:mint
    const x=-3.03+i*1.12
    d.box(x,.55,z,.95,.31,1,blue)
    if(c===blue)continue
    const step=j?i+1:s.erased?s.live+2+i:i<s.live?i+1:0
    const g=d.group(x,.85,z,{id:c===mint?'page'+i:'slot'+i,...jump(d,step)})
    d.box(0,0,0,.91,.45,1,c,g)
    tag(d,0,.2,0,c===red?'×':i+1,c,g)
   }
  })
  tag(d,0,2.62,-1.6,'Đã ghi '+(s.copied+s.fresh)+' trang',paper)
 })
function drive(d,x,z,label,values,colors,actions){
 d.box(x,.96,z,2.36,1.91,1.41,ink)
 d.box(x,1.93,z,2.28,.16,1.36,ice)
 tag(d,x,2.43,z,label)
 values.forEach((t,i)=>{
  const y=1.48-i*1.52/values.length
  const g=d.group(x,y,z+.67,actions[i])
  d.box(0,0,0,2.09,1.39/values.length,.34,colors[i],g)
  tag(d,0,0,.21,t,colors[i],g,.44)
 })
}
lab(394,'RAID 0 và RAID 1','striping mirroring fault tolerance disk arrays',
 'Hai ổ cùng cỡ. Chia dải và phản chiếu khác nhau thế nào nếu một ổ ngừng hoạt động?',
 'Chọn cách ghi khối lên hai ổ.|Tính số khối dữ liệu phân biệt.|Thử tháo một ổ và kiểm tra từng khối.',
 'capacity = 2C or C|stripe(i) → disk i mod 2|mirror(i) → both disks|remove(failed)|check_remaining_copies()',
 'Hai ổ cùng dung lượng C\nRAID 0 dùng 2C, RAID 1 dùng C',
 ['RAID 0 chia dữ liệu thành dải và phân bố xen kẽ giữa hai ổ. RAID 1 lưu bản sao trên cả hai ổ. Một ổ hỏng làm RAID 0 mất khả năng phục vụ đầy đủ dù một phần khối thô vẫn còn đọc được.',
 'Mỗi ổ chứa bốn khối. Bài giả sử đã ghi đầy, dữ liệu phản chiếu đồng bộ và mỗi dải rộng một khối trên mỗi ổ. RAID bảo vệ trước một số lỗi phần cứng. Việc xóa nhầm một tệp vẫn có thể tác động lên tất cả bản sao.'],
 ['Hai ổ có tổng cộng 2×4 = 8 khối vật lý. RAID 0 lưu 8 khối dữ liệu, RAID 1 lưu 4.',
 'RAID 0 đặt 0, 2, 4, 6 lên ổ 0 và 1, 3, 5, 7 lên ổ 1. RAID 1 đặt 0, 1, 2, 3 lên mỗi ổ.',
 'Khi ổ 0 hỏng, RAID 0 chỉ còn 4/8 khối thô, RAID 1 vẫn có 4/4 khối.'],
 ['Hai ổ 2 TB dùng RAID 1. Dung lượng hữu ích?',['4 TB','2 TB','1 TB'],1,'Cả hai ổ chứa cùng nội dung nên chỉ có 2 TB phân biệt.'],
 [num('failed','Ổ hỏng',0,0,1),pick('mode','Bố trí','RAID 0','RAID 1')],
 ['mode',1,'Chuyển sang phản chiếu. Còn thiếu khối nào sau khi một ổ hỏng?'],
 ({failed,mode})=>{
  const capacity=mode?4:8,layout=[0,1].map(j=>seq(4).map(i=>mode?i:2*i+j))
  const remaining=layout[1-failed],missing=seq(capacity).filter(i=>!remaining.includes(i))
  const out=[]
  function add(line,msg,n,down=false){
   out.push(F(line,msg,['Dung lượng '+capacity,'Ổ hoạt động '+(down?1:2)],{capacity,layout,n,down,remaining,missing}))
  }
  add(0,'RAID '+mode+' chứa '+capacity+' khối phân biệt trên hai ổ.',0)
  for(let i=0;i<4;i++)add(mode?2:1,'Hàng '+i+'. Ổ 0 lưu '+layout[0][i]+', ổ 1 lưu '+layout[1][i]+'.',i+1)
  add(3,'Mất ổ '+failed+'. Còn đọc được các khối thô '+remaining.join(', ')+'.',4,true)
  add(4,missing.length?'Thiếu '+missing.join(', ')+'. Không còn đủ dữ liệu.':'Vẫn còn đủ cả bốn khối trên ổ kia.',4,true)
  return out
 },(d,p,k,s,params)=>{
  d.view(-3,20,1.16,14)
  for(const j of [0,1]){
   const gone=s.down&&p.failed===j
   drive(d,j?3.62:-3.62,-1.48,'Ổ '+j+(gone?' · lỗi':''),s.layout[j].map((v,i)=>i<s.n?'K'+v:'·'),
    seq(4).map(i=>gone?red:i<s.n?(p.mode||!j?mint:gold):ice),seq(4).map(i=>jump(d,i+1)))
  }
  card(d,0,1.65,-1.13,2.5,'RAID '+p.mode,purple,cycle(d,params[1],p.mode))
  card(d,0,.43,.44,3.67,s.down?'Còn '+s.remaining.length+'/'+s.capacity:'Tháo ổ '+p.failed,s.down&&s.missing.length?red:mint,jump(d,5))
  d.hint('Kéo núm vàng để chọn ổ hỏng. Chạm RAID để chuyển cách ghi hoặc chạm từng khối.')
 })
const binary=v=>v.toString(2).padStart(4,'0')
lab(395,'RAID 5 và khôi phục khối','RAID5 XOR distributed parity rebuild',
 'Một khối dữ liệu biến mất. Khối chẵn lẻ và các khối còn lại có đủ để khôi phục không?',
 'XOR ba khối dữ liệu của một dải.|Loại một ổ và đọc ba ổ còn tốt.|XOR các khối còn lại để tái tạo.',
 'P = A XOR B XOR C|remove(disk)|for each survivor:|  result = result XOR block|write(result)',
 'P = A ⊕ B ⊕ C,  B = A ⊕ C ⊕ P\nN ổ dung lượng C₀ có dung lượng hữu ích (N − 1)C₀',
 ['RAID 5 đặt một khối chẵn lẻ trong mỗi dải và luân phiên vị trí khối đó giữa các dải. Ví dụ chỉ xét một dải gồm bốn khối, mỗi khối rút gọn còn bốn bit. P được lưu ở ổ 3 trong dải này.',
 'XOR theo từng bit cho 1 khi hai bit khác nhau. Vì x ⊕ x = 0 và x ⊕ 0 = x, XOR toàn bộ dải bằng 0. Biết vị trí của một ổ hỏng cho phép khôi phục khối thiếu từ các khối còn tốt. Hai khối thiếu trong cùng dải không thể xác định duy nhất bằng một khối chẵn lẻ.'],
 ['A = 1010, B = 0110, C = 0011. P = 1100 ⊕ 0011 = 1111.',
 'Ổ 1 hỏng, mất B. XOR A và C được 1001.',
 '1001 ⊕ 1111 = 0110. Ghi B trở lại ổ thay thế.'],
 ['Nếu chỉ mất khối P, cần đọc mấy khối để tạo lại P?',['1','2','3'],2,'Cần cả ba khối dữ liệu trong dải.'],
 [num('failed','Ổ hỏng',1,0,3),num('a','A',10,0,15)],
 ['failed',3,'Nếu mất ổ chứa P, phép tính khôi phục thay đổi ra sao?'],
 ({failed,a})=>{
  const row=[a,6,3,a^6^3],out=[]
  let value=0
  function add(line,msg,i){
   out.push(F(line,msg,['Mất ổ '+failed,'XOR '+binary(value)],{row,value,i}))
  }
  add(0,'P = '+binary(a)+' ⊕ 0110 ⊕ 0011 = '+binary(row[3])+'.',-1)
  add(1,'Đánh dấu ổ '+failed+' không đọc được. Đặt kết quả ban đầu bằng 0000.',-1)
  row.forEach((block,i)=>{
   if(i===failed)return
   const prev=value;value^=block
   add(3,'Đọc ổ '+i+'. '+binary(prev)+' ⊕ '+binary(block)+' = '+binary(value)+'.',i)
  })
  add(4,'Ghi lại '+binary(value)+' cho ổ '+failed+'. Cả dải lại đầy đủ.',failed)
  return out
 },(d,p,k,s)=>{
  d.view(-2,24,1.36,14)
  const lost=k>0&&k<5
  s.row.forEach((v,i)=>{
   const missing=lost&&i===p.failed
   const g={name:'Thử hỏng ổ '+i,click:()=>d.set('failed',i,true)}
   drive(d,(i-1.5)*2.8,-1.42,'Ổ '+i+' · '+'ABCP'[i],[missing?'?':binary(v)],[missing?red:s.i===i?gold:i===3?purple:ice],[g])
  })
  seq(4).forEach(i=>card(d,(i-1.5)*1.18,.61,.66,1.04,binary(s.value)[i],mint,jump(d,i+2)))
  tag(d,-3.5,.81,.76,'XOR')
  d.hint('Chạm một ổ hoặc kéo núm vàng để giả lập lỗi. Chạm các bit xanh để xem phép tính.')
 })
// Three allocation schemes share the same byte offsets and file payload.
const fragments=[6,1,4,3]
function locate(kind,{offset}){
 const map=kind===396?[2,3,4,5]:fragments
 const block=Math.floor(offset/1024),within=offset%1024,physical=map[block],out=[]
 let reads=0
 function add(line,msg,index=-1,io=0){
  reads+=io
  out.push(F(line,msg,['Khối '+block,'Dư '+within+' B','Đọc '+reads],{offset,block,within,map,index,reads,physical}))
 }
 add(0,offset+' = '+block+' × 1 024 + '+within+'. Cần khối logic '+block+'.')
 if(kind===396)add(1,'Khối đầu là 2. Cộng '+block+' được khối vật lý '+physical+'.',block)
 if(kind===397){
  add(1,'Con trỏ đầu tệp dẫn tới khối '+map[0]+'.',0)
  for(let i=0;i<block;i++)add(2,'Đọc khối '+map[i]+', theo liên kết tới '+map[i+1]+'.',i+1,1)
 }
 if(kind===398){
  add(1,'Đọc khối chỉ mục 7 chứa bảng '+map.join(', ')+'.',-1,1)
  add(2,'Mục '+block+' trong bảng trỏ đến khối dữ liệu '+physical+'.',block)
 }
 add(3,'Đọc khối '+physical+' rồi lấy byte ở độ lệch '+within+'. Tổng '+(reads+1)+' lần đọc khối.',block,1)
 return out
}
function mapping(kind){
 return (d,p,k,s)=>{
  d.hint('Chạm hoặc kéo khối logic sang vị trí muốn đọc. Kéo núm vàng để chọn byte.')
  const x=i=>(i-3.5)*1.35,chosen=s.map[s.index]
  for(let i=0;i<8;i++){
   const j=s.map.indexOf(i)
   const c=chosen===i?gold:j!==-1?mint:kind===398&&i===7?purple:ice
   card(d,x(i),.46,.53,1.2,kind===398&&i===7?'7 · I':i,c,j>=0?{name:'Đọc khối vật lý '+i,click:()=>d.set('offset',1024*j+s.within,true)}:jump(d,i===7&&kind===398?1:0))
  }
  tag(d,-4.98,2.88,-1.66,'Tệp')
  s.map.forEach((physical,i)=>{
   const tx=(i-1.5)*2.2
   const g={name:'Đọc khối logic '+i,click:()=>d.set('offset',1024*i+s.within,true),plane:'xy',
    drop:X=>d.set('offset',s.within+1024*Math.max(0,Math.min(3,Math.round(X/2.2+1.5))),true)}
   card(d,tx,2.66,-1.66,1.97,'L'+i,i===s.block?gold:ice,g)
   if(kind===397)tag(d,tx,1.94,-1.21,i<3?physical+' → '+s.map[i+1]:physical+' · hết',s.index===i?gold:ink,null,.41)
   if(kind===398)card(d,tx,1.63,-1.14,1.53,'→ '+physical,s.index===i?gold:purple,jump(d,2))
   const y=kind===398?1.39:2.41
   if(kind!==397||i===s.index)d.line([tx,y,-1.41],[x(physical),.71,.22],s.index===i?.084:.041,s.index===i?gold:blue)
   if(kind===397&&i>0){
    const a=x(s.map[i-1]),b=x(physical),h=1.42+(i%2)*.33,c=i<=s.index?gold:blue
    d.line([a,.71,.48],[(a+b)/2,h,-.26],.064,c)
    d.line([(a+b)/2,h,-.26],[b,.71,.48],.064,c)
    d.ball(b,.9,.36,.124,c)
   }
  })
  if(kind===398)tag(d,-4.75,1.91,-1.14,'Bảng I',purple)
  tag(d,4.96,2.85,-1.57,'+'+s.within,paper)
 }
}
const off=()=>[num('offset','Byte',2560,0,3968,128)]
const common='Tệp dài 4 096 byte gồm bốn phần dữ liệu, mỗi phần chiếm 1 024 byte hữu ích. Đánh số khối và byte từ 0. Giả sử đã có thông tin đầu tệp, chưa có khối dữ liệu hay chỉ mục nào trong bộ đệm. Bài đếm số lần đọc khối, không tính chi phí mở tệp.'
lab(396,'Cấp phát tệp liên tục','contiguous allocation extent external fragmentation',
 'Hệ điều hành chỉ biết khối đầu và chiều dài của một tệp liên tục. Làm thế nào để đọc ngay một byte ở giữa?',
 'Chia độ lệch cho kích thước khối.|Cộng số khối logic với khối đầu.|Đọc khối và lấy byte tại phần dư.',
 'i, r = divmod(offset, 1024)|p = first + i|assert i < length|return read(p)[r]',
 'i = ⌊x/B⌋, r = x mod B\np = đầu + i,   số lần đọc = 1',
 ['Cấp phát liên tục đặt các khối dữ liệu kế nhau nên số học đơn giản đủ để truy cập ngẫu nhiên. Khi tệp lớn lên mà vùng bên cạnh đã kín, có thể cần di chuyển tệp. Nhiều khoảng trống rời nhau không nhất thiết chứa được một tệp lớn.',common],
 ['Đọc byte 2 560. Chia cho 1 024 được thương 2, dư 512.',
 'Tệp bắt đầu ở khối vật lý 2. Khối logic 2 ứng với 2 + 2 = 4.',
 'Chỉ cần đọc khối 4 một lần, lấy byte có độ lệch 512 trong khối đó.'],
 ['Byte 1 024 ở khối vật lý nào nếu khối đầu là 2?',['2','3','4'],1,'1 024 chia 1 024 được thương 1, dư 0. Khối cần đọc là 2 + 1.'],
 off(),['offset',3968,'Đến gần cuối tệp có làm tăng số khối phải đọc không?'],
 p=>locate(396,p),mapping(396))
lab(397,'Cấp phát tệp liên kết','linked allocation linked list file sequential access',
 'Các khối nằm rải rác trên đĩa. Để đọc khối cuối, hệ thống phải đi qua bao nhiêu con trỏ?',
 'Xác định số khối cần đi qua.|Đọc lần lượt con trỏ khối kế.|Đọc khối đích và lấy phần dư.',
 'i, r = divmod(offset, 1024)|p = first|repeat i times: p = read(p).next|return read(p).data[r]',
 'p₀ = đầu,   pⱼ₊₁ = next(pⱼ)\ni = ⌊x/B⌋,   số lần đọc = i + 1',
 ['Mỗi khối lưu thêm con trỏ kế tiếp trong cùng đơn vị đọc. Giả sử phần dữ liệu hữu ích sau khi dành riêng chỗ cho con trỏ vẫn là 1 024 byte. Có thể nối thêm một khối trống bất kỳ nhưng muốn tới khối i phải lần theo i liên kết. Mô hình không dùng bảng FAT lưu sẵn trong RAM.',common],
 ['Độ lệch 2 560 ứng với khối logic 2 và phần dư 512.',
 'Bắt đầu ở khối 6. Đọc 6 thấy liên kết tới 1. Đọc 1 thấy liên kết tới 4.',
 'Đọc khối 4 để lấy byte có độ lệch 512. Tổng 2 lần theo con trỏ và 1 lần đọc đích, tức 3 lần.'],
 ['Đọc khối logic 3 khi chưa có bộ đệm cần mấy lần đọc?',['1','3','4'],2,'Đi qua ba liên kết rồi đọc chính khối đích.'],
 off(),['offset',3072,'Để lấy đúng byte đầu của khối logic 3, cần đi qua các khối vật lý nào?'],
 p=>locate(397,p),mapping(397))
lab(398,'Cấp phát tệp theo chỉ mục','indexed allocation index block random access',
 'Nếu gom địa chỉ khối dữ liệu vào một bảng, việc đọc ngẫu nhiên sẽ tốn bao nhiêu lượt truy cập đĩa?',
 'Tách số khối khỏi độ lệch byte.|Đọc bảng chỉ mục của tệp.|Tra địa chỉ rồi đọc khối đích.',
 'i, r = divmod(offset, 1024)|table = read(7)|p = table[i]|return read(p)[r]',
 'p = I[⌊x/B⌋],  r = x mod B\nSố lần đọc = 1 + 𝟙[bảng chưa ở bộ đệm]',
 ['Mỗi mục trong bảng I chứa địa chỉ một khối dữ liệu. Với con trỏ 4 byte và khối chỉ mục 1 024 byte, một bảng chứa tối đa 256 địa chỉ. Cách này dành riêng dung lượng cho bảng, đổi lại mỗi lần tra có thể nhảy trực tiếp tới khối mong muốn.',common],
 ['Đọc byte 2 560 nên chỉ số bảng là 2, phần dư 512.',
 'Đọc khối chỉ mục 7, thu được I = [6, 1, 4, 3]. Tra I[2] = 4.',
 'Đọc khối 4 và lấy byte 512. Tổng 2 lần đọc. Nếu bảng đã ở RAM, chỉ cần 1 lần.'],
 ['Bảng 1 024 byte dùng con trỏ 4 byte quản lý tối đa bao nhiêu khối?',['256','512','1 024'],0,'Mỗi địa chỉ chiếm 4 byte nên có 1 024/4 = 256 mục.'],
 off(),['offset',0,'Với byte đầu tiên, cấp phát theo chỉ mục có đọc ít khối hơn liên kết không?'],
 p=>locate(398,p),mapping(398))
lab(399,'Bitmap và tìm khối trống','free space management bit vector first fit filesystem',
 'Đĩa có đủ tổng số khối trống. Liệu có đủ một dải liên tục để cấp phát?',
 'Đọc bit từ trái qua phải.|Đếm số bit 1 liên tiếp.|Cấp phát dải đầu tiên đủ dài.',
 'run = 0|for i in blocks:|  run = bit[i] ? run + 1 : 0|  if run == n: allocate(i−n+1, n)|return no_space',
 'rᵢ = bitᵢ × (rᵢ₋₁ + 1),  r₋₁ = 0\nKhi rᵢ = n, đầu dải = i − n + 1',
 ['Bitmap dùng một bit cho mỗi khối. Trong bài này, 1 là trống, 0 là đã cấp. Với M khối, bảng cần ⌈M/8⌉ byte. Một số hệ thống dùng quy ước ngược lại.',
 'First fit quét từ khối nhỏ nhất, gặp 0 thì xóa bộ đếm. Khi đủ n khối liên tiếp, hệ thống đánh dấu cả dải bận. Nếu phải quét hết, công việc tỉ lệ với số khối trên đĩa. Tổng dung lượng còn trống riêng lẻ không quyết định khả năng cấp phát liên tục.'],
 ['Bitmap 011011101100 có 7 bit trống và cần tìm dải 3 khối.',
 'Khối 1 và 2 trống, nhưng khối 3 bận nên bộ đếm về 0. Từ khối 4 tới 6 có ba bit 1.',
 'Đầu dải là 6 − 3 + 1 = 4. Sau khi cấp các khối 4, 5, 6, còn 7 − 3 = 4 khối trống.'],
 ['Bitmap có 12 khối. Cần ít nhất mấy byte để lưu?',['1','2','12'],1,'12 bit chiếm ⌈12/8⌉ = 2 byte.'],
 [num('n','Cần (khối)',3,1,5),pick('map','Bitmap','Rải rác','Gom cụm')],
 ['n',4,'Tại sao còn bảy khối trống mà không tìm được bốn khối liên tiếp?'],
 ({n,map})=>{
  const bits=[...(map?'001111101100':'011011101100')].map(Number),out=[]
  let run=0,first=-1
  function add(line,msg,i){
   const free=bits.reduce((a,b)=>a+b)
   out.push(F(line,msg,['Trống '+free,'Dải '+run],{i,run,bits:[...bits],first,free}))
  }
  add(0,'Tìm '+n+' khối liên tiếp. Bit 1 là trống, bit 0 là bận.',-1)
  for(let i=0;i<bits.length;i++){
   run=bits[i]?run+1:0
   add(2,'Khối '+i+(bits[i]?' trống, dải hiện có '+run+' khối.':' bận. Đặt bộ đếm về 0.'),i)
   if(run===n){
    first=i-n+1
    bits.fill(0,first,i+1)
    add(3,'Đặt '+n+' bit về 0 kể từ khối '+first+'.',i)
    return out
   }
  }
  add(4,'Hết bảng mà không có dải đủ dài. Không cấp phát.',-1)
  return out
 },(d,p,k,s)=>{
  const hit=p.map?'001111101100':'011011101100'
  const first=hit.indexOf('1'.repeat(p.n))
  for(let i=0;i<12;i++){
   const x=(i-5.5)*.91,allocated=s.first>=0&&i>=s.first&&i<=s.i,inRun=s.i>=i&&i>s.i-s.run
   const h=allocated?1.9:inRun?1.5:s.bits[i]? .8 : .39,c=allocated?purple:inRun?gold:s.bits[i]?mint:blue
   const g=d.group(x,0,-.52,jump(d,Math.min(i+1,first<0?12:first+p.n+1)))
   d.box(0,h/2,0,.79,h,1.75,c,g)
   tag(d,0,h+.31,0,s.bits[i],i===s.i?gold:ink,g)
   tag(d,0,.31,1.1,i,ink,g,.4)
  }
  tag(d,0,2.96,-1.43,s.first>=0?'Bắt đầu ở '+s.first:'1 trống · 0 bận',paper)
 })
lab(400,'inode và con trỏ gián tiếp','inode direct pointer single double indirect Unix block mapping',
 'Tệp lớn dần. Khi nào hệ thống phải đọc thêm một cấp chỉ mục để tìm đúng khối dữ liệu?',
 'Tính số địa chỉ vừa một khối.|Trừ miền trực tiếp và gián tiếp đơn.|Tra chỉ mục còn lại để lấy dữ liệu.',
 'K = 4096 / 4|if i < 12: direct[i]|elif i < 12 + K: single[i−12]|else: a,b = divmod(i−12−K, K)|read data block',
 'K = B/P = 1 024 con trỏ\nj = i − 12 − K,   a = ⌊j/K⌋,   b = j mod K\nSố lượt đọc khi đã có inode = 1 + số cấp chỉ mục',
 ['inode lưu siêu dữ liệu và liên kết tới các khối của tệp. Mô hình Unix cổ điển ở đây có 12 con trỏ trực tiếp, một con trỏ gián tiếp đơn và một con trỏ gián tiếp kép. Mỗi khối rộng 4 KiB, con trỏ rộng 4 byte.',
 'Đánh số từ 0. Các khối 0 đến 11 được trỏ thẳng, 12 đến 1 035 dùng một bảng. Từ 1 036, phải tra hai bảng trong phạm vi bài. Giả sử tệp đủ dài, inode nằm trong RAM và các bảng chưa được nạp. Một số hệ thống hiện đại quản lý theo dải khối.'],
 ['Khối logic 2 061 nằm ngoài 12 + 1 024 = 1 036 khối đầu.',
 'Trừ miền đã quản lý được j = 2 061 − 1 036 = 1 025. Chia 1 025 cho 1 024 cho a = 1, b = 1.',
 'Đọc bảng ngoài lấy mục 1, đọc bảng trong lấy mục 1 rồi đọc dữ liệu. Tổng 3 lượt đọc khối.'],
 ['Khối 1 035 cần đọc mấy bảng chỉ mục?',['0','1','2'],1,'Mục 1 035 − 12 = 1 023 là mục cuối cùng của bảng gián tiếp đơn.'],
 [num('i','Khối logic',2061,0,3072)],
 ['i',1035,'Lùi về khối 1 035 rồi tăng một đơn vị. Số lần đọc thay đổi thế nào?'],
 ({i})=>{
  const depth=i<12?0:i<1036?1:2,j=i-1036
  const path=depth===2?[Math.floor(j/1024),j%1024]:[depth?i-12:i]
  const out=[]
  function add(line,msg,reads){out.push(F(line,msg,['Khối '+i,'Cấp '+depth,'Đọc '+reads],{i,depth,path,reads}))}
  add(0,'Một bảng chứa 4 096 / 4 = 1 024 địa chỉ.',0)
  if(!depth)add(1,'Khối '+i+' nằm trong 12 con trỏ trực tiếp của inode.',0)
  if(depth===1)add(2,'Đọc bảng đơn, lấy mục '+i+' − 12 = '+path[0]+'.',1)
  if(depth===2){
   add(3,'Còn '+j+' khối tính từ đầu miền kép. Đọc bảng ngoài, chọn mục '+path[0]+'.',1)
   add(3,j+' mod 1 024 = '+path[1]+'. Đọc bảng trong, lấy mục này.',2)
  }
  add(4,'Đọc dữ liệu. Tổng '+depth+' + 1 = '+(1+depth)+' lượt đọc.',depth+1)
  return out
 },(d,p,k,s)=>{
  d.hint('Chạm các nút mốc để tới ranh giới giữa ba cách tra cứu. Kéo núm vàng đổi khối.')
  ;[11,12,1035,1036].forEach((n,i)=>{
   const g=d.group((i-1.5)*2.32,2.91,-1.74,{name:'Xem khối '+n,click:()=>d.set('i',n,true)})
   d.box(0,0,0,2,.58,.81,n===s.i?gold:purple,g)
   tag(d,0,.08,.47,n,n===s.i?gold:purple,g)
  })
  const names=['inode',...(s.depth?s.path.map(v=>'Mục '+v):[]),'K'+s.i]
  names.forEach((name,i)=>{
   const x=-4.14+8.28*i/(names.length-1)
   if(i)d.line([x-8.28/(names.length-1),.84,0],[x,.84,0],.071,i<=s.reads?mint:ink)
   const g=card(d,x,.86,0,2.32,name,i===s.reads?gold:i<s.reads?mint:ice,jump(d,!s.depth&&i?2:i))
   for(let j=0;j<3;j++)d.box(0,-.37-j*.13,0,2.31,.1,.98,blue,g)
  })
 })
lab(401,'Tra cứu đường dẫn','directory lookup pathname dentry inode cache root Unix VFS',
 'Tại sao mở một tệp nhỏ trong nhiều thư mục lồng nhau vẫn có thể cần nhiều lần đọc đĩa?',
 'Bắt đầu từ inode gốc trong RAM.|Tra tên ở từng thư mục rồi nạp inode.|Đếm thêm một lần đọc dữ liệu tệp.',
 'inode = root|for name in path:|  id = directory_lookup(inode, name)|  inode = load_inode(id)|read first data block',
 'k tên sau dấu / gốc, h tên đầu đã tra và giữ inode\nSố lượt đọc = 2(k − h) + 1',
 ['Đường dẫn tuyệt đối bắt đầu từ thư mục gốc. Mục thư mục liên kết tên cục bộ với số inode. Hệ thống cần nạp inode tương ứng mới biết nơi lưu khối của thư mục con hoặc tệp.',
 'Giả sử inode gốc đã trong RAM, mỗi thư mục vừa một khối, mỗi inode cần một lần đọc riêng khi chưa lưu. Chế độ có bộ đệm giữ sẵn cả ánh xạ tên và inode của thành phần đầu. Tệp tồn tại, có quyền đọc, không có liên kết tượng trưng và khối dữ liệu đầu chưa ở RAM.'],
 ['Đường dẫn /d1/d2/a có 3 tên. Bắt đầu tại gốc, đọc thư mục gốc và inode d1 hết 2 lượt.',
 'Đọc nội dung d1 và inode d2, rồi nội dung d2 và inode a. Tổng 2 + 2 + 2 = 6 lượt.',
 'Đọc thêm khối đầu tệp a, tổng 7 lượt. Nếu d1 đã lưu đủ thông tin, chỉ cần 2×(3 − 1) + 1 = 5 lượt.'],
 ['Hai tên chưa lưu, cần đọc cả khối dữ liệu đầu. Tổng bao nhiêu lượt?',['3','4','5'],2,'Mỗi tên tốn hai lượt, khối đầu thêm một lượt.'],
 [num('depth','Thư mục con',2,0,4),pick('warm','Bộ đệm','Trống','Giữ tên đầu')],
 ['warm',1,'Nếu giữ sẵn ánh xạ và inode của d1, bỏ được hai lượt đọc nào?'],
 ({depth,warm})=>{
  const names=[...seq(depth).map(i=>'d'+(i+1)),'a'],path='/'+names.join('/'),out=[]
  let reads=0
  function add(line,msg,i){
   out.push(F(line,msg,['Tên '+names.length,'Đọc '+reads],{names,path,i,reads}))
  }
  add(0,'Tìm '+path+' từ inode gốc đã nạp.',-1)
  names.forEach((name,i)=>{
   if(!i&&warm){add(1,'Đã giữ tên '+name+' cùng inode trong bộ đệm. Không đọc đĩa.',i);return}
   reads++
   add(2,'Đọc thư mục '+(i?names[i-1]:'/')+' để tra tên '+name+', tìm thấy inode '+(11+i)+'.',i)
   reads++
   add(3,'Nạp inode '+(11+i)+' của '+name+'. Đã đọc '+reads+' lần.',i)
  })
  reads++
  add(4,'Đọc khối dữ liệu đầu tệp a. Tổng '+reads+' lần.',names.length)
  return out
 },(d,p,k,s)=>{
  tag(d,0,3.02,-1.31,s.path,paper,null,.54)
  const nodes=['/',...s.names,'Dữ liệu']
  nodes.forEach((name,j)=>{
   const i=j-1,x=-4.6+j*9.2/(nodes.length-1),c=s.i===i?gold:s.i>i?mint:ice
   const action=jump(d,j===0?0:j===1&&p.warm?1:Math.min(2*j-p.warm,2*s.names.length+1-p.warm))
   const g=d.group(x,.77,-.44,action)
   if(j)d.line([x-9.2/(nodes.length-1),.76,-.44],[x,.76,-.44],.083,i<=s.i?mint:ink)
   if(i<s.names.length-1){
    d.box(0,0,0,1.26,1.07,.63,c,g)
    d.box(-.29,.57,0,.66,.35,.52,c,g)
   }else d.cyl(0,0,0,.58,1.22,c,g)
   tag(d,0,.06,.46,name,c,g,.4)
   if(j&&j<nodes.length-1)tag(d,0,1.35,0,11+i,ink,g,.42)
  })
 })
lab(402,'Nhật ký và khôi phục','file system write ahead logging journaling crash recovery redo transaction commit checkpoint',
 'Mất điện sau khi chỉ cập nhật một trong hai khối. Khởi động lại sẽ thấy trạng thái cũ hay trạng thái mới?',
 'Ghi hai giá trị mới vào nhật ký.|Đánh dấu cam kết bền vững trước khi chép về đích.|Sau sự cố, chỉ làm lại giao dịch đã cam kết.',
 'log(A=7), log(B=9)|flush log and COMMIT|install A, install B|crash → inspect journal|if committed: redo A, B|checkpoint and clear',
 'Với từng khối X, X_sau = X_mới nếu đã COMMIT, ngược lại giữ X_cũ\nredo(redo(X)) = redo(X)',
 ['Nhật ký ghi trước lưu mô tả thay đổi trước khi cài vào vị trí chính. Bài dùng nhật ký chỉ làm lại, chép nguyên giá trị thay vì tăng thêm. Cả hai bản ghi phải bền vững trước dấu cam kết và không ghi về khối đích trước cam kết.',
 'Giả sử từng lần ghi khối là nguyên tử và các lệnh buộc ghi xuống đĩa đã hoàn tất theo thứ tự. Sau sự cố, bỏ giao dịch chưa cam kết. Với giao dịch đã cam kết, ghi lại cả hai giá trị kể cả khi một khối đã đúng. Chỉ giải phóng nhật ký sau khi các khối đích đã bền vững.'],
 ['Ban đầu A = 2 và B = 4. Ghi lần lượt A = 7, B = 9 vào nhật ký rồi ghi COMMIT, tổng 3 lần ghi.',
 'Lần ghi thứ 4 cập nhật A rồi mất điện. Tại đích đang có (7, 4), tổng 11.',
 'Do có COMMIT, làm lại cả hai phép gán, thu được (7, 9), tổng 16. Gán lại A = 7 không làm giá trị tăng lần nữa.'],
 ['Mất điện sau hai bản ghi, trước COMMIT. Đích sau khôi phục?',['(2, 4)','(7, 4)','(7, 9)'],0,'Chưa có dấu cam kết. Hai bản ghi bị bỏ và các khối đích vẫn giữ nguyên.'],
 [num('crash','Mất điện sau lượt',4,0,5)],
 ['crash',2,'Nếu điện mất ngay trước COMMIT, hai khối đích còn giá trị nào?'],
 ({crash})=>{
  const out=[],committed=crash>=3
  let a=2,b=4,n=0
  function add(line,msg,stage='write'){
   out.push(F(line,msg,['A '+a,'B '+b,'Tổng '+(a+b)],{a,b,n,stage,committed:n>=3}))
  }
  add(0,'Trước giao dịch, A = 2 và B = 4. Nhật ký trống.')
  ;['Ghi A = 7 vào nhật ký.','Ghi B = 9 vào nhật ký.','Lưu bền vững dấu COMMIT.','Ghi A = 7 về đích.','Ghi B = 9 về đích.'].slice(0,crash).forEach((msg,i)=>{
   n++;if(n===4)a=7;if(n===5)b=9
   add([0,0,1,2,2][i],'Lượt '+n+'. '+msg)
  })
  add(3,'Mất điện. Khi khởi động lại, '+(committed?'đọc được dấu COMMIT.':'không thấy COMMIT nên bỏ giao dịch.'),'crash')
  if(committed){
   a=7;add(4,'Làm lại A = 7 kể cả khi A đã đúng.','A')
   b=9;add(4,'Làm lại B = 9. Dữ liệu đích đã nhất quán.','B')
  }
  add(5,'Dọn nhật ký. Trạng thái cuối ('+a+', '+b+'), tổng '+(a+b)+'.','done')
  return out
 },(d,p,k,s)=>{
  tag(d,-4.42,.95,-1.7,'Nhật ký')
  tag(d,-4.42,.95,.49,'Đích')
  ;['A ← 7','B ← 9','COMMIT'].forEach((v,i)=>{
   const on=s.n>i&&s.stage!=='done'
   card(d,-1.89+i*2.72,.88,-1.67,2.42,on?v:'·',on?i===2?gold:purple:ice,jump(d,Math.min(i+1,p.crash+1)))
  })
  ;[s.a,s.b].forEach((v,i)=>{
   const name='AB'[i],x=-1.89+i*2.72
   const c=s.stage===name?gold:v>4?mint:ice
   card(d,x,.71,.49,2.42,name+' = '+v,c,jump(d,p.crash+1))
   d.line([x,.72,-1.29],[x,.72,.14],.087,s.stage===name?gold:ink)
  })
  card(d,3.55,.71,.49,2.42,s.stage==='done'?'Xong':s.stage==='write'?'Ghi':s.stage==='crash'?'Sự cố':'Làm lại',s.stage==='crash'?red:paper,jump(d,p.crash+1))
 })
})()
