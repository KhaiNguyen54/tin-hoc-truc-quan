// Small deterministic process, device and virtualization experiments.
;(()=>{
const ink='#14384a',blue='#5395ca',ice='#a7d8e8',green='#5cd8b7',gold='#ffc858',red='#ff8967',violet='#b6a1e5',cream='#fff1cf'
const seq=n=>Array.from({length:n},(_,i)=>i)
const fmt=x=>String(+x.toFixed(3)).replace('.',',')
const num=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const sel=(name,label,...options)=>({name,label,options,value:0})
const frame=(line,msg,state,...stats)=>({line,msg,state,stats})
function lab(id,title,alias,intro,steps,code,formula,theory,worked,quiz,params,trial,sim,model){
 const detail=[...theory,...worked.map((s,i)=>'Bước '+(i+1)+'. '+s)].join('\n')
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),formula,detail,quiz,params,trial,sim}
 models[id]=(d,p,k,f)=>model(d,p,k,f.state,params)
}
function base(d,hint,el=30,y=1.06,yaw=-5){d.view(yaw,el,y,14);d.base();d.hint(hint)}
function label(d,x,y,z,t,c=ink,g,h=.48){d.tag(x,y,z,t,h,c===ink?cream:ink,c,g)}
function step(d,i){return {name:'Xem bước '+i,click:()=>d.jump(i)}}
function edit(d,p,a){
 const {name,label,min=0,max,options,step=1}=a,hi=max??options.length-1
 return {name:'Thay đổi '+label,click:()=>d.set(name,p[name]+step>hi?min:p[name]+step,true)}
}
function control(d,p,a){
 const {name,label:title,min=0,max,options}=a,hi=max??options.length-1
 const x=-4.3+8.6*(p[name]-min)/(hi-min)
 d.box(0,.19,2.02,9.86,.34,.67,ink)
 d.box(0,.38,2.02,8.96,.06,.12,ice)
 for(let i=0;i<=8;i++)d.box(-4.3+i*1.075,.38,2.24,.045,.07,.12,cream)
 const g=d.group(x,.56,2.02,{...edit(d,p,a),id:'adjust',plane:'xy',
  drop:X=>d.set(name,min+(X+4.3)*(hi-min)/8.6,true)})
 d.cyl(0,0,0,.38,.32,gold,g);d.cyl(0,.18,0,.22,.08,cream,g)
 label(d,0,.12,2.79,title+' · '+(options?.[p[name]]??p[name]),cream)
}
function box(d,x,y,z,w,text,c=ice,options={}){
 const g=d.group(x,y,z,options)
 d.box(0,-.13,0,w+.04,.32,1.05,ink,g)
 d.box(0,.05,0,w,.41,1,c,g)
 label(d,0,.19,.23,text,c,g,.46)
 return g
}
function device(d,x,z,text,type,c,action){
 const g=d.group(x,0,z,action)
 d.box(0,.19,0,2.5,.37,1.96,ink,g)
 if(type==='disk'){
  d.cyl(0,.49,0,1,.24,ice,g);d.cyl(0,.65,0,.65,.07,blue,g);d.cyl(0,.72,0,.25,.16,gold,g)
  d.line([.89,.81,.77],[.3,.81,-.33],.085,cream,g)
 }else{
  d.box(0,.62,0,2.24,.48,1.56,c,g)
  if(type==='cpu'){
   d.box(0,.92,0,1.2,.16,1.12,ink,g)
   for(let j=0;j<6;j++)for(let s of [-1,1])d.box(-.87+j*.35,.58,s*.87,.15,.18,.28,gold,g)
  }else for(let j=0;j<5;j++)d.box(-.83+j*.42,.93,0,.27,.18,1.22,ink,g)
 }
 label(d,0,1.56,0,text,c,g)
}
function wire(d,x1,x2,z,lit){d.line([x1,.13,z],[x2,.13,z],.095,lit?gold:ink)}
lab(403,'Hệ điều hành làm gì?','operating system kernel user mode syscall system call đặc quyền',
 'Bạn bấm mở tệp. Ứng dụng nhờ hệ điều hành làm gì trước khi những byte đầu tiên xuất hiện?',
 'Ứng dụng gửi yêu cầu đọc bằng lời gọi hệ thống.|CPU chuyển vào nhân để kiểm tra quyền và tìm dữ liệu.|Nhân trả kết quả rồi CPU tiếp tục chạy ứng dụng.',
 'ứng dụng gọi read(B)|vào nhân, kiểm tra quyền|nếu được phép, chép B byte|trả số byte hoặc báo lỗi',
 'T = t_vào + t_kiểm tra + t_chép + t_ra',
 ['Hệ điều hành chia thời gian CPU, quản lý bộ nhớ, tệp và thiết bị. Phần có đặc quyền gọi là nhân. Ứng dụng thường chạy với ít quyền hơn để một lỗi không làm hỏng dữ liệu của chương trình khác.',
 'Lời gọi hệ thống là cách ứng dụng yêu cầu nhân thực hiện một thao tác. Ví dụ, lệnh đọc chỉ rõ tệp đã mở, vùng nhớ đích và lượng dữ liệu cần đọc. Khi nhân trả kết quả, ứng dụng biết đã nhận được bao nhiêu byte hoặc có lỗi gì.',
 'Ví dụ dùng một tệp đã mở và đã có trong bộ đệm RAM. Mỗi lần vào hoặc ra khỏi nhân mất 1 µs, kiểm tra mất 2 µs và sao chép được 1 KiB/µs. Đây là số liệu giả định. Chuyển chế độ có thể vẫn chạy cùng một tiến trình.'],
 ['Đọc 4 KiB, tức 4 × 1 024 = 4 096 byte. Vào nhân hết 1 µs và kiểm tra hết 2 µs.',
 'Quyền hợp lệ nên cần 4/1 = 4 µs để chép dữ liệu.',
 'Quay lại ứng dụng hết 1 µs. Tổng là 1 + 2 + 4 + 1 = 8 µs. Nếu bị từ chối, bỏ qua sao chép nên chỉ tốn 4 µs và ứng dụng nhận lỗi.'],
 ['Ai kiểm tra yêu cầu truy cập trong ví dụ?',['Nhân hệ điều hành','Màn hình','Bản thân tệp'],0,'Nhân kiểm tra quyền đọc trước khi sao chép dữ liệu cho ứng dụng.'],
 [num('size','Đọc (KiB)',4,1,8),sel('deny','Quyền đọc','Cho phép','Từ chối')],
 ['deny',1,'Thử từ chối đọc. Bước nào biến mất và có bao nhiêu byte được chép?'],
 ({size,deny})=>{
  const bytes=deny?0:size*1024,total=4+(deny?0:size)
  return [[0,0,'Ứng dụng yêu cầu đọc '+size+' KiB. Mỗi KiB bằng 1 024 byte.'],
   [1,1,'CPU vào chế độ nhân sau 1 µs. Tiến trình vẫn là tiến trình vừa yêu cầu đọc.'],
   [1,3,'Kiểm tra mất 2 µs. '+(deny?'Quyền đọc bị từ chối.':'Quyền hợp lệ, dữ liệu đã có trong RAM.')],
   ...deny?[]:[[2,3+size,'Sao chép '+bytes+' byte từ bộ đệm trong '+size+' µs.']],
   [3,total,deny?'Nhân trả lỗi. Không chép byte nào.':'Trả kết quả '+bytes+' byte sau '+total+' µs. CPU trở về chế độ người dùng.']
  ].map(([line,t,msg],i)=>frame(line,msg,{t,bytes:line>=2?bytes:0,total},'Đã qua '+t+' µs','Đã chép '+(line>=2?bytes:0)+' B',i===0||line===3?'Ứng dụng':'Nhân'))
 },(d,p,k,s,a)=>{
  base(d,'Chạm nhân để đổi quyền đọc. Kéo nút vàng để đổi lượng dữ liệu.',33,1.08)
  wire(d,-4,4,-1.17,k>0)
  device(d,-4,-1.17,'Ứng dụng','cpu',ice,step(d,0))
  device(d,0,-1.17,'Nhân','cpu',p.deny?red:gold,edit(d,p,a[1]))
  device(d,4,-1.17,'RAM','ram',green,step(d,p.deny?2:3))
  const x=k===0||s.t===s.total?-4:k===3?4:0
  box(d,x,.65,.72,2.58,s.t===s.total?(p.deny?'Lỗi':s.bytes+' B'):k<2?'read':p.deny?'Từ chối':k===2?'Cho phép':'Sao chép',p.deny&&k>=2?red:gold,{id:'read',...step(d,k+1)})
  control(d,p,a[0])
 })
