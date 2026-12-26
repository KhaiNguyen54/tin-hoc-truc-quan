const cpuNames=['ADD','LW','SW','BEQ']
const instruction=()=>opt('op','Lệnh',...cpuNames)
const stages=['IF','ID','EX','MEM','WB']
const paths=[[0,1,2,4],[0,1,2,3,4],[0,1,2,3],[0,1,2]]
function signalBoard(b,{op},k,s){
 b.tip('Chạm bên dưới để đổi lệnh. Chạm một tầng để xem tín hiệu khi đi qua tầng đó.')
 for(const j of range(5)){
  const i=s.path.indexOf(j),used=i!==-1
  const col=i===k?gold:!used?slate:i<k?mint:blue
  b.chip(xx(j,5),-1.63,1.87,stages[j],used?s.values[j]:'—',col,used?b.go(i):b.flip('op'))
  if(j)b.wire([[xx(j-1,5),-1.63],[xx(j,5),-1.63]],used&&k>=i)
 }
 if(op===0)b.wire([[0,-1],[0,-.33],[xx(4,5),-.33],[xx(4,5),-1]],k>=3)
 b.row(.71,s.controls,op,i=>({name:cpuNames[i],click:()=>b.edit('op',i)}))
 b.pulse(xx(s.path[k],5),-.56)
}
lab(475,'Đường dữ liệu và tín hiệu ghi','single cycle datapath control unit MemRead MemWrite RegWrite ALUSrc MUX',
 'ADD, LW, SW và BEQ đi qua cùng phần cứng. Bộ điều khiển quyết định khi nào ghi thanh ghi, khi nào ghi RAM.',
 'Giải mã opcode để chọn các đường hoạt động.|ALU cộng, tính địa chỉ hoặc so sánh.|Mở đúng tín hiệu ghi ở đích và chọn PC mới.',
 'IF: lấy lệnh tại PC|ID: đọc x5, x6 và tạo hằng|EX: cộng hoặc so sánh|MEM: đọc hay ghi nếu cần|WB: ghi kết quả nếu cần',
 'Địa chỉ LW, SW = x5 + 4. Đích BEQ = PC + 8\nRegWrite = ADD ∨ LW. MemWrite = SW. MemRead = LW.',
 'Đường dữ liệu gồm các khối lưu và biến đổi bit. Bộ điều khiển chọn nguồn thứ hai của ALU, ngõ vào ghi trả và tín hiệu cho phép ghi. Mẫu dùng x5 = 64, RAM[68] = 21, PC = 0x100.|ADD ghi tổng vào x7. LW ghi từ vừa nạp vào x7. SW dùng x6 làm dữ liệu. BEQ chỉ thay đổi đường chọn PC sau so sánh. Các bước hiển thị là chặng tín hiệu trong một lệnh, không nhất thiết là các chu kỳ riêng.',
 'Chọn ADD. Đọc x5 = 64, x6 = 12 nên ALU cho 76.|Không cần RAM dữ liệu. RegWrite = 1, MemWrite = 0. Bộ chọn ghi trả lấy kết quả ALU vào x7.|PC tăng 4 thành 0x104. Nếu đổi sang SW, địa chỉ là 68 và dữ liệu cần ghi là 12.',
 quiz('Lệnh nào bật MemWrite nhưng tắt RegWrite?','LW|SW|ADD',1,'SW chỉ dùng thanh ghi làm nguồn rồi ghi từ vào bộ nhớ.'),
 [instruction(),num('b','x6',12,0,64)],['op',2,'Đổi ADD thành SW. Hãy tách địa chỉ do ALU tính khỏi dữ liệu cần ghi.'],
 ({op,b})=>{
  const path=paths[op],alu=[64+b,68,68,64-b][op],v=op===1?21:alu,pc=op===3&&!alu?264:260
  const values=[cpuNames[op],'64, '+b,alu,op===1?21:b,v]
  const messages=['PC 0x100 chọn lệnh '+cpuNames[op]+'.','Giải mã. '+['Hai nguồn là x5 và x6.','Đọc x5. Hằng địa chỉ bằng 4.','x5 là cơ sở, x6 giữ dữ liệu ghi.','So sánh x5 và x6.'][op],
   op===3?'64 − '+b+' = '+alu+'. Chọn PC '+hex(pc)+'.':op?'ALU tính địa chỉ 64 + 4 = 68.':'ALU tính 64 + '+b+' = '+alu+'.',
   op===1?'Đọc 21 từ địa chỉ 68.':'Ghi x6 = '+b+' vào địa chỉ 68. Không ghi x7.','Ghi '+v+' vào x7. PC mới 0x104.']
  return path.map((stage,k)=>frame(stage,messages[stage],{path,values,controls:cpuNames,alu,pc,reg:stage===4?v:0,mem:op===2&&stage===3?b:21},
   'RegWrite '+Number(op<2),'MemWrite '+Number(op===2),'PC '+hex(k===path.length-1?pc:256)))
 },signalBoard)

