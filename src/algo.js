;(()=>{
const repeat=(n,fun)=>Array.from({length:n},(_,i)=>fun(i)).join('')
const ink='#213947',ivory='#fff7e1',brass='url(#aG)',bar='url(#aB)',base='url(#aD)',steel='url(#aS)'
const r=(x,y,w,h,c,d=4,s='none',sw=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>'
const path=(d,c,s="none",w=1,ext="")=>'<path stroke-linejoin="round" stroke-linecap="round" d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'" '+ext+'/>'
const e=(x,y,w,h,c,s="none",sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>'
const t=(x,y,txt,size=16,c=ink,w=600)=>'<text x="'+x+'" y="'+y+'" font-weight="'+w+'" font-size="'+size+'" fill="'+c+'" text-anchor="middle">'+txt+'</text>'
const defs='<defs>'+Object.entries({
G:['#8c4617','#f7b844','#ffed9d','#db9028','#98592a'],
B:['#316572','#a5dcd1','#6da29e','#2d6e75','#174550'],
D:['#347485','#1c5562','#17404b','#102d37'],
S:['#6a7e89','#cde5ed','#fff','#88a9b1','#42616b'],
rail:['#584435','#ffc569','#fff8bd','#cf7c27','#924c1c'],
light:['#ffc245','#ffe07c00'],
cap:['#fff1ad','#ffcf5a','#ed9333'],
c0:['#b63722','#ff8055','#ff7048','#eb4e31','#b4321e'],
c1:['#0a736c','#4ad6bc','#2ec6b0','#139e98','#086267'],
c2:['#274e9c','#71b3ea','#529fe4','#3775cc','#1d4a99'],
c3:['#78419c','#c298ec','#b284dc','#9864c0','#673888'],
c4:['#c7700c','#ffce46','#ffb529','#ee9621','#b95709']
}).map(([k,v])=>'<linearGradient id="a'+k+'" '+(["rail","light","D","cap"].includes(k)?'x2="0" y2="1"':'')+'>'+v.map((c,j)=>'<stop offset="'+j/(v.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>').join('')+
'<filter id="aBlur" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="6"/></filter></defs>'
const screw=(x,y)=>e(x,y,5.5,5.5,steel,'#172e38')+path('M'+(x-2)+' '+(y+2)+'l4 -4','none','#5a7580',1.8)
const colors=['#ff9876','#83ebd8','#9edbff','#d5b8fa','#ffde73']
function machine(a,i,end=5,mode='',prev=null){
const compare=mode==='pair'||mode==='swap'
let cx=compare?134+i*84:92+i*84
let s=defs+'<g filter="url(#aBlur)">'+e(267,281,235,14,'#61351463')+e(265,273,208,19,'#51240669')+'</g>'
// Bakelite feet, bevelled chassis, brass trim.
s+=r(53,269,71,19,base,6)+r(395,269,71,19,base,6)
s+=r(20,225,480,53,base,12,ink,2)+r(20,251,480,6,'url(#arail)',1)
s+=path('M21 237 Q16 231 26 215 L43 192 Q46 188 55 188 H465 Q475 188 478 192 L496 216 Q505 232 496 237 Q493 242 483 242 H37 Q27 242 21 237Z','#518589','#173b46',2)
s+=path('M30 229 L54 194 H469 L490 229Z','#23515a','#98c6be',2)
s+=path('M24 235 Q28 240 39 240 H481 Q493 240 497 234','none','#a1d9cf',2)
for(let x of [43,477]){
 s+=e(x,213,17,6,'#122a32')+r(x-12,180,24,34,bar,5,ink)+r(x-7,32,14,166,brass,3,'#825124')+r(x-10,180,20,12,bar,3,ink)+r(x-11,16,22,44,base,6,ink)+r(x-7,12,14,7,brass,2)+screw(x,37)+screw(x,260)
}
s+=r(52,24,416,13,'url(#arail)',3,'#744420',1.2)+r(52,40,416,7,'url(#arail)',3,'#734322')
s+=repeat(41,j=>r(59+j*10,40,1.5,4,'#55371c66',0))
if(i>=0){
 let w=compare?160:78
 s+=r(cx-w/2,12,w,39,base,9,ink,1.7)+r(cx-w/2+3,15,w-6,4,'#6ca19d',2)+screw(cx-w/2+12,32)+screw(cx+w/2-12,32)
 s+=r(cx-21,19,42,27,'#102d35',6,'#497c83')+t(cx,39,compare?(mode==='swap'?'⇄':'↔'):'⌕',24,'#ffe09c')
 for(let dx of compare?[-42,42]:[0]){
 let x=cx+dx
 s+=r(x-15,45,30,14,brass,3,'#59351b')+r(x-11,56,22,8,base,2)+r(x-8,62,16,4,'#ffdc50',2)
 s+=path('M'+(x-7)+' 66h14l27 140h-68Z','url(#alight)')+path('M'+x+' 67v119','none','#e8ab32',2,'stroke-dasharray="5 5"')
 }
}
for(let j=0;j<5;j++){
 let x=92+j*84,active=j===i||compare&&j===i+1,done=j>=end
 s+=e(x,215,40,12,'#0b2931','#638e94',2)+e(x,214,36,10,done?'#59eeb6':active?'#ffcd53':'#758c94')+e(x,213,32,8,'#293e45')
 s+=r(x-23,245,46,26,'#0e2932',5,'#52858b')+t(x,264,done?'✓':j,17,done?'#a2efb6':active?'#ffda81':ivory)
}
a.forEach(({v,id},j)=>{
 let x=92+j*84,y=179-v*11.8,h=211-y,active=j===i||compare&&j===i+1,done=j>=end
 let dx=prev?(prev.findIndex(z=>z.id===id)-j)*84:0
 s+='<g opacity="'+(mode==='binary'&&j<i&&end===-1?.24:1)+'" transform="translate('+x+' 0)">'+(dx?'<animateTransform attributeName="transform" type="translate" values="'+(x+dx)+' 0;'+(x+dx/2)+' '+(dx>0?-32:8)+';'+x+' 0" dur=".39s"/>':'')
 s+=path('M-29 '+y+'v'+h+'a29 8 0 0 0 58 0v-'+h+'Z','url(#ac'+id+')','#2b1d1733')
 s+=path('M-29 201a29 8 0 0 0 58 0v7a29 8 0 0 1-58 0Z','#34261f33')
 s+=e(0,y,29,8,colors[id],'#72362044')+e(0,y-1,24,5,'#ffffff36','#fff9df88')
 s+=r(-21,y+8,5,h-18,'#fffde74a',3)+r(-14,y+10,2,h-24,'#fffde727',1)
 let cy=y+h*.5+4
 s+=t(1,cy+10,v,26,'#361f1766',700)+t(0,cy+8,v,26,'white',700)
 if(active&&!done)s+=path('M-8 '+(y-24)+'h16l-8 10Z','#e89714','#ad6922',1.4)
 s+='</g>'
})
return s
}
const arr={name:'a',label:'Dãy số',value:'5, 1, 4, 2, 8',pattern:'^\\s*[1-9](?:[ ,]+[1-9]){4}\\s*$',hint:'Nhập 5 số từ 1 đến 9, cách nhau bằng dấu phẩy hoặc khoảng trắng.'}
const parse=str=>str.trim().split(/[, ]+/).map((v,id)=>({v:+v,id}))
lessons[17]={
 title:'Sắp xếp nổi bọt',intro:'Giống như bọt khí nổi lên mặt nước, sau mỗi lượt, số lớn nhất trong phần chưa sắp xếp sẽ “nổi” về cuối dãy.',
 steps:['Duyệt từ trái sang phải, so sánh hai phần tử liền kề.','Nếu số bên trái lớn hơn số bên phải, đổi chỗ chúng.','Chốt số cuối và lặp lại với phần dãy còn lại.'],
 code:['for i in range(n - 1):','    for j in range(n - 1 - i):','        if a[j] > a[j + 1]:','            a[j], a[j+1] = a[j+1], a[j]'],
 detail:'Vì sao chỉ cần n − 1 lượt? Mỗi lần so sánh đẩy số lớn hơn sang phải. Khi hoàn thành một lượt, số lớn nhất của phần đang xét đã đứng đúng vị trí, nên lần sau ta có thể bỏ qua nó. Cuối cùng chỉ còn một phần tử, tự nó đã đúng chỗ.\nVới 5 phần tử, đoạn Python trên so sánh 4 + 3 + 2 + 1 = 10 lần, kể cả khi dãy đã có thứ tự. Độ phức tạp thời gian là O(n²), bộ nhớ phụ O(1). Điều kiện > giữ nguyên thứ tự tương đối của hai số bằng nhau.\nThử dãy 5, 4, 3, 2, 1 rồi dãy 1, 2, 3, 4, 5. Số lần so sánh có thay đổi cùng số lần đổi chỗ không?',
 quiz:['Sau lượt đầu, dãy [5, 1, 4, 2, 8] trở thành gì?',['[1, 4, 2, 5, 8]','[1, 2, 4, 5, 8]','[1, 5, 4, 2, 8]'],0,'Số 5 vượt qua 1, 4 và 2 rồi dừng trước 8. Cặp 4 và 2 sẽ được xét ở lượt sau.'],
 params:[arr],
 sim(p){
 const a=parse(p.a),f=[];let c=0,d=0,end=5,turn=1
 const push=(i,line,msg,mode='pair',prev=null)=>f.push({a:[...a],i,end,mode,svg:machine(a,i,end,mode,prev),line,msg,stats:['Lượt '+turn+'/4','So sánh '+c,'Đổi chỗ '+d]})
 push(0,0,'Bắt đầu với cặp '+a[0].v+' và '+a[1].v+'. Theo bạn, hai số này có cần đổi chỗ không?')
 for(let k=0;k<4;k++){
 turn=k+1
 for(let j=0;j<4-k;j++){
 const x=a[j].v,y=a[j+1].v
 if(j||k)push(j,1,'Xét hai vị trí '+j+' và '+(j+1)+'. Số bên trái là '+x+', số bên phải là '+y+'.')
 c++;push(j,2,x+' '+(x>y?'>':'≤')+' '+y+(x>y?' nên cần đổi chỗ hai số.':' nên giữ nguyên thứ tự.'))
 if(x>y){const prev=[...a];[a[j],a[j+1]]=[a[j+1],a[j]];d++;push(j,3,'Đổi chỗ '+x+' và '+y+'. Số lớn hơn đã dịch sang phải một vị trí.','swap',prev)}
 }
 end--;if(end===1)end=0
 push(-1,0,end?'Kết thúc lượt '+turn+'. Số '+a[end].v+' đã đúng vị trí. Lượt tới xét '+end+' số đầu.':'Dãy đã tăng dần sau 10 lần so sánh và '+d+' lần đổi chỗ. Thử đổi dãy số để so sánh kết quả.')
 }
 return f
 }}
lessons[16]={
 title:'Tìm kiếm tuyến tính',intro:'Khi chưa biết dãy có thứ tự hay không, ta có thể kiểm tra từng phần tử cho đến khi tìm thấy giá trị cần tìm.',
 steps:['Bắt đầu tại chỉ số 0, tức vị trí đầu tiên.','So sánh giá trị đang xét với mục tiêu. Nếu bằng nhau, trả về chỉ số.','Nếu hết dãy vẫn chưa gặp, trả về −1.'],
 code:['def tim(a, x):','    for i in range(len(a)):','        if a[i] == x:','            return i','    return -1'],
 detail:'Nếu có nhiều phần tử trùng nhau, thuật toán trả về chỉ số đầu tiên theo chiều duyệt. Khi đã tìm thấy, lệnh return kết thúc hàm ngay, dù còn nhiều phần tử chưa xét.\nTrường hợp tốt nhất chỉ cần một phép so sánh, khi mục tiêu nằm ở đầu dãy. Trường hợp xấu nhất cần n lần, nên độ phức tạp thời gian xấu nhất là O(n). Biến chỉ số không phụ thuộc kích thước dãy, nên bộ nhớ phụ là O(1).\nThử tìm 4 trong dãy 4, 3, 2, 4, 1. Đổi mục tiêu thành 9 và quan sát số lần so sánh.',
 quiz:['Tìm số 9 trong [5, 1, 4, 2, 8] cần mấy lần so sánh?',['1 lần','4 lần','5 lần'],2,'Dãy chưa sắp xếp và không chứa số 9. Ta phải kiểm tra cả 5 phần tử mới chắc chắn.'],
 params:[arr,{name:'x',label:'Tìm',min:1,max:9,value:4}],
 sim({a,x}){a=parse(a);let f=[],c=0
 const add=(i,line,msg)=>f.push({a:[...a],i,end:5,svg:machine(a,i,5,'single'),line,msg,stats:['Tìm '+x,'So sánh '+c,i<0?'Hết dãy':'Chỉ số '+i]})
 add(0,1,'Tìm số '+x+' từ trái qua phải. Chỉ số bên dưới bắt đầu từ 0.')
 for(let [j,b] of a.entries()){c++;add(j,2,'Tại vị trí '+j+', '+b.v+(b.v===x?' = '+x+'. Đã tìm thấy!':' khác '+x+'. Tiếp tục duyệt.'));if(b.v===x){add(j,3,'Trả về '+j+', chỉ số đầu tiên chứa số '+x+'. Dừng tìm kiếm.');return f}}
 add(-1,4,'Không có số '+x+' trong dãy. Trả về −1.');return f}
}
lessons[18]={
 title:'Tìm kiếm nhị phân',intro:'Nếu dãy đã được sắp tăng dần, một lần nhìn vào phần tử giữa có thể loại bỏ khoảng một nửa vùng tìm kiếm.',
 steps:['Đặt L ở đầu và R ở cuối dãy đã sắp xếp.','Chọn chỉ số giữa m, làm tròn xuống. Dừng nếu a[m] bằng x.','Nếu a[m] nhỏ hơn x, tìm bên phải. Nếu lớn hơn, tìm bên trái.'],
 code:['while L <= R:','    m = (L + R) // 2','    if a[m] == x: return m','    if a[m] < x: L = m + 1','    else: R = m - 1'],
 detail:'Luôn duy trì quy tắc sau. Nếu x có trong dãy thì ít nhất một bản sao của x nằm trong đoạn [L, R]. Ví dụ, nếu phần tử giữa nhỏ hơn x, toàn bộ phần bên trái cũng nhỏ hơn x. Vì thế bỏ cả phần tử giữa là an toàn.\nKhi L vượt R, khoảng tìm kiếm rỗng và ta báo không tìm thấy. Số bước tăng theo O(log n). Với nhiều phần tử bằng nhau, phiên bản này có thể trả về bất kỳ vị trí nào chứa x.\nThử mục tiêu 3 và quan sát bước làm khoảng tìm kiếm trở thành rỗng.',
 quiz:['Tìm 5 trong [1, 2, 4, 5, 8]. Sau khi xét 4, giữ lại phần nào?',['[1, 2]','[5, 8]','[4, 5, 8]'],1,'Vì 4 < 5 nên cả 4 lẫn các số nhỏ hơn bên trái đều có thể bỏ qua.'],
 params:[{name:'x',label:'Mục tiêu',min:1,max:9,value:5},{name:'z',label:'Dãy',options:['1, 2, 4, 5, 8','2, 3, 5, 7, 9'],value:0}],
 sim({z,x}){let a=z?[2,3,5,7,9]:[1,2,4,5,8],L=0,R=4,m=2,f=[]
 function add(line,msg){
 let s=defs+e(264,217,231,21,'#5a392326')+r(20,148,480,62,base,14,ink)+r(20,161,480,5,'url(#arail)')+screw(35,185)+screw(485,185)
 s+=a.map((v,j)=>{let X=80+90*j,ok=j>=L&&j<=R,h=j===m&&ok;return '<g opacity="'+(ok?1:.29)+'">'+r(X-38,94,76,71,h?'#ad5b24':'#775634',10)+r(X-38,88,76,70,h?'url(#acap)':'#fff7dd',11,'#865c26',2)+t(X,134,v,33)+t(X,193,j,18,ivory)+'</g>'}).join('')
 if(m>=L&&m<=R)s+=t(80+90*m,46,'Giữa',19)+path('M'+(80+90*m)+' 55v23m-8 -9l8 9 8 -9','none',ink,3)
 if(L<=R)s+=path('M'+(52+90*L)+' 219v14h'+((R-L)*90+56)+'v-14','none','#1a746c',3)+t(80+45*(L+R),265,'Vùng còn lại',18,'#166658')
 f.push({L,R,a,m,svg:s,line,msg,stats:['L = '+L,'R = '+R,'Tìm '+x]})}
 add(0,'Tìm số '+x+' trong dãy đã sắp tăng dần. Hiện có 5 phần tử.')
 while(L<=R){m=(L+R)>>1;add(1,'Chỉ số giữa là '+m+'. Giá trị tại đó là '+a[m]+'.')
 if(a[m]===x){add(2,'Đã gặp số '+x+' tại chỉ số '+m+'. Dừng tìm kiếm.');return f}
 if(a[m]<x){L=m+1;add(3,a[m]+' < '+x+'. Bỏ phần bên trái, kể cả vị trí giữa.')}else{R=m-1;add(4,a[m]+' > '+x+'. Bỏ phần bên phải, kể cả vị trí giữa.')}}
 add(0,'L > R, không còn phần tử nào để xét. Dãy không chứa '+x+'.');return f}
}
lessons[19]={
 title:'Chọn hoạt động tham lam',intro:'Một phòng học có nhiều yêu cầu đặt chỗ. Làm sao chọn được nhiều buổi nhất mà thời gian không chồng nhau?',
 steps:['Sắp các buổi theo thời điểm kết thúc tăng dần.','Chọn buổi kết thúc sớm nhất trong các buổi còn phù hợp.','Loại buổi bắt đầu trước khi buổi đã chọn kết thúc.'],
 code:['end = 0','for s, f in sorted_by_finish:','    if s >= end:','        chon(s, f)','        end = f'],
 detail:'Mỗi buổi chiếm khoảng [s, f), nghĩa là có thể bắt đầu buổi khác ngay tại thời điểm f. Giả sử một lịch tối ưu bắt đầu bằng buổi X. Thay X bằng buổi kết thúc sớm nhất sẽ không ảnh hưởng các buổi sau. Vì vậy luôn có một lịch tối ưu bắt đầu bằng lựa chọn tham lam này.\nChi phí sắp xếp là O(n log n), sau đó quét một lần O(n). Nếu mỗi buổi mang một lợi nhuận khác nhau và cần tối đa hóa tổng tiền, quy tắc này có thể sai.\nNhấn thanh C để đổi giờ bắt đầu. Quan sát việc chỉ lùi một giờ có thể thay đổi toàn bộ lịch.',
 quiz:['Có A [1,3), B [2,5), C [3,4). Chọn tối đa mấy buổi?',['1 buổi','2 buổi','3 buổi'],1,'A kết thúc đúng khi C bắt đầu nên có thể chọn cả hai. B trùng giờ với cả A và C.'],
 params:[{name:'s',label:'C bắt đầu',min:1,max:5,value:3},{name:'b',label:'B kết thúc',min:3,max:6,value:5}],
 sim({s,b}){let a=[[1,3,'A'],[2,b,'B'],[s,s+1,'C']],f=[],end=0,chosen=[],skip=[]
 const add=(line,msg,cur='')=>{
 let html=defs+r(16,21,488,264,'#ecd6af',15,'#997858')+r(16,15,488,264,'#fffaf0',15,'#b09570')+r(16,15,488,55,base,13)
 html+=repeat(7,i=>t(80+64*i,51,i+'h',17,ivory)+path('M'+(80+64*i)+' 70v194','none','#dbc6a2',1,'stroke-dasharray="4 3"'))
 a.forEach(([start,finish,name],i)=>{let x=80+64*start,y=84+i*61,ok=chosen.includes(name),no=skip.includes(name),w=64*(finish-start)
 html+='<g '+(i===2?'data-set="s" data-value="'+(s%5+1)+'"':'')+'>'+t(46,y+29,name,21)+r(x,y+4,w,43,'#997e57',7)+r(x,y,w,43,ok?'#127868':no?'#dbcebd':name===cur?'#e3962a':'#407a9d',7)+t(x+w/2,y+28,(ok?'✓ ':no?'× ':'')+start+'–'+finish,16,no?ink:ivory)+'</g>'})
 if(end)html+=path('M'+(80+64*end)+' 70v194','none','#b64827',3,'stroke-dasharray="5 4"')
 f.push({a,chosen:[...chosen],skip:[...skip],cur,end,svg:html,line,msg,stats:['Đã chọn '+(chosen.join(', ')||'0'),'Trống từ '+end+'h']})}
 add(0,'Nhấn thanh C để dời lịch. Mỗi hàng là một yêu cầu đặt phòng.')
 const order=[...a].sort((x,y)=>x[1]-y[1]);add(1,'Thứ tự xét theo giờ kết thúc là '+order.map(v=>v[2]).join(' → ')+'.')
 for(let [x,y,name] of order){add(2,'Buổi '+name+' bắt đầu lúc '+x+'h, phòng trống từ '+end+'h.',name)
 if(x>=end){chosen.push(name);add(3,'Chọn '+name+' vì không trùng giờ.');end=y;add(4,'Cập nhật thời điểm phòng trống thành '+end+'h.')}else{skip.push(name);add(2,'Bỏ '+name+' vì phòng còn bận khi buổi này bắt đầu.')}}
 add(1,'Lịch tối ưu gồm '+chosen.length+' buổi. Khoảng thời gian tiếp giáp nhau được phép.');return f}
}
lessons[20]={
 title:'Quy hoạch động đổi tiền',intro:'Để đổi một số tiền bằng ít đồng nhất, ta lưu lời giải của từng số tiền nhỏ hơn rồi dùng lại chúng.',
 steps:['Gọi dp[t] là số đồng ít nhất để tạo tổng t. Tổng 0 cần 0 đồng.','Thử từng đồng c không vượt t, kết hợp với lời giải cho t − c.','Lưu kết quả nhỏ nhất rồi truy vết để biết các đồng đã dùng.'],
 code:['dp[0] = 0','for t in range(1, n + 1):','    dp[t] = min(1 + dp[t - c]','                for c in coins if c <= t)'],
 detail:'Mỗi loại đồng được dùng không giới hạn. Nếu lời giải tối ưu cho t có đồng cuối là c thì phần còn lại cũng phải tối ưu cho t − c. Nếu không, chỉ cần thay phần còn lại bằng phương án tốt hơn.\nThử mọi đồng cuối giúp ta tránh bỏ sót lời giải. Có n tổng và k loại đồng nên thời gian là O(nk), bộ nhớ O(n). Với ví dụ này luôn có đồng 1, nên tổng nào cũng đổi được.\nSo sánh hai bộ đồng khi cần đổi 6. Với 1, 3, 4, cách chọn đồng lớn nhất trước sẽ cần đến ba đồng.',
 quiz:['Với đồng 1, 3 và 4, ít nhất cần mấy đồng để đổi 6?',['1 đồng','2 đồng','3 đồng'],1,'3 + 3 dùng hai đồng. Chọn đồng 4 trước sẽ cần thêm hai đồng 1.'],
 params:[{name:'n',label:'Tổng',min:3,max:8,value:6},{name:'k',label:'Mệnh giá',options:['1, 3, 4','1, 2, 5'],value:0}],
 sim({n,k}){let coins=k?[1,2,5]:[1,3,4],f=[],dp=[0],used=[[]]
 const coin=(x,y,v)=>e(x,y+4,23,22,'#a35b18')+e(x,y,23,22,'url(#acap)','#ba741b',2)+e(x,y,18,17,'none','#d48922',1.6)+t(x,y+7,v,20,'#804311',700)
 function add(j,line,msg){
 let w=420/(n+1),html=defs+t(260,38,'Các mệnh giá',17)+coins.map((v,i)=>coin(187+73*i,76,v)).join('')+r(14,118,492,95,base,13)+t(49,150,'Tổng',15,ivory)+t(49,188,'dp',17,ivory)+repeat(n+1,i=>t(84+(i+.5)*w,150,i,17,ivory)+r(86+i*w,160,w-4,39,i===j?'#ffcd59':i<dp.length?'#aff1ce':'#a5b8bb',5)+t(84+(i+.5)*w,187,dp[i]??'?',17))
 html+=used[j].map((v,l)=>coin(260+(l-(used[j].length-1)/2)*56,258,v)).join('')||t(260,263,'Tổng 0 cần 0 đồng',19)
 f.push({dp:[...dp],used:used[j],j,coins,svg:html,line,msg,stats:['Mục tiêu '+n,'Tổng '+j,'Ít nhất '+dp[j]+' đồng']})}
 add(0,0,'Khởi tạo dp[0] = 0. Các ô có dấu hỏi chưa được tính.')
 for(let j=1;j<=n;j++){
 let v=coins.filter(x=>x<=j).reduce((u,v)=>dp[j-v]<dp[j-u]?v:u)
 dp[j]=dp[j-v]+1;used[j]=[...used[j-v],v]
 add(j,2,'Tổng '+j+': thêm đồng '+v+' vào lời giải của tổng '+(j-v)+'. Cần 1 + '+dp[j-v]+' = '+dp[j]+' đồng.')}
 add(n,3,'Truy vết từ tổng '+n+' được '+used[n].join(' + ')+' = '+n+'. Đây là cách đổi dùng ít đồng nhất.');return f}
}
})()
