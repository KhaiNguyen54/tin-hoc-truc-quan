// End-to-end measurements use decimal link rates, milliseconds and bytes.
;(()=>{
const ink='#143644',ice='#b9deec',mint='#63deb5',gold='#ffc453',red='#ff8165',blue='#438ece',paper='#fff3d7',lilac='#c1a5ea'
const seq=n=>Array.from({length:n},(_,i)=>i),fmt=x=>String(+x.toFixed(3)).replace('.',',')
const num=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const pick=(name,label,...options)=>({name,label,value:0,options})
const frame=(line,msg,stats,state)=>({line,msg,stats,state})
function lab(id,title,alias,intro,steps,code,formula,theory,worked,quiz,params,sim,model){
 const detail=[...theory,...worked.map((s,i)=>'Bước '+(i+1)+'. '+s)].join('\n')
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),formula,detail,quiz,params,sim}
 models[id]=(d,p,k,f)=>model(d,{...p,fields:params},k,f)
}
function tag(d,x,y,z,s,bg=ink,g,h=.48){d.tag(x,y,z,s,h,bg===ink?paper:ink,bg,g)}
function base(d,hint,e=30,y=1.1){d.view(-4,e,y,14);d.base();d.hint(hint)}
function adjust(d,p,key,z=2.12){
 const {min=0,max,step=1,label,options}=p.fields.find(t=>t.name===key)
 const hi=max??options.length-1,x=-4.45+8.9*(p[key]-min)/(hi-min)
 d.box(0,.13,z,9.93,.24,.61,ink);d.box(0,.27,z,9,.05,.12,ice)
 const g=d.group(x,.48,z,{name:'Kéo ngang để đổi '+label,id:'dial',plane:'xy',
  click:()=>d.set(key,p[key]+step>hi?min:p[key]+step,true),
  drop:X=>d.set(key,min+(X+4.45)*(hi-min)/8.9,true)})
 d.cyl(0,0,0,.38,.33,gold,g);d.box(0,.18,0,.085,.05,.51,ink,g)
 tag(d,0,.11,z+.73,label+' · '+(options?options[p[key]]:p[key]),paper)
}
function tower(d,x,z,s,c=ice,action){
 const g=d.group(x,0,z,action)
 d.box(0,.95,0,1.5,1.9,1.3,c,g)
 for(let j=0;j<3;j++){
  d.box(0,.39+j*.57,.65,1.29,.43,.1,ink,g)
  d.ball(-.43,.39+j*.57,.73,.075,j===1?gold:mint,g)
  d.box(.22,.39+j*.57,.73,.58,.08,.06,ice,g)
 }
 tag(d,0,2.27,0,s,ink,g)
}
function tile(d,x,y,z,w,color,text,action){
 const g=d.group(x,y,z,action)
 d.box(0,0,0,w,.42,.86,color,g)
 d.box(0,-.19,0,w+.03,.11,.91,ink,g)
 if(text!==null)tag(d,0,.21,.16,text,color,g,.45)
 return g
}
const move=(d,i)=>({name:'Xem bước '+i,click:()=>d.jump(i)})
function meter(d,text,v,limit,y,z,c,step){
 const g=d.group(0,y,z,move(d,step))
 d.box(0,0,0,10.55,.41,.55,ink,g)
 const w=Math.max(.02,10.42*v/limit)
 d.box((w-10.42)/2,0,.29,w,.30,.13,c,g)
 tag(d,0,.08,.42,text,c,g)
}
const rate=num('rate','Mb/s',8,2,20,2)
lab(336,'Độ trễ trên một liên kết','latency propagation transmission delay tốc độ',
 'Một gói tin cần bao lâu để ra khỏi máy gửi và đến máy nhận? Hai khoảng thời gian này phụ thuộc vào hai yếu tố khác nhau.',
 'Đổi số byte sang bit rồi chia cho tốc độ phát.|Chia chiều dài cáp cho vận tốc tín hiệu.|Cộng hai thời gian để biết lúc bit cuối tới đích.',
 'L = 8 × số_byte|phát = L / R|lan = d / v|tổng = phát + lan',
 't = 8B/R + d/v   (giây, R tính bằng bit/s)',
 ['Phát là thời gian đẩy tất cả các bit vào cáp. Lan truyền là thời gian một bit đi dọc cáp. Sau khi bit cuối được phát, nó vẫn cần đi hết đường.',
 'Dùng vận tốc 200 000 km/s trong sợi quang, 1 Mb/s = 1 000 bit/ms. Bỏ qua xử lý, xếp hàng và các bit bổ sung. Vị trí phong bì đánh dấu bit cuối.'],
 ['Gói 1 000 byte chứa 8 000 bit. Liên kết 8 Mb/s phát 8 000 bit trong 1 ms.',
 'Cáp 400 km mất 400/200 = 2 ms để tín hiệu đi hết.',
 'Bit cuối tới sau 1 + 2 = 3 ms. Nếu tăng tốc độ phát lên 16 Mb/s thì còn 0,5 + 2 = 2,5 ms.'],
 ['Tăng gấp đôi chiều dài cáp làm phần nào tăng gấp đôi?',['Thời gian phát','Thời gian lan','Cả hai'],1,'Mỗi bit đi xa gấp đôi với cùng vận tốc. Số bit cần đưa vào cáp vẫn giữ nguyên.'],
 [rate,num('km','Cáp (km)',400,100,900,100)],({rate,km})=>{
 const tx=8/rate,prop=km/200,total=tx+prop
 return ['Gói 1 000 byte chứa 8 000 bit. Kéo đầu cáp vàng để thử khoảng cách khác.',
 'Bit cuối vừa rời máy gửi sau 8 000 / '+(rate*1000)+' = '+fmt(tx)+' ms.',
 'Bit cuối đi qua '+km+' km cáp trong '+fmt(prop)+' ms.',
 'Đến máy nhận sau '+fmt(tx)+' + '+fmt(prop)+' = '+fmt(total)+' ms.'].map((s,i)=>
 frame(i,s,['Phát '+fmt(tx)+' ms','Lan '+fmt(prop)+' ms','Tổng '+fmt(total)+' ms'],{tx,prop,total}))
},(d,p,k,{state:s})=>{
 base(d,'Kéo máy nhận để đổi chiều dài cáp. Chạm máy gửi để đổi tốc độ.')
 const x=-1.8+p.km/150
 tower(d,-4.7,-.65,'Gửi',blue,{name:'Tăng tốc độ phát',click:()=>d.set('rate',p.rate%20+2,true)})
 tower(d,x,-.65,'Nhận',gold,{name:'Đổi chiều dài cáp',id:'end',plane:'xy',click:()=>d.set('km',p.km%900+100,true),drop:X=>d.set('km',(X+1.8)*150,true)})
 d.line([-4.7,.61,-.69],[x,.61,-.69],.15,ink)
 seq(9).forEach(i=>d.ball(-4.7+(x+4.7)*(i+1)/10,.63,-.61,.11,k>=2?mint:ice))
 tile(d,[-4.7,-3.44,(x-4.7)/2,x][k],1.32,.29,1.38,mint,'Bit cuối',k===3?{id:'bit',name:'Đổi chiều dài cáp',plane:'xy',drop:X=>d.set('km',(X+1.8)*150,true),click:()=>d.jump(0)}:{id:'bit',...move(d,k+1)})
 tag(d,(x-4.7)/2,.22,.42,p.km+' km')
 const a=10*s.tx/s.total
 for(const [i,w,v] of [[0,a,s.tx],[1,10-a,s.prop]]){
  d.box(i?a/2:(a-10)/2,.23,1.67,w,.38,.75,i?mint:gold)
  tag(d,i?2.7:-2.7,.16,2.53,(i?'Lan ':'Phát ')+fmt(v)+' ms',i?mint:gold,moveGroup(d,i+1))
 }
})
function moveGroup(d,i){return d.group(0,0,0,move(d,i))}
lab(337,'Lưu rồi chuyển tiếp','store and forward pipeline chuyển mạch gói',
 'Ba gói đi qua ba liên kết. Vì sao đường truyền có thể chở cả ba nhanh hơn cách gửi lần lượt từ đầu đến cuối?',
 'Mỗi liên kết phát một gói trong một lượt.|Router nhận đủ gói trước khi gửi tiếp.|Tận dụng các liên kết khác nhau cùng lúc.',
 'mỗi lượt dài L/R|gói j bắt đầu ở lượt j|đến chặng h vào lượt j+h−1|tổng lượt = N+H−1',
 'T = (N + H − 1) × L/R',
 ['Router là thiết bị nối các mạng. Ở chế độ lưu rồi chuyển tiếp, router phải nhận đủ một gói trước khi phát gói đó trên liên kết kế tiếp. Các liên kết độc lập có thể làm việc song song.',
 'N gói cùng chiều dài L bit qua H liên kết cùng tốc độ R. Giả sử đường rỗi ban đầu, không tính lan truyền và xử lý. Nếu tốc độ khác nhau thì nhịp ra do liên kết chậm nhất quyết định.'],
 ['Ba gói 1 000 byte đi qua ba liên kết 8 Mb/s. Mỗi chặng phát một gói mất 1 ms.',
 'Gói 1 đi qua ba lượt. Ở lượt 3, gói 2 đã ở chặng 2 và gói 3 đang ở chặng 1.',
 'Hai gói sau hoàn thành ở lượt 4 và 5. Tổng thời gian là (3 + 3 − 1) × 1 = 5 ms.'],
 ['Bốn gói qua ba liên kết cần mấy lượt?',['4','6','12'],1,'Gói đầu mất 3 lượt. Mỗi gói còn lại thêm một lượt.'],
 [num('n','Số gói',3,1,6),rate],({n,rate})=>seq(n+3).map(i=>{
 const end=i*8/rate,done=Math.max(0,i-2)
 return frame(i===0?0:i===n+2?3:i===1?1:2,i?'Lượt '+i+'. '+[0,1,2].filter(h=>i-h>0&&i-h<=n).map(h=>'Chặng '+(h+1)+' phát gói '+(i-h)).join(', ')+'.':'Mỗi lượt dài 8 000 / '+(rate*1000)+' = '+fmt(8/rate)+' ms. Theo dõi cùng một màu đi qua ba chặng.',
 ['Lượt '+i,'Đến đích '+done+'/'+n,fmt(end)+' ms'],{done,end})
}),(d,p,k)=>{
 base(d,'Chạm ô để đến lượt phát tương ứng. Kéo nút vàng để thêm gói.',38,.85)
 for(let h=0;h<3;h++){
  const z=-2+h*1.36
  tag(d,-4.48,.52,z,'Chặng '+(h+1))
  d.box(1,.11,z,8.35,.2,.96,ink)
  for(let j=1;j<=p.n;j++)tile(d,-3.54+(j+h)*1.01,.5,z,.92,k===j+h?gold:k>j+h?[ice,mint,lilac][j%3]:blue,j,move(d,j+h))
 }
 adjust(d,p,'n')
})
lab(338,'Nút thắt và dữ liệu đang bay','throughput bottleneck bandwidth delay product BDP RTT',
 'Trên đường có một đoạn chậm, cần gửi bao nhiêu byte trước khi chờ phản hồi để tận dụng hết đường truyền?',
 'Chọn tốc độ thấp nhất trong ba chặng.|Đổi thời gian khứ hồi RTT ra giây.|Nhân tốc độ với RTT rồi đổi bit thành byte.',
 'R = min(R₁, R₂, R₃)|bit = R × RTT|byte = bit / 8|đổi ra kB',
 'BDP (kB) = min(Rᵢ) (Mb/s) × RTT (ms) / 8',
 ['RTT là thời gian từ lúc gửi đến khi nhận phản hồi. Tích băng thông và độ trễ (BDP) ước lượng lượng dữ liệu cần duy trì trên đường khi chờ xác nhận.',
 'Mô hình dùng một luồng dài, tốc độ cố định, không mất gói, bỏ qua tiêu đề. Với cửa sổ W byte, thông lượng không vượt min(R, 8W/RTT) khi dùng bit/s và giây. 1 kB bằng 1 000 byte.'],
 ['Ba liên kết lần lượt 100, 40 và 80 Mb/s. Nút thắt cho R = 40 Mb/s.',
 'RTT 50 ms bằng 0,05 s. Có 40 × 0,05 = 2 Mbit đang bay khi dùng hết đường.',
 '2 000 000/8 = 250 000 byte = 250 kB. Nếu chỉ có 125 kB thì trần là 20 Mb/s.'],
 ['Giữ nguyên R, RTT tăng gấp đôi. BDP thay đổi thế nào?',['Gấp đôi','Giữ nguyên','Giảm nửa'],0,'Mỗi lượt chờ dài gấp đôi nên cần chứa gấp đôi số bit.'],
 [num('cap','Chặng 2 (Mb/s)',40,20,120,20),num('rtt','RTT (ms)',50,10,100,10)],({cap,rtt})=>{
 const r=Math.min(80,cap),kb=r*rtt/8
 return ['Chọn tốc độ nhỏ nhất trong 100, '+cap+' và 80 Mb/s.','Trong '+rtt+' ms, truyền được '+r*rtt+' kbit.','Chia 8 được '+kb+' kB đang chờ xác nhận.','Cửa sổ lý tưởng cần ít nhất '+kb+' kB để đạt '+r+' Mb/s.'].map((s,i)=>frame(i,s,['Nút thắt '+r+' Mb/s','BDP '+kb+' kB'],{r,kb}))
},(d,p,k,{state:s})=>{
 base(d,'Kéo cột giữa lên xuống để đổi tốc độ. Kéo nút vàng để đổi RTT.')
 ;[100,p.cap,80].forEach((v,i)=>{
  const x=(i-1)*3.48,h=v/40
  const g=d.group(x,h,-.82,i===1?{id:'link',name:'Kéo để đổi Mb/s',plane:'xy',click:()=>d.set('cap',v%120+20,true),drop:(_,y)=>d.set('cap',y*40,true)}:move(d,0))
  d.box(0,-h/2,0,2.8,h,1.2,v===s.r?gold:blue,g)
  tag(d,0,.36,0,v+' Mb/s',v===s.r?gold:ink,g)
 })
 tag(d,0,.52,.72,k<1?'Giới hạn '+s.r+' Mb/s':s.r*p.rtt+' kbit = '+s.kb+' kB',mint)
 adjust(d,p,'rtt')
})
lab(339,'Hàng đợi và mất gói','FIFO drop tail packet buffer queue xếp hàng',
 'Một router chỉ có vài chỗ trống. Khi gói đến dồn dập, gói nào bị bỏ và gói nào phải chờ?',
 'Mỗi nhịp nhận một đợt gói.|Xếp theo thứ tự đến, bỏ phần vượt sức chứa.|Cuối nhịp phát gói ở đầu hàng.',
 'đến = [2, 3, 1, 0, 2, 0]|nhận = min(đến, chỗ_trống)|bỏ += đến − nhận|phát lần lượt từ đầu',
 'Dₜ = max(0, Qₜ + Aₜ − K), Qₜ₊₁ = max(0, Qₜ + Aₜ − Dₜ − μ)',
 ['FIFO ưu tiên gói tới sớm nhất. Drop Tail loại gói mới khi chỗ đợi đã đầy. K là số chỗ trước lượt phục vụ, μ là số gói có thể phát mỗi nhịp.',
 'Mỗi nhịp nhận trước, phát sau. D là số gói bị bỏ ở nhịp đó. Kiểm tra bằng cách cộng số đã phát, còn chờ và bị bỏ. Tổng phải bằng số đã đến.'],
 ['K = 3, mỗi nhịp phát 1 gói. Nhịp đầu nhận 2, phát 1, còn 1.',
 'Nhịp hai có thêm 3. Chỉ còn 2 chỗ nên loại 1 gói, phát 1 rồi còn 2.',
 'Sau hai nhịp, 5 gói đến bằng 2 đã phát + 2 chờ + 1 bỏ.'],
 ['Đang chờ 2, sức chứa 4. Ba gói mới đến cùng lúc thì bỏ mấy gói?',['0','1','2'],1,'Còn hai chỗ. Gói thứ ba bị bỏ trước lượt phục vụ.'],
 [num('size','Số chỗ',3,1,6),num('mu','Gói mỗi nhịp',1,1,3)],({size,mu})=>{
 let queue=[],tx=[],lost=[],total=0,out=[]
 function add(line,msg,i){
  out.push(frame(line,msg,['Đã phát '+tx.length,'Chờ '+queue.length,'Bỏ '+lost.length],{i,queue:[...queue],tx:[...tx],lost:[...lost],total}))
 }
 add(0,'Ban đầu hàng trống. Số trên mỗi thẻ là thứ tự gói đến.',0)
 ;[2,3,1,0,2,0].forEach((n,i)=>{
  const next=seq(n).map(()=>++total),ok=next.splice(0,size-queue.length)
  queue.push(...ok);lost.push(...next)
  add(next.length?2:1,'Nhịp '+(i+1)+' có '+n+' gói đến. Nhận '+ok.length+(next.length?', loại gói '+next.join(', '):', không mất gói')+'.',i+1)
  const batch=queue.splice(0,mu);tx.push(...batch)
  add(3,(batch.length?'Phát gói '+batch.join(', '):'Không còn gói để phát')+'. Còn '+queue.length+' gói đợi.',i+1)
 })
 return out
},(d,p,k,{state:s})=>{
 base(d,'Kéo nút để đổi số chỗ. Chạm một gói để xem lúc nó đến.',39,.84)
 ;[[s.queue,'Chờ',gold],[s.tx,'Đã phát',mint],[s.lost,'Bỏ',red]].forEach(([arr,name,c],i)=>{
  const z=-2+i*1.38
  tag(d,-4.43,.45,z,name)
  seq(i?8:p.size).forEach(j=>d.box(-2.8+j*1.09,.14,z,1,.25,1.07,ink))
  arr.forEach((v,j)=>tile(d,-2.8+j*1.09,.53,z,.88,c,v,{id:'pkt'+v,...move(d,[1,1,3,3,3,5,9,9][v-1])}))
 })
 adjust(d,p,'size')
})
// Same loss experiment with three distinct sender/receiver rules.
const arqArgs=[num('loss','Mất gói số',2,1,4),num('n','Số gói',4,4,6)]
function arq(mode,{loss,n}){
 const received=[],out=[],dropped=[],acked=[]
 let sent=0,next=1,retries=0
 function add(line,msg,id,phase){
  const cached=received.filter(v=>v>next)
  out.push(frame(line,msg,['Lần phát '+sent,'Gửi lại '+retries,'Đã giao '+(next-1)+'/'+n],
   {n,id,phase,next,sent,retries,received:[...received],dropped:[...dropped],acked:[...acked],cached}))
 }
 function deliver(i,again=false){
  sent++
  if(again)retries++
  add(again?3:1,(again?'Phát lại':'Phát')+' gói '+i+'.',i,'send')
  if(i===loss&&!again){dropped.push(i);add(1,'Gói '+i+' bị mất một lần trên đường đi.',i,'loss');return}
  if(mode===1&&i!==next){dropped.push(i);add(2,'Còn thiếu '+next+' nên bỏ gói '+i+'. ACK vẫn yêu cầu '+next+'.',i,'loss');return}
  received.push(i)
  if(again)dropped.splice(dropped.indexOf(i),1)
  while(received.includes(next))next++
  acked.push(i)
  add(2,mode===2?'Xác nhận riêng '+i+'. '+(i>=next?'Tạm giữ trong đệm, còn thiếu '+next+'.':'Đã giao liên tục đến '+(next-1)+'.'):'Đã giao đến '+(next-1)+'. ACK yêu cầu số '+next+'.',i,'ack')
 }
 add(0,'Các gói đánh số từ 1. Chỉ một gói mất ở lần phát đầu, mọi xác nhận đều tới.',0,'init')
 for(let j=1;j<=n;j++){
  deliver(j)
  if(!mode&&j===loss)deliver(j,true)
 }
 if(mode)for(let j=loss;j<=(mode===1?n:loss);j++)deliver(j,true)
 add(4,'Đã giao đủ '+n+' gói sau '+sent+' lần phát, trong đó '+retries+' lần gửi lại.',0,'end')
 return out
}
function arqScene(d,p,k,{state:s}){
 base(d,'Chạm gói 1–4 hoặc kéo cổng đỏ để chọn gói bị mất.',38,.86)
 const x=i=>-2.9+(i-1)*7.35/(p.n-1)
 ;['Phát','Đường đi','Nhận'].forEach((v,i)=>tag(d,-4.66,.52,-2+i*1.92,v))
 seq(p.n).forEach(j=>{
  const i=j+1,v=x(i),done=s.received.includes(i),bad=s.dropped.includes(i)
  d.line([v,.19,-1.7],[v,.19,1.8],.075,ink)
  tile(d,v,.53,-2,1.06,s.id===i?gold:s.acked.includes(i)?mint:ice,i,
    i<=4?{name:'Đặt mất gói '+i,click:()=>d.set('loss',i,true)}:undefined)
  d.box(v,.18,1.86,1.12,.34,1,ink)
  if(done||bad||s.id===i){
   const flying=s.id===i&&s.phase==='send'
   tile(d,v,.58,flying?-.41:bad?.27:1.84,1.05,flying?gold:bad?red:s.cached.includes(i)?lilac:mint,
   flying?i:bad?'×':s.cached.includes(i)?'Đệm':i,{id:'data'+i,...move(d,k+1)})
  }
 })
 const g=d.group(x(p.loss),.11,.07,{name:'Chọn gói mất từ 1 đến 4',id:'gate',
  drop:X=>d.set('loss',1+(X+2.9)*(p.n-1)/7.35,true),click:()=>d.set('loss',p.loss%4+1,true)})
 for(const i of [-1,1])d.cyl(i*.56,.55,0,.065,1.1,red,g)
 d.box(0,1.13,0,1.29,.18,.18,red,g)
 tag(d,0,.07,2.88,s.next>p.n?'Đã giao đủ':'Đang chờ '+s.next+' · Đệm '+s.cached.length)
}
lab(340,'Gửi rồi đợi xác nhận','Stop and Wait ARQ alternating bit',
 'Bạn gửi một gói và đợi tin báo đã nhận. Đường truyền làm gì trong lúc chờ?',
 'Phát từng gói rồi chờ xác nhận ACK.|Quá hạn thì gửi lại đúng gói đó.|Có ACK mới đi tiếp.',
 'cửa sổ = 1|phát gói, đặt hẹn giờ|nếu có ACK thì tiến một gói|nếu hết giờ thì phát lại|đếm lần phát',
 'U ≈ t_phát / (t_phát + RTT), khi không mất gói',
 ['ACK là phản hồi xác nhận đã nhận dữ liệu. ARQ dùng xác nhận và bộ hẹn giờ để yêu cầu gửi lại. Trong Stop-and-Wait chỉ có một gói chờ ACK. Dùng một bit luân phiên để nhận ra bản lặp khi ACK bị mất.',
 'Bài đánh số gói từ 1 cho dễ đọc. Mô hình chỉ làm mất một gói dữ liệu. Công thức hiệu suất riêng giả sử không lỗi, ACK rất nhỏ và RTT chỉ tính phần chờ sau khi phát xong.'],
 ['Gửi 1 000 byte qua đường 8 Mb/s cần 8 000/8 000 000 = 1 ms.',
 'Chờ xác nhận thêm 9 ms. Mỗi chu kỳ mất 1 + 9 = 10 ms.',
 'Hiệu suất là 1/10 = 10%. Nếu trong 4 gói có một gói mất đúng một lần, cần 4 + 1 = 5 lượt phát và phải tính thêm thời gian chờ hết hạn.'],
 ['Gói 2 chưa được xác nhận. Có được phát gói 3?',['Có','Chưa','Tùy kích thước'],1,'Cửa sổ bằng 1 nên cần xác nhận gói 2 trước.'],arqArgs,p=>arq(0,p),arqScene)
