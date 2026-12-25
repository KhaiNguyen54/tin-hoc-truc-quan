// Physical layer and LANs. All timings, code words and port choices come from the trace.
;(()=>{
const ink='#143746',gold='#ffc657',mint='#65dbb4',blue='#428ec4',ice='#b3dcea',red='#ff8765',paper='#fff3cc',violet='#b69ce4'
const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)),bits=(x,n)=>x.toString(2).padStart(n,'0').split('').map(Number)
const xor=a=>a.reduce((s,v)=>s^v,0),sum=a=>a.reduce((s,v)=>s+v,0)
const fmt=x=>String(+x.toFixed(2)).replace('.',','),num=(name,label,value,min,max)=>({name,label,value,min,max,slider:true})
const opt=(name,label,...options)=>({name,label,value:0,options})
const frame=(line,msg,stats,state)=>({line,msg,stats,state})
function lesson(id,title,alias,intro,steps,code,formula,theory,example,quiz,params,sim,model){
 const detail=[...theory,...example.map((s,i)=>'Bước '+(i+1)+'. '+s)].join('\n')
 lessons[id]={title,alias,intro,steps:steps.split('|'),code:code.split('|'),formula,detail,quiz,params,sim}
 models[id]=model
}
function board(d,hint,el=28,y=1.25,yaw=-4){d.view(yaw,el,y,14);d.base();d.hint(hint)}
function tag(d,x,y,z,s,c=ink,g,h=.49){d.tag(x,y,z,s,h,c===ink?paper:ink,c,g)}
function chip(d,x,y,z,text,c,w=.95,action){
 const g=d.group(x,y,z,action)
 d.box(0,0,0,w,.46,.78,c,g)
 tag(d,0,.16,.12,text,c,g,.46)
 return g
}
function tap(name,fn){return {name,click:fn,drop:fn}}
function inputs(d,p,n,i=-1){
 const a=bits(p.data,n),dx=9/n
 a.forEach((v,j)=>{
 const x=(j-(n-1)/2)*dx
 const toggle=()=>d.set('data',p.data^(1<<(n-1-j)),true)
 chip(d,x,.63,1.95,v,j===i?gold:v?mint:ice,Math.min(dx*.9,1.6),{...tap('Đảo bit '+(j+1),toggle),id:'bit'+j})
 })
}
function rail(d,key,value,min,max,text){
 const x=-4.5+9*(value-min)/(max-min)
 d.box(0,.21,2.09,10,.32,.67,ink);d.box(0,.39,2.09,9.4,.06,.12,ice)
 const g=d.group(x,.55,2.09,{id:key,name:'Kéo để đổi '+text,plane:'xy',drop:x=>d.set(key,min+(x+4.5)*(max-min)/9,true),click:()=>d.set(key,value===max?min:value+1,true)})
 d.cyl(0,0,0,.42,.32,gold,g);tag(d,0,.05,.26,text,gold,g)
}
function marker(d,x,y,z,c=gold,id='mark'){
 const g=d.group(x,y,z,{id});d.ball(0,0,0,.19,c,g)
}
lesson(292,'Tín hiệu và mã đường truyền','NRZ-L Manchester IEEE 802.3 line coding đồng bộ',
 'Bên thu lấy mẫu vào lúc nào nếu năm bit liên tiếp giống nhau? Thử đổi từng bit và đếm các lần tín hiệu chuyển mức.',
 'Mỗi bit chiếm một chu kỳ T.|NRZ-L giữ mức suốt T. Manchester đổi mức ở giữa.|Đếm cả chuyển mức giữa hai bit.',
 'T = 1/R|mức = NRZ(b) hoặc Manchester(b)|nối vào tín hiệu trước|đếm các cặp mức khác nhau',
 'T = 1/R, t = nT\nNRZ-L(b) = b, Manchester(b) = (1−b, b)\nSố chuyển mức = Σ [xᵢ ≠ xᵢ₋₁]',
 ['Mã đường truyền ánh xạ bit thành mức tín hiệu. Quy ước NRZ-L ở đây là 1 cao và 0 thấp. Nếu mức giữ nguyên lâu, sai lệch đồng hồ sẽ tích lũy mà không có cạnh để căn lại.',
 'Theo quy ước Manchester của Ethernet 10 Mb/s, bit 1 chuyển thấp lên cao ở giữa, bit 0 chuyển ngược lại. Hai bit giống nhau còn tạo cạnh ở ranh giới. Mỗi nửa chu kỳ là một phần tử tín hiệu, nên tốc độ phần tử gấp đôi tốc độ bit.'],
 ['Gửi 10011 với R = 10 Mb/s. Mỗi bit kéo dài 100 ns nên cả dãy chiếm 500 ns.',
 'NRZ-L có hai lần đổi mức ở biên 1→0 và 0→1. Bỏ qua mức trước bit đầu tiên.',
 'Manchester tạo 01 10 10 01 01. Năm cạnh giữa bit cộng hai cạnh tại biên 00 và 11 cho 7 lần chuyển.'],
 ['Manchester mã hóa 11111 có mấy lần chuyển mức trong dãy?',['5','9','10'],1,'Năm cạnh giữa bit và bốn cạnh ở các ranh giới, tổng là 9.'],
 [num('data','Dữ liệu',19,0,31),opt('mode','Mã','Manchester','NRZ-L')],({data,mode})=>{
 const a=bits(data,5),wave=[],f=[]
 function add(i,line,msg){
 const edges=wave.filter((v,j)=>j&&v!==wave[j-1]).length
 f.push(frame(line,msg,['t '+wave.length*50+' ns','Số cạnh '+edges],{wave:[...wave],i,edges}))
 }
 add(-1,0,'Gửi '+a.join('')+' ở 10 Mb/s. Một vạch ngang nhỏ ứng với 50 ns.')
 a.forEach((v,i)=>{
 const pair=[mode?v:1-v,v]
 add(i,1,'Bit '+(i+1)+' có giá trị '+v+'. Hai nửa chu kỳ mang mức '+pair.join(' rồi ')+'.')
 wave.push(...pair)
 add(i,2,'Nối thêm 100 ns. '+(!i?'Bỏ qua mức trước khi phát.':wave.at(-3)===pair[0]?'Mức tại biên được giữ nguyên.':'Có một cạnh ngay tại biên.'))
 })
 add(-1,3,'Đủ 500 ns. Đổi kiểu mã để đối chiếu trên cùng dãy bit.');return f
},(d,p,k,{state:s})=>{
 board(d,'Chạm hoặc kéo một phím để đảo bit. Chạm vào bảng sóng để đổi mã.',19,1.3)
 const g=d.group(0,1.69,-1.34,{name:'Đổi mã',click:()=>d.set('mode',1-p.mode,true)})
 d.box(0,0,0,10.9,2.64,.35,ink,g)
 for(let i=0;i<6;i++)d.box(2*i-5,0,.2,.035,2.25,.05,blue,g)
 for(let i=0;i<10;i++){
 const x=i-5,y=s.wave[i]? .8:-.8,c=(i>>1)===s.i?gold:mint
 if(i<s.wave.length){
 d.box(x+.5,y,.26,1,.12,.14,c,g)
 if(i&&s.wave[i]!==s.wave[i-1])d.box(x,0,.26,.12,1.7,.14,c,g)
 }else d.box(x+.5,0,.26,.34,.04,.06,ice,g)
 }
 if(s.wave.length)marker(d,s.wave.length-5,s.wave.at(-1)?2.49:.89,-1)
 tag(d,0,3.52,-1.27,(p.mode?'NRZ-L':'Manchester')+' · '+s.edges+' cạnh')
 tag(d,-5.83,2.49,-1,'1',mint);tag(d,-5.83,.89,-1,'0',ice)
 inputs(d,p,5,s.i)
})
lesson(293,'Giới hạn Nyquist và Shannon','bandwidth capacity SNR điều chế nhiễu baud băng thông',
 'Tăng số mức điều chế chưa chắc tăng tốc độ truyền tin cậy. So giới hạn do băng thông với giới hạn do nhiễu.',
 'Đổi dB sang tỉ số công suất.|Tính hai cận tốc độ với cùng băng thông.|Đối chiếu cận nhỏ hơn với số mức M.',
 'S/N = 10^(dB/10)|N = 2B × log₂ M|C = B × log₂(1 + S/N)|cận = min(N, C)',
 'R ≤ 2B log₂ M, C = B log₂(1 + S/N)\nSNR_dB = 10 log₁₀(S/N)',
 ['Kênh thông thấp lý tưởng có băng thông B Hz cho phép 2B ký hiệu mỗi giây theo mô hình Nyquist không giao thoa ký hiệu. Với M mức, mỗi ký hiệu mang tối đa log₂ M bit.',
 'Shannon xét kênh có nhiễu trắng Gauss cộng, với S/N là tỉ số công suất ở dạng tuyến tính. Lấy cận nhỏ hơn để ước lượng giới hạn trong hai ràng buộc. Điều chế cụ thể và bộ mã hữu hạn có thể đạt thấp hơn.'],
 ['B = 3 kHz, M = 4, SNR = 10 dB tương ứng S/N = 10¹ = 10.',
 'Theo Nyquist, 2×3×log₂4 = 12 kb/s. Theo Shannon, 3×log₂11 ≈ 10,38 kb/s.',
 'Cận chặt hơn là 10,38 kb/s. Tăng M lên 8 chỉ đẩy cận Nyquist lên 18 kb/s khi vẫn giữ S/N.'],
 ['M = 8 tương ứng tối đa mấy bit mỗi ký hiệu?',['3','8','16'],0,'Vì 2³ = 8 nên log₂8 = 3.'],
 [num('db','SNR (dB)',10,0,30),num('b','B (kHz)',3,1,8),num('m','Bit/ký hiệu',2,1,5)],({db,b,m})=>{
 const ratio=10**(db/10),N=2*b*m,C=b*Math.log2(1+ratio),bound=Math.min(N,C)
 return ['Đổi '+db+' dB thành S/N = '+fmt(ratio)+'.','Có '+2**m+' mức. '+2*b+' nghìn ký hiệu/s × '+m+' bit cho '+N+' kb/s.',
 'Khi có nhiễu, '+b+' × log₂(1 + '+fmt(ratio)+') ≈ '+fmt(C)+' kb/s.',
 'Cận '+(N<C?'Nyquist':'Shannon')+' thấp hơn. Tốc độ thực tế còn phụ thuộc cách mã hóa.']
 .map((msg,i)=>frame(i,msg,['M '+2**m,'S/N '+fmt(ratio),i===3?'Cận '+fmt(bound)+' kb/s':'B '+b+' kHz'],{ratio,N,C,bound}))
},(d,p,k,{state:s})=>{
 board(d,'Kéo nút vàng đổi SNR. Chạm trụ Nyquist để tăng số bit mỗi ký hiệu.',20,1.51)
 ;[s.N,s.C,s.bound].forEach((v,i)=>{
 const x=(i-1)*3.53,h=k>i ? .2+2.45*v/Math.max(s.N,s.C):.18,c=[blue,violet,mint][i]
 const g=d.group(x,0,-.94,i===0?{name:'Đổi số mức',click:()=>d.set('m',p.m%5+1,true)}:{})
 d.cyl(0,h/2,0,.89,h,c,g);d.cyl(0,h,0,.94,.12,ice,g)
 tag(d,0,h+.5,0,k>i?fmt(v)+' kb/s':'?',i===2?mint:ink,g)
 tag(d,x,.35,.31,['Nyquist','Shannon','Cận chung'][i],paper)
 })
 rail(d,'db',p.db,0,30,p.db+' dB')
})
lesson(294,'Đóng khung và nhồi bit HDLC','framing bit stuffing PPP cờ 01111110',
 'Dữ liệu có thể trùng với cờ kết thúc khung. Bộ phát chèn bit để máy thu luôn phân biệt được hai trường hợp.',
 'Quét từng bit của phần trong khung.|Chèn 0 sau mỗi chuỗi năm bit 1.|Bên thu bỏ các bit vừa chèn trước khi đọc dữ liệu.',
 'n = 0|phát b, n = b ? n+1 : 0|nếu n = 5 thì phát 0, n = 0|bỏ bit nhồi ở đầu thu',
 'L_truyền = L_gốc + Σ⌊rᵢ/5⌋\nrᵢ là độ dài mỗi dải bit 1 liên tiếp',
 ['HDLC đồng bộ dùng cờ 01111110 để phân cách khung. Bên trong hai cờ, bộ phát chèn 0 sau năm số 1 liên tiếp, kể cả khi bit tiếp theo của dữ liệu cũng là 0.',
 'Bên thu phân biệt cờ và dữ liệu rồi loại những số 0 ngay sau năm số 1. Thao tác này áp dụng cho cả vùng kiểm tra lỗi nằm trong khung. Mô hình chỉ tính đoạn tám bit, chưa cộng cờ hay các trường khác.'],
 ['Dữ liệu 01111110 có một dải sáu bit 1. Số bit nhồi là ⌊6/5⌋ = 1.',
 'Phát 011111 rồi chèn 0 trước hai bit cuối 10. Kết quả 011111010 có 9 bit.',
 'Bỏ số 0 vừa chèn để thu lại 8 bit. Chi phí tăng 1/8 = 12,5% trên đoạn này.'],
 ['Chuỗi 111110 sẽ được phát ra sao?',['111110','1111100','1111110'],1,'Bit 0 sau năm số 1 là bit nhồi. Bit 0 gốc vẫn phải truyền.'],
 [num('data','Dữ liệu',126,0,255)],({data})=>{
 const a=bits(data,8),f=[],out=[]
 let n=0,extra=-1
 function add(line,i,msg){
 f.push(frame(line,msg,['Dải 1 dài '+n,'Đã phát '+out.length+' bit'],{i,out:[...out],extra}))
 }
 add(0,-1,'Hai cờ 01111110 nằm ngoài đoạn đang xét. Các phím bên dưới là dữ liệu gốc.')
 a.forEach((b,i)=>{
 out.push(b);n=b?n+1:0
 add(1,i,'Phát bit thứ '+(i+1)+' bằng '+b+'. Bộ đếm liên tiếp là '+n+'.')
 if(n===5){extra=out.length;out.push(0);n=0;add(2,i,'Chèn 0 màu đỏ rồi đặt lại bộ đếm. Vẫn phải phát bit gốc kế tiếp nếu còn.')}
 })
 add(3,-1,(extra<0?'Không có bit nhồi.':'Bỏ bit thứ '+(extra+1)+'.')+' Khôi phục '+a.join('')+'.');return f
},(d,p,k,{state:s})=>{
 board(d,'Chạm hoặc kéo phím ở hàng dưới để thử một chuỗi khác.')
 d.box(0,.74,-1.35,10.9,1.16,1.16,ink)
 row(9,i=>chip(d,(i-4)*1.13,1.54,-1.35,s.out[i]??'·',s.extra===i?red:i<s.out.length?mint:ice))
 tag(d,0,2.54,-1.35,'HDLC · '+s.out.length+' bit trên đường truyền')
 if(s.out.length)marker(d,(s.out.length-5)*1.13,.79,-.57)
 inputs(d,p,8,s.i)
})
lesson(295,'Parity hai chiều','even parity kiểm tra chẵn lẻ ma trận lỗi bit',
 'Một bit lật làm sai một hàng và một cột. Bốn góc hình chữ nhật cùng lật có làm báo động bật lên?',
 'Thêm bit chẵn cho từng hàng và cột.|Lật một, hai hoặc bốn bit dữ liệu.|Tính lại các tổng XOR để tìm sai khác.',
 'pᵢ = XOR(hàng i)|qⱼ = XOR(cột j)|lật các bit đã chọn|kiểm tra hàng|kiểm tra cột',
 'pᵢ = ⊕ⱼ bᵢⱼ, qⱼ = ⊕ᵢ bᵢⱼ\nTỉ lệ dữ liệu hữu ích = mn / ((m+1)(n+1))',
 ['Tổng XOR bằng 1 khi có số lẻ bit 1. Thêm chính kết quả này ở cuối hàng để XOR cả hàng bằng 0. Làm tương tự cho các cột, kể cả cột parity mới, để hoàn tất từ mã.',
 'Nếu biết có đúng một lỗi, giao của hàng và cột sai cho vị trí cần đảo. Khi có nhiều lỗi, kết luận đó không còn chắc chắn. Bốn lỗi tại các góc một hình chữ nhật làm mỗi hàng và cột liên quan thay đổi hai lần nên lọt qua.'],
 ['Ba hàng 101, 011 và 110 đều có hai bit 1. Ghép thêm 0 vào từng hàng, cột cũng có parity 0. Tỉ lệ hữu ích là 9/16.',
 'Đảo bit giữa hàng 2. Hàng 2 thành 0010 nên tổng XOR là 1, cột 2 cũng có XOR bằng 1.',
 'Giao điểm là (2,2). Nếu chỉ có một lỗi, đảo 0 về 1 sẽ khôi phục cả hai tổng về 0.'],
 ['Bốn góc cùng đổi, bao nhiêu hàng báo lỗi?',['0','2','4'],0,'Mỗi hàng bị tác động có hai bit đổi, tổng XOR được giữ nguyên.'],
 [num('at','Ô đầu',5,1,9),opt('mode','Lật','Một ô','Hai ô','Bốn góc')],({at,mode})=>{
 const mat=[[1,0,1],[0,1,1],[1,1,0]].map(a=>[...a,xor(a)])
 const checks=a=>row(4,j=>xor(a.map(r=>r[j])))
 mat.push(checks(mat))
 const r=Math.floor((at-1)/3),c=(at-1)%3,flips=[[r,c],[r,(c+1)%3],[(r+1)%3,c],[(r+1)%3,(c+1)%3]].slice(0,2**mode)
 const orig=mat.map(a=>[...a])
 for(const [i,j] of flips)mat[i][j]^=1
 const rows=mat.map(xor),cols=checks(mat)
 return ['Gắn bit parity vào bên phải mỗi hàng.','Tính hàng cuối để mọi cột đều có XOR bằng 0.',
 'Kênh lật '+flips.length+' bit màu đỏ. Ô đầu tiên nằm ở hàng '+(r+1)+', cột '+(c+1)+'.',
 'Quét bốn hàng, có '+sum(rows)+' hàng lẻ.',
 ['Một hàng và một cột sai, giao tại ô '+at+'.','Hai cột sai nhưng không có hàng sai. Chưa thể sửa duy nhất.','XOR đều bằng 0 dù bốn bit đã đổi.'][mode]]
 .map((msg,i)=>frame(i,msg,['9 / 16 bit dữ liệu','Hàng sai '+(i>=3?sum(rows):'—'),'Cột sai '+(i===4?sum(cols):'—')],{mat:i<2?orig:mat,rows,cols,flips}))
},(d,p,k,{state:s})=>{
 board(d,'Chạm ô dữ liệu để chọn lỗi. Kéo tới ô khác để di chuyển lỗi.',51,.61,-6)
 s.mat.forEach((a,i)=>a.forEach((v,j)=>{
 if(!k&&i===3)return
 const x=j*1.66-3.97,z=i*1.32-2.1
 let bad=k>=2&&s.flips.some(([r,c])=>i===r&&j===c),opt
 if(i<3&&j<3)opt={id:'p'+i+j,name:'Đặt lỗi tại ô '+(i*3+j+1),click:()=>d.set('at',i*3+j+1,true),drop:(x,y,z)=>{
 const clip=x=>Math.max(0,Math.min(2,Math.round(x)))
 d.set('at',clip((z+2.1)/1.32)*3+clip((x+3.97)/1.66)+1,true)
 }}
 chip(d,x,.44,z,v,bad?red:i===3||j===3?gold:v?mint:ice,1.35,opt)
 if(i===3&&k===4)tag(d,x,.48,2.78,'⊕ '+s.cols[j],s.cols[j]?red:mint)
 if(j===3&&k>=3)tag(d,2.61,.56,z,'⊕ '+s.rows[i],s.rows[i]?red:mint)
 }))
 tag(d,4.39,1.27,-1.08,'Lật '+2**p.mode,red)
 tag(d,4.39,.94,.72,'Parity',gold)
})
lesson(296,'Mã Hamming (7,4)','SEC syndrome hội chứng sửa lỗi kênh',
 'Ba bit dự phòng xác định được vị trí của một lỗi bất kỳ trong bảy bit. Xem các nhóm kiểm tra giao nhau ra sao.',
 'Đặt dữ liệu ở vị trí 3, 5, 6, 7.|Tính parity tại 1, 2, 4 rồi truyền qua kênh.|Đọc chỉ số lỗi từ ba phép kiểm tra.',
 'đặt dữ liệu vào 3,5,6,7|pⱼ = XOR nhóm j|truyền và có thể lật 1 bit|sⱼ = XOR nhóm nhận j|nếu s ≠ 0 thì đảo bit s',
 '2ʳ ≥ m+r+1, m = 4, r = 3\ns = s₁ + 2s₂ + 4s₄, sⱼ = ⊕ bit[i] với (i AND j) ≠ 0',
 ['Với m bit dữ liệu và r bit dự phòng, cần phân biệt m+r vị trí lỗi và trạng thái không lỗi. Mã Hamming dùng vị trí đánh số từ 1. Nhóm 1 gồm các chỉ số lẻ, nhóm 2 gồm 2, 3, 6, 7 và nhóm 4 gồm 4, 5, 6, 7. Mỗi bit parity xuất hiện trong đúng một nhóm.',
 'Bảy hội chứng khác 0 ứng với bảy vị trí, còn 000 là kiểm tra đạt. Khoảng cách tối thiểu 3 cho phép sửa một lỗi. Hai lỗi có thể bị sửa nhầm thành một từ mã khác nếu cứ đảo theo hội chứng. Bài này giả định tối đa một lỗi.'],
 ['Đặt 1011 vào vị trí 3, 5, 6, 7. Tính p₁ = 1⊕0⊕1 = 0, p₂ = 1⊕1⊕1 = 1, p₄ = 0⊕1⊕1 = 0.',
 'Phát 0110011. Bit 6 bị đảo tạo 0110001. Nhóm 1 vẫn chẵn, nhóm 2 và 4 trở thành lẻ.',
 'Hội chứng 110₂ = 4+2 = 6. Đảo lại bit 6 rồi đọc bốn vị trí dữ liệu, được 1011.'],
 ['Nếu s₁ = 1, s₂ = 0, s₄ = 1, bit lỗi ở đâu?',['3','5','6'],1,'Chỉ số tính theo trọng số 1+0+4 = 5.'],
 [num('data','Dữ liệu',11,0,15),num('err','Lỗi (0 = tắt)',6,0,7)],({data,err})=>{
 const a=bits(data,4),word=[0,0,a[0],0,...a.slice(1)],f=[],checks=[1,2,4]
 let syndrome=0
 function add(line,j,msg){
 f.push(frame(line,msg,['Gốc '+a.join(''),'Vị trí lỗi '+err,'s '+syndrome],{word:[...word],syndrome,j}))
 }
 add(0,0,'Các vị trí màu vàng dành cho bit kiểm tra. Đặt tạm chúng bằng 0.')
 const parity=j=>xor(word.filter((v,i)=>(i+1)&j))
 for(let j of checks){word[j-1]=parity(j);add(1,j,'Nhóm '+j+' cần p = '+word[j-1]+' để tổng XOR bằng 0.')}
 if(err)word[err-1]^=1
 add(2,0,err?'Đường truyền làm thay đổi bit '+err+'.':'Kênh truyền giữ nguyên bảy bit.')
 for(let j of checks){const b=parity(j);syndrome+=b*j;add(3,j,'Nhóm '+j+' có XOR = '+b+'. Cộng '+j+' × '+b+' vào chỉ số lỗi.')}
 if(syndrome)word[syndrome-1]^=1
 add(4,0,(syndrome?'Sửa bit '+syndrome+'. ':'Không cần sửa. ')+'Lấy lại '+[2,4,5,6].map(i=>word[i]).join('')+'.');return f
},(d,p,k,{state:s})=>{
 board(d,'Chạm ô trên hoặc kéo ngang để đặt lỗi. Phím dưới đổi dữ liệu.')
 s.word.forEach((v,i)=>{
 const x=(i-3)*1.48
 const g=chip(d,x,1.4,-1,v,k>=4&&k<8&&p.err===i+1?red:[1,2,4].includes(i+1)?gold:ice,1.31,
 {name:'Chọn lỗi '+(i+1),click:()=>d.set('err',p.err===i+1?0:i+1,true),plane:'xy',drop:x=>d.set('err',4+x/1.48,true)})
 d.box(0,-.91,0,1.16,1.18,.65,ink,g)
 tag(d,x,2.22,-1,i+1,(i+1)&s.j?mint:ink)
 })
 tag(d,0,3.02,-1,s.j?'Nhóm '+s.j:'s = '+bits(s.syndrome,3).join(''))
 inputs(d,p,4)
})
lesson(297,'Kiểm tra lỗi CRC','cyclic redundancy check FCS phép chia modulo 2',
 'Vì sao bên nhận có thể kiểm tra khung mà không cần biết trước dữ liệu gốc? Cùng chia từng bit cho đa thức sinh.',
 'Nối ba số 0 vào dữ liệu.|Chia bằng XOR với G = 1011 rồi nối phần dư.|Chia lại chuỗi bên nhận để kiểm tra.',
 'X = D << 3|nếu bit đầu = 1 thì XOR G|F = D nối phần dư|truyền qua kênh|chia lại cho G|kiểm tra phần dư',
 'G(x) = x³+x+1\nr = (D·x³) mod G, F = D·x³ + r\nKiểm tra F_nhận mod G = 0',
 ['Mã kiểm tra dư vòng xem dãy bit là hệ số đa thức nhị phân, hệ số bậc cao nhất ở bên trái. Cộng và trừ đều là XOR, không có nhớ hay mượn. Dịch trái ba vị trí dành chỗ cho phần dư bậc nhỏ hơn 3.',
 'Từ mã phát chia hết cho G. Mọi lỗi một bit ở đây đều cho dư khác 0. Nếu đa thức lỗi chia hết cho G, phép thử vẫn có thể đạt. Đa thức ba bậc này dùng để tính tay, Ethernet dùng CRC-32 với quy ước riêng.'],
 ['D = 1101. Nối 000 được 1101000. XOR với 1011000 cho 0110000.',
 'XOR tiếp với 0101100 cho 0011100, rồi XOR với 0010110 cho 0001010. XOR lần cuối với 0001011 còn 0000001.',
 'Ghép dư 001 được 1101001. Nếu bit cuối bị đảo thành 0, bên thu chia 1101000 và thấy dư 001.'],
 ['G có bậc 3, cần nối mấy bit kiểm tra?',['2','3','4'],1,'Phần dư bậc nhỏ hơn 3 vừa trong ba bit, kể cả các số 0 ở đầu.'],
 [num('data','Dữ liệu',13,0,15),num('err','Lỗi (0 = tắt)',7,0,7)],({data,err})=>{
 let x=data<<3,crc=0,tx=0
 const f=[]
 function add(line,i,msg){
 f.push(frame(line,msg,['D '+bits(data,4).join(''),'CRC '+(line<2?'—':bits(crc,3).join('')),'Lỗi '+err],{word:bits(x,7),i,crc,tx,rem:x&7}))
 }
 function divide(line){
 for(let i=0;i<4;i++){
 const apply=x&(64>>i)
 if(apply)x^=11<<(3-i)
 add(line,i,'Vị trí '+(i+1)+(apply?' bắt đầu bằng 1. XOR với 1011.':' bằng 0. Bỏ qua phép XOR.')+' Còn '+bits(x,7).join('')+'.')
 }}
 add(0,-1,'Nối ba bit 0 vào bên phải '+bits(data,4).join('')+'.')
 divide(1);crc=x;tx=x=(data<<3)|crc
 add(2,-1,'Nối dư '+bits(crc,3).join('')+' vào dữ liệu ban đầu.')
 if(err)x^=128>>err
 add(3,-1,err?'Kênh lật bit thứ '+err+' trong khung bảy bit.':'Kênh không làm thay đổi bit nào.')
 divide(4);add(5,-1,x?'Dư '+bits(x,3).join('')+' khác 000. Báo lỗi.':'Dư 000. Không phát hiện lỗi.');return f
},(d,p,k,{state:s})=>{
 board(d,'Chạm hoặc kéo hàng trên để chọn lỗi. Đảo bit dữ liệu ở hàng dưới.')
 s.word.forEach((v,i)=>chip(d,(i-3)*1.48,1.21,-.83,v,k===6&&p.err===i+1?red:i>=4?gold:ice,1.31,
 {name:'Đổi bit lỗi',plane:'xy',click:()=>d.set('err',i+1===p.err?0:i+1,true),drop:x=>d.set('err',4+x/1.48,true)}))
 tag(d,0,3.45,-1.46,k<6?'Bên phát · G = 1011':k<11?'Bên thu · G = 1011':'Dư '+bits(s.rem,3).join(''),k<11?ink:s.rem?red:mint)
 const g=d.group((Math.max(0,s.i)-1.5)*1.48,2.41,-1.46,{id:'gen'})
 d.box(0,0,0,5.8,.75,.64,ink,g)
 ;[1,0,1,1].forEach((v,i)=>tag(d,(i-1.5)*1.48,.03,.37,v,mint,g))
 inputs(d,p,4)
})
lesson(298,'Hiệu suất khung Ethernet','IEEE 802.3 FCS preamble IFG padding goodput thông lượng',
 'Khung Ethernet nhỏ nhất có 64 byte, nhưng khoảng cách giữa hai đầu khung liên tiếp dài hơn. Đo chi phí trên dây.',
 'Bù đệm nếu tải nhỏ hơn 46 byte.|Cộng đầu MAC và FCS.|Đổi thời gian mở đầu và khoảng nghỉ về byte tương đương.',
 'pad = max(0, 46 − L)|frame = 14 + L + pad + 4|cycle = 8 + frame + 12|η = L / cycle',
 'F = 18 + max(46, L) byte\nt = 8(F + 20) / R, η = L/(F + 20)',
 ['Ethernet II không gắn thẻ có 6 byte MAC đích, 6 byte MAC nguồn, 2 byte EtherType và 4 byte FCS. Phần tải sau đệm ít nhất 46 byte. Bài này xem toàn bộ L byte của tầng trên là hữu ích.',
 'Với các khung liên tiếp trên đường 100 Mb/s, cộng 7 byte đồng bộ, 1 byte báo đầu khung và khoảng nghỉ IFG bằng 96 thời gian bit. IFG là thời gian nghỉ tương đương 12 byte, không phải dữ liệu phát. Bỏ qua chi phí mã đường truyền.'],
 ['Tải 40 byte cần thêm 46−40 = 6 byte đệm. Khung MAC chiếm 14+40+6+4 = 64 byte.',
 'Chu kỳ bằng 8+64+12 = 84 byte tương đương. 84×8/100 = 6,72 µs ở 100 Mb/s.',
 'Hiệu suất 40/84 ≈ 47,62%. Tốc độ tải hữu ích xấp xỉ 47,62 Mb/s.'],
 ['Với tải 1 500 byte, khung MAC dài bao nhiêu?',['1 500','1 518','1 538'],1,'14 byte đầu và 4 byte cuối được tính vào khung. Mở đầu và IFG tính riêng.'],
 [num('L','Tải (byte)',40,1,1500)],({L})=>{
 const pad=Math.max(0,46-L),size=L+pad+18,cycle=size+20,t=cycle*.08,eta=L/cycle
 return ['L = '+L+' byte. '+(pad?'Bù '+pad+' byte cho đủ 46.':'Không cần đệm.'),
 'Cộng 14 byte đầu và 4 byte FCS. Khung dài '+size+' byte.',
 'Chu kỳ tương đương '+cycle+' byte, mất '+fmt(t)+' µs ở 100 Mb/s.',
 'Chỉ '+L+' byte mang tải. Tốc độ hữu ích '+fmt(eta*100)+' Mb/s.']
 .map((msg,i)=>frame(i,msg,['Đệm '+pad,'Khung '+size+' B',i===3?'η '+fmt(eta*100)+'%':'100 Mb/s'],{size,pad,cycle,t,eta}))
},(d,p,k,{state:s})=>{
 board(d,'Kéo nút vàng để thay tải. Chạm khối xanh để thử 46 hoặc 1 500 byte.',23,1.27)
 const parts=[8,14,p.L,s.pad,4,12],names=['Mở','MAC','Tải','Đệm','FCS','IFG'],colors=[violet,blue,mint,gold,red,ice]
 parts.forEach((v,i)=>{
 const x=(i-2.5)*1.84,show=k>=[2,1,0,0,1,2][i],h=show ? .22+1.52*v/Math.max(...parts):.1
 const g=d.group(x,0,-.95,i===2?{name:'Đổi tải',click:()=>d.set('L',p.L===46?1500:46,true)}:{})
 d.box(0,h/2,0,1.61,h,1.38,show?colors[i]:ink,g)
 tag(d,0,h+.48,0,show?v:'·',ink,g)
 tag(d,x,.39,.36,names[i],colors[i])
 })
 tag(d,0,3.09,-1.08,k===3?'η = '+fmt(100*s.eta)+'%':'Số byte tương đương')
 rail(d,'L',p.L,1,1500,p.L+' B')
})
lesson(299,'ALOHA chia khe','slotted random access tranh chấp xác suất thông lượng',
 'Mỗi trạm tự quyết định có phát đầu khe hay không. Khi phát quá thường xuyên, xác suất không ai gửi thành công tăng lên.',
 'Tính xác suất cả n trạm im lặng.|Chọn một trạm phát và n−1 trạm im.|Phần còn lại là xung đột.',
 'P₀ = (1−p)ⁿ|P₁ = np(1−p)ⁿ⁻¹|Pₓ = 1−P₀−P₁|p* = 1/n',
 'S(p) = np(1−p)ⁿ⁻¹\nS′(p) = n(1−p)ⁿ⁻²(1−np)',
 ['Trong ALOHA chia khe, thời gian một khe vừa đủ cho một khung. Giả định n trạm luôn có khung, phát độc lập với xác suất p ở đầu khe và chỉ thành công khi đúng một trạm phát.',
 'Thông lượng chuẩn hóa là số khung thành công trung bình mỗi khe. Với n ≥ 2, đạo hàm đổi dấu từ dương sang âm tại 1/n. Khi n tăng rất lớn và chọn p tối ưu, thông lượng tiến tới 1/e ≈ 36,79%.'],
 ['Có n = 4 trạm, p = 1/4. Xác suất khe trống là (3/4)⁴ = 81/256.',
 'Một trạm cụ thể thành công với xác suất 27/256. Cả bốn trường hợp loại trừ nhau cho 108/256.',
 'Khe xung đột chiếm (256−81−108)/256 = 67/256. Trung bình truyền thành công khoảng 42,19 khung trong 100 khe.'],
 ['Năm trạm cùng tranh quyền. Chọn p nào để tối đa S?',['0,1','0,2','0,5'],1,'Cực đại đạt ở p = 1/5 = 0,2.'],
 [num('n','Số trạm',4,2,8),num('pct','p (%)',25,0,100)],({n,pct})=>{
 const p=pct/100,idle=(1-p)**n,win=n*p*(1-p)**(n-1),jam=Math.max(0,1-idle-win)
 return ['Tất cả '+n+' trạm im với xác suất '+fmt(100*idle)+'%.',
 'Đúng một trạm phát với xác suất '+fmt(100*win)+'%.',
 'Hai trạm trở lên cùng phát với xác suất '+fmt(100*jam)+'%.',
 'Cực đại ở p = 1/'+n+' ≈ '+fmt(100/n)+'%. Khi ấy S ≈ '+fmt(100*(1-1/n)**(n-1))+'%.']
 .map((msg,i)=>frame(i,msg,['n '+n,'p '+pct+'%','S '+(i?fmt(win):'—')],{idle,win,jam}))
},(d,p,k,{state:s})=>{
 board(d,'Kéo p để tìm cực đại của cột xanh. Chạm một cột để thay số trạm.',19,1.35)
 ;[s.idle,s.win,s.jam].forEach((v,i)=>{
 const x=(i-1)*3.59,c=[ice,mint,red][i],h=.22+(i<=k?2.55*v:0)
 const g=d.group(x,0,-1,{name:'Đổi số trạm',click:()=>d.set('n',p.n===8?2:p.n+1,true)})
 d.box(0,h/2,0,2.55,h,1.12,c,g);d.box(0,h,0,2.6,.08,1.17,paper,g)
 tag(d,0,h+.46,0,i<=k?fmt(100*v)+'%':'?',ink,g)
 tag(d,x,.39,.21,['Trống','Thành công','Xung đột'][i],c)
 if(i===1&&k===3)d.box(0,.22+2.55*(1-1/p.n)**(p.n-1),-.25,2.95,.08,.12,gold)
 })
 rail(d,'pct',p.pct,0,100,'p '+p.pct+'%')
})
function radio(d,x,z,name,action,c=blue){
 const g=d.group(x,0,z,action)
 d.box(0,.35,0,1.62,.66,1.06,ink,g);d.box(0,.64,0,1.68,.18,1.13,c,g)
 for(let j=-1;j<=1;j++)d.ball(j*.39,.35,.55,.093,j?mint:gold,g)
 d.cyl(0,1.06,0,.076,.79,paper,g);d.ball(0,1.52,0,.17,c,g)
 tag(d,0,2.04,0,name,c,g);return g
}
lesson(300,'Ethernet dùng chung và CSMA/CD','collision detection half duplex binary exponential backoff jam BEB',
 'Trạm B bắt đầu phát khi tín hiệu A còn đang trên cáp. A phải tiếp tục lắng nghe bao lâu để phát hiện va chạm?',
 'Tín hiệu đi một chiều mất τ.|Xét lúc B phát sát trước khi tín hiệu A tới.|Dừng, báo va chạm và chọn số khe chờ ngẫu nhiên.',
 'A phát tại 0|B phát trước τ một chút|A phát hiện trước 2τ|k ∈ [0, 2^min(n,10) − 1]|chờ k × 512 thời gian bit',
 'L_min/R ≥ 2τ, T_khe = 512/R\nk ∈ {0,…,2^min(n,10)−1}, T_lùi = kT_khe',
 ['CSMA/CD dành cho Ethernet bán song công dùng chung môi trường. Trạm nghe trước khi gửi nhưng tín hiệu cần thời gian lan truyền. Nếu hai bên cùng phát, trạm phát hiện xung đột gửi tín hiệu jam rồi ngừng truyền. Ethernet chuyển mạch song công toàn phần không dùng cơ chế này.',
 'Ở 10 Mb/s, khe dài 512 thời gian bit, tương ứng khung MAC tối thiểu 64 byte. Sau va chạm thứ n, trạm chọn đều một số nguyên k trong cửa sổ lùi nhị phân. Mô hình cho phép thử một giá trị giữa hoặc biên cửa sổ, bỏ qua jam, IFG và trễ thiết bị khi tính các cận.'],
 ['R = 10 Mb/s và τ = 20 µs. Cận phát hiện xấp xỉ 40 µs, tương đương 400 bit.',
 'Thời gian phát khung MAC nhỏ nhất 512/10 = 51,2 µs, dài hơn 40 µs.',
 'Sau va chạm thứ 3, k từ 0 đến 7. Nếu chọn 4 thì riêng thời gian lùi là 4×51,2 = 204,8 µs.'],
 ['Sau va chạm thứ 4 có bao nhiêu cách chọn k?',['8','15','16'],2,'k chạy từ 0 đến 2⁴−1, có 16 số nguyên.'],
 [num('tau','τ (µs)',20,1,25),num('n','Va chạm',3,1,10),opt('mode','Chọn k','Giữa trên','Nhỏ nhất','Lớn nhất')],({tau,n,mode})=>{
 const max=2**n-1,k=[2**(n-1),0,max][mode],delay=k*51.2
 return ['A bắt đầu phát. Tín hiệu sẽ đến B sau '+tau+' µs.',
 'B vừa phát thì nhận tín hiệu A, phát hiện va chạm và phát jam.',
 'A thấy va chạm muộn nhất khoảng '+2*tau+' µs, trước khi phát đủ 512 bit.',
 'Sau lần va chạm thứ '+n+', chọn k từ 0 tới '+max+'. Lần này k = '+k+'.',
 'Thời gian lùi bằng '+k+' × 51,2 = '+fmt(delay)+' µs. Trạm còn phải kiểm tra kênh trước khi gửi lại.']
 .map((msg,i)=>frame(i,msg,['2τ '+2*tau+' µs','Khe 51,2 µs',i>2?'k '+k:'10 Mb/s'],{k,max,delay}))
},(d,p,k,{state:s})=>{
 board(d,'Kéo nút để đổi độ trễ cáp. Chạm trạm B để tăng số lần va chạm.')
 const z=-1,x=2+p.tau/10
 radio(d,-x,z,'A');radio(d,x,z,'B',{name:'Tăng số lần va chạm',click:()=>d.set('n',p.n%10+1,true)},violet)
 d.line([-x,.42,z],[x,.42,z],.12,k===1||k===2?red:ice)
 marker(d,k===1?x-.69:-x+.69,.93,z,k===1||k===2?red:gold)
 tag(d,0,2.99,z,k>2?'k = '+s.k+' / '+s.max:k===2?'Jam ← B':'τ = '+p.tau+' µs')
 tag(d,0,1.56,z,k===4?fmt(s.delay)+' µs':k===1?'Va chạm':'10 Mb/s',k===1?red:paper)
 rail(d,'tau',p.tau,1,25,p.tau+' µs')
})
// Each colored segment occupies its actual time interval. The gold marker follows elapsed time.
function timeline(d,intervals,time,end,z){
 const X=t=>-5.18+10.36*t/end
 for(const [a,b,c] of intervals)if(b>a)d.box((X(a)+X(b))/2,.35,z,X(b)-X(a),.36,.63,a<time?c:ink)
 marker(d,X(time),.81,z)
}
lesson(301,'Wi-Fi và CSMA/CA','DCF 802.11 DIFS SIFS random backoff WiFi',
 'Kênh bận khi bộ đếm đang giảm. Máy Wi-Fi sẽ đếm lại từ đầu hay tiếp tục từ giá trị còn lại?',
 'Đợi kênh rỗi một DIFS.|Giảm bộ đếm mỗi khe trống, đóng băng khi bận.|Đợi DIFS mới rồi đếm tiếp tới 0.',
 'đợi DIFS|khi trống một khe, k -= 1|nếu bận, giữ k|đợi lại DIFS|k = 0 → gửi',
 'DIFS = SIFS + 2σ\nT_chờ = (b+1)DIFS + kσ + Σ T_bận',
 ['Trong DCF của Wi-Fi, máy chọn ngẫu nhiên bộ đếm lùi từ cửa sổ tranh chấp. Sau một khoảng DIFS rỗi, mỗi khe rỗi hoàn tất làm bộ đếm giảm một đơn vị. Hai máy về 0 cùng lúc vẫn có thể va chạm.',
 'Mô hình dùng tham số OFDM minh họa với SIFS = 16 µs và khe σ = 9 µs. Máy đã có bộ đếm k. Có b đợt bận bắt đầu đúng biên khe. Chỉ đo tới lúc bắt đầu phát, chưa tính dữ liệu và ACK.'],
 ['Chọn k = 5. DIFS = 16+2×9 = 34 µs. Sau hai khe trống đã qua 52 µs và k còn 3.',
 'Kênh bận 60 µs. Bộ đếm giữ ở 3. Đợi lại 34 µs, đồng hồ chỉ 146 µs.',
 'Ba khe cuối mất 27 µs. Bắt đầu phát lúc 173 µs. Nếu không bị ngắt chỉ cần 34+45 = 79 µs.'],
 ['Bộ đếm còn 3 khi kênh bận, sau DIFS mới còn mấy khe?',['0','3','5'],1,'Đếm tiếp từ 3 vì thời gian bận không tiêu thụ khe lùi.'],
 [num('slots','Số khe',5,3,9),num('busy','Bận (µs)',60,0,100)],({slots,busy})=>{
 const f=[],intervals=[]
 let t=0,left=slots
 function add(line,dt,c,msg){
 if(dt)intervals.push([t,t+dt,c]);t+=dt
 f.push(frame(line,msg,['t '+t+' µs','Khe còn '+left,'DIFS 34 µs'],{t,left}))
 }
 add(0,0,blue,'Bắt đầu với '+slots+' khe. Dải xanh lam chỉ DIFS, xanh ngọc chỉ khe trống.')
 add(0,34,blue,'Kênh trống đủ 34 µs. Bắt đầu đếm khe.')
 for(let i=0;i<slots;i++){
 if(i===2&&busy){
 add(2,busy,red,'Kênh bận '+busy+' µs. Giữ nguyên '+left+' khe.')
 add(3,34,blue,'Kênh đã rỗi thêm một DIFS, tiếp tục đếm.')
 }
 left--;add(1,9,mint,'Một khe trống dài 9 µs. Bộ đếm giảm xuống '+left+'.')
 }
 add(4,0,mint,'Đủ điều kiện phát tại '+t+' µs. Tổng thời gian gián đoạn kể cả DIFS mới là '+(busy?busy+34:0)+' µs.')
 f.forEach(({state})=>Object.assign(state,{intervals,end:t}));return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo nút đổi thời gian kênh bận. Chạm trạm để chọn bộ đếm ban đầu.')
 radio(d,-4.43,-1.62,'STA',{name:'Đổi số khe',click:()=>d.set('slots',p.slots===9?3:p.slots+1,true)})
 row(p.slots,i=>chip(d,1+(i-(p.slots-1)/2)*.95,.79,-1.73,i+1,i<p.slots-s.left?mint:ice,.82))
 tag(d,1,2.2,-1.67,s.t+' µs · còn '+s.left+' khe')
 timeline(d,s.intervals,s.t,s.end,.16)
 rail(d,'busy',p.busy,0,100,p.busy+' µs')
})
lesson(302,'Nút ẩn và RTS/CTS','Wi-Fi hidden terminal NAV 802.11 virtual carrier sense',
 'Hai máy A và C cùng nghe điểm truy cập AP nhưng không nghe nhau. C định phát giữa lúc A đang truyền. Điều gì giúp C đợi?',
 'A xin gửi bằng RTS.|AP phát CTS, C đọc thời gian đặt trước.|Đợi hết DATA và ACK rồi mới tranh kênh lại.',
 'A → AP: RTS|AP → các trạm: CTS|C đặt NAV từ CTS|A gửi DATA|AP trả ACK nếu thành công',
 'NAV_sau_CTS = 2SIFS + DATA + ACK\nT = RTS + CTS + DATA + ACK + 3SIFS',
 ['Cảm nhận sóng vật lý ở C có thể báo rỗi trong lúc AP đang nhận từ A. Nếu giải mã được CTS của AP, C cập nhật bộ đếm đặt trước NAV. Đây là cảm nhận sóng ảo, cho phép C trì hoãn truyền.',
 'Mô hình bỏ qua trễ lan truyền, bắt đầu khi A đã giành kênh. Chọn RTS 52 µs, CTS và ACK mỗi khung 44 µs, SIFS 16 µs. Giả sử C muốn phát ở 130 µs và mọi chồng lấn DATA đều gây mất khung. RTS vẫn có thể va chạm, việc đặt trước cũng tốn thời gian.'],
 ['DATA dài 400 µs. CTS kết thúc tại 52+16+44 = 112 µs.',
 'C đặt NAV = 16+400+16+44 = 476 µs. Lúc 130 µs còn 476−18 = 458 µs nên C đợi.',
 'ACK kết thúc tại 112+476 = 588 µs. Nếu không có cạnh tranh, bỏ RTS/CTS chỉ tốn 400+16+44 = 460 µs.'],
 ['Tăng DATA thêm 50 µs thì NAV sau CTS thay đổi thế nào?',['Giảm 50 µs','Giữ nguyên','Tăng 50 µs'],2,'Khoảng đặt trước cần bao phủ toàn bộ thời gian DATA tăng thêm.'],
 [num('data','DATA (µs)',400,140,800),opt('mode','Đặt trước','RTS/CTS','Tắt')],({data,mode})=>{
 const nav=mode?0:data+76,end=mode?data:data+188
 const intervals=mode?[[0,130,blue],[130,data,red]]:[[0,52,blue],[52,68,ice],[68,112,violet],[112,128,ice],[128,128+data,mint],[128+data,144+data,ice],[144+data,end,gold]]
 const msg=mode?['A bắt đầu gửi DATA ngay.','C không nghe thấy A. Không có CTS để đặt NAV.',
 'C thấy kênh rỗi cục bộ.','Tại 130 µs, C phát và làm hỏng DATA ở AP.',
 'A truyền xong nhưng không có ACK. Cần chờ hết hạn để thử lại.']:
 ['RTS tới AP sau 52 µs. C không nghe A.','AP đợi SIFS rồi phát CTS, kết thúc lúc 112 µs.',
 'C đặt NAV bằng 2×16 + '+data+' + 44 = '+nav+' µs.',
 'A đang phát DATA. Tại 130 µs, C còn '+(nav-18)+' µs đặt trước nên im lặng.',
 'AP kết thúc ACK tại '+end+' µs. C có thể bắt đầu tranh kênh lại.']
 return msg.map((m,i)=>{
 const t=(mode?[0,52,112,130,data]:[52,112,112,130,end])[i],left=mode||i<2?0:end-t
 return frame(i,m,['t '+t+' µs','NAV còn '+left+' µs'],{intervals,t,end,nav,left})
 })
},(d,p,k,{state:s})=>{
 board(d,'Chạm AP để bật hoặc tắt RTS/CTS. Kéo nút để đổi thời gian DATA.')
 radio(d,-4.28,-1.41,'A')
 radio(d,0,-1.41,'AP',{name:'Đổi chế độ',click:()=>d.set('mode',1-p.mode,true)},gold)
 radio(d,4.28,-1.41,'C',{},violet)
 for(let j=0;j<3;j++){
 d.ball(-3.15+j,.98,-1.41,.15,k===3&&p.mode?red:mint)
 d.ball(3.15-j,.98,-1.41,.15,p.mode?k===3?red:ink:k===1?mint:ice)
 }
 tag(d,0,3.16,-1.41,p.mode?k>=3?'Xung đột':'Không có CTS':'NAV · '+s.left+' µs')
 timeline(d,s.intervals,s.t,s.end,.16)
 rail(d,'data',p.data,140,800,p.data+' µs')
})
function device(d,x,z,name,c=ice,action={}){
 const g=d.group(x,0,z,action)
 d.box(0,.36,0,1.88,.63,1.11,ink,g);d.box(0,.69,0,1.89,.16,1.12,c,g)
 for(let i=-1;i<=1;i++)d.box(.49*i,.35,.58,.33,.17,.09,i===0?gold:mint,g)
 tag(d,0,1.08,0,name,c,g)
}
lesson(303,'VLAN và thẻ 802.1Q','virtual LAN tagged untagged access trunk broadcast',
 'A gửi quảng bá qua hai switch. Chọn VLAN của A để xem máy nào nhận được khung và thẻ nào xuất hiện trên trunk.',
 'Cổng access gán VLAN cho khung vào.|Cổng trunk gắn thẻ nếu VLAN được phép.|Switch bên kia chỉ phát trong cùng VLAN.',
 'v = PVID(cổng vào)|phát tới cổng cùng VLAN|nếu v được phép, gắn VID|bỏ thẻ trước cổng access',
 'Thẻ = TPID 16 bit + PCP 3 bit + DEI 1 bit + VID 12 bit\nF_tag = F + 4 byte (giữ nguyên tải và đệm)',
 ['VLAN chia một hạ tầng chuyển mạch thành các miền quảng bá. Cổng access nhận khung không gắn thẻ và gán VLAN theo cấu hình cổng. Switch chỉ chuyển quảng bá tới các cổng khác đang chuyển tiếp trong VLAN đó.',
 'Trong ví dụ này, trunk giữa hai switch gắn thẻ cho cả hai VLAN. VID 0 dùng cho thẻ ưu tiên và 4095 dành riêng, nên dải ID thông thường là 1–4094. Thẻ nằm sau MAC nguồn, FCS được tính lại khi khung thay đổi. Muốn liên lạc giữa hai VLAN cần xử lý tầng mạng.'],
 ['A và B trên S1 cùng VLAN 10, C và D trên S2 thuộc VLAN 10 và 20. A phát quảng bá với tải 100 byte, khung dài 14+100+4 = 118 byte.',
 'S1 gửi tới B và lên trunk cho phép cả hai VLAN. Khung trên trunk dài 118+4 = 122 byte.',
 'S2 bỏ thẻ và gửi tới C, không gửi tới D. Có 1+1 = 2 máy nhận, mỗi máy thấy khung 118 byte.'],
 ['A thuộc VLAN 20, trunk chỉ cho VLAN 10. Có mấy máy ở S2 nhận?',['0','1','2'],0,'Trunk loại khung VLAN 20 trước khi nó tới S2.'],
 [opt('src','VLAN A','10','20'),opt('limit','Trunk','10 và 20','Chỉ 10','Chỉ 20')],({src,limit})=>{
 const vid=10+10*src,pass=!limit||limit*10===vid,local=vid===10,remote=pass?(local?'C':'D'):''
 return ['A gửi khung 118 byte không thẻ. S1 gán VLAN '+vid+'.',
 local?'B cùng VLAN nên nhận một bản sao.':'B thuộc VLAN 10, không nhận bản sao.',
 pass?'Trunk cho phép VLAN '+vid+'. Thêm 4 byte, khung dài 122 byte.':'Trunk chặn VLAN '+vid+'. S2 không thấy khung.',
 (pass?'S2 bỏ thẻ, chuyển khung 118 byte cho '+remote+'. ':'')+'Có '+(Number(local)+Number(pass))+' máy nhận.']
 .map((msg,i)=>frame(i,msg,['VLAN '+vid,'Đã nhận '+(Number(i>0&&local)+Number(i===3&&pass))],{vid,pass,local,remote}))
},(d,p,k,{state:s})=>{
 board(d,'Kéo A sang ngang để đổi VLAN. Chạm đường trunk để đổi danh sách VLAN.',39,.67,0)
 const c=s.local?mint:violet
 device(d,-2,0,'S1');device(d,2,0,'S2')
 const trunk=d.group(0,.37,0,{name:'Đổi VLAN trên trunk',click:()=>d.set('limit',(p.limit+1)%3,true)})
 d.box(0,0,0,2.7,.27,.45,k>=2?s.pass?c:red:paper,trunk)
 tag(d,0,1.83,-1.69,'Trunk '+['10 + 20','10','20'][p.limit])
 tag(d,0,.29,1.56,k>=2?s.pass?'VID '+s.vid:'Chặn':'Quảng bá',k>=2&&!s.pass?red:paper)
 ;[['A',-4.49,-1.74,c,true],['B',-4.49,1.78,mint,k>=1&&s.local],['C',4.49,-1.74,mint,k===3&&s.remote==='C'],['D',4.49,1.78,violet,k===3&&s.remote==='D']].forEach(([name,x,z,color,on])=>{
 const side=Math.sign(x)*2
 device(d,x,z,name+' · '+(color===mint?10:20),color,name==='A'?tap('Đổi VLAN của A',()=>d.set('src',1-p.src,true)):{})
 d.line([x,.3,z],[side,.3,0],.1,on?gold:ink)
 if(on&&name!=='A')marker(d,x,.84,z+.64,gold,name)
 })
 marker(d,...(k===0?[-3.55,.84,-1.22]:k===1?[-2,.89,.46]:k===2||!s.pass?[0,.86,0]:[2,.89,.46]),!s.pass&&k>=2?red:gold)
})
lesson(304,'Cây bao trùm STP','Spanning Tree Protocol IEEE 802.1D BPDU root bridge designated port',
 'Ba switch tạo một vòng kín dễ làm quảng bá lặp vô hạn. Điều chỉnh chi phí đường tới gốc để tìm cổng cần chặn.',
 'Chọn bridge ID nhỏ nhất làm gốc.|Mỗi switch khác chọn cổng có chi phí về gốc thấp nhất.|Trên mỗi đoạn chọn một cổng chỉ định, chặn cổng dư.',
 'root = min(BID)|dB = min(AB, BC + AC)|dC = min(AC, BC + AB)|chọn cổng chỉ định|chặn cổng dư',
 'Chi phí qua láng giềng = chi phí báo trong BPDU + chi phí cổng vào\nMạng liên thông n switch nối điểm tới điểm giữ n−1 liên kết trên cây.',
 ['STP dùng bản tin BPDU để so sánh gốc và đường tới gốc. Trong tam giác này BID của A nhỏ hơn B rồi tới C. Chi phí cổng hai đầu bằng nhau. Nếu tổng chi phí bằng nhau, cổng nhận từ switch có BID nhỏ hơn thắng nên ưu tiên đường trực tiếp từ A.',
 'Trên mỗi đoạn, switch quảng bá chi phí tới gốc tốt hơn giữ vai trò chỉ định. Hòa thì xét BID. Cổng không phải cổng gốc hay cổng chỉ định sẽ ngăn chuyển tiếp khung dữ liệu. STP tối ưu đường về gốc theo quy tắc của nó, tổng trọng số cây có thể lớn hơn cây khung nhỏ nhất.'],
 ['AB = 4, AC = 5, BC = 2. BID nhỏ nhất là A nên d(A) = 0.',
 'B chọn min(4, 2+5) = 4. C chọn min(5, 2+4) = 5. Cả hai đều có cổng gốc hướng tới A.',
 'B quảng bá 4 trên BC, tốt hơn 5 của C. B là đầu chỉ định, C chặn cổng về B. Cây giữ 3−1 = 2 liên kết với tổng chi phí 9.'],
 ['Nếu AB = 4, AC = 8, BC = 2, C đi về gốc thế nào?',['Qua B, giá 6','Trực tiếp, giá 8','Qua B, giá 10'],0,'Qua B chỉ tốn 2+4 = 6, thấp hơn đường trực tiếp 8.'],
 [num('ac','Giá AC',5,1,9),num('bc','Giá BC',2,1,6)],({ac,bc})=>{
 const b=Math.min(4,bc+ac),c=Math.min(ac,bc+4)
 const blocked=b<4?'BA':c<ac?'CA':b<=c?'CB':'BC'
 const parentB=b<4?'C':'A',parentC=c<ac?'B':'A'
 return ['A có BID nhỏ nhất, trở thành gốc. Chi phí tại A bằng 0.',
 'B so 4 với '+(bc+ac)+'. Cổng gốc nối '+parentB+', giá '+b+'.',
 'C so '+ac+' với '+(bc+4)+'. Cổng gốc nối '+parentC+', giá '+c+'.',
 'Trên AB và AC, A là đầu chỉ định. Trên BC, '+(b<=c?'B':'C')+' thắng'+(b===c?' nhờ BID nhỏ hơn.':' nhờ chi phí thấp hơn.'),
 'Chặn cổng tại '+blocked[0]+' hướng tới '+blocked[1]+'. Hai liên kết còn lại tạo thành cây.']
 .map((msg,i)=>frame(i,msg,['Gốc A','d(B) '+(i?b:'—'),'d(C) '+(i>1?c:'—')],{b,c,blocked,parentB,parentC}))
},(d,p,k,{state:s})=>{
 board(d,'Kéo nút để đổi chi phí AC. Chạm giá BC để đổi liên kết ngang.',40,.58,0)
 const nodes={A:[0,.36,-2.18],B:[-4.61,.36,.55],C:[4.61,.36,.55]}
 for(const [name,[x,y,z]] of Object.entries(nodes))device(d,x,z,name==='A'?'A · gốc':name+' · '+(k>=(name==='B'?1:2)?s[name.toLowerCase()]:'?'),name==='A'?gold:ice)
 for(const [edge,cost] of [['AB',4],['AC',p.ac],['BC',p.bc]]){
 const [a,b]=[...edge].map(n=>nodes[n]),off=k===4&&[...s.blocked].every(n=>edge.includes(n))
 d.line(a,b,.106,off?red:k===4?mint:ice)
 chip(d,(a[0]+b[0])/2,.76,(a[2]+b[2])/2,cost,off?red:mint,1.22,edge==='BC'?{name:'Đổi giá BC',click:()=>d.set('bc',p.bc%6+1,true)}:undefined)
 if(off){
 const [u,v]=[...s.blocked].map(n=>nodes[n])
 const x=.77*u[0]+.23*v[0],z=.77*u[2]+.23*v[2]
 d.box(x,.52,z,.19,.69,.63,red)
 tag(d,x,.87,z,'× '+s.blocked,red)
 }
 }
 rail(d,'ac',p.ac,1,9,'AC '+p.ac)
})
lesson(305,'Gộp liên kết LAG và LACP','IEEE 802.1AX Link Aggregation Control Protocol port channel EtherChannel cân bằng tải',
 'Ba dây 1 Gb/s được gộp thành một liên kết logic. Tại sao sáu luồng vẫn có thể chen nhau trên một dây duy nhất?',
 'Xác định các cổng thành viên còn hoạt động.|Ánh xạ mỗi luồng tới một cổng.|Cộng thông lượng sau khi giới hạn từng dây.',
 'm = số cổng hoạt động|với mỗi luồng i|  j = hᵢ mod m|  tải[j] += R|tổng = Σ min(tải[j], C)',
 'T = Σⱼ min(Cⱼ, Σᵢ→ⱼ Rᵢ)\nT ≤ min(Σⱼ Cⱼ, Σᵢ Rᵢ)',
 ['Các thiết bị dùng LACP trao đổi thông tin đối tác và trạng thái để xác định các cổng có thể tham gia cùng một nhóm LAG. Cách phân phối luồng do thiết bị lựa chọn. Trong mô hình, hai đầu đã hội tụ và chỉ các dây đang hoạt động nhận lưu lượng.',
 'Gán cố định một luồng cho một dây trong khi cấu hình ổn định giúp giữ thứ tự khung. Mô hình đánh số luồng từ 0, dùng hᵢ = i hoặc 3i để minh họa ánh xạ đều hay lệch. Tính thông lượng một chiều trong tải kéo dài, bỏ qua mào đầu và thời gian hội tụ khi thay đổi thành viên.'],
 ['Ba dây mỗi dây 1 000 Mb/s. Sáu luồng cùng yêu cầu 400 Mb/s nên tổng nhu cầu là 2 400 Mb/s.',
 'Với hᵢ = i, mỗi dây nhận hai luồng. Tổng phục vụ 3×min(1 000, 800) = 2 400 Mb/s.',
 'Nếu hᵢ = 3i, mọi luồng có cùng số dư 0 khi chia cho 3. Chỉ một dây được dùng, tổng còn 1 000 Mb/s.'],
 ['Có hai dây 1 Gb/s, một luồng yêu cầu 1,5 Gb/s đạt tối đa bao nhiêu?',['0,5 Gb/s','1 Gb/s','1,5 Gb/s'],1,'Theo quy tắc gán cố định, luồng chỉ đi qua một dây 1 Gb/s.'],
 [num('m','Số dây',3,1,3),num('rate','Mb/s mỗi luồng',400,100,1200),opt('mode','Ánh xạ','i','3i')],({m,rate,mode})=>{
 const f=[],loads=row(m,()=>0),ports=[],factor=mode?3:1
 function add(line,j,msg){
 const total=sum(loads.map(x=>Math.min(1000,x)))
 f.push(frame(line,msg,['Dây '+m,'Đã gán '+ports.length,'Tổng '+total+' Mb/s'],{j,loads:[...loads],ports:[...ports],total}))
 }
 add(0,-1,'Sau trao đổi LACP, có '+m+' dây hoạt động. Mỗi dây 1 000 Mb/s.')
 for(let i=0;i<6;i++){
 const h=i*factor,j=h%m
 add(1,-1,'Luồng '+i+' cần '+rate+' Mb/s và có giá trị ánh xạ '+h+'.')
 add(2,j,h+' mod '+m+' = '+j+'. Chọn dây '+j+'.')
 loads[j]+=rate;ports.push(j)
 add(3,j,'Tải dây '+j+' tăng lên '+loads[j]+' Mb/s.'+(loads[j]>1000?' Đã vượt dung lượng.':''))
 }
 add(4,-1,'Nhu cầu '+6*rate+' Mb/s. Cộng thông lượng từng dây sau khi giới hạn ở 1 000 Mb/s.');return f
},(d,p,k,{state:s})=>{
 board(d,'Kéo nút đổi tốc độ. Chạm S1 đổi số dây, S2 đổi ánh xạ.',42,.47,0)
 device(d,-4.58,-.55,'S1',ice,{name:'Đổi số dây',click:()=>d.set('m',p.m%3+1,true)})
 device(d,4.58,-.55,'S2',mint,{name:'Đổi ánh xạ',click:()=>d.set('mode',1-p.mode,true)})
 s.loads.forEach((load,j)=>{
 const z=(j-(p.m-1)/2)*1.48-.74,c=load>1000?red:s.j===j?gold:mint
 for(const side of [-1,1])d.line([4.58*side,.24,-.55],[3.36*side,.24,z],.09,ice)
 d.box(0,.24,z,6.85,.19,.3,ink)
 if(load){
 const len=6.85*Math.min(load,1000)/1000
 d.box((len-6.85)/2,.39,z,len,.16,.32,c)
 }
 tag(d,-2.29,.83,z,j+' · '+load,c)
 s.ports.forEach((port,i)=>{if(port===j)tag(d,-.56+.66*i,.83,z,i,paper)})
 })
 rail(d,'rate',p.rate,100,1200,p.rate+' Mb/s')
})
})()
