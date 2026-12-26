// Slots describe the work *during* one cycle. WB writes in its first half,
// ID reads in the second. Forwarded ALU values arrive at the next EX, but
// a load becomes available only after MEM. IF and MEM may share one port.
function pipeline(names,{deps=[],forward=true,single=false,branch=null}={}){
 let slots=[0,0,0,0,0],cursor=1,cycles=0,done=0,stalls=0,conflicts=0,flushes=0
 const n=names.length,out=[],history=[]
 const load=i=>names[i-1]?.startsWith('LW')
 const memory=i=>load(i)||names[i-1]?.startsWith('SW')
 function push(line,msg,event='',squashed=[]){
  const state={cycles,done,stalls,conflicts,flushes,names,slots:[...slots],history:[...history],event,squashed,
   cpi:done?cycles/done:0}
  out.push(frame(line,msg,state,'Nhịp '+cycles,'Xong '+done,'Mất '+(stalls+conflicts+flushes)))
 }
 push(0,'Đường ống trống. Nạp I1 vào IF ở chu kỳ đầu.')
 while(cursor<=n||slots.some(Boolean)){
  const [fi,id,ex,mem]=slots
  if(!fi&&!id&&!ex&&!mem&&cursor>n)break
  const sources=deps[id-1]||[]
  const fromEX=ex&&sources.includes(ex),fromMEM=mem&&sources.includes(mem)
  const blocked=fromEX&&(!forward||load(ex))||fromMEM&&!forward
  cycles++
  let event='',squashed=[],msg='',line=1
  if(blocked){
   slots=[fi,id,0,ex,mem]
   stalls++
   event='RAW';line=2
   msg='I'+id+' chờ I'+(fromEX?ex:mem)+'. Giữ IF, ID và để trống EX một chu kỳ.'
  }else{
   const busy=single&&memory(ex)&&cursor<=n
   const incoming=busy||cursor>n?0:cursor++
   if(incoming===branch?.id&&branch.predicted)cursor=branch.target
   slots=[incoming,fi,id,ex,mem]
   if(busy){
    event='Cổng';line=2;conflicts++
    msg='I'+ex+' dùng cổng bộ nhớ ở MEM. IF phải hoãn lấy lệnh.'
   }
   if(branch&&id===branch.id){
    const correct=branch.predicted===branch.taken
    msg='EX xác định '+(branch.taken?'lấy nhánh. ':'đi thẳng. ')
    if(!correct){
     event='Xóa';line=2
     squashed=slots.slice(0,2).filter(Boolean)
     slots[0]=slots[1]=0
     flushes+=2
     cursor=branch.taken?branch.target:branch.id+1
     msg+='Xóa '+squashed.map(v=>'I'+v).join(', ')+'. Nạp I'+cursor+' ở nhịp tới.'
    }else msg+='Dự đoán đúng, giữ lệnh đã nạp.'
   }
   if(!msg&&id&&forward&&(fromEX||fromMEM))msg='Chuyển kết quả I'+(fromEX?ex:mem)+' tới EX của I'+id+' mà không dừng.'
  }
  if(slots[4])done++
  history.push(event||'·')
  const end=cursor>n&&slots.slice(0,4).every(x=>!x)
  if(end){line=3;msg='Hoàn tất '+done+' lệnh trong '+cycles+' nhịp. CPI = '+fmt(cycles/done)+'.'}
  if(!msg)msg=(slots[0]?'Nạp I'+slots[0]+' vào IF. ':'Các lệnh tiến thêm một tầng. ')+(slots[4]?'I'+slots[4]+' hoàn tất ở WB.':slots[2]?'EX xử lý I'+slots[2]+'.':'Chưa có lệnh tới WB.')
  push(line,msg,event,squashed)
 }
 return out
}
function pipeBoard(b,p,k,{slots,names,history,event,squashed}){
 b.tip('Chạm một lệnh để xem lúc vừa nạp. Chạm một nhịp trên trục dưới để tua lại.')
 for(const j of range(5)){
  const i=slots[j],x=xx(j,5),bad=j===2&&event==='RAW'||!j&&event==='Cổng'||j<2&&event==='Xóa'
  const txt=i?'I'+i+' '+names[i-1].split(' ')[0]:bad?squashed[j]?'Hủy I'+squashed[j]:'Chờ':'·'
  const opts=i?{id:'pipe'+i,name:names[i-1],click:()=>{
   const t=frames.findLastIndex((f,z)=>z<=k&&f.state.slots[0]===i)
   b.jump(t<0?0:t)
  }}:b.go(k+1)
  b.box(x,.09,-1.63,2.04,.18,1.82,ink)
  b.label(x,.7,-2.58,stages[j],.47,cream)
  b.tile(x,-1.45,1.88,txt,bad?orange:i?colors[(i-1)%5]:slate,opts,i?.64:.26,1.21)
  if(j<4)b.wire([[x,-1.51],[x+2.15,-1.51]],!!i)
 }
 const start=Math.max(0,k-10)
 b.label(-4.63,.52,.54,'Nhịp',.43,cream)
 for(const j of range(10)){
  const z=start+j+1,x=-3.52+j*.95,t=history[z-1]
  b.tile(x,.5,.88,z,z===k?gold:!t?slate:t==='·'?mint:orange,b.go(z),z===k?.66:.36,.94)
 }
}
const pipeCode='khởi tạo IF, ID, EX, MEM, WB|dịch mỗi lệnh sang tầng kế|nếu xung đột: xử lý rồi tiếp tục|đếm chu kỳ đến WB cuối'
lab(483,'Năm tầng đường ống','pipeline speedup latency throughput IF ID EX MEM WB fill drain',
 'Một lệnh đi qua năm tầng. Nếu các lệnh độc lập, cần bao nhiêu nhịp để hoàn thành cả dãy?',
 'IF lấy lệnh, ID giải mã, EX tính toán.|MEM truy cập dữ liệu khi cần, WB ghi trả.|Mỗi nhịp đưa thêm một lệnh vào nếu IF rảnh.',
 pipeCode,
 'C = n + k − 1 với k tầng và n lệnh độc lập\nCPI = C/n. Tăng tốc lý tưởng so với nk nhịp = nk/C.',
 'Đường ống tăng thông lượng bằng cách chồng các giai đoạn của nhiều lệnh. Lệnh đầu vẫn cần năm nhịp, sau đó lý tưởng mỗi nhịp hoàn tất một lệnh. Các lệnh không cần ghi vẫn đi qua vị trí WB để tiện đếm.|Giả định các tầng cân bằng, cùng chu kỳ và không có xung đột. So sánh với thực hiện tuần tự đủ năm nhịp mỗi lệnh. Đường ống thật còn có trễ chốt, nhánh và thời gian chờ bộ nhớ.',
 'Bốn lệnh tuần tự cần 4 × 5 = 20 nhịp.|Chồng tầng, I1 tới WB ở nhịp 5. I2, I3, I4 lần lượt xong ở nhịp 6, 7, 8.|CPI = 8/4 = 2. Tăng tốc là 20/8 = 2,5 lần.',
 quiz('Sáu lệnh độc lập qua năm tầng cần mấy nhịp lý tưởng?','6|10|30',1,'Cần n + 4 = 10 nhịp, tính cả nạp và tháo đường ống.'),
 [num('n','Số lệnh',4,1,10)],['n',1,'Một lệnh đơn lẻ có được lợi từ chồng tầng không?'],
 ({n})=>pipeline(range(n).map(j=>['ADD','SUB','XOR','OR'][j%4])),pipeBoard)

