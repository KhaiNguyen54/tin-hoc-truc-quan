// Phòng thực hành đánh giá mô hình và học tăng cường.
;(()=>{
const frame=(line,msg,state,...stats)=>({line,msg,state,stats})
const num=(name,label,min,max,value,step=1)=>({name,label,min,max,step,value})
const choice=(name,label,...options)=>({name,label,options,value:0})
const indices=n=>Array.from({length:n},(_,i)=>i)
const sum=a=>a.reduce((s,x)=>s+x,0),mean=a=>sum(a)/a.length
const fmt=(x,digits=2)=>x===null?'—':x.toFixed(digits).replace('.',',')
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const navy='#133949',dark='#132d37',blue='#2772a1',pool='#6ccde2',green='#147962',mint='#5cdeb6',steel='#7693a4',silver='#c6dedb',orange='#eb7940',red='#c34137',gold='#ffb635',cream='#fff4da',white='#ffffff'
const tag=(d,x,y,z,msg,h=.48,bg=navy,par)=>d.tag(x,y,z,msg,h,white,bg,par)
function knob(d,x,z,width,value,min,max,key,color,label,keep=false){
 const left=x-width/2,pos=left+width*(value-min)/(max-min)
 d.box(x,.12,z,width+.72,.23,.68,navy)
 d.box(x,.247,z,width,.07,.095,silver)
 indices(11).forEach(j=>d.box(left+width*j/10,.257,z-.147,.032,.04,.105,steel))
 const handle=d.group(pos,.285,z,{name:label,click:()=>d.set(key,value>=max?min:value+5,keep),drop:x=>d.set(key,min+(x-left)*(max-min)/width,keep)})
 d.cyl(0,.07,0,.26,.14,orange,handle)
 d.cyl(0,.18,0,.34,.17,color,handle)
 d.box(0,.278,0,.068,.025,.41,navy,handle)
 tag(d,x,.13,z+.72,label,.45)
}
const xCV=i=>.875*(i-5.5)
lessons[85]={
 alias:'K-fold cross-validation kfold CV MAE OLS',
 family:'Đánh giá mô hình',title:'Kiểm định chéo K phần',
 intro:'Một lần chia dữ liệu có thể cho kết quả quá lạc quan. K-fold cho từng mẫu làm dữ liệu xác thực đúng một lần.',
 steps:['Chia 12 mẫu thành K phần. Màu vàng là phần được giữ lại.','Học từ K − 1 phần xanh, dự đoán phần vàng và đo sai số tuyệt đối trung bình (MAE).','Đổi phần giữ lại rồi tính trung bình K lần đo.'],
 code:['chia dữ liệu thành K phần','với mỗi phần j, giữ riêng phần j','học mô hình trên K − 1 phần còn lại','MAEⱼ = trung bình |y − ŷ| ở phần j','MAE_CV = trung bình các MAEⱼ'],
 detail:'Xác thực chéo ước lượng mức sai số của một quy trình học trên dữ liệu chưa dùng để khớp mô hình. Bài này có 12 cặp (x,y), x từ 1 đến 12 và y lần lượt là 2, 5, 8, 7, 11, 11, 14, 18, 16, 20, 23, 24. Để dễ tính lại, mẫu x được xếp vào phần 1 + ((x − 1) mod K). Mỗi phần có cùng kích thước.\nHồi quy tuyến tính dùng bình phương tối thiểu trên tập huấn luyện của từng lượt. Với x̄ và ȳ là hai trung bình trên tập đó, w = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)², b = ȳ − wx̄. Mô hình so sánh chỉ dự đoán ȳ. Cả hai được chấm bằng MAE trên phần giữ lại. Không cần dùng cùng một hàm để khớp và để đánh giá.\nVí dụ. K = 3, phần đầu gồm các mẫu 1, 4, 7, 10. Từ 8 mẫu còn lại tính được w ≈ 1,870 và b ≈ 1,413. Sai số tuyệt đối của bốn mẫu lần lượt xấp xỉ 1,283, 1,891, 0,500 và 0,109. MAE của phần đầu ≈ 0,946. Cả ba phần cho MAE trung bình ≈ 1,380. Mô hình chỉ dùng trung bình có MAE bằng 6.\nThử K = 6. Mỗi lượt dùng 10 mẫu để học và 2 mẫu xác thực. Không chọn K chỉ vì một lần đo cho sai số thấp nhất. Nếu cần chọn siêu tham số, hãy dùng tập kiểm thử độc lập hoặc kiểm định chéo lồng nhau để đánh giá cuối cùng. Phép điền khuyết, chuẩn hóa và chọn đặc trưng đều phải học riêng bên trong từng lượt. Với chuỗi thời gian, cần chia theo thời gian để tránh học từ tương lai.',
 quiz:['12 mẫu chia đều thành 3 phần. Mỗi lượt dùng bao nhiêu mẫu huấn luyện?',['4 mẫu','8 mẫu','12 mẫu'],1,'Mỗi phần có 4 mẫu. Giữ riêng 1 phần cho xác thực, còn 2 × 4 = 8 mẫu dùng để học.'],
 params:[choice('folds','K','3 phần','4 phần','6 phần'),choice('reg','Mô hình','Tuyến tính','Trung bình')],
 sim({folds,reg}){
 const K=[3,4,6][folds],y=[2,5,8,7,11,11,14,18,16,20,23,24],all=indices(y.length),scores=[],out=[]
 const add=(line,msg,j,pred=[],mae=null)=>{
 out.push(frame(line,msg,{K,y,j,pred,mae,scores:[...scores]},'K = '+K,'Phần '+(j<0?'—':j+1),'MAE '+fmt(mae)))
 }
 add(0,`Chia 12 mẫu thành ${K} phần. Nhấn cột để xem lượt xác thực mẫu đó. Kéo nút vàng để đổi K.`,-1)
 for(let j=0;j<K;j++){
 const train=all.filter(i=>i%K!==j),valid=all.filter(i=>i%K===j)
 const mx=mean(train.map(i=>i+1)),my=mean(train.map(i=>y[i]))
 const w=reg?0:sum(train.map(i=>(i+1-mx)*(y[i]-my)))/sum(train.map(i=>(i+1-mx)**2)),b=my-w*mx
 const pred=all.map(i=>(i+1)*w+b),mae=mean(valid.map(i=>Math.abs(y[i]-pred[i])))
 add(1,`Giữ riêng mẫu ${valid.map(i=>i+1).join(', ')}. Chỉ ${train.length} mẫu xanh được dùng để học.`,j)
 add(2,(reg?'Dự đoán theo trung bình ŷ = '+fmt(b):'Khớp ŷ = '+fmt(w)+'x + '+fmt(b))+'. Chấm trắng đánh dấu dự đoán trên các mẫu vàng.',j,pred)
 scores.push(mae)
 add(3,`Mẫu ${valid[0]+1} có giá trị thật ${y[valid[0]]} và dự đoán ${fmt(pred[valid[0]])}. MAE phần ${j+1} = ${fmt(mae,3)}.`,j,pred,mae)
 }
 const cv=mean(scores)
 add(4,`Cả 12 mẫu đều đã được xác thực. MAE trung bình của ${K} phần là ${fmt(cv,3)}. Hãy đổi mô hình để so sánh.`,-1,[],cv)
 return out
 }
}
models[85]=(d,p,k,f)=>{
 d.base();d.view(-5,31,1.03,13.6)
 const {K,y,j,pred,scores}=f.state,summary=f.line===4
 const frameH=2.64/24,pitch=i=>xCV(i)
 d.box(0,.115,-.58,10.87,.21,2.54,navy)
 tag(d,-3.4,2.99,-2.0,summary?'MAE từng phần':'Giá trị y',.54)
 tag(d,2.06,3.23,-2.21,p.reg?'Dự đoán trung bình':'Hồi quy tuyến tính',.46,green)
 if(!summary)y.forEach((v,i)=>{
 const held=i%K===j,x=pitch(i),h=frameH*v
 const bar=d.group(x,.24,-.53,{name:'Mẫu '+(i+1)+' thuộc phần '+(i%K+1),click:()=>d.jump(1+3*(i%K)),drop:x=>d.jump(1+3*(clamp(Math.round(x/.875+5.5),0,11)%K))})
 d.box(0,h*.5,0,.665,h,.83,held?gold:blue,bar)
 d.box(0,h,.0,.71,.094,.88,held?orange:pool,bar)
 tag(d,0,h+.31,0,v,.405,navy,bar)
 tag(d,0,.10,1.01,i+1,.395,navy,bar)
 if(held&&pred.length){
 const hh=pred[i]*frameH
 d.line([0,h,.49],[0,hh,.49],.045,red,bar);d.ball(0,hh,.51,.108,white,bar)
 }
 })
 else scores.forEach((v,i)=>{
 const x=9.7*((i+.5)/K-.5),h=2.48*v/Math.max(...scores)
 const bar=d.group(x,.24,-.58,{name:'Xem phần '+(i+1),click:()=>d.jump(3*(i+1))})
 d.box(0,h/2,0,1.05,h,.93,green,bar)
 tag(d,0,h+.30,0,fmt(v),.44,navy,bar)
 tag(d,0,.03,1.07,'P'+(i+1),.435,navy,bar)
 })
 d.box(0,.11,1.72,7.86,.2,.68,navy)
 const select=i=>d.set('folds',i)
 ;[3,4,6].forEach((n,i)=>{
 const g=d.group((i-1)*3.24,.21,1.73,{name:'Đặt K = '+n,click:()=>select(i)})
 d.cyl(0,.06,0,.32,.13,silver,g)
 tag(d,0,.0,.81,'K = '+n,.47,navy,g)
 })
 const pin=d.group((p.folds-1)*3.24,.49,1.73,{name:'Kéo sang số phần khác',click:()=>select((p.folds+1)%3),drop:x=>select(clamp(Math.round(x/3.24)+1,0,2))})
 d.cyl(0,.06,0,.36,.28,gold,pin);d.cyl(0,.206,0,.185,.035,orange,pin)
 d.hint('Kéo nút vàng để đổi K. Chạm cột để chuyển tới phần xác thực.')
}
lessons[86]={
 alias:'Confusion matrix ROC AUC ROC-AUC receiver operating characteristic precision recall sensitivity TPR FPR',
 family:'Đánh giá mô hình',title:'Ma trận nhầm lẫn và ROC–AUC',
 intro:'Hạ ngưỡng phát hiện thường tìm thêm ca dương nhưng cũng làm tăng báo động giả. Đường ROC ghi lại sự đánh đổi này.',
 steps:['Dự đoán dương nếu điểm ≥ ngưỡng. Đếm đúng và sai theo từng lớp.','Chia TP cho số dương thật để có TPR. Chia FP cho số âm thật để có FPR.','Quét ngưỡng từ cao xuống thấp, nối các điểm (FPR, TPR) và tính diện tích.'],
 code:['dự đoán = điểm ≥ ngưỡng','đếm TP, FP, FN, TN','TPR = TP/(TP + FN), FPR = FP/(FP + TN)','giảm ngưỡng theo nhóm cùng điểm','AUC += ΔFPR × (TPR cũ + TPR mới)/2'],
 detail:'Sáu mẫu có điểm mặc định 90, 80, 70, 60, 40 và 20. Nhãn thật lần lượt là +, −, +, +, −, −. Điểm chỉ cần xếp hạng được mẫu, không nhất thiết là xác suất. Trong ma trận, hàng là nhãn thật và cột là nhãn dự đoán. TP và TN là số ca dương và âm dự đoán đúng. FP là báo động giả, FN là dương bị bỏ sót.\nNgưỡng 65 cho TP = 2, FP = 1, FN = 1, TN = 2. Precision = TP/(TP + FP) = 2/3. Recall hay TPR = 2/3. FPR = 1/3. Nếu không dự đoán dương mẫu nào, precision không xác định, mô hình hiện dấu gạch ngang.\nĐể dựng ROC, khởi đầu với ngưỡng cao hơn mọi điểm rồi giảm qua từng điểm khác nhau. Các mẫu bằng điểm đi vào cùng lúc. Diện tích AUC cũng bằng xác suất một mẫu dương ngẫu nhiên xếp trên một mẫu âm ngẫu nhiên, cộng nửa xác suất hòa. Ở đây có 3 × 3 = 9 cặp. Ba mẫu dương lần lượt thắng 3, 2 và 2 cặp, nên AUC = 7/9 ≈ 0,778.\nThử đổi điểm của mẫu âm thứ nhất thành 70. Một cặp hòa làm AUC tăng lên 7,5/9. Dịch ngưỡng chỉ thay điểm hoạt động, không đổi AUC của cùng một thứ hạng. Khi dương tính rất hiếm, nên đọc thêm precision, đường precision–recall và chi phí của từng loại lỗi. Không chọn ngưỡng tối ưu trên tập kiểm thử cuối cùng.',
 quiz:['Có 3 ca dương thật, phát hiện đúng 2 và có 1 báo động giả. Recall bằng bao nhiêu?',['1/3','2/3','3/4'],1,'Recall đo phần ca dương thật được tìm thấy, tức TP/(TP + FN) = 2/(2 + 1). Báo động giả không nằm trong mẫu số.'],
 params:[num('cut','Ngưỡng',0,100,65,5),num('negative','Điểm âm 1',10,95,80,5)],
 sim({cut,negative}){
 const scores=[90,negative,70,60,40,20],labels=[1,0,1,1,0,0]
 function counts(t){
 let tp=0,fp=0
 scores.forEach((v,j)=>{if(v>=t){if(labels[j])tp++;else fp++}})
 return {t,tp,fp,fn:3-tp,tn:3-fp,tpr:tp/3,fpr:fp/3,prec:tp+fp?tp/(tp+fp):null}
 }
 const selected=counts(cut),curve=[100,...Array.from(new Set(scores)).sort((a,b)=>b-a)].map(counts)
 const out=[]
 let area=0
 function save(line,msg,c,n){
 out.push(frame(line,msg,{...c,scores,labels,area,curve,n},'TPR '+fmt(c.tpr),'FPR '+fmt(c.fpr),line===4?'AUC '+fmt(area,3):'Ngưỡng '+c.t))
 }
 save(0,'Mẫu + có điểm 90, 70, 60. Mẫu − có điểm '+negative+', 40, 20. Kéo nút vàng để đổi ngưỡng.',selected,-1)
 save(1,`TP = ${selected.tp}, FP = ${selected.fp}, FN = ${selected.fn}, TN = ${selected.tn}. Precision = ${fmt(selected.prec)}.`,selected,-1)
 save(2,`Điểm hiện tại trên ROC có FPR = ${fmt(selected.fpr)} và TPR = ${fmt(selected.tpr)}.`,selected,-1)
 save(3,'Bắt đầu quét ở ngưỡng 100. Cả sáu mẫu đều được dự đoán âm.',curve[0],0)
 for(let i=1;i<curve.length;i++){
 const prev=curve[i-1],c=curve[i],delta=(c.fpr-prev.fpr)*(prev.tpr+c.tpr)/2
 area+=delta
 save(3,`Ngưỡng ${c.t}. Có thêm ${c.tp-prev.tp} dương thật và ${c.fp-prev.fp} âm thật được báo dương. Diện tích tăng ${fmt(delta,3)}.`,c,i)
 }
 save(4,`AUC = ${fmt(area,3)}. Trở về ngưỡng ${cut}. Đổi ngưỡng không đổi AUC, đổi thứ hạng có thể đổi AUC.`,selected,curve.length)
 return out
 }
}
models[86]=(d,p,k,f)=>{
 d.base();d.view(-3,43,.75,13.69)
 const {tp,fn,fp,tn,tpr,fpr,n,curve,area}=f.state
 tag(d,-2.72,2.42,-2.03,'Thật ↓   Dự đoán →',.48)
 tag(d,-3.53,1.69,-1.95,'+',.44);tag(d,-1.46,1.69,-1.95,'−',.44)
 for(const row of [0,1])tag(d,-5.04,.73,-1.19+1.58*row,row?'−':'+',.48)
 ;[[tp,'TP'],[fn,'FN'],[fp,'FP'],[tn,'TN']].forEach(([v,label],i)=>{
 const x=-3.53+2.07*(i%2),z=-1.19+1.58*Math.floor(i/2),right=i===0||i===3
 d.box(x,.18,z,1.8,.31,1.39,navy)
 indices(v).forEach(j=>d.box(x,.405+j*.214,z,1.55,.192,1.11,right?mint:orange))
 tag(d,x,.52+v*.188,z+.13,label+' '+v,.46,right?green:red)
 })
 const pos=(x,y)=>[1.18+3.42*x,.38,1.09-y*3.29]
 d.box(2.94,.158,-.59,4.25,.282,4.03,navy)
 for(let i=0;i<=3;i++){
 d.line(pos(i/3,0),pos(i/3,1),.016,steel);d.line(pos(0,i/3),pos(1,i/3),.016,steel)
 }
 d.line(pos(0,0),pos(1,1),.026,silver)
 tag(d,1.06,.56,-2.58,'TPR',.40)
 tag(d,4.99,.53,1.09,'FPR',.4)
 tag(d,3.22,1.52,-2.10,n===curve.length?'AUC '+fmt(area,3):'ROC',.50)
 curve.forEach((a,i)=>{
 const here=pos(a.fpr,a.tpr)
 const g=d.group(...here,{name:'Chọn ngưỡng '+a.t,click:()=>d.set('cut',a.t)})
 d.ball(0,0,0,.073,white,g)
 if(!i)return
 const prev=curve[i-1]
 d.line(here,pos(prev.fpr,prev.tpr),.051,i<=n?mint:blue)
 })
 d.ball(...pos(fpr,tpr),.154,gold)
 knob(d,0,1.95,8.53,p.cut,0,100,'cut',gold,'Ngưỡng chọn '+p.cut)
 d.hint('Kéo nút vàng đổi ngưỡng hoặc chạm một mốc trên ROC.')
}
function episodeTrace(onPolicy,{alpha,gamma,branch}){
 const lr=alpha/100,discount=gamma/100,history=[]
 let qs=0,qa=4,qb=-3,episode=0,action=branch
 const reward=[6,-5],name=['A','B'],path=[branch,1-branch,branch,1-branch]
 const add=(line,msg,place,focus,target=null)=>{
 history.push(frame(line,msg,{qs,qa,qb,place,focus,episode,action,target},'Q(S) '+fmt(qs),'A '+fmt(qa),'B '+fmt(qb)))
 }
 add(0,'Từ S phải tới J. Tại J, thử kéo robot sang A hoặc B để chọn nhánh đầu tiên.',0,'start')
 for(const j of path){
 episode++;action=j
 add(0,`Ván ${episode}. Robot đi S → J, nhận −1. Theo lịch thử, hành động tiếp theo sẽ là ${name[j]}.`,1,'move')
 const qNext=onPolicy?[qa,qb][j]:Math.max(qa,qb),target=-1+discount*qNext
 add(1,(onPolicy?'Dùng Q(J,'+name[j]+')':'Lấy max tại J')+' = '+fmt(qNext)+'. Mục tiêu = −1 + '+fmt(discount)+' × '+fmt(qNext)+' = '+fmt(target)+'.',1,'target',target)
 const old=qs
 qs+=lr*(target-qs)
 add(2,`Q(S) mới = ${fmt(old)} + ${fmt(lr)} × (${fmt(target)} − ${fmt(old)}) ≈ ${fmt(qs)}.`,1,'update',target)
 const before=[qa,qb][j],updated=before+lr*(reward[j]-before)
 if(j===0)qa=updated
 else qb=updated
 add(3,`Nhánh ${name[j]} kết thúc ván với thưởng ${reward[j]}. Q(J,${name[j]}) chuyển từ ${fmt(before)} sang ${fmt(updated)}.`,2+j,'end',reward[j])
 }
 return history
}
const sharedDetails='Trong một ván, đi từ S tới J tốn 1 điểm. Từ J, nhánh A kết thúc với +6 điểm còn B kết thúc với −5 điểm. Q(S) viết tắt cho giá trị hành động duy nhất tại S. Ban đầu Q(S) = 0, Q(J,A) = 4 và Q(J,B) = −3. Đây là các ước lượng đầu, khác với phần thưởng thật.\nBốn ván luân phiên B, A, B, A để so sánh hai thuật toán trên cùng dữ liệu. Kéo robot đổi nhánh mở đầu sẽ đảo lịch. Đây là lịch hành động định sẵn, không lấy mẫu ngẫu nhiên. Khi tính, giữ đủ chữ số, chỉ làm tròn lúc trình bày.\n'
const qParams=()=>[num('alpha','α (%)',5,100,50,5),num('gamma','γ (%)',0,100,90,5),{name:'branch',value:1,hidden:true}]
lessons[89]={
 alias:'Q learning QLearning off-policy reinforcement learning temporal difference',
 family:'Học tăng cường',title:'Q-learning',
 intro:'Robot có thể thử một lối đi tệ nhưng vẫn học cách định giá lựa chọn tốt nhất. Q-learning tách hành vi khám phá khỏi mục tiêu học.',
 steps:['Quan sát chuyển trạng thái S → J và phần thưởng −1.','Dùng giá trị Q lớn nhất tại J để tính mục tiêu, dù robot sắp chọn nhánh nào.','Cập nhật Q theo sai số. Ở bước kết thúc, dùng phần thưởng ngay.'],
 code:['quan sát s, a, r, s′','y = r + γ maxᵤ Q(s′,u)','Q(s,a) ← Q(s,a) + α(y − Q(s,a))','đến đích → cập nhật với y = r'],
 detail:sharedDetails+'Q-learning là thuật toán khác chính sách (off-policy). Khi trạng thái kế tiếp chưa kết thúc, giá trị đích y lấy theo hành động có ước lượng lớn nhất, trong khi hành động thật sự có thể do một chính sách khám phá chọn. Sai số khác biệt thời gian là δ = y − Q(s,a). Hệ số α quyết định mức dịch chuyển và γ chiết khấu giá trị tương lai.\nVí dụ. Với α = 0,5 và γ = 0,9, mục tiêu đầu tiên là −1 + 0,9 × max(4, −3) = 2,6. Q(S) tăng từ 0 lên 1,3. Sau đó robot thử B, nên Q(J,B) chuyển từ −3 sang −4. Nếu chọn A đầu tiên, cập nhật đầu ở S vẫn bằng 1,3, nhưng quan sát tại J thay đổi.\nTự kiểm tra. Đặt γ = 0. Giá trị đích ở S luôn là −1, giống SARSA. Trong MDP hữu hạn với phần thưởng bị chặn, điều kiện hội tụ kinh điển của Q-learning dạng bảng yêu cầu thăm đủ mọi cặp trạng thái–hành động và lịch bước học phù hợp. Bốn ván với α cố định chỉ cho thấy cơ chế cập nhật, chưa chứng minh hội tụ.',
 quiz:['Q(J,A) = 4, Q(J,B) = −3, γ = 0,9 và r = −1. Mục tiêu Q-learning là gì?',['−3,7','1,3','2,6'],2,'Lấy giá trị cao hơn là 4. Mục tiêu là −1 + 0,9 × 4 = 2,6. Số 1,3 là Q mới nếu α = 0,5 và Q cũ bằng 0.'],
 params:qParams(),sim:p=>episodeTrace(false,p)
}
lessons[90]={
 alias:'State action reward state action on-policy Expected SARSA reinforcement learning',
 family:'Học tăng cường',title:'SARSA',
 intro:'Nếu robot vẫn thỉnh thoảng chọn nhánh nguy hiểm, giá trị đường dẫn đến ngã rẽ sẽ ra sao? SARSA học từ hành động thật sự được chọn.',
 steps:['Ghi bộ năm gồm trạng thái, hành động, thưởng, trạng thái mới và hành động mới.','Tính mục tiêu từ Q của nhánh đã chọn tại J.','Sửa Q(S), thực hiện nhánh đã chọn rồi cập nhật ở J.'],
 code:['quan sát s, a, r, s′, a′','y = r + γ Q(s′,a′)','Q(s,a) ← Q(s,a) + α(y − Q(s,a))','đến đích → cập nhật với y = r'],
 detail:sharedDetails+'Tên SARSA ghép từ State, Action, Reward, State, Action. Đây là cách học cùng chính sách (on-policy). Khi đã lấy mẫu hành động a′ tại trạng thái s′, ta dùng chính Q(s′,a′) để tính mục tiêu và thực hiện hành động đó ở bước tiếp theo.\nVí dụ. Ván đầu chọn B, α = 0,5 và γ = 0,9. Mục tiêu ở S là −1 + 0,9 × (−3) = −3,7. Q(S) đổi từ 0 sang −1,85. Nếu đổi sang A trước thì mục tiêu là 2,6 và Q(S) mới bằng 1,3. Cùng một chuyển tiếp S → J, thay hành động ở J có thể đổi cả dấu cập nhật.\nTự kiểm tra. Giả sử chính sách tại J chọn A với xác suất 0,75 và B với 0,25. Kỳ vọng của giá trị kế tiếp ban đầu là 0,75 × 4 + 0,25 × (−3) = 2,25. Expected SARSA dùng trực tiếp kỳ vọng đó, cho mục tiêu −1 + 0,9 × 2,25 = 1,025. SARSA lấy một hành động nên mục tiêu từng mẫu dao động. Với hành động luôn tham lam, mục tiêu trùng với Q-learning trên cùng bảng Q.',
 quiz:['Đã chọn B, Q(J,B) = −3, γ = 0,9 và r = −1. Mục tiêu SARSA là gì?',['−3,7','2,6','−1,85'],0,'SARSA dùng nhánh đã chọn B. Giá trị đích là −1 + 0,9 × (−3) = −3,7, trước khi nhân với bước học.'],
 params:qParams(),sim:p=>episodeTrace(true,p)
}
function learnScene(d,p,k,f,onPolicy){
 d.base();d.view(-4,43,.69,13.69)
 const {qs,qa,qb,place,action,target,episode,focus}=f.state
 const loc=[[-4.60,-.58],[-.96,-.58],[4.32,-2.03],[4.32,.49]]
 const rock=(x,z,c)=>{
 d.cyl(x,.17,z,.75,.29,navy);d.cyl(x,.36,z,.72,.14,c);d.cyl(x,.44,z,.57,.046,cream)
 }
 function lane(start,end,c){
 const [x,z]=loc[start],[xx,zz]=loc[end]
 d.line([x,.18,z],[xx,.18,zz],.152,navy)
 d.line([x,.248,z],[xx,.248,zz],.109,c)
 indices(4).forEach(j=>{
 const t=.26+.16*j
 d.ball(x+t*(xx-x),.36,z+t*(zz-z),.069,white)
 })
 }
 const activeTag=focus==='target'||focus==='update'
 const hot=onPolicy?action:qa>=qb?0:1
 lane(0,1,blue)
 for(const j of [0,1])lane(1,2+j,(activeTag?hot:action)===j?gold:steel)
 loc.forEach(([x,z],i)=>rock(x,z,[pool,gold,mint,orange][i]))
 const [x,z]=loc[place]
 const robot=d.group(x,.48,z,{name:'Kéo đến đích A hoặc B',id:'learner',click:()=>d.set('branch',1-p.branch),drop:(_,y,z)=>d.set('branch',z<-.65?0:1)})
 d.box(0,.34,0,.59,.52,.53,pool,robot)
 for(const side of [-1,1]){
 d.box(side*.21,.1,.02,.26,.19,.44,navy,robot)
 d.ball(side*.36,.34,.02,.129,gold,robot)
 }
 d.box(0,.85,0,.89,.62,.64,white,robot)
 d.box(0,.86,.32,.76,.43,.088,navy,robot)
 for(const side of [-1,1])d.box(side*.17,.88,.372,.103,.19,.064,mint,robot)
 d.cyl(0,1.26,0,.034,.28,steel,robot);d.ball(0,1.41,0,.073,red,robot)
 tag(d,-4.6,2.37,-.58,'Q(S) '+fmt(qs),.46,focus==='update'?green:navy)
 tag(d,-4.6,.33,.26,'S',.47)
 tag(d,-2.77,.67,-.64,'−1',.44)
 tag(d,-.96,.33,.26,'J',.47)
 tag(d,-.96,2.37,-.65,target===null?'Ván '+(episode||1):'y = '+fmt(target),.49,activeTag?green:navy)
 for(const j of [0,1]){
 const [xx,zz]=loc[2+j]
 const g=d.group(xx,.50,zz,{name:'Bắt đầu bằng nhánh '+(j?'B':'A'),click:()=>d.set('branch',j)})
 if(place!==j+2){
 d.cyl(0,.25,0,.30,.51,j?orange:mint,g)
 d.ball(0,.63,0,.30,j?red:gold,g)
 }
 tag(d,j?-1.35:-.6,j?.88:1.95,j?.30:0,(j?'B · ':'A · ')+fmt(j?qb:qa),.46,j?red:green,g)
 tag(d,1.15,.65,j?.19:-1.53,j?'−5':'+6',.46,j?red:green)
 }
 tag(d,-.58,3.12,-1.83,onPolicy?'SARSA · nhánh '+(action?'B':'A'):'Q-learning · max(A, B)',.49)
 knob(d,-2.86,1.87,4.38,p.alpha,5,100,'alpha',gold,'α = '+p.alpha+'%',true)
 knob(d,2.86,1.87,4.38,p.gamma,0,100,'gamma',mint,'γ = '+p.gamma+'%',true)
 d.hint('Kéo robot tới A hoặc B để chọn nhánh đầu. Kéo nút đổi α và γ.')
}
models[89]=(d,p,k,f)=>learnScene(d,p,k,f,false)
models[90]=(d,p,k,f)=>learnScene(d,p,k,f,true)
})();
