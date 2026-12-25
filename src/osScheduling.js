// Tick-accurate schedules. A time slot [t,t+1) is labeled by its left endpoint.
;(()=>{
const ink='#173b4e',cream='#fff4d2',gold='#ffc758',green='#6addaf',ice='#addcf2',red='#ff9671',blue='#388cc3',purple='#c5a3ea'
const colors=[ice,green,purple]
const fmt=x=>String(+x.toFixed(2)).replace('.',','),sum=a=>a.reduce((s,x)=>s+x,0)
const num=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const pick=(name,label,...options)=>({name,label,value:0,options})
const snap=(line,msg,state,...stats)=>({line,msg,state,stats})
function lab(id,title,alias,intro,steps,code,formula,theory,worked,quiz,params,trial,sim,model){
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),formula,quiz,params,trial,sim,
 detail:[...theory,...worked.map((s,i)=>'Bước '+(i+1)+'. '+s)].join('\n')}
 models[id]=(d,p,k,f)=>model(d,p,k,f.state,params)
}
function tag(d,x,y,z,t,c=ink,g,h=.48){d.tag(x,y,z,t,h,c===ink?cream:ink,c,g)}
function board(d,text,tilt=34,y=1){d.view(-3,tilt,y,14);d.base();d.hint(text)}
function jump(d,i){return {name:'Tới bước '+i,click:()=>d.jump(i)}}
function dial(d,p,param){
 const {name,label,min=0,max,options,step=1}=param,hi=max??options.length-1
 const x=-4.52+9.04*(p[name]-min)/(hi-min)
 d.box(0,.19,2.1,10.32,.33,.66,ink);d.box(0,.35,2.1,9.15,.08,.14,ice)
 for(let i=0;i<=8;i++)d.box(-4.52+i*1.13,.37,2.32,.045,.08,.15,cream)
 const g=d.group(x,.55,2.1,{name:'Kéo ngang để đổi '+label,plane:'xy',id:name,
  drop:v=>d.set(name,min+(v+4.52)*(hi-min)/9.04,true),
  click:()=>d.set(name,p[name]+step>hi?min:p[name]+step,true)})
 d.cyl(0,.01,0,.38,.34,gold,g);d.cyl(0,.19,0,.22,.08,cream,g)
 tag(d,0,.11,2.89,label+' · '+(options?.[p[name]]??p[name]),cream)
}
function tape(d,slots,n,z=.76,offset=1,labels=['1','2','3']){
 const w=10.56/n
 d.box(0,.17,z,10.98,.27,1.15,ink)
 for(let j=0;j<n;j++){
  const v=slots[j],x=(j-(n-1)*.5)*w
  if(v===undefined){d.box(x,.33,z,w*.92,.07,.86,blue);continue}
  const g=d.group(x,.49,z,jump(d,j+offset))
  const c=v===-1?red:v===-2?ink:colors[v]
  d.box(0,0,0,w*.93,.38,.91,c,g)
  tag(d,0,.24,.12,v===-1?'×':v===-2?'·':labels[v],c,g,Math.min(.43,w*1.03))
 }
}
function tower(d,x,z,h,name,text,c,action){
 const g=d.group(x,0,z,action)
 d.box(0,.14,0,2.97,.26,1.55,ink,g)
 d.box(0,.27+h/2,0,2.74,h,1.28,c,g)
 tag(d,0,.65+h,0,text,c,g)
 tag(d,0,.34,.92,name,ink,g,.44)
 return g
}
const burst=num('burst','P1 cần (ms)',6,3,8)
const common='Một lõi, không có I/O. P1, P2, P3 đến tại 0, 1, 2 ms. Nhu cầu lần lượt là B, 3, 1 ms. Không mất thời gian đổi tiến trình trừ khi đặt phí riêng. Nếu bằng điểm, chọn tiến trình đến trước.'
const metrics='A là thời điểm đến, B là thời gian CPU cần, S là mốc chạy đầu tiên và C là thời điểm hoàn tất. Thời gian quay vòng bằng C − A, chờ bằng C − A − B và phản hồi bằng S − A.'
function finishStats(timeline,burst){
 const need=[burst,3,1]
 const waits=need.map((v,i)=>timeline.lastIndexOf(i)+1-i-v)
 const response=need.map((v,i)=>timeline.indexOf(i)-i)
 return {waits,response,avg:sum(waits)/3,first:sum(response)/3}
}
// FCFS, SJF, priority, aging, HRRN, feedback queues and RR use the same release events.
function schedule(policy,{burst,preempt,period=1,fixed,q,cost=0}){
 const left=[burst,3,1],prior=[2,3,1],level=[fixed?1:0,0,0]
 const timeline=[],queue=[],out=[],done=[null,null,null]
 let t=0,prev=-1,switches=0
 const admit=()=>{if(t<3)queue.push(t)}
 function snapshot(line,msg,active=-1,note='',extra={}){
  const summary=extra.waits?['Chờ TB '+fmt(extra.avg),'Phản hồi TB '+fmt(extra.first),'Tổng '+t+' ms']:['t = '+t+' ms','Xong '+done.filter(Boolean).length+'/3','Đổi '+switches]
  out.push(snap(line,msg,{t,left:[...left],timeline:[...timeline],done:[...done],queue:[...queue],level:[...level],active,note,switches,...extra},...summary))
 }
 admit();snapshot(0,'P1 đã đến. P2 sẽ tới ở 1 ms và P3 ở 2 ms. Các số ở hàng dưới là mã tiến trình.')
 while(queue.length){
  const score=i=>({411:i,412:left[i],413:prior[i],414:Math.max(1,prior[i]-Math.floor((t-i)/period)),415:-(1+(t-i)/left[i]),416:level[i],427:0}[policy])
  // Stable sorting retains FIFO order within a queue.
  queue.sort((a,b)=>score(a)-score(b)||([416,427].includes(policy)?0:a-b))
  const order=queue.map(i=>'P'+(i+1)+'·'+fmt(Math.abs(score(i)))).join('  ')
  const id=queue.shift()
  const reason=policy===411?'Đến '+id:policy===412?'Cần '+left[id]:policy===413||policy===414?'Ưu tiên '+score(id):policy===415?'Tỉ số '+fmt(-score(id)):policy===416?'Hàng '+(level[id]+1):'Lát '+q
  if(prev>=0&&prev!==id){
   switches++
   for(let j=0;j<cost;j++){
    timeline.push(-1);t++;admit()
    snapshot(1,'Đổi từ P'+(prev+1)+' sang P'+(id+1)+' mất '+cost+' ms. Ô × là thời gian không làm việc hữu ích.',-1,'Đổi ngữ cảnh')
   }
  }
  prev=id
  const slice=policy===427?q:policy===416?level[id]+1:policy===413&&preempt?1:left[id]
  for(let j=0;j<slice&&left[id];j++){
   timeline.push(id);left[id]--;t++;admit()
   if(!left[id])done[id]=t
   const end=j+1===slice||!left[id]
   let note=reason
   if(policy===415||policy===414)note=order
   let suffix=!left[id]?'Hoàn tất.':end?'Xét lại hàng đợi.':'Còn '+left[id]+' ms.'
   if(end&&left[id]){
    if(policy===416&&!fixed&&!level[id]){level[id]=1;suffix='Hết lát đầu, hạ xuống hàng 2.'}
    queue.push(id)
   }
   snapshot(!left[id]||end?3:j?2:1,'P'+(id+1)+' chạy '+(t-1)+'–'+t+' ms. '+(!j?reason+'. ':'')+suffix,id,note)
  }
 }
 const values=finishStats(timeline,burst)
 snapshot(4,'Chờ P1, P2, P3 là '+values.waits.join(', ')+' ms. Trung bình '+fmt(values.avg)+' ms. Phản hồi trung bình '+fmt(values.first)+' ms.',-1,'Chờ · '+values.waits.join(' / '),values)
 const starts=[0,1,2].map(i=>timeline.indexOf(i)+1)
 for(const f of out){f.state.starts=starts;f.state.length=t}
 return out
}
function cpuScene(d,p,k,s,a){
 board(d,'Chạm cột để xem lần chạy đầu, kéo nút vàng để đổi P1.',31,1.21)
 ;[p.burst,3,1].forEach((v,i)=>{
  const x=(i-1)*3.57,h=.19+s.left[i]*.217
  const name='P'+(i+1)+(s.done[i]?' · xong '+s.done[i]:s.active===i?' · CPU':s.queue.includes(i)?' · đợi':s.t<i?' · chưa tới':'')
  tower(d,x,-1.73,h,name,s.left[i]+' / '+v+' ms',i===s.active?gold:colors[i],jump(d,s.starts[i]))
 })
 tape(d,s.timeline,s.length,.93)
 tag(d,0,3.0,-2.25,s.note||'Chưa cấp CPU',cream,undefined,.48)
 dial(d,p,a[0])
}
function policy(id,title,alias,intro,steps,code,formula,theory,worked,quiz,params,trial){
 lab(id,title,alias+' CPU scheduling Gantt',intro,steps,code,formula,[theory,common,metrics],worked,quiz,[burst,...params],trial,p=>schedule(id,p),cpuScene)
}
policy(411,'FCFS · Ai đến trước chạy trước','FCFS First Come First Served',
 'Ba chương trình cùng cần CPU. Hãy đọc biểu đồ thời gian từ trái sang phải để xem mỗi chương trình phải chờ bao lâu.',
 'Xếp các tiến trình theo lúc đến.|Chạy việc đầu hàng cho đến hết.|Lấy thời điểm hoàn tất trừ lúc đến và thời gian chạy.',
 'xếp hàng theo lúc đến|lấy việc đầu hàng|chạy đến khi xong|ghi thời điểm hoàn tất C|chờ = C − A − B',
 'Sᵢ = max(Aᵢ, Cᵢ₋₁), Cᵢ = Sᵢ + Bᵢ, chờ = Cᵢ − Aᵢ − Bᵢ',
 'FCFS xử lý lần lượt, không giành lại CPU giữa một đợt chạy. Việc dài đứng đầu có thể khiến nhiều việc ngắn phải đợi. Mỗi ô trong biểu đồ Gantt là một mili giây, số 1 là P1.',
 ['P1 chạy từ 0 đến 6. P2 đến ở 1, P3 đến ở 2 nên cả hai phải đợi.',
 'P2 chạy 6–9, P3 chạy 9–10. Thời gian chờ là 0, 6 − 1 = 5 và 9 − 2 = 7 ms.',
 'Trung bình (0 + 5 + 7)/3 = 4 ms. P3 chỉ cần 1 ms nhưng phải đợi 7 ms.'],
 ['P1 chạy 0–6 ms. P2 đến ở 1 ms và được chạy tiếp theo. P2 chờ bao lâu?',['1 ms','5 ms','6 ms'],1,'Từ lúc đến đến khi chạy là 6 − 1 = 5 ms.'],
 [],['burst',3,'Rút việc đầu tiên còn 3 ms. Mỗi việc phía sau bớt đợi bao nhiêu?'])