lab(404,'Thăm dò hay chờ ngắt?','polling interrupt I/O ISR',
 'Thiết bị hoàn tất một yêu cầu sau vài mili giây. CPU nên hỏi liên tục hay đợi thiết bị báo?',
 'Đặt các mốc kiểm tra cách đều nhau.|Dừng thăm dò khi nhận được kết quả.|So với cách thiết bị chủ động phát ngắt.',
 'n = ceil(T / h)|hỏi tại h, 2h, …, nh|trễ = nh − T|ngắt tại T',
 'Thăm dò n = ⌈T/h⌉ lần, trễ phát hiện = nh − T',
 ['Thăm dò định kỳ đọc cờ trạng thái tại các mốc cách nhau h. Ngắt cho phép thiết bị báo sự kiện để CPU gọi đoạn xử lý riêng. Độ trễ phát hiện là khoảng cách từ khi thiết bị xong đến khi CPU biết.',
 'Bài tính chi phí 20 µs mỗi lần hỏi và 50 µs mỗi lần phục vụ ngắt, giả sử ngắt được tiếp nhận ngay. Bỏ qua thời gian xử lý chung. Sự kiện rất dày có thể làm thăm dò tiết kiệm hơn.'],
 ['Thiết bị xong lúc 7 ms, hỏi mỗi 3 ms. Cần ⌈7/3⌉ = 3 lần ở 3, 6, 9 ms.',
 'CPU biết sau 9 − 7 = 2 ms trễ và tốn 3 × 20 = 60 µs để hỏi.',
 'Ngắt báo ngay ở 7 ms, chi phí 50 µs. Tiết kiệm 60 − 50 = 10 µs CPU trong ví dụ này.'],
 ['T = 6, h = 3 ms. Độ trễ phát hiện bằng bao nhiêu?',['0 ms','1 ms','3 ms'],0,'Ở lần hỏi thứ hai, thiết bị vừa hoàn tất và cờ đã sẵn sàng.'],
 [num('t','Xong (ms)',7,1,10),num('h','Chu kỳ (ms)',3,1,4)],['h',1,'Hỏi mỗi mili giây. Có phát hiện nhanh hơn không và tốn bao nhiêu thời gian CPU?'],
 ({t,h})=>{
  const n=Math.ceil(t/h),lag=n*h-t
  return seq(n+2).map(i=>frame(i===0?0:i<n?1:i===n?2:3,i===0?'Dấu vàng chỉ thời điểm thiết bị xong.':i<n?'Hỏi ở '+i*h+' ms, thiết bị còn bận.':i===n?'Hỏi ở '+i*h+' ms, biết kết quả muộn '+lag+' ms.':'Ngắt tại '+t+' ms. So '+n*20+' µs thăm dò với 50 µs xử lý ngắt.',{n,lag,cost:n*20},'Hỏi '+Math.min(i,n)+' lần','Trễ '+lag+' ms','CPU '+Math.min(i,n)*20+' µs'))
 },(d,p,k,s,a)=>{
  base(d,'Chạm mốc hỏi để tua đến đó. Kéo nút để đổi lúc thiết bị xong.',35,.96)
  const x=t=>-3.6+t*8.45/(s.n*p.h)
  for(const [name,z] of [['Hỏi',-1.65],['Ngắt',.31]]){
   wire(d,-3.75,5,z,true);label(d,-4.72,.65,z,name)
   d.box(x(p.t),.42,z,.09,.81,1.19,gold)
  }
  seq(s.n).forEach(j=>box(d,x((j+1)*p.h),.69,-1.65,.72,(j+1)*p.h,j>=k?ice:j+1===s.n?green:red,step(d,j+1)))
  box(d,x(p.t),.7,.31,1.12,p.t,k>s.n?green:gold,step(d,s.n+1))
  control(d,p,a[0])
 })
