# Tin học trực quan

**768 bài · 10 chương · 6 chuyên đề thực hành**. Mỗi bài có mô phỏng từng bước, ví dụ tính tay, câu hỏi dự đoán và bài **Thử sức**.

[Mục lục theo chương](Muc-luc.md) · [Bản đã phát hành trên GitHub Pages](https://khainguyen54.github.io/tin-hoc-truc-quan/) · [Đối chiếu trải nghiệm trước và sau](CAI-THIEN-TRAI-NGHIEM.md) · [Kiểm thử và việc còn lại](VIEC-CAN-TIEP-TUC.md)

> GitHub Pages phục vụ bản đã phát hành từ `main`. Để học đúng phiên bản của nhánh này, [dựng sách](#dựng-sách) rồi mở `Mo-phong.html` hoặc chạy bản web cục bộ.

## Bắt đầu học

1. Mở trang đầu và chọn **Học từ đầu** để vào bài “Máy tính chuyển dữ liệu ra sao?”. Các nút trước và sau đưa bạn qua 7 bài nhập môn. Chọn **Tìm bài** để tra trong 768 bài, hoặc **Thử ngay** để chạy sắp xếp nổi bọt. Khi quay lại, **Học tiếp** mở bài gần nhất theo lộ trình đã chọn nếu trình duyệt lưu được tiến độ.
2. Chọn **Lý thuyết & tính tay** để đọc công thức bằng lời, tra thuật ngữ và xem ví dụ. Khi theo liên kết kiến thức nền, bấm **Trở lại** để tiếp tục với dữ liệu đang thử. Tùy chọn **Nhớ bước và góc nhìn khi tải lại tab** chỉ cần bật nếu muốn khôi phục sau khi tải lại.
3. Dự đoán kết quả rồi bấm **Từng bước**. Trên điện thoại, chạm **Mô phỏng** để theo dõi hình và dòng lệnh hiện tại cùng lúc. Dùng **Lùi** hoặc **Từng bước** để tự điều khiển. Bấm **Chạy** để mô phỏng tự tiến, rồi **Dừng** ở chỗ muốn xem kỹ. Khi phóng to mô phỏng trên máy tính, có thể cuộn riêng phần mã và dữ liệu ở bên phải. Trên hình 2D, kéo nút vàng hoặc chọn hình rồi dùng phím mũi tên. Với 3D, kéo nền để xoay, chụm hai ngón để thu phóng hoặc dùng cụm nút bốn mũi tên.
4. Chọn **Đọc hình** hoặc **Đọc mô hình** để thao tác bằng chữ. Trong **Thử sức**, trả lời rồi bấm từng mốc lời giải. **Trở về** khôi phục dữ liệu và bước trước khi xem lời giải.
5. Bấm ruy băng đỏ để đánh dấu bài. Khi đổi máy, vào **Tùy chỉnh → Sao lưu và nhập tiến độ**, chuyển tệp JSON hoặc văn bản, xem trước rồi **Gộp tiến độ**. Tệp chứa dấu trang, bài đã dự đoán đúng và mã bài gần nhất. Tải ghi chú riêng tại **Ghi chú đã lưu**.

## Tìm bài và chỉnh giao diện

- Trên máy tính, bấm tên sách để về trang đầu. Trên điện thoại, dùng **Trang đầu** bên cạnh tên môn. **Lộ trình** có bốn chặng của từng chương. **Chuyên đề** nối các bài ở nhiều chương. Với máy yếu, chọn **Tùy chỉnh → Đồ họa 3D → Nhẹ**.
- Trong **Mục lục**, gõ tên có dấu hoặc không dấu. Ví dụ, `nhi phan` tìm được “nhị phân”. Khi có nhiều kết quả, các bài khớp cả cụm từ đứng trước. Dùng **↓** để chọn kết quả đầu, **Enter** để mở kết quả duy nhất hoặc **Esc** để xóa từ khóa. Nhấn **Esc** lần nữa để đóng.
- Dán liên kết bài hoặc đề vào ô tìm kiếm, hoặc gõ `#bai-17` và `#thu-suc-17`. Khi chia sẻ, dùng **Mã bài** ghi trên trang. Chẳng hạn, “Cửa sổ ngữ cảnh của LLM” đứng thứ 655 trong mục lục nhưng luôn mở bằng `#bai-673`.
- Các nút trên bìa và thanh điều khiển dùng hiệu ứng kính mờ. Vào **Tùy chỉnh → Giảm độ trong suốt** để dùng nền đặc. Sách cũng tôn trọng tùy chọn giảm độ trong suốt hoặc tăng tương phản của hệ điều hành nếu trình duyệt hỗ trợ. **Giảm chuyển động** là tùy chọn riêng.

## Sáu phòng thực hành

Thêm phần bắt đầu bằng `#` vào sau địa chỉ sách. Ví dụ `Mo-phong.html#phong-anh` mở thẳng Xưởng ảnh. Vào `#chuyen-de` để xem cả sáu tuyến.

| Phòng | Đường dẫn | Thử làm |
|---|---|---|
| Bảng Toán | `#phong-toan` | Chọn một trong 6 thí nghiệm. Xoay véc-tơ 90° rồi thử ma trận làm mất một chiều. |
| Xưởng ảnh | `#phong-anh` | Mở ảnh mẫu hoặc ảnh trên máy, chọn vùng, thử 25 chế độ và kéo vạch so sánh. |
| Phòng NLP | `#phong-nlp` | Sửa từ điển tiếng Việt rồi so thứ hạng TF–IDF. Chấm hai câu bằng BLEU-2, ROUGE-L và WER. |
| Phòng SQL | `#phong-sql` | Chỉnh 15 ví dụ trên bảng sinh viên, môn học và đăng ký. Thử JOIN, truy vấn đệ quy hoặc ROLLBACK rồi đặt lại bảng. |
| Cụm ba máy | `#phong-cloud` | Ngắt kết nối, đổi số phản hồi cần cho đọc và ghi, làm mất phản hồi sau khi lưu rồi thử lại. Bầu trưởng Raft ở `#chuyen-de-cloud/bai-691`. |
| Phòng chữ ký số | `#phong-an-toan` | Ký câu mẫu, sửa một chữ rồi xác minh. Kiểm tra riêng căn cứ tin cậy khóa công khai. |

Liên kết `#bai-17` và `#thu-suc-17` mở bài sắp xếp nổi bọt và đề tương ứng. Mã bài cố định dù số trang thay đổi. Đường dẫn như `#chuyen-de-nlp/bai-673` giữ thứ tự trước và sau của chuyên đề. Các tuyến dùng chung dấu trang và kết quả với sách.

## Dựng sách

Cần Python 3 và Node.js. Chạy từ thư mục gốc của kho mã.

```sh
python3 build.py
python3 -m http.server 3000 --bind 127.0.0.1 --directory public
```

- Mở [bản web cục bộ](http://127.0.0.1:3000/) hoặc lưu tệp `Mo-phong.html` để học ngoại tuyến. Trang đầu của bản web chưa tải gói bài hay thư viện 3D. Khi mở thẳng một bài, bản web tải song song nhóm bài và tệp chương. Ví dụ tính tay và tình huống thử đi theo bài. Đồ án đi cùng từ điển của chương. Bài 2D mở được khi chưa tải Three.js. Khi cần 3D, sách chỉ tải một gói phù hợp với khả năng WebGL của trình duyệt. Mỗi phòng thực hành có tệp riêng. Bản HTML nhúng các tài nguyên cốt lõi, kể cả SQLite.
- Muốn tra bài khi không có mạng, chạy thêm `node scripts/offline-catalog.cjs`. Đặt `Muc-luc.html` cạnh `Mo-phong.html` rồi mở mục lục bằng trình duyệt. Có thể tìm bằng tên không dấu hoặc mã như `#bai-673` và `#thu-suc-673`.
- Miễn phí, không cần khóa API. Ảnh, câu nhập, truy vấn và khóa thử được xử lý trong trình duyệt. Dùng dữ liệu mẫu. Phòng SQL dùng một kết nối SQLite trong bộ nhớ qua [sql.js](src/vendor/README.md). Các tình huống giao dịch đồng thời và MVCC có mô phỏng riêng. Web Crypto cần môi trường an toàn như HTTPS hoặc localhost.
- **Phòng AI** ở `#phong-ai` có 75 mẫu chạy sẵn. Thử `Pancake Sort [6, 2, 8, 3, 5]`, kiểm tra bản nháp rồi chọn **Dựng mô phỏng**.
- AI cục bộ là tùy chọn. **Nhẹ** dùng Qwen2.5 Coder 0.5B, cả gói khoảng 502 MB. **Tốt hơn** dùng bản 1.5B, khoảng 1,13 GB. Đọc dung lượng rồi xác nhận hoặc chọn **Quay lại**. Nếu trình duyệt có AI riêng, dung lượng tải thêm có thể chưa xác định. Trong **Tùy chọn thiết bị** có thể đổi bộ xử lý. Hãy kiểm tra câu trả lời bằng ví dụ nhỏ.

## Kiểm tra khi sửa sách

Sau khi dựng sách, có thể chạy `node scripts/device-check.cjs` để tạo tệp `Do-do-muot.html`. Mở riêng tệp này trên máy muốn thử, chọn **Chạy 3 lượt** hoặc **Tự bấm 8 bước** ở bài 17. Xem [cách so sánh hai phiên bản trên cùng máy và đọc số đo](KIEM-THU.md#đo-ngay-trên-thiết-bị). Bản thử không ghi tiến độ học. Mở [trang đối chiếu độ mượt](Doi-chieu-do-muot.html) trên máy để đọc hai tệp JSON cùng cách đo.

```sh
python3 build.py
node tests/validate.js
node tests/lab.cjs
node tests/lab-runtime.cjs
```

Khi đổi tên bài, nhóm hoặc thứ tự, dựng lại sách rồi chạy `node scripts/catalog.cjs` để cập nhật [Mục lục](Muc-luc.md). Lệnh `node scripts/catalog.cjs --check` kiểm tra độ khớp và cũng được gọi trong `tests/validate.js`. Xem [hướng dẫn kiểm thử](KIEM-THU.md) để chạy trên trình duyệt.