policy(412,'SJF · Chọn việc ngắn nhất','SJF shortest job first non-preemptive',
 'Khi CPU rảnh, nếu biết công việc nào sẽ xong nhanh nhất thì chọn nó có lợi gì?',
 'Chỉ xét những việc đã đến.|Chọn đợt CPU ngắn nhất.|Chạy xong mới chọn lại.',
 'nhận việc mới|chọn B nhỏ nhất|tiếp tục việc đang chạy|hoàn tất rồi xét lại|tính chờ trung bình',
 'i = argmin Bᵢ trong hàng sẵn sàng',
 'SJF trong bài không ngắt việc hiện tại. Nếu mọi việc cùng sẵn sàng và biết chính xác thời gian cần, thứ tự tăng dần giảm thiểu thời gian chờ trung bình. Trong thực tế phải ước lượng và việc dài có nguy cơ bị bỏ đói.',
 ['Lúc 0 chỉ P1 có mặt. P1 giữ CPU tới 6 dù P2 và P3 đã tới.',
 'P3 cần 1 ms ít hơn 3 ms của P2 nên chạy 6–7. P2 chạy 7–10.',
 'Thời gian chờ P1, P2, P3 là 0, 6, 4 ms. Trung bình 10/3 ≈ 3,33 ms.'],
 ['P3 đến lúc 2 trong khi P1 chưa xong. Khi nào P3 được chạy ở mẫu này?',['2 ms','6 ms','9 ms'],1,'SJF ở đây chỉ chọn lại lúc P1 hoàn tất, khi ấy P3 ngắn nhất.'],
 [],['burst',8,'Kéo dài P1 lên 8 ms. Kiểm tra P3 có được chen ngang không.'])