lab(405,'Chuyển dữ liệu bằng DMA','direct memory access programmed I/O PIO',
 'Để chuyển một khối dữ liệu vào RAM, CPU có cần tự chép từng từ máy?',
 'Tính số lượt CPU phải tự chép.|Cấu hình DMA với địa chỉ và độ dài.|Thiết bị chuyển dữ liệu rồi báo hoàn tất.',
 'lượt = byte / 4|CPU tự chép = lượt × 2|DMA chuyển khối|CPU cho DMA = 40 + 20',
 'Chi phí CPU tự chép = 2 × B/4 chu kỳ, CPU điều khiển DMA = 40 + 20 chu kỳ',
 ['Khi dùng vào ra theo chương trình, CPU chủ động chuyển dữ liệu qua thanh ghi. Với DMA, CPU thiết lập bộ điều khiển rồi có thể làm việc khác trong lúc dữ liệu đi giữa thiết bị và bộ nhớ.',
 'Mỗi từ 4 byte tốn 2 chu kỳ CPU để chép. Một lần thiết lập DMA tốn 40 chu kỳ, ngắt hoàn tất tốn 20. Chỉ đo công của CPU. Thời gian thiết bị thực hiện và tranh chấp đường truyền chưa được tính.'],
 ['Khối 256 byte gồm 256/4 = 64 từ máy.',
 'Tự chép tốn 64 × 2 = 128 chu kỳ. DMA tốn 40 + 20 = 60 chu kỳ CPU.',
 'Tiết kiệm 128 − 60 = 68 chu kỳ CPU. Với khối 64 byte, tự chép chỉ tốn 32 chu kỳ.'],
 ['Khi nào hai cách tiêu cùng số chu kỳ CPU?',['60 B','120 B','240 B'],1,'B/4 × 2 = 60 khi B = 120 byte.'],
 [num('b','Khối (B)',256,8,512,8)],['b',64,'Thử khối nhỏ 64 byte. Chi phí thiết lập DMA còn đáng trả không?'],
 ({b})=>['Có '+b/4+' từ, mỗi từ 4 byte.','CPU tự chép tốn '+b/4+' × 2 = '+b/2+' chu kỳ.','Sau 40 chu kỳ thiết lập, bộ điều khiển chuyển '+b+' byte vào RAM.','Tính thêm 20 chu kỳ báo xong. '+(b===120?'Hai cách ngang nhau.':(b>120?'DMA':'Tự chép')+' tiết kiệm '+Math.abs(b/2-60)+' chu kỳ CPU.')].map((s,i)=>frame(i,s,{pio:b/2,dma:60,delta:b/2-60},'Tự chép '+b/2,'DMA 60','Khối '+b+' B')),
 (d,p,k,s,a)=>{
  base(d,'Chạm CPU hoặc ổ đĩa để xem từng đường đi. Kéo nút để đổi kích thước.')
  wire(d,-4,4,-1.31,k===1);wire(d,-4,4,.64,k>=2)
  device(d,-4,-1.31,'Đĩa','disk',ice,step(d,2))
  device(d,0,-1.31,'CPU','cpu',gold,step(d,1))
  device(d,4,-1.31,'RAM','ram',green,step(d,3))
  box(d,0,.48,.64,2.48,'DMA · 60',green,step(d,2))
  box(d,[-4,0,-2.6,4][k],k===1?2.71:.65,k===1?-1.3:.59,1.84,p.b+' B',gold,{id:'packet',...step(d,k+1)})
  control(d,p,a[0])
 })
lab(406,'Lưu và khôi phục ngữ cảnh','PCB context switch PC PID',
 'Khi CPU đổi từ tiến trình này sang tiến trình khác, làm sao tiến trình cũ chạy tiếp đúng chỗ?',
 'Lưu vị trí lệnh và thanh ghi vào PCB.|Chọn tiến trình sẵn sàng tiếp theo.|Khôi phục bộ thanh ghi của tiến trình đó.',
 'lưu PC và thanh ghi của A|chọn B|nạp trạng thái B|khi A trở lại, phục hồi PC',
 'Thời gian chuyển = số lần chuyển × (thời gian lưu + thời gian nạp)',
 ['PCB là hồ sơ của một tiến trình. Ngoài mã định danh PID và trạng thái lập lịch, hệ điều hành cần lưu ngữ cảnh thực thi để CPU khôi phục đúng luồng. Bài xét mỗi tiến trình một luồng.',
 'A và B dùng chung một lõi. Ban đầu A sắp chạy lệnh ở địa chỉ 104, B ở 208. Mỗi lượt lưu và mỗi lượt nạp tốn cùng c µs. Không tính thời gian chọn tiến trình hoặc ảnh hưởng bộ nhớ đệm.'],
 ['A sắp chạy ở 104. Lưu vào PCB của A trong 3 µs, nạp B trong 3 µs, tổng 6 µs.',
 'B chạy 2 lệnh liên tiếp dài 4 byte nên PC tăng từ 208 lên 216.',
 'Trở lại A cần thêm 6 µs. Hai lần chuyển mất 12 µs. A tiếp tục tại 104.'],
 ['Đổi A → B rồi B → A có bao nhiêu lần nạp ngữ cảnh?',['1','2','4'],1,'Mỗi lần chuyển nạp đúng một ngữ cảnh đích.'],
 [num('c','Lưu (µs)',3,1,6),num('n','Lệnh B',2,1,5)],['n',4,'Cho B chạy bốn lệnh liên tiếp. PC của A có bị thay đổi không?'],
 ({c,n})=>{
  const end=208+4*n
  return [[0,104,0,'CPU đang giữ PC của A.'],[0,104,c,'Đã lưu PC = 104 vào PCB của A.'],[1,104,c,'Chọn B từ hàng sẵn sàng.'],[2,208,2*c,'Khôi phục B. PC chuyển sang 208.'],[2,end,2*c,'B chạy '+n+' lệnh, PC mới bằng 208 + '+n+' × 4 = '+end+'.'],[3,104,4*c,'Lưu B rồi nạp lại A. CPU tiếp tục ở 104.']].map(([l,pc,cost,msg],i)=>frame(l,msg,{pc,cost,end},'PC '+pc,'Chuyển '+cost+' µs'))
 },(d,p,k,s,a)=>{
  base(d,'Chạm một PCB để khôi phục. Kéo nút để đổi số lệnh B.',29,1.06)
  wire(d,-4,4,-1,true)
  for(const [x,t,c,i] of [[-4,'A · 104',ice,5],[0,'CPU',gold,0],[4,'B · '+(k===5?s.end:208),green,3]])device(d,x,-1,t,x?'ram':'cpu',c,step(d,i))
  box(d,k===1?-4:k===2?4:0,.57,.86,2.63,'PC '+s.pc,gold,{id:'pc',...step(d,k+1)})
  if(k!==1)label(d,-3.96,.31,.83,'PCB',ink,undefined,.39)
  control(d,p,a[1])
 })
