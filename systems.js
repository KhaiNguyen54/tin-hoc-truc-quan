/* Original operating systems lessons, with their 3D boards in src/sys3.js. */
;(()=>{
const num=(name,label,min,max,value,step=1)=>({name,label,min,max,value,step})
const opts=(name,label,...options)=>({name,label,value:0,options})
const osFrame=(line,msg,stats,state)=>({line,msg,stats:stats.filter(Boolean),state})

lessons[6]={
title:'Trạng thái tiến trình',
intro:'Khi ứng dụng đọc một tệp từ ổ đĩa, CPU có thể xử lý công việc khác trong lúc đợi dữ liệu.',
steps:['Tiến trình sẵn sàng phải đợi bộ lập lịch cấp CPU.','Khi cần dữ liệu từ đĩa, tiến trình nhường CPU và chuyển sang chờ.','Đọc xong, tiến trình quay lại hàng sẵn sàng.'],
code:['cấp_CPU(P1)','P1 yêu_cầu_đọc()','chạy_tiến_trình_khác_nếu_có()','đưa_vào_hàng_sẵn_sàng(P1)','cấp_CPU(P1)'],
detail:'Tiến trình là một chương trình đang được thực thi cùng trạng thái và tài nguyên của nó. Trên một lõi CPU chạy một luồng phần cứng, chỉ một luồng có thể thực thi tại một thời điểm.\nTiến trình sẵn sàng có thể chạy ngay khi được cấp CPU. Tiến trình chờ còn thiếu một sự kiện, chẳng hạn thiết bị báo hoàn tất đọc đĩa.\nThử bỏ P2. CPU có thể rảnh trong lúc P1 chờ. Khi có P2, so sánh vị trí P1 ngay lúc đĩa đọc xong và sau khi bộ lập lịch cấp CPU.',
quiz:['Sau khi ổ đĩa đọc xong, P1 thường chuyển sang đâu?',['Hàng sẵn sàng','Chạy ngay trên CPU','Kết thúc'],0,'Sự kiện hoàn tất chỉ giúp P1 có thể chạy. Bộ lập lịch vẫn cần chọn P1 để cấp CPU.'],
params:[opts('solo','Công việc','Có P1 và P2','Chỉ có P1')],
sim({solo}){
const p2=solo?[]:[2],busy=2+(solo?0:3)+1,utilization=Math.round(100*busy/6)
return [
[[1,...p2],[],[],0,0,'Lúc bắt đầu, P1 đứng đầu hàng. Bộ lập lịch chọn P1.'],
[p2,[1],[],0,0,'P1 chạy từ 0 đến 2 ms.'+(!solo?' P2 vẫn đợi tới lượt.':'')],
[p2,[],[1],1,2,'Ở mốc 2 ms, P1 yêu cầu đọc đĩa trong 3 ms rồi nhường CPU.'],
[[],p2,[1],2,2,solo?'Từ 2 đến 5 ms, CPU rảnh vì không còn ai sẵn sàng.':'P2 sử dụng CPU từ 2 đến 5 ms trong khi P1 đợi đĩa.'],
[[1],p2,[],3,5,'Đĩa báo xong ở mốc 5 ms. P1 về hàng sẵn sàng.'+(!solo?' P2 vẫn trên CPU tới khi kết thúc lượt.':'')],
[[],[1],[],4,6,(solo?'':'P2 xong. ')+'P1 chạy từ 5 đến 6 ms. CPU bận '+busy+' trong 6 ms, đạt '+utilization+'%.']
].map(([q,c,w,line,time,msg],k)=>osFrame(line,msg,k===5?['CPU bận '+busy+' ms','Rảnh '+(6-busy)+' ms','Sử dụng '+utilization+'%']:
['CPU '+(c.length?'P'+c[0]:'rảnh'),'Sẵn sàng '+q.length,'Chờ '+w.length],
{q,c,w,time,...(k===5?{busy,utilization}:{})}))
}
}

lessons[7]={
title:'Round Robin · Lập lịch vòng tròn',
intro:'Nếu chương trình chạy lâu, tiến trình khác phải đợi bao lâu? Round Robin giới hạn thời gian CPU dành cho mỗi lượt.',
steps:['P1 cần 5 ms, P2 cần 3 ms. Cả hai đến lúc 0, P1 đứng trước.','Mỗi lượt dùng tối đa một lát thời gian.','Nếu còn việc, tiến trình về cuối hàng. Nếu xong, nhường CPU ngay.'],
code:['trong khi hàng chưa rỗng','    P = lấy_đầu_hàng()','    chạy(P, min(lát, còn_lại[P]))','    nếu còn_lại[P] > 0','        đưa_vào_cuối_hàng(P)'],
detail:'Mỗi đoạn màu trên biểu đồ Gantt cho biết ai dùng CPU trong khoảng thời gian đó. Cạnh phải của đoạn cuối của một tiến trình là thời điểm hoàn tất. Khi hai tiến trình đến ở mốc 0, thời gian chờ bằng thời điểm hoàn tất trừ tổng thời gian dùng CPU.\nMô hình bỏ qua chi phí chuyển ngữ cảnh. Trong thực tế, một lát quá ngắn có thể làm CPU tốn nhiều thời gian để lưu và phục hồi trạng thái.\nThử lát bằng 1, 2 và 5 ms. Khi nào P1 hoàn tất trước P2?',
quiz:['Nếu lát thời gian bằng 2, tiến trình nào xong trước?',['P1 ở mốc 5','P2 ở mốc 7','P2 ở mốc 6'],1,'Các lượt lần lượt là P1 từ 0–2, P2 từ 2–4, P1 từ 4–6 và P2 từ 6–7. P1 còn một đơn vị.'],
params:[num('q','Lát thời gian',1,5,2)],
sim({q}){
const left=[0,5,3],queue=[1,2],segments=[],out=[]
let time=0,active=0
const add=(line,msg)=>out.push(osFrame(line,msg,['t = '+time,'P1 còn '+left[1],'P2 còn '+left[2]],
{left:[...left],queue:[...queue],segments:[...segments],time,active}))
add(0,'Lát thời gian là '+q+'. P1 đứng đầu hàng và sẽ được cấp CPU trước.')
while(queue.length&&time<8&&q>=1){
active=queue.shift()
const len=Math.min(q,left[active])
add(1,'Cấp CPU cho P'+active+'. Thời gian chạy là số nhỏ hơn giữa '+q+' và '+left[active]+'.')
segments.push({id:active,start:time,len});time+=len;left[active]-=len
add(2,'P'+active+' chạy từ '+(time-len)+' đến '+time+' và còn '+left[active]+' đơn vị công việc.')
const id=active;active=0
if(left[id]){
queue.push(id)
add(4,'Hết lát. P'+id+' quay về cuối hàng đợi.')
}else add(3,'P'+id+' hoàn tất tại mốc '+time+'.'+(queue.length?' Không xếp lại vào hàng.':' Cả hai đã làm xong.'))
}
const end=segments.reduce((a,s)=>{a[s.id]=s.start+s.len;return a},[])
const wait=(end[1]-5+end[2]-3)/2
add(0,'P1 đợi '+(end[1]-5)+', P2 đợi '+(end[2]-3)+'. Trung bình '+String(wait).replace('.',',')+' ms.')
out.at(-1).state.wait=wait
out.at(-1).stats=['Lượt chạy '+segments.length,'Chờ TB '+String(wait).replace('.',',')]
return out
}
}

// All 20 interleavings that preserve the local read, add, write order.
const schedules=['121212','111222','112122','112212','112221','121122','121221','122112','122121','122211']
schedules.push(...schedules.map(s=>s.split('').map(c=>3-Number(c)).join('')))

lessons[8]={
title:'Tranh chấp dữ liệu',
intro:'Hai luồng cùng tăng một biến đếm. Nếu cùng đọc giá trị cũ trước khi ghi, một lần tăng có thể bị mất.',
steps:['Tách phép tăng thành đọc, cộng và ghi. Mỗi luồng có bản sao riêng.','Đổi thứ tự chạy T1, T2 để quan sát kết quả.','Thử khóa cả ba thao tác để chỉ một luồng được sửa biến mỗi lượt.'],
code:['nếu dùng_khóa: lấy_khóa()','tạm = biến_chung','tạm = tạm + 1','biến_chung = tạm','nếu dùng_khóa: nhả_khóa()'],
detail:'Một lệnh tăng ở mức mã nguồn có thể tương ứng với nhiều thao tác của CPU. Trong mô hình này, từng lần đọc và từng lần ghi đều nguyên vẹn, nhưng cả chuỗi đọc, cộng, ghi có thể bị xen ngang.\nMỗi chữ số của lịch chạy là tên luồng thực hiện một thao tác. Với 121212, hai luồng cùng đọc 0. Chọn lịch 111222 để T1 hoàn tất trước T2. Khi chưa dùng khóa, nhấn một thẻ để đổi vị trí với thẻ của luồng kia.\nKhi dùng khóa, luồng đến sau phải đợi luồng giữ khóa nhả ra. Chỉ bảo vệ bước ghi vẫn có thể để hai luồng đọc cùng một giá trị cũ.',
quiz:['Biến chung bằng 0. T1 và T2 cùng đọc trước khi luồng nào ghi. Kết quả?',['0','2','1'],2,'Cả hai tính 0 + 1 rồi cùng ghi 1. Lần ghi sau thay thế lần ghi trước, không cộng thêm một lần nữa.'],
params:[opts('order','Lịch chạy',...schedules),opts('lock','Bảo vệ','Không khóa','Có khóa')],
sim({order,lock}){
const raw=schedules[order]??schedules[0],sched=lock?raw[0].repeat(3)+String(3-Number(raw[0])).repeat(3):raw
const locals=[null,null,null],count=[0,0,0],out=[]
let value=0,owner=0
const add=(line,msg,pos=-1,id=0)=>{
out.push(osFrame(line,msg,['Biến chung '+value,'T1 '+(locals[1]??'—'),'T2 '+(locals[2]??'—')],
{locals:[...locals],sched,value,owner,pos,id}
))
}
add(0,lock?'Khóa bao quanh cả ba thao tác. Luồng đến trước sẽ làm xong rồi mới nhả khóa.':'Chạm thẻ để đổi lịch hoặc chọn dãy số. Mỗi chữ số cho biết luồng nào thực hiện bước đó.')
for(let j=0;j<6;j++){
const id=Number(sched[j]),next=++count[id]
if(lock&&next===1){owner=id;add(0,'T'+id+' lấy khóa. Luồng kia chưa thể thực hiện thao tác trên biến chung.',j,id)}
if(next===1){locals[id]=value;add(1,'T'+id+' đọc '+value+' từ biến chung và giữ trong bản sao riêng.',j,id)}
if(next===2){locals[id]++;add(2,'T'+id+' tăng bản sao lên '+locals[id]+'. Biến chung vẫn bằng '+value+'.',j,id)}
if(next===3){
value=locals[id];add(3,'T'+id+' ghi '+value+' từ bản sao vào biến chung.',j,id)
if(lock){owner=0;add(4,'T'+id+' nhả khóa sau khi ghi.',j)}
}
}
add(lock?4:3,value===1?'Cùng đọc 0 rồi cùng ghi 1. Một lần tăng bị mất. Thử lại khi có khóa.':'Biến chung bằng 2. Luồng thứ hai đã đọc được kết quả của luồng thứ nhất.',6)
return out
}
}

lessons[9]={
title:'Bế tắc khi giữ khóa',
intro:'P1 và P2 cùng cần hai khóa. Nếu mỗi tiến trình giữ một khóa và chờ khóa kia, cả hai có thể đứng yên mãi.',
steps:['Mỗi khóa chỉ có một chủ. Mũi tên từ khóa chỉ tới chủ đang giữ nó.','Mũi tên từ tiến trình tới khóa cho biết tiến trình đang chờ.','Cho cả hai lấy A trước B để loại bỏ vòng chờ.'],
code:['P1 lấy A','P2 xin khóa đầu tiên','P1 xin B','P2 xin khóa tiếp theo nếu có thể','xong việc thì nhả cả hai khóa'],
detail:'Mỗi tài nguyên ở đây chỉ có một bản và không bị cưỡng chế thu hồi. Khi P1 giữ A, chờ B còn P2 giữ B, chờ A, không tiến trình nào tự đi tiếp để nhả khóa. Đó là bế tắc, hay deadlock.\nĐặt cùng thứ tự lấy khóa giúp phá điều kiện chờ vòng tròn. P2 phải đợi A từ đầu nên chưa thể giữ B khiến P1 bị kẹt.\nTrong chương trình lớn, quy tắc thứ tự cần áp dụng nhất quán cho mọi đường thực thi có dùng các khóa liên quan.',
quiz:['P1 giữ A chờ B, P2 giữ B chờ A. Không có thời hạn chờ. Ai đi tiếp?',['P1 vì lấy khóa trước','Không tiến trình nào','Cả hai cùng đi tiếp'],1,'Mỗi tiến trình đang chờ tài nguyên do chính tiến trình kia giữ. Không bên nào đến được bước nhả khóa.'],
params:[opts('same','Thứ tự khóa','Khác nhau','Cùng A rồi B')],
sim({same}){
const entries=[
[0,0,0,0,0,'Hai khóa A và B đang tự do. P1 cần A rồi B. P2 cần '+(same?'A rồi B.':'B rồi A.')],
[0,1,0,0,0,'P1 lấy được A. Mũi tên từ A đến P1 chỉ quyền sở hữu.']]
if(!same)entries.push(
[1,1,2,0,0,'P2 lấy được B trong khi P1 vẫn giữ A.'],
[2,1,2,2,0,'P1 xin B nhưng P2 đang giữ B nên P1 phải chờ.'],
[3,1,2,2,1,'P2 xin A. Vòng chờ khép kín. Không ai đi tiếp để nhả khóa. Hãy thử cùng thứ tự lấy khóa.'])
else entries.push(
[1,1,0,0,1,'P2 xin A và phải đợi. P2 chưa lấy B nên B vẫn tự do.'],
[2,1,1,0,1,'P1 lấy B. P1 có đủ hai khóa để làm việc.'],
[4,0,0,0,1,'P1 hoàn tất và nhả cả hai khóa. P2 có thể nhận A.'],
[1,2,0,0,0,'P2 lấy A sau khi P1 đã nhả khóa.'],
[3,2,2,0,0,'P2 lấy B. Hai tiến trình không tạo vòng chờ.'],
[4,0,0,0,0,'P2 hoàn tất và nhả cả hai khóa.'])
return entries.map(([line,a,b,w1,w2,msg],k)=>{
const dead=w1&&w2
return osFrame(line,msg,['A '+(a?'→ P'+a:'tự do'),'B '+(b?'→ P'+b:'tự do'),dead?'Bế tắc':w1||w2?'Đang chờ':''],
{a,b,w1,w2,dead})
})
}
}

lessons[10]={
title:'Phân trang bộ nhớ',
intro:'CPU dùng địa chỉ ảo. Bộ quản lý bộ nhớ tra bảng trang để tìm đúng vị trí dữ liệu trong RAM.',
steps:['Mỗi trang dài 1.024 byte, bằng kích thước một khung vật lý.','Chia địa chỉ ảo cho 1.024 để lấy số trang và phần dư là độ lệch.','Thay số trang bằng số khung, giữ nguyên độ lệch.'],
code:['trang = địa_chỉ_ảo div 1024','lệch = địa_chỉ_ảo mod 1024','khung = bảng_trang[trang]','địa_chỉ_vật_lý = khung × 1024 + lệch'],
detail:'Một tiến trình nhìn thấy không gian địa chỉ của riêng nó. Những trang liên tiếp trong không gian ảo có thể nằm ở các khung không liền nhau trong RAM. Ở đây chỉ minh họa một ánh xạ hợp lệ tại một thời điểm.\nTrong mã giả, div là chia lấy phần nguyên, mod là lấy phần dư. Với trang 1.024 byte, phần dư nằm trong khoảng 0 đến 1.023 nên có thể biểu diễn bằng 10 bit thấp.\nChọn khung khác cho cùng trang. Địa chỉ vật lý thay đổi theo từng bội của 1.024, còn độ lệch không đổi.',
quiz:['Địa chỉ ảo 2051 nằm ở trang 2, ánh xạ vào khung 5. Địa chỉ vật lý?',['5123','2051','5120'],0,'2051 = 2 × 1024 + 3. Đổi số trang thành số khung và giữ độ lệch 3, ta có 5 × 1024 + 3 = 5123.'],
params:[num('addr','Địa chỉ ảo',0,4095,2051),num('dest','Khung',0,7,5)],
sim({addr,dest}){
const page=Math.floor(addr/1024),offset=addr%1024,pa=dest*1024+offset
return ['Kéo trang màu xanh sang khung RAM hoặc nhấn vào khung. Mỗi trang và khung đều dài 1.024 byte.',
'Chia '+addr+' cho 1024 được phần nguyên '+page+'. Địa chỉ ảo thuộc trang '+page+'.',
'Phần dư là '+offset+'. Đây là số byte tính từ đầu trang.',
'Tra bảng trang. Trang '+page+' đang được ánh xạ vào khung '+dest+' trong RAM.',
'Địa chỉ vật lý bằng '+dest+' × 1024 + '+offset+' = '+pa+'. Độ lệch giữ nguyên.'
].map((msg,k)=>osFrame(Math.max(0,k-1),msg,['Trang '+page,'Lệch '+offset,k===4?'Vật lý '+pa:'Khung '+dest],{page,offset,pa}
))
}
}

// Additional quantitative notes and practice problems for each introductory lab.
const extensions=[
['Đo mức sử dụng CPU','Mức sử dụng CPU bằng tổng thời gian CPU bận chia tổng thời gian quan sát. Khi một tiến trình chờ thiết bị, hệ điều hành có thể dùng khoảng đó cho công việc khác.','Giả sử P1 cần 2 ms CPU, 6 ms đọc đĩa rồi 2 ms CPU. Nếu chỉ có P1 thì CPU bận 4/10 = 40%. Nếu P2 làm 4 ms trong lúc P1 chờ, CPU bận 8/10 = 80%.','Nếu P2 cần 8 ms liên tục và không bị ngắt, P1 được chạy lại ở thời điểm nào?','P2 chạy từ mốc 2 đến 10 ms. P1 sẵn sàng ở mốc 8 nhưng phải chờ thêm 2 ms. P1 kết thúc ở mốc 12. CPU bận đủ 12 ms nếu bỏ qua chi phí chuyển ngữ cảnh.'],
['Phản hồi và thời gian chờ','Thời gian phản hồi bằng mốc chạy đầu tiên trừ mốc đến. Thời gian hoàn thành tính từ lúc đến bằng mốc kết thúc trừ mốc đến. Nếu không có chờ thiết bị, lấy thời gian này trừ thời lượng CPU sẽ được thời gian chờ.','Ở lát 2, P1 hoàn tất tại 8 và P2 tại 7. Thời gian chờ tương ứng là 8 − 5 = 3 và 7 − 3 = 4. Trung bình là 3,5. Phản hồi trung bình là (0 + 2) / 2 = 1.','Nếu mỗi lần chuyển từ tiến trình này sang tiến trình khác tốn 0,1 đơn vị, tổng thời gian chạy với lát 2 là bao nhiêu?','Dãy P1, P2, P1, P2, P1 có 4 lần chuyển. Tổng thời gian là 8,4. CPU dành 8 / 8,4 ≈ 95,2% thời gian cho hai tiến trình.'],
['Đếm lịch xen kẽ','Giả sử mọi thao tác đọc và ghi có thứ tự tuần tự nhất quán, mỗi luồng thực hiện đúng ba bước. Chọn ba vị trí cho T1 trong sáu vị trí cho 6! / (3! × 3!) = 20 lịch, đúng bằng số lựa chọn trong mô phỏng.','Chỉ 111222 và 222111 đưa biến chung lên 2. Ở 18 lịch còn lại, lần đọc thứ hai xảy ra trước lần ghi đầu tiên. Nếu mọi lịch có cùng xác suất, tỷ lệ mất cập nhật là 18 / 20 = 90%. Đây không phải xác suất trên máy thật.','Nếu thay chuỗi ba thao tác bằng một phép tăng nguyên tử ở mỗi luồng, còn bao nhiêu thứ tự hợp lệ?','Hai thứ tự T1 rồi T2 hoặc T2 rồi T1 đều cho 2. Trong C hoặc C++, cần dùng thao tác nguyên tử hoặc cơ chế đồng bộ phù hợp, vì tranh chấp trên biến thường có thể dẫn đến hành vi không xác định.'],
['Điều kiện Coffman','Bế tắc cần đồng thời bốn điều kiện gồm loại trừ tương hỗ, giữ và chờ, không thu hồi cưỡng bức và chờ vòng tròn. Khi mỗi loại tài nguyên chỉ có một bản, chu trình trong đồ thị cấp phát là dấu hiệu đủ để kết luận bế tắc trong mô hình này.','Từ hai cạnh cấp phát A → P1 và B → P2 cùng hai cạnh yêu cầu P1 → B và P2 → A, ta có chu trình dài bốn cạnh. Nếu rút gọn thành đồ thị chờ giữa các tiến trình, chỉ còn P1 → P2 → P1.','Có ba khóa A, B, C. Nếu mọi tiến trình đều xin theo thứ tự tăng A, B, C thì chu trình còn có thể tồn tại không?','Không. Mỗi lần một tiến trình vừa giữ vừa chờ, khóa đang chờ có thứ tự cao hơn mọi khóa đang giữ. Một chuỗi tăng nghiêm ngặt không thể quay lại giá trị ban đầu.'],
['Chi phí dịch địa chỉ','TLB là bộ nhớ đệm lưu các ánh xạ trang vừa sử dụng. Giả sử tra TLB mất 1 ns, mỗi lần đọc RAM mất 80 ns, bảng trang một cấp, không có lỗi trang và các bước được thực hiện nối tiếp.','Khi trúng TLB, thời gian là 1 + 80 = 81 ns. Khi trượt, phải đọc thêm bảng trang nên thời gian là 161 ns. Với tỷ lệ trúng 95%, trung bình là 0,95 × 81 + 0,05 × 161 = 85 ns.','Cần tỷ lệ trúng tối thiểu bao nhiêu để thời gian trung bình không vượt 83 ns?','Gọi h là tỷ lệ trúng. Từ 81h + 161(1 − h) ≤ 83, suy ra h ≥ 0,975, tức 97,5%. Trượt TLB có thể chỉ cần tra bảng trang khi dữ liệu vẫn ở RAM.']
]
extensions.forEach(([heading,theory,example,question,answer],i)=>{
lessons[i+6].detail+='\n'+heading+'\n'+theory+'\n'+example+'\nBài tập. '+question+'\nLời giải. '+answer
})

lessons[38]={
title:'SRTF · Thời gian còn lại ngắn nhất',
intro:'Một việc ngắn vừa đến khi CPU đang xử lý việc dài. Có nên ngắt việc đang chạy để giảm thời gian chờ trung bình?',
steps:['Mặc định P1, P2, P3 đến lúc 0, 1, 2 và cần 6, 3, 1 ms.','FCFS chọn theo thứ tự đến. SJF chọn việc ngắn nhất khi CPU rảnh.','SRTF xét lại sau mỗi mốc và có thể ngắt việc đang chạy.'],
code:['thêm tiến trình vừa đến','chọn tiến trình đủ điều kiện','chạy một đơn vị thời gian','nếu xong: ghi thời điểm kết thúc','tính thời gian chờ trung bình'],
detail:'FCFS phục vụ theo thứ tự đến. SJF trong bài này không ngắt tiến trình đang chạy. SRTF là biến thể có quyền ngắt, chọn tiến trình có thời gian CPU còn lại ít nhất. Nếu bằng nhau, chọn tiến trình đến trước. Các công việc chỉ dùng CPU, chi phí chuyển bằng 0 và độ dài công việc được biết trước.\nVới thời điểm đến A, thời lượng CPU B, thời điểm kết thúc C, ta có thời gian chờ W = C − A − B. Thời gian từ khi đến đến khi hoàn tất là C − A. Thời gian phản hồi dừng ở lần đầu được cấp CPU.\nVí dụ. SRTF cho P1 chạy từ 0 đến 1, P2 từ 1 đến 2, P3 từ 2 đến 3, P2 từ 3 đến 5 rồi P1 từ 5 đến 10. W lần lượt bằng 4, 1, 0. Trung bình là 5 / 3 ≈ 1,67.\nBài tập. Tính trung bình chờ cho FCFS và SJF rồi so sánh số lần đổi tiến trình.\nLời giải. FCFS hoàn tất P1, P2, P3 ở 6, 9, 10 nên chờ trung bình 4. SJF hoàn tất lần lượt ở 6, 10, 7 nên trung bình 10 / 3 ≈ 3,33. Cả hai chỉ đổi tiến trình hai lần. SRTF đổi bốn lần và có thể làm việc dài đợi lâu nếu việc ngắn liên tục đến.',
quiz:['Ở mốc 2, SRTF sẽ chọn tiến trình nào với dữ liệu mặc định?',['P1','P2','P3'],2,'P1 còn 5, P2 còn 2, còn P3 chỉ cần 1. SRTF chọn P3 ngay khi tiến trình này đến.'],
params:[opts('policy','Chính sách','SRTF','SJF','FCFS'),num('burst','P1 cần',3,8,6)],
sim({policy,burst}){
const total=[burst,3,1],left=[...total],finish=[null,null,null],timeline=[],out=[]
let active=-1
const add=(line,msg)=>out.push({line,msg,stats:['t = '+timeline.length,'CPU '+(active<0?'rảnh':'P'+(active+1)),'Xong '+finish.filter(Boolean).length+'/3'],state:{total,left:[...left],timeline:[...timeline],finish:[...finish],active}})
add(0,'P1 đã sẵn sàng. P2 và P3 lần lượt đến ở mốc 1 và 2. Chi phí chuyển tiến trình bằng 0.')
for(let t=0;t<burst+4;t++){
const queue=[0,1,2].filter(j=>j<=t&&left[j])
if(policy!==2)queue.sort((a,b)=>left[a]-left[b]||a-b)
const prev=active
if(active<0||!left[active]||policy===0)active=queue[0]
timeline.push(active)
left[active]--
if(!left[active])finish[active]=t+1
const before=prev>=0&&active!==prev&&left[prev]?'Tạm ngắt P'+(prev+1)+'. ':''
add(left[active]?2:3,before+'P'+(active+1)+' chạy từ '+t+' đến '+(t+1)+(left[active]?', còn '+left[active]+' đơn vị.':', hoàn tất.'))
}
active=-1
const waits=finish.map((c,i)=>c-i-total[i])
add(4,'Thời gian chờ P1, P2, P3 lần lượt là '+waits.join(', ')+'. Trung bình '+(waits.reduce((a,b)=>a+b)/3).toLocaleString('vi-VN',{maximumFractionDigits:2})+'.')
out.at(-1).state.waits=waits
out.at(-1).stats=['t = '+timeline.length,'Chờ TB '+String(+(waits.reduce((a,b)=>a+b)/3).toFixed(2)).replace('.',',')]
return out
}
}

lessons[39]={
title:'Thuật toán thay trang',
intro:'Khi RAM đầy mà trang cần đọc chưa có mặt, hệ điều hành phải chọn một trang để thay. Thêm khung có luôn giảm lỗi trang?',
steps:['Duyệt dãy tham chiếu từ trái sang phải. Mỗi lần thiếu trang tính một lỗi.','FIFO thay trang vào sớm nhất. LRU thay trang lâu chưa dùng nhất.','OPT thay trang được dùng lại muộn nhất trong tương lai.'],
code:['với mỗi trang cần đọc','    nếu đã có: cập_nhật_lần_dùng()','    nếu thiếu: tăng_số_lỗi()','    chọn ô trống hoặc trang cần thay','    nạp trang mới'],
detail:'Mô hình sử dụng một tiến trình, khung ban đầu trống và mọi trang đều sạch. Thiếu trang gây một lỗi trang, kể cả khi còn khung trống. Trong hệ thống thực, nếu trang bị sửa thì có thể cần ghi nó ra thiết bị lưu trữ trước khi tái sử dụng khung.\nFIFO nhớ thời điểm trang được nạp. LRU cập nhật thời điểm tham chiếu gần nhất cả khi trúng. OPT nhìn trước toàn bộ chuỗi, ưu tiên loại trang không được dùng lại. Đây là mốc so sánh lý thuyết, vì hệ điều hành thường không biết các truy cập tương lai.\nVí dụ. Với dãy 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5, FIFO có 9 lỗi khi dùng 3 khung và 10 lỗi khi dùng 4 khung. Hiện tượng thêm bộ nhớ làm tăng số lỗi gọi là nghịch lý Belady.\nBài tập. Giữ 3 khung và chuyển từ FIFO sang LRU, rồi OPT. Số lỗi có luôn giảm ở mỗi bước không?\nLời giải. LRU gây 10 lỗi, OPT gây 7 lỗi. LRU có thể thua FIFO trên một dãy cụ thể. Tuy vậy, với LRU chính xác, tập trang lưu trong m khung luôn là tập con của tập trang lưu trong m + 1 khung khi cùng xét một tiền tố của dãy truy cập. Do đó thêm khung không làm tăng số lỗi của LRU.',
quiz:['Ở FIFO, khi truy cập trúng một trang thì thứ tự nạp thay đổi thế nào?',['Trang được đưa xuống cuối','Thứ tự giữ nguyên','Trang bị loại ngay'],1,'FIFO chỉ xét thời điểm nạp. LRU mới cập nhật thứ tự gần đây sau một lần trúng.'],
params:[opts('algo','Thuật toán','FIFO','LRU','OPT'),num('size','Số khung',2,5,3)],
sim({algo,size}){
const refs=[1,2,3,4,1,2,5,1,2,3,4,5],out=[],ram=Array(size).fill(null),age=Array(size).fill(-1),used=[...age]
let misses=0
const add=(line,msg,index=-1,slot=-1,hit=false)=>out.push({line,msg,stats:['Lỗi '+misses,'Trúng '+(index+1-misses),'Khung '+size],state:{misses,refs,ram:[...ram],index,slot,hit}})
add(0,'RAM trống. So sánh FIFO với 3 và 4 khung để xem tác động của dung lượng RAM.')
refs.forEach((page,i)=>{
let slot=ram.indexOf(page)
const hit=slot>=0
let evicted=null,reason=''
if(!hit){
misses++;slot=ram.indexOf(null)
if(slot===-1){
if(algo===2){
const next=ram.map(v=>{const n=refs.indexOf(v,i+1);return n===-1?Infinity:n})
slot=next.indexOf(Math.max(...next))
reason=next[slot]===Infinity?'không dùng lại':'tới lượt '+(next[slot]+1)+' mới dùng lại'
}else{
const score=algo?used:age;slot=score.indexOf(Math.min(...score))
reason=(algo?'lần dùng gần nhất':'thời điểm nạp')+' ở lượt '+(score[slot]+1)+', sớm nhất'
}
evicted=ram[slot]
}
ram[slot]=page;age[slot]=i
}
used[slot]=i
add(hit?1:4,'Trang '+page+(hit?' đã có ở khung '+slot+'.':evicted===null?' được nạp vào khung trống '+slot+'.':' thay trang '+evicted+' ở khung '+slot+' theo '+['FIFO','LRU','OPT'][algo]+' ('+reason+').')+(i===11?' Tổng '+misses+' lỗi trên 12 lượt.':''),i,slot,hit)
})
return out
}
}
// Numeric examples, exercises and search terms for the original seven scenes.
for(const [id,alias,trial,formula,...worked] of [
 [6,'PCB process state ready running blocked I/O',['solo',1,'Tắt P2. CPU làm gì trong lúc P1 đợi đĩa?'],'U = thời gian CPU bận / thời gian quan sát',
 'P1 chạy 2 ms, đợi đĩa 3 ms và chạy thêm 1 ms. Tổng thời gian là 6 ms.',
 'Nếu chỉ có P1 thì CPU bận 2 + 1 = 3 ms. Mức sử dụng là 3/6 = 50%.',
 'Cho P2 chạy vừa đủ 3 ms chờ đĩa. Bỏ qua chi phí đổi việc, CPU bận 6/6 = 100%.'],
 [7,'Round Robin RR quantum Gantt',['q',1,'Giảm lát xuống 1. Đếm lượt chạy và kiểm tra thời gian chờ.'],'Lượt chạy = min(q, thời gian còn lại). Chờ = hoàn tất − đến − thời gian CPU',
 'P1 và P2 cùng đến lúc 0, cần 5 và 3 ms. Với q = 2, sau hai lượt đã qua 4 ms, còn 3 và 1 ms.',
 'P1 chạy 4–6, P2 chạy 6–7, P1 chạy 7–8. P2 xong ở 7, P1 xong ở 8.',
 'P1 chờ 8 − 5 = 3 ms, P2 chờ 7 − 3 = 4 ms. Chờ trung bình là (3 + 4)/2 = 3,5 ms.'],
 [8,'race condition mutex critical section lost update',['lock',1,'Bật khóa và so kết quả với lịch không khóa.'],'Số lịch giữ thứ tự từng luồng = C(6,3) = 6!/(3! × 3!)',
 'Hai luồng cùng tăng biến x ban đầu bằng 0. Mỗi luồng có 3 thao tác nên có 20 cách xen 6 thao tác.',
 'Theo lịch 121212, hai bản sao đều đọc 0. Sau khi cộng, cả hai bản sao đều bằng 1.',
 'Hai lần ghi đều ghi 1. Bảo vệ cả chuỗi bằng khóa cho luồng sau đọc 1 và ghi 2.'],
 [9,'deadlock Coffman lock ordering circular wait',['same',1,'Cùng xin A trước B. Cạnh nào trong vòng chờ biến mất?'],'Pᵢ → Pⱼ nếu Pᵢ đợi khóa của Pⱼ. Mỗi khóa một bản, vòng chờ khép kín gây bế tắc.',
 'P1 giữ A, P2 giữ B. Hai khóa đang bận và còn 0 khóa tự do.',
 'P1 xin B tạo cạnh 1 → 2. P2 xin A tạo cạnh 2 → 1. Hai cạnh tạo thành chu trình.',
 'Nếu cả hai lấy A trước, P2 chờ A mà chưa giữ B. P1 lấy B và hoàn tất. Sau đó P2 dùng được cả hai khóa.'],
 [10,'paging virtual address physical address page table MMU',['dest',2,'Chuyển sang khung số 2. Độ lệch có thay đổi không?'],'Trang = ⌊VA/S⌋, lệch = VA mod S, địa chỉ vật lý = khung × S + lệch',
 'Trang S = 1 024 byte. Chia địa chỉ ảo 2 051 cho 1 024 được thương nguyên 2.',
 'Lấy số dư 2 051 − 2 × 1 024 = 3. Tra bảng, trang 2 nằm trong khung 5.',
 'Địa chỉ vật lý là 5 × 1 024 + 3 = 5 123. Đổi khung chỉ làm thay phần cơ sở.'],
 [38,'SRTF shortest remaining time first SJF FCFS preemptive',['policy',1,'Đổi sang SJF. P3 còn có thể chạy ngay khi tới không?'],'Còn lại = CPU cần − CPU đã dùng. Chờᵢ = Cᵢ − Aᵢ − Bᵢ',
 'Ba tiến trình đến tại 0, 1, 2 và cần 6, 3, 1 ms. SRTF cho P1 chạy 0–1, P2 chạy 1–2.',
 'P3 chạy 2–3. P2 chạy nốt 3–5 rồi P1 chạy 5–10. Thời điểm xong theo thứ tự P1, P2, P3 là 10, 5, 3.',
 'Thời gian chờ lần lượt là 10 − 0 − 6 = 4, 5 − 1 − 3 = 1, 3 − 2 − 1 = 0 ms. Trung bình 5/3 ≈ 1,67 ms.'],
 [39,'page replacement FIFO LRU OPT optimal',['size',4,'Giữ FIFO và tăng lên 4 khung. Số lỗi trang giảm hay tăng?'],'Số lỗi = số lần truy cập − số lần trúng, tỉ lệ lỗi = số lỗi / số lần truy cập',
 'Dùng FIFO với 3 khung rỗng. Dãy 1, 2, 3, 4, 1, 2 tạo 6 lỗi. RAM giữ 4, 1, 2.',
 'Đọc 5 thay 4, rồi trúng 1 và 2. Đọc tiếp 3 thay 1, 4 thay 2, cuối cùng trúng 5.',
 'Tổng 12 lần đọc, trúng 3 lần. Tỉ lệ lỗi = (12 − 3)/12 = 75%.']
]){
 const l=lessons[id]
 Object.assign(l,{alias,trial,formula})
 l.detail+='\n'+worked.map((step,i)=>'Bước '+(i+1)+'. '+step).join('\n')
}
})();
