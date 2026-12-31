# Lần đầu mở sách và theo dõi mô phỏng

Đối chiếu báo cáo dùng thử ngày 29/12/2026 với [bản nền 768 bài `0e59cda`](https://github.com/KhaiNguyen54/tin-hoc-truc-quan/commit/0e59cdad87966e194fff00d1df4a70cf42483718). [Bản ứng dụng đã đo `f1da73d`](https://github.com/KhaiNguyen54/tin-hoc-truc-quan/commit/f1da73dc1a5d33a59ac6255cae385d008aafb9be) trên nhánh `feature/trai-nghiem-hoc-768` giữ mã liên kết, thứ tự chương, tiến độ cũ và sáu phòng thực hành.

Người mới có thể chọn lộ trình ngay từ bìa. Khi chạy bài trên điện thoại, mô hình, dòng mã hiện tại và nút Dừng cùng nằm trong tầm nhìn. Phần kiểm tra tự động đã bao quát bảy mục U1–U7. Phiếu ở cuối bài giúp quan sát xem người học có tự dùng được các tính năng này hay không.

**Kết quả hiệu năng.** P1 đạt trên máy tính. P2 và P3 vẫn cần xử lý ở cả hai kích thước. Khi mở bài, tác vụ dài nhất trên điện thoại giả lập còn tới 958 ms. [Xem số đo và giới hạn của từng phép thử](#tốc-độ-của-bài-17).

## Ba cách tự kiểm tra

1. Mở địa chỉ gốc trong một hồ sơ trình duyệt mới. Chọn **Học từ đầu**. Nút kế tiếp đi theo lộ trình 7 bài, bắt đầu với *Máy tính chuyển dữ liệu ra sao?* (mã 428). Về trang đầu bằng tên sách hoặc **Trang đầu**, rồi thử **Học tiếp**.
2. Ở **Tìm bài**, nhập `sap xep noi bot` và mở **Mã bài 17**. Trên điện thoại, chạm **Mô phỏng** rồi **Chạy**. Quan sát khi 5 và 1 đổi chỗ. Bấm **Dừng** để đối chiếu dòng mã tô vàng với hai cột. Thử kéo đổi một cột rồi chạy lại.
3. Mở `#bai-673`. Dung lượng 512 token trừ 96 token cố định còn 416 token. Sau khi dành 128 token để trả lời, 288 token đủ cho 3 đoạn, mỗi đoạn 80 token. Thử đặt cả giới hạn và phần dự trữ bằng 256. Lúc này cần thêm 96 token cho phần cố định. Trong hình, W là giới hạn, P là phần cố định, G là phần trả lời và R là số dư cho tài liệu. D là số token mỗi đoạn, k là số đoạn vừa chỗ.

## Thay đổi theo từng mục trong báo cáo

| Mục | Người học thấy gì | Cách kiểm tra |
|---|---|---|
| U1 | Dòng mã và số dòng nằm ngay dưới hình. Nút chạy và dừng bám đáy vùng mô phỏng. | Kiểm tra khi đang chạy, dừng, tiến, lùi, mở rộng, chỉnh mã hợp ngữ và chuyển sang 2D ở 390 × 664 và 320 × 568. Ở 480 × 320, dùng Tab để chọn dòng lệnh dài rồi dùng phím mũi tên để đọc tiếp. |
| U2 | **Học từ đầu**, **Tìm bài** và **Thử ngay** trên bìa. **Học tiếp** nhớ cả lộ trình hoặc chuyên đề nếu trình duyệt cho phép lưu. | Kiểm tra lần đầu, tải lại trang, nút quay lại, tìm khi bài cũ đang tải và trở về từ phòng thực hành. |
| U3 | 580 bước mặc định của 192 bài mở rộng có nhãn kết quả. Hình, lời giải thích và phần đọc bằng chữ dùng cùng đơn vị. Bài 673 ghi ký hiệu cạnh tên cột và giải thích ngay dưới hình. | Kiểm tra các tổ hợp đầu vào, gồm 28 cặp giới hạn và dự trữ ở bài 673, kể cả khi vượt giới hạn. Bài 655 chỉ đếm những mục bắt đầu bằng tiền tố đã nhập. |
| U4 | Chữ trên hai trang sách mặc định từ 13 px, mỗi chiều của nút và ô nhập từ 36 px ở 1366 × 768. Khi mở rộng mô phỏng, các nút xoay nằm dưới hình và phần dữ liệu cuộn riêng bên phải. | Duyệt 768 bài ở chế độ thường và mở rộng. Đo vùng bấm, phát hiện thuật ngữ bị che hoặc chồng lấn. Kiểm tra lời giải và phản hồi dự đoán sai rồi đúng. |
| U5 | Nút biểu tượng có gợi ý khi rê chuột. Tên môn đang chọn hiện trên điện thoại. | Kiểm tra cả cụm xoay, thu phóng và các thẻ môn học. |
| U6 | Hiển thị **Mã bài** ngay cạnh số thứ tự trong mục lục. | Bài ở vị trí 655 có mã 673. Bài ở vị trí 308 có mã 17. Tìm và mở bằng mã hoặc liên kết cũ. |
| U7 | Phòng AI ghi **Nhẹ** (khoảng 502 MB) và **Tốt hơn** (khoảng 1,13 GB). Có thể xem dung lượng rồi quay lại. | Chặn yêu cầu ra ngoài và giả lập API của trình duyệt. Xác nhận rằng chọn gói, đổi thiết bị và hủy chưa khởi tạo tải. Dung lượng AI tích hợp có thể do trình duyệt quyết định. |

## Hình chụp trước và sau

Trên điện thoại 390 × 664, hai ảnh cùng ở bước 1 của bài Sắp xếp nổi bọt. Hai cột 5 và 1 vẫn đang được so sánh. Dòng 3 bên dưới cho biết điều kiện để đổi chỗ.

| Trước | Sau |
| --- | --- |
| ![Cần cuộn lên phần đầu bài để đọc câu lệnh](docs/trai-nghiem/dien-thoai-truoc.jpg) | ![Dòng 3 xuất hiện bên dưới hai cột, các nút ở đáy màn hình](docs/trai-nghiem/dien-thoai-sau.jpg) |

<details>
<summary>Xem thêm hai cặp ảnh trên máy tính 1366 × 768</summary>

Chọn từng ảnh để xem đủ kích thước. Hàng đầu là bài 17, khi chưa bắt đầu chạy. Hàng dưới là bài 597 sau khi mở rộng và tới bước 1. Trước đây ba thanh trượt làm hàng nút bị đẩy xuống ngoài khung.

| Trước | Sau |
| --- | --- |
| ![Bài 17 với bóng đổ động và nút nhỏ](docs/trai-nghiem/may-tinh-truoc.jpg) | ![Bài 17 với chữ lớn hơn, mã bài và bóng tĩnh](docs/trai-nghiem/may-tinh-sau.jpg) |
| ![Cửa sổ mở rộng phải cuộn xuống để điều khiển](docs/trai-nghiem/mo-rong-truoc.jpg) | ![Nút xoay và nút chạy cùng nằm dưới mô hình](docs/trai-nghiem/mo-rong-sau.jpg) |

</details>

## Tốc độ của bài 17

Mục tiêu là 17 ms cho trung vị khi xoay và lật trang trên máy tính, p95 dưới 50 ms khi đổi bước và không có tác vụ quá 200 ms. Đơn vị trong bảng là mili giây mỗi khung hình. Mỗi ô ghi **trung vị / p95**. p95 bằng 50 nghĩa là ít nhất 95% khoảng cách giữa hai lần gọi `requestAnimationFrame` không quá 50 ms. Hai bản được đo lại trên cùng máy Linux có hạn mức xử lý tương đương hai lõi CPU. Máy thử khác với môi trường của báo cáo ngày 29/12 nên cần so các cột trong cùng một bảng.

| Thao tác | Máy tính trước | Máy tính sau | Điện thoại trước | Điện thoại sau |
| --- | ---: | ---: | ---: | ---: |
| Từng bước | 33,3 / 116,7 | 16,7 / 50 | 16,7 / 83,4 | 16,7 / 83,3 |
| Xoay 3D | 33,4 / 83,3 | 16,7 / 16,8 | 16,7 / 66,6 | 16,7 / 33,4 |
| Lật trang | 50 / 183,3 | 16,8 / 66,6 | 16,7 / 183,3 | 16,7 / 66,7 |

Chromium 156, WebGL tắt, chuyển động bật, ba lượt luân phiên mỗi bản. Máy tính 1366 × 768. Điện thoại giả lập 390 × 664, tỉ lệ điểm ảnh 2, CPU chậm 4 lần. Mỗi lượt dùng chuột bấm **Từng bước** 8 lần, kéo 42 nhịp để xoay và dùng bàn phím lật sang bài kế rồi quay lại. Bảng dùng trung vị của từng chỉ số qua ba lượt. Khoảng cách khung hình khác với thời gian phản hồi của một lần bấm.

- **P1.** Bỏ bộ lọc đổ bóng động trên cả cuốn sách và canvas. Giữ bóng tĩnh ở bìa và các lớp giấy. Trên máy tính, sách vẫn lật từng trang. Trên điện thoại, nội dung trượt nhẹ theo hướng chuyển bài để không phải xoay cả cột dài. Tùy chọn giảm chuyển động tắt cả hai hiệu ứng.
- **P2.** Dùng lại bệ, màu và bộ đệm độ sâu nếu góc nhìn không đổi. Giới hạn bộ nhớ đệm cho phần đế vẫn là 2,16 MB trên điện thoại và ở chế độ Nhẹ. Mô hình trên máy tính có thể giữ tối đa 4 MiB để tránh vẽ lại phần cố định. Trong 68 bước của bốn bài sắp xếp trên mỗi thiết bị, có 16 bước chỉ cần cập nhật chữ và số liệu. Cả 68 hình đều khớp từng điểm ảnh với lần dựng lại độc lập.
- **P3.** Hoãn thư viện 3D cho tới khi cần, chọn gói theo khả năng WebGL, tránh dàn trang điều khiển khi sách còn đóng và chia các bước khởi tạo. Bìa và bài học được nhận diện ngay từ liên kết có thể tải sớm ba tệp phông chữ. Khi trình duyệt bật tiết kiệm dữ liệu, sách bỏ qua gợi ý này. Phiên bản ngoại tuyến nhúng sẵn cả hai chế độ trong một thư viện.

| Thiết bị và bản | Mở bài | Từng bước | Xoay 3D | Lật trang | Cả lượt¹ | Cao nhất |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Máy tính trước | 1021 | 76 | 106 | 180 | 695 | 1021 |
| Máy tính sau | 360 | 150 | 94 | 170 | 214 | 360 |
| Điện thoại trước | 1159 | 476 | 187 | 327 | 1150 | 1159 |
| Điện thoại sau | 958 | 253 | 90 | 322 | 786 | 958 |

¹ Cột **Cả lượt** là trung vị của ba giá trị lớn nhất theo lượt. Các cột còn lại là cực đại quan sát được, tính bằng ms. Dấu gạch ngang nghĩa là Long Tasks API không ghi nhận tác vụ từ 50 ms trong giai đoạn đó. Cột **Cao nhất** tính cả lúc trình duyệt khởi tạo và khoảng giữa các thao tác.

**P1 đạt trên máy tính.** Trung vị khi xoay giảm từ 33,4 xuống 16,7 ms và khi lật trang từ 50 xuống 16,8 ms. Nhóm khung chậm khi lật trang vẫn có p95 là 66,6 ms.

**P2 chưa đạt ngưỡng dưới 50 ms.** Khi bấm Từng bước, p95 trên máy tính giảm từ 116,7 xuống 50,0 ms. Ba lượt đo của bản mới lần lượt là 16,8, 50,0 và 50,0 ms. Trên điện thoại giả lập, p95 thay đổi từ 83,4 xuống 83,3 ms. Chênh lệch 0,1 ms quá nhỏ để kết luận có cải thiện trên điện thoại.

**P3 chưa đạt ngưỡng 200 ms.** Ở cả hai cỡ màn hình, tác vụ dài nhất xuất hiện khi mở bài. Đỉnh quan sát trên máy tính giảm từ 1.021 xuống 360 ms và trên điện thoại từ 1.159 xuống 958 ms. Khi đã mở bài, điện thoại vẫn ghi nhận tác vụ 253 ms lúc chuyển bước và 322 ms lúc lật trang. Trên máy tính, tác vụ chuyển bước dài nhất tăng từ 76 lên 150 ms, dù p95 khung hình giảm.

**Nguồn gây chậm.** Trong một lượt ghi riêng bằng Chrome DevTools trên điện thoại giả lập, trình duyệt mất khoảng 576 ms để tính bố cục và 250 ms để vẽ trong một tác vụ khi mở bài. Hàm dựng hình 3D lần đầu chiếm khoảng 394 ms ở một tác vụ khác. Khi chuyển bước và lật trang, trình duyệt vẫn phải tính bố cục và vẽ sau khi xử lý sự kiện. Việc ghi hồ sơ có thể làm chậm máy, nên các bảng so sánh dùng những lượt chạy không bật trình ghi.

Có thể [ghi lại các giai đoạn bằng Chrome DevTools](KIEM-THU.md#xem-các-tác-vụ-dài-trong-chrome-devtools) để xác định tác vụ chậm trên thiết bị khác.

### Chạm nút Từng bước trên điện thoại giả lập

Mỗi bản chạy trọn bài Sắp xếp nổi bọt ba lần bằng thao tác chạm ở 390 × 664, CPU chậm 4 lần. Mỗi lần chạy có 27 bước. Bảng ghi thời gian trung vị theo mili giây, tính từ khi nút nhận được sự kiện nhấn.

| Bước | Lần chạm mỗi bản | Xử lý nút · trước | Xử lý nút · sau | Đến khung 2 · trước | Đến khung 2 · sau |
| --- | ---: | ---: | ---: | ---: | ---: |
| So sánh | 30 | 72,1 | 4,2 | 130,2 | 56,9 |
| Đổi chỗ | 12 | 66,5 | 30,4 | 113,8 | 91,2 |
| Chuyển cặp hoặc kết thúc lượt | 39 | 81 | 27,7 | 140,9 | 80,3 |

“Xử lý nút” đo đến khi hàm xử lý đồng bộ kết thúc. “Đến khung 2” đo đến lần gọi requestAnimationFrame thứ hai, gồm cả thời gian xử lý nút. Lúc này trình duyệt đã có cơ hội vẽ lại. Thời điểm hình mới xuất hiện trên màn hình còn tùy thiết bị. P2 vẫn dựa trên p95 trong bảng đầu tiên.

## Đường truyền hạn chế

| Điểm đến | Trước (s) | Sau (s) | Trước (KB) | Sau (KB) |
| --- | ---: | ---: | ---: | ---: |
| Trang đầu | 2,42 | 1,54 | 544 | 333 |
| Bài 17 | 2,34 | 1,90 | 544 | 425 |
| Bài 616 | 1,77 | 1,81 | 337 | 347 |
| Bài 673 qua chuyên đề | 1,58 | 1,69 | 341 | 350 |
| Phòng Toán | 1,72 | 1,51 | 328 | 302 |
| Phòng AI | 2,26 | 1,77 | 597 | 479 |

Phép thử này dùng hồ sơ mới, Chromium 390 × 844, tốc độ 3,2 Mb/s, độ trễ 140 ms và gzip mức 6. Ở đường dẫn gốc, bản nền tự mở bài 17. Bản mới hiện trang bắt đầu. Dòng **Bài 17** so sánh cùng một đích học tập. Mỗi hàng ghi trung vị của bảy lượt cho mỗi bản. Thứ tự hai bản được đảo sau mỗi vòng để giảm tác động của dao động tốc độ máy thử.

Ở bài 17, bảy lượt mở bản mới dao động từ 1,647 đến 2,549 giây, bản nền từ 1,943 đến 3,708 giây. Bản mới mở nhanh hơn trong 6/7 cặp đo. Hai bài 2D là 616 và 673 tăng khoảng 10 KB mỗi bài. Trung vị thời gian mở bài 616 tăng 31 ms. Với bài 673 mở qua chuyên đề, mức tăng là 107 ms. Số đo chỉ mô tả các lượt thử này.

## Phạm vi xác minh

- Đã kiểm tra 768 bài ở 1366 × 768 và 360 × 740. Ở cả 390 × 664 và 320 × 568, dòng mã dưới hình khớp với đoạn mã đầy đủ và số liệu đúng trong cả 6.074 bước mặc định. Hình, dòng mã và nút điều khiển cùng nằm trong màn hình sau khi mở vùng mô phỏng.
- Trong cửa sổ mô phỏng mở rộng trên laptop 1366 × 768, trước khi sửa có 14 trong 31 bài mẫu bị khuất một phần hoặc toàn bộ thanh điều khiển. Sau khi sửa, 768 bài đều qua kiểm tra khi mở, khi cuộn cột dữ liệu, ở giữa bài và ở bước cuối. Với chữ lớn tại 941 × 551, 31 bài mẫu qua kiểm tra trên cả ba trình duyệt. Ở bài 597, phím End cuộn cột bên phải, Enter trên nút Từng bước chuyển sang bước 1 và Escape đưa tiêu điểm về nút phóng to.
- Từ bìa sách, kịch bản chạm tìm “sap xep noi bot”, chọn dự đoán sai, xem giải thích, chạy hết 27 bước ở tốc độ 2× rồi trả lời lại và về bìa. Dãy 5, 1, 4, 2, 8 thành 1, 2, 4, 5, 8 sau 10 lần so sánh và 4 lần đổi chỗ.
- Ở bài 673, kiểm tra cả ba bước với từng cặp trong 28 cặp giới hạn và dự trữ. Trên cả ba trình duyệt, thanh điều khiển không che lời giải thích ở 320 × 568.
- Kiểm tra nội dung trên 7.757 bộ dữ liệu, gồm 58.999 khung mô phỏng. Với phần mở rộng, kiểm thêm 85.659 tổ hợp đầu vào ở 191 bài và toàn bộ 16.777.216 màu của bài chuyển đổi RGB. Đối chiếu tên, thứ tự tương đối, liên kết cũ và tiến độ của 576 bài gốc.
- Gói 3D tải theo nhu cầu giảm từ 178.423 byte xuống 49.951 byte khi vẽ bằng CPU hoặc 135.345 byte khi dùng WebGL, tính sau nén gzip mức 6. Bìa sách và các bài 2D mở trực tiếp không tải gói 3D.
- Đối chiếu hình vẽ bằng CPU với bản nền ở 120 tổ hợp mô hình, góc nhìn và kích thước. Số khối 3D và nội dung nhãn giữ nguyên. Tổng cộng 1.096 trên 29.116.004 điểm ảnh khác màu hoặc độ trong suốt. Tỉ lệ khác biệt lớn nhất trên từng hình là 0,00888%. Trong bản mới, 36 góc nhìn khi dùng bộ đệm khớp từng điểm ảnh với hình dựng mới.
- Thử bìa, tìm kiếm, học tiếp, điều khiển mô phỏng, xác nhận tải AI và bản ngoại tuyến trên Chromium, WebKit và Firefox. Mục lục có 768 cặp liên kết bài học và đề. Thử sáu phòng thực hành và kiểm tra 75 ví dụ AI có sẵn qua 4.188 lượt chạy. Mọi lần thử xác nhận tải mô hình đều chặn yêu cầu ra ngoài.
- Quét 294 trạng thái ở 6 kích thước bằng axe-core 4.14.1. Không phát hiện vi phạm trong các quy tắc đã chạy. Đã thử điều hướng bằng bàn phím, chặn lưu trữ, mất WebGL và khôi phục.
- Trên điện thoại giả lập ở chế độ Nhẹ, hai lượt chạy liên tục hơn 15 phút đã mở 589 lượt bài bằng CPU và 217 lượt bằng WebGL. Mỗi vòng đi qua 31 bài, đổi giữa chiều dọc và chiều ngang. Trên máy tính giả lập, thử thêm 186 lượt bài bằng CPU trong 5 phút, luân phiên giữa 1366 × 768 và 1440 × 900. Ba phép thử không ghi nhận lỗi JavaScript hoặc mất ngữ cảnh WebGL. Giới hạn 128 MiB chỉ áp dụng cho vùng bộ nhớ cũ của V8. Các phép đo này chưa đánh giá được bộ nhớ toàn thiết bị.

Các thông số trên đến từ trình duyệt tự động. Thiết bị cầm tay thật, Safari trên iPhone, VoiceOver, TalkBack và việc tải trọng số AI thật vẫn cần kiểm tra riêng. Có thể dùng [phiếu quan sát](Phieu-thu-nguoi-moi.html) khi mời 3–5 người mới dùng thử. Không tự gợi ý vị trí nút. Ghi riêng trường hợp mở bằng lối tắt **Thử ngay** để tránh nhầm với việc tự tìm bài.

Xem [số đo từng lượt ở dạng JSON](docs/trai-nghiem/so-do.json), [cách dựng lại, điều kiện đo và lệnh kiểm thử](KIEM-THU.md) cùng [danh sách cần xác minh trên thiết bị](VIEC-CAN-TIEP-TUC.md).
