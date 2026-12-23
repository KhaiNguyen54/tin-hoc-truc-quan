// Exact, rewindable traces for dynamic programming and greedy algorithms.
;(()=>{
const dp='Quy hoạch động',greedy='Thuật toán tham lam'
const seq=n=>Array.from({length:n},(_,i)=>i),matrix=(r,c,v=null)=>seq(r).map(()=>Array(c).fill(v)),copy=a=>a.map(r=>r.slice())
const fmt=v=>String(+v.toFixed(3)).replace('.',','),letters='ABCDEFGHIJKLMN'
const num=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true})
const options=(name,label,...values)=>({name,label,options:values,value:0})
const frame=(line,msg,stats,state)=>({line,msg,stats,state})
const clrs='Cormen, Leiserson, Rivest và Stein, Introduction to Algorithms, ấn bản 4, chương '
const kt='Kleinberg và Tardos, Algorithm Design, chương '
function lab(id,lesson,scene){
 const {detail,ref,...data}=lesson
 lessons[id]={...data,family:id<268?dp:greedy,detail:[...detail,'Đọc thêm '+ref+'.'].join('\n')}
 models[id]=scene
}
const ink='#173747',blue='#4caee4',mint='#41c9a4',orange='#ef7952',gold='#ffc351',plum='#b999ef',paper='#fff6db',steel='#81a4ab',teal='#35768c'
const colors=[blue,plum,mint,orange,gold,steel]
function board(d,hint,el=48,yaw=-5,y=.58){
 d.view(yaw,el,y,13.72);d.base();d.hint(hint)
 for(const z of [-2,-1,0,1,2])d.box(0,.014,z,10.86,.019,.022,'#508794')
}
function label(d,x,y,z,s,c=ink,g,h=.451){
 d.tag(x,y,z,String(s),h,c===ink?paper:ink,c,g)
}
function slider(d,p,key,title,min,max,step=1){
 const z=2.41,x=8.9*(p[key]-min)/(max-min)-4.45
 d.box(0,.149,z,9.6,.28,.626,ink)
 for(let i=0;i<=10;i++)d.box(-4.45+i*.89,.297,z,.042,.025,.38,steel)
 const g=d.group(x,.47,z,{id:key,name:title,drop:X=>{
  const raw=min+(X+4.45)*(max-min)/8.9
  const nudge=Math.abs(X-x)>.38&&Math.abs(raw-p[key])<step/2
  d.set(key,nudge?p[key]+Math.sign(X-x)*step:raw,true)
 },click:()=>d.set(key,p[key]>=max?min:p[key]+step,true)})
 d.cyl(0,0,0,.32,.38,gold,g);d.cyl(0,.203,0,.214,.056,orange,g)
 label(d,0,.27,.49,title+' '+fmt(p[key]),paper,g,.418)
}
function tile(d,x,z,w,t,h,c,text,opts={},hot=false,size=.43){
 const g=d.group(x,0,z,opts)
 d.box(0,.088,0,w,.166,t,ink,g)
 d.box(0,.16+h/2,0,w-.082,h,t-.08,c,g)
 if(hot)d.box(0,.174+h,0,w-.14,.061,t-.158,gold,g)
 if(text==='·')d.cyl(0,h+.174,0,.082,.039,steel,g)
 else if(text!==null)label(d,0,h+.31,0,text,hot?gold:paper,g,size)
 return g
}
function segment(d,a,b,c=steel,r=.061,g){d.line(a,b,r,c,g)}
const jump=(d,n,i)=>({name:n,click:()=>d.jump(i)})
function flag(d,x,z,c){
 d.cyl(x,.86,z,.04,1.36,ink)
 d.ball(x,1.55,z,.067,paper);d.box(x+.23,1.293,z,.441,.322,.074,c)
}
function stamp(d,x,z,c,text,opts={},r=.531){
 const g=d.group(x,0,z,opts)
 d.cyl(0,.111,0,r,.213,ink,g);d.cyl(0,.307,0,r*.91,.213,c,g)
 label(d,0,.579,0,text,c,g,.46)
 return g
}