const bypass=()=>opt('bypass','Chuyển tiếp','Bật','Tắt')
lab(36,'Đường ống lệnh và xung đột','data hazard forwarding bypass RAW stall bubble chuyển tiếp',
 'I2 cần kết quả I1. I4 lại cần dữ liệu I3 vừa nạp. Vì sao chuyển tiếp chỉ loại được một phần thời gian chờ?',
 'Tìm RAW giữa hai lệnh đang ở ID và EX.|Xem kết quả đã sẵn sàng ở EX hay phải chờ MEM.|Giữ IF và ID khi chưa đủ dữ liệu, đưa ô trống vào EX.',
 ['I1 ADD x3,x1,x2  ·  I2 đọc x3 nếu phụ thuộc','I3 LW x5,0(x0)   ·  I4 có thể đọc x5','nếu nguồn chưa sẵn sàng: chèn một nhịp','chu kỳ = số lệnh + 4 + nhịp chờ'],
 'C = N + 4 + S. CPI = C/N\nRAW cần chờ nếu dữ liệu chưa sẵn khi lệnh tiêu thụ vào EX.',
 'Chuỗi phụ thuộc gồm ADD x3,x1,x2, SUB x4,x3,x1, LW x5,0(x0) và ADD x6,x5,x4. Dữ liệu ALU sẵn ở cuối EX, dữ liệu LW chỉ sẵn ở cuối MEM. Khi tắt chuyển tiếp, WB ghi nửa đầu nhịp rồi ID đọc ở nửa sau.|Có chuyển tiếp từ EX/MEM và MEM/WB đến EX. Chuỗi độc lập thay các nguồn của I2, I4 bằng x1 và x2. Cache luôn trúng, hai cổng lệnh và dữ liệu riêng. Màu cam trên trục nhịp đánh dấu lúc chờ.',
 'Bốn lệnh cần tối thiểu 4 + 4 = 8 nhịp.|Có chuyển tiếp, I2 nhận được x3 vừa tính. I4 vẫn cần chờ x5 một nhịp. Tổng 9, CPI = 9/4 = 2,25.|Tắt chuyển tiếp, hai cặp liên tiếp đều chờ hai nhịp. Tổng 12, CPI = 3.',
 quiz('Có chuyển tiếp đầy đủ, dãy phụ thuộc mẫu chờ mấy nhịp?','0|2|1',2,'Chỉ cặp LW và lệnh dùng x5 ngay sau đó còn chờ một nhịp.'),
 [bypass(),opt('indep','Chuỗi','Phụ thuộc','Độc lập')],['bypass',1,'Tắt chuyển tiếp rồi so số ô trống ở EX cho cùng bốn lệnh.'],
 ({bypass,indep})=>{
  const names=['ADD x3,x1,x2',indep?'SUB x4,x2,x1':'SUB x4,x3,x1','LW x5,0(x0)',indep?'ADD x6,x1,x2':'ADD x6,x5,x4']
  const out=pipeline(names,{deps:indep?[]:[[],[1],[],[3,2]],forward:!bypass})
  out[0].listing=['I1 '+names[0]+'  ·  I2 '+names[1],'I3 '+names[2]+'  ·  I4 '+names[3],
   bypass?'Chờ WB ghi xong rồi mới đọc':'Chuyển tiếp khi đã có kết quả','Chu kỳ = số lệnh + 4 + nhịp chờ']
  for(const f of out){
   const [fetch,decode,execute,mem,wb]=f.state.slots
   if(f.line===1)f.line=(execute||decode||fetch||mem||wb)<=2?0:1
  }
  return out
 },pipeBoard)

