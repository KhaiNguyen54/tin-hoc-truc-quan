lab(559,'Đo sai số hồi quy','MAE MSE RMSE coefficient of determination R squared hệ số xác định phần dư đánh giá',
 'Ba dự đoán gần đúng và một dự đoán lệch nhiều. Chọn thước đo nào để nhận ra điểm lệch này?',
 'Tính phần dư của từng dự đoán.|Lấy trung bình trị tuyệt đối và bình phương.|So tổng bình phương lỗi với dự đoán bằng trung bình.',
 'e = dự đoán − thực tế|MAE = trung bình trị tuyệt đối e|MSE = trung bình e²|SST = tổng (y − trung bình y)²|R² = 1 − tổng e² / SST',
 'MAE = Σ|eᵢ|/n,   MSE = Σeᵢ²/n,   RMSE = √MSE\nR² = 1 − Σeᵢ²/Σ(yᵢ−ȳ)²',
 'MAE có cùng đơn vị với mục tiêu và phạt theo độ lớn sai số. MSE cho sai số lớn trọng số cao hơn do bình phương. Lấy căn MSE để trở về đơn vị gốc. Cần dùng cùng một tập đánh giá khi so các mô hình.|R² dùng trung bình của chính các nhãn đánh giá làm mốc tham chiếu. Khi nhãn có biến thiên, R² âm nghĩa là tổng bình phương lỗi lớn hơn mốc ấy. Với nhãn hằng, mẫu số bằng 0 và định nghĩa trên không dùng được.',
 'Nhãn là 2, 4, 6, 8. Dự đoán 3, 3, 6, 12 cho sai số 1, −1, 0, 4.|MAE = (1+1+0+4)/4 = 1,5. MSE = (1+1+0+16)/4 = 4,5. RMSE ≈ 2,121.|Trung bình nhãn là 5 nên SST = 9+1+1+9 = 20. R² = 1 − 18/20 = 0,1.',
 quiz('Tổng bình phương lỗi 30 và SST = 20. R² bằng bao nhiêu?','−0,5|0,5|1,5',0,'1 − 30/20 = −0,5. Mô hình kém hơn mốc trung bình theo bình phương lỗi.'),
 [num('hat','Dự đoán 4',12,2,16)],['hat',16,'Đẩy dự đoán cuối lên 16. R² đổi dấu ở đâu và MSE tăng nhanh tới mức nào?'],
 ({hat})=>{
  const e=[1,-1,0,hat-8],abs=e.map(Math.abs),sq=e.map(x=>x*x),mae=meanOf(abs),mse=meanOf(sq),r2=1-totalOfValues(sq)/20
  return walk({e,abs,sq,mae,mse,r2},['Lấy dự đoán trừ nhãn. e = ['+e.join(', ')+'].','MAE = '+totalOfValues(abs)+'/4 = '+fmt(mae)+'.','MSE = '+totalOfValues(sq)+'/4 = '+fmt(mse)+'. RMSE ≈ '+fmt(Math.sqrt(mse))+'.','Mốc trung bình 5 có SST = 20.','R² = 1 − '+totalOfValues(sq)+'/20 = '+fmt(r2)+'.'],k=>['MAE '+(k?fmt(mae):'?'),'MSE '+(k<2?'?':fmt(mse)),'R² '+(k===4?fmt(r2):'?')])
 },
 (b,p,k,{e,abs,sq,mae,mse,r2})=>{
  b.tip('Chạm cột thứ tư để thay dự đoán. Chiều cao lần lượt biểu thị độ lớn và bình phương sai số.')
  const v=k<2?abs:sq
  posts(b,v.map((x,i)=>['y = '+(2*i+2),x,i===3?orange:blue,i===3?b.flip('hat'):b.go(i),k?fmt(x):fmt(e[i])]),Math.max(...v))
  meters(b,[['MAE',k?fmt(mae):'?',blue,b.go(1)],['MSE',k>=2?fmt(mse):'?',purple,b.go(2)],['R²',k<4?'?':fmt(r2),r2<0?orange:mint,b.go(4)]])
 })