policy(413,'Lập lịch theo ưu tiên','priority scheduling preemption',
 'Một tác vụ khẩn xuất hiện giữa chừng. Nó có thể được lấy CPU ngay hay phải đợi tác vụ hiện tại?',
 'Gán P1, P2, P3 các mức 2, 3, 1.|Số nhỏ hơn có quyền ưu tiên cao hơn.|Nếu cho phép ngắt, xét lại ở từng mốc.',
 'mức = [2, 3, 1]|chọn mức nhỏ nhất|chạy theo quyền ngắt|trả việc chưa xong vào hàng|tính chờ trung bình',
 'i = argmin ưu_tiênᵢ, phản hồi = Sᵢ − Aᵢ',
 'Mức ưu tiên cho biết tầm quan trọng, không biểu diễn thời gian chạy. Chế độ không ngắt giữ CPU tới khi xong. Chế độ có ngắt xét lại mỗi ms, đúng với các mốc đến nguyên trong bài.',
 ['Không ngắt, P1 hoàn tất ở 6. P3 ưu tiên 1 cao hơn P2 mức 3 nên chạy 6–7.',
 'P2 chạy 7–10. P3 phản hồi sau 6 − 2 = 4 ms.',
 'Nếu cho ngắt, P3 chạy 2–3 ngay khi đến. P1 chạy nốt 3–7. Phản hồi P3 giảm xuống 0.'],
 ['P1 mức 2 đang chạy. P3 mức 1 vừa tới. Nếu cho phép ngắt thì ai chạy tiếp?',['P3','P1','P2'],0,'Trong bài này số càng nhỏ, ưu tiên càng cao. P3 có thể ngắt P1 ngay khi tới.'],
 [pick('preempt','Ngắt','Không','Có')],['preempt',1,'Cho phép ngắt. Khi P3 tới, công việc nào phải tạm dừng?'])
policy(414,'Tăng ưu tiên theo thời gian chờ','aging priority starvation',
 'Nếu việc ưu tiên thấp liên tục bị vượt qua, có thể nâng hạng của nó theo thời gian chờ thế nào?',
 'Khởi đầu với mức 2, 3, 1.|Giảm số ưu tiên theo từng khoảng chờ.|Khi CPU rảnh, chọn mức thấp nhất rồi phá hòa theo lúc đến.',
 'mức gốc = [2, 3, 1]|hiệu lực = max(1, gốc − floor(W/h))|chạy không ngắt|cập nhật lúc hoàn tất|tính thời gian chờ',
 'pᵢ(t) = max(1, pᵢ ban đầu − ⌊Wᵢ(t)/h⌋)',
 'Aging cải thiện cơ hội cho việc đợi lâu. Mô hình không ngắt nên công việc sẵn sàng chưa từng chạy, thời gian chờ W bằng t trừ lúc đến. Mức tốt nhất là 1. Phá hòa theo thứ tự đến giúp việc cũ không bị việc mới cùng mức vượt qua.',
 ['P1 xong ở 6. P2 đã chờ 6 − 1 = 5 ms. Với h = 2, được nâng ⌊5/2⌋ = 2 mức.',
 'P2 từ 3 về 1. P3 đã ở mức 1. P2 đến trước nên chạy 6–9.',
 'P3 chạy 9–10. Chờ lâu nhất là 7 ms. Tránh bỏ đói không đồng nghĩa tối thiểu hóa chờ trung bình.'],
 ['Mức 3, đã đợi 5 ms, h = 2. Mức mới là gì?',['1','2','3'],0,'3 − ⌊5/2⌋ = 1.'],
 [num('period','Chu kỳ',2,1,6)],['period',6,'Tăng khoảng nâng hạng lên 6 ms. P2 còn bắt kịp P3 khi P1 kết thúc?'])
