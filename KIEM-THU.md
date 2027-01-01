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

Trang đầu và các liên kết bài học nhận diện được yêu cầu sớm ba tệp phông chữ Be. `startup.cjs` đối chiếu với đường dẫn của `@font-face` trong CSS và kiểm tra khi có tín hiệu `saveData`. `study_desk.py` kiểm tra mỗi tệp chỉ được yêu cầu một lần khi mở bìa. Các phòng thực hành tự tải phông cần dùng. Tệp ngoại tuyến đã nhúng phông chữ.

### Kiểm tra ví dụ và đồ án sau khi đổi nhóm bài

Trang đầu chỉ cần tên và mã bài để tìm kiếm. Khi mở một bài, trình duyệt tải song song gói bài và tệp chương. Bản ngoại tuyến nhúng đủ nội dung.

- [worked.json](src/worked.json) chứa 94 ví dụ tính tay riêng, mỗi ví dụ có một công thức và ba bước. [trials.json](src/trials.json) có 74 tình huống thay đổi dữ liệu. Cả hai dùng mã bài làm khóa. Khi dựng, nội dung đi theo đúng gói bài. Những ví dụ đã viết ngay trong định nghĩa bài vẫn ở chỗ cũ.
- [projects.json](src/projects.json) có 156 đồ án. Mỗi nhóm dùng mã cố định của một bài bất kỳ trong nhóm để tìm tên đồ án, yêu cầu và hướng dẫn. Đổi thứ tự trong nhóm không làm thay đổi liên kết này. Nếu tách hoặc gộp nhóm, kiểm tra mỗi nhóm có đúng một mã trong tệp. Lệnh dựng báo lỗi khi thiếu, thừa hoặc có mã chưa thuộc nhóm nào.
- Chạy `node tests/validate.js` để mở từng gói bài riêng, đối chiếu công thức và dữ liệu thử với tệp nguồn. Phần kiểm tra khởi động đối chiếu thứ tự đồ án trong 10 tệp chương, kiểm tra chúng chưa xuất hiện trên trang đầu. Có thể mở mã 17, 68 và 673, chọn **Lý thuyết & tính tay**, rồi lần lượt kiểm tra **Tính tay** và **Đồ án**.