lab(560,'Rò rỉ dữ liệu khi chuẩn hóa','data leakage preprocessing train test split pipeline fit transform standardization scaling',
 'Chưa nhìn nhãn kiểm thử, ta vẫn có thể làm lộ thông tin. Hãy xem một điểm kiểm thử dịch chuyển tâm của tập huấn luyện ra sao.',
 'Tách mẫu cuối trước mọi phép học tham số.|Ước lượng trung bình và độ lệch chuẩn trên tập cho phép.|Giữ nguyên các tham số để biến đổi mẫu mới.',
 'train = [2,4,6] và test = [x]|fit = train hoặc train + test|μ = mean(fit)|σ = √mean((fit − μ)²)|z_test = (x − μ)/σ',
 'μ = Σxᵢ/n,   σ² = Σ(xᵢ − μ)²/n\nz = (x − μ)/σ với μ, σ cố định từ tập học',
 'Trong dự đoán quy nạp, mẫu mới chưa tồn tại khi huấn luyện. Cả phép chuẩn hóa, điền khuyết và chọn đặc trưng đều có thể học thông tin từ dữ liệu. Phải tách dữ liệu trước và chỉ khớp bộ biến đổi trên tập học.|Khi đánh giá chéo, lặp lại việc khớp trong từng nếp. Ở đây dùng phương sai chia n. Cho mẫu kiểm thử vào lúc khớp có thể thay đổi biểu diễn và làm sai quy trình đánh giá, nhưng không bảo đảm mọi mô hình sẽ báo điểm cao hơn.',
 'Ba giá trị học 2, 4, 6 cho μ = 4 và σ² = (4+0+4)/3 = 8/3.|Với mẫu mới 10, dùng đúng tham số đã lưu cho z = (10−4)/√(8/3) ≈ 3,674.|Nếu trộn cả 10 vào thì μ = 5,5 và σ² = 35/4. z tụt xuống khoảng 1,521 dù mẫu mới và ba giá trị học giữ nguyên.',
 quiz('Trong kiểm định chéo 5 nếp, bộ chuẩn hóa nên được khớp lúc nào?','Trước khi chia nếp|Riêng trên phần học của mỗi nếp|Trên từng phần đánh giá',1,'Mỗi nếp cần mô phỏng việc gặp dữ liệu mới với các tham số đã cố định.'),
 [num('test','Mẫu mới',10,7,16),opt('leak','Khớp trên','Tập học','Cả hai')],['leak',1,'Đưa cả mẫu mới vào lúc tính trung bình. So μ và z trước và sau khi đổi.'],
 ({test,leak})=>{
  const all=[2,4,6,test],fit=all.slice(0,leak?4:3),mu=meanOf(fit),variance=meanOf(fit.map(x=>(x-mu)**2)),sigma=Math.sqrt(variance),z=(test-mu)/sigma
  return walk({all,mu,variance,sigma,z},['Giữ riêng '+test+' để kiểm thử.',leak?'Đang trộn cả 4 điểm. Quy trình bị rò rỉ.':'Chỉ khớp trên 3 điểm học.','μ = '+totalOfValues(fit)+'/'+fit.length+' = '+fmt(mu)+'.','Phương sai '+fmt(variance)+' nên σ ≈ '+fmt(sigma)+'.','Dùng tâm và độ lệch trên, z ≈ '+fmt(z)+'.'],k=>['Khớp '+fit.length,'μ '+(k<2?'?':fmt(mu)),'z '+(k<4?'?':fmt(z))])
 },
 (b,p,k,{all,mu,sigma,z})=>{
  b.tip('Chạm cột kiểm thử để đưa nó vào hoặc loại nó khỏi tập khớp. Cam báo rò rỉ.')
  posts(b,all.map((x,i)=>[i<3?'Học '+(i+1):'Kiểm thử',x,i<3?blue:p.leak&&k?orange:mint,i===3?b.flip('leak'):b.go(1)]),16)
  meters(b,[['Tập khớp',p.leak?'Cả hai':'Học',p.leak?orange:mint,b.flip('leak')],['μ',k<2?'?':fmt(mu),cream,b.go(2)],['σ',k<3?'?':fmt(sigma),blue,b.go(3)],['z mới',k<4?'?':fmt(z),gold,b.go(4)]])
 })

lab(561,'Phân rã chệch và phương sai','bias variance decomposition irreducible noise squared loss overfitting nhiễu',
 'Với cùng một đầu vào x, hai tập học khác nhau cho hai dự đoán khác nhau. Phần nào của sai số có thể giảm bằng mô hình tốt hơn?',
 'Cố định x và so dự đoán trung bình với giá trị kỳ vọng thật.|Đo độ phân tán của các dự đoán quanh tâm của chúng.|Cộng nhiễu nhãn rồi đối chiếu với bốn lỗi bình phương.',
 'dự đoán = [m − s, m + s]|chệch² = (m − 5)²|phương sai = trung bình (dự đoán − m)²|nhiễu = trung bình (y − 5)²|MSE = chệch² + phương sai + nhiễu',
 'E[(Y−f̂_D(x))² ∣ x] = (E_D[f̂_D(x)]−f(x))² + Var_D[f̂_D(x)] + Var(Y ∣ x)\nf(x) = E[Y ∣ x]',
 'Cố định x. Mô hình thay đổi theo tập học D, còn nhãn mới dao động độc lập quanh f(x). Khi khai triển bình phương, các tích chéo có kỳ vọng bằng 0 nhờ cách lấy tâm và tính độc lập. Nhiễu là mức lỗi còn lại ngay cả khi biết f(x).|Thí nghiệm cho hai dự đoán m−s và m+s có xác suất bằng nhau. Nhãn mới có thể là 4 hoặc 6 với xác suất 1/2, độc lập với tập học. Bốn cặp là toàn bộ phân phối giả lập, không phải ước lượng từ một lần khớp.',
 'm = 6, s = 2 cho dự đoán 4 và 8. Tâm thật là 5. Chệch bình phương = (6−5)² = 1.|Phương sai dự đoán = (4+4)/2 = 4. Phương sai nhãn = (1+1)/2 = 1.|MSE = 1+4+1 = 6. Đối chiếu trực tiếp với bốn lỗi cho (0+4+16+4)/4 = 6.',
 quiz('Nếu hai mô hình đều dự đoán 5, MSE trên nhãn 4 và 6 đồng khả năng là gì?','0|1|2',1,'Chệch và phương sai mô hình đều bằng 0. Nhiễu vẫn bằng 1.'),
 [num('center','Tâm m',6,3,7),num('spread','Độ lệch s',2,0,3)],['spread',0,'Cho hai mô hình dự đoán trùng nhau. Phần nào trong MSE vẫn còn?'],
 ({center:m,spread:s})=>{
  const preds=[m-s,m+s],bias2=(m-5)**2,variance=s*s,noise=1,mse=bias2+variance+noise
  const losses=preds.flatMap(x=>[4,6].map(y=>(x-y)**2))
  return walk({preds,bias2,variance,noise,mse,losses},['Hai dự đoán '+preds.join(' và ')+', trung bình '+m+'.','Chệch² = ('+m+' − 5)² = '+bias2+'.','Phương sai mô hình = '+s+'² = '+variance+'.','Nhiễu nhãn bằng 1.','MSE = '+mse+'. Kiểm tra ('+losses.join('+')+')/4 = '+meanOf(losses)+'.'],k=>['Chệch² '+(k<1?'?':bias2),'Var '+(k<2?'?':variance),'MSE '+(k===4?mse:'?')])
 },
 (b,p,k,{preds,bias2,variance,mse})=>{
  b.tip('Chạm cột phương sai để giãn hai dự đoán. So từng thành phần với tổng MSE.')
  posts(b,[['Chệch²',bias2,blue,b.flip('center')],['Phương sai',variance,purple,b.flip('spread')],['Nhiễu',1,cream,b.go(3)],['MSE',mse,gold,b.go(4)]].map(([n,v,c,a],i)=>[n,k>i?v:0,c,a,k>i?v:'?']),14)
  b.row(.8,['D₁ = '+preds[0],'f(x) = 5','D₂ = '+preds[1]],-1,i=>i===1?b.go(0):b.flip('spread'),i=>i===1?mint:blue)
 })