lab(258,{
 title:'Fibonacci và ghi nhớ',alias:'Fibonacci · memoization vs naive recursion',
 intro:'F(6) gọi F(4) qua hai nhánh. Đếm số lần gọi hàm nếu tính lại từ đầu và nếu tra một bảng kết quả đã lưu.',
 steps:['Dùng F(0) = 0 và F(1) = 1 làm hai trường hợp cơ sở.','Mỗi lần gọi, tra bảng trước khi đi xuống hai nhánh.','Lưu tổng khi quay về và đếm cả những lần tra trúng.'],
 code:['F(k): tăng số lần gọi','nếu k có trong M, trả M[k]','nếu k < 2, M[k] = k','nếu khác, M[k] = F(k−1) + F(k−2)','trả M[k]'],
 formula:'F(k) = F(k−1) + F(k−2). C(k) = 1 + C(k−1) + C(k−2) = 2F(k+1) − 1.',
 complexity:['Θ(φⁿ) → Θ(n)','Θ(n)','φ = (1+√5)/2. Đếm phép cộng và tra bảng là hằng số. Đệ quy thường cần ngăn xếp sâu Θ(n). Ghi nhớ thêm Θ(n) ô và vẫn dùng ngăn xếp.'],
 detail:[
 'Một cây lời gọi có thể chứa nhiều bản sao của cùng bài toán con. Ghi nhớ biến cây đó thành đồ thị phụ thuộc với đúng n+1 đối số khác nhau khi n ≥ 2. Bảng ban đầu rỗng, kể cả hai ô cơ sở.',
 'Bất biến là mọi M[k] đã ghi đều bằng F(k). Điều này đúng cho k < 2. Với k lớn hơn, hai lời gọi nhỏ hơn trả đúng theo quy nạp, nên tổng ghi vào bảng cũng đúng. Một lần tra trúng có thể thay toàn bộ cây con.',
 'Đặt C(0) = C(1) = 1. Cộng 1 vào hai vế của truy hồi số lần gọi cho dãy Fibonacci nhân đôi. Với ghi nhớ, chỉ n−1 lời gọi không cơ sở lần đầu sinh hai con. Tổng là 1 + 2(n−1).',
 'Bước 1. Với n = 6, đệ quy thường có số lần gọi từ C(0) đến C(6) là 1, 1, 3, 5, 9, 15, 25.',
 'Bước 2. Ghi nhớ lần lượt hoàn tất F(1), F(0), F(2) = 1. Khi quay về F(3), hàm tra lại F(1) và tính 1 + 1 = 2.',
 'Bước 3. F(4) = 3, F(5) = 5 và F(6) = 8. Có 7 lần tính mới và 4 lần tra trúng, tổng 11 lần gọi thay cho 25.',
 'Nếu chỉ cần giá trị cuối, có thể tính từ dưới lên bằng hai biến. Với số nguyên dài tùy ý, chi phí phép cộng cũng tăng theo số bit của F(k).'
 ],ref:clrs+'14',
 quiz:['Với bảng ban đầu rỗng và n = 5, ghi nhớ gọi hàm bao nhiêu lần?',['6','9','15'],1,'Bốn đối số 2 đến 5 sinh hai lời gọi mỗi đối số. Cộng lần gọi gốc được 9.'],
 params:[num('n','Chỉ số n',6,3,8)],
 sim({n}){
  const M=Array(n+1).fill(null),stack=[],out=[],C=[1,1]
  for(let i=2;i<=n;i++)C[i]=1+C[i-1]+C[i-2]
  let calls=0,hits=0
  const emit=(line,i,msg)=>out.push(frame(line,msg,['Gọi '+calls,'Trúng '+hits,'Thường '+C[n]],{i,M:M.slice(),stack:stack.slice(),calls,hits,naive:C[n],value:M[n]}))
  function fib(i){
   calls++;stack.push(i)
   emit(0,i,'Gọi F('+i+'). '+(M[i]===null?'Ô nhớ còn trống.':'Ô nhớ đã có kết quả.'))
   if(M[i]!==null){hits++;emit(1,i,'Đọc ngay M['+i+'] = '+M[i]+'. Không mở thêm nhánh.')}
   else if(i<2){M[i]=i;emit(2,i,'Trường hợp cơ sở. Ghi M['+i+'] = '+i+'.')}
   else{M[i]=fib(i-1)+fib(i-2);emit(3,i,'Ghi M['+i+'] = '+M[i-1]+' + '+M[i-2]+' = '+M[i]+'.')}
   stack.pop();return M[i]
  }
  const v=fib(n)
  emit(4,n,'F('+n+') = '+v+'. Tiết kiệm '+C[n]+' − '+calls+' = '+(C[n]-calls)+' lần gọi.')
  return out
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo n. Chạm ô nhớ để xem lần ghi đầu tiên.',42)
 const n=p.n,x=i=>(i-n/2)*Math.min(1.82,9.63/n)
 label(d,-4.15,.56,-2,'Ngăn xếp')
 s.stack.forEach((i,j)=>tile(d,-2.18+j*.913,-2,.864,.93,.3,blue,'F'+i,{},j===s.stack.length-1))
 if(!s.stack.length)label(d,1,.52,-2,'Đã trả về '+s.value,mint)
 s.M.forEach((v,i)=>{
  const g=tile(d,x(i),-.48,1.032,1.079,.177+(v||0)*.034,v===null?teal:mint,v??'·',{name:'Ghi F('+i+')',click:()=>d.jump(lessons[258].sim(p).findIndex(t=>t.state.M[i]!==null))},i===s.i)
  label(d,0,.335,.715,'M'+i,ink,g,.397)
 })
 ;[s.naive,s.calls].forEach((v,i)=>{
  const x=i?2.48:-2.48,w=4.25*v/s.naive
  d.box(x,.166,1.398,4.48,.33,.606,ink);d.box(x-2.125+w/2,.39,1.398,w,.16,.445,i?mint:orange)
  label(d,x,.54,1.398,(i?'Ghi nhớ ':'Thường ')+v,paper)
 })
 slider(d,p,'n','n',3,8)
})

// Keep the same capacity axis, but make the source of the "take" transition explicit.
const capacity=()=>num('cap','Sức chứa',6,3,8)
function pack({cap,v},repeat){
 const items=[[2,3],[3,v],[4,repeat?6:7]],table=matrix(4,cap+1),out=[]
 table[0].fill(0);table.forEach(row=>row[0]=0)
 function emit(line,i,c,msg,source=null,path=[],chosen=[]){
  out.push(frame(line,msg,['Vật '+(letters[i-1]||'–'),'Sức '+c,'Giá trị '+table[i][c]],{items,i,c,table:copy(table),source,path,chosen,repeat,value:table[i][c]}))
 }
 emit(0,0,0,'Không có vật hoặc sức chứa bằng 0 thì giá trị tối đa bằng 0.')
 for(let i=1;i<=3;i++)for(let c=1;c<=cap;c++){
  const [w,val]=items[i-1],r=repeat?i:i-1,skip=table[i-1][c]
  if(w>c){table[i][c]=skip;emit(1,i,c,letters[i-1]+' nặng '+w+' > '+c+'. Chép giá trị '+skip+' từ hàng trên.');continue}
  const take=val+table[r][c-w]
  table[i][c]=Math.max(skip,take)
  emit(3,i,c,'D['+i+','+c+'] = max('+skip+', '+val+' + D['+r+','+(c-w)+']) = max('+skip+', '+take+') = '+table[i][c]+'.',[r,c-w])
 }
 let i=3,c=cap
 const chosen=[],path=[]
 while(i&&c){
  path.push([i,c])
  if(table[i][c]===table[i-1][c])i--
  else {chosen.unshift(letters[i-1]);c-=items[i-1][0];if(!repeat)i--}
 }
 path.push([i,c])
 emit(4,3,cap,'Truy vết '+chosen.join(' + ')+', nặng '+(cap-c)+'/'+cap+'. Tổng giá trị '+table[3][cap]+'.',null,path,chosen)
 return out
}
function packing(d,p,k,{state:s}){
 board(d,'Kéo sức chứa. Chạm ô để xem phép tính, chạm B để đổi giá.',56,-3)
 const w=8.6/(p.cap+1),x=j=>-3.16+(j+.5)*w,z=i=>-1.55+i*.934
 for(let j=0;j<=p.cap;j++)label(d,x(j),.332,-2.465,j,ink,null,.419)
 label(d,-4.33,.332,-2.465,(s.repeat?'∞':'0/1')+' · kg / giá',s.repeat?mint:paper)
 s.table.forEach((row,i)=>{
  const opts=i===2?{name:'Đổi giá B',click:()=>d.set('v',p.v===7?3:p.v+1,true)}:jump(d,'Xem hàng '+i,i?p.cap*i:0)
  tile(d,-4.386,z(i),2.297,.878,.239,i?colors[i-1]:steel,i?letters[i-1]+' · '+s.items[i-1].join(' / '):'Rỗng',opts)
  row.forEach((v,j)=>{
   const path=s.path.some(([a,b])=>i===a&&b===j),from=s.source?.[0]===i&&s.source[1]===j,hot=s.i===i&&s.c===j
   const c=path?mint:from?plum:hot?gold:!s.path.length&&i===s.i-1&&j===s.c?orange:v===null?teal:blue
   tile(d,x(j),z(i),w-.05,.869,.112+.018*(v??0),c,v??'·',jump(d,'Ô '+i+', '+j,i&&j?(i-1)*p.cap+j:0),hot)
  })
 })
 slider(d,p,'cap','kg',3,8)
}
lab(259,{
 title:'Ba lô 0/1',alias:'0/1 knapsack · dynamic programming',
 intro:'Mỗi vật chỉ có một chiếc. Thử chọn đồ để tổng giá trị lớn nhất mà khối lượng không vượt sức chứa của ba lô.',
 steps:['D[i,c] là giá trị tốt nhất với i vật đầu và giới hạn c.','So sánh bỏ và lấy vật i. Cả hai nhánh đều đọc hàng trước.','Đi ngược bảng để khôi phục một tập vật tối ưu.'],
 code:['D[0,c] = D[i,0] = 0','nếu wᵢ > c, chép D[i−1,c]','lấy = vᵢ + D[i−1,c−wᵢ]','D[i,c] = max(D[i−1,c], lấy)','truy vết từ D[n,W]'],
 formula:'D[i,c] = max(D[i−1,c], vᵢ + D[i−1,c−wᵢ]) khi wᵢ ≤ c.',
 complexity:['Θ(nW)','Θ(nW)','Với khối lượng và sức chứa W nguyên dương, bảng đầy đủ có (n+1)(W+1) ô. Truy vết lặp tốn tối đa n bước. Đây là thời gian giả đa thức theo W.'],
 detail:[
 'Biến nhị phân xᵢ cho biết có lấy vật i hay không. Ta tối đa hóa Σvᵢxᵢ dưới ràng buộc Σwᵢxᵢ ≤ W. Vật có tỷ số giá trị trên khối lượng lớn nhất đôi khi khiến phần trống còn lại khó dùng.',
 'Bất biến sau hàng i là mọi ô trên hàng đều tối ưu với i vật đầu. Nếu bỏ vật i, lời giải nằm ở hàng i−1. Nếu lấy, phần còn lại phải tối ưu trên i−1 vật với c−wᵢ, nếu không có thể thay để cải thiện. Hai trường hợp vét hết khả năng.',
 'Bước 1. W = 6, các cặp (khối lượng, giá trị) là A(2,3), B(3,4), C(4,7). Hàng A từ c = 0 đến 6 là 0, 0, 3, 3, 3, 3, 3.',
 'Bước 2. Với B tại c = 6, so 3 với 4 + D[1,3] = 7. Được D[2,6] = 7 và D[2,2] vẫn bằng 3.',
 'Bước 3. Với C, D[3,6] = max(7, 7 + 3) = 10. Giảm c xuống 2, bỏ B và lấy A. Hai vật C và A nặng đúng 6.',
 'Có thể nén còn một hàng Θ(W) nếu chỉ cần giá trị. Khi đó duyệt c giảm dần để không đọc lại kết quả vừa dùng vật i. Đổi hướng duyệt sẽ cho phép lặp vật.'
 ],ref:kt+'6',
 quiz:['Chỉ có một vật nặng 2 giá 3, W = 4. Kết quả ba lô 0/1 là bao nhiêu?',['3','6','0'],0,'Vật chỉ xuất hiện một lần. Sức chứa thừa được phép để trống.'],
 params:[capacity(),num('v','Giá B',4,3,7)],sim:p=>pack(p,false)
},packing)
lab(260,{
 title:'Ba lô không giới hạn',alias:'Unbounded knapsack · complete knapsack',
 intro:'Mỗi loại hàng có thể lấy nhiều chiếc. Quan sát cách thay đổi một chỉ số trong công thức khiến một vật có thể xuất hiện lặp lại.',
 steps:['Khởi tạo hàng rỗng và cột sức chứa 0.','Duyệt c tăng dần. Khi lấy một vật, tra phần còn lại trên cùng hàng.','Truy vết sang trái khi lấy, lên trên khi bỏ qua một loại.'],
 code:['D[0,c] = D[i,0] = 0','nếu wᵢ > c, chép D[i−1,c]','lấy = vᵢ + D[i,c−wᵢ]','D[i,c] = max(D[i−1,c], lấy)','truy vết tới biên bảng'],
 formula:'D[i,c] = max(D[i−1,c], vᵢ + D[i,c−wᵢ]) với wᵢ ≤ c.',
 complexity:['Θ(nW)','Θ(nW)','Bảng truy vết cho n loại, sức chứa nguyên W và trọng lượng nguyên dương. Mỗi bước truy vết giảm i hoặc c. Nếu chỉ cần giá trị thì dùng một hàng Θ(W).'],
 detail:[
 'Số lượng mỗi loại là một số nguyên không âm. Khối lượng dương vừa bảo đảm hữu hạn vừa khiến liên kết trong hàng luôn đi về cột nhỏ hơn. Loại hàng khối lượng 0 và giá trị dương làm mục tiêu không bị chặn.',
 'Sau ô c của hàng i, lời giải cho mọi sức chứa đến c với i loại đã đúng. Một phương án tối ưu hoặc không lấy loại i, hoặc có thể bỏ ra một chiếc i để còn một phương án tối ưu cho cùng i loại và sức chứa nhỏ hơn.',
 'Bước 1. Dùng A(2,3), B(3,5), C(4,6), W = 6. Chỉ với A, D[1,2] = 3, D[1,4] = 6 và D[1,6] = 9.',
 'Bước 2. B đem lại D[2,3] = 5. Tại c = 6, nhánh lấy B đọc chính ô này nên D[2,6] = max(9, 5 + 5) = 10.',
 'Bước 3. Với C, lấy một chiếc đạt 6 + D[3,2] = 9 < 10. Bỏ C rồi đi ngang từ c = 6 qua 3 đến 0 cho hai chiếc B.',
 'Nếu bắt buộc lấp đầy ba lô, chỉ khởi tạo D[0,0] = 0 và đánh dấu các sức chứa dương ở hàng rỗng là không thể đạt được.'
 ],ref:'Dasgupta, Papadimitriou và Vazirani, Algorithms, mục 6.4',
 quiz:['Khi nén còn một hàng và muốn lặp vật, duyệt c ra sao?',['Giảm dần','Tăng dần','Chỉ xét c = W'],1,'Duyệt tăng dần để D[c−w] đã có thể chứa một hay nhiều bản sao của vật đang xét.'],
 params:[capacity(),num('v','Giá B',5,3,7)],sim:p=>pack(p,true)
},packing)


lab(261,{
 title:'Dãy con tăng dài nhất',alias:'Longest increasing subsequence · LIS',
 intro:'Có thể bỏ qua phần tử nhưng phải giữ nguyên thứ tự. Tìm một dãy con tăng nghiêm ngặt có nhiều phần tử nhất.',
 steps:['Khởi tạo mỗi phần tử thành một dãy dài 1.','Xét mọi vị trí trước có giá trị nhỏ hơn để nối dài.','Lần theo chỉ số cha từ vị trí có độ dài lớn nhất.'],
 code:['L[i] = 1, cha[i] = ∅','xét j < i có a[j] < a[i]','nếu L[j]+1 > L[i], ghi cha j','L[i] = max(L[i], L[j]+1)','truy vết từ argmax L'],
 formula:'L[i] = 1 + max({0} ∪ {L[j] | j < i và a[j] < a[i]}).',
 complexity:['Θ(n²)','Θ(n)','Xét n(n−1)/2 cặp chỉ số dù dãy tăng hay giảm. Hai mảng độ dài và cha có n ô mỗi mảng. Truy vết bằng vòng lặp.'],
 detail:[
 'Phân biệt dãy con với đoạn liên tiếp. Bài toán cho phép bỏ phần tử ở giữa. Trạng thái L[i] buộc phần tử cuối là a[i], nên phải lấy cực đại trên mọi vị trí kết thúc.',
 'Nếu dãy tối ưu kết thúc ở i có phần tử áp chót j, phần trước phải là dãy dài nhất kết thúc tại j. Nếu có dãy dài hơn, gắn a[i] vào sẽ phủ định tính tối ưu. Ngược lại mỗi j hợp lệ đều cho một dãy tăng thật.',
 'Bước 1. Với 3, 1, 2, 5, 3, 4, 7, ba độ dài đầu là 1, 1, 2. Số 2 nối được vào 1 nhưng không nối vào 3.',
 'Bước 2. Số 5 và số 3 tiếp theo đều nối được sau 2, cho độ dài 3. Số 4 chỉ nối được với nhánh qua 3 trong hai nhánh này, cho độ dài 4.',
 'Bước 3. Dãy L là 1, 1, 2, 3, 3, 4, 5. Từ 7 đi ngược qua 4, 3, 2, 1 rồi đảo lại được 1, 2, 3, 4, 7.',
 'Có thể giảm xuống O(n log n) bằng cách lưu đuôi nhỏ nhất cho từng độ dài và tìm kiếm nhị phân. Mảng đuôi cuối cùng không nhất thiết là một dãy con hợp lệ.'
 ],ref:'Dasgupta, Papadimitriou và Vazirani, Algorithms, mục 6.2',
 quiz:['Với 2, 2, 3, độ dài tăng nghiêm ngặt lớn nhất là bao nhiêu?',['3','1','2'],2,'Hai giá trị 2 bằng nhau nên chọn nhiều nhất một trong chúng rồi nối 3.'],
 params:[num('x','Số thứ 5',3,1,8),num('n','Độ dài',7,5,7)],
 sim({x,n}){
  const a=[3,1,2,5,x,4,7].slice(0,n),L=Array(n).fill(1),parent=Array(n).fill(-1),out=[]
  function emit(line,i,msg,path=[]){out.push(frame(line,msg,['Vị trí '+(i+1),'L = '+L[i],'Max '+Math.max(...L)],{a,i,L:L.slice(),parent:parent.slice(),path,value:Math.max(...L)}))}
  emit(0,0,'Mỗi số riêng lẻ tạo thành một dãy dài 1.')
  for(let i=1;i<n;i++){
   for(let j=0;j<i;j++)if(a[j]<a[i]&&L[j]+1>L[i]){L[i]=L[j]+1;parent[i]=j}
   const j=parent[i]
   emit(j<0?1:3,i,j<0?'Không có số nhỏ hơn đứng trước '+a[i]+'. Giữ L = 1.':'Nối '+a[i]+' sau '+a[j]+' ở vị trí '+(j+1)+'. L['+(i+1)+'] = '+L[j]+' + 1 = '+L[i]+'.')
  }
  const last=L.indexOf(Math.max(...L)),path=[]
  for(let i=last;i>=0;i=parent[i])path.unshift(i)
  emit(4,last,'Truy vết rồi đảo thứ tự được '+path.map(i=>a[i]).join(' < ')+'. Độ dài '+path.length+'.',path)
  return out
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo cột thứ 5 lên xuống. Chạm cột để xem cách nối dãy.',37,-5,.82)
 const x=i=>(i-(p.n-1)/2)*1.58
 slider(d,p,'x','a₅',1,8)
 s.a.forEach((v,i)=>{
  const on=s.path.includes(i)
  const opts=jump(d,'Xét số '+(i+1),i)
  if(i===4)Object.assign(opts,{plane:'xy',name:'Giá trị thứ 5',drop:(X,Y)=>d.set('x',v+Y/.297,true)})
  const g=tile(d,x(i),-.82,1.23,1.32,.18+v*.297,on?mint:i<=s.i?blue:steel,v,opts,i===s.i&&!s.path.length,.486)
  if(i===4)d.box(0,.25+v*.297,.654,.983,.116,.089,gold,g)
  label(d,x(i),.392,1.07,'L = '+s.L[i],on?mint:ink)
  if((on&&i!==s.path[0])||(!s.path.length&&i===s.i&&s.parent[i]>=0)){
   const j=s.parent[i]
   segment(d,[x(j),.43+s.a[j]*.297,-.82],[x(i),.43+v*.297,-.82],gold,.089)
  }
 })
})

function prefix({m,variant},edit){
 const a=(edit?'CAT':'ABAC').slice(0,m),b=(edit?['CUT','CART','AT']:['BABC','ACBA','BB'])[variant],n=b.length,T=matrix(m+1,n+1),out=[]
 for(let i=0;i<=m;i++)T[i][0]=edit?i:0
 for(let j=0;j<=n;j++)T[0][j]=edit?j:0
 function emit(line,i,j,msg,path=[],result=''){
  out.push(frame(line,msg,['X = '+a,'Y = '+b,'D = '+T[i][j]],{i,j,a,b,table:copy(T),path,result,value:T[i][j]}))
 }
 emit(0,0,0,edit?'Đổi tiền tố dài i thành rỗng cần i lần xóa. Từ rỗng cần j lần chèn.':'Tiền tố rỗng chỉ có dãy con chung dài 0.')
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){
  const u=T[i-1][j],l=T[i][j-1],q=T[i-1][j-1],equal=a[i-1]===b[j-1]
  T[i][j]=edit?Math.min(u+1,l+1,q+Number(!equal)):equal?q+1:Math.max(u,l)
  const expr=edit?'min('+(u+1)+', '+(l+1)+', '+(q+Number(!equal))+')':equal?q+' + 1':'max('+u+', '+l+')'
  emit(equal?2:3,i,j,a[i-1]+(equal?' = ':' ≠ ')+b[j-1]+'. D['+i+','+j+'] = '+expr+' = '+T[i][j]+'.')
 }
 const path=[],ops=[]
 let i=m,j=n
 while(i||j){
  path.push([i,j])
  if(i&&j&&a[i-1]===b[j-1]){if(!edit)ops.unshift(a[i-1]);i--;j--}
  else if(edit&&i&&j&&T[i][j]===T[i-1][j-1]+1){ops.unshift(a[i-1]+'→'+b[j-1]);i--;j--}
  else if(i&&(!j||T[i][j]===T[i-1][j]+Number(edit))){if(edit)ops.unshift('xóa '+a[i-1]);i--}
  else{if(edit)ops.unshift('chèn '+b[j-1]);j--}
 }
 path.push([0,0])
 const result=ops.join(edit?', ':'')
 emit(4,m,n,(edit?'Phép sửa từ trái sang phải là ':'Một dãy con chung dài nhất là ')+(result||'∅')+'. '+(edit?'Chi phí ':'Độ dài ')+T[m][n]+'.',path,result)
 return out
}
function strings(d,p,k,{state:s}){
 board(d,'Kéo độ dài X. Chạm nhãn Y để đổi chuỗi, chạm ô để tính.',58,-3)
 const {a,b,table}=s,x=j=>-3.12+6.9*j/b.length,z=i=>-1.56+2.88*i/a.length
 tile(d,-4.77,-2.43,1.31,.687,.158,orange,'Y →',{name:'Đổi Y',click:()=>d.set('variant',(p.variant+1)%3,true)})
 for(let j=0;j<=b.length;j++)label(d,x(j),.385,-2.43,b[j-1]||'∅',plum)
 table.forEach((row,i)=>{
  label(d,-4.77,.42,z(i),a[i-1]||'∅',blue)
  row.forEach((v,j)=>{
   const on=s.path.some(([r,c])=>r===i&&c===j),hot=i===s.i&&j===s.j
   const src=s.i&&s.j&&[0,1].includes(s.i-i)&&[0,1].includes(s.j-j)
   tile(d,x(j),z(i),1.446,.673,.12+.079*(v??0),on?mint:src&&!s.path.length?plum:v===null?teal:i*j?blue:steel,v??'·',jump(d,'D['+i+','+j+']',i*j?(i-1)*b.length+j:0),hot)
  })
 })
 label(d,4.97,.31,-1.1,'X↓',blue)
 slider(d,p,'m','|X|',1,a[0]==='C'?3:4)
}
lab(262,{
 title:'Dãy con chung dài nhất',alias:'Longest common subsequence · LCS',
 intro:'Tìm những chữ giữ cùng thứ tự trong hai chuỗi, dù giữa chúng có thể có ký tự khác. Bảng lưu độ dài trên từng cặp tiền tố.',
 steps:['Đặt hàng và cột rỗng bằng 0.','Nếu hai chữ cuối giống nhau, lấy ô chéo cộng 1. Nếu khác, chọn ô lớn hơn ở trên hoặc bên trái.','Truy ngược các ô, giữ chữ ở bước chéo khớp.'],
 code:['D[0,j] = D[i,0] = 0','duyệt i, j từ 1','nếu khớp, D[i,j] = D[i−1,j−1]+1','khác, lấy max(trên, trái)','truy vết từ D[m,n]'],
 formula:'D[i,j] = D[i−1,j−1]+1 nếu Xᵢ = Yⱼ, ngược lại lấy max(D[i−1,j], D[i,j−1]).',
 complexity:['Θ(mn)','Θ(mn)','Với hai chuỗi dài m, n dương, mỗi cặp tiền tố tốn hằng số thời gian. Lưu toàn bảng để truy vết lặp tối đa m+n bước.'],
 detail:[
 'D[i,j] là độ dài dãy con chung dài nhất của X[1..i] và Y[1..j]. Các ký tự được chọn giữ nguyên thứ tự, không cần liên tiếp. Bảng ghi độ dài nên nhiều lời giải khác nhau có thể dùng chung một giá trị.',
 'Khi hai chữ cuối trùng, có thể ghép chúng ở cuối một lời giải tối ưu. Nếu một lời giải bỏ cả hai, ta nối thêm được một chữ. Nếu chỉ dùng một chữ cuối, dịch lần khớp kia tới cuối không làm mất thứ tự. Khi khác nhau phải bỏ ít nhất một trong hai.',
 'Bước 1. X = ABAC và Y = BABC. Hàng chữ A đầu tiên có các giá trị 0, 0, 1, 1, 1 kể cả cột rỗng.',
 'Bước 2. Với AB và BAB, hai chữ cuối cùng là B. D[2,3] = 1 + D[1,2] = 2. Với ABA và BAB, hai chữ cuối khác nhau nên D[3,3] = max(2,2) = 2.',
 'Bước 3. C khớp C, cho D[4,4] = 2 + 1 = 3. Ưu tiên đi lên khi hòa thu được ABC. BAC cũng đạt 3.',
 'Khi chỉ cần độ dài, giữ hai hàng với chiều ngắn hơn làm số cột. Nếu cần đồng thời khôi phục dãy trong bộ nhớ tuyến tính, có thể dùng thuật toán Hirschberg.'
 ],ref:clrs+'14',
 quiz:['ABC và ACB có dãy con chung dài nhất dài bao nhiêu?',['1','2','3'],1,'Chọn AB hoặc AC được 2. Thứ tự B, C bị đảo nên không thể giữ cả ba chữ.'],
 params:[num('m','Độ dài X',4,1,4),options('variant','Y','BABC','ACBA','BB')],sim:p=>prefix(p,false)
},strings)
lab(263,{
 title:'Khoảng cách Levenshtein',alias:'Levenshtein edit distance · sequence alignment',
 intro:'Đổi chuỗi X thành Y với số lần chèn, xóa và thay ký tự ít nhất. Chạm từng ô để so sánh ba cách kết thúc.',
 steps:['Đặt chi phí đổi một tiền tố sang chuỗi rỗng bằng độ dài tiền tố.','Thử xóa, chèn và đi chéo để giữ hoặc thay một chữ.','Lần theo các ô đạt chi phí nhỏ nhất để khôi phục phép sửa.'],
 code:['D[i,0] = i, D[0,j] = j','xóa = trên + 1, chèn = trái + 1','nếu khớp, đi chéo miễn phí','khác, lấy min(xóa, chèn, chéo+1)','đọc ngược các phép sửa'],
 formula:'D[i,j] = min(D[i−1,j]+1, D[i,j−1]+1, D[i−1,j−1]+[Xᵢ ≠ Yⱼ]).',
 complexity:['Θ(mn)','Θ(mn)','Chi phí đơn vị và so sánh ký tự trong thời gian hằng số. Bảng cho hai chuỗi độ dài dương m và n giữ đủ dữ liệu truy vết, không cần đệ quy.'],
 detail:[
 'Coi mỗi cặp độ dài tiền tố (i,j) là một đỉnh. Đường xuống xóa một chữ của X, đường sang phải chèn một chữ của Y. Đường chéo khớp hai ký tự với chi phí 0 nếu bằng nhau hoặc 1 khi thay thế.',
 'Mọi cách căn chỉnh kết thúc bằng một trong ba bước trên. Phần trước bước cuối phải có chi phí nhỏ nhất cho hai tiền tố ngắn hơn. Duyệt theo hàng bảo đảm cả ba đỉnh nguồn đã có khoảng cách đúng. Khoảng cách này không có phép hoán vị hai ký tự kề.',
 'Bước 1. Đổi CAT sang CUT. Hàng rỗng là 0, 1, 2, 3. Vì C khớp C nên D[1,1] = 0.',
 'Bước 2. Với CA và CU, xóa hay chèn đều tốn 2. Thay A bằng U chỉ tốn D[1,1] + 1 = 1.',
 'Bước 3. Hai chữ T khớp nên D[3,3] = D[2,2] = 1. Đi chéo ba lần cho một thay thế và hai lần giữ chữ.',
 'Thử Y = CART để quan sát bước chèn R. Nếu chỉ tính khoảng cách, có thể dùng hai hàng và bộ nhớ Θ(min(m,n)).'
 ],ref:'Dasgupta, Papadimitriou và Vazirani, Algorithms, mục 6.3',
 quiz:['Đổi AB thành BA với các phép Levenshtein đơn vị mất bao nhiêu?',['1','2','0'],1,'Có thể thay cả hai chữ. Một lần chèn hoặc xóa làm đổi chiều dài, một lần thay chỉ sửa được một vị trí.'],
 params:[num('m','Độ dài X',3,1,3),options('variant','Y','CUT','CART','AT')],sim:p=>prefix(p,true)
},strings)


lab(264,{
 title:'Đặt ngoặc chuỗi ma trận',alias:'Matrix chain multiplication · optimal parenthesization',
 intro:'Tích các ma trận giữ nguyên thứ tự nhưng có nhiều cách đặt ngoặc. Thay kích thước chung để xem cách nhân nào cần ít phép nhân vô hướng nhất.',
 steps:['Mỗi ma trận đơn có chi phí 0.','Xét đoạn từ ngắn đến dài và thử từng vị trí chia k.','Ghi vị trí rẻ nhất, sau đó khôi phục cây phép nhân.'],
 code:['M[i,i] = 0','tăng độ dài đoạn từ 2 đến n','thử i ≤ k < j','q = M[i,k]+M[k+1,j]+pᵢ₋₁pₖpⱼ','giữ q nhỏ nhất và k tương ứng','dựng ngoặc theo k đã lưu'],
 formula:'M[i,j] = minᵢ≤ₖ<ⱼ (M[i,k] + M[k+1,j] + pᵢ₋₁pₖpⱼ).',
 complexity:['Θ(n³)','Θ(n²)','Với n ma trận, số vị trí chia được thử là (n³−n)/6. Hai bảng chi phí và điểm chia chiếm Θ(n²), ngăn xếp dựng ngoặc sâu tối đa n.'],
 detail:[
 'Ma trận thứ i có pᵢ₋₁ hàng và pᵢ cột. Nhân cổ điển một ma trận r × s với một ma trận s × t tốn rst phép nhân vô hướng. Cách đặt ngoặc thay kích thước trung gian nhưng giữ kết quả đại số.',
 'Trong cách đặt ngoặc tối ưu, phép nhân cuối chia chuỗi tại k. Hai tích con lần lượt có kích thước pᵢ₋₁ × pₖ và pₖ × pⱼ, độc lập với cách tính bên trong. Thay một tích con bằng cách rẻ hơn sẽ giảm tổng, nên cả hai phải tối ưu.',
 'Bước 1. A, B, C, D có kích thước 5×10, 10×3, 3×12, 12×5. Chi phí AB = 150, BC = 360, CD = 180.',
 'Bước 2. ABC có hai giá 360 + 600 = 960 và 150 + 180 = 330. BCD có hai giá 180 + 150 = 330 và 360 + 600 = 960.',
 'Bước 3. Ba điểm chia toàn chuỗi cho 330 + 250 = 580, 150 + 180 + 75 = 405 và 330 + 300 = 630. Chọn (AB)(CD) với 405 phép nhân.',
 'Mô hình này tối ưu số phép nhân vô hướng. Trên phần cứng thực tế, truyền dữ liệu và khả năng chạy song song cũng ảnh hưởng thời gian.'
 ],ref:clrs+'14',
 quiz:['Nhân ma trận 4×6 với ma trận 6×2 theo cách cổ điển cần bao nhiêu phép nhân?',['12','24','48'],2,'Có 4 × 2 ô kết quả và mỗi ô cần 6 tích vô hướng thành phần, tổng 48 phép nhân.'],
 params:[num('dim','Cột B',3,2,12),num('last','Cột D',5,2,10)],
 sim({dim,last}){
  const dims=[5,10,dim,12,last],M=matrix(4,4),cut=matrix(4,4),out=[]
  seq(4).forEach(i=>M[i][i]=0)
  function emit(line,i,j,k,msg,result=''){
   out.push(frame(line,msg,['Đoạn '+letters[i]+'…'+letters[j],'Tốt nhất '+M[i][j]],{dims,i,j,k,M:copy(M),cut:copy(cut),value:M[i][j],result}))
  }
  emit(0,0,0,0,'Mọi đoạn chỉ có một ma trận đều có chi phí bằng 0.')
  for(let len=2;len<=4;len++)for(let i=0,j=len-1;j<4;i++,j++)for(let k=i;k<j;k++){
   const a=M[i][k],b=M[k+1][j],q=a+b+dims[i]*dims[k+1]*dims[j+1]
   const better=M[i][j]===null||q<M[i][j]
   if(better){M[i][j]=q;cut[i][j]=k}
   emit(better?4:3,i,j,k,'Chia sau '+letters[k]+'. '+a+' + '+b+' + '+dims[i]+'×'+dims[k+1]+'×'+dims[j+1]+' = '+q+'. '+(better?'Ghi nhận.':'Giữ '+M[i][j]+'.'))
  }
  function expr(i,j){if(i===j)return letters[i];const k=cut[i][j];return '('+expr(i,k)+expr(k+1,j)+')'}
  const result=expr(0,3).slice(1,-1)
  emit(5,0,3,cut[0][3],result+' cần '+M[0][3]+' phép nhân vô hướng.',result)
  return out
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo cột B. Chạm D để đổi số cột, chạm ô để xem lần chia.',50,-4)
 s.M.forEach((row,i)=>{
  const x=-4.33+1.483*(i%2),z=-1.82+1.98*Math.floor(i/2),r=s.dims[i],c=s.dims[i+1]
  const g=d.group(x,0,z,i===3?{name:'Đổi cột D',click:()=>d.set('last',p.last===10?2:p.last+1,true)}:jump(d,'Kích thước '+letters[i],0))
  d.box(0,.098,0,1.39,.18,1.26,ink,g)
  d.box(0,.29,0,c*.103,.24,r*.096,colors[i],g)
  for(let a=1;a<c;a++)d.box((a-c/2)*.103,.421,0,.011,.013,r*.096,ink,g)
  for(let a=1;a<r;a++)d.box(0,.421,(a-r/2)*.096,c*.103,.013,.011,ink,g)
  label(d,0,.347,.809,letters[i]+' '+r+'×'+c,paper,g,.374)
  row.forEach((v,j)=>{
   if(j<i)return
   const hot=s.i===i&&s.j===j,on=s.i===i&&s.k===j||s.k+1===i&&s.j===j
   tile(d,-.47+1.573*j,-1.756+.973*i,1.474,.916,.137+(v??0)*.00018,on?mint:v===null?teal:i===j?steel:blue,v??'·',{name:letters[i]+'…'+letters[j],click:()=>d.jump(i===j?0:lessons[264].sim(p).findIndex(f=>f.state.i===i&&f.state.j===j))},hot)
   if(!i)label(d,-.47+1.573*j,.31,-2.564,letters[j])
   if(i===j)label(d,-1.53+1.573*j,.31,-1.756+.973*i,letters[i])
  })
 })
 label(d,-.248,.39,1.37,s.result||'M[i,j]',mint)
 slider(d,p,'dim','Cột B',2,12)
})

const jobs=[['A',0,3,5],['B',1,4,6],['C',3,5,5],['D',4,7,9],['E',5,8,6]]
function axis(d,top,bottom){
 for(let t=0;t<=8;t++){
  const x=-4+t*1.05
  d.box(x,.046,(top+bottom)/2,.032,.039,bottom-top,steel)
  label(d,x,.37,top-.27,t,ink,null,.407)
 }
}
function interval(d,z,job,text,c,opts,hot){
 const [,a,b]=job
 const w=(b-a)*1.05,x=-4+(a+b)*.525
 const g=tile(d,x,z,w-.046,.69,.245,c,text,opts,hot)
 for(const sign of [-1,1])d.box(sign*(w/2-.143),.436,0,.055,.047,.478,ink,g)
}
lab(265,{
 title:'Lập lịch có trọng số',alias:'Weighted interval scheduling · predecessor search',
 intro:'Một phòng chỉ phục vụ một nhóm mỗi lúc. Khi tiền thuê khác nhau, lịch có nhiều nhóm nhất có thể thu ít tiền hơn.',
 steps:['Sắp công việc theo giờ kết thúc. Khoảng [s,f) cho phép nối ngay lúc f.','Tìm p(i), công việc cuối trước i có giờ kết thúc không quá sᵢ.','So sánh bỏ i và nhận i cùng lịch tối ưu đến p(i).'],
 code:['sắp tăng theo f, D[0] = 0','p(i) = cuối cùng có f ≤ sᵢ','lấy = vᵢ + D[p(i)]','D[i] = max(D[i−1], lấy)','truy vết các công việc đã nhận'],
 formula:'D[i] = max(D[i−1], vᵢ + D[p(i)]), với p(i) = 0 khi không có công việc tương thích trước đó.',
 complexity:['Θ(n log n)','Θ(n)','Trường hợp xấu nhất khi sắp bằng so sánh và tìm từng p(i) bằng tìm kiếm nhị phân. Bảng giá trị, chỉ số và bản sao đã sắp chiếm Θ(n). Truy vết lặp.'],
 detail:[
 'Đánh số theo thời điểm kết thúc tăng dần. Khi thử nhận i, mọi việc tương thích đứng trước tạo thành đúng một tiền tố vì mọi thời điểm kết thúc không vượt sᵢ nằm liên tiếp ở đầu danh sách. Tìm biên phải của tiền tố bằng tìm kiếm nhị phân.',
 'Bất biến sau bước i là D[i] bằng doanh thu tối ưu của i việc đầu. Lịch tối ưu không nhận i thuộc tiền tố i−1. Lịch nhận i chỉ có thể thêm việc từ tiền tố p(i), và mọi lịch hợp lệ của tiền tố này đều nối được với i.',
 'Bước 1. A[0,3) giá 5, B[1,4) giá 6, C[3,5) giá 5, D[4,7) giá 9, E[5,8) giá 6. Dãy chỉ số p là 0, 0, 1, 2, 3.',
 'Bước 2. Hai tiền tố đầu đạt 5 và 6. Với C, chọn max(6, 5+5) = 10. Với D, chọn max(10, 9+6) = 15.',
 'Bước 3. E nối sau C được 6 + 10 = 16 > 15. Đi ngược qua E, C, A thu 16. Nếu tăng giá D lên 11, lịch B và D thu 17 dù chỉ có hai việc.',
 'Quy tắc chọn kết thúc sớm nhất giải bài tối đa số việc có giá như nhau. Khi có trọng số, quyết định địa phương ấy có thể bỏ lỡ lịch giá trị cao.'
 ],ref:kt+'6',
 quiz:['Một việc kết thúc lúc 5, việc sau bắt đầu lúc 5. Theo [s,f), có thể nhận cả hai không?',['Có','Không','Phụ thuộc giá'],0,'Thời điểm kết thúc không thuộc khoảng đầu. Hai khoảng không giao nhau.'],
 params:[num('v','Giá D',9,4,14),num('e','Giá E',6,2,10)],
 sim({v,e}){
  const a=copy(jobs),out=[],pred=[0],D=[0]
  a[3][3]=v;a[4][3]=e;a.sort((x,y)=>x[2]-y[2])
  function emit(line,i,msg,path=[]){
   out.push(frame(line,msg,['Xét '+i+'/5','Tối ưu '+D[i]],{a,i,D:D.slice(),pred:pred.slice(),path,value:D[i]}))
  }
  emit(0,0,'Sắp A đến E theo giờ kết thúc 3, 4, 5, 7, 8. Lịch rỗng thu 0.')
  for(let i=1;i<=5;i++){
   const [name,start,,price]=a[i-1]
   let lo=0,hi=i
   while(hi-lo>1){const mid=(lo+hi)>>1;if(a[mid-1][2]<=start)lo=mid;else hi=mid}
   pred[i]=lo
   const take=price+D[lo]
   D[i]=Math.max(D[i-1],take)
   emit(3,i,'p('+name+') = '+lo+'. So bỏ '+D[i-1]+' với nhận '+price+' + '+D[lo]+' = '+take+'. '+(take>D[i-1]?'Nhận ':'Bỏ ')+name+'.')
  }
  const path=[]
  for(let i=5;i>0;){if(D[i]>D[i-1]){path.unshift(i);i=pred[i]}else i--}
  emit(4,5,'Lịch '+path.map(i=>a[i-1][0]).join(' → ')+' thu '+path.map(i=>a[i-1][3]).join(' + ')+' = '+D[5]+'.',path)
  return out
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo giá D. Chạm khoảng để xem bước xét, chạm E để đổi giá.',55,-2)
 axis(d,-2.25,1.76)
 s.a.forEach((job,h)=>{
  const i=h+1,z=-1.737+.773*h,hot=s.i===i&&!s.path.length
  label(d,-4.882,.484,z,job[0],ink)
  interval(d,z,job,job[0]+' · '+job[3],s.path.includes(i)?mint:i===s.pred[s.i]&&!s.path.length?plum:i<=s.i?blue:steel,i===5?{name:'Đổi giá E',click:()=>d.set('e',p.e===10?2:p.e+1,true)}:jump(d,'Xét '+job[0],i),hot)
  label(d,5.017,.484,z,s.D[i]??'–',hot?gold:s.D[i]===undefined?ink:paper)
 })
 label(d,5.017,.37,-2.52,'D[i]')
 slider(d,p,'v','Giá D',4,14)
})

lab(266,{
 title:'Đếm đường đi trên lưới',alias:'Grid paths · obstacle dynamic programming',
 intro:'Robot chỉ đi sang phải hoặc xuống dưới. Di chuyển vật cản để xem số đường đến từng ô và tới đích thay đổi ra sao.',
 steps:['Gán 1 cho ô xuất phát và 0 cho vật cản.','Duyệt theo hàng. Cộng số đường từ trên và từ trái.','Đọc số đường ở góc cuối và truy vết một đường mẫu.'],
 code:['D[1,1] = 1, ngoài lưới = 0','nếu bị chặn, D[i,j] = 0','ô tự do khác nhận trên + trái','đọc D[m,n] và lần ngược'],
 formula:'D[i,j] = D[i−1,j] + D[i,j−1] tại ô tự do khác điểm xuất phát.',
 complexity:['Θ(mn)','Θ(mn)','Lưới m × n, giả sử phép cộng tốn hằng số thời gian. Giữ bảng để truy vết. Nếu chỉ đếm, một hàng Θ(n) là đủ. Số đường lớn có thể cần số nguyên nhiều từ máy.'],
 detail:[
 'Lưới là đồ thị có hướng không chu trình vì mỗi bước làm tổng chỉ số hàng và cột tăng một. Duyệt theo hàng là một thứ tự tô pô. Số 1 ở góc đầu đếm đúng một đường rỗng.',
 'Mọi đường đến ô tự do khác điểm đầu kết thúc bằng bước từ trái hoặc từ trên. Hai nhóm rời nhau vì cạnh cuối khác nhau. Mỗi đường đến một ô trước tương ứng duy nhất với một đường nối thêm cạnh cuối, nên cộng hai số không đếm trùng.',
 'Bước 1. Trên lưới 4 × 5 không vật cản, cần 3 bước xuống và 4 bước phải. Chọn 3 trong 7 vị trí cho bước xuống được 35 đường.',
 'Bước 2. Chặn ô (2,3). Có 3 cách tới ô ấy và 6 cách từ đó đến đích. Vậy 3 × 6 = 18 đường bị loại.',
 'Bước 3. Còn 35 − 18 = 17 đường. Kiểm tra bằng bảng, hàng cuối là 1, 4, 7, 11, 17 và ô đích nhận 11 + 6 = 17.',
 'Phép trừ trên thuận tiện khi chỉ có một chướng ngại. Với nhiều ô cấm, một đường có thể qua nhiều chỗ cấm nên trừ riêng từng nhóm sẽ đếm lặp. Truy hồi trên bảng vẫn áp dụng trực tiếp.'
 ],ref:clrs+'14 về quy hoạch động',
 quiz:['Ô tự do nhận 4 đường từ trên và 7 đường từ trái. Có bao nhiêu đường đến ô đó?',['28','11','7'],1,'Mỗi đường có đúng một cạnh cuối. Hai nhóm rời nhau nên có 4 + 7 đường.'],
 params:[num('col','Cột chặn',3,1,5),num('row','Hàng chặn',2,2,3)],
 sim({col,row}){
  const D=matrix(4,5),out=[]
  function emit(line,i,j,msg,path=[]){
   out.push(frame(line,msg,['Ô ('+(i+1)+','+(j+1)+')','Đường '+D[i][j]],{i,j,table:copy(D),path,value:D[i][j]}))
  }
  for(let i=0;i<4;i++)for(let j=0;j<5;j++){
   const wall=i===row-1&&j===col-1,u=i?D[i-1][j]:0,l=j?D[i][j-1]:0
   D[i][j]=wall?0:i+j?u+l:1
   emit(wall?1:i+j?2:0,i,j,wall?'Ô bị chặn nên có 0 đường.':i+j?'Từ trên có '+u+', từ trái có '+l+'. Tổng '+u+' + '+l+' = '+(u+l)+'.':'Điểm đầu có đúng một đường rỗng.')
  }
  const path=[]
  for(let i=3,j=4;;){path.unshift([i,j]);if(i+j===0)break;if(i&&D[i-1][j])i--;else j--}
  emit(3,3,4,'Có '+D[3][4]+' đường đến đích. Màu xanh lá đánh dấu một đường hợp lệ dài 7 bước.',path)
  return out
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo khối đỏ dọc hoặc ngang. Chạm một ô để xem số đường.',53,-5)
 const x=j=>(j-2)*1.96,z=i=>-2.083+i*1.153
 s.table.forEach((row,i)=>row.forEach((v,j)=>{
  const on=s.path.some(([r,c])=>i===r&&j===c),wall=p.row-1===i&&p.col-1===j,hot=s.i===i&&s.j===j
  const src=!s.path.length&&(s.i===i&&s.j-1===j||s.i-1===i&&s.j===j)
  tile(d,x(j),z(i),1.818,1.043,.2,on?mint:src?plum:v===null?teal:blue,wall?null:v??'·',jump(d,'Xét ô '+(i+1)+', '+(j+1),i*5+j),hot&&!wall)
  if(wall){
   const g=d.group(x(j),.641,z(i),{name:'Vật cản',id:'wall',drop:(X,y,Z)=>d.set({col:X/1.96+3,row:(Z+2.083)/1.153+1},null,true),click:()=>d.set('row',5-p.row,true)})
   d.box(0,0,0,1.489,.556,.902,orange,g)
   for(const a of [-.5,.5])d.box(a,.273,0,.129,.073,.877,gold,g)
   label(d,0,.399,0,'×',ink,g)
  }
 }))
 flag(d,-4.65,-2.15,blue);flag(d,4.55,1.28,mint)
 slider(d,p,'col','Cột',1,5)
})


lab(267,{
 title:'Người du lịch Held–Karp',alias:'Traveling salesman problem · Held–Karp subset dynamic programming',
 intro:'Xuất phát từ A, đi qua mỗi thành phố còn lại đúng một lần và trở về A với tổng chi phí nhỏ nhất. Đổi giá đường để chọn lại tuyến.',
 steps:['Lưu chi phí từ A đến từng thành phố đơn.','Với mỗi tập S và điểm cuối j, thử mọi điểm áp chót thuộc S bỏ j.','Khi đã đi đủ, cộng cạnh quay về A và truy vết đường đi.'],
 code:['D[{j},j] = c(A,j)','duyệt S theo kích thước tăng','với j ∈ S đặt T = S bỏ j','D[S,j] = minᵢ∈T(D[T,i]+c(i,j))','thử từng j và cộng c(j,A)','truy vết từ giá nhỏ nhất'],
 formula:'OPT = minⱼ (D[V ∖ {A},j] + c(j,A)), D[S,j] = minᵢ∈S∖{j} (D[S ∖ {j},i]+c(i,j)).',
 complexity:['Θ(n²·2ⁿ)','Θ(n·2ⁿ)','Đồ thị đầy đủ n thành phố, thao tác mặt nạ bit và tra chi phí tốn hằng số. Có (n−1)2ⁿ⁻² trạng thái hợp lệ, mỗi trạng thái thử tối đa n−2 tiền nhiệm. Lưu cha để truy vết lặp.'],
 detail:[
 'Cố định A để loại các phép quay của cùng chu trình. Tập S chỉ chứa thành phố khác A. D[S,j] là chi phí đi từ A, qua đúng các thành phố trong S mỗi nơi một lần, kết thúc ở j thuộc S. Biểu diễn B, C, D bằng các bit 1, 2, 4.',
 'Bỏ cạnh cuối i→j của đường đi tối ưu cho một đường tối ưu đến i qua S bỏ j. Nếu tồn tại đường rẻ hơn qua đúng tập đó thì nối lại j sẽ cải thiện đường ban đầu. Nhờ lưu cả tập, các đường cùng điểm cuối nhưng khác thành phố đã đi không bị gộp nhầm.',
 'Bước 1. Chi phí hai chiều AB = 10, AC = 15, AD = 20, BC = 35, BD = 25, CD = 30. Ba trạng thái đơn là 10, 15, 20.',
 'Bước 2. D[{B,D},D] = 10 + 25 = 35 và D[{B,D},B] = 20 + 25 = 45. Đến C cuối cùng qua đủ ba nơi tốn min(45+35, 35+30) = 65.',
 'Bước 3. Quay từ C về A tốn thêm 15, tổng 80. Nếu điểm cuối là B hoặc D, tổng lần lượt 80 và 95. Hai chiều A–B–D–C–A và A–C–D–B–A cùng tối ưu.',
 'Số tập vẫn tăng theo hàm mũ. Lợi thế so với liệt kê (n−1)! hoán vị là chia sẻ mọi tiền tố có cùng tập đã thăm và cùng đích.'
 ],ref:'Held và Karp, A Dynamic Programming Approach to Sequencing Problems, 1962',
 quiz:['Có 4 thành phố kể cả A. Bao nhiêu trạng thái (S,j) hợp lệ, không tính A?',['8','12','24'],1,'Chọn j theo 3 cách. Mỗi thành phố khác j và A có thể có hoặc vắng trong S, cho 3 × 4 = 12.'],
 params:[num('bd','Giá BD',25,10,45),num('bc','Giá BC',35,15,45)],
 sim({bd,bc}){
  const cost=[[0,10,15,20],[10,0,bc,bd],[15,bc,0,30],[20,bd,30,0]],D=matrix(8,4),parent=matrix(8,4),out=[]
  const ends=mask=>[1,2,3].filter(j=>mask&(1<<(j-1)))
  function path(mask,j){
   const a=[]
   while(j){a.unshift(j);const prev=parent[mask][j];mask^=1<<(j-1);j=prev}
   return [0,...a]
  }
  function emit(line,mask,j,msg,value=D[mask][j],close=false){
   const route=path(mask,j)
   if(close)route.push(0)
   out.push(frame(line,msg,['S = '+ends(mask).map(i=>letters[i]).join(''),'Cuối '+letters[j],'Giá '+value],{cost,mask,j,route,value,table:copy(D)}))
  }
  for(const mask of [1,2,4,3,5,6,7])for(const j of ends(mask)){
   const T=mask^(1<<(j-1))
   if(!T){D[mask][j]=cost[0][j];parent[mask][j]=0;emit(0,mask,j,'Đường trực tiếp A → '+letters[j]+' tốn '+D[mask][j]+'.');continue}
   const tries=[]
   for(const i of ends(T)){
    const v=D[T][i]+cost[i][j]
    tries.push(D[T][i]+' + '+cost[i][j])
    if(D[mask][j]===null||v<D[mask][j]){D[mask][j]=v;parent[mask][j]=i}
   }
   emit(3,mask,j,'Đến '+letters[j]+' qua '+letters[parent[mask][j]]+'. '+(tries.length>1?'min('+tries.join(', ')+')':tries[0])+' = '+D[mask][j]+'.')
  }
  let best=Infinity,end
  for(let j=1;j<=3;j++){
   const v=D[7][j]+cost[j][0]
   if(v<best){best=v;end=j}
   emit(4,7,j,'Khép vòng từ '+letters[j]+'. '+D[7][j]+' + '+cost[j][0]+' = '+v+'. Tốt nhất hiện tại '+best+'.',v,true)
  }
  emit(5,7,end,'Chu trình '+[...path(7,end),0].map(i=>letters[i]).join(' → ')+' đạt giá nhỏ nhất '+best+'.',best,true)
  return out
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo giá BD. Chạm nhãn BC để đổi giá, chạm thành phố để xét.',51,-3)
 const points=[[-4.31,-1.959],[1.42,-1.959],[1.42,1.185],[-4.31,1.185]]
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const [x,z]=points[i],[X,Z]=points[j]
  const on=s.route.some((v,t)=>t&&(v===i&&s.route[t-1]===j||v===j&&s.route[t-1]===i))
  segment(d,[x,on?.37:.206,z],[X,on?.37:.206,Z],on?gold:steel,on?.104:.061)
  const t=j-i===2?.28:.5
  const g=d.group(x+(X-x)*t,.446,z+(Z-z)*t,i===1&&j===2?{name:'Đổi giá BC',click:()=>d.set('bc',p.bc===45?15:p.bc+5,true)}:{})
  d.box(0,0,0,.8,.221,.52,ink,g)
  label(d,0,.192,0,s.cost[i][j],on?gold:paper,g)
 }
 points.forEach(([x,z],i)=>{
  const g=stamp(d,x,z,s.j===i?gold:s.route.includes(i)?mint:blue,letters[i],jump(d,i?'Đi tới '+letters[i]:'Khép vòng',i?i-1:15),.57)
  for(let j=0;j<3;j++)d.box((j-1)*.237,.626+j*.122,-.226,.2,.448+j*.246,.223,i===0?orange:steel,g)
 })
 label(d,3.932,.523,-2.074,'Tập · cuối')
 label(d,3.932,.515,-1.128,s.route.filter(Boolean).sort().map(i=>letters[i]).join('')+' · '+letters[s.j],plum)
 tile(d,3.923,.06,2.388,1.083,.275,mint,'Giá '+s.value,jump(d,'Xem kết quả',15))
 label(d,3.93,.46,1.202,s.route.map(i=>letters[i]).join('→'),paper)
 slider(d,p,'bd','BD',10,45)
})

lab(268,{
 title:'Ba lô chia được',alias:'Fractional knapsack · greedy exchange argument',
 intro:'Có thể mua một phần lô hàng và trả theo khối lượng. Sắp theo giá trị mỗi kilôgam rồi lấy đến khi hết chỗ.',
 steps:['Tính mật độ ρ = giá trị / khối lượng cho từng lô.','Xét theo ρ giảm dần, lấy lượng nhỏ hơn giữa lượng còn và sức trống.','Cộng giá trị theo phần đã lấy, dừng khi đầy hoặc hết hàng.'],
 code:['ρᵢ = vᵢ / wᵢ, còn = W','sắp ρ giảm dần','x = min(wᵢ, còn)','tổng += xρᵢ, còn −= x','trả tổng khi đầy hoặc hết lô'],
 formula:'Tối đa Σxᵢρᵢ với 0 ≤ xᵢ ≤ wᵢ và Σxᵢ ≤ W. Mỗi bước lấy xᵢ = min(wᵢ, W còn lại).',
 complexity:['Θ(n log n)','Θ(n)','Xấu nhất khi sắp n lô bằng sắp xếp trộn trên bản sao, kể cả ngăn xếp O(log n). Quét sau sắp tốn Θ(n). Giả sử so sánh mật độ tốn hằng số.'],
 detail:[
 'Giả sử khối lượng dương và giá trị không âm. Giá trị tăng tuyến tính với lượng lấy. Quyết định vì thế dựa trên giá trị mỗi đơn vị khối lượng. Có thể so sánh hai tỷ số bằng nhân chéo để tránh sai số chia.',
 'Chứng minh trao đổi. Nếu còn lô mật độ cao chưa lấy hết mà đã lấy lô mật độ thấp hơn, đổi δ kg từ lô sau sang lô trước. Giá trị tăng δ(ρ cao − ρ thấp) và khối lượng không đổi. Lặp lại thu được một lời giải tối ưu đồng ý với từng bước tham lam.',
 'Bước 1. Với A(10,60), B(20,100), C(30,120), các mật độ lần lượt là 6, 5, 4. Sức chứa 50 kg.',
 'Bước 2. Lấy đủ 10 kg A và 20 kg B, được 60 + 100 = 160. Còn 50 − 30 = 20 kg.',
 'Bước 3. Lấy 20/30 lô C được 20 × 4 = 80. Tổng 240. Nếu buộc lấy nguyên lô, lựa chọn tốt nhất là B và C với tổng 220.',
 'Khi các mật độ bằng nhau, thứ tự trong nhóm hòa không ảnh hưởng giá trị. Tính chia được là điều kiện để phép trao đổi luôn khả thi.'
 ],ref:clrs+'15',
 quiz:['Lô hàng 8 kg trị giá 40. Nếu còn 3 kg chỗ trống, lấy được giá trị bao nhiêu?',['15','24','40'],0,'Mỗi kg có giá trị 40/8 = 5. Ba kg đem lại 15.'],
 params:[num('cap','Sức chứa',50,10,60,5),num('v','Giá C',120,90,210,15)],
 sim({cap,v}){
  const a=[[10,60],[20,100],[30,v]],rho=a.map(([w,q])=>q/w),order=[0,1,2].sort((i,j)=>rho[j]-rho[i]||i-j),out=[],used=[0,0,0]
  let left=cap,value=0
  function emit(line,i,msg){out.push(frame(line,msg,['Còn '+left+' kg','Giá '+fmt(value)],{a,rho,order,i,used:used.slice(),left,value}))}
  emit(0,-1,'Giá mỗi kg của A, B, C lần lượt là '+rho.map(x=>fmt(x)).join(' · ')+'.')
  emit(1,-1,'Thứ tự giảm dần theo mật độ là '+order.map(i=>letters[i]).join(' → ')+'.')
  for(const i of order){
   if(!left)break
   const q=Math.min(left,a[i][0]),gain=q*rho[i]
   used[i]=q;value+=gain;left-=q
   emit(3,i,'Lấy '+q+'/'+a[i][0]+' kg lô '+letters[i]+', thu '+q+' × '+fmt(rho[i])+' = '+fmt(gain)+'. Còn '+left+' kg.')
  }
  emit(4,-1,'Đã lấy '+used.join(' + ')+' = '+(cap-left)+' kg theo thứ tự A, B, C. Tổng giá trị '+fmt(value)+'.')
  return out
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo sức chứa. Chạm thùng C để đổi giá và thứ tự lấy.',40,-4,.74)
 ;(k?s.order:[0,1,2]).forEach((i,j)=>{
  const x=(j-1)*3.36,g=d.group(x,0,-1.107,i===2?{id:'C',name:'Đổi giá C',click:()=>d.set('v',p.v===210?90:p.v+15,true)}:{id:letters[i],...jump(d,'Xem thứ tự',1)})
  const h=s.a[i][0]*.059,left=(s.a[i][0]-s.used[i])*.059
  d.cyl(0,.132,0,.97,.241,ink,g)
  if(left)d.cyl(0,.26+left/2,0,.835,left,colors[i],g)
  for(const a of [-.817,.817])d.cyl(a,.287+h/2,0,.054,h,steel,g)
  d.cyl(0,h+.3,0,.924,.129,i===s.i?gold:ink,g)
  label(d,0,h+.655,0,letters[i]+' · '+fmt(s.rho[i])+'/kg',colors[i],g)
  label(d,0,.348,1.265,s.used[i]+'/'+s.a[i][0]+' kg',paper,g)
 })
 d.box(0,.181,1.287,8.98,.313,.799,ink)
 let x=-4.386
 for(const i of s.order){
  if(!s.used[i])continue
  const w=8.772*s.used[i]/p.cap
  d.box(x+w/2,.459,1.287,w-.025,.232,.634,colors[i])
  label(d,x+w/2,.722,1.287,letters[i],colors[i]);x+=w
 }
 slider(d,p,'cap','kg',10,60,5)
})


// Both greedy algorithms maintain an actual min-heap. Arrival order breaks ties.
function heap(){
 const a=[]
 const smaller=(x,y)=>x.w<y.w||x.w===y.w&&x.id<y.id
 function push(x){
  let i=a.length
  while(i&&smaller(x,a[(i-1)>>1])){a[i]=a[(i-1)>>1];i=(i-1)>>1}
  a[i]=x
 }
 function pop(){
  const root=a[0],x=a.pop()
  if(a.length){
   let i=0
   while(2*i+1<a.length){
    let k=2*i+1
    if(k+1<a.length&&smaller(a[k+1],a[k]))k++
    if(!smaller(a[k],x))break
    a[i]=a[k];i=k
   }
   a[i]=x
  }
  return root
 }
 return {a,pop,push}
}

lab(269,{
 title:'Mã tiền tố Huffman',alias:'Huffman coding · optimal binary prefix codes',
 intro:'Ký hiệu xuất hiện nhiều nên có mã ngắn. Ghép hai cây nhẹ nhất mỗi lần và đọc chuỗi bit từ gốc đến từng lá.',
 steps:['Tạo lá cho từng ký hiệu và đưa vào hàng đợi ưu tiên theo tần số.','Lấy hai cây nhỏ nhất, ghép thành cha có trọng số bằng tổng rồi đưa lại.','Gán nhánh trái 0 và nhánh phải 1. Cộng tần số nhân độ dài mã.'],
 code:['đưa các lá vào heap tối thiểu','khi còn hơn một cây','lấy hai gốc nhỏ nhất x, y','ghép cha có trọng số x.w + y.w','đọc mã từ gốc, trái 0 và phải 1'],
 formula:'B = Σᵢ fᵢ × độ sâu(lá i) = tổng trọng số các nút trong. Độ dài trung bình = B / Σᵢ fᵢ.',
 complexity:['Θ(n log n)','Θ(n)','Xấu nhất với n ký hiệu phân biệt và heap nhị phân. Cây có 2n−1 nút. Duyệt cây dùng đường đi và ngăn xếp sâu tối đa n−1. Không tính bộ nhớ hoặc thời gian xuất toàn bộ chuỗi mã.'],
 detail:[
 'Mỗi ký hiệu nằm ở lá nên không mã nào là tiền tố của một mã khác. Đọc từng bit từ gốc tới lá là đủ để xác định ký hiệu, sau đó trở về gốc. Tần số ở đây là số lần xuất hiện, không cần chuẩn hóa.',
 'Trong một cây tối ưu đầy đủ, chọn hai lá anh em ở độ sâu lớn nhất. Đổi hai tần số nhỏ nhất vào đó không làm tăng tổng vì đưa ký hiệu nhẹ hơn xuống sâu hơn có lợi hoặc hòa. Co hai lá thành một lá giả làm giảm chi phí đúng bằng tổng tần số của chúng. Quy nạp trên số lá chứng minh phép ghép tham lam.',
 'Bước 1. Tần số A, B, C, D, E là 5, 9, 12, 13, 16. Ghép A và B thành 14. Bốn trọng số còn lại là 12, 13, 14, 16.',
 'Bước 2. Ghép 12 + 13 = 25 và 14 + 16 = 30. Gốc có trọng số 25 + 30 = 55. Một bảng mã là A 100, B 101, C 00, D 01, E 11.',
 'Bước 3. Tổng là 14 + 25 + 30 + 55 = 124 bit, trung bình 124/55 ≈ 2,255 bit mỗi ký hiệu. Mã cố định 3 bit cần 165 bit, nhiều hơn 41 bit nếu bỏ qua chi phí gửi cây.',
 'Khi hòa, thứ tự lấy hai nút có thể làm thay đổi mã cụ thể trong khi vẫn đạt cùng chi phí. Mô phỏng ưu tiên nút được tạo trước.'
 ],ref:clrs+'15',
 quiz:['Ghép hai cây có trọng số 7 và 11 làm tăng tổng chi phí bao nhiêu bit?',['11','18','77'],1,'Mọi lá trong hai cây sâu thêm một bậc nên tổng tăng 7 + 11 = 18 bit.'],
 params:[num('a','Tần số A',5,1,20),num('e','Tần số E',16,8,28)],
 sim({a,e}){
  const weights=[a,9,12,13,e],q=heap(),out=[],codes=[]
  weights.forEach((w,id)=>q.push({w,id,name:letters[id]}))
  let bits=0,id=5
  function emit(line,hot,msg){
   out.push(frame(line,msg,['Cây '+q.a.length,'Chi phí '+bits+' bit'],{forest:q.a.slice().sort((x,y)=>x.w-y.w||x.id-y.id),bits,codes:codes.slice(),hot,value:bits}))
  }
  emit(0,-1,'Tạo 5 lá. Hai trọng số nhỏ nhất sẽ có chung một nút cha.')
  while(q.a.length>1){
   const x=q.pop(),y=q.pop(),w=x.w+y.w
   q.push({id,w,name:x.name+y.name,left:x,right:y});bits+=w
   emit(3,id++,'Ghép '+x.name+' và '+y.name+' thành '+x.w+' + '+y.w+' = '+w+'. Tổng chi phí đến đây '+bits+' bit.')
  }
  function visit(node,prefix){
   if(!node.left){codes[node.id]=prefix;return}
   visit(node.left,prefix+'0');visit(node.right,prefix+'1')
  }
  visit(q.a[0],'')
  emit(4,-1,'Trái 0, phải 1. Độ dài trung bình '+bits+' / '+q.a[0].w+' ≈ '+fmt(bits/q.a[0].w)+' bit mỗi ký hiệu.')
  return out
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo tần số A. Chạm E để đổi tần số, chạm nút cha để xem ghép.',56,-2)
 let next=0
 function draw(node,depth){
  const leaf=!node.left
  const left=leaf?null:draw(node.left,depth+1),right=leaf?null:draw(node.right,depth+1)
  const x=leaf?(next++-2)*2.11:(left[0]+right[0])/2,z=-2.27+depth*.956
  const hot=node.id===s.hot
  if(!leaf)for(const [j,[X,Z]] of [left,right].entries()){
   segment(d,[x,.246,z],[X,.246,Z],j?plum:blue,.074)
   if(s.codes.length)label(d,x+(X-x)*.61,.43,z+.458,j,j?plum:blue,null,.328)
  }
  const opts=node.id===4?{name:'Đổi tần số E',click:()=>d.set('e',p.e===28?8:p.e+1,true)}:jump(d,'Xem '+node.name,leaf?0:node.id-4)
  const g=stamp(d,x,z,hot?gold:leaf?mint:steel,leaf?node.name+' '+node.w:node.w,{...opts,id:'node'+node.id},leaf?.539:.432)
  if(leaf&&s.codes.length)label(d,0,.38,.494,s.codes[node.id],paper,g,.409)
  return [x,z]
 }
 s.forest.forEach(root=>draw(root,0))
 if(k===0){
  const [a,b]=s.forest
  for(const x of [-4.22,-2.11])segment(d,[x,.206,-2.24],[-3.165,.206,-.39],gold,.072)
  tile(d,-3.165,-.341,2.063,1.136,.41,gold,a.w+' + '+b.w,jump(d,'Ghép hai lá nhẹ nhất',1))
  label(d,-3.165,.48,.778,'Ghép tiếp',paper)
  const max=s.forest.at(-1).w
  s.forest.forEach(({w,name},i)=>{
   const x=-.644+i*1.341
   tile(d,x,.248,1.165,1.07,.11+w/max*1.686,i<2?gold:blue,w,jump(d,'Ghép hai lá nhẹ nhất',1))
   label(d,x,.32,1.269,name,ink)
  })
 }else if(k<3){
  label(d,0,.4,1.084,'Tổng đã ghép '+s.bits+' bit',paper)
 }
 slider(d,p,'a','A',1,20)
})

lab(270,{
 title:'Số phòng họp tối thiểu',alias:'Interval partitioning · minimum meeting rooms',
 intro:'Mọi cuộc họp đều phải có phòng. Xử lý lần lượt theo giờ bắt đầu và thử dùng lại phòng sắp trống sớm nhất.',
 steps:['Sắp các cuộc họp theo thời điểm bắt đầu.','Xét thời điểm trống nhỏ nhất. Dùng lại nếu phòng đã trống, nếu không mở phòng mới.','Đưa giờ kết thúc vào heap và so số phòng với đỉnh chồng lấp.'],
 code:['sắp tăng theo s, heap = ∅','nếu min kết thúc ≤ s','dùng lại phòng của min','nếu không, tạo phòng mới','đưa (f, phòng) vào heap','trả số phòng đã tạo'],
 formula:'Số phòng tối thiểu = maxₜ |{i : sᵢ ≤ t < fᵢ}|. Dùng lại phòng nếu min f ≤ sᵢ.',
 complexity:['Θ(n log n)','Θ(n)','Xấu nhất trên đầu vào chưa sắp. Sau sắp xếp, mỗi cuộc họp tốn O(log(r+1)) với r phòng. Heap chiếm Θ(r), bản sao để sắp và lịch gán phòng chiếm Θ(n).'],
 detail:[
 'Mỗi khoảng nửa mở [s,f) chiếm phòng từ s đến ngay trước f. Hai cuộc họp nối nhau tại một mốc có thể dùng chung phòng. Heap luôn có đúng một bản ghi cho mỗi phòng đã mở, kể cả khi phòng đang trống.',
 'Bất biến là mỗi phòng có lịch không chồng lấp và khóa heap bằng giờ kết thúc cuối của lịch đó. Nếu khóa nhỏ nhất lớn hơn s, tất cả các phòng đều bận tại s vì các việc trước đều bắt đầu không muộn hơn s. Mở phòng thứ r khi đó chứng minh có r cuộc họp đồng thời, nên mọi lịch đều cần ít nhất r phòng.',
 'Bước 1. A[0,3), B[1,4), C[2,5) cần ba phòng. Lúc 2, cả A, B và C đều đang diễn ra, nên hai phòng không thể đủ.',
 'Bước 2. D[3,7) dùng lại phòng A vì 3 ≤ 3. E[4,6) dùng lại phòng B. Ba thời điểm trống là 5, 6, 7.',
 'Bước 3. F[6,8) dùng phòng có khóa 5. Lịch cuối là A–D, B–E, C–F. Ba phòng đạt đúng cận dưới nên tối ưu.',
 'Nếu ban đầu chưa sắp theo giờ bắt đầu, một việc xử lý trước có thể bắt đầu sau s. Khi đó lập luận mọi phòng đang bận tại s không còn đúng.'
 ],ref:kt+'4',
 quiz:['Phòng 1 kết thúc lúc 8, phòng 2 lúc 9. Việc mới bắt đầu lúc 8 nên làm gì?',['Mở phòng 3','Dùng phòng 2','Dùng phòng 1'],2,'Với khoảng nửa mở, phòng 1 trống ngay tại 8 và có giờ kết thúc nhỏ nhất.'],
 params:[num('end','A kết thúc',3,1,6),num('c','C kết thúc',5,3,7)],
 sim({end,c}){
  const a=[['A',0,end],['B',1,4],['C',2,c],['D',3,7],['E',4,6],['F',6,8]].sort((x,y)=>x[1]-y[1]),q=heap(),rooms=[],out=[]
  let peak=0,at=0
  function emit(line,i,msg){
   out.push(frame(line,msg,['Phòng '+rooms.length,'Đỉnh '+peak,'Đã xếp '+(i+1)+'/6'],{a,rooms:copy(rooms),i,peak,at,value:rooms.length}))
  }
  emit(0,-1,'Xếp sáu cuộc họp theo giờ bắt đầu. Ban đầu chưa có phòng nào.')
  a.forEach(([name,start,finish],i)=>{
   const free=q.a[0]?.w,reuse=free!==undefined&&free<=start
   const id=reuse?q.pop().id:rooms.length
   if(!reuse)rooms.push([])
   rooms[id].push(i);q.push({id,w:finish})
   // Opening a room certifies a new overlap maximum at this start time.
   if(!reuse){peak=rooms.length;at=start}
   const why=free===undefined?'Chưa có phòng':free+(reuse?' ≤ ':' > ')+start
   emit(reuse?2:3,i,name+' ['+start+','+finish+'). '+why+' nên '+(reuse?'dùng lại':'mở')+' phòng '+(id+1)+'. Khóa mới '+finish+'.')
  })
  emit(5,a.length-1,'Lúc '+at+' có '+peak+' cuộc họp đồng thời. Đã xếp đủ bằng '+rooms.length+' phòng nên đạt tối ưu.')
  return out
 }
},(d,p,k,{state:s})=>{
 board(d,'Kéo giờ kết thúc A. Chạm C để đổi giờ, chạm việc khác để xét.',55,-3)
 const z=r=>-.703+r*.739
 for(let i=0;i<6;i++){
  const job=s.a[i]
  tile(d,(i-2.5)*1.729,-2.285,1.639,.769,.18,i<=s.i?mint:steel,job[0]+' '+job[1]+'–'+job[2],i===2?{name:'Đổi giờ C',click:()=>d.set('c',p.c===7?3:p.c+1,true)}:jump(d,'Xét '+job[0],i+1),i===s.i&&k!==7,.392)
 }
 axis(d,-1.144,1.871)
 ;[0,1,2,3].forEach(r=>{
  label(d,-4.97,.461,z(r),'P'+(r+1),s.rooms[r]?colors[r]:ink)
  if(!s.rooms[r])for(let i=0;i<8;i++)d.box(-3.475+i*1.05,.065,z(r),.88,.074,.132,steel)
  for(const i of s.rooms[r]||[])interval(d,z(r),s.a[i],s.a[i][0],colors[r],jump(d,'Xếp '+s.a[i][0],i+1),i===s.i&&k!==7)
 })
 if(k===0)interval(d,z(0),s.a[0],'A ?',teal,jump(d,'Xếp A',1),true)
 if(k===7)d.box(-4+s.at*1.05,.468,.413,.061,.109,2.871,gold)
 slider(d,p,'end','A',1,6)
})
})()