lab(484,'Khoảng chờ sau lệnh nạp','load use hazard instruction scheduling reschedule data dependency',
 'LW đã tính xong địa chỉ, nhưng dữ liệu chỉ tới cuối MEM. Có thể dùng thời gian chờ để làm một phép độc lập không?',
 'Tìm lệnh ADD dùng kết quả LW.|Kiểm tra XOR không phụ thuộc vào hai lệnh này.|Đưa XOR vào giữa rồi đếm lại số nhịp chờ.',
 'LW x5, 0(x1)|ADD x6, x5, x2 và XOR x9, x7, x8|nếu thiếu x5: giữ ADD ở ID|tính nhịp cho cả ba lệnh',
 'Chuyển tiếp đầy đủ và bộ nhớ trúng\nS = max(0, 1 − d), d là số lệnh độc lập xen giữa. C = 3 + 4 + S.',
 'LW dùng EX để cộng địa chỉ. Dữ liệu mới xuất hiện cuối MEM, quá muộn cho đầu EX cùng nhịp của ADD kế tiếp. Cần tách hai lệnh một nhịp dù có đường chuyển tiếp.|Lập lịch lại chỉ hợp lệ nếu giữ các phụ thuộc, thứ tự tác dụng phụ và ngữ nghĩa ngoại lệ cần thiết. Ví dụ giả định LW hợp lệ và XOR chỉ thao tác thanh ghi tách biệt. Không xóa bất kỳ lệnh tính toán nào.',
 'Ban đầu LW, ADD, XOR cần 3 + 4 + 1 = 8 nhịp.|Đặt XOR giữa LW và ADD. Khi ADD vào EX, dữ liệu LW đã có từ MEM trước đó.|Dãy mới cần 3 + 4 = 7 nhịp. Giảm 1/8 = 12,5% thời gian ở cùng chu kỳ.',
 quiz('Với chuyển tiếp, chèn một XOR độc lập giữa LW và ADD thì còn chờ bao nhiêu?','0 nhịp|1 nhịp|2 nhịp',0,'XOR chiếm đúng nhịp mà ADD phải đợi.'),
 [opt('move','Lịch','Gốc','Xen XOR'),bypass()],['move',1,'Thử lịch mới rồi xem EX ở nhịp 4 có bị trống không.'],
 ({move,bypass})=>pipeline(move?['LW x5','XOR x9','ADD x6']:['LW x5','ADD x6','XOR x9'],{forward:!bypass,deps:move?[[],[],[1]]:[[],[1],[]]}),pipeBoard)

