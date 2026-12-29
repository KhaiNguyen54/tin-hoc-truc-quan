Object.assign(aiTerms,{
 'điểm ảnh':'Một mẫu trên lưới ảnh, có thể gồm độ sáng hoặc nhiều kênh màu.',
 'mức xám':'Số biểu diễn độ sáng trên thang đã chọn, chẳng hạn 0 đến 255 cho 8 bit.',
 'histogram':'Biểu đồ đếm số mẫu trong từng khoảng giá trị.',
 'ngưỡng':'Mốc để phân loại giá trị đo được theo một quy tắc so sánh.',
 'mặt nạ':'Lưới đánh dấu điểm ảnh thuộc vùng cần quan tâm.',
 'tiền cảnh':'Các điểm được coi là đối tượng trong phép xử lý hiện tại.',
 'phần tử cấu trúc':'Mẫu hình xác định những ô lân cận tham gia phép toán hình thái.',
 'thị sai':'Độ lệch vị trí chiếu của cùng một điểm trên hai ảnh đã căn chỉnh.',
 'tiêu cự':'Tham số xác định tỷ lệ giữa hướng nhìn và tọa độ trên ảnh trong mô hình lỗ kim.',
 'DCT':'Biến đổi côsin rời rạc, biểu diễn một khối bằng các hệ số dao động côsin.',
 'gradient':'Véc-tơ các đạo hàm riêng. Trên ảnh có thể ước lượng bằng chênh lệch giữa các pixel.'
})


const languageTerms={
 'token':'Đơn vị mà bộ tách trả về, có thể là từ, mảnh từ, ký tự hoặc dấu câu.',
 'từ vựng':'Tập các đơn vị được hệ thống biểu diễn trực tiếp.',
 'ngữ cảnh':'Những đơn vị xung quanh hoặc phần đã đọc được dùng để diễn giải một đơn vị.',
 'n-gram':'Dãy n đơn vị liên tiếp trong văn bản.',
 'từ điển':'Danh sách mục từ mà bộ tách tra khi nhận diện các đơn vị nhiều tiếng.',
 'nhãn':'Thông tin gán cho một phần dữ liệu, chẳng hạn từ loại của một từ.',
 'thực thể':'Đối tượng được nhắc đến trong câu, chẳng hạn người, tổ chức, địa danh.',
 'TF':'Số lần một đơn vị xuất hiện trong một tài liệu theo quy ước đếm ở đây.',
 'IDF':'Trọng số phản ánh độ hiếm của một đơn vị trên tập tài liệu.',
 'LCS':'Dãy con chung dài nhất giữ trật tự trong cả hai dãy, có thể bỏ qua phần tử.',
 'WER':'Tổng số thao tác chèn, xóa và thay tối thiểu chia độ dài bản chuẩn.',
 'BLEU':'Thước đo dựa vào n-gram khớp với bản chuẩn, có chặn số lần lặp và phạt đầu ra quá ngắn.'
}
for(const terms of [aiTerms,dlTerms])for(const [name,entry] of Object.entries(languageTerms))terms[name]??=entry

Object.assign(netTerms,{
 'bản sao':'Một bản dữ liệu được lưu tại thành viên khác của cùng nhóm.',
 'quorum':'Số thành viên tối thiểu cần tham gia để thực hiện một thao tác theo giao thức đang dùng.',
 'phân vùng mạng':'Mất khả năng liên lạc giữa một số nhóm máy dù các máy trong mỗi nhóm vẫn hoạt động.',
 'đồng thuận':'Quá trình các thành viên phân tán đi tới cùng một quyết định phù hợp với quy tắc của giao thức.',
 'Raft':'Giao thức đồng thuận dựa vào trưởng nhóm, nhiệm kỳ và nhân bản nhật ký.',
 'nhiệm kỳ':'Số thứ tự logic của một lượt bầu trong Raft, có thể có hoặc không có trưởng được bầu.',
 'nhật ký':'Dãy mục có thứ tự, dùng để ghi và phát lại thay đổi trạng thái.',
 '2PC':'Giao thức giao dịch hai pha, gồm chuẩn bị và thông báo quyết định cuối.',
 'chia mảnh':'Chia một tập dữ liệu thành các phần dựa trên khóa để phân bố lên nhiều nơi.'
})
Object.assign(osTerms,{
 'container':'Môi trường chạy tiến trình được cách ly, thường dùng chung nhân hệ điều hành của máy chủ.',
 'Docker':'Bộ công cụ đóng gói ảnh và chạy ứng dụng dạng container.',
 'volume':'Vùng lưu trữ tách khỏi lớp ghi riêng và vòng đời của container.',
 'Pod':'Đơn vị lập lịch nhỏ nhất của Kubernetes, gồm một hay nhiều container cùng chia sẻ môi trường mạng.',
 'Kubernetes':'Hệ thống điều phối các ứng dụng dạng container trên cụm máy.',
 'HPA':'Bộ điều khiển số bản sao dựa vào các chỉ số đo được và mục tiêu khai báo.',
 'CI':'Tích hợp thay đổi thường xuyên và dùng kiểm tra tự động để phát hiện lỗi sớm.'
})
Object.assign(mlTerms,{
 'MLOps':'Các thực hành để phát triển, triển khai, theo dõi và duy trì mô hình máy học.',
 'hạt giống':'Giá trị khởi tạo cho bộ sinh giả ngẫu nhiên nhằm hỗ trợ lặp lại thí nghiệm.',
 'trôi phân phối':'Sự thay đổi theo thời gian của phân phối dữ liệu so với một mốc.',
 'canary':'Cách thử phiên bản mới trên một phần lưu lượng trước khi cân nhắc mở rộng.'
})

