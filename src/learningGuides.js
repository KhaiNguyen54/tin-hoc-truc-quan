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

const algoTerms={
 'thuật toán':'Dãy bước xác định cách biến một đầu vào hợp lệ thành kết quả và dừng.',
 'độ phức tạp':'Cách số phép toán hoặc dung lượng bộ nhớ tăng theo kích thước đầu vào.',
 'Big O':'Cận trên tiệm cận của một hàm chi phí, bỏ hệ số hằng khi đầu vào đủ lớn.',
 'bất biến':'Mệnh đề đúng ở lần đầu và vẫn đúng sau mỗi bước, dùng để chứng minh kết quả khi dừng.',
 'khấu hao':'Phân bổ chi phí của một chuỗi thao tác để chặn chi phí trung bình mỗi lần, không cần giả sử phân phối xác suất.',
 'mảng':'Dãy các ô truy cập trực tiếp bằng chỉ số.',
 'dãy':'Danh sách có thứ tự. Hai dãy có cùng phần tử nhưng khác thứ tự có thể tạo quá trình chạy khác nhau.',
 'khóa':'Giá trị dùng để so sánh hoặc tìm một bản ghi.',
 'chỉ số':'Số định vị một phần tử. Hãy xem bài đang đánh số từ 0 hay từ 1.',
 'phần tử':'Một giá trị hoặc bản ghi trong cấu trúc dữ liệu.',
 'tổng tiền tố':'Tổng các phần tử từ đầu tới một mốc. Hiệu hai tổng tiền tố cho tổng đoạn ở giữa.',
 'nghịch thế':'Cặp chỉ số i < j mà a[i] > a[j] khi muốn sắp tăng.',
 'ổn định':'Với sắp xếp, các bản ghi cùng khóa vẫn giữ thứ tự tương đối ban đầu.',
 'chốt':'Khóa dùng để phân hoạch các phần tử khi sắp xếp nhanh hoặc chọn phần tử thứ k.',
 'đệ quy':'Cách giải qua những lời gọi nhỏ hơn của cùng bài toán, kết thúc tại điều kiện cơ sở.',
 'chia để trị':'Tách thành những bài toán con, giải từng phần rồi kết hợp kết quả.',
 'tham lam':'Chốt lựa chọn tốt ở thời điểm hiện tại. Cần chứng minh lựa chọn đó còn dẫn tới nghiệm tối ưu.',
 'quy hoạch động':'Xác định trạng thái và công thức chuyển, lưu lại các bài toán con dùng nhiều lần.',
 'truy hồi':'Công thức biểu diễn giá trị hiện tại qua các giá trị ở bài toán nhỏ hơn.',
 'quay lui':'Thử một lựa chọn rồi hoàn tác trước khi xét lựa chọn khác.',
 'cận trên':'Giá trị mà đại lượng đang xét không thể vượt quá.',
 'ngăn xếp':'Cấu trúc lấy phần tử vào sau cùng ra trước, thường dùng cho DFS và lời gọi hàm.',
 'hàng đợi':'Cấu trúc lấy phần tử vào trước ra trước, thường dùng trong BFS.',
 'đồ thị':'Tập đỉnh biểu diễn đối tượng và tập cạnh biểu diễn quan hệ giữa chúng.',
 'đỉnh':'Một nút trong đồ thị. Hai đầu một cạnh là hai đỉnh kề nhau.',
 'cạnh':'Liên kết giữa hai đỉnh, có thể có hướng và trọng số.',
 'trọng số':'Giá trị gán cho một cạnh, ví dụ độ dài, chi phí hoặc thời gian.',
 'BFS':'Duyệt theo từng lớp khoảng cách tính bằng số cạnh, thường dùng hàng đợi.',
 'DFS':'Đi sâu nhất có thể trước khi lùi lại, dùng đệ quy hoặc ngăn xếp.',
 'chu trình':'Đường đi khép kín trở lại đỉnh xuất phát.',
 'cây khung':'Tập cạnh nối mọi đỉnh của đồ thị vô hướng liên thông và không có chu trình.',
 'luồng':'Lượng đi trên mỗi cạnh không vượt sức chứa và được bảo toàn ở các đỉnh trung gian.',
 'mạng dư':'Mạng mô tả lượng có thể tăng hoặc hoàn tác trên các cạnh của một luồng hiện có.',
 'tiền tố':'Đoạn đầu của chuỗi, có thể rỗng hoặc là cả chuỗi.',
 'hậu tố':'Đoạn cuối của chuỗi, có thể rỗng hoặc là cả chuỗi.',
 'AVL':'Cây tìm kiếm nhị phân giữ chênh lệch chiều cao hai cây con ở từng nút không quá 1.',
 'Fenwick':'Cây lưu các tổng đoạn có độ dài là lũy thừa của 2 để cập nhật và truy vấn nhanh.'
}
const aiTerms={
 'tác tử':'Thực thể nhận quan sát từ môi trường rồi chọn hành động để đạt mục tiêu.',
 'hành động':'Lựa chọn làm thay đổi trạng thái hoặc phân phối của trạng thái tiếp theo.',
 'trạng thái':'Những thông tin cần giữ để dự đoán hệ quả của một hành động trong mô hình.',
 'không gian trạng thái':'Toàn bộ cấu hình có thể xảy ra cùng các phép chuyển giữa chúng.',
 'chi phí':'Mức tài nguyên phải trả để thực hiện một hành động hoặc đi theo một đường.',
 'đích':'Trạng thái đáp ứng điều kiện kết thúc tìm kiếm.',
 'hàng đợi':'Cấu trúc lấy phần tử đến trước ra trước. Hàng đợi ưu tiên lấy theo khóa thay vì thời điểm đến.',
 'BFS':'Tìm kiếm theo chiều rộng, ưu tiên số cạnh ít. Bảo đảm tối ưu khi mọi bước cùng chi phí dương.',
 'A*':'Thuật toán tìm kiếm chọn nút có g + h thấp nhất. g là chi phí đã đi, h ước tính phần còn lại.',
 'heuristic':'Thông tin ước lượng để hướng dẫn tìm kiếm hoặc lập kế hoạch.',
 'quần thể':'Tập nghiệm ứng viên được đánh giá và thay đổi qua các thế hệ.',
 'cực trị địa phương':'Điểm tốt nhất trong vùng lân cận đang xét, có thể kém một điểm ở xa.',
 'Minimax':'Chọn nước có kết quả bảo đảm tốt nhất khi đối thủ tối ưu trong trò chơi đối kháng.',
 'xác suất':'Số từ 0 đến 1 biểu diễn mức có thể xảy ra, các kết quả loại trừ và đầy đủ có tổng xác suất 1.',
 'kỳ vọng':'Trung bình các kết quả có trọng số là xác suất tương ứng.',
 'CSP':'Bài toán tìm giá trị cho từng biến trong miền để mọi ràng buộc đồng thời thỏa mãn.',
 'miền':'Các giá trị còn có thể chọn cho một biến.',
 'ràng buộc':'Điều kiện bắt buộc giữa các lựa chọn hợp lệ.',
 'mệnh đề':'Phát biểu có giá trị đúng hoặc sai trong một diễn giải.',
 'hợp giải':'Phép suy luận từ hai tuyển chứa cặp literal đối nhau, tạo tuyển trên phần còn lại.',
 'tiền điều kiện':'Điều phải đúng trước khi thực hiện được một hành động.',
 'mạng Bayes':'Đồ thị có hướng không chu trình mô tả phân phối chung bằng các xác suất có điều kiện cục bộ.',
 'tiên nghiệm':'Phân phối niềm tin trước khi xét bằng chứng hiện tại.',
 'hậu nghiệm':'Phân phối niềm tin sau khi đã điều kiện hóa theo bằng chứng.',
 'bằng chứng':'Quan sát đã biết dùng để cập nhật suy luận. Trong truy hồi, đó là đoạn nguồn hỗ trợ phát biểu.',
 'can thiệp':'Chủ động đặt giá trị một biến trong mô hình nhân quả, cắt ảnh hưởng của những nguyên nhân trực tiếp vào biến đó.',
 'lấy mẫu':'Sinh kết quả theo một phân phối để ước tính xác suất hoặc kỳ vọng.',
 'hạt':'Một ứng viên trạng thái có trọng số trong bộ lọc hạt.',
 'phần thưởng':'Giá trị tức thời khi tác tử thực hiện hành động và chuyển trạng thái.',
 'chính sách':'Quy tắc chọn hành động ở từng trạng thái hoặc dưới một niềm tin.',
 'chiết khấu':'Giảm trọng số phần thưởng ở các bước xa hơn trong tương lai.',
 'MDP':'Mô hình ra quyết định Markov, gồm trạng thái, hành động, xác suất chuyển và phần thưởng.',
 'POMDP':'Mô hình ra quyết định khi tác tử chỉ quan sát gián tiếp trạng thái và cần theo dõi niềm tin.',
 'RAG':'Sinh câu trả lời với ngữ cảnh lấy từ tài liệu truy hồi. Cần kiểm tra cả tài liệu lẫn phát biểu sinh ra.',
 'truy hồi':'Tìm và xếp hạng tài liệu phù hợp với truy vấn.',
 'BM25':'Cách xếp hạng dựa trên độ hiếm của từ, số lần xuất hiện có bão hòa và độ dài tài liệu.'
}

