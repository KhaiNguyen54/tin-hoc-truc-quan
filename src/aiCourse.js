// IDs are stable across editions. The array order is the suggested reading path.
const aiGroups=[
 ['Tác tử và tìm kiếm trên đồ thị',[21,22,23,182,183,181,184,24,552,185,186]],
 ['Tìm kiếm cục bộ và tiến hóa',[187,188,189,190,191,192]],
 ['Trò chơi và tương tác chiến lược',[25,217,220,218,219,221,222]],
 ['Thỏa mãn ràng buộc',[43,193,194,195,196]],
 ['Logic và suy diễn',[197,198,199,200,201,202]],
 ['Biểu diễn tri thức',[204,203]],
 ['Lập kế hoạch tự động',[223,224,225,226,227,553,555]],
 ['Xác suất và suy luận chính xác',[205,206,207,208,209,554]],
 ['Lấy mẫu và lọc trạng thái',[210,211,212,213]],
 ['Ra quyết định khi có bất định',[214,42,228,215,216]],
 ['Robot và phối hợp đa tác tử',[229,230,231]],
 ['Truy xuất và kiểm tra bằng chứng',[556,557,558]]
]
const aiExamples={
 21:['A(s) = {a ∣ T(s,a) nằm trong lưới và không bị chặn}','Tại C3 có bốn ô kề là C2, D3, C4 và B3.','C2 là tường. Còn 4 − 1 = 3 hành động hợp lệ.','Chọn sang phải nên T(C3, phải) = D3. Trên lưới 5 × 5 với một tường có 24 vị trí hợp lệ.'],
 22:['d(v) = d(u) + 1 khi v được phát hiện lần đầu từ u\nThời gian O(|V| + |E|) với danh sách kề','Khởi tạo hàng đợi [A5], d(A5) = 0. Lấy A5 ra, thêm B5 và A4 với d = 1.','Lấy B5, thêm B4 ở độ sâu 2. Hàng đợi còn A4, B4. A4 được xét trước B4.','Tới E1 sau khi xét 13 ô, truy ngược được 8 cạnh. Cần ít nhất 4 bước ngang và 4 bước dọc nên đường này tối ưu.'],
 23:['Độ sâu = số đỉnh trên ngăn xếp hiện hành − 1\nThời gian O(|V| + |E|) khi đánh dấu đã thăm','Từ A5 ưu tiên phải, đẩy B5, B4, C4. Ngăn xếp có 4 ô, độ sâu 3.','C4 hết lối mới. Bỏ C4, còn 3 ô, đỉnh là B4 ở độ sâu 2.','Khi gặp E1, nhánh còn 11 ô nên dài 10 bước. BFS trên cùng bản đồ chỉ cần 8, chênh 2 bước.'],
 24:['f(n) = g(n) + h(n)     h(n) = |x−x_G| + |y−y_G|','Đích E1 cách A5 bốn cột và bốn hàng. f(A5) = 0 + 4 + 4 = 8.','Từ A5 sang B5, g = 1 và h = 3 + 4 = 7. Sang B4, g = 2 và h = 3 + 3 = 6. Cả hai đều có f = 8.','Khi E1 ra khỏi hàng ưu tiên, h = 0 và g = 8. A* xét 12 ô, ít hơn BFS một ô ở ví dụ này.'],
 25:['V(MAX) = maxᵢ Vᵢ     V(MIN) = minᵢ Vᵢ','Điểm nhìn từ MAX. Bên trái, đối thủ chọn min(3,5) = 3.','Bên phải, đối thủ chọn min(2,9) = 2. Điểm 9 không được bảo đảm.','Ở gốc, max(3,2) = 3 nên đi trái. Cần đọc cả 4 lá khi chưa cắt tỉa.'],
 42:['Vₖ₊₁ = max{4, 10p + (1−p)(−1 + γVₖ)}','Dùng p = 0,4 và γ = 0,9. Từ V₀ = 0, thử cho 4 − 0,6 = 3,4 nên V₁ = 4.','Thử lần sau cho 4 + 0,6×(−1 + 0,9×4) = 5,56 nên V₂ = 5,56.','Giải V = 3,4 + 0,54V được V ≈ 7,391. Vì lớn hơn 4 nên thử là tối ưu ở chân trời vô hạn.'],
 43:['Xᵢ ∈ Dᵢ     (i,j) ∈ E ⇒ Xᵢ ≠ Xⱼ     tối đa dⁿ phép gán đầy đủ','Bốn trạm và hai kênh cho 2⁴ = 16 cách gán trước khi xét cạnh. Bật A–C.','Nếu A = 1, B và C chỉ còn kênh 2. Khi B = 2, miền của C có 0 phần tử.','Nhánh A = 2 cũng thất bại do đối xứng. Tăng lên 3 kênh cho nghiệm A = 1, B = 2, C = 3, D = 2.']
}
const aiProjects=[
 ['Chi phí của một đường đi','Tự tạo một mê cung 5 × 5. Ghi chi phí, số ô lấy ra, kích thước hàng đợi lớn nhất của BFS và A*. Dựng thêm đồ thị có trọng số làm BFS chọn đường đắt hơn UCS.','Dùng cạnh trực tiếp giá 5 và đường qua một đỉnh giá 1 + 1. Kiểm tra điều kiện dừng khi lấy đích khỏi hàng ưu tiên. Báo quy tắc phá hòa, bảng chi phí và bản đồ không có đường.'],
 ['Thoát cực trị địa phương','So sánh leo đồi, tôi luyện và Tabu trên H = [1,4,2,3,7,6]. Bắt đầu ở ô thứ hai. Cho mỗi thuật toán tối đa 12 lần đánh giá.','Đỉnh 4 chặn leo đồi thuần túy. Với T = 2, bước 4 xuống 2 có xác suất chấp nhận e⁻¹. Chạy với nhiều dãy số ngẫu nhiên, báo tỉ lệ chạm 7 và chi phí trung bình.'],
 ['Giá trị của một nước đi','Với các lá 3, 5, 2, 9 hãy hoán vị thứ tự nhánh và con. So số lá đọc của Minimax, Negamax và Alpha–Beta. Thay MIN bằng cơ hội có xác suất p và 1−p.','Nếu giữ nguyên các cặp lá, điểm đối kháng vẫn là 3. Expectimax so 5−2p và 9−7p, hai nhánh hòa tại p = 0,8. Phân biệt việc đổi thứ tự duyệt với đổi phân phối.'],
 ['Xếp lịch thi','Bốn môn A,B,C,D xung đột theo chu trình A–B–C–D–A và đường chéo A–C. So sánh quay lui thuần với MRV, kiểm tra trước và AC-3.','Hai ca không đủ do tam giác. Ban đầu các miền đều có hai phần tử nên AC-3 chưa loại được gì. Thử ba ca, nộp nghiệm, số lần thử, số lần quay lui và nhật ký miền sau mỗi lần gán.'],
 ['Một kết luận, ba phép kiểm tra','Dùng P → Q, Q → R. Với và không có P, kiểm tra R bằng bảng chân trị, hợp giải và suy diễn tiến.','Có P, ba phép đều xác nhận R. Không có P, bộ P = Q = R = 0 là phản ví dụ. Phân biệt không suy ra R với suy ra phủ định R.'],
 ['Ngoại lệ và mức độ','Biểu diễn chim thường bay và chim cánh cụt không bay bằng cây kế thừa. Thiết kế thêm hai tập mờ chồng lấn cho tốc độ gió.','Kiểm tra thuộc tính cục bộ trước khi đi lên lớp cha. Báo hàm thuộc, miền giá trị và trọng tâm sau gộp. Giải thích vì sao mức thuộc 0,6 không đồng nghĩa xác suất 60%.'],
 ['Giao hàng có điều kiện','Từ cả bốn cấu hình robot và kiện hàng, đối chiếu kế hoạch tiến, hồi quy và HTN. Thêm điều kiện phải lấy thẻ trước khi rời kho.','Ở cấu hình gốc, chuỗi Nhặt, Đi, Giao tốn 3. Khi thêm thẻ, đặt điều kiện vào Đi và cập nhật phương pháp HTN. Kiểm tra từng hành động bằng cách chạy lại trên trạng thái cụ thể.'],
 ['Chẩn đoán từ bằng chứng','Vẽ mạng hai nguyên nhân độc lập cùng gây một quan sát. Tính xác suất hậu nghiệm bằng liệt kê rồi khử biến. Kiểm tra khi biết thêm một nguyên nhân.','Nộp bảng xác suất có điều kiện với từng hàng tổng 1. Hai phép chính xác phải trả cùng kết quả. Kiểm tra quan hệ độc lập trước và sau khi quan sát nút hội tụ.'],
 ['Độ tin cậy của phép lấy mẫu','Dùng mạng mưa và vòi tưới. So sánh ước lượng với kết quả liệt kê trên nhiều dãy mẫu. Ghi số mẫu bị bỏ, sai số tuyệt đối và cỡ mẫu hiệu dụng.','Khi bằng chứng hiếm, tỉ lệ giữ mẫu có thể rất thấp. Nếu tổng trọng số bằng 0 phải báo chưa ước lượng được. Với Gibbs, báo cách khởi tạo và kiểm tra tự tương quan.'],
 ['Hành động khi có thêm thời gian','Trong hành lang ba ô, thay p và số lượt còn lại. Vẽ bảng hành động tối ưu theo ô và lượt. Xét thêm cảm biến cho biết trạng thái với một mức phí.','Ở p = 0,75 ô 2 chuyển từ dừng sang đi khi có 2 lượt. Dùng cùng bảng cũ cho mọi ô. Giá trị thông tin hoàn hảo là cận trên cho phí cảm biến có thể chấp nhận.'],
 ['Qua điểm nghẽn','Cho hai robot đi ngược chiều. Thử cả hai thứ tự ưu tiên và hai vị trí ô tránh. Xây bảng (thời gian, A, B) và đánh dấu xung đột.','Lịch khả thi phải tránh cả trùng đỉnh lẫn tráo cạnh. Lịch mẫu mất 7 nhịp. Nếu đổi vị trí ô tránh khiến thuật toán thất bại, hãy thử đổi ưu tiên trước khi kết luận không có nghiệm.'],
 ['Từ truy vấn đến nguồn kiểm chứng','Với kho bốn đoạn A, B, C, D của bài RAG, hãy xếp theo hai nguồn lần lượt là ABC và BCD. Hợp nhất với c = 10, thử k = 1, 2, 3. Trả lời có trích đoạn cho từng ý.','RRF xếp B, C, A, D. Ở k = 1 chỉ có B không liên quan nên cần báo thiếu bằng chứng. Ở k = 2 biết tầng 2 nhờ C. Ở k = 3 bổ sung 8 giờ từ A, P@3 = 2/3 và R@3 = 1. Không nguồn nào xác nhận miễn phí.']
]
