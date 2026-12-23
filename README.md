# Tin học trực quan · Phòng thí nghiệm 3D

Sách tiếng Việt có 7 môn, 100 bài và 200 trang. [Mở sách](https://khainguyen54.github.io/tin-hoc-truc-quan/) hoặc tải trang dưới dạng HTML để đọc ngoại tuyến. Three.js, ảnh bàn học và phông chữ được nhúng trong tệp. Không cần tải thêm thư viện khi đọc.

## Học với sách

- Mặc định mở bài 23, Sắp xếp nổi bọt. Dùng Mục lục để chọn môn, tìm theo tên hoặc chuyển đến một trong tám nhóm bài máy học. Các địa chỉ #lesson-1 đến #lesson-100 tương ứng số thứ tự trong sách. Địa chỉ #bai-N cũ vẫn mở theo mã nội bộ của bài.
- Nhấn mũi tên dưới sách, dùng phím ← hoặc → hoặc vuốt ngang bên ngoài vùng mô phỏng. Trên điện thoại, nhấn Mô phỏng bên cạnh Ý tưởng để đến trang thực hành.
- Kéo nền để xoay, cuộn hoặc chụm hai ngón tay để thu phóng. Giữ Shift và kéo để dịch góc nhìn. Nhấn biểu tượng khối lập phương để đặt lại máy ảnh. Sau khi đặt tiêu điểm lên mô hình, dùng phím mũi tên để xoay, + và − để thu phóng, 0 để đặt lại.
- Xem hướng dẫn dưới mô hình. Vật thể có thể đổi tham số, đổi dữ liệu, di chuyển qua các bước hoặc cho phép xem một bộ phận. Vật thể trang trí giữ vị trí cố định. Kéo cột của bài 23 sang ngang để đổi thứ tự hoặc kéo dọc để sửa giá trị. Trong bài 55, chạy huấn luyện rồi kéo điểm vàng để quan sát phân loại bằng nhân RBF.
- Nhấn kính lúp để mở phòng thí nghiệm lớn. Nút mũi tên vòng tròn tua lại với dữ liệu hiện tại. Dữ liệu mẫu khôi phục đầu vào gốc. Dấu trang và kết quả câu hỏi được lưu cục bộ nếu trình duyệt cho phép.
- Đọc sâu hơn có ba phần. Kiến thức giải thích lý thuyết và ví dụ. Phép tính diễn giải từng bước với dữ liệu hiện tại và cho phép chọn bước cần xem. Đồ án môn có đề bài cùng gợi ý tự kiểm tra.
- Câu hỏi dự đoán dùng ví dụ gốc. Các mô phỏng dùng dữ liệu nhỏ để tính lại bằng tay. Một số bài tập trung vào một bộ phận của phương pháp, chẳng hạn tăng trưởng theo lá của LightGBM, thống kê có thứ tự của CatBoost, một lượt cập nhật SVM hoặc tầng phân loại đặt tay cho ảnh nhỏ. Đây là các bài thực hành nguyên lý. Danh mục không bao trùm mọi biến thể nghiên cứu.

## Cập nhật sách

Chọn **GitHub Actions** làm nguồn tại [Settings → Pages](https://github.com/KhaiNguyen54/tin-hoc-truc-quan/settings/pages) một lần khi thiết lập kho.

Chỉ commit mã nguồn và push lên `main`. [Publish textbook](https://github.com/KhaiNguyen54/tin-hoc-truc-quan/actions/workflows/pages.yml) tự dựng sách, kiểm tra và triển khai thư mục `public/` khi kiểm tra thành công. Không cần commit `Mo-phong.html` hoặc `public/index.html`.

## Dựng và kiểm tra tại máy (tùy chọn)

Chạy `python3 build.py` từ thư mục gốc để tạo Mo-phong.html và public/index.html. Lệnh `python3 -m http.server 3000 --directory public` phục vụ sách trên cổng 3000. Để tự triển khai có thể dùng riêng tệp public/index.html trên máy chủ web tĩnh.

- src/book.html, src/book.css, src/app.js và src/course.js chứa giao diện, hiệu ứng lật trang, mục lục, đồ án và điều khiển học tập.
- src/engine.js dựng hình bằng Three.js r160, xử lý chiếu, bắt vật thể bằng tia, kéo thả trên mặt phẳng và hiển thị bằng CPU nếu WebGL không khả dụng. Tốc độ và chất lượng bóng đổ phụ thuộc thiết bị.
- systems.js, netai.js, learning.js và src/algo.js chứa dữ liệu, thuật toán và nội dung bài học ban đầu. Các tệp src/sys3.js, src/net3.js, src/learn3.js, src/algo3.js dựng các mô hình 3D liên quan. src/ml.js, src/patterns.js, src/reduce.js, src/eval.js và src/extra.js bổ sung các phòng thí nghiệm máy học.
- Chạy `node tests/validate.js` để kiểm tra các dãy trạng thái. Hai bài kiểm tra trình duyệt tests/navigation.py và tests/screens.py dùng Playwright cho Python, Chromium tại /usr/bin/chromium và máy chủ cổng 3000.
- Be Vietnam Pro và Source Serif 4 đi kèm giấy phép SIL OFL. Three.js dùng giấy phép MIT. Các giấy phép nằm trong src và được nhúng vào HTML. Ảnh nền được tạo riêng cho sách.