lab(407,'Tạo tiến trình với fork và exec','Unix fork exec wait exit zombie PID',
 'Mỗi tiến trình đang chạy cùng gọi fork một lần. Sau vài vòng có bao nhiêu tiến trình?',
 'fork tạo một tiến trình con.|exec thay chương trình trong tiến trình hiện tại.|wait thu kết quả của tiến trình con đã kết thúc.',
 'với mỗi vòng: fork()|N = 2 × N|một con gọi exec()|con exit, cha wait',
 'N sau r vòng = 2ʳ, số con tạo mới = 2ʳ − 1',
 ['Trong hệ thống kiểu Unix, fork thành công trả 0 ở con và PID con ở cha. Mỗi bên chạy tiếp từ điểm sau lời gọi. Bài giả sử mỗi vòng mọi tiến trình hiện có đều tạo được một con.',
 'exec thành công thay ảnh chương trình và giữ PID. Một con đã kết thúc vẫn có thông tin trạng thái để cha thu nhận bằng wait. Bài cho mọi con kết thúc theo thứ tự từ lá lên gốc sau các vòng tạo.'],
 ['Bắt đầu với một cha. Vòng 1 có 1 + 1 = 2 tiến trình.',
 'Vòng 2 có 2 + 2 = 4. Số con mới tính từ đầu là 4 − 1 = 3.',
 'Một con chạy exec nên vẫn có 4 tiến trình. Khi cả 3 con kết thúc và được cha tương ứng thu nhận, còn 1.'],
 ['Ba vòng fork thành công tạo thêm mấy tiến trình?',['3','7','8'],1,'Tổng 2³ = 8 gồm cả tiến trình đầu tiên.'],
 [num('r','Số vòng',2,1,3)],['r',3,'Thử ba vòng. So số nút trước và sau khi một tiến trình gọi exec.'],
 ({r})=>{
  const total=2**r
  return seq(r+3).map(i=>{
   const count=i===r+2?1:2**Math.min(r,i)
   return frame(!i?0:i<=r?1:i===r+1?2:3,!i?'Một tiến trình gốc đang chạy.':i<=r?'Vòng '+i+' nhân đôi '+count/2+' thành '+count+' tiến trình.':i===r+1?'Con cuối đổi chương trình. PID giữ nguyên.':'Đã thu trạng thái của '+(total-1)+' con, còn tiến trình gốc.',{count,total},'Đang có '+count,'Đã tạo '+(2**Math.min(i,r)-1))
  })
 },(d,p,k,s,a)=>{
  base(d,'Chạm một nhánh để xem vòng tạo con. Kéo nút để thêm vòng.',19,1.51,0)
  for(let r=0;r<=p.r;r++){
   const dx=10/2**r,y=3.32-.93*r
   for(let i=0;i<2**r;i++){
    const x=(i+.5)*dx-5
    if(r)d.line([x,y,-1],[(Math.floor(i/2)+.5)*dx*2-5,y+.93,-1],.04,r<=k?gold:ink)
    const id=Array.from({length:r},(_,j)=>(i>>(r-j-1)&1)<<j).reduce((a,b)=>a+b,0)
    box(d,x,y,-1,Math.min(1.65,dx*.89),'P'+id,r>k||k===p.r+2&&id?blue:k===p.r+1&&id===s.total-1?gold:id%2?green:ice,step(d,r))
   }
  }
  label(d,0,.65,.83,'Mỗi hàng là một thời điểm',cream)
  control(d,p,a[0])
 })