const latency=(mem,alu)=>[200,100,alu,mem,100]
function timeBars(b,p,k,{totals,durations}){
 b.tip('Chạm một thanh để chọn đường lệnh. Kéo khối MEM để đổi độ trễ bộ nhớ.')
 const max=Math.max(...totals)
 for(const [i,t] of totals.entries()){
  const z=-2.3+i*1.04
  b.label(-4.7,.5,z,cpuNames[i],.45,i===k?gold:ink)
  let x=-3.79
  for(const j of paths[i]){
   const w=7.29*durations[j]/max
   const action=j===3?{...b.go(i),name:'Chỉnh MEM',drop:a=>b.edit('mem',(a+3.79)*max/7.29*2-2*(durations[0]+durations[1]+durations[2]))}:b.go(i)
   const g=b.group(x+w/2,0,z,action)
   b.box(0,.28,0,w-.04,.56,.91,colors[j],g)
   if(w>.75)b.label(0,.73,0,stages[j],.38,cream,g,w)
   x+=w
  }
  b.label(4.53,.59,z,t,.49,k===i?gold:ink)
 }
}
lab(476,'CPU đơn chu kỳ và đường dài nhất','critical path single cycle propagation delay clock period ps GHz',
 'Một lệnh chỉ cần ALU, lệnh khác phải đọc thêm RAM. Vì sao cả hai vẫn phải dùng cùng chu kỳ dài?',
 'Cộng độ trễ các khối nối tiếp trên từng đường.|So sánh thời gian hoàn thành bốn loại lệnh.|Chọn chu kỳ tối thiểu bằng đường dài nhất.',
 'ADD = IF + ID + EX + WB|LW = ADD + MEM|SW = IF + ID + EX + MEM|BEQ = IF + ID + EX|T = max(ADD, LW, SW, BEQ)',
 'Tđơn ≥ max Σ tᵢ trên từng đường\nNếu T tính bằng ps thì fmax tính bằng GHz = 1000 / T.',
 'Máy đơn chu kỳ hoàn thành mỗi lệnh trong một chu kỳ. Một đồng hồ dùng chung phải chờ đường chậm nhất ổn định. Với các đường song song, chỉ cộng các trễ nối tiếp rồi lấy giá trị lớn nhất khi hợp dòng.|Dùng IF = 200 ps, ID = WB = 100 ps. Trễ MUX và dây đã gộp vào các khối, bỏ qua thời gian chốt. Nhánh giả sử địa chỉ đích đã sẵn sàng khi EX so sánh xong.',
 'EX = 150 ps và MEM = 250 ps. ADD cần 200 + 100 + 150 + 100 = 550 ps.|LW cần 800 ps. SW cần 700 ps. BEQ cần 450 ps.|Chọn chu kỳ 800 ps cho tất cả lệnh, tần số tối đa 1000/800 = 1,25 GHz.',
 quiz('Với số liệu mẫu, lệnh nào quyết định chu kỳ?','ADD|BEQ|LW',2,'LW đi qua đủ năm khối nên cần tới 800 ps.'),
 [num('mem','MEM ps',250,100,400,25),num('alu','EX ps',150,100,300,25)],['mem',100,'Giảm trễ RAM 150 ps. Đường ADD có ngắn đi không?'],
 ({mem,alu})=>{
  const durations=latency(mem,alu),totals=paths.map(path=>path.reduce((s,j)=>s+durations[j],0)),period=Math.max(...totals)
  return walk({totals,durations,period},[...totals.map((t,i)=>cpuNames[i]+' cần '+paths[i].map(j=>durations[j]).join(' + ')+' = '+t+' ps.'),'Chọn '+period+' ps, tức tối đa '+fmt(1000/period)+' GHz.'],k=>k<4?[cpuNames[k],totals[k]+' ps']:['Chu kỳ '+period+' ps',fmt(1000/period)+' GHz'])
 },timeBars)

