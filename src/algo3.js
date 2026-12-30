;(()=>{
const teal='#165965',gold='#efa22c',navy='#153543',cream='#fff4ce',green='#289871',pal=['#ef5330','#16baa8','#387fd0','#985abe','#ffad1a']
const ar=s=>s.trim().split(/[, ]+/).map(Number),limit=(n,max=4)=>Math.max(0,Math.min(max,Math.round(n)))
const slotX=j=>(j-2)*2.04
// The tray, guide rail and five sockets never depend on an input or a step.
function sortingStand({base,box,cyl,line,ball}){
 const g=base()
 box(0,.09,0,11.54,.2,5.65,'#30767b',g)
 box(0,.22,.3,10.66,.22,3.12,navy,g)
 box(0,.35,.3,10.56,.08,3.03,'#b87b3d',g)
 box(0,.41,.3,10.46,.1,2.97,'#ddb16a',g)
 for(let x of [-5.35,5.35]){
 box(x,.48,-1.55,.8,.65,1.2,navy,g);cyl(x,2.75,-1.55,.134,4.66,gold,g)
 for(let y of [1,4.65,5.05])cyl(x,y,-1.55,.215,.32,teal,g)
 ball(x,5.32,-1.55,.19,gold,g)
 }
 for(let y of [4.72,5.08])line([-5.4,y,-1.55],[5.4,y,-1.55],.112,'#d89839',g)
 for(let i=0;i<36;i++)box((i-17.5)*.28,4.77,-1.445,.023,.067,.025,navy,g)
 for(let j=0;j<5;j++){
  cyl(slotX(j),.49,.42,.92,.13,navy,g)
  box(slotX(j),.28,2.36,1.34,.29,.74,navy,g)
 }
 return g
}
function bars(d,p,k,f){
 const {box,cyl,group,tag,line,hint,set,view}=d
 const pair=f.mode==='pair'||f.mode==='swap'
 view(-10,22,2.01,14.25)
 hint('Kéo cột sang vị trí khác hoặc kéo lên xuống để đổi số.')
 if(f.i>=0){
 const cx=slotX(f.i)+(pair?1.02:0),g=group(cx,4.87,-1.45,{id:'rail'})
 box(0,0,0,pair?3.74:1.6,.78,.83,navy,g)
 box(0,0,.41,pair?3.47:1.24,.56,.1,teal,g)
 for(let x of pair?[-1.02,1.02]:[0]){
 box(x,-.12,.95,.38,.4,1.85,teal,g)
 cyl(x,-.35,1.86,.28,.35,gold,g)
 cyl(x,-.56,1.86,.19,.13,navy,g)
 cyl(x,-.64,1.86,.15,.06,'#ffe374',g)
 }
 if(pair)tag(0,.09,.65,'⇄',.57,cream,navy,g)
 }
 f.a.forEach(({v,id},j)=>{
 const x=slotX(j),z=.42,h=.5+v*.346,done=j>=f.end||f.fixed?.includes(j),act=f.i===j||pair&&f.i+1===j
 cyl(x,.57,z,.835,.078,done?'#73ffc9':act?'#ffd341':'#899a93')
 const edit=(column,newV)=>{
 let b=f.a.map(el=>el.v)
 if(column===j)b[j]=newV
 else [b[j],b[column]]=[b[column],b[j]]
 set('a',b.join(', '))
 }
 const g=group(x,.61,z,{id:'rod'+id,name:'Cột '+v+' · vị trí '+j,plane:'xy',click:()=>edit(j,v%9+1),drop:(a,b)=>edit(limit(a/2.04+2),Math.max(1,limit(v+(b-.61)*2.5,9)))})
 cyl(0,h/2,0,.705,h,pal[id],g)
 cyl(0,.11,0,.732,.17,pal[id],g)
 cyl(0,h,0,.688,.075,pal[id],g)
 cyl(0,h+.042,0,.589,.02,['#ff815e','#59cbbb','#78afe2','#b887de','#ffc257'][id],g)
 tag(0,h*.57,.69,v+'ABCDE'[id],.57,cream,navy,g)
 const record=f.buffer?.[j-f.offset]
 tag(x,.5,2.44,record?record.v+'ABCDE'[record.id]:j===f.pivot?'Chốt':done?'✓  '+j:j,.44,record||j===f.pivot?'#ffda76':done?'#8ffacc':act?'#ffda76':cream,navy)
 if(act&&f.i>=0){
 const a=h+.77,b=4.2
 if(a<b)line([x,a,z],[x,b,z],.027,'#ffb13b')
 }
 })
}
bars.stand=sortingStand
// A comparison often only changes the caption and highlighted line. A fresh
// input creates fresh records, so a handler cannot refer to an earlier run.
bars.sameScene=(a,b)=>a.i===b.i&&a.mode===b.mode&&a.end===b.end&&
 a.fixed===b.fixed&&a.buffer===b.buffer&&a.offset===b.offset&&a.pivot===b.pivot&&
 a.a.length===b.a.length&&a.a.every((item,i)=>item===b.a[i])
models[16]=models[17]=bars
models[18]=(d,p,k,f)=>{
 const {box,group,set,tag,line}=d;d.base();d.hint('Kéo một ô lên để tìm giá trị đó hoặc bấm vào ô.')
 f.a.forEach((v,i)=>{
 const x=(i-2)*2.18,ok=f.L<=i&&i<=f.R,h=ok?1.3:.25
 const act=ok&&i===f.m
 const pick=()=>set('x',v)
 let g=group(x,h/2,0,{drop:pick,plane:'xy',click:pick,name:'Tìm '+v})
 box(0,0,0,1.89,h,2.52,act?gold:ok?'#42899d':'#778a89',g);tag(0,h/2+.25,0,v,.65,navy,cream,g)
 tag(x,.09,2.16,i,.44)
 if(ok&&[f.L,f.R].includes(i))tag(x,1.92,-1.3,(i===f.L?'L':'')+(i===f.R?'R':''),.45,cream,teal)
 if(act){line([x,1.87,0],[x,3,0],.046,gold);tag(x,3.31,0,'m = '+i,.5,cream,navy)}
 })
}
models[19]=(d,p,k,f)=>{
 d.view(-7,48,.55,13.9);d.base();d.hint('Kéo C để dời buổi học, kéo B để đổi giờ kết thúc.')
 const X=t=>-4.5+t*1.52
 for(let i=0;i<=6;i++){d.tag(X(i),.28,-2.35,i+'h',.44);d.box(X(i),.04,.35,.034,.045,4.5,'#89a7af')}
 f.a.forEach(([s,b,name],j)=>{
 const z=(j-1)*1.48+.49,x=(X(s)+X(b))/2
 const g=d.group(x,.38,z,j===0?{}:{name:'Buổi '+name,click:()=>d.set(j===1?'b':'s',j===1?p.b%4+3:p.s%5+1),drop:n=>d.set(j===1?'b':'s',(j===1?b:s)+(n-x)/1.52)})
 d.box(0,0,0,(b-s)*1.52,.6,1.16,f.chosen.includes(name)?green:f.skip.includes(name)?'#888987':f.cur===name?gold:'#478ae2',g)
 d.tag(0,.49,0,name+' '+s+'–'+b,.45,navy,cream,g)
 })
 if(f.end)d.line([X(f.end),.76,-1.7],[X(f.end),.76,2.8],.055,'#ef6460')
}
models[20]=(d,p,k,f)=>{
 d.view(-6,41,.65,13.5);d.base();d.hint('Kéo đồng vào số tiền cần đổi hoặc bấm một ô tổng.')
 const w=10.7/(p.n+1)
 for(let i=0;i<=p.n;i++){
 let x=(i-p.n/2)*w,g=d.group(x,.25,1.5,{name:'Tổng '+i,click:()=>d.set('n',Math.max(3,i)),drop:()=>d.jump(i)})
 d.box(0,0,0,w-.08,.5,1.36,i===f.j?gold:f.dp[i]!=null?green:'#819599',g);d.tag(0,.46,0,f.dp[i]??'?',.43,navy,cream,g);d.tag(x,.15,2.55,i,.39)
 }
 f.coins.forEach((c,i)=>{
 let g=d.group(-4.5+i*1.53,0,-1.1,{name:'Đồng '+c,drop:x=>d.set('n',Math.max(3,limit(x/w+p.n/2,p.n))),click:()=>d.set('k',1-p.k)})
 for(let j=0;j<c;j++)d.cyl(0,j*.25+.13,0,.68,.223,gold,g)
 d.tag(0,c*.25+.17,0,c,.5,navy,cream,g)
 })
 f.used.forEach((c,i)=>{d.cyl(1+i*1.35,.3,-1,.616,.45,'#ffa732');d.tag(1+i*1.35,.74,-1,c,.47)})
}
const sortParam=lessons[17].params
for(const [id,title,desc,steps,code,detail,quiz] of [
 [49,'Sắp xếp trộn','Merge sort chia đôi dãy rồi ghép hai dãy con đã sắp bằng cách lần lượt lấy phần tử nhỏ hơn ở đầu mỗi dãy.',['Chia đôi đến khi mỗi đoạn có một phần tử.','Trộn hai đoạn kề nhau theo thứ tự tăng dần.','Sao chép kết quả về và tiếp tục ở tầng trên.'],['sort(l, r): nếu l ≥ r thì về','m = (l + r) // 2','sort(l, m), sort(m+1, r)','chọn đầu nhỏ hơn, ưu tiên trái','chép vùng đệm về a[l..r]'],'Mỗi tầng đệ quy xử lý tổng cộng n phần tử. Từ T(n) = 2T(n/2) + Θ(n), có Θ(n log n) thời gian cả khi đầu vào đã sắp. Cần Θ(n) ô tạm trong bản trộn mảng thông thường.\nKhi bằng nhau, ưu tiên lấy từ đoạn trái để giữ ổn định. Thử 3, 1, 3, 2, 1 và quan sát màu của hai cột cùng giá trị. Hàng dưới hiện vùng đệm khi trộn. Mỗi bản ghi ghi vào vùng đệm rồi chép về dãy chính được tính hai lần ghi.\nĐể trộn hai đoạn dài m và n cần tối đa m+n−1 lần so sánh vì sau đó một đoạn chắc chắn đã cạn.',['Trộn hai đoạn dài 2 và 3 cần tối đa mấy so sánh?',['3','4','5'],1,'Sau 4 lần lấy, chỉ còn một số nên không phải so tiếp.']],
 [50,'Sắp xếp nhanh','Quicksort đặt phần tử chốt vào đúng vị trí rồi xử lý hai phần độc lập ở hai bên.',['Chọn phần tử cuối đoạn làm chốt.','Đưa các số nhỏ hơn chốt sang trái rồi đặt chốt ở biên.','Đệ quy hai bên, bỏ qua chính chốt.'],['pivot = a[r], i = l','for j in range(l, r):','    if a[j] < pivot: swap(i++, j)','swap(i, r)','sort(l, i-1), sort(i+1, r)'],'Trong phân hoạch Lomuto, lúc đầu i = l. Trước mỗi vòng, [l,i) chỉ gồm các giá trị nhỏ hơn pivot, còn [i,j) chứa giá trị lớn hơn hoặc bằng. Đổi chỗ chốt với a[i] làm cho a[i] trở thành điểm chia đúng.\nNếu chốt luôn là phần tử lớn nhất, T(n) = T(n−1) + Θ(n) nên mất Θ(n²). Thử dãy tăng dần 1, 2, 3, 4, 5. Với hoán vị ngẫu nhiên của n khóa phân biệt, thời gian kỳ vọng là Θ(n log n).\nBản này không ổn định. Khi có nhiều khóa bằng nhau, phân hoạch ba phía có thể giảm số lần xử lý lặp.',['Dãy tăng, chốt cuối, độ phức tạp tệ nhất?',['Θ(n)','Θ(n log n)','Θ(n²)'],2,'Mỗi lần chỉ tách được một phần tử. Tổng kích thước các đoạn là cấp hai.']]
]){
 lessons[id]={title,intro:desc,steps,code,detail,quiz,params:sortParam,sim(p){
 const a=ar(p.a).map((v,id)=>({v,id})),f=[],fixed=[]
 let comparisons=0,writes=0
 const swap=(i,j)=>{if(i!==j){[a[i],a[j]]=[a[j],a[i]];writes+=2}}
 function push(i,line,msg,extra={}){
 f.push({a:a.slice(),i,end:5,fixed:fixed.slice(),line,msg,...extra,
 state:{sorted:a.map(r=>r.v),ids:a.map(r=>r.id),comparisons,writes},
 stats:['So sánh '+comparisons,'Ghi '+writes,id===50?'Chốt '+fixed.length+'/5':'Đệm '+(extra.buffer?.length||0)]})
 }
 function rec(l,r){
 if(l>=r){if(id===50&&l===r)fixed.push(l);return}
 if(id===49){
 const m=(l+r)>>1;push(m,1,'Chia đoạn '+l+'…'+r+' sau chỉ số '+m+'.');rec(l,m);rec(m+1,r)
 const buffer=[]
 let i=l,j=m+1
 while(i<=m||j<=r){
 const both=i<=m&&j<=r
 if(both)comparisons++
 const left=j>r||i<=m&&a[i].v<=a[j].v
 const from=left?i++:j++,node=a[from]
 buffer.push(node);writes++
 push(from,3,(both?'So hai đầu, lấy ':'Chép phần còn lại, lấy ')+node.v+'ABCDE'[node.id]+' từ nửa '+(left?'trái':'phải')+'.',{buffer:buffer.slice(),offset:l})
 }
 a.splice(l,buffer.length,...buffer);writes+=buffer.length
 push(-1,4,'Chép '+buffer.length+' số vào đoạn '+l+'…'+r+'. Dãy con đã có thứ tự.')
 }else{
 const v=a[r].v;let i=l
 push(r,0,'Chọn '+v+' làm chốt của đoạn '+l+'…'+r+'.',{pivot:r})
 for(let j=l;j<r;j++){
 const x=a[j].v;comparisons++
 if(x<v){swap(i,j);push(i,2,x+' < '+v+'. Đưa vào miền trái ở chỉ số '+i+'.',{pivot:r});i++}
 else push(j,1,x+' ≥ '+v+', giữ tại miền bên phải.',{pivot:r})
 }
 swap(i,r);fixed.push(i);push(i,3,'Đặt chốt '+v+' tại chỉ số '+i+'.');rec(l,i-1);rec(i+1,r)
 }}
 rec(0,4);fixed.splice(0,fixed.length,0,1,2,3,4)
 push(-1,code.length-1,'Đã sắp xếp. Các chữ A–E cho biết thứ tự ban đầu của năm phần tử.');return f
 }}
 models[id]=bars
}
// Three alternative strategies share exact move counters with the comparison view.
function record(a){
 const f=[],data=ar(a).map((v,id)=>({v,id}))
 let comparisons=0,writes=0
 const compare=(x,y)=>{comparisons++;return x.v-y.v}
 function emit(i,line,msg,details={}){
 f.push({a:data.slice(),i,end:5,line,msg,...details,state:{sorted:data.map(x=>x.v),ids:data.map(x=>x.id),comparisons,writes},stats:['So sánh '+comparisons,'Ghi '+writes]})
 }
 return {f,data,compare,emit,write:n=>writes+=n}
}
lessons[289]={
 title:'Nổi bọt dừng sớm',alias:'Optimized Bubble Sort early exit',
 intro:'Gắn cờ cho mỗi lượt. Khi không đổi chỗ lần nào, dãy đã có thứ tự và có thể kết thúc.',
 steps:['Đặt cờ đổi chỗ bằng sai.','Quét các cặp liền kề, đánh dấu nếu đổi.','Chốt đuôi hoặc dừng khi cờ vẫn sai.'],
 code:['for r in range(n−1,0,−1):','  changed = false','  for i in range(r):','    if a[i] > a[i+1]: swap, changed = true','  if not changed: break'],
 formula:'C = Σᵢ₌₁ᵏ (n−i) = k(2n−k−1)/2 với k lượt đã quét',
 complexity:['Tốt Θ(n), trung bình và xấu Θ(n²) với hoán vị đều của n khóa phân biệt','Θ(1)','Dãy đã sắp cần đúng n−1 lần so. Mỗi lần đổi loại một nghịch thế, kỳ vọng có n(n−1)/4 nghịch thế. Giữ thứ tự khóa bằng nhau vì chỉ đổi khi lớn hơn.'],
 stable:true,detail:'Sau mỗi lượt, số lớn nhất trong miền còn lại đã ở cuối miền. Nếu không đổi cặp nào, mọi cặp liên tiếp đã không giảm. Tính bắc cầu bảo đảm toàn miền có thứ tự.\nCờ giúp nhận ra dãy đã sắp, nhưng một số nhỏ ở cuối vẫn chỉ đi sang trái được một ô mỗi lượt. Thử [2,3,4,5,1].\nBước 1. Dãy [5,1,4,2,8] sau 4 phép so là [1,4,2,5,8]. Có 3 lần đổi.\nBước 2. Quét 3 cặp, đổi 4 và 2, được [1,2,4,5,8].\nBước 3. Quét thêm 2 cặp không đổi, dừng ở 4+3+2 = 9 phép so thay vì 10.',
 quiz:['Dãy tăng có 5 số. Bản dừng sớm so mấy lần?',['0','4','10'],1,'Cần quét một lượt 4 cặp để xác nhận.'],
 params:sortParam,sim({a}){
 const {f,data,compare,emit,write}=record(a)
 for(let r=4;r>0;r--){
 let changed=false;emit(-1,1,'Quét '+r+' cặp. Đặt lại cờ đổi chỗ.',{end:r+1})
 for(let i=0;i<r;i++){
 const x=data[i],y=data[i+1],move=compare(x,y)>0
 emit(i,2,x.v+(move?' > ':' ≤ ')+y.v+(move?', cần đổi.':', giữ nguyên.'),{mode:'pair',end:r+1})
 if(move){data[i]=y;data[i+1]=x;write(2);changed=true;emit(i,3,'Đổi hai cột. Cờ đã bật.',{mode:'swap',end:r+1})}
 }
 emit(-1,4,changed?'Đã đổi chỗ, chốt chỉ số '+r+'.':'Không đổi chỗ. Dừng sớm.',{end:changed?r:0})
 if(!changed)break
 }
 emit(-1,4,'Hoàn tất. Thử dãy tăng để thấy lợi ích của cờ dừng.',{end:0});return f
 }}
models[289]=bars
lessons[290]={
 title:'Trộn các đoạn tăng tự nhiên',alias:'Natural Merge Sort adaptive runs',
 intro:'Tìm các đoạn không giảm sẵn có rồi trộn từng cặp. Càng ít đoạn càng cần ít lượt.',
 steps:['Cắt tại mỗi vị trí giảm.','Ghép từng cặp đoạn kề nhau.','Dùng đầu ra làm nguồn cho lượt kế.'],
 code:['runs = cắt khi a[i] > a[i+1]','while len(runs) > 1:','  for cặp đoạn kề nhau:','    lấy đầu nhỏ hơn, ưu tiên trái','  chuyển sang bộ đệm mới'],
 formula:'r = 1 + Σᵢ 𝟙[a[i] > a[i+1]]     số lượt trộn = ⌈log₂ r⌉',
 complexity:['Θ(n(1+log r)), tốt Θ(n), xấu và trung bình Θ(n log n) với hoán vị đều','Θ(n) cho bộ đệm và biên các đoạn','Quét n−1 cặp để lấy r đoạn rồi mỗi lượt ghi n phần tử, kể cả đoạn lẻ. Với hoán vị đều, xét các cặp rời có xác suất giảm 1/2 độc lập nên thường có Θ(n) đoạn. Ưu tiên đầu trái khi hòa để giữ ổn định.'],
 stable:true,detail:'Đoạn không giảm cực đại kết thúc ngay trước lần giảm kế tiếp. Sau một lượt ghép cặp, các đoạn mới vẫn có thứ tự và số đoạn giảm từ r còn ⌈r/2⌉. Đây là cách trộn thích nghi đơn giản.\nBộ đếm ghi tính từng phần tử vào đích. Hai bộ đệm đổi vai trò sau mỗi lượt, không cần sao chép ngược.\nBước 1. [5,1,4,2,8] có 2 chỗ giảm nên r = 3. Các đoạn là [5], [1,4], [2,8].\nBước 2. Trộn hai đoạn đầu được [1,4,5], chép đoạn lẻ [2,8]. Tốn 2 phép so khi trộn và 5 lần ghi.\nBước 3. Lượt hai trộn thành [1,2,4,5,8] với 4 phép so. Tổng kể cả quét đầu là 4+2+4 = 10 phép so và 10 lần ghi.',
 quiz:['Khi có 5 đoạn, cần mấy lượt ghép cặp?',['2','3','5'],1,'Số đoạn giảm từ 5 xuống 3, 2 rồi 1.'],
 params:sortParam,sim({a}){
 const {f,data,compare,emit,write}=record(a)
 let ends=[]
 for(let i=0;i<4;i++){
 const cut=compare(data[i],data[i+1])>0
 if(cut)ends.push(i+1)
 emit(i,0,cut?'Gặp chỗ giảm. Kết thúc đoạn tại '+i+'.':'Cặp không giảm, nối dài đoạn.',{mode:'pair'})
 }
 ends.push(5)
 while(ends.length>1){
 const buffer=[],next=[]
 let l=0
 emit(-1,1,'Còn '+ends.length+' đoạn, các biên phải là '+ends.join(', ')+' (không tính biên).')
 for(let t=0;t<ends.length;t+=2){
 const m=ends[t],r=ends[t+1]??m
 let i=l,j=m
 while(i<m||j<r){
 const from=j===r||i<m&&compare(data[i],data[j])<=0?i++:j++
 buffer.push(data[from]);write(1)
 emit(from,3,'Ghi '+data[from].v+' vào vị trí '+(buffer.length-1)+' của vùng đệm.',{buffer:buffer.slice(),offset:0})
 }
 next.push(r);l=r
 }
 ends=next;data.splice(0,5,...buffer)
 emit(-1,4,'Đổi vai trò hai bộ đệm. Còn '+ends.length+' đoạn.')
 }
 emit(-1,4,'Chỉ còn một đoạn đã có thứ tự.',{end:0});return f
 }}
models[290]=bars
lessons[291]={
 title:'Sắp xếp bằng cây tìm kiếm',alias:'Tree Sort binary search tree BST inorder',
 intro:'Chèn từng khóa vào cây tìm kiếm nhị phân. Duyệt trái, gốc, phải để lấy dãy tăng.',
 steps:['Chèn giá trị đầu làm gốc.','Nhỏ hơn đi trái, còn lại đi phải.','Duyệt trung thứ tự để xuất dãy.'],
 code:['root = rỗng','for x in a:','  đi trái nếu x < nút, còn lại đi phải','  lưu x vào nút trống','inorder(trái), xuất nút, inorder(phải)'],
 formula:'C = Σᵢ depth(nútᵢ)     số lần ghi bản ghi = 2n',
 complexity:['Tốt và kỳ vọng Θ(n log n) với hoán vị đều của khóa phân biệt, xấu Θ(n²)','Θ(n) cho cây, thêm Θ(h) ngăn xếp với chiều cao h','Tổng độ sâu quyết định số phép so. Dãy tăng tạo một dây dài với n(n−1)/2 phép so. Mỗi khóa ghi một lần vào cây và một lần vào kết quả. Khóa bằng đi phải nên nút cũ xuất trước nút mới, giữ ổn định.'],
 stable:true,detail:'Bên trái mỗi nút chỉ có khóa nhỏ hơn, bên phải chỉ có khóa lớn hơn hoặc bằng. Theo quy nạp, duyệt trung thứ tự cho hai dãy con có thứ tự, và khóa tại gốc nằm đúng giữa chúng.\nMô hình dùng cây không tự cân bằng. Khi mọi khóa phân biệt có thứ tự ngẫu nhiên đều, gốc chia ngẫu nhiên như phân hoạch Quick Sort.\nBước 1. Dãy [5,1,4,2,8] tạo gốc 5. Chèn 1 sang trái mất 1 phép so.\nBước 2. Chèn 4 qua 5,1. Chèn 2 qua 5,1,4. Chèn 8 qua 5. Tổng 1+2+3+1 = 7 phép so.\nBước 3. Duyệt trái của 5 được [1,2,4], xuất 5 rồi 8. Có 5 lần ghi vào cây và 5 lần ghi ra.',
 quiz:['Chèn 5 khóa tăng vào cây rỗng. Tổng số phép so?',['4','7','10'],2,'Các độ sâu lần lượt là 0, 1, 2, 3, 4.'],
 params:sortParam,sim({a}){
 const {f,data,compare,emit,write}=record(a),tree=[],out=[]
 function add(i,line,msg){emit(i,line,msg,{tree:tree.map(n=>({...n})),out:out.slice()})}
 add(-1,0,'Bắt đầu với cây rỗng. Mỗi thẻ mang chữ cái của vị trí gốc.')
 for(const r of data){
 let at=tree[0],parent=-1,key
 while(at){
 parent=at.id;key=compare(r,at)<0?'left':'right'
 add(parent,2,'So '+r.v+' với '+at.v+', đi '+(key==='left'?'trái.':'phải.'))
 at=tree[at[key]]
 }
 if(parent>=0)tree[parent][key]=r.id
 tree.push({...r,parent,depth:parent<0?0:tree[parent].depth+1});write(1)
 add(r.id,3,'Chèn '+r.v+' ở độ sâu '+tree.at(-1).depth+'.')
 }
 function traverse(n){
 if(!n)return
 traverse(tree[n.left]);out.push(data[n.id]);write(1)
 add(n.id,4,'Xuất '+n.v+'. Đã ghi '+out.length+'/5 phần tử.');traverse(tree[n.right])
 }
 traverse(tree[0]);data.splice(0,5,...out);add(-1,4,'Dãy tăng nhận được là '+out.map(r=>r.v).join(', ')+'.');return f
 }}
models[291]=(d,p,k,f)=>{
 d.view(-4,14,1.96,14);d.base();d.hint('Kéo thẻ dưới để đổi vị trí. Chạm nút để xem lúc chèn.')
 const ordered=[]
 function visit(n){if(n){visit(f.tree[n.left]);ordered.push(n.id);visit(f.tree[n.right])}}
 visit(f.tree[0])
 const point=n=>[(ordered.indexOf(n.id)-(ordered.length-1)/2)*2.03,3.99-n.depth*.78,-1.8+.41*n.depth]
 for(const n of f.tree){
 const pt=point(n)
 if(n.parent>=0)d.line(point(f.tree[n.parent]),pt,.062,teal)
 const g=d.group(...pt,{id:'node'+n.id,name:'Lúc chèn '+n.v,click:()=>d.jump(frames.findIndex(q=>q.line===3&&q.i===n.id))})
 d.ball(0,0,0,.35,n.id===f.i?gold:teal,g);d.tag(0,0,.34,n.v+'ABCDE'[n.id],.48,cream,navy,g)
 }
 const input=ar(p.a)
 input.forEach((v,i)=>{
 const g=d.group((i-2)*2.06,.35,1.87,{name:'Đổi dữ liệu đầu vào',plane:'xy',click:()=>{input[i]=v%9+1;d.set('a',input.join(', '))},drop:X=>{
 const j=limit(X/2.06+2);[input[i],input[j]]=[input[j],input[i]];d.set('a',input.join(', '))}})
 d.box(0,0,0,1.75,.51,1.01,pal[i],g);d.tag(0,.12,.26,v+'ABCDE'[i],.47,cream,navy,g)
 if(f.out[i])d.tag(0,-.47,.76,f.out[i].v+'ABCDE'[f.out[i].id],.43,cream,green,g)
 })
}
})()