const mathTerms={
 'mệnh đề':'Phát biểu có thể gán giá trị đúng hoặc sai trong ngữ cảnh đang xét.',
 'lượng từ':'Ký hiệu diễn tả phạm vi đúng của điều kiện, chẳng hạn mọi phần tử hoặc ít nhất một phần tử.',
 'tập hợp':'Nhóm các phần tử phân biệt, không xét thứ tự.',
 'tổ hợp':'Cách chọn một nhóm không xét thứ tự và không lặp phần tử.',
 'quy nạp':'Chứng minh trường hợp đầu, rồi suy từ mỗi trường hợp sang trường hợp kế tiếp.',
 'véc-tơ':'Đối tượng có thể cộng với nhau và nhân với một số. Trong hình học, một mũi tên biểu diễn độ dời.',
 'ma trận':'Bảng số theo hàng và cột. Phép nhân với véc-tơ có thể mô tả biến đổi tuyến tính.',
 'cơ sở':'Hệ véc-tơ độc lập tuyến tính sinh ra mọi véc-tơ trong không gian đang xét.',
 'định thức':'Một số gắn với ma trận vuông. Độ lớn cho hệ số co giãn diện tích hoặc thể tích.',
 'tích vô hướng':'Tổng các tích thành phần tương ứng trong cơ sở trực chuẩn.',
 'giới hạn':'Giá trị mà hàm hoặc dãy tiến sát tùy ý khi tiến gần mốc quy định.',
 'đạo hàm':'Tốc độ thay đổi tức thời của đầu ra theo đầu vào.',
 'gradient':'Véc-tơ các đạo hàm riêng, chỉ hướng tăng nhanh nhất theo chuẩn Euclid khi khác không.',
 'Hessian':'Ma trận các đạo hàm riêng bậc hai, mô tả độ cong cục bộ.',
 'xác suất':'Số từ 0 đến 1 lượng hóa khả năng của một biến cố.',
 'kỳ vọng':'Trung bình theo phân phối xác suất của biến ngẫu nhiên.',
 'phương sai':'Kỳ vọng bình phương độ lệch khỏi kỳ vọng, khi hữu hạn.',
 'độ lệch chuẩn':'Căn bậc hai của phương sai.',
 'mật độ':'Hàm có tích phân trên mỗi khoảng bằng xác suất biến liên tục rơi vào khoảng đó.',
 'entropy':'Mức bất định trung bình của một nguồn tin, tính theo bit nếu dùng lô ga cơ số hai.'
}

