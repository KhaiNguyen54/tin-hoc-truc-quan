# Kiểm thử Tin học trực quan

Các lệnh dưới đây chạy từ thư mục gốc của kho. Dùng hồ sơ trình duyệt thử nghiệm trống. Các bài kiểm tra tạo tiến độ, ảnh, câu nhập và dữ liệu SQL giả lập.

## Bản dựng và nội dung

```sh
python3 build.py
node tests/validate.js
node tests/lab.cjs
node tests/lab-runtime.cjs
node tests/parameters.cjs
```

Bốn lệnh đầu khớp với [quy trình Pages](.github/workflows/pages.yml). Python gọi Node khi dựng mục lục trong bộ nhớ. Bản web nằm trong `public/` và bản ngoại tuyến là `Mo-phong.html`. Dùng thư mục nguồn sạch nếu cần đếm tệp hoặc đóng gói, vì các lần dựng kế tiếp có thể để lại tài nguyên cũ mang tên băm.

- `validate.js` nạp từng nhóm bài web riêng, sau đó chạy kiểm tra trên sách HTML. Nó kiểm tra mục lục, ID, tên cũ, đường dẫn cũ, công thức, mốc giải, dữ liệu, điều khiển và hình vẽ. Hai bộ dữ liệu đối chiếu nằm ở [catalog-576.json](tests/fixtures/catalog-576.json) và [answers-extended.json](tests/fixtures/answers-extended.json).
- [startup.cjs](tests/startup.cjs) kiểm tra gợi ý tải trước cho từng bài, đề, chuyên đề, phòng thực hành, Phòng AI và tuyến nhập môn trên đường dẫn thường lẫn `cpu/`. Các đường dẫn sai và lộ trình phụ thuộc tiến độ không được đoán bài để tải. Phép thử cũng kiểm tra 10 từ điển và 192 thuật ngữ trọng tâm.
- [expansion.cjs](tests/expansion.cjs) kiểm tra các tình huống như nửa khoảng hiệu lực của phiên bản, quét lá B+, bầu trưởng, độ trễ, lỗi phản hồi và phép đếm trong NLP. [filters.cjs](tests/filters.cjs) đối chiếu giá trị pixel, vùng không vuông và bộ lọc.
- `parameters.cjs` kiểm tra riêng phép làm tròn Y′, Cb, Cr trên 256³ màu. Với 191 bài còn lại của phần mở rộng, nó duyệt mọi tổ hợp giá trị cho phép, kiểm tra bước, chỉ số dòng, số hữu hạn và loại hình vẽ. Kiểm tra này bổ sung cho việc đối chiếu đáp án và đánh giá chuyên môn của giảng viên.
- `lab.cjs` và `lab-runtime.cjs` kiểm tra mẫu Phòng AI, bộ nhớ đệm, hủy tác vụ và chuyển chế độ. Chúng không tải mô hình.

## Bản web trong trình duyệt

Môi trường kiểm tra dùng Linux, Chromium ở `/usr/bin/chromium`, Python với Playwright và các trình duyệt tương ứng. Trên máy thử riêng, có thể cài Playwright và hai trình duyệt bổ sung bằng `python3 -m pip install playwright` rồi `python3 -m playwright install webkit firefox`. Dùng bản Chromium hệ thống cho các phép đo cùng điều kiện. Chạy máy chủ trong một cửa sổ lệnh riêng.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory public
```

Trong cửa sổ thứ hai, đặt `BOOK_URL` trỏ đến địa chỉ kết thúc bằng dấu gạch chéo.

```sh
export BOOK_URL=http://127.0.0.1:3000/
python3 tests/controls.py
python3 tests/contents.py
python3 tests/loading.py
python3 tests/screens.py
python3 tests/beginners.py
python3 tests/pathways.py
python3 tests/tracks.py
python3 tests/lesson_links.py
python3 tests/detours.py
python3 tests/rooms.py
python3 tests/recovery.py
python3 tests/blended.py
WIDTH=320 HEIGHT=568 python3 tests/challenge.py
WIDTH=480 HEIGHT=320 EXPANDED=1 python3 tests/challenge.py
BROWSER=webkit WIDTH=320 HEIGHT=568 python3 tests/challenge.py
```

- `controls.py` kiểm tra vùng chạm và tiêu điểm ở bảy kích thước, trạng thái bật, tắt và vô hiệu hóa, tùy chọn nền đặc và giảm chuyển động. Trên Chromium, phép thử còn mô phỏng tùy chọn hệ điều hành.
- `contents.py` thử nhập tiếng Việt, từ khóa không dấu, mã bài, đường dẫn đề, kết quả trống, điều hướng bằng phím, đổi chương và nhóm. Trình duyệt không cần tải thêm gói bài khi chỉ tìm kiếm.
- `tracks.py` đi qua cả sáu chuyên đề bằng chuột ở 1366 × 768 và thao tác chạm ở 320 × 640. Phép thử dùng phím để chỉnh tham số và đổi bài, rồi đối chiếu dấu trang, bước và dữ liệu khi tải lại hoặc đi qua liên kết kiến thức nền.
- `loading.py` giữ lại mã khởi động để thử màn hình chờ, ngắt từ điển và đóng phòng đang tải. Kết quả mong đợi là giữ nguyên bước cũ, tải lại riêng tệp bị lỗi và bỏ qua nội dung của phòng đã thoát.

`lesson_links.py` mở thẳng từng đề mới với chữ lớn và phần đọc công thức mở sẵn, chuyển qua từ điển, áp dụng dữ liệu thử rồi khôi phục sau khi xem lời giải. `detours.py` mở lần lượt các liên kết kiến thức nền từ 192 bài mới, thử trở về đúng bước khi đã tắt ghi nhớ, rồi tải lại để kiểm tra dữ liệu đã trở về mẫu. `challenge.py` đi qua tất cả bài cũ lẫn mới. Có thể đặt `LESSONS=607,648,691,729` khi cần khoanh vùng một lỗi.

```sh
for name in stability handheld touch navigation reader progress resume transfer lab \
            architecture os network algorithms machine_learning