for(const [id,alias,time,space,why,stable] of [
 [16,'Linear search sequential search','Tốt Θ(1), trung bình và xấu Θ(n)','Θ(1)','Với một mục tiêu phân bố đều ở n vị trí, trung bình (n+1)/2 lần so. Nếu không có mục tiêu phải đọc hết.'],
 [17,'Bubble Sort','Θ(n²) trong mọi trường hợp của bản không dừng sớm','Θ(1)','Số cặp liền kề cần so là (n−1)+(n−2)+…+1 dù không có lần đổi nào. Mỗi phép đổi chỉ thực hiện khi hai khóa khác nhau.',true],
 [18,'Binary search','Tốt Θ(1), trung bình với vị trí đều và xấu Θ(log n)','Θ(1) với vòng lặp','Sau mỗi lần xét m, giữ lại nhiều nhất nửa khoảng. Chi phí này giả sử dãy có thứ tự và đọc a[m] trong Θ(1).'],
 [19,'Activity selection interval scheduling','Θ(n log n) nếu sắp bằng Merge Sort, Θ(n) khi đã sắp','Θ(n) nếu tạo danh sách đã sắp, Θ(1) để quét ngoài kết quả','Mỗi yêu cầu chỉ được xét một lần sau sắp. Ghi thêm tối đa n buổi vào danh sách kết quả.'],
 [20,'Coin change minimum coins','Θ(nk) cho tổng nguyên n và k loại đồng','Θ(n) cho bảng giá trị và đồng đã chọn','Thử tối đa k đồng mỗi tổng. Lưu một đồng tối ưu để truy ngược. Đây là thời gian giả đa thức theo giá trị n, vì biểu diễn n chỉ cần cỡ log n bit.'],
 [49,'Merge Sort','Θ(n log n) tốt, trung bình và xấu','Θ(n) vùng đệm và Θ(log n) ngăn xếp','Mỗi tầng đọc và ghi tổng cộng Θ(n) bản ghi. Trộn lấy từ trái khi hòa nên không đảo thứ tự các khóa bằng nhau.',true],
 [50,'Quick Sort Quicksort Lomuto','Tốt Θ(n log n), kỳ vọng Θ(n log n) trên hoán vị đều, xấu Θ(n²)','Ngăn xếp Θ(log n) khi chia cân bằng, Θ(n) khi lệch hoàn toàn','Với khóa phân biệt ngẫu nhiên, mỗi hạng của chốt có xác suất bằng nhau. Nếu chốt luôn lớn nhất, tổng 1+2+…+(n−1) là bậc hai. Phép đổi chốt xa có thể đảo hai khóa bằng nhau.',false]
]){
 Object.assign(lessons[id],{alias,complexity:[time,space,why]})
 if(stable!==undefined)lessons[id].stable=stable
}
