// Internet layer. Only documentation prefixes and local, deterministic packet traces.
;(()=>{
const ink='#143449',ice='#a7d9df',mint='#42c9a4',blue='#519de6',gold='#ffbe51',red='#f47b61',paper='#fff6d9'
const num=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const pick=(name,label,...options)=>({name,label,value:0,options})
const hex=n=>n.toString(16)
const step=(line,msg,stats,state)=>({line,msg,stats,state})
const tag=(d,x,y,z,s,c=ink,g,h=.51)=>d.tag(x,y,z,s,h,c===ink?paper:ink,c,g)
function lab(id,title,alias,intro,steps,code,formula,theory,example,quiz,params,sim,scene){
 const detail=theory.concat(example.map((s,i)=>'Bước '+(i+1)+'. '+s)).join('\n')
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),formula,detail,quiz,params,sim}
 models[id]=(d,p,k,{state:s})=>{
  d.view(0,35,1.04,14);d.base()
  const {name,label,min,max,step:inc}=params[0],v=p[name]
  const change=()=>d.set(name,v===max?min:v+inc,true)
  const next=()=>params[1]?d.set(params[1].name,params[1].options?(p[params[1].name]+1)%params[1].options.length:
   p[params[1].name]===params[1].max?params[1].min:p[params[1].name]+params[1].step,true):change()
  next.drag=dx=>d.set(name,v+dx*Math.max(inc,(max-min)/9.2),true)
  next.help='Kéo ngang đổi '+label+'. Chạm đổi '+(params[1]?.label||label)+'.'
  d.hint('Kéo núm vàng hoặc vật thể để đổi '+label+'. Chạm vật thể đổi '+(params[1]?.label||label)+'.')
  d.box(0,.16,2.18,10.22,.26,.69,ink)
  d.box(0,.31,2.18,9.43,.055,.105,ice)
  const handle=d.group(-4.6+9.2*(v-min)/(max-min),.52,2.18,{id:name,name:'Kéo ngang để chỉnh '+label,plane:'xy',click:change,drop:x=>d.set(name,min+(x+4.6)*(max-min)/9.2,true)})
  d.cyl(0,0,0,.42,.36,gold,handle);d.cyl(0,.2,0,.19,.06,paper,handle)
  tag(d,0,.07,2.95,label+' '+v,paper,null,.47)
  scene(d,p,k,s,next)
 }
}
function touch(click,x,id){return {name:click.help,id,click,plane:'xy',drop:X=>click.drag(X-x)}}
const row=n=>Array.from({length:n},(_,i)=>[9*(i/(n-1)-.5),-.75])
const diamond=[[-4.48,-.6],[0,-2.02],[0,.78],[4.48,-.6]]
// Endpoints, routers and colored forwarding links. Each moving envelope retains its ID.
function net(d,pts,names,edges,highlight,caption,click,hosts=[],routes=[]){
 tag(d,0,3.08,-2.03,caption,paper,null,.56)
 edges.forEach(([a,b,w],i)=>{
  const [x,z]=pts[a],[X,Z]=pts[b],c=routes.includes(i)?mint:ice
  d.line([x,.34,z],[X,.34,Z],.115,ink);d.line([x,.42,z],[X,.42,Z],.055,c)
  if(w!=null)tag(d,(x+X)/2,.84,(z+Z)/2,w,c,null,.44)
 })
 pts.forEach(([x,z],i)=>{
  const c=highlight.includes(i)?gold:blue,g=d.group(x,.05,z,touch(click,x,'dev'+i))
  if(hosts.includes(i)){
   d.box(0,.13,0,1.22,.2,.75,ink,g);d.box(0,.6,0,.23,.8,.2,ice,g)
   d.box(0,.93,0,1.63,1.09,.23,ink,g);d.box(0,.93,.128,1.46,.88,.05,c,g)
   d.box(0,.93,.17,.84,.105,.04,paper,g)
  }else{
   d.cyl(0,.2,0,.79,.36,ink,g);d.cyl(0,.52,0,.82,.32,c,g)
   d.cyl(0,.72,0,.69,.09,ink,g)
   for(const j of [-1,0,1])d.box(.26*j,.5,.77,.13,.12,.08,paper,g)
   d.box(0,.8,0,.89,.05,.14,paper,g);d.box(0,.8,0,.14,.05,.89,paper,g)
  }
  tag(d,0,hosts.includes(i)?1.94:1.4,0,names[i],c,g,.49)
 })
 highlight.forEach((v,i)=>{
  const [x,z]=pts[v],g=d.group(x,1,z+.9,touch(click,x,'ip'+i))
  d.box(0,0,0,.77,.52,.29,gold,g)
  for(const sign of [-1,1])d.line([sign*.34,.21,.152],[0,-.035,.152],.026,ink,g)
 })
}
function strip(d,i,start,w,text,c,click,h=.6,z=-.92){
 const g=d.group(start+w/2,0,z,touch(click,start+w/2,'block'+i))
 d.box(0,h/2,0,Math.max(.04,w-.042),h,1.18,c,g)
 tag(d,0,h+.49,0,text,ink,g,.46)
}
lab(306,'Chia mạng VLSM','IPv4 subnet mask variable length CIDR mặt nạ',
 'Một phòng cần 50 máy, phòng khác chỉ cần 12. Làm sao chia một /24 mà không cấp hai khối cùng cỡ?',
 'Xếp nhu cầu từ lớn đến nhỏ.|Dành hai địa chỉ trong mỗi mạng.|Cấp khối căn đúng biên.',
 'sort_desc(hosts)|size = 2^ceil(log₂(H+2))|prefix = 32 − log₂(size)|base += size',
 'S = 2^⌈log₂(H+2)⌉     p = 32 − log₂ S\nMạng [b, b+S−1] cần b mod S = 0',
 ['VLSM cho phép từng mạng con dùng một mặt nạ riêng. H đếm mọi giao diện cần địa chỉ, kể cả cổng của bộ định tuyến. Mô hình dùng LAN IPv4 thông thường, dành địa chỉ đầu cho mạng và cuối cho quảng bá.',
 'Trong khối 192.0.2.0/24 ban đầu trống, cấp từ lớn đến nhỏ giúp mỗi khối tiếp theo nằm đúng biên lũy thừa hai. Nếu tổng vượt 256 địa chỉ thì cần đổi khối cha. Liên kết /31 có quy tắc khác theo RFC 3021.'],
 ['Với 50, 25, 12 giao diện, làm tròn 52, 27, 14 lên thành 64, 32, 16 địa chỉ.','Cấp 192.0.2.0/26, 192.0.2.64/27 và 192.0.2.96/28. Mạng cuối dùng các địa chỉ .97 đến .110.','Tổng chiếm 112, còn 256−112 = 144 địa chỉ. Vùng trống có thể biểu diễn bằng .112/28 và .128/25.'],
 ['LAN 31 giao diện cần tiền tố dài nhất nào?',['/27','/26','/25'],1,'/27 chỉ có 30 địa chỉ dùng được. /26 có 62.'],
 [num('a','Máy A',50,8,122),num('b','Máy B',25,15,56)],({a,b})=>{
 const list=[a,b,12].map((n,i)=>({n,id:'ABC'[i]})).sort((x,y)=>y.n-x.n)
 let used=0
 const f=[],blocks=[],emit=(l,m,caption)=>f.push(step(l,m,['Đã cấp '+used,'Còn '+(256-used)],{blocks:[...blocks],used,caption}))
 emit(0,'Sắp theo số giao diện, bắt đầu tại 192.0.2.0.',list.map(t=>t.id+' · '+t.n).join('    '))
 for(const {n,id} of list){
  const size=2**Math.ceil(Math.log2(n+2)),p=32-Math.log2(size)
  emit(1,id+' cần '+(n+2)+' địa chỉ kể cả mạng và quảng bá.',id+'   '+n+' + 2 → '+size)
  emit(2,'Khối '+id+' có '+(size-2)+' địa chỉ dùng được, từ .'+(used+1)+' tới .'+(used+size-2)+'.','192.0.2.'+used+'/'+p)
  blocks.push({id,start:used,size,p})
  used+=size
  emit(3,'Đã cấp '+used+' địa chỉ. Đầu vùng trống là .'+used+'.','Còn '+(256-used)+' địa chỉ')
 }
 return f
},(d,p,k,s,click)=>{
 tag(d,0,2.75,-2,s.caption,paper)
 d.box(0,.15,-.41,10.7,.28,1.95,ink)
 s.blocks.forEach(({start,size,id,p},i)=>{
  const x=-5.3+10.6*start/256,w=size*10.6/256,c=[blue,mint,gold][i]
  const g=d.group(x+w/2,.59,-.41,touch(click,x+w/2,'khối'+i))
  d.box(0,0,0,w-.03,.63,1.73,c,g);tag(d,0,.76,0,id,c,g)
  tag(d,3.65*(i-1),.54,1.08,id+'  .'+start+'/'+p,c)
 })
 if(!s.blocks.length)strip(d,0,-5.3,10.6,'192.0.2.0/24',ice,click,.92,-.41)
})
lab(307,'Gộp tuyến CIDR','supernet route aggregation summarization định tuyến',
 'Hai tuyến /26 liền nhau có luôn gộp được thành một /25 chính xác?',
 'Viết octet cuối ở dạng bit.|Đếm số bit đầu trùng nhau.|Kiểm tra cả phần bị phủ thêm.',
 'x = a XOR b|p = min(26, 32 − bitlen(x))|S = 2^(32−p)|base = floor(a/S) × S',
 'p = min(26, 32−bitlen(a XOR b))\nSố địa chỉ phủ thêm = 2^(32−p) − 128',
 ['CIDR gom những mạng có cùng phần đầu thành một tiền tố. Ở đây hai mạng /26 khác nhau thuộc 192.0.2.0/24, mỗi mạng có 64 địa chỉ. Phép XOR chỉ cần xét octet cuối vì 24 bit đầu giống nhau.',
 'Một tuyến tóm tắt có thể phủ cả khoảng trống. Chỉ thay hai tuyến cùng chặng kế tiếp bằng một tuyến khi đã xét khả năng tiếp cận toàn bộ vùng phủ. Mô hình đòi hỏi vùng phủ khớp chính xác.'],
 ['Chọn .64/26 và .128/26. Hai khối kề nhau nhưng octet cuối bắt đầu bằng 01 và 10.','64 XOR 128 = 192 = 11000000₂. Độ dài phần khác nhau là 8, suy ra p = 24.','Khối .0/24 chứa thêm 256−128 = 128 địa chỉ. Giữ hai tuyến để tránh phủ thừa.'],
 ['.128/26 và .192/26 gộp chính xác thành gì?',['.0/24','.64/25','.128/25'],2,'Hai khối có cùng 25 bit đầu và phủ .128–.255.'],
 [num('first','Khối đầu',1,0,2)],({first})=>{
 const a=first*64,b=a+64,x=a^b,p=Math.clz32(x),size=2**(32-p),base=Math.floor(a/size)*size,extra=size-128
 return [a+' XOR '+b+' = '+x+'.','Có '+p+' bit đầu chung trong hai địa chỉ mạng.','Tiền tố bao trùm có '+size+' địa chỉ.',extra?'Phủ thừa '+extra+' địa chỉ nên giữ hai tuyến.':'Gộp chính xác thành 192.0.2.'+base+'/'+p+'.'].map((m,i)=>step(i,m,['Khối .'+a,'Khối .'+b,i>1?'Phủ '+size:'Mỗi khối 64'],{p,base,size,extra,x}))
},(d,{first},k,s,click)=>{
 tag(d,0,3,-2,k?'Tiền tố chung /'+s.p:'XOR = '+s.x.toString(2).padStart(8,'0'),paper)
 for(let i=0;i<4;i++)strip(d,i,-5.2+2.6*i,2.6,'.'+(i*64)+'/26',[first,first+1].includes(i)?mint:ice,click,1,-1.32)
 if(k>=2)strip(d,4,-5.2+s.base*10.4/256,s.size*10.4/256,'.'+s.base+'/'+s.p,s.extra?red:gold,click,.53,.87)
})
lab(308,'Chọn tiền tố dài nhất','LPM longest prefix match FIB forwarding chuyển tiếp',
 'Một gói đồng thời khớp ba tuyến. Bộ định tuyến chọn cổng nào để chuyển tiếp?',
 'Đối chiếu địa chỉ với từng mạng.|Giữ tuyến khớp cụ thể nhất.|Đưa gói ra cổng đã chọn.',
 'best = default|for route in FIB:|  if match and p > best.p: best = route|forward(best.port)',
 'Khớp nếu (đích AND mặt nạ) = địa chỉ mạng\np* = max{p của các tuyến khớp}',
 ['Bảng chuyển tiếp FIB chứa các tiền tố và chặng kế tiếp. Tuyến mặc định /0 khớp mọi đích. Khi đã có tuyến cụ thể hơn, giá trị metric của /0 không làm nó được ưu tiên hơn tuyến đó.',
 'Mô hình duyệt tuyến tính để thấy từng phép thử. Phần cứng có thể dùng TCAM hoặc cây tiền tố. Các tuyến cùng tiền tố đã được chọn trước khi đưa vào FIB.'],
 ['Xét 192.0.2.203 với các tuyến mặc định, 192.0.2.0/24, .128/25 và .192/26.','203 AND 128 = 128. Tiếp tục 203 AND 192 = 192 nên cả /25 và /26 đều khớp.','26 lớn nhất nên đi cổng D. Nếu đích là .140 thì cổng C của /25 thắng.'],
 ['Đích .100 chỉ khớp /0 và /24. Chọn tuyến nào?',['/24','/0','Chia đều'],0,'/24 cụ thể hơn /0.'],
 [num('ip','Octet cuối',203,1,254)],({ip})=>{
 const prefix=[0,24,25,26],mask=[0,0,128,192],f=[]
 let best=0
 const add=(l,m,i)=>f.push(step(l,m,['Đích .'+ip,'Giữ /'+prefix[best],'Cổng '+'ABCD'[best]],{best,i}))
 add(0,'Dùng tuyến mặc định nếu không có tuyến cụ thể.',0)
 for(let i=1;i<=3;i++){
  const x=ip&mask[i]
  add(1,'/'+prefix[i]+' có mặt nạ cuối '+mask[i]+'. '+ip+' AND '+mask[i]+' = '+x+'.',i)
  if(x===mask[i])best=i
  add(2,best===i?'Khớp .'+x+' và dài hơn. Cập nhật tuyến.':'Không khớp .'+mask[i]+'. Giữ tuyến trước.',i)
 }
 add(3,'Chuyển gói tới cổng '+'ABCD'[best]+' theo /'+prefix[best]+'.',best)
 return f
},(d,p,k,s,click)=>{
 tag(d,0,2.82,-2,'192.0.2.'+p.ip+'   ·   '+p.ip.toString(2).padStart(8,'0'),paper)
 ;['A  /0','B  .0/24','C  .128/25','D  .192/26'].forEach((t,i)=>{
  strip(d,i,-5.4+2.7*i,2.7,t,s.best===i?mint:i===s.i?gold:ice,click,s.i===i?1.54:.76,-1)
 })
 const g=d.group(2.7*(s.best-1.5),.54,.88,touch(click,2.7*(s.best-1.5),'packet'))
 d.box(0,0,0,1.39,.65,.78,gold,g);tag(d,0,.02,.45,'→ '+'ABCD'[s.best],ink,g)
})
lab(309,'ARP và cổng mặc định','Address Resolution Protocol MAC gateway broadcast',
 'Máy .20 muốn gửi sang mạng khác. Vì sao địa chỉ MAC đích lại là của cổng mặc định?',
 'So hai địa chỉ mạng /25.|Tra bộ nhớ ARP của chặng kế.|Đóng khung tới MAC tìm được.',
 'local = (dst AND 128) == 0|hop = local ? dst : 1|if miss: ARP request, reply|send(frame(mac[hop], ip(dst)))',
 'Mạng LAN = 192.0.2.0/25\nIP cần phân giải = IP đích nếu cùng mạng, ngược lại là IP gateway',
 ['ARP theo RFC 826 ánh xạ IPv4 chặng kế sang địa chỉ phần cứng trong cùng miền quảng bá. Bản tin hỏi dùng MAC quảng bá. Chủ địa chỉ thường trả lời riêng cho máy hỏi.',
 'Mô hình có máy nguồn .20 và gateway .1. MAC được rút gọn thành ký hiệu G hoặc H. Khi qua router, khung cũ bị tháo bỏ và địa chỉ lớp liên kết được thay cho chặng mới.'],
 ['Máy 192.0.2.20/25 gửi tới .160. Tính 20 AND 128 = 0, còn 160 AND 128 = 128.','Hai mạng khác nhau. Bỏ qua tuyến đặc biệt, chọn gateway .1 rồi hỏi ai giữ .1.','Nhận MAC G, ghi cặp .1 → G. Khung gửi tới G nhưng IP đích vẫn là .160.'],
 ['Đích .70 cùng LAN, cần hỏi MAC của ai?',['Máy .70','Gateway .1','Máy .20'],0,'Cả .20 và .70 thuộc .0/25.'],
 [num('dst','IP đích',160,25,250,5),pick('hit','Cache','Trống','Đã lưu')],({dst,hit})=>{
 const local=dst<128,hop=local?dst:1,to=local?1:2,f=[]
 const add=(l,m,t,n)=>f.push(step(l,m,['IP .'+dst,'ARP .'+hop,hit?'Đã lưu':'Tra mới'],{hop,t,n,local}))
 add(0,dst+' AND 128 = '+(dst&128)+'. '+(local?'Cùng LAN.':'Khác LAN.'),'Nguồn .20/25',[0])
 add(1,'Tra địa chỉ MAC ứng với .'+hop+'.',hit?'Có trong cache':'Cache trống',[0])
 if(!hit){
  add(2,'Quảng bá trong LAN để hỏi ai giữ .'+hop+'.','ARP Request',[1,2])
  add(2,'Chủ địa chỉ trả lời máy .20 bằng khung unicast.','ARP Reply · '+(local?'H':'G')+' → .20',[0])
 }
 add(3,'Gửi khung tới MAC '+(local?'H':'G')+', gói bên trong mang IP đích .'+dst+'.','IP .'+dst+'   ·   MAC '+(local?'H':'G'),[to])
 return f
},(d,p,k,s,c)=>net(d,[[-4,-.5],[3,-2],[3,.87]],['.20',s.local?'.'+p.dst+' · H':'Máy LAN','.1 · G'],[[0,1],[0,2]],s.n,s.t,c,[0,1]))
lab(310,'DHCP và thời hạn thuê','DHCPv4 DORA Discover Offer Request ACK T1 T2 lease',
 'Máy mới chưa có địa chỉ IPv4. Khi nào máy được dùng địa chỉ và khi nào phải xin gia hạn?',
 'Theo dõi bốn bản tin DORA.|Tính T1 và T2 kể từ ACK.|Thử cho máy chủ ngừng trả lời.',
 'DISCOVER → OFFER|REQUEST → ACK|T1 = L/2|T2 = 7L/8|if expired: stop_using_IP()',
 'Mặc định T₁ = 0,5L     T₂ = 0,875L\nThời gian từ T₂ tới hết hạn = L/8',
 ['DHCPv4 dùng UDP 68 ở máy khách và 67 ở máy chủ. Sau DISCOVER, máy nhận OFFER, phát REQUEST chọn đề nghị rồi nhận ACK. DHCP có thể cấp cả mặt nạ, gateway và DNS.',
 'Theo RFC 2131, nếu không được chỉ định khác, máy thử gia hạn đơn hướng ở T1. Chưa thành công đến T2 thì phát quảng bá tìm máy chủ có thể gia hạn. Mô hình bỏ qua dao động ngẫu nhiên của đồng hồ và độ trễ trao đổi.'],
 ['ACK xác nhận thuê .42 trong 8 giờ. Lấy thời điểm bắt đầu là 0.','T1 = 8/2 = 4 giờ. Không được trả lời thì tới T2 = 7×8/8 = 7 giờ chuyển sang quảng bá.','Còn 8−7 = 1 giờ. Nếu vẫn không có ACK, máy dừng dùng .42 khi hết hạn.'],
 ['L = 16 giờ, T2 mặc định là bao nhiêu?',['8 giờ','12 giờ','14 giờ'],2,'16 × 7/8 = 14 giờ.'],
 [num('L','Thuê (giờ)',8,8,48,8),pick('ok','Gia hạn','Im lặng','ACK ở T1')],({L,ok})=>{
 const T1=L/2,T2=7*L/8,f=[]
 const add=(l,t,n,m,time=0)=>f.push(step(l,m,['Giờ '+time,'T1 '+T1,'T2 '+T2],{n,t,T1,T2,time,expired:time===L}))
 add(0,'DISCOVER',[1],'Máy chưa có IP, phát quảng bá tìm dịch vụ.')
 add(0,'OFFER',[0],'Máy chủ đề nghị 192.0.2.42.')
 add(1,'REQUEST',[1],'Máy khách chọn đề nghị .42.')
 add(1,'ACK · '+L+' giờ',[0],'Máy chủ xác nhận. Bắt đầu tính thời hạn thuê.')
 add(2,'RENEW · '+T1+'h',[1],'T1 = '+L+'/2. Gửi REQUEST tới máy chủ đã cấp.',T1)
 if(ok)add(2,'ACK · đã gia hạn',[0],'ACK mới. Với cùng kỳ thuê, hết hạn mới ở giờ '+(T1+L)+'.',T1)
 else{
  add(3,'REBIND · '+T2+'h',[1],'T2 = 7×'+L+'/8. Phát REQUEST quảng bá.',T2)
  add(4,'Hết hạn · '+L+'h',[],'Không có ACK. Dừng dùng địa chỉ và tìm lại máy chủ.',L)
 }
 return f
},(d,p,k,s,c)=>{
 net(d,row(2),['Máy khách','DHCP'],[[0,1,s.time+' / '+p.L+' h']],s.n,s.t,c,[0])
 // Mark renewal, rebinding and expiry on the actual lease timeline.
 const x=t=>-4.6+9.2*t/p.L
 for(const [start,end,color] of [[0,s.T1,mint],[s.T1,s.T2,gold],[s.T2,p.L,red]]){
  d.box((x(start)+x(end))/2,.14,1.01,x(end)-x(start),.21,.42,color)
 }
 for(const t of [0,s.T1,s.T2,p.L])tag(d,x(t),.77,.69,t+'h',ink,null,.4)
 const cursor=d.group(x(s.time),.55,1.01,touch(c,x(s.time),'time'))
 d.ball(0,0,0,.28,paper,cursor)
})
lab(311,'NAT và PAT','NAPT SNAT port translation masquerade ánh xạ cổng',
 'Hai máy dùng chung một địa chỉ IPv4 công cộng và cùng cổng nguồn. Router trả dữ liệu về đúng máy bằng cách nào?',
 'Ghi hai cặp IP và cổng riêng.|Cấp cổng ngoài khác nhau.|Tra ngược khi phản hồi đến.',
 'for host in [A,B]:|  pub_port = base + index|  map[pub_port] = host:5000|dst = map[reply_port]',
 'pᵢ = p₀ + i   với i ∈ {0,1}\nÁnh xạ ngược i = p_trả_về − p₀',
 ['PAT phân biệt nhiều luồng bằng địa chỉ và cổng. Hai máy 10.0.0.2 và .3 cùng mở TCP từ cổng 5000 tới cùng máy chủ. Cổng ngoài bắt đầu từ p₀ và được giả sử còn trống.',
 'Bộ dịch sửa địa chỉ, cổng và cập nhật các trường kiểm tra liên quan. Bảng tra thực tế còn phụ thuộc giao thức, chính sách ánh xạ, đầu xa và thời gian sống của trạng thái. Quy tắc cấp liên tiếp chỉ phục vụ ví dụ.'],
 ['Máy A dùng .2:5000, B dùng .3:5000, cùng đích 203.0.113.8:443.','PAT dùng 198.51.100.1 với hai cổng ngoài 40000 và 40001.','Phản hồi tới 40001 cho i = 40001−40000 = 1. Khôi phục đích 10.0.0.3:5000.'],
 ['Cùng ánh xạ, phản hồi về 40000 đi đâu?',['B','A','Cả hai'],1,'Chỉ mục 0 ứng với A.'],
 [num('base','Cổng gốc',40000,30000,50000,1000),pick('reply','Trả về','B','A')],({base,reply})=>{
 const table=new Map(),f=[],add=(l,n,t,m,extra={})=>f.push(step(l,m,
  ['A '+(table.has(base)?base:'—'),'B '+(table.has(base+1)?base+1:'—')],{n,t,ports:[...table.keys()],...extra}))
 for(const i of [0,1]){
  const name='AB'[i],outside=base+i
  add(0,i?3:0,name+' · .'+(2+i)+':5000','Máy '+name+' gửi từ cổng 5000 tới máy chủ cổng 443.')
  add(1,1,name+' → '+outside,'Chọn cổng ngoài '+base+' + '+i+' = '+outside+'.')
  table.set(outside,i)
  add(2,2,'Nguồn ngoài '+outside,'Lưu ánh xạ và chuyển tiếp tới máy chủ.')
 }
 const port=base+(reply?0:1),i=table.get(port)
 add(3,1,'Đích ngoài '+port,'Máy chủ phản hồi về 198.51.100.1:'+port+'. Tra bảng PAT.')
 add(3,i?3:0,'→ 10.0.0.'+(2+i)+':5000',port+' − '+base+' = '+i+'. Chuyển tới '+'AB'[i]+'.',{port,i})
 return f
},(d,p,k,s,c)=>net(d,[[-4,-2],[0,-.7],[4,-.7],[-4,.82]],['A','PAT','Web','B'],[[0,1,s.ports[0]??'—'],[3,1,s.ports[1]??'—'],[1,2,443]],[s.n],s.t,c,[0,3]))
lab(312,'Phân mảnh IPv4','fragmentation offset MTU DF MF datagram reassembly',
 'Một datagram dài hơn MTU. Theo dõi vị trí từng mảnh và vì sao offset phải tính theo đơn vị 8 byte.',
 'Trừ 20 byte đầu IPv4.|Làm tròn tải mảnh xuống bội 8.|Đánh số offset và cờ MF.',
 'B = floor((MTU−20)/8) × 8|if DF and too_large: reject|payload = min(B, remaining)|offset = sent/8|MF = (remaining > payload)',
 'B = 8⌊(MTU−20)/8⌋     offset = byte đầu / 8\nTổng byte sau chia = tải + 20 × số mảnh',
 ['MTU giới hạn toàn bộ gói IP trên một liên kết. Khi DF = 0, các mảnh không phải mảnh cuối phải có tải chia hết cho 8. Mỗi mảnh có đầu riêng, cùng Identification và MF cho biết còn mảnh phía sau.',
 'Đích ghép lại theo offset. Mô hình cố định tải 3980 byte, không có tùy chọn. Khi DF = 1 và vượt MTU, router bỏ gói và thường gửi ICMP cần phân mảnh. Router IPv6 không phân mảnh gói đang chuyển tiếp.'],
 ['Tổng dài 4000, MTU 1500. Tải gốc 3980. Tải tối đa mỗi mảnh là 8×⌊1480/8⌋ = 1480.','Chia 1480, 1480, 1020. Offset lần lượt là 0, 185, 370. Cờ MF bằng 1, 1, 0.','Độ dài từng gói là 1500, 1500, 1040. Tổng 4040 byte, tăng 40 byte do hai đầu bổ sung.'],
 ['Mảnh bắt đầu ở byte 1200 có offset nào?',['1200','150','148'],1,'1200/8 = 150.'],
 [num('mtu','MTU',1500,1000,1600,50),pick('df','DF','0 · Cho chia','1 · Cấm')],({mtu,df})=>{
 const B=8*Math.floor((mtu-20)/8),f=[],parts=[]
 let sent=0
 const add=(l,m,t)=>f.push(step(l,m,['Tải '+sent,'Mảnh '+parts.length,'MTU '+mtu],{B,parts:parts.slice(),sent,t}))
 add(0,'8 × ⌊('+mtu+'−20)/8⌋ = '+B+' byte.','Tải ban đầu · 3980 B')
 if(df)add(1,'Gói 4000 byte vượt MTU và DF = 1. Trả ICMP type 3 code 4.','DF · bỏ gói')
 else while(sent<3980){
  const size=Math.min(B,3980-sent),off=sent/8,mf=+(sent+size<3980)
  add(2,'Chọn min('+B+', '+(3980-sent)+') = '+size+'.','Mảnh '+(parts.length+1)+' · '+size+' B')
  parts.push({size,off,mf});sent+=size
  add(3,'Offset = '+(sent-size)+' / 8 = '+off+'.','Offset '+off)
  add(4,'MF = '+mf+'. Đã phát '+(sent+20*parts.length)+' byte cả đầu IPv4.',mf?'Còn '+(3980-sent)+' B':'Tổng '+(sent+20*parts.length)+' B')
 }
 return f
},(d,p,k,s,c)=>{
 tag(d,0,3,-2,s.t,paper)
 strip(d,0,-5.2,10.4,'3980 B',p.df?red:blue,c,.84,-1.52)
 s.parts.forEach(({size,off,mf},i)=>{
  const n=Math.ceil(3980/s.B),slot=10.4/n,x=-5.2+i*slot
  strip(d,i+1,x,slot,size+' B',mf?gold:mint,c,.58,.49)
  tag(d,x+slot/2,.48,.83,'+'+off,ink,null,.43)
 })
})
lab(313,'TTL và ICMP','time exceeded hop limit ping echo request reply',
 'Với ba router nối tiếp, TTL bao nhiêu để một gói ICMP Echo đến được đích?',
 'Đặt TTL ở máy nguồn.|Mỗi router trừ một đơn vị.|Phân biệt hết TTL và tới đích.',
 'ttl = initial|for router in path:|  ttl -= 1|  if ttl == 0: Time Exceeded|destination: Echo Reply',
 'Qua h router còn TTL = T₀ − h\nCần T₀ ≥ h+1 để giao tới đích',
 ['TTL của IPv4 giới hạn tuổi thọ gói khi có vòng lặp. Mỗi router chuyển tiếp giảm TTL ít nhất một, mô hình giảm đúng một. Máy đích xử lý gói gửi cho chính nó mà không chuyển tiếp.',
 'Router loại gói hết TTL và thường gửi ICMP Time Exceeded loại 11. Máy đích có thể gửi Echo Reply loại 0. Phản hồi là gói mới với TTL riêng. Không thấy phản hồi cũng có thể do lọc hoặc giới hạn ICMP.'],
 ['Gửi Echo Request với TTL = 3 qua R1, R2, R3. R1 còn 2, R2 còn 1.','Tại R3, 1−1 = 0. R3 loại gói, sinh Time Exceeded.','Đặt TTL = 4. Sau R3 còn 1 nên máy đích nhận được và có thể phản hồi.'],
 ['TTL = 2, nút nào loại gói?',['R1','R2','Đích'],1,'R1 giảm còn 1. R2 giảm còn 0.'],
 [num('ttl','TTL đầu',3,1,6)],({ttl})=>{
 const f=[],add=(l,m,n,t)=>f.push(step(l,m,['TTL '+ttl,'Vị trí '+n],{n,t,ttl}))
 add(0,'Máy nguồn gửi Echo Request.',0,'ICMP 8')
 for(let i=1;i<=3;i++){
  add(1,'Gói tới R'+i+' với TTL = '+ttl+'.',i,'TTL '+ttl);ttl--
  add(2,'R'+i+' trừ 1, còn '+ttl+'.',i,'TTL '+ttl)
  if(!ttl){add(3,'R'+i+' bỏ gói và báo hết thời gian cho nguồn.',i,'ICMP 11 · R'+i);return f}
 }
 add(4,'Đích nhận Echo Request và tạo phản hồi mới.',4,'ICMP 0 · Echo Reply')
 return f
},(d,p,k,s,c)=>net(d,row(5),['Nguồn','R1','R2','R3','Đích'],[[0,1],[1,2],[2,3],[3,4]],[s.n],s.t,c,[0,4]))
lab(314,'Địa chỉ IPv6 và SLAAC','RA router advertisement autoconfiguration prefix IID DAD',
 'Máy nhận một tiền tố /64. Ghép định danh giao diện vào đâu trong địa chỉ 128 bit?',
 'Nhận RA cho phép tự cấu hình.|Ghép 64 bit tiền tố với IID.|Kiểm tra trùng trước khi dùng.',
 'if A and length == 64:|  tentative = prefix ∥ IID|  DAD(tentative)|  if unique: assign()',
 '128 bit = 8 × 16 bit = 64 bit mạng + 64 bit IID\nĐịa chỉ = P × 2⁶⁴ + IID với P là 64 bit đầu',
 ['Theo RFC 4862, SLAAC dùng thông tin tiền tố do router quảng bá. Trên Ethernet, ví dụ xét tiền tố hợp lệ /64 có cờ A bật. Định danh giao diện IID có thể được tạo ổn định hoặc tạm thời. Byte thấp nhất được thay đổi ở đây để dễ theo dõi.',
 'Địa chỉ tạm xét phải qua kiểm tra trùng DAD bằng Neighbor Discovery trước khi dùng bình thường. Một chuỗi nhóm toàn 0 liên tiếp có thể viết thành :: một lần. Router mặc định được học từ RA, không suy từ giá trị tiền tố.'],
 ['Nhận 2001:db8:12:7::/64. Bốn nhóm đầu chiếm 4×16 = 64 bit.','Giả sử IID = 42. Trong hệ 16, 42 = 2×16+10 = 2a. Bốn nhóm sau là 0:0:0:2a.','Rút gọn thành 2001:db8:12:7::2a. Nếu DAD kết thúc không phát hiện trùng thì dùng địa chỉ.'],
 ['IID = 31 viết theo hệ 16 là gì?',['31','1e','1f'],2,'31 = 1×16 + 15, chữ f ứng với 15.'],
 [num('iid','IID',42,1,255),pick('dup','DAD','Duy nhất','Trùng')],({iid,dup})=>{
 const addr='2001:db8:12:7::'+hex(iid)
 return ['RA mang tiền tố /64 với A = 1.','Đổi '+iid+' thành '+hex(iid)+' hệ 16. Ghép thành '+addr+'.','Gửi NS kiểm tra địa chỉ đang tạm xét.',dup?'Phát hiện trùng. Không gán địa chỉ này.':'DAD hoàn tất. Gán '+addr+'.'].map((m,i)=>step(i,m,['Mạng 64 bit','IID '+iid],{addr,assigned:i===3&&!dup}))
},(d,p,k,s,c)=>{
 tag(d,0,3,-2,k?s.addr:'2001:db8:12:7::/64',paper)
 ;['2001','db8','12','7','0','0','0',hex(p.iid)].forEach((v,i)=>strip(d,i,-5.36+i*1.34,1.34,i<4||k?v:'?',i<4?blue:!k?ice:k===3?p.dup?red:mint:gold,c,1.26,-.94))
 tag(d,-2.68,.69,.92,'64 bit · RA',ice);tag(d,2.68,.69,.92,['IID','Ghép IID','DAD …',p.dup?'Trùng':'Đã gán'][k],ice)
})
lab(315,'NDP và tìm láng giềng','IPv6 neighbor discovery NS NA ICMPv6 solicited node multicast',
 'IPv6 tìm địa chỉ lớp liên kết mà không phát quảng bá tới mọi máy trong LAN như thế nào?',
 'Lấy 24 bit cuối địa chỉ đích.|Ghép tiền tố multicast của NS.|Nhận NA và lưu láng giềng.',
 'suffix = dst AND 0xffffff|group = ff02::1:ff00:0/104 ∥ suffix|send_NS(group, dst)|cache[dst] = NA.mac',
 'Độ dài nhóm = 104 + 24 = 128 bit\nMAC Ethernet đích của NS = 33:33:ff:xx:yy:zz',
 ['Khi cần tìm MAC của một láng giềng, NDP theo RFC 4861 dùng ICMPv6 Neighbor Solicitation (NS). Nhóm solicited-node chỉ phụ thuộc 24 bit cuối nên nhiều địa chỉ có thể cùng tham gia.',
 'Mọi thành viên nhận NS đều phải xét trường Target Address đầy đủ. Trong ví dụ, máy đã có IPv6 nguồn và đúng chủ địa chỉ gửi Neighbor Advertisement (NA) đơn hướng về máy hỏi. DAD dùng quy tắc khác.'],
 ['Đích 2001:db8::ab:cd2a có 24 bit cuối ab cd 2a.','Ghép vào ff02::1:ff00:0/104 được ff02::1:ffab:cd2a. Lấy 32 bit cuối của nhóm để suy MAC 33:33:ff:ab:cd:2a.','Nếu có hai máy cùng hậu tố thì cả hai nhận NS, nhưng chỉ chủ địa chỉ đầy đủ trả NA.'],
 ['Có bao nhiêu bit lấy từ đích để lập nhóm NS?',['24','32','64'],0,'128−104 = 24 bit.'],
 [num('low','Byte cuối',42,1,255),pick('shared','Nhóm','Chung hậu tố','Riêng')],({low,shared})=>{
 const v=hex(low).padStart(2,'0'),group='ff02::1:ffab:cd'+v,mac='33:33:ff:ab:cd:'+v
 return ['Byte cuối '+low+' là '+v+' hệ 16. Giữ ab cd '+v+'.','Địa chỉ nhóm là '+group+'.','NS dùng MAC '+mac+'. '+(shared?'Chỉ A nhận.':'A và B cùng nhận.'),'A khớp toàn bộ địa chỉ và trả NA. Lưu MAC của A.'].map((m,i)=>step(i,m,['NS 135','NA 136','Nhận '+(2-shared)],{group,mac,n:[[0],[0],shared?[1]:[1,2],[0]][i],t:['ab cd '+v,group,mac,'NA · A → nguồn'][i]}))
},(d,p,k,s,c)=>net(d,[[-4,-.5],[3,-2],[3,.89]],['Nguồn','A · …cd'+hex(p.low).padStart(2,'0'),p.shared?'B · khác':'B · cùng đuôi'],[[0,1],[0,2]],s.n,s.t,c,[0,1,2]))
lab(316,'RIP và Bellman–Ford','RIPv2 distance vector vector khoảng cách hop count',
 'Không biết toàn bộ sơ đồ, router A vẫn tính được số bước tới mạng X qua những láng giềng nào?',
 'Đặt khoảng cách ban đầu.|Trao đổi vector đồng bộ.|Cộng một rồi lấy nhỏ nhất.',
 'D = [16,16,16,1]|repeat until unchanged:|  D′[i] = min(16, D[j]+cost)|  D = D′',
 'Dᵢ(X) = min(16, minⱼ(cᵢⱼ + Dⱼ(X)))\n16 biểu diễn không tới được',
 ['RIPv2 theo RFC 2453 quảng bá khoảng cách, không quảng bá bản đồ đầy đủ. D nối trực tiếp tới X nên ghi 1. Các liên kết A–B, A–C và B–D có chi phí 1. C–D có metric cấu hình được.',
 'Mỗi vòng dùng bản sao bảng từ vòng trước để dễ quan sát. RIP thực tế trao đổi không đồng bộ, có cập nhật theo sự kiện và bộ định thời. Khi bằng nhau mô hình chọn B trước C.'],
 ['Ban đầu A, B, C đều giữ 16, còn D giữ 1. Đặt chi phí C–D bằng 3.','Vòng 1, B nhận 1+1 = 2, C nhận 3+1 = 4. A chưa thấy tuyến hữu hạn.','Vòng 2, A lấy min(1+2, 1+4) = 3 qua B. Vòng kế tiếp không đổi.'],
 ['D quảng bá 15, đường tới D tốn 1. Metric mới?',['14','15','16'],2,'15 + 1 chạm ngưỡng không tới được.'],
 [num('cost','Giá C–D',3,1,6),pick('down','B–D','Hoạt động','Đứt')],({cost,down})=>{
 const edges=[[0,1,1],[0,2,1],[1,3,down?16:1],[2,3,cost]]
 let dist=[16,16,16,1],round=0
 const f=[],emit=(l,m,active)=>f.push(step(l,m,['Vòng '+round,'A '+dist[0],'D 1'],{dist,round,active,edges}))
 emit(0,'Mạng X nối D. Các nút còn lại đánh dấu 16.',[3])
 for(;;){
  round++
  emit(1,'Dùng vector đầu vòng '+round+' từ các láng giềng.',[])
  const prev=dist
  dist=prev.map((v,i)=>Math.min(v,...edges.filter(([a,b])=>i===a||i===b).map(([a,b,c])=>c+prev[i===a?b:a])))
  const changed=[0,1,2].filter(i=>prev[i]!==dist[i])
  if(!changed.length)break
  emit(2,changed.map(i=>'ABC'[i]+' giảm từ '+prev[i]+' xuống '+dist[i]).join(', ')+'.',changed)
 }
 emit(3,'Hội tụ. A đi qua '+(dist[1]<=dist[2]?'B':'C')+' với metric '+dist[0]+'.',[0])
 return f
},(d,p,k,s,c)=>net(d,diamond,s.dist.map((x,i)=>'ABCD'[i]+' · '+x),s.edges.map(([a,b,w])=>[a,b,w===16?'×':w]),s.active,'RIP · vòng '+s.round,c))
lab(317,'RIP và poison reverse','split horizon đảo độc đếm đến vô cùng count to infinity loop',
 'Sau khi mất đường tới X, A có thể tin nhầm B còn đường dù chính B học từ A.',
 'Ngắt đường A tới X.|Cho B gửi bản tin cũ trước.|So sánh số lượt để cùng ghi 16.',
 'A = 16|advert = poison ? 16 : sender|receiver = min(16, advert+1)|repeat until A = B = 16',
 'Qua láng giềng j, D = min(16, 1 + Dⱼ)\nKhi trả về chính chặng đã học, quảng bá 16 nếu bật poison reverse.',
 ['Nếu B đi tới mạng X qua A, quảng bá chi phí hữu hạn ngược về A có thể tạo vòng hai nút. Split horizon bỏ tuyến khi gửi ngược, còn poison reverse gửi rõ giá trị không tới được.',
 'Mô hình cô lập hai láng giềng, giả sử B kịp gửi trước tin mất tuyến của A. Hai bên luân phiên cập nhật. Biện pháp này chặn vòng hai nút, nhưng chưa giải quyết mọi vòng có ba router trở lên.'],
 ['Trước sự cố A có giá 1, B qua A có giá 2. A mất tuyến và đặt 16.','Nếu B vẫn báo 2 thì A đổi thành 3, B đổi thành 4. Các giá trị tiếp tục tăng đến 16.','Nếu bật poison reverse, B báo 16 về A. A giữ 16 và báo lại 16, B lập tức loại tuyến.'],
 ['B qua A tới X với giá 5. B báo gì về A khi bật poison reverse?',['5','6','16'],2,'Tuyến dùng chính A nên B báo không tới được.'],
 [num('prior','Giá cũ A',1,1,12),pick('poison','Poison reverse','Tắt','Bật')],({prior,poison})=>{
 let a=16,b=prior+1,count=0
 const f=[],add=(l,m,t,n)=>f.push(step(l,m,['A '+a,'B '+b,'Tin '+count],{a,b,count,t,n}))
 add(0,'A mất đường tới X nhưng B còn giá '+b+' qua A.','X bị ngắt',[0])
 while(a<16||b<16){
  const toA=count%2===0,advert=poison?16:toA?b:a
  count++
  add(1,(toA?'B → A':'A → B')+' báo '+advert+'.','Quảng bá '+advert,[toA?1:0])
  const v=Math.min(16,advert+1)
  if(toA)a=v;else b=v
  add(2,'min(16, '+advert+'+1) = '+v+'.',(toA?'A':'B')+' ← '+v,[toA?0:1])
 }
 add(3,'Cả hai cùng ghi 16 sau '+count+' bản tin.','Không còn tuyến',[])
 return f
},(d,p,k,s,c)=>net(d,[[-.45,-.75],[4.3,-.75],[-4.45,-.75]],['A · '+s.a,'B · '+s.b,'X'],[[2,0,'×'],[0,1,'+1']],s.n,s.t,c))
lab(318,'OSPF và lan truyền LSA','link state advertisement LSDB flooding SPF Dijkstra',
 'Khi giá liên kết A–B đổi, các router đồng bộ bản đồ trước khi tính lại đường đi ra sao?',
 'Tăng số thứ tự LSA của A.|Chỉ phát tiếp bản mới hơn.|Tính SPF tới D từ bản đồ mới.',
 'seq[A] += 1|if newer: install and flood|else: ignore duplicate|SPF(A, D)',
 'Giá đường đi = Σ chi phí các cạnh\nd(A,D) = min(c_AB + 2, 2 + 3)',
 ['OSPF là giao thức trạng thái liên kết. Router-LSA mô tả các liên kết đi ra của một router. Trong một vùng, bản tin mới được phát tràn có kiểm soát để các cơ sở dữ liệu trạng thái liên kết (LSDB) hội tụ.',
 'Mô hình một vùng với các liên kết điểm tới điểm, chỉ xét LSA của A. Các bản có cùng tuổi và checksum tương ứng, so thứ tự phiên bản rút gọn. Bỏ qua xác nhận và bộ hẹn giờ SPF. Hai đường độc lập có thể cùng giá thấp nhất.'],
 ['A thay chi phí đi B từ 1 lên 6. Bản LSA số 8 thay số 7.','B và C nhận 8. D nhận qua B rồi gặp lại 8 qua C, chỉ cài một lần.','A tính qua B hết 6+2 = 8, qua C hết 2+3 = 5. Chọn A–C–D.'],
 ['Giá A–B = 3. Hai đường dài bao nhiêu?',['Cùng 5','3 và 5','5 và 6'],0,'3+2 = 2+3 = 5 nên có thể dùng ECMP.'],
 [num('ab','Giá A–B',6,1,9)],({ab})=>{
 const via=[ab+2,5],best=Math.min(...via),paths=via.flatMap((v,i)=>v===best?[i,i+2]:[])
 const version=[7,7,7,7],f=[]
 const add=(l,m,n,t,links=[])=>f.push(step(l,m,['LSA 8','Đã cài '+version.filter(x=>x===8).length],{version:[...version],n,t,links,best}))
 version[0]++
 add(0,'A tạo LSA phiên bản 8, giá đi B bằng '+ab+'.',[0],'A · LSA 8')
 for(const [a,b,e] of [[0,1,0],[0,2,1],[1,3,2],[2,3,3]]){
  const fresh=version[a]>version[b]
  version[b]=version[a]
  add(fresh?1:2,'ABCD'[b]+(fresh?' nhận 8 > 7, cập nhật LSDB.':' đã có phiên bản 8. Bỏ bản trùng.'),[b],'ABCD'[a]+' → '+'ABCD'[b],[e])
 }
 add(3,'SPF từ A. min('+via.join(', ')+') = '+best+'. '+(paths.length===4?'Hai đường bằng giá.':'Đi qua '+(paths[0]?'C':'B')+'.'),[3],'SPF · '+best,paths)
 return f
},(d,p,k,s,c)=>net(d,diamond,s.version.map((v,i)=>'ABCD'[i]+' · v'+v),[[0,1,p.ab],[0,2,2],[1,3,2],[2,3,3]],s.n,s.t,c,[],s.links))
lab(319,'BGP và chính sách liên miền','AS PATH local preference path vector eBGP loop',
 'Hai nhà mạng cùng đưa đường đến một tiền tố. Tại sao đường nhiều AS hơn vẫn có thể thắng?',
 'Loại đường chứa AS của mình.|Ưu tiên LOCAL_PREF cao.|Khi hòa, xét độ dài AS_PATH.',
 'valid = paths without own_AS|best = max(valid.LOCAL_PREF)|keep paths with best|choose shortest AS_PATH',
 'Khóa chọn = (LOCAL_PREF, −độ dài AS_PATH)\nLấy lớn nhất theo thứ tự từ điển trong các đường hợp lệ',
 ['BGP trao đổi thông tin tới tiền tố giữa các hệ tự trị AS. Khi gửi tuyến qua eBGP, AS thường thêm số hiệu của mình vào AS_PATH. Nếu thấy chính mình trong đường nhận được, mô hình loại bỏ để tránh lặp.',
 'LOCAL_PREF phản ánh chính sách nội bộ, ở đây gán khi nhập tuyến. Mô hình chỉ xét hai đường tới cùng một tiền tố, các điều kiện khác bằng nhau và không có AS_SET. Số AS không biểu diễn trực tiếp băng thông hay độ trễ.'],
 ['AS 64512 thấy đường B gồm 64513, 64515, 64516 với ưu tiên 120. Đường C gồm 64514, 64516 với ưu tiên 100.','Cả hai không chứa 64512. So 120 > 100 nên chọn B dù 3 > 2.','Nếu hạ ưu tiên B xuống 100, hai đường hòa ưu tiên. Khi đó C thắng vì ngắn hơn một AS.'],
 ['B chứa AS của mình và có ưu tiên 150. C hợp lệ có 100. Chọn gì?',['B','C','Chia đều'],1,'Loại đường lặp rồi mới so ưu tiên.'],
 [num('pref','Ưu tiên B',120,50,150,10),pick('loop','Đường B','Hợp lệ','Có vòng')],({pref,loop})=>{
 const win=!loop&&pref>100?1:2,best=loop?100:Math.max(pref,100)
 const t=['B · 64513 '+(loop?'64512':'64515')+' 64516','C · 64514 64516','LOCAL_PREF · '+best,'Chọn '+'ABC'[win]]
 return [loop?'Loại B vì AS_PATH chứa 64512.':'B không có AS 64512 nên hợp lệ.','C hợp lệ. Ưu tiên lớn nhất còn lại bằng '+best+'.',!loop&&pref===100?'Hòa ưu tiên, so độ dài 3 và 2.':'Chỉ còn một đường sau lọc ưu tiên.','AS 64512 chuyển tới 203.0.113.0/24 qua '+'ABC'[win]+'.'].map((m,i)=>step(i,m,['B '+pref,'C 100'],{win,t:t[i],n:i<2?i+1:win}))
},(d,p,k,s,c)=>net(d,diamond,['64512','B · 64513','C · 64514','64516'],[[0,1,p.pref],[0,2,100],[1,3,'3 AS'],[2,3,'2 AS']],[s.n],s.t,c,[],k===3?[s.win-1,s.win+1]:[]))
lab(320,'Chuyển mạch nhãn MPLS','label switched path LSP LFIB push swap pop shim',
 'Theo dõi nhãn thay đổi qua các trạm chuyển mạch mà địa chỉ IP đích vẫn giữ nguyên.',
 'Phân loại gói và đẩy nhãn.|Tra bảng LFIB để đổi nhãn.|Bóc nhãn trước router biên ra.',
 'push(outer)|swap(LFIB[outer])|pop()|forward_IP()',
 'Một mục nhãn = 20 + 3 + 1 + 8 = 32 bit\nKích thước = L_IP + 4 × số nhãn (byte)',
 ['Một mục MPLS gồm giá trị nhãn, trường lớp lưu lượng TC, bit đáy chồng S và TTL. Nhãn thường chỉ có ý nghĩa cục bộ. Hai liên kết liên tiếp có thể mang nhãn khác nhau cho cùng một lớp chuyển tiếp FEC.',
 'Router biên vào phân loại gói theo FEC rồi gắn nhãn. Trong lõi, bảng LFIB ánh xạ nhãn đến sang cổng ra và thao tác trên đỉnh chồng nhãn. Nếu có nhiều nhãn, bóc nhãn ngoài có thể để lộ một nhãn khác thay vì tiêu đề IP.',
 'Ví dụ dùng một nhãn trên đường đã thiết lập sẵn. Router áp chót bóc nhãn (PHP) nên biên ra nhận lại gói IP. Tra cứu nhãn không tự đảm bảo chất lượng dịch vụ. Cần tính cả phần tăng thêm khi kiểm tra MTU.'],
 ['Gói IP 1000 byte được đẩy nhãn 20. Kích thước mới 1000 + 32/8 = 1004 byte.','LFIB ánh xạ 20 → 120. Đổi nhãn nhưng vẫn chỉ có một mục, giữ nguyên 1004 byte.','Router áp chót bóc 4 byte. Biên ra nhận 1000 byte.'],
 ['Hai nhãn thêm bao nhiêu byte?',['4','8','20'],1,'Hai mục, mỗi mục 32 bit, là 64 bit tức 8 byte.'],
 [num('outer','Nhãn vào',20,16,30),num('size','Gói IP (B)',1000,500,1400,100)],({outer,size})=>{
 const table=new Map(Array.from({length:15},(_,i)=>[16+i,116+i]))
 const mapped=table.get(outer)
 return [outer,mapped,0,0].map((label,i)=>{
  const bytes=size+(label?4:0)
  return step(i,['Đẩy nhãn '+outer+'. Tăng 4 byte.','LFIB đổi '+outer+' thành '+mapped+'.','Bóc nhãn '+mapped+' ở trạm áp chót.','Giao gói IP dài '+size+' byte cho biên ra.'][i],['Nhãn '+(label||'—'),bytes+' B'],{label,bytes,mapped})
 })
},(d,p,k,s,c)=>{
 net(d,row(4),['Biên vào','Lõi','Áp chót','Biên ra'],[[0,1,p.outer],[1,2,s.mapped],[2,3,'IP']],[k],['PUSH','SWAP','POP','IP'][k]+' · '+s.bytes+' B',c)
 const g=d.group(0,.36,1.14,touch(c,0,'packet'))
 d.box(1.25,0,0,6.3,.48,.7,ice,g)
 tag(d,1.25,.09,.04,'IP · '+p.size+' B',ice,g)
 if(s.label){
  d.box(-3.17,0,0,2.49,.48,.7,gold,g)
  tag(d,-3.17,.09,.04,'#'+s.label+' · 4 B',gold,g,.43)
 }
})
lab(321,'Phát đa hướng và RPF','multicast reverse path forwarding cây nguồn PIM IGMP',
 'Router nhận cùng gói multicast từ hai hướng. Làm sao tránh phát lại một bản sao đi vòng?',
 'Tra đường ngược về nguồn.|So giao diện nhận với RPF.|Nhân bản cho các nhánh có người nghe.',
 'rpf = lookup(source)|if incoming != rpf: drop|out = joined − incoming|send_one_copy_per(out)',
 'K = 𝟙[cổng vào = cổng RPF] × số nhánh ra hợp lệ\nTổng tải phát trên các cổng ra = K × L',
 ['Với cây multicast theo nguồn (S,G), router tra giao diện dự kiến nhận dữ liệu từ nguồn S. Trong ví dụ, bảng định tuyến ngược chọn cổng A cố định. Bản đến từ B bị bỏ dù đích vẫn là cùng một nhóm G.',
 'Sau khi qua kiểm tra RPF, chỉ những giao diện trong danh sách chuyển tiếp mới nhận bản sao. Mô hình đã có sẵn trạng thái tham gia, bỏ qua thời gian dựng cây, cơ chế PIM và tín hiệu IGMP của máy nhận.'],
 ['Gói 1200 byte tới từ A. Cổng kỳ vọng cũng là A nên điều kiện RPF cho giá trị 1.','Hai nhánh có người nghe, K = 1×2 = 2. Router phát 2×1200 = 2400 byte trên hai cổng.','Bản cùng nội dung tới từ B cho K = 0×2 = 0. Router loại bản này.'],
 ['Nhận đúng RPF nhưng không còn nhánh ra. Gửi mấy bản?',['0','1','2'],0,'Không còn giao diện trong danh sách gửi.'],
 [num('joined','Nhánh ra',2,0,3),pick('bad','Cổng đến','A','B')],({joined,bad})=>{
 const count=bad?0:joined
 const nodes=Array.from({length:count},(_,i)=>i+3)
 const f=[]
 function add(line,msg,n,t,routes,sent=0){
  f.push(step(line,msg,['Nhánh '+joined,'Bản gửi '+sent],{count:sent,bytes:1200*sent,n,t,routes}))
 }
 add(0,'Tra nguồn, chọn A là đường ngược.',[0],'RPF · A',[0])
 add(1,bad?'Gói đến từ B, khác cổng A trong bảng.':'Gói đến từ A nên qua kiểm tra.',[bad],bad?'B ≠ A':'A = A',[bad])
 if(bad){
  add(1,'Sai RPF, loại gói. Không nhánh nào nhận bản sao.',[2],'Loại · B',[])
 }else{
  add(2,'Có '+joined+' nhánh hợp lệ ngoài cổng vào.',[2],'Nhánh '+joined,[0])
  add(3,'Phát '+count+' × 1200 = '+1200*count+' byte.',nodes,'Bản gửi '+count,nodes.map(v=>v-1),count)
 }
 return f
},(d,p,k,s,c)=>net(d,[[-4,-2],[-4,.67],[0,-.76],[2.86,-2.2],[4.92,-.58],[2.86,1]],['A','B','R','1','2','3'],[[0,2],[1,2],[2,3],[2,4],[2,5]],s.n,s.t,c,[],s.routes))
})()