lab(341,'Gửi lại từ chỗ mất','Go-Back-N GBN ARQ sliding window',
 'Nếu chỉ gói thứ hai bị mất, vì sao bên gửi có thể phải phát lại cả gói thứ ba và thứ tư?',
 'Cho phép nhiều gói đang chờ xác nhận.|Bên nhận bỏ gói đến sai thứ tự.|Khi hết giờ, gửi từ gói thiếu tới cuối cửa sổ.',
 'W = số gói trong đợt|phát cả cửa sổ|chỉ nhận khi i = kế_tiếp|quá hạn → gửi lại từ lỗ hổng|cộng số lần phát',
 'Số gói gửi lại = N − k + 1, khi mất gói k trong một đợt N gói',
 ['Trong Go-Back-N, xác nhận tích lũy bao phủ một dãy liên tục. Bên nhận chỉ chấp nhận gói đang chờ. Một gói đến sớm sẽ bị loại dù không lỗi.',
 'Mô hình gửi trọn một cửa sổ trước khi hết giờ, ACK ghi số cần tiếp theo. Với số thứ tự m bit quay vòng, cửa sổ gửi tối đa 2ᵐ − 1 để tránh nhầm với đợt cũ.'],
 ['Phát 1, 2, 3, 4. Mất số 2. Bên nhận giao số 1 và báo cần 2.',
 'Hai gói 3 và 4 đến sai thứ tự nên bị loại. Hết giờ khi còn 4 − 2 + 1 = 3 gói chưa được xác nhận.',
 'Phát lại 2, 3, 4. Tổng 4 + 3 = 7 lượt phát.'],
 ['Đợt 6 gói mất số 3. Phát lại bao nhiêu gói?',['1','3','4'],2,'Phải gửi lại 3, 4, 5, 6.'],arqArgs,p=>arq(1,p),arqScene)