lab(408,'Luồng và giới hạn tăng tốc','thread parallelism Amdahl speedup multicore',
 'Chia việc cho bốn lõi có luôn chạy nhanh gấp bốn lần? Hãy thử giữ lại một phần việc bắt buộc chạy tuần tự.',
 'Tách phần tuần tự và phần song song.|Chia đều phần song song cho các lõi.|So thời gian cũ với thời gian mới.',
 'T₁ = 100 ms|T_tuần_tự = 100 − P|Tₙ = T_tuần_tự + P/n|S = 100/Tₙ',
 'Định luật Amdahl. S(n) = 1 / ((1 − p) + p/n), p là tỉ lệ song song',
 ['Một tiến trình có thể gồm nhiều luồng. Các luồng chia sẻ mã, dữ liệu và tệp đang mở. Mỗi luồng có ngăn xếp và trạng thái thanh ghi riêng. Chạy đồng thời trên một lõi khác với thực thi song song trên nhiều lõi.',
 'Mô hình lấy công việc cố định dài 100 ms trên một lõi. Giả định mỗi lõi chạy một luồng, tải chia đều, bỏ qua phí tạo luồng và đồng bộ. Phần tuần tự giới hạn mức tăng tốc ngay cả khi có nhiều lõi.'],
 ['Trong 100 ms có 80 ms chia được, còn 20 ms phải chạy tuần tự.',
 'Bốn lõi xử lý phần song song trong 80/4 = 20 ms. Tổng còn 20 + 20 = 40 ms.',
 'Tăng tốc 100/40 = 2,5 lần. Dù số lõi rất lớn, mức tăng tốc cũng không vượt 100/20 = 5 lần.'],
 ['Giữ 50% việc tuần tự. Tăng tốc tối đa tiến tới bao nhiêu?',['2 lần','4 lần','8 lần'],0,'Dù phần song song mất rất ít thời gian, nửa công việc tuần tự vẫn cần làm.'],
 [num('n','Lõi',4,1,8),num('p','Song song (%)',80,0,100,10)],['n',8,'Tăng số lõi lên 8. Phần nào vẫn mất đúng 20 ms?'],
 ({n,p})=>{
  const t=100-p+p/n,speed=100/t
  return ['Một lõi chạy hết 100 ms.','Có '+(100-p)+' ms phải chạy tuần tự.','Phần chia được mất '+p+'/'+n+' = '+fmt(p/n)+' ms. Tổng '+fmt(t)+' ms.','Tăng tốc 100/'+fmt(t)+' ≈ '+fmt(speed)+' lần.'].map((msg,i)=>frame(i,msg,{t,speed},'Lõi '+n,'Tổng '+fmt(t)+' ms','Nhanh ×'+fmt(speed)))
 },(d,p,k,s,a)=>{
  base(d,'Chạm các cột xanh để đổi tỉ lệ song song. Kéo nút để thêm lõi.')
  const w=9.9/p.n
  for(let i=0;i<p.n;i++){
   const x=(i-(p.n-1)/2)*w,h=2.65*p.p/p.n/100,b=Math.min(2.55,w*.79)
   const g=d.group(x,0,-1,edit(d,p,a[1]))
   d.box(0,.19,0,b,.34,1.37,ink,g)
   if(h)d.box(0,.36+h/2,0,b,h,1.26,k>=2?green:blue,g)
   label(d,0,h+.69,0,fmt(p.p/p.n),ink,g,.43)
  }
  label(d,0,.78,.68,'Tuần tự '+(100-p.p)+' ms + song song '+fmt(p.p/p.n)+' ms',gold)
  control(d,p,a[0])
 })
lab(409,'Ống dẫn giữa hai tiến trình','pipe IPC blocking FIFO producer consumer',
 'Một chương trình ghi nhanh hơn chương trình kia đọc. Nếu ống dẫn hết chỗ, các byte còn lại đi đâu?',
 'Đưa byte vào cuối ống tới khi đầy.|Bên đọc lấy byte ở đầu ống.|Bên ghi tiếp tục khi có chỗ trống.',
 'ghi min(N, K)|chờ nếu còn dữ liệu|đọc min(M, đang có)|ghi nốt khi còn chỗ',
 'Đang trong ống = tổng byte đã ghi − tổng byte đã đọc, luôn từ 0 đến K',
 ['Ống dẫn truyền dòng byte theo thứ tự FIFO. Bên ghi đưa dữ liệu vào một đầu, bên đọc lấy từ đầu kia. Khi ống rỗng nhưng vẫn có bên ghi, thao tác đọc chặn có thể phải ngủ chờ.',
 'Đây là mô hình các lần ghi từng byte, không phải một lần ghi nguyên tử nguyên khối. Có 8 byte mang số 1 đến 8. Dữ liệu vẫn ở phía gửi khi ống đầy. Bài dừng sau một đợt đọc và ghi bù.'],
 ['Ống chứa 5 byte. Bên gửi ghi lần lượt 5 trong 8 byte rồi còn 3 byte chưa ghi.',
 'Bên nhận đọc 2 byte đầu. Trong ống còn 5 − 2 = 3 byte, trống 2 chỗ.',
 'Ghi bù 2 byte. Đã đọc 2, đang trong ống 5, còn bên gửi 1. Kiểm tra 2 + 5 + 1 = 8.'],
 ['Đầy 5 byte, vừa đọc 3 byte. Ghi được thêm bao nhiêu?',['2','3','5'],1,'Ba byte đã rời ống, trả lại ba vị trí trống.'],
 [num('cap','Sức chứa',5,2,8),num('m','Muốn đọc',2,1,6)],['m',4,'Đọc 4 byte trong một đợt. Bên ghi còn phải chờ không?'],
 ({cap,m})=>{
  const r=Math.min(m,cap),end=Math.min(8,cap+r)
  return [[cap,0,'Đã ghi '+cap+' byte vào ống.'],[cap,0,cap===8?'Không còn byte cần ghi.':'Bên ghi phải chờ với '+(8-cap)+' byte chưa ghi.'],[cap,r,'Đọc '+r+' byte ở đầu ống. Còn '+(cap-r)+' byte.'],[end,r,'Ghi thêm '+(end-cap)+' byte, còn '+(8-end)+' ở máy gửi.']].map(([w,read,msg],i)=>frame(i,msg,{w,read,used:w-read,pending:8-w},'Chưa ghi '+(8-w),'Trong ống '+(w-read),'Đã đọc '+read))
 },(d,p,k,s,a)=>{
  base(d,'Chạm các hàng để xem thời điểm ghi và đọc. Kéo nút đổi sức chứa.',40,.87)
  ;[['Gửi',s.w,8,ice],['Ống',s.read,s.w,gold],['Nhận',0,s.read,green]].forEach(([t,start,end,c],row)=>{
   const z=-2.15+row*1.32
   label(d,-4.49,.4,z,t)
   for(let j=0;j<(row===1?p.cap:8);j++)d.box(-3+j*1.11,.09,z,1.06,.16,1.15,ink)
   for(let j=start;j<end;j++)box(d,-3+(j-start)*1.11,.53,z,.95,j+1,c,{id:'b'+j,...step(d,[0,3,2][row])})
  })
  control(d,p,a[0])
 })