lab(562,'Chọn ngưỡng bằng Precision và Recall','classification threshold precision recall F1 PR curve confusion matrix tỉ lệ phát hiện',
 'Hạ ngưỡng cảnh báo giúp bắt thêm sự kiện nhưng có thể làm tăng cảnh báo nhầm. Làm sao đo cả hai mặt?',
 'Xếp sáu mẫu theo điểm giảm dần.|Gọi dương khi điểm lớn hơn hoặc bằng ngưỡng.|Đếm đúng, báo nhầm, bỏ sót rồi tính ba thước đo.',
 'điểm = [0,9  0,8  0,6  0,5  0,3  0,1]|chọn điểm ≥ t|đếm TP, FP, FN|P = TP/(TP+FP), R = TP/(TP+FN)|F1 = 2TP/(2TP+FP+FN)',
 'Precision = TP/(TP+FP),   Recall = TP/(TP+FN)\nF1 = 2PR/(P+R) = 2TP/(2TP+FP+FN)',
 'Precision xét trong số cảnh báo có bao nhiêu đúng. Recall xét trong số sự kiện thật có bao nhiêu được phát hiện. Khi hạ ngưỡng trên cùng một tập điểm, số TP không giảm, còn Precision có thể tăng hoặc giảm.|Mỗi ngưỡng tạo một điểm trên đồ thị Precision–Recall. Chọn ngưỡng bằng dữ liệu xác thực theo chi phí thực tế rồi giữ nguyên để kiểm thử. F1 là trung bình điều hòa, không tính số âm tính đúng. Nếu không có cảnh báo, ở đây quy ước Precision = 0 và ghi rõ tình huống.',
 'Điểm lần lượt 0,9, 0,8, 0,6, 0,5, 0,3, 0,1 có nhãn 1, 0, 1, 1, 0, 0. Ngưỡng 0,7 chọn hai mẫu đầu.|Một cảnh báo đúng, một nhầm, hai dương tính bị bỏ sót. P = 1/2, R = 1/3, F1 = 2/5.|Hạ ngưỡng tới 0,5. TP = 3, FP = 1, FN = 0 nên P = 3/4, R = 1, F1 = 6/7.',
 quiz('Ngưỡng đúng bằng 0,6 và dùng quy tắc ≥. Trong ba cảnh báo, hai đúng. Recall khi có ba sự kiện thật bằng bao nhiêu?','1|1/2|2/3',2,'Hai sự kiện thật được phát hiện trên tổng ba.'),
 [num('t','Ngưỡng',.7,0,1,.1)],['t',.5,'Giữ cả mẫu có điểm đúng bằng ngưỡng. So số bỏ sót với mẫu ban đầu.'],
 ({t})=>{
  const y=[1,0,1,1,0,0],score=[.9,.8,.6,.5,.3,.1],pred=score.map(x=>x>=t-1e-9),n=pred.filter(Boolean).length
  const tp=totalOfValues(y.slice(0,n)),fp=n-tp,fn=3-tp,precision=n?tp/n:0,recall=tp/3,f1=2*tp/(n+3)
  return walk({y,score,pred,tp,fp,fn,precision,recall,f1},['Có 3 sự kiện thật trong 6 mẫu.','Điểm ≥ '+fmt(t)+' tạo '+n+' cảnh báo.','Đúng '+tp+', nhầm '+fp+', bỏ sót '+fn+'.',n?'P = '+tp+'/'+n+', R = '+tp+'/3.':'Chưa báo lần nào. Quy ước P = 0, R = 0.','F1 = '+(2*tp)+'/'+(n+3)+' ≈ '+fmt(f1)+'.'],k=>['P '+(k<3?'?':fmt(precision)),'R '+(k<3?'?':fmt(recall)),'F1 '+(k<4?'?':fmt(f1))])
 },
 (b,p,k,{y,score,pred,tp,fp,fn,f1})=>{
  b.tip('Chạm một cột để đặt ngưỡng bằng điểm đó. Dấu + là nhãn dương, màu cam là dự đoán sai.')
  posts(b,score.map((x,i)=>[y[i]?'+':'−',x,k===0?blue:k>1&&!!y[i]!==pred[i]?orange:pred[i]?mint:steel,stepPick(b,'t',x,'Đặt ngưỡng '+fmt(x))]),1)
  meters(b,[['Đúng TP',k<2?'?':tp,mint,b.go(2)],['Nhầm FP',k<2?'?':fp,orange,b.go(2)],['Sót FN',k<2?'?':fn,orange,b.go(2)],['F1',k<4?'?':fmt(f1),gold,b.go(4)]])
 })