lab(477,'CPU đa chu kỳ','multi cycle FSM clock CPI finite state datapath IR MDR ALUOut',
 'Nếu chia một lệnh thành nhiều chu kỳ ngắn, mỗi loại lệnh có thể kết thúc ngay khi xong phần việc của nó.',
 'Chọn các tầng cần dùng cho lệnh.|Lấy thời gian khối chậm nhất cộng trễ chốt.|Đếm số chu kỳ của lệnh rồi nhân với chu kỳ mới.',
 'IF: IR ← lệnh|ID: A,B ← hai nguồn|EX: chốt ALUOut|MEM: trao đổi với RAM|WB: ghi trả nếu cần',
 'Tđa = max(tIF,tID,tEX,tMEM,tWB) + t_chốt\nThời gian lệnh j = số chu kỳ j × Tđa',
 'Máy đa chu kỳ dùng thanh ghi trung gian như IR, MDR và ALUOut để giữ dữ liệu từ bước trước. Cùng khối phần cứng có thể dùng lại ở chu kỳ khác. Mỗi lệnh đang xét kết thúc rồi lệnh sau mới bắt đầu.|Mẫu có trễ từng khối 200, 100, 150, 250, 100 ps và thêm trễ chốt mỗi chu kỳ. Hãy so thời gian hoàn thành, không chỉ tần số. Với các số này, tách nhiều chu kỳ có thể chậm hơn máy đơn chu kỳ 800 ps.',
 'Khối chậm nhất là MEM 250 ps. Trễ chốt 20 ps nên chu kỳ là 270 ps.|ADD đi qua IF, ID, EX, WB. Bốn chu kỳ mất 4 × 270 = 1080 ps.|LW cần 5 × 270 = 1350 ps. BEQ cần 3 × 270 = 810 ps.',
 quiz('Với T = 270 ps, BEQ dùng 3 chu kỳ mất bao lâu?','810 ps|270 ps|1350 ps',0,'Mỗi bước tốn trọn chu kỳ. 3 × 270 = 810 ps.'),
 [instruction(),num('latch','Chốt ps',20,0,60,5)],['op',3,'BEQ dừng ngay sau EX. So sánh với LW khi trễ chốt không đổi.'],
 ({op,latch})=>{
  const path=paths[op],period=250+latch
  return path.map((j,k)=>frame(j,'Chu kỳ '+(k+1)+' chạy '+stages[j]+'. '+['Giữ lệnh trong IR.','Lưu toán hạng A, B.','Chốt kết quả ALU.',op===1?'Nạp dữ liệu vào MDR.':'Hoàn tất ghi RAM.','Ghi vào thanh ghi đích.'][j],
   {path,values:['IR','A, B','ALUOut',op===1?'MDR':'Ghi','rd'],controls:cpuNames,cycles:k+1,time:(k+1)*period,period},'Chu kỳ '+(k+1),'T '+period+' ps','Tổng '+(k+1)*period+' ps'))
 },signalBoard)

