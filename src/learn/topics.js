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
const dbGroups=[
 ['Quan hệ và ràng buộc',lessonIds(709,710)],
 ['Đại số quan hệ',lessonIds(711,716)],
 ['Truy vấn và tổng hợp SQL',lessonIds(717,721)],
 ['Phụ thuộc hàm và chuẩn hóa',lessonIds(722,727)],
 ['Chỉ mục và cây B+',lessonIds(728,731)],
 ['Kế hoạch nối bảng',[732]],
 ['Giao dịch và phục hồi',lessonIds(733,735)],
 ['Cô lập và phiên bản',lessonIds(736,740)],
 ['Đồng thời và xung đột',lessonIds(741,744)]
]
const dbProjects=[
 ['Thiết kế sổ đăng ký','Vẽ quan hệ sinh viên, môn, đăng ký. Chỉ rõ khóa và điều gì thay đổi khi cho học lại.','Nếu mỗi kỳ chỉ có một lần đăng ký, khóa mới có thể là bộ ba sinh viên, môn, học kỳ. Kiểm tra cả hai khóa ngoại.'],
 ['Báo cáo học phần còn thiếu','Từ bốn sinh viên và hai môn bắt buộc A, B, lập danh sách mọi cặp còn thiếu.','Tích có 8 cặp. Trừ bốn đăng ký còn Bình thiếu B, Chi thiếu A và Dũng thiếu cả hai.'],
 ['Bảng điểm đầy đủ','Dùng nối trái để đếm người đăng ký theo môn, giữ cả môn C chưa có người. So kết quả COUNT(*) với đếm mã đăng ký.','Đếm cột mã không NULL ở bảng con cho A = 2, B = 2, C = 0. COUNT(*) đếm cả dòng bù của C.'],
 ['Tách bảng đăng ký','Tách bảng có SV, tên SV, môn, tên môn và điểm. Chỉ ra phụ thuộc hàm và phép nối khôi phục.','Tạo hai bảng danh mục và bảng đăng ký mang điểm. Nối theo hai khóa ngoại với khóa chính duy nhất của danh mục.'],
 ['Quét nửa phải của cây','Tìm các khóa 17…28, sau đó mở cận dưới về 14. Dự đoán số lá tăng thêm.','Đoạn đầu có 17, 18, 20, 24, 28 trên hai lá. Thêm 14 phải bắt đầu sớm hơn một lá.'],
 ['Đọc EXPLAIN QUERY PLAN','Trong phòng SQL, ghi kế hoạch trước và sau khi có chỉ mục (môn, điểm). Tìm tên bảng và điều kiện tra.','Phân biệt SCAN với SEARCH. Nêu cột đầu được lọc và vì sao bảng nhỏ có thể vẫn được quét. Không suy thời gian chạy từ mỗi tên toán tử.'],
 ['Điều tra một lần dừng máy','Lập bảng bốn trường hợp khi COMMIT có hoặc không và trang bền ở giá trị cũ hoặc mới.','Tách giá trị cần có khỏi giá trị đang có. Xét thay đổi ròng cần thiết và điều kiện nhật ký phải bền trước khi đẩy trang.'],
 ['Một ảnh chụp qua ba phiên bản','Lập bảng mốc đọc 1, 2, 5, 8, 9, 10 với mốc xóa 10. Đối chiếu việc giữ và đổi ảnh chụp.','Kết quả theo từng mốc là không có, v1, v2, v3, v3, không có. Giữ ảnh mốc 5 thì vẫn đọc v2 trong ví dụ.'],
 ['Hai phiên cùng sửa kho','Vẽ lịch xung đột và thử hai phương án lấy khóa cùng thứ tự hoặc kiểm tra phiên bản rồi thử lại.','Kiểm tra số lượng cuối bằng số đầu cộng cả hai lần tăng. Nếu thử lại, phải đọc lại bản mới trước khi tính.']
]
const dbGuide={hash:'#co-so-du-lieu-nhap-mon',intro:'Đi từ bảng đăng ký môn học tới câu truy vấn đầu tiên và một giao dịch an toàn.',path:[
 [709,'Cặp cột nào làm mỗi đăng ký trở nên duy nhất?'],[710,'Xóa hồ sơ có thể ảnh hưởng đến bảng nào?'],
 [711,'Dòng nào đạt đủ điều kiện?'],[712,'Vì sao kết quả chỉ lấy mã môn có thể ngắn hơn?'],[714,'Ghép sinh viên và đăng ký bằng cột nào?'],
 [718,'Khi nào lọc từng hàng, khi nào lọc cả nhóm?'],[733,'Nếu mới chuyển được một nửa thì cần làm gì?']
],terms:{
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
}}
courseRoutes.push({slug:'co-so-du-lieu',focus:'Từ bảng và truy vấn tới giao dịch đồng thời',needs:[579,578],stages:[
 [2,'Biểu diễn và biến đổi bảng','Xác định khóa, lọc, chiếu và ghép các quan hệ.','Mỗi sinh viên đăng ký nhiều môn. Vì sao không lấy tên sinh viên làm khóa của đăng ký?','Nhiều người có thể trùng tên và một người có nhiều đăng ký. Cần định danh cả người lẫn môn theo quy định số lần học.'],
 [4,'Truy vấn và tổ chức dữ liệu','Xử lý NULL, nhóm, phân tích phụ thuộc hàm và tách bảng.','Mỗi mã khoa có một tên. Vì sao không lưu tên khoa lặp lại trong từng bản ghi sinh viên?','Thay tên phải sửa nhiều nơi và có thể mất thông tin khi xóa người cuối. Dùng bảng khoa riêng với mã khoa làm khóa.'],
 [6,'Tìm kiếm và đọc kế hoạch','Lần theo đường xuống lá, quét khoảng và so chi phí nối bảng.','Cây B+ dùng khóa phân cách nhỏ nhất bên phải. Tìm đúng khóa phân cách phải đi nhánh nào?','Đi nhánh phải rồi tiếp tục tới lá. Mục ở nút trong chỉ làm nhiệm vụ định tuyến.'],
 [9,'Giữ dữ liệu nhất quán','Phân tích sự cố, phiên bản nhìn thấy, lịch đợi khóa và cập nhật đồng thời.','T1 và T2 cùng đọc v5. T1 cập nhật thành v6. T2 dùng điều kiện phiên bản bằng 5. Sửa được mấy hàng?','Không hàng nào nếu chỉ xét dòng vừa đổi. T2 phải xử lý xung đột và tính lại từ phiên bản mới nếu thử tiếp.']
]})
syllabi.push(['CMU 15-445 · Database Systems','https://15445.courses.cs.cmu.edu/fall2024/schedule/',
 'Đối chiếu đại số quan hệ, chỉ mục cây, truy vấn, cô lập và phục hồi. Phòng SQL chạy SQLite trong trình duyệt.',[711,718,729,732,738,742]])