lab(410,'Bộ nhớ chung và sao chép','IPC shared memory mmap shared pages copy',
 'Hai tiến trình có thể nhìn cùng dữ liệu dù địa chỉ ảo khác nhau. Khi nào việc thiết lập vùng chung có lợi?',
 'So hai lần sao chép qua nhân với một lần thiết lập.|Ánh xạ cùng khung vào hai không gian địa chỉ.|Đồng bộ sau mỗi đợt ghi để bên đọc thấy dữ liệu hợp lệ.',
 'ống = 2 × n × B / v|ánh xạ cùng khung|chung = 6 + n × 1|so hai chi phí',
 'T_ống = 2nB/v, T_chung = t_tạo + n × t_đồng bộ',
 ['Với vùng chung, hai bảng trang có thể trỏ tới cùng khung vật lý. Tiến trình ghi và đọc phải thống nhất thời điểm sử dụng, chẳng hạn dùng hai semaphore báo trống và đầy.',
 'Mô hình chỉ so chi phí truyền phụ trội. Ống dùng hai lần sao chép mỗi thông điệp ở 1 KiB/µs. Vùng chung tốn 6 µs thiết lập và 1 µs đồng bộ mỗi thông điệp. Bỏ qua chi phí tạo và sử dụng nội dung mà hai cách đều cần.'],
 ['Chuyển 4 thông điệp, mỗi thông điệp 2 KiB. Sao chép qua ống mất 2 × 4 × 2 = 16 µs.',
 'Vùng chung mất 6 + 4 × 1 = 10 µs.',
 'Tiết kiệm 6 µs. Nếu chỉ gửi 1 thông điệp, chi phí là 4 và 7 µs, lúc này ống rẻ hơn.'],
 ['Hai tiến trình dùng vùng chung có cần đồng bộ?',['Luôn tự đồng bộ','Có khi ghi và đọc đồng thời','Chỉ khi hết RAM'],1,'Ánh xạ chung không tự bảo đảm bên ghi đã hoàn tất trước khi bên đọc truy cập.'],
 [num('n','Số lần',4,1,8),num('b','KiB mỗi lần',2,1,6)],['n',1,'Chỉ gửi một lần. Chi phí tạo vùng chung có còn đáng trả?'],
 ({n,b})=>{
  const pipe=2*n*b,shared=6+n
  return ['Hai lần chép mỗi thông điệp mất tổng '+pipe+' µs.','Hai địa chỉ ảo khác nhau cùng trỏ vào khung 5.','Tạo vùng chung và đồng bộ mất 6 + '+n+' = '+shared+' µs.','Chênh lệch '+Math.abs(shared-pipe)+' µs. '+(shared===pipe?'Hai cách bằng nhau.':shared<pipe?'Vùng chung rẻ hơn.':'Ống rẻ hơn.')].map((m,i)=>frame(i,m,{pipe,shared},'Ống '+pipe+' µs','Chung '+shared+' µs'))
 },(d,p,k,s,a)=>{
  base(d,'Chạm tiến trình để đổi cỡ thông điệp. Kéo nút để đổi số lần gửi.')
  wire(d,-4,4,-1.2,k>0)
  for(const i of [-1,1])device(d,i*4,-1.2,i<0?'P1 · trang 2':'P2 · trang 7','cpu',ice,edit(d,p,a[1]))
  device(d,0,-1.2,k?'Khung 5':'Ống','ram',k?green:gold,step(d,1))
  seq(p.n).forEach(i=>box(d,(i-(p.n-1)/2)*1.21,.46,.69,1.05,i+1,k>=2?green:gold,step(d,2)))
  control(d,p,a[0])
 })
lab(423,'Quyền tệp trong Unix','permission chmod rwx UID GID ACL',
 'Một tệp ghi 640. Chủ sở hữu, thành viên nhóm và những người khác có thể làm gì?',
 'Tách ba chữ số theo chủ, nhóm và người khác.|Chọn đúng một lớp quyền.|Tách chữ số thành đọc 4, ghi 2 và thực thi 1.',
 'mode = ba chữ số bát phân|chọn lớp theo UID và GID|bit = đọc 4, ghi 2, chạy 1|cho phép nếu mode_lớp AND bit ≠ 0',
 'Mỗi chữ số = 4r + 2w + x, với r, w, x nhận 0 hoặc 1',
 ['Ở một tệp thường, r cho phép đọc, w cho phép ghi, x là quyền thực thi. Hệ thống xét chủ tệp trước, sau đó nhóm, cuối cùng các tài khoản khác. Các chữ số không cộng dồn giữa các lớp.',
 'Giả sử đã có quyền đi qua mọi thư mục cha và chỉ xét ba nhóm bit quyền cơ bản. Không xét đặc quyền, ACL mở rộng hoặc các hạn chế bổ sung. Với thư mục, ý nghĩa các bit khác với tệp thường.'],
 ['Quyền 640 ứng với chủ 6, nhóm 4, người khác 0.',
 'Người thuộc nhóm nhưng không phải chủ dùng số 4 = 4 × 1 + 2 × 0 + 0, chỉ có quyền đọc.',
 'Khi xin ghi, 4 AND 2 = 0 nên bị từ chối. Nếu là chủ, 6 AND 2 = 2 nên được phép.'],
 ['Quyền 5 biểu diễn tổ hợp nào?',['Đọc và ghi','Đọc và chạy','Chỉ chạy'],1,'5 = 4 + 1, có bit đọc và thực thi.'],
 [sel('who','Vai trò','Nhóm','Chủ','Khác'),sel('op','Xin','Ghi','Đọc','Chạy'),sel('mode','Quyền','640','755','600')],
 ['who',1,'Giữ yêu cầu ghi, chuyển từ thành viên nhóm sang chủ tệp. Kết quả thay đổi thế nào?'],
 ({who,op,mode})=>{
  const digits=['640','755','600'][mode],selected=[1,0,2][who],v=+digits[selected],mask=[2,4,1][op],ok=!!(v&mask)
  return ['Tách '+digits+' thành ba lớp quyền.','Dùng chữ số thứ '+(selected+1)+', giá trị '+v+'.','Kiểm tra bit '+mask+' của lớp vừa chọn.',v+' AND '+mask+' = '+(v&mask)+(ok?'. Cho phép.':'. Từ chối.')].map((msg,i)=>frame(i,msg,{digits,selected,v,mask,ok},'Quyền '+digits,'Bit '+mask,i===3?(ok?'Cho phép':'Từ chối'):'Đang xét'))
 },(d,p,k,s,a)=>{
  base(d,'Chạm dãy quyền để đổi thao tác. Kéo nút để chọn vai trò.',31,1.1,0)
  ;['Chủ','Nhóm','Khác'].forEach((t,j)=>{
   const x=(j-1)*3.58
   label(d,x,2.04,-1.32,t+' · '+s.digits[j],s.selected===j?gold:ink)
   ;[4,2,1].forEach((m,i)=>{
    const on=!!(+s.digits[j]&m),hi=s.selected===j&&m===s.mask&&k>1
    box(d,x+(i-1)*1.03,.75,-.61,.94,'rwx'[i],hi?(on?gold:red):on?green:ice,{name:'Xét quyền '+m,click:()=>d.set('op',[1,0,2][i],true)})
   })
  })
  label(d,0,.35,.86,k===3?s.ok?'Cho phép':'Từ chối':'Đọc 4 · Ghi 2 · Chạy 1',k===3?s.ok?green:red:cream)
  control(d,p,a[0])
 })