lab(478,'Điều khiển vi chương trình','microcode hardwired control store microinstruction sequencer µPC',
 'Ai bật tín hiệu ghi ở mỗi chu kỳ? Thử đọc các từ điều khiển từ một ROM nhỏ bên trong bộ xử lý.',
 'Vi địa chỉ chọn một hàng ROM điều khiển.|Tách bốn bit IR, ALU, RAM, ghi thanh ghi.|Chuyển đến hàng kế hoặc trở về hàng nạp lệnh.',
 'µPC = 0|u = ROM[µPC]|kích hoạt các bit của u|µPC = địa_chỉ_kế(u, opcode)',
 'N hàng cần ⌈log₂ N⌉ bit địa chỉ\nMỗi hàng mẫu = 4 bit điều khiển + 3 bit địa chỉ kế.',
 'Mạch điều khiển nối cứng tạo tín hiệu từ logic và trạng thái. Điều khiển vi chương trình đọc một chuỗi từ điều khiển lưu trong ROM. Cả hai có thể thực hiện cùng tập lệnh. Vi địa chỉ µPC là trạng thái nội bộ, khác PC của chương trình.|ROM rút gọn gồm hàng 0 nạp lệnh, hàng 1 tính, hàng 2 đọc RAM, hàng 3 ghi thanh ghi, hàng 4 ghi RAM. Ở hàng 1, logic phân luồng chọn hàng kế theo opcode. Tín hiệu RAM cho phép truy cập, chiều đọc hay ghi do hàng đang dùng quyết định.',
 'Năm hàng cần ⌈log₂5⌉ = 3 bit vi địa chỉ. Mỗi hàng có 4 + 3 = 7 bit, tổng dữ liệu hữu ích 35 bit.|ADD theo 0 → 1 → 3. Các mẫu điều khiển là 1000, 0100, 0001.|Ba vi bước kết thúc bằng ghi thanh ghi. LW cần thêm hàng 2 nên đi bốn vi bước.',
 quiz('Năm hàng ROM cần tối thiểu bao nhiêu bit để chọn hàng?','2|3|5',1,'Hai bit chỉ chọn được bốn hàng. Ba bit chọn tối đa tám hàng.'),
 [opt('op','Lệnh','ADD','LW','SW')],['op',2,'SW đi qua hàng nào thay cho hàng ghi thanh ghi?'],
 ({op})=>{
  const route=[[0,1,3],[0,1,2,3],[0,1,4]][op]
  return route.map((addr,k)=>{
   const mask=[8,4,2,1,2][addr],next=route[k+1]??0
   return frame(k===0?0:k===route.length-1?3:2,'Hàng '+addr+' phát '+bits(mask,4)+' để '+['nạp lệnh','tính ALU','đọc RAM','ghi thanh ghi','ghi RAM'][addr]+'. Địa chỉ kế là '+next+'.',{route,addr,mask,next},'µPC '+addr,'Từ '+bits(mask,4),'Bước '+(k+1))
  })
 },
 (b,p,k,{route,addr,mask,next})=>{
  b.tip('Chạm hàng ROM trong đường đi để xem từ điều khiển phát ra.')
  b.row(-1.8,range(5).map(i=>'ROM '+i),addr,i=>route.includes(i)?b.go(route.indexOf(i)):b.flip('op'),i=>route.includes(i)?blue:slate)
  b.wire([[xx(addr,5),-1.22],[0,.1],[xx(next,5),-1.22]])
  b.row(.62,['IR','ALU','RAM','Ghi rd'],3-Math.log2(mask),()=>b.go(k+1),()=>steel)
 })

