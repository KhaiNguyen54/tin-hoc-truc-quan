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
const mathGuide={hash:'#toan-hoc-nhap-mon',intro:'Đi từ điều kiện đúng sai tới véc-tơ, độ dốc và số đo bất định.',path:[
 [577,'Trường hợp nào bác bỏ một lời hứa?'],[579,'Khi nào hai tập có phần chung?'],[584,'Đổi thứ tự người trong nhóm có làm nhóm mới không?'],
 [589,'Cộng hai độ dời như thế nào?'],[593,'Hai cột của ma trận cho biết điều gì?'],[602,'Điều gì xảy ra khi hai điểm tiến sát nhau?'],[612,'Thời gian mong đợi của một yêu cầu là bao nhiêu?']
]}
courseRoutes.push({slug:'toan-hoc',focus:'Từ logic và đếm tới tối ưu và suy luận',needs:[],stages:[
 [2,'Lập luận trên tập hữu hạn','Biểu diễn điều kiện, đếm không lặp và kiểm chứng bằng quy nạp.','Chọn hai bạn từ năm bạn rồi phân hai vai riêng. Có bao nhiêu cách?','Có 10 cặp, mỗi cặp có hai cách phân vai, nên có 20 cách.'],
 [4,'Biểu diễn trong không gian','Tính độ dài, xét hướng và kiểm tra một phép biến đổi có làm mất thông tin.','Hai cột (1; 2) và (2; 4) có tạo cơ sở trên mặt phẳng không?','Không. Cột sau gấp đôi cột trước, nên chỉ sinh một đường thẳng.'],
 [6,'Đo biến thiên và tìm cực trị','Đọc độ dốc, chọn bước cập nhật và đo sai số xấp xỉ.','Từ x = 2 với f = x², học suất 0,1, sau một bước giảm gradient tới đâu?','Đạo hàm bằng 4, nên x mới bằng 2 − 0,1 × 4 = 1,6.'],
 [9,'Định lượng bất định','Phân biệt mật độ và xác suất, so sánh ước lượng và lý giải lượng thông tin.','Tăng cỡ mẫu độc lập cùng phân phối từ 25 lên 100 làm sai số chuẩn của trung bình đổi ra sao?','Độ lệch chuẩn tổng thể giữ nguyên. Căn cỡ mẫu tăng từ 5 lên 10, sai số chuẩn giảm một nửa.']
]})
syllabi.push(['MIT 6.042J · Mathematics for Computer Science',
 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
 'Đối chiếu phần logic, quan hệ, đếm và xác suất rời rạc. Các nhóm đại số tuyến tính và giải tích có tài liệu riêng trong từng bài.',[577,582,584,588,611]])
const extraChapters=[{name:'Toán học',symbol:'math',color:'#477d76',groups:mathGroups,guide:mathGuide,
 curriculum:['Toán học cho khoa học máy tính và AI','Bắt đầu với bốn phép tính, số âm, tọa độ và phân số.','MIT Mathematics for Computer Science, Strang – Introduction to Linear Algebra, OpenStax Calculus và Introductory Statistics.']}]