lab(485,'Xung đột tài nguyên','structural hazard unified memory single dual port Harvard',
 'Nếu lấy lệnh và đọc dữ liệu cùng dùng một cổng RAM, chuyện gì xảy ra khi IF và MEM cùng cần cổng đó?',
 'Cho sáu lệnh độc lập vào đường ống.|Ưu tiên MEM khi một lệnh nạp hoặc lưu đi qua.|Nếu chỉ có một cổng, hoãn IF và đếm phần mất.',
 pipeCode,
 'C = N + 4 + S_cổng\nS_cổng đếm số nhịp IF thực sự bị từ chối vì MEM dùng cùng cổng.',
 'Xung đột cấu trúc xảy ra khi nhiều công việc cần cùng tài nguyên hữu hạn. Không cần có phụ thuộc dữ liệu. Mẫu có hai lệnh bộ nhớ và bốn lệnh ALU độc lập, mọi truy cập dài đúng một nhịp.|Khi IF đã nạp hết lệnh, MEM dùng cổng sẽ không gây thêm nhịp. Tách đường lệnh và dữ liệu hoặc dùng bộ nhớ nhiều cổng có thể tránh tranh chấp này với chi phí phần cứng lớn hơn.',
 'Đặt LW và SW ở đầu. I1 và I2 dùng MEM ở nhịp 4, 5.|Còn lệnh phải lấy nên IF bị chặn cả hai nhịp. Sáu lệnh cần 6 + 4 + 2 = 12 nhịp.|Hai cổng độc lập cho 6 + 4 = 10 nhịp. Chuyển LW, SW xuống cuối cũng tránh tranh chấp với IF.',
 quiz('Nếu không còn lệnh để lấy, MEM dùng cổng chung làm IF mất mấy nhịp?','1|0|2',1,'IF rảnh nên việc dùng cổng không làm chậm chương trình.'),
 [opt('dual','Bộ nhớ','Một cổng','Tách đôi'),opt('late','LW, SW','Ở đầu','Ở cuối')],['late',1,'Đưa cả hai lệnh nhớ xuống cuối và giữ một cổng. IF còn cần cổng lúc đó không?'],
 ({dual,late})=>pipeline(late?['ADD','SUB','AND','OR','LW','SW']:['LW','SW','ADD','SUB','AND','OR'],{single:!dual}),pipeBoard)