lab(479,'CPI trung bình và thời gian CPU','performance instruction mix weighted CPI IC clock cycles time',
 'Một chương trình có ít lệnh truy cập bộ nhớ nhưng chúng có thể chiếm phần lớn thời gian. Làm sao đo đúng?',
 'Đếm số lệnh thực thi theo từng nhóm.|Nhân số lệnh mỗi nhóm với CPI của nhóm đó.|Chia tổng chu kỳ cho tổng số lệnh và đổi ra thời gian.',
 'N = 100 lệnh|chu kỳ ALU = (100 − M) × 1|chu kỳ nhớ = M × C|CPI = tổng chu kỳ / N|thời gian ns = chu kỳ / GHz',
 'CPI = Σ(Nᵢ × CPIᵢ) / Σ Nᵢ\nT_CPU = IC × CPI / f',
 'IC là số lệnh động, tính lại mỗi lần lặp qua một lệnh. CPI là số chu kỳ trung bình của một lệnh trong khoảng đo. Phải lấy trung bình theo tần suất thực hiện từng nhóm.|Mẫu dùng 100 lệnh trên bộ xử lý 2 GHz, tức 2 chu kỳ mỗi ns. Chi phí nhóm nhớ đã gồm chờ bộ nhớ nên không cộng lần thứ hai. Chưa tính thời gian tiến trình bị ngừng để chờ thiết bị.',
 '80 lệnh ALU dùng 80 × 1 = 80 chu kỳ. 20 lệnh bộ nhớ dùng 20 × 4 = 80 chu kỳ.|Tổng 160 chu kỳ cho 100 lệnh nên CPI = 1,6.|Tại 2 GHz, thời gian CPU là 160/2 = 80 ns. Nhóm nhớ chiếm một nửa tổng số chu kỳ.',
 quiz('80 lệnh CPI 1 và 20 lệnh CPI 4 có CPI trung bình nào?','2,5|4|1,6',2,'Phải lấy (80 × 1 + 20 × 4)/100 = 1,6.'),
 [num('m','Lệnh nhớ',20,0,100,5),num('cost','CPI nhớ',4,1,8)],['m',50,'Tăng số lệnh nhớ lên một nửa chương trình rồi quan sát tỉ lệ chu kỳ.'],
 ({m,cost})=>{
  const a=100-m,b=m*cost,cycles=a+b,cpi=cycles/100,time=cycles/2
  return walk({a,b,cycles,cpi,time},['Có '+a+' lệnh ALU và '+m+' lệnh bộ nhớ.',a+' × 1 = '+a+' chu kỳ ALU.',m+' × '+cost+' = '+b+' chu kỳ bộ nhớ.','CPI = ('+a+' + '+b+') / 100 = '+fmt(cpi)+'.',cycles+' chu kỳ / 2 GHz = '+fmt(time)+' ns.'],k=>['Chu kỳ '+(k===0?0:k===1?a:cycles),'CPI '+fmt(cpi),'T '+fmt(time)+' ns'])
 },
 (b,{m,cost},k,{a,b:mem,cycles})=>{
  b.tip('Kéo khối bên trên để chia lại số lệnh. Chạm phần dưới để xem chu kỳ.')
  for(const [i,f] of [a/100,a/cycles].entries()){
   const z=i*2.12-1.64
   b.label(-4.4,.57,z,i?'Chu kỳ':'Lệnh',.45,cream)
   for(const j of [0,1]){
    const w=8.3*(j?1-f:f)
    if(!w)continue
    const x=j?4.97-w/2:-3.33+w/2
    const move={...b.go(j+1),name:'Chia nhóm lệnh',drop:x=>b.edit('m',100-100*(x+(j?-1:1)*w/2+3.33)/8.3)}
    b.tile(x,z,Math.max(.17,w-.03),j?i?mem:m:a,j?gold:blue,i?b.go(j+1):move,.63,1.42)
   }
  }
 })

lab(480,'Độ trễ và thông lượng','throughput latency MIPS IPC instructions per second clock comparison speedup',
 'Hai CPU có tần số khác nhau. Máy nhiều GHz hơn liệu có hoàn tất công việc trước không?',
 'Cố định công việc và số lệnh thực thi.|Tính thời gian từ CPI và tần số.|Đổi sang số công việc mỗi giây rồi so sánh.',
 'tA = 100 × 1,5 / 2|tB = 100 × CPI_B / f_B|thông lượng = 1000 / t_ms|tăng tốc B so với A = tA / tB',
 'T(ms) = IC(triệu) × CPI / f(GHz)\nThông lượng tuần tự = 1000/T(ms). IPC = 1/CPI.',
 'Độ trễ là thời gian hoàn thành một công việc. Thông lượng đo số công việc hoàn thành trong một đơn vị thời gian. Mẫu xử lý cùng loại việc lần lượt, không chồng lấp và không chờ vào ra.|Nếu nhiều công việc chạy song song, thông lượng có thể tăng mà độ trễ từng việc vẫn giữ nguyên. Khi so kiến trúc khác nhau cần đo số lệnh động riêng cho từng máy. Số GHz hoặc số lệnh mỗi giây chưa đủ kết luận.',
 'Mỗi máy thực thi 100 triệu lệnh. A có CPI 1,5 và 2 GHz nên mất 75 ms.|B có CPI 2,4 và 3 GHz nên mất 80 ms. Thông lượng A ≈ 13,33 việc/s, B = 12,5 việc/s.|Tỉ số tăng tốc B so với A là 75/80 = 0,9375. A hoàn thành trước 5 ms.',
 quiz('Máy chạy tuần tự, mỗi việc mất 50 ms. Thông lượng là bao nhiêu?','20 việc/s|50 việc/s|0,05 việc/s',0,'Một giây có 1000 ms nên hoàn tất 1000/50 = 20 việc.'),
 [num('ghz','GHz B',3,1,4,.5),num('cpi','CPI B',2.4,1,3,.2)],['cpi',1.8,'Giữ 3 GHz nhưng giảm CPI của B. Máy nào nhanh hơn sau thay đổi?'],
 ({ghz,cpi})=>{
  const a=75,b=100*cpi/ghz,speed=a/b
  return walk({a,b,speed},['A cần 100 × 1,5 / 2 = 75 ms.','B cần 100 × '+fmt(cpi)+' / '+fmt(ghz)+' = '+fmt(b)+' ms.','B xử lý '+fmt(1000/b)+' việc/s.','Tỉ số 75 / '+fmt(b)+' = '+fmt(speed,4)+'. '+(speed>1?'B nhanh hơn.':speed<1?'A nhanh hơn.':'Hai máy hòa.')],()=>['A 75 ms','B '+fmt(b)+' ms','B/A '+fmt(speed,4)+'×'])
 },
 (b,p,k,{a,b:t})=>{
  b.tip('Chạm CPU B để thay CPI. So độ dài hai thanh thời gian.')
  for(const [j,v] of [a,t].entries()){
   const z=-1.6+j*2.05,w=7.42*v/Math.max(a,t)
   b.chip(-4.35,z,1.99,'CPU',j?'B':'A',j?mint:blue,j?b.flip('cpi'):b.go(0),.49)
   b.box(.94,.15,z,7.84,.3,1.25,ink)
   b.box(-2.76+w/2,.45,z,w,.55,1.02,v===Math.min(a,t)?mint:orange)
   b.label(.98,.99,z,fmt(v)+' ms',.51,cream)
  }
 })