do
  python3 "tests/$name.py" || exit 1
done

for browser in webkit firefox
do
  BROWSER="$browser" python3 tests/controls.py || exit 1
  BROWSER="$browser" python3 tests/contents.py || exit 1
  BROWSER="$browser" python3 tests/loading.py || exit 1
  BROWSER="$browser" python3 tests/tracks.py || exit 1
  BROWSER="$browser" python3 tests/rooms.py || exit 1
done
BOOK_URL=http://127.0.0.1:3000/cpu/ python3 tests/rooms.py
BROWSER=webkit WIDTH=320 HEIGHT=568 CHECK_TIMEOUT=1 python3 tests/rooms.py
```

Ở chiều rộng 320 px, `rooms.py` kiểm tra lần lượt các nhãn trong ô chọn với cỡ chữ thường và lớn. Lệnh WebKit cuối mở thẳng các phòng ở kích thước này, chạy cả 15 ví dụ SQL và kiểm tra việc dừng truy vấn quá 4 giây. Có thể đặt thêm `ROOMS=sql` để chạy riêng Phòng SQL.

Để đối chiếu bài cũ, dựng riêng mã nguồn tin cậy tại `8739ea0` và phục vụ thư mục `public/` của nó ở cổng khác. Các lệnh sau giả sử bản nền nằm trong `../baseline` và máy chủ cũ dùng cổng 3001. Không dùng chung thư mục đầu ra giữa hai bản.

`compatibility.cjs` so trực tiếp thứ tự, chương, văn bản, bộ tham số, câu hỏi và toàn bộ bước tính trên dữ liệu mẫu lẫn dữ liệu **Thử sức** của 576 bài. Nó cũng chạy bộ định tuyến cũ với từng liên kết `#lesson-N`. Nếu chỉnh sửa chủ đích một bài cũ, hãy xem xét khác biệt trước khi cập nhật mốc đối chiếu.

```sh
node tests/compatibility.cjs ../baseline
BASE_BOOK_URL=http://127.0.0.1:3001/ python3 tests/transfer.py
```

## Bản ngoại tuyến

Nội dung chính chỉ cần `Mo-phong.html`. Tệp `Muc-luc.html` tùy chọn cho phép tra cứu và mở thẳng liên kết tương đối trên ổ đĩa. `offline_catalog.py` kiểm tra các cặp liên kết, tìm kiếm có dấu và không dấu, số chương và phòng.

`portable.py` mở bài đại diện 10 chương, một số liên kết `#lesson-N` và mẫu A* của Phòng AI. `rooms.py` mở từng phòng trong hồ sơ mới, kiểm tra nhập liệu, đổi chiều và đóng bằng Escape. Cả hai chặn các yêu cầu HTTP và HTTPS phụ. Chạy các lệnh từ thư mục chứa `Mo-phong.html`.

```sh
node scripts/offline-catalog.cjs
file_url="$(python3 -c 'from pathlib import Path; print(Path("Mo-phong.html").resolve().as_uri())')"
for browser in webkit firefox
do
  BROWSER="$browser" BOOK_URL="$file_url" python3 tests/offline_catalog.py || exit 1
  BROWSER="$browser" BOOK_URL="$file_url" python3 tests/portable.py || exit 1
  BROWSER="$browser" BOOK_URL="$file_url" python3 tests/rooms.py || exit 1
done
```

Nếu trình duyệt quản lý chặn `file://`, chỉ cho phép tải duy nhất tài liệu HTML rồi chuyển hồ sơ sang trạng thái ngoại tuyến.