// Only append, so old group positions are still meaningful in saved progress.
function extendChapters(){
 const add=(at,groups,title,goal,rows)=>{
  groups.push(...rows)
  courseRoutes[at].stages.at(-1).splice(0,3,groups.length,title,goal)
 }
 add(4,aiGroups,'Robot, thị giác và ngôn ngữ','Xử lý ảnh, phân tích tiếng Việt, xếp hạng tài liệu và kiểm tra bằng chứng.',[
  ['Điểm ảnh và màu sắc',lessonIds(625,629)],
  ['Phân bố sáng và khử nhiễu',lessonIds(630,635)],
  ['Biên và hình thái học',lessonIds(636,642)],
  ['Tần số và nén ảnh',lessonIds(643,645)],
  ['Đặc trưng và hình học camera',[646,647,652,648]],
  ['Định vị, phân đoạn và giải thích',lessonIds(649,651)],
  ['Biểu diễn văn bản tiếng Việt',lessonIds(653,656)],
  ['Thống kê ngôn ngữ và truy hồi',lessonIds(657,662)],
  ['Từ loại, cú pháp và thực thể',lessonIds(663,666)],
 ])
 add(6,dlGroups,'Mô hình sinh và đánh giá đầu ra','So sánh biểu diễn từ, chi phí giải mã, chất lượng đầu ra và sai số theo nhóm.',[
  ['Biểu diễn từ và chuỗi nhãn',lessonIds(667,669)],
  ['Dịch máy và cửa sổ ngữ cảnh',lessonIds(670,673)],
  ['Đánh giá văn bản sinh và chép lời',lessonIds(674,678)],
 ])
 add(2,netGroups,'Dịch vụ và hệ phân tán','Theo dõi độ trễ, bản sao, giao thức đồng thuận và kết quả khi mất liên lạc.',[
  ['Bản sao và nhất quán dữ liệu',lessonIds(679,682)],
  ['Thứ tự sự kiện và thử lại',lessonIds(683,686)],
  ['Phân bố khóa và lưu lượng',lessonIds(687,690)],
  ['Đồng thuận và giao dịch phân tán',lessonIds(691,694)],
 ])
 add(1,osGroups,'Lưu trữ, cách ly và triển khai','Theo dõi tệp và tài nguyên qua biên container, xếp Pod và kiểm tra một lần phát hành.',[
  ['Ảnh container và giới hạn bộ nhớ',lessonIds(695,697)],
  ['Điều phối Kubernetes',lessonIds(698,702)],
  ['Khởi động và phát hành',lessonIds(703,704)],
 ])
 add(5,mlGroups,'Chuỗi, phản hồi và vận hành mô hình','Suy luận trạng thái ẩn, học từ phản hồi rồi theo dõi dữ liệu và lỗi sau triển khai.',[
  ['MLOps và giám sát sau phát hành',lessonIds(705,708)],
 ])
}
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
const dbGuide={hash:'#co-so-du-lieu-nhap-mon',intro:'Đi từ bảng đăng ký môn học tới câu truy vấn đầu tiên và một giao dịch an toàn.',path:[
 [709,'Cặp cột nào làm mỗi đăng ký trở nên duy nhất?'],[710,'Xóa hồ sơ có thể ảnh hưởng đến bảng nào?'],
 [711,'Dòng nào đạt đủ điều kiện?'],[712,'Vì sao kết quả chỉ lấy mã môn có thể ngắn hơn?'],[714,'Ghép sinh viên và đăng ký bằng cột nào?'],
 [718,'Khi nào lọc từng hàng, khi nào lọc cả nhóm?'],[733,'Nếu mới chuyển được một nửa thì cần làm gì?']
]}
courseRoutes.push({slug:'co-so-du-lieu',focus:'Từ bảng và truy vấn tới giao dịch đồng thời',needs:[579,578],stages:[
 [2,'Biểu diễn và biến đổi bảng','Xác định khóa, lọc, chiếu và ghép các quan hệ.','Mỗi sinh viên đăng ký nhiều môn. Vì sao không lấy tên sinh viên làm khóa của đăng ký?','Nhiều người có thể trùng tên và một người có nhiều đăng ký. Cần định danh cả người lẫn môn theo quy định số lần học.'],
 [4,'Truy vấn và tổ chức dữ liệu','Xử lý NULL, nhóm, phân tích phụ thuộc hàm và tách bảng.','Mỗi mã khoa có một tên. Vì sao không lưu tên khoa lặp lại trong từng bản ghi sinh viên?','Thay tên phải sửa nhiều nơi và có thể mất thông tin khi xóa người cuối. Dùng bảng khoa riêng với mã khoa làm khóa.'],
 [6,'Tìm kiếm và đọc kế hoạch','Lần theo đường xuống lá, quét khoảng và so chi phí nối bảng.','Cây B+ dùng khóa phân cách nhỏ nhất bên phải. Tìm đúng khóa phân cách phải đi nhánh nào?','Đi nhánh phải rồi tiếp tục tới lá. Mục ở nút trong chỉ làm nhiệm vụ định tuyến.'],
 [9,'Giữ dữ liệu nhất quán','Phân tích sự cố, phiên bản nhìn thấy, lịch đợi khóa và cập nhật đồng thời.','T1 và T2 cùng đọc v5. T1 cập nhật thành v6. T2 dùng điều kiện phiên bản bằng 5. Sửa được mấy hàng?','Không hàng nào nếu chỉ xét dòng vừa đổi. T2 phải xử lý xung đột và tính lại từ phiên bản mới nếu thử tiếp.']
]})
syllabi.push(['CMU 15-445 · Database Systems','https://15445.courses.cs.cmu.edu/fall2024/schedule/',
 'Đối chiếu đại số quan hệ, chỉ mục cây, truy vấn, cô lập và phục hồi. Phòng SQL chạy SQLite trong trình duyệt.',[711,718,729,732,738,742]])