Để kiểm tra việc chuyển dữ liệu giữa các tệp, dựng thêm bản tin cậy `f30f188` từ chính kho này. Các lệnh sau giả sử thư mục `../ban-f30f188` chưa tồn tại. Có thể dùng lại bản dựng này để [so dung lượng](#thời-gian-mở-sách).

```sh
git worktree add --detach ../ban-f30f188 f30f188
(cd ../ban-f30f188 && python3 build.py)
node tests/materials.cjs ../ban-f30f188
```

`materials.cjs` dùng tệp `Mo-phong.html` cũ làm chuẩn cho cả bản web và bản ngoại tuyến hiện tại. Phép thử đối chiếu thứ tự, nhóm bài, văn bản, ví dụ tính tay, dữ liệu thử, đồ án và toàn bộ các bước tính trên hai bộ dữ liệu của từng bài. Bản web nạp các gói theo thứ tự ngược, lấy tên nhóm từ mục lục như `loadLesson`. Khi chủ động sửa nội dung bài học, cần xem lại từng khác biệt với mốc cũ.

### Dựng lại thư viện 3D khi bảo trì

Hai tệp Three.js r160 đã nằm sẵn trong kho. Lệnh `python3 build.py` dùng trực tiếp hai tệp đó. Chỉ khi cập nhật các lớp của Three.js cần dùng mới chạy các lệnh sau từ thư mục gốc.

```sh
deps=$(mktemp -d)
npm install --prefix "$deps" --ignore-scripts --no-audit --no-fund --save-exact three@0.160.0 esbuild@0.25.12
node scripts/three.cjs "$deps"
python3 build.py
node tests/validate.js
```

Bản web dùng lại chính canvas đã kiểm tra WebGL. Nếu không mở được ngữ cảnh, sách chỉ tải `three-cpu-…js`. Tệp này vẫn có phép chiếu 3D, chọn vật thể và dựng hình bằng CPU. Khi có WebGL, gói đầy đủ còn có khả năng phục hồi bằng CPU. Bản ngoại tuyến chỉ nhúng gói đầy đủ. Trang đầu và bài 2D không khởi tạo WebGL. Dùng `tests/loading.py`, `tests/stability.py` và `tests/blended.py` để kiểm tra khi chặn WebGL, mất ngữ cảnh và chuyển loại bài. Giấy phép MIT nằm trong hai tệp và trong [bản gốc](src/three-LICENSE.txt).

## Bản web trong trình duyệt

Môi trường kiểm tra dùng Linux, Chromium ở `/usr/bin/chromium`, Python với Playwright và các trình duyệt tương ứng. Trên máy thử riêng, có thể cài Playwright và hai trình duyệt bổ sung bằng `python3 -m pip install playwright` rồi `python3 -m playwright install webkit firefox`. Dùng bản Chromium hệ thống cho các phép đo cùng điều kiện. Chạy máy chủ trong một cửa sổ lệnh riêng.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory public
```

Trong cửa sổ thứ hai, đặt `BOOK_URL` trỏ đến địa chỉ kết thúc bằng dấu gạch chéo.

```sh
export BOOK_URL=http://127.0.0.1:3000/
python3 tests/study_desk.py
python3 tests/page_turn.py
python3 tests/expanded.py
python3 tests/expanded.py --sample --large --width 941 --height 551
python3 tests/step_text.py
python3 tests/step_text.py --small
python3 tests/playback_labels.py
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
python3 tests/endurance.py --desktop --mixed --cpu --minutes 5
```

Ngoài các bài học, phòng thực hành, trang đầu và tìm kiếm, phép quét axe-core còn kiểm tra cửa sổ mở rộng ở bốn trường hợp gồm mô hình 3D, hình 2D, ba thanh trượt và mã có thể sửa. Khi thấy lỗi cuộn, hãy thử tới vùng bị báo bằng phím Tab và dùng phím mũi tên để cuộn.

Khi so hiệu năng, giữ nguyên trình duyệt, kích thước 390 × 844, tỉ lệ điểm ảnh 3, bước và 14 cảnh của bài đo. Hai lượt điện thoại luân phiên dọc và ngang, mỗi vòng 31 bài. Lượt máy tính dùng CPU ở 1366 × 768 và 1440 × 900, tỉ lệ điểm ảnh 1 để thử bộ đệm của mô hình lớn. So sánh bộ nhớ, số phần tử và số bộ lắng nghe sự kiện sau các vòng có cùng kích thước. Giới hạn 128 MiB áp dụng cho vùng bộ nhớ cũ của V8. Muốn kết luận về pin, nhiệt, bộ nhớ toàn máy, đọc tiếng Việt và độ mượt khi chạm, cần [thử trên điện thoại thật](VIEC-CAN-TIEP-TUC.md).

## Trang đầu và thanh điều khiển

`tests/study_desk.py` mở sách bằng bàn phím, tiếp tục lộ trình, mở phòng từ bìa, tìm kiếm không dấu, kiểm tra mã bài và đơn vị. Trên điện thoại 390 × 664 và 320 × 568, phép thử đo vị trí của mô hình, dòng mã hiện tại và nút **Dừng** ngay khi đang chạy. Khi xoay ngang còn 480 × 320, mở rộng bài 17 và đi tới dòng đổi chỗ. Tab từ hình đưa tiêu điểm tới dòng này. Mũi tên phải và trái cuộn riêng phần mã mà vẫn giữ bài và bước hiện tại. Khi chạm **Từng bước** ngay sau phím mũi tên, dòng mới phải bắt đầu từ mép trái và giữ vị trí sau hai khung hình. Phần AI chặn mọi yêu cầu ra bên ngoài và giả lập API có sẵn của trình duyệt. Dùng `BROWSER=firefox` hoặc `BROWSER=webkit` để đổi trình duyệt. Đặt `DESK_SHOTS` trỏ tới một thư mục để lưu ảnh.

`tests/screens.py` duyệt 768 bài ở 1366 × 768 và 360 × 740. Tại kích thước máy tính, chương trình kiểm tra cỡ chữ, đích bấm, phần bấm của các thuật ngữ, đường tới lời giải và phản hồi cho cả lựa chọn sai lẫn đúng.

Bài thử cho người mới trong `tests/study_desk.py` dùng thao tác chạm ở 390 × 664. Trình duyệt tìm “sap xep noi bot”, chọn dự đoán sai, xem giải thích, mở mô hình, bật tốc độ 2× rồi để bài tự chạy hết. Phép thử kiểm tra dòng mã, hình và nút điều khiển ở từng bước, kết quả 10 lần so sánh và 4 lần đổi chỗ, trả lời lại và quay về bìa. Đây là kiểm tra chức năng. Việc người mới có tự tìm ra các nút và giải thích được thuật toán hay không cần quan sát trực tiếp.

Ở 390 × 664 hoặc 320 × 568 với `--small`, `tests/step_text.py` mở từng bài và duyệt tất cả các bước với dữ liệu mặc định. Phép thử so số dòng, nội dung dòng mã, vạch tô trong đoạn mã đầy đủ, số liệu dưới hình và vị trí nút điều khiển. Phép thử còn kiểm tra chữ bị cắt, tên nút đếm bước và đối chiếu lời đọc của từng bước với nội dung trên màn hình.

Trong `tests/reader.py`, nhấn Enter ở bài 17 phải hiện “5 > 1” và đưa đúng một câu có “5 lớn hơn 1” vào cây trợ năng. Khi lùi, câu đọc phải trở về bước 0. `tests/challenge.py` đối chiếu cả số phần, lời giải và câu mô tả của từng mốc. Các kiểm tra này dùng Playwright từ 1.49 với `aria_snapshot()`. Vẫn cần nghe trực tiếp bằng VoiceOver và TalkBack để kiểm tra phát âm và thứ tự thông báo.

`tests/playback_labels.py` kiểm tra thanh điều khiển ở 16 khung nhìn từ 320 đến 940 px, gồm các chiều ngang thấp và điểm chuyển bố cục. Ở cả chế độ thường lẫn mở rộng, chương trình đo khung chữ **Lùi**, **Từng bước**, tốc độ và nút phát khi bắt đầu, đang chạy và chạy lại. Đặt `BROWSER=webkit` hoặc `BROWSER=firefox` để lặp lại trên trình duyệt khác.

Ở 1366 × 768, `tests/expanded.py` mở rộng mô phỏng của 768 bài. Chương trình đo khung nhìn của hộp thoại, hình, các nút của máy ảnh và thanh điều khiển khi mới mở, khi cuộn hết cột dữ liệu, giữa bài và ở bước cuối. Tâm của mỗi nút phải nhận được tương tác. Phép thử cũng kiểm tra dòng mã đang tô có nằm trong vùng đọc, vị trí cuộn sau khi tiến bước và trạng thái khi đóng. Có thể dùng `--width` và `--height` để thay đổi kích thước, `--sample` để rút xuống 31 bài và `--large` để bật chữ lớn. Với màn hình nhỏ hơn 941 × 551, dùng `tests/handheld.py` và `tests/study_desk.py`.

Ở bài 673, `tests/study_desk.py` còn duyệt 28 tổ hợp giới hạn và phần dự trữ. Với từng tổ hợp, ba bước đều phải hiện trọn lời giải thích phía trên thanh điều khiển ở cỡ chữ mặc định.

`tests/page_turn.py` dừng hoạt ảnh tại 21 vị trí khi lật từ bài 17 sang bài 289 rồi lật trở lại. Ở sáu kích thước từ 941 × 551 đến 1920 × 1080, trang đang xoay phải nằm giữa tên sách và các nút điều hướng. Các mặt giấy tạm ẩn với trình đọc màn hình, không nhận tương tác và không trùng mã phần tử. Phép thử còn kiểm tra việc tắt hiệu ứng khi bật giảm chuyển động. Có thể chạy với `BROWSER=webkit` hoặc `BROWSER=firefox`.

`tests/stability.py` so các điểm ảnh khi đổi góc nhìn, đổi kích thước và chuyển bài. Với CPU, phép thử duyệt lại 68 bước của bốn bài sắp xếp trên cả máy tính và điện thoại. Sau mỗi bước, nó giải phóng mô hình, dựng lại độc lập rồi so toàn bộ ảnh. Có thêm trường hợp chuyển nhiều bước liên tiếp khi hai cột đang đổi chỗ.

## Đo chuyển bước, xoay và lật trang

Dựng bản đối chiếu trong một thư mục khác và phục vụ trên cổng 3001. Chạy riêng, tránh đồng thời chạy các bài thử đồ họa khác. Có thể bỏ `--baseline` để đo một bản.

```sh
BOOK_URL=http://127.0.0.1:3000/ python3 tests/interaction_performance.py --baseline http://127.0.0.1:3001/ --repeats 3
```

Chromium mở `#bai-17` trong hồ sơ mới, tắt WebGL và giữ chuyển động. Cửa sổ máy tính là 1366 × 768. Cửa sổ điện thoại là 390 × 664, tỉ lệ điểm ảnh 2 và CPU bị làm chậm 4 lần. Cả hai dùng chuột để bấm **Từng bước** tám lần và xoay mô hình. Phím mũi tên chuyển sang bài kế tiếp rồi quay lại. Thứ tự bản cũ và mới luân phiên giữa các lượt.

- `median` và `p95` là khoảng cách giữa các lần gọi `requestAnimationFrame` trong lúc thao tác, tính bằng mili giây. Dòng `SUMMARY` lấy trung vị của từng chỉ số qua các lượt.
- `startupMax` là tác vụ dài nhất trước khi bắt đầu thao tác. `maxLongTask` là giá trị lớn nhất trong từng thao tác. `maxTask` là đỉnh của toàn bộ các lượt. `medianMaxTask` là trung vị các đỉnh theo lượt. Giá trị 0 nghĩa là Long Tasks API không ghi nhận tác vụ từ 50 ms trở lên.
- `--no-shadow` cho phép thử bản cũ khi bỏ hai bóng đổ. `--profile --device phone --repeats 1` giúp tìm phần tốn thời gian. Không dùng các số khi bật trình ghi hồ sơ để so tốc độ.

### Xem các tác vụ dài trong Chrome DevTools

```sh
BOOK_URL=http://127.0.0.1:3000/ python3 tests/interaction_performance.py --device phone --repeats 1 --trace-dir ../ho-so
```

Mỗi lần chạy tạo một thư mục con mới. Kéo tệp JSON ghi ở dòng `TRACE` vào bảng **Performance** của Chrome DevTools. Khi thêm `--baseline`, đối chiếu hai tệp `before-phone-1.json` và `after-phone-1.json`.

1. Tìm `book:step`, `book:rotate` và `book:turn` trên hàng **Timings**. Khoảng trước `book:step` gồm mở bài, chờ phông chữ, cuộn tới mô hình và chờ khung hình ổn định.
2. Chọn một tác vụ dài trên luồng **Main**. Xem **Bottom-up** để phân biệt thời gian xử lý sự kiện, dựng 3D, tính lại bố cục (`Layout`) và vẽ (`Paint`). Một tác vụ có thể chứa nhiều lời gọi lồng nhau. Tránh cộng trùng thời gian hàm cha và hàm con.
3. Đo lại khi tắt cả `--trace-dir` và `--profile` trước khi kết luận về tốc độ. Hồ sơ chi tiết có thể chứa địa chỉ và đường dẫn cục bộ. Chỉ chia sẻ sau khi xem lại.

### Đo riêng từng lần chạm

```sh
BOOK_URL=http://127.0.0.1:3000/ python3 tests/step_latency.py --baseline http://127.0.0.1:3001/ --repeats 3
```

Cùng cấu hình điện thoại ở trên, kịch bản này chạm **Từng bước** 27 lần từ đầu tới cuối bài 17. Trong mỗi lượt có 10 lần chỉ so sánh (`compare`), 4 lần đổi chỗ (`swap`) và 13 lần chuyển cặp hoặc kết thúc lượt (`move`). Phép thử đối chiếu cả thứ tự các cột, trạng thái bước và kết quả cuối.

- `handler` tính từ khi nút nhận sự kiện `click` đến khi hàm xử lý đồng bộ của nút chạy xong. Chỉ số này không tính thời gian từ lúc chạm tới lúc trình duyệt phát sự kiện.
- `twoFrames` tính từ cùng thời điểm đến lần gọi `requestAnimationFrame` thứ hai. Đây là mốc tham khảo sau khi trình duyệt có cơ hội vẽ lại. Thời điểm hình thật sự xuất hiện trên màn hình còn phụ thuộc thiết bị.
- Dòng `MEDIAN` lấy trung vị trên toàn bộ số lần chạm của từng nhóm, tính bằng mili giây. Khi so với ngưỡng p95 của khung hình vẫn dùng `tests/interaction_performance.py`.

### Đo ngay trên thiết bị

Dùng tệp riêng `Do-do-muot.html` trong gói bàn giao, hoặc tạo tệp sau khi chạy `python3 build.py`.

```sh
node scripts/device-check.cjs
```

Mở tệp bằng trình duyệt có bật JavaScript. Nếu ứng dụng quản lý tệp chỉ cho xem trước, có thể phục vụ tệp bằng máy chủ tĩnh. Bản thử mở riêng bài 17 với dãy 5, 1, 4, 2, 8 và tùy chọn ban đầu. Không thêm mã đo vào sách đang dùng để học. Bản thử không đọc hay ghi tiến độ, không cần mạng sau khi nhận tệp và không gửi số đo đi.

- **Chạy 3 lượt** tự bấm nút 8 lần mỗi lượt bằng JavaScript. Sau mỗi lần bấm, chương trình đợi ít nhất 165 ms và chờ ít nhất một lần gọi `requestAnimationFrame` để khung hình chậm được ghi nhận. Mỗi lượt ghi các khoảng cách giữa khung hình, trung vị và p95. Bảng lấy trung vị của ba lượt, giữ cả các khung chậm.
- **Tự bấm 8 bước** đo thao tác thật bằng tay hoặc bàn phím. Chờ hình hoặc lời giải đổi rồi mới bấm tiếp. Phép đo ghi thời gian xử lý và thời gian đến khung thứ hai cho từng lần bấm. Khoảng người học dừng lại suy nghĩ không tính vào hai chỉ số này.
- Chọn **Dừng đo** hoặc nhấn Esc để hủy. Chuyển ứng dụng hoặc thay đổi chiều rộng cửa sổ sẽ hủy lượt đang đo. **Lưu kết quả JSON** ghi các số đo, kích thước cửa sổ, chế độ đồ họa, cài đặt giảm chuyển động và mã SHA-256 của tệp sách gốc. Mở lại tệp nếu cần đo lại lúc khởi động.

Tác vụ dài do `PerformanceObserver` ghi nhận từ 50 ms. Khi API không có, kết quả hiển thị **Chưa hỗ trợ**. Khi API có nhưng không phát hiện tác vụ dài, màn hình hiển thị **Không ghi nhận**. Thời gian mở của tệp thử bao gồm cả việc đọc và phân tích sách ngoại tuyến. Chỉ đối chiếu kết quả trong cùng điều kiện. Số đo của tệp thử và phép đo bản web bằng Playwright có cách mở sách và tạo thao tác khác nhau.

Để đo cùng một máy trước và sau khi thay đổi, có thể đưa thêm đường dẫn đến tệp `Mo-phong.html` đã dựng từ một phiên bản khác. Ví dụ dưới đây dùng phiên bản trong báo cáo ngày 29/12/2026.

```sh
node scripts/device-check.cjs ../ban-0e59cda/Mo-phong.html
```

Lệnh này tạo hai tệp độc lập với cùng cách đo. `Do-do-muot-truoc.html` là **Bản đối chiếu** và `Do-do-muot.html` là **Bản đang thử**. Dưới tên bài là 10 ký tự đầu của mã SHA-256 của sách. Tên tệp kết quả có cùng mã và đuôi `-tu-chay.json` hoặc `-tu-bam.json`. Giữ nguyên trình duyệt, hướng màn hình, mức phóng to và cấu hình đồ họa. Đo cả hai bản rồi đổi thứ tự mở để hạn chế ảnh hưởng của nhiệt độ và các ứng dụng khác. Chỉ so sánh cùng chế độ đo. Trong bản đối chiếu, có thể cần cuộn xuống để thấy nút **Từng bước**.

Mở [Doi-chieu-do-muot.html](Doi-chieu-do-muot.html) trong trình duyệt. Chọn hai tệp JSON đã lưu bằng nút **Lưu kết quả JSON**, theo thứ tự trước và sau. Bấm **Đổi thứ tự** nếu chọn ngược. Trang chỉ đọc tệp tại máy, kiểm tra các số tổng hợp với từng lượt và xóa bảng khi gặp dữ liệu thiếu. Mã sách giúp nhận biết hai lần đo cùng phiên bản.

- Bảng tự chạy ghi p95 của từng lượt và trung vị của ba p95. Mốc cần đạt là dưới 50 ms. Bảng tự bấm ghi thời gian đến khung hình thứ hai của từng lần bấm.
- Giá trị chênh lệch là số sau trừ số trước, tính bằng ms. Tác vụ dài khi mở tệp và khi đổi bước có hàng riêng. Nếu một bên thiếu dữ liệu thì cột chênh lệch hiện dấu gạch ngang.
- Trang từ chối so sánh khi khác cách đo, kích thước cửa sổ, mật độ điểm ảnh, cấu hình đồ họa, mức phóng to hoặc tùy chọn giảm chuyển động. Nếu đã mất ngữ cảnh đồ họa, hãy mở lại tệp và đo từ đầu. Kết quả không có tên máy và trình duyệt nên người đo cần tự đối chiếu hai thông tin này.

Có thể chạy lại trên trình duyệt tự động. Lệnh Chromium dưới đây giả sử chỉ sao chép `Do-do-muot.html` sang thư mục đang phục vụ ở cổng 3002. Hai trình duyệt còn lại mở trực tiếp tệp trong thư mục dự án.

```sh
PROBE_URL=http://127.0.0.1:3002/Do-do-muot.html python3 tests/device_check.py
BROWSER=webkit python3 tests/device_check.py
BROWSER=firefox python3 tests/device_check.py
```

Khi kiểm tra bản đối chiếu, đặt `PROBE_BOOK` tới tệp sách gốc và `PROBE_URL` tới tệp đo tương ứng. Ví dụ với WebKit trên Linux hoặc macOS, chạy từ thư mục dự án.

```sh
BROWSER=webkit PROBE_BOOK=../ban-0e59cda/Mo-phong.html PROBE_URL="file://$PWD/Do-do-muot-truoc.html" python3 tests/device_check.py
```

## Thời gian mở sách

Có thể kiểm tra riêng dung lượng của cả 768 liên kết sau khi dựng. Cung cấp hai thư mục `public` có cùng cấu trúc gợi ý tải trước. Ví dụ dưới đây so với nhánh ở commit `f30f188` đã dựng trong thư mục bên cạnh.

```sh
python3 tests/lesson_bytes.py --baseline ../ban-f30f188/public
```

Phép tính dùng gzip mức 6 cho bốn tệp cần ở lần mở mới gồm HTML, mã dùng chung, gói bài và tệp chương. Thêm `--json` để xuất từng mã bài. Phông chữ, ảnh và bộ dựng 3D được tính riêng trong phép thử mạng bên dưới. Khi đã mở nhiều bài, trình duyệt có thể dùng lại tệp chương và gói bài trong bộ nhớ đệm.

Để so với phiên bản đã phát hành, dựng hai thư mục `public/` riêng bằng cùng phiên bản Python và Node.js. Lệnh dưới dùng thư mục hiện tại và một bản nền 768 bài, ví dụ từ `0e59cda`. Nên dừng các phép đo khác để giảm nhiễu do tải CPU.

```sh
python3 tests/first_load.py --baseline ../ban-nen-768/public --repeats 7 --include-home
```

Phép thử tự mở máy chủ cục bộ, nén gzip mức 6 và dùng Chromium mô phỏng 390 × 844, 3,2 Mb/s, độ trễ 140 ms, tắt WebGL. Mỗi lượt dùng hồ sơ mới, đảo thứ tự hai bản sau từng vòng. Các dòng `MEDIAN` là trung vị của từng đường dẫn.

- `--include-home` đo thêm trang đầu. Với `0e59cda`, đường dẫn trống mở thẳng bài 17. Bản mới hiện các lựa chọn bắt đầu, chưa tải mô hình. Dùng dòng `bai-17` để so thời gian tới cùng một bài.
- `ready_ms` đo đến khung hình kế tiếp sau khi có nút **Học từ đầu**, hình và bộ đếm bước của bài, biểu đồ Toán hoặc hình của Phòng AI.
- `bytes` là tổng kích thước nội dung phản hồi sau nén, không tính tiêu đề HTTP.
- `shift` cộng độ dịch chuyển bố cục ngoài thao tác người dùng trong cửa sổ thử, kết thúc sau khi phông chữ và trang tải xong thêm 150 ms.

Khi một bài tải ít dữ liệu hơn nhưng thời gian mở tăng, có thể đo riêng bài đó. Ví dụ sau đo thêm 15 cặp lượt mở bài 616, luân phiên thứ tự hai bản.

```sh
python3 tests/first_load.py --baseline ../ban-nen-768/public --route bai-616 --timings --repeats 15
```

`--route` chọn một trong các đường dẫn có sẵn trong kịch bản. `--timings` ghi thêm `timings_ms` sau khi đã đo thời điểm sẵn sàng. Các mốc tính bằng ms từ đầu lượt mở trang. Mỗi tài nguyên có thời điểm bắt đầu tải (`start`), nhận byte đầu (`responseStart`) và nhận byte cuối (`responseEnd`). Có thể so thời điểm nhận xong các tệp JavaScript với `ready_ms`. Phần chênh lệch còn gồm thời gian chờ trình duyệt, chạy mã và dàn trang. Không cộng trực tiếp thời gian các tệp được tải song song.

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