lab(424,'Dịch địa chỉ trong máy ảo','virtual machine hypervisor nested paging EPT',
 'Hệ điều hành khách tưởng nó đang quản lý RAM thật. Địa chỉ đó đi qua những bảng nào để tới bộ nhớ của máy chủ?',
 'Tách địa chỉ ảo của chương trình khách.|Bảng trang khách chọn khung vật lý khách.|Bảng tầng hai ánh xạ sang khung trên máy chủ.',
 'trang, lệch = divmod(VA, 1024)|g = bảng khách[trang]|h = bảng tầng hai[g]|PA = h × 1024 + lệch',
 'GPA = g × S + d, HPA = h × S + d, với S là cỡ trang và d là độ lệch',
 ['Máy ảo chạy một hệ điều hành khách. Bộ quản lý máy ảo thiết lập tầng ánh xạ giữa bộ nhớ vật lý mà khách thấy và bộ nhớ vật lý thật. Nhờ đó nhiều máy ảo có thể dùng cùng số khung khách.',
 'Để dễ tính, cả hai tầng dùng trang giả định 1 KiB. Trang 2 của khách ánh xạ sang khung khách 3. Chỉ đếm kết quả hai phép ánh xạ cho một địa chỉ, không đếm toàn bộ lần đọc bảng trang khi TLB trượt.'],
 ['Địa chỉ ảo 2 053 = 2 × 1 024 + 5, lấy trang 2 và lệch 5.',
 'Khung khách là 3 nên địa chỉ vật lý khách là 3 × 1 024 + 5 = 3 077.',
 'Máy chủ ánh xạ 3 sang 7. Địa chỉ cuối là 7 × 1 024 + 5 = 7 173.'],
 ['Giá trị nào giữ nguyên qua hai ánh xạ cùng cỡ trang?',['Số trang','Độ lệch','Số khung'],1,'Cả hai phép dịch chỉ thay phần số khung.'],
 [num('h','Khung chủ',7,0,7),num('d','Lệch',5,0,15)],['h',1,'Đổi khung chủ thành 1. Địa chỉ khách có đổi theo không?'],
 ({h,d})=>{
  const va=2048+d,gpa=3072+d,hpa=h*1024+d
  return ['VA '+va+' có trang 2, lệch '+d+'.','Khách dịch sang khung 3, địa chỉ '+gpa+'.','Tầng hai ánh xạ khung 3 vào khung '+h+'.','Địa chỉ máy chủ bằng '+h+' × 1 024 + '+d+' = '+hpa+'.'].map((msg,i)=>frame(i,msg,{va,gpa,hpa},'VA '+va,'Khách '+gpa,'Chủ '+hpa))
 },(d,p,k,s,a)=>{
  base(d,'Chạm một địa chỉ để xem phép dịch. Kéo nút để đổi khung chủ.')
  wire(d,-4,4,-.8,true)
  ;[s.va,s.gpa,s.hpa].forEach((v,j)=>{
   const x=(j-1)*3.87
   device(d,x,-.8,['Trang 2','Khách 3','Chủ '+p.h][j],'ram',j===Math.min(k,2)?gold:ice,step(d,[0,1,3][j]))
   label(d,x,.37,.76,v,j<=k?green:ink)
  })
  control(d,p,a[0])
 })
