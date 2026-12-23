// Chương 03 & 05 • hệ thống minh họa mạng và tìm kiếm.
;(()=>{
const ink='#243949',mute='#536975',cream='#fff6dd',jade='#177361',gold='#f7b542',rust='#a33c27',azure='#2866a0';
const box=(x,y,w,h,fill,r=7,stroke="none",sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`,
t=(x,y,str,size=16,color=ink,weight=650,pos='middle')=>`<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${pos}">${str}</text>`,
dot=(x,y,r,fill,stroke='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`,
oval=(x,y,rx,ry,fill='#57371725')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`,
path=(d,f='none',s='none',w=1,extra='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`,
g=(x,y,s,content)=>`<g transform="translate(${x} ${y}) scale(${s})">${content}</g>`,
arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
p=id=>'url(#na'+id+')',
metal=p('metal'),carbon=p('carbon'),sky=p('sky'),amber=p('amber'),mint=p('mint'),tile=p('tile'),
defs='<defs>'+Object.entries({carbon:['#597889','#304b5e','#183045'],metal:['#fffdee','#bcd7d9','#7893a0'],sky:['#87e8f5','#4ea8d7','#2b638d'],amber:['#fff3aa','#ffc656','#eb832d'],mint:['#9bedda','#42bd9d','#17897b'],tile:['#fffdf4','#fff1d6','#f5dfb0'],coral:['#ffcda7','#ef815b','#b74e35']}).map(([id,a])=>`<linearGradient id="na${id}" x2=".19" y2="1">${a.map((c,i)=>`<stop offset="${i*50}%" stop-color="${c}"/>`).join('')}</linearGradient>`).join('')+'</defs>';
function lcd(x,y,z,name=''){
return g(x,y,z,oval(2,33,47,7)+box(-37,-32,74,54,carbon,6,'#1b3444',2)+box(-31,-26,62,40,sky,2,'#172d43',2)+path('M-29 -24h32l-23 36h-9Z','#ffffff28')+dot(0,18,1.5,'#82ebaa')+path('M-37 21H37L46 31H-46Z',metal,ink,1.5)+path('M-46 31h92l-4 4h-84Z',carbon,ink)+path('M-29 23h58l4 5h-66Z',carbon)+arr(9,i=>box(-26+i*6,24,4,2,'#dbe8df',0))+box(-8,29,16,1,'#8397aa',0)+(name?t(0,1,name,21,'white',750):box(-21,-18,42,25,'#f3f8f4',2,'#276189')+box(-21,-18,42,5,carbon,1.5)+arr(3,i=>dot(-18+4*i,-15.5,1.1,['#ec8a65','#ffcb79','#92dabf'][i]))+box(-17,-10,12,13,mint,1.5)+arr(3,i=>box(-2,-9+i*4,19-i*2,2,'#5786a1',1))))
}
function rack(x,y,z){
return g(x,y,z,oval(4,36,42,8)+path('M-29 -32L-16 -42H34L21 -32Z',metal,ink,1.7)+path('M21 -32L34 -42V24L21 36Z',carbon,ink,1.7)+box(-29,-32,50,68,metal,4,ink,2)+arr(3,i=>g(-4,-19+21*i,1,box(-21,-9,42,17,carbon,3,ink)+dot(-14,0,2.5,'#69f0c0')+dot(-6,0,2.5,'#ffe394')+arr(4,j=>box(2+4*j,-4,2,8,'#89a8b2',1))))+arr(4,i=>path('M25 '+(8+i*4)+'l5 -4','none','#152a36',1.5)))
}
function hub(x,y,z){
return g(x,y,z,oval(1,20,59,9)+path('M-52 -3L-36 -24H36L52 -3Z',sky,ink,1.7)+box(-52,-3,104,24,carbon,5,ink,1.7)+arr(3,i=>box(-44+i*25,2,20,13,'#102737',2,'#89aebd')+arr(5,j=>box(-40+i*25+2.5*j,4,1.5,4,gold,0)))+dot(36,5,3,'#6cf1b8')+dot(36,13,3,'#fcd078')+path('M-25 -14h23l-6 -4M25 -10H2l6 4','none','white',2.5))
}
function router(x,y,k){
 return g(x,y,k,oval(0,21,43,7)+path('M-40 -12H40V10C40 30 -40 30 -40 10Z',carbon,ink,1.6)+oval(0,-12,40,14,ink)+oval(0,-12,38.5,12.4,sky)+path('M-24 -12h11l-4 -3M24 -12H13l4 3M-8 -10l-6 6h7M8 -14l6 -6h-7','none','#fff8df',2.4)+arr(5,i=>dot(-22+7*i,11-(i===0?2:0),2,i<3?'#94ffc2':'#dfeacf'))+box(10,6,15,7,ink,2,'#87a9b7'))
}
function mail(x,y,z=1,fill=amber){
return g(x,y,z,oval(2,15,21,4)+box(-20,-13,40,27,fill,4,'#8f5428',1.7)+path('M-18 11L0 -3L18 11','none','#ad6428',1.5)+path('M-19 -10L-4 2Q0 5 4 2L19 -10',fill,'#8f5428',1.7)+path('M-16 -10H16','none','#fff3cd',2))
}
// Đặt vị trí cuối trong hình tĩnh, chỉ nội suy quãng đi của bước đang diễn ra.
const glide=(content,dx,dy=0,dur=.35)=>dx||dy?`<g><animateTransform attributeName="transform" type="translate" values="${dx} ${dy};0 0" dur="${dur}s"/>${content}</g>`:content
const tag=(x,y,w,label,bg=carbon,fg='white',fs=16)=>box(x-w/2,y-15,w,30,bg,9)+t(x,y+5,label,fs,fg)
const raised=(x,y,w,h,fill=tile,edge='#c7aa77',d=5,r=12)=>box(x+1,y+d+3,w,h,'#75532720',r)+box(x,y+d,w,h,edge,r)+box(x,y,w,h,fill,r,edge,1.5)
function tree(x,y,k){return g(x,y,k,oval(5,1,17,5)+box(-3,-20,6,22,'#734733',2)+dot(0,-28,16,mint,'#437569',1.5)+path('M-11 -28Q-9 -38 0 -39','none','#ebffb980',4))}
function road(a,b,y,active=true){
const right=b>a,s=right?1:-1;
return path(`M${a} ${y}H${b}`,'none','#b79d75',23)+path(`M${a} ${y}H${b}`,'none',active?'#466273':'#849391',20)+path(`M${a} ${y}H${b}`,'none',active?'#ffd55c':'#f3e9cd',2,'stroke-dasharray="7 7"')+path(`M${b-19*s} ${y-6}l${s*10} 6l${-s*10} 6`,'none',active?'#ffd55c':'#f3e9cd',4)
}
function street(a,b,y=78){return raised(12,y-33,496,73,'#c8d8a5','#99a977',7,20)+tree(34,y-3,.7)+tree(109,y+29,.67)+tree(401,y-3,.7)+tree(478,y+29,.6)+road(a,b,y)+lcd(70,y,.95)+rack(450,y,1)}
function bubble(x,y,txt,w=145){return raised(x-w/2,y-18,w,36,tile,'#c8ac7d',3)+t(x,y+6,txt,17)}
function click(name,value,label,content,keep=false){return `<g role="button" aria-label="${label}" style="cursor:pointer" data-set="${name}" data-value="${value}" ${keep?'data-keep="1"':''}><title>${label}</title>${content}</g>`}
const frame=(svg,line,msg,...stats)=>({svg:defs+svg,line,msg,stats})
const sel=(name,label,...options)=>({name,label,options,value:0})
const hidden=(name,value=0)=>({name,value,hidden:true})
lessons[11]={
title:'Đóng gói dữ liệu',
intro:'Khi bạn tải một trang web, ai ghi địa chỉ lên dữ liệu? Mỗi tầng mạng thêm một phần thông tin để giao đúng nơi.',
steps:['HTTP tạo yêu cầu. TCP thêm số cổng để phân biệt ứng dụng.','IP thêm địa chỉ máy. Ethernet ghi địa chỉ MAC của chặng này.','Máy nhận đọc từng lớp từ ngoài vào trong rồi trao yêu cầu cho web.'],
code:['tin = HTTP(yêu_cầu)','đoạn = TCP(cổng, tin)','gói = IP(địa_chỉ, đoạn)','khung = Ethernet(MAC, gói)','nhận → bóc lớp theo thứ tự ngược'],
detail:'Hãy hình dung bạn gửi thư đến một phòng cụ thể trong một tòa nhà. IP giúp tìm tòa nhà. Cổng TCP giúp hệ điều hành chuyển dữ liệu đến đúng dịch vụ bên trong. Còn MAC dùng để tới thiết bị kế tiếp trên mạng cục bộ.\nMô hình minh họa một yêu cầu HTTP qua TCP trên cùng mạng Ethernet, bỏ qua bắt tay và chia đoạn. Nếu đi qua bộ định tuyến, khung Ethernet sẽ được tạo lại ở mỗi chặng.\nThử chuyển từ đọc trang sang gửi biểu mẫu. Quan sát nội dung HTTP thay đổi trong khi cổng dịch vụ vẫn là 80.',
quiz:['Trong ví dụ này, lớp nào ghi cổng đích 80?',['Ethernet','IP','TCP'],2,'TCP ghi cổng nguồn và cổng đích. IP mang địa chỉ máy, còn Ethernet mang địa chỉ MAC.'],
params:[sel('verb','Yêu cầu','GET','POST'),hidden('hdr')],
sim({verb,hdr}){
const content=verb?'POST /form':'GET /index',names=['HTTP','TCP','IP','Ethernet'],values=[content,'51234 → 80','192.0.2.1 → 192.0.2.2','MAC A → MAC B'],fills=[amber,mint,sky,p('coral')];
return [0,1,2,3,3,2,1,0].map((depth,i)=>{
 const x=i<4?139:382,y=75;
 let art=street(111,410,y)+t(70,24,'Máy gửi')+t(450,24,'Máy nhận')+tag(260,21,150,i===4?'Đã nhận':i>4?'Mở gói':'Đóng gói',carbon)
 +click('hdr',1-hdr,'Xem thông tin gói',glide(mail(x,y,1.2),i===4?-243:0,0,.44),true)
 +t(260,151,hdr?values[depth]:'Chạm phong bì để xem dữ liệu',17,hdr?jade:mute)
 for(let q=3;q>=0;q--){
  let pos=18+(3-q)*114,w=484-(3-q)*114,top=176+(3-q)*10,h=116-(3-q)*20;
  art+=q>depth?box(pos,top,w,h,'#fff4d665',11,'#bb9f72',1.5):raised(pos,top,w,h,fills[q],q===depth?ink:'#315362',4)
  let fg=q>depth?mute:ink
  art+=t(pos+(q?58:71),230,names[q],19,fg,750)+t(pos+(q?58:71),252,['Yêu cầu','Cổng','Địa chỉ','MAC'][q],16,fg,500)
 }
 return Object.assign(frame(art,i<4?depth:4,[`Trình duyệt soạn yêu cầu ${content}. Nhấn vào phong bì để xem nội dung.`,'TCP thêm cổng 51234 của trình duyệt và cổng 80 của máy chủ.','IP ghi địa chỉ nguồn 192.0.2.1 và đích 192.0.2.2.','Ethernet bọc gói IP trong khung gửi từ MAC A đến MAC B.','Máy B nhận được khung, kiểm tra địa chỉ MAC và tính toàn vẹn.','Bỏ lớp Ethernet. IP kiểm tra địa chỉ đích rồi chuyển dữ liệu lên TCP.','TCP kiểm tra đoạn và dùng cổng 80 để tìm đúng dịch vụ.',`Máy chủ web đọc yêu cầu ${content}. Các lớp ngoài đã hoàn thành nhiệm vụ.`][i],names[depth],depth+' lớp bọc',i<4?'Nguồn A':'Đích B'),{state:{depth,info:values[depth],names}})
})
}}
lessons[12]={
title:'Chuyển mạch Ethernet',
intro:'Một bộ chuyển mạch mới bật chưa biết máy nào nối với cổng nào. Nó học sơ đồ mạng bằng cách quan sát các khung đi qua.',
steps:['Ghi MAC nguồn và cổng nhận vào bảng chuyển tiếp.','Tra MAC đích. Nếu chưa biết, gửi ra các cổng khác cùng VLAN.','Nếu đã biết, chỉ chuyển tới cổng đích.'],
code:['nhận khung tại cổng k','bảng[MAC_nguồn] = k','nếu chưa biết đích → phát tràn','nếu biết đích → chuyển đúng cổng'],
detail:'VLAN là một mạng cục bộ ảo. Ba máy trong bài cùng VLAN và mỗi máy nối vào một cổng. Khi A gửi cho B, bộ chuyển mạch chưa biết B ở đâu, nên cả B và C đều thấy bản sao. Máy C kiểm tra địa chỉ đích và bỏ qua khung không dành cho mình.\nBộ chuyển mạch học từ địa chỉ nguồn vì cổng nhận là bằng chứng về đường tới máy gửi. Một mục có thể hết hạn nếu lâu không thấy máy đó gửi dữ liệu.\nĐổi máy đích sang C. Trước khi C trả lời, thử chỉ ra những mục đã có trong bảng.',
quiz:['A gửi khung đầu tiên cho B. Bộ chuyển mạch học được gì?',['A ở cổng 1','B ở cổng 2','Vị trí của cả ba máy'],0,'Chỉ MAC nguồn A đã xuất hiện ở cổng vào. Phải có khung đi từ B mới học được đường đến B.'],
params:[sel('dest','Trao đổi','A ↔ B','A ↔ C')],
sim({dest}){
 const peer=dest?'C':'B',other=dest?'B':'C',port=dest+2;
 return [
 [0,'Bảng trống. A gửi một khung có địa chỉ đích là '+peer+'.'],
 [1,'Khung đi vào cổng 1. Bộ chuyển mạch ghi A ở cổng 1.'],
 [2,'Chưa có '+peer+' trong bảng. Chuyển bản sao ra cả cổng 2 và 3.'],
 [2,peer+' nhận khung. '+other+' bỏ qua vì địa chỉ đích không khớp.'],
 [0,peer+' trả lời A. Khung đi vào cổng '+port+'.'],
 [1,'Học thêm '+peer+' ở cổng '+port+'. Lần này đã biết đường tới A.'],
 [3,'Chỉ cổng 1 nhận khung trả lời. Không cần phát tràn.']
 ].map(([line,msg],i)=>{
 const coords=[[73,76],[73,234],[278,234]],hx=230,hy=100;
 let art=raised(13,24,317,270,'#d4dfbf','#a5ad7d',6,33)+tree(115,162,.75)+tree(307,69,.75)+tree(193,264,.83)+tree(216,268,.5)
 let lit=i<2?[0]:i<4?[1,2]:i<6?[port-1]:[0]
 coords.forEach(([x,y],j)=>{
 let d=`M${x} ${y}L${hx} ${hy}`,on=lit.includes(j);
 art+=path(d,'none',ink,10)+path(d,'none',on?gold:'#8fa99d',5)+ (on?path(d,'none','#fff5bf',2,'stroke-dasharray="6 8"'):'')
 })
 coords.forEach(([x,y],j)=>{
 const name='ABC'[j]
 art+=lcd(x,y,.99,name)
 if(lit.includes(j)){
 let frac=[.34,.56,.51,.32,.36,.51,.37][i],old=[.34,.34,.96,.51,.32,.36,.96][i],dx=hx-x,dy=hy-y
 art+=glide(mail(x+dx*frac,y+dy*frac,.83),(old-frac)*dx,(old-frac)*dy)
 }
 if(i===3&&j)art+=dot(x+33,y-24,13,name===peer?jade:rust)+t(x+33,y-18,name===peer?'✓':'×',20,'white')
 })
 art+=hub(hx,hy,1.1)+t(226,55,'Switch',18)+arr(3,j=>dot([163,193,277][j],[62,153,152][j],14,ink)+t([163,193,277][j],[68,159,158][j],j+1,17,cream))
 art+=raised(345,27,161,263)+box(345,27,161,44,carbon,10)+t(425,55,'Bảng MAC',19,cream)
 +t(387,102,'Máy',16,mute)+t(465,102,'Cổng',16,mute)+arr(3,j=>path(`M358 ${113+40*j}h135`,'none','#d2b58b',1)+t(387,141+40*j,'ABC'[j],19)+t(465,141+40*j,j===0&&i>0||j===port-1&&i>=5?j+1:'—',19,j===0&&i>0||j===port-1&&i>=5?jade:mute))
 +tag(425,259,124,i<4?'A → '+peer:peer+' → A',i===6?jade:carbon)
 return Object.assign(frame(art,line,msg,'Đã học '+(i===0?0:i<5?1:2)+'/3',i===2||i===3?'2 cổng ra':i===6?'1 cổng ra':'Cùng VLAN'),{state:{lit,peer,port}})
 })
}}
lessons[13]={
title:'Địa chỉ IP và mạng con',
intro:'Hai máy có địa chỉ gần giống nhau có cần qua bộ định tuyến? Độ dài tiền tố cho biết bao nhiêu bit thuộc về phần mạng.',
steps:['IPv4 gồm 32 bit, chia thành bốn nhóm 8 bit.','Đọc phần sau dấu / để biết độ dài phần mạng. So sánh từ bên trái.','Nếu cùng tiền tố, máy gửi tìm đích tại chỗ. Nếu khác, gửi qua cổng mạng.'],
code:['n = số bit của tiền tố','mạng_A = lấy n bit đầu của A','mạng_B = lấy n bit đầu của B','so sánh mạng_A với mạng_B'],
detail:'Địa chỉ 192.168.1.10/24 có phần mạng là 192.168.1.0 vì 24 bit đầu là ba nhóm 192, 168 và 1. Cùng địa chỉ đó nhưng dùng /16 thì phần mạng là 192.168.0.0.\nCả hai máy trong mô hình dùng chung độ dài tiền tố. Giả sử các máy cùng mạng con có thể liên lạc trực tiếp trên cùng liên kết Ethernet và không có tuyến đặc biệt.\nĐặt B thành 192.168.2.20 rồi đổi giữa /22 và /23. Hai nhóm 1 và 2 giống nhau sáu bit đầu, nhưng khác ở bit thứ bảy. Đó là ranh giới quyết định.',
quiz:['A = 192.168.1.10 và B = 192.168.2.20 cùng mạng khi nào?',['Chỉ ở /24','Ở /16, khác mạng ở /24','Cả /16 và /24'],1,'Hai nhóm đầu giống nhau nên /16 cho cùng phần mạng. Nhóm thứ ba khác nhau nên /24 cho hai mạng riêng.'],
params:[{name:'n',label:'Tiền tố /',min:16,max:24,value:24,step:1},{name:'b',label:'Nhóm 3 của B',min:0,max:255,step:1,value:2}],
sim({n,b}){
 const mask=256-2**(24-n),aN=1&mask,bN=b&mask,same=aN===bN,
 fmt=x=>'192.168.'+x+'.0',bin=x=>x.toString(2).padStart(8,'0');
 return [`Cả hai máy dùng /${n}. Hai nhóm đầu chiếm 16 bit. So thêm ${n-16} bit ở nhóm thứ ba.`,`Giữ ${n} bit đầu của A và đặt các bit còn lại về 0. Địa chỉ mạng là ${fmt(aN)}.`,`Làm tương tự với B. Mạng của B là ${fmt(bN)}.`,same?'Hai tiền tố khớp nhau. A có thể gửi trực tiếp cho B trên cùng liên kết.':'Hai tiền tố khác nhau. A gửi khung Ethernet cho bộ định tuyến để đi tiếp.'].map((msg,i)=>{
 let art=raised(12,38,496,61,'#d7dfb6','#99a977',6,21)+tree(32,62,.63)+tree(492,91,.62)+road(108,411,69,i===3)+lcd(73,66,.92,'A')+lcd(446,66,.92,'B')
 if(i===3&&!same) art+=router(260,67,1)+t(260,30,'Bộ định tuyến',17)
 else art+=tag(260,37,169,i===3?'Cùng mạng':'Tiền tố /'+n,i===3?jade:carbon)
 art+=glide(mail(i===3?(same?383:178):124,68,.8),i===3?(same?-259:-54):0)
 art+=t(119,137,'16 bit đầu',16,mute)+t(300,137,'8 bit nhóm 3',16,mute)+t(463,137,'Nhóm 4',16,mute)
 ;[[1,10],[b,20]].forEach(([v,last],j)=>{
 let y=149+j*57
 art+=tag(31,y+22,36,j?'B':'A',carbon)+raised(60,y,118,42,mint,'#318674',3,8)+t(119,y+28,'192.168.',20)
 for(let q=0;q<8;q++){
 let back=q<n-16,qx=188+q*28.5,wrong=back&&i===3&&(bin(1)[q]!==bin(b)[q]);
 art+=raised(qx,y,26,42,wrong?p('coral'):back?mint:tile,wrong?rust:back?'#318674':'#c7aa77',3,5)
 +t(qx+13,y+28,bin(v)[q],20)
 }
 art+=raised(426,y,73,42,tile,'#c7aa77',3,8)+t(462,y+28,'.'+last,20)
 })
 art+=i===3?tag(260,283,278,same?'✓  Cùng tiền tố':'!  Khác tiền tố',same?jade:rust):
 i===0?box(76,273,16,16,mint,3)+t(104,287,'Phần mạng',16,ink,600,'start')+box(268,273,16,16,tile,3,'#bb9560')+t(296,287,'Phần máy',16,ink,600,'start'):
 bubble(260,282,(i===1?'Mạng A   ':'Mạng B   ')+fmt(i===1?aN:bN)+'/'+n,300)
 return Object.assign(frame(art,i,msg,'A 192.168.1.10','B 192.168.'+b+'.20','/'+n),{state:{aN,bN,same,mask}})
 })
}}
lessons[14]={
title:'Phân giải tên DNS',
intro:'Trình duyệt có tên miền nhưng cần địa chỉ IP để kết nối. Máy phân giải DNS tìm câu trả lời và có thể giữ lại để dùng lần sau.',
steps:['Gửi tên miền tới máy phân giải DNS.','Nếu chưa có bản ghi hợp lệ, máy phân giải hỏi hệ thống DNS.','Lưu kết quả trong thời hạn TTL. Khi thời hạn hết, cần tra lại.'],
code:['hỏi tên → kiểm tra bộ đệm','nếu thiếu hoặc hết hạn → tra DNS','trả IP và giữ bản ghi theo TTL','chờ rồi hỏi lại cùng tên'],
detail:'Bộ đệm lưu một bản sao để trả lời nhanh. TTL là số giây bản ghi còn có thể được dùng trước khi cần truy vấn lại. Mỗi lần đọc không tự đặt lại thời hạn.\nTrong thực tế, nếu chưa biết gì về tên miền, máy phân giải có thể lần lượt hỏi máy chủ gốc, máy chủ tên miền cấp cao rồi máy chủ có thẩm quyền. Hình gộp các máy này thành một cụm và bỏ qua thời gian truyền.\nThử hỏi lại sau 29 giây rồi sau 30 giây. Quan sát số lần tra ra ngoài khi thời hạn đúng bằng 30 giây.',
quiz:['Hỏi lại sau 10 giây, TTL ban đầu là 30 giây. Bộ đệm giúp gì?',['Phải hỏi máy chủ gốc','Có thể dùng IP đã lưu','Tự động cấp một IP mới'],1,'Bản ghi còn hiệu lực 20 giây. Máy phân giải có thể trả ngay từ bộ đệm.'],
params:[sel('cache','Bộ đệm','Bật','Tắt'),{name:'wait',label:'Chờ (giây)',min:1,max:60,value:10,step:1}],
sim({cache,wait}){
 let hit=!cache&&wait<30,res=hit?30-wait:0
 let states=[
 [0,'Máy tính cần tìm địa chỉ IP của lab.example. Bộ đệm ban đầu trống.',0,0,0],
 [0,'Máy phân giải chưa có câu trả lời. Cần gửi truy vấn ra ngoài.',1,0,0],
 [1,'Máy phân giải gửi truy vấn bản ghi A của lab.example tới hệ thống DNS.',4,0,1],
 [1,'Hệ thống DNS trả về bản ghi A của lab.example với IP 192.0.2.8 và TTL 30 giây.',2,0,1],
 [2,cache?'Trả IP cho máy tính. Bộ đệm tắt nên máy phân giải không giữ bản ghi.':'Lưu bản ghi với TTL 30 giây và trả IP về máy tính.',3,cache?0:30,1],
 [3,`Sau ${wait} giây, máy tính hỏi lại. `+(cache?'Bộ đệm vẫn tắt.':hit?`Bản ghi còn hiệu lực ${res} giây.`:'TTL đã hết nên bản ghi cũ không còn dùng được.'),1,res,1],
 ...(!hit?[[1,'Phải hỏi lại hệ thống DNS để lấy bản ghi mới.',4,0,2],[1,'Máy phân giải nhận câu trả lời mới với thời hạn 30 giây.',2,0,2]]:[]),
 [2,hit?'Trả ngay IP 192.0.2.8 từ bộ đệm. Dùng lại kết quả không làm tăng TTL.':'Máy phân giải trả IP 192.0.2.8 sau lần tra thứ hai.'+(cache?'':' TTL bắt đầu lại từ 30 giây.'),3,hit?res:cache?0:30,hit?1:2]
 ]
 return states.map(([line,msg,pos,ttl,look],i)=>{
 const response=pos===2||pos===3,external=pos===2||pos===4
 let art=raised(12,56,496,79,'#d4dfb6','#94aa77',6,24)+tree(32,80,.58)+tree(114,127,.63)+tree(209,89,.72)+tree(406,79,.56)+tree(484,129,.6)
 +road(pos===3?219:105,pos===3?105:219,95,!external)+road(pos===4?301:413,pos===4?413:301,95,external)
 +lcd(66,91,1)+rack(260,88,1.04)+rack(452,84,.79)+rack(432,100,.84)
 +t(66,32,'Máy tính')+t(260,32,'Máy phân giải')+t(446,32,'Cụm DNS')
 +glide(mail([119,191,339,136,381][pos],94,.93,response?mint:amber),[0,-72,64,72,-75][pos])
 +tag(external?356:165,156,164,response?'192.0.2.8':'lab.example',response?jade:carbon)
 +path('M260 126v56','none',ink,2,'stroke-dasharray="4 5"')
 +raised(42,181,436,109,tile,'#c5a478',5,16)
 +t(67,214,'BỘ ĐỆM',15,mute,750,'start')+t(67,246,ttl?'lab.example  →  192.0.2.8':cache?'Đã tắt':i>=5?'Bản ghi hết hạn':'Chưa có bản ghi',19,ttl?jade:ink,700,'start')
 +box(67,264,265,10,'#d8cfb8',5)+box(67,264,265*ttl/30,10,mint,5)
 +dot(408,236,42,carbon)+dot(408,236,36,cream)+dot(408,236,31,'none','#d4c8ad',4)
 +`<circle cx="408" cy="236" r="31" fill="none" stroke="${jade}" stroke-width="5" stroke-dasharray="${194.8*ttl/30} 196" transform="rotate(-90 408 236)"/>`
 +t(408,232,'TTL',14,mute)+t(408,252,ttl+'s',20)
 return Object.assign(frame(art,line,msg,'Lần hỏi '+(i<5?1:2),'Tra ngoài '+look,i<5?'0 giây':'Sau '+wait+' giây'),{state:{pos,ttl,look,response,external}})
 })
}}
lessons[15]={
title:'TCP và truyền lại',
intro:'Nếu một phần dữ liệu bị mất, TCP biết cần gửi lại phần nào nhờ số thứ tự byte và thông báo xác nhận ACK.',
steps:['Số thứ tự chỉ byte đầu tiên của mỗi đoạn TCP.','ACK tích lũy chỉ byte tiếp theo còn thiếu trong chuỗi liên tục.','Khi hết thời gian chờ, gửi lại đoạn đầu tiên chưa được xác nhận.'],
code:['gửi ba đoạn, mỗi đoạn 100 byte','nhận → giữ các đoạn đã đến','ACK = byte kế tiếp còn thiếu','hết giờ → gửi lại đoạn còn thiếu'],
detail:'Trong ví dụ, byte đầu tiên được đánh số tương đối là 0. ACK 100 chứng tỏ máy nhận đã có tất cả byte từ 0 đến 99. Việc nhận thêm byte 200 đến 299 chưa thể lấp khoảng trống từ 100 đến 199.\nMáy nhận trong mô hình giữ lại đoạn đến sớm. Ngay khi lấp đủ khoảng trống, ACK có thể nhảy thẳng lên 300. Hình giả sử ACK không mất và chỉ minh họa truyền lại do hết thời gian chờ. TCP thực tế còn có các cơ chế phát hiện mất đoạn sớm hơn.\nThử làm mất đoạn đầu tiên và quan sát ACK.',
quiz:['Đã nhận byte 0–99 và 200–299. ACK tích lũy là bao nhiêu?',['100','200','300'],0,'Byte 100 là byte tiếp theo còn thiếu. ACK chưa thể vượt qua khoảng trống.'],
params:[sel('drop','Mất đoạn','Đoạn 2','Không mất','Đoạn 1','Đoạn 3')],
sim({drop}){
 let lost=[1,-1,0,2][drop],received=[false,false,false],frames=[],retry=0,ack=0;
 function make(line,msg,step=-1,phase=0){
 const firstGap=received.indexOf(false);ack=firstGap===-1?300:firstGap*100;
 let art=lcd(58,45,.88)+rack(457,47,.88)+t(58,103,'Bên gửi')+t(457,103,'Bên nhận')+
 tag(260,28,182,phase===4?'Hết giờ chờ':phase===5?'Truyền lại':'ACK '+ack,phase===4?rust:ack===300?jade:carbon)
 +road(389,130,70,phase===3)+path('M58 120v126M458 120v126','none','#938365',5)
 if(phase===3)art+=glide(mail(166,70,.84,mint),197)
 for(let j=0;j<3;j++){
 let y=132+53*j,miss=j===lost&&!received[j]&&(step>=j||retry),active=j===step;
 let bytes=j*100+'–'+(j*100+99);
 art+=road(107,409,y,active)+tag(60,y,99,bytes,active?amber:carbon,active?ink:cream)
 +tag(457,y,105,received[j]?'✓ '+bytes:miss?'Thiếu':'Chờ',received[j]?jade:miss?rust:'#657778')
 if(active&&phase!==3&&phase!==4){
 let mx=phase===1?172:phase===5?372:miss?260:377
 art+=glide(mail(mx,y,.9,phase===5?mint:amber),(phase===1||phase===5?115:172)-mx)
 }
 if(miss&&phase!==5&&!(active&&phase===1))art+=dot(260,y,18,rust)+t(260,y+8,'×',27,cream)
 }
 art+=t(12,287,'Dữ liệu',16,ink,600,'start')+arr(3,j=>tag(161+137*j,282,128,j*100+'–'+(j*100+99),!received[j]?'#daceb3':j*100<ack?jade:amber,received[j]&&j*100<ack?cream:ink))
 frames.push(Object.assign(frame(art,line,msg,'ACK '+ack,'Đã nhận '+received.filter(Boolean).length+'/3','Gửi lại '+retry),{state:{received:[...received],step,phase,lost,ack,retry}}))
 }
 make(0,'Ba đoạn TCP đã sẵn sàng. Mỗi nhãn ghi vị trí byte đầu và cuối của đoạn.')
 for(let j=0;j<3;j++){
 make(0,`Gửi đoạn ${j+1} mang các byte ${j*100}–${j*100+99}.`,j,1)
 if(j===lost){make(0,`Đoạn ${j+1} bị mất trên đường truyền. Máy nhận chưa thể xác nhận những byte này.`,j,2);continue}
 received[j]=true
 let hole=lost>=0&&lost<j
 make(1,hole?'Đoạn đến sớm được giữ lại (màu vàng) để chờ lấp khoảng trống.':'Đoạn đến đúng thứ tự. Vùng dữ liệu liên tục dài thêm 100 byte.',j,2)
 make(2,hole?`ACK vẫn là ${ack}. Các byte đến sau không thay thế được phần còn thiếu.`:`ACK ${ack} xác nhận tất cả byte từ 0 đến ${ack-1}.`,j,3)
 }
 if(lost>=0){
 make(3,`Hết giờ chờ. Đoạn bắt đầu tại byte ${ack} chưa được xác nhận.`,lost,4)
 retry++
 make(3,`Máy gửi truyền lại đoạn ${lost+1}.`,lost,5)
 received[lost]=true
 make(2,'Đã đủ byte 0–299. Máy nhận gửi ACK 300 để xác nhận cả chuỗi.',lost,3)
 }
 return frames
}}
// Bản đồ có 25 vị trí. Bit thứ i của walls bằng 1 nếu ô i bị khóa.
const up=[-5,1,5,-1],dir=['Lên','Phải','Xuống','Trái'],sign=['↑','→','↓','←'],
 at=i=>[44+i%5*58,45+Math.floor(i/5)*51],
 name=i=>'ABCDE'[i%5]+(1+Math.floor(i/5)),
 distance=(a,b)=>Math.abs(a%5-b%5)+Math.abs(Math.floor(a/5)-Math.floor(b/5)),
 walls0=[6,11,12,18,22,24].reduce((s,q)=>s+(1<<q),0),
 orders=[[1,0,3,2],[0,1,2,3],[3,2,1,0]],
 inside=(a,b)=>b>=0&&b<25&&distance(a,b)===1;
function robot(x,y,k){
 return g(x,y,k,oval(1,27,25,5)+box(-16,18,13,11,carbon,4,ink)+box(3,18,13,11,carbon,4,ink)
 +box(-22,6,44,12,mint,5,ink,2)+box(-14,4,28,19,metal,6,ink,2)
 +dot(0,15,4,'#fb8b38',ink,1.5)+path('M0 -20v-9','none',ink,3)+dot(0,-30,4,amber,ink,2)
 +box(-26,-15,52,16,amber,4,ink,1.8)+box(-22,-23,44,32,metal,10,ink,2)
 +box(-17,-17,34,20,carbon,8,ink,1.6)
 +box(-11,-12,5,10,'#79ffe3',2.5)+box(6,-12,5,10,'#79ffe3',2.5)
 +path('M-14 -19Q0 -22 12 -19','none','#fffddd',1.8))
}
function boulder(x,y,k=1){
 return g(x,y,k,oval(2,12,25,9)+path('M-21 -10L-11 -20L21 -20L13 -10Z','#9bb2ae','#3b5059',1.5)+path('M13 -10L21 -20V7L13 17Z','#314e5b','#223844',1.5)+box(-21,-10,34,27,carbon,2,'#253f4d',1.5)+path('M-15 -4L6 11M6 -4L-15 11','none','#8a9b9b',4))
}
function flag(x,y,k){
 return g(x,y,k,oval(0,18,15,5)+box(-12,12,23,7,carbon,3)+path('M-2 12v-34','none',ink,3)+path('M0 -20Q8 -22 19 -17L14 -11L19 -5Q7 -10 0 -6Z',p('coral'),'#933621',1.4)+dot(-2,-22,3,gold,ink))
}
function field({walls,start,goal,mode,here,trail=[],open=[],seen=[],agent=false,status=[],tested=-1}){
 const route=trail.length>1;
 let art=raised(6,10,307,273,carbon,ink,5,17)
 +arr(4,i=>dot(14+291*(i%2),18+256*Math.floor(i/2),3,metal))
 let front=''
 for(let i=0;i<25;i++){
  let [x,y]=at(i),block=(walls>>i)&1,active=here===i,waiting=open.includes(i),done=seen.includes(i),onPath=route&&trail.includes(i),focus=agent&&tested===i;
  let face=block?'#8c9d96':active||focus?amber:onPath?mint:waiting?'#fcd991':done?'#a6dccc':tile
  art+=raised(x-26,y-22,52,42,face,block?'#455a5e':'#a3895b',3,6)
  let top=block?boulder(x,y):'';
  if(!block&&waiting&&!active&&!route)top+=`<rect x="${x-21}" y="${y-17}" width="42" height="32" rx="5" fill="none" stroke="#835328" stroke-width="2" stroke-dasharray="5 4"/>`;
  if(done&&!onPath&&!active&&i!==start&&i!==goal)top+=g(x,y,.93,'<g transform="rotate(28)">'+oval(-6,3,4,8,jade)+oval(6,-4,4,8,jade)+'</g>')
  if(i===goal&&!active)top+=flag(x-3,y,.93)
  if(i===start&&!active)top+=dot(x,y,13,jade,'#edffe9',2)+t(x,y+6,'S',17,'white')
  if(active)top+=glide(robot(x,y-2,.8),agent&&route?at(start)[0]-x:0,agent&&route?at(start)[1]-y:0)
  if(agent&&i!==start&&status[i]!=null)top+=status[i]?t(x,y+8,sign[up.indexOf(i-start)],28,ink):dot(x+12,y-9,10,rust)+t(x+12,y-3,'×',18,cream)
  let changeGoal=mode===1,canEdit=i!==start&&i!==goal&&(!changeGoal||!block);
  if(canEdit)top=click(changeGoal?'goal':'walls',changeGoal?i:walls^(1<<i),(changeGoal?'Đặt đích ở ':block?'Bỏ vật cản ở ':'Thêm vật cản ở ')+name(i),top+box(x-28,y-24,56,49,'transparent'))
  front+=top
 }
 if(route){
  let d='M'+trail.map(i=>at(i).join(' ')).join('L');
  art+=path(d,'none','#efffcf',9)+path(d,'none',jade,5)+trail.map(i=>dot(...at(i),5,jade)).join('')
 }
 return art+front+arr(5,i=>t(44+i*58,305,'ABCDE'[i],16,mute)+t(321,50+i*51,i+1,15,mute))
}
function panel(top,content){
 return raised(329,10,183,273,tile,'#c4a16f',5,14)+box(329,10,183,43,carbon,12)+t(420,38,top,17,cream)+content
}
lessons[21]={
title:'Tác tử và hành động',
intro:'Một tác tử quan sát môi trường rồi chọn hành động. Với robot trong mê cung, trước tiên phải biết nó được phép bước tới đâu.',
steps:['Trạng thái ở đây là ô hiện tại của robot trên bản đồ cố định.','Thử lần lượt bốn hướng. Loại bước qua tường hoặc ra ngoài lưới.','Một hành động hợp lệ đưa robot đến một trạng thái mới.'],
code:['xét ô hiện tại','với mỗi hướng, tìm ô kế bên','loại ô bị chặn hoặc ngoài lưới','ghi lại các bước hợp lệ','thử đi theo hướng đã chọn'],
detail:'Nếu chỉ cần di chuyển trong một mê cung cố định, vị trí đủ để xác định các bước đi tiếp theo. Nếu robot có pin giới hạn hoặc cần chìa khóa, trạng thái còn phải lưu lượng pin hay việc đã nhặt chìa khóa.\nTrong hình, cột được đánh dấu từ A đến E. Hàng đếm từ trên xuống, bắt đầu ở 1. Nhấn vào ô cạnh robot để đặt hoặc bỏ vật cản rồi chọn hướng muốn thử.\nThử chặn cả bốn phía. Robot có thể nhận biết mình bị kẹt dù chưa có thuật toán tìm đường.',
quiz:['Robot ở giữa lưới. Chỉ ô phía trên bị chặn. Có mấy hướng hợp lệ?',['2 hướng','3 hướng','4 hướng'],1,'Có bốn hướng vuông góc. Bỏ hướng lên thì còn phải, xuống và trái.'],
params:[sel('move','Thử đi','Phải','Xuống','Trái','Lên'),hidden('walls',1<<7)],
sim({move,walls}){
 const start=12,selected=(move+1)%4,points=up.map(d=>start+d),target=points[selected],ok=points.map(q=>!(walls>>q&1));
 return Array.from({length:7},(_,i)=>{
 let done=i===6,here=done&&ok[selected]?target:start,n=Math.min(i,4),valid=ok.slice(0,n).filter(Boolean).length,st=[]
 if(!done)points.slice(0,n).forEach((q,j)=>st[q]=ok[j])
 let art=field({walls,start,here,agent:true,status:st,tested:i>0&&i<=4?points[i-1]:-1,trail:done&&here!==start?[start,target]:[]})
 +panel('Từ ô C3',arr(4,j=>box(340,65+j*42,160,35,j===i-1||i>=5&&j===selected?amber:'#efdfc5',7)+t(352,88+j*42,dir[j],16,ink,650,'start')+t(484,88+j*42,j>=n?'…':ok[j]?'✓ '+name(points[j]):'× Chặn',16,j>=n?mute:ok[j]?jade:rust,700,'end'))+tag(421,254,150,valid+' hướng mở',carbon))
 let msg=i===0?'Nhấn ô trống để đặt vật cản, nhấn vào vật cản để bỏ. Chọn hướng robot sẽ thử đi.':i<=4?`${dir[i-1]} tới ${name(points[i-1])}. `+(ok[i-1]?'Ô trống nên có thể đi.':'Vật cản chặn lối này.'):i===5?'Đã kiểm tra bốn hướng. Có '+valid+' bước hợp lệ.':ok[selected]?'Robot đi từ C3 đến '+name(target)+'. Đó là trạng thái mới.':'Hướng này bị chặn. Robot đứng yên ở C3.'
 return Object.assign(frame(art,i===0?0:i<=4?ok[i-1]?1:2:i===5?3:4,msg,'Ô '+name(here),'Đã xét '+n+'/4','Hợp lệ '+valid),{state:{start,here,status:st,tested:i>0&&i<=4?points[i-1]:-1,selected}})
 })
}}
function searchParams(which){
 const actions=sel('mode','Chạm ô','Đặt / bỏ chặn','Đặt đích')
 return [actions,...(which==='dfs'?[sel('order','Ưu tiên','Phải','Lên','Trái')]:[]),hidden('walls',walls0),hidden('goal',4)]
}
function search(which,{walls,order=0,goal,mode}){
 const start=20,dfs=which==='dfs',astar=which==='astar',f=[],neighbors=v=>orders[order].map(n=>v+up[n]).filter(q=>inside(v,q)&&!(walls>>q&1))
 let open=[start],seen=[],parent={},cost={[start]:0}
 const h=v=>distance(v,goal),score=v=>cost[v]+h(v)
 function push(line,msg,v,trail=[]){
 let list=dfs?[...open].reverse():[...open],count=seen.length,found=trail.length>0;
 let art=field({walls,start,goal,mode,here:v,open:dfs?[]:open,seen,trail})
 let sub=''
 if(found){
 sub=t(420,93,'Đường đi',19)+t(420,137,(trail.length-1)+' bước',23,jade)+t(420,174,name(start)+' → '+name(goal),18)
 +tag(420,245,149,'✓ Tới đích',jade)
 }else if(!list.length&&line===4){
 sub=t(420,126,'Không còn ô',17)+t(420,153,'để thử tiếp',17)+tag(420,239,139,'Bị chặn',rust)
 }else if(astar){
 sub=t(421,79,'Ô '+name(v),18,ink)+t(420,110,`f = ${cost[v]} + ${h(v)} = ${score(v)}`,18,jade)
 +path('M346 130h147','none','#b39366',1)+t(421,154,'Đợi xét',16,mute)
 +list.slice(0,3).map((q,k)=>t(420,181+27*k,name(q)+'   ·   f = '+score(q),16)).join('')+t(420,264,list.length>3?'+ '+(list.length-3)+' ô nữa':list.length?'Nhỏ nhất trước':'Trống',15,mute)
 }else{
 sub=t(420,79,dfs?'Đỉnh ở trên':'Đầu hàng',16,mute)
 +list.slice(0,4).map((q,k)=>tag(420,108+36*k,143,name(q)+'   ·   '+cost[q]+' bước',k?'#dfd1b6':amber,ink,16)).join('')
 +(!line?path('M348 149h146','none','#c7ad84',1)+t(420,178,'Điểm đầu   '+name(start),16,mute)+t(420,211,'Đích đến   '+name(goal),16,mute):'')
 +t(420,260,list.length>4?'+ '+(list.length-4)+' ô nữa':list.length?'Tổng '+list.length+' ô':'Trống',16,mute)
 }
 art+=panel(found?'Kết quả':astar?'A*  ·  g + h':dfs?'Ngăn xếp':'Hàng đợi',sub)
 f.push(Object.assign(frame(art,line,msg,'Đã xét '+count,'Đích '+name(goal),found?(trail.length-1)+' bước':'Ô '+name(v)),{state:{start,here:v,goal,list,open:[...open],seen:[...seen],trail,cost:{...cost},h:h(v),score:score(v),which}}))
 }
 push(0,dfs?'Chạm ô để sửa mê cung. S là điểm đầu. Thử đổi hướng ưu tiên để tìm đường khác.':'Chạm ô để sửa mê cung. S là điểm đầu. Dấu chân chỉ ô đã xét, màu vàng chỉ ô chờ.',start)
 if(dfs)seen.push(start)
 while(open.length){
 let v=dfs?open.at(-1):open.shift()
 if(!dfs)seen.push(v)
 if(v===goal){
 let trail=[v];while(trail[0]!==start)trail.unshift(parent[trail[0]])
 push(2,dfs?'Gặp đích. Đường đầu tiên có '+(trail.length-1)+' bước. Đổi hướng ưu tiên để so sánh.':'Đã tới đích. Truy ngược qua các ô cha để thấy đường ngắn nhất gồm '+(trail.length-1)+' bước.',v,trail)
 return f
 }
 if(dfs){
 let q=neighbors(v).find(q=>!seen.includes(q))
 if(q===undefined){
 open.pop()
 if(open.length)push(4,'Ô '+name(v)+' không còn lối mới. Lấy nó khỏi ngăn xếp và quay lui về '+name(open.at(-1))+'.',open.at(-1))
 }else{
 parent[q]=v;cost[q]=cost[v]+1;open.push(q);seen.push(q)
 push(3,'Từ '+name(v)+', đi sâu đến '+name(q)+' và đẩy ô này lên đỉnh ngăn xếp.',q)
 }
 }else{
 let added=[]
 for(let q of neighbors(v)){
 if(seen.includes(q)||cost[q]!=null&&cost[q]<=cost[v]+1)continue
 cost[q]=cost[v]+1;parent[q]=v;added.push(name(q));if(!open.includes(q))open.push(q)
 }
 if(astar)open.sort((a,b)=>score(a)-score(b)||h(a)-h(b))
 push(added.length?3:1,(astar?`Chọn ${name(v)} có f = ${score(v)} nhỏ nhất. `:`Lấy ${name(v)} ở đầu hàng, cách điểm xuất phát ${cost[v]} bước. `)+(added.length?(astar?'Cập nhật ':'Thêm ')+added.join(', ')+(astar?'.':' vào cuối hàng.'):'Không thêm ô nào.'),v)
 }
 }
 push(4,'Đã xét hết các ô có thể tới. Hãy dỡ một vật cản hoặc đặt đích khác.',seen.at(-1))
 return f
}
lessons[22]={
title:'Tìm theo chiều rộng (BFS)',
intro:'Giống gợn sóng lan ra quanh một điểm, BFS xét hết các ô gần trước khi chuyển sang lớp xa hơn.',
steps:['Đánh dấu ô đầu tiên và đưa vào hàng đợi.','Lấy ô đầu hàng. Thêm ô kề chưa thấy vào cuối hàng.','Dừng khi lấy được đích. Nếu mỗi bước cùng giá, đường tìm được ngắn nhất.'],
code:['hàng = [ô xuất phát]','lấy ô đầu hàng','nếu là đích → dựng đường đi','xếp ô mới vào cuối hàng, ghi ô cha','hết hàng → không có đường'],
detail:'Hàng đợi tuân theo nguyên tắc vào trước ra trước. Vì các ô kề luôn được thêm vào cuối, toàn bộ ô cách điểm đầu hai bước sẽ được lấy ra trước ô cách ba bước. Mỗi ô được đánh dấu ngay khi vào hàng để tránh xếp trùng.\nRobot đánh dấu ô đang xét, không nhất thiết di chuyển giữa hai ô liền nhau khi thuật toán đang tìm. Đường nối khi kết thúc mới là đường robot cần đi.\nNhấn vào các ô trống để chắn đường tới lá cờ. Thử tạo mê cung không có lối ra.',
quiz:['Ô cách 3 bước có được lấy khỏi hàng trước ô cách 2 bước không?',['Có, nếu gần lá cờ','Có, nếu ở đầu một hàng ngang','Không, BFS xét xong lớp 2 trước'],2,'Các ô của lớp 3 được xếp cuối hàng khi đang xét lớp 2 nên phải đợi các ô lớp 2 đã có trong hàng.'],
params:searchParams('bfs'),sim:p=>search('bfs',p)}
lessons[23]={
title:'Tìm theo chiều sâu (DFS)',
intro:'DFS đi theo một nhánh cho đến khi gặp đích hoặc hết lối mới. Khi gặp ngõ cụt, thuật toán lùi lại để thử hướng khác.',
steps:['Đặt ô bắt đầu lên ngăn xếp và đánh dấu đã thăm.','Chọn ô kề chưa thăm theo thứ tự ưu tiên. Đưa ô mới lên đỉnh.','Nếu hết lối mới, bỏ ô trên đỉnh và quay về ô trước.'],
code:['ngăn_xếp = [ô xuất phát]','xem ô trên đỉnh','nếu là đích → trả về nhánh này','có ô mới → đẩy lên đỉnh','hết lối mới → bỏ đỉnh, quay lui'],
detail:'Hình dung một chồng đĩa. Đĩa đặt lên cuối cùng được lấy xuống trước. Ngăn xếp lưu đường đi hiện tại theo đúng quy tắc này, giúp DFS trở lại điểm rẽ gần nhất còn lối chưa xét.\nĐổi ưu tiên để thử ba thứ tự. Phải → lên → trái → xuống. Lên → phải → xuống → trái. Trái → xuống → phải → lên. Đích có thể giống nhau nhưng đường đi rất khác.\nVới bản đồ ban đầu, so số bước tìm được khi ưu tiên phải và khi ưu tiên lên. DFS không bảo đảm đường ngắn nhất.',
quiz:['Đường đầu tiên DFS tìm được có luôn ngắn nhất?',['Không, nó có thể đi sâu vào nhánh dài','Có, vì mỗi ô chỉ thăm một lần','Có, nếu không đi chéo'],0,'Thứ tự ưu tiên có thể đưa DFS vòng xa trước khi nó kịp thử một lối tắt.'],
params:searchParams('dfs'),sim:p=>search('dfs',p)}
lessons[24]={
title:'A* và ước lượng khoảng cách',
intro:'Để tìm đường, A* cân nhắc cả quãng đã đi và quãng dự đoán còn lại. Robot chọn ô có tổng chi phí ước tính nhỏ nhất.',
steps:['g là chi phí đã đi từ điểm đầu đến ô đang xét.','h là số bước ngang và dọc còn lại nếu bỏ qua vật cản.','Chọn ô có f = g + h nhỏ nhất. Cập nhật ô kề khi tìm thấy đường tốt hơn.'],
code:['đặt g(ô đầu) = 0','lấy ô có f = g + h nhỏ nhất','nếu là đích → dựng đường đi','giảm g của ô kề nếu tìm đường tốt hơn','hết ô chờ → không có đường'],
detail:'Trong lưới bốn hướng, mỗi bước tốn 1. Khoảng cách Manhattan là tổng độ lệch hàng và cột. Ví dụ từ A5 đến E1, cần ít nhất 4 bước ngang và 4 bước dọc. Tường chỉ có thể làm hành trình dài hơn.\nƯớc lượng này nhất quán nên khi lấy đích ra khỏi danh sách chờ, A* đã tìm được đường ngắn nhất. Nếu hai ô cùng f, mô phỏng ưu tiên ô có h nhỏ hơn.\nChuyển sang đặt đích và nhấn một ô trống. So số ô đã xét với BFS trên cùng bản đồ.',
quiz:['Ô A có g = 2, h = 4. Ô B có g = 4, h = 1. A* chọn ô nào?',['Ô A','Ô B','Cả hai bằng nhau'],1,'A có f = 6, B có f = 5. Dù g của B lớn hơn, tổng chi phí dự kiến của B thấp hơn.'],
params:searchParams('astar'),sim:p=>search('astar',p)}
function pawn(x,y,k,max){
 let a=max?sky:p('coral')
 return g(x,y,k,oval(0,24,21,5)+path('M-4 -4Q-6 10 -14 13H14Q6 10 4 -4Z',a,ink,1.7)+box(-17,12,34,8,a,4,ink,1.6)+box(-20,18,40,6,a,3,ink,1.6)+box(-10,-7,20,6,a,3,ink,1.6)+dot(0,-14,11,a,ink,1.7)+dot(-3,-18,3,'#fffcd4ab'))
}
lessons[25]={
title:'Minimax trong trò chơi',
intro:'Bạn muốn đạt điểm cao, còn đối thủ muốn hạ điểm của bạn. Minimax tính ngược từ kết quả cuối để tìm nước đi bảo đảm nhất.',
steps:['Các lá là điểm của người chơi MAX khi ván đấu kết thúc.','Ở mỗi nhánh, đối thủ MIN chọn kết quả nhỏ nhất.','MAX so sánh hai kết quả đã tính và chọn giá trị lớn hơn.'],
code:['đọc các điểm ở lá','trái = min(a, 5)','phải = min(b, 9)','gốc = max(trái, phải)','chọn nhánh đạt giá trị gốc'],
detail:'Mô hình giả định hai người chơi biết toàn bộ trạng thái, thay nhau ra quyết định, không có yếu tố ngẫu nhiên và lợi ích đối lập. Bởi vậy, MAX phải dự tính rằng MIN sẽ luôn tìm cách làm điểm của MAX nhỏ nhất.\nỞ ví dụ ban đầu, điểm 9 rất hấp dẫn nhưng đi sang phải cho phép MIN ép điểm về 2. Đi bên trái bảo đảm đạt ít nhất 3.\nThay b bằng 4 rồi tính lại từ các lá. Nếu hai nhánh bằng nhau, chọn bên nào cũng giữ được mức bảo đảm đó.',
quiz:['Hai nhánh MIN có lá (3, 5) và (2, 9). MAX nên đi đâu?',['Phải để lấy 9','Hai bên như nhau','Trái để bảo đảm 3'],2,'MIN chọn 3 ở nhánh trái và 2 ở nhánh phải. MAX chọn giá trị lớn hơn trong hai giá trị đó.'],
params:[{name:'a',label:'Lá a',min:0,max:9,step:1,value:3},{name:'b',label:'Lá b',min:0,max:9,step:1,value:2}],
sim({a,b}){
 let leaves=[a,5,b,9],m=[Math.min(a,5),Math.min(b,9)],best=Math.max(...m),tie=m[0]===m[1],
 choice=tie?'Cả hai':m[0]>m[1]?'Trái':'Phải'
 return ['Đọc bốn điểm ở hàng dưới cùng. Tất cả đều được tính theo góc nhìn của MAX.',`Bên trái, MIN chọn giá trị nhỏ hơn giữa ${a} và 5. Kết quả là ${m[0]}.`,`Bên phải, MIN chọn giá trị nhỏ hơn giữa ${b} và 9. Kết quả là ${m[1]}.`,`MAX so sánh ${m[0]} và ${m[1]}. Điểm bảo đảm là ${best}.`,tie?'Cả hai nhánh đều bảo đảm cùng số điểm. MAX có thể chọn bên nào cũng được.':`Chọn nhánh ${choice.toLowerCase()}. Dù đối thủ đáp lại ra sao, MAX cũng được ít nhất ${best} điểm.`].map((msg,i)=>{
 let art='',node=(x,y,value,max)=>{
 let bg=max?sky:p('coral')
 return raised(x-69,y-28,138,54,tile,'#a77d4a',5,12)+pawn(x-47,y,.73,max)+t(x-9,y+6,max?'MAX':'MIN',17,max?azure:rust)+dot(x+40,y,20,value==null?'#e4d7be':bg,ink,1.3)+t(x+40,y+7,value??'?',20)
 }
 for(let j=0;j<2;j++){
 let x=130+260*j,chosen=i>=3&&m[j]===best
 art+=path(`M260 58L${x} 120`,'none',chosen?jade:'#aa9075',chosen?7:3)
 +tag(x+(j?-8:8),77,85,j?'Phải':'Trái',chosen?jade:carbon)
 for(let k=0;k<2;k++){
 let q=j*2+k,lx=65+q*130,keep=i>j&&leaves[q]===m[j],on=keep&&(i<4||chosen)
 art+=path(`M${x} 154L${lx} 226`,'none',on?jade:'#aa9075',on?6:3)
 +raised(lx-43,214,86,57,on?mint:tile,on?jade:'#ad916b',5,13)+t(lx,251,leaves[q],27)+t(lx,300,['a','Cố định','b','Cố định'][q],16,mute)
 if(keep)art+=dot(lx+32,219,12,jade)+t(lx+32,225,'✓',16,'white')
 }
 art+=node(x,139,i>j?m[j]:null,false)
 }
 art+=node(260,38,i>2?best:null,true)
 return Object.assign(frame(art,i,msg,'Trái '+(i>0?m[0]:'?'),'Phải '+(i>1?m[1]:'?'),'MAX '+(i>2?best:'?')),{state:{leaves,m,best,tie,choice}})
 })
}}
// Phân tích định lượng. Giữ giả thiết của mỗi bài ngay cạnh phép tính để người đọc có thể tự kiểm chứng.
const extensions={
11:[
 'Phân tích kích thước. Giả sử HTTP tạo 960 byte dữ liệu ứng dụng. TCP không tùy chọn thêm 20 byte và IPv4 không tùy chọn thêm 20 byte. Khung Ethernet II không gắn thẻ có 14 byte đầu khung và 4 byte FCS để kiểm tra lỗi. Tổng cộng 960 + 20 + 20 + 14 + 4 = 1.018 byte, chưa tính phần đồng bộ và khoảng cách giữa khung. Hiệu suất tải hữu ích của khung là 960/1.018 ≈ 94,3%.',
 'Tự kiểm tra. Liên kết cho phép gói IP tối đa 1.500 byte (MTU). Một đoạn TCP có thể chở tối đa bao nhiêu byte dữ liệu với các giả thiết trên? Trừ hai phần đầu TCP và IP được 1.460 byte. Phần đầu Ethernet nằm ngoài giới hạn MTU này nên không trừ thêm 18 byte.'
],
12:[
 'Phân tích lưu lượng. Giả sử có 8 cổng đang chuyển tiếp trong cùng VLAN. A gửi cho B khi bảng trống. Phát tràn tạo 7 bản sao trên các cổng ra. Sau khi B trả lời, cả hai địa chỉ đều đã được học. Mỗi khung tiếp theo từ A đến B chỉ cần 1 bản sao. Với 100 khung từ A đến B, trong đó B phản hồi ngay sau khung đầu, tổng số bản sao chiều A gửi là 7 + 99 = 106.',
 'Tự kiểm tra. Nếu không có khung nào từ B và bảng ban đầu trống, 100 khung trên tạo bao nhiêu bản sao? Có 100 × 7 = 700 bản. Phép tính giả sử bảng không hết hạn, không có cổng bị khóa và không có cơ chế hạn chế phát tràn.'
],
13:[
 'Phân tích theo bit. Mặt nạ /23 là 255.255.254.0. Phép AND giữa địa chỉ và mặt nạ đưa 192.168.1.10 về 192.168.0.0 nhưng đưa 192.168.2.20 về 192.168.2.0. Với /22, mặt nạ 255.255.252.0 đưa cả hai về 192.168.0.0. Kết quả khớp với thao tác so tiền tố.',
 'Tự kiểm tra. Một mạng /22 chứa bao nhiêu địa chỉ? Có 32 − 22 = 10 bit cho phần máy, tức 2¹⁰ = 1.024 địa chỉ. Trong một mạng LAN IPv4 thông thường, bỏ địa chỉ mạng và địa chỉ quảng bá còn 1.022 địa chỉ cho giao diện. Quy tắc trừ hai không áp dụng máy móc cho liên kết /31 và tuyến /32.'
],
14:[
 'Phân tích độ trễ. Gọi h là tỉ lệ truy vấn trúng bộ đệm. Giả sử một lần trúng mất 4 ms và một lần trượt mất tổng cộng 84 ms. Với h = 0,8, độ trễ trung bình là 0,8 × 4 + 0,2 × 84 = 20 ms. Đây là kịch bản thời gian riêng để tính kỳ vọng, không phải số đo của hình.',
 'Tự kiểm tra. Muốn độ trễ trung bình tối đa 12 ms thì h cần đạt bao nhiêu? Từ 4h + 84(1 − h) ≤ 12 suy ra h ≥ 0,9. TTL dài có thể giúp tăng tỉ lệ trúng nhưng cũng kéo dài thời gian mà một địa chỉ vừa thay đổi còn được trả về.'
],
15:[
 'Phân tích hiệu suất. Mô hình mất đoạn thứ hai truyền 3 × 100 byte ban đầu và thêm 100 byte khi truyền lại. Máy nhận thu đủ 300 byte hữu ích. Tỉ lệ dữ liệu hữu ích trên tải TCP gửi đi là 300/400 = 75%, chưa tính tiêu đề và ACK. Nếu tính tốc độ hữu ích, còn phải chia 300 byte cho tổng thời gian, kể cả lúc chờ.',
 'Tự kiểm tra. Bắt đầu đánh số tại byte 1.000. Nếu nhận được các đoạn 1.000–1.099 và 1.200–1.299 thì ACK lần lượt là bao nhiêu? Cả hai đều báo 1.100. Sau khi lấp khoảng trống, ACK nhảy lên 1.300. Tùy chọn SACK có thể báo thêm vùng dữ liệu đã nhận phía sau chỗ trống.'
],
21:[
 'Mô hình hình thức. Với tập trạng thái S, tập hành động hợp lệ A(s) và phép chuyển T(s,a), một bài toán tìm kiếm còn cần ô đầu, điều kiện đích và chi phí mỗi bước. Nếu bản đồ 5 × 5 có một vật cản, có 24 vị trí hợp lệ. Mỗi vị trí có tối đa 4 hành động nhưng các ô sát biên thường có ít hơn.',
 'Tự kiểm tra. Nếu robot có thêm 6 mức pin từ 0 đến 5 và 2 trạng thái chìa khóa, cần biểu diễn tối đa bao nhiêu trạng thái? Tích 24 × 6 × 2 = 288 là cận trên. Không phải tổ hợp nào cũng có thể tới được từ trạng thái đầu. Nếu hai lần ghé cùng ô còn lượng pin khác nhau, đánh dấu chỉ theo tọa độ có thể bỏ sót lời giải.'
],
22:[
 'Phân tích độ phức tạp. Với danh sách kề, mỗi đỉnh vào hàng đợi tối đa một lần, mỗi cạnh vô hướng được đọc tối đa hai lần. Thời gian là O(V + E), bộ nhớ phụ O(V), với V là số đỉnh và E là số cạnh. Trên lưới bốn hướng, E không vượt quá 2V.',
 'Tự kiểm tra. Trên lưới trống 5 × 5, có 25 đỉnh và 5 × 4 + 5 × 4 = 40 cạnh vô hướng. Trên bản đồ ban đầu, BFS lấy 13 ô khỏi hàng và tìm đường 8 bước. Vì sao hai con số khác nhau? Ô được xét có thể thuộc nhiều nhánh, còn đường kết quả chỉ giữ chuỗi ô cha nối đến đích.'
],
23:[
 'Phân tích chi phí. Với danh sách kề và con trỏ ghi vị trí đang xét của mỗi đỉnh, DFS đánh dấu toàn cục chạy trong O(V + E) thời gian và O(V) bộ nhớ phụ. Mỗi ô ở đây chỉ có bốn hướng. Ngăn xếp lưu nhánh đang đi, còn tập đã thăm lưu cả những ô đã bị lấy khỏi ngăn xếp.',
 'Tự kiểm tra. Bản đồ ban đầu ưu tiên phải cho đường 10 bước và thăm 12 ô. Ưu tiên lên cho đường 8 bước và thăm 9 ô. Đường đầu dài hơn đường ngắn nhất (10 − 8)/8 = 25%. Quay lui ở C4 loại ô này khỏi đường đang dựng, nhưng ô vẫn được tính vào tổng số đã thăm.'
],
24:[
 'Điều kiện tối ưu. Ước lượng h nhất quán nếu h(u) ≤ c(u,v) + h(v) trên mọi cạnh và h(đích) = 0. Với mỗi bước có giá 1, khoảng cách Manhattan giảm tối đa 1 nên thỏa điều kiện này. Khi h luôn bằng 0, A* trở thành tìm kiếm theo chi phí đều.',
 'Tự kiểm tra. Cho phép đi chéo với giá 1. Từ A1 tới B2, Manhattan cho giá trị 2, trong khi đi chéo chỉ tốn 1. Lúc này h có thể vượt chi phí thật. Thay bằng max(|Δhàng|, |Δcột|) để có cận dưới phù hợp. Trong mô phỏng bốn hướng, A* xét 12 ô và BFS xét 13 ô trên bản đồ ban đầu, cả hai đều trả về 8 bước.'
],
25:[
 'Phân tích cắt tỉa alpha–beta. Xét nhánh trái trước thì MAX đã bảo đảm α = 3. Ở nhánh phải, sau khi thấy lá 2, MIN có thể ép kết quả còn nhiều nhất β = 2. Vì β ≤ α, có thể bỏ qua lá 9. Giá trị gốc vẫn là 3 nhưng chỉ cần đánh giá 3 trong 4 lá. Mô phỏng hiển thị đủ cây để bạn kiểm tra.',
 'Tự kiểm tra. Nếu đổi b thành 4 thì có thể bỏ lá 9 theo lập luận trên không? Không, vì 4 > 3 và một lá còn lại nhỏ hơn 3 có thể đảo kết quả. Với hệ số phân nhánh b và độ sâu d, cây đầy đủ có bᵈ lá. Hiệu quả cắt tỉa phụ thuộc mạnh vào thứ tự xét nước đi.'
]}
for(const id of Object.keys(extensions))lessons[id].detail+='\n'+extensions[id].join('\n')

// Mỗi khung lưu một bản sao độc lập. Việc tua lùi giữ nguyên hàng đợi và các giá trị tạm.
const lessonFrame=(line,msg,state,...stats)=>({line,msg,state,stats})
const number=(name,label,min,max,value)=>({name,label,min,max,value,step:1})
lessons[40]={
title:'Định tuyến với Dijkstra',
intro:'Các bộ định tuyến cùng biết sơ đồ liên kết. Từ A tới D, chặng nào nên đi trước để tổng chi phí tuyến nhỏ nhất?',
steps:['Đặt d(A) = 0, các nút khác tạm mang giá trị vô cùng.','Chốt nút chưa xét có d nhỏ nhất. Thử cải thiện chi phí tới từng láng giềng.','Khi D được chốt, lần theo các nút cha để tìm tuyến.'],
code:['d[A] = 0, còn lại = ∞','u = nút chưa chốt có d nhỏ nhất','mới = d[u] + w(u, v)','nếu mới < d[v] → sửa d[v] và cha[v]','truy ngược từ D về A'],
detail:'Với định tuyến trạng thái liên kết, các bộ định tuyến trao đổi thông tin để xây dựng sơ đồ có trọng số, rồi mỗi bộ định tuyến tính cây đường đi ngắn nhất từ chính nó. OSPF sử dụng cách tiếp cận này. Bài minh họa rút gọn bốn nút, liên kết hai chiều cùng giá và chỉ tìm một đích D. Tổng chi phí là tổng trọng số, không nhất thiết bằng thời gian truyền.\nBất biến quan trọng là khi chọn một nút có d nhỏ nhất trong tập chưa chốt, d của nó đã tối ưu. Mọi đường vòng qua một nút chưa chốt khác đều tốn ít nhất từng ấy vì các trọng số không âm. Nếu gặp cạnh âm, lập luận này không còn đúng.\nVí dụ. A–B giá 2, A–C giá 6, B–C giá 1, B–D giá 7 và C–D giá 2. Chốt A rồi B làm d(C) giảm từ 6 xuống 3. Lúc này d(D) = 9, nhưng sau khi chốt C, d(D) giảm còn 5. Tuyến là A → B → C → D. Bảng chuyển tiếp tại A chỉ cần ghi B là chặng kế tiếp cho đích D.\nThử tăng giá B–C lên 5. Qua B đến C tốn 7, cao hơn nối trực tiếp A–C. Tuyến tốt nhất lúc đó đi qua C với giá 8. Bản minh họa quét tuyến tính để lấy nút nhỏ nhất, tổng thời gian O(V² + E). Dùng danh sách kề và hàng đợi ưu tiên dạng đống nhị phân có thể đạt O((V + E) log V).',
quiz:['A–B = 2, A–C = 6, B–C = 1. Sau khi chốt A rồi B, d(C) bằng bao nhiêu?',['6','3','1'],1,'Đi qua B tốn 2 + 1 = 3, rẻ hơn đường trực tiếp có giá 6.'],
params:[number('bc','Giá B–C',1,9,1),number('bd','Giá B–D',1,9,7)],
sim({bc,bd}){
 const edges=[[0,1,2],[0,2,6],[1,2,bc],[1,3,bd],[2,3,2]],nodes='ABCD',dist=[0,Infinity,Infinity,Infinity],parent=[],closed=[],out=[]
 const record=(line,msg,v=0,edge=-1,path=[])=>out.push(lessonFrame(line,msg,{edges,dist:[...dist],parent:[...parent],closed:[...closed],v,edge,path},'Đã chốt '+closed.length+'/4','d(D) = '+(isFinite(dist[3])?dist[3]:'∞')))
 record(0,'A là nguồn. Kéo bộ chỉnh giá của liên kết B–C hoặc B–D rồi thử lại.')
 while(closed.length<4){
 const u=[0,1,2,3].filter(v=>!closed.includes(v)).sort((a,b)=>dist[a]-dist[b]||a-b)[0]
 closed.push(u)
 record(1,`Chốt ${nodes[u]} với chi phí ${dist[u]}, nhỏ nhất trong các nút chưa chốt.`,u)
 if(u===3)break
 edges.forEach(([s,t,w],j)=>{
 if(s!==u&&t!==u)return
 const v=s===u?t:s
 if(closed.includes(v))return
 const proposed=dist[u]+w,old=dist[v]
 if(proposed<old){
 dist[v]=proposed;parent[v]=u
 record(3,`Qua ${nodes[u]} tốn ${dist[u]} + ${w} = ${proposed}. Hạ d(${nodes[v]}) từ ${isFinite(old)?old:'∞'} xuống ${proposed}.`,u,j)
 }else record(2,`Qua ${nodes[u]} tốn ${dist[u]} + ${w} = ${proposed}. Giữ d(${nodes[v]}) = ${old} vì đã có tuyến tốt bằng hoặc hơn.`,u,j)
 })
 }
 const route=[3];while(route[0]!==0)route.unshift(parent[route[0]])
 record(4,'Tuyến '+route.map(j=>nodes[j]).join(' → ')+' tốn '+dist[3]+'. Chặng tiếp theo tại A là '+nodes[route[1]]+'.',3,-1,route)
 return out
}}
lessons[41]={
title:'Cửa sổ tắc nghẽn TCP',
intro:'Gửi càng nhiều có luôn nhanh hơn? Cửa sổ tắc nghẽn cwnd giới hạn lượng dữ liệu đang trên đường mà chưa được xác nhận.',
steps:['Mỗi vòng tương ứng một thời gian khứ hồi RTT. Khởi động chậm tăng cửa sổ gần gấp đôi.','Chạm ngưỡng ssthresh thì tăng khoảng 1 MSS mỗi RTT.','Khi hết giờ chờ, hạ ngưỡng và bắt đầu lại với 1 MSS.'],
code:['cwnd = 1, ssthresh = ngưỡng đầu','nếu hết giờ chờ','  ngưỡng = max(2, lượng đang gửi / 2)','  cwnd = 1','nếu ACK đủ → tăng theo pha'],
detail:'Mô hình rời rạc lấy mẫu sau mỗi thời gian khứ hồi (RTT). Dùng MSS, lượng dữ liệu tối đa mỗi đoạn, làm đơn vị cửa sổ. Giả sử bên gửi luôn có dữ liệu, giới hạn cửa sổ nhận đủ lớn, mỗi ACK xác nhận một đoạn và không có mất gói ngoài lần hết thời gian chờ được chọn. Số đoạn đang bay bằng cwnd tại lúc giả lập sự cố.\nTrong khởi động chậm, mỗi ACK làm cửa sổ tăng xấp xỉ 1 MSS nên một RTT có thể làm cwnd tăng gấp đôi. Đến ngưỡng, trong pha tránh tắc nghẽn, mỗi ACK tăng xấp xỉ 1/cwnd MSS. Sau một RTT ta tăng khoảng 1 MSS. Mô phỏng chặn bước nhân đôi tại ngưỡng, làm tròn ngưỡng xuống theo đơn vị MSS.\nVí dụ. Đặt ngưỡng 8 và chọn hết giờ ở vòng thứ 6. Kích thước lần lượt là 1, 2, 4, 8, 9, 10 rồi trở lại 1 MSS với ngưỡng mới 5 MSS. Một vòng có cwnd = 10, MSS = 1.460 byte và RTT = 40 ms có thể đạt xấp xỉ 10 × 1.460 × 8 / 0,04 = 2,92 Mbit/s khi chỉ bị giới hạn bởi cửa sổ.\nTự kiểm tra. Nếu RTT tăng gấp đôi mà cửa sổ giữ nguyên thì tốc độ ước lượng giảm còn 1,46 Mbit/s. Mô hình dạy nguyên lý TCP cổ điển theo RFC 5681. Nó không mô phỏng phục hồi nhanh bằng ACK trùng, chính sách cửa sổ đầu của từng hệ điều hành hay thuật toán CUBIC.',
quiz:['Khi hết giờ chờ với 10 MSS đang bay, ngưỡng mới và cwnd là bao nhiêu?',['10 và 5 MSS','5 và 5 MSS','5 và 1 MSS'],2,'Ngưỡng giảm còn nửa lượng đang bay, tức 5 MSS. Hết giờ chờ làm cwnd trở lại 1 MSS trong mô hình này.'],
params:[number('limit','Ngưỡng đầu',2,10,8),number('loss','Sự cố vòng',3,9,6)],
sim({limit,loss}){
 let cwnd=1,threshold=limit
 const out=[],history=[]
 const add=(line,msg,i,phase)=>{
 history.push(cwnd);out.push(lessonFrame(line,msg,{i,threshold,cwnd,history:[...history],phase},'Vòng '+i,'cwnd '+cwnd,'Ngưỡng '+threshold))
 }
 add(0,'Bắt đầu với 1 MSS. Kéo cờ đỏ để chọn vòng hết thời gian chờ.',0,'Khởi đầu')
 for(let i=1;i<=11;i++){
 const old=cwnd
 if(i===loss){
 threshold=Math.max(2,Math.floor(old/2));cwnd=1
 add(3,`Hết giờ chờ với ${old} MSS đang bay. Đặt ngưỡng mới là ${threshold} MSS rồi thu cwnd về 1 MSS.`,i,'Hết giờ chờ')
 }else if(cwnd<threshold){
 cwnd=Math.min(threshold,cwnd*2)
 add(4,`Khởi động chậm. Từ ${old} lên ${cwnd} MSS${cwnd===threshold?', vừa chạm ngưỡng.':'.'}`,i,'Khởi động chậm')
 }else{
 cwnd++
 add(4,`Tránh tắc nghẽn. Sau một RTT không mất đoạn, cửa sổ tăng từ ${old} lên ${cwnd} MSS.`,i,'Tránh tắc nghẽn')
 }
 }
 return out
}}
lessons[42]={
title:'Quyết định Markov và Bellman',
intro:'Robot lấy ngay 4 điểm hay thử giành 10 điểm? Nếu thử thất bại, robot mất 1 điểm và phải quyết định lại.',
steps:['Hành động dừng cho 4 điểm rồi kết thúc. Thử có xác suất p nhận 10 điểm rồi kết thúc.','Nếu trượt, quay lại S. Nhân giá trị tương lai với hệ số γ.','Lặp phương trình Bellman và chọn giá trị lớn hơn.'],
code:['V₀(S) = 0','Q(dừng) = 4','Q(thử) = 10p + (1−p)(−1 + γV)','V mới = max(4, Q(thử))','lặp tới khi đủ gần giá trị tối ưu'],
detail:'Một quá trình quyết định Markov (MDP) gồm các trạng thái, hành động, xác suất chuyển, phần thưởng và hệ số chiết khấu γ. Tính Markov đòi hỏi phân phối của bước kế tiếp chỉ phụ thuộc vào trạng thái và hành động hiện tại. Ví dụ này có một trạng thái quyết định S và hai đích kết thúc có giá trị tương lai bằng 0.\nBắt đầu ở V₀ = 0. Mỗi lượt lặp thay V bằng giá trị tốt nhất của hai hành động. Đây là tính kỳ vọng, không rút ngẫu nhiên một ván cụ thể. Với p = 0,4 và γ = 0,9, lượt đầu Q(thử) = 4 − 0,6 = 3,4 nên V₁ = 4. Lượt hai, Q(thử) = 4 + 0,6 × (−1 + 0,9 × 4) = 5,56. Khi còn thêm cơ hội, quyết định tối ưu có thể đổi.\nNếu luôn thử thì V = 10p + (1 − p)(−1 + γV). Giải phương trình được V = (11p − 1)/(1 − γ(1 − p)). So giá trị này với 4 để biết chính sách tối ưu. Với thông số trên, thử cho khoảng 7,39 điểm. Toán tử cập nhật là ánh xạ co với hệ số không vượt quá γ < 1 nên dãy hội tụ.\nTự kiểm tra. Đặt p = 0,1 và γ = 0,9. Giá trị luôn thử chỉ khoảng 0,53, nên dừng là tối ưu. Thử thay đổi γ để xem tác động của việc trì hoãn phần thưởng. Mô phỏng giữ độ chính xác khi tính, chỉ làm tròn số hiển thị.',
quiz:['p = 0,4 và V₀ = 0. Sau lần cập nhật Bellman đầu, V₁ bằng bao nhiêu?',['4','3,4','10'],0,'Thử cho kỳ vọng 0,4 × 10 + 0,6 × (−1) = 3,4. Dừng được 4 nên V₁ = 4.'],
params:[number('prob','p (%)',0,100,40),number('gamma','γ (%)',0,99,90)],
sim({prob,gamma}){
 const p=prob/100,g=gamma/100,fmt=x=>x.toFixed(2).replace('.',','),opt=Math.max(4,(11*p-1)/(1-g*(1-p)))
 let v=0,out=[]
 function add(line,msg,i,q,prev,action){
 out.push(lessonFrame(line,msg,{v,prev,opt,i,q,action},'Lượt '+i,(line===4?'V* '+fmt(opt):'V '+fmt(v)),'p '+prob+'%'))
 }
 add(0,'Robot đứng tại S. Kéo nút xác suất để thay đổi rủi ro của hành động thử.',0,null,0,'Chưa chọn')
 for(let i=1;i<=12;i++){
 const prev=v,q=10*p+(1-p)*(-1+g*prev),act=Math.abs(q-4)<1e-9?'Hòa':q>4?'Thử':'Dừng'
 if(i===1)add(1,'Dừng luôn nhận ngay 4 điểm. Không có phần thưởng tương lai sau khi kết thúc.',i,null,prev,'Dừng')
 if(i<=2)add(2,`Nếu trượt, giá trị là −1 + γ × ${fmt(prev)}. Kỳ vọng của hành động thử là ${fmt(q)}.`,i,q,prev,'Thử')
 v=Math.max(4,q)
 add(3,`Lượt ${i}. Q(thử) = ${fmt(q)} và Q(dừng) = 4. Giá trị mới là ${fmt(v)}.`,i,q,prev,act)
 if(Math.abs(v-opt)<.001||Math.abs(v-prev)<1e-10)break
 }
 const q=10*p+(1-p)*(-1+g*opt),act=Math.abs(q-4)<1e-9?'Hòa':q>4?'Thử':'Dừng',last=out.at(-1).state.i
 add(4,`Nghiệm giải tích V* ≈ ${fmt(opt)}. Sai số sau ${last} lượt là ${fmt(Math.abs(v-opt))}. ${act==='Hòa'?'Hai lựa chọn ngang nhau.':'Chọn '+act.toLowerCase()+'.'}`,last,q,v,act)
 return out
}}
lessons[43]={
title:'Thỏa mãn ràng buộc (CSP)',
intro:'Bốn trạm vô tuyến dùng chung các kênh. Hai trạm nối với nhau không thể dùng cùng kênh. Cần ít nhất bao nhiêu kênh?',
steps:['Mỗi trạm là một biến. Miền giá trị là tập kênh có thể gán.','Gán một kênh, loại kênh đó khỏi miền của các trạm kề chưa gán.','Nếu một miền rỗng, quay lui và thử lựa chọn khác.'],
code:['chọn trạm chưa gán theo A, B, C, D','thử một kênh còn hợp lệ','loại kênh ở các láng giềng','miền rỗng → hoàn tác, thử tiếp','gán đủ bốn trạm → trả nghiệm'],
detail:'Bài toán thỏa mãn ràng buộc (CSP) có ba thành phần. Biến A, B, C, D là các trạm. Miền của mỗi biến là các số kênh cho phép. Mỗi liên kết đặt một ràng buộc nhị phân yêu cầu hai đầu khác kênh. Đây cũng là bài toán tô màu đỉnh đồ thị.\nKiểm tra trước (forward checking) cập nhật miền của các biến chưa gán sau mỗi lựa chọn. Khi miền rỗng, không có cách mở rộng nhánh hiện tại nên phải hoàn tác cả phép gán và các giá trị đã loại. Miền chưa rỗng chưa bảo đảm nhánh có nghiệm. Trong hình, miền được tính lại từ những phép gán còn hiệu lực ở mỗi bước.\nVí dụ. Nếu bật liên kết A–C, ba trạm A, B, C tạo thành tam giác. Với hai kênh, chọn A = 1 khiến B và C chỉ còn kênh 2. Chọn B = 2 làm miền C rỗng. Đổi A = 2 dẫn đến mâu thuẫn đối xứng. Với ba kênh, một nghiệm là A = 1, B = 2, C = 3, D = 2.\nTự kiểm tra. Tắt A–C, vòng bốn đỉnh chỉ cần hai kênh. Với d kênh, tìm kiếm vét cạn có thể xét d⁴ cách gán đầy đủ. Kiểm tra trước giúp cắt nhánh sớm, nhưng trường hợp xấu nhất vẫn tăng theo hàm mũ khi số biến tăng. Thử nghĩ cách luôn chọn biến có miền nhỏ nhất trước.',
quiz:['Khi A, B, C tạo thành tam giác, ít nhất cần mấy kênh?',['1','2','3'],2,'Ba đỉnh đôi một kề nhau phải có ba giá trị khác nhau. Trạm D có thể dùng lại kênh của B.'],
params:[number('channels','Số kênh',2,3,2),sel('diag','Cạnh A–C','Bật','Tắt')],
sim({channels,diag}){
 let edges=[[0,1],[1,2],[2,3],[3,0],...(!diag?[[0,2]]:[])],a=[0,0,0,0],out=[],tries=0,back=0
 const domain=i=>a[i]?[a[i]]:[1,2,3].slice(0,channels).filter(q=>!edges.some(([u,v])=>u===i&&a[v]===q||v===i&&a[u]===q))
 function add(line,msg,v=-1){
 out.push(lessonFrame(line,msg,{edges,a:[...a],dom:a.map((_,i)=>domain(i)),v},'Đã gán '+a.filter(Boolean).length+'/4','Thử '+tries,'Lùi '+back))
 }
 function dfs(i){
 if(i===4){add(4,'Đủ bốn trạm. Mọi cặp nối bằng dây đều khác kênh. Đã tìm được nghiệm.');return true}
 for(const q of domain(i)){
 a[i]=q;tries++
 add(1,`Chọn kênh ${q} cho ${'ABCD'[i]}. Cập nhật các miền kề.`,i)
 const empty=a.findIndex((_,j)=>!domain(j).length)
 if(empty>=0)add(2,'Trạm '+'ABCD'[empty]+' không còn kênh hợp lệ. Dừng nhánh này.',empty)
 else if(dfs(i+1))return true
 a[i]=0;back++
 add(3,'Gỡ kênh ở '+'ABCD'[i]+' và phục hồi các miền bị ảnh hưởng.',i)
 }
 return false
 }
 add(0,'Mỗi dây yêu cầu hai trạm khác kênh. Kéo bộ chọn từ 2 sang 3 kênh để so sánh.')
 if(!dfs(0))add(3,'Đã loại hết các nhánh. Tam giác A–B–C cần ít nhất ba kênh.')
 return out
}}

const aliases={
 11:'Encapsulation HTTP TCP IPv4 Ethernet',12:'MAC switch VLAN forwarding',13:'CIDR subnet subnet mask IPv4',
 14:'Domain Name System cache TTL',15:'TCP retransmission ACK SACK',
 21:'Agent environment state action',22:'Breadth-first search',23:'Depth-first search',
 24:'A-star heuristic Manhattan',25:'Game tree alpha-beta pruning cắt tỉa',
 40:'Link-state routing OSPF shortest path',41:'TCP congestion control cwnd RTT ssthresh slow start',
 42:'MDP Markov decision process value iteration dynamic programming',43:'Constraint satisfaction problem graph coloring backtracking forward checking'
}
for(const [id,alias] of Object.entries(aliases))lessons[id].alias=alias
})();
