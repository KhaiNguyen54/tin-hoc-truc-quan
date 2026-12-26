// Tầng ứng dụng. Mỗi cảnh chỉ dựng trạng thái của bước đang xem.
;(()=>{
const ink='#133847',sky='#73c4eb',mint='#61d9ad',gold='#ffbf4e',red='#f77e69',paper='#fff5d7',purple='#b69bdd',blue='#3487bb'
const num=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const pick=(name,label,options,value=0)=>({name,label,options,value})
const fmt=n=>String(+n.toFixed(2)).replace('.',',')
const frame=(line,msg,stats,state)=>({line,msg,stats,state})
const tag=(d,x,y,z,t,c=ink,g,h=.49)=>d.tag(x,y,z,t,h,c===ink?paper:ink,c,g)
function lab(id,title,alias,intro,steps,code,formula,theory,worked,quiz,params,sim,model){
 const detail=[...theory,...worked.map((s,i)=>'Bước '+(i+1)+'. '+s)].join('\n')
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),formula,detail,quiz,params,sim}
 models[id]=(d,p,k,{state:s})=>{
  d.view(-5,28,1.24,14);d.base()
  const {name,label,min,max,step}=params[0],v=p[name]
  const x=-4.5+9*(v-min)/(max-min)
  d.box(0,.18,2.15,10,.32,.73,ink)
  d.box(0,.37,2.15,9.2,.05,.09,sky)
  for(let i=0;i<=(max-min)/step;i++)d.box(-4.5+9*i*step/(max-min),.38,2.35,.055,.04,.15,paper)
  const g=d.group(x,.56,2.15,{id:'tune',plane:'xy',name:'Kéo để đổi '+label,
   click:()=>d.set(name,v===max?min:v+step,true),drop:x=>d.set(name,min+(x+4.5)*(max-min)/9,true)})
  d.cyl(0,0,0,.41,.34,gold,g);d.cyl(0,.17,0,.19,.06,paper,g)
  tag(d,0,.1,3,label+' · '+fmt(v),paper)
  const op=params[1]
  if(op){
   const cycle=()=>d.set(op.name,op.options?(p[op.name]+1)%op.options.length:p[op.name]===op.max?op.min:p[op.name]+op.step,true)
   const key=d.group(4.16,.22,2.98,{name:'Đổi '+op.label,click:cycle})
   d.box(0,0,0,1.82,.45,.59,purple,key)
   tag(d,0,.08,.33,op.options?op.options[p[op.name]]:op.label+' '+p[op.name],purple,key,.4)
  }
  d.hint('Kéo núm vàng đổi '+label+'. '+(op?'Chạm phím tím đổi '+op.label+'. ':'')+'Chạm vật thể để xem bước tương ứng.')
  model(d,p,k,s)
 }
}
// A pair of workstations and a row per protocol exchange. The cursor follows the message direction.
function device(d,x,z,label,step,lit,pc=false){
 const g=d.group(x,0,z,{name:label,click:()=>d.jump(step)})
 const color=lit?gold:sky
 d.box(0,.13,0,1.65,.24,1.24,ink,g)
 if(pc){
  d.cyl(0,.6,0,.1,.9,paper,g);d.box(0,1.2,0,1.76,1.23,.28,ink,g)
  d.box(0,1.2,.17,1.54,1,.08,color,g)
  for(let i=0;i<3;i++)d.box(-.14,1.44-.24*i,.23,1-.2*i,.095,.04,ink,g)
 }else for(let i=0;i<3;i++){
  const y=.49+.47*i
  d.box(0,y,0,1.45,.43,1.05,color,g);d.box(-.23,y,.55,.76,.17,.08,ink,g)
  d.ball(.48,y,.54,.089,i===2?mint:paper,g)
 }
 tag(d,0,2.24,0,label,lit?gold:ink,g)
}
function exchanges(d,p,k,s){
 const {rows,left,right,info}=s
 device(d,-4.65,-.9,left,0,!s.dir&&!s.processing,true)
 device(d,4.65,-.9,right,rows.length-1,s.dir||s.processing)
 tag(d,0,4.23,-1.88,info,paper)
 const scale=Math.min(.72,3.09/rows.length)
 rows.forEach(([name,dir],i)=>{
  const y=2.94-i*scale,z=-1.97+i*scale*.64,c=i===k?gold:i<k?mint:blue
  const g=d.group(dir===null?(s.serverRow===i?1.98:-1.98):0,y,z,{name,click:()=>d.jump(i)})
  if(dir!==null){
   d.line([-3.64,0,0],[3.64,0,0],.05,c,g)
   for(const a of dir===2?[-3.6,3.6]:[dir?3.6:-3.6])
    for(const dy of [-.2,.2])d.line([a,0,0],[a*.9,dy,0],.065,c,g)
  }
  d.box(0,0,0,3.1,scale*.7,.27,c,g)
  tag(d,0,0,.2,name,i<=k?c:ink,g,Math.min(.49,scale*.93))
  if(i===k&&dir!==null){
   const t=d.group(dir===1||dir===true?2.7:-2.7,y,z,{id:'wire'})
   d.box(0,0,0,.81,.47,.46,paper,t);d.box(-.22,0,.24,.15,.43,.04,gold,t)
  }
 })
}
// Each exchange advances by one semantic step, which may aggregate a specified request and reply.
function trace(left,right,rows,events){
 return events.map(([line,msg,stats,info,data],k)=>frame(line,msg,stats,{left,right,rows,dir:rows[k][1],info,...data}))
}
lab(322,'DNS phân cấp và ủy quyền','iterative resolver root TLD authoritative NS glue DNS TTL',
 'Máy phân giải biết địa chỉ máy chủ gốc. Từ đâu nó tìm ra máy chủ có thẩm quyền cho www.example.org?',
 'Hỏi gốc về miền .org.|Theo bản ghi NS tới example.org.|Hỏi bản ghi A và cộng các RTT.',
 'start = deepest_valid_NS()|for zone in path[start:]:|  time += RTT(zone)|return A, time',
 'T = Σ RTTᵢ của những lượt hỏi nối tiếp\nNS còn dùng được khi tuổi < TTL',
 ['Trình phân giải đệ quy nhận yêu cầu từ máy trạm. Trong chuỗi truy vấn lặp, máy chủ gốc giới thiệu máy chủ miền cấp cao nhất, rồi máy chủ .org giới thiệu máy chủ quản lý vùng example.org. Truy vấn cuối mới nhận bản ghi địa chỉ A.',
 'Bản ghi NS chỉ định tên máy chủ. Giả sử địa chỉ máy chủ kế tiếp có sẵn từ bản ghi bổ sung phù hợp hoặc bộ đệm. Bài này giữ NS của .org trong 60 s, không lưu A hay NS của example.org. Chỉ tính các lượt đi về từ trình phân giải, bỏ qua thử lại.'],
 ['Giả sử NS của .org đã lưu 80 s. Vì 80 ≥ 60, phải hỏi gốc mất 20 ms.','Máy chủ .org trả NS của example.org sau 30 ms. Tổng là 50 ms.','Máy chủ có thẩm quyền trả A sau 40 ms. Tổng là 90 ms. Nếu tuổi chỉ 25 s thì mất 30 + 40 = 70 ms.'],
 ['Tuổi NS đúng bằng TTL. Bắt đầu ở đâu?',['Gốc','.org','example.org'],0,'TTL đã hết nên không dùng chỉ dẫn .org đã lưu.'],
 [num('age','Tuổi NS (s)',80,0,120,10),num('r','RTT cuối',40,10,80,10)],({age,r})=>{
 const start=age<60?1:0,rt=[20,30,r],result=['NS của .org','NS của example.org','A = 192.0.2.8']
 let time=0
 const out=[frame(0,'Tuổi '+age+' s. '+(start?'Dùng NS còn hạn, bỏ lượt hỏi gốc.':'NS hết hạn, quay lại gốc.'),['TTL 60 s','0 ms'],{start,time,i:-1})]
 for(let i=start;i<3;i++){
  out.push(frame(1,'Hỏi '+['máy chủ gốc','máy chủ .org','máy chủ example.org'][i]+' về www.example.org.',[time+' ms','Lượt '+(i-start+1)],{start,time,i,query:true}))
  time+=rt[i]
  out.push(frame(i===2?3:2,'Nhận '+result[i]+'. '+(time-rt[i])+' + '+rt[i]+' = '+time+' ms.',[time+' ms','Lượt '+(i-start+1)],{start,time,i}))
 }
 return out
},(d,p,k,s)=>{
 device(d,-4.6,0,'Resolver',0,s.i<0||!s.query,true)
 ;['Gốc','.org','example.org'].forEach((label,i)=>{
  const x=-1.75+3*i,z=-1.98+i*.55,c=s.i===i?gold:i<s.start?ink:sky
  device(d,x,z,label,Math.max(0,1+(i-s.start)*2),s.i===i)
  d.line([-4,.33,.6],[x,.33,.6],.055,ink)
  d.line([x,.33,.6],[x,.33,z],.064,c)
  tag(d,x,.62,.82,i<s.start?'Đã lưu':[20,30,p.r][i]+' ms',c)
  if(s.i===i)d.ball(0,0,0,.27,gold,d.group(s.query?x:-3.7,.68,s.query?z+.72:.62,{id:'dns'}))
 })
})
lab(323,'HTTP/1.1 và kết nối bền','HTTP/1.0 persistent keep alive TCP handshake',
 'Tải lần lượt nhiều tệp nhỏ từ cùng máy chủ. Có cần bắt tay TCP lại cho mỗi tệp?',
 'Tính một RTT thiết lập TCP.|Thêm một RTT cho mỗi GET.|Đếm số kết nối có thể dùng lại.',
 'total = 0|if not connected: total += RTT|GET(file) → total += RTT|if close: connected = false',
 'T_bền = (N + 1) RTT\nT_đóng = 2N RTT',
 ['HTTP/1.1 mặc định duy trì kết nối. Khi đã đọc xong phản hồi có độ dài xác định, máy khách có thể gửi yêu cầu tiếp trên cùng kết nối. Máy chủ vẫn có thể báo đóng kết nối.',
 'Mỗi yêu cầu ở đây đợi phản hồi trước. Mô hình dùng RTT = 40 ms và đo đến byte đầu của tệp cuối. Coi thời gian truyền thân tệp, xử lý, DNS và đóng TCP không đáng kể. Không có TLS, kết nối song song hay gửi gối đầu.'],
 ['Với 4 tệp và RTT 40 ms, một lần bắt tay tốn 40 ms.','Dùng lại TCP cho 4 GET tốn thêm 4×40 = 160 ms, tổng 200 ms.','Nếu luôn đóng, 4×2×40 = 320 ms. Tiết kiệm 120 ms khi giữ kết nối.'],
 ['Giữ TCP để lấy ba tệp cần mấy RTT?',['3','4','6'],1,'Một lượt thiết lập và ba lượt GET tuần tự.'],
 [num('n','Số tệp',4,1,6),pick('close','TCP',['Giữ mở','Đóng'])],({n,close})=>{
 let time=0,connections=0
 const out=[frame(0,'Chưa có kết nối. Một ô biểu diễn 40 ms.', ['0 ms','TCP 0'],{time,connections})]
 for(let i=0;i<n;i++){
  if(!i||close){
   connections++;time+=40
   out.push(frame(1,'Mở TCP số '+connections+' trong 40 ms.',[time+' ms','TCP '+connections],{time,connections}))
  }
  time+=40
  out.push(frame(2,'Nhận phản hồi GET '+(i+1)+'. '+(time-40)+' + 40 = '+time+' ms.',[time+' ms','Tệp '+(i+1)],{time,connections}))
  if(close&&i<n-1)out.push(frame(3,'Đóng TCP. Tệp sau sẽ cần kết nối mới.',[time+' ms','TCP '+connections],{time,connections}))
 }
 return out
},(d,{n,close},k,{time})=>{
 tag(d,-2.4,3,-1,'Bắt tay TCP',purple);tag(d,2.4,3,-1,'GET + trả lời',mint)
 for(let i=0;i<n;i++){
  const x=(i-(n-1)/2)*1.75,start=close?2*i:i+(i?1:0),hand=!i||close
  const g=d.group(x,0,-.4,{name:'GET '+(i+1),click:()=>d.jump(close?3*i+2:i+2)})
  for(let j=0;j<=(hand?1:0);j++)d.box(0,.48+j*.86,0,1.46,.78,1.54,start+j<time/40?(hand&&j===0?purple:mint):blue,g)
  tag(d,0,.46,1,'T'+(i+1),start+(hand?2:1)===time/40?gold:ink,g)
 }
})
lab(324,'Bộ đệm HTTP và ETag','HTTP Cache-Control max-age revalidate If-None-Match 304 Not Modified RFC 9111',
 'Khi bản sao hết hạn, máy chủ có thể xác nhận nó còn đúng mà không gửi lại cả tệp.',
 'So tuổi với max-age.|Nếu đã cũ, gửi If-None-Match.|Đối chiếu ETag để tính byte nhận.',
 'if age < 60: use_cache()|send If-None-Match: "v1"|if match: 304|else: 200 + body',
 'B = 0 khi còn mới, H nếu 304, H + S nếu 200\nTiết kiệm = 1 − B/(H + S)',
 ['max-age giới hạn khoảng thời gian dùng bản sao mà không cần hỏi lại. ETag là mã nhận diện phiên bản do máy chủ cấp. Với GET có If-None-Match, máy chủ so sánh thẻ theo quy tắc yếu.',
 'Giả sử chỉ có một bản biểu diễn được phép lưu, không có chỉ dẫn ghi đè. Cả hai phản hồi đều giả định tiêu đề 400 byte và thân đầy đủ 20 000 byte. Chỉ đếm byte phản hồi HTTP. Khi còn mới, thay đổi ở gốc có thể chưa hiện ra.'],
 ['Tuổi 80 s vượt max-age 60 s nên phải kiểm tra lại.','Thẻ v1 vẫn khớp. Phản hồi 304 mang 400 byte, dùng thân cũ.','Tiết kiệm 20 000/20 400 ≈ 98,04%. Nếu thẻ đổi, nhận 20 400 byte với mã 200.'],
 ['Tuổi 30 s và max-age 60 s. Nhận bao nhiêu byte qua mạng?',['400','20 400','0'],2,'Bản sao còn mới, mô hình cho phép dùng ngay.'],
 [num('age','Tuổi (s)',80,0,120,10),pick('changed','ETag gốc',['v1','v2'])],({age,changed})=>{
 const fresh=age<60,bytes=fresh?0:changed?20400:400,code=fresh?'Cache':changed?'200':'304'
 const rows=[['max-age 60',null]],a=[[0,'So tuổi '+age+' s với 60 s.',[age+' s','0 byte'],'Bản lưu v1']]
 if(!fresh){
  rows.push(['If-None-Match',1]);a.push([1,'Bản sao đã cũ. Gửi thẻ v1 trong yêu cầu GET.',['GET','v1'],'Kiểm tra lại'])
 }
 rows.push([fresh?'Dùng v1':changed?'200 + v2':'304',fresh?null:0])
 a.push([fresh?0:changed?3:2,(fresh?'Dùng bản lưu.':changed?'Thẻ khác, nhận 400 + 20 000 byte.':'Thẻ khớp, nhận 400 byte.')+' Giảm '+fmt(100*(1-bytes/20400))+'%.',[code,bytes+' byte'],bytes+' byte',{bytes,code}])
 return trace('Bộ đệm','Gốc v'+(1+changed),rows,a)
},exchanges)
lab(325,'TLS 1.3 và độ trễ HTTPS','HTTPS TLS 1.3 handshake RFC 8446 TTFB',
 'Khi mở trang HTTPS, kết nối mới và kết nối đang mở có thời gian chờ byte đầu khác nhau ra sao?',
 'Thiết lập TCP nếu cần.|Đợi máy chủ phản hồi TLS.|Gửi GET và chờ byte đầu.',
 'if new: tcp_connect()|if new: tls_handshake()|send(GET)|process_request()|TTFB = rounds × RTT + work',
 'TTFB_mới ≈ 3 RTT + t_xử_lý\nTTFB_tái_sử_dụng ≈ RTT + t_xử_lý',
 ['HTTPS trên TCP thường cần một RTT thiết lập TCP và một RTT bắt tay TLS 1.3 đầy đủ. Máy khách xác thực máy chủ và có thể gửi yêu cầu ngay sau bản tin Finished của mình.',
 'TTFB tính từ lúc khởi tạo yêu cầu, sau DNS. Giả sử không mất gói, không cần HelloRetryRequest, không dùng dữ liệu sớm, bỏ qua thời gian truyền chứng thư. Kết nối dùng lại ở đây đã mở và đã xác thực. Máy chủ cần 10 ms xử lý.'],
 ['RTT là 40 ms. TCP tiêu tốn 40 ms đầu.','TLS cần thêm 40 ms, đến mốc 80 ms thì gửi GET.','Byte đầu về lúc 80 + 40 + 10 = 130 ms. Nếu kết nối còn mở thì chỉ cần 50 ms.'],
 ['RTT 20 ms, xử lý 10 ms và mở mới. TTFB?',['70 ms','60 ms','30 ms'],0,'3×20 + 10 = 70 ms.'],
 [num('r','RTT (ms)',40,10,100,10),pick('reuse','Kết nối',['Mở mới','Đã mở'])],({r,reuse})=>{
 const rows=[],a=[]
 let time=0
 function add(line,name,dir,delta,msg){
  time+=delta;rows.push([name,dir]);a.push([line,msg+' Thêm '+delta+' ms.',[time+' ms','RTT '+r],time+' ms',{time}])
 }
 if(!reuse){
  add(0,'TCP',2,r,'Hoàn thành thiết lập TCP.')
  add(1,'TLS 1.3',2,r,'Từ ClientHello đến phản hồi máy chủ.')
 }
 add(2,'GET',1,r/2,'Yêu cầu đi tới máy chủ.')
 const serverRow=rows.length
 add(3,'Xử lý',null,10,'Máy chủ xử lý xong và có thể gửi phản hồi.')
 add(4,'Byte đầu',0,r/2,'Byte đầu tiên theo chiều về tới máy khách.')
 const result=trace('Máy khách','HTTPS',rows,a)
 result.forEach(({state},i)=>{state.serverRow=serverRow;state.processing=i===serverRow})
 return result
},exchanges)
// Two transport delivery rules, identical wire order A1 B1 A2 B2 A3 B3.
function streams(quic){
 const labelling=['A1','B1','A2','B2','A3','B3']
 return ({lost,wait})=>{
  const arrived=new Set(),result=[]
  function snapshot(t,line,msg,current){
   const flags=labelling.map((x,i)=>{
    if(!arrived.has(i))return i===lost-1&&i<t?1:0
    const blocked=i>=lost&&!arrived.has(lost-1)&&(!quic||i%2===(lost-1)%2)
    return blocked?2:3
   })
   const sent=flags.filter(x=>x===3).length,held=flags.filter(x=>x===2).length
   result.push(frame(line,msg,['t '+t+' ms','Giao '+sent,'Giữ '+held],{t,flags,sent,held,current}))
  }
  snapshot(0,0,'Hai luồng A và B xen kẽ. Đỏ là mất, vàng là đang đợi, xanh lục là đã giao.',-1)
  for(let i=0;i<6;i++){
   if(i===lost-1)snapshot(i+1,1,'Mất '+labelling[i]+'. Chưa thể giao khối bị thiếu.',i)
   else{
    arrived.add(i)
    const blocked=i>=lost&&(!quic||i%2===(lost-1)%2)
    snapshot(i+1,2,labelling[i]+(blocked?' phải đợi '+labelling[lost-1]+'.':' đã đủ thứ tự để giao cho ứng dụng.'),i)
   }
  }
  const heldBefore=result.at(-1).state.held
  arrived.add(lost-1)
  snapshot(6+wait,3,'Dữ liệu '+labelling[lost-1]+' tới lại lúc '+(6+wait)+' ms. Giao nốt các khối còn đợi.',lost-1)
  result.at(-1).state.heldBefore=heldBefore
  return result
 }
}
function tracks(d,p,k,s){
 const colors=[blue,red,gold,mint]
 ;['A','B'].forEach((v,j)=>{
  const z=j*2.15-1.76
  d.box(-.56,.16,z,9.5,.27,1.52,ink)
  tag(d,-4.57,1.1,z,'Luồng '+v,j?purple:sky)
  for(let a=0;a<3;a++){
   const i=2*a+j,t=s.flags[i],y=t===3?1.06:.73
   const g=d.group(-2.3+2.36*a,y,z,{name:'Đến khối '+v+(a+1),id:'block'+i,click:()=>d.jump(i+1)})
   d.box(0,0,0,1.89,.76,1.28,colors[t],g)
   d.box(-.66,0,.66,.22,.49,.05,j?purple:paper,g)
   tag(d,0,.1,.7,v+(a+1),i===s.current?paper:ink,g)
   if(i===s.current)d.ball(0,.75,0,.21,paper,g)
  }
 })
 tag(d,0,3,-1.7,'Giao '+s.sent+' / 6  ·  Giữ '+s.held,paper)
 tag(d,4.55,1.2,-1.56,'Mất '+p.lost,red)
}
const streamParams=()=>[num('lost','Mất khối',1,1,6),num('wait','Đợi (ms)',4,1,8)]
lab(326,'HTTP/2 và ghép luồng','HTTP/2 multiplexing TCP head of line HOL RFC 9113',
 'Hai phản hồi chia sẻ một TCP. Vì sao khối B1 đến nguyên vẹn vẫn phải đợi A1?',
 'Xen kẽ các khung A và B.|Theo dõi một đoạn TCP bị mất.|Giao các byte liên tục từ đầu.',
 'send A1 B1 A2 B2 A3 B3|if gap: mark_missing()|deliver_contiguous_prefix(TCP)|fill_gap() → deliver_rest()',
 'Mất đoạn k trong 6 đoạn liên tiếp\nSau 6 ms, đã giao k − 1, còn đợi 6 − k',
 ['HTTP/2 gắn mã luồng cho mỗi khung để nhiều phản hồi cùng dùng một kết nối. TCP đưa cho tầng ứng dụng một dòng byte có thứ tự, nên một khoảng trống giữ lại cả những byte sau nó thuộc luồng khác.',
 'Giả sử mỗi khung nằm gọn trong một đoạn TCP, đến cách nhau 1 ms và khối thiếu được truyền lại sau mốc 6 ms. Ghép khung với đoạn theo tỉ lệ 1:1 chỉ để dễ đếm. Bài bỏ qua điều khiển luồng và tác động của cửa sổ tắc nghẽn.'],
 ['Mất khối 1 tức A1. Đến t = 6 ms, năm khối còn lại đều đã đến.','Tiền tố liên tục dài 1 − 1 = 0. Có 6 − 1 = 5 khối phải chờ, kể cả ba khối B.','Nếu đợi thêm 4 ms, A1 tới lúc t = 10 ms, TCP giao đủ sáu khối.'],
 ['Mất khối 3. Có bao nhiêu khối đã đến nhưng còn đợi lúc 6 ms?',['2','3','4'],1,'Khối 4, 5 và 6 bị chặn sau khoảng trống.'],
 streamParams(),streams(false),tracks)