policy(415,'HRRN · Ưu tiên tỉ số phản hồi cao','HRRN Highest Response Ratio Next',
 'Làm thế nào cân nhắc đồng thời thời gian đã đợi và lượng CPU còn cần?',
 'Khi CPU rảnh, tính thời gian chờ W.|Tính (W + B) / B cho từng việc.|Chạy việc có tỉ số lớn nhất đến hết.',
 'nhận các việc đã đến|chọn max(1 + W/B)|chạy không ngắt|ghi thời điểm xong|tính chờ trung bình',
 'Rᵢ = (Wᵢ + Bᵢ)/Bᵢ = 1 + Wᵢ/Bᵢ',
 'HRRN ưu tiên tỉ số cao, không phải số ms phản hồi. Với thời gian chờ bằng nhau, việc ngắn có lợi. Khi chờ lâu, điểm của việc dài cũng tăng. Mỗi lần chọn đều tính lại điểm của các việc còn trong hàng.',
 ['Sau P1 là mốc 6. P2 chờ 5, cần 3. Tỉ số là 1 + 5/3 ≈ 2,67.',
 'P3 chờ 4, cần 1. Tỉ số 1 + 4/1 = 5 nên P3 chạy trước.',
 'P3 xong ở 7. P2 đợi tổng 6 ms, tỉ số mới là 1 + 6/3 = 3. P2 chạy đến 10.'],
 ['W = 6, B = 3. Điểm HRRN là bao nhiêu?',['2','3','9'],1,'(6 + 3)/3 = 3.'],
 [],['burst',3,'Để P1 xong ở 3 ms. So hai tỉ số ngay lúc chọn việc tiếp theo.'])
policy(416,'MLFQ · Hàng đợi nhiều mức phản hồi','MLFQ MLQ multilevel feedback queue',
 'Cùng một tiến trình, vì sao lượt đầu được chạy ngay nhưng lượt sau lại phải nhường việc mới?',
 'MLFQ nhận việc mới vào hàng 1, lát 1 ms.|Nếu dùng hết mà chưa xong, xuống hàng 2 với lát 2 ms.|Chọn hàng ưu tiên cao trước mỗi lượt.',
 'khởi tạo hai hàng|lấy đầu hàng cao nhất|chạy theo lát 1 hoặc 2|hết lát → xếp lại|đo thời gian chờ',
 'q₁ = 1 ms, q₂ = 2 ms. Lượt k = min(q_mức, thời gian còn lại)',
 'MLFQ dùng phản hồi từ thời lượng đã chạy để đổi mức. Bản hai hàng xét ưu tiên tại biên lát, không nâng lại định kỳ. Chế độ MLQ cố định đặt P1 ở hàng 2, P2 và P3 ở hàng 1. Mỗi hàng chạy vòng tròn. Tiến trình mới vào trước tiến trình vừa hết lát tại cùng mốc.',
 ['Với MLFQ, P1 chạy 0–1 rồi xuống hàng 2, P2 chạy 1–2 rồi cũng xuống. P3 chạy 2–3 và xong.',
 'Ở hàng 2, P1 chạy 3–5, P2 chạy 5–7 và xong. P1 chạy nốt 7–9 và 9–10.',
 'P1 chờ 10 − 6 = 4, P2 chờ 7 − 1 − 3 = 3, P3 chờ 0. Trung bình 7/3 ≈ 2,33 ms.'],
 ['P1 ở hàng 1 còn 5 ms sau lượt đầu. MLFQ đưa P1 đi đâu?',['Hàng 1','Hàng 2','Kết thúc'],1,'Đã dùng hết lát ở hàng 1 nên bị hạ một mức.'],
 [pick('fixed','Cách xếp','MLFQ','MLQ')],['fixed',1,'Chuyển sang hai hàng cố định. Xem độ dài lượt đầu P1 và khi nào P2 được chạy.'])
policy(427,'Lát thời gian và chi phí đổi việc','round robin RR quantum overhead',
 'Chia nhỏ lát thời gian có giúp phản hồi sớm hơn nếu mỗi lần đổi tiến trình cũng tốn thời gian?',
 'Cấp CPU theo vòng với lát q.|Tính phí khi đổi sang tiến trình khác.|Đếm ô × và so chờ trung bình.',
 'xếp theo vòng|chọn việc, tính phí đổi|chạy tối đa q|việc mới vào trước việc hết lát|cộng chi phí và chờ',
 'T = Σ Bᵢ + số lần đổi × phí đổi. Mức sử dụng hữu ích = Σ Bᵢ / T',
 'Chỉ tính phí khi đổi giữa hai tiến trình khác nhau. Không tính lần đầu, khi về rảnh hoặc khi tiếp tục cùng việc. Các tiến trình mới đến đúng biên lát được xếp trước việc vừa dùng hết lát. Khi đang trả phí, công việc được chọn đã giữ chỗ.',
 ['Với q = 2, phí 0, lịch là 11 22 3 11 2 11. P1 xong ở 10, P2 ở 8, P3 ở 5.',
 'Chờ lần lượt 4, 4, 2 ms. Trung bình 10/3 ≈ 3,33 ms.',
 'Có 5 lần đổi. Giữ q = 2 và phí 1 ms thì thứ tự vẫn như trên. Tổng 10 + 5 = 15 ms, phần hữu ích là 10/15 ≈ 66,67%.'],
 ['Tổng 10 ms CPU, đổi 5 lần mỗi lần 1 ms. Mất tất cả bao lâu?',['10 ms','15 ms','20 ms'],1,'Cộng 5 ms đổi việc vào 10 ms hữu ích.'],
 [num('q','Lát',2,1,4),num('cost','Phí',0,0,1)],['cost',1,'Thêm 1 ms cho mỗi lần đổi việc. Đếm các ô × trên trục thời gian.'])