lab(563,'Hiệu chuẩn xác suất và điểm Brier','calibration reliability diagram Brier score ECE expected calibration error probability',
 'Nếu dự báo mưa 70% nhiều lần, bao nhiêu lần trong nhóm ấy thực sự mưa? Độ tin cậy khác gì độ chính xác phân loại?',
 'So mỗi xác suất với nhãn 0 hoặc 1.|Gom dự báo vào hai khoảng dưới và từ 0,5 trở lên.|So xác suất trung bình với tần suất thật trong từng khoảng.',
 'đọc p và y|Brier = mean((p − y)²)|nhóm thấp: p < 0,5|nhóm cao: p ≥ 0,5|ECE = tổng trọng số × độ lệch tuyệt đối',
 'Brier = Σᵢ(pᵢ−yᵢ)²/n\nECE = Σ_g (n_g/n) × |mean(p_g) − mean(y_g)|',
 'Một mô hình hiệu chuẩn tốt sẽ dự báo khoảng 0,7 ở những tình huống mà biến cố xảy ra khoảng 70% trong dài hạn. Điểm Brier cho bài nhị phân dùng xác suất lớp dương và phạt cả mức tự tin sai. Càng nhỏ càng tốt.|ECE ở đây đo theo xác suất lớp dương, phụ thuộc cách chia khoảng và cỡ mẫu. Sai lệch trái dấu có thể triệt tiêu trong một khoảng. Bốn điểm chỉ minh họa phép tính, chưa đủ để kết luận chất lượng mô hình.',
 'Dự báo 0,2, 0,4, 0,6, 0,8 có nhãn 0, 1, 1, 1. Brier = (0,04+0,36+0,16+0,04)/4 = 0,15.|Nhóm thấp có trung bình dự báo 0,3, thực tế 0,5. Nhóm cao dự báo 0,7, thực tế 1.|Hai nhóm cùng 2 mẫu nên ECE = 0,5 × 0,2 + 0,5 × 0,3 = 0,25.',
 quiz('Dự đoán 0,9 cho một sự kiện không xảy ra. Đóng góp bình phương trước khi lấy trung bình là gì?','0,81|0,09|0,01',0,'Nhãn thật là 0 nên (0,9−0)² = 0,81.'),
 [num('prob','Dự báo 4',.8,.5,1,.05),opt('miss','Nhãn 4','Có','Không')],['miss',1,'Biến lần dự báo tự tin cuối thành sai. Brier và ECE có nhất thiết cùng tăng không?'],
 ({prob,miss})=>{
  const p=[.2,.4,.6,prob],y=[0,1,1,1-miss],loss=p.map((x,i)=>(x-y[i])**2),brier=meanOf(loss)
  const high=(.6+prob)/2,rate=(2-miss)/2,ece=(.2+Math.abs(high-rate))/2
  return walk({p,y,loss,brier,high,rate,ece},['Nhãn 0, 1, 1, '+y[3]+'.','Brier = '+fmt(totalOfValues(loss),4)+'/4 ≈ '+fmt(brier,5)+'.','Dưới 0,5. Dự báo 0,3 so với tần suất 0,5.','Từ 0,5. Dự báo '+fmt(high)+' so với tần suất '+fmt(rate)+'.','ECE = (0,2 + '+fmt(Math.abs(high-rate))+')/2 = '+fmt(ece,4)+'.'],k=>['Brier '+(k<1?'?':fmt(brier,4)),'ECE '+(k<4?'?':fmt(ece,4))])
 },
 (b,p,k,{p:probs,y,loss,brier,high,rate,ece})=>{
  b.tip('Chạm cột thứ tư để đảo nhãn. Từ bước 2, chiều cao cho biết bình phương lỗi.')
  posts(b,probs.map((v,i)=>['y = '+y[i],k?loss[i]:v,i<2?blue:purple,i===3?b.flip('miss'):b.go(i)]),1)
  meters(b,[['Brier',k?fmt(brier,4):'?',cream,b.go(1)],['Thấp · p/y',k<2?'?':'0,3/0,5',blue,b.go(2)],['Cao · p/y',k<3?'?':fmt(high)+'/'+fmt(rate),purple,b.go(3)],['ECE',k<4?'?':fmt(ece,4),gold,b.go(4)]])
 })