lab(486,'Nhánh sai và xóa lệnh','control hazard branch flush wrong path penalty PC redirect',
 'CPU lấy lệnh tiếp theo trước khi biết nhánh ở EX có đổi hướng. Nếu đoán sai, hai lệnh trẻ hơn sẽ đi đâu?',
 'I2 có thể nhảy đến I5 hoặc đi tiếp sang I3.|Nạp theo dự đoán đến cuối EX của I2.|Nếu sai, hủy IF và ID rồi nạp lại đúng hướng.',
 pipeCode,
 'C = N_đúng + 4 + 2 × số lần đoán sai\nN_đúng = 4 khi nhảy tới I5, bằng 6 khi đi thẳng.',
 'Trong đường ống này, BEQ được phân giải cuối EX. Hai lệnh trẻ hơn đang ở IF và ID chưa được phép tạo thay đổi kiến trúc. Khi hướng sai, vô hiệu hóa chúng trước khi tiếp tục.|Tính số lệnh thực sự hoàn tất theo đường đúng. Mẫu chỉ có một quyết định và đích biết sẵn khi đoán lấy nhánh. Độ phạt thực tế còn phụ thuộc tầng phân giải và bộ dự đoán đích.',
 'I1, I2, I5, I6 là bốn lệnh hợp lệ khi nhánh được lấy.|Dự đoán đi thẳng đã đưa I3, I4 vào ID và IF. Cuối nhịp 4 hủy cả hai.|Tốn 4 + 4 + 2 = 10 nhịp. Đoán đúng chỉ tốn 8.',
 quiz('Nhánh được giải quyết cuối EX. Khi đoán sai phải hủy tầng nào?','EX và MEM|MEM và WB|IF và ID',2,'Hai tầng này giữ hai lệnh trẻ hơn thuộc đường đi sai.'),
 [opt('pred','Dự đoán','Đi tiếp','Nhảy'),opt('fall','Thực tế','Nhảy','Đi tiếp')],['pred',1,'Đoán đúng hướng nhảy. Xem I5 vào IF sớm hơn bao nhiêu nhịp.'],
 ({pred,fall})=>pipeline(['ADD','BEQ','SUB','AND','OR','ADD'],{branch:{id:2,target:5,predicted:!!pred,taken:!fall}}),pipeBoard)

lab(487,'Dự đoán nhánh bão hòa','branch predictor 1 bit 2 bit saturating counter BHT taken',
 'Khi vòng lặp thoát một lần rồi lại chạy, bộ dự đoán cần quên thói quen cũ nhanh đến mức nào?',
 'Đoán nhảy T hay đi tiếp N từ trạng thái hiện tại.|Đối chiếu với kết quả thật rồi mới cập nhật.|Tăng hoặc giảm bộ đếm nhưng giữ trong miền.',
 'c = 2ᵇ − 1|đoán T nếu c ≥ 2ᵇ⁻¹|nếu sai: lỗi += 1|c = chặn(c + (T ? 1 : −1), 0, 2ᵇ−1)',
 'b ∈ {1,2}, c′ = min(2ᵇ−1, max(0, c ± 1))\nPhạt = số lần sai × 2 chu kỳ',
 'Một bit lưu hướng gần nhất. Với hai bit, 0 và 1 đoán N, 2 và 3 đoán T. Từ trạng thái mạnh, một kết quả trái chiều chỉ làm giảm độ tin cậy, chưa đủ đảo hướng.|Bộ đếm khởi tạo ở mức tin nhảy mạnh, chỉ theo dõi một nhánh tĩnh. Nhiều nhánh dùng chung một mục có thể làm kết quả khác. Mẫu xem đích đã biết và phạt hai chu kỳ mỗi lần sai.',
 'Dùng 2 bit, c = 3. Dãy T T N giữ 3, 3 rồi giảm còn 2. Sai đúng ở N.|Lặp T T N. Bộ đếm 2 vẫn đoán T, rồi tăng lên 3. Chỉ sai ở lần N cuối.|Hai lỗi trên sáu lần, đúng 4/6 ≈ 66,67%. Phạt 4 chu kỳ. Một bit sai 3 lần.',
 quiz('Bộ đếm hai bit ở 3, gặp một N. Lần kế đoán gì?','T|N|Chưa biết',0,'3 giảm về 2, vẫn đạt ngưỡng 2 để đoán T.'),
 [opt('one','Bộ đếm','Hai bit','Một bit'),opt('seq','Kết quả','TTNTTN','TNTNTN','NNNTTT')],['one',1,'Chuyển sang một bit. Chú ý dự đoán ngay sau khi vòng lặp thoát.'],
 ({one,seq})=>{
  const data=['TTNTTN','TNTNTN','NNNTTT'][seq].split(''),max=one?1:3
  let c=max,miss=0
  const seen=[]
  return range(data.length+1).map(k=>{
   const guess=c>max/2?'T':'N',old=c,t=data[k-1]
   if(k){
    seen.push(t===guess)
    if(t!==guess)miss++
    c=between(c+(t==='T'?1:-1),0,max)
   }
   return frame(!k?0:t===guess?3:2,k?'c = '+old+' đoán '+guess+', thật '+t+'. '+(t===guess?'Đúng':'Sai')+', cập nhật c = '+c+'.':'Khởi tạo c = '+max+', nghiêng về nhảy T.',
    {data,max,c,seen:[...seen],miss,penalty:miss*2},'Đúng '+(k-miss)+'/'+k,'Lỗi '+miss,'Phạt '+miss*2)
  })
 },
 (b,p,k,{data,c,max,seen})=>{
  b.tip('Chạm kết quả để tua từng lần đoán. Chạm bộ đếm để đổi số bit.')
  b.row(-1.9,data,k-1,i=>b.go(i+1),i=>i>=k?steel:seen[i]?mint:orange)
  const n=max+1
  for(const i of range(n)){
   b.tile(xx(i,n),.48,10.7/n-.32,i+' · '+(i>max/2?'T':'N'),i===c?gold:slate,b.flip('one'))
   if(i)b.wire([[xx(i-1,n),.47],[xx(i,n),.47]])
  }
  b.pulse(xx(c,n),-.33)
 })

