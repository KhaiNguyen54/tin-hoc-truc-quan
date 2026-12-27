// Chapter indexes 0…6 stay in place because prefs.recent is keyed by index.
// Group boundaries and lesson IDs are independent of the printed page numbers.
const lessonIds=(first,last)=>Array.from({length:last-first+1},(_,i)=>first+i)
const mathGroups=[
 ['Mệnh đề, tập hợp và ánh xạ',lessonIds(577,582)],
 ['Đếm và chứng minh',lessonIds(583,588)],
 ['Véc-tơ và phép chiếu',lessonIds(589,592)],
 ['Ma trận, cơ sở và hệ phương trình',lessonIds(593,600)],
 ['Từ giới hạn đến gradient',lessonIds(601,605)],
 ['Độ cong, tối ưu và xấp xỉ',lessonIds(606,610)],
 ['Biến ngẫu nhiên và phân phối',lessonIds(611,616)],
 ['Lấy mẫu và suy luận thống kê',lessonIds(617,621)],
 ['Lượng tin và bất định',lessonIds(622,624)]
]
const mathProjects=[
 ['Lập bảng kiểm nội quy','Viết hai quy tắc mượn sách dạng kéo theo. Dùng bảng chân trị để tìm mọi trường hợp vi phạm.','Nêu trường hợp tiền đề sai. Phân biệt quy tắc gốc và đảo của nó.'],
 ['Lịch phân công','Chọn 3 bạn trong 6 bạn, sau đó phân 3 vai riêng. Kiểm tra bằng hai cách đếm.','C(6,3) × 3! = 120. Chọn có thứ tự cũng được 6 × 5 × 4 = 120.'],
 ['Robot trên lưới','Vẽ đường đi (2; 1) rồi (−1; 2). Chiếu độ dời tổng lên hướng đầu.','Đích (1; 3). Hệ số chiếu 5/5 = 1, phần dư vuông góc với hướng đầu.'],
 ['Khôi phục tọa độ','So sánh hai phép biến đổi xoay và ép mất một trục. Thử đưa điểm đích về tọa độ ban đầu.','Xoay ngược khôi phục được điểm. Với phép ép, tìm hai điểm khác nhau có cùng ảnh.'],
 ['Đo dốc trên bản đồ','Với f = x² + y² tại (2; 1), so sánh dự đoán theo gradient với mức tăng thật khi tăng x thêm 0,1.','Gradient dự báo tăng 0,4. Thực tế tăng 0,41 do hạng bậc hai.'],
 ['Chọn học suất','So sánh ba học suất 0,1, 0,25 và 0,5 trên cùng mặt mất mát.','Ghi riêng từng tọa độ. Ở 0,5, y đổi dấu và độ lớn không giảm.'],
 ['Lập ngân sách độ trễ','Yêu cầu tốn 2 ms với xác suất 0,9 và 12 ms nếu trượt. Tính kỳ vọng và xác suất có ít nhất một lần trượt trong 4 lượt độc lập.','Kỳ vọng 3 ms. Lấy phần bù của bốn lần trúng được 1 − 0,9⁴ = 0,3439.'],
 ['Phân biệt hai kiểu sai','Chọn ngưỡng báo cho 10 lần tung sao cho sai loại I không vượt quá 5%.','Thử 8 và 9 ngửa, so xác suất dưới giả thuyết gốc. Ghi cả nguy cơ bỏ sót khi p = 0,8.'],
 ['Kênh có nhiễu','Vẽ thông tin tương hỗ ở xác suất đảo 0%, 25%, 50%, 75%, 100%.','Hai đầu cùng cho một bit. Ở giữa, hai xác suất bổ sung cho cùng entropy.']
]
const mathGuide={hash:'#toan-hoc-nhap-mon',intro:'Đi từ điều kiện đúng sai tới véc-tơ, độ dốc và số đo bất định.',path:[
 [577,'Trường hợp nào bác bỏ một lời hứa?'],[579,'Khi nào hai tập có phần chung?'],[584,'Đổi thứ tự người trong nhóm có làm nhóm mới không?'],
 [589,'Cộng hai độ dời như thế nào?'],[593,'Hai cột của ma trận cho biết điều gì?'],[602,'Điều gì xảy ra khi hai điểm tiến sát nhau?'],[612,'Thời gian mong đợi của một yêu cầu là bao nhiêu?']
],terms:{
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
}}
courseRoutes.push({slug:'toan-hoc',focus:'Từ logic và đếm tới tối ưu và suy luận',needs:[],stages:[
 [2,'Lập luận trên tập hữu hạn','Biểu diễn điều kiện, đếm không lặp và kiểm chứng bằng quy nạp.','Chọn hai bạn từ năm bạn rồi phân hai vai riêng. Có bao nhiêu cách?','Có 10 cặp, mỗi cặp có hai cách phân vai, nên có 20 cách.'],
 [4,'Biểu diễn trong không gian','Tính độ dài, xét hướng và kiểm tra một phép biến đổi có làm mất thông tin.','Hai cột (1; 2) và (2; 4) có tạo cơ sở trên mặt phẳng không?','Không. Cột sau gấp đôi cột trước, nên chỉ sinh một đường thẳng.'],
 [6,'Đo biến thiên và tìm cực trị','Đọc độ dốc, chọn bước cập nhật và đo sai số xấp xỉ.','Từ x = 2 với f = x², học suất 0,1, sau một bước giảm gradient tới đâu?','Đạo hàm bằng 4, nên x mới bằng 2 − 0,1 × 4 = 1,6.'],
 [9,'Định lượng bất định','Phân biệt mật độ và xác suất, so sánh ước lượng và lý giải lượng thông tin.','Tăng cỡ mẫu độc lập cùng phân phối từ 25 lên 100 làm sai số chuẩn của trung bình đổi ra sao?','Độ lệch chuẩn tổng thể giữ nguyên. Căn cỡ mẫu tăng từ 5 lên 10, sai số chuẩn giảm một nửa.']
]})
syllabi.push(['MIT 6.042J · Mathematics for Computer Science',
 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
 'Đối chiếu phần logic, quan hệ, đếm và xác suất rời rạc. Các nhóm đại số tuyến tính và giải tích có tài liệu riêng trong từng bài.',[577,582,584,588,611]])