lab(564,'Đánh giá cuốn chiếu theo thời gian','time series rolling origin walk forward expanding window backtesting temporal cross validation horizon',
 'Khi dự báo cho ngày mai, ta không thể dùng ngày kia để huấn luyện. Hãy dịch mốc dự báo và kiểm tra những ngày thật sự được phép dùng.',
 'Bắt đầu với ba ngày quan sát.|Dự báo trước h ngày bằng giá trị cuối hoặc trung bình quá khứ.|Dịch mốc một ngày rồi tổng hợp sai số.',
 't = 3, lỗi = []|trong khi t + h ≤ n|  dự báo chỉ từ y₁ … yₜ|  ghi trị tuyệt đối của sai số tại t + h|  t = t + 1|MAE = mean(lỗi)',
 'ŷₜ₊ₕ = yₜ hoặc (Σᵢ₌₁ᵗ yᵢ)/t\nMAEₕ = Σₜ |yₜ₊ₕ − ŷₜ₊ₕ| / số mốc hợp lệ',
 'Cửa sổ mở rộng giữ mọi dữ kiện đã công bố đến thời điểm t. Dịch mốc một ngày cho phép đưa giá trị mới vào lịch sử sau khi nó xuất hiện. Nếu cần dự báo trước h ngày, các giá trị nằm giữa mốc phát và đích không được dùng lúc phát.|Mỗi mốc cần khớp lại phép biến đổi trên quá khứ. Các lỗi ở những mốc gần nhau có thể tương quan. Khi so mô hình, hãy dùng cùng chân trời, cùng mốc và tính cả độ trễ công bố dữ liệu nếu có.',
 'Tám ngày có giá trị 2, 3, 5, 4, 8, 7, 9, 12. Tại ngày 3, lấy số cuối là 5 để dự báo ngày 4. Lỗi tuyệt đối 1.|Tại ngày 4, đã biết số 4. Dự báo ngày 5 là 4, lỗi 4. Ba mốc tiếp theo cho lỗi 1, 2, 3.|Dự báo trước một ngày có MAE = (1+4+1+2+3)/5 = 2,2. Đổi chân trời thành hai ngày thì chỉ còn bốn mốc hợp lệ.',
 quiz('Có 8 ngày, bắt đầu ở t = 3 và dự báo trước 2 ngày. Mốc phát cuối là ngày nào?','6|7|8',0,'Mốc t cần thỏa t + 2 ≤ 8.'),
 [num('h','Trước (ngày)',1,1,3),opt('method','Dự báo','Số cuối','Trung bình')],['h',2,'Đổi chân trời thành hai ngày. Ngày nào nằm giữa mốc phát đầu và đích nhưng chưa được quan sát?'],
 ({h,method})=>{
  const data=[2,3,5,4,8,7,9,12],out=[],errors=[]
  let t=3,pred=null
  function add(line,msg){
   const mae=errors.length?meanOf(errors):null
   out.push(frame(line,msg,{data,t,pred,errors:errors.slice(),mae},'Mốc '+t,'Số lỗi '+errors.length,'MAE '+(mae==null?'?':fmt(mae))))
  }
  add(0,'Chỉ mở ba ngày đầu.')
  while(t+h<=data.length){
   add(1,'Đến ngày '+t+'. Cần đoán ngày '+(t+h)+'.')
   pred=method?meanOf(data.slice(0,t)):data[t-1]
   add(2,'Từ dữ liệu đã thấy, dự báo '+fmt(pred)+'.')
   const actual=data[t+h-1],err=Math.abs(actual-pred);errors.push(err)
   add(3,'Thực tế '+actual+', lệch '+fmt(err)+'.')
   if(t+h===data.length)break
   t++;pred=null;add(4,'Dịch mốc thêm một ngày rồi dự báo lại.')
  }
  add(5,errors.length+' mốc. MAE ≈ '+fmt(meanOf(errors))+'.')
  return out
 },
 (b,p,k,{data,t,pred,mae},f)=>{
  b.tip('Chạm ngày tương lai để đặt chân trời từ 1 đến 3 ngày. Màu vàng là đích, xanh là quá khứ.')
  const show=f.line===3||f.line===5
  posts(b,data.map((v,i)=>{
   const gap=i+1-t,target=gap===p.h,open=gap<=0||target&&show
   return ['N'+(i+1),open?v:0,target?gold:gap<=0?mint:steel,gap>0&&gap<=3?stepPick(b,'h',gap,'Dự báo trước '+gap+' ngày'):b.go(0),open?v:'?']
  }),12)
  meters(b,[['Mốc','N'+t,blue,b.go(0)],['Dự báo',pred===null?'?':fmt(pred),gold,b.flip('method')],['MAE',mae===null?'?':fmt(mae),mint,b.go(99)]])
 })