// Compare lottery, stride and the classical weighted virtual runtime rule on two runnable jobs.
function share(kind,{tickets,seed=1}){
 const w=[tickets,10-tickets],count=[0,0],timeline=[],out=[]
 const scale=kind===418?210:1,delta=w.map(x=>scale/x)
 let r=seed
 function record(msg,line,i=-1,draw=null){
  const pass=count.map((n,j)=>n*delta[j])
  out.push(snap(line,msg,{i,count:[...count],w,pass,timeline:[...timeline],draw},
  'P1 '+count[0]+' ms','P2 '+count[1]+' ms','Mục tiêu P1 '+tickets*10+'%'))
 }
 record('Cả hai luôn sẵn sàng. Tỉ lệ mong muốn là '+w.join(' : ')+'. Một ô ứng với 1 ms.',0)
 for(let t=1;t<=12;t++){
  const prev=count.map((n,j)=>n*delta[j])
  let draw=null,i,why
  if(kind===417){
   r=r*16807%2147483647
   draw=Math.floor(10*r/2147483647)
   i=draw<tickets?0:1
   why='Rút vé '+draw+' trong 0–9. '+(i?'Vé từ '+tickets+' trở lên':'Vé dưới '+tickets)+' thuộc P'+(i+1)+'.'
  }else{
   // Compare cross products to break exact ties in favour of P1 even with fractional strides.
   i=count[0]*w[1]<=count[1]*w[0]?0:1
   why='So '+prev.map(fmt).join(' và ')+'. P'+(i+1)+' chạy, tăng từ '+fmt(prev[i])+' lên '+fmt(prev[i]+delta[i])+'.'
  }
  timeline.push(i);count[i]++
  record('Lượt '+t+'. '+why,kind===417?1:2,i,draw)
 }
 record('Sau 12 ms, P1 đã chạy '+count[0]+' ms. So với phần lý tưởng 12 × '+tickets+'/10 = '+fmt(1.2*tickets)+' ms, lệch '+fmt(count[0]-1.2*tickets)+' ms.',3)
 return out
}
function shareScene(d,p,k,s,a){
 const lottery=a.length===2
 board(d,lottery?'Chạm vé để chia lại. Kéo nút vàng để đổi số vé P1.':'Chạm cột để tăng phần của nó. Kéo nút vàng để chia lại.',43,1.13)
 for(let i=0;i<2;i++){
  const x=i?2.57:-2.57
  const g={name:'Tăng phần P'+(i+1),click:()=>d.set('tickets',Math.min(9,Math.max(1,p.tickets+(i?-1:1))),true)}
  tower(d,x,-2.09,.15+s.count[i]*.137,'P'+(i+1)+' · '+s.w[i]+'/10',s.count[i]+' ms',i===s.i?gold:colors[i],g)
  if(!lottery)tag(d,x,.41,-.12,(a[0]===ticket?'Pass ':'V  ')+fmt(s.pass[i]),colors[i])
 }
 if(lottery)for(let i=0;i<10;i++){
  const g=d.group(i-4.5,.36,-.13,{name:'Chia cho P1 '+Math.min(i+1,9)+' vé',click:()=>d.set('tickets',Math.min(i+1,9),true)})
  const c=i===s.draw?gold:colors[+(i>=p.tickets)]
  d.cyl(0,0,0,.39,.25,c,g);tag(d,0,.2,0,i+'',c,g,.4)
 }
 tape(d,s.timeline,12,1)
 dial(d,p,a[0])
}
const ticket=num('tickets','Vé P1',3,1,9)
lab(417,'Lottery · Chia CPU bằng xổ số','lottery scheduling proportional share',
 'Một chương trình giữ 3 trong 10 vé. Sau 12 lượt, nó có chắc được chạy đúng 30% thời gian?',
 'Phát vé từ 0 đến 9 cho hai việc.|Mỗi ms rút một vé, cho chủ vé chạy rồi trả lại vé.|Đổi hạt giống và so với tỉ lệ lý tưởng.',
 'chia 10 vé|rút vé, chạy chủ vé 1 ms|trả vé lại hộp|so thực tế với kỳ vọng',
 'P(i) = véᵢ / tổng vé. E[số lượtᵢ] = n × P(i)',
 ['Lập lịch xổ số cho mỗi tác vụ cơ hội tỉ lệ với số vé. Xác suất trong mô hình lý tưởng giả sử mỗi lượt rút đều và độc lập. Trong một khoảng ngắn, kết quả có thể lệch nhiều.',
 'P1 giữ các vé từ 0 đến ngay trước số vé của mình. P2 giữ phần còn lại. Hạt giống quyết định chuỗi số giả ngẫu nhiên để có thể xem lại đúng các bước.'],
 ['P1 giữ 0, 1, 2 nên xác suất mỗi lượt là 3/10. Trong 12 lượt, kỳ vọng 3,6 lượt.',
 'Với hạt giống 1, ba vé đầu là 0, 1, 7. P1 chạy hai lần, P2 một lần.',
 'Chín vé sau là 4, 5, 2, 0, 6, 6, 9, 3, 5. P1 có thêm 2 lượt. Kết quả 4/12 ≈ 33,33%.'],
 ['Có 4 vé trong 10 vé. Số lượt kỳ vọng sau 20 lần rút đều là bao nhiêu?',['4','8','10'],1,'20 × 4/10 = 8 lượt.'],
 [ticket,num('seed','Hạt giống',1,1,9)],['seed',2,'Giữ nguyên số vé, đổi chuỗi rút. Số lượt thực tế của P1 có đổi?'],p=>share(417,p),shareScene)