lab(481,'Giới hạn tăng tốc Amdahl','Amdahl law parallel speedup serial fraction',
 'Tăng tốc một đoạn mã lên bốn lần có làm cả chương trình nhanh gấp bốn? Hãy tách phần có thể cải thiện.',
 'Chuẩn hóa thời gian ban đầu thành 100 ms.|Giữ phần tuần tự, chia phần còn lại cho hệ số tăng tốc.|Lấy thời gian cũ chia thời gian mới và xét giới hạn.',
 'cố định = 100 − P|đã tối ưu = P / r|mới = cố định + đã tối ưu|S = 100 / mới',
 'S = 1 / ((1 − p) + p/r)\nGiới hạn khi r rất lớn là 1/(1 − p), p < 1.',
 'p là tỉ lệ thời gian gốc của phần được tăng tốc, đo trước khi tối ưu. Khi dùng r lõi, giả sử phần song song chia đều và tăng tốc r lần. Không có chi phí phân việc hay đồng bộ trong mô hình.|Định luật Amdahl giữ khối lượng công việc cố định. Với bài toán lớn lên theo số bộ xử lý, tỉ lệ p có thể thay đổi. Khi phần song song đã rất nhanh, cải thiện phần tuần tự có thể có tác dụng lớn hơn.',
 'Tổng 100 ms, phần cải thiện 80 ms, phần cố định 20 ms.|Tăng tốc phần 80 ms lên 4 lần, còn 20 ms. Tổng mới 20 + 20 = 40 ms.|S = 100/40 = 2,5. Dù phần song song nhanh tùy ý, giới hạn vẫn là 100/20 = 5.',
 quiz('20% thời gian luôn tuần tự. Giới hạn tăng tốc là bao nhiêu?','4×|5×|20×',1,'Phần cố định 0,2 khiến tốc độ tối đa tiến tới 1/0,2 = 5.'),
 [num('r','Hệ số',4,1,16),num('p','Tỉ lệ %',80,0,95,5)],['r',16,'Thử 16 lõi lý tưởng, rồi so với giới hạn do phần tuần tự.'],
 ({p,r})=>{
  const fixed=100-p,time=fixed+p/r,speed=100/time,limit=100/fixed
  return walk({fixed,time,speed,limit},['Phần giữ nguyên mất '+fixed+' ms.',p+' / '+r+' = '+fmt(p/r)+' ms.',fixed+' + '+fmt(p/r)+' = '+fmt(time)+' ms.','Nhanh gấp '+fmt(speed)+'. Giới hạn '+fmt(limit)+' lần.'],()=>['T '+fmt(time)+' ms','S '+fmt(speed)+'×','Tối đa '+fmt(limit)+'×'])
 },
 (b,{r,p},k,{fixed,time,speed})=>{
  b.tip('Chạm phần tuần tự màu cam để đổi tỉ lệ. Chạm kết quả để tới bước cuối.')
  for(const [i,t] of [100,time].entries()){
   const z=-1.93+i*1.55
   b.label(-4.54,.53,z,i?'Sau':'Trước',.46,cream)
   const g=b.group(-3.44,.07,z,b.flip('p'))
   b.box(fixed*.041,.25,0,fixed*.082,.5,1.12,orange,g)
   if(p)b.box((t+fixed)*.041,.25,0,(t-fixed)*.082,.5,1.12,mint,g)
   b.label(.67,.81,z,fmt(t)+' ms',.48,ink)
  }
  b.tile(0,1,6,'Nhanh '+fmt(speed)+'×',gold,b.go(3),.21,.7)
 })