lab(327,'HTTP/3 và các luồng QUIC','HTTP/3 QUIC streams UDP head of line RFC 9000 9114',
 'Dùng lại thứ tự A1, B1, A2, B2, A3, B3. Nếu mất A1 trên QUIC, các khối B sẽ ra sao?',
 'Phân khối theo mã luồng.|Tìm khoảng trống riêng của A và B.|Giao tiền tố liên tục của từng luồng.',
 'send A1 B1 A2 B2 A3 B3|if gap: mark_stream_gap()|deliver_prefix_per_stream()|recover_bytes() → drain()',
 'Mất khối thứ j của một luồng có 3 khối\nSau 6 ms, đã giao 3 + j − 1, còn đợi 3 − j',
 ['QUIC chạy trên UDP và cung cấp dòng byte tin cậy theo từng luồng. HTTP/3 đặt các yêu cầu trên những luồng độc lập. Nếu chỉ thiếu dữ liệu trên A, B vẫn có thể tiến lên.',
 'Giả sử mỗi gói mang một khối của một luồng, không phụ thuộc bảng nén tiêu đề QPACK. Bộ điều khiển tắc nghẽn vẫn dùng chung và một gói thực có thể chở dữ liệu nhiều luồng. QUIC gửi lại dữ liệu thiếu trong gói mới.'],
 ['Mất A1, nên j = 1. Sau 6 ms, B1, B2 và B3 đã đủ thứ tự.','Đã giao 3 + 1 − 1 = 3. Chỉ A2 và A3 phải đợi, tức 3 − 1 = 2.','A1 được khôi phục lúc 6 + 4 = 10 ms. Giao tiếp ba khối A để đủ 6.'],
 ['Thiếu B2, còn mọi khối khác đã tới. Khối nào bị giữ lại?',['A3','B3','Cả A3 và B3'],1,'B3 nằm sau khoảng trống của luồng B. A độc lập.'],
 streamParams(),streams(true),tracks)
