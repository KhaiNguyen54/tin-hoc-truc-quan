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

function trialFor(id){
 const l=lessons[id]
 const trial=l.trial||l.scenario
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