lab(488,'Phát nhiều lệnh trong một nhịp','superscalar issue width ILP IPC multi issue dependency',
 'Hai đơn vị tính có luôn xử lý được hai lệnh mỗi nhịp? Thử thêm một phụ thuộc giữa hai lệnh liền nhau.',
 'Duyệt danh sách theo thứ tự chương trình.|Phát tối đa W lệnh độc lập trong một nhịp.|Dừng nhóm khi lệnh kế chưa có đủ nguồn.',
 'sẵn sàng = tập rỗng|chọn tối đa W lệnh liên tiếp đã đủ nguồn|thực hiện trong một nhịp|IPC = N / số nhịp',
 'IPC = N/C ≤ W. C ≥ ⌈N/W⌉\nC cũng không nhỏ hơn độ dài chuỗi phụ thuộc dài nhất.',
 'Bộ xử lý siêu vô hướng có thể phát nhiều lệnh trong một chu kỳ. Mẫu chỉ xét khâu phát theo thứ tự, có đủ cổng thanh ghi và đơn vị thực thi. Mỗi lệnh tốn một nhịp, kết quả dùng được ở nhịp sau.|Có sáu lệnh. Với mẫu theo cặp, I2 cần I1, I4 cần I3 và I6 cần I5. Không được bỏ qua lệnh đầu hàng đang chờ. Phát ngoài thứ tự có thể tận dụng thêm các lệnh độc lập phía sau.',
 'Bề rộng 2. I1 phát một mình vì I2 đang đợi. Nhịp hai phát I2 cùng I3.|Nhịp ba phát I4 cùng I5. Nhịp bốn phát I6.|Có 6 lệnh trong 4 nhịp, IPC = 1,5. Nếu độc lập hoàn toàn, 3 nhịp là đủ.',
 quiz('Sáu lệnh độc lập, rộng 2, mỗi lệnh một nhịp. Tối thiểu mấy nhịp?','2|3|6',1,'Mỗi nhịp phát được hai lệnh, 6/2 = 3.'),
 [num('width','Bề rộng',2,1,3),opt('deps','Phụ thuộc','Theo cặp','Độc lập','Dây chuyền')],['deps',2,'Buộc mỗi lệnh dùng kết quả ngay trước. Tăng bề rộng còn giúp ích không?'],
 ({width,deps})=>{
  const groups=[]
  for(let i=1;i<=6;){
   const ready=i-1,g=[]
   while(g.length<width&&i<=6){
    const dep=deps===2||!deps&&i%2===0?i-1:0
    if(dep>ready)break
    g.push(i++)
   }
   groups.push(g)
  }
  return range(groups.length+1).map(k=>{
   const done=groups.slice(0,k).flat().length
   return frame(!k?0:k===groups.length?3:2,!k?'Sáu lệnh xếp theo thứ tự. Bề rộng phát '+width+'.':'Nhịp '+k+' phát '+groups[k-1].map(i=>'I'+i).join(' và ')+'. IPC tích lũy '+fmt(done/k)+'.',
    {groups,done,cycles:k,ipc:k?done/k:0},'Phát '+done+'/6','Nhịp '+k,'IPC '+(k?fmt(done/k):'—'))
  })
 },
 (b,{width},k,{groups,done})=>{
  b.tip('Chạm lệnh để xem nhóm phát. Chạm một đơn vị tính để tăng bề rộng.')
  b.row(-1.82,range(6).map(i=>'I'+(i+1)),-1,i=>b.go(groups.findIndex(g=>g.includes(i+1))+1),i=>i<done?mint:steel)
  for(const j of range(width)){
   const item=groups[k-1]?.[j]
   b.chip(xx(j,width),.41,Math.min(3.15,10/width),'ALU '+(j+1),item?'I'+item:'Trống',item?gold:slate,b.flip('width'),.46)
   if(item)b.wire([[xx(item-1,6),-1.3],[xx(j,width),.12]])
  }
 })

