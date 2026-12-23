;(()=>{
const blue='#3991c1',green='#25b899',gold='#edaa25',red='#d75839',dark='#193947',white='#fff4da'
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
const sq=x=>x*x,fmt=n=>String(+n.toFixed(3)).replace('.',',')
function board(d,vals,p,k,opts={}){
 d.view(-9,25,1.7,13.9);d.base()
 const {top,focus,ys,groups,labels,action}=opts
 vals.forEach((v,i)=>{
 const x=(i-(vals.length-1)/2)*1.38
 let g=d.group(x,0,.69,action(i))
 d.box(0,.075,0,1.19,.15,1.6,dark,g)
 const h=.21+v*.37
 d.box(0,h/2+.13,0,.86,h,.86,i===focus?gold:groups[i],g)
 d.tag(0,h+.51,0,fmt(opts.numbers?.[i]??v),.44,white,dark,g)
 d.tag(0,.15,1.29,labels[i],.42,white,dark,g)
 if(ys){
 d.ball(x,.37*ys[i]+.37,-.07,.177,red)
 d.line([x,.37*ys[i]+.37,-.07],[x,.37*v+.37,-.07],.04,red)
 }
 })
 d.tag(0,3.23,-1.7,top,.54,white,dark)
}
const family='Cây quyết định và học tổ hợp'
lessons[98]={
 family,title:'LightGBM và tăng trưởng theo lá',alias:'Leaf-wise histogram gradient boosting',
 intro:'Mỗi lần tách, LightGBM ưu tiên lá có độ lợi lớn nhất trên toàn cây. Thử nguyên tắc này với một đặc trưng đã chia khoảng.',
 steps:['Tám cột nằm trong tám khoảng theo thứ tự x.','Mỗi lá dự đoán trung bình nhãn của chính nó.','Chọn lần tách giảm tổng bình phương sai số nhiều nhất.'],
 code:['SSE(S) = Σ(yᵢ − ȳ)²','Δ = SSE(S) − SSE(L) − SSE(R)','chọn lá và ngưỡng có Δ lớn nhất','tách cho đến khi đủ lá hoặc Δ ≤ 0'],
 detail:'Mô phỏng một cây hồi quy ở vòng đầu, với dự đoán nền 0, học suất 1, không phạt và mất mát bình phương. Mỗi khoảng có một điểm. Trong trường hợp này, tối đa hóa độ lợi theo gradient và Hessian tương đương tối đa hóa mức giảm SSE, chênh nhau một hệ số hằng.\nMỗi lá cần ba thống kê gồm số mẫu, tổng y và tổng y². Khi đó SSE = Σy² − (Σy)²/n. Có thể quét các khoảng theo thứ tự mà không cần sắp xếp lại điểm trong mỗi nút. Mỗi lần chỉ mở rộng lá có độ lợi lớn nhất, nên hai nhánh có thể sâu khác nhau.\nNhãn ban đầu là [1,1,2,2,4,5,6,8]. Thử hạ cột cuối và xem ngưỡng thứ hai chuyển về nhánh nào. Tăng số lá làm lỗi huấn luyện không tăng nhưng có thể làm lỗi kiểm định tăng. Bài này chỉ minh họa chiến lược phát triển cây, không triển khai toàn bộ thư viện LightGBM.',
 quiz:['Có hai lá với độ lợi 2 và 5. Tách lá nào trước?',['Lá có lợi 2','Lá có lợi 5','Tách cả hai'],1,'Cách phát triển theo lá chọn lần tách tốt nhất trên toàn bộ các lá hiện có.'],
 params:[{name:'y',label:'Nhãn cuối',value:8,min:1,max:8,slider:true},{name:'n',label:'Lá',value:4,min:2,max:7,slider:true}],
 sim({y,n}){
 const vals=[1,1,2,2,4,5,6,y],f=[],groups=[[0,1,2,3,4,5,6,7]]
 const avg=ids=>mean(ids.map(i=>vals[i])),loss=ids=>ids.reduce((s,i)=>s+sq(vals[i]-avg(ids)),0)
 function emit(line,msg,top){
 const idx=vals.map((_,i)=>groups.findIndex(g=>g.includes(i)))
 f.push({line,msg,top,stats:['Lá '+groups.length,'SSE '+fmt(groups.reduce((s,g)=>s+loss(g),0))],vals,idx,ys:idx.map(j=>avg(groups[j]))})}
 emit(0,'Cả tám mẫu ở cùng một lá. Chấm đỏ cho biết dự đoán trung bình.','Trung bình '+fmt(avg(groups[0])))
 while(groups.length<n){
 let gain=0,best
 groups.forEach((g,j)=>{for(let t=1;t<g.length;t++){
 let l=g.slice(0,t),r=g.slice(t),v=loss(g)-loss(l)-loss(r)
 if(v>gain){best=[j,l,r];gain=v}
 }})
 if(!best)break
 const [j,l,r]=best
 emit(1,'Độ lợi tốt nhất là '+fmt(gain)+' ở lá thứ '+(j+1)+' tính từ trái.','Tách sau x = '+r[0])
 groups.splice(j,1,l,r)
 emit(2,'Hai lá mới dự đoán '+fmt(avg(l))+' và '+fmt(avg(r))+'.','Δ SSE = '+fmt(gain))
 }
 emit(3,'Đã đạt giới hạn số lá hoặc không còn phép tách làm giảm lỗi.','Kết thúc')
 return f
 }}
models[98]=(d,p,k,f)=>{
 d.hint('Kéo cột cuối theo chiều dọc để thay nhãn.')
 board(d,f.vals,p,k,{top:f.top,ys:f.ys,labels:f.vals.map((_,i)=>i+1),focus:7,groups:f.idx.map(i=>[blue,green,red,'#9670c0'][i%4]),action:i=>i===7?{plane:'xy',name:'Nhãn cuối',drop:(_,y)=>d.set('y',p.y+y/.37),click:()=>d.set('y',p.y%8+1)}:{}})
}
lessons[99]={
 family,title:'CatBoost và mã hóa có thứ tự',alias:'ordered target statistics categorical',
 intro:'Mã hóa một nhóm bằng nhãn trung bình có thể vô tình tiết lộ chính nhãn đang dự đoán. CatBoost dùng thứ tự mẫu để tránh lỗi này.',
 steps:['Đọc từ trái qua phải theo một hoán vị cố định.','Tính đặc trưng chỉ từ các nhãn cùng nhóm đã thấy.','Sau khi mã hóa mới bổ sung nhãn của chính mẫu đó.'],
 code:['n, s = lịch_sử[nhóm]','v = (s + a × 0,5) / (n + a)','ghi đặc trưng v cho mẫu hiện tại','lịch_sử[nhóm] = (n + 1, s + y)'],
 detail:'Đây là thống kê mục tiêu có thứ tự, một thành phần của CatBoost. Ta phân loại nhị phân với tiên nghiệm 0,5 và trọng số làm trơn a. Học trên thứ tự A, B, A, A, B, B với nhãn 1, 0, 1, 0, 1, 0. Khi a = 1, lần đầu thấy A ta dùng 0,5. Đến A thứ hai ta dùng (1+0,5)/(1+1) = 0,75.\nKhông được đưa nhãn của dòng hiện tại hoặc các dòng đi sau vào thống kê học cho dòng đó. Với dữ liệu kiểm thử, dùng lịch sử của tập huấn luyện. CatBoost còn kết hợp các hoán vị và kỹ thuật boosting có thứ tự. Mô phỏng này tách riêng khâu mã hóa.\nThực hành. Đổi nhãn A đầu tiên rồi quan sát đặc trưng của A thứ hai và các mẫu B. Giải thích vì sao B không đổi.',
 quiz:['Chưa có mẫu nào trong nhóm và a > 0, v bằng?',['0','0,5','1'],1,'Cả tổng và số đếm đều bằng 0. Mã chỉ còn tiên nghiệm 0,5.'],
 params:[{name:'a',label:'a',min:1,max:5,value:1,slider:true},{name:'bits',value:21,hidden:true}],
 sim({a,bits}){
 const cats=['A','B','A','A','B','B'],labels=cats.map((_,i)=>bits>>i&1),hist={A:[0,0],B:[0,0]},vs=[],f=[]
 function emit(i,line,msg,top){f.push({line,msg,top,cats,labels,vs:[...vs],i,stats:['Mẫu '+(i+1)+'/6','Nhóm '+cats[i]]})}
 cats.forEach((c,i)=>{
 const [n,s]=hist[c],v=(s+a*.5)/(n+a)
 emit(i,0,'Trước mẫu này, nhóm '+c+' có '+n+' mẫu và tổng nhãn '+s+'.','n = '+n+'   s = '+s)
 vs.push(v);emit(i,1,'Mã hóa thành '+fmt(v)+' mà chưa nhìn nhãn hiện tại.','v = '+fmt(v))
 hist[c]=[n+1,s+labels[i]];emit(i,3,'Cập nhật lịch sử nhóm '+c+' bằng nhãn '+labels[i]+'.','n = '+(n+1)+'   s = '+(s+labels[i]))
 })
 return f
 }}
models[99]=(d,p,k,f)=>{
 d.hint('Kéo một cột lên để gán nhãn 1, xuống để gán nhãn 0.')
 board(d,f.labels.map(x=>x*4),p,k,{top:f.top,numbers:f.labels,focus:f.i,labels:f.cats.map((v,i)=>v+' · '+(i+1)),groups:f.cats.map(v=>v==='A'?blue:green),action:i=>({name:'Mẫu '+(i+1),plane:'xy',click:()=>d.set('bits',p.bits^(1<<i),true),drop:(_,y)=>d.set('bits',y>0?p.bits|(1<<i):p.bits&~(1<<i),true)})})
 f.vs.forEach((v,i)=>d.tag((i-2.5)*1.38,2.82,-.33,fmt(v),.385,dark,white))
}
lessons[100]={
 family,title:'Stacking và dự đoán ngoài mẫu',alias:'meta learner stacking out-of-fold OOF',
 intro:'Hai mô hình cơ sở cùng dự đoán một mục tiêu. Học cách phối hợp chúng từ những dự đoán ngoài tập huấn luyện của từng lượt.',
 steps:['Chia sáu mẫu thành hai phần xen kẽ.','Lần lượt giữ lại một phần và dự đoán nó bằng phần kia.','Khớp hệ số phối hợp trên các dự đoán ngoài mẫu.'],
 code:['a, b = dự đoán ngoài mẫu','d = b − a','w = clip(Σd(y−a) / Σd², 0, 1)','ŷ = (1 − w)a + wb'],
 detail:'Dữ liệu có x từ 1 đến 6 và y = [2, 2, 3, 6, 6, 9]. Mô hình A là một hằng số bằng trung bình nhãn, B là OLS có hệ số chặn. Mỗi hàng nhận hai dự đoán từ mô hình không học trên hàng đó.\nGiới hạn mô hình tầng hai ở tổ hợp lồi giúp dễ kiểm tra bằng tay. Tối thiểu hóa Σ(y−a−wd)² cho nghiệm không ràng buộc Σd(y−a)/Σd². Chiếu về [0,1], và chọn 0 khi hai mô hình giống nhau ở mọi điểm.\nCuối cùng huấn luyện lại hai mô hình cơ sở trên cả sáu mẫu và giữ w đã học. MSE ngoài mẫu của tầng cơ sở dùng để học w, nên chưa phải thước đo khách quan cho toàn bộ hệ thống. Cần thêm tập kiểm thử độc lập hoặc kiểm định lồng nhau. Thử giảm y cuối để xem trọng số thay đổi.',
 quiz:['Dự đoán dùng để huấn luyện tầng hai nên đến từ đâu?',['Ngoài phần học','Tập kiểm thử','Nhãn thật'],0,'Mỗi hàng phải được dự đoán bởi mô hình cơ sở chưa học trên hàng đó.'],
 params:[{name:'y',label:'Nhãn cuối',min:1,max:10,value:9,slider:true},{name:'x',label:'x mới',min:1,max:7,value:4,slider:true}],
 sim({x,y}){
 const ids=[0,1,2,3,4,5],ys=[2,2,3,6,6,y],a=[],b=[],f=[]
 function fit(ii,t){
 let u=mean(ii),v=mean(ii.map(i=>ys[i])),w=mean(ii.map(i=>(i-u)*(ys[i]-v)))/mean(ii.map(i=>sq(i-u)))
 return [v,v+w*(t-u)]
 }
 const emit=(line,msg,top,stats)=>f.push({line,msg,top,stats,ys,a:[...a],b:[...b]})
 emit(0,'Mỗi cột là một nhãn quan sát. Tách hai phần theo chỉ số chẵn và lẻ.','Hai mô hình cơ sở',['Mẫu 6'])
 for(let r=0;r<2;r++){
 const tr=ids.filter(i=>i%2!==r)
 for(let i of ids)if(i%2===r)[a[i],b[i]]=fit(tr,i)
 emit(0,'Chấm xanh lá là trung bình, đỏ là đường thẳng. Cả hai chỉ học trên phần còn lại.','Dự đoán phần '+(r+1),['Ngoài mẫu '+(r+1)*3])
 }
 const d=ids.map(i=>b[i]-a[i]),den=d.reduce((s,x)=>s+x*x,0),w=den?Math.max(0,Math.min(1,d.reduce((s,v,i)=>s+v*(ys[i]-a[i]),0)/den)):0
 emit(2,'Tìm tổ hợp có tổng bình phương lỗi nhỏ nhất.','Trọng số B = '+fmt(w),['A '+fmt(1-w),'B '+fmt(w)])
 const [u,v]=fit(ids,x-1)
 emit(3,'Huấn luyện lại trên cả sáu mẫu và kết hợp tại x = '+x+'.','Dự đoán '+fmt((1-w)*u+w*v),['A '+fmt(u),'B '+fmt(v)])
 return f
 }}
models[100]=(d,p,k,f)=>{
 d.hint('Kéo cột cuối để xem trọng số của hai mô hình đổi theo.')
 board(d,f.ys.map(y=>y*.8),p,k,{top:f.top,numbers:f.ys,focus:5,labels:f.ys.map((_,i)=>'x'+(i+1)),groups:f.ys.map((_,i)=>i%2?blue:'#9572bc'),action:i=>i!==5?{}:{name:'Nhãn cuối',plane:'xy',drop:(_,y)=>d.set('y',p.y+y*3,true),click:()=>d.set('y',p.y%10+1,true)}})
 f.a.forEach((v,i)=>{if(v===undefined)return;let x=(i-2.5)*1.38;d.ball(x-.2,.4+v*.296,1.27,.16,green);d.ball(x+.2,.4+f.b[i]*.296,1.27,.16,red)})
}
})()
