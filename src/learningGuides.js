const algoPath=[
 [271,'Khi kích thước tăng gấp đôi, số thao tác thay đổi ra sao?'],
 [16,'Duyệt từ đầu, bao lâu thì gặp khóa cần tìm?'],
 [18,'Biết dãy đã sắp xếp giúp bỏ qua những phần tử nào?'],
 [17,'Sau một lượt so sánh, phần tử nào đã về đúng chỗ?'],
 [49,'Ghép hai dãy đã sắp xếp cần bao nhiêu phép so sánh?'],
 [19,'Chọn hoạt động kết thúc sớm để lại bao nhiêu thời gian?'],
 [20,'Làm thế nào tận dụng nghiệm của số tiền nhỏ hơn?']
]
const aiPath=[
 [21,'Tác tử quan sát gì trước khi chọn hành động?'],
 [22,'Mở rộng theo lớp tìm được đường ngắn nhất khi nào?'],
 [24,'Chi phí đã đi và chi phí ước lượng kết hợp thế nào?'],
 [25,'Nếu đối thủ chọn nước bất lợi nhất, ta còn bảo đảm được gì?'],
 [43,'Ràng buộc nào loại một giá trị khỏi miền?'],
 [205,'Có bằng chứng mới, xác suất thay đổi ra sao?'],
 [42,'Lợi ích nhận sau có đáng đổi lấy chi phí hiện tại?']
]
const mlPath=[
 [26,'Cột nào là đầu vào, cột nào cần dự đoán?'],
 [27,'Đường thẳng tạo dự báo và sai số thế nào?'],
 [28,'Một bước theo hướng ngược gradient có giảm lỗi không?'],
 [29,'Số láng giềng ảnh hưởng đến nhãn dự đoán ra sao?'],
 [30,'Lỗi trên tập học rất thấp đã đủ để chọn mô hình chưa?'],
 [85,'Vì sao cần đổi phần dữ liệu dùng để xác thực?'],
 [86,'Đổi ngưỡng sẽ đổi những ô nào của ma trận nhầm lẫn?']
]
const dlPath=[
 [31,'Một nơ-ron cộng các tín hiệu vào như thế nào?'],
 [32,'Đầu vào âm đi qua ReLU sẽ thành bao nhiêu?'],
 [33,'Tín hiệu đi qua hai lớp để tạo dự đoán ra sao?'],
 [164,'Vì sao dự đoán sai mà quá tự tin bị phạt nặng?'],
 [34,'Sai số đi ngược qua từng phép tính như thế nào?'],
 [44,'Adam dùng lịch sử gradient để chọn bước đi ra sao?'],
 [35,'Một bộ lọc có thể phát hiện cùng đặc trưng ở nhiều vị trí thế nào?']
]