lab(418,'Stride · Chia lượt theo bước nhảy','stride scheduling pass tickets',
 'Nếu muốn giữ tỉ lệ vé nhưng tránh dao động do rút thăm, ta có thể ghi nợ CPU như thế nào?',
 'Mỗi việc bắt đầu với điểm pass bằng 0.|Chọn điểm nhỏ nhất, bằng nhau chọn P1.|Sau 1 ms, tăng điểm tỉ lệ nghịch với số vé.',
 'pass = [0,0]|chọn pass nhỏ nhất|chạy rồi cộng 210/vé|so số lượt với phần lý tưởng',
 'strideᵢ = 210 / véᵢ, passᵢ ← passᵢ + strideᵢ',
 ['Stride dùng bước nhảy nhỏ cho công việc có nhiều vé. Nó chậm tăng điểm hơn, nên sớm được chọn lại. Mốc 210 là hệ số chung để dễ tính tay.',
 'Hai tác vụ luôn sẵn sàng, cùng lát 1 ms. So điểm trước mỗi lượt và chỉ làm tròn khi hiển thị. Nếu tác vụ vào hoặc ra giữa chừng thì cần quy tắc điều chỉnh điểm.'],
 ['Với 3 và 7 vé, hai bước là 210/3 = 70 và 210/7 = 30.',
 'Ban đầu hòa, P1 chạy. Điểm thành (70, 0). P2 chạy ba lượt liên tiếp vì 0, 30 và 60 đều dưới 70.',
 'Sau bốn lượt là (70, 90). P1 chạy lượt 5. Sau 10 lượt, hai điểm cùng bằng 210, mỗi bên đã chạy đúng 3 và 7 lần.'],
 ['Tăng số vé lên gấp đôi thì bước nhảy thế nào?',['Gấp đôi','Giảm một nửa','Giữ nguyên'],1,'Bước bằng hằng số chia số vé.'],
 [ticket],['tickets',5,'Cho mỗi bên 5 vé rồi xem khoảng cách giữa hai lần chạy P1.'],p=>share(418,p),shareScene)
lab(419,'CFS · Thời gian chạy ảo','CFS Completely Fair Scheduler Linux vruntime weight',
 'Nếu P2 có trọng số lớn hơn P1, làm sao đo thời gian đã dùng để chia CPU theo trọng số?',
 'Đặt thời gian ảo của hai việc về 0.|Chọn việc có thời gian ảo nhỏ hơn.|Cộng thời gian thực chia trọng số rồi chọn lại.',
 'v = [0,0]|chọn min(v), hòa chọn P1|chạy 1 ms, v += 1/w|đối chiếu thời gian thực',
 'Δvᵢ = Δt × w₀ / wᵢ, phần CPU mục tiêu = wᵢ / Σw',
 ['CFS cổ điển theo dõi thời gian chạy ảo để cân bằng tác vụ có trọng số khác nhau. Trọng số càng lớn, đồng hồ ảo càng chậm. Mô hình này chuẩn hóa trọng số tham chiếu w₀ = 1 và xét lại mỗi 1 ms.',
 'Quy tắc này tương tự Stride khi lát bằng nhau. Hệ điều hành thực còn xét thời lượng thực thi, đánh thức và độ trễ. Linux hiện đại dùng thêm điều kiện đủ tư cách và hạn ảo trong EEVDF.'],
 ['Trọng số 2 và 8 nên P1 có mục tiêu 20%. Mỗi ms thật, đồng hồ ảo tăng lần lượt 0,5 và 0,125.',
 'P1 chạy đầu. P2 chạy bốn lần để đạt cùng 0,5. Sau 5 ms, thời gian thực là 1 và 4.',
 'Sau 10 ms là 2 và 8. Hai lượt tiếp theo chọn P1 rồi P2, đồng hồ ảo thành 1,5 và 1,125.'],
 ['Trọng số 4, chạy thật 2 ms, w₀ = 1. Thời gian ảo tăng bao nhiêu?',['0,5','2','8'],0,'2 × 1/4 = 0,5.'],
 [num('tickets','Trọng số P1',2,1,9)],['tickets',8,'Đảo trọng số hai việc. Cột thời gian thực nào tăng nhanh hơn?'],p=>share(419,p),shareScene)