const extraChapters=[{name:'Toán học',symbol:'math',color:'#477d76',groups:mathGroups,projects:mathProjects,guide:mathGuide,
 curriculum:['Toán học cho khoa học máy tính và AI','Bắt đầu với bốn phép tính, số âm, tọa độ và phân số.','MIT Mathematics for Computer Science, Strang – Introduction to Linear Algebra, OpenStax Calculus và Introductory Statistics.']}]

// Each extension has the same shape as the existing end-of-unit projects.
// Only append, so old group positions are still meaningful in saved progress.
function extendChapters(){
 const add=(at,groups,projects,title,goal,rows)=>{
  for(const [name,ids,topic,task,guide] of rows){
   groups.push([name,ids])
   projects.push([topic,task,guide])
  }
  courseRoutes[at].stages.at(-1).splice(0,3,groups.length,title,goal)
 }
 add(4,aiGroups,aiProjects,'Robot, thị giác và ngôn ngữ','Xử lý ảnh, phân tích tiếng Việt, xếp hạng tài liệu và kiểm tra bằng chứng.',[
  ['Điểm ảnh và màu sắc',lessonIds(625,629),'Một sọc bị mất','Tạo dải 12 cột sáng tối xen kẽ. Thử ba bước lấy mẫu và dự đoán ảnh khi đổi pha.','Bước 1 và 3 còn xen kẽ, bước 2 cho một màu. Thử lấy trung bình từng cặp trước khi bỏ bớt mẫu.'],
  ['Phân bố sáng và khử nhiễu',lessonIds(630,635),'Khôi phục ảnh thiếu sáng','Thử kéo giãn tương phản trước và sau lọc trung vị trên một ảnh có đốm trắng. So sánh biểu đồ đếm.','Ghi cực trị dùng khi kéo giãn. Một đốm sáng có thể làm phần ảnh còn lại chỉ chiếm một khoảng nhỏ.'],
  ['Biên và hình thái học',lessonIds(636,642),'Đếm nét chữ','Thử tách hai nét chạm góc. Đổi quy tắc liên thông và kiểm tra ảnh trước, sau phép giãn.','Ghi mặt nạ và số nhãn. Hai nét chạm góc nối nhau theo tám hướng, có thể bị gộp theo bốn hướng sau giãn.'],
  ['Tần số và nén ảnh',lessonIds(643,645),'Sai số sau nén','Lập bảng mức xám khôi phục của khối phẳng 145 khi q lần lượt là 8, 16, 32 và 64.','Với cách làm tròn về phía dương ở điểm giữa, được 145, 146, 144, 144. Mức sai phụ thuộc khoảng cách đến bội của q.'],
  ['Đặc trưng và hình học camera',[646,647,652,648],'Đo khoảng cách bằng thị sai','Đặt B = 12 cm và f = 200 px. Tính Z cho d bằng 5, 10, 15 rồi xem sai lệch khi d tăng thêm 1 px.','Độ sâu lần lượt là 480, 240, 160 cm. Cùng sai số pixel làm kết quả thay đổi mạnh nhất ở vật xa.'],
  ['Định vị, phân đoạn và giải thích',lessonIds(649,651),'Một dự đoán tốt đến đâu?','Thử một hộp bao vừa khít nhưng có nhiều ô rỗng. Đo Dice nếu coi toàn bộ hộp là vật, rồi nêu cách giải thích mô hình.','Với 5 ô thật nằm trong hộp 12 ô, Dice bằng 10/17. Che vùng đo độ nhạy, chưa xác nhận mô hình hiểu đúng vật.'],
  ['Biểu diễn văn bản tiếng Việt',lessonIds(653,656),'Phân đoạn một truy vấn','Tách “học máy tính” bằng hai từ điển. So sánh kết quả với cách chọn phân đoạn có tổng điểm cao nhất.','Đánh dấu ranh giới khác nhau, nêu vai trò của chuẩn hóa và một ví dụ cần ngữ cảnh rộng hơn.'],
  ['Thống kê ngôn ngữ và truy hồi',lessonIds(657,662),'Tìm tài liệu theo cụm','Đặt truy vấn “học máy”, thêm hoặc bỏ cụm khỏi từ điển. Đối chiếu trọng số và thứ hạng.','Chép hai dãy token rồi tính lại df. Kiểm tra có từ nào của truy vấn hoàn toàn ngoài từ vựng không.'],
  ['Từ loại, cú pháp và thực thể',lessonIds(663,666),'Gắn nhãn một câu ngắn','Cho “An đến Hà Nội”, lập một cây phụ thuộc và gán nhãn BIO theo tiếng.','Kiểm tra đúng một gốc, mọi đường cha đều đến gốc. Địa danh có một nhãn B-LOC và một I-LOC.']
 ])
 add(6,dlGroups,dlProjects,'Mô hình sinh và đánh giá đầu ra','So sánh biểu diễn từ, chi phí giải mã, chất lượng đầu ra và sai số theo nhóm.',[
  ['Biểu diễn từ và chuỗi nhãn',lessonIds(667,669),'Tên riêng chưa gặp','Phân biệt hai việc biểu diễn chuỗi ký tự của một tên mới và xác định ranh giới tên trong câu.','Liệt kê các mảnh ký tự có dấu biên. So sánh hai đường nhãn khi đổi một trọng số chuyển tiếp.'],
  ['Dịch máy và cửa sổ ngữ cảnh',lessonIds(670,673),'Lên ngân sách dịch một đoạn','Với 512 token toàn cửa sổ, 96 token cố định và 128 token dự trữ, xếp các đoạn dài 80 token. Lập dãy nhãn cho một câu dịch ngắn.','Còn 288 ô nên xếp 3 đoạn và dư 48 ô. Nhãn cuối của câu đích là ký hiệu kết thúc.'],
  ['Đánh giá văn bản sinh và chép lời',lessonIds(674,678),'Lập bảng lỗi đầu ra','Thử đầu ra đúng, đảo hai tiếng, bỏ một tiếng và thêm một tiếng. So sánh BLEU-2, ROUGE-L và WER.','Giữ chuẩn cố định, công bố đơn vị. Nêu trường hợp thứ tự hoặc độ dài gây chênh lệch, đối chiếu với bảng căn hàng.']
 ])
 add(2,netGroups,netProjects,'Dịch vụ và hệ phân tán','Theo dõi độ trễ, bản sao, giao thức đồng thuận và kết quả khi mất liên lạc.',[
  ['Bản sao và nhất quán dữ liệu',lessonIds(679,682),'Đọc ngay sau khi ghi','Trên cụm ba máy, giữ nguyên hai xác nhận ghi. Thử đọc một rồi hai bản, có và không có đường tới nhóm ghi.','Dựng một lượt đọc cũ khi R = 1. Khi R = 2, hai nhóm luôn giao nhưng có thể phải chờ đủ phản hồi.'],
  ['Thứ tự sự kiện và thử lại',lessonIds(683,686),'Truy vết một thao tác tăng','So mất yêu cầu và mất phản hồi, sau đó thử lại bằng mã cũ rồi mã mới.','Ghi riêng số lần gửi và số lần tăng. Với biên nhận nguyên tử và còn hiệu lực, gửi lại cùng mã không tăng lần hai.'],
  ['Phân bố khóa và lưu lượng',lessonIds(687,690),'Thêm máy vào cụm','So số khóa cần chuyển trong 12 khóa với hàm phần dư và vòng có bốn điểm 0, 4, 6, 8.','Đổi từ ba sang bốn máy với hàm phần dư chuyển 9 khóa. Chèn mốc 6 vào vòng chuyển khóa 5 và 6.'],
  ['Đồng thuận và giao dịch phân tán',lessonIds(691,694),'Phân biệt phiếu bầu và phiếu chuẩn bị','Cho một máy vắng mặt. So ngưỡng bầu trưởng trong Raft ba máy với quyết định cam kết có hai bên tham gia 2PC.','Hai phiếu cùng nhiệm kỳ có thể bầu trưởng. Một phiếu sẵn sàng chưa đủ cho giao dịch có hai bên.']
 ])
 add(1,osGroups,osProjects,'Lưu trữ, cách ly và triển khai','Theo dõi tệp và tài nguyên qua biên container, xếp Pod và kiểm tra một lần phát hành.',[
  ['Ảnh container và giới hạn bộ nhớ',lessonIds(695,697),'Thay container có trạng thái','Dự đoán lớp nào cần dựng lại khi đổi mã và chọn nơi lưu báo cáo qua nhiều lần tạo mới.','Để phụ thuộc ổn định ở các lớp trước. Gắn lại volume có tên, phân biệt lớp ghi của từng container.'],
  ['Điều phối Kubernetes',lessonIds(698,702),'Giữ dịch vụ trong lúc cập nhật','Cụm có 4 Pod, CPU 75% với mục tiêu 50%. Tính đề xuất HPA rồi đặt maxSurge = 2 và maxUnavailable = 1 theo mục tiêu mới.','HPA đề xuất 6. Cập nhật có thể lên 8 Pod chưa kết thúc, cần ít nhất 5 bản khả dụng theo mô hình.'],
  ['Khởi động và phát hành',lessonIds(703,704),'Từ bản dựng tới yêu cầu đầu','Ghi mốc hoàn thành pipeline hai nhánh. Tính thời gian lời gọi đầu bị lạnh và trung bình cho 10% lượt lạnh.','Không cộng thời gian hai nhánh song song. Phân biệt thời gian triển khai với thời gian khởi tạo môi trường chạy.']
 ])
 add(5,mlGroups,mlProjects,'Chuỗi, phản hồi và vận hành mô hình','Suy luận trạng thái ẩn, học từ phản hồi rồi theo dõi dữ liệu và lỗi sau triển khai.',[
  ['MLOps và giám sát sau phát hành',lessonIds(705,708),'Đánh giá bản thử','Ghi cấu hình, so cùng đặc trưng qua hai đường xử lý, rồi quyết định có dừng bản thử lỗi 10% nhận 5% lưu lượng không.','Nếu ngưỡng dừng riêng là 3%, cần dừng dù mức gộp chỉ 2,4% khi bản cũ lỗi 2%. Ghi lại phiên bản có thể quay về.']
 ])
}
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