const mlProjects=[
 ['Chọn ngưỡng theo chi phí','Có 3 ca dương điểm 0,9, 0,6, 0,4 và 2 ca âm điểm 0,7, 0,2. Ghi nhãn dương nếu điểm ≥ ngưỡng. So hai ngưỡng 0,5 và 0,4 khi bỏ sót tốn 5, báo nhầm tốn 1.',
  'Ở 0,5 có một bỏ sót và một báo nhầm, phí 6. Ở 0,4 còn một báo nhầm, phí 1. Chọn bằng dữ liệu xác thực rồi kiểm tra trên tập giữ riêng.'],
 ['Đường ống không rò rỉ','Tập học có giá trị 2, trống, 6. Tập kiểm thử có 20. Điền bằng trung bình, rồi trừ trung bình. Thử làm sai bằng cách gộp hai tập.',
  'Chỉ dùng tập học, trung bình 4, dữ liệu sau trừ là −2, 0, 2 và 16. Gộp trước cho trung bình 28/3. Khi đó mẫu kiểm thử đã tác động vào bước học.'],
 ['Độ nhạy với điểm xa','Với y = wx và hai mẫu (1,2), (2,4), ước lượng w bằng bình phương tối thiểu. Thêm mẫu (3,18) rồi xét lại. Vì sao cần xem phân phối phần dư?',
  'w đầu là 10/5 = 2. Khi thêm mẫu, w = (10 + 54)/(5 + 9) = 32/7. Hai mẫu đầu có phần dư âm lớn dù trước đó khớp đúng. Thử Huber để hạn chế ảnh hưởng của phần dư lớn.'],
 ['So hai ranh giới','Hai lớp có logit z₁ = 2x − 1, z₂ = x + 1. Tìm điểm hòa và tính xác suất lớp 1 ở x = 3. Nếu cộng 20 cho cả hai logit thì sao?',
  'Hòa tại x = 2. Ở 3 có hai điểm 5 và 4, xác suất lớp 1 là 1/(1 + exp(−1)) ≈ 0,731. Nhân cả tử và mẫu với cùng hệ số không đổi xác suất.'],
 ['Đánh giá rừng cây','Ba cây bỏ phiếu theo hàng cho bốn mẫu. Kết quả lần lượt là 1001, 1100 và 1010. Nhãn thật là 1011. Ghi dự báo đa số và giải thích khi nào thêm cây không giúp ích.',
  'Đọc từng cột cho 1000, đúng hai trong bốn mẫu. Nếu sai số giữa cây tương quan cao thì lấy đa số không đảm bảo cải thiện. Cần kiểm tra trên mẫu không dùng để huấn luyện.'],
 ['Tâm cụm và điểm nhiễu','Gán 0, 1, 2, 8, 9, 20 cho hai tâm đầu 1 và 9. Cập nhật tâm bằng trung bình và so với việc chọn trung vị.',
  'Hai cụm là (0,1,2) và (8,9,20). Trung bình lần lượt 1 và 37/3, trung vị là 1 và 9. Số 20 kéo trung bình cụm thứ hai về phải.'],
 ['Nén và khôi phục','Dữ liệu đã trừ trung bình có hai chiều với ma trận hiệp phương sai chéo bằng 0, hai phương sai 9 và 1. Giữ một chiều PCA rồi tái tạo điểm (2,3).',
  'Giữ trục thứ nhất giải thích 9/10 phương sai. Tái tạo (2,0) cho sai số bình phương 9 trên riêng điểm này. Tỉ lệ phương sai toàn tập không chặn lỗi từng điểm.'],
 ['Gợi ý giỏ hàng','Trong 10 giỏ có 6 giỏ mua A, 5 giỏ mua B, 4 giỏ mua cả hai. Tính support, confidence và lift của A ⇒ B. Đảo chiều luật.',
  'Support chung 0,4. Confidence A ⇒ B = 4/6, B ⇒ A = 4/5. Lift hai chiều đều là 4/3. Liên hệ quan sát được chưa chứng minh quan hệ nhân quả.'],
 ['Kiểm tra lời giải thích','Dự báo gốc 5, khi biết x là 7, khi biết z là 4 và biết cả hai là 10. Dùng hai thứ tự thêm biến để tính giá trị Shapley.',
  'Đóng góp của x là (2 + 6)/2 = 4. Của z là (−1 + 3)/2 = 1. Tổng 5 + 4 + 1 = 10. Thay tập tham chiếu có thể đổi từng đóng góp.'],
 ['Lọc trạng thái','Một cảm biến có xác suất phát tín hiệu 0,9 khi máy chạy và 0,2 khi nghỉ. Tiên nghiệm chạy là 0,6. Tính hậu nghiệm khi có tín hiệu rồi dự báo bước sau với P(chạy|chạy) = 0,8 và P(chạy|nghỉ) = 0,3.',
  'Hậu nghiệm bằng 0,54/(0,54 + 0,08) ≈ 0,871. Sau chuyển trạng thái là 0,8 × 0,871 + 0,3 × 0,129 ≈ 0,735. Phân biệt lúc quan sát với lúc dự báo.'],
 ['So sánh Q-learning và SARSA','Hai hành động ở trạng thái kế có Q bằng 6 và 2. Tác tử chọn hành động thứ hai. Cho r = 1, γ = 0,5, α = 1 và trạng thái sau chưa kết thúc. So hai đích cập nhật.',
  'Q-learning dùng max nên đích là 1 + 0,5 × 6 = 4. SARSA dùng hành động đã chọn nên đích là 2. Với α = 1 giá trị mới bằng đích.']
]

