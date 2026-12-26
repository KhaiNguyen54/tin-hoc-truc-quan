# Việc cần kiểm tra tiếp

## Thử trên thiết bị thật

- [ ] **iPhone với Safari và Android với Chrome.** Từ [lộ trình](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh), mở [bài bộ nhớ KV](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-571), đổi số token, tới bước 2 rồi phóng to. Kéo, chụm hai ngón, xoay ngang, chuyển ứng dụng giữa lúc kéo rồi quay lại. Kiểm tra góc nhìn, nút đặt lại và bước vừa chọn.
- [ ] **Máy ít bộ nhớ.** Chuyển giữa 7 môn và phóng to cảnh trong ít nhất 15 phút. Ghi mức pin, độ mượt, bộ nhớ và hiện tượng tải lại. Nếu tải lại cùng tab, kiểm tra dữ liệu số và bước đã xác nhận. Chế độ này không khôi phục mã tự viết hoặc thí nghiệm AI.
- [ ] **VoiceOver và TalkBack.** Mở [bài khoảng dự báo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-567), bật **Đọc công thức bằng lời**, tra “độ phủ biên”. Vào **Đọc mô hình**, đổi dữ liệu, tiến và lùi, chọn vật thể. Mở **Thử sức**, chọn đáp án, đi qua cả ba mốc giải rồi nhấn **Trở về**. Kiểm tra thứ tự đọc, cách phát âm ký hiệu và vị trí lấy nét khi đóng hộp thoại.
- [ ] **Chuyển máy.** Từ **Tùy chỉnh → Sao lưu và nhập tiến độ**, tải tệp trên điện thoại rồi mở ở máy tính. Kiểm tra màn hình xem trước, gộp hai lần và thử chiều ngược lại. Tệp mang theo dấu trang, mã bài đã trả lời đúng và bài gần nhất. Cần tải tệp trước khi xóa dữ liệu trình duyệt.

## Kiểm chứng với người học và giảng viên

- [ ] Mời người mới hoàn thành một tuyến 7 bài nhập môn, thử [đề sắp xếp nổi bọt](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-17) rồi tự mở mô phỏng kiểm tra. Ghi bước khó hiểu và thuật ngữ cần giải thích.
- [ ] Đối chiếu với đề cương từng môn. Ưu tiên điều kiện áp dụng trong các bài [điều chỉnh nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-554), [khoảng dự báo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-567) và [Softmax theo khối](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-572).

Khi ghi nhận lỗi, kèm thiết bị, trình duyệt, đường dẫn `#bai-ID`, bước, đầu vào, điều mong đợi và kết quả thực tế.

## Phạm vi đã kiểm tra bằng phần mềm

- Đủ 576 bài, 7 tuyến nhập môn, 28 chặng, 576 diễn giải công thức và 576 đề Thử sức. Cả 1.728 bước giải đều có liên kết tới một mốc trong mô phỏng. Các bài kiểm tra trong `tests/validate.js` chạy cùng quy trình GitHub Actions.
- Đã thử mở đề, sửa đáp án, chuyển mốc, trở về dữ liệu cũ, dùng bàn phím và chuyển tiến độ trên Chromium, Firefox và WebKit. Màn hình nhỏ trong kiểm thử là kích thước mô phỏng.
- Trong lượt kiểm tra có **Thử sức**, `tests/endurance.py` đã mở và khôi phục bài 406 lần ở chế độ CPU và 56 lần với WebGL qua SwiftShader trên Chromium. Không ghi nhận lỗi JavaScript hoặc mất ngữ cảnh WebGL. Thử nghiệm này chưa đo được pin, nhiệt độ và hiệu năng GPU di động thực tế.
