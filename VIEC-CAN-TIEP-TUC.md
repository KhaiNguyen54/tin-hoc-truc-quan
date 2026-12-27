# Việc cần kiểm tra tiếp

## Trên thiết bị thật

- [ ] **Safari trên iPhone và Chrome trên Android.** Mở [bộ nhớ KV](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-571), chọn 7 token và tới bước 2. Phóng to, chụm hai ngón lệch tâm, xoay ngang rồi chuyển ứng dụng giữa lúc kéo vật thể. Khi quay lại, kiểm tra dữ liệu, bước và góc nhìn. Thử nút bốn mũi tên, **Dịch**, nút hình khối và **Cuộn trang khi vuốt trên mô hình**.
- [ ] **Máy ít RAM.** Dùng lần lượt **Tự động** và **Nhẹ** trong **Tùy chỉnh → Đồ họa 3D**. Mỗi lượt ít nhất 15 phút, đi qua cả 7 môn, phóng to và mở **Thử sức**. Ghi mức pin đầu và cuối, nhiệt, độ mượt, bộ nhớ nếu đo được và số lần tải lại. Khi tải lại cùng tab, kiểm tra bước, dữ liệu đã áp dụng và góc nhìn nếu bật tùy chọn ghi nhớ. Mã tự viết và thí nghiệm AI cần lưu riêng.
- [ ] **VoiceOver và TalkBack.** Tại [khoảng dự báo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-567), mở **Đọc công thức bằng lời** và tra “độ phủ biên”. Trong **Đọc mô hình**, đổi dữ liệu, tiến, lùi và chọn vật thể. Mở **Thử sức**, chọn đáp án, **Đọc lời giải theo từng mốc**, đi hết ba mốc rồi **Trở về**. Kiểm tra cách phát âm, thông báo trùng và vị trí lấy nét.
- [ ] **Trình chọn tệp và bảng nhớ tạm.** Trong **Tùy chỉnh → Sao lưu và nhập tiến độ**, chuyển tệp từ điện thoại sang máy tính rồi thử chiều ngược lại. Xem trước và nhập hai lần, xác nhận số câu đúng và dấu trang chỉ tăng một lần. Thử cả **Chuyển bằng văn bản**. Ghi chú có tệp văn bản riêng.

## Với người học và giảng viên

- [ ] Nhờ người mới chọn một [tuyến nhập môn 7 bài](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh), thử [đề sắp xếp nổi bọt](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-17) rồi tự tìm bước kiểm chứng. Dùng **Ghi chỗ chưa hiểu** để lưu bước và thuật ngữ còn vướng. Chỉ chia sẻ ghi chú khi người học đồng ý.
- [ ] Giảng viên đối chiếu từng lộ trình với đề cương thực tế của trường. Xem mục **Khi nào áp dụng được?** và thay dữ liệu ở ba bài [điều chỉnh nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-554), [khoảng dự báo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-567) và [Softmax theo khối](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-572).

Khi báo lỗi, ghi thiết bị, trình duyệt, đường dẫn bài, chế độ đồ họa, bước, đầu vào, kết quả mong đợi và kết quả thực tế.

## Đã kiểm tra bằng phần mềm

- [x] 576 bài có công thức bằng lời và đề Thử sức. `tests/challenge.py` đối chiếu 1.728 mốc trong mô hình và phần đọc. `tests/beginners.py` đi qua 49 bài nhập môn và kiểm tra liên kết đối chiếu với 7 đề cương công khai của MIT, Stanford và UC Berkeley.
- [x] `tests/handheld.py`, `tests/touch.py` và `tests/stability.py` kiểm tra xoay màn hình, thu phóng, thao tác một tay, khôi phục bước, mất WebGL và chế độ đọc khi không vẽ được.
- [x] `tests/transfer.py` chuyển tệp hai chiều giữa WebKit ở kích thước điện thoại và Chromium ở kích thước máy tính, gồm nhập lặp, dữ liệu hỏng và chặn sao chép.
- [x] Quét 126 trạng thái bằng axe-core ở 6 kích thước từ 320 × 400 đến 1366 × 768, gồm cả màn hình ngang 480 × 320. Công cụ không phát hiện lỗi trong các quy tắc đã chạy. Vẫn cần nghe thử cách đọc tiếng Việt trên thiết bị thật.
- [x] Trên 14 cảnh cùng bước ở 390 × 844, `tests/mobile_performance.py` ghi nhận số lệnh vẽ WebGL giảm từ 1.009 xuống 412. Chế độ **Nhẹ** dùng 31.654 tam giác, so với 64.362 ở chế độ chi tiết. Đây là số liệu của trình duyệt với SwiftShader.
- [x] Hai lượt `tests/endurance.py` trên Chromium ở chế độ nhẹ, mỗi lượt hơn 15 phút, luân phiên màn hình dọc và ngang. Đã mở và khôi phục 714 lượt bài bằng CPU và 490 bằng WebGL qua SwiftShader. Không ghi nhận lỗi JavaScript hay mất ngữ cảnh WebGL. Số phần tử giao diện và bộ lắng nghe sự kiện ổn định khi đo tại cùng bước sau mỗi vòng 14 bài.