lab(342,'Gửi lại có chọn lọc','Selective Repeat SR ARQ sliding window',
 'Nếu máy nhận giữ các gói đến sớm, có thể tiết kiệm bao nhiêu lần gửi lại?',
 'Xác nhận riêng từng gói hợp lệ.|Giữ gói đến sớm trong vùng đệm.|Phát lại gói thiếu rồi giao cả dãy liên tục.',
 'W = số gói trong đợt|phát trong cửa sổ|ACK riêng, giữ gói đến sớm|quá hạn → gửi lại gói thiếu|giao dãy liên tục',
 'Đệm cần tối đa N − k gói trong ví dụ, W ≤ 2ᵐ⁻¹ với m bit và hai cửa sổ bằng nhau',
 ['Selective Repeat có thể xác nhận gói đến đúng dù phía trước vẫn có khoảng trống. Ứng dụng nhận dữ liệu đúng thứ tự sau khi lấp khoảng trống. Màu tím chỉ phần đang đợi.',
 'Cần quản lý bộ đệm và trạng thái riêng cho từng gói. Với số thứ tự quay vòng, hai cửa sổ phải vừa không gian số để tránh coi bản cũ là dữ liệu mới. Mô hình dùng một đợt, không quay vòng.'],
 ['Phát bốn gói, chỉ gói 2 bị mất. ACK riêng cho 1, 3 và 4.',
 'Giữ 4 − 2 = 2 gói đến sớm. Khi hết hạn, chỉ gửi lại gói 2.',
 'Đã giao đủ sau 4 + 1 = 5 lượt phát. So với Go-Back-N trên cùng dữ liệu tiết kiệm 7 − 5 = 2 lượt.'],
 ['Dùng 3 bit thứ tự, hai cửa sổ bằng nhau tối đa bao nhiêu?',['4','7','8'],0,'Có 8 số, mỗi cửa sổ dùng tối đa một nửa.'],arqArgs,p=>arq(2,p),arqScene)