// Keep overdue jobs in the queue. Count a missed deadline exactly once, at its boundary.
function periodic(edf,{c1,c2}){
 const period=[5,7],cost=[c1,c2],u=c1/5+c2/7
 const queue=[],timeline=[],out=[]
 let miss=0,checked=0
 function record(line,msg,i=-1){
  const left=period.map((_,j)=>sum(queue.filter(a=>a.i===j).map(a=>a.left)))
  const due=period.map((_,j)=>queue.find(a=>a.i===j)?.due)
  out.push(snap(line,msg,{i,timeline:[...timeline],left,due,u,miss,checked},
   't = '+timeline.length,'Tải '+fmt(100*u)+'%','Trễ '+miss+'/'+checked))
 }
 function release(t){
  period.forEach((T,i)=>{if(t%T===0)queue.push({i,due:t+T,left:cost[i]})})
 }
 release(0);record(0,'Hai tác vụ cùng đến. Hạn đầu là 5 và 7. Mỗi ô biểu diễn 1 ms, dấu · nghĩa là CPU rảnh.')
 for(let t=0;t<14;t++){
  queue.sort((a,b)=>edf?a.due-b.due||a.i-b.i:a.i-b.i||a.due-b.due)
  const job=queue[0],i=job?.i??-2
  timeline.push(i)
  let msg=(t+'–'+(t+1)+' ms. ')+(job?'T'+(i+1)+' có '+(edf?'hạn '+job.due:'chu kỳ '+period[i])+', còn '+(--job.left)+' ms.':'CPU rảnh.')
  if(job&&!job.left)queue.shift()
  let boundary=false
  period.forEach((T,j)=>{
   if((t+1)%T)return
   boundary=true;checked++
   const late=queue.find(a=>a.i===j&&a.due===t+1)
   if(late)miss++
   msg+=' T'+(j+1)+(late?' trễ, còn '+late.left+' ms.':' kịp hạn.')
  })
  if(t+1<14)release(t+1)
  record(boundary?3:job?1:2,msg,i)
 }
 record(4,'Đã kiểm tra '+checked+' hạn đến hết mốc 14. Trễ '+miss+' hạn. '+(u>1?'Tổng nhu cầu dài hạn vượt một lõi.':edf?'Với các giả thiết của bài, tải không quá 1 nên EDF khả thi.':'Cần xét thời gian đáp ứng nếu tải vượt cận đủ RMS.'))
 return out
}
function periodicScene(d,p,k,s,a){
 board(d,'Kéo nút đổi C₂. Chạm các cột để đổi thời gian cần chạy.',43,1.13)
 for(let i=0;i<2;i++){
  const param=a[1-i],v=p[param.name],x=i?2.6:-2.6
  tower(d,x,-1.96,.14+s.left[i]*.18,'T'+(i+1)+' · C='+v,'Còn '+s.left[i]+' ms',s.i===i?gold:colors[i],
   {name:'Đổi '+param.label,click:()=>d.set(param.name,v===param.max?param.min:v+1,true)})
  tag(d,x,.37,-.05,s.due[i]?'Hạn '+s.due[i]:'Đã xong',s.due[i]<=s.timeline.length?red:colors[i],undefined,.44)
 }
 tape(d,s.timeline,14,1)
 dial(d,p,a[0])
}
const periodicSetup='Hai tác vụ độc lập đến từ mốc 0 trên một CPU cho phép ngắt và bỏ qua phí chuyển. T1 lặp sau 5 ms, T2 sau 7 ms. Mỗi lượt cần C₁ và C₂ ms, hạn ở cuối chu kỳ. Mô phỏng xét 14 ms đầu, giữ lại cả việc trễ và chỉ đếm một lần khi đến hạn.'
const periodicParams=[num('c2','C₂ (ms)',4,1,5),num('c1','C₁ (ms)',2,1,3)]
lab(420,'RMS · Ưu tiên chu kỳ ngắn','RMS RM rate monotonic scheduling thời gian thực',
 'Một cảm biến cần xử lý sau mỗi 5 ms, cảm biến kia sau mỗi 7 ms. Luôn ưu tiên cảm biến nhanh hơn có kịp cả hai hạn?',
 'Gán ưu tiên cố định theo chu kỳ.|Ngắt công việc hiện tại khi tác vụ ưu tiên cao hơn sẵn sàng.|Tại mỗi hạn, kiểm tra phần việc còn thiếu.',
 'phát hành ở bội chu kỳ|chọn chu kỳ ngắn nhất|nếu rỗng, để CPU rảnh|kiểm tra hạn rồi phát hành|đếm số hạn bị lỡ',
 'U = Σ Cᵢ/Tᵢ. Cận đủ RMS cho n tác vụ là U ≤ n(2^(1/n) − 1)',
 [periodicSetup,'RMS ưu tiên cố định tác vụ có chu kỳ ngắn hơn. Dưới các giả thiết trên, nếu đạt cận đủ thì bảo đảm kịp hạn. Vượt cận chưa thể kết luận. Với T2, lặp R ← C₂ + ⌈R/5⌉C₁ từ R = C₂ để tính ảnh hưởng của T1 cho đến khi ổn định hoặc vượt hạn.'],
 ['U = 2/5 + 4/7 ≈ 97,14%, vượt cận đủ 2(√2 − 1) ≈ 82,84%.',
 'T1 chạy 0–2, T2 chạy 2–5. T1 mới đến chạy 5–7. T2 còn 1 ms khi đến hạn 7.',
 'R bắt đầu ở 4, sau đó 4 + 1 × 2 = 6, rồi 4 + 2 × 2 = 8 > 7. T2 đầu tiên thực sự xong ở 8.'],
 ['Nếu vượt cận đủ RMS nhưng U ≤ 1 thì sao?',['Chắc chắn trễ','Luôn kịp','Cần xét thêm'],2,'Cận là điều kiện đủ. Hãy kiểm tra đáp ứng từng tác vụ.'],
 periodicParams,['c2',3,'Giảm T2 còn 3 ms mỗi lượt. Ngay tại mốc 7 còn việc quá hạn không?'],p=>periodic(false,p),periodicScene)
