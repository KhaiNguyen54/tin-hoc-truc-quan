;(()=>{
const teal='#165965',gold='#efa22c',navy='#153543',cream='#fff4ce',green='#289871',pal=['#ef5330','#16baa8','#387fd0','#985abe','#ffad1a']
const ar=s=>s.trim().split(/[, ]+/).map(Number),limit=(n,max=4)=>Math.max(0,Math.min(max,Math.round(n)))
function bars(d,p,k,f){
 const {box,cyl,group,tag,line,ball,hint,set,view}=d
 const X=j=>(j-2)*2.04
 const pair=f.mode==='pair'||f.mode==='swap'
 view(-11,23,1.86,14.1)
 hint('Kéo cột sang vị trí khác hoặc kéo lên xuống để đổi số.')
 d.base()
 box(0,.09,0,11.54,.2,5.65,'#30767b')
 box(0,.22,.3,10.66,.22,3.12,navy)
 box(0,.35,.3,10.56,.08,3.03,'#b87b3d')
 box(0,.41,.3,10.46,.1,2.97,'#ddb16a')
 for(let x of [-5.35,5.35]){
 box(x,.48,-1.55,.8,.65,1.2,navy);cyl(x,2.75,-1.55,.134,4.66,gold)
 for(let y of [1,4.65,5.05])cyl(x,y,-1.55,.215,.32,teal)
 ball(x,5.32,-1.55,.19,gold)
 }
 for(let y of [4.72,5.08])line([-5.4,y,-1.55],[5.4,y,-1.55],.112,'#d89839')
 for(let i=0;i<36;i++)box((i-17.5)*.28,4.77,-1.445,.023,.067,.025,navy)
 if(f.i>=0){
 const cx=X(f.i)+(pair?1.02:0),g=group(cx,4.87,-1.45,{id:'rail'})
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
 const x=X(j),z=.42,h=.5+v*.346,done=j>=f.end||f.fixed?.includes(j),act=f.i===j||pair&&f.i+1===j
 cyl(x,.49,z,.92,.13,navy);cyl(x,.57,z,.835,.078,done?'#73ffc9':act?'#ffd341':'#899a93')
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
 cyl(0,h+.042,0,.589,.02,new THREE.Color(pal[id]).lerp(new THREE.Color('#ffffff'),.25).getStyle(),g)
 tag(0,h*.57,.69,v,.75,'#ffffff',null,g)
 box(x,.28,2.36,1.34,.29,.74,navy)
 tag(x,.5,2.44,done?'✓  '+j:j,.44,done?'#8ffacc':act?'#ffda76':cream,navy)
 if(act&&f.i>=0){
 const a=h+.77,b=4.2
 if(a<b)line([x,a,z],[x,b,z],.027,'#ffb13b')
 }
 })
}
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
 [49,'Sắp xếp trộn','Merge sort chia đôi dãy rồi ghép hai dãy con đã sắp bằng cách lần lượt lấy phần tử nhỏ hơn ở đầu mỗi dãy.',['Chia đôi đến khi mỗi đoạn có một phần tử.','Trộn hai đoạn kề nhau theo thứ tự tăng dần.','Sao chép kết quả về và tiếp tục ở tầng trên.'],['sort(l, r): nếu r − l ≤ 1 thì về','m = (l + r) // 2','sort(l, m), sort(m, r)','a[l:r] = merge(trái, phải)'],'Mỗi tầng đệ quy xử lý tổng cộng n phần tử. Từ T(n) = 2T(n/2) + Θ(n), có Θ(n log n) thời gian cả khi đầu vào đã sắp. Cần Θ(n) ô tạm trong bản trộn mảng thông thường.\nKhi bằng nhau, ưu tiên lấy từ đoạn trái để giữ ổn định. Thử 3, 1, 3, 2, 1 và quan sát màu của hai cột cùng giá trị. Mỗi bước ghép minh họa cả lần trộn, không phải một phép so sánh.\nĐể trộn hai đoạn dài m và n cần tối đa m+n−1 lần so sánh vì sau đó một đoạn chắc chắn đã cạn.',['Trộn hai đoạn dài 2 và 3 cần tối đa mấy so sánh?',['3','4','5'],1,'Sau 4 lần lấy, chỉ còn một số nên không phải so tiếp.']],
 [50,'Sắp xếp nhanh','Quicksort đặt phần tử chốt vào đúng vị trí rồi xử lý hai phần độc lập ở hai bên.',['Chọn phần tử cuối đoạn làm chốt.','Đưa các số nhỏ hơn chốt sang trái rồi đặt chốt ở biên.','Đệ quy hai bên, bỏ qua chính chốt.'],['pivot = a[r]','for j in range(l, r):','    if a[j] < pivot: swap(i++, j)','swap(i, r)','sort(l, i-1), sort(i+1, r)'],'Trong phân hoạch Lomuto, lúc đầu i = l. Trước mỗi vòng, [l,i) chỉ gồm các giá trị nhỏ hơn pivot, còn [i,j) chứa giá trị lớn hơn hoặc bằng. Đổi chỗ chốt với a[i] làm cho a[i] trở thành điểm chia đúng.\nNếu chốt luôn là phần tử lớn nhất, T(n) = T(n−1) + Θ(n) nên mất Θ(n²). Thử dãy tăng dần 1, 2, 3, 4, 5. Với hoán vị ngẫu nhiên của n khóa phân biệt, thời gian kỳ vọng là Θ(n log n).\nBản này không ổn định. Khi có nhiều khóa bằng nhau, phân hoạch ba phía có thể giảm số lần xử lý lặp.',['Dãy tăng, chốt cuối, độ phức tạp tệ nhất?',['Θ(n)','Θ(n log n)','Θ(n²)'],2,'Mỗi lần chỉ tách được một phần tử. Tổng kích thước các đoạn là cấp hai.']]
]){
 lessons[id]={title,intro:desc,steps,code,detail,quiz,params:sortParam,sim(p){
 let a=ar(p.a).map((v,id)=>({v,id})),f=[],fixed=[]
 const push=(i,line,msg)=>f.push({a:[...a],i,end:5,fixed:[...fixed],line,msg,stats:['Bước '+f.length,'Chốt '+fixed.length+'/5']})
 function rec(l,r){
 if(l>=r){if(id===50&&l===r)fixed.push(l);return}
 if(id===49){
 let m=(l+r)>>1;push(m,1,'Chia đoạn '+l+'…'+r+' sau chỉ số '+m+'.');rec(l,m);rec(m+1,r)
 const x=a.slice(l,m+1),y=a.slice(m+1,r+1)
 for(let i=l;i<=r;i++)a[i]=!y.length||x.length&&x[0].v<=y[0].v?x.shift():y.shift()
 push(l,3,'Trộn xong đoạn '+l+'…'+r+' thành '+a.slice(l,r+1).map(z=>z.v).join(', ')+'.')
 }else{
 const v=a[r].v;let i=l;push(r,0,'Chọn '+v+' làm chốt của đoạn '+l+'…'+r+'.')
 for(let j=l;j<r;j++){if(a[j].v<v){[a[i],a[j]]=[a[j],a[i]];push(i++,2,'Đưa '+a[i-1].v+' sang miền nhỏ hơn '+v+'.')}else push(j,1,a[j].v+' ≥ '+v+', giữ tại miền bên phải.')}
 ;[a[i],a[r]]=[a[r],a[i]];fixed.push(i);push(i,3,'Đặt chốt '+v+' tại chỉ số '+i+'.');rec(l,i-1);rec(i+1,r)
 }}
 rec(0,4);fixed=[0,1,2,3,4];push(-1,code.length-1,'Hoàn tất. Dãy được sắp tăng dần.');return f
 }}
 models[id]=bars
}
})()