lab(565,'Lấy mẫu lại bootstrap','nonparametric bootstrap percentile confidence interval resampling with replacement uncertainty',
 'Chỉ có ba quan sát. Nếu lấy mẫu có hoàn lại từ chúng, trung bình của các mẫu mới có thể dao động đến đâu?',
 'Xem mỗi quan sát là một vị trí có xác suất 1/3.|Liệt kê đủ 27 bộ ba có thứ tự, giữ cả những bộ trùng giá trị.|Sắp các trung bình và lấy hai phân vị thực nghiệm.',
 'x = [1, 2, a]|với i,j,k thuộc {1,2,3}|  lưu (x[i] + x[j] + x[k])/3|sắp 27 trung bình|lấy hạng ceil(27p) cho p = 0,1 và 0,9',
 'P(i,j,k) = (1/3)³ = 1/27\nQ(p) = m_(⌈27p⌉), m là dãy trung bình tăng dần',
 'Bootstrap phi tham số dùng phân phối thực nghiệm làm xấp xỉ cho phân phối sinh dữ liệu. Mỗi lần rút vẫn có thể chọn lại cùng vị trí. Với ba lần rút độc lập, ta có thể liệt kê toàn bộ thay vì dùng số ngẫu nhiên.|Hai phân vị 10% và 90% cho khoảng percentile danh nghĩa 80%. Do phân phối rời rạc và mẫu rất nhỏ, độ phủ thực không được bảo đảm là 80%. Với chuỗi phụ thuộc, rút độc lập từng điểm có thể làm mất cấu trúc thời gian.',
 'Với 1, 2, 6, trung bình gốc là 3. Các bộ (1,1,2), (1,2,1), (2,1,1) có cùng trung bình 4/3 nhưng vẫn tính ba lượt.|Trong 27 lượt, nhỏ nhất là 1 và lớn nhất là 6. Hai hạng cần đọc là ⌈2,7⌉ = 3 và ⌈24,3⌉ = 25.|Hạng 3 bằng 4/3, hạng 25 bằng (2+6+6)/3 = 14/3. Khoảng xấp xỉ [1,333 đến 4,667].',
 quiz('Với 4 quan sát, rút 4 lần có hoàn lại. Có bao nhiêu bộ chỉ số có thứ tự?','4! = 24|4⁴ = 256|4 × 4 = 16',1,'Mỗi lần đều còn bốn lựa chọn.'),
 [num('a','Điểm 3',6,2,9),num('pick','Bộ thứ',2,1,27)],['a',9,'Tăng điểm xa nhất. Hai đầu khoảng dịch đi bao nhiêu?'],
 ({a,pick})=>{
  const data=[1,2,a],samples=range(27).map(i=>[data[Math.floor(i/9)],data[Math.floor(i/3)%3],data[i%3]])
  const selected=samples[pick-1],mean=meanOf(data),dist=samples.map(meanOf).sort((x,y)=>x-y),lo=dist[2],hi=dist[24]
  const sortedIndex=dist.indexOf(meanOf(selected))
  return walk({data,selected,mean,dist,lo,hi,sortedIndex},['Trung bình gốc ≈ '+fmt(mean)+'.','Bộ '+pick+' theo thứ tự chỉ số là '+selected.join(', ')+'.','Trung bình bộ này ≈ '+fmt(meanOf(selected))+'. Giữ đủ 27 kết quả.','Sắp từ '+fmt(dist[0])+' đến '+fmt(dist[26])+'.','Đọc hạng 3 và 25. Hai mốc '+fmt(lo)+' và '+fmt(hi)+'.'],k=>['Gốc '+fmt(mean),'Q10 '+(k<4?'?':fmt(lo)),'Q90 '+(k<4?'?':fmt(hi))])
 },
 (b,p,k,{data,selected,dist,lo,hi,sortedIndex})=>{
  b.tip('Chạm bộ rút để đổi mẫu. Mỗi cột nhỏ là một trung bình đã sắp, hai cột vàng là phân vị.')
  if(k<3)b.row(-1.65,(k?selected:data).map((x,i)=>(k?'Rút ':'Gốc ')+(i+1)+' = '+x),-1,()=>b.flip('pick'),()=>blue)
  else{
   dist.forEach((v,i)=>{
    const h=v/p.a*1.65,g=b.group(xx(i,27),0,-1.62,b.go(4))
    b.box(0,h/2+.12,0,.32,h,.75,k===4&&(i===2||i===24)?gold:i===sortedIndex?orange:mint,g)
   })
   for(const i of [2,24])b.label(xx(i,27),1.95,-1.62,'#'+(i+1),.44,gold)
  }
  meters(b,[['Bộ '+p.pick,selected.join(' · '),blue,b.flip('pick')],['Q10',k<4?'?':fmt(lo),gold,b.go(4)],['Q90',k<4?'?':fmt(hi),gold,b.go(4)]])
 })