extraChapters.push({name:'Cơ sở dữ liệu',symbol:'data',color:'#4d6990',groups:dbGroups,guide:dbGuide,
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
const securityGuide={hash:'#an-toan-thong-tin-nhap-mon',intro:'Từ điều cần bảo vệ tới kiểm tra đúng người, đúng quyền và khả năng khôi phục.',path:[
 [745,'Bí mật, toàn vẹn và sẵn sàng khác nhau thế nào?'],[747,'Có thể bỏ trường nào khỏi báo cáo?'],[749,'Ai xác nhận nguồn của bản kê?'],
 [750,'Thẻ xác thực và IV chiếm bao nhiêu byte?'],[753,'Chữ ký khớp đã xác nhận được ai?'],[757,'Đăng nhập rồi có tự được sửa điểm không?'],[767,'Bản lưu mới có đồng nghĩa với phục hồi nhanh?']
]}
courseRoutes.push({slug:'an-toan-thong-tin',focus:'Từ dữ liệu cần bảo vệ tới dịch vụ có thể khôi phục',needs:[],stages:[
 [2,'Xác định phạm vi','Đặt mục tiêu bảo vệ, đánh giá rủi ro và giảm dữ liệu cần dùng.','Đếm lượt đăng ký theo môn có cần công bố mã từng người không?','Không. Có thể nhóm theo môn và chỉ xuất số đếm theo quy tắc công bố phù hợp.'],
 [4,'Kiểm chứng nguồn và nội dung','Phân biệt mã hóa, kiểm tra toàn vẹn, xác minh chữ ký và danh tính.','Nếu chỉ biết chữ ký khớp với khóa nhận cùng tệp thì đã xác nhận được nhà phát hành chưa?','Chưa. Cần căn cứ tin cậy gắn khóa với nhà phát hành đúng mục đích và thời điểm.'],
 [6,'Kiểm soát truy cập','Xác thực danh tính, kiểm tra quyền và phân tách công việc.','Một người có vai trò duyệt, nhưng cũng lập hồ sơ. Có nên để tự duyệt khi yêu cầu hai người?','Không. Phải kiểm tra hai chủ thể độc lập trên chính hồ sơ, ngoài kiểm tra vai trò.'],
 [8,'Bảo vệ và phục hồi ứng dụng','Kiểm tra đầu vào và nhật ký, thực hành chọn bản phục hồi có bằng chứng.','RPO 15 phút, RTO 60 phút. Phục hồi trong 50 phút từ bản lưu cách sự cố 25 phút. Mục tiêu nào chưa đạt?','RTO đạt vì 50 ≤ 60. RPO chưa đạt, khoảng có thể mất dữ liệu vượt mục tiêu 10 phút.']
]})
syllabi.push(['NIST · Cybersecurity Framework 2.0','https://www.nist.gov/cyberframework',
 'Đối chiếu quản trị rủi ro, bảo vệ và khôi phục. Các ví dụ chỉ dùng dữ liệu giả, phép tính quy mô nhỏ và API chuẩn của trình duyệt.',[745,746,757,761,766,767,768]])
extraChapters.push({name:'An toàn thông tin',symbol:'shield',color:'#8c503e',groups:securityGroups,guide:securityGuide,
 curriculum:['An toàn dữ liệu và dịch vụ','Bắt đầu từ điều kiện logic, vai trò người dùng và cách trình duyệt mở một trang web.','NIST Cybersecurity Framework và Digital Identity Guidelines, Web Cryptography API, RFC 5280, RFC 8446 và RFC 9525.']})
