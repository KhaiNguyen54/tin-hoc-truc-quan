/* Chapters 1 & 2. Hardware and OS diagrams share a physical teaching board. */
(() => {
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const ink='#183442',paper='#fffbec',gold='#ffda77',mint='#90f6d0',red='#ff956b',ice='#b8dfff'
const moving=()=>typeof matchMedia==='undefined'||!matchMedia('(prefers-reduced-motion: reduce)').matches
const slide=(svg,start)=>!start||!moving()?svg:'<g><animateTransform attributeName="transform" type="translate" from="'+start+'" to="0 0" dur=".34s" calcMode="spline" keyTimes="0;1" keySplines=".2 .7 .3 1"/>'+svg+'</g>'
const grad=name=>'url(#sy'+name+')'
const r=(x,y,w,h,color,rx=6,line='none',sw=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+color+'" stroke="'+line+'" stroke-width="'+sw+'"/>'
const dot=(x,y,r,c,stroke='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'"/>'
const t=(x,y,s,size=16,c=paper,weight=650,align='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+align+'" font-size="'+size+'" font-weight="'+weight+'" font-family="system-ui, sans-serif">'+s+'</text>'
const path=(d,c,w=2,attrs='',content='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+attrs+'>'+content+'</path>'
const defs='<defs>'+Object.entries({
board:['#3e7179','#235560','#1b4752','#123944'],steel:['#eaf6f6','#a4bdc8','#698697','#354e63'],chip:['#446477','#1b3545','#192934'],lcd:['#092b33','#173d44','#16434a'],teal:['#8ee8d1','#46c6b8','#24a495'],blue:['#b0e3fc','#7abcde','#549dc8'],amber:['#fff4bd','#ffcf5c','#e9a035'],coral:['#ffdbaf','#ffa373','#ee6e53']
}).map(([name,colors])=>'<linearGradient id="sy'+name+'" x2="0" y2="1">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>').join('')+
'<radialGradient id="syhalo"><stop stop-color="#ffbf3a" stop-opacity=".85"/><stop offset="1" stop-color="#ffb31e" stop-opacity="0"/></radialGradient></defs>'
const lamp=(x,y,on)=>dot(x,y+1,9,'#17303d','#668584')+(on?dot(x,y,20,grad('halo')):'')+dot(x,y,6,on?'#ffe765':'#668788',on?'#ffef99':'#142f3a')+dot(x-1,y-2,2,on?'#fffcc9':'#8ca5a7')
const screw=(x,y)=>dot(x,y+2,8,'#0e2e37')+dot(x,y,7,grad('steel'),'#17333c')+path('M'+(x-3)+' '+(y+3)+'l6 -6','#456079',2)
const board=content=>defs+
r(12,21,501,281,'#472b2028',20)+r(8,17,503,282,'#143340',17)+r(8,11,503,281,'#487a7b',17,'#153641',2)+
r(8,9,503,278,grad('board'),17,'#2c4653',2)+r(13,14,493,268,'none',13,'#79aaa1',1.5)+
'<g opacity=".34">'+many(4,i=>{
 const d=7*i;return path('M'+(48+d)+' 21v'+(45-d)+'l50 50v'+(88+d)+'l-30 30v'+(42-d),'#7ac39b',2)+dot(48+d,21,2.5,'#ebd79b')+path('M'+(310+d)+' 21v'+(40-d)+'l130 130v'+(85+d),'#6fc8ac',2)+dot(440+d,276,2.5,'#ebd79b')
})+'</g>'+screw(28,29)+screw(491,29)+screw(28,267)+screw(491,267)+content
const tray=(x,y,w,h)=>r(x,y+2,w,h,'#88b0ab',8)+r(x,y,w,h,grad('lcd'),8,'#0d2b33',2)
const shell=(x,y,w,h,on=false,face='chip')=>r(x+2,y+7,w,h,'#10273066',9)+r(x,y+4,w,h,'#122935',9,'#0f2430')+r(x,y,w,h,grad(face),8,on?gold:'#7c9b9f',on?3:1.2)
const chip=(x,y,w,h,name,value,on=false,color=mint,fs=26)=>{
const pads=Math.floor((w-15)/13)
return many(pads,i=>r(x+9+i*13,y-7,7,h+19,grad('amber'),2,ink))+
shell(x,y,w,h,on)+dot(x+9,y+9,2,'#9fb9c0')+t(x+w/2,y+23,name,16,on?gold:paper,600)+t(x+w/2,y+h-12,value,fs,color,720)
}
const wire=(d,on=false,rev=false,bad=false)=>{
const col=bad?red:on?gold:'#88bfb7'
return path(d,'#0e2836',8)+path(d,col,4)+
(on&&moving()?path(d,'#fffcda',3,'stroke-dasharray="6 16"','<animate attributeName="stroke-dashoffset" from="0" to="'+(rev?'22':'-22')+'" dur="0.6s" repeatCount="indefinite"/>'):'')
}
const arrow=(x,y,a,on=false)=>'<path transform="translate('+x+' '+y+') rotate('+a+')" d="M0 0L-14 -9L-14 9Z" fill="'+(on?gold:'#93d1c2')+'" stroke="#15373c" stroke-width="1.3"/>'
const set=(name,v,c,attrs='')=>'<g '+attrs+' data-set="'+name+'" data-value="'+v+'" style="cursor:'+(attrs.includes('data-drag')?'grab':'pointer')+'">'+c+'</g>'
const hex=n=>'0x'+n.toString(16).toUpperCase()
const num=(name,label,min,max,value,step=1)=>({name,label,min,max,value,step})
const opts=(name,label,...options)=>({name,label,value:0,options})
const frame=(line,msg,stats,scene,state={})=>({line,msg,stats:stats.filter(Boolean),svg:board(scene),state})

lessons[1]={
title:'Bit và hệ nhị phân',
intro:'Tám công tắc chỉ có hai trạng thái bật và tắt. Làm sao chúng biểu diễn được 256 giá trị khác nhau?',
steps:['Mỗi bit là một chữ số, nhận giá trị 0 hoặc 1.','Từ phải sang trái, trọng số tăng gấp đôi sau mỗi vị trí.','Cộng trọng số của các bit bằng 1 để đọc số nguyên không dấu.'],
code:['tổng = 0','với i từ 7 đến 0','    tổng = tổng + bit[i] × 2ⁱ','trả về tổng'],
detail:'Tám bit tạo thành một byte. Có hai lựa chọn độc lập ở mỗi vị trí nên số mẫu bit bằng 2⁸ = 256. Với cách đọc không dấu, mẫu đầu tiên là 00000000, tương ứng 0. Mẫu cuối là 11111111, tương ứng 255.\nVí dụ, trong một ảnh xám 8 bit, một điểm ảnh có thể mang giá trị từ 0 (đen) đến 255 (trắng).\nThử tắt mọi công tắc rồi bật riêng công tắc 128. So sánh kết quả với khi bật cả bảy công tắc còn lại. Vì sao bảy bit đó chỉ tạo được tối đa 127?',
quiz:['Chỉ bật các công tắc 8, 4 và 1. Giá trị thập phân là bao nhiêu?',['11','13','14'],1,'Ba bit bằng 1 đóng góp 8 + 4 + 1 = 13. Các bit bằng 0 không đóng góp vào tổng.'],
params:[num('v','Số không dấu',0,255,13)],
sim({v}){
const bits=v.toString(2).padStart(8,'0')
let sum=0
return Array.from({length:11},(_,index)=>{
const k=Math.max(0,index-1)
const i=8-k,w=2**i,b=(v&w)?1:0,before=sum
if(k>0&&k<9)sum+=b*w
const msg=index===1?'Bắt đầu ở bit 7 với trọng số 2⁷ = 128. Mỗi bước tiếp theo dịch sang phải một vị trí.':!k?'Chạm vào từng công tắc để đổi bit. Chạy mô phỏng để cộng từ trái sang phải.':k===9?'Kết quả là '+sum+'. Đổi một bit rồi chạy lại để xem trọng số đó làm tổng thay đổi ra sao.':'Bit '+i+' bằng '+b+'. Tổng mới là '+before+' + '+b+' × '+w+' = '+sum+'.'
return frame(index===1?1:!k?0:k===9?3:2,msg,['Nhị phân '+bits,'Tổng '+sum],
tray(52,25,416,49)+t(74,57,k===9?'KẾT QUẢ':'BỘ CỘNG',16,ice,680,'start')+t(445,59,k>0&&k<9?before+' + '+(b*w)+' = '+sum:sum,26,mint,700,'end')+
many(8,j=>{
const x=57+j*58,weight=128>>j,on=!!(v&weight),now=k===j+1||index===1&&j===0
return set('v',v^weight,
(now?r(x-26,82,52,179,'#f9be332c',9,gold,2):'')+
t(x,107,weight,18,now?gold:paper)+lamp(x,129,on)+
r(x-20,149,40,78,'#779397',8)+r(x-20,146,40,78,'#10222e',8,'#091d26',2)+
r(x-16,on?151:177,32,43,'#070f1d',6)+
r(x-16,on?150:173,32,43,grad(on?'amber':'steel'),5,on?'#fee49c':'#c8d4d9')+
many(3,n=>path('M'+(x-9)+' '+((on?161:186)+n*6)+'h18',on?'#a76528':'#445e74',1.6))+
t(x,249,on?1:0,22,on?gold:'#b5cdcf')+r(x-25,84,50,176,'transparent'))
}),{sum,bit:index===1?7:(k>0&&k<9?8-k:-1)})
})
}
}

lessons[2]={
title:'Chu trình thực thi lệnh',
intro:'Để cộng hai số, CPU phải tìm đúng lệnh trong bộ nhớ, hiểu lệnh rồi mới thực hiện phép tính.',
steps:['PC lưu địa chỉ lệnh. CPU lấy lệnh từ bộ nhớ tại địa chỉ này.','Bộ giải mã xác định phép toán, hai nguồn và thanh ghi đích.','ALU tính kết quả. CPU ghi kết quả và đi đến lệnh kế.'],
code:['lệnh = bộ_nhớ[PC]','phép, đích, nguồn = giải_mã(lệnh)','kết_quả = ALU(phép, nguồn)','ghi(đích, kết_quả)','PC = PC + 4'],
detail:'PC là bộ đếm chương trình. Địa chỉ ghi với tiền tố 0x sử dụng hệ thập lục phân, mỗi chữ số nhận giá trị từ 0 đến 9 hoặc A đến F.\nỞ tập lệnh RISC-V RV32I, các lệnh dài 4 byte. Bộ nhớ đánh địa chỉ theo byte nên PC tăng 4 nếu chương trình đi tiếp tuần tự. Với lệnh rẽ nhánh, địa chỉ kế tiếp có thể khác.\nSơ đồ mô tả thứ tự logic. Một CPU thực có thể xử lý các phần của nhiều lệnh cùng lúc. Hãy đổi ADD thành SUB và xem bộ phận nào cho kết quả khác.',
quiz:['PC = 0x100. Sau một lệnh RV32I tuần tự, PC bằng bao nhiêu?',['0x101','0x108','0x104'],2,'Lệnh chiếm các byte 0x100 đến 0x103, nên lệnh kế bắt đầu tại 0x104.'],
params:[opts('op','Lệnh','ADD','SUB'),opts('start','PC','0x100','0x108','0x200')],
sim({op,start}){
const pc=[256,264,512][start],name=op?'SUB':'ADD',sign=op?'−':'+',res=op?2:8
return [
'PC chỉ tới '+hex(pc)+'. Hai thanh ghi nguồn x1 và x2 đang giữ 5 và 3.',
'CPU đọc bốn byte tại '+hex(pc)+' để lấy lệnh '+name+' x3, x1, x2.',
'Giải mã '+name+' thành phép '+(op?'trừ':'cộng')+'. Đọc x1, x2 và xác định đích ghi là x3.',
'Khối số học và logic (ALU) thực hiện 5 '+sign+' 3 = '+res+'.',
'Ghi '+res+' vào x3. Các thanh ghi nguồn giữ nguyên giá trị.',
'PC tăng 4 byte tới '+hex(pc+4)+'. CPU có thể lấy lệnh tiếp theo.'
].map((msg,k)=>frame(Math.max(0,k-1),msg,['PC '+hex(pc+(k===5?4:0)),'x3 = '+(k>=4?res:0)],
wire('M155 79H197',k===1)+wire('M321 79H364',k===2)+wire('M427 118V151H265V185',k===3)+wire('M204 218H156',k===4)+wire('M364 218H325',k===3)+
chip(41,46,114,67,'PC',hex(pc+(k===5?4:0)),k===0||k===5,ice,22)+
chip(197,46,124,67,'Bộ nhớ',name,k===1,gold)+
chip(364,46,114,67,'Giải mã',k>=2?sign:'?',k===2,gold)+
chip(41,185,114,67,'Đích x3',k>=4?res:0,k===4)+
chip(197,185,124,67,'ALU',k>=3?'5 '+sign+' 3 = '+res:'—',k===3,mint,20)+
chip(364,185,114,67,'x1    x2','5     3',k===3,ice,23)+
arrow(195,79,0,k===1)+arrow(362,79,0,k===2)+arrow(265,177,90,k===3)+arrow(157,218,180,k===4)+arrow(323,218,180,k===3)
))
}
}

lessons[3]={
title:'Thanh ghi và phép cộng',
intro:'Thanh ghi là chỗ giữ dữ liệu ngay trong CPU. Chỉ một lệnh ADD có thể đọc hai thanh ghi rồi ghi kết quả vào một thanh ghi khác.',
steps:['Trong ADD x3, x1, x2, tên đứng đầu là đích ghi.','CPU đọc đồng thời hai nguồn x1 và x2 vào ALU.','ALU cộng hai giá trị. Đường ghi đưa kết quả về x3.'],
code:['# ADD x3, x1, x2','A = x1','B = x2','S = A + B','x3 = S'],
detail:'Mỗi thanh ghi số nguyên trong RV32I rộng 32 bit. Các thanh ghi có tên x0 đến x31. Riêng x0 luôn đọc ra số 0 và bỏ qua mọi lần ghi.\nLệnh ADD chỉ dùng các giá trị có trong thanh ghi. Muốn cộng một số đang nằm ở bộ nhớ chính, trước hết cần nạp số đó vào thanh ghi.\nThử đổi hai số nguồn cho nhau. Tổng vẫn giữ nguyên do tính giao hoán. Sau đó nhập hai số đối nhau và theo dõi đường ghi. Kết quả bằng 0 vẫn được ghi vào x3.',
quiz:['Nếu x1 = 5, x2 = 3, x3 = 0, lệnh ADD x3, x1, x2 thay đổi gì?',['x3 nhận 8','x1 nhận 8','x2 nhận 5'],0,'Toán hạng đầu của ADD là đích ghi. CPU tính 5 + 3 = 8 rồi ghi vào x3.'],
params:[num('a','x1',-99,99,5),num('b','x2',-99,99,3)],
sim({a,b}){
const s=a+b
return ['Thay x1 hoặc x2 để thử phép cộng khác. Theo dõi hai đường đọc và một đường ghi.',
'Đường đọc thứ nhất mang giá trị '+a+' từ x1 đến đầu vào A.',
'Đường đọc thứ hai mang '+b+' từ x2 đến đầu vào B. Hai lần đọc có thể diễn ra đồng thời.',
'ALU tính '+a+' + ('+b+') = '+s+'. Chưa ghi vào thanh ghi đích.',
'Ghi kết quả '+s+' vào x3. Giá trị x1 và x2 không bị xóa sau khi đọc.'
].map((msg,k)=>frame(k,msg,['x1 = '+a,'x2 = '+b,'x3 = '+(k===4?s:0)],
wire('M141 82H172V118H208',k===1||k===3)+wire('M141 212H172V181H208',k===2||k===3)+wire('M331 150H377',k===4)+
chip(39,43,103,78,'x1',a,k===1,ice,30)+chip(39,174,103,78,'x2',b,k===2,ice,30)+
chip(377,109,103,78,'x3',k===4?s:0,k===4,mint,30)+
t(268,50,'ADD',22,gold)+
'<path d="M205 92L330 120V191L205 218V169L229 155L205 141Z" fill="#102834"/>'+
'<path d="M205 84L330 112V183L205 210V161L229 147L205 133Z" fill="url(#syamber)" stroke="'+(k===3?'#fffcde':'#ac753f')+'" stroke-width="3"/>'+
t(273,138,'ALU',19,ink)+t(273,171,k>=3?s:'+',30,ink)+
t(267,251,k>=3?'S = '+s:'S = A + B',20,mint)+
arrow(202,118,0,k===1||k===3)+arrow(202,181,0,k===2||k===3)+arrow(375,150,0,k===4)
))
}
}

lessons[4]={
title:'Đọc và ghi bộ nhớ',
intro:'Lệnh SW chép một từ 32 bit từ thanh ghi vào RAM. Lệnh LW đọc lại bốn byte liên tiếp thành một từ.',
steps:['Lấy địa chỉ gốc x1 = 0x100 cộng độ lệch theo byte.','SW ghi giá trị x3 vào bốn ô, đặt byte thấp nhất ở địa chỉ nhỏ nhất.','LW dùng cùng địa chỉ để nạp giá trị vào x4.'],
code:['x1 = 0x100','địa_chỉ = x1 + độ_lệch','SW x3, độ_lệch(x1)','LW x4, độ_lệch(x1)'],
detail:'RAM ở đây được đánh địa chỉ theo từng byte. Một từ 32 bit chiếm 4 byte, nên hai từ liền nhau có địa chỉ đầu cách nhau 4. Các lựa chọn 0, 4 và 8 đều giữ địa chỉ thẳng hàng theo ranh giới từ.\nVí dụ dùng thứ tự byte nhỏ trước (little-endian). Số 1025 = 4 × 256 + 1 được lưu thành bốn byte 1, 4, 0, 0 theo chiều tăng địa chỉ. Các ô hiển thị giá trị thập phân.\nThử đặt x3 bằng 255 rồi tăng lên 256. Quan sát hai ô đầu tiên khi ghi.',
quiz:['Nếu x1 = 0x100, lệnh SW x3, 4(x1) ghi từ địa chỉ nào?',['0x100','0x104','0x110'],1,'Độ lệch 4 tính bằng byte. Bốn địa chỉ dùng để ghi là 0x104, 0x105, 0x106 và 0x107.'],
params:[num('off','Độ lệch',0,8,4,4),num('val','x3',0,65535,1025)],
sim({off,val}){
const addr=hex(256+off),bytes=[val&255,val>>8,0,0]
return ['Chọn một hàng RAM hoặc đổi độ lệch để chọn vị trí ghi. Mỗi ô bên phải là một byte.',
'Địa chỉ đầu tiên là 0x100 + '+off+' = '+addr+'. Bốn ô trong cùng hàng thuộc một từ.',
'SW chép bốn byte '+bytes.join(', ')+' từ x3 sang RAM. x3 vẫn giữ '+val+'.',
'LW ghép bốn byte thành '+val+' rồi ghi vào x4. Thao tác đọc giữ nguyên dữ liệu trong RAM.'
].map((msg,k)=>frame(k,msg,['Địa chỉ '+addr,'x4 = '+(k===3?val:0)],
chip(50,36,117,58,'x3',val,k===2,ice,21)+
tray(184,34,152,65)+t(260,60,'0x100 + '+off,18)+t(260,86,addr,21,gold)+
chip(353,36,117,58,'x4',k===3?val:0,k===3,mint,21)+
wire('M108 105V129',k===2)+arrow(108,130,90,k===2)+wire('M411 130V105',k===3)+arrow(411,104,-90,k===3)+
t(260,123,'RAM   ·   4 byte / hàng',16,ice)+
many(3,row=>{
const y=135+43*row,chosen=off===4*row
return set('off',4*row,shell(49,y,422,36,chosen)+t(107,y+24,hex(256+row*4),18,chosen?gold:paper)+many(4,col=>{
const x=166+col*76
return r(x,y+3,69,30,chosen?grad(k>=2?'teal':'amber'):'#b9cbd3',4,'#0e2a3d')+t(x+34,y+25,chosen&&k>=2?bytes[col]:0,19,ink)
}))
})
))
}
}

lessons[5]={
title:'Rẽ nhánh và vòng lặp',
intro:'Một vòng lặp có thể được tạo từ hai lệnh ngắn. Một lệnh trừ đi 1, một lệnh kiểm tra có nên quay lại.',
steps:['Đặt số lượt cần chạy vào x5. Thanh ghi x0 luôn chứa 0.','ADDI cộng −1 vào x5 rồi ghi lại chính x5.','BNE quay về nhãn L nếu x5 khác x0. Nếu bằng nhau, đi tiếp.'],
code:['ADDI x5, x0, N','L: ADDI x5, x5, -1','   BNE x5, x0, L','   # sau vòng lặp'],
detail:'Nhãn L chỉ địa chỉ của lệnh trừ. Khi lắp ráp chương trình, trình hợp dịch chuyển nhãn thành độ lệch cho lệnh nhánh. BNE là viết tắt của “branch if not equal”, rẽ nhánh khi hai giá trị khác nhau.\nNếu bắt đầu với N dương, phép trừ chạy N lần nhưng nhánh chỉ quay lại N − 1 lần. Lần kiểm tra cuối vẫn diễn ra và kết quả là đi tiếp.\nThử đặt N = 1. Quan sát đường đi của PC và giải thích vì sao có phép trừ dù bộ đếm quay lại vẫn bằng 0.',
quiz:['Bắt đầu với x5 = 3, BNE quay về lệnh trừ bao nhiêu lần?',['1 lần','3 lần','2 lần'],2,'Sau khi trừ, x5 lần lượt bằng 2, 1 và 0. Chỉ hai giá trị đầu khác 0 nên nhánh quay lại hai lần.'],
params:[num('n','N ban đầu',1,9,3)],
sim({n}){
let v=n,loops=0
const out=[]
const add=(k,msg)=>out.push(frame(k,msg,['x5 = '+v,'Quay lại '+loops+' lần'],
wire('M229 94V132',k===2)+arrow(229,132,90,k===2)+
wire('M110 157H59V65H110',k===2&&!!v)+arrow(108,65,0,k===2&&!!v)+
wire('M229 183V218',k===3||(k===2&&!v))+arrow(229,218,90,k===3||(k===2&&!v))+
t(80,109,'Có',16,k===2&&v?gold:paper)+t(276,204,'Không',16,k>=2&&!v?gold:paper)+
shell(111,37,239,53,k===1)+t(230,70,'L    ADDI  x5, x5, −1',19,ice)+
shell(111,133,239,45,k===2)+t(230,162,'BNE    x5 ≠ x0 ?',19,gold)+
shell(111,220,239,36,k===3)+t(230,244,'Lệnh kế tiếp',18,mint)+
chip(378,49,94,80,'x5',v,k===1,mint,32)+chip(378,168,94,67,'x0',0,k===2,ice,24),{v,loops}
))
add(0,'Nạp '+n+' vào x5. Mỗi lần thực hiện lệnh ở nhãn L sẽ giảm x5 đi một đơn vị.')
while(v>0&&v<=9){
v--;add(1,'Thực hiện ADDI tại L. x5 giảm từ '+(v+1)+' xuống '+v+'.')
if(v) loops++
add(2,v?'BNE thấy '+v+' khác 0. Quay về nhãn L lần thứ '+loops+'.':'x5 và x0 cùng bằng 0 nên BNE không quay lại.')
}
add(3,'Đã thực hiện '+n+' phép trừ và quay lại '+loops+' lần. Tiếp tục ở lệnh sau BNE.')
return out
}
}

// OS lab. Cards retain their identity and color when they move between stations.
const card=(x,y,id,label,w=66,on=false)=>shell(x,y,w,37,on,id===1?'blue':'coral')+path('M'+(x+8)+' '+(y+3)+'h'+(w-16),'#fff9',2)+t(x+w/2,y+25,label,19,ink,750)
const slot=(x,y,w,label='—')=>tray(x,y,w,38)+t(x+w/2,y+25,label,17,ice)
const station=(x,y,w,name,ids,on=false,k=0)=>tray(x,y,w,126)+lamp(x+22,y+22,on)+t(x+w/2+10,y+28,name,16,on?gold:paper)+
(ids.length?ids.map((id,j)=>slide(card(x+12,y+39+j*41,id,'P'+id,w-24,on),id===1?['','-166 0','-160 0','','326 0','-166 0'][k]:k===1?'0 41':k===3?'-166 0':'')).join(''):t(x+w/2,y+85,'Trống',16,'#accccd',550))

lessons[6]={
title:'Trạng thái tiến trình',
intro:'Khi ứng dụng đọc một tệp từ ổ đĩa, CPU có thể xử lý công việc khác trong lúc đợi dữ liệu.',
steps:['Tiến trình sẵn sàng phải đợi bộ lập lịch cấp CPU.','Khi cần dữ liệu từ đĩa, tiến trình nhường CPU và chuyển sang chờ.','Đọc xong, tiến trình quay lại hàng sẵn sàng.'],
code:['cấp_CPU(P1)','P1 yêu_cầu_đọc()','chạy_tiến_trình_khác_nếu_có()','đưa_vào_hàng_sẵn_sàng(P1)','cấp_CPU(P1)'],
detail:'Tiến trình là một chương trình đang được thực thi cùng trạng thái và tài nguyên của nó. Trên một lõi CPU chạy một luồng phần cứng, chỉ một luồng có thể thực thi tại một thời điểm.\nTiến trình sẵn sàng có thể chạy ngay khi được cấp CPU. Tiến trình chờ còn thiếu một sự kiện, chẳng hạn thiết bị báo hoàn tất đọc đĩa.\nThử bỏ P2. CPU có thể rảnh trong lúc P1 chờ. Khi có P2, so sánh vị trí P1 ngay lúc đĩa đọc xong và sau khi bộ lập lịch cấp CPU.',
quiz:['Sau khi ổ đĩa đọc xong, P1 thường chuyển sang đâu?',['Hàng sẵn sàng','Chạy ngay trên CPU','Kết thúc'],0,'Sự kiện hoàn tất chỉ giúp P1 có thể chạy. Bộ lập lịch vẫn cần chọn P1 để cấp CPU.'],
params:[opts('solo','Công việc','Có P1 và P2','Chỉ có P1')],
sim({solo}){
const p2=solo?[]:[2]
return [
[[1,...p2],[],[],0,'P1 đã sẵn sàng. Bộ lập lịch sẽ chọn tiến trình đầu hàng.'],
[p2,[1],[],0,'CPU bắt đầu chạy P1.'+(!solo?' P2 vẫn đợi tới lượt.':'')],
[p2,[],[1],1,'P1 yêu cầu đọc đĩa. P1 tạm dừng và nhường CPU.'],
[[],p2,[1],2,solo?'Không còn tiến trình sẵn sàng. CPU rảnh trong lúc đĩa làm việc.':'P2 sử dụng CPU trong khi P1 đợi dữ liệu từ đĩa.'],
[[1],p2,[],3,'Đĩa báo đọc xong. P1 trở về hàng sẵn sàng.'+(!solo?' P2 vẫn đang chạy.':'')],
[[],[1],[],4,solo?'Bộ lập lịch chọn P1 và khôi phục công việc.':'P2 hoàn tất. Bộ lập lịch cấp CPU cho P1 để tiếp tục.']
].map(([q,c,w,line,msg],k)=>frame(line,msg,['CPU '+(c.length?'P'+c[0]:'rảnh'),'Sẵn sàng '+q.length,'Chờ '+w.length],
wire('M159 125H202',k===1||k===3&&!solo||k===5)+arrow(198,125,0,k===1||k===3&&!solo||k===5)+
wire('M322 125H361',k===2)+arrow(359,125,0,k===2)+
wire('M421 180V231H99V180',k===4)+arrow(99,182,-90,k===4)+
t(260,219,'Đọc xong',17,k===4?gold:paper)+
station(34,50,130,'Sẵn sàng',q,k===0||k===4,k)+
station(200,50,120,'CPU',c,c.length>0,k)+
station(360,50,122,'Chờ đĩa',w,w.length>0,k),{q,c,w}
))
}
}

lessons[7]={
title:'Lập lịch vòng tròn',
intro:'Nếu chương trình chạy lâu, tiến trình khác phải đợi bao lâu? Round Robin giới hạn thời gian CPU dành cho mỗi lượt.',
steps:['P1 cần 5 đơn vị, P2 cần 3. Cả hai cùng đến lúc 0, P1 đứng trước.','Mỗi lượt dùng tối đa một lát thời gian.','Nếu còn việc, tiến trình về cuối hàng. Nếu xong, nhường CPU ngay.'],
code:['trong khi hàng chưa rỗng','    P = lấy_đầu_hàng()','    chạy(P, min(lát, còn_lại[P]))','    nếu còn_lại[P] > 0','        đưa_vào_cuối_hàng(P)'],
detail:'Mỗi đoạn màu trên biểu đồ Gantt cho biết ai dùng CPU trong khoảng thời gian đó. Cạnh phải của đoạn cuối của một tiến trình là thời điểm hoàn tất. Khi hai tiến trình đến ở mốc 0, thời gian chờ bằng thời điểm hoàn tất trừ tổng thời gian dùng CPU.\nMô hình bỏ qua chi phí chuyển ngữ cảnh. Trong thực tế, một lát quá ngắn có thể làm CPU tốn nhiều thời gian để lưu và phục hồi trạng thái.\nThử lát bằng 1, 2 và 5. Khi nào P1 hoàn tất trước P2?',
quiz:['Nếu lát thời gian bằng 2, tiến trình nào xong trước?',['P1 ở mốc 5','P2 ở mốc 7','P2 ở mốc 6'],1,'Các lượt lần lượt là P1 từ 0–2, P2 từ 2–4, P1 từ 4–6 và P2 từ 6–7. P1 còn một đơn vị.'],
params:[num('q','Lát thời gian',1,5,2)],
sim({q}){
const left=[0,5,3],queue=[1,2],segments=[],out=[]
let time=0,active=0
const add=(line,msg)=>out.push(frame(line,msg,['t = '+time,'P1 còn '+left[1],'P2 còn '+left[2]],
t(137,51,'Hàng sẵn sàng',17,ice)+t(350,51,'CPU',17,ice)+
tray(46,63,184,60)+slot(313,73,74)+
queue.map((id,j)=>slide(card(57+j*83,73,id,'P'+id,76),line===1?'83 0':line===4&&j===queue.length-1?String(256-j*83)+' 0':'')).join('')+
wire('M231 93H310',!!active)+arrow(309,93,0,!!active)+
(active?slide(card(313,73,active,'P'+active,74,true),line===1?'-256 0':''):'')+
lamp(428,92,!!active)+t(260,161,'Biểu đồ Gantt',18,paper)+
tray(43,174,434,61)+many(9,j=>path('M'+(52+52*j)+' 180v50','#46737b',1.3)+t(52+52*j,258,j,17,time===j?gold:ice))+
segments.map(({id,start,len})=>card(54+52*start,184,id,'P'+id,52*len-4)).join('')+arrow(52+52*time,182,90,true),{left:[...left],queue:[...queue],segments:[...segments],time,active}))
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
return out
}
}

const padlock=(x,y,locked,alert=false)=>
'<g transform="translate('+x+' '+y+')">'+path(locked?'M-14 1V-18A14 14 0 0 1 14 -18V1':'M-14 1V-21A14 14 0 0 1 14 -21V-17','#102631',11)+path(locked?'M-14 1V-18A14 14 0 0 1 14 -18V1':'M-14 1V-21A14 14 0 0 1 14 -21V-17','#bbd1db',7)+
r(-24,-6,48,38,'#13252d',7)+r(-24,-9,48,37,grad(alert?'coral':locked?'amber':'teal'),7,'#244550',2)+dot(0,6,5,ink)+path('M0 6V17',ink,5)+'</g>'
// All 20 interleavings that preserve the local read, add, write order.
const schedules=['121212','111222','112122','112212','112221','121122','121221','122112','122121','122211']
schedules.push(...schedules.map(s=>s.split('').map(c=>3-Number(c)).join('')))

lessons[8]={
title:'Tranh chấp dữ liệu',
intro:'Hai luồng cùng tăng một biến đếm. Nếu cùng đọc giá trị cũ trước khi ghi, một lần tăng có thể bị mất.',
steps:['Tách phép tăng thành đọc, cộng và ghi. Mỗi luồng có bản sao riêng.','Đổi thứ tự chạy T1, T2 để quan sát kết quả.','Thử khóa cả ba thao tác để chỉ một luồng được sửa biến mỗi lượt.'],
code:['nếu dùng_khóa: lấy_khóa()','tạm = biến_chung','tạm = tạm + 1','biến_chung = tạm','nếu dùng_khóa: nhả_khóa()'],
detail:'Một lệnh tăng ở mức mã nguồn có thể tương ứng với nhiều thao tác của CPU. Trong mô hình này, từng lần đọc và từng lần ghi đều nguyên vẹn, nhưng cả chuỗi đọc, cộng, ghi có thể bị xen ngang.\nMỗi chữ số của lịch chạy là tên luồng thực hiện một thao tác. Với 121212, hai luồng cùng đọc 0. Chọn lịch 111222 để T1 hoàn tất trước T2. Nhấn một thẻ để đổi vị trí với thẻ của luồng kia.\nKhi dùng khóa, luồng đến sau phải đợi luồng giữ khóa nhả ra. Chỉ bảo vệ bước ghi vẫn có thể để hai luồng đọc cùng một giá trị cũ.',
quiz:['Biến chung bằng 0. T1 và T2 cùng đọc trước khi luồng nào ghi. Kết quả?',['0','2','1'],2,'Cả hai tính 0 + 1 rồi cùng ghi 1. Lần ghi sau thay thế lần ghi trước, không cộng thêm một lần nữa.'],
params:[opts('order','Lịch chạy',...schedules),opts('lock','Bảo vệ','Không khóa','Có khóa')],
sim({order,lock}){
const raw=schedules[order]??schedules[0],sched=lock?raw[0].repeat(3)+String(3-Number(raw[0])).repeat(3):raw
const locals=[null,null,null],count=[0,0,0],out=[]
let value=0,owner=0
const add=(line,msg,pos=-1,id=0)=>{
const shown=[0,0,0]
out.push(frame(line,msg,['Biến chung '+value,'T1 '+(locals[1]??'—'),'T2 '+(locals[2]??'—')],
wire('M141 81H196',id===1&&line!==2,line===1)+wire('M321 81H376',id===2&&line!==2,line===3)+
chip(42,44,101,71,'T1',locals[1]??'—',id===1,ice)+chip(196,44,128,71,'Biến chung',value,line===3,mint)+chip(377,44,101,71,'T2',locals[2]??'—',id===2,red)+
(id&&line===1?arrow(id===1?145:375,81,id===1?180:0,true):id&&line===3?arrow(id===1?194:326,81,id===1?0:180,true):'')+
'<g transform="translate(93 153) scale(.68)">'+padlock(0,0,!!owner)+'</g>'+
t(282,159,owner?'T'+owner+' đang giữ khóa':lock?'Khóa đang tự do':'Có thể xen kẽ',19,owner?gold:paper)+
many(6,j=>{
const who=Number(sched[j]),x=40+74*j,action=['Đọc','+ 1','Ghi'][shown[who]++]
let c=shell(x,187,68,64,j===pos,who===1?'blue':'coral')+t(x+34,211,'T'+who,17,ink)+t(x+34,236,action,17,ink)+
(j<pos||pos===6?dot(x+34,262,4,mint):'')+(j===pos?arrow(x+34,190,90,true):'')
if(lock)return c
let arr=sched.split(''),other=arr.findIndex((s,idx)=>idx>j&&s!==arr[j])
if(other===-1)other=arr.lastIndexOf(String(3-who))
;[arr[j],arr[other]]=[arr[other],arr[j]]
return set('order',schedules.indexOf(arr.join('')),c)
}),{locals:[...locals],sched,value,owner,pos,id}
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
return frame(line,msg,['A '+(a?'→ P'+a:'tự do'),'B '+(b?'→ P'+b:'tự do'),dead?'Bế tắc':w1||w2?'Đang chờ':''],
tray(72,29,376,35)+t(260,53,dead?'BẾ TẮC':same?'P1   A → B      ·      P2   A → B':'P1   A → B      ·      P2   B → A',17,dead?red:paper)+
(a===1?wire('M104 190V126')+arrow(104,126,-90):a===2?wire('M140 195L375 125')+arrow(375,125,-17):'')+
(b===2?wire('M416 190V126')+arrow(416,126,-90):b===1?wire('M380 195L145 125')+arrow(145,125,-163):'')+
(w1?wire('M145 125L380 195',true,false,dead)+arrow(380,195,17,true):'')+
(w2?wire('M375 125L140 195',true,false,dead)+arrow(140,195,163,true):'')+
card(47,80,1,w1?'P1 chờ':'P1',114,!!w1)+card(359,80,2,w2?'P2 chờ':'P2',114,!!w2)+
padlock(104,214,!!a,dead)+padlock(416,214,!!b,dead)+
t(104,263,'Khóa A',17,ice)+t(416,263,'Khóa B',17,ice)+
t(260,238,'Khóa → chủ',16,'#93d1c2')+t(260,262,'Chờ → khóa',16,gold),{a,b,w1,w2,dead})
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
const page=Math.floor(addr/1024),offset=addr%1024,pa=dest*1024+offset,y1=85+page*44,y2=73+dest*25
return ['Kéo trang màu xanh sang khung RAM hoặc nhấn vào khung. Mỗi trang và khung đều dài 1.024 byte.',
'Chia '+addr+' cho 1024 được phần nguyên '+page+'. Địa chỉ ảo thuộc trang '+page+'.',
'Phần dư là '+offset+'. Đây là số byte tính từ đầu trang.',
'Tra bảng trang. Trang '+page+' đang được ánh xạ vào khung '+dest+' trong RAM.',
'Địa chỉ vật lý bằng '+dest+' × 1024 + '+offset+' = '+pa+'. Độ lệch giữ nguyên.'
].map((msg,k)=>frame(Math.max(0,k-1),msg,['Trang '+page,'Lệch '+offset,'Khung '+dest],
t(100,46,'Trang ảo',18,ice)+t(419,46,'Khung RAM',18,ice)+
wire('M160 '+y1+'H179V153H203',k>=1)+arrow(202,153,0,k>=1)+
wire('M317 153H341V'+y2+'H368',k>=3)+arrow(367,y2,0,k>=3)+
many(4,j=>set('addr',j*1024+offset,shell(42,65+j*44,118,36,page===j,page===j?'blue':'chip')+t(101,90+j*44,'Trang '+j,17,page===j?ink:paper),page===j?'data-drag="dest"':''))+
many(8,j=>set('dest',j,r(369,62+j*25,104,23,grad(j===dest?'amber':'lcd'),4,j===dest?gold:'#75adac')+t(421,79+j*25,'Khung '+j,16,j===dest?ink:paper),'data-drop="dest"'))+
t(260,55,'Địa chỉ ảo',16,ice)+t(260,82,addr,24,paper)+
shell(206,110,108,76,k===3)+t(260,138,'Bảng trang',16)+t(260,170,page+' → '+dest,22,gold)+
t(260,221,'Địa chỉ vật lý',16,ice)+t(260,248,k===4?pa:'?',24,mint)
))
}
}

// Additional quantitative notes and practice problems for each introductory lab.
const extensions=[
['Số âm và tràn số','Với n bit, số không dấu có miền từ 0 đến 2ⁿ − 1. Trong biểu diễn bù hai, trọng số bit cao nhất là −2ⁿ⁻¹, nên miền là từ −2ⁿ⁻¹ đến 2ⁿ⁻¹ − 1.','Đặt giá trị 243. Mẫu 11110011 nếu đọc có dấu sẽ bằng −128 + 64 + 32 + 16 + 2 + 1 = −13. Cũng có thể lấy 243 − 256.','Cộng hai mẫu 8 bit 01111111 và 00000001. Có tràn số không?','Kết quả 10000000 biểu diễn 128 khi đọc không dấu, vẫn vừa một byte. Khi đọc có dấu, 127 + 1 vượt giá trị tối đa và mẫu kết quả biểu diễn −128.'],
['Thời gian thực thi','Thời gian CPU = số lệnh thực hiện × CPI trung bình / tần số. CPI là số chu kỳ xung nhịp trung bình cho mỗi lệnh. Các bước của hình minh họa không nhất thiết ứng với từng chu kỳ máy.','Chương trình thực hiện 2 triệu lệnh ở 2 GHz. Nếu 70% lệnh cần 1 chu kỳ và 30% cần 3 chu kỳ, CPI = 0,7 × 1 + 0,3 × 3 = 1,6. Thời gian CPU bằng 1,6 ms.','Sau khi tối ưu, số lệnh giảm 20% nhưng CPI tăng lên 1,8. Tính hệ số tăng tốc khi tần số không đổi.','Thời gian mới là 1,6 triệu × 1,8 / 2 tỷ = 1,44 ms. Hệ số tăng tốc là 1,6 / 1,44 ≈ 1,11 lần.'],
['Giải mã lệnh ADD','Lệnh loại R trong RV32I gồm các trường funct7, rs2, rs1, funct3, rd và opcode, lần lượt dài 7, 5, 5, 3, 5 và 7 bit. Mỗi chỉ số thanh ghi cần 5 bit vì có 32 lựa chọn.','ADD x3, x1, x2 có các trường 0000000 | 00010 | 00001 | 000 | 00011 | 0110011, tức 0x002081B3. Đổi funct7 thành 0100000 để được SUB với cùng toán hạng.','Nếu đổi đích thành x7, những bit nào đổi? Kết quả cộng 0xFFFFFFFF + 1 trên RV32I là bao nhiêu?','Trường rd nằm ở bit 11 đến 7. Từ 00011 thành 00111 chỉ đổi bit 9 của lệnh, cho 0x002083B3. ADD giữ 32 bit thấp nên kết quả phép cộng là 0.'],
['Mảng và địa chỉ hiệu dụng','Với một mảng số nguyên 32 bit liên tiếp, địa chỉ của phần tử i bằng địa chỉ gốc cộng 4i. Độ lệch của LW và SW là số có dấu 12 bit tính theo byte, nên chỉ nằm trong đoạn −2048 đến 2047.','Đặt x1 = 0x100. Phần tử a[2] ở 0x108. Nếu x3 = 4660 = 0x1234 thì SW ghi 52, 18, 0, 0 vào bốn địa chỉ 0x108 đến 0x10B.','Tính địa chỉ a[511] và a[512]. Có thể dùng một lệnh LW với x1 làm gốc cho cả hai không?','Các độ lệch là 2044 và 2048, tương ứng 0x8FC và 0x900. Chỉ 2044 vừa trường tức thời có dấu 12 bit. Với a[512], cần tính địa chỉ gốc khác.'],
['Chi phí nhánh','Giả sử bộ dự đoán luôn chọn quay lại. Với N dương, dự đoán đúng N − 1 lần và sai đúng một lần khi thoát. Tỷ lệ đúng là (N − 1) / N. Đây là mô hình minh họa cho một chính sách dự đoán cố định.','Đặt N = 5. Thân vòng lặp có 5 phép trừ và 5 nhánh. Nếu mỗi lệnh tốn 1 chu kỳ và mỗi lần dự đoán sai tốn thêm 2, tổng là 12 chu kỳ, chưa tính khởi tạo.','Điều gì xảy ra với N = 5 nếu luôn dự đoán đi tiếp? Hãy tính CPI của riêng thân vòng lặp.','Bốn lần quay lại đều bị dự đoán sai. Tổng chi phí là 10 + 4 × 2 = 18 chu kỳ, nên CPI = 1,8. Mô hình bỏ qua các xung đột khác.'],
['Đo mức sử dụng CPU','Mức sử dụng CPU bằng tổng thời gian CPU bận chia tổng thời gian quan sát. Khi một tiến trình chờ thiết bị, hệ điều hành có thể dùng khoảng đó cho công việc khác.','Giả sử P1 cần 2 ms CPU, 6 ms đọc đĩa rồi 2 ms CPU. Nếu chỉ có P1 thì CPU bận 4/10 = 40%. Nếu P2 làm 4 ms trong lúc P1 chờ, CPU bận 8/10 = 80%.','Nếu P2 cần 8 ms liên tục và không bị ngắt, P1 được chạy lại ở thời điểm nào?','P2 chạy từ mốc 2 đến 10 ms. P1 sẵn sàng ở mốc 8 nhưng phải chờ thêm 2 ms. P1 kết thúc ở mốc 12. CPU bận đủ 12 ms nếu bỏ qua chi phí chuyển ngữ cảnh.'],
['Phản hồi và thời gian chờ','Thời gian phản hồi bằng mốc chạy đầu tiên trừ mốc đến. Thời gian hoàn thành tính từ lúc đến bằng mốc kết thúc trừ mốc đến. Nếu không có chờ thiết bị, lấy thời gian này trừ thời lượng CPU sẽ được thời gian chờ.','Ở lát 2, P1 hoàn tất tại 8 và P2 tại 7. Thời gian chờ tương ứng là 8 − 5 = 3 và 7 − 3 = 4. Trung bình là 3,5. Phản hồi trung bình là (0 + 2) / 2 = 1.','Nếu mỗi lần chuyển từ tiến trình này sang tiến trình khác tốn 0,1 đơn vị, tổng thời gian chạy với lát 2 là bao nhiêu?','Dãy P1, P2, P1, P2, P1 có 4 lần chuyển. Tổng thời gian là 8,4. CPU dành 8 / 8,4 ≈ 95,2% thời gian cho hai tiến trình.'],
['Đếm lịch xen kẽ','Giả sử mọi thao tác đọc và ghi có thứ tự tuần tự nhất quán, mỗi luồng thực hiện đúng ba bước. Chọn ba vị trí cho T1 trong sáu vị trí cho 6! / (3! × 3!) = 20 lịch, đúng bằng số lựa chọn trong mô phỏng.','Chỉ 111222 và 222111 đưa biến chung lên 2. Ở 18 lịch còn lại, lần đọc thứ hai xảy ra trước lần ghi đầu tiên. Nếu mọi lịch có cùng xác suất, tỷ lệ mất cập nhật là 18 / 20 = 90%. Đây không phải xác suất trên máy thật.','Nếu thay chuỗi ba thao tác bằng một phép tăng nguyên tử ở mỗi luồng, còn bao nhiêu thứ tự hợp lệ?','Hai thứ tự T1 rồi T2 hoặc T2 rồi T1 đều cho 2. Trong C hoặc C++, cần dùng thao tác nguyên tử hoặc cơ chế đồng bộ phù hợp, vì tranh chấp trên biến thường có thể dẫn đến hành vi không xác định.'],
['Điều kiện Coffman','Bế tắc cần đồng thời bốn điều kiện gồm loại trừ tương hỗ, giữ và chờ, không thu hồi cưỡng bức và chờ vòng tròn. Khi mỗi loại tài nguyên chỉ có một bản, chu trình trong đồ thị cấp phát là dấu hiệu đủ để kết luận bế tắc trong mô hình này.','Từ hai cạnh cấp phát A → P1 và B → P2 cùng hai cạnh yêu cầu P1 → B và P2 → A, ta có chu trình dài bốn cạnh. Nếu rút gọn thành đồ thị chờ giữa các tiến trình, chỉ còn P1 → P2 → P1.','Có ba khóa A, B, C. Nếu mọi tiến trình đều xin theo thứ tự tăng A, B, C thì chu trình còn có thể tồn tại không?','Không. Mỗi lần một tiến trình vừa giữ vừa chờ, khóa đang chờ có thứ tự cao hơn mọi khóa đang giữ. Một chuỗi tăng nghiêm ngặt không thể quay lại giá trị ban đầu.'],
['Chi phí dịch địa chỉ','TLB là bộ nhớ đệm lưu các ánh xạ trang vừa sử dụng. Giả sử tra TLB mất 1 ns, mỗi lần đọc RAM mất 80 ns, bảng trang một cấp, không có lỗi trang và các bước được thực hiện nối tiếp.','Khi trúng TLB, thời gian là 1 + 80 = 81 ns. Khi trượt, phải đọc thêm bảng trang nên thời gian là 161 ns. Với tỷ lệ trúng 95%, trung bình là 0,95 × 81 + 0,05 × 161 = 85 ns.','Cần tỷ lệ trúng tối thiểu bao nhiêu để thời gian trung bình không vượt 83 ns?','Gọi h là tỷ lệ trúng. Từ 81h + 161(1 − h) ≤ 83, suy ra h ≥ 0,975, tức 97,5%. Trượt TLB có thể chỉ cần tra bảng trang khi dữ liệu vẫn ở RAM.']
]
extensions.forEach(([heading,theory,example,question,answer],i)=>{
lessons[i+1].detail+='\n'+heading+'\n'+theory+'\n'+example+'\nBài tập. '+question+'\nLời giải. '+answer
})

lessons[36]={
title:'Đường ống lệnh và xung đột',
intro:'Năm tầng CPU có thể xử lý nhiều lệnh cùng lúc. Khi lệnh sau cần kết quả chưa sẵn sàng, đường ống phải tạm dừng.',
steps:['IF lấy lệnh, ID đọc thanh ghi, EX tính, MEM truy cập bộ nhớ và WB ghi kết quả.','Đếm số chu kỳ lệnh ở lại ID vì chờ dữ liệu.','Thử chuyển tiếp kết quả đến EX để giảm số chu kỳ chờ.'],
code:['nếu ID thiếu dữ liệu','    giữ IF, ID và để EX trống','ngược lại, đẩy lệnh sang EX','MEM → WB, EX → MEM','đếm số lệnh qua WB'],
detail:'Đường ống năm tầng\nBốn lệnh đi theo thứ tự I1 = ADD x3,x1,x2, I2 = SUB x4,x3,x1, I3 = LW x5,0(x0) và I4 = ADD x6,x5,x4. Giả sử địa chỉ 0 đọc được và dữ liệu luôn sẵn trong một chu kỳ MEM. I2 cần x3 do I1 tạo, I4 cần x5 do I3 nạp. Đây là phụ thuộc đọc sau ghi (RAW).\nMô hình cho phép WB ghi trước khi ID đọc trong cùng chu kỳ. Nếu không chuyển tiếp, lệnh tiêu thụ phải đợi đến khi lệnh tạo kết quả vào WB. Mỗi cặp liền nhau thêm hai chu kỳ chờ. Khi bật chuyển tiếp, kết quả ADD có thể đi thẳng từ EX sang EX của lệnh sau ở chu kỳ kế. Với LW, dữ liệu chỉ sẵn sau MEM nên vẫn phải chèn một chu kỳ trống.\nVí dụ. Đường ống lý tưởng cần 4 + 5 − 1 = 8 chu kỳ. Không chuyển tiếp cần 8 + 2 + 2 = 12. Có chuyển tiếp cần 8 + 1 = 9. CPI của đoạn bốn lệnh lần lượt là 3 và 2,25, bao gồm thời gian làm đầy và xả đường ống.\nBài tập. Nếu chuyển tiếp khiến chu kỳ dài hơn 10%, tốc độ có cải thiện không?\nLời giải. Gọi T là chu kỳ cũ. Thời gian mới là 9 × 1,1T = 9,9T thay cho 12T. Hệ số tăng tốc là 12 / 9,9 ≈ 1,21 lần.',
quiz:['Có chuyển tiếp, I4 dùng ngay x5 từ lệnh LW ở I3. Phải chờ thêm mấy chu kỳ?',['0','1','2'],1,'LW chỉ có kết quả sau MEM, còn lệnh kế cần dữ liệu ở đầu EX. Phải chờ thêm một chu kỳ.'],
params:[opts('bypass','Chuyển tiếp','Bật','Tắt'),opts('indep','Chuỗi lệnh','Phụ thuộc','Độc lập')],
sim({bypass,indep}){
const names=indep?['ADD x3,x1,x2','SUB x4,x2,x1','LW x5,0(x0)','ADD x6,x1,x2']:['ADD x3,x1,x2','SUB x4,x3,x1','LW x5,0(x0)','ADD x6,x5,x4']
const deps=indep?[[],[],[],[]]:[[],[1],[],[3,2]]
const out=[]
let slots=[0,0,0,0,0],stalls=0,done=0,next=1
function add(line,msg){
out.push({line,msg,stats:['Chu kỳ '+out.length,'Chờ '+stalls,'Xong '+done+'/4'],state:{slots:[...slots],stalls,done,next,names}})
}
add(0,indep?'Cả bốn lệnh độc lập. Theo dõi lúc đường ống được làm đầy.':'I2 cần x3 từ I1. I4 cần x5 từ I3. Chuyển cần gạt để thử chế độ khác.')
while(done<4){
const [fetch,decode,exec,mem]=slots
const blocked=decode&&(deps[decode-1].includes(exec)&&(bypass||exec===3)||bypass&&deps[decode-1].includes(mem))
if(blocked)stalls++
slots=[blocked?fetch:next<=4?next++:0,blocked?decode:fetch,blocked?0:decode,exec,mem]
if(mem)done++
add(done===4?4:blocked?1:decode?2:3,done===4?'Xong 4 lệnh trong '+(out.length)+' chu kỳ. CPI = '+(out.length/4).toLocaleString('vi-VN')+'.':blocked?'I'+decode+' phải ở lại ID để đợi '+(decode===2?'x3':'x5')+'. EX nhận một ô trống.':decode?'I'+decode+' vào EX. '+names[decode-1]+'.'+(!indep&&!bypass&&[2,4].includes(decode)?' Dùng dữ liệu chuyển tiếp.':''):mem?'I'+mem+' hoàn tất ở WB.':'Các lệnh dịch sang tầng kế tiếp, mỗi lệnh đi một tầng.')
}
return out
}
}

lessons[37]={
title:'Ánh xạ bộ nhớ đệm',
intro:'Một cache nhỏ vẫn có thể giữ các dữ liệu thường dùng. Vì sao hai khối khác nhau lại đẩy nhau ra dù cache còn chỗ?',
steps:['Mỗi dòng chứa 4 byte. Chia địa chỉ cho 4 để tìm số khối.','Số tập bằng 4 dòng chia số đường. Chỉ số tập là số khối lấy dư cho số tập.','Khi tập đầy, thay khối lâu chưa dùng nhất trong tập.'],
code:['khối = địa_chỉ div 4','tập = khối mod số_tập','nhãn = khối div số_tập','nếu có nhãn: cập_nhật_LRU()','nếu thiếu: nạp_khối_vào_tập()'],
detail:'Cache dữ liệu dung lượng 16 byte gồm 4 dòng, mỗi dòng 4 byte. Dùng ánh xạ trực tiếp, mỗi tập có một dòng. Dùng liên kết hai đường, mỗi tập có hai dòng. Cả hai tổ chức có cùng dung lượng dữ liệu. Mỗi lần thử bắt đầu với cache rỗng.\nVới địa chỉ byte 32 bit, 2 bit thấp là độ lệch trong khối. Ánh xạ trực tiếp dùng tiếp 2 bit chỉ số tập và 28 bit nhãn. Hai đường dùng 1 bit chỉ số tập, còn 29 bit nhãn. Ngoài dữ liệu và nhãn, mỗi dòng cần ít nhất một bit hợp lệ.\nVí dụ. Địa chỉ 0 và 16 tương ứng khối 0 và 4. Cả hai cùng vào tập 0. Với ánh xạ trực tiếp, dãy 0, 16, 0, 16 gây bốn lần trượt. Với hai đường, sau hai lần nạp, cả hai khối cùng tồn tại.\nBài tập. Trong ví dụ bốn truy cập, nếu tra cache mất 1 ns và mỗi lần trượt tốn thêm 40 ns, tính thời gian trung bình.\nLời giải. Thời gian trung bình = thời gian tra + tỷ lệ trượt × chi phí bổ sung. Ánh xạ trực tiếp mất 41 ns, hai đường mất 21 ns. Mô hình bỏ qua độ trễ khác nhau giữa hai cấu hình.',
quiz:['Cache trực tiếp có bốn dòng, mỗi dòng 4 byte. Địa chỉ 16 vào tập nào?',['Tập 0','Tập 1','Tập 3'],0,'Khối 16 div 4 = 4 ánh xạ vào tập 4 mod 4 = 0, cùng tập với khối 0.'],
params:[opts('way','Tổ chức','Trực tiếp','Hai đường'),opts('seq','Truy cập','Xung đột','Tuần tự','Hỗn hợp')],
sim({way,seq}){
const refs=[[0,16,0,16,0,16,0,16],[0,1,2,3,4,5,6,7],[0,4,16,0,8,16,4,8]][seq]
const out=[],lines=[null,null,null,null],recent=[-1,-1,-1,-1],ways=way+1,sets=4/ways
let hits=0
const add=(line,msg,index=-1,target=-1,hit=false)=>out.push({line,msg,stats:['Trúng '+hits,'Trượt '+(index+1-hits),'Số tập '+sets],state:{refs,sets,ways,index,lines:[...lines],target,hit}})
add(0,'Cache trống. Theo dõi 8 địa chỉ byte và so sánh hai cách tổ chức cùng dung lượng.')
refs.forEach((addr,i)=>{
const block=Math.floor(addr/4),set=block%sets,tag=Math.floor(block/sets)
const candidates=Array.from({length:ways},(_,j)=>set*ways+j)
const resident=candidates.find(x=>lines[x]===block),hit=resident!==undefined
const target=hit?resident:candidates.reduce((a,b)=>recent[a]<=recent[b]?a:b)
const old=lines[target]
if(hit)hits++
lines[target]=block;recent[target]=i
add(hit?3:4,'Địa chỉ '+addr+' → khối '+block+', tập '+set+', nhãn '+tag+'. '+(hit?'Trúng cache.':old===null?'Trượt. Nạp vào dòng trống.':'Trượt. Thay khối '+old+'.'),i,target,hit)
})
return out
}
}

lessons[38]={
title:'Lập lịch theo thời gian còn lại',
intro:'Một việc ngắn vừa đến khi CPU đang xử lý việc dài. Có nên ngắt việc đang chạy để giảm thời gian chờ trung bình?',
steps:['P1 đến ở mốc 0 cần 6. P2 đến ở 1 cần 3. P3 đến ở 2 cần 1.','FCFS chọn theo thứ tự đến. SJF chọn việc ngắn nhất khi CPU rảnh.','SRTF xét lại sau mỗi mốc và có thể ngắt việc đang chạy.'],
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
const add=(line,msg,index=-1,slot=-1,hit=false)=>out.push({line,msg,stats:['Lỗi '+misses,'Trúng '+(index+1-misses),'Khung '+size],state:{refs,ram:[...ram],index,slot,hit}})
add(0,'RAM trống. So sánh FIFO với 3 và 4 khung để xem tác động của dung lượng RAM.')
refs.forEach((page,i)=>{
let slot=ram.indexOf(page)
const hit=slot>=0
let evicted=null
if(!hit){
misses++;slot=ram.indexOf(null)
if(slot===-1){
if(algo===2){
const next=ram.map(v=>{const n=refs.indexOf(v,i+1);return n===-1?Infinity:n})
slot=next.indexOf(Math.max(...next))
}else{const score=algo?used:age;slot=score.indexOf(Math.min(...score))}
evicted=ram[slot]
}
ram[slot]=page;age[slot]=i
}
used[slot]=i
add(hit?1:4,'Trang '+page+(hit?' đã có ở khung '+slot+'.':evicted===null?' được nạp vào khung trống '+slot+'.':' thay trang '+evicted+' ở khung '+slot+' theo '+['FIFO','LRU','OPT'][algo]+'.')+(i===11?' Tổng cộng '+misses+' lỗi.':''),i,slot,hit)
})
return out
}
}
})();