lab(482,'Công suất động và năng lượng','CMOS P dynamic energy DVFS voltage frequency power',
 'Giảm xung giúp CPU tiêu thụ ít watt hơn. Năng lượng để hoàn tất cùng một việc có giảm tương ứng không?',
 'Tính công suất động từ điện áp và tần số.|Tính thời gian chạy cho một số chu kỳ cố định.|Nhân watt với thời gian và so sánh năng lượng.',
 'Pđ = Ceff × V² × f|t = chu_kỳ / f|Eđ = Pđ × t|E = Eđ + Ptĩnh × t',
 'Pđ ≈ αCV²f, E = (Pđ + Ptĩnh) × t\nnF × GHz = 1 F/s. W × ms = mJ.',
 'Sạc và xả điện dung khi transistor chuyển trạng thái tiêu tốn năng lượng. Gộp tỉ lệ chuyển mạch α vào Ceff = 2 nF. Mẫu có 100 triệu chu kỳ và công suất tĩnh 1 W.|Ở điện áp cố định, giảm f làm giảm công suất động nhưng kéo dài thời gian nên năng lượng động của cùng số chu kỳ không đổi. Điện áp thực tế còn ràng buộc tần số tối đa. Đây là phép ước lượng, không phải thông số của một chip cụ thể.',
 'V = 1 V, f = 2 GHz. Pđ = 2 × 1² × 2 = 4 W.|Chạy 100 triệu chu kỳ mất 100/2 = 50 ms. Năng lượng động = 4 × 50 = 200 mJ.|Cộng năng lượng tĩnh 1 × 50 = 50 mJ, tổng 250 mJ.',
 quiz('Cùng điện áp và số chu kỳ, giảm f một nửa làm E động thế nào?','Gấp đôi|Còn nửa|Giữ nguyên',2,'Công suất động giảm một nửa, thời gian chạy tăng gấp đôi.'),
 [num('f','GHz',2,1,4,.5),num('v','Điện áp V',1,.7,1.2,.1)],['f',1,'Giữ nguyên điện áp. Tách phần năng lượng tĩnh khi việc kéo dài hơn.'],
 ({f,v})=>{
  const power=2*v*v*f,time=100/f,dyn=power*time,energy=dyn+time
  return walk({power,time,dyn,energy},['P động = 2 × '+fmt(v)+'² × '+fmt(f)+' = '+fmt(power)+' W.','Thời gian = 100 / '+fmt(f)+' = '+fmt(time)+' ms.','Năng lượng động '+fmt(dyn)+' mJ.','Tính thêm '+fmt(time)+' mJ tĩnh. Tổng '+fmt(energy)+' mJ.'],()=>['P động '+fmt(power)+' W','T '+fmt(time)+' ms','E '+fmt(energy)+' mJ'])
 },stepsView(({power,time,dyn,energy},p,k,b)=>[[['Động',fmt(power)+' W'],['Thời gian',fmt(time,1)+' ms'],['Điện động',fmt(dyn)+' mJ']],'Tổng '+fmt(energy)+' mJ',[b.flip('v'),b.go(1),b.go(2)]],'Chạm khối Động để đổi điện áp và so sánh năng lượng.'))
