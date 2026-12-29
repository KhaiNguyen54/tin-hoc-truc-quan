# Việc cần kiểm tra tiếp

Bản mở rộng có 768 bài, trong đó 192 bài được xây lại từ `8739ea0`. Các mã `#` bên dưới dùng sau địa chỉ bản đang thử hoặc sau tên tệp `Mo-phong.html`. Xem [cách chạy lại các phép thử](KIEM-THU.md).

Bản 768 bài đã lên [GitHub Pages](https://khainguyen54.github.io/tin-hoc-truc-quan/) ở [`9a2cb5e`](https://github.com/KhaiNguyen54/tin-hoc-truc-quan/commit/9a2cb5e78790d481ffc3fe2ce75498210af5e1d4). Đã đối chiếu [lượt phát hành số 21](https://github.com/KhaiNguyen54/tin-hoc-truc-quan/actions/runs/52311057468), tệp `revision.txt` và kiểm tra đường dẫn công khai. Giao diện kính mờ và tối ưu tải trang là thay đổi sau mốc đó.

## Trên thiết bị thật

- [ ] **Nút và mục lục.** Thử cả nền kính mờ lẫn **Giảm độ trong suốt**, bật tăng tương phản của hệ điều hành. Khi bàn phím ảo đang mở, tìm `nhị phân`, xóa từ khóa, dán liên kết `#thu-suc-17` và mở đề. Kiểm tra vùng chạm khi xoay ngang.

- [ ] **Safari trên iPhone và Chrome trên Android.** Mở bộ nhớ KV (`#bai-571`), chọn 7 token và tới bước 2. Phóng to, chụm hai ngón lệch tâm, xoay ngang rồi chuyển ứng dụng giữa lúc kéo vật thể. Khi quay lại, kiểm tra dữ liệu, bước và góc nhìn. Thử nút bốn mũi tên, **Dịch**, nút hình khối và **Cuộn trang khi vuốt trên mô hình**.
- [ ] **Máy ít RAM.** Dùng lần lượt **Tự động** và **Nhẹ** trong **Tùy chỉnh → Đồ họa 3D**. Mỗi lượt ít nhất 15 phút, đi qua cả 10 chương, phóng to và mở **Thử sức**. Ghi mức pin đầu và cuối, nhiệt, độ mượt, bộ nhớ nếu đo được và số lần tải lại. Kiểm tra bước, dữ liệu đã áp dụng và góc nhìn khi bật tùy chọn ghi nhớ. Mã tự viết và thí nghiệm AI cần lưu riêng.
- [ ] **VoiceOver và TalkBack.** Tại khoảng dự báo (`#bai-567`), mở **Đọc công thức bằng lời** và tra “độ phủ biên”. Trong **Đọc mô hình**, đổi dữ liệu, tiến, lùi và chọn vật thể. Lặp lại với **Đọc hình** ở `#bai-616`. Mở **Thử sức**, chọn đáp án, đi hết ba mốc trong **Đọc lời giải theo từng mốc** rồi **Trở về**. Nghe cách phát âm, kiểm tra thông báo trùng và vị trí lấy nét.
- [ ] **Trình chọn tệp và bảng nhớ tạm.** Trong **Tùy chỉnh → Sao lưu và nhập tiến độ**, chuyển tệp từ điện thoại sang máy tính rồi thử chiều ngược lại. Xem trước và nhập hai lần, xác nhận số câu đúng và dấu trang chỉ tăng một lần. Thử cả **Chuyển bằng văn bản**. Ghi chú có tệp văn bản riêng.
- [ ] **Sáu phòng** trong [mục lục](Muc-luc.md). Dùng bàn phím ảo để sửa ma trận, nhập từ ghép có dấu và sửa câu lệnh SQL. Mở ảnh trên máy, chọn vùng, kéo vạch so sánh khi màn hình hẹp rồi xoay ngang. Ở cụm ba máy, thử mất yêu cầu trước khi lưu và mất phản hồi sau khi lưu. Với phòng chữ ký, thử ký, sửa văn bản và kiểm tra lại trên HTTPS.
- [ ] **Tệp ngoại tuyến trên điện thoại.** Lưu `Mo-phong.html`, ngắt kết nối, mở bằng trình duyệt và thử các chức năng trên. Ghi rõ nếu ứng dụng quản lý tệp chỉ cho xem trước, chặn mã JavaScript, Web Worker hay Web Crypto. Dùng dữ liệu giả và xóa ảnh thử khi xong.

## Với người học và giảng viên

- [ ] Nhờ người mới chọn **Nhập môn 7 bài** trong `#lo-trinh`, thử đề sắp xếp nổi bọt (`#thu-suc-17`) rồi tự tìm bước kiểm chứng. Dùng **Ghi chỗ chưa hiểu** để lưu bước và thuật ngữ còn vướng. Chỉ chia sẻ ghi chú khi người học đồng ý.
- [ ] Giảng viên đối chiếu lộ trình với đề cương thực tế. Xem **Khi nào áp dụng được?** ở các bài 554, 567 và 572. Với bài mới, rà lại giả thiết, thuật ngữ và cách làm tròn bằng nguồn **Đọc thêm**. Có thể bắt đầu từ xác suất trong một độ lệch chuẩn (`#bai-616`), lượng tử hóa DCT (`#bai-645`), bầu trưởng Raft (`#bai-691`) và biên phiên bản MVCC (`#bai-738`).

Khi báo lỗi, ghi thiết bị, trình duyệt, mã phiên bản, đường dẫn bài, chế độ đồ họa, bước, đầu vào, kết quả mong đợi và kết quả thực tế.

## Đã kiểm tra bằng phần mềm

- [x] **Mục lục và bài tập.** 768 ID riêng, giữ tên và cách mở 576 bài cũ, 70 bài nhập môn, 40 chặng học. `tests/compatibility.cjs` so trực tiếp với bản nền, giữ nguyên thứ tự tương đối và kết quả của 1.152 lượt mô phỏng dữ liệu mẫu và đề cũ. Có 2.304 mốc **Thử sức**. Đã đối chiếu mốc trên hình và trong phần đọc ở chiều rộng 320 px trên Chromium và WebKit, cùng màn hình ngang 480 × 320 trên Chromium.
- [x] **Nội dung mở rộng.** Kiểm tra phép làm tròn Y′CbCr cho 16.777.216 màu và duyệt 85.659 tổ hợp đầu vào ở 191 bài còn lại. Có phép đối chiếu riêng cho các giá trị xác suất, độ đo ngôn ngữ, 405 khoảng tìm kiếm B+, 52 trường hợp MVCC, 8 tổ hợp ngắt máy và 16 cấu hình bầu trưởng.
- [x] **Lộ trình và tiến độ.** Đã kiểm tra sáu chuyên đề, đi từ cửa sổ ngữ cảnh sang BERT, BLEU rồi tải lại và trở về bài gốc. Trên Chromium, đã đi và về qua 336 liên kết kiến thức nền sau khi chỉnh dữ liệu và tắt ghi nhớ lúc tải lại. Đã nhập thử dữ liệu giả từ bản 576 bài, chuyển hai chiều giữa WebKit cỡ điện thoại và Chromium cỡ máy tính, nhập lặp, nhập dữ liệu lỗi và thử khi bị chặn sao chép.
- [x] **Phòng thực hành.** Chạy sáu phòng trên Chromium, WebKit và Firefox. Đã thử ảnh PNG biết trước giá trị từng điểm, tệp hỏng, nhập rỗng, véc-tơ không, SQL hợp lệ và lỗi, thử ghi lại cùng mã và xác minh chữ ký với dữ liệu đã sửa.
- [x] **Ngoại tuyến.** `Muc-luc.html` khớp 768 cặp liên kết bài và đề. Đã mở trực tiếp mục lục và sách trên WebKit, Firefox. Với Chromium, tài liệu được nạp từ localhost. Đã chặn các yêu cầu HTTP(S) phụ khi thử sách trên cả ba trình duyệt.
- [x] **Nút, mục lục và tải trang.** Kiểm tra vùng chạm, trạng thái nút, giảm độ trong suốt và tiêu điểm trên Chromium, WebKit và Firefox ở bảy kích thước. Đã thử tìm theo tên, mã và liên kết đề, kể cả khi mở lại đề hiện tại. Khi chặn tải từ điển, việc thử lại giữ bước cũ và chỉ lấy tệp còn thiếu. Thoát một phòng đang tải không làm phòng tự mở lại.
- [x] **Khả năng tiếp cận.** Quét 240 trạng thái bằng axe-core 4.14.1 ở 6 kích thước từ 320 × 400 đến 1366 × 768. Không phát hiện vi phạm trong các quy tắc đã chạy. Đã thử dùng bàn phím, điều hướng khi không vẽ được, chặn lưu trữ và khôi phục khi mất WebGL.
- [x] **Đồ họa.** Trên 14 cảnh cùng bước ở 390 × 844, cả bản nền `8739ea0` và bản mở rộng dùng 412 lệnh vẽ WebGL. Chế độ **Nhẹ** dùng 31.654 tam giác, so với 64.362 ở **Chi tiết**. Số liệu từ SwiftShader trên Linux.
- [x] **Chuyển bài.** `tests/blended.py` đi ba vòng, mỗi vòng 27 lượt xen kẽ 2D và 3D trong từng chế độ CPU và WebGL. Sau mỗi vòng, số nút DOM và bộ lắng nghe sự kiện ở cùng màn hình không tăng. Đã thử khôi phục WebGL khi người học chuyển sang bài 2D.
- [x] **Chạy dài.** `tests/endurance.py --light --mixed` đã chạy trên Chromium hơn 15 phút ở mỗi chế độ CPU và WebGL. Một vòng gồm 28 bài, có xoay màn hình giữa các vòng. Các lần đo không ghi nhận lỗi JavaScript hay mất ngữ cảnh WebGL ngoài tình huống gây mất có chủ đích trong bài kiểm tra riêng.
- [x] **Đường dẫn GitHub Pages.** Đã giải nén gói web, đặt ở `/tin-hoc-truc-quan/` trên máy chủ cục bộ và chạy `tests/pages.py`. Đã thử cả ba liên kết cũ qua `public/`, sáu phòng, SQLite qua `cpu/`, một đề và một bài của từng chương. Phép thử công khai đã khớp với SHA đầy đủ của bản `9a2cb5e`.

## Trước lần phát hành tiếp theo

- [ ] Kiểm tra SHA của nhánh trên GitHub, cập nhật từ `main` nếu cần và kiểm thử lại sau khi tích hợp. Chỉ phát hành khi chủ dự án đã chọn bản cần đưa lên `main`.
- [ ] Đợi [Publish textbook](.github/workflows/pages.yml) thành công cho đúng commit. So [revision.txt](https://khainguyen54.github.io/tin-hoc-truc-quan/revision.txt) với commit đã phát hành, kiểm tra lại 10 chương, 6 phòng, liên kết cũ và mới trên Pages bằng [phép thử có đặt `PAGES_SHA`](KIEM-THU.md#địa-chỉ-phát-hành).
- [ ] Thử tải mô hình Qwen2.5 Coder 1.5B trên máy có WebGPU khi có đủ dung lượng và băng thông. Kiểm tra bộ nhớ đệm sau khi tải. Các phép thử tự động dùng ví dụ có sẵn và mô phỏng quá trình tải.