lab(566,'So sánh sai số giữa các nhóm','group fairness demographic parity equal opportunity true positive rate selection rate audit',
 'Hai nhóm nhận cùng tỉ lệ gợi ý. Điều đó có bảo đảm người thật sự cần gợi ý được phục vụ như nhau?',
 'Đếm số được chọn trong mỗi nhóm ở cùng ngưỡng.|Chỉ xét các mẫu dương thật để tính tỉ lệ phát hiện.|So hai khoảng cách và nêu rõ mẫu số của từng chỉ số.',
 'chọn điểm ≥ t ở hai nhóm|tỉ lệ chọn = số được chọn / cỡ nhóm|đếm TP trong từng nhóm|TPR = TP / số dương thật|so chênh lệch A − B',
 'SR_g = (TP_g + FP_g)/n_g\nTPR_g = TP_g/(TP_g + FN_g)\nΔSR = SR_A − SR_B,   ΔTPR = TPR_A − TPR_B',
 'Cân bằng tỉ lệ chọn so sánh toàn bộ hai nhóm. Cơ hội bình đẳng theo nhãn dương so sánh khả năng được chọn trong số người có nhãn dương thật. Hai điều kiện dùng mẫu số khác nhau nên có thể cho nhận định khác nhau.|Ví dụ dùng sáu quan sát giả lập mỗi nhóm để học cách kiểm tra. Cần xem độ bất định, quy trình thu nhãn và chi phí báo nhầm, bỏ sót trước khi lựa chọn tiêu chí cho một ứng dụng. Một chỉ số bằng 0 chưa chứng minh hệ thống công bằng.',
 'Mỗi nhóm có điểm 9, 8, 7, 6, 4, 2. Nhãn của A là 1, 1, 1, 1, 0, 0. Nhãn của B là 1, 0, 0, 1, 0, 0.|Ngưỡng 7 chọn ba mẫu đầu của cả hai. Tỉ lệ chọn đều là 3/6, chênh lệch 0.|Ở A, TPR = 3/4. Ở B, TPR = 1/2. Chênh lệch là 0,25 tức 25 điểm phần trăm. Hạ ngưỡng xuống 6 để so lại.',
 quiz('Trong nhóm có 20 mẫu, 8 dương thật, 6 dương thật được chọn. TPR là gì?','6/20|8/20|6/8',2,'Chỉ dùng 8 mẫu dương thật làm mẫu số.'),
 [num('t','Ngưỡng',7,2,10)],['t',6,'Hạ ngưỡng để chọn thêm điểm 6. Đếm cả báo nhầm ở từng nhóm.'],
 ({t})=>{
  const score=[9,8,7,6,4,2],labels=[[1,1,1,1,0,0],[1,0,0,1,0,0]],n=score.filter(v=>v>=t).length
  const tp=labels.map(a=>totalOfValues(a.slice(0,n))),tpr=tp.map((v,i)=>v/totalOfValues(labels[i])),gap=tpr[0]-tpr[1],rate=n/6
  return walk({score,labels,n,tp,tpr,gap,rate},['Ở ngưỡng '+t+', chọn '+n+' mẫu mỗi nhóm.','Tỉ lệ chọn hai nhóm đều bằng '+n+'/6.','A có '+tp[0]+' TP, B có '+tp[1]+' TP.','TPR của A = '+tp[0]+'/4, B = '+tp[1]+'/2.','Chênh tỉ lệ chọn bằng 0. Chênh TPR là '+fmt(gap*100)+' điểm phần trăm.'],k=>['Chọn '+n+'/6','TPR A '+(k<3?'?':labelPct(tpr[0])),'TPR B '+(k<3?'?':labelPct(tpr[1]))])
 },
 (b,p,k,{score,labels,n,tpr,gap})=>{
  b.tip('Chạm ô điểm để đặt ngưỡng. Dấu + là nhãn dương. Ô cam là báo nhầm, ô tím là bỏ sót.')
  labels.forEach((row,i)=>{
   b.label(-4.97,.62,-2+i*1.33,'AB'[i],.55,ink)
   row.forEach((y,j)=>b.tile(xx(j,6,9.22)+.42,-2+i*1.33,1.39,score[j]+(y?' +':' −'),j<n?y?mint:orange:y?purple:steel,stepPick(b,'t',score[j],'Lấy ngưỡng '+score[j]),j<n?.49:.22))
  })
  meters(b,[['TPR A',k<3?'?':labelPct(tpr[0]),blue,b.go(3)],['TPR B',k<3?'?':labelPct(tpr[1]),purple,b.go(3)],['A − B',k<4?'?':fmt(gap),gold,b.go(4)]],.99)
 })