lab(328,'CDN và máy chủ biên','content delivery network edge cache hit ratio origin latency',
 'Năm lượt tải cùng một ảnh qua máy chủ biên. Giữ ảnh lâu hơn ảnh hưởng thế nào tới độ trễ trung bình?',
 'Kiểm tra hạn bản sao ở biên.|Nếu thiếu, lấy ảnh từ gốc.|Đếm lần trúng và tính độ trễ.',
 'age = now − stored_at|if age >= TTL: fetch_origin()|else: serve_edge()|mean = total / requests',
 'h = số lần trúng / N\nT̄ = RTT_biên + (1 − h) RTT_gốc',
 ['CDN đặt bản sao nội dung ở nhiều điểm gần người dùng. Nếu điểm biên chưa có bản sao dùng được, nó phải lấy từ gốc. Lần trúng không làm mới mốc lưu trong ví dụ này.',
 'Gửi năm yêu cầu cách nhau 10 s, biên ban đầu trống, RTT tới biên 20 ms. Bỏ qua kích thước tệp, lấy thời điểm bắt đầu lượt tải làm mốc lưu và giả sử không có thay thế do hết dung lượng. Tăng TTL giảm số lượt về gốc nhưng có thể giữ dữ liệu cũ lâu hơn.'],
 ['TTL 25 s. Tại 0 s và 30 s phải hỏi gốc. Lượt 10, 20 và 40 s trúng bộ đệm.','Tỉ lệ trúng là 3/5 = 0,6. RTT tới gốc từ biên là 80 ms.','Trung bình mỗi lượt tốn 20 + (1 − 0,6)×80 = 52 ms.'],
 ['TTL 10 s, yêu cầu cách nhau 10 s. Trúng mấy lần?',['0','1','4'],0,'Mỗi yêu cầu mới đến đúng lúc hết hạn.'],
 [num('ttl','TTL (s)',25,5,50,5),num('r','RTT gốc',80,20,120,10)],({ttl,r})=>{
 let stored=-Infinity,hits=0,total=0
 const log=[],out=[]
 for(let i=0;i<5;i++){
  const t=i*10,hit=t-stored<ttl
  out.push(frame(0,'t = '+t+' s. '+(i?'Tuổi ảnh là '+(t-stored)+' s.':'Bộ đệm trống.'),['TTL '+ttl,'Trúng '+hits],{i,log:[...log]}))
  if(hit)hits++;else stored=t
  total+=hit?20:20+r;log.push(hit)
  out.push(frame(hit?2:1,(hit?'Biên trả ảnh sau 20 ms.':'Lấy từ gốc, mất 20 + '+r+' ms.')+' Tổng '+total+' ms.',[t+' s','Trúng '+hits],{i,log:[...log],hit}))
 }
 out.push(frame(3,total+' / 5 = '+total/5+' ms mỗi lượt.',['Trúng '+hits*20+'%',total/5+' ms'],{i:4,log,hits,total,mean:total/5}))
 return out
},(d,p,k,s)=>{
 ;['Máy trạm','Biên','Gốc'].forEach((name,i)=>{
  const x=4.1*(i-1)
  device(d,x,-1.55,name,i===0?0:i===1?2*s.i+1:10,i===(k===10?0:!s.hit&&k%2?2:1),!i)
  if(i)d.line([x-3.4,.77,-1.55],[x-.7,.77,-1.55],.08,i===2&&s.hit?blue:gold)
 })
 for(let i=0;i<5;i++){
  const c=i>=s.log.length?blue:s.log[i]?mint:gold
  const g=d.group(-4+i*1.82,.49,.54,{name:'Lượt '+(i+1),click:()=>d.jump(2*i+1)})
  d.box(0,.2,0,1.54,.62,.97,c,g);tag(d,0,.26,.54,i*10+' s',i===s.i?paper:ink,g,.42)
 }
})
lab(329,'WebSocket song công','RFC 6455 full duplex websocket frame masking overhead',
 'Một kênh đã mở mang các tin ngắn theo cả hai chiều. Vì sao gửi cùng nội dung lại tốn số byte khác nhau?',
 'Chọn chiều gửi và cỡ tin.|Tính phần đầu khung dữ liệu.|Cộng byte và so với tải hữu ích.',
 'header = 2 + 4 × is_client|for msg in messages:|  total += header + size|ratio = payload / total',
 'Với 1 ≤ L ≤ 125 byte, H = 2 + 4I_máy_khách\nB = N(L + H),   η = L/(L + H)',
 ['WebSocket cung cấp kênh song công, hai bên có thể chủ động gửi tin. Sau khi kết nối được thiết lập, mỗi bản tin có thể đi trong một hay nhiều khung. Bài dùng một khung nhị phân cho mỗi tin.',
 'Với độ dài dưới 126 byte và không mở rộng, tiêu đề cơ sở dài 2 byte. Khung từ máy khách thêm 4 byte khóa che mặt nạ. Máy chủ không thêm trường đó. Mặt nạ không cung cấp tính bí mật. Bỏ qua TCP, TLS và chi phí mở kênh.'],
 ['Tin 10 byte từ máy khách có tiêu đề 2 + 4 = 6 byte.','Bốn tin tốn 4×16 = 64 byte. Hiệu suất 40/64 = 62,5%.','Đổi chiều, bốn tin tốn 4×12 = 48 byte. Chênh lệch 16 byte.'],
 ['Một tin 20 byte từ máy chủ có khung dài bao nhiêu?',['20','22','26'],1,'Chỉ thêm 2 byte tiêu đề cơ sở.'],
 [num('size','Tin (byte)',10,5,125,5),pick('server','Bên gửi',['Khách','Chủ'])],({size,server})=>{
 const h=server?2:6,rows=[],a=[]
 for(let i=1;i<=4;i++){
  const bytes=i*(size+h),ratio=size/(size+h)
  rows.push(['Tin '+i,!server])
  a.push([i===1?0:i===4?3:2,i+' × ('+size+' + '+h+') = '+bytes+' byte. Hiệu suất '+fmt(100*ratio)+'%.',[bytes+' byte','H '+h],i*size+' byte hữu ích',{bytes,ratio}])
 }
 return trace('Khách','Chủ',rows,a)
},exchanges)
lab(330,'Gửi thư SMTP và đọc bằng IMAP','email mail server SMTP RFC 5321 IMAP FETCH RFC 9051',
 'Ba người cùng miền nhận một bức thư. Máy gửi có cần chuyển thân thư ba lần qua liên kết giữa hai máy chủ?',
 'Gửi MAIL FROM và từng RCPT TO.|Truyền DATA một lần cho cả nhóm.|Đếm số bản tải về bằng IMAP.',
 'MAIL FROM|for recipient: RCPT TO|DATA(body)|for inbox: FETCH(body)',
 'N người cùng máy chủ nhận, mỗi người tải một lần\nB_SMTP = S, B_IMAP = NS, B_tổng = (1 + N)S',
 ['SMTP chuyển thư giữa các máy chủ. Một giao dịch có một địa chỉ gửi và nhiều người nhận. Giả sử mọi người nhận cùng thuộc một máy chủ và được chấp thuận, máy gửi chỉ cần phát phần DATA một lần.',
 'IMAP là giao thức truy cập hộp thư. Bài giả sử từng máy khách tải toàn bộ thư một lần. Đếm dữ liệu thư đã mã hóa MIME đi qua từng liên kết từ máy chủ gửi trở đi. Bỏ qua lệnh, tiêu đề giao thức, lưu trữ nội bộ và việc đọc từng phần.'],
 ['Ba người nhận, thư 200 kB. Gửi 1 MAIL FROM và 3 RCPT TO.','Một lượt DATA truyền 200 kB. Ba lần FETCH nhận tổng 3×200 = 600 kB.','Cộng các liên kết cho 200 + 600 = 800 kB.'],
 ['Thư 50 kB cho 4 người. Tổng dữ liệu thư trên các liên kết?',['50 kB','200 kB','250 kB'],2,'Một bản qua SMTP và bốn bản tới bốn máy khách.'],
 [num('n','Người nhận',3,1,4),num('size','kB',200,50,400,50)],({n,size})=>{
 const out=[frame(0,'MAIL FROM mở một giao dịch SMTP.',['MAIL 1','0 kB'],{rcpt:0,read:0})]
 for(let i=1;i<=n;i++)out.push(frame(1,'RCPT TO cho người '+i+' được chấp thuận.',['RCPT '+i,'0 kB'],{rcpt:i,read:0}))
 out.push(frame(2,'DATA chuyển một bản cho cả '+n+' hộp thư.',[size+' kB','DATA 1'],{rcpt:n,read:0,data:true}))
 for(let i=1;i<=n;i++)out.push(frame(3,'FETCH thứ '+i+'. Tổng '+size+' + '+i+'×'+size+' = '+(i+1)*size+' kB.',['FETCH '+i,(i+1)*size+' kB'],{rcpt:n,read:i,data:true,bytes:(i+1)*size}))
 return out
},(d,p,k,s)=>{
 device(d,-4.55,-1.52,'Gửi',0,!s.data)
 device(d,.5,-1.52,'Nhận',p.n+1,!!s.data)
 d.line([-3.8,.89,-1.52],[-.3,.89,-1.52],.09,s.data?mint:sky)
 tag(d,-2.05,1.6,-1.52,s.data?'DATA':'SMTP',gold)
 for(let i=0;i<p.n;i++){
  const x=(i-(p.n-1)/2)*2.13-.7
  d.line([.5,.26,-1.1],[x,.26,.36],.056,s.read>i?mint:ink)
  const g=d.group(x,.88,.36,{name:'Đọc thư '+(i+1),click:()=>d.jump(p.n+2+i)})
  d.box(0,0,0,1.62,1.04,.4,s.read>i?mint:i<s.rcpt?paper:blue,g)
  for(const a of [-.68,.68])d.line([a,.42,.21],[0,-.15,.21],.035,ink,g)
  tag(d,0,-.55,.37,'H'+(i+1),ink,g,.4)
 }
})
lab(331,'MQTT và ba mức QoS','IoT MQTT broker publish QoS PUBACK PUBREC PUBREL PUBCOMP',
 'Cảm biến công bố một giá trị đo. Chọn mức QoS và theo dõi số bản tin trên chặng tới broker.',
 'Gửi PUBLISH từ thiết bị.|Theo dõi chuỗi xác nhận theo QoS.|Đo đến lúc bản tin cuối tới đích.',
 'send PUBLISH|QoS 1 → PUBACK|QoS 2 → PUBREC, PUBREL, PUBCOMP|T = messages × RTT / 2',
 'm = 1, 2, 4 tương ứng QoS 0, 1, 2\nT = m × RTT/2 trên đường đối xứng',
 ['MQTT dùng mô hình công bố và đăng ký qua broker. QoS 0 không có xác nhận ở tầng MQTT. QoS 1 bảo đảm ít nhất một lần nên có thể trùng. QoS 2 dùng thêm trạng thái và hai lượt đi về để giao đúng một lần trên chặng giao thức.',
 'Mô phỏng một liên kết đã kết nối, không thất lạc, bỏ qua truyền và xử lý. T đo đến khi bản tin cuối tới bên nhận của nó. Với QoS 0, bên gửi không biết thời điểm đó. Chặng broker tới người đăng ký có mức QoS riêng.'],
 ['RTT = 60 ms, mỗi chiều 30 ms. PUBLISH tới broker lúc 30 ms.','Ở QoS 2, PUBREC quay về lúc 60 ms, PUBREL tới broker lúc 90 ms.','PUBCOMP tới máy gửi khi t = 120 ms. QoS 1 chỉ cần 60 ms.'],
 ['QoS 2, RTT 40 ms. Khi nào PUBCOMP tới thiết bị?',['20 ms','40 ms','80 ms'],2,'Bốn lần truyền một chiều, mỗi lần 20 ms.'],
 [num('r','RTT (ms)',60,10,100,10),pick('q','Mức',['QoS 0','QoS 1','QoS 2'],2)],({r,q})=>{
 const names=[['PUBLISH'],['PUBLISH','PUBACK'],['PUBLISH','PUBREC','PUBREL','PUBCOMP']][q]
 const rows=[['Tin mới',null],...names.map((x,i)=>[x,i%2===0])]
 const events=names.map((name,i)=>{
  const time=(i+1)*r/2
  return [i?q:0,name+' tới '+(i%2?'thiết bị':'broker')+' lúc '+(i+1)+' × '+r/2+' = '+time+' ms.',['QoS '+q,'Tin '+(i+1)],time+' ms',{time,count:i+1}]
 })
 events.unshift([0,'Chuẩn bị công bố một giá trị đo. Mỗi chiều mất '+r/2+' ms.',['QoS '+q,'Tin 0'],'0 ms',{time:0,count:0}])
 return trace('Cảm biến','Broker',rows,events)
},exchanges)
lab(332,'NTP và đồng bộ đồng hồ','NTP time synchronization clock offset delay asymmetry RFC 5905',
 'Máy khách và máy chủ dùng đồng hồ khác nhau. Bốn dấu thời gian cho biết độ lệch chính xác đến đâu?',
 'Ghi giờ gửi và nhận trên mỗi máy.|Trừ thời gian xử lý để tìm RTT.|So độ lệch ước tính với độ lệch thật.',
 'T1 = client_send()|T2, T3 = server_receive_send()|T4 = client_receive()|δ = T4 − T1 − (T3 − T2)|θ = (T2 − T1 + T3 − T4) / 2',
 'δ = (T₄ − T₁) − (T₃ − T₂)\nθ = [(T₂ − T₁) + (T₃ − T₄)] / 2\nSai số θ = (d_đi − d_về)/2',
 ['NTP ước tính chênh lệch giờ máy chủ trừ giờ máy khách. T₁ và T₄ theo đồng hồ khách. T₂ và T₃ theo đồng hồ chủ. Lấy hiệu hai mốc trên cùng máy loại được phần lệch đồng hồ cố định khi tính thời gian đi về.',
 'Trong một lượt đo, giả sử hai đồng hồ chạy cùng tốc độ, đường đi 20 ms, xử lý 5 ms. Nếu đường về khác đường đi, ước tính lệch một nửa chênh lệch độ trễ. NTP thực tế còn lọc nhiều mẫu và điều chỉnh đồng hồ theo thời gian.'],
 ['Máy chủ nhanh hơn 10 ms, đường về 40 ms. T₁ = 100, T₂ = 130, T₃ = 135, T₄ = 165 ms.','RTT bằng (165 − 100) − (135 − 130) = 60 ms.','θ = (30 − 30)/2 = 0 ms. Ước tính thấp hơn thật 10 ms do bất đối xứng.'],
 ['Đường đi 20 ms, về 30 ms. θ sai bao nhiêu?',['−5 ms','5 ms','−10 ms'],0,'(20 − 30)/2 = −5 ms.'],
 [num('offset','Lệch (ms)',10,-30,30,5),num('back','Về (ms)',40,10,60,5)],({offset,back})=>{
 const t=[100,120+offset,125+offset,125+back],delay=t[3]-t[0]-(t[2]-t[1]),theta=(t[1]-t[0]+t[2]-t[3])/2
 return [
  'Máy khách gửi ở mốc 100 ms trên đồng hồ của mình.',
  'Máy chủ nhận ở 100 + 20 + ('+offset+') = '+t[1]+' ms.',
  'Máy chủ xử lý 5 ms rồi trả lời ở mốc '+t[2]+' ms.',
  'Máy khách nhận ở 100 + 20 + 5 + '+back+' = '+t[3]+' ms.',
  'Lấy '+(t[3]-100)+' − 5 = '+delay+' ms đi và về.',
  'θ = ('+(t[1]-100)+' + ('+(t[2]-t[3])+'))/2 = '+theta+' ms. Sai số '+(theta-offset)+' ms.'
 ].map((msg,i)=>frame([0,1,1,2,3,4][i],msg,i<4?['T'+(i+1)+' = '+t[i]+' ms']:['RTT '+delay+' ms',i===4?'Xử lý 5 ms':'θ '+theta+' ms'],{t,delay,theta}))
},(d,p,k,s)=>{
 for(let j=0;j<2;j++){
  const x=j?3.26:-3.26,z=-.64
  const a=j?1:0,b=j?2:3
  const g=d.group(x,.35,z,{name:j?'Nhận ở máy chủ':'Nhận ở máy khách',click:()=>d.jump(b)})
  d.cyl(0,0,0,1.55,.65,j?sky:mint,g);d.cyl(0,.36,0,1.36,.1,ink,g)
  for(let i=0;i<12;i++)d.ball(Math.sin(i*Math.PI/6)*1.19,.44,-Math.cos(i*Math.PI/6)*1.19,.065,paper,g)
  const angle=(s.t[k>=b?b:a]%100)*Math.PI/50
  d.line([0,.48,0],[Math.sin(angle),.48,-Math.cos(angle)],.084,gold,g)
  tag(d,x,3.1,z,j?'Máy chủ':'Máy khách',j?sky:mint)
  tag(d,x,2.38,z,[a,b].map(i=>'T'+(i+1)+' '+(k>=i?s.t[i]:'?')).join(' · '))
 }
 for(let i=0;i<2;i++){
  const g=d.group(0,1.83-i,-.7,{name:i?'Đường về':'Đường đi',click:()=>d.jump(i?3:1)})
  d.box(0,0,0,2.85,.45,.61,k>=(i?3:1)?gold:blue,g)
  tag(d,0,.08,.46,i?'← '+p.back+' ms':'20 ms →',ink,g)
 }
})
lab(333,'RTP và bộ đệm phát lại','RTP playout buffer jitter sequence timestamp VoIP RFC 3550',
 'Gói âm thanh có thể đến sai thứ tự. Nên chờ bao lâu để tránh bỏ những gói tới trễ?',
 'Đặt lịch phát cách nhau 20 ms.|So giờ đến của gói với hạn phát.|Đếm số gói trễ trong sáu gói.',
 'for i in 0..5:|  arrival = 20i + delay[i]|  deadline = 20i + D|  if arrival > deadline: late++',
 't_đến(i) = 20i + dᵢ,   t_phát(i) = 20i + D\nTỉ lệ trễ = Σ 𝟙[dᵢ > D]/6',
 ['Số thứ tự RTP giúp phát hiện khoảng trống và sắp xếp gói. Dấu thời gian theo đồng hồ lấy mẫu định vị dữ liệu trong dòng âm thanh. Bài quy đổi thời gian sang ms và giả sử bên nhận đã ánh xạ được mốc phát.',
 'Mỗi gói mang 20 ms âm thanh. Ta xét lần lượt theo thứ tự phát, gói đến đúng hạn vẫn dùng được. Cột biểu diễn độ trễ mạng riêng của từng gói. D là độ trễ từ lúc gửi tới lúc phát, không phải chỉ thời gian nằm trong bộ đệm. Tăng D giảm số gói trễ nhưng làm hội thoại chậm hơn.'],
 ['Với D = 40 ms, độ trễ là 20, 35, 60, 25, 50, 30 ms. Gói đầu đến lúc 20 ms, chờ thêm 20 ms.','Gói 3 gửi ở 40 ms, đến lúc 100 ms, sau hạn 80 ms. Gói 5 cũng trễ 10 ms.','Tỉ lệ bỏ là 2/6 ≈ 33,33%. Nếu tăng D lên 60 ms, cả sáu gói kịp phát.'],
 ['Gói gửi lúc 60 ms, đến lúc 100 ms, D = 40 ms. Xử lý thế nào?',['Trễ 40 ms','Phát đúng hạn','Đợi 40 ms nữa'],1,'Hạn là 60 + 40 = 100 ms.'],
 [num('D','D (ms)',40,10,80,5),num('peak','Gói 3',60,20,80,5)],({D,peak})=>{
 const delays=[20,35,peak,25,50,30],out=[frame(0,'Vạch vàng là ngưỡng '+D+' ms. Xét theo lịch phát.',['6 gói','20 ms/gói'],{delays,late:0})]
 let late=0
 delays.forEach((delay,i)=>{
  const arrival=i*20+delay,deadline=i*20+D
  out.push(frame(1,'Gói '+(i+1)+' đến lúc '+20*i+' + '+delay+' = '+arrival+' ms.',['Gói '+(i+1),'Trễ '+late],{delays,late,arrival,i}))
  if(arrival>deadline)late++
  out.push(frame(arrival>deadline?3:2,'Hạn '+deadline+' ms. '+(arrival>deadline?'Bỏ gói trễ '+(arrival-deadline)+' ms.':'Chờ '+(deadline-arrival)+' ms rồi phát.')+(i===5?' Trễ '+fmt(100*late/6)+'%.':''),['Trễ '+late+'/'+(i+1),'D '+D+' ms'],{delays,late,deadline,arrival,i}))
 })
 return out
},(d,p,k,s)=>{
 const y=.2+p.D*.037
 d.line([-5.49,y,.17],[5.4,y,.17],.053,gold)
 s.delays.forEach((delay,i)=>{
  const x=(i-2.5)*1.72,h=.037*delay
  const g=d.group(x,.2,-.74,{name:'Hạn gói '+(i+1),click:()=>d.jump(2*i+2)})
  d.box(0,h/2,0,1.3,h,1.33,k<2*i+2?blue:delay>p.D?red:mint,g)
  tag(d,0,h+.38,0,delay+' ms',s.i===i?gold:ink,g,.41)
  tag(d,0,.32,1.32,'G'+(i+1),s.i===i?paper:ink,g,.42)
 })
})
lab(334,'Video thích ứng DASH','DASH HTTP adaptive bitrate ABR rebuffer QoE',
 'Tốc độ mạng giảm đột ngột. Trình phát phải hạ chất lượng ở đoạn nào để tránh dừng hình?',
 'Dự đoán từ tốc độ tải trước.|Chọn mức video và tải đoạn 2 s.|Trừ thời gian phát rồi cộng đoạn mới.',
 'r = max(levels ≤ 0.8 × estimate)|t = 2r / capacity|stall = max(0, t − B)|B = max(0, B − t) + 2',
 'S = r × 2 s,  t_tải = S/C\nDừng = max(0, t_tải − B),  B′ = max(0, B − t_tải) + 2',
 ['DASH chia video thành đoạn ở nhiều mức chất lượng. Tệp mô tả cho biết các lựa chọn. Bài dùng một chính sách minh họa của máy khách, không phải thuật toán bắt buộc của DASH. Chọn mức cao nhất trong 1, 2, 4, 6 Mb/s không vượt 80% tốc độ đo lần trước, tối thiểu 1 Mb/s.',
 'Ban đầu đã có 2 s video và ước lượng 5 Mb/s. Trong khi tải, bộ đệm cạn dần. Nếu hết trước khi nhận đủ đoạn tiếp theo, đồng hồ phát phải dừng. Mô hình tải liên tục, bỏ qua RTT, dung lượng tối đa và thời gian giải mã.'],
 ['Đoạn đầu chọn 4 Mb/s, dài 8 Mbit. Mạng 5 Mb/s nên tải 1,6 s. Đệm còn 2 − 1,6 + 2 = 2,4 s.','Mạng giảm xuống 2 Mb/s. Đoạn thứ hai vẫn chọn 4 Mb/s, tải 4 s, gây dừng 4 − 2,4 = 1,6 s. Đệm trở về 2 s.','Ước lượng mới là 2 Mb/s. Chọn mức 1 Mb/s, tải trong 1 s, đệm tăng lên 3 s.'],
 ['Ước lượng 4 Mb/s, mức nào được chọn?',['1 Mb/s','2 Mb/s','4 Mb/s'],1,'Ngưỡng là 0,8×4 = 3,2 Mb/s nên mức 2 là mức cao nhất vừa đủ.'],
 [num('c','Mạng (Mb/s)',2,1,8),num('b','Đệm (s)',2,1,5)],({c,b})=>{
 const out=[],log=[]
 let estimate=5,buffer=b,stalls=0
 ;[5,c,c,8,8].forEach((speed,i)=>{
  const rate=[6,4,2,1].find(v=>v<=.8*estimate)||1,t=rate*2/speed
  const add=(line,msg)=>out.push(frame(line,msg,['Đoạn '+(i+1),'Đệm '+fmt(buffer)+' s','Dừng '+fmt(stalls)+' s'],{i,log:[...log],speed,rate,buffer,stalls,t}))
  add(0,'Dựa trên '+estimate+' Mb/s, chọn mức '+rate+' Mb/s.')
  add(1,'Tải '+rate*2+' Mbit qua mạng '+speed+' Mb/s mất '+fmt(t)+' s.')
  const gap=Math.max(0,t-buffer)
  stalls+=gap;buffer=Math.max(0,buffer-t)
  add(2,'Đệm còn '+fmt(buffer)+' s. Dừng thêm '+fmt(gap)+' s.')
  buffer+=2;estimate=speed;log.push(rate)
  add(3,'Nhận thêm 2 s. Đệm mới '+fmt(buffer)+' s, đo được '+estimate+' Mb/s.')
 })
 return out
},(d,p,k,s)=>{
 tag(d,-2.1,3.42,-1,'Mức video (Mb/s)',paper)
 for(let i=0;i<5;i++){
  const r=s.log[i]||(i===s.i?s.rate:0),g=d.group(-4.8+i*1.41,0,-.52,{name:'Đoạn '+(i+1),click:()=>d.jump(4*i+3)})
  d.box(0,.17+r*.18,0,1.16,.26+r*.36,1.4,i===s.i?gold:r?mint:blue,g)
  tag(d,0,.74+r*.36,0,r||'?',ink,g,.45)
  tag(d,0,.32,1.26,'Đ'+(i+1),ink,g,.41)
 }
 const h=.21*s.buffer
 d.cyl(3.57,.16,-.84,1.07,.29,ink)
 if(h>0)d.cyl(3.57,.31+h/2,-.84,.94,h,sky)
 tag(d,3.57,.75+h,-.84,'Đệm '+fmt(s.buffer)+' s',s.buffer?sky:red)
})
lab(335,'Phân phối tệp ngang hàng P2P','peer to peer BitTorrent client server distribution lower bound',
 'Nếu mỗi máy đã nhận được một phần tệp có thể tải phần đó lên cho máy khác, nút thắt sẽ nằm ở đâu?',
 'Tính thời gian phát bản gốc.|Xét máy tải xuống chậm nhất.|Chia tổng dữ liệu cho tổng tải lên.',
 'a = F / server|b = F / slowest|c = NF / (server + Σuᵢ)|bound = max(a,b,c)',
 'T_P2P ≥ max(F/uₛ, F/d_min, NF/(uₛ + Σuᵢ))\nT_khách–chủ ≥ max(NF/uₛ, F/d_min)',
 ['Một máy chủ ban đầu giữ toàn bộ tệp F. Mỗi máy ngang hàng cần F bit và có thể chia sẻ phần đã nhận. Máy chủ phải phát ít nhất một bản đầy đủ ra ngoài, máy chậm nhất phải tải xong và cả hệ thống phải truyền tổng cộng ít nhất NF bit.',
 'Mô hình chia nhỏ lý tưởng, chỉ xét giới hạn truy nhập, không tính chi phí điều phối, bản sao thừa hay thời gian khởi động. Các cận dưới là điều kiện cần. Một lịch trao đổi cụ thể có thể lâu hơn. Tốc độ tải lên máy chủ là 8 Mb/s và tải xuống chậm nhất 6 Mb/s.'],
 ['Với 4 máy và tệp 120 Mbit, máy chủ phải phát ít nhất 120/8 = 15 s. Máy chậm nhất cần 120/6 = 20 s.','Mỗi máy tải lên 2 Mb/s. Tổng năng lực 8 + 4×2 = 16 Mb/s, cần ít nhất 480/16 = 30 s.','P2P có cận max(15, 20, 30) = 30 s. Nếu chỉ máy chủ phát, cận là max(480/8, 20) = 60 s.'],
 ['Ba máy không tải lên được. Cận dưới với tệp 120 Mbit?',['15 s','20 s','45 s'],2,'Cần phát ít nhất 3×120/8 = 45 s từ máy chủ.'],
 [num('n','Số máy',4,2,6),num('u','Mb/s lên',2,0,8)],({n,u})=>{
 const c=120*n/(8+n*u),bound=Math.max(15,20,c),direct=15*n
 return [
  frame(0,'Máy chủ phát ít nhất 120/8 = 15 s.',['Gốc 15 s'],{value:15}),
  frame(1,'Máy chậm nhất cần 120/6 = 20 s.',['Tải về 20 s'],{value:20}),
  frame(2,'Tổng tải lên '+(8+n*u)+' Mb/s. '+120*n+' / '+(8+n*u)+' ≈ '+fmt(c)+' s.',['Máy '+n,fmt(c)+' s'],{value:c}),
  frame(3,'Cận P2P '+fmt(bound)+' s, cận máy chủ đơn '+direct+' s.',['P2P '+fmt(bound)+' s','Gốc '+direct+' s'],{value:bound,bound,direct})
 ]
},(d,p,k,s)=>{
 device(d,0,-2,'Gốc',0,k===0)
 tag(d,-3.65,2.3,-1.5,'≥ '+fmt(s.value)+' s',gold)
 for(let i=0;i<p.n;i++){
  const dx=9/(p.n-1),x=(i-(p.n-1)/2)*dx,z=.9-.07*x*x
  const g=d.group(x,.51,z,{name:'Xem giới hạn tải '+(i?'lên':'xuống'),click:()=>d.jump(i?2:1)})
  d.line([0,.46,-2],[x,.44,z],.051,k===0?gold:sky)
  if(i&&k>=2&&p.u)d.line([x-dx,.44,.9-.07*(x-dx)**2],[x,.44,z],.085,mint)
  d.box(0,0,0,1.26,.89,.68,ink,g);d.box(0,0,.36,1.05,.69,.08,k===1&&!i?gold:k>=2&&p.u?mint:sky,g)
  tag(d,0,.92,0,'P'+(i+1),ink,g)
 }
})
})()