```sh
BOOK_URL=http://127.0.0.1:3000/Mo-phong.html python3 tests/portable.py
BOOK_URL=http://127.0.0.1:3000/Mo-phong.html python3 tests/rooms.py
```

Trong môi trường Linux dùng để thử, Chromium bị chặn mở tệp trực tiếp. Hai lệnh trên chỉ tải tài liệu HTML từ localhost, sau đó chặn tài nguyên HTTP(S) phụ. WebKit và Firefox đã mở tệp trực tiếp. Trình giả lập ngoại tuyến của WebKit cũng chặn một số thao tác đọc tệp cục bộ, do đó phép thử ảnh PNG vẫn giữ bộ chặn HTTP(S) nhưng tạm cho phép đọc tệp. Riêng tiến trình Firefox thử nghiệm cần tắt hộp cát nội dung của Firefox trong môi trường cách ly này. Không cần thay đổi cài đặt bảo mật của máy người học.

## Khả năng tiếp cận và đồ họa

Trỏ `AXE_PATH` tới bản `axe.min.js` cục bộ của axe-core. Có thể dùng `npm install --prefix /tmp/kiem-thu-sach axe-core@4.14.1` để giữ thư viện thử nghiệm ngoài kho mã.

```sh
AXE_PATH=/tmp/kiem-thu-sach/node_modules/axe-core/axe.min.js python3 tests/accessibility.py
QUALITY=light python3 tests/mobile_performance.py
QUALITY=detail python3 tests/mobile_performance.py
python3 tests/endurance.py --light --mixed --cpu
python3 tests/endurance.py --light --mixed
```

Khi so hiệu năng, giữ nguyên trình duyệt, kích thước 390 × 844, tỉ lệ điểm ảnh 3, bước và 14 cảnh của bài đo. Hai lượt chạy dài luân phiên dọc và ngang, mỗi vòng 28 bài. Giới hạn 128 MiB áp dụng cho vùng bộ nhớ cũ của V8. Muốn kết luận về pin, nhiệt, bộ nhớ toàn máy, đọc tiếng Việt và độ mượt khi chạm, cần [thử trên điện thoại thật](VIEC-CAN-TIEP-TUC.md).

## Thời gian mở sách

Để so với phiên bản đã phát hành, dựng hai thư mục `public/` riêng bằng cùng phiên bản Python và Node.js. Lệnh dưới dùng thư mục hiện tại và một bản nền 768 bài, ví dụ từ `9a2cb5e`. Nên dừng các phép đo khác để giảm nhiễu do tải CPU.

```sh
python3 tests/first_load.py --baseline ../ban-nen-768/public --repeats 7
```

Phép thử tự mở máy chủ cục bộ, nén gzip mức 6 và dùng Chromium mô phỏng 390 × 844, 3,2 Mb/s, độ trễ 140 ms, tắt WebGL. Mỗi lượt dùng hồ sơ mới, đảo thứ tự hai bản sau từng vòng. Các dòng `MEDIAN` là trung vị của từng đường dẫn.

- `ready_ms` đo đến khung hình kế tiếp sau khi có hình và bộ đếm bước của bài, biểu đồ Toán hoặc hình của Phòng AI.
- `bytes` là tổng kích thước nội dung phản hồi sau nén, không tính tiêu đề HTTP.
- `shift` cộng độ dịch chuyển bố cục ngoài thao tác người dùng trong cửa sổ thử, kết thúc sau khi phông chữ và trang tải xong thêm 150 ms.

Các số này phục vụ so sánh hai bản trên cùng máy. Muốn đánh giá trải nghiệm thực tế, cần đo thêm trên thiết bị và đường truyền của người học.

## Địa chỉ phát hành

`tests/pages.py` dùng Chromium và mở tài liệu mới cho từng liên kết. Nó kiểm tra thứ tự chương, danh sách ID, bài đại diện từng chương, sáu phòng, đường dẫn cũ đi qua `public/`, một đề, SQLite ở `cpu/` và bài mở thẳng trong tệp HTML. Nó cũng kiểm tra tài nguyên có nằm dưới đúng đường dẫn của dự án hay không. Dùng biến `BOOK_URL` với dấu gạch chéo ở cuối.

```sh
BOOK_URL=http://127.0.0.1:3000/ python3 tests/pages.py
```

Sau khi quy trình **Publish textbook** hoàn tất, có thể kiểm tra phiên bản công khai. Chạy lệnh sau tại đúng commit mà quy trình đã phát hành. Phép thử sẽ đối chiếu `revision.txt` với đầy đủ 40 ký tự của SHA trước khi mở bài.

```sh
BOOK_URL=https://khainguyen54.github.io/tin-hoc-truc-quan/ \
PAGES_SHA="$(git rev-parse HEAD)" python3 tests/pages.py
```

Khi chưa đặt `PAGES_SHA`, kết quả chỉ xác nhận chức năng tại địa chỉ được thử. Bản dựng cục bộ không tự tạo `revision.txt`.