lab(567,'Khoảng dự báo conformal','split conformal prediction distribution free marginal coverage finite sample quantile dự báo có khoảng',
 'Mô hình dự báo một con số. Dùng sai số trên tám mẫu riêng biệt để dựng khoảng cho một quan sát mới như thế nào?',
 'Giữ mô hình cố định và tính độ lớn phần dư trên tập hiệu chuẩn.|Chọn hạng có hiệu chỉnh cỡ mẫu.|Lấy dự báo mới cộng trừ bán kính ở hạng đã chọn.',
 'r = sắp tăng |k = ceil((n+1) × (1−α))|nếu k > n thì bán kính vô hạn|ngược lại q = r[k] với hạng từ 1|trả [dự báo − q, dự báo + q]',
 'rᵢ = |yᵢ − f̂(xᵢ)|,   k = ⌈(n+1)(1−α)⌉\nC(x) = [f̂(x)−r_(k), f̂(x)+r_(k)] với r_(n+1) = +∞',
 'Chia dữ liệu học và hiệu chuẩn trước khi khớp. Sau khi cố định mô hình, nếu các điểm hiệu chuẩn và điểm mới có tính hoán đổi được thì hạng phần dư mới cho bảo đảm độ phủ biên ít nhất 1−α. Có hòa hạng, khoảng có thể rộng hơn cần thiết.|Bảo đảm áp dụng khi lấy lặp cả tập hiệu chuẩn và điểm mới. Nó không khẳng định độ phủ tại từng giá trị x hay từng nhóm. Nếu chọn mức phủ rất cao với ít mẫu, quy tắc hữu hạn mẫu có thể trả cả trục số.',
 'Tám độ lớn phần dư đã sắp là 0,2, 0,4, 0,5, 0,8, 1, 1,2, 1,5, 2. Chọn α = 0,25, muốn phủ ít nhất 75%.|Hạng k = ⌈9 × 0,75⌉ = 7. Bán kính r₍₇₎ = 1,5.|Dự báo mới là 10 nên khoảng [8,5 đến 11,5]. Nếu α = 0,1 thì k = 9, không có bán kính hữu hạn theo quy tắc này.',
 quiz('Có 19 điểm hiệu chuẩn và muốn độ phủ 90%. Cần lấy phần dư hạng mấy?','17|18|19',1,'Dùng ⌈(19+1) × 0,9⌉ = 18.'),
 [num('alpha','Mức α',.25,.05,.5,.05),num('pred','Dự báo',10,4,14)],['alpha',.1,'Tăng độ phủ mục tiêu lên 90%. Vì sao không thể thay hạng 9 bằng hạng 8?'],
 ({alpha,pred})=>{
  const r=[.2,.4,.5,.8,1,1.2,1.5,2],rank=Math.ceil(9*(1-alpha)-1e-10),q=r[rank-1]??null
  const low=q===null?null:pred-q,high=q===null?null:pred+q
  return walk({r,rank,q,low,high},['Tám phần dư tuyệt đối được sắp tăng.','Mức phủ '+labelPct(1-alpha)+', k = ⌈'+fmt(9*(1-alpha))+'⌉ = '+rank+'.',rank>8?'Hạng vượt số mẫu. Không có bán kính hữu hạn.':'Hạng này có trong 8 phần dư.',q===null?'Dùng q = +∞.':'Chọn phần dư hạng '+rank+', q = '+fmt(q)+'.',q===null?'Khoảng là toàn bộ trục số.':'Khoảng từ '+fmt(low)+' đến '+fmt(high)+'.'],k=>['Phủ '+labelPct(1-alpha),'Hạng '+(k?rank:'?'),'q '+(k<3?'?':q??'∞')])
 },
 (b,p,k,{r,rank,q,low,high})=>{
  b.tip('Chạm dự báo để dời tâm. Cột vàng là phần dư được chọn, nếu hạng còn nằm trong mẫu.')
  posts(b,r.map((v,i)=>['#'+(i+1),v,k&&rank===i+1?gold:blue,b.go(3)]),2)
  meters(b,[['Dự báo',p.pred,blue,b.flip('pred')],['Bán kính',k<3?'?':q??'∞',gold,b.go(3)],['Khoảng',k<4?'?':q===null?'Toàn trục':fmt(low)+' → '+fmt(high),mint,b.go(4)]])
 })

lessons[567].scope={
 assume:'Chọn cách tính điểm và mức sai số trước khi xem tập hiệu chuẩn. Sau khi huấn luyện, giữ mô hình cố định. Điểm hiệu chuẩn và điểm mới phải hoán đổi được, tức là đổi thứ tự các điểm không thay đổi phân phối chung của chúng.',
 caution:'Độ phủ biên lấy trung bình trên nhiều lần lấy tập hiệu chuẩn và điểm mới. Một nhóm nhỏ vẫn có thể bị dự báo kém. Nếu dùng điểm hiệu chuẩn để chọn mô hình hoặc dự báo sau khi phân phối thay đổi, cần kiểm tra lại giả định.',
 compare:({alpha,pred},{rank,q,low,high})=>{
  const why='Với 8 mẫu và độ phủ '+labelPct(1-alpha)+', k = ⌈9 × '+fmt(1-alpha)+'⌉ = '+rank+'. '
  return why+(q===null?
   'Chỉ có 8 phần dư. Lấy phần dư lớn nhất thay cho hạng 9 chỉ cho độ phủ 8/9 nếu không có hòa hạng. Quy tắc này chọn bán kính vô hạn. Muốn có hạng hữu hạn ở mức này cần ít nhất '+Math.ceil(1/alpha-1-1e-10)+' mẫu hiệu chuẩn.':
   'Phần dư ở hạng '+rank+' là '+fmt(q)+'. Dự báo '+fmt(pred)+' cộng trừ '+fmt(q)+' cho khoảng từ '+fmt(low)+' đến '+fmt(high)+'. Nếu không có hòa hạng, độ phủ biên là '+rank+'/9, xấp xỉ '+labelPct(rank/9)+'.')
 },
 sources:[['Angelopoulos và Bates, A Gentle Introduction to Conformal Prediction, phần 1 và 2 về hiệu chuẩn và độ phủ','https://arxiv.org/abs/2107.07511']]
}