// These examples move the actual flag, not just the grid's input mode.
const guidedCases={
 22:['goal',14,'Đưa cờ từ E1 xuống E3. So số ô BFS đã xét và độ dài đường đi.','Đích E3'],
 23:['order',1,'Cho DFS đi lên trước. Đường đầu tiên có ngắn hơn khi ưu tiên đi phải không?'],
 24:['goal',14,'Dời đích từ E1 đến E3. So số ô A* lấy ra với BFS ở cùng đích E3.','Đích E3'],
 68:['x',1,'Chuyển x sang 1. Đếm lại phiếu của từng cây trước khi chọn lớp đa số.']
}
function trialFor(id){
 const l=lessons[id]
 const trial=l.trial||netTry[id]||guidedCases[id]
 if(trial)return trial
 const p=l.params.find(p=>!p.hidden)
 if(p.pattern){
  const sorted=sortIds.includes(id)
  return [p.name,sorted?'2, 2, 1, 3, 4':'4, 8, 2, 1, 5',
   id===279?'Đếm nghịch thế mới trước khi trộn.':id===277?'Theo dõi vị trí chốt và so hạng cần tìm.':sorted?'Theo dõi hai khóa 2. Chúng có đổi thứ tự với nhau không? Mở phần Độ phức tạp để kiểm tra tính ổn định.':'Đưa khóa cần tìm về đầu dãy. Đếm số lần so sánh giảm được.']
 }
 const to=p.options?(p.value+1)%p.options.length:p.value===p.max?p.min:p.max
 const reason={
  16:'Dời mục tiêu và đếm số ô đã xem trước khi dừng.',18:'Xác định khoảng tìm kiếm sau mỗi lần đổi biên.',
  19:'So sánh tập hoạt động được chọn, không chỉ số lượng.',20:'Ghi lại ô đầu tiên trong bảng cần cách ghép tiền khác.',
  21:'Theo dõi hành động được chọn khi trạng thái đầu thay đổi.',
  25:'Tính giá trị nhỏ nhất ở mỗi nhánh trước khi MAX chọn.',
  43:'Đếm giá trị bị loại khỏi miền sau mỗi quyết định.',205:'So sánh niềm tin trước và sau khi thêm bằng chứng.',
  42:'Theo dõi phần thưởng tức thời và phần chiết khấu riêng.',
  26:'Theo dõi mẫu nào được giữ riêng và có tham gia ước lượng hay không.',27:'Đọc dự đoán mới rồi tính bình phương phần dư.',
  28:'Theo dõi cả hướng dịch và độ lớn bước cập nhật.',29:'Đếm phiếu của từng lớp và kiểm tra nhãn thắng.',
  30:'So sánh lỗi học và lỗi xác thực. Hãy chọn theo dữ liệu chưa dùng để khớp.',85:'Theo dõi nếp xác thực và sai số trung bình.',
  86:'Tra các ô báo nhầm và bỏ sót. Chú ý sự khác biệt giữa ngưỡng và AUC.',
  31:'Tách phần tích từng đầu vào với trọng số trước khi cộng độ lệch.',32:'Thử dự đoán đầu ra có bằng 0 không.',
  33:'Ghi đầu ra lớp ẩn trước khi tính đầu ra cuối.',34:'Xem ảnh hưởng của sai số đầu ra tới đạo hàm ở lớp trước.',
  35:'Tìm vị trí cửa sổ thay đổi nhiều nhất.',44:'Quan sát hai trung bình trượt trước khi cập nhật trọng số.',
  164:'So xác suất gán cho lớp đúng với mức phạt entropy chéo.'
 }
 const from=p.options?.[p.value]??String(p.value).replace('.',',')
 return [p.name,to,l.experiment||reason[id]||'Giữ các đầu vào khác như cũ. Đổi “'+p.label+'” từ '+from+' rồi tìm bước đầu tiên khác ví dụ mẫu.']
}