lab(421,'EDF · Ưu tiên hạn gần nhất','EDF earliest deadline first thời gian thực',
 'Thay vì giữ nguyên mức ưu tiên, ta chọn lượt có hạn chót gần nhất. Lịch mới khác lịch RMS ở đâu?',
 'Tính hạn tuyệt đối bằng lúc đến cộng chu kỳ.|Mỗi lần chọn, so hạn của mọi lượt đang chờ.|Kiểm tra cả những việc đã chạy nhưng chưa xong.',
 'hạn = lúc đến + chu kỳ|chạy việc có hạn nhỏ nhất|rảnh nếu không có việc|đếm trễ đúng tại hạn|đối chiếu tổng tải',
 'dᵢ,ₖ = rᵢ,ₖ + Tᵢ. Với hạn bằng chu kỳ, EDF khả thi khi và chỉ khi Σ Cᵢ/Tᵢ ≤ 1',
 [periodicSetup,'EDF gán ưu tiên động theo hạn tuyệt đối. Nếu hòa, bài chọn T1 trước. Điều kiện tải áp dụng cho giả thiết một lõi ở đây. Một đoạn mô phỏng ngắn không đủ để chứng minh mọi lượt về sau đều đúng hạn.'],
 ['U = 2/5 + 4/7 = 34/35 < 1. T1 hạn 5 chạy từ 0 đến 2, sau đó T2 hạn 7.',
 'Ở 5, T1 mới có hạn 10. T2 hạn 7 nên chạy tiếp đến 6. T1 chạy 6–8.',
 'T2 hạn 14 chạy 8–12. T1 hạn 15 chạy 12–14. Bốn hạn 5, 7, 10, 14 đều đạt.'],
 ['Ở t = 5, hai hạn là 10 và 7. EDF chọn ai?',['Việc hạn 7','Việc hạn 10','Việc mới đến'],0,'Hạn tuyệt đối 7 đến trước.'],
 periodicParams,['c2',5,'Tăng C₂ lên 5 ms. Tới mốc 14, T1 còn 2 ms và hạn là 15. T1 có thể kịp dù bốn hạn trước đều đạt không?'],p=>periodic(true,p),periodicScene)

lab(422,'Cân bằng tải trên hai lõi','LPT longest processing time first list scheduling makespan multicore',
 'Bốn việc độc lập đã sẵn sàng. Chia đều số việc có chắc giúp hai lõi kết thúc cùng lúc?',
 'Đặt bốn việc 1, 2, 3 và B ms lên bàn.|Giao việc tiếp theo cho lõi đang có tổng tải nhỏ nhất.|Đổi thứ tự và so mốc hoàn tất toàn bộ.',
 'xếp theo đầu vào hoặc độ dài giảm|chọn lõi có tải nhỏ hơn|cộng thời lượng vào tải|lấy thời gian lớn nhất',
 'Cₘₐₓ = max(L₁, L₂) ≥ max(Σ Bᵢ / 2, max Bᵢ)',
 ['Hai lõi giống nhau, công việc đến cùng lúc, không ngắt và không mất phí chuyển. Lõi hòa tải thì chọn lõi 1. Mỗi khối màu là một việc, chiều dài biểu diễn số ms cần dùng.',
 'LPT xếp việc dài trước, sau đó lần lượt gán vào lõi có tải thấp hơn. Đây là cách tìm lịch tốt nhanh, không bảo đảm tối ưu trong mọi trường hợp. Nếu lịch đạt cận dưới thì chắc chắn tối ưu.'],
 ['Với 1, 2, 3, 6 ms, tổng 12. Cận dưới max(12/2, 6) = 6 ms.',
 'Theo thứ tự đầu vào, hai lõi nhận (1, 3) và (2, 6). Tải 4 và 8, xong ở 8 ms.',
 'Xếp giảm dần, một lõi nhận 6, lõi kia nhận 3 + 2 + 1. Xong ở 6 ms, đạt cận dưới.'],
 ['Tổng 14 ms, việc dài nhất 9 ms. Hai lõi không thể xong trước mốc nào?',['7 ms','9 ms','14 ms'],1,'Riêng một việc đã cần 9 ms trên một lõi.'],
 [num('long','Việc dài (ms)',6,4,9),pick('lpt','Xếp','Đầu vào','Dài trước')],['lpt',1,'Cho việc dài vào trước và so mốc xong của hai lõi.'],
 ({long,lpt})=>{
  const jobs=[1,2,3,long],load=[0,0],rows=[[],[]],out=[],bound=Math.max(long,sum(jobs)/2)
  if(lpt)jobs.reverse()
  function record(line,msg){
   const end=Math.max(...load)
   out.push(snap(line,msg,{end,bound,rows:rows.map(r=>[...r]),load:[...load],jobs},'Lõi 1 · '+load[0],'Lõi 2 · '+load[1],'Cận '+fmt(bound)))
  }
  record(0,'Thứ tự '+jobs.join(', ')+' ms. Hai lõi đang trống.')
  jobs.forEach((v,j)=>{
   const i=+(load[1]<load[0]),start=load[i]
   load[i]+=v;rows[i].push({j,start,v})
   record(2,'Giao việc '+v+' ms cho lõi '+(i+1)+'. Tải tăng từ '+start+' lên '+load[i]+' ms.')
  })
  record(3,'Mốc xong là max('+load.join(', ')+') = '+Math.max(...load)+' ms. Cận dưới là '+fmt(bound)+' ms.')
  return out
 },(d,p,k,s,a)=>{
  board(d,'Chạm khối để tới lượt giao việc. Kéo nút đổi việc dài.',37,1.08)
  const cs=[ice,green,purple,gold],unit=9.1/(p.long+2)
  s.jobs.forEach((v,i)=>{
   const g=d.group((i-1.5)*2.64,.55,-2.29,jump(d,i+1))
   d.box(0,0,0,2.27,.75,1.25,cs[i],g);tag(d,0,.56,0,v+' ms',cs[i],g)
  })
  s.rows.forEach((row,i)=>{
   const z=i*1.4-.68
   d.box(0,.2,z,11.2,.28,1.15,ink)
   tag(d,-4.61,.56,z,'Lõi '+(i+1),ink,undefined,.4)
   for(const {j,start,v} of row){
    const g=d.group(-3.73+(start+v/2)*unit,.57,z,jump(d,j+1))
    d.box(0,0,0,unit*v-.06,.45,.97,cs[j],g)
    tag(d,0,.33,.08,v+'',cs[j],g,.42)
   }
  })
  dial(d,p,a[0])
 })
})()