lab(425,'Hạn mức CPU với cgroup','container Linux quota period throttling cpu.max',
 'Hai luồng có thể dùng hết 40 ms ngân sách chỉ trong 20 ms thực. Điều gì xảy ra với phần còn lại của chu kỳ?',
 'Đặt ngân sách cho một nhóm tiến trình.|Cộng thời gian của mọi lõi đang chạy cho nhóm.|Tạm dừng khi hết ngân sách, nạp lại vào chu kỳ mới.',
 'chu kỳ = 100 ms|mỗi ms tiêu n ms CPU|chạy = min(100, Q/n)|đợi = 100 − chạy',
 'Thời gian chạy đồng thời = min(P, Q/n), số lõi trung bình = min(n, Q/P)',
 ['Trong Linux, cgroup gom tiến trình để quản lý tài nguyên. Container dùng chung nhân máy chủ và có thể bị giới hạn tổng thời gian CPU. Hạn mức không gắn cứng chương trình vào một lõi.',
 'Giả sử n luồng luôn có việc, đủ n lõi, không chia sẻ với nhóm khác, hạn mức Q ms trên P = 100 ms và không có ngân sách dự trữ. Mô hình liên tục bỏ qua độ hạt của bộ lập lịch.'],
 ['Hạn mức 40 ms trên chu kỳ 100 ms cho tối đa 40/100 = 0,4 lõi trung bình.',
 'Hai luồng chạy đồng thời trên hai lõi. Sau 40/2 = 20 ms thực nhóm đã dùng 40 ms CPU.',
 'Phải đợi 100 − 20 = 80 ms tới lần cấp tiếp. Dùng một lõi sẽ chạy được 40 ms thực.'],
 ['Ba lõi chạy liên tục dùng hết 60 ms CPU sau bao lâu?',['20 ms','60 ms','180 ms'],0,'Mỗi ms thực tiêu 3 ms CPU, nên hết sau 60/3 = 20 ms.'],
 [num('q','Hạn (ms)',40,20,160,20),num('n','Lõi',2,1,4)],['n',1,'Đổi về một lõi. Thời gian chạy liên tục dài hơn hay ngắn hơn?'],
 ({q,n})=>{
  const run=Math.min(100,q/n),idle=100-run
  return ['Bắt đầu chu kỳ 100 ms với '+q+' ms CPU.','Mỗi ms thực dùng '+n+' ms CPU.','Nhóm chạy đồng thời trong '+fmt(run)+' ms.',idle?'Bị giới hạn trong '+fmt(idle)+' ms cuối chu kỳ.':'Đủ ngân sách chạy trọn chu kỳ.'].map((m,i)=>frame(i,m,{run,idle},'Chạy '+fmt(run)+' ms','Đợi '+fmt(idle)+' ms'))
 },(d,p,k,s,a)=>{
  base(d,'Chạm thanh để đổi số lõi. Kéo nút để cấp thêm thời gian CPU.',29,1.26)
  seq(p.n).forEach(i=>{
   const g=d.group(.61,.34+.76*i,-.86,edit(d,p,a[1])),w=8.8*s.run/100
   d.box(0,0,0,8.8,.54,.81,k===3?red:ink,g);d.box((w-8.8)/2,0,.42,w,.53,.2,k>=2?green:gold,g)
   label(d,-5.42,.07,0,'Lõi '+(i+1),ink,g,.43)
  })
  label(d,.6,.26,.8,'0 ms                 50                 100 ms',cream)
  control(d,p,a[0])
 })
lab(426,'Từ lệnh đọc tệp đến RAM','read page cache DMA I/O filesystem system call tổng hợp',
 'Mở lại cùng một đoạn tệp, ứng dụng thường nhận kết quả sớm hơn. Hãy lần theo hai yêu cầu đọc liên tiếp.',
 'Gọi nhân và tra bộ đệm trang.|Nếu chưa có, đợi thiết bị và DMA chuyển dữ liệu.|Chép cho ứng dụng. Lặp lại để so hai lần đọc.',
 'mỗi lần: tra bộ đệm|nếu trượt: đợi thiết bị|đưa trang vào RAM|chép rồi trả cho ứng dụng',
 'T = t_tra + t_chép + I_trượt × t_thiết bị. I_trượt bằng 1 khi thiếu trang, bằng 0 khi trúng.',
 ['Giả sử đọc lại cùng một khối của tệp đã mở. Ban đầu khối chưa ở RAM. Nếu trượt bộ đệm, tiến trình chờ trong lúc thiết bị chuyển dữ liệu. Khi hoàn tất, một ngắt cho phép nhân đánh thức tiến trình.',
 'Mỗi lần gọi và tra cứu tính chung 10 µs, sao chép và trả về 20 µs. Thời gian thiết bị gồm DMA và thông báo hoàn tất. Bỏ qua đọc trước và thời gian chờ CPU. Bật thu hồi để thử khi trang bị lấy mất giữa hai lần đọc.'],
 ['Đĩa mất 4 ms = 4 000 µs. Lần đầu tốn 10 + 4 000 + 20 = 4 030 µs.',
 'Lần hai dữ liệu còn ở RAM nên tốn 10 + 20 = 30 µs.',
 'Tổng 4 060 µs. Nếu khối bị thu hồi thì cần 8 060 µs cho hai lần, nhiều hơn 4 000 µs.'],
 ['Khi lần hai trúng bộ đệm, bước nào vẫn còn?',['Đợi đĩa','Nạp lại từ đĩa','Chép cho ứng dụng'],2,'Mô hình đọc thông thường chép từ bộ đệm trang của nhân sang vùng nhận của ứng dụng.'],
 [num('ms','Đĩa (ms)',4,1,8),sel('evict','Thu hồi','Không','Có')],['evict',1,'Thu hồi trang giữa hai lần đọc. Kiểm tra lại tổng thời gian chờ và số lần dùng đĩa.'],
 ({ms,evict})=>{
  const out=[],times=[0,0]
  let disk=0
  for(let r=0;r<2;r++){
   const miss=!r||evict
   function add(l,m,node){
    out.push(frame(l,'Lần '+(r+1)+'. '+m,{times:[...times],disk,node,r},'Đọc 1 · '+times[0]+' µs','Đọc 2 · '+times[1]+' µs','Đĩa '+disk+' lần'))
   }
   times[r]+=10
   add(0,miss?(r?'Trang đã bị thu hồi.':'Bộ đệm chưa có dữ liệu.'):'Đã tìm thấy trang trong RAM.',1)
   if(miss){
    disk++;add(1,'Tiến trình ngủ chờ thiết bị đọc khối.',2)
    times[r]+=ms*1000;add(2,'DMA hoàn tất sau '+ms*1000+' µs. Đánh thức tiến trình.',1)
   }
   times[r]+=20;add(3,'Trả dữ liệu sau '+times[r]+' µs.'+(r?' Hai lần cộng lại '+(times[0]+times[1])+' µs.':''),0)
  }
  return out
 },(d,p,k,s,a)=>{
  base(d,'Chạm RAM để thử thu hồi trang. Kéo nút để đổi độ trễ đĩa.')
  wire(d,-4,4,-1,true)
  for(const [i,t] of ['Ứng dụng','RAM','Đĩa'].entries())device(d,(i-1)*4,-1,t,['cpu','ram','disk'][i],s.node===i?gold:ice,i===1?edit(d,p,a[1]):step(d,i?1:0))
  box(d,(s.node-1)*4,.49,.75,2.59,['Nhận','Tra trang','Đợi đĩa'][s.node],s.node===2?red:green,{id:'data',...step(d,k+1)})
  control(d,p,a[0])
 })
})()