lab(489,'Đổi tên thanh ghi vật lý','rename register dependency WAR WAW RAW RAT physical registers',
 'Hai lệnh cùng ghi x5, còn một lệnh ở giữa cần x5 cũ. Làm sao tách hai phiên bản mà vẫn đọc đúng?',
 'Đọc ánh xạ nguồn trước khi đổi đích.|Cấp thanh ghi vật lý mới cho lần ghi tiếp theo.|Giữ tên nguồn mà lệnh đang chờ đã nhận.',
 'I1: add x5,x1,x2|I2: sub x6,x5,x3|I3: add x5,x7,x8|I4: add x9,x5,x6',
 'Nguồn vật lý = RAT[rs] trước cập nhật\nKhi đổi tên, RAT[rd] ← P_mới. Số phiên bản = số đích đã cấp.',
 'RAW là phụ thuộc dữ liệu thật. WAR xuất hiện khi lệnh trẻ có thể ghi đè trước khi lệnh cũ đọc. WAW xảy ra khi hai lần ghi cùng tên hoàn tất ngược thứ tự. Đổi tên tách được WAR và WAW.|Ban đầu mỗi xᵢ trỏ Pᵢ. Máy mẫu có thêm P32…P35 và chưa thu hồi trong cửa sổ bốn lệnh. Tên vật lý cũ chỉ được trả về danh sách trống khi an toàn. Khi tắt đổi tên, vẫn phải giữ đúng thứ tự cho các xung đột tên.',
 'I1 nhận P32 cho x5. I2 đọc P32 và P3, cấp P33 cho x6.|I3 cấp P34 cho x5. Nguồn x5 đã gắn với I2 vẫn là P32 nên không bị ghi đè.|I4 đọc P34 và P33, cấp P35 cho x9. Hai người đọc x5 đã nhận hai phiên bản khác nhau.',
 quiz('Bật đổi tên. I2 phải đọc x5 ở thanh ghi nào?','P5|P34|P32',2,'Ở thời điểm đổi tên I2, lần ghi gần nhất tới x5 là I1 với đích P32.'),
 [opt('off','Đổi tên','Bật','Tắt')],['off',1,'Tắt đổi tên. Xem hai lần ghi x5 còn dùng chung đích vật lý nào.'],
 ({off})=>{
  const map=range(32),rows=[]
  return [[5,1,2],[6,5,3],[5,7,8],[9,5,6]].map(([d,a,b],j)=>{
   const src=[map[a],map[b]],dest=off?d:32+j
   map[d]=dest
   rows.push({src,dest})
   return frame(j,'I'+(j+1)+' đọc P'+src.join(' và P')+'. Gán x'+d+' cho P'+dest+'.',{map:[...map],rows:[...rows],src,dest},'x5 → P'+map[5],'x6 → P'+map[6],'x9 → P'+map[9])
  })
 },
 (b,p,k,{map,rows})=>{
  b.tip('Chạm lệnh để xem nguồn đã gắn. Chạm bảng ánh xạ để bật hoặc tắt đổi tên.')
  for(const i of range(4))b.chip(xx(i,4),-1.66,2.31,'I'+(i+1),rows[i]?'P'+rows[i].dest:'—',i===k?gold:blue,b.go(i))
  b.row(.66,[5,6,9].map(n=>'x'+n+' → P'+map[n]),-1,()=>b.flip('off'),()=>mint)
 })

