# Lần đầu mở sách và theo dõi mô phỏng

Đối chiếu báo cáo dùng thử ngày 29/12/2026 với [bản nền 768 bài `0e59cda`](https://github.com/KhaiNguyen54/tin-hoc-truc-quan/commit/0e59cdad87966e194fff00d1df4a70cf42483718). [Bản ứng dụng đã đo `31345b0`](https://github.com/KhaiNguyen54/tin-hoc-truc-quan/commit/31345b0c9e7136552e54e08df4048965b8a0a306) trên nhánh `feature/trai-nghiem-hoc-768` giữ mã liên kết, thứ tự chương, tiến độ cũ và sáu phòng thực hành.

Người mới có thể chọn lộ trình ngay từ bìa. Khi chạy bài trên điện thoại, mô hình, dòng mã hiện tại và nút Dừng cùng nằm trong tầm nhìn. Phần kiểm tra tự động đã bao quát bảy mục U1–U7. Phiếu ở cuối bài giúp quan sát xem người học có tự dùng được các tính năng này hay không.

**Kết quả hiệu năng.** Trên máy tính, xoay và lật trang đạt trung vị 16,7 ms (P1). Khi đổi bước, p95 đạt ngưỡng trên máy tính nhưng còn 66,6 ms trên điện thoại giả lập (P2). Cả hai vẫn có tác vụ quá 200 ms (P3). [Xem số đo và giới hạn của từng phép thử](#tốc-độ-của-bài-17).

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
| U5 | Nút biểu tượng có gợi ý khi rê chuột. Trên điện thoại, tên môn hiện ở đầu trang, **Lùi** và **Từng bước** có chữ ngay trên nút. | Đo cả khung chữ và vùng bấm ở 16 kích thước, khi chạy, dừng và chạy lại. Thử cả cụm xoay, thu phóng và các thẻ môn học. |
| U6 | Hiển thị **Mã bài** ngay cạnh số thứ tự trong mục lục. | Bài ở vị trí 655 có mã 673. Bài ở vị trí 308 có mã 17. Tìm và mở bằng mã hoặc liên kết cũ. |
| U7 | Phòng AI ghi **Nhẹ** (khoảng 502 MB) và **Tốt hơn** (khoảng 1,13 GB). Có thể xem dung lượng rồi quay lại. | Chặn yêu cầu ra ngoài và giả lập API của trình duyệt. Xác nhận rằng chọn gói, đổi thiết bị và hủy chưa khởi tạo tải. Dung lượng AI tích hợp có thể do trình duyệt quyết định. |

## Hình chụp trước và sau

Trên điện thoại 390 × 664, hai ảnh cùng ở bước 1 của bài Sắp xếp nổi bọt. Hai cột 5 và 1 vẫn đang được so sánh. Dòng 3 bên dưới cho biết điều kiện để đổi chỗ.

| Trước | Sau |
| --- | --- |
| ![Cần cuộn lên phần đầu bài để đọc câu lệnh](docs/trai-nghiem/dien-thoai-truoc.jpg) | ![Dòng 3 xuất hiện bên dưới hai cột, các nút ở đáy màn hình](docs/trai-nghiem/dien-thoai-sau.jpg) |

<details>
<summary>Xem thêm ba cặp ảnh trên máy tính 1366 × 768</summary>

Chọn từng ảnh để xem đủ kích thước. Hàng đầu là bài 17 khi chưa bắt đầu chạy. Hàng giữa chụp khi lật từ bài 17 sang bài 289, cùng dừng ở 31% thời lượng. Hàng cuối là bài 597 sau khi mở rộng và tới bước 1. Trước đây ba thanh trượt làm hàng nút bị đẩy xuống ngoài khung.

| Trước | Sau |
| --- | --- |
| ![Bài 17 với bóng đổ động và nút nhỏ](docs/trai-nghiem/may-tinh-truoc.jpg) | ![Bài 17 với chữ lớn hơn, mã bài và bóng tĩnh](docs/trai-nghiem/may-tinh-sau.jpg) |
| ![Mép trang lật lên trên màn hình và che tên sách](docs/trai-nghiem/lat-trang-truoc.jpg) | ![Mép giấy đi dưới tên sách và bên trên nút điều hướng](docs/trai-nghiem/lat-trang-sau.jpg) |
| ![Cửa sổ mở rộng phải cuộn xuống để điều khiển](docs/trai-nghiem/mo-rong-truoc.jpg) | ![Nút xoay và nút chạy cùng nằm dưới mô hình](docs/trai-nghiem/mo-rong-sau.jpg) |

</details>

## Tốc độ của bài 17

Mục tiêu là 17 ms cho trung vị khi xoay và lật trang trên máy tính, p95 dưới 50 ms khi đổi bước và không có tác vụ quá 200 ms. Đơn vị trong bảng là mili giây mỗi khung hình. Mỗi ô ghi **trung vị / p95**. p95 bằng 50 nghĩa là ít nhất 95% khoảng cách giữa hai lần gọi `requestAnimationFrame` không quá 50 ms. Hai bản được đo lại trên cùng máy Linux có hạn mức xử lý tương đương hai lõi CPU. Máy thử khác với môi trường của báo cáo ngày 29/12 nên cần so các cột trong cùng một bảng.

| Thao tác | Máy tính trước | Máy tính sau | Điện thoại trước | Điện thoại sau |
| --- | ---: | ---: | ---: | ---: |
| Từng bước | 33,3 / 100 | 16,7 / 33,3 | 16,7 / 66,7 | 16,7 / 66,6 |
| Xoay 3D | 66,6 / 133,2 | 16,7 / 33,2 | 16,7 / 66,7 | 16,7 / 33,3 |
| Lật trang | 50 / 199,9 | 16,7 / 116,6 | 16,7 / 133,4 | 16,7 / 116,7 |

Chromium 156, WebGL tắt, chuyển động bật, ba lượt luân phiên mỗi bản. Máy tính 1366 × 768. Điện thoại giả lập 390 × 664, tỉ lệ điểm ảnh 2, CPU chậm 4 lần. Mỗi lượt dùng chuột bấm **Từng bước** 8 lần, kéo 42 nhịp để xoay và dùng bàn phím lật sang bài kế rồi quay lại. Bảng dùng trung vị của từng chỉ số qua ba lượt. Khoảng cách khung hình khác với thời gian phản hồi của một lần bấm.

- **P1.** Bỏ bộ lọc đổ bóng động trên cả cuốn sách và canvas. Giữ bóng tĩnh ở bìa và các lớp giấy. Trên máy tính, hai mặt giấy xoay quanh gáy. Giảm độ nghiêng từ 2,2° xuống 1,4° và bỏ phép chiếu phối cảnh để mép giấy không phóng to che tên sách và các nút. Trên điện thoại, nội dung trượt nhẹ theo hướng chuyển bài để không phải xoay cả cột dài. Tùy chọn giảm chuyển động tắt cả hai hiệu ứng.
- **P2.** Dùng lại bệ, màu và bộ đệm độ sâu nếu góc nhìn không đổi. Giới hạn bộ nhớ đệm cho phần đế vẫn là 2,16 MB trên điện thoại và ở chế độ Nhẹ. Mô hình trên máy tính có thể giữ tối đa 4 MiB để tránh vẽ lại phần cố định. Trong 68 bước của bốn bài sắp xếp trên mỗi thiết bị, có 16 bước chỉ cần cập nhật chữ và số liệu. Cả 68 hình đều khớp từng điểm ảnh với lần dựng lại độc lập. Khi thay số bước, sách giữ lại nút văn bản và chỉ thay nội dung. Tên nút dành cho trình đọc màn hình vẫn có số bước, còn gợi ý rê chuột chỉ mô tả hành động. Câu đọc và chữ trên hình được kiểm tra riêng để tránh đọc lặp công thức.
- **P3.** Hoãn thư viện 3D cho tới khi cần, chọn gói theo khả năng WebGL, tránh dàn trang điều khiển khi sách còn đóng và chia các bước khởi tạo. Bìa và bài học được nhận diện ngay từ liên kết có thể tải sớm ba tệp phông chữ. Khi trình duyệt bật tiết kiệm dữ liệu, sách bỏ qua gợi ý này. Phiên bản ngoại tuyến nhúng sẵn cả hai chế độ trong một thư viện.

| Thiết bị và bản | Mở bài | Từng bước | Xoay 3D | Lật trang | Cả lượt¹ | Cao nhất |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Máy tính trước | 1000 | 108 | 92 | 253 | 891 | 1000 |
| Máy tính sau | 310 | 61 | 100 | 389 | 310 | 389 |
| Điện thoại trước | 1713 | 403 | 201 | 364 | 916 | 1713 |
| Điện thoại sau | 681 | 205 | 149 | 530 | 530 | 681 |

¹ Cột **Cả lượt** là trung vị của ba giá trị lớn nhất theo lượt. Các cột còn lại là cực đại quan sát được, tính bằng ms. Dấu gạch ngang nghĩa là Long Tasks API không ghi nhận tác vụ từ 50 ms trong giai đoạn đó. Cột **Cao nhất** tính cả lúc trình duyệt khởi tạo và khoảng giữa các thao tác.

**P1 đạt trên máy tính.** Khi xoay, trung vị giảm từ 66,6 xuống 16,7 ms. Khi lật trang, trung vị giảm từ 50,0 xuống 16,7 ms. Trong cả ba lượt của bản mới, mỗi thao tác đều có trung vị 16,7 ms. Lật trang vẫn có những khung chậm, với p95 là 116,6 ms.

**Đo riêng góc lật.** Trong năm cặp đo bổ sung với cùng mã ứng dụng trước và sau khi sửa kiểu hiển thị của mặt giấy, trung vị khi lật đều là 16,7 ms. p95 lần lượt là 66,7 và 66,6 ms. Thay đổi này giúp người đọc nhìn thấy tên sách suốt lượt lật. Chênh lệch 0,1 ms chưa đủ để kết luận lật nhanh hơn nhờ góc mới.

**P2 đạt trên máy tính, còn thiếu trên điện thoại.** Khi bấm Từng bước, p95 trên máy tính giảm từ 100,0 xuống 33,3 ms. Trên điện thoại giả lập, p95 thay đổi từ 66,7 thành 66,6 ms. Ba lượt của bản mới lần lượt có p95 là 66,6, 50,0 và 99,9 ms. Chưa lượt nào dưới 50 ms.

**P3 chưa đạt ngưỡng 200 ms.** Tác vụ dài nhất trên máy tính giảm từ 1.000 xuống 389 ms và trên điện thoại từ 1.713 xuống 681 ms. Đỉnh của bản mới xuất hiện khi lật trang trên máy tính và khi mở bài trên điện thoại. Riêng lúc lật trang, tác vụ dài nhất tăng từ 253 lên 389 ms trên máy tính và từ 364 lên 530 ms trên điện thoại. Khi đổi bước trên điện thoại, đỉnh giảm từ 403 xuống 205 ms.

**Vì sao còn khựng?** Một lượt ghi riêng bằng Chrome DevTools trên điện thoại giả lập cho thấy ba tác vụ đáng chú ý khi mở bài. Trong một tác vụ 581 ms có thao tác chuẩn bị tải trước và khởi tạo ngữ cảnh trình duyệt. Một tác vụ khác dành khoảng 533 ms để tính bố cục. Lần gọi hàm vẽ đầu tiên kéo dài khoảng 396 ms, trong đó trình duyệt có ghi nhận thu gom bộ nhớ. Khi lật trang, một tác vụ 223 ms cũng chứa cả tính bố cục và vẽ. Các sự kiện lồng nhau nên không cộng các thời lượng con. Tệp JSON có danh sách tác vụ của lần ghi này. Các bảng so sánh dùng những lượt chạy không bật trình ghi.

Có thể [ghi lại các giai đoạn bằng Chrome DevTools](KIEM-THU.md#xem-các-tác-vụ-dài-trong-chrome-devtools) để xác định tác vụ chậm trên thiết bị khác.

### Chạm nút Từng bước trên điện thoại giả lập

Mỗi bản chạy trọn bài Sắp xếp nổi bọt ba lần bằng thao tác chạm ở 390 × 664, CPU chậm 4 lần. Mỗi lần chạy có 27 bước. Bảng ghi thời gian trung vị theo mili giây, tính từ khi nút nhận được sự kiện nhấn.

| Bước | Lần chạm mỗi bản | Xử lý nút · trước | Xử lý nút · sau | Đến khung 2 · trước | Đến khung 2 · sau |
| --- | ---: | ---: | ---: | ---: | ---: |
| So sánh | 30 | 65,6 | 3,8 | 113,9 | 45,6 |
| Đổi chỗ | 12 | 62,7 | 24,4 | 123 | 72,6 |
| Chuyển cặp hoặc kết thúc lượt | 39 | 64,7 | 25,2 | 117,9 | 81 |

“Xử lý nút” đo đến khi hàm xử lý đồng bộ kết thúc. “Đến khung 2” đo đến lần gọi requestAnimationFrame thứ hai, gồm cả thời gian xử lý nút. Lúc này trình duyệt đã có cơ hội vẽ lại. Thời điểm hình mới xuất hiện trên màn hình còn tùy thiết bị. P2 vẫn dựa trên p95 trong bảng đầu tiên.

### Thử trên máy đang dùng

Mở `Do-do-muot.html` trong gói bàn giao hoặc [tạo tệp đo sau khi dựng sách](KIEM-THU.md#đo-ngay-trên-thiết-bị). Mở `Do-do-muot-truoc.html` trên cùng máy để đối chiếu với bản `0e59cda`. Mã dưới tên bài trùng với mã trong tên tệp kết quả. **Chạy 3 lượt** đo khoảng cách giữa các khung hình. **Tự bấm 8 bước** ghi thời gian xử lý và đến khung thứ hai cho từng lần bấm ở bài 17. Có thể mở bảng chi tiết và lưu số đo dưới dạng JSON. Tệp này không ghi tiến độ học. Dùng [trang đối chiếu độ mượt](Doi-chieu-do-muot.html) để so hai tệp JSON cùng cách đo. Trang đọc các lượt, kiểm tra cấu hình và tính chênh lệch ngay trên thiết bị. Thời gian mở tệp ngoại tuyến bao gồm cả việc đọc toàn bộ sách, nên chỉ so với các lần đo bằng cùng cách này.

## Đường truyền hạn chế

| Điểm đến | Trước (s) | Sau (s) | Trước (KB) | Sau (KB) |
| --- | ---: | ---: | ---: | ---: |
| Trang đầu | 2,277 | 1,587 | 544 | 290 |
| Bài 17 | 2,154 | 1,755 | 544 | 386 |
| Bài 616 | 1,559 | 1,702 | 337 | 305 |
| Bài 673 qua chuyên đề | 1,680 | 1,580 | 341 | 310 |
| Phòng Toán | 1,548 | 1,417 | 328 | 259 |
| Phòng AI | 2,230 | 1,651 | 597 | 436 |

Phép thử này dùng hồ sơ mới, Chromium 390 × 844, tốc độ 3,2 Mb/s, độ trễ 140 ms và gzip mức 6. Ở đường dẫn gốc, bản nền tự mở bài 17. Bản mới hiện trang bắt đầu. Dòng **Bài 17** so sánh cùng một đích học tập. Mỗi hàng ghi trung vị của bảy lượt cho mỗi bản. Thứ tự hai bản được đảo sau mỗi vòng để giảm tác động của dao động tốc độ máy thử.

Bài 17 tải ít hơn 159 KB, mở nhanh hơn trong 7/7 cặp đo. Trung vị thời gian mở giảm 399 ms. Thời gian mở dao động từ 1,935 đến 2,426 giây ở bản nền và từ 1,625 đến 2,249 giây ở bản mới. Bài 616 tải ít hơn 32 KB, mở nhanh hơn trong 2/7 cặp đo. Trung vị thời gian mở tăng 143 ms. Bài 673 qua chuyên đề tải ít hơn 31 KB, mở nhanh hơn trong 4/7 cặp đo. Trung vị thời gian mở giảm 100 ms. Các số đo chỉ mô tả bảy lượt của mỗi bản trên mạng giả lập.

### Đo lại bài 616 trên cùng đường truyền giả lập

Thời gian chờ của bài 616 dao động. Ở lần thử trước với bản 8ad5874, thời gian mở giảm 84 ms và nhanh hơn trong 5/7 cặp. Với bản hiện tại, bảng trên cho thấy thời gian mở tăng 143 ms.

Khi đo riêng bài này thêm 15 cặp, trung vị của từng nhóm giảm từ 1,743 xuống 1,550 giây. So từng cặp, bản mới nhanh hơn trong 8/15 cặp. Trung vị của các chênh lệch theo cặp là 45 ms theo hướng nhanh hơn. Hai cách lấy trung vị trả lời hai câu hỏi khác nhau.

Từ khi nhận xong ba tệp JavaScript đến khi thấy mô phỏng và bộ đếm bước, trung vị thời gian chờ giảm từ 464 xuống 378 ms. Bản mới nhận ít hơn 32.489 byte ở mỗi lượt. Cần đo thêm trên thiết bị thật để biết người học có chờ ít hơn một cách ổn định hay không.

### Dữ liệu cần tải khi mở một bài

Khi mở thẳng một bài, trình duyệt nhận trang HTML, mã dùng chung, một gói bài và một tệp chương. So với 0e59cda, bốn tệp này sau nén giảm từ 20.442 đến 24.704 byte ở cả 768 đường dẫn. Trung vị giảm 23.095 byte. Phép tính này tách riêng phông chữ, ảnh và bộ dựng 3D. Riêng vân giấy giảm từ 40.891 xuống 32.949 byte. Màu và độ trong suốt từng điểm ảnh giữ nguyên.

Trong lần so riêng f30f188 với 21b7b35, 94 ví dụ tính tay, 74 tình huống thay dữ liệu và 156 đồ án chuyển sang 59 gói bài và 10 tệp chương có sẵn. Mã dùng chung giảm từ 151.407 xuống 115.870 byte sau nén. Khi cộng cả phần chuyển đi, mỗi liên kết vẫn tiết kiệm từ 30.205 đến 34.717 byte. Sách ngoại tuyến vẫn chứa tất cả nội dung.

Ở phép đo riêng này, bài 17 mở nhanh hơn trong 6/7 cặp, trung vị giảm từ 2,293 xuống 1,978 giây. Bài 673 cũng nhanh hơn trong 6/7 cặp, nhưng trung vị từng nhóm tăng từ 1,727 lên 1,818 giây. Cặp đầu tăng 246 ms. Xét chênh lệch trong từng cặp, trung vị lại giảm 118 ms. Có thể khẳng định lượng tải giảm. Thời gian chờ còn dao động.

[Đo lại dung lượng từng mã bài](KIEM-THU.md#thời-gian-mở-sách) hoặc [đối chiếu ví dụ và đồ án với bản trước](KIEM-THU.md#kiểm-tra-ví-dụ-và-đồ-án-sau-khi-đổi-nhóm-bài). Tệp [số đo gốc](docs/trai-nghiem/so-do.json) lưu hai nhóm 84 lượt mở, 30 lượt bổ sung ở bài 616 và 14 lượt trước khi sửa phím và hiệu ứng lật trang.

## Phạm vi xác minh

- Đã kiểm tra 768 bài ở 1366 × 768 và 360 × 740. Ở cả 390 × 664 và 320 × 568, dòng mã dưới hình khớp với đoạn mã đầy đủ và số liệu đúng trong cả 6.074 bước mặc định. Hình, dòng mã và nút điều khiển cùng nằm trong màn hình sau khi mở vùng mô phỏng.
- Trong cửa sổ mô phỏng mở rộng trên laptop 1366 × 768, trước khi sửa có 14 trong 31 bài mẫu bị khuất một phần hoặc toàn bộ thanh điều khiển. Sau khi sửa, 768 bài đều qua kiểm tra khi mở, khi cuộn cột dữ liệu, ở giữa bài và ở bước cuối. Với chữ lớn tại 941 × 551, 31 bài mẫu qua kiểm tra trên cả ba trình duyệt. Ở bài 597, phím End cuộn cột bên phải, Enter trên nút Từng bước chuyển sang bước 1 và Escape đưa tiêu điểm về nút phóng to.
- Ở 16 kích thước, kiểm tra chữ và vùng bấm của năm nút điều khiển trong cả chế độ thường lẫn mở rộng. Mỗi trình duyệt được thử trên 96 trường hợp gồm bắt đầu, đang chạy và chạy lại.
- Ở 480 × 320, đã tái hiện việc cuộn bằng mũi tên làm trôi đầu dòng mới 15 lần trong 24 lượt trên Chromium. Sau khi sửa, dòng mới giữ đúng vị trí đầu trong 24 lượt trên Chromium, 12 lượt trên WebKit và 12 lượt trên Firefox. Khi chọn dòng mã, phím mũi tên cuộn riêng phần mã. Khi chọn nút sang bài, phím mũi tên vẫn lật trang.
- Đối chiếu bản web và tệp sách với f30f188. Thứ tự, nội dung, ví dụ, dữ liệu thử, 156 đồ án và 1.536 lượt mô phỏng trên mỗi bản đều khớp.
- Từ bìa sách, kịch bản chạm tìm “sap xep noi bot”, chọn dự đoán sai, xem giải thích, chạy hết 27 bước ở tốc độ 2× rồi trả lời lại và về bìa. Dãy 5, 1, 4, 2, 8 thành 1, 2, 4, 5, 8 sau 10 lần so sánh và 4 lần đổi chỗ.
- Ở bài 673, kiểm tra cả ba bước với từng cặp trong 28 cặp giới hạn và dự trữ. Trên cả ba trình duyệt, thanh điều khiển không che lời giải thích ở 320 × 568.
- Kiểm tra nội dung trên 7.757 bộ dữ liệu, gồm 58.999 khung mô phỏng. Với phần mở rộng, kiểm thêm 85.659 tổ hợp đầu vào ở 191 bài và toàn bộ 16.777.216 màu của bài chuyển đổi RGB. Đối chiếu tên, thứ tự tương đối, liên kết cũ và tiến độ của 576 bài gốc.
- Gói 3D tải theo nhu cầu giảm từ 178.423 byte xuống 49.951 byte khi vẽ bằng CPU hoặc 135.345 byte khi dùng WebGL, tính sau nén gzip mức 6. Bìa sách và các bài 2D mở trực tiếp không tải gói 3D.
- Đối chiếu hình vẽ bằng CPU với bản nền ở 120 tổ hợp mô hình, góc nhìn và kích thước. Số khối 3D và nội dung nhãn giữ nguyên. Tổng cộng 1.096 trên 29.116.004 điểm ảnh khác màu hoặc độ trong suốt. Tỉ lệ khác biệt lớn nhất trên từng hình là 0,00888%. Trong bản mới, 36 góc nhìn khi dùng bộ đệm khớp từng điểm ảnh với hình dựng mới.
- Thử bìa, tìm kiếm, học tiếp, điều khiển mô phỏng, xác nhận tải AI và bản ngoại tuyến trên Chromium, WebKit và Firefox. Mục lục có 768 cặp liên kết bài học và đề. Thử sáu phòng thực hành và kiểm tra 75 ví dụ AI có sẵn qua 4.188 lượt chạy. Mọi lần thử xác nhận tải mô hình đều chặn yêu cầu ra ngoài.
- Kiểm tra 21 vị trí trong mỗi chiều lật trang, ở 6 kích thước trên 3 trình duyệt. Cả 756 lần kiểm tra đều thấy mặt giấy nằm giữa tên sách và các nút điều hướng. Khi bật giảm chuyển động, trang đổi ngay.
- Đã thử cả hai tệp đo độ mượt trên Chromium, WebKit và Firefox. Kiểm tra ba lượt tự động, tám lần bấm, bảng kết quả, lưu JSON, hủy giữa chừng và đổi chiều rộng. Không phát sinh yêu cầu mạng phụ hay thay đổi tiến độ. Chromium mở tài liệu qua máy chủ cục bộ, hai trình duyệt còn lại mở tệp trực tiếp.
- Đã mở lại 12 tệp JSON của hai bản sách, gồm cả hai cách đo trên ba trình duyệt. Đối chiếu từng chênh lệch cho 8 lần bấm và 3 lượt tự chạy trong mỗi cặp. Kiểm tra tệp hỏng, tệp trùng, đổi thứ tự và khác cấu hình. Thử các mốc 49,9 và 50 ms, 200 và 201 ms bằng dữ liệu kiểm thử. Các lượt này dùng để xác minh công cụ và không tham gia các bảng đo tốc độ bản web.
- Quét 294 trạng thái ở 6 kích thước bằng axe-core 4.14.1. Không phát hiện vi phạm trong các quy tắc đã chạy. Đã thử điều hướng bằng bàn phím, chặn lưu trữ, mất WebGL và khôi phục.
- Trên điện thoại giả lập ở chế độ Nhẹ, đã mở 651 lượt bài bằng CPU trong 15 phút và 310 lượt bằng WebGL trong 20 phút. Mỗi vòng đi qua 31 bài, đổi giữa chiều dọc và chiều ngang. Trên máy tính giả lập, thử thêm 217 lượt bài bằng CPU trong 5 phút, luân phiên giữa 1366 × 768 và 1440 × 900. Ba phép thử không ghi nhận lỗi JavaScript hoặc mất ngữ cảnh WebGL. Giới hạn 128 MiB chỉ áp dụng cho vùng bộ nhớ cũ của V8. Các phép đo này chưa đánh giá được bộ nhớ toàn thiết bị.

Các thông số trên đến từ trình duyệt tự động. Thiết bị cầm tay thật, Safari trên iPhone, VoiceOver, TalkBack và việc tải trọng số AI thật vẫn cần kiểm tra riêng. Có thể dùng [phiếu quan sát](Phieu-thu-nguoi-moi.html) khi mời 3–5 người mới dùng thử. Không tự gợi ý vị trí nút. Ghi riêng trường hợp mở bằng lối tắt **Thử ngay** để tránh nhầm với việc tự tìm bài.

Xem [số đo từng lượt ở dạng JSON](docs/trai-nghiem/so-do.json), [cách dựng lại, điều kiện đo và lệnh kiểm thử](KIEM-THU.md) cùng [danh sách cần xác minh trên thiết bị](VIEC-CAN-TIEP-TUC.md).