const mlTerms={
 'dữ liệu':'Các quan sát dùng để học hoặc đánh giá. Mỗi hàng thường là một mẫu và mỗi cột là một biến.',
 'mẫu':'Một quan sát, ví dụ một căn nhà với diện tích, số phòng và giá.',
 'đặc trưng':'Biến đầu vào mà mô hình được phép biết tại thời điểm dự đoán.',
 'nhãn':'Giá trị đích có sẵn ở mẫu có giám sát. Không dùng nhãn làm đầu vào khi dự báo mẫu mới.',
 'tập học':'Các mẫu dùng để ước lượng tham số, kể cả thống kê điền khuyết và chuẩn hóa.',
 'tập huấn luyện':'Phần dữ liệu dùng để khớp tham số mô hình.',
 'tập xác thực':'Phần dữ liệu để chọn mô hình, ngưỡng hoặc siêu tham số.',
 'tập kiểm thử':'Dữ liệu độc lập để đánh giá cuối sau khi đã khóa mọi quyết định chọn mô hình.',
 'rò rỉ':'Đưa thông tin vốn chưa thể biết lúc dự báo vào bước học, chọn mô hình hoặc chuẩn hóa.',
 'kiểm định chéo':'Lặp việc học và đánh giá trên nhiều phép chia tập, mỗi lần khớp lại mô hình từ đầu.',
 'hồi quy':'Bài toán dự báo một giá trị số như giá nhà hay lượng mưa.',
 'phân loại':'Dự báo một nhãn rời rạc hoặc xác suất cho từng lớp.',
 'phần dư':'Chênh lệch y − ŷ giữa giá trị quan sát và dự báo.',
 'hàm mất mát':'Quy tắc phạt sai số của dự đoán. Giá trị thấp hơn được ưu tiên khi tối ưu.',
 'gradient':'Véc-tơ đạo hàm riêng. Với bước đủ nhỏ, đi ngược gradient thường làm giảm hàm mục tiêu trơn.',
 'tốc độ học':'Hệ số quyết định độ lớn dịch chuyển tham số theo mỗi bước tối ưu.',
 'siêu tham số':'Lựa chọn bên ngoài quá trình khớp tham số, ví dụ số láng giềng hoặc độ sâu cây.',
 'láng giềng':'Mẫu gần điểm truy vấn theo thước đo đã chọn, chẳng hạn khoảng cách Euclid.',
 'quá khớp':'Khi mô hình học cả nhiễu hay chi tiết riêng của tập học và dự báo kém trên mẫu mới.',
 'chuẩn hóa':'Biến đổi thang đo. Với z-score, trừ trung bình rồi chia độ lệch chuẩn ước lượng trên tập học.',
 'phương sai':'Mức phân tán bình phương quanh trung bình. Trong phân rã sai số, xét thay đổi dự báo qua nhiều tập học.',
 'ngưỡng':'Mốc để chuyển điểm liên tục thành quyết định như dương hoặc âm tính.',
 'precision':'Trong những mẫu được báo dương, tỉ lệ thực sự dương. Mẫu số là TP + FP.',
 'recall':'Trong những mẫu thực sự dương, tỉ lệ phát hiện đúng. Mẫu số là TP + FN.',
 'AUC':'Diện tích dưới một đường cong đánh giá. Với ROC, đo chất lượng xếp hạng hai lớp qua các ngưỡng.',
 'entropy':'Độ bất định trung bình của phân phối. Entropy của một nhãn chắc chắn bằng 0.',
 'hiệu chuẩn':'Xác suất ước lượng phù hợp với tần suất quan sát. Nhóm dự báo 0,8 nên có khoảng 80% ca dương.',
 'bootstrap':'Lấy mẫu có hoàn lại từ dữ liệu hiện có để ước lượng phân phối của một thống kê.',
 'phân cụm':'Tìm nhóm trong dữ liệu không cần nhãn lớp cho trước.',
 'tâm cụm':'Điểm đại diện một cụm, trong K-means là trung bình các mẫu được gán vào cụm.',
 'PCA':'Phép chiếu tuyến tính lên các trục trực giao có phương sai lớn nhất sau khi trừ trung bình.',
 'ngoại lệ':'Mẫu khác thường so với dữ liệu tham chiếu. Một mẫu hiếm chưa chắc là lỗi.',
 'HMM':'Mô hình Markov ẩn, trạng thái chuyển theo xác suất và phát ra các quan sát.',
 'phần thưởng':'Tín hiệu phản hồi tức thời của môi trường sau một hành động.',
 'chính sách':'Quy tắc chọn hành động, có thể trả một phân phối xác suất.',
 'học tăng cường':'Học cách chọn hành động để tối đa hóa tổng phần thưởng kỳ vọng theo thời gian.'
}
const dlTerms={
 'tensor':'Mảng nhiều chiều. Hình dạng cho biết số phần tử theo từng trục, ví dụ lô × thời gian × đặc trưng.',
 'ma trận':'Bảng số hai chiều có hàng và cột. Khi nhân hai ma trận, hai kích thước bên trong cần bằng nhau.',
 'nơ-ron':'Đơn vị tính tổng có trọng số, cộng độ lệch rồi thường áp dụng hàm kích hoạt.',
 'trọng số':'Tham số nhân với tín hiệu đầu vào, được điều chỉnh khi huấn luyện.',
 'độ lệch':'Bias trong một lớp là số hạng cộng, cho phép đầu ra khác 0 ngay cả khi đầu vào bằng 0.',
 'hàm kích hoạt':'Hàm biến đổi đầu ra của nơ-ron, thường phi tuyến để biểu diễn quan hệ phức tạp.',
 'ReLU':'Hàm lấy max(0,x). Giữ phần dương và cho phần âm bằng 0.',
 'logit':'Điểm số trước sigmoid hoặc softmax. Logit có thể âm hay lớn hơn 1.',
 'softmax':'Đưa một véc-tơ điểm về xác suất bằng cách chia từng hàm mũ cho tổng các hàm mũ.',
 'mất mát':'Đại lượng vô hướng chấm sai lệch giữa dự báo và mục tiêu, dùng để huấn luyện.',
 'entropy chéo':'Với nhãn đúng duy nhất, mất mát bằng âm logarit xác suất mạng gán cho nhãn đó.',
 'gradient':'Véc-tơ các đạo hàm riêng của mất mát theo tham số hoặc đầu vào.',
 'lan truyền ngược':'Áp dụng quy tắc dây chuyền từ đầu ra về trước để tính gradient, chưa phải bước cập nhật trọng số.',
 'lô':'Một nhóm mẫu được xử lý cùng lúc. Thường lấy trung bình mất mát trên lô.',
 'chuẩn hóa':'Điều chỉnh thang đo của các kích hoạt theo những trục được chọn, ví dụ chiều đặc trưng trong LayerNorm.',
 'Adam':'Bộ tối ưu giữ trung bình trượt của gradient và bình phương gradient, kèm hiệu chỉnh sai lệch ban đầu.',
 'bộ lọc':'Tập trọng số trượt qua ảnh hoặc chuỗi để trích một đặc trưng cục bộ.',
 'tích chập':'Phép kết hợp dữ liệu lân cận bằng một bộ trọng số dùng chung. Trong CNN thường dùng tương quan chéo.',
 'bước trượt':'Khoảng dời của cửa sổ giữa hai vị trí đầu ra kề nhau.',
 'kênh':'Một lớp tín hiệu cùng vị trí không gian như đỏ, lục và lam của ảnh màu.',
 'trạng thái ẩn':'Véc-tơ tóm tắt thông tin đã xử lý để truyền sang bước kế tiếp.',
 'token':'Đơn vị rời rạc do bộ tách tạo ra, có thể là một phần từ, một từ hoặc ký hiệu.',
 'embedding':'Véc-tơ số biểu diễn một đơn vị rời rạc. Mô hình thường học bảng ánh xạ này.',
 'attention':'Tạo biểu diễn bằng tổng có trọng số của các giá trị, dựa trên độ phù hợp giữa truy vấn và khóa.',
 'truy vấn':'Véc-tơ Q mô tả thông tin vị trí hiện tại cần tìm trong các khóa K.',
 'mặt nạ':'Quy tắc chặn một số kết nối, ví dụ ngăn token hiện tại nhìn thấy tương lai.',
 'Transformer':'Họ mạng kết hợp attention, mạng truyền thẳng từng vị trí, chuẩn hóa và kết nối dư.',
 'KV cache':'Bộ nhớ lưu khóa và giá trị từ các token trước để không tính lại chúng ở mỗi lượt sinh.',
 'lượng tử hóa':'Biểu diễn số bằng tập giá trị ít mức hơn để tiết kiệm bộ nhớ. Có thể phát sinh sai số làm tròn.',
 'tinh chỉnh':'Tiếp tục huấn luyện một phần hoặc toàn bộ mô hình đã học trước trên nhiệm vụ mới.',
 'LoRA':'Tinh chỉnh bằng hai ma trận hạng thấp biểu diễn phần thay đổi của trọng số gốc được giữ cố định.',
 'khuếch tán':'Họ mô hình thêm nhiễu dần và học cách khử nhiễu để tạo dữ liệu.',
 'chính sách':'Trong học tăng cường, phân phối hoặc quyết định hành động theo trạng thái.',
 'DPO':'Tối ưu cặp ưu tiên, tăng chênh lệch điểm giữa đáp án được chọn và bị loại so với mô hình tham chiếu.'
}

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