lab(490,'Hoàn tất và cam kết theo thứ tự','ROB reorder buffer out of order execute commit retire precise exception',
 'Một lệnh nhân chậm ở đầu hàng, hai phép cộng sau xong trước. Khi nào kết quả của chúng mới được công nhận?',
 'Cho ba lệnh độc lập bắt đầu cùng nhịp.|Đánh dấu sẵn sàng khi mỗi lệnh tính xong.|Chỉ cam kết từ đầu hàng, tối đa W lệnh mỗi nhịp.',
 'phát I1, I2, I3|đánh dấu kết quả đã sẵn sàng|khi đầu hàng sẵn sàng: cam kết theo thứ tự|dừng khi ROB rỗng',
 'Khi W = 1, Cᵢ = max(Fᵢ, Cᵢ₋₁ + 1)\nFᵢ là nhịp hoàn tất. Cho phép cam kết cuối chính nhịp đó.',
 'Bộ đệm sắp thứ tự lại ROB giữ thứ tự chương trình dù thực thi có thể kết thúc khác thứ tự. Chỉ khi tới đầu ROB và đã sẵn sàng thì lệnh được cam kết. Điều này giúp giữ trạng thái chính xác khi có ngoại lệ.|Mẫu bắt đầu với đủ ba đơn vị tính, không phụ thuộc, I2 và I3 mất một nhịp. Đánh dấu hoàn tất trước pha cam kết trong cùng nhịp. CPU thực tế còn có giới hạn phát, ghi trả và độ trễ riêng.',
 'I1 mất 3 nhịp, I2 và I3 xong ở nhịp 1 nhưng chưa được cam kết.|W = 1. I1 cam kết ở 3. I2 ở max(1,3 + 1) = 4.|I3 cam kết ở 5. Tăng W lên 2 cho phép I1, I2 cùng rời hàng ở 3 và I3 ở 4.',
 quiz('Với W = 1 và I1 xong ở 3, I2 đã sẵn từ 1 được cam kết lúc nào?','4|1|3',0,'Đầu hàng giữ quyền cam kết ở nhịp 3. Nhịp 4 mới đến I2.'),
 [num('slow','Trễ I1',3,1,7),num('width','Số cổng',1,1,3)],['width',2,'Cấp hai cổng cam kết rồi quan sát thứ tự rời ROB.'],
 ({slow,width})=>{
  const finish=[slow,1,1],commits=[],out=[]
  for(let t=0;commits.length<3;t++){
   const n=commits.length
   while(commits.length<n+width&&finish[commits.length]<=t)commits.push(t)
   const status=finish.map((v,i)=>i<commits.length?'Đã ghi':v<=t?'Sẵn sàng':'Đang tính')
   out.push(frame(t===0?0:commits.length===3?3:commits.length>n?2:1,!t?'Ba lệnh độc lập vào ROB theo thứ tự I1, I2, I3.':commits.length>n?'Cam kết '+range(commits.length-n).map(j=>'I'+(n+j+1)).join(', ')+' ở nhịp '+t+'.':'I2 và I3 đã tính xong, vẫn đợi I1 ở đầu ROB.',
    {status,commits:[...commits],t},'Nhịp '+t,'Đã ghi '+commits.length,'Còn '+(3-commits.length)))
  }
  return out
 },
 (b,{slow},k,{status,commits})=>{
  b.tip('Chạm từng lệnh để xem lúc tính xong. Chạm ô bên dưới để thay số cổng.')
  for(const j of range(3)){
   const x=xx(j,3)
   b.chip(x,-1.71,3,'I'+(j+1),status[j],commits[j]?mint:j===0&&k<slow?orange:gold,b.go(j?1:slow))
   b.wire([[x,-.97],[x,.53]],!!commits[j])
   b.tile(x,.59,2.92,commits[j]?'Nhịp '+commits[j]:'Chờ',commits[j]?mint:slate,b.flip('width'))
  }
 })