lab(343,'Cổng và gói UDP','socket port demultiplexing datagram User Datagram Protocol',
 'Một máy có một địa chỉ IP nhưng nhiều ứng dụng cùng chạy. Làm sao gói tin tới đúng ứng dụng?',
 'Đọc cổng đích trong tiêu đề UDP.|Tìm socket đang chờ trên cổng này.|Giao phần dữ liệu nếu tìm thấy.',
 'độ_dài = 8 + dữ_liệu|cổng = UDP.dst|tìm socket(IP, cổng)|giao dữ liệu hoặc bỏ',
 'Độ dài UDP = 8 + D byte, hiệu suất UDP = D/(D + 8)',
 ['Socket là điểm giao tiếp giữa ứng dụng và hệ điều hành. UDP giữ ranh giới từng thông điệp. Nó không tự xác nhận, sắp lại hay phát lại dữ liệu bị mất.',
 'Mô hình một địa chỉ IP, mỗi cổng có tối đa một socket UDP không kết nối. Máy đang chạy dịch vụ tên miền ở cổng 53 và đồng hồ ở cổng 123. Cổng 9000 không có dịch vụ. Chưa tính tiêu đề IP.'],
 ['Một ứng dụng gửi 32 byte dữ liệu đến cổng UDP 53. Tiêu đề dài 8 byte.',
 'Trường độ dài ghi 32 + 8 = 40 byte. Phần có ích là 32/40 = 80%.',
 'Cổng 53 có socket DNS nên nhận 32 byte. Đổi sang 9000 thì số byte giao cho ứng dụng là 0.'],
 ['Cổng nằm trong tiêu đề nào của gói đang xét?',['Ethernet','IPv4','UDP'],2,'UDP mang hai trường cổng, mỗi trường dài 16 bit.'],
 [pick('port','Cổng','53','123','9000'),num('data','Dữ liệu (B)',32,8,80,8)],({port,data})=>{
 const dst=[53,123,9000][port],name=['DNS','NTP','Trống'][port],bytes=8+data
 return ['Ghép '+data+' byte dữ liệu với 8 byte đầu UDP.','Đọc cổng đích '+dst+'.','Tra bảng tại máy nhận. Cổng '+dst+' → '+name+'.',port===2?'Không có ứng dụng lắng nghe, bỏ gói.':'Giao '+data+' byte cho '+name+'.'].map((s,i)=>frame(i,s,['UDP '+bytes+' B','Tải '+fmt(100*data/bytes)+'%'],{dst,bytes,delivered:i===3&&port!==2?data:0}))
},(d,p,k,{state:s})=>{
 base(d,'Kéo gói vàng đến một trong ba cổng hoặc chạm cổng.',36,.9)
 tower(d,-4.44,0,'Máy gửi')
 ;['53 · DNS','123 · NTP','9000 · Trống'].forEach((v,i)=>{
  const z=(i-1)*1.96
  d.line([-3.75,.26,0],[2.5,.26,z],.09,p.port===i?gold:ink)
  tile(d,3.48,.5,z,3,p.port===i?(i===2?red:mint):ice,v,{name:'Chọn '+v,click:()=>d.set('port',i,true)})
 })
 tile(d,-3.3+1.68*k,1,(p.port-1)*k*.64,2,k===3&&p.port===2?red:gold,'→ '+s.dst,{id:'packet',name:'Đổi cổng',drop:(_,y,z)=>d.set('port',1+z/1.96,true),click:()=>d.set('port',(p.port+1)%3,true)})
})
lab(344,'Tổng kiểm tra Internet','Internet checksum UDP TCP IPv4 bù một',
 'Một bit trên đường bị đổi. Làm thế nào máy nhận nhận thấy dữ liệu đã khác?',
 'Cộng từng từ 16 bit.|Đưa phần nhớ tràn về đầu thấp.|Đảo các bit để tạo tổng kiểm tra.',
 'S = A + B|S = (S mod 65536) + ⌊S/65536⌋|C = 65535 − S|kiểm tra tổng có C',
 'C = NOT(fold(Σ wᵢ)), tổng bù một hợp lệ = 0xFFFF',
 ['Cộng bù một trên các từ 16 bit đưa phần nhớ vượt bit 15 vòng về bit 0. Mỗi lần còn nhớ lại gấp tiếp. Bên nhận cộng cả trường kiểm tra để xét kết quả.',
 'Thí nghiệm dùng hai từ minh họa, đổi bit thấp nhất của từ thứ hai sau khi tính. UDP thực tế tính cả tiêu đề giả IP, tiêu đề UDP và dữ liệu, thêm byte 0 nếu chiều dài lẻ. Một số tổ hợp lỗi có thể triệt tiêu.'],
 ['Hai từ là 65 530 và 12. Tổng bằng 65 542.',
 'Giữ 16 bit thấp được 6, cộng nhớ 1 thành 7. Đảo bit cho 65 535 − 7 = 65 528.',
 'Cộng lại được 7 + 65 528 = 65 535. Đổi 12 thành 13 thì tổng gấp còn 1, báo lỗi.'],
 ['Tổng 65 536 sau khi gấp nhớ bằng bao nhiêu?',['0','1','65 535'],1,'16 bit thấp đều bằng 0, cộng thêm phần nhớ là 1.'],
 [num('b','Từ B',12,1,32),pick('flip','Đổi bit','Không','Có')],({b,flip})=>{
 const fold=x=>x>65535?fold(x-65535):x,sum=65530+b,v=fold(sum),c=65535-v,check=fold(65530+(b^flip)+c)
 return ['65 530 + '+b+' = '+sum+'.','Gấp phần nhớ được '+v+'.','Đảo 16 bit, C = 65 535 − '+v+' = '+c+'.','B nhận được bằng '+(b^flip)+'. Tổng sau gấp là '+check+(check===65535?', đạt kiểm tra.':', phát hiện lỗi.')].map((msg,i)=>frame(i,msg,['Tổng '+sum,'C '+c,i===3?'Nhận '+check:'16 bit'],{sum,v,c,check,x:[sum,v,c,check][i]}))
},(d,p,k,{state:s})=>{
 base(d,'Chạm dãy bit để bật lỗi ở nơi nhận. Kéo nút vàng để đổi từ B.')
 tag(d,0,2.78,-1.39,['Tổng','Gấp nhớ','Đảo bit','Kiểm tra'][k]+' · '+s.x)
 for(let i=0;i<17;i++){
  const x=(i-8)*.629,v=s.x>>(16-i)&1,h=v?1.52:.68
  const g=d.group(x,0,-.67,{name:'Bật hoặc tắt lỗi',click:()=>d.set('flip',1-p.flip,true)})
  d.box(0,h/2,0,.55,h,.92,i===0?gold:k===3&&p.flip?red:v?mint:blue,g)
  tag(d,0,h+.28,0,v,ink,g,.42)
 }
 tag(d,-4.6,.28,.55,'Nhớ ↑',gold);tag(d,.48,.28,.55,'16 bit thấp')
 adjust(d,p,'b')
})
// Bidirectional message ladders. Each arrow has its own sender and sequence label.
function ladder(d,p,k,s,key){
 base(d,'Chạm mũi tên để xem bản tin. Kéo nút vàng để đổi '+p.fields.find(t=>t.name===key).label+'.',31,1.19)
 tower(d,-4.62,-.52,'Máy A')
 tower(d,4.62,-.52,'Máy B',blue)
 s.msgs.forEach(([rev,name],i)=>{
  const z=-2.23+i*3.55/(s.msgs.length-1),y=1.49-i*.27,dir=rev?-1:1
  d.line([-3.68,y,z],[3.68,y,z],.07,i<k?mint:ink)
  for(const t of [-1,1])d.line([dir*3.67,y,z],[dir*3.21,y+t*.19,z],.066,i<k?mint:ink)
  tile(d,0,y+.1,z,4.89,k===i+1?gold:k>i?mint:ice,(rev?'← ':'')+name+(rev?'':' →'),move(d,i+1))
  d.ball(dir*(i<k?2.98:-2.98),y+.13,z,.18,i<k?mint:gold,d.group(0,0,0))
 })
 adjust(d,p,key,2.3)
}
lab(345,'Bắt tay TCP ba bước','TCP three way handshake SYN ACK ISN',
 'Trước khi gửi dữ liệu, hai máy cần biết phải chờ byte số mấy của nhau.',
 'A gửi SYN kèm số bắt đầu x.|B trả SYN và ACK cho x + 1.|A xác nhận số bắt đầu của B.',
 'chọn x, y|A → B  SYN(x)|B → A  SYN(y), ACK(x+1)|A → B  ACK(y+1)',
 'Sau SYN, số kế tiếp = (ISN + 1) mod 2³²',
 ['SYN mở đầu không gian số thứ tự riêng cho mỗi chiều. ACK là số tiếp theo muốn nhận. Bắt tay giúp hai bên đồng bộ số thứ tự và xác nhận cả hai hướng đều truyền được.',
 'Theo RFC 9293, SYN chiếm một số thứ tự, ACK thuần không chiếm. Bài không gửi kèm dữ liệu. B ở trạng thái SYN-RECEIVED sau khi trả SYN và chuyển sang ESTABLISHED khi nhận ACK cuối.'],
 ['A gửi SYN với x = 100. Dữ liệu đầu tiên của A sẽ bắt đầu từ 101.',
 'B chọn y = 500. B gửi SYN có SEQ 500 kèm ACK 100 + 1 = 101.',
 'A trả SEQ 101, ACK 500 + 1 = 501. Sau ACK thuần, A vẫn dùng SEQ 101 cho byte dữ liệu đầu.'],
 ['SYN có SEQ 200. ACK mong đợi là bao nhiêu?',['200','201','202'],1,'SYN làm số thứ tự tăng một đơn vị.'],
 [num('x','SEQ A',100,100,400,50),num('y','SEQ B',500,500,900,50)],({x,y})=>{
 const msgs=[[0,'SYN '+x],[1,'SYN '+y+' · ACK '+(x+1)],[0,'ACK '+(y+1)]]
 return ['A muốn mở kết nối. B đang lắng nghe.','SYN của A chiếm số '+x+'.','B chờ '+(x+1)+' và gửi SYN số '+y+'.','B nhận ACK '+(y+1)+'. Kết nối đã sẵn sàng.'].map((msg,i)=>frame(i,msg,['A · '+['CLOSED','SYN-SENT','SYN-SENT','ESTABLISHED'][i],'B · '+['LISTEN','LISTEN','SYN-RECEIVED','ESTABLISHED'][i]],{msgs,a:x+1,b:y+1}))
},(d,p,k,{state:s})=>ladder(d,p,k,s,'x'))
lab(346,'Chia đoạn TCP theo MSS','TCP segmentation Maximum Segment Size MTU',
 'Tệp 3 000 byte cần bao nhiêu đoạn TCP để đi qua mạng có MTU 1 500 byte?',
 'Trừ tiêu đề IPv4 và TCP khỏi MTU.|Chia dữ liệu thành các đoạn vừa đủ.|Cộng lại tiêu đề của từng đoạn.',
 'MSS = MTU − 40|n = ceil(B / MSS)|gửi min(MSS, còn_lại)|tổng = B + 40 × n',
 'M = MTU − H_IP − H_TCP, N = ⌈B/M⌉',
 ['MTU là kích thước gói IP tối đa trên liên kết. MSS là số byte dữ liệu TCP tối đa của một đoạn. Giả sử cả đường có cùng MTU, bên nhận cho phép MSS đủ lớn và không có tùy chọn.',
 'TCP chia dòng byte tại nguồn. Mỗi đoạn mang tiêu đề TCP và được đặt trong gói IP riêng. Phân mảnh IP diễn ra ở tầng khác. Mô hình không tính Ethernet hay các gói ACK.'],
 ['IPv4 20 byte, TCP 20 byte. M = 1 500 − 40 = 1 460 byte.',
 'N = ⌈3 000/1 460⌉ = 3 đoạn. Sau hai đoạn còn 3 000 − 2 × 1 460 = 80 byte.',
 'Tổng số byte ở tầng IP là 3 000 + 3 × 40 = 3 120.'],
 ['Có đúng 2 920 byte, MSS 1 460. Cần mấy đoạn dữ liệu?',['1','2','3'],1,'Hai đoạn đầy là vừa đủ, không phát đoạn dữ liệu rỗng.'],
 [num('bytes','Dữ liệu (B)',3000,500,5000,100),num('mtu','MTU',1500,900,1500,100)],({bytes,mtu})=>{
 const m=mtu-40,n=Math.ceil(bytes/m),parts=seq(n).map(i=>Math.min(m,bytes-i*m)),total=bytes+n*40
 return ['MSS = '+mtu+' − 40 = '+m+' byte.','Cần làm tròn lên '+bytes+'/'+m+' thành '+n+' đoạn.',...parts.map((v,i)=>'Đoạn '+(i+1)+' mang '+v+' byte, bắt đầu từ byte tương đối '+i*m+'.'),'Tổng '+bytes+' + '+n+' × 40 = '+total+' byte.'].map((msg,i)=>frame(i<2?i:i<n+2?2:3,msg,['MSS '+m,'Số đoạn '+n,'IP '+total+' B'],{m,n,parts,total}))
},(d,p,k,{state:s})=>{
 base(d,'Chạm một đoạn để đọc phạm vi byte. Kéo nút vàng để đổi kích thước tệp.')
 const dx=10.4/s.n
 s.parts.forEach((v,i)=>{
  const h=2.18*v/s.m,x=(i-(s.n-1)/2)*dx,g=d.group(x,0,-.68,move(d,i+2))
  d.box(0,h/2,0,Math.min(3,dx*.86),h,1.74,k===i+2?gold:k>i+2?mint:blue,g)
  d.box(0,h+.15,0,Math.min(3,dx*.86),.28,1.74,lilac,g)
  tag(d,0,h+.62,0,v,ink,g)
 })
 tag(d,0,.38,.86,'Dữ liệu + 40 B tiêu đề mỗi đoạn',paper)
 adjust(d,p,'bytes')
})
lab(347,'TCP và cửa sổ nhận','flow control rwnd receiver buffer TCP',
 'Máy nhận đọc chậm hơn máy gửi. Làm sao bên gửi biết khi nào cần dừng?',
 'Tính số chỗ còn trống tại máy nhận.|Lấy cửa sổ nhỏ hơn giữa mạng và máy nhận.|Trừ dữ liệu còn đang bay.',
 'trống = dung_lượng − đã_dùng|giới_hạn = min(rwnd, cwnd)|gửi = max(0, giới_hạn − đang_bay)|kiểm tra còn chỗ',
 'rwnd = B − Q, gửi thêm ≤ max(0, min(rwnd, cwnd) − F)',
 ['rwnd là lượng dữ liệu bên nhận cho phép gửi thêm tính từ ACK hiện tại. cwnd là giới hạn do điều khiển tắc nghẽn. F đếm phần chưa được xác nhận ở phía gửi.',
 'Chuẩn hóa mỗi ô thành một MSS. Đệm có 8 ô. Giả sử không có khoảng trống trong chuỗi nhận, cửa sổ không bị thu hẹp dưới phần đã bay. Khi rwnd bằng 0, dữ liệu mới phải chờ cập nhật.'],
 ['Đệm 8 ô có 2 ô chưa đọc. Còn 8 − 2 = 6 ô.',
 'cwnd = 5 nên giới hạn thực tế là min(6, 5) = 5 MSS.',
 'Đã có 2 MSS đang bay. Còn gửi được 5 − 2 = 3 MSS.'],
 ['rwnd bằng 0, cwnd bằng 6. Gửi thêm mấy MSS dữ liệu mới?',['0','3','6'],0,'Máy nhận không còn chỗ cho dữ liệu mới.'],
 [num('q','Ô đã dùng',2,0,8),num('cw','cwnd',5,2,8)],({q,cw})=>{
 const rw=8-q,limit=Math.min(rw,cw),flight=Math.min(2,rw),free=limit-flight
 return ['Còn 8 − '+q+' = '+rw+' ô nhận.','Giới hạn nhỏ hơn là '+limit+' MSS.','Đã bay '+flight+' MSS nên được gửi thêm '+free+' MSS.',free?'Ô xanh lá là phần gửi mới được phép.':'Tạm dừng gửi thêm, chờ ACK hoặc cập nhật cửa sổ.'].map((msg,i)=>frame(i,msg,['rwnd '+rw,'Đang bay '+flight,'Gửi thêm '+free],{rw,limit,flight,free}))
},(d,p,k,{state:s})=>{
 base(d,'Chạm ô đệm để chọn số đã dùng. Kéo nút vàng để đổi cwnd.')
 ;['Đệm nhận','Phía gửi'].forEach((name,r)=>{
  tag(d,-4.18,.56,-1.71+r*1.89,name)
  for(let j=0;j<8;j++){
   const c=!r?(j<p.q?red:ice):j<s.flight?gold:j<s.limit&&k>=2?mint:blue
   tile(d,-2.4+j*1.01,.61,-1.71+r*1.89,.91,c,j+1,{name:'Đặt '+(j+1)+' ô đã dùng',click:()=>d.set('q',j+1,true)})
  }
 })
 tag(d,0,2.6,-1.7,'Đỏ · đã dùng     Vàng · đang bay')
 adjust(d,p,'cw')
})
lab(348,'Ước lượng thời gian chờ TCP','SRTT RTTVAR RTO timeout RFC 6298',
 'Đặt hẹn giờ quá ngắn sẽ gửi lại khi gói chỉ đang đi chậm. TCP học thời gian chờ từ mẫu RTT như thế nào?',
 'Đo sai lệch với trung bình cũ.|Làm mượt độ lệch và RTT.|Cộng biên an toàn và áp dụng mức sàn.',
 'e = abs(R − S)|V = ¾V + ¼e|S = ⅞S + ⅛R|RTO = max(1000, S + max(1, 4V))',
 'V′ = 0,75V + 0,25|S − R|, S′ = 0,875S + 0,125R, RTO = S′ + max(G, 4V′)',
 ['S là RTT đã làm mượt, V là ước lượng độ biến động, R là mẫu mới. Phải tính V mới với S cũ. RTO là thời gian chờ trước khi phát lại, G là độ phân giải đồng hồ.',
 'Bài bắt đầu sau giai đoạn khởi tạo với S = 600 ms, G = 1 ms và dùng sàn 1 giây theo khuyến nghị RFC 6298. Không lấy mẫu mơ hồ từ đoạn đã gửi lại. Hết hạn liên tiếp sẽ làm thời gian chờ tăng theo cấp số nhân.'],
 ['Chọn V = 100 ms, mẫu R = 1 000 ms. Sai lệch là |600 − 1 000| = 400 ms.',
 'V mới = 75 + 100 = 175 ms. S mới = 525 + 125 = 650 ms.',
 'RTO = 650 + 4 × 175 = 1 350 ms. Giá trị này lớn hơn sàn 1 000 ms.'],
 ['Dùng giá trị nào để tính sai lệch của mẫu vừa tới?',['S cũ','S mới','RTO mới'],0,'Dùng S cũ để đo độ bất ngờ của mẫu trước khi đưa mẫu vào giá trị trung bình.'],
 [num('r','RTT (ms)',1000,200,1400,100),num('v','V (ms)',100,20,200,20)],({r,v})=>{
 const e=Math.abs(600-r),dev=.75*v+.25*e,s=525+r/8,raw=s+4*dev,rto=Math.max(1000,raw)
 return ['Độ lệch |600 − '+r+'| = '+e+' ms.','V mới = 0,75 × '+v+' + 0,25 × '+e+' = '+fmt(dev)+' ms.','S mới = 525 + '+fmt(r/8)+' = '+fmt(s)+' ms.','RTO thô '+fmt(raw)+' ms. Sau khi áp dụng sàn còn '+fmt(rto)+' ms.'].map((msg,i)=>frame(i,msg,['S '+fmt(s),'V '+fmt(dev),'RTO '+fmt(rto)+' ms'],{s,dev,rto,e}))
},(d,p,k,{state:s})=>{
 base(d,'Chạm thanh để xem phép tính. Kéo nút vàng để đổi mẫu RTT.',20,1.48)
 ;[['RTO',s.rto,mint,3],['S mới',s.s,ice,2],['V mới',s.dev,lilac,1],['Độ lệch',s.e,blue,0]].forEach(([t,v,c,i],j)=>
  meter(d,t+' · '+fmt(v)+' ms',v,2200,.38+j*.83,-.76,i===k?gold:c,i))
 adjust(d,p,'r')
})
lab(349,'TCP Reno và phục hồi nhanh','fast retransmit fast recovery duplicate ACK congestion RFC 5681',
 'Khi gói đi sau vẫn đến, ba xác nhận lặp có thể giúp TCP phát hiện chỗ trống trước khi hết giờ.',
 'Đếm ACK trùng liên tiếp.|Tới ba ACK trùng, hạ ngưỡng và phát lại.|Khi ACK mới bao phủ cả cửa sổ cũ, trở về ngưỡng.',
 'F = lượng đang bay|đếm ACK trùng|ngưỡng = max(2, floor(F/2))|cwnd = ngưỡng + 3|ACK đầy đủ → cwnd = ngưỡng',
 'ssthresh = max(2, ⌊F/2⌋), cwnd tạm = ssthresh + 3 (đơn vị MSS)',
 ['Ba ACK trùng cho thấy có thể ba đoạn sau đã qua được mạng. Reno phát lại đoạn bị nghi mất mà chưa đợi hết giờ. Cửa sổ tăng tạm để ghi nhận các đoạn đã rời đường truyền.',
 'Mô hình một lần mất ở đầu cửa sổ, ba ACK trùng hợp lệ, F bằng cwnd ban đầu, làm tròn theo MSS. Giả sử ACK tiếp theo xác nhận toàn bộ dữ liệu cũ. Không mô phỏng ACK một phần hay gửi mới trong lúc phục hồi.'],
 ['Đang bay 10 MSS, nhận ba ACK trùng. Lấy ngưỡng max(2, 10/2) = 5 MSS.',
 'Gửi lại đoạn thiếu. Đặt cwnd tạm là 5 + 3 = 8 MSS.',
 'ACK mới xác nhận cả đợt, cwnd còn 5 MSS. Nếu hết giờ trước đó, mô hình cổ điển sẽ trở về 1 MSS.'],
 ['Đang bay 8 MSS. Sau ba ACK trùng, cwnd tạm bằng bao nhiêu?',['1','4','7'],2,'Ngưỡng là 8/2 = 4. Cộng 3 cho ba đoạn đã tới.'],
 [num('f','Đang bay (MSS)',10,6,14,2)],({f})=>{
 const th=f/2,series=[f,f,f,f,th+3,th]
 return ['Chưa nhận ACK trùng.','ACK trùng thứ nhất. Chưa đủ bằng chứng.','ACK trùng thứ hai. Vẫn chờ.','Đã đủ ba ACK trùng. Đặt ngưỡng '+th+' MSS và phát lại ngay.','Cửa sổ tạm bằng '+th+' + 3 = '+(th+3)+' MSS.','ACK mới bao phủ dữ liệu cũ. Hạ cửa sổ về '+th+' MSS.'].map((msg,i)=>frame([0,1,1,2,3,4][i],msg,['ACK trùng '+(i===5?0:Math.min(3,i)),'cwnd '+series[i]+' MSS'],{th,series,cw:series[i]}))
},(d,p,k,{state:s})=>{
 base(d,'Chạm cột để xem ACK. Kéo nút vàng để đổi lượng đang bay.',25,1.4)
 s.series.forEach((v,i)=>{
  const x=(i-2.5)*1.8,h=v*.22,g=d.group(x,0,-.91,move(d,i))
  d.box(0,h/2,0,1.45,h,1.15,k===i?gold:i>k?ice:i===3?red:mint,g)
  tag(d,0,h+.33,0,v,ink,g)
  tag(d,0,.24,1.09,['Đầu','Lặp 1','Lặp 2','Lặp 3','Tạm','ACK'][i],ink,g,.41)
 })
 adjust(d,p,'f')
})
lab(350,'Đóng kết nối TCP','FIN ACK TIME WAIT half close MSL',
 'Máy A đã gửi xong nhưng B vẫn còn dữ liệu. TCP kết thúc từng hướng như thế nào?',
 'A báo FIN và B xác nhận.|B có thể gửi nốt dữ liệu rồi báo FIN.|A xác nhận và chờ trước khi đóng hẳn.',
 'chọn số thứ tự hai phía|A → B  FIN|B → A  ACK|B → A  FIN sau dữ liệu|A → B  ACK rồi chờ 2MSL',
 'ACK cuối = SEQ trước dữ liệu + D + 1, TIME-WAIT = 2 × MSL',
 ['Mỗi chiều TCP đóng độc lập. FIN tiêu thụ một số thứ tự và báo sẽ không gửi thêm dữ liệu ở chiều đó. B vẫn có thể phát dữ liệu sau khi nhận FIN từ A.',
 'Bài vẽ bốn bản tin điều khiển, gộp phần dữ liệu cuối của B vào chú thích trước FIN. MSL là thời gian sống tối đa giả định của một đoạn. TIME-WAIT giúp A trả lời FIN lặp khi ACK cuối mất.'],
 ['A dùng FIN số 100. B trả ACK 101.',
 'Byte kế tiếp của B có số 500. Gửi 20 byte từ 500 đến 519 rồi phát FIN số 520.',
 'A trả ACK 521. Nếu MSL = 30 s thì thời gian chờ là 60 s.'],
 ['FIN có số 800, cần xác nhận số mấy?',['799','800','801'],2,'FIN chiếm một vị trí trong dòng số thứ tự.'],
 [num('data','B gửi nốt (B)',20,0,80,10),num('msl','MSL (s)',30,15,60,15)],({data,msl})=>{
 const ack=501+data,wait=msl*2,msgs=[[0,'FIN 100'],[1,'ACK 101'],[1,'FIN '+(ack-1)],[0,'ACK '+ack]]
 return ['A hết dữ liệu, B còn '+data+' byte.','A đóng chiều gửi bằng FIN 100.','B xác nhận 101. Chiều ngược còn mở.','Sau '+data+' byte, B gửi FIN số '+(ack-1)+'.','A trả ACK '+ack+' rồi chờ 2 × '+msl+' = '+wait+' giây.'].map((msg,i)=>frame(i,msg,['Dữ liệu '+data+' B',i===4?'Chờ '+wait+' s':'Bản tin '+i+'/4'],{msgs,ack,wait}))
},(d,p,k,{state:s})=>ladder(d,p,k,s,'data'))
lab(351,'Điều tiết bằng thùng thẻ','token bucket shaping policing QoS burst',
 'Vì sao một đường truyền cho phép gửi nhanh trong chốc lát nhưng vẫn giữ được giới hạn dài hạn?',
 'Nạp thẻ mỗi nhịp tới sức chứa tối đa.|Mỗi gói tiêu một thẻ.|Giữ gói chưa đủ thẻ để gửi sau.',
 'thùng ban đầu đầy|thẻ = min(B, thẻ + r)|phát = min(đợi, thẻ)|trừ số thẻ vừa tiêu',
 'Tₜ = min(B, Tₜ₋₁ + r) − Sₜ, lượng phát trong t nhịp ≤ B + rt',
 ['Mỗi thẻ là quyền gửi một gói cùng kích thước. Thùng có sức chứa B nên thẻ không dùng không tăng mãi. Lúc tải tăng đột ngột, phần tích lũy có thể được dùng ngay.',
 'Bài mô hình hóa shaping, tức gói thiếu thẻ được xếp hàng. Chính sách policing có thể đánh dấu hoặc loại gói vượt mức. Giả sử đường ra luôn đủ nhanh và không có giới hạn bộ đệm.'],
 ['Thùng đầy 4 thẻ, mỗi nhịp nạp 1. Đầu nhịp một có 6 gói, gửi 4, còn đợi 2.',
 'Nhịp hai nạp 1 thẻ, không có gói mới, gửi thêm 1. Còn đợi 1.',
 'Nhịp ba thêm 2 gói. Chỉ có 1 thẻ, gửi 1 nên còn 2 gói.'],
 ['Đã đầy 4 thẻ, nạp thêm 2 khi không gửi gì. Còn mấy thẻ?',['2','4','6'],1,'Sức chứa chặn ở 4.'],
 [num('b','Sức chứa',4,2,6),num('r','Thẻ mỗi nhịp',1,1,3)],({b,r})=>{
 let tokens=b,q=0,sent=0,out=[]
 const add=(line,msg,i)=>out.push(frame(line,msg,['Thẻ '+tokens,'Đợi '+q,'Đã gửi '+sent],{tokens,q,sent,i}))
 add(0,'Bắt đầu với thùng đầy '+b+' thẻ.',0)
 ;[6,0,2,0,0,0,0,0].forEach((n,j)=>{
  tokens=Math.min(b,tokens+r);q+=n
  add(1,'Nhịp '+(j+1)+' có '+n+' gói mới. Sau khi nạp có '+tokens+' thẻ.',j+1)
  const v=Math.min(tokens,q)
  q-=v;sent+=v;tokens-=v
  add(3,'Gửi min('+(q+v)+', '+(tokens+v)+') = '+v+' gói. Còn '+q+' gói chờ.',j+1)
 })
 return out
},(d,p,k,{state:s})=>{
 base(d,'Chạm thẻ để tăng nhịp nạp. Kéo nút vàng để đổi sức chứa.')
 for(let i=0;i<p.b;i++){
  const g=d.group(-3.8,.26+.39*i,-.71,{name:'Đổi tốc độ nạp',click:()=>d.set('r',p.r%3+1,true)})
  d.cyl(0,0,0,1.04,.34,i<s.tokens?gold:ink,g)
 }
 tag(d,-3.8,3,-.71,s.tokens+' thẻ',gold)
 ;[[s.q,'Đợi',lilac],[s.sent,'Gửi',mint]].forEach(([n,name,c],i)=>{
  const z=-1.72+2.09*i
  tag(d,-1.78,.6,z,name)
  seq(8).forEach(j=>d.box(-.62+j*.76,.45,z,.64,j<n?.78:.15,.87,j<n?c:ink))
 })
 adjust(d,p,'b')
})
lab(352,'Chia lượt theo số byte','Deficit Round Robin DRR fairness scheduling QoS',
 'Mỗi hàng gửi một gói mỗi lượt có công bằng khi gói của hàng B lớn gấp đôi?',
 'Cấp thêm hạn mức byte cho mỗi hàng.|Gửi khi đủ chi phí của gói đầu.|Giữ số dư cho lượt sau nếu hàng còn dữ liệu.',
 'dư = [0, 0]|cộng định mức Q|gửi khi đủ byte|dư -= số byte đã gửi',
 'Sᵢ = Lᵢ × ⌊(Dᵢ + Q)/Lᵢ⌋, Dᵢ′ = Dᵢ + Q − Sᵢ',
 ['Deficit Round Robin chia lượt theo byte. Hàng A gồm gói 500 byte, hàng B gồm gói 1 000 byte. D là tín dụng chưa dùng. Q là lượng tín dụng được cộng ở mỗi lượt.',
 'Giả sử cả hai hàng luôn có dữ liệu và cùng định mức. Nếu hàng trống, DRR đặt số dư về 0. Sau nhiều vòng, chênh lệch số byte được phục vụ bị giới hạn dù số gói có thể rất khác.'],
 ['Q = 750 byte. Lượt một, A gửi 500 còn 250. B chưa đủ 1 000, giữ 750.',
 'Lượt hai A có 1 000 nên gửi 2 gói. B có 1 500, gửi 1 gói và giữ 500.',
 'Sau bốn vòng, mỗi hàng được cấp 4 × 750 = 3 000 byte và tiêu hết. A gửi 6 gói, B gửi 3 gói.'],
 ['Hàng B dư 500, thêm 750. Gửi một gói 1 000 còn dư bao nhiêu?',['0','250','500'],1,'500 + 750 − 1 000 = 250 byte.'],
 [num('q','Định mức (B)',750,250,1500,250)],({q})=>{
 const sent=[0,0],credit=[0,0],out=[]
 const snap=(l,msg,i)=>out.push(frame(l,msg,['A '+sent[0]+' B','B '+sent[1]+' B'],{sent:[...sent],credit:[...credit],i}))
 snap(0,'Hai hàng luôn có gói. Bắt đầu với tín dụng bằng 0.',-1)
 for(let j=1;j<=4;j++)[500,1000].forEach((size,i)=>{
  credit[i]+=q
  const n=Math.floor(credit[i]/size)
  snap(1,'Vòng '+j+', hàng '+'AB'[i]+' có '+credit[i]+' byte tín dụng.',i)
  credit[i]-=n*size;sent[i]+=n*size
  snap(n?3:2,'Phát '+n+' gói × '+size+' byte, giữ '+credit[i]+' byte cho lượt sau.',i)
 })
 return out
},(d,p,k,{state:s})=>{
 base(d,'Chạm hàng để xem lượt đầu. Kéo nút vàng để thay định mức.',34,1.25)
 for(let i=0;i<2;i++){
  const z=-1.56+i*2.16
  tag(d,-4.21,.57,z,'AB'[i]+' · '+(i+1)*500)
  const g=d.group(0,0,z,move(d,i*2+1))
  d.box(1.15,.21,0,7.6,.32,.95,ink,g)
  seq(s.sent[i]/(500*(i+1))).forEach(j=>d.box(-2.56+(j+.5)*.62*(i+1),.65,0,.62*(i+1)-.06,.55,.81,i?mint:gold,g))
  tag(d,-4.21,1.18,0,'Dư '+s.credit[i]+' B',s.i===i?gold:ink,g,.42)
 }
 adjust(d,p,'q')
})
lab(353,'Báo nghẽn chủ động ECN','Explicit Congestion Notification ECT CE ECE CWR TCP QoS',
 'Router có thể báo hàng đợi đang dài lên trước khi buộc phải loại gói không?',
 'Kiểm tra độ dài hàng trước khi nhận gói.|Đánh dấu CE nếu được phép và vượt ngưỡng.|Máy nhận báo ECE, bên gửi giảm tải và đặt CWR.',
 'q = số gói chờ|đầy → bỏ|q ≥ K → đánh dấu hoặc bỏ|CE → ACK có ECE|giảm cửa sổ, báo CWR',
 'Trong mô hình, báo nghẽn khi q ≥ K, cwnd mới = max(2, ⌊cwnd/2⌋) MSS khi nhận ECE',
 ['ECN cho phép router đánh dấu CE trong tiêu đề IP thay vì loại gói hỗ trợ ECN khi báo nghẽn sớm. Nếu hàng đầy thì gói vẫn bị loại. Máy nhận TCP phản hồi cờ ECE và bên gửi dùng CWR báo đã phản ứng.',
 'Hai bit ECN ở IP biểu diễn Not-ECT, ECT(0), ECT(1) hoặc CE. Khi hai đầu đã thỏa thuận ECN, ECT báo gói có thể nhận dấu. Router đổi ECT thành CE khi gặp nghẽn sớm. Tín hiệu phản hồi cần đi ngược về đúng bên gửi.',
 'Ví dụ TCP kiểu Reno với ECN cổ điển theo RFC 3168, cwnd ban đầu 10 MSS, chỉ xét một tín hiệu trong một cửa sổ. Ngưỡng cố định 4 là quy tắc hàng đợi minh họa. Nhánh mất gói dừng trước khi TCP phát hiện mất.'],
 ['Có 5 gói chờ trong 8 chỗ. Ngưỡng báo là 4, gói mới hỗ trợ ECN.',
 '5 ≥ 4 nhưng 5 < 8. Router đánh dấu CE và đưa vào hàng, số gói lên 6.',
 'Khi nhận ECE, bên gửi hạ cwnd từ 10 xuống 5 MSS và đặt CWR trên dữ liệu mới.'],
 ['Hàng có 8 chỗ và đã đầy. ECN có giúp giữ gói mới?',['Có','Không','Luôn tăng bộ đệm'],1,'Đánh dấu không tạo thêm chỗ trong hàng.'],
 [num('q','Gói chờ',5,0,8),pick('ecn','ECN','Bật','Tắt')],({q,ecn})=>{
 const mark=q>=4&&q<8&&!ecn,drop=q===8||q>=4&&!!ecn
 return ['Hàng có '+q+' gói, sức chứa 8.',q===8?'Đã đầy nên bỏ gói.':'Còn '+(8-q)+' chỗ trống.',drop?'Bỏ gói do '+(q===8?'hết chỗ.':'gói không hỗ trợ ECN khi vượt ngưỡng.'):mark?'Đặt CE và xếp gói vào hàng.':'Xếp gói bình thường dưới ngưỡng.',...(drop?[]:[mark?'Máy nhận gửi ACK mang ECE.':'Máy nhận xác nhận bình thường.',mark?'Giảm cửa sổ còn 5 MSS, đặt CWR.':'Không có tín hiệu nghẽn.'])].map((msg,i)=>frame(i,msg,['Hàng '+(q+(i>=2&&!drop?1:0))+'/8','cwnd '+(mark&&i===4?5:10)],{mark,drop,cw:mark&&i===4?5:10}))
},(d,p,k,{state:s})=>{
 base(d,'Chạm máy gửi để bật ECN. Kéo nút để thay số gói chờ.')
 tower(d,-4.55,-1,'Gửi',blue,{name:'Đổi ECN',click:()=>d.set('ecn',1-p.ecn,true)})
 tower(d,4.55,-1,'Nhận')
 seq(8).forEach(j=>d.box(-2.65+j*.76,.48,-.5,.68,.89,1.02,j<p.q?blue:j===p.q&&k>=2&&!s.drop?gold:ink))
 d.box(.01,.59,-.5,.06,1.2,1.25,red)
 tag(d,0,2.3,-1,k<2?'Ngưỡng 4':s.drop?'Bỏ gói':s.mark?['CE','ECE ←','CWR →'][k-2]:'Bình thường',s.drop?red:mint)
 adjust(d,p,'q')
})
lab(354,'Từ địa chỉ web tới trang đầu tiên','HTTPS DNS TCP TLS HTTP waterfall time to first byte TTFB',
 'Bạn gõ một địa chỉ vào trình duyệt. Hãy lần theo từng lần hỏi đáp cho tới khi nhận xong trang HTML.',
 'Tra tên miền nếu chưa có địa chỉ.|Mở TCP, thiết lập TLS rồi yêu cầu trang.|Cộng thời gian chờ và thời gian nhận dữ liệu.',
 't = DNS|t += RTT của TCP|t += RTT của TLS|t += RTT của HTTP|t += 8B/R',
 'TTFB ≈ t_DNS + 3RTT, T ≈ TTFB + 8B/R',
 ['TTFB là thời gian tới byte đầu tiên. Giả sử kết nối TCP mới, TLS 1.3 đủ một vòng, HTTP/1.1, không có dữ liệu sớm. Bản ghi DNS hợp lệ trong máy sẽ tiết kiệm 30 ms tra tên ở ví dụ này.',
 'Chỉ tải một tệp HTML 50 kB, không tính ảnh, kết xuất, thời gian xử lý hay tăng cửa sổ TCP. Tốc độ R đã là tốc độ dữ liệu hữu ích. Trình duyệt thật có thể dùng lại kết nối hoặc truyền nhiều tài nguyên song song.'],
 ['Tra tên mất 30 ms. Mỗi vòng khứ hồi mất 40 ms. TCP và TLS thêm 2 × 40 = 80 ms.',
 'Yêu cầu và byte đầu HTTP cần thêm 40 ms. TTFB = 30 + 80 + 40 = 150 ms.',
 'Tải 50 000 × 8 = 400 000 bit ở 10 Mb/s cần 40 ms. Tổng 190 ms. Nếu đã có DNS, còn 160 ms.'],
 ['Giảm RTT từ 40 xuống 20 ms, các yếu tố khác giữ nguyên. Tiết kiệm bao lâu?',['20 ms','40 ms','60 ms'],2,'Cả TCP, TLS và HTTP đều bớt 20 ms.'],
 [num('rtt','RTT (ms)',40,10,100,10),num('r','Mb/s',10,5,40,5),pick('hit','DNS','Tra mới','Có sẵn')],({rtt,r,hit})=>{
 const t=[hit?0:30,rtt,rtt,rtt,400/r],ttfb=t[0]+3*rtt,total=ttfb+t[4]
 return t.map((v,i)=>{
  const elapsed=t.slice(0,i+1).reduce((a,b)=>a+b)
  return frame(i,[hit?'Đã có địa chỉ DNS trong máy.':'Hỏi DNS để tìm địa chỉ, mất 30 ms.','Hoàn tất bắt tay TCP sau '+rtt+' ms nữa.','TLS 1.3 thêm '+rtt+' ms.','Byte đầu tới sau '+ttfb+' ms.','Nhận 400 kbit ở '+r+' Mb/s mất '+fmt(v)+' ms. Tổng '+fmt(total)+' ms.'][i],
   ['Đã qua '+fmt(elapsed)+' ms','Tổng '+fmt(total)+' ms'],{elapsed,ttfb,total,t})
 })
},(d,p,k,{state:s})=>{
 base(d,'Chạm cột để xem từng phần thời gian. Kéo nút vàng để đổi RTT.',24,1.37)
 const peak=Math.max(...s.t)
 s.t.forEach((v,i)=>{
  const g=d.group((i-2)*2.08,0,-.79,move(d,i)),h=.16+2.6*v/peak
  d.box(0,h*.5,0,1.7,h,1.58,i===k?gold:i<k?mint:blue,g)
  tag(d,0,h+.36,0,fmt(v)+' ms',ink,g,.44)
  tag(d,0,.14,1,['DNS','TCP','TLS','HTTP','HTML'][i],i===k?gold:ink,g)
 })
 adjust(d,p,'rtt')
})
})()