const dbTerms={
 'quan hệ':'Tập các bộ tuân theo cùng một lược đồ, thường biểu diễn dạng bảng.',
 'thuộc tính':'Thành phần có tên của một lược đồ, tương ứng một cột.',
 'lược đồ':'Mô tả tên, cấu trúc, kiểu và các ràng buộc của dữ liệu.',
 'khóa chính':'Khóa được chọn để định danh từng hàng, có thể gồm nhiều cột.',
 'khóa ngoại':'Ràng buộc yêu cầu giá trị tham chiếu có đối tượng tương ứng ở bảng được trỏ tới, theo quy tắc đối với NULL.',
 'phép chọn':'Lọc những hàng thỏa điều kiện.',
 'phép chiếu':'Chỉ giữ các thuộc tính đã chọn. Trong đại số quan hệ cổ điển, kết quả là tập hợp.',
 'phép nối':'Ghép các hàng từ hai quan hệ theo điều kiện.',
 'SQL':'Ngôn ngữ khai báo để định nghĩa, truy vấn và thay đổi dữ liệu quan hệ.',
 'NULL':'Dấu hiệu giá trị thiếu hoặc không áp dụng, khác với số 0 và chuỗi rỗng.',
 'phụ thuộc hàm':'Điều kiện các hàng trùng giá trị vế trái phải trùng cả giá trị vế phải.',
 'siêu khóa':'Tập thuộc tính xác định duy nhất một bộ trong mọi trạng thái hợp lệ.',
 'khóa ứng viên':'Siêu khóa tối thiểu, bỏ một thuộc tính bất kỳ sẽ không còn là siêu khóa.',
 'chỉ mục':'Cấu trúc dữ liệu phụ hỗ trợ tìm theo giá trị khóa, cần thêm dung lượng và công cập nhật.',
 'trang dữ liệu':'Đơn vị lưu trữ gồm một khối byte do hệ quản trị đọc hoặc ghi.',
 'giao dịch':'Một nhóm thao tác được xử lý như một đơn vị cam kết hoặc hủy.',
 'cam kết':'Kết thúc giao dịch thành công để các thay đổi có hiệu lực theo quy tắc cô lập.',
 'ảnh chụp':'Mốc và tập thông tin quyết định phiên bản nào được nhìn thấy khi đọc.',
 'MVCC':'Cơ chế điều khiển đồng thời bằng cách duy trì nhiều phiên bản của dữ liệu.',
 'bế tắc':'Một nhóm giao dịch phải chờ lẫn nhau nên không thể tự hoàn thành.'
}

const securityTerms={
 'bí mật':'Mục tiêu chỉ cho đối tượng được phép tiếp cận thông tin.',
 'toàn vẹn':'Mục tiêu bảo vệ tính đúng đắn và phát hiện thay đổi ngoài ý muốn.',
 'sẵn sàng':'Khả năng truy cập dịch vụ hoặc thông tin đúng lúc cần theo cam kết.',
 'rủi ro':'Kết hợp khả năng xảy ra sự kiện và mức ảnh hưởng của nó tới mục tiêu.',
 'dấu băm':'Giá trị có độ dài cố định do hàm băm tạo từ dữ liệu, có thể đối chiếu với mốc tin cậy.',
 'mã hóa':'Biến đổi dữ liệu bằng cơ chế mật mã để giới hạn khả năng đọc cho bên có khóa phù hợp.',
 'bản mã':'Dữ liệu đã qua mã hóa, khác với bản rõ ban đầu.',
 'IV':'Giá trị khởi tạo. Khi dùng AES-GCM không lặp IV dưới cùng một khóa.',
 'thẻ xác thực':'Phần dữ liệu cho phép cơ chế mã hóa có xác thực kiểm tra tính toàn vẹn theo khóa.',
 'khóa công khai':'Phần có thể công bố của một cặp khóa bất đối xứng, chẳng hạn để xác minh chữ ký.',
 'khóa riêng':'Phần cần bảo vệ của cặp khóa bất đối xứng, chẳng hạn để ký thông điệp.',
 'chữ ký số':'Dữ liệu do cơ chế ký tạo ra, kiểm tra được với thông điệp và khóa công khai tương ứng.',
 'chứng thư':'Văn bản điện tử có chữ ký gắn khóa công khai với thông tin nhận dạng và điều kiện sử dụng.',
 'TLS':'Giao thức bảo vệ dữ liệu khi truyền và hỗ trợ xác thực đầu cuối.',
 'xác thực':'Quá trình xác nhận một khai báo, ví dụ danh tính bên yêu cầu.',
 'phân quyền':'Xác định thao tác nào được phép trên từng tài nguyên.',
 'vai trò':'Tập trách nhiệm gắn với những quyền phục vụ công việc.',
 'RPO':'Mục tiêu về khoảng thời gian dữ liệu có thể mất tính lùi từ sự cố.',
 'RTO':'Mục tiêu thời gian để phục hồi dịch vụ sau gián đoạn.'
}