extraChapters.push({name:'Cơ sở dữ liệu',symbol:'data',color:'#4d6990',groups:dbGroups,projects:dbProjects,guide:dbGuide,
 curriculum:['Cơ sở dữ liệu quan hệ','Ôn tập hợp, điều kiện logic và cách đọc bảng theo hàng, cột.','CMU Database Systems, tài liệu ngôn ngữ SQLite và PostgreSQL về điều khiển đồng thời.']})

const securityGroups=[
 ['Mục tiêu bảo vệ và rủi ro',lessonIds(745,746)],
 ['Phạm vi và thời hạn dữ liệu',lessonIds(747,748)],
 ['Toàn vẹn, mã hóa và quản lý khóa',lessonIds(749,752)],
 ['Chữ ký, chứng thư và TLS',lessonIds(753,756)],
 ['Danh tính và yếu tố xác thực',lessonIds(757,758)],
 ['Cấp quyền và tách nhiệm vụ',lessonIds(759,762)],
 ['Bảo vệ dữ liệu trong ứng dụng',lessonIds(763,766)],
 ['Duy trì và khôi phục dịch vụ',lessonIds(767,768)]
]
const securityProjects=[
 ['Bản đồ rủi ro lớp học','Với một sổ điểm giả, cho ba ví dụ ảnh hưởng lần lượt tới bí mật, toàn vẹn và sẵn sàng. Ước lượng một tổn thất kỳ vọng.','Ghi riêng xác suất, thiệt hại, chi phí và giả định. Giải thích vì sao một rủi ro khó định giá vẫn cần được xử lý.'],
 ['Báo cáo tối thiểu','Thiết kế báo cáo số người học khác nhau theo môn với dữ liệu giả. Chọn trường được giữ lúc tính, lúc công bố và sau hạn.','Chỉ mã môn và mã người giả tham gia đếm. Bản công bố không cần mã người. Xét chính sách nhóm nhỏ và ngoại lệ lưu giữ.'],
 ['Kiểm kê gói mã hóa','Tính dung lượng ba gói AES-GCM, mỗi gói có 32 byte dữ liệu, IV 12 byte và thẻ 16 byte. Lập kế hoạch kiểm kê khi đổi phiên bản khóa.','Tổng 180 byte, chưa tính tiêu đề. IV phải duy nhất cho mỗi lần mã hóa dưới cùng khóa. Không dùng tên K1, K2 của bài làm khóa.'],
 ['Phê duyệt một bản phát hành','Tách ba câu hỏi về nội dung, kết quả xác minh chữ ký và nguồn của khóa. Thử đổi thông điệp trong phòng thực hành.','Hãy ghi cả trường hợp chữ ký đúng nhưng chưa rõ ai sở hữu khóa. Không dùng khóa tạm của phòng để xác nhận danh tính thật.'],
 ['Sơ đồ đăng nhập và thao tác','Vẽ đường xử lý yêu cầu đổi điểm từ bước xác thực tới kiểm tra quyền của lớp.','Nêu ít nhất hai trường hợp dừng. Hai bí mật cùng phải ghi nhớ chỉ tạo một loại yếu tố.'],
 ['Rà soát bảng quyền','Đặt ba vai trò cho lớp học mẫu. Xác định quyền cần, quyền dư và quy tắc không tự phê duyệt.','So từng định danh với hành động và phạm vi lớp. Kiểm tra trường hợp một người có hai vai trò.'],
 ['Đặc tả biểu mẫu đăng ký','Mô tả kiểu và miền số chỗ, câu lệnh có tham số, cách hiển thị tên lớp và nội dung nhật ký tối thiểu.','Kiểm tra giá trị biên 0, 1, 5, 6, thiếu chỗ và tên chứa dấu &. Không lưu thông tin đăng nhập vào log.'],
 ['Buổi diễn tập phục hồi','Chọn bản khớp bản kê và đã phục hồi thử. So tuổi bản với RPO, thời gian phục hồi với RTO.','Báo cáo hai mục tiêu độc lập. Nếu bản đủ bằng chứng gần nhất quá cũ, nêu khoảng thiếu và cách cải thiện lịch thử.']
]
const securityGuide={hash:'#an-toan-thong-tin-nhap-mon',intro:'Từ điều cần bảo vệ tới kiểm tra đúng người, đúng quyền và khả năng khôi phục.',path:[
 [745,'Bí mật, toàn vẹn và sẵn sàng khác nhau thế nào?'],[747,'Có thể bỏ trường nào khỏi báo cáo?'],[749,'Ai xác nhận nguồn của bản kê?'],
 [750,'Thẻ xác thực và IV chiếm bao nhiêu byte?'],[753,'Chữ ký khớp đã xác nhận được ai?'],[757,'Đăng nhập rồi có tự được sửa điểm không?'],[767,'Bản lưu mới có đồng nghĩa với phục hồi nhanh?']
],terms:{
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
}}
courseRoutes.push({slug:'an-toan-thong-tin',focus:'Từ dữ liệu cần bảo vệ tới dịch vụ có thể khôi phục',needs:[],stages:[
 [2,'Xác định phạm vi','Đặt mục tiêu bảo vệ, đánh giá rủi ro và giảm dữ liệu cần dùng.','Đếm lượt đăng ký theo môn có cần công bố mã từng người không?','Không. Có thể nhóm theo môn và chỉ xuất số đếm theo quy tắc công bố phù hợp.'],
 [4,'Kiểm chứng nguồn và nội dung','Phân biệt mã hóa, kiểm tra toàn vẹn, xác minh chữ ký và danh tính.','Nếu chỉ biết chữ ký khớp với khóa nhận cùng tệp thì đã xác nhận được nhà phát hành chưa?','Chưa. Cần căn cứ tin cậy gắn khóa với nhà phát hành đúng mục đích và thời điểm.'],
 [6,'Kiểm soát truy cập','Xác thực danh tính, kiểm tra quyền và phân tách công việc.','Một người có vai trò duyệt, nhưng cũng lập hồ sơ. Có nên để tự duyệt khi yêu cầu hai người?','Không. Phải kiểm tra hai chủ thể độc lập trên chính hồ sơ, ngoài kiểm tra vai trò.'],
 [8,'Bảo vệ và phục hồi ứng dụng','Kiểm tra đầu vào và nhật ký, thực hành chọn bản phục hồi có bằng chứng.','RPO 15 phút, RTO 60 phút. Phục hồi trong 50 phút từ bản lưu cách sự cố 25 phút. Mục tiêu nào chưa đạt?','RTO đạt vì 50 ≤ 60. RPO chưa đạt, khoảng có thể mất dữ liệu vượt mục tiêu 10 phút.']
]})
syllabi.push(['NIST · Cybersecurity Framework 2.0','https://www.nist.gov/cyberframework',
 'Đối chiếu quản trị rủi ro, bảo vệ và khôi phục. Các ví dụ chỉ dùng dữ liệu giả, phép tính quy mô nhỏ và API chuẩn của trình duyệt.',[745,746,757,761,766,767,768]])
extraChapters.push({name:'An toàn thông tin',symbol:'shield',color:'#8c503e',groups:securityGroups,projects:securityProjects,guide:securityGuide,
 curriculum:['An toàn dữ liệu và dịch vụ','Bắt đầu từ điều kiện logic, vai trò người dùng và cách trình duyệt mở một trang web.','NIST Cybersecurity Framework và Digital Identity Guidelines, Web Cryptography API, RFC 5280, RFC 8446 và RFC 9525.']})
