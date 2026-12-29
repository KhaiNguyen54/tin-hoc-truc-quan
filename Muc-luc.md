# Tin học trực quan · 768 bài thực hành

[Mở sách](https://khainguyen54.github.io/tin-hoc-truc-quan/) · [Lộ trình 10 chương](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh) · [Chuyên đề và thực hành](https://khainguyen54.github.io/tin-hoc-truc-quan/#chuyen-de) · [Phòng AI](https://khainguyen54.github.io/tin-hoc-truc-quan/#phong-ai)

Chọn tên bài để mở mô phỏng, hoặc **Thử sức** để đến thẳng bài tập. Số thứ tự theo vị trí trong sách. Mã trong đường dẫn được giữ cố định khi thêm bài. Mỗi chương có 7 bài nhập môn và 4 chặng học.

> Liên kết dùng tên miền GitHub Pages. Nếu bạn đang thử một nhánh chưa phát hành, hãy mở bản HTML của nhánh và dùng phần sau dấu `#` của liên kết, kể cả dấu `#`.

## Sáu chuyên đề xuyên chương

Các chuyên đề dùng lại bài trong sách, cùng dấu trang và tiến độ. Một bài có thể thuộc nhiều chuyên đề.

| Chuyên đề | Số bài | Thực hành |
|---|---:|---|
| [Toán cho tin học và AI](https://khainguyen54.github.io/tin-hoc-truc-quan/#chuyen-de-toan) | 51 | [Bảng Toán](https://khainguyen54.github.io/tin-hoc-truc-quan/#phong-toan) |
| [Xử lý ảnh và thị giác máy tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#chuyen-de-anh) | 34 | [Xưởng ảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#phong-anh) |
| [Ngôn ngữ tự nhiên và LLM](https://khainguyen54.github.io/tin-hoc-truc-quan/#chuyen-de-nlp) | 39 | [Phòng NLP](https://khainguyen54.github.io/tin-hoc-truc-quan/#phong-nlp) |
| [Cơ sở dữ liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#chuyen-de-sql) | 38 | [Phòng SQL](https://khainguyen54.github.io/tin-hoc-truc-quan/#phong-sql) |
| [Hệ phân tán và Cloud](https://khainguyen54.github.io/tin-hoc-truc-quan/#chuyen-de-cloud) | 34 | [Cụm ba máy](https://khainguyen54.github.io/tin-hoc-truc-quan/#phong-cloud) · [Raft 3D](https://khainguyen54.github.io/tin-hoc-truc-quan/#chuyen-de-cloud/bai-691) |
| [An toàn thông tin](https://khainguyen54.github.io/tin-hoc-truc-quan/#chuyen-de-an-toan) | 26 | [Phòng chữ ký số](https://khainguyen54.github.io/tin-hoc-truc-quan/#phong-an-toan) |

## 1. Kiến trúc máy tính và hợp ngữ · 107 bài

[Lộ trình đầy đủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh-kien-truc-may-tinh) · [7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#kien-truc-may-tinh-nhap-mon)

### 1. Nền tảng · Từ bit đến mạch tính

Đổi cơ số, phân biệt bit nhớ và tràn, lắp ALU từ cổng logic.

#### Máy tính lưu và truyền gì?

- [Bài 01 · Máy tính chuyển dữ liệu ra sao?](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-428) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-428 "Hai đường truyền cùng hoạt động") — Bạn bấm một phím. CPU phải lấy lệnh, đọc mã phím rồi lưu kết quả vào RAM. Những phần nào có thể làm cùng lúc?
- [Bài 02 · Bit và hệ nhị phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-1) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-1 "Đọc các bit đang bật") — Tám công tắc chỉ có hai trạng thái bật và tắt. Làm sao chúng biểu diễn được 256 giá trị khác nhau?
- [Bài 03 · Từ nhị phân sang hệ 16](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-429) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-429 "Viết gọn một byte") — Một byte có thể viết gọn bằng hai chữ số hệ 16. Vì sao 0xAF có cùng giá trị với 10101111₂?
- [Bài 04 · Địa chỉ và dung lượng bộ nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-430) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-430 "Bốn byte chung một địa chỉ") — Nếu mỗi địa chỉ chọn một byte, thêm một bit địa chỉ giúp CPU nhìn thấy thêm bao nhiêu bộ nhớ?
- [Bài 05 · Tập lệnh và vi kiến trúc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-513) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-513 "Một lệnh có thể làm mấy việc?") — Cùng cộng một số vào ô nhớ, vì sao RV32I cần ba lệnh mà x86-64 có thể viết một lệnh? Hãy theo dõi các thao tác bên trong.

#### Số nguyên và phần lẻ

- [Bài 06 · Số âm trong mã bù hai](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-431) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-431 "Trọng số của bit cao nhất") — Cùng một byte 11111011, vì sao có thể đọc thành 251 hoặc −5? Hãy đổi trọng số của bit đầu.
- [Bài 07 · Mở rộng dấu và điền 0](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-432) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-432 "Mở rộng một byte dữ liệu") — Một byte được đưa vào thanh ghi rộng hơn. Các bit mới phải chứa gì để giữ nguyên giá trị ban đầu?
- [Bài 08 · Bit nhớ và tràn có dấu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-433) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-433 "Hai cờ sau một phép cộng") — Phép cộng 127 + 1 vừa vặn trong một byte khi đọc không dấu. Vì sao kết quả lại âm khi đọc theo bù hai?
- [Bài 09 · Dấu phẩy cố định](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-434) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-434 "Dời dấu phẩy trên số âm") — Dùng một số nguyên 8 bit để đo nhiệt độ có phần lẻ. Thêm một bit phần lẻ làm thay đổi độ chính xác và miền đo ra sao?

#### Dấu phẩy động IEEE 754

- [Bài 10 · Mã hóa số thực binary32](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-435) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-435 "Mã của âm một") — Làm sao 32 bit lưu được −6,5? Hãy tách dấu, số mũ và phần lẻ rồi ghép thành một từ máy.
- [Bài 11 · Làm tròn về số chẵn gần nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-436) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-436 "Điểm nằm giữa hai mức") — Khi một kết quả nằm chính giữa hai số lưu được, nên nghiêng về phía nào để tránh luôn làm tròn lên?
- [Bài 12 · Số dưới chuẩn, vô cực và NaN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-437) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-437 "Khi trường mũ toàn bit 1") — Cùng 32 bit, hai trường mũ toàn 0 và toàn 1 làm thay đổi cách hiểu phần lẻ. Khi nào số 1 ẩn biến mất?
- [Bài 13 · Cộng số thực và mất độ chính xác](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-514) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-514 "Khi cộng ba lại tăng bốn") — Với binary32, cộng thêm 1 vào 16.777.216 có thể trả về chính số ban đầu. Số 1 biến mất ở bước nào?
- [Bài 14 · Nhân hai số dấu phẩy động](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-521) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-521 "Nhân phần trị và ghép dấu") — Tích của hai phần trị đều dưới 2 vẫn có thể lớn hơn 2. Phải sửa số mũ như thế nào để giữ nguyên giá trị?

#### Từ cổng logic đến mạch tổ hợp

- [Bài 15 · Cổng logic và bảng chân trị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-438) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-438 "Đảo ở đâu trong NAND?") — Hai cảm biến điều khiển một đèn. Đèn sáng khi cả hai bật, khi chỉ một bật hay khi ít nhất một bật?
- [Bài 16 · Cổng CMOS ở mức transistor](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-516) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-516 "Lần theo đường dẫn xuống đất") — Từ hai loại công tắc dẫn điện trái ngược, làm sao ghép thành cổng NAND và NOR?
- [Bài 17 · Rút gọn bằng bìa Karnaugh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-439) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-439 "Biến nào biến mất?") — Vì sao hai ô ở hai mép bìa Karnaugh có thể ghép đôi? Hãy bỏ biến thay đổi trong một nhóm.
- [Bài 18 · Bộ chọn dữ liệu MUX](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-440) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-440 "Đọc đúng chiều các ngõ vào") — Bốn đường cùng đi đến một đầu ra. Hai bit chọn làm thế nào để chuyển đúng tín hiệu qua MUX?
- [Bài 19 · Giải mã địa chỉ 3 sang 8](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-441) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-441 "Địa chỉ đúng nhưng chưa cho phép") — Địa chỉ ba bit phải kích hoạt đúng một hàng RAM. Điều gì xảy ra khi tín hiệu cho phép bị tắt?

#### Mạch tuần tự và đồng hồ

- [Bài 20 · Flip-flop D và cạnh đồng hồ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-442) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-442 "D đổi trong lúc xung cao") — Tín hiệu D có thể đổi nhiều lần. Khi nào flip-flop thực sự chép D sang đầu ra Q?
- [Bài 21 · Thanh ghi dịch và bộ đếm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-443) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-443 "Mất bit cao khi dịch") — Bốn flip-flop chung đồng hồ có thể đếm xung hoặc thu từng bit nối tiếp. Khác biệt nằm ở đường nối nào?
- [Bài 22 · Máy trạng thái nhận chuỗi 101](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-444) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-444 "Giữ hậu tố để khớp tiếp") — Chuỗi 10101 chứa hai lần 101 dùng chung một bit. Mạch phải nhớ gì sau khi nhận ra lần đầu?
- [Bài 23 · Thời gian thiết lập và giữ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-445) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-445 "Chu kỳ ngắn hơn đường dữ liệu") — Tăng tần số đến mức nào thì dữ liệu từ một flip-flop không còn tới kịp flip-flop kế tiếp?

#### Khối số học và logic

- [Bài 24 · Bộ cộng đầy đủ và bit nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-446) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-446 "Phép cộng vượt quá bốn bit") — Đặt 7 và 5 lên một bộ cộng 4 bit. Khi một cột có tới ba số 1, nó gửi gì sang cột bên trái?
- [Bài 25 · Tính trước bit nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-447) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-447 "Phát nhớ ở nhiều cột") — Có thể biết bit nhớ ở cột cao mà chưa cần chờ tổng ở từng cột thấp không?
- [Bài 26 · ALU cộng, trừ và logic](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-448) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-448 "Chọn đầu ra của ALU") — Một mạch cộng có thể trừ mà không cần thêm bộ trừ riêng. Bí quyết nằm ở hai tín hiệu điều khiển.
- [Bài 27 · Nhân bằng dịch và cộng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-449) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-449 "Tích sau bốn lần xét bit") — CPU đơn giản có thể nhân hai số 4 bit chỉ với mạch cộng và thanh ghi dịch. Khi nào cần cộng?
- [Bài 28 · Nhân số có dấu bằng Booth](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-515) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-515 "Tích chạm biên số âm") — Nhân hai số bù hai cần xử lý bit dấu. Booth dùng hai bit liền nhau để quyết định cộng, trừ hay chỉ dịch.
- [Bài 29 · Chia nhị phân có phục hồi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-450) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-450 "Khi nào phải phục hồi?") — Khi chia 13 cho 3 bằng mạch dịch và trừ, làm sao biết bit thương kế tiếp là 0 hay 1?

### 2. Cốt lõi · Đọc và viết hợp ngữ

Lần theo PC, thanh ghi và RAM khi chạy vòng lặp hoặc gọi hàm RISC-V.

#### Đọc lệnh RISC-V đầu tiên

- [Bài 30 · Chu trình thực thi lệnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-2) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-2 "Lệnh trừ có làm PC lùi lại?") — Để cộng hai số, CPU phải tìm đúng lệnh trong bộ nhớ, hiểu lệnh rồi mới thực hiện phép tính.
- [Bài 31 · Thanh ghi và phép cộng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-3) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-3 "Ghi vào thanh ghi x0") — Một lệnh ADD đọc hai thanh ghi rồi ghi tổng vào đích. Nếu đổi đích thành x0, tổng có còn được giữ không?
- [Bài 32 · Hằng tức thời và lệnh ADDI](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-451) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-451 "Hằng âm của ADDI") — Muốn tăng một bộ đếm, ta có cần thêm thanh ghi chỉ để giữ số 1? ADDI mã hóa sẵn một số nhỏ.
- [Bài 33 · So sánh có dấu và không dấu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-452) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-452 "Hai cách đọc cùng thanh ghi") — Hai thanh ghi giữ −1 và 2. SLT và SLTU nhìn cùng các bit nhưng có thể đưa ra hai câu trả lời khác nhau.

#### Mã hóa sáu khuôn dạng RV32I

- [Bài 34 · Dạng R · ba thanh ghi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-453) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-453 "Nhìn funct7 để phân biệt SUB") — ADD và SUB cùng opcode và cùng ba thanh ghi. Trường nào giúp CPU chọn cộng hay trừ?
- [Bài 35 · Dạng I · hằng 12 bit](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-454) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-454 "Biên âm của hằng tức thời") — Một hằng âm có thể nằm gọn trong 12 bit phía trên của lệnh ADDI. Tìm cách giải mã lại số âm.
- [Bài 36 · Dạng S · ghi dữ liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-455) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-455 "Ghép hai mảnh độ lệch") — Lệnh SW cần hai thanh ghi nguồn và một độ lệch. Vì sao trường thường chứa rd lại là một phần địa chỉ?
- [Bài 37 · Dạng B · nhánh tương đối](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-456) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-456 "Khôi phục độ lệch nhánh") — Một nhánh lùi tám byte phải ghi độ lệch âm vào các vị trí rời nhau. Bit nào được ngầm hiểu?
- [Bài 38 · Dạng U · hằng phía cao](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-457) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-457 "Tách toán hạng của AUIPC") — LUI và AUIPC đều đặt một hằng ở 20 bit cao. Cách nào cộng thêm địa chỉ lệnh hiện tại?
- [Bài 39 · Dạng J · nhảy và liên kết](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-458) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-458 "Nhảy mà không giữ đường về") — Lệnh JAL vừa chuyển điều khiển vừa giữ đường về. Tại sao độ lệch nhảy có thể xa hơn nhánh điều kiện?

#### Thao tác bit và tạo hằng

- [Bài 40 · Mặt nạ và cờ trạng thái](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-459) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-459 "Khi nào OR và XOR giống nhau?") — Một byte có tám cờ độc lập. Làm sao kiểm tra, bật hoặc đảo một cờ mà không làm hỏng các cờ khác?
- [Bài 41 · Dịch trái và dịch phải](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-460) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-460 "Dịch phải một số âm lẻ") — Khi x5 giữ số âm, dịch phải có luôn tương đương chia cho 2 không? So sánh hai cách điền bit cao.
- [Bài 42 · Tạo hằng bằng LUI và ADDI](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-461) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-461 "Bù phần cao khi phần thấp âm") — Ghép 0x12345ABC tưởng như chỉ cần lấy 0x12345 và 0xABC. Vì sao cần tăng phần cao thêm 1?
- [Bài 43 · Lệnh giả và mã máy thật](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-462) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-462 "Đảo bit hay lấy số đối?") — MV, NEG và NOT xuất hiện trong hợp ngữ nhưng có thể viết lại bằng các lệnh cơ sở nào?

#### Nạp và lưu dữ liệu

- [Bài 44 · Đọc và ghi bộ nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-4) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-4 "Byte nào ở địa chỉ thấp hơn?") — SW ghi một từ 32 bit vào bốn byte liên tiếp trong RAM. LW đọc lại từ đó vào một thanh ghi khác.
- [Bài 45 · Thứ tự byte lớn và nhỏ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-518) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-518 "Đọc ngược quy ước byte") — Cùng số 0x12345678, hai cách đặt bốn byte vào RAM khác nhau ở đâu? Thử đọc lại với quy ước ngược.
- [Bài 46 · Nạp byte và nửa từ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-463) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-463 "Độ rộng quyết định bit dấu") — Bộ nhớ chỉ chứa các byte. Tại sao đọc cùng một địa chỉ có khi được −1, có khi lại được 255?
- [Bài 47 · Căn hàng khi truy cập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-464) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-464 "Căn hàng theo độ rộng lệnh") — Đọc bốn byte từ địa chỉ 66 có gì khác với 64? Thử thay đổi kích thước để tìm ranh giới hợp lệ.
- [Bài 48 · Ghi một phần của từ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-465) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-465 "Ghi đúng nửa trên của từ") — Muốn sửa một byte của màu 32 bit mà giữ nguyên các byte còn lại, cần ghi vào địa chỉ nào?
- [Bài 49 · Bố trí cấu trúc C trong RAM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-517) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-517 "Đệm ở cuối cấu trúc") — Ba trường C dài 1, 4 và 2 byte cộng lại là 7 byte. Vì sao mỗi phần tử mảng cấu trúc có thể chiếm 12 byte?

#### Điều khiển, mảng và chuỗi

- [Bài 50 · Điều kiện if và else](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-466) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-466 "Nhảy qua nhánh còn lại") — Lấy số lớn hơn của x5 và x6 mà chỉ sao chép một trong hai. Nhánh nào được chạy khi hai số bằng nhau?
- [Bài 51 · Rẽ nhánh và vòng lặp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-5) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-5 "Đếm cả lần kiểm tra cuối") — CPU lặp lại hai lệnh bằng cách giảm một bộ đếm rồi quay về nhãn cũ nếu số đếm chưa bằng 0.
- [Bài 52 · Con trỏ và chỉ số mảng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-467) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-467 "Đổi chỉ số thành địa chỉ") — Với mảng số nguyên 32 bit, phần tử thứ i nằm cách đầu mảng bao nhiêu byte? Thử dịch trái trước khi cộng.
- [Bài 53 · Tính tổng mảng bằng hợp ngữ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-468) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-468 "Vòng lặp trên mảng rỗng") — Một vòng lặp vừa cộng dồn vừa dời con trỏ. Làm sao bảo đảm mỗi phần tử chỉ được đọc một lần?
- [Bài 54 · Chuỗi byte và ký tự kết thúc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-469) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-469 "Đếm byte của một chữ") — Muốn đo chiều dài một chuỗi kết thúc bằng byte 0, CPU phải đọc bao nhiêu byte? Thử với chuỗi rỗng.

#### Hàm, ngăn xếp và chương trình

- [Bài 55 · Gọi hàm và trở về](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-470) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-470 "Theo dấu địa chỉ trở về") — Chương trình gọi hàm nhân đôi rồi quay lại. Hãy theo dõi hai địa chỉ khác nhau do một lệnh JAL tạo ra.
- [Bài 56 · Khung ngăn xếp và ABI](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-471) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-471 "Bảo toàn thanh ghi qua lời gọi") — Hàm ngoài cần gọi hàm trong mà vẫn giữ được đường về và giá trị s0 của bên gọi. Hai giá trị được đặt ở đâu?
- [Bài 57 · Đệ quy và ngăn xếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-472) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-472 "Đếm khung đệ quy thật sự") — Tính n! bằng hàm tự gọi. Mỗi lần quay về, CPU tìm lại n ban đầu bằng cách nào?
- [Bài 58 · Liên kết và địa chỉ theo PC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-473) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-473 "Dời mã mà giữ khoảng cách") — Khi vị trí đoạn mã thay đổi, trình liên kết phải tính lại phần nào để chương trình vẫn tìm đúng một ký hiệu?
- [Bài 59 · Nhân chia với mở rộng M](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-474) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-474 "Chia cho 0 trên RV32M") — Khi chia một số âm, thương làm tròn theo hướng nào và số dư mang dấu gì? Kiểm tra trực tiếp trên RV32M.

### 3. Nâng cao · Thiết kế và đo CPU

Tách chi phí do phụ thuộc lệnh, dự đoán nhánh và bộ nhớ đệm.

#### Thiết kế bộ xử lý

- [Bài 60 · Đường dữ liệu và tín hiệu ghi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-475) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-475 "Hai đường ghi của CPU") — ADD, LW, SW và BEQ đi qua cùng phần cứng. Bộ điều khiển quyết định khi nào ghi thanh ghi, khi nào ghi RAM.
- [Bài 61 · CPU đơn chu kỳ và đường dài nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-476) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-476 "Đường nào ấn định chu kỳ?") — Một lệnh chỉ cần ALU, lệnh khác phải đọc thêm RAM. Vì sao cả hai vẫn phải dùng cùng chu kỳ dài?
- [Bài 62 · CPU đa chu kỳ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-477) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-477 "Bao nhiêu nhịp cho nhánh?") — Nếu chia một lệnh thành nhiều chu kỳ ngắn, mỗi loại lệnh có thể kết thúc ngay khi xong phần việc của nó.
- [Bài 63 · Điều khiển vi chương trình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-478) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-478 "Địa chỉ vi lệnh kế tiếp") — Ai bật tín hiệu ghi ở mỗi chu kỳ? Thử đọc các từ điều khiển từ một ROM nhỏ bên trong bộ xử lý.

#### Đo hiệu năng và năng lượng

- [Bài 64 · CPI trung bình và thời gian CPU](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-479) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-479 "Trọng số của lệnh nhớ") — Một chương trình có ít lệnh truy cập bộ nhớ nhưng chúng có thể chiếm phần lớn thời gian. Làm sao đo đúng?
- [Bài 65 · Độ trễ và thông lượng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-480) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-480 "Xung cao nhưng CPI cũng cao") — Hai CPU có tần số khác nhau. Máy nhiều GHz hơn liệu có hoàn tất công việc trước không?
- [Bài 66 · Giới hạn tăng tốc Amdahl](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-481) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-481 "Cải tiến chỉ một phần") — Tăng tốc một đoạn mã lên bốn lần có làm cả chương trình nhanh gấp bốn? Hãy tách phần có thể cải thiện.
- [Bài 67 · Công suất động và năng lượng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-482) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-482 "Tính thêm điện năng tĩnh") — Giảm xung giúp CPU tiêu thụ ít watt hơn. Năng lượng để hoàn tất cùng một việc có giảm tương ứng không?

#### Đường ống và xung đột

- [Bài 68 · Năm tầng đường ống](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-483) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-483 "Lấp đầy và tháo đường ống") — Một lệnh đi qua năm tầng. Nếu các lệnh độc lập, cần bao nhiêu nhịp để hoàn thành cả dãy?
- [Bài 69 · Đường ống lệnh và xung đột](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-36) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-36 "Hai cặp lệnh phụ thuộc") — I2 cần kết quả I1. I4 lại cần dữ liệu I3 vừa nạp. Vì sao chuyển tiếp chỉ loại được một phần thời gian chờ?
- [Bài 70 · Khoảng chờ sau lệnh nạp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-484) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-484 "Xen công việc độc lập") — LW đã tính xong địa chỉ, nhưng dữ liệu chỉ tới cuối MEM. Có thể dùng thời gian chờ để làm một phép độc lập không?
- [Bài 71 · Xung đột tài nguyên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-485) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-485 "Một cổng có luôn gây chờ?") — Nếu lấy lệnh và đọc dữ liệu cùng dùng một cổng RAM, chuyện gì xảy ra khi IF và MEM cùng cần cổng đó?
- [Bài 72 · Nhánh sai và xóa lệnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-486) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-486 "Xóa hai lệnh đoán sai") — CPU lấy lệnh tiếp theo trước khi biết nhánh ở EX có đổi hướng. Nếu đoán sai, hai lệnh trẻ hơn sẽ đi đâu?

#### Dự đoán và thực thi nhiều lệnh

- [Bài 73 · Dự đoán nhánh bão hòa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-487) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-487 "Dự đoán bằng kết quả lần trước") — Khi vòng lặp thoát một lần rồi lại chạy, bộ dự đoán cần quên thói quen cũ nhanh đến mức nào?
- [Bài 74 · Bộ đệm đích nhánh BTB](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-522) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-522 "Hai nhánh có tranh cùng dòng?") — Dự đoán đúng rằng nhánh sẽ được lấy vẫn chưa cho CPU biết phải nạp lệnh ở địa chỉ nào.
- [Bài 75 · Phát nhiều lệnh trong một nhịp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-488) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-488 "Hai vị trí phát nhưng chỉ một lệnh sẵn sàng") — Hai đơn vị tính có luôn xử lý được hai lệnh mỗi nhịp? Thử thêm một phụ thuộc giữa hai lệnh liền nhau.
- [Bài 76 · Đổi tên thanh ghi vật lý](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-489) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-489 "Hai phiên bản của x5") — Hai lệnh cùng ghi x5, còn một lệnh ở giữa cần x5 cũ. Làm sao tách hai phiên bản mà vẫn đọc đúng?
- [Bài 77 · Hoàn tất và cam kết theo thứ tự](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-490) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-490 "Khi lệnh cuối xong sớm") — Một lệnh nhân chậm ở đầu hàng, hai phép cộng sau xong trước. Khi nào kết quả của chúng mới được công nhận?

#### Tổ chức và chính sách cache

- [Bài 78 · Tính cục bộ của dữ liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-491) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-491 "Bước nhảy bằng kích thước dòng") — Tại sao duyệt các phần tử liên tiếp có thể cần ít lần nạp từ RAM hơn khi nhảy xa từng bước?
- [Bài 79 · Ánh xạ bộ nhớ đệm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-37) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-37 "Xen kẽ hai địa chỉ") — Vì sao hai khối liên tục đẩy nhau ra dù cache còn chỗ? Giữ nguyên dung lượng và thay số đường mỗi tập.
- [Bài 80 · Thay dòng theo LRU và FIFO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-492) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-492 "FIFO có đổi thứ tự khi trúng?") — Hai bộ nhớ cùng ba dòng, cùng một dãy đọc. Vì sao sau một lần trúng, chúng có thể loại hai khối khác nhau?
- [Bài 81 · Ba nguyên nhân trượt cache](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-519) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-519 "Phân loại trượt khi không còn xung đột") — Khi một yêu cầu trượt, đó là lần đầu gặp khối, thiếu chỗ thật sự hay do nhiều khối tranh cùng một tập?
- [Bài 82 · Ghi xuyên và ghi trả](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-493) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-493 "Ghi RAM cả khi cache trúng") — Ghi hai lần cùng một địa chỉ. RAM phải nhận dữ liệu hai lần hay chỉ khi khối bị đẩy ra?
- [Bài 83 · Thời gian truy cập trung bình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-494) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-494 "L2 luôn trúng vẫn tốn thời gian") — Trượt L1 chưa chắc phải xuống RAM. Làm sao tính chi phí khi chỉ một phần nhỏ yêu cầu tiếp tục trượt L2?
- [Bài 84 · Hai tầng cache và tỉ lệ trượt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-523) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-523 "Phân biệt tỉ lệ cục bộ và toàn cục") — L2 báo trượt 25% nhưng chỉ một phần nhỏ yêu cầu CPU phải xuống RAM. Hai tỉ lệ này dùng mẫu số nào?
- [Bài 85 · Chia khối khi duyệt ma trận](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-524) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-524 "Đọc theo từng ô vuông") — Ma trận lưu theo hàng nhưng chương trình đọc theo cột. Đổi thứ tự vòng lặp có giảm số lần đọc lại dòng cache không?

#### Từ địa chỉ đến ô nhớ vật lý

- [Bài 86 · Tách nhãn, tập và độ lệch](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-495) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-495 "Tách trường địa chỉ 0x12AB") — Từ một địa chỉ byte, phần nào chọn tập, phần nào xác nhận đúng khối và phần nào chọn byte?
- [Bài 87 · Ô SRAM, DRAM và làm tươi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-496) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-496 "Làm tươi khi điện tích đã thấp") — Một ô DRAM giữ bit bằng điện tích. Nếu không làm tươi đúng lúc, bộ đọc còn phân biệt được 1 với 0 không?
- [Bài 88 · Hàng mở trong DRAM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-497) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-497 "Đổi hàng sau mỗi lần đọc") — Hai lần đọc cùng ngân hàng DRAM có thể mất thời gian khác nhau. Hàng nào đang nằm trong bộ đệm hàng?
- [Bài 89 · Sửa một lỗi bit trong bộ nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-498) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-498 "Định vị bit bị lật") — Bảy ô lưu bốn bit dữ liệu và ba bit kiểm tra. Bằng cách nào bộ nhớ xác định được một ô bị lật?
- [Bài 90 · Bộ nhớ không đồng nhất NUMA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-525) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-525 "Đếm lượt truy cập từ xa") — Hai socket nhìn thấy cùng một không gian địa chỉ. Vì sao chuyển luồng sang socket khác có thể làm tăng độ trễ?

### 4. Ứng dụng · Ghép thành hệ thống

Dịch địa chỉ, lập ngân sách băng thông và so sánh các cách chạy song song.

#### Dịch địa chỉ và đặc quyền

- [Bài 91 · Dịch địa chỉ hai cấp Sv32](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-499) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-499 "Byte cuối của trang Sv32") — CPU có địa chỉ ảo, còn RAM cần địa chỉ vật lý. MMU đọc hai mục bảng trang nào trước khi tới dữ liệu?
- [Bài 92 · TLB và chi phí dịch địa chỉ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-500) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-500 "Chi phí của sáu lần dịch") — Một trượt TLB có phải là lỗi trang không? Theo dõi chi phí khi bản dịch vẫn có sẵn trong bảng trang.
- [Bài 93 · Kiểm tra quyền của trang](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-501) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-501 "Cho chạy có đồng nghĩa cho ghi?") — Có bản dịch địa chỉ chưa đủ để ghi dữ liệu. Những bit nào trong PTE cho phép tiến trình đọc, ghi hoặc chạy lệnh?
- [Bài 94 · Bẫy, ECALL và thanh ghi CSR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-502) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-502 "Vectơ cho ngắt hẹn giờ") — Khi ECALL hoặc ngắt bộ hẹn giờ xảy ra, phần cứng phải giữ địa chỉ nào để có thể trở về đúng chỗ?

#### Vào ra và truyền dữ liệu

- [Bài 95 · Vào ra ánh xạ bộ nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-503) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-503 "Đọc thanh ghi thiết bị") — Đọc một địa chỉ có thể lấy dữ liệu từ thiết bị thay vì RAM. Vì sao CPU cần kiểm tra cờ sẵn sàng trước?
- [Bài 96 · Thăm dò hay dùng ngắt?](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-504) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-504 "Độ trễ kể từ lúc có dữ liệu") — Thiết bị báo kết quả sau vài nhịp. Đọc cờ liên tục và chờ ngắt khác nhau thế nào về độ trễ và thời gian CPU bận?
- [Bài 97 · Truyền khối bằng DMA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-505) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-505 "Tách thời gian CPU khỏi DMA") — Chuyển cả khối dữ liệu từ thiết bị vào RAM. CPU có phải tự sao chép từng từ khi dùng DMA không?
- [Bài 98 · Băng thông và truyền theo cụm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-506) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-506 "Cái giá của từng cụm ngắn") — Một bus truyền 8 byte mỗi nhịp. Vì sao chép khối 64 byte thường chậm hơn phép chia cho băng thông đỉnh?

#### Song song, nhất quán và thực hành

- [Bài 99 · SIMD và phần tử dư](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-507) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-507 "Lượt cuối thiếu một phần tử") — Cộng hai mảng sáu phần tử với bốn làn song song. Lượt cuối có đủ dữ liệu cho mọi làn không?
- [Bài 100 · Phân kỳ nhánh trên GPU](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-520) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-520 "Đếm công việc sau phân nhánh") — Tám luồng cùng nhóm GPU rẽ sang hai nhánh khác nhau. Tại sao cả nhóm có thể phải thực hiện cả hai đường?
- [Bài 101 · Xung đột bank trên GPU](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-526) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-526 "Khi mọi làn cùng đọc một từ") — Tám làn cùng đọc tám từ. Đổi khoảng cách địa chỉ khiến nhiều làn phải chờ dù mỗi làn đọc đúng một từ.
- [Bài 102 · Tăng biến nguyên tử với LR và SC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-508) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-508 "Phát hiện ghi có điều kiện thất bại") — Hai lõi cùng tăng một bộ đếm từ 0. Nếu cả hai đều đọc giá trị cũ trước khi ghi, kết quả cuối có luôn bằng 2?
- [Bài 103 · Nhất quán cache MESI](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-509) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-509 "Bản sao nào còn hợp lệ?") — Hai lõi cùng đọc rồi một lõi ghi một từ. Bản sao bên kia còn được phép dùng ngay không?
- [Bài 104 · Chia sẻ giả giữa hai lõi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-510) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-510 "Dời hai biến khỏi cùng dòng") — A và B ghi hai biến riêng biệt nhưng dòng cache vẫn chuyển qua lại. Dời biến thứ hai có giảm số lần hủy không?
- [Bài 105 · Thứ tự bộ nhớ và FENCE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-511) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-511 "Đọc dữ liệu sau cờ sẵn sàng") — Lõi A công bố dữ liệu rồi bật cờ. Lõi B thấy cờ bằng 1 có chắc sẽ đọc được dữ liệu mới không?
- [Bài 106 · Trần hiệu năng Roofline](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-527) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-527 "Tốc độ đỉnh có phải tốc độ thực?") — Tăng số phép tính mỗi giây của CPU có luôn giúp một vòng lặp nhanh hơn?
- [Bài 107 · Thực hành tổng hợp · Tổng mảng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-512) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-512 "Vòng lặp với bước nhảy 64 byte") — Cùng tính 1 + 2 + … + n bằng RISC-V. Chỉ đổi khoảng cách giữa các số trong RAM thì chương trình có chạy lâu hơn không?

## 2. Hệ điều hành · 97 bài

[Lộ trình đầy đủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh-he-dieu-hanh) · [7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#he-dieu-hanh-nhap-mon)

### 1. Nền tảng · Theo dấu một chương trình

Phân biệt tiến trình, luồng và các tài nguyên có thể dùng chung.

#### Bắt đầu với hệ điều hành

- [Bài 108 · Hệ điều hành làm gì?](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-403) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-403 "Bị từ chối vẫn tốn thời gian") — Bạn bấm mở tệp. Ứng dụng nhờ hệ điều hành làm gì trước khi những byte đầu tiên xuất hiện?
- [Bài 109 · Trạng thái tiến trình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-6) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-6 "CPU làm gì khi chỉ có một tiến trình?") — Khi ứng dụng đọc một tệp từ ổ đĩa, CPU có thể xử lý công việc khác trong lúc đợi dữ liệu.
- [Bài 110 · Lưu và khôi phục ngữ cảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-406) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-406 "Đừng lấy nhầm PC của B") — Khi CPU đổi từ tiến trình này sang tiến trình khác, làm sao tiến trình cũ chạy tiếp đúng chỗ?
- [Bài 111 · Tạo tiến trình với fork và exec](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-407) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-407 "Đếm tiến trình mới sinh") — Mỗi tiến trình đang chạy cùng gọi fork một lần. Sau vài vòng có bao nhiêu tiến trình?
- [Bài 112 · Mô tả tệp mở sau fork](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-528) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-528 "Hai lần mở cùng một tệp") — Cha và con có bảng mô tả tệp riêng. Nếu cùng đọc một tệp, tại sao con đôi lúc bắt đầu ở giữa tệp?
- [Bài 113 · Tín hiệu bị chặn và hàng chờ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-529) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-529 "Không gộp tín hiệu thời gian thực") — Một tiến trình chặn tạm một loại tín hiệu. Khi bỏ chặn, gửi bốn lần có luôn dẫn tới bốn lần xử lý?

#### Luồng và giao tiếp giữa tiến trình

- [Bài 114 · Luồng và giới hạn tăng tốc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-408) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-408 "Tám lõi chia nhau phần nào?") — Chia việc cho bốn lõi có luôn chạy nhanh gấp bốn lần? Hãy thử giữ lại một phần việc bắt buộc chạy tuần tự.
- [Bài 115 · Ống dẫn giữa hai tiến trình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-409) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-409 "Đánh thức đầu ghi của ống") — Một chương trình ghi nhanh hơn chương trình kia đọc. Nếu ống dẫn hết chỗ, các byte còn lại đi đâu?
- [Bài 116 · Bộ nhớ chung và sao chép](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-410) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-410 "Chi phí thiết lập cho một lần gửi") — Hai tiến trình có thể nhìn cùng dữ liệu dù địa chỉ ảo khác nhau. Khi nào việc thiết lập vùng chung có lợi?

### 2. Cốt lõi · Phân chia CPU

Vẽ biểu đồ chạy, tính thời gian chờ và kiểm tra hạn hoàn thành.

#### Lập lịch trên một CPU

- [Bài 117 · FCFS · Ai đến trước chạy trước](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-411) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-411 "Tính thời gian chờ trung bình") — Ba chương trình cùng cần CPU. Hãy đọc biểu đồ thời gian từ trái sang phải để xem mỗi chương trình phải chờ bao lâu.
- [Bài 118 · SJF · Chọn việc ngắn nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-412) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-412 "Tiến trình ngắn đến muộn") — Khi CPU rảnh, nếu biết công việc nào sẽ xong nhanh nhất thì chọn nó có lợi gì?
- [Bài 119 · SRTF · Thời gian còn lại ngắn nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-38) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-38 "So thời gian còn lại khi có việc mới") — Một việc ngắn vừa đến khi CPU đang xử lý việc dài. Có nên ngắt việc đang chạy để giảm thời gian chờ trung bình?
- [Bài 120 · Round Robin · Lập lịch vòng tròn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-7) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-7 "Luân phiên đến khi một bên xong") — Nếu chương trình chạy lâu, tiến trình khác phải đợi bao lâu? Round Robin giới hạn thời gian CPU dành cho mỗi lượt.
- [Bài 121 · Lát thời gian và chi phí đổi việc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-427) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-427 "Số lần đổi CPU thực tế") — Chia nhỏ lát thời gian có giúp phản hồi sớm hơn nếu mỗi lần đổi tiến trình cũng tốn thời gian?

#### Ưu tiên và chống bỏ đói

- [Bài 122 · Lập lịch theo ưu tiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-413) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-413 "Tiến trình ưu tiên chen ngang") — Một tác vụ khẩn xuất hiện giữa chừng. Nó có thể được lấy CPU ngay hay phải đợi tác vụ hiện tại?
- [Bài 123 · Tăng ưu tiên theo thời gian chờ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-414) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-414 "Đợi đủ kỳ mới được nâng hạng") — Nếu việc ưu tiên thấp liên tục bị vượt qua, có thể nâng hạng của nó theo thời gian chờ thế nào?
- [Bài 124 · HRRN · Ưu tiên tỉ số phản hồi cao](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-415) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-415 "Chọn theo tỉ số phản hồi") — Làm thế nào cân nhắc đồng thời thời gian đã đợi và lượng CPU còn cần?
- [Bài 125 · MLFQ · Hàng đợi nhiều mức phản hồi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-416) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-416 "Độ trễ tới lượt đầu") — Cùng một tiến trình, vì sao lượt đầu được chạy ngay nhưng lượt sau lại phải nhường việc mới?

#### Chia sẻ CPU và cân bằng tải

- [Bài 126 · Lottery · Chia CPU bằng xổ số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-417) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-417 "Đo sai lệch sau một dãy vé") — Một chương trình giữ 3 trong 10 vé. Sau 12 lượt, nó có chắc được chạy đúng 30% thời gian?
- [Bài 127 · Stride · Chia lượt theo bước nhảy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-418) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-418 "Bước nhảy bằng nhau") — Nếu muốn giữ tỉ lệ vé nhưng tránh dao động do rút thăm, ta có thể ghi nợ CPU như thế nào?
- [Bài 128 · CFS · Thời gian chạy ảo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-419) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-419 "Thời gian ảo của hai luồng") — Nếu P2 có trọng số lớn hơn P1, làm sao đo thời gian đã dùng để chia CPU theo trọng số?
- [Bài 129 · Cân bằng tải trên hai lõi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-422) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-422 "Đạt cận dưới trên hai lõi") — Bốn việc độc lập đã sẵn sàng. Chia đều số việc có chắc giúp hai lõi kết thúc cùng lúc?

#### Lập lịch thời gian thực

- [Bài 130 · RMS · Ưu tiên chu kỳ ngắn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-420) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-420 "Phân biệt cận đủ và quá tải") — Một cảm biến cần xử lý sau mỗi 5 ms, cảm biến kia sau mỗi 7 ms. Luôn ưu tiên cảm biến nhanh hơn có kịp cả hai hạn?
- [Bài 131 · EDF · Ưu tiên hạn gần nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-421) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-421 "Quan sát ngắn có đủ kết luận?") — Thay vì giữ nguyên mức ưu tiên, ta chọn lượt có hạn chót gần nhất. Lịch mới khác lịch RMS ở đâu?

### 3. Nâng cao · Đồng bộ và bộ nhớ ảo

Phân tích tranh chấp, tránh bế tắc và so sánh chính sách thay trang.

#### Vùng tới hạn và khóa

- [Bài 132 · Tranh chấp dữ liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-8) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-8 "Khóa phải bao trọn những bước nào?") — Hai luồng cùng tăng một biến đếm. Nếu cùng đọc giá trị cũ trước khi ghi, một lần tăng có thể bị mất.
- [Bài 133 · Loại trừ tương hỗ với Peterson](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-371) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-371 "Người ghi turn cuối cùng") — Hai luồng đều muốn vào vùng tới hạn. Biến lượt và hai cờ quan tâm giúp phân xử khi cả hai cùng giơ cờ.
- [Bài 134 · Test-and-Set và Compare-and-Swap](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-372) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-372 "Ghi logic trong một vòng CAS") — Nhiều luồng cùng thử lấy một khóa đang rảnh. Hai lệnh nguyên tử bảo đảm chỉ một bên thắng nhưng số lần ghi logic có thể khác.
- [Bài 135 · Khóa quay và mutex ngủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-373) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-373 "Cùng phí CPU, khác lúc lấy khóa") — Luồng thứ hai nên quay chờ hay nhường lõi? So chi phí xử lý và thời điểm lấy được khóa trên máy có hai lõi.
- [Bài 136 · Futex và cửa sổ đánh thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-530) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-530 "Mất thông báo trước khi ngủ") — B vừa thấy khóa bận thì A nhả khóa. Nếu lời đánh thức đã đi qua, làm sao B tránh ngủ mãi?
- [Bài 137 · Semaphore đếm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-374) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-374 "Chuyển thẳng giấy phép") — Năm tác vụ cùng muốn dùng một nhóm máy in. Theo dõi từng giấy phép trống và từng tác vụ phải ngủ.

#### Phối hợp nhiều luồng

- [Bài 138 · Bộ đệm hữu hạn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-375) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-375 "Khi hai con trỏ lại bằng nhau") — Một bên đặt sản phẩm vào vòng đệm, bên kia lấy ra theo thứ tự. Điều gì xảy ra khi con trỏ ghi bắt kịp con trỏ đọc?
- [Bài 139 · Bài toán đọc và ghi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-376) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-376 "Ưu tiên người ghi đang chờ") — Một người ghi đang xếp hàng khi vẫn còn người đọc. Nếu thêm người đọc mới, cho vào luôn hay bắt đợi?
- [Bài 140 · Monitor và biến điều kiện](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-378) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-378 "Đánh thức nhiều hơn số phần tử") — Bốn luồng ngủ vì hàng đợi rỗng. Khi được đánh thức cùng lúc, chúng có chắc mỗi người đều lấy được một món?
- [Bài 141 · Hàng rào đồng bộ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-379) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-379 "Tính tổng thời gian chờ hàng rào") — Bốn luồng cùng tính một phần kết quả. Trước khi ghép, tất cả phải đợi luồng cuối cùng tới hàng rào.
- [Bài 142 · Đảo ngược và kế thừa ưu tiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-380) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-380 "Kế thừa ưu tiên rút ngắn chờ") — Luồng ưu tiên cao H đợi khóa của L. Vì sao một công việc M không hề cần khóa lại có thể kéo dài thời gian chờ của H?

#### Bế tắc và cách phòng ngừa

- [Bài 143 · Bế tắc khi giữ khóa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-9) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-9 "Cùng thứ tự lấy hai khóa") — P1 và P2 cùng cần hai khóa. Nếu mỗi tiến trình giữ một khóa và chờ khóa kia, cả hai có thể đứng yên mãi.
- [Bài 144 · Bữa tối của các triết gia](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-377) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-377 "Cạnh nối hai đầu vòng đũa") — Mỗi người cần hai chiếc đũa cạnh mình mới ăn được. Nếu ai cũng cầm một chiếc rồi chờ, làm sao phá thế vòng tròn?
- [Bài 145 · Chu trình chờ tài nguyên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-381) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-381 "Chuỗi dài có phải là vòng?") — Một luồng đứng ngoài cũng bị kẹt sau nhóm bế tắc. Phân biệt người nằm trong vòng chờ với người chỉ phụ thuộc vào vòng đó.
- [Bài 146 · Bế tắc với nhiều bản sao tài nguyên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-382) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-382 "Tìm thứ tự hoàn tất khả thi") — Mỗi loại tài nguyên có nhiều bản sao. Một vòng phụ thuộc chưa đủ kết luận. Liệu tài nguyên trả từ nơi khác có cứu được cả nhóm?

#### Tránh và phục hồi bế tắc

- [Bài 147 · Thuật toán an toàn Banker](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-383) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-383 "Không an toàn có chắc đã bế tắc?") — Nếu mọi tiến trình đều yêu cầu tối đa như đã khai báo, hệ thống còn thứ tự nào để tất cả có thể hoàn thành?
- [Bài 148 · Banker xét yêu cầu cấp phát](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-384) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-384 "Phân biệt cấp thử và cấp thật") — Tài nguyên đang rảnh và yêu cầu nằm trong định mức. Cấp ngay có làm mất chuỗi an toàn không?
- [Bài 149 · Phục hồi sau bế tắc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-385) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-385 "Cái giá của hủy đồng loạt") — Ba tác vụ vướng vào một vòng khóa. Có cần hủy cả ba hay chỉ cần quay lui một tác vụ để phần còn lại chạy tiếp?

#### Cấp phát và phân mảnh bộ nhớ

- [Bài 150 · Cấp phát liên tục với First Fit](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-355) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-355 "Tổng trống lớn nhưng không liền") — Tổng bộ nhớ còn nhiều, nhưng một yêu cầu liên tục chỉ dùng được một vùng đủ lớn. Nên dừng tìm ở đâu?
- [Bài 151 · Best Fit và Worst Fit](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-356) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-356 "Vùng rộng nhất để lại gì?") — Giữa nhiều vùng đủ chỗ, hãy thử để lại phần dư nhỏ nhất rồi đổi sang phần dư lớn nhất.
- [Bài 152 · Next Fit và con trỏ vòng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-357) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-357 "Con trỏ đi qua cuối danh sách") — Lần cấp sau không nhất thiết phải quét từ đầu. Con trỏ vòng sẽ ghé vùng nào tiếp theo?
- [Bài 153 · Phân mảnh và dồn bộ nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-358) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-358 "Không thể di dời khối") — Có 7 KiB trống nhưng vùng lớn nhất chỉ dài 3 KiB. Dời tiến trình có giúp cấp một khối 6 KiB?
- [Bài 154 · Hệ khối đôi Buddy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-359) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-359 "Khối đôi đang được sử dụng") — Từ một khối 32 KiB, chia đôi đến cỡ vừa đủ. Sau khi giải phóng có thể ghép lại tới đâu?
- [Bài 155 · Slab và cấp phát đối tượng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-531) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-531 "Trang còn trống có trả được chưa?") — Cấp phát nhiều đối tượng nhỏ có cần một trang riêng cho từng đối tượng không?

#### Không gian địa chỉ và dịch địa chỉ

- [Bài 156 · Phân đoạn và kiểm tra biên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-360) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-360 "Giới hạn có tính điểm cuối?") — Một con trỏ gồm số đoạn và độ lệch. Chỉ cộng với địa chỉ nền sau khi kiểm tra giới hạn.
- [Bài 157 · Phân trang bộ nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-10) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-10 "Đổi khung, giữ nguyên độ lệch") — CPU dùng địa chỉ ảo. Bộ quản lý bộ nhớ tra bảng trang để tìm đúng vị trí dữ liệu trong RAM.
- [Bài 158 · Phân trang hai cấp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-361) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-361 "Hai chỉ số và một độ lệch") — Thay một bảng trang lớn bằng thư mục và các bảng con. Ba nhóm bit địa chỉ dẫn tới byte cần đọc.
- [Bài 159 · TLB và thời gian truy cập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-362) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-362 "Trượt hiếm nhưng tra hai cấp") — Một lần tra nhanh có thể tiết kiệm bao nhiêu thời gian nếu chỉ 9 trong 10 địa chỉ tìm thấy trong TLB?

#### Bộ nhớ ảo và thay trang

- [Bài 160 · Nạp trang theo yêu cầu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-363) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-363 "Đổi từ mili giây sang nano giây") — Một lỗi trang mất vài mili giây. Liệu chỉ mười lỗi trên một triệu truy cập có làm chậm đáng kể?
- [Bài 161 · Sao chép khi ghi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-364) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-364 "Hai lần ghi cùng trang") — Sau fork, cha và con nhìn thấy cùng dữ liệu. Khi con ghi vào một trang, bản của cha có thay đổi?
- [Bài 162 · Ánh xạ tệp với mmap](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-533) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-533 "Ghi riêng lên tệp ánh xạ") — Cùng sửa một byte qua vùng ánh xạ tệp. Khi nào tiến trình thứ hai thấy byte mới và khi nào dữ liệu được ghi về tệp?
- [Bài 163 · Thuật toán thay trang](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-39) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-39 "FIFO với bốn khung") — Khi RAM đầy mà trang cần đọc chưa có mặt, hệ điều hành phải chọn một trang để thay. Thêm khung có luôn giảm lỗi trang?
- [Bài 164 · Clock và cơ hội thứ hai](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-365) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-365 "Kim phải đi bao xa?") — Mỗi khung có một bit đánh dấu vừa dùng. Kim đồng hồ sẽ dừng ở đâu khi tất cả khung đều đã đầy?
- [Bài 165 · LFU và tuổi của bộ đếm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-366) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-366 "Phá hòa trong LFU") — Một trang từng rất phổ biến có thể giữ khung quá lâu. Thử giảm một nửa bộ đếm để ưu tiên các lần dùng gần đây.
- [Bài 166 · Nghịch lý Bélády](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-367) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-367 "Thêm một khung với LRU") — Cùng dãy truy cập, thêm một khung đôi khi lại gây nhiều lỗi hơn. Chạy song song hai bộ nhớ để tìm thời điểm đảo chiều.

#### Kiểm soát áp lực bộ nhớ

- [Bài 167 · Tập làm việc và tải trang](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-368) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-368 "Loại trùng trước khi cộng") — Hai tiến trình cùng hoạt động. Ước lượng tổng số trang cần giữ để hạn chế việc nạp và đẩy trang liên tục.
- [Bài 168 · Tần suất lỗi trang PFF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-369) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-369 "Điều chỉnh khung ở đúng ngưỡng") — Làm sao quyết định tăng hoặc giảm số khung khi tiến trình chuyển sang giai đoạn truy cập khác?
- [Bài 169 · Cấp phát khung và thay trang cục bộ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-370) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-370 "Một tiến trình có thể đẩy trang của tiến trình kia") — Một tiến trình đọc dữ liệu mới. Vì sao tiến trình khác có thể mất trang dù chưa chạy thêm lệnh nào?

### 4. Ứng dụng · Lưu trữ, cách ly và triển khai

Theo dõi tệp và tài nguyên qua biên container, xếp Pod và kiểm tra một lần phát hành.

#### Thiết bị và vào ra

- [Bài 170 · Thăm dò hay chờ ngắt?](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-404) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-404 "Phát hiện đúng giờ vẫn tốn CPU") — Thiết bị hoàn tất một yêu cầu sau vài mili giây. CPU nên hỏi liên tục hay đợi thiết bị báo?
- [Bài 171 · Chuyển dữ liệu bằng DMA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-405) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-405 "Khối nhỏ có đáng dùng DMA?") — Để chuyển một khối dữ liệu vào RAM, CPU có cần tự chép từng từ máy?
- [Bài 172 · epoll theo mức và theo cạnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-534) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-534 "Khi nào nên dừng đọc?") — Một socket có dữ liệu nhưng vòng lặp chờ không nhận thêm sự kiện. Chương trình đã đọc hết bộ đệm chưa?
- [Bài 173 · Độ trễ ổ đĩa từ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-386) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-386 "Đợi đĩa quay trung bình") — Đầu đọc đã đến đúng rãnh. Vì sao vẫn phải chờ trước khi đọc được dữ liệu?

#### Lập lịch đầu đọc đĩa

- [Bài 174 · FCFS trên đĩa từ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-387) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-387 "Giữ thứ tự đến trên đĩa") — Nếu phục vụ theo thứ tự đến, đầu đọc có phải liên tục đổi hướng giữa hai đầu đĩa?
- [Bài 175 · SSTF và yêu cầu gần nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-388) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-388 "Tính lại khoảng cách sau mỗi lượt") — Chọn yêu cầu có quãng dịch ngắn nhất tại mỗi lượt có luôn cho tổng đường đi nhỏ nhất?
- [Bài 176 · SCAN và hành trình tới biên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-389) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-389 "SCAN có đi đến trụ 0?") — Đầu đọc đi như thang máy. Nếu còn việc ở hướng ngược lại, nó đổi hướng ở đâu?
- [Bài 177 · C-SCAN và quét vòng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-390) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-390 "Tính cả bước quay vòng của C-SCAN") — Nếu chỉ phục vụ khi quét theo một chiều, đầu đọc phải quay lại bao xa để bắt đầu lượt tiếp theo?
- [Bài 178 · LOOK và điểm quay sớm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-391) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-391 "LOOK khi không còn việc phía trước") — Nếu biết trụ xa nhất đang chờ, có thể tránh đi hết tới biên đĩa không?
- [Bài 179 · C-LOOK và bước nhảy vòng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-392) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-392 "Quay tới yêu cầu nhỏ nhất") — Không quét tới biên và chỉ phục vụ một hướng, đầu đọc quay về trụ nào khi hết việc phía trước?

#### Ổ thể rắn và mảng đĩa

- [Bài 180 · SSD và thu gom rác](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-393) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-393 "Phí chép trang sống trên SSD") — Máy tính chỉ ghi ba trang mới. Vì sao ổ SSD lại phải ghi đến tám trang vật lý?
- [Bài 181 · RAID 0 và RAID 1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-394) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-394 "Một đĩa gương bị hỏng") — Hai ổ cùng cỡ. Chia dải và phản chiếu khác nhau thế nào nếu một ổ ngừng hoạt động?
- [Bài 182 · RAID 5 và khôi phục khối](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-395) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-395 "Khôi phục chính khối chẵn lẻ") — Một khối dữ liệu biến mất. Khối chẵn lẻ và các khối còn lại có đủ để khôi phục không?

#### Tổ chức tệp và khối dữ liệu

- [Bài 183 · Cấp phát tệp liên tục](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-396) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-396 "Định vị byte gần cuối tệp") — Hệ điều hành chỉ biết khối đầu và chiều dài của một tệp liên tục. Làm thế nào để đọc ngay một byte ở giữa?
- [Bài 184 · Cấp phát tệp liên kết](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-397) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-397 "Phí đi theo liên kết") — Các khối nằm rải rác trên đĩa. Để đọc khối cuối, hệ thống phải đi qua bao nhiêu con trỏ?
- [Bài 185 · Cấp phát tệp theo chỉ mục](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-398) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-398 "Đọc byte đầu cũng cần chỉ mục") — Nếu gom địa chỉ khối dữ liệu vào một bảng, việc đọc ngẫu nhiên sẽ tốn bao nhiêu lượt truy cập đĩa?
- [Bài 186 · Bitmap và tìm khối trống](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-399) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-399 "Đủ khối rời nhưng thiếu dải liên tiếp") — Đĩa có đủ tổng số khối trống. Liệu có đủ một dải liên tục để cấp phát?
- [Bài 187 · inode và con trỏ gián tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-400) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-400 "Điểm cuối bảng gián tiếp đơn") — Tệp lớn dần. Khi nào hệ thống phải đọc thêm một cấp chỉ mục để tìm đúng khối dữ liệu?

#### Thư mục, quyền và tính nhất quán

- [Bài 188 · Tra cứu đường dẫn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-401) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-401 "Bộ đệm tên giúp bỏ qua mấy bước?") — Tại sao mở một tệp nhỏ trong nhiều thư mục lồng nhau vẫn có thể cần nhiều lần đọc đĩa?
- [Bài 189 · Liên kết cứng và thời điểm thu hồi tệp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-532) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-532 "Xóa tên cuối cùng") — Một tiến trình vẫn đọc được tệp sau khi tên cuối cùng đã bị xóa khỏi thư mục. Khối dữ liệu đang được giữ ở đâu?
- [Bài 190 · Quyền tệp trong Unix](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-423) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-423 "Chọn đúng bộ ba quyền") — Một tệp ghi 640. Chủ sở hữu, thành viên nhóm và những người khác có thể làm gì?
- [Bài 191 · Nhật ký và khôi phục](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-402) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-402 "Mất điện ngay trước COMMIT") — Mất điện sau khi chỉ cập nhật một trong hai khối. Khởi động lại sẽ thấy trạng thái cũ hay trạng thái mới?

#### Ảo hóa và giới hạn tài nguyên

- [Bài 192 · Dịch địa chỉ trong máy ảo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-424) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-424 "Hai lần dịch một địa chỉ") — Hệ điều hành khách tưởng nó đang quản lý RAM thật. Địa chỉ đó đi qua những bảng nào để tới bộ nhớ của máy chủ?
- [Bài 193 · Hạn mức CPU với cgroup](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-425) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-425 "Hạn mức dùng chung nhiều lõi") — Hai luồng có thể dùng hết 40 ms ngân sách chỉ trong 20 ms thực. Điều gì xảy ra với phần còn lại của chu kỳ?

#### Thực hành tổng hợp

- [Bài 194 · Từ lệnh đọc tệp đến RAM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-426) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-426 "Đọc lại sau khi bị đẩy khỏi bộ đệm") — Mở lại cùng một đoạn tệp, ứng dụng thường nhận kết quả sớm hơn. Hãy lần theo hai yêu cầu đọc liên tiếp.

#### Ảnh container và giới hạn bộ nhớ

- [Bài 195 · Các lớp ảnh Docker và bộ nhớ đệm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-695) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-695 "Sao chép cả thư mục sớm") — Khi chỉ sửa mã nguồn, vì sao đặt bước cài thư viện trước bước sao chép mã có thể tiết kiệm thời gian dựng lại?
- [Bài 196 · Lớp ghi của container và volume](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-696) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-696 "Tạo lại với đúng ổ dữ liệu") — Một thư mục lưu báo cáo cần tồn tại sau khi thay container. Dữ liệu nào sống qua thao tác dừng và thao tác xóa?
- [Bài 197 · Giới hạn bộ nhớ bằng cgroup](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-697) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-697 "Đối chiếu giới hạn bộ nhớ") — Một container sắp cấp phát bộ nhớ. Nếu nhóm đã sát giới hạn và chỉ phần đệm có thể thu hồi, còn thiếu bao nhiêu MiB?

#### Điều phối Kubernetes

- [Bài 198 · Xếp Pod theo tài nguyên yêu cầu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-698) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-698 "Xếp Pod theo hai loại tài nguyên") — Một nút Kubernetes còn 1500 millicpu và 1024 MiB có thể nhận thêm bao nhiêu Pod giống nhau?
- [Bài 199 · Pod sẵn sàng và lưu lượng dịch vụ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-699) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-699 "Hai đích thay phiên") — Ba Pod đều ở pha Running. Vì sao Service có thể chỉ gửi yêu cầu tới một hoặc hai Pod trong số đó?
- [Bài 200 · Tính số bản sao theo HPA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-700) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-700 "Giới hạn số bản sao") — Bốn Pod có mức sử dụng CPU trung bình cao hơn mục tiêu. Bộ co giãn ngang đề xuất bao nhiêu bản sao trước và sau khi áp giới hạn?
- [Bài 201 · Ngân sách gián đoạn Pod](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-701) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-701 "Ngân sách gián đoạn tự nguyện") — Khi bảo trì một nút, đã có vài Pod không khỏe. Có thể chủ động đưa thêm mấy Pod khỏe ra khỏi dịch vụ?
- [Bài 202 · Cập nhật cuốn chiếu Deployment](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-702) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-702 "Hai cận của một lần cập nhật") — Khi đổi phiên bản, có thể tạo bao nhiêu Pod mới trước khi phải chờ Pod khác rời đi? Vẫn cần bao nhiêu bản phục vụ?

#### Khởi động và phát hành

- [Bài 203 · Khởi động lạnh của hàm đám mây](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-703) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-703 "Chi phí lạnh phân bổ") — Một lời gọi xử lý trong 40 ms nhưng đôi khi cần khởi tạo thêm môi trường. Khi nào thời gian trung bình che giấu những lần chậm?
- [Bài 204 · CI/CD và điều kiện phát hành](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-704) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-704 "Kiểm thử chặn phát hành") — Sau khi dựng xong một bản, hai nhóm kiểm thử chạy song song. Khi nào bản đó được triển khai và khi nào phải dừng?

## 3. Mạng máy tính · 93 bài

[Lộ trình đầy đủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh-mang-may-tinh) · [7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#mang-nhap-mon)

### 1. Nền tảng · Liên kết và mạng cục bộ

Đo trễ truyền, hiểu cách máy chia sẻ đường truyền và chuyển khung.

#### Gói tin đi từ đâu đến đâu?

- [Bài 205 · Đóng gói dữ liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-11) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-11 "Đếm cả phần cuối khung") — Khi bạn tải một trang web, ai ghi địa chỉ lên dữ liệu? Mỗi tầng mạng thêm một phần thông tin để giao đúng nơi.
- [Bài 206 · Độ trễ trên một liên kết](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-336) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-336 "Bit cuối đến sau bao lâu?") — Một gói tin cần bao lâu để ra khỏi máy gửi và đến máy nhận? Hai khoảng thời gian này phụ thuộc vào hai yếu tố khác nhau.
- [Bài 207 · Lưu rồi chuyển tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-337) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-337 "Bốn gói trên ba chặng") — Ba gói đi qua ba liên kết. Vì sao đường truyền có thể chở cả ba nhanh hơn cách gửi lần lượt từ đầu đến cuối?
- [Bài 208 · Nút thắt và dữ liệu đang bay](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-338) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-338 "Cửa sổ để lấp đầy đường truyền") — Trên đường có một đoạn chậm, cần gửi bao nhiêu byte trước khi chờ phản hồi để tận dụng hết đường truyền?
- [Bài 209 · Hàng đợi và mất gói](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-339) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-339 "Lúc nào hàng đợi tràn?") — Một router chỉ có vài chỗ trống. Khi gói đến dồn dập, gói nào bị bỏ và gói nào phải chờ?

#### Từ tín hiệu đến khung dữ liệu

- [Bài 210 · Tín hiệu và mã đường truyền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-292) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-292 "Mức tín hiệu không đổi giữa hai bit giống nhau") — Bên thu lấy mẫu vào lúc nào nếu năm bit liên tiếp giống nhau? Thử đổi từng bit và đếm các lần tín hiệu chuyển mức.
- [Bài 211 · Giới hạn Nyquist và Shannon](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-293) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-293 "Cận nào chặt hơn?") — Tăng số mức điều chế chưa chắc tăng tốc độ truyền tin cậy. So giới hạn do băng thông với giới hạn do nhiễu.
- [Bài 212 · Đóng khung và nhồi bit HDLC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-294) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-294 "Không bỏ mất bit thứ sáu") — Dữ liệu có thể trùng với cờ kết thúc khung. Bộ phát chèn bit để máy thu luôn phân biệt được hai trường hợp.
- [Bài 213 · Parity hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-295) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-295 "Bốn góc hình chữ nhật") — Một bit lật làm sai một hàng và một cột. Bốn góc hình chữ nhật cùng lật có làm báo động bật lên?
- [Bài 214 · Mã Hamming (7,4)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-296) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-296 "Tổng trọng số các nhóm sai") — Ba bit dự phòng xác định được vị trí của một lỗi bất kỳ trong bảy bit. Xem các nhóm kiểm tra giao nhau ra sao.
- [Bài 215 · Kiểm tra lỗi CRC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-297) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-297 "Chọn số dư để ghép vào dữ liệu") — Vì sao bên nhận có thể kiểm tra khung mà không cần biết trước dữ liệu gốc? Cùng chia từng bit cho đa thức sinh.

#### Chia sẻ đường truyền và Wi-Fi

- [Bài 216 · Hiệu suất khung Ethernet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-298) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-298 "Tải nhỏ nhất của Ethernet") — Khung Ethernet nhỏ nhất có 64 byte, nhưng khoảng cách giữa hai đầu khung liên tiếp dài hơn. Đo chi phí trên dây.
- [Bài 217 · ALOHA chia khe](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-299) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-299 "Mọi trạm đều muốn phát") — Mỗi trạm tự quyết định có phát đầu khe hay không. Khi phát quá thường xuyên, xác suất không ai gửi thành công tăng lên.
- [Bài 218 · Ethernet dùng chung và CSMA/CD](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-300) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-300 "Chọn thời gian lùi tối đa") — Trạm B bắt đầu phát khi tín hiệu A còn đang trên cáp. A phải tiếp tục lắng nghe bao lâu để phát hiện va chạm?
- [Bài 219 · Wi-Fi và CSMA/CA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-301) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-301 "Năm khe kênh rỗi") — Kênh bận khi bộ đếm đang giảm. Máy Wi-Fi sẽ đếm lại từ đầu hay tiếp tục từ giá trị còn lại?
- [Bài 220 · Nút ẩn và RTS/CTS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-302) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-302 "Nút ẩn nhìn thấy kênh rỗi") — Hai máy A và C cùng nghe điểm truy cập AP nhưng không nghe nhau. C định phát giữa lúc A đang truyền. Điều gì giúp C đợi?

#### Chuyển mạch trong mạng LAN

- [Bài 221 · Chuyển mạch Ethernet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-12) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-12 "Học từ địa chỉ nguồn") — Một bộ chuyển mạch mới bật chưa biết máy nào nối với cổng nào. Nó học sơ đồ mạng bằng cách quan sát các khung đi qua.
- [Bài 222 · VLAN và thẻ 802.1Q](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-303) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-303 "Quảng bá có qua được trunk?") — A gửi quảng bá qua hai switch. Chọn VLAN của A để xem máy nào nhận được khung và thẻ nào xuất hiện trên trunk.
- [Bài 223 · Cây bao trùm STP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-304) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-304 "Cổng nào cần chặn để bỏ vòng?") — Ba switch tạo một vòng kín dễ làm quảng bá lặp vô hạn. Điều chỉnh chi phí đường tới gốc để tìm cổng cần chặn.
- [Bài 224 · Gộp liên kết LAG và LACP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-305) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-305 "Khi sáu luồng dồn vào một dây") — Ba dây 1 Gb/s được gộp thành một liên kết logic. Tại sao sáu luồng vẫn có thể chen nhau trên một dây duy nhất?
- [Bài 225 · Bảng luồng trong mạng SDN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-541) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-541 "Chỉ một luật được chọn") — Hai quy tắc cùng khớp một khung. Switch chọn theo số trường khớp hay theo độ ưu tiên đã cấu hình?

### 2. Cốt lõi · Địa chỉ và định tuyến

Chia mạng, tra tiền tố dài nhất và giải thích đường đi giữa hai mạng.

#### Chia mạng và cấp địa chỉ IPv4

- [Bài 226 · Địa chỉ IP và mạng con](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-13) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-13 "Hai địa chỉ khác octet thứ ba") — Hai máy có địa chỉ gần giống nhau có cần qua bộ định tuyến? Độ dài tiền tố cho biết bao nhiêu bit thuộc về phần mạng.
- [Bài 227 · Chia mạng VLSM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-306) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-306 "Phần còn lại của mạng /24") — Một phòng cần 50 máy, phòng khác chỉ cần 12. Làm sao chia một /24 mà không cấp hai khối cùng cỡ?
- [Bài 228 · Gộp tuyến CIDR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-307) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-307 "Gộp hai tiền tố liền kề") — Hai tuyến /26 liền nhau có luôn gộp được thành một /25 chính xác?
- [Bài 229 · DHCP và thời hạn thuê](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-310) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-310 "Gia hạn thành công ngay T1") — Máy mới chưa có địa chỉ IPv4. Khi nào máy được dùng địa chỉ và khi nào phải xin gia hạn?
- [Bài 230 · ARP và cổng mặc định](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-309) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-309 "Hai đích ở hai tầng") — Máy .20 muốn gửi sang mạng khác. Vì sao địa chỉ MAC đích lại là của cổng mặc định?

#### Chuyển tiếp gói tin và IPv6

- [Bài 231 · Chọn tiền tố dài nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-308) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-308 "Chỉ so độ dài của tuyến khớp") — Một gói đồng thời khớp ba tuyến. Bộ định tuyến chọn cổng nào để chuyển tiếp?
- [Bài 232 · NAT và PAT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-311) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-311 "Cùng cổng trong, khác cổng ngoài") — Hai máy dùng chung một địa chỉ IPv4 công cộng và cùng cổng nguồn. Router trả dữ liệu về đúng máy bằng cách nào?
- [Bài 233 · Phân mảnh IPv4](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-312) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-312 "Đơn vị của Fragment Offset") — Một datagram dài hơn MTU. Theo dõi vị trí từng mảnh và vì sao offset phải tính theo đơn vị 8 byte.
- [Bài 234 · TTL và ICMP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-313) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-313 "Gói hết TTL ở đâu?") — Với ba router nối tiếp, TTL bao nhiêu để một gói ICMP Echo đến được đích?
- [Bài 235 · Địa chỉ IPv6 và SLAAC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-314) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-314 "Địa chỉ tự tạo vẫn cần kiểm tra") — Máy nhận một tiền tố /64. Ghép định danh giao diện vào đâu trong địa chỉ 128 bit?
- [Bài 236 · NDP và tìm láng giềng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-315) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-315 "Địa chỉ đích của Neighbor Solicitation") — IPv6 tìm địa chỉ lớp liên kết mà không phát quảng bá tới mọi máy trong LAN như thế nào?
- [Bài 237 · Tìm MTU đường đi với IPv6](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-535) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-535 "Giảm gói sau thông báo Packet Too Big") — Liên kết đầu mang được gói 1.500 byte. Vì sao máy gửi vẫn có thể phải giảm kích thước gói ở giữa đường?

#### Định tuyến trong một mạng

- [Bài 238 · RIP và Bellman–Ford](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-316) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-316 "Đường thay thế khi liên kết đứt") — Không biết toàn bộ sơ đồ, router A vẫn tính được số bước tới mạng X qua những láng giềng nào?
- [Bài 239 · RIP và poison reverse](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-317) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-317 "Không học lại tuyến của chính mình") — Sau khi mất đường tới X, A có thể tin nhầm B còn đường dù chính B học từ A.
- [Bài 240 · OSPF và lan truyền LSA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-318) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-318 "LSA trùng và quyết định SPF") — Khi giá liên kết A–B đổi, các router đồng bộ bản đồ trước khi tính lại đường đi ra sao?
- [Bài 241 · Định tuyến với Dijkstra](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-40) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-40 "Láng giềng gần nhất chưa chắc là chặng tốt nhất") — Các bộ định tuyến cùng biết sơ đồ liên kết. Từ A tới D, chặng nào nên đi trước để tổng chi phí tuyến nhỏ nhất?

#### Kết nối các mạng lớn

- [Bài 242 · BGP và chính sách liên miền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-319) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-319 "Loại vòng trước khi xét ưu tiên") — Hai nhà mạng cùng đưa đường đến một tiền tố. Tại sao đường nhiều AS hơn vẫn có thể thắng?
- [Bài 243 · Chuyển mạch nhãn MPLS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-320) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-320 "Đổi nhãn MPLS có cộng thêm đầu?") — Theo dõi nhãn thay đổi qua các trạm chuyển mạch mà địa chỉ IP đích vẫn giữ nguyên.
- [Bài 244 · Phát đa hướng và RPF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-321) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-321 "Kiểm tra đường về nguồn") — Router nhận cùng gói multicast từ hai hướng. Làm sao tránh phát lại một bản sao đi vòng?
- [Bài 245 · Đa đường đồng chi phí ECMP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-540) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-540 "Số luồng bằng nhau, lượng dữ liệu khác nhau") — Ba đường cùng chi phí nhưng tải có thể lệch. Vì sao chuyển tiếp theo luồng không tự chia đều số byte?

### 3. Nâng cao · Truyền tin tin cậy

Dự đoán lần gửi lại, cửa sổ TCP và ảnh hưởng của hàng đợi.

#### Truyền tin tin cậy

- [Bài 246 · Gửi rồi đợi xác nhận](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-340) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-340 "Truyền từng gói khi mất gói đầu") — Bạn gửi một gói và đợi tin báo đã nhận. Đường truyền làm gì trong lúc chờ?
- [Bài 247 · Gửi lại từ chỗ mất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-341) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-341 "Mất đầu cửa sổ Go-Back-N") — Nếu chỉ gói thứ hai bị mất, vì sao bên gửi có thể phải phát lại cả gói thứ ba và thứ tư?
- [Bài 248 · Gửi lại có chọn lọc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-342) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-342 "Giữ lại gói đến sau khoảng trống") — Nếu máy nhận giữ các gói đến sớm, có thể tiết kiệm bao nhiêu lần gửi lại?

#### Cổng, UDP và kết nối TCP

- [Bài 249 · Cổng và gói UDP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-343) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-343 "Đủ byte nhưng sai cổng") — Một máy có một địa chỉ IP nhưng nhiều ứng dụng cùng chạy. Làm sao gói tin tới đúng ứng dụng?
- [Bài 250 · Tổng kiểm tra Internet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-344) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-344 "Cộng bù một với bit nhớ vòng") — Một bit trên đường bị đổi. Làm thế nào máy nhận nhận thấy dữ liệu đã khác?
- [Bài 251 · Bắt tay TCP ba bước](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-345) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-345 "Hai bên có hai dãy số riêng") — Trước khi gửi dữ liệu, hai máy cần biết phải chờ byte số mấy của nhau.
- [Bài 252 · Chia đoạn TCP theo MSS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-346) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-346 "Độ dài đoạn TCP cuối") — Tệp 3 000 byte cần bao nhiêu đoạn TCP để đi qua mạng có MTU 1 500 byte?
- [Bài 253 · Đóng kết nối TCP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-350) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-350 "FIN cuối và thời gian chờ") — Máy A đã gửi xong nhưng B vẫn còn dữ liệu. TCP kết thúc từng hướng như thế nào?

#### TCP khi mất gói và tắc nghẽn

- [Bài 254 · TCP và truyền lại](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-15) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-15 "ACK là byte nào?") — Nếu một phần dữ liệu bị mất, TCP biết cần gửi lại phần nào nhờ số thứ tự byte và thông báo xác nhận ACK.
- [Bài 255 · TCP SACK và các khoảng còn thiếu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-536) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-536 "Đã nhận 400 byte thì ACK có bằng 400?") — Bên nhận đã thấy đoạn cuối nhưng còn thiếu hai đoạn giữa. Một số ACK cộng dồn có mô tả được cả hai khoảng đã nhận không?
- [Bài 256 · Ước lượng thời gian chờ TCP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-348) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-348 "Thời gian chờ có mức sàn") — Đặt hẹn giờ quá ngắn sẽ gửi lại khi gói chỉ đang đi chậm. TCP học thời gian chờ từ mẫu RTT như thế nào?
- [Bài 257 · TCP và cửa sổ nhận](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-347) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-347 "Bên nhận hết chỗ") — Máy nhận đọc chậm hơn máy gửi. Làm sao bên gửi biết khi nào cần dừng?
- [Bài 258 · Cửa sổ tắc nghẽn TCP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-41) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-41 "Cửa sổ sau khi hết giờ") — Gửi càng nhiều có luôn nhanh hơn? Cửa sổ tắc nghẽn cwnd giới hạn lượng dữ liệu đang trên đường mà chưa được xác nhận.
- [Bài 259 · TCP Reno và phục hồi nhanh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-349) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-349 "Tăng tạm trong phục hồi nhanh") — Khi gói đi sau vẫn đến, ba xác nhận lặp có thể giúp TCP phát hiện chỗ trống trước khi hết giờ.
- [Bài 260 · TCP CUBIC và điểm uốn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-537) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-537 "Trở lại đỉnh cũ của CUBIC") — Sau tín hiệu nghẽn, vì sao cửa sổ mục tiêu CUBIC tăng nhanh rồi chậm lại quanh mức cũ?

#### Điều tiết lưu lượng và chất lượng dịch vụ

- [Bài 261 · Điều tiết bằng thùng thẻ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-351) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-351 "Thẻ thừa được giữ lại") — Vì sao một đường truyền cho phép gửi nhanh trong chốc lát nhưng vẫn giữ được giới hạn dài hạn?
- [Bài 262 · Chia lượt theo số byte](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-352) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-352 "Công bằng theo byte trong DRR") — Mỗi hàng gửi một gói mỗi lượt có công bằng khi gói của hàng B lớn gấp đôi?
- [Bài 263 · Hàng đợi RED và báo nghẽn sớm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-538) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-538 "Ngưỡng trên thuộc nhánh nào?") — Hai hàng đợi có cùng chiều dài tức thời nhưng lịch sử khác nhau. Khi nào router bắt đầu bỏ gói trước khi đầy?
- [Bài 264 · Báo nghẽn chủ động ECN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-353) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-353 "Còn ô trống sao vẫn bỏ gói?") — Router có thể báo hàng đợi đang dài lên trước khi buộc phải loại gói không?

### 4. Ứng dụng · Dịch vụ và hệ phân tán

Theo dõi độ trễ, bản sao, giao thức đồng thuận và kết quả khi mất liên lạc.

#### Tên miền và trang web

- [Bài 265 · DNS phân cấp và ủy quyền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-322) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-322 "Bỏ qua một cấp DNS") — Máy phân giải biết địa chỉ máy chủ gốc. Từ đâu nó tìm ra máy chủ có thẩm quyền cho www.example.org?
- [Bài 266 · Phân giải tên DNS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-14) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-14 "Hỏi lại đúng lúc TTL hết hạn") — Trình duyệt có tên miền nhưng cần địa chỉ IP để kết nối. Máy phân giải DNS tìm câu trả lời và có thể giữ lại để dùng lần sau.
- [Bài 267 · Tuổi bản ghi trong cache DNS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-539) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-539 "Đọc cache có kéo dài TTL?") — Cùng tên miền được hỏi bốn lần. Truy vấn trúng cache có đặt lại thời gian sống của bản ghi không?
- [Bài 268 · HTTP/1.1 và kết nối bền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-323) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-323 "Chi phí đóng sau mỗi phản hồi") — Tải lần lượt nhiều tệp nhỏ từ cùng máy chủ. Có cần bắt tay TCP lại cho mỗi tệp?
- [Bài 269 · Bộ đệm HTTP và ETag](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-324) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-324 "Khi máy chủ đổi ETag") — Khi bản sao hết hạn, máy chủ có thể xác nhận nó còn đúng mà không gửi lại cả tệp.
- [Bài 270 · TLS 1.3 và độ trễ HTTPS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-325) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-325 "Dùng lại kết nối HTTPS") — Khi mở trang HTTPS, kết nối mới và kết nối đang mở có thời gian chờ byte đầu khác nhau ra sao?

#### Web hiện đại và máy chủ biên

- [Bài 271 · HTTP/2 và ghép luồng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-326) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-326 "Một khoảng trống làm chậm hai luồng") — Hai phản hồi chia sẻ một TCP. Vì sao khối B1 đến nguyên vẹn vẫn phải đợi A1?
- [Bài 272 · HTTP/3 và các luồng QUIC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-327) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-327 "Luồng QUIC nào tiếp tục được?") — Dùng lại thứ tự A1, B1, A2, B2, A3, B3. Nếu mất A1 trên QUIC, các khối B sẽ ra sao?
- [Bài 273 · CDN và máy chủ biên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-328) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-328 "Một lần lấy từ gốc, bốn lần từ biên") — Năm lượt tải cùng một ảnh qua máy chủ biên. Giữ ảnh lâu hơn ảnh hưởng thế nào tới độ trễ trung bình?
- [Bài 274 · WebSocket song công](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-329) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-329 "Bốn khung ngắn từ máy chủ") — Một kênh đã mở mang các tin ngắn theo cả hai chiều. Vì sao gửi cùng nội dung lại tốn số byte khác nhau?

#### Thư điện tử, thiết bị và đồng hồ

- [Bài 275 · Gửi thư SMTP và đọc bằng IMAP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-330) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-330 "Gửi một lần, đọc một lần") — Ba người cùng miền nhận một bức thư. Máy gửi có cần chuyển thân thư ba lần qua liên kết giữa hai máy chủ?
- [Bài 276 · MQTT và ba mức QoS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-331) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-331 "Xác nhận ở mức QoS 1") — Cảm biến công bố một giá trị đo. Chọn mức QoS và theo dõi số bản tin trên chặng tới broker.
- [Bài 277 · NTP và đồng bộ đồng hồ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-332) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-332 "Bốn mốc của NTP") — Máy khách và máy chủ dùng đồng hồ khác nhau. Bốn dấu thời gian cho biết độ lệch chính xác đến đâu?

#### Âm thanh, video và chia sẻ tệp

- [Bài 278 · RTP và bộ đệm phát lại](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-333) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-333 "Gói tới đúng hạn cuối") — Gói âm thanh có thể đến sai thứ tự. Nên chờ bao lâu để tránh bỏ những gói tới trễ?
- [Bài 279 · Video thích ứng DASH](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-334) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-334 "Vừa tải vừa xem đoạn đầu") — Tốc độ mạng giảm đột ngột. Trình phát phải hạ chất lượng ở đoạn nào để tránh dừng hình?
- [Bài 280 · Phân phối tệp ngang hàng P2P](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-335) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-335 "Khi các máy ngang hàng không tải lên") — Nếu mỗi máy đã nhận được một phần tệp có thể tải phần đó lên cho máy khác, nút thắt sẽ nằm ở đâu?

#### Thực hành tổng hợp

- [Bài 281 · Từ địa chỉ web tới trang đầu tiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-354) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-354 "Byte đầu chưa phải toàn bộ trang") — Bạn gõ một địa chỉ vào trình duyệt. Hãy lần theo từng lần hỏi đáp cho tới khi nhận xong trang HTML.

#### Bản sao và nhất quán dữ liệu

- [Bài 282 · Nhân bản và độ trễ đồng bộ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-679) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-679 "Quan sát ở mốc 50 ms") — Máy A đã lưu v2. Hai bản sao B và C nhận muộn hơn. Đổi thời điểm đọc hoặc ngắt một đường truyền để xem còn bao nhiêu bản mới.
- [Bài 283 · Đọc bản mới và sửa bản cũ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-680) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-680 "Sửa bản sao trong vùng liên lạc") — Ba bản sao có số phiên bản khác nhau. Đọc từ một tập máy rồi chuyển giá trị mới nhất nhìn thấy cho các máy đó có giúp cả cụm đồng bộ?
- [Bài 284 · Quorum đọc và ghi có giao nhau?](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-681) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-681 "Giao nhỏ nhất của hai đa số") — Khi một lần ghi đã được W máy xác nhận, cần đọc từ bao nhiêu máy để chắc chắn gặp ít nhất một máy trong nhóm ghi?
- [Bài 285 · Phân vùng mạng và lựa chọn CAP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-682) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-682 "Phản hồi khi bị cô lập") — A và B đã xác nhận ghi giá trị 8. C bị tách khỏi nhóm từ trước và còn giá trị 7. C có thể trả lời ngay một lượt đọc mới ra sao?

#### Thứ tự sự kiện và thử lại

- [Bài 286 · Đồng hồ logic Lamport](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-683) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-683 "Đồng hồ bên nhận đi trước") — Hai máy có bộ đếm riêng. Khi thông điệp mang mốc nhỏ hơn đồng hồ bên nhận, sự kiện nhận được gán mốc nào?
- [Bài 287 · Đồng hồ véc-tơ và sự kiện đồng thời](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-684) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-684 "Mỗi bên biết nhiều hơn một phía") — Hai phiên bản mang mốc (2, 1) và (x, y). Làm sao biết bản nào đã thấy toàn bộ lịch sử của bản kia?
- [Bài 288 · Hết thời gian chờ sau khi ghi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-685) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-685 "Phản hồi mất sau xác nhận") — Máy khách tăng một bộ đếm từ 0 lên 1 nhưng có thể mất thông điệp. Không thấy phản hồi cho ta biết gì về trạng thái đã lưu?
- [Bài 289 · Thử lại và mã thao tác duy nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-686) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-686 "Đổi mã của lần thử") — Một lượt tăng đã lưu nhưng máy khách chưa nhận kết quả. Thử lại với cùng mã và với mã mới có gì khác nhau?

#### Phân bố khóa và lưu lượng

- [Bài 290 · Chia mảnh dữ liệu theo phần dư](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-687) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-687 "Thu cụm còn hai máy") — Mã đơn hàng từ 0 tới 11 được chia lên ba máy. Nếu đổi số máy, bao nhiêu mã bị ánh xạ sang vị trí khác?
- [Bài 291 · Phân phối khóa trên vòng nhất quán](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-688) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-688 "Thêm máy sát trước C") — Trên vòng mười hai vị trí, thêm một máy giữa hai máy cũ. Những khóa nào phải rời máy đang giữ chúng?
- [Bài 292 · Độ trễ đuôi khi hỏi nhiều mảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-689) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-689 "Hai nhánh cùng phải xong") — Một trang phải đợi tất cả máy trả lời. Dù từng máy ít khi chậm, xác suất cả trang bị chậm tăng ra sao?
- [Bài 293 · Cân bằng tải theo số kết nối](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-690) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-690 "Chọn đích theo tải có trọng số") — Ba máy phục vụ cùng một dịch vụ nhưng có sức chứa khác nhau. Nếu tính cả trọng số năng lực thì đẩy kết nối tiếp theo về đâu?

#### Đồng thuận và giao dịch phân tán

- [Bài 294 · Bầu trưởng nhóm trong Raft](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-691) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-691 "Phiếu bầu trong cụm ba máy") — A vừa hết hạn chờ và tự bỏ phiếu. Quan sát từng phản hồi để tìm thời điểm sớm nhất A có thể trở thành trưởng nhóm.
- [Bài 295 · Cam kết mục nhật ký trong Raft](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-692) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-692 "Đa số cho mục nhiệm kỳ cũ") — Trưởng nhóm đã chép mục số 6 tới một đa số. Có được tăng ngay chỉ số cam kết nếu mục đó thuộc nhiệm kỳ cũ?
- [Bài 296 · Cam kết hai pha và trạng thái chờ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-693) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-693 "Thành viên mất liên lạc") — Muốn giữ chỗ và trừ suất ăn trong một giao dịch, bộ điều phối phải làm gì khi một bên từ chối hoặc quyết định chưa tới nơi?
- [Bài 297 · Saga và hành động bù](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-694) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-694 "Dừng ở bước hoàn tiền") — Đơn hàng đi qua ba dịch vụ độc lập. Nếu giao hàng thất bại sau khi đã giữ kho và thu tiền, phải bù theo thứ tự nào?

## 4. Thiết kế thuật toán · 77 bài

[Lộ trình đầy đủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh-thiet-ke-thuat-toan) · [7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#thuat-toan-nhap-mon)

### 1. Nền tảng · Đọc và kiểm tra thuật toán

Đếm thao tác, phát biểu bất biến và kiểm tra trên dãy ngắn.

#### Đo chi phí và phân tích truy hồi

- [Bài 298 · Đếm phép toán và Big O](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-271) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-271 "Đếm một miền tam giác") — Một vòng lặp lồng nhau tạo thành tam giác. Đếm chính xác số ô trước khi suy ra tốc độ tăng.
- [Bài 299 · Bất biến và tìm min, max theo cặp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-542) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-542 "Ghép cặp để giảm số so sánh") — Để tìm cả số nhỏ nhất và lớn nhất, có cần so mỗi phần tử mới với cả hai cực trị?
- [Bài 300 · Phân tích khấu hao của mảng động](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-543) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-543 "Chi phí của riêng lần thêm thứ năm") — Một lần thêm cuối có thể phải chép cả mảng. Vì sao vẫn có thể nói chi phí khấu hao là hằng số?
- [Bài 301 · Cây truy hồi và định lý Master](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-272) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-272 "Chi phí thật của một cây truy hồi") — Giữ cùng công việc tuyến tính tại mỗi nút, đổi số nhánh để thấy tầng nào quyết định tổng chi phí.

#### Tìm kiếm và xử lý dãy

- [Bài 302 · Tìm kiếm tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-16) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-16 "Có hai lần xuất hiện") — Khi chưa biết dãy có thứ tự hay không, ta có thể kiểm tra từng phần tử cho đến khi tìm thấy giá trị cần tìm.
- [Bài 303 · Tìm kiếm nhị phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-18) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-18 "Lúc nào biết khóa không tồn tại?") — Nếu dãy đã được sắp tăng dần, một lần nhìn vào phần tử giữa có thể loại bỏ khoảng một nửa vùng tìm kiếm.
- [Bài 304 · Biên trái và biên phải](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-273) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-273 "Khóa lớn hơn mọi phần tử") — Tìm cả đoạn chứa một giá trị lặp bằng hai lần tìm kiếm nhị phân trên khoảng nửa mở.
- [Bài 305 · Hai con trỏ tìm tổng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-274) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-274 "Loại đầu nào của dãy?") — Tìm hai vị trí khác nhau có tổng bằng x trong một dãy đã sắp.
- [Bài 306 · Cửa sổ trượt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-275) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-275 "Bỏ một ô, thêm một ô") — Tìm tổng lớn nhất của k số liên tiếp. Chỉ cập nhật hai đầu khi cửa sổ dịch chuyển.
- [Bài 307 · Tổng tiền tố](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-276) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-276 "Trừ đúng hai tổng tiền tố") — Lập bảng tích lũy một lần để trả lời nhanh nhiều câu hỏi về tổng đoạn.

#### Sắp xếp cơ bản

- [Bài 308 · Sắp xếp nổi bọt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-17) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-17 "Đếm lần đổi chỗ qua nghịch thế") — Giống như bọt khí nổi lên mặt nước, sau mỗi lượt, số lớn nhất trong phần chưa sắp xếp sẽ “nổi” về cuối dãy.
- [Bài 309 · Nổi bọt dừng sớm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-289) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-289 "Khi nào được dừng sớm?") — Gắn cờ cho mỗi lượt. Khi không đổi chỗ lần nào, dãy đã có thứ tự và có thể kết thúc.
- [Bài 310 · Sắp xếp chọn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-232) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-232 "Vị trí của hai khóa bằng nhau") — Mỗi lượt chỉ đổi chỗ tối đa một lần. Đổi lại, ta phải đọc hết phần chưa xếp để xác nhận khóa nhỏ nhất.
- [Bài 311 · Đổi chỗ trực tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-234) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-234 "Đổi ngay khi gặp phần tử nhỏ hơn") — Mỗi lần tìm thấy khóa nhỏ hơn, đưa ngay nó về ô đầu của đoạn đang xét. So số lần ghi với sắp xếp chọn.
- [Bài 312 · Sắp xếp chèn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-233) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-233 "Đếm cả lần đặt lại khóa") — Một tiền tố đã có thứ tự đóng vai trò bộ bài trên tay. Nhấc khóa kế tiếp, dịch các khóa lớn hơn rồi đặt nó vào chỗ trống.
- [Bài 313 · Chèn nhị phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-243) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-243 "Dãy đã tăng vẫn cần tìm vị trí chèn") — Tìm vị trí chèn bằng cách chia đôi đoạn đã sắp. Phép tìm nhanh hơn, nhưng một khóa nhỏ vẫn khiến nhiều bản ghi phải dịch.
- [Bài 314 · Nổi bọt hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-240) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-240 "Đưa phần tử nhỏ nhất về đầu") — Lượt xuôi đẩy phần tử lớn nhất về phải. Lượt ngược kéo phần tử nhỏ nhất về trái để thu hẹp đoạn chưa xếp từ cả hai phía.
- [Bài 315 · Sắp xếp Gnome](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-242) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-242 "Lùi một bước sau khi đổi") — Người làm vườn chỉ nhìn hai chậu kề nhau. Cặp đúng thì bước tới, cặp sai thì đổi chỗ rồi bước lùi để kiểm tra lại.

### 2. Cốt lõi · Chọn chiến lược và cấu trúc

So sánh sắp xếp, phân rã bài toán, truy vấn trên cây và lựa chọn tham lam.

#### Sắp xếp so sánh nâng cao

- [Bài 316 · Sắp xếp Shell](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-235) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-235 "Trạng thái trước lượt h = 1") — Dùng bước nhảy lớn để đưa các khóa ở xa về gần vị trí đúng. Giảm dần bước nhảy đến 1 để hoàn tất bằng chèn thông thường.
- [Bài 317 · Sắp xếp lược](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-241) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-241 "Dãy tăng trước khi khoảng cách về 1") — Hai răng lược so các khóa cách xa nhau rồi thu hẹp dần khoảng cách. Ở bước 1, phải quét đến khi không còn đổi chỗ.
- [Bài 318 · Sắp xếp vun đống](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-236) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-236 "Lần lấy cực đại đầu tiên") — Biểu diễn mảng bằng cây nhị phân gần đầy. Đưa phần tử lớn nhất lên gốc rồi lần lượt chuyển nó sang đuôi đã xếp.
- [Bài 319 · Sắp xếp trộn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-49) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-49 "Tách số so sánh ở lượt trộn cuối") — Merge sort chia đôi dãy rồi ghép hai dãy con đã sắp bằng cách lần lượt lấy phần tử nhỏ hơn ở đầu mỗi dãy.
- [Bài 320 · Trộn các đoạn tăng tự nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-290) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-290 "Tận dụng các đoạn đã có thứ tự") — Tìm các đoạn không giảm sẵn có rồi trộn từng cặp. Càng ít đoạn càng cần ít lượt.
- [Bài 321 · Sắp xếp nhanh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-50) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-50 "Chốt cuối trên dãy tăng") — Quicksort đặt phần tử chốt vào đúng vị trí rồi xử lý hai phần độc lập ở hai bên.
- [Bài 322 · Sắp xếp nhanh ba miền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-244) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-244 "Một miền bằng chốt") — Tách một đoạn thành ba miền nhỏ hơn, bằng và lớn hơn chốt. Mọi khóa bằng chốt sẽ hoàn tất trong một lần phân hoạch.
- [Bài 323 · Sắp xếp bằng cây tìm kiếm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-291) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-291 "Đếm các nút đã so khi chèn") — Chèn từng khóa vào cây tìm kiếm nhị phân. Duyệt trái, gốc, phải để lấy dãy tăng.

#### Sắp xếp theo phân phối

- [Bài 324 · Sắp xếp đếm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-237) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-237 "Điền kết quả từ phải sang trái") — Biết trước miền khóa nhỏ cho phép xác định vị trí mà không so từng cặp. Tần số tích lũy cho ta biên phải của mỗi nhóm.
- [Bài 325 · Sắp xếp cơ số LSD](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-238) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-238 "Sau lượt hàng đơn vị") — Sắp theo hàng đơn vị trước, hàng chục sau. Tính ổn định ở mỗi lượt bảo toàn kết quả đã có từ các chữ số ít quan trọng hơn.
- [Bài 326 · Sắp xếp theo thùng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-239) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-239 "Chỉ so sánh bên trong thùng") — Chia miền khóa thành các khoảng rời nhau. Sắp xếp từng thùng nhỏ rồi nối theo thứ tự khoảng, không cần trộn giữa các thùng.

#### Chia để trị và chọn phần tử

- [Bài 327 · Chọn phần tử thứ k](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-277) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-277 "Khóa nhỏ thứ ba không cần sắp cả dãy") — Tìm khóa nhỏ thứ k mà chỉ xử lý phía chứa thứ hạng cần tìm sau mỗi phân hoạch.
- [Bài 328 · Đếm nghịch thế khi trộn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-279) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-279 "Đếm nhiều cặp trong một lần lấy") — Đếm các cặp lệch thứ tự bằng cách cộng gộp nhiều cặp mỗi khi chọn một phần tử ở nửa phải.
- [Bài 329 · Đệ quy Tháp Hà Nội](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-280) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-280 "Bước nào di chuyển đĩa lớn nhất?") — Chuyển một chồng đĩa từ A sang C qua B, không đặt đĩa lớn lên đĩa nhỏ.

#### Tra cứu và cập nhật dữ liệu

- [Bài 330 · Bảng băm và dò tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-544) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-544 "Dò qua cuối bảng băm") — Nhiều khóa cùng chọn một ô. Nếu dịch sang ô trống kế tiếp thì khi tìm lại phải bắt đầu từ đâu?
- [Bài 331 · Bốn trường hợp quay cây AVL](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-545) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-545 "Lệch trái liên tiếp") — Chèn ba khóa theo các thứ tự khác nhau. Làm sao giảm chiều cao mà duyệt giữa vẫn cho cùng dãy tăng?
- [Bài 332 · Cây Fenwick và tổng tiền tố](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-546) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-546 "Cập nhật gần cuối Fenwick") — Tổng bảy phần tử đầu có thể lấy từ đúng ba ô phụ. Mỗi ô chứa đoạn nào?
- [Bài 333 · Cây đoạn và truy vấn khoảng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-547) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-547 "Khi truy vấn phủ trọn gốc") — Khi hỏi tổng một khoảng, nút nào trả ngay kết quả và nút nào còn phải tách?

#### Tham lam và lập lịch

- [Bài 334 · Chọn hoạt động tham lam](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-19) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-19 "Hai buổi kết thúc cùng giờ") — Một phòng học có nhiều yêu cầu đặt chỗ. Làm sao chọn được nhiều buổi nhất mà thời gian không chồng nhau?
- [Bài 335 · Ba lô chia được](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-268) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-268 "Giá trị của nửa lô cuối") — Có thể mua một phần lô hàng và trả theo khối lượng. Sắp theo giá trị mỗi kilôgam rồi lấy đến khi hết chỗ.
- [Bài 336 · Mã tiền tố Huffman](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-269) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-269 "Tổng số bit của mã Huffman") — Ký hiệu xuất hiện nhiều nên có mã ngắn. Ghép hai cây nhẹ nhất mỗi lần và đọc chuỗi bit từ gốc đến từng lá.
- [Bài 337 · Số phòng họp tối thiểu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-270) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-270 "Giờ kết thúc có thể dùng lại phòng") — Mọi cuộc họp đều phải có phòng. Xử lý lần lượt theo giờ bắt đầu và thử dùng lại phòng sắp trống sớm nhất.

### 3. Nâng cao · Trạng thái và đồ thị

Viết truy hồi, chọn thứ tự duyệt và kiểm tra điều kiện của thuật toán đường đi.

#### Quy hoạch động trên dãy và bảng

- [Bài 338 · Fibonacci và ghi nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-258) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-258 "Đếm cả những lần gọi trúng bộ nhớ") — F(6) gọi F(4) qua hai nhánh. Đếm số lần gọi hàm nếu tính lại từ đầu và nếu tra một bảng kết quả đã lưu.
- [Bài 339 · Quy hoạch động đổi tiền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-20) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-20 "Truy vết cách đổi tiền") — Để đổi một số tiền bằng ít đồng nhất, ta lưu lời giải của từng số tiền nhỏ hơn rồi dùng lại chúng.
- [Bài 340 · Ba lô 0/1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-259) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-259 "Không lặp lại vật trong ba lô") — Mỗi vật chỉ có một chiếc. Thử chọn đồ để tổng giá trị lớn nhất mà khối lượng không vượt sức chứa của ba lô.
- [Bài 341 · Ba lô không giới hạn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-260) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-260 "Cho phép lấy lại cùng loại") — Mỗi loại hàng có thể lấy nhiều chiếc. Quan sát cách thay đổi một chỉ số trong công thức khiến một vật có thể xuất hiện lặp lại.
- [Bài 342 · Đoạn con lớn nhất Kadane](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-278) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-278 "Có giữ số âm cuối dãy?") — Chọn một đoạn liên tiếp không rỗng có tổng lớn nhất, kể cả khi dãy toàn số âm.
- [Bài 343 · Dãy con tăng dài nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-261) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-261 "Dãy tăng có thể bỏ qua phần tử") — Có thể bỏ qua phần tử nhưng phải giữ nguyên thứ tự. Tìm một dãy con tăng nghiêm ngặt có nhiều phần tử nhất.
- [Bài 344 · Dãy con chung dài nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-262) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-262 "Chọn ký tự theo đúng thứ tự") — Tìm những chữ giữ cùng thứ tự trong hai chuỗi, dù giữa chúng có thể có ký tự khác. Bảng lưu độ dài trên từng cặp tiền tố.
- [Bài 345 · Khoảng cách Levenshtein](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-263) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-263 "Chèn hay thay ký tự?") — Đổi chuỗi X thành Y với số lần chèn, xóa và thay ký tự ít nhất. Chạm từng ô để so sánh ba cách kết thúc.

#### Quy hoạch động trên khoảng, lưới và tập

- [Bài 346 · Đặt ngoặc chuỗi ma trận](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-264) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-264 "Đặt ngoặc để giảm số phép nhân") — Tích các ma trận giữ nguyên thứ tự nhưng có nhiều cách đặt ngoặc. Thay kích thước chung để xem cách nhân nào cần ít phép nhân vô hướng nhất.
- [Bài 347 · Lập lịch có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-265) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-265 "Bỏ một việc để tăng tổng giá trị") — Một phòng chỉ phục vụ một nhóm mỗi lúc. Khi tiền thuê khác nhau, lịch có nhiều nhóm nhất có thể thu ít tiền hơn.
- [Bài 348 · Đếm đường đi trên lưới](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-266) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-266 "Một ô cấm ở cột cuối") — Robot chỉ đi sang phải hoặc xuống dưới. Di chuyển vật cản để xem số đường đến từng ô và tới đích thay đổi ra sao.
- [Bài 349 · Người du lịch Held–Karp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-267) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-267 "Khép chu trình về A") — Xuất phát từ A, đi qua mỗi thành phố còn lại đúng một lần và trở về A với tổng chi phí nhỏ nhất. Đổi giá đường để chọn lại tuyến.

#### Quay lui và nhánh cận

- [Bài 350 · Sinh hoán vị bằng quay lui](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-283) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-283 "Hoán vị không điểm cố định") — Sắp thẻ vào các vị trí. Bật điều kiện cấm đứng đúng chỗ để sinh các hoán vị không điểm cố định.
- [Bài 351 · Quay lui tìm tổng tập con](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-281) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-281 "Bỏ nhánh vượt tổng") — Chọn một số phần tử của [2,3,4,6] để đạt tổng S. Dừng sớm khi tổng còn lại không đủ.
- [Bài 352 · Nhánh cận cho ba lô](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-282) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-282 "Cận nào cho phép ngừng tìm?") — Lấy nghiệm ba lô phân số làm cận trên cho bài 0/1. Đo số nút được bỏ qua khi đã có phương án tốt.

#### Duyệt và cấu trúc đồ thị

- [Bài 353 · BFS theo lớp và đường ngắn nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-245) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-245 "Đếm đường ít cạnh nhất") — Đi từ A tới F có mấy lộ trình ít cạnh nhất? Ta đếm mọi đường tối ưu nhưng chỉ lưu một cha để dựng lại một đường.
- [Bài 354 · DFS và thời điểm vào, ra](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-246) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-246 "Cạnh quay về tổ tiên") — Chỉ với hai mốc thời gian trên mỗi đỉnh, ta biết đỉnh nào thuộc cây con nào và phát hiện được cung quay về tổ tiên.
- [Bài 355 · Sắp xếp tô pô bằng Kahn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-247) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-247 "Khi Kahn không còn đỉnh để lấy") — Mỗi cung là một điều kiện tiên quyết. Tác vụ nào có thể làm ngay và làm sao nhận biết lịch không thể hoàn thành?
- [Bài 356 · Thành phần mạnh Kosaraju](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-248) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-248 "Một cung một chiều giữa hai chu trình") — Có đường từ tam giác trái sang phải. Khi nào hai cụm tạo thành một vùng mà mọi cặp đỉnh đều đi lại được hai chiều?
- [Bài 357 · Tarjan tìm cầu và đỉnh khớp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-249) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-249 "Hai tam giác chung một đường nối") — Xóa một cạnh hoặc một đỉnh có thể làm mạng bị chia cắt. Hai phép so sánh low khác nhau ở dấu bằng, vì sao?

#### Đường đi ngắn nhất

- [Bài 358 · Dijkstra và nhãn cố định](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-250) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-250 "Cập nhật nhãn qua đường ngắn hơn") — Nhãn nào có thể chốt và nhãn nào chỉ là dự đoán tạm? Dựng cây đường ngắn nhất có hướng tới tất cả đỉnh.
- [Bài 359 · Bellman–Ford và chu trình âm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-251) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-251 "Chu trình dương có cải thiện đường đi?") — Đi nhiều vòng có thể khiến tổng giá giảm mãi. Hãy xác định những đỉnh thật sự bị ảnh hưởng từ nguồn đã chọn.
- [Bài 360 · Floyd–Warshall cho mọi cặp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-252) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-252 "Hai đường bằng giá trong Floyd–Warshall") — Một đỉnh trung gian mới có thể cải thiện bao nhiêu cặp nguồn và đích? Theo dõi từng ô trong ma trận khoảng cách.

#### Tập rời và cây khung

- [Bài 361 · DSU và nén đường đi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-253) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-253 "Nén đường có làm đổi nhóm?") — Hai phần tử có thuộc cùng nhóm? Hãy theo các liên kết cha và xem việc sửa đường đi giúp lần truy vấn sau ngắn hơn.
- [Bài 362 · Cây khung Kruskal](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-254) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-254 "Bỏ cạnh ngắn đã tạo chu trình") — Có thể nối tất cả trạm với tổng dây ít nhất bằng cách chọn từ danh sách cạnh đã sắp xếp. Làm sao tránh tạo vòng?
- [Bài 363 · Cây khung Prim](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-255) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-255 "Chọn cạnh vượt biên trong Prim") — Từ một trạm khởi đầu, ta nối từng đỉnh mới vào cùng một cây. Khóa của đỉnh khác khoảng cách từ nguồn thế nào?

### 4. Ứng dụng · Giới hạn và xấp xỉ

Từ luồng, chuỗi và hình học đến phép quy dẫn và bảo đảm chất lượng nghiệm.

#### Luồng và ghép cặp

- [Bài 364 · Luồng cực đại Edmonds–Karp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-256) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-256 "Cung ngược giải phóng đường cũ") — Một đường đã dùng hết dung lượng lại cần nhường chỗ cho đường khác. Cung ngược trong mạng dư cho phép sửa quyết định cũ.
- [Bài 365 · Luồng chặn của Dinic](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-549) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-549 "Luồng chặn chỉ cần một pha") — Một lần duyệt theo mức có thể gửi bao nhiêu luồng trước khi phải dựng lại các mức?
- [Bài 366 · Ghép cặp lớn nhất hai phía](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-257) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-257 "Hai người cùng cần một đề tài") — Ba sinh viên chọn đề tài, mỗi đề tài chỉ nhận một người. Đổi một ghép cũ có thể giúp thêm người nhận đề tài.

#### Tìm mẫu trong chuỗi

- [Bài 367 · Tìm mẫu trực tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-284) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-284 "Thử mọi vị trí còn đủ chỗ") — Trượt mẫu qua từng vị trí hợp lệ của văn bản. Đếm cả những ký tự phải so lại.
- [Bài 368 · Khớp mẫu KMP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-285) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-285 "Giữ chỉ số văn bản khi KMP lệch") — Dùng tiền tố cũng là hậu tố để tránh quay lại những ký tự đã đọc của văn bản.
- [Bài 369 · Hàm Z tìm chuỗi con](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-286) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-286 "Đổi từ chỉ số ghép về văn bản") — Ghép mẫu, dấu phân tách và văn bản để biến tìm kiếm thành bài đo tiền tố chung.
- [Bài 370 · Trie và tìm theo tiền tố](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-548) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-548 "Từ hoàn chỉnh cũng là tiền tố") — Đã đi hết ký tự truy vấn trong cây. Như vậy có chắc truy vấn là một từ trong từ điển?

#### Hình học tính toán và quét sự kiện

- [Bài 371 · Bao lồi bằng chuỗi đơn điệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-287) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-287 "Ghép hai nửa bao lồi") — Căng dây quanh các điểm. Dời điểm giữa để xem khi nào nó trở thành đỉnh của bao lồi.
- [Bài 372 · Quét đường thẳng tính độ phủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-288) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-288 "Độ phủ chỉ cộng một lần") — Tính tổng thời lượng có ít nhất một phòng bận. Đoạn trùng nhau chỉ được cộng một lần.

#### Xấp xỉ và quy dẫn

- [Bài 373 · Xấp xỉ 2 cho phủ đỉnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-550) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-550 "Khi thuật toán đạt đúng hệ số 2") — Một nghiệm hợp lệ tìm rất nhanh nhưng chưa chắc nhỏ nhất. Làm thế nào biết nó tệ hơn tối ưu nhiều nhất bao nhiêu lần?
- [Bài 374 · Quy dẫn và kiểm chứng nghiệm NP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-551) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-551 "Đủ kích thước chưa đủ làm chứng nhận") — Nếu đã biết một nhóm đỉnh độc lập, có thể biến nó thành một cách phủ cạnh mà không phải tìm lại từ đầu không?

## 5. Trí tuệ nhân tạo · 107 bài

[Lộ trình đầy đủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh-tri-tue-nhan-tao) · [7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#ai-nhap-mon)

### 1. Nền tảng · Tác tử và tìm kiếm

Xác định trạng thái, hành động, đích và cách ước lượng chi phí.

#### Tác tử và tìm kiếm trên đồ thị

- [Bài 375 · Tác tử và hành động](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-21) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-21 "Thử một hành động bị chặn") — Một tác tử quan sát môi trường rồi chọn hành động. Với robot trong mê cung, trước tiên phải biết nó được phép bước tới đâu.
- [Bài 376 · Tìm theo chiều rộng (BFS)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-22) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-22 "Khôi phục đường đi bằng ô cha") — Giống gợn sóng lan ra quanh một điểm, BFS xét hết các ô gần trước khi chuyển sang lớp xa hơn.
- [Bài 377 · Tìm theo chiều sâu (DFS)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-23) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-23 "Đi sâu dọc biên") — DFS đi theo một nhánh cho đến khi gặp đích hoặc hết lối mới. Khi gặp ngõ cụt, thuật toán lùi lại để thử hướng khác.
- [Bài 378 · Tìm sâu dần IDS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-182) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-182 "Đếm lại gốc mỗi lượt") — Khi chưa biết đích ở sâu đến đâu, ta có thể duyệt sâu nhiều lần. Mỗi lần cho phép đi xa thêm một cạnh trước khi quay lại.
- [Bài 379 · BFS hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-183) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-183 "Nối hai biên tìm kiếm") — Hai đội tìm đường cùng lúc từ điểm đi và điểm đến. Khi hai vùng đã thăm chạm nhau, ta nối hai chuỗi cha thành một tuyến.
- [Bài 380 · Tìm kiếm chi phí đồng nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-181) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-181 "Giá thật của đường vòng") — Đường ít cạnh có thể đắt hơn đường vòng. UCS ưu tiên chi phí đã trả và chỉ kết luận khi lấy đích khỏi hàng đợi.
- [Bài 381 · Tìm kiếm tham lam theo h](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-184) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-184 "Cái giá của ước lượng nhỏ") — Chỉ nhìn khoảng cách ước lượng còn lại, tác tử có thể đến đích rất nhanh nhưng bỏ lỡ tuyến rẻ hơn.
- [Bài 382 · A* và ước lượng khoảng cách](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-24) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-24 "Ước lượng tại điểm xuất phát") — Để tìm đường, A* cân nhắc cả quãng đã đi và quãng dự đoán còn lại. Robot chọn ô có tổng chi phí ước tính nhỏ nhất.
- [Bài 383 · A* và độ tin cậy của heuristic](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-552) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-552 "Kiểm tra tính nhất quán") — Ước lượng không bao giờ vượt chi phí tới đích. Liệu điểm f có thể giảm sau một bước đi?
- [Bài 384 · IDA* và ngưỡng chi phí](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-185) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-185 "Ngưỡng kế tiếp của IDA*") — IDA* dùng bộ nhớ theo đường đi hiện tại. Mỗi lượt duyệt sâu chỉ đi qua những nút có tổng chi phí ước tính không vượt ngưỡng.
- [Bài 385 · A* có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-186) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-186 "Khi nào được dừng ở đích?") — Tăng ảnh hưởng của heuristic có thể giảm số nút phải xét nhưng làm lời giải đắt hơn. Hãy tìm trọng số khiến tuyến đường đổi.

#### Tìm kiếm cục bộ và tiến hóa

- [Bài 386 · Leo đồi và khởi động lại](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-187) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-187 "Mức tăng tích lũy") — Đi tới hàng xóm tốt nhất có thể khiến ta mắc kẹt ở một đỉnh thấp. Thử leo lần nữa từ một sườn khác và giữ kỷ lục.
- [Bài 387 · Mô phỏng tôi luyện](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-188) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-188 "Chấp nhận bước xuống dốc") — Chấp nhận một bước giảm điểm đôi khi giúp vượt qua thung lũng. Nhiệt độ điều khiển mức sẵn lòng thử nước đi mạo hiểm.
- [Bài 388 · Tìm kiếm Tabu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-189) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-189 "Bước hợp lệ trong Tabu") — Một bộ nhớ ngắn hạn ngăn tác tử quay lại đỉnh vừa rời. Nhờ đó tác tử có thể đi xuống sườn rồi tìm một đỉnh cao hơn.
- [Bài 389 · Giải thuật di truyền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-190) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-190 "Độ thích nghi sau lai") — Quần thể chuỗi bit tiến hóa qua chọn lọc, lai ghép và đột biến. Hãy đổi điểm cắt để ghép hai nửa tốt thành một cá thể mới.
- [Bài 390 · Tối ưu bầy đàn PSO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-191) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-191 "Hạt nào chạm đích?") — Ba hạt dò tìm cực tiểu trên một trục. Chúng phối hợp quán tính, ký ức tốt nhất của từng hạt và nghiệm tốt nhất cả bầy.
- [Bài 391 · Tối ưu đàn kiến ACO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-192) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-192 "Mùi sau một vòng kiến") — Mỗi con kiến chọn lối đi dựa trên độ dài và dấu mùi của đàn. Tuyến được nhiều kiến chọn sẽ để lại dấu mùi đậm hơn ở vòng sau.

### 2. Cốt lõi · Chiến lược và tri thức

Suy luận với đối thủ, ràng buộc và các luật logic.

#### Trò chơi và tương tác chiến lược

- [Bài 392 · Minimax trong trò chơi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-25) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-25 "Giữ được ít nhất bao nhiêu điểm?") — Bạn muốn đạt điểm cao, còn đối thủ muốn hạ điểm của bạn. Minimax tính ngược từ kết quả cuối để tìm nước đi bảo đảm nhất.
- [Bài 393 · Cắt tỉa Alpha–Beta](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-217) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-217 "Bỏ qua lá nào?") — Bỏ qua lá không thể cải thiện quyết định của MAX. Đổi thứ tự duyệt để đo phần việc tiết kiệm.
- [Bài 394 · Negamax và phép đổi dấu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-220) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-220 "Đổi góc nhìn hai lần") — Dùng cùng một phép lấy cực đại ở mọi tầng bằng cách đổi góc nhìn sau mỗi lượt.
- [Bài 395 · Expectimax và nút cơ hội](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-218) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-218 "Cơ hội thay cho đối thủ") — So sánh hai lựa chọn có kết quả ngẫu nhiên khi biết phân phối xác suất.
- [Bài 396 · Tìm kiếm cây Monte Carlo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-219) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-219 "Cập nhật điểm mô phỏng") — Chia ngân sách thử nghiệm cho hai lối đi. Quan sát UCT cân bằng thăm dò và khai thác.
- [Bài 397 · Cân bằng Nash hỗn hợp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-221) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-221 "Giá trị chiến lược hỗn hợp") — Hai người chọn hàng và cột đồng thời. Tìm tỉ lệ trộn khiến đối thủ không có lợi khi đổi chiến lược.
- [Bài 398 · Ghép cặp Gale–Shapley](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-222) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-222 "Đếm đề xuất bị từ chối") — Phân công ba sinh viên cho ba phòng thí nghiệm. Một phòng có thể thay người đang tạm giữ.

#### Thỏa mãn ràng buộc

- [Bài 399 · Thỏa mãn ràng buộc (CSP)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-43) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-43 "Tắt đường chéo của mạng") — Bốn trạm vô tuyến dùng chung các kênh. Hai trạm nối với nhau không thể dùng cùng kênh. Cần ít nhất bao nhiêu kênh?
- [Bài 400 · Quay lui với MRV và bậc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-193) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-193 "Phá hòa bằng bậc") — Khi lịch thi chưa đầy, nên xếp lớp ít lựa chọn hay lớp có nhiều liên hệ trước? Quan sát lúc một nhánh buộc phải quay lui.
- [Bài 401 · Kiểm tra trước và LCV](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-194) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-194 "Giữ lại lựa chọn cho láng giềng") — Hai ca đều hợp lệ cho B, nhưng một ca làm ba lớp mất lựa chọn. Ta tính trước tác động này ra sao?
- [Bài 402 · Nhất quán cung với AC-3](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-195) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-195 "Miền nào bị xóa hết?") — Ba công đoạn phải làm theo thứ tự X < Y < Z. Khi hạn cuối đổi, một ngày từng hợp lệ có thể mất toàn bộ ngày hỗ trợ.
- [Bài 403 · N hậu với min-conflicts](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-196) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-196 "Một lần sửa bàn cờ") — Bàn cờ đã có đủ hậu nhưng còn các cặp tấn công nhau. Mỗi lần chỉ được sửa một cột, nên đặt hậu ở hàng nào?

#### Logic và suy diễn

- [Bài 404 · Kiểm tra mô hình mệnh đề](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-197) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-197 "Đếm phản ví dụ") — Biết mưa làm ướt đường có đủ để kết luận đường ướt là do mưa? Một hàng trong bảng chân trị có thể bác bỏ suy luận.
- [Bài 405 · Hợp giải bằng phản chứng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-198) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-198 "Hợp giải tới mâu thuẫn") — Thêm phủ định của điều cần chứng minh vào các giả thiết. Hai vế đối nhau có thể dẫn đến mệnh đề rỗng không?
- [Bài 406 · Suy diễn tiến với luật Horn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-199) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-199 "Thiếu một tiền đề") — Từ tín hiệu của nhà xưởng, luật nào đủ điều kiện kích hoạt? Theo dõi từng tiền đề bằng bộ đếm để tránh suy diễn lặp.
- [Bài 407 · Suy diễn lùi theo mục tiêu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-200) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-200 "Không tự dùng đích làm chứng cứ") — Muốn biết đã gửi tin chưa, ta có thể truy ngược từ T về các điều kiện đủ, ngay cả khi luật tạo thành vòng.
- [Bài 408 · Hợp nhất trong logic vị từ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-201) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-201 "Phép thế ít ràng buộc nhất") — Làm sao để hai biểu thức quan hệ trở thành giống hệt nhau? Hãy tìm phép thế mà không gán thừa cho các biến.
- [Bài 409 · DPLL cho bài toán SAT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-202) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-202 "Hai nhánh cùng mâu thuẫn") — Một tuyển chỉ còn duy nhất một cách làm đúng. Tận dụng điều đó để tìm phép gán thỏa mãn trước khi phải thử hai nhánh.

#### Biểu diễn tri thức

- [Bài 410 · Mạng ngữ nghĩa và kế thừa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-204) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-204 "Tra cứu có giá trị sai") — Biết chim thường bay, vì sao ta vẫn kết luận chim cánh cụt không bay? Hãy lần theo nguồn của từng thuộc tính.
- [Bài 411 · Suy luận mờ Mamdani](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-203) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-203 "Trọng tâm của tốc độ quạt") — Một phòng vừa hơi ấm vừa khá ẩm. Làm thế nào biến các mô tả có mức độ thành một lệnh tốc độ quạt cụ thể?

### 3. Nâng cao · Lập kế hoạch dưới bất định

Xây dựng kế hoạch, cập nhật xác suất và tính giá trị dài hạn.

#### Lập kế hoạch tự động

- [Bài 412 · Lập kế hoạch tiến STRIPS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-223) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-223 "Đếm hành động tối thiểu") — Chuyển các mệnh đề đúng thành trạng thái mới bằng danh sách thêm và xóa.
- [Bài 413 · Hồi quy mục tiêu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-224) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-224 "Tính ngược trước khi nhặt") — Từ mục tiêu giao hàng, tìm điều kiện cần thỏa ngay trước mỗi hành động.
- [Bài 414 · Graphplan và loại trừ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-225) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-225 "Hai sự kiện riêng rẽ") — Có thể vừa sở hữu bánh vừa từng ăn bánh sau mấy tầng hành động? Kiểm tra cặp loại trừ.
- [Bài 415 · Heuristic h_max và h_add](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-226) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-226 "Chi phí bị đếm hai lần") — Cùng một chiếc chìa mở hai cửa. So ước lượng chi phí khi lấy cực đại và khi cộng các mục tiêu.
- [Bài 416 · Lập kế hoạch phân cấp HTN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-227) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-227 "Chỉ tính nhiệm vụ nguyên thủy") — Tách nhiệm vụ giao hàng thành việc con. Phương pháp nào áp dụng được phụ thuộc vị trí robot.
- [Bài 417 · Lập kế hoạch với cây AND–OR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-553) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-553 "Bảo đảm cho mọi kết quả") — Robot có hai cách tới kho. Cửa tắt có thể khóa. Cần chuẩn bị hành động nào trước khi biết kết quả?
- [Bài 418 · Lập lịch theo đường găng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-555) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-555 "Hai nhánh cùng găng") — Hai robot cùng chờ bản đồ rồi làm hai việc song song. Rút ngắn việc nào sẽ giúp cả nhóm hoàn thành sớm hơn?

#### Xác suất và suy luận chính xác

- [Bài 419 · Cập nhật xác suất Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-205) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-205 "Cảnh báo đúng trong bao nhiêu trường hợp?") — Dự báo cho biết trời sắp mưa. Để tính khả năng trời thực sự mưa, cần xét cả tỷ lệ cảnh báo nhầm và tần suất mưa ban đầu.
- [Bài 420 · Liệt kê trong mạng Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-206) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-206 "Gộp các trường hợp có mưa") — Sân ướt có thể do mưa, do tưới hoặc cả hai. Liệt kê bốn tình huống để tính xác suất trời đã mưa khi thấy sân ướt.
- [Bài 421 · D-separation và nút hội tụ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-207) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-207 "Có mở đường hội tụ không?") — Trước khi nhìn sân, biết vòi tưới bật không làm thay đổi xác suất mưa. Sau khi thấy sân ướt, mối liên hệ có thể xuất hiện.
- [Bài 422 · Khử biến trong mạng Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-208) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-208 "Chuẩn hóa sau khi khử biến") — Khi mây ảnh hưởng cả mưa và tưới, hai biến này không còn độc lập. Thử hai thứ tự khử để tính cùng một hậu nghiệm.
- [Bài 423 · Lan truyền niềm tin trên cây](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-209) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-209 "Gộp hai thông điệp cảm biến") — Trên cây, mỗi nhánh chỉ cần gửi một bảng nhỏ tới nút kế bên. Hai cảm biến cùng cung cấp bằng chứng cho khả năng có mưa.
- [Bài 424 · Từ quan sát đến can thiệp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-554) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-554 "Hai nhóm đơn có cùng độ khó chưa?") — Bộ lập kế hoạch A tốt hơn B trên cả đơn dễ lẫn đơn khó, nhưng điểm gộp lại thấp hơn. Vì sao?

#### Lấy mẫu và lọc trạng thái

- [Bài 425 · Lấy mẫu loại bỏ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-210) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-210 "Mẫu số sau khi loại") — Sinh các ngày thời tiết giả lập, rồi chỉ giữ những ngày khớp bằng chứng sân ướt. Trong nhóm giữ lại, bao nhiêu ngày có mưa?
- [Bài 426 · Lấy mẫu có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-211) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-211 "Chia cho tổng trọng số") — Thay vì rút lại trạng thái sân ướt, giữ W = 1 và cân từng mẫu theo khả năng tạo ra quan sát này.
- [Bài 427 · Lấy mẫu Gibbs](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-212) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-212 "Đếm mẫu Gibbs sau khởi động") — Biết sân ướt, ta luân phiên cập nhật hai nguyên nhân. Mỗi lần chỉ cần xét phân phối của một biến khi giữ biến còn lại cố định.
- [Bài 428 · Bộ lọc hạt định vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-213) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-213 "Định vị sau lấy mẫu lại") — Robot không biết chính xác mình đang ở đâu. Sáu hạt giữ sáu giả thuyết vị trí, sau đó một phép đo sẽ thay đổi trọng số từng hạt.

#### Ra quyết định khi có bất định

- [Bài 429 · Giá trị của thông tin](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-214) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-214 "Chi phí của dự báo vô ích") — Mang áo mưa có một chi phí nhỏ. Đi tay không có thể tốn nhiều hơn nếu mưa. Nên trả bao nhiêu để biết thêm dự báo?
- [Bài 430 · Quyết định Markov và Bellman](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-42) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-42 "Cập nhật Bellman lần thứ hai") — Robot lấy ngay 4 điểm hay thử giành 10 điểm? Nếu thử thất bại, robot mất 1 điểm và phải quyết định lại.
- [Bài 431 · Lặp giá trị trên hành lang](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-228) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-228 "Khi phần thưởng lan tới ô đầu") — Robot có thể dừng lấy 2 điểm hoặc thử đi về đích 8 điểm. Thời gian còn lại làm thay đổi chính sách.
- [Bài 432 · Lặp chính sách trong MDP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-215) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-215 "Giá trị của chính sách đổi trạm") — Một robot ở hai trạm có thể ở lại nhận thưởng hoặc đổi trạm. Đánh giá chính sách hiện tại rồi tìm hành động tốt hơn.
- [Bài 433 · Quyết định POMDP với niềm tin](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-216) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-216 "Có nên tốn một lượt để nghe?") — Có hổ sau một trong hai cửa. Ta chỉ biết xác suất hổ ở trái. Nên mở cửa, rời đi hay trả phí để nghe thêm một lần?

### 4. Ứng dụng · Robot, thị giác và ngôn ngữ

Xử lý ảnh, phân tích tiếng Việt, xếp hạng tài liệu và kiểm tra bằng chứng.

#### Robot và phối hợp đa tác tử

- [Bài 434 · Định vị bằng bộ lọc lưới](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-229) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-229 "Một vòng dịch xác suất") — Ước lượng vị trí trên hành lang vòng tròn khi bánh xe trượt và cảm biến màu có nhiễu.
- [Bài 435 · Cây khám phá nhanh RRT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-230) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-230 "Giới hạn độ dài cạnh RRT") — Trồng cây đường đi liên tục quanh cột chắn. Thử kéo vật cản để kiểm tra lại cả đoạn nối.
- [Bài 436 · Đặt chỗ theo thời gian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-231) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-231 "Tránh đổi chỗ trên một cạnh") — Hai robot đổi đầu hành lang qua ô tránh. Tìm lịch không trùng vị trí và không đổi chỗ trên một cạnh.

#### Truy xuất và kiểm tra bằng chứng

- [Bài 437 · Xếp hạng văn bản với BM25](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-556) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-556 "Tần suất cao vẫn xếp sau") — Tài liệu dài nhắc lại từ khóa ba lần có luôn hữu ích hơn tài liệu ngắn chỉ nhắc một lần?
- [Bài 438 · Hợp nhất thứ hạng RRF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-557) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-557 "Cộng điểm theo thứ hạng") — Một bộ tìm theo từ khóa, một bộ tìm theo nghĩa. Làm thế nào để gộp hai danh sách khi thang điểm khác nhau?
- [Bài 439 · RAG và kiểm tra bằng chứng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-558) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-558 "Phân biệt truy xuất và dẫn nguồn") — Thư viện mở lúc mấy giờ và ở tầng nào? Hãy lần theo từng mệnh đề trong câu trả lời đến đoạn văn thật sự hỗ trợ nó.

#### Điểm ảnh và màu sắc

- [Bài 440 · Từ tọa độ đến điểm ảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-625) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-625 "Vị trí trong mảng xám") — Ảnh xám rộng 5 cột được lưu nối tiếp theo hàng. Biết tọa độ, làm sao đọc đúng điểm ảnh trong bộ nhớ?
- [Bài 441 · Lấy mẫu và hiện tượng răng cưa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-626) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-626 "Chỉ giữ cột chẵn") — Một dải ảnh xen kẽ sọc sáng tối từng cột. Nếu chỉ giữ mỗi cột thứ hai thì chuyện gì xảy ra?
- [Bài 442 · Lượng tử hóa mức xám](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-627) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-627 "Mã và màu hiển thị") — Giảm số bit lưu một điểm ảnh làm mất bao nhiêu sắc độ? Theo dõi phép làm tròn về mức gần nhất.
- [Bài 443 · Tách kênh RGB và chuyển xám](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-628) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-628 "Một điểm đỏ thuần") — Hai màu có cùng tổng ba kênh có sáng như nhau khi chuyển xám? Thử tăng riêng kênh lục.
- [Bài 444 · Chênh màu trong Y′CbCr](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-629) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-629 "Màu xám trong Y′CbCr") — Vì sao xám trung tính cho hai kênh màu ở giữa thang? Thử một điểm có nhiều lam hơn đỏ.

#### Phân bố sáng và khử nhiễu

- [Bài 445 · Histogram và tần suất mức xám](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-630) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-630 "Đúng tại biên một khoảng") — Một ảnh nhỏ có nhiều vùng tối. Dùng bốn khoảng mức xám để đếm điểm mà không cần nhìn từng vị trí.
- [Bài 446 · Kéo giãn tương phản](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-631) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-631 "Giữa hai mốc") — Ảnh chỉ có các mức 50 tới 200. Làm sao dùng hết dải hiển thị mà giữ được thứ tự sáng tối?
- [Bài 447 · Cân bằng histogram](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-632) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-632 "Cột ở giữa histogram") — Nhiều điểm tụ ở vài mức tối. Ánh xạ theo số điểm tích lũy khác gì kéo giãn tuyến tính?
- [Bài 448 · Lọc trung bình trên cửa sổ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-633) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-633 "Thay một điểm bằng trung bình") — Một điểm sáng bất thường nằm giữa tám điểm mức 20. Sau khi lấy trung bình chín điểm, ô tâm sẽ nhận mức nào?
- [Bài 449 · Làm mờ Gaussian tách hai lượt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-634) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-634 "Từ góc tới tâm") — Vì sao điểm giữa có ảnh hưởng gấp bốn điểm góc trong mặt nạ Gaussian gần đúng 3 × 3?
- [Bài 450 · Lọc trung vị và nhiễu xung](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-635) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-635 "Quá nửa cửa sổ") — Trong một vùng màu phẳng, bao nhiêu đốm trắng đủ làm trung vị của chín điểm đổi màu?

#### Biên và hình thái học

- [Bài 451 · Sobel và hướng của biên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-636) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-636 "Một cạnh nằm ngang") — Một cạnh thẳng chia cửa sổ thành hai miền sáng tối. Làm sao phân biệt cạnh đứng với cạnh ngang bằng hai phép tính?
- [Bài 452 · Canny và nối biên yếu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-637) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-637 "Lần theo ba điểm biên") — Ba điểm ứng viên nằm dưới nhau. Điểm nào đủ mạnh để kéo cả chuỗi qua bước chọn biên cuối?
- [Bài 453 · Tách nền bằng ngưỡng Otsu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-638) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-638 "Ghép mức xám trung gian") — Ảnh có ba mức xám 0, 50 và 100. Thay số điểm ở hai đầu để xem nên ghép mức giữa vào nhóm nào.
- [Bài 454 · Co miền tiền cảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-639) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-639 "Nét mảnh qua phép co") — Một vệt sáng trên nền tối bị thu hẹp ra sao khi phần tử cấu trúc dài hơn?
- [Bài 455 · Giãn miền và lấp khe](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-640) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-640 "Đo khoảng trống sau giãn") — Hai điểm sáng cách nhau một dãy ô tối. Bán kính nào giúp chúng nối thành một đoạn?
- [Bài 456 · Mở và đóng ảnh nhị phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-641) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-641 "Phép đóng trên một hàng") — Một vật có lỗ nhỏ cạnh một đốm sáng rời. Cùng một cửa sổ, đổi thứ tự co và giãn sẽ sửa chi tiết nào?
- [Bài 457 · Gán nhãn miền liên thông](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-642) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-642 "Đếm miền theo bốn hướng") — Các điểm chỉ chạm ở góc có cùng một nhãn hay thuộc nhiều miền? Thử thêm một cầu nối rồi đổi quy tắc kề.

#### Tần số và nén ảnh

- [Bài 458 · Phổ Fourier của một hàng ảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-643) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-643 "Đọc tần số Nyquist") — Tám điểm xen kẽ sáng tối chứa phần nền và phần dao động. Hai thành phần này xuất hiện ở đâu trên phổ?
- [Bài 459 · Lọc trong miền tần số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-644) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-644 "Giảm sọc còn một phần năm") — Muốn hạ độ tương phản của sọc mà vẫn giữ nền, ta nên nhân hệ số nào trên phổ?
- [Bài 460 · DCT và lượng tử hóa trong JPEG](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-645) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-645 "Đổi bước lượng tử DC") — Vì sao một khối xám phẳng có thể đổi màu dù chỉ mang một hệ số khác không?

#### Đặc trưng và hình học camera

- [Bài 461 · Đối sánh mẫu bằng sai khác tuyệt đối](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-646) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-646 "Đỉnh sáng khớp mẫu") — Tìm trong một dải ảnh nơi giống mẫu ba ô nhất. Ánh sáng thay đổi có làm điểm khớp ban đầu xấu đi?
- [Bài 462 · Phân biệt góc và cạnh bằng Harris](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-647) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-647 "Hai hướng biến thiên cân bằng") — Một cửa sổ thay đổi mạnh theo một hướng có đủ để gọi là góc? So sánh hai trị riêng của ma trận cấu trúc.
- [Bài 463 · Chiếu điểm qua camera lỗ kim](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-652) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-652 "Vị trí trên cảm biến") — Vật đứng lệch trục quang học 20 cm. Nếu đưa vật ra xa gấp đôi, ảnh của nó dịch về tâm bao nhiêu?
- [Bài 464 · Đo chiều sâu bằng hai camera](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-648) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-648 "Giao điểm hai tia") — Hai camera đặt ngang và đã căn chỉnh cùng nhìn điểm P. Khi P hiện xa nhau hơn trên hai ảnh, vật gần hay xa hơn?

#### Định vị, phân đoạn và giải thích

- [Bài 465 · Từ ngưỡng sáng đến hộp bao](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-649) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-649 "Đốm rời kéo rộng hộp") — Một vệt khác lọt qua ngưỡng có thể làm hộp bao rộng thêm bao nhiêu? Thử tìm tất cả điểm sáng trong ảnh nhỏ.
- [Bài 466 · Đo độ khớp của hai mặt nạ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-650) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-650 "Hai dải lệch một ô") — Dự đoán đúng rất nhiều điểm nền có đủ để kết luận phân đoạn tốt? Đo trực tiếp phần trùng của vùng cần tìm.
- [Bài 467 · Giải thích dự đoán bằng che vùng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-651) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-651 "Khi nền gây nhiễu") — Một bộ phân loại chấm ảnh được 0,9. Che từng vùng bằng màu nền làm điểm lớp đang xét đổi ra sao?

#### Biểu diễn văn bản tiếng Việt

- [Bài 468 · Đếm ký tự và byte UTF-8](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-653) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-653 "Cỡ dữ liệu của từ học") — Tại sao một chữ nhìn thấy có thể cần nhiều byte? So cách đếm của JavaScript với dung lượng chuỗi khi lưu UTF-8.
- [Bài 469 · Chuẩn hóa dấu tiếng Việt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-654) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-654 "Nguyên âm và hai dấu") — Hai chữ nhìn giống hệt nhau có thể bị đếm thành hai từ. Làm sao gom những cách mã hóa tương đương?
- [Bài 470 · Từ tiếng đến từ ghép](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-655) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-655 "Hai mục từ chồng lấn") — “Em học tin học” có bốn tiếng viết cách nhau. Nếu từ điển có cụm “tin học”, máy sẽ trả về những đơn vị nào?
- [Bài 471 · Chọn cách tách từ theo toàn câu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-656) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-656 "Một điểm cuối quyết định") — Hai cách ghép “học máy tính” cạnh tranh nhau. Nếu có điểm cho từng từ thì nên xét cả câu như thế nào?

#### Thống kê ngôn ngữ và truy hồi

- [Bài 472 · Cửa sổ n-gram và số lần lặp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-657) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-657 "Đếm loại cụm thay cho số cửa sổ") — Câu “mưa rồi mưa rồi tạnh” tạo ra bao nhiêu cụm liên tiếp? Phân biệt số lần xuất hiện và số cụm khác nhau.
- [Bài 473 · Làm trơn xác suất từ kế tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-658) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-658 "Một từ chưa theo sau “trời”") — Sau “trời”, ta thấy “mưa” sáu lần và “nắng” hai lần. Một từ khác đã có trong từ vựng nhưng chưa theo sau “trời” có xác suất bao nhiêu?
- [Bài 474 · Độ bối rối của mô hình ngôn ngữ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-659) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-659 "Hai từ chênh nhau hai bit") — Cho xác suất mô hình gán cho hai từ đúng kế tiếp. Một từ bất ngờ làm độ bối rối của cả đoạn thay đổi ra sao?
- [Bài 475 · Trọng số từ khóa TF–IDF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-660) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-660 "Từ có mặt khắp kho") — Hai tài liệu nhắc đến “ảnh” nhiều như nhau. Độ phổ biến của từ này trong cả kho ảnh hưởng gì đến trọng số?
- [Bài 476 · Cosine giữa truy vấn và tài liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-661) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-661 "Tài liệu sau khi lọc từ") — Với hai tọa độ “ảnh” và “nhạc”, một tài liệu dài có luôn khớp truy vấn “ảnh” tốt hơn không?
- [Bài 477 · Cặp từ thường đi cùng nhau](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-662) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-662 "Liên hệ giữa hai vị trí trong cặp") — Một cặp từ xuất hiện nhiều có thật sự gắn bó? So tần suất quan sát với tần suất dự kiến khi hai vị trí độc lập.

#### Từ loại, cú pháp và thực thể

- [Bài 478 · Gán từ loại theo ngữ cảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-663) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-663 "Gán nhãn sau phó từ") — “Bàn” là danh từ trong “cái bàn” nhưng có thể là động từ trong “đang bàn”. Một bộ gán nhãn kết hợp chứng cứ ra sao?
- [Bài 479 · Cây phụ thuộc và nút gốc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-664) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-664 "Kiểm tra cây phụ thuộc") — Trong “Lan đọc sách”, mỗi từ trỏ về từ chi phối nó. Nếu hai từ cùng trỏ vào nhau thì còn một cây hợp lệ không?
- [Bài 480 · Ghép cụm từ bằng bảng CKY](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-665) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-665 "Ghép cụm theo văn phạm") — Từ ba nhãn “Lan đọc sách”, thử dựng một câu theo vài quy tắc nhị phân. Một lỗi từ loại có thể chặn phép ghép nào?
- [Bài 481 · Nhận diện thực thể bằng nhãn BIO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-666) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-666 "Tách thực thể theo nhãn BIO2") — Trong câu “An đến Hà Nội”, làm sao giữ trọn tên địa danh và phân biệt nó với tên người?

## 6. Máy học · 100 bài

[Lộ trình đầy đủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh-may-hoc) · [7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#may-hoc-nhap-mon)

### 1. Nền tảng · Chuẩn bị và đánh giá dữ liệu

Chia tập, chọn thước đo và tránh rò rỉ thông tin.

#### Nền tảng và đánh giá

- [Bài 482 · Đặc trưng, nhãn và chia tập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-26) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-26 "Học đơn giá trước khi mở tập kiểm thử") — Biết diện tích căn hộ, ta có thể ước tính giá bán. Cần giữ lại vài căn để kiểm tra xem máy dự đoán tốt đến đâu.
- [Bài 483 · Hồi quy tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-27) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-27 "Bình phương sai số của một điểm") — Một đường thẳng cho ta dự đoán ở mỗi giá trị đầu vào. Đoạn nối dọc từ đường tới điểm thật cho thấy độ lệch.
- [Bài 484 · Đo sai số hồi quy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-559) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-559 "Khi R² âm") — Ba dự đoán gần đúng và một dự đoán lệch nhiều. Chọn thước đo nào để nhận ra điểm lệch này?
- [Bài 485 · Hạ gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-28) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-28 "Đi qua đáy có phải phân kỳ?") — Hãy tìm đáy đường cong sai số. Gradient cho biết chiều tăng nhanh của sai số, nên ta thử bước theo chiều ngược lại.
- [Bài 486 · K láng giềng gần nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-29) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-29 "Thêm hai láng giềng") — Một điểm chưa có nhãn sẽ thuộc nhóm nào? Thuật toán k-NN hỏi những điểm ở gần nhất và chọn nhãn được nhiều phiếu nhất.
- [Bài 487 · Quá khớp và chọn mô hình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-30) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-30 "Chọn mô hình bằng tập nào?") — Một mô hình nhớ cả nhiễu trong dữ liệu học có thể mắc nhiều lỗi hơn trên mẫu mới. Hãy so sánh hai nhóm cột sai số.
- [Bài 488 · Phân rã chệch và phương sai](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-561) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-561 "Dự đoán giống nhau vẫn có lỗi") — Với cùng một đầu vào x, hai tập học khác nhau cho hai dự đoán khác nhau. Phần nào của sai số có thể giảm bằng mô hình tốt hơn?
- [Bài 489 · Kiểm định chéo K phần](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-85) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-85 "Tập nào góp vào giá trị trung bình?") — Một lần chia dữ liệu có thể cho kết quả quá lạc quan. K-fold cho từng mẫu làm dữ liệu xác thực đúng một lần.
- [Bài 490 · Ma trận nhầm lẫn và ROC–AUC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-86) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-86 "Phân biệt precision và recall") — Hạ ngưỡng phát hiện thường tìm thêm ca dương nhưng cũng làm tăng báo động giả. Đường ROC ghi lại sự đánh đổi này.
- [Bài 491 · Chọn ngưỡng bằng Precision và Recall](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-562) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-562 "Ngưỡng có lấy dấu bằng?") — Hạ ngưỡng cảnh báo giúp bắt thêm sự kiện nhưng có thể làm tăng cảnh báo nhầm. Làm sao đo cả hai mặt?

#### Tiền xử lý và chọn mô hình

- [Bài 492 · Rò rỉ dữ liệu khi chuẩn hóa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-560) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-560 "Phát hiện thống kê bị rò rỉ") — Chưa nhìn nhãn kiểm thử, ta vẫn có thể làm lộ thông tin. Hãy xem một điểm kiểm thử dịch chuyển tâm của tập huấn luyện ra sao.
- [Bài 493 · Điền khuyết và chuẩn hóa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-125) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-125 "Điền khuyết trước khi tính z") — Một cảm biến mất một lần đo. Dùng dữ liệu huấn luyện để điền ô trống và đổi đơn vị trước khi dự đoán.
- [Bài 494 · Chọn biến bằng kiểm định χ²](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-126) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-126 "Từ khóa có độc lập với nhãn?") — Một từ xuất hiện thường xuyên hơn trong thư rác. So sánh số đếm quan sát với số đếm kỳ vọng nếu từ và nhãn độc lập.
- [Bài 495 · Tạo mẫu thiểu số với SMOTE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-127) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-127 "Nội suy tới láng giềng thứ hai") — Tạo thêm một quan sát trong đoạn nối hai điểm thiểu số. Vị trí láng giềng quyết định vùng được bổ sung.
- [Bài 496 · Tìm kiếm lưới với Grid Search](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-128) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-128 "Học lại sau khi chọn λ") — Chọn mức phạt Ridge bằng dự đoán trên mẫu chưa tham gia khớp. Mỗi cột là một ứng viên, mỗi hàng là một nếp.
- [Bài 497 · Hiệu chuẩn bằng hồi quy đẳng điệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-129) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-129 "Gộp khối theo số mẫu") — Điểm càng cao cần đi kèm xác suất không giảm. Gộp các nhóm lân cận đang vi phạm thứ tự này.
- [Bài 498 · Hiệu chuẩn xác suất và điểm Brier](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-563) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-563 "Hai nhóm lệch ngược chiều") — Nếu dự báo mưa 70% nhiều lần, bao nhiêu lần trong nhóm ấy thực sự mưa? Độ tin cậy khác gì độ chính xác phân loại?

### 2. Cốt lõi · Học có giám sát

Huấn luyện hồi quy, phân lớp và cây tổ hợp, rồi so sánh trên cùng tập xác thực.

#### Hồi quy, tối ưu và bất định

- [Bài 499 · Bình phương tối thiểu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-51) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-51 "Dự báo với đường qua gốc") — Giảm tổng bình phương phần dư. Điểm có x lớn ảnh hưởng mạnh đến độ dốc.
- [Bài 500 · Hồi quy tuyến tính bội](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-101) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-101 "Dự đoán trên mặt phẳng") — Hai đầu vào cùng giải thích một đầu ra. Thử đổi một quan sát ở góc và nhìn mặt phẳng dự đoán nghiêng theo cả hai hướng.
- [Bài 501 · Hồi quy Ridge](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-52) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-52 "Mức co của Ridge") — Phạt độ lớn bình phương của hệ số để giảm phương sai, chấp nhận một phần độ chệch.
- [Bài 502 · Hồi quy Lasso](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-53) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-53 "Ngưỡng mềm làm mất hệ số") — Chuẩn L1 có thể đưa hệ số về đúng 0, phù hợp khi giả thiết chỉ vài đặc trưng hữu ích.
- [Bài 503 · Elastic Net](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-54) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-54 "Chia mức phạt cho L1 và L2") — Kết hợp khả năng chọn biến của Lasso và co hệ số của Ridge.
- [Bài 504 · Hồi quy đa thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-55) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-55 "Đánh giá đường bậc hai") — Bổ sung x² để khớp độ cong. Hàm phi tuyến theo x nhưng vẫn tuyến tính theo các hệ số.
- [Bài 505 · Hồi quy Huber](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-56) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-56 "Giảm ảnh hưởng của điểm xa") — Giới hạn ảnh hưởng của phần dư lớn bằng cách chuyển từ mất mát bậc hai sang tuyến tính.
- [Bài 506 · Hồi quy phân vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-102) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-102 "Đường phân vị gần đuôi trên") — Khi báo thời gian chờ, dự đoán quá thấp có thể đắt hơn dự đoán quá cao. Phân vị τ cho phép đặt hai mức phạt khác nhau.
- [Bài 507 · Hồi quy Poisson](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-103) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-103 "Từ tốc độ đến xác suất đếm") — Cần dự đoán số cuộc gọi trong một ca trực ngắn. Tách tốc độ gọi mỗi giờ khỏi thời lượng quan sát để so sánh các ca.
- [Bài 508 · Hồi quy bền vững RANSAC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-104) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-104 "Khớp lại trên nhóm đồng thuận") — Một cảm biến đôi khi báo sai rất xa. RANSAC thử các đường qua hai điểm rồi tìm đường được nhiều quan sát ủng hộ.
- [Bài 509 · Hồi quy véc-tơ hỗ trợ SVR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-105) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-105 "Điểm nằm đúng trên biên ống") — Một độ lệch nhỏ có thể chấp nhận được. SVR đặt một dải dung sai quanh đường dự đoán và chỉ phạt phần vượt ra ngoài.
- [Bài 510 · Hồi quy k láng giềng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-106) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-106 "Trung bình cả láng giềng trùng điểm") — Muốn dự đoán một giá trị liên tục, ta có thể lấy trung bình nhãn của những mẫu gần nhất thay vì bỏ phiếu theo lớp.
- [Bài 511 · Hạ gradient ngẫu nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-87) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-87 "Hai bước SGD liên tiếp") — SGD cập nhật tham số từ từng mẫu, thay vì chờ tính hết gradient của toàn bộ tập học.
- [Bài 512 · Hồi quy Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-88) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-88 "Thêm bất định của quan sát") — Cập nhật cả phân phối của hệ số sau mỗi lần quan sát để theo dõi độ bất định.
- [Bài 513 · Hồi quy quá trình Gaussian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-96) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-96 "Đối xứng của quá trình Gaussian") — Hồi quy quá trình Gaussian cho cả dự đoán trung bình và độ bất định tại từng điểm. Dữ liệu gần đó giúp thu hẹp khoảng dự đoán.
- [Bài 514 · Lấy mẫu lại bootstrap](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-565) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-565 "Hai đuôi phân phối bootstrap") — Chỉ có ba quan sát. Nếu lấy mẫu có hoàn lại từ chúng, trung bình của các mẫu mới có thể dao động đến đâu?
- [Bài 515 · Khoảng dự báo conformal](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-567) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-567 "Tám mẫu có đủ cho khoảng hữu hạn?") — Mô hình dự báo một con số. Dùng sai số trên tám mẫu riêng biệt để dựng khoảng cho một quan sát mới như thế nào?

#### Phân loại và biên quyết định

- [Bài 516 · Hồi quy logistic](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-57) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-57 "Chuyển logit sang xác suất") — Biến điểm tuyến tính thành xác suất và tối thiểu hóa entropy chéo nhị phân.
- [Bài 517 · Softmax đa lớp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-107) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-107 "Mất mát trước khi cập nhật") — Ba lớp cùng cạnh tranh cho một mẫu. Softmax biến ba điểm số thành xác suất có tổng bằng 1 rồi dùng nhãn thật để sửa trọng số.
- [Bài 518 · Perceptron](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-58) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-58 "Kiểm tra dấu sau lần học đầu") — Sửa vectơ trọng số mỗi khi mẫu nằm sai phía biên tuyến tính hoặc đúng trên biên.
- [Bài 519 · SVM tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-59) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-59 "Đúng lớp và ở ngoài lề") — Tìm siêu phẳng có lề lớn bằng mất mát bản lề và phạt chuẩn trọng số.
- [Bài 520 · SVM với nhân RBF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-60) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-60 "Đóng góp của mẫu hỗ trợ mới") — Thay tích vô hướng bằng độ tương tự Gaussian để tạo đường phân chia phi tuyến.
- [Bài 521 · Phân biệt tuyến tính LDA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-61) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-61 "Khử hạng chung trong LDA") — Giả sử hai lớp Gaussian dùng chung ma trận hiệp phương sai. Hiệu hai điểm log tạo biên tuyến tính.
- [Bài 522 · Phân biệt bậc hai QDA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-62) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-62 "Khi hai lớp có độ phân tán khác nhau") — Cho mỗi lớp một ma trận hiệp phương sai riêng để mô hình hóa đám mây khác hình dạng.
- [Bài 523 · Naive Bayes Gaussian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-63) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-63 "Cộng bằng chứng trong miền log") — Tách mật độ mỗi lớp thành tích các mật độ một chiều theo giả thiết độc lập có điều kiện.
- [Bài 524 · Naive Bayes đa thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-64) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-64 "Số lần từ xuất hiện") — Bộ lọc thư rác có thể dùng tần suất từ để tính tỉ số xác suất giữa hai lớp.
- [Bài 525 · Bayes Bernoulli](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-108) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-108 "Đếm cả từ vắng mặt") — Một từ không có mặt cũng là bằng chứng. Bayes Bernoulli dùng cả sự xuất hiện lẫn sự vắng mặt để phân loại thư.

#### Cây quyết định và học tổ hợp

- [Bài 526 · CART và chỉ số Gini](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-65) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-65 "So hai ngưỡng của CART") — Tìm một ngưỡng nhị phân làm độ hỗn tạp có trọng số của hai nút con nhỏ nhất.
- [Bài 527 · ID3 và entropy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-66) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-66 "Độ lợi thông tin của một phép chia") — Đo lượng thông tin thu được sau khi chọn một thuộc tính nhị phân.
- [Bài 528 · Bagging](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-67) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-67 "Ba cây trên ba mẫu bootstrap") — Lấy mẫu có hoàn lại nhiều lần, học các cây riêng rồi bỏ phiếu để giảm phương sai.
- [Bài 529 · Rừng ngẫu nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-68) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-68 "Bỏ phiếu trên hai đặc trưng") — Random Forest kết hợp lấy mẫu có hoàn lại với chọn ngẫu nhiên tập đặc trưng tại nút.
- [Bài 530 · AdaBoost](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-69) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-69 "Tổng phiếu có dấu") — Tăng trọng số các quan sát bị phân loại sai để cây tiếp theo tập trung vào chúng.
- [Bài 531 · Gradient Boosting](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-70) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-70 "Cập nhật bù phần dư") — Học từng cây trên phần dư của mô hình hiện tại để giảm lỗi bình phương.
- [Bài 532 · XGBoost và độ lợi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-71) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-71 "Lá có phạt trong XGBoost") — Dùng đạo hàm bậc hai của hàm mất mát để ước lượng giá trị lá có phạt L2.
- [Bài 533 · LightGBM và tăng trưởng theo lá](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-98) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-98 "Độ lợi của lần tách cuối") — Mỗi lần tách, LightGBM ưu tiên lá có độ lợi lớn nhất trên toàn cây. Thử nguyên tắc này với một đặc trưng đã chia khoảng.
- [Bài 534 · CatBoost và mã hóa có thứ tự](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-99) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-99 "Không nhìn nhãn đang mã hóa") — Mã hóa một nhóm bằng nhãn trung bình có thể vô tình tiết lộ chính nhãn đang dự đoán. CatBoost dùng thứ tự mẫu để tránh lỗi này.
- [Bài 535 · Stacking và dự đoán ngoài mẫu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-100) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-100 "Ghép hai dự báo ngoài mẫu") — Hai mô hình cơ sở cùng dự đoán một mục tiêu. Học cách phối hợp chúng từ những dự đoán ngoài tập huấn luyện của từng lượt.

### 3. Nâng cao · Cấu trúc và độ tin cậy

Phân cụm, giảm chiều, tìm ngoại lệ và đo sự khác biệt giữa các nhóm.

#### Phân cụm và ước lượng mật độ

- [Bài 536 · K-means](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-72) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-72 "Sai số quanh hai tâm mới") — Tối thiểu hóa tổng bình phương khoảng cách đến tâm gần nhất bằng cách luân phiên gán và cập nhật.
- [Bài 537 · Khởi tạo K-means++](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-92) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-92 "Lấy mẫu theo bình phương khoảng cách") — Hai tâm ban đầu quá gần nhau có thể làm K-means khó tìm được cụm tốt. K-means++ ưu tiên những điểm còn ở xa các tâm.
- [Bài 538 · K-medoids với PAM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-91) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-91 "Đổi đại diện có đáng không?") — Nếu phải chọn hai điểm giao hàng ngay tại nhà khách, vị trí trung bình có thể không hợp lệ. Medoid luôn là một mẫu có thật.
- [Bài 539 · Phân cụm mờ Fuzzy C-means](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-109) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-109 "Chia mức thuộc giữa hai tâm") — Một điểm ở giữa hai cụm có thể thuộc cả hai ở những mức khác nhau. Cột hai màu cho thấy hai mức thuộc cộng lại bằng 1.
- [Bài 540 · Cây đặc trưng cụm BIRCH](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-110) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-110 "Gộp vào mục CF cuối") — Làm sao gom dữ liệu đến liên tục khi không thể giữ mọi mẫu? Một bộ ba số đủ để cập nhật tâm và bán kính của một cụm.
- [Bài 541 · DBSCAN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-73) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-73 "Điểm biên hay nhiễu?") — Xác định vùng dày đặc bằng bán kính ε và số láng giềng tối thiểu, cho phép điểm nhiễu.
- [Bài 542 · Thứ tự mật độ OPTICS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-111) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-111 "Nối hai vùng qua một điểm thưa") — Các thung lũng trên biểu đồ tiếp cận cho thấy những vùng điểm dày. OPTICS cho phép thử nhiều độ cao cắt trên cùng một thứ tự.
- [Bài 543 · Phân cụm phân cấp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-74) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-74 "Cạnh cuối trong liên kết đơn") — Bắt đầu từ các cụm đơn và gộp hai cụm có khoảng cách liên kết đơn nhỏ nhất.
- [Bài 544 · Hỗn hợp Gaussian và EM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-75) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-75 "Từ trách nhiệm đến trọng số trộn") — Mỗi mẫu có xác suất thuộc từng thành phần Gaussian. EM luân phiên ước lượng trách nhiệm và tham số.
- [Bài 545 · Mean Shift](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-76) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-76 "Dừng khi tâm dịch đủ ít") — Đưa một điểm dò về đỉnh mật độ bằng cách lặp trung bình có trọng số theo khoảng cách.
- [Bài 546 · Ước lượng mật độ hạt nhân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-112) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-112 "Mật độ ở đuôi ba hạt nhân") — Đặt một đường chuông trên mỗi quan sát. Khi cộng và chuẩn hóa các đường này, ta có một ước lượng mật độ liên tục.
- [Bài 547 · Phân cụm phổ trên đồ thị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-93) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-93 "Tách đồ thị bằng dấu véc-tơ riêng") — Hai nhóm đỉnh có thể nằm gần nhau nhưng chỉ nối bằng một cạnh yếu. Phổ của ma trận Laplace giúp tìm ra ranh giới đó.

#### Giảm chiều và phân rã ma trận

- [Bài 548 · Thành phần chính PCA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-77) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-77 "Phương sai giữ lại với một trục") — Chọn một trục để biểu diễn đám mây hai chiều bằng một tọa độ mỗi mẫu. PCA tìm hướng giữ phương sai lớn nhất.
- [Bài 549 · Phân rã giá trị kỳ dị SVD](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-78) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-78 "Sai số xấp xỉ hạng một") — Một ma trận biến đường tròn đơn vị thành elip. Hai bán trục tiết lộ mức kéo giãn theo các phương đặc biệt.
- [Bài 550 · Phân rã không âm NMF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-79) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-79 "Một ô trong tích không âm") — Một ma trận cường độ không âm có thể xấp xỉ bằng tổng các thành phần không âm. Mỗi thành phần chỉ cộng tín hiệu vào mẫu.
- [Bài 551 · Lân cận và t-SNE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-80) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-80 "Dịch điểm vàng theo gradient") — t-SNE đặt các mẫu nhiều chiều lên bản đồ hai chiều bằng cách cố giữ những cặp có mức tương đồng cao ở gần nhau.
- [Bài 552 · PCA hạt nhân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-95) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-95 "Tỷ lệ phương sai trong không gian nhân") — PCA hạt nhân tìm thành phần chính trong không gian đặc trưng phi tuyến chỉ từ những độ tương đồng giữa các mẫu.
- [Bài 553 · Tách nguồn bằng FastICA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-97) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-97 "Hội tụ dù hướng đổi dấu") — Hai cảm biến thu các hỗn hợp khác nhau của hai nguồn độc lập. ICA tìm hướng chiếu có thể tách riêng từng tín hiệu.
- [Bài 554 · Khôi phục tọa độ bằng MDS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-113) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-113 "Từ trị riêng đến tọa độ MDS") — Cho khoảng cách giữa bốn góc sân nhưng chưa biết tọa độ. MDS cổ điển dựng lại hình từ ma trận khoảng cách.
- [Bài 555 · Khoảng cách dọc mặt với Isomap](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-114) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-114 "Cạnh tắt trong đồ thị lân cận") — Hai đầu chữ U ở gần nhau trong không gian nhưng cách xa nếu đi theo đường cong. Isomap thay khoảng cách thẳng bằng độ dài đường đi.
- [Bài 556 · Nhúng tuyến tính cục bộ LLE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-115) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-115 "Dựng lại điểm từ hai láng giềng") — Nếu mỗi mẫu được dựng lại từ vài láng giềng, ta có thể tìm tọa độ mới sao cho các trọng số dựng lại ấy vẫn phù hợp.

#### Bất thường, gợi ý và luật kết hợp

- [Bài 557 · Ngoại lệ cục bộ với LOF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-81) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-81 "Đo độ thưa tương đối") — Một điểm có thể nằm xa trung tâm mà vẫn thuộc một cụm dày. LOF so sánh mật độ tại điểm đó với mật độ của các láng giềng.
- [Bài 558 · Rừng cô lập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-82) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-82 "Đường ngắn và điểm ngoại lệ") — Một điểm nằm tách biệt thường dễ bị cô lập bằng ít nhát cắt ngẫu nhiên. Rừng cô lập lấy trung bình độ sâu trên nhiều cây.
- [Bài 559 · Phân rã ma trận gợi ý](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-83) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-83 "Gợi ý trước khi làm tròn") — Mai đã chấm điểm hai phim. Có thể dự đoán hai ô còn thiếu từ cách những người khác chấm các phim này không?
- [Bài 560 · Gợi ý theo độ giống giữa phim](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-116) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-116 "Điểm nền và độ lệch có dấu") — Mai chưa xem phim D. Dùng đánh giá của những người đã xem cả bốn phim để đo xem D giống các phim A, B, C đến đâu.
- [Bài 561 · Luật kết hợp với Apriori](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-84) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-84 "Độ tin cậy cao hơn hay thấp hơn nền?") — Hai mặt hàng thường bán cùng nhau. Liệu một mặt hàng có thực sự xuất hiện nhiều hơn khi người mua đã chọn mặt hàng kia?
- [Bài 562 · Khai phá mẫu với FP-growth](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-94) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-94 "Cây điều kiện rỗng") — Khi nhiều giỏ có chung phần đầu, một cây tiền tố có thể lưu số lần xuất hiện và giúp tìm tập phổ biến mà không sinh toàn bộ ứng viên.

#### Học bán giám sát và giải thích mô hình

- [Bài 563 · Lan truyền nhãn trên đồ thị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-130) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-130 "Cập nhật đồng thời trên đường đi") — Hai đầu đường đi đã biết lớp. Các nút ở giữa trao đổi xác suất qua cạnh, với trọng số thể hiện độ tương đồng.
- [Bài 564 · Tầm quan trọng qua hoán vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-131) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-131 "Trung bình độ tăng lỗi") — Phá liên hệ giữa một cột và nhãn trong tập đánh giá. Mức tăng sai số cho biết mô hình dựa vào cột đó đến đâu.
- [Bài 565 · Giải thích dự đoán với SHAP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-132) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-132 "Chia phần tương tác trong SHAP") — Chia chênh lệch của một dự đoán cho hai đặc trưng khi chúng tương tác. Thử thêm từng biến theo cả hai thứ tự.
- [Bài 566 · So sánh sai số giữa các nhóm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-566) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-566 "Tách tỷ lệ chọn khỏi sai số") — Hai nhóm nhận cùng tỉ lệ gợi ý. Điều đó có bảo đảm người thật sự cần gợi ý được phục vụ như nhau?

### 4. Ứng dụng · Chuỗi, phản hồi và vận hành mô hình

Suy luận trạng thái ẩn, học từ phản hồi rồi theo dõi dữ liệu và lỗi sau triển khai.

#### Mô hình chuỗi và trạng thái ẩn

- [Bài 567 · Đánh giá cuốn chiếu theo thời gian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-564) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-564 "Đo sai số trước hai ngày") — Khi dự báo cho ngày mai, ta không thể dùng ngày kia để huấn luyện. Hãy dịch mốc dự báo và kiểm tra những ngày thật sự được phép dùng.
- [Bài 568 · Thuật toán Forward cho HMM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-117) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-117 "Chuẩn hóa xác suất tiến") — Bạn chỉ thấy người đi đường mang ô hay không. Dưới một mô hình thời tiết đã biết, chuỗi quan sát đó có xác suất bao nhiêu?
- [Bài 569 · Giải mã Viterbi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-118) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-118 "Đường đi có điểm cao nhất") — Chuỗi thời tiết nào giải thích tốt nhất ba lần quan sát? Viterbi lưu đường có xác suất cao nhất đến mỗi trạng thái.
- [Bài 570 · Ước lượng Baum–Welch](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-119) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-119 "Chuẩn hóa theo trạng thái nguồn") — Không có nhãn thời tiết thật, có thể học xác suất chuyển từ dữ liệu mang ô không? Baum–Welch dùng số đếm kỳ vọng.
- [Bài 571 · Bộ lọc Kalman một chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-120) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-120 "Hòa trộn dự báo và cảm biến") — Một cảm biến đo vị trí có nhiễu. Kalman kết hợp dự báo và số đo, dành trọng số cao hơn cho nguồn có độ bất định thấp hơn.

#### Học tăng cường

- [Bài 572 · Khám phá với UCB1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-121) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-121 "Phần thưởng khám phá UCB1") — Ba máy cho phần thưởng 0 hoặc 1. Nên chọn máy có kết quả tốt hay máy ít được thử? UCB1 cộng một khoản thưởng cho độ bất định.
- [Bài 573 · Học giá trị với TD(0)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-122) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-122 "Dùng giá trị vừa cập nhật") — TD(0) học giá trị của một trạng thái sau mỗi lần chuyển. Mục tiêu dùng phần thưởng vừa nhận và ước lượng tại trạng thái kế tiếp.
- [Bài 574 · Đánh giá bằng Monte Carlo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-123) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-123 "Bốn lần thăm cùng một trạng thái") — Sau khi kết thúc một ván, ta biết chính xác các phần thưởng đã nhận. Monte Carlo dùng tổng thưởng từ mỗi lần ghé để học giá trị.
- [Bài 575 · Q-learning](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-89) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-89 "Đích học khi robot sắp đi nhánh xấu") — Robot có thể thử một lối đi tệ nhưng vẫn học cách định giá lựa chọn tốt nhất. Q-learning tách hành vi khám phá khỏi mục tiêu học.
- [Bài 576 · SARSA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-90) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-90 "Đích học theo hành động đã chọn") — Nếu robot vẫn thỉnh thoảng chọn nhánh nguy hiểm, giá trị đường dẫn đến ngã rẽ sẽ ra sao? SARSA học từ hành động thật sự được chọn.
- [Bài 577 · Gradient chính sách REINFORCE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-124) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-124 "Cập nhật theo hướng tăng phần thưởng") — Học trực tiếp xác suất chọn hành động. Sau một ván, REINFORCE điều chỉnh chính sách bằng tổng thưởng và đạo hàm log xác suất.

#### MLOps và giám sát sau phát hành

- [Bài 578 · Ghi vết một lượt huấn luyện](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-705) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-705 "Đối chiếu cấu hình hai lần chạy") — Hai mô hình có cùng mã nguồn và hạt giống nhưng dùng hai ảnh chụp dữ liệu. Có thể coi chúng là cùng một cấu hình thí nghiệm không?
- [Bài 579 · Lệch tiền xử lý giữa học và phục vụ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-706) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-706 "Một đặc trưng bị dịch") — Cùng một đầu vào nhưng dịch vụ lại ước lượng trung bình trên lô mới. Điểm chuẩn hóa thay đổi bao nhiêu so với lúc huấn luyện?
- [Bài 580 · Theo dõi trôi phân phối đầu vào](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-707) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-707 "Chạm ngưỡng theo dõi") — Ban đầu 70% ảnh đến từ nguồn A, còn lại từ B. Tỷ trọng mới lệch bao nhiêu và đã đủ để cần điều tra chưa?
- [Bài 581 · Triển khai thử một phần lưu lượng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-708) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-708 "Quyết định sau khi thử trên ít lưu lượng") — Bản mô hình mới chỉ nhận một phần nhỏ yêu cầu. Tỷ lệ lỗi toàn hệ thống có thể che lấp lỗi của riêng bản mới không?

## 7. Học sâu · 79 bài

[Lộ trình đầy đủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh-hoc-sau) · [7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#hoc-sau-nhap-mon)

### 1. Nền tảng · Tensor và đạo hàm

Tính đầu ra, hàm mất mát và gradient của một mạng nhỏ.

#### Nơ-ron và mạng truyền thẳng

- [Bài 582 · Nơ-ron và tổng có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-31) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-31 "Hai đầu vào trái dấu sau khi nhân") — Một nơ-ron kết hợp nhiều tín hiệu. Trọng số âm làm giảm tổng khi đầu vào dương, trọng số dương làm tăng tổng.
- [Bài 583 · Tensor, nhân ma trận và cộng bias](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-568) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-568 "Ghép hàng với cột") — Hai mẫu cùng đi qua một lớp tuyến tính. Vì sao chỉ cần hai số bias để cộng vào bốn ô đầu ra?
- [Bài 584 · Hàm kích hoạt ReLU](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-32) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-32 "ReLU có chặn trên ở 1?") — ReLU giữ nguyên số dương và đưa mọi số âm về 0. Điểm gấp ở gốc giúp mạng biểu diễn các quan hệ phi tuyến.
- [Bài 585 · Sigmoid, tanh, Leaky ReLU và SiLU](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-163) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-163 "Đầu ra 0 có chặn gradient không?") — Một tín hiệu đi qua hàm kích hoạt. Độ dốc tại chính điểm đó quyết định phần gradient được truyền ngược.
- [Bài 586 · Lan truyền xuôi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-33) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-33 "Một nhánh bị tắt") — Cùng một đầu vào đi qua hai nhánh khác nhau. Mỗi nơ-ron ẩn dùng ReLU rồi chuyển kết quả tới nút cộng cuối cùng.
- [Bài 587 · Entropy chéo và làm trơn nhãn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-164) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-164 "Nhãn mềm đổi hướng cập nhật thế nào?") — Một mạng phân ba lớp tạo ba điểm số. Nhìn xác suất thay đổi và kiểm tra đạo hàm của mất mát theo từng điểm.
- [Bài 588 · Lan truyền ngược](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-34) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-34 "Đừng quên đạo hàm của phép nhân") — Dự đoán sai bao nhiêu và do trọng số nào? Lan truyền ngược lần theo các phép tính để đo độ nhạy của sai số với từng trọng số.
- [Bài 589 · Kiểm tra gradient bằng sai phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-569) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-569 "Bước sai phân quá nhỏ") — Đạo hàm tính bằng tay có khớp mạng đang chạy? Thử dịch một trọng số sang hai phía rồi đo độ dốc.
- [Bài 590 · Mạng MLP học XOR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-165) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-165 "Bước học đầu của XOR") — Hai nơ-ron ẩn ReLU biến đổi bốn đỉnh hình vuông. Học trọng số đầu ra bằng toàn bộ bảng chân trị.

### 2. Cốt lõi · Huấn luyện ổn định

Chọn khởi tạo, chuẩn hóa, điều chuẩn và phương pháp tối ưu.

#### Khởi tạo, chuẩn hóa và điều chuẩn

- [Bài 591 · Khởi tạo Xavier và He](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-166) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-166 "Tín hiệu qua sáu lớp ReLU") — Vì sao một mạng sâu mất tín hiệu trước cả lần học đầu tiên? Thử truyền mômen bậc hai qua sáu lớp có cùng chiều rộng.
- [Bài 592 · Chuẩn hóa theo lô BatchNorm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-167) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-167 "Cùng đầu vào ở hai chế độ") — Cùng một kênh của bốn mẫu được chuẩn hóa khi học. Khi dự đoán, mạng dùng thống kê đã lưu.
- [Bài 593 · LayerNorm và RMSNorm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-168) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-168 "Chuẩn hóa một token") — Chuẩn hóa bốn đặc trưng của một token. So sánh tác động của việc trừ trung bình trong các khối Transformer.
- [Bài 594 · Điều chuẩn với Dropout](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-45) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-45 "Mặt nạ chỉ giữ một nhánh") — Trong lúc học, Dropout tạm tắt một số kích hoạt. Mạng phải học cách dự đoán khi không thể luôn dựa vào một nhánh.

#### Tối ưu và ổn định huấn luyện

- [Bài 595 · Momentum và Nesterov](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-169) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-169 "Nhìn trước khi tính gradient") — Quả cầu tích lũy vận tốc qua mỗi lần cập nhật. Nesterov đo độ dốc sau một bước nhìn trước.
- [Bài 596 · AdaGrad và RMSProp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-170) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-170 "Bước RMSProp đầu tiên") — Những bước dốc lớn trong quá khứ ảnh hưởng đến bước hiện tại như thế nào? So sánh hai cách ghi nhớ bình phương gradient.
- [Bài 597 · Tối ưu bằng Adam](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-44) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-44 "Bước đầu tiên của Adam") — Adam ước lượng cả hướng và độ lớn của gradient. Nhờ đó mỗi tham số có một độ dài bước cập nhật riêng.
- [Bài 598 · AdamW và suy giảm trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-171) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-171 "Suy giảm tách khỏi Adam") — AdamW co trọng số riêng với bước đi thích nghi. So sánh λ = 0 và λ > 0 trên cùng hàm mục tiêu.
- [Bài 599 · Cắt theo chuẩn gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-172) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-172 "Cắt theo chuẩn hay từng thành phần?") — Một gradient lớn có thể làm bước cập nhật vượt xa vùng đang học. Giữ hướng và giới hạn độ dài bằng cùng một hệ số.
- [Bài 600 · Warmup và lịch cosine](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-173) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-173 "Giữa pha giảm cosine") — Điều chỉnh tốc độ học theo bước tối ưu. Một đoạn tăng tuyến tính nối với nửa chu kỳ cosine.

### 3. Nâng cao · Ảnh, chuỗi và attention

Theo dõi kích thước đặc trưng, bộ nhớ theo thời gian và sự chú ý giữa các token.

#### Tích chập và thị giác máy tính

- [Bài 601 · Tích chập và phân loại ảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-35) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-35 "Từ bản đồ đặc trưng tới nhãn") — Máy nhìn chữ số qua các ô ảnh. Một bộ lọc trượt trên ảnh, tìm nét ngang rồi chuyển kết quả cho tầng phân loại.
- [Bài 602 · Bước trượt, đệm và độ giãn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-133) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-133 "Kích thước sau tích chập giãn") — Cùng chín trọng số nhưng bộ lọc có thể nhìn xa hơn hoặc đi nhanh hơn. Hãy phân biệt khoảng cách lấy mẫu với bước dịch cả cửa sổ.
- [Bài 603 · Gộp cực đại và trung bình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-134) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-134 "Lan truyền ngược qua gộp trung bình") — Lớp gộp rút gọn bản đồ đặc trưng. Phép gộp cũng quyết định vị trí nhận gradient khi huấn luyện.
- [Bài 604 · Gradient của bộ lọc tích chập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-135) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-135 "Cộng gradient tại các vùng ảnh") — Một trọng số được dùng tại nhiều vị trí ảnh. Khi học, mỗi vị trí gửi về một phần gradient để cùng sửa trọng số đó.
- [Bài 605 · Xếp tầng CNN từ LeNet đến VGG](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-136) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-136 "Đếm đủ độ chệch của CNN") — Thay một nhân 5×5 bằng hai tầng 3×3 ảnh hưởng thế nào đến số tham số, vùng tiếp nhận và kích thước đầu ra?
- [Bài 606 · Đường tắt trong ResNet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-137) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-137 "Gradient đi qua nhánh tắt") — Đường tắt cộng trực tiếp đầu vào vào đầu ra của nhánh học. Khi truyền ngược, chính phép cộng này tạo thêm một đường cho gradient.
- [Bài 607 · Inception và tích chập 1×1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-138) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-138 "Ghép bốn nhánh Inception") — Đưa cùng một bản đồ qua bốn nhánh song song. Nhân 1×1 có thể giảm số kênh trước phép lọc 3×3 hoặc 5×5 đắt hơn.
- [Bài 608 · Tách tích chập kiểu MobileNet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-139) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-139 "Số phép nhân cộng của MobileNet") — Tách phép lọc không gian khỏi việc trộn kênh có thể giảm mạnh chi phí. So sánh hai cách xử lý cùng bản đồ 14×14.
- [Bài 609 · U-Net và phân đoạn ảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-140) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-140 "Số logit của bản đồ phân đoạn") — Dự đoán lớp cho từng điểm ảnh cần cả ngữ cảnh lẫn vị trí. U-Net ghép thông tin chi tiết từ nhánh mã hóa vào nhánh giải mã.
- [Bài 610 · YOLO, IoU và lọc hộp trùng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-141) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-141 "Ngưỡng NMS có loại dấu bằng?") — Một vật có thể được dự đoán bởi nhiều hộp. Hãy kéo một hộp qua vật bên cạnh để thấy khi nào thuật toán NMS loại một phát hiện.
- [Bài 611 · Vision Transformer](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-142) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-142 "Thêm thẻ phân lớp trước attention") — Thay vì đọc từng điểm ảnh, Vision Transformer chia ảnh thành mảnh rồi xử lý như một chuỗi. Kích thước mảnh quyết định chi phí chú ý.
- [Bài 612 · Học chuyển giao và đóng băng lớp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-576) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-576 "Hai lớp cùng được mở khóa") — Khi chỉ có ít dữ liệu mới, ta có thể học riêng đầu ra hay cần cập nhật cả bộ trích đặc trưng?

#### Mạng hồi tiếp và chuỗi

- [Bài 613 · RNN và hàm tanh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-143) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-143 "Tổng hợp ba tín hiệu RNN") — Một cảm biến gửi ba số. Sau lần đọc cuối, mạng còn giữ được bao nhiêu thông tin từ lần đầu?
- [Bài 614 · Lan truyền ngược theo thời gian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-144) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-144 "Cộng gradient của trọng số dùng chung") — Một trọng số được dùng ba lần. Khi cập nhật nó, ta cộng những đạo hàm nào từ quá khứ?
- [Bài 615 · GRU và hai cổng nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-145) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-145 "Trộn ký ức theo quy ước GRU") — Một ô GRU có thể giữ nguyên ký ức cũ nhưng đồng thời thử một nội dung thay thế. Hai cổng phối hợp ra sao?
- [Bài 616 · Bộ nhớ của LSTM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-46) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-46 "Bộ nhớ và đầu ra LSTM") — Mạng hồi tiếp xử lý chuỗi theo thời gian. LSTM tách bộ nhớ bên trong khỏi tín hiệu gửi tới bước tiếp theo.
- [Bài 617 · RNN hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-146) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-146 "Kết hợp ngữ cảnh hai chiều") — Để gán nhãn cho một từ ở giữa câu, ta có thể đọc cả phần trước lẫn phần sau. Điều này thay đổi dự đoán thế nào?
- [Bài 618 · Seq2Seq với attention](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-147) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-147 "Chọn thẻ đầu của bộ giải mã") — Mỗi lần sinh một từ, bộ giải mã nhìn lại câu nguồn. Từ nào của câu nguồn đóng góp nhiều nhất cho lần sinh kế tiếp?
- [Bài 619 · Trí nhớ của mô hình không gian trạng thái](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-575) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-575 "Khi trạng thái không suy giảm") — Một xung gửi từ bốn nhịp trước còn ảnh hưởng bao nhiêu đến đầu ra hiện tại? Kiểm tra bằng cả truy hồi và tích chập.

#### Biểu diễn từ và Transformer

- [Bài 620 · Học từ vựng con bằng BPE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-570) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-570 "Một lượt gộp BPE") — Tách một từ thành từng ký tự làm chuỗi dài. Nếu chỉ được thêm một ký hiệu mới, cặp nào tiết kiệm nhiều vị trí nhất trong ví dụ?
- [Bài 621 · Word2Vec và lấy mẫu âm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-148) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-148 "Lấy mẫu âm kéo véc-tơ đi đâu?") — Với từ trung tâm “đọc”, ta muốn kéo “sách” lại gần và giảm điểm của hai từ nhiễu. Một bước học đổi các vectơ ra sao?
- [Bài 622 · Attention trong Transformer](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-47) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-47 "Tổng có trọng số khi mở mặt nạ") — Mỗi vị trí trong chuỗi có thể tổng hợp tín hiệu từ nhiều vị trí khác. Attention dùng độ tương đồng để phân bổ trọng số.
- [Bài 623 · Mã hóa vị trí xoay RoPE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-149) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-149 "Dịch cả truy vấn và khóa") — Hai từ cùng dịch sang phải ba vị trí. Vì sao tích vô hướng giữa truy vấn và khóa vẫn giữ nguyên?
- [Bài 624 · Attention đa đầu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-150) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-150 "Ghép hai đầu rồi chiếu") — Hai đầu đọc cùng ba token nhưng chú ý tới các vị trí khác nhau. Phép chiếu nào tạo ra khác biệt này?
- [Bài 625 · Softmax theo khối trong FlashAttention](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-572) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-572 "Che một token khi cực đại thay đổi") — Khi khối sau có điểm lớn hơn khối trước, làm sao ghép hai tổng mà vẫn ra đúng kết quả attention?
- [Bài 626 · BERT và dự đoán từ bị che](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-151) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-151 "Khôi phục từ bị che trong BERT") — Trong câu “tôi [MASK] nhạc”, bộ mã hóa có thể dùng thông tin cả bên trái và bên phải để khôi phục từ bị che.
- [Bài 627 · GPT và giải mã nhân quả](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-152) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-152 "Thẻ kế tiếp của GPT") — GPT dự báo từ kế tiếp mà không đọc trước đáp án. Mặt nạ tam giác chặn những đường truyền nào trong mỗi lớp?
- [Bài 628 · Bộ nhớ KV khi sinh token](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-571) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-571 "Thêm một token vào bộ nhớ KV") — Mỗi token sinh thêm cần giữ lại bao nhiêu byte? Thử giảm số đầu lưu khóa và giá trị mà vẫn giữ bốn đầu truy vấn.

### 4. Ứng dụng · Mô hình sinh và đánh giá đầu ra

So sánh biểu diễn từ, chi phí giải mã, chất lượng đầu ra và sai số theo nhóm.

#### Tinh chỉnh và giải mã ngôn ngữ

- [Bài 629 · Tinh chỉnh hạng thấp LoRA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-174) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-174 "Nhánh hạng một của LoRA") — Một ma trận lớn giữ nguyên. Nhánh phụ đi qua một nút thắt nhỏ để điều chỉnh đầu ra với ít tham số hơn.
- [Bài 630 · Chưng cất tri thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-175) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-175 "Hệ số nhiệt độ trong chưng cất") — Mạng nhỏ học cả quan hệ giữa những lớp sai từ một mạng lớn. Nhiệt độ T làm mềm phân phối của hai mạng.
- [Bài 631 · Lượng tử hóa trọng số INT8](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-573) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-573 "Sai số sau lượng tử hóa đối xứng") — Lưu mỗi trọng số bằng một byte tiết kiệm bộ nhớ, nhưng thang đo nào giữ được cả giá trị nhỏ lẫn điểm ngoại lệ?
- [Bài 632 · Định tuyến chuyên gia MoE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-176) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-176 "Định tuyến hai chuyên gia") — Bộ định tuyến chọn một hoặc hai mạng con cho mỗi token. Theo dõi các đường được bật và cách các đầu ra được trộn.
- [Bài 633 · Lấy mẫu token với top-k và top-p](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-179) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-179 "Lấy mẫu sau khi cắt top-k") — Một mô hình ngôn ngữ đưa ra năm logit. Thay đổi nhiệt độ và cách lọc để thấy token nào còn cơ hội xuất hiện.
- [Bài 634 · Giải mã chùm Beam Search](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-180) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-180 "Xếp hạng cả chuỗi") — Lựa chọn tốt nhất ngay lúc này có thể làm hỏng cả chuỗi. Giữ nhiều nhánh và so sánh xác suất của từng đường đi.

#### Mô hình sinh và khuếch tán

- [Bài 635 · Mã tự động và tái tạo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-48) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-48 "Tổn thất khi nén còn một số") — Autoencoder học cách mã hóa dữ liệu rồi tái tạo đầu vào. Một lớp ẩn hẹp buộc mô hình giữ lại thông tin quan trọng.
- [Bài 636 · Mã hóa tự biến phân VAE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-153) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-153 "Cộng hai phần mất mát VAE") — Một đầu vào có thể ứng với nhiều mã ẩn. VAE học cả vị trí lẫn độ phân tán của các mã, rồi lấy mẫu để tái tạo dữ liệu.
- [Bài 637 · Mạng đối sinh GAN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-154) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-154 "Dùng bộ phân biệt vừa cập nhật") — Bộ sinh tạo mẫu giả. Bộ phân biệt học cách nhận ra chúng. Quan sát điều gì xảy ra khi hai bên lần lượt cập nhật tham số.
- [Bài 638 · WGAN với phạt gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-155) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-155 "Điểm thật, điểm giả và phạt độ dốc") — WGAN dùng một hàm chấm điểm thực. WGAN-GP kiểm soát độ dốc của hàm đó tại những điểm nằm giữa mẫu thật và giả.
- [Bài 639 · Luồng chuẩn hóa khả nghịch](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-156) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-156 "Đổi mật độ khi nén tọa độ") — Khi kéo giãn một miền, mật độ xác suất tại đó giảm. Quan sát lưới bị biến dạng và dùng định thức để tính mật độ mới.
- [Bài 640 · DDPM và quá trình thêm nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-157) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-157 "Pha tín hiệu và nhiễu ở bước 6") — Có thể chọn một mốc nhiễu và tạo ngay ảnh ở mốc đó. Ô vàng là điểm ảnh được dùng cho từng phép tính.
- [Bài 641 · DDPM và bước khử nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-158) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-158 "Bước ngược có thêm nhiễu") — Mạng ước lượng phần nhiễu trong xₜ. Dùng dự đoán đó để tính trung bình bước ngược, rồi thêm đúng lượng nhiễu còn lại.

#### Đồ thị và học biểu diễn

- [Bài 642 · Tích chập trên đồ thị GCN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-159) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-159 "Thông điệp chuẩn hóa tới nút giữa") — Các đỉnh có số hàng xóm khác nhau. GCN dùng bậc của cả hai đầu cạnh để cân bằng thông tin truyền tới từng đỉnh.
- [Bài 643 · Chú ý trên đồ thị GAT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-160) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-160 "Chú ý sau Leaky ReLU") — Cùng là hàng xóm nhưng mỗi đỉnh có thể đóng góp khác nhau. GAT học một hệ số chú ý cho từng liên kết đến đỉnh đích.
- [Bài 644 · Học tương phản SimCLR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-161) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-161 "Đặt cặp dương đúng tử số") — Hai góc nhìn từ cùng ảnh phải gần nhau trên không gian biểu diễn. Mỗi góc nhìn còn được so với các ảnh khác trong lô.
- [Bài 645 · Ghép ảnh và chữ với CLIP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-162) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-162 "Hai hướng của CLIP") — Mỗi ảnh có một mô tả đúng trong lô. CLIP học cả hai hướng, từ ảnh tìm chữ và từ chữ tìm ảnh.

#### Học tăng cường sâu

- [Bài 646 · Mạng Q sâu DQN và Double DQN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-177) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-177 "Chọn và định giá ở hai mạng") — Từ một chuyển tiếp đã lưu, dùng mạng trực tuyến và mạng đích để tính mục tiêu rồi cập nhật giá trị hành động vừa làm.
- [Bài 647 · Tối ưu chính sách PPO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-178) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-178 "Giới hạn lợi ích trong PPO") — Một hành động đã được lấy theo chính sách cũ. Thay đổi xác suất mới để xem phần nào của mục tiêu bị chặn.
- [Bài 648 · Tối ưu theo cặp ưu tiên với DPO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-574) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-574 "Từ cặp ưu tiên đến mất mát DPO") — Với cùng câu hỏi, người chấm thích đáp án A hơn B. DPO đo xem mô hình đã ưu tiên A hơn mô hình tham chiếu bao nhiêu.

#### Biểu diễn từ và chuỗi nhãn

- [Bài 649 · fastText và mảnh ký tự](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-667) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-667 "Biểu diễn một từ mới") — Lần đầu gặp một từ, mô hình có thể tận dụng các mảnh chữ đã thấy như thế nào? Thử trên từ “mây”.
- [Bài 650 · GloVe và số lần đồng hiện](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-668) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-668 "Cặp chỉ xuất hiện một lần") — Nếu hai từ chỉ gặp nhau một lần thì sai số của cặp đó nên được tính như cặp xuất hiện nhiều lần không?
- [Bài 651 · CRF và chuẩn hóa theo cả chuỗi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-669) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-669 "Phân phối của bốn dãy") — Với hai vị trí và hai nhãn N, V, tăng ưu tiên cho một chuyển tiếp sẽ làm xác suất cả dãy thay đổi thế nào?

#### Dịch máy và cửa sổ ngữ cảnh

- [Bài 652 · Căn chỉnh từ trong dịch máy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-670) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-670 "Bỏ quên một tính từ") — Dịch “áo đỏ” thành “red shirt” cần đổi vị trí hai từ. Làm sao đo lỗi của các liên kết nguồn và đích?
- [Bài 653 · Dịch nhãn khi huấn luyện decoder](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-671) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-671 "Dừng đúng sau tiếng cuối") — Muốn dự đoán từ kế tiếp mà không lộ đáp án ở chính vị trí đó, ta xếp đầu vào và nhãn lệch nhau ra sao?
- [Bài 654 · So sánh độ dài khi chấm câu dịch](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-672) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-672 "So sánh chi phí trên mỗi đơn vị") — Hai câu dịch có số từ khác nhau. Vì sao cộng log xác suất và lấy trung bình theo độ dài có thể cho hai lựa chọn khác nhau?
- [Bài 655 · Cửa sổ ngữ cảnh của LLM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-673) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-673 "Ngân sách tài liệu sau truy hồi") — Mô hình đọc và viết trong cùng một giới hạn. Mỗi token là một mẩu văn bản. Còn chỗ cho bao nhiêu đoạn tài liệu?

#### Đánh giá văn bản sinh và chép lời

- [Bài 656 · BLEU và n-gram trùng có giới hạn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-674) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-674 "Cụm lặp không tăng điểm") — Ứng viên lặp lại đúng một từ nhiều lần có được điểm cao? So với câu chuẩn “trời mưa rất to”.
- [Bài 657 · ROUGE-L và thứ tự từ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-675) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-675 "Hai câu cùng độ dài") — So bản tóm tắt với câu chuẩn “em đi học về”. Các từ giống nhau nhưng đảo vị trí có còn được tính hết không?
- [Bài 658 · Căn hàng và đường sửa ngắn nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-676) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-676 "Hai tiếng đổi chỗ") — Cùng một từ bị thiếu có thể làm mọi cột phía sau lệch đi. Làm sao đặt khoảng trống để so đầu ra với câu chuẩn?
- [Bài 659 · WER của bản chép lời](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-677) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-677 "Đối chiếu bản chép với câu chuẩn") — Máy chép lời bỏ sót một từ trong bốn từ chuẩn. Tỷ lệ lỗi dựa trên độ dài câu nào?
- [Bài 660 · Đánh giá theo nhóm dữ liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-678) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-678 "Khi mỗi nhóm một phiếu") — Mô hình chép tốt nhóm câu phổ biến nhưng kém ở nhóm hiếm. Một điểm trung bình cho toàn bộ có che khuất khác biệt này?

## 8. Toán học · 48 bài

[Lộ trình đầy đủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh-toan-hoc) · [7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#toan-hoc-nhap-mon)

### 1. Nền tảng · Lập luận trên tập hữu hạn

Biểu diễn điều kiện, đếm không lặp và kiểm chứng bằng quy nạp.

#### Mệnh đề, tập hợp và ánh xạ

- [Bài 661 · Khi nào phép kéo theo sai?](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-577) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-577 "Bài nộp muộn vẫn được chấm") — Lớp đặt quy tắc “nếu nộp đúng hạn thì được chấm”. Trường hợp nào bác bỏ quy tắc?
- [Bài 662 · Với mọi hay tồn tại?](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-578) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-578 "Tìm một nhân chứng") — Một phép thử đạt nếu số đo ít nhất bằng ngưỡng. Cần bao nhiêu phép thử đạt để nói “mọi phép thử đều đạt”?
- [Bài 663 · Phép toán trên tập hợp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-579) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-579 "Phần riêng của tập A") — Bạn đọc cả hai sách có tên trong danh sách nào? Thử lọc theo giao, hợp hoặc hiệu.
- [Bài 664 · Đếm không trùng bằng bao hàm – loại trừ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-580) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-580 "Ghi danh hai lớp lập trình") — Có 8 bạn học Python và 6 bạn học SQL. Biết số học cả hai, tính số bạn học ít nhất một môn.
- [Bài 665 · Ánh xạ và ảnh của một tập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-581) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-581 "Hai nguồn cùng kho") — Ba máy gửi bản ghi vào ba kho. Khi nào từ kho đích có thể lần ngược duy nhất đến máy gửi?
- [Bài 666 · Quan hệ tương đương và lớp dư](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-582) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-582 "Lớp dư theo môđun 4") — Nhóm các số từ 0 đến 8 theo số dư khi chia. Vì sao mỗi số thuộc đúng một nhóm?

#### Đếm và chứng minh

- [Bài 667 · Quy tắc nhân và cây lựa chọn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-583) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-583 "Bốn màu trên cùng bảng") — Một biểu tượng có màu và hình. Có bao nhiêu thiết kế nếu mọi cặp màu và hình đều dùng được?
- [Bài 668 · Chọn nhóm bằng tổ hợp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-584) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-584 "Chia nhóm ba người") — Chọn k người từ một lớp để thảo luận, không phân vai. Tại sao đếm theo thứ tự sẽ thừa?
- [Bài 669 · Chỉnh hợp và hoán vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-585) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-585 "Bốn người xếp bốn ghế") — Chọn trưởng nhóm, thư ký và các vai khác nhau cho một đội. Khi nào phải giữ thứ tự chọn?
- [Bài 670 · Nguyên lý Dirichlet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-586) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-586 "Cân tải ba ổ đĩa") — Phân các tệp vào ba ổ. Dù chia khéo tới đâu, ít nhất một ổ phải chứa bao nhiêu tệp?
- [Bài 671 · Đếm hành trình bằng ma trận kề](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-587) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-587 "Hành trình qua một đỉnh trung gian") — Một thông điệp phải qua đúng hai cạnh từ A đến C. Có mấy cách đi nếu cho phép lặp đỉnh?
- [Bài 672 · Quy nạp và tổng các số lẻ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-588) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-588 "Viền ngoài hình vuông") — Xếp thêm hai cạnh của một hình vuông chấm tròn. Vì sao tổng n số lẻ đầu tiên là n bình phương?

### 2. Cốt lõi · Biểu diễn trong không gian

Tính độ dài, xét hướng và kiểm tra một phép biến đổi có làm mất thông tin.

#### Véc-tơ và phép chiếu

- [Bài 673 · Cộng véc-tơ trên lưới](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-589) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-589 "Cộng hai véc-tơ trên mặt phẳng") — Đi từ gốc đến u, rồi đi thêm hai ô sang phải và một ô xuống dưới. Tọa độ cuối nằm ở đâu?
- [Bài 674 · Tích vô hướng và góc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-590) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-590 "Đo hướng bằng tích vô hướng") — So sánh hướng của u với v = (2; 1). Có thể biết góc nhọn hay tù mà chưa cần đo góc không?
- [Bài 675 · Chuẩn và khoảng cách](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-591) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-591 "Đường phố vuông góc") — Từ điểm P về gốc, đi thẳng hay đi theo đường phố vuông góc sẽ ngắn hơn?
- [Bài 676 · Hình chiếu trực giao](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-592) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-592 "Tìm chân đường vuông góc") — Tìm điểm trên đường thẳng theo hướng u = (2; 1) gần v nhất. Phần bị bỏ đi có hướng nào?

#### Ma trận, cơ sở và hệ phương trình

- [Bài 677 · Ma trận biến đổi mặt phẳng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-593) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-593 "Trượt một hàng đơn vị") — Nếu biết ảnh của hai véc-tơ đơn vị, làm sao tìm ảnh của mọi điểm?
- [Bài 678 · Định thức và diện tích](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-594) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-594 "Đổi chiều định hướng") — Hai cạnh (2; 1) và (x; y) tạo hình bình hành. Tính diện tích và kiểm tra chiều định hướng.
- [Bài 679 · Cơ sở và tọa độ mới](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-595) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-595 "Đổi sang trục xiên") — Điểm P có tọa độ (x; y) trên lưới vuông. Nếu hai trục mới là u = (1; 0), v = (1; 1) thì cần đi mấy bước mỗi hướng?
- [Bài 680 · Hạng và không gian nhân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-596) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-596 "Số chiều của không gian nhân") — Một phép biến đổi ép mặt phẳng lên trục. Có mấy chiều thông tin bị mất?
- [Bài 681 · Biến đổi khối trong không gian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-597) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-597 "Thể tích sau biến đổi") — Kéo cùng một khối theo ba trục vuông góc. Thể tích thay đổi ra sao khi ép một chiều về 0?
- [Bài 682 · Giải hệ bằng khử Gauss](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-598) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-598 "Phục hồi từ tổng và hiệu") — Biết tổng x + y và hiệu x − y, làm sao tìm hai ẩn mà không thử từng cặp?
- [Bài 683 · Trị riêng và véc-tơ riêng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-599) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-599 "Đo theo trục dọc") — Cho A nhân hoành độ với 2, tung độ với 3. Những hướng nào không bị lệch khi biến đổi?
- [Bài 684 · Bình phương tối thiểu và phần dư](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-600) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-600 "Khớp một hằng số") — Hai cảm biến đo cùng một nhiệt độ. Nếu chỉ được báo một số, chọn số nào để tổng bình phương sai số nhỏ nhất?

### 3. Nâng cao · Đo biến thiên và tìm cực trị

Đọc độ dốc, chọn bước cập nhật và đo sai số xấp xỉ.

#### Từ giới hạn đến gradient

- [Bài 685 · Giới hạn tại một điểm khuyết](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-601) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-601 "Lấp lỗ bằng một giá trị khác") — Biểu thức (x² − 1)/(x − 1) không tính được ở 1. Khi x tiến gần 1 từ hai phía, giá trị tiến về đâu?
- [Bài 686 · Từ cát tuyến tới đạo hàm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-602) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-602 "Đạo hàm tại điểm âm") — Thu nhỏ khoảng đo trên đường y = x². Độ dốc nào mô tả biến thiên ngay tại điểm đang xét?
- [Bài 687 · Đạo hàm riêng theo từng trục](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-603) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-603 "Đổi lát cắt") — Độ nóng của một tấm kim loại được mô hình hóa bởi x² + 2y². Nếu chỉ đi theo một trục, số đo thay đổi với tốc độ nào?
- [Bài 688 · Quy tắc dây chuyền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-604) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-604 "Hai khâu nối tiếp") — Một tín hiệu đi qua hai khâu u = 3x + 1 và z = u². Đầu ra nhạy với x đến mức nào?
- [Bài 689 · Gradient và đạo hàm theo hướng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-605) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-605 "Đo độ dốc về tây") — Bạn đứng trên bản đồ f = x² + y². Đi một bước rất nhỏ theo hướng đã chọn sẽ lên hay xuống?

#### Độ cong, tối ưu và xấp xỉ

- [Bài 690 · Hessian và điểm dừng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-606) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-606 "Phân loại điểm dừng") — Gradient bằng 0 ở gốc. Hai lát cắt của f = ax² + by² có cho biết đó là cực tiểu hay điểm yên ngựa?
- [Bài 691 · Đi xuống mặt mất mát](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-607) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-607 "Hai bước trên mặt bát") — Đi ngược gradient của L = x² + 2y². Vì sao một tọa độ tiến về đáy nhanh hơn tọa độ kia?
- [Bài 692 · Tối ưu có ràng buộc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-608) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-608 "Cùng chia tám đơn vị") — Chia ngân sách s cho hai công việc không âm sao cho x² + y² nhỏ nhất. Phải chia đều hay dồn về một phía?
- [Bài 693 · Diện tích và tổng Riemann](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-609) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-609 "Tám hình chữ nhật") — Vận tốc tăng theo v(t) = 2t trong một giây. Dùng tốc độ ở đầu mỗi khoảng để ước lượng quãng đường có bị thiếu không?
- [Bài 694 · Xấp xỉ Taylor quanh một điểm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-610) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-610 "Dự báo bằng độ cong") — Muốn ước lượng e mũ h khi h nhỏ, giữ thêm hạng bậc hai có giúp giảm sai số không?

### 4. Ứng dụng · Định lượng bất định

Phân biệt mật độ và xác suất, so sánh ước lượng và lý giải lượng thông tin.

#### Biến ngẫu nhiên và phân phối

- [Bài 695 · Xác suất có điều kiện](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-611) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-611 "Đếm trong một phòng") — Trong 20 lượt ghé thư viện, 8 lượt có mượn sách. Biết người ghé ngồi ở phòng A, ta phải tính trên bao nhiêu lượt?
- [Bài 696 · Kỳ vọng của biến ngẫu nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-612) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-612 "Độ trễ trung bình") — Một công việc tốn 2 ms nếu đã có bộ đệm, 12 ms nếu phải đọc đĩa. Thời gian trung bình dài hạn là bao nhiêu?
- [Bài 697 · Phương sai và độ lệch chuẩn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-613) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-613 "Mẫu ba số") — Ba phép đo cùng tâm 5, hai phép đo ngoài cách tâm một đoạn d. Mức phân tán thay đổi ra sao khi d tăng?
- [Bài 698 · Phân phối nhị thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-614) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-614 "Đúng một lần thành công") — Bốn gói được gửi độc lập. Nếu mỗi gói đến với xác suất p, xác suất đúng hai gói đến bằng bao nhiêu?
- [Bài 699 · Mật độ khác xác suất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-615) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-615 "Hình chữ nhật cao hơn một") — Thời gian chờ phân bố đều từ 0 tới b giây. Mật độ có thể lớn hơn 1 mà xác suất vẫn hợp lệ không?
- [Bài 700 · Diện tích dưới đường chuẩn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-616) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-616 "Một độ lệch quanh tâm") — Số đo có phân phối chuẩn. Bao nhiêu phần trăm rơi trong vòng một độ lệch chuẩn quanh trung bình?

#### Lấy mẫu và suy luận thống kê

- [Bài 701 · Luật số lớn qua tung đồng xu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-617) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-617 "Một tiền tố dài hai mươi") — Tăng số lần tung từ 20 tới 400. Tỉ lệ ngửa tiến gần một nửa có nghĩa là sai số luôn giảm không?
- [Bài 702 · Định lý giới hạn trung tâm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-618) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-618 "Mười sáu phép thử") — Mỗi lần lấy trung bình n lần tung xu. Nếu lặp lại thí nghiệm nhiều lần, độ phân tán của các trung bình sẽ thay đổi thế nào?
- [Bài 703 · Khoảng tin cậy cho trung bình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-619) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-619 "Hai đầu khoảng ước lượng") — Biết độ lệch chuẩn tổng thể là 10. Nếu tăng số quan sát, khoảng tin cậy 95% cho trung bình hẹp đi bao nhiêu?
- [Bài 704 · Kiểm định và giá trị p](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-620) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-620 "Đuôi phải của mười lần tung") — Tung xu 10 lần để kiểm tra giả thuyết xu cân đối. Nếu chỉ nghiêng về phía nhiều mặt ngửa, tính xác suất đuôi nào?
- [Bài 705 · Sai lầm loại I và loại II](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-621) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-621 "Chỉ báo khi cả mười đều ngửa") — Một quy tắc báo động khi có ít nhất k mặt ngửa trong 10 lần tung. Đổi k tác động ra sao tới báo nhầm và bỏ sót?

#### Lượng tin và bất định

- [Bài 706 · Entropy của một nguồn tin](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-622) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-622 "Hai ký hiệu đồng khả năng") — Một cảm biến gửi 0 hoặc 1. Tỉ lệ hai ký hiệu nào làm thông điệp khó đoán nhất trước khi đọc?
- [Bài 707 · Độ phân kỳ KL](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-623) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-623 "Trả giá cho dự đoán lệch") — Nguồn thật phát 1 với xác suất p nhưng mô hình dự đoán q. Dùng mô hình này tốn thêm trung bình bao nhiêu bit?
- [Bài 708 · Thông tin tương hỗ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-624) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-624 "Đo thông tin ở đầu ra") — Một bit cân đối đi qua kênh đảo bit với xác suất e. Biết đầu ra giúp giảm bao nhiêu bất định về đầu vào?

## 9. Cơ sở dữ liệu · 36 bài

[Lộ trình đầy đủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh-co-so-du-lieu) · [7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#co-so-du-lieu-nhap-mon)

### 1. Nền tảng · Biểu diễn và biến đổi bảng

Xác định khóa, lọc, chiếu và ghép các quan hệ.

#### Quan hệ và ràng buộc

- [Bài 709 · Quan hệ, bộ và khóa chính ghép](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-709) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-709 "Trùng mã dù điểm thay đổi") — Một sinh viên có thể học nhiều môn. Nếu mỗi môn chỉ đăng ký một lần, làm sao nhận ra một đăng ký bị lặp?
- [Bài 710 · Khóa ngoại khi xóa hàng cha](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-710) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-710 "Xóa hồ sơ có hai đăng ký") — Nếu bỏ hồ sơ một sinh viên, điều gì xảy ra với các đăng ký đang tham chiếu tới người đó?

#### Đại số quan hệ

- [Bài 711 · Phép chọn trong đại số quan hệ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-711) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-711 "Kể cả điểm bằng ngưỡng") — Lọc các đăng ký có điểm đạt một ngưỡng và thuộc một môn. Điều kiện nào quyết định một hàng được giữ lại?
- [Bài 712 · Phép chiếu và dòng trùng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-712) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-712 "Mỗi môn một dòng") — Chỉ lấy một cột từ bảng đăng ký có bốn hàng. Khi nào phép chiếu cho ít hơn bốn giá trị?
- [Bài 713 · Hợp, giao và hiệu của kết quả](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-713) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-713 "Có B nhưng thiếu A") — Hai môn có danh sách sinh viên riêng. Làm sao tìm người học cả hai, ít nhất một hoặc chỉ một môn chỉ định?
- [Bài 714 · Từ tích Descartes đến phép nối](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-714) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-714 "Một người có hai kết quả") — Có bốn sinh viên và bốn đăng ký. Khi ghép từng cặp rồi chỉ giữ mã phù hợp, số hàng thay đổi thế nào?
- [Bài 715 · Giữ hàng không khớp với LEFT JOIN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-715) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-715 "Đặt điều kiện sau nối trái") — Cần danh sách sinh viên kể cả người chưa học môn A. Đặt điều kiện lọc bên phải trong ON hay trong WHERE tạo khác biệt gì?
- [Bài 716 · Tìm người đã học đủ mọi môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-716) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-716 "Chương trình chưa có môn bắt buộc") — Làm thế nào diễn đạt “đã học tất cả các môn bắt buộc” bằng một phép kiểm tra có thể tính cho từng người?

### 2. Cốt lõi · Truy vấn và tổ chức dữ liệu

Xử lý NULL, nhóm, phân tích phụ thuộc hàm và tách bảng.

#### Truy vấn và tổng hợp SQL

- [Bài 717 · NULL và logic ba giá trị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-717) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-717 "Giữ cả sinh viên chưa chấm") — Khi cột điểm còn trống, điều kiện “không dưới 5” có tự động giữ dòng đó không?
- [Bài 718 · Lọc hàng rồi lọc nhóm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-718) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-718 "Điểm sàn tách hai nhóm") — Một môn chỉ xuất hiện trong báo cáo nếu đủ người đạt điểm sàn. WHERE và HAVING tác động vào hai thời điểm nào?
- [Bài 719 · Đếm hàng và đếm giá trị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-719) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-719 "Đếm các mức điểm có thật") — Một lớp có năm lượt nộp điểm, có điểm trùng và một ô chưa chấm. Ba cách dùng COUNT khác nhau ở đâu?
- [Bài 720 · Cửa sổ SQL và xếp hạng đồng điểm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-720) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-720 "Xếp hạng điểm thi") — Bốn sinh viên có thể cùng điểm cao nhất. Tại sao ROW_NUMBER, RANK và DENSE_RANK gán số khác nhau cho cùng một hàng?
- [Bài 721 · Lần theo môn tiên quyết bằng CTE đệ quy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-721) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-721 "Chuỗi môn tiên quyết") — C cần học B, B lại cần A. Nếu chỉ đọc hàng của C, ta sẽ bỏ sót môn nào?

#### Phụ thuộc hàm và chuẩn hóa

- [Bài 722 · Kiểm tra phụ thuộc hàm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-722) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-722 "Một mã hai số tín chỉ") — Trong bảng môn học, cùng một mã môn có luôn cho cùng một số tín chỉ không? Dùng hai hàng để tìm phản ví dụ.
- [Bài 723 · Bao đóng thuộc tính và khóa ứng viên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-723) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-723 "Xét bao đóng của AD") — Biết A suy ra B, B suy ra C và CD suy ra E. Bắt đầu từ tập nào thì có thể xác định toàn bộ năm thuộc tính?
- [Bài 724 · Tách nhóm lặp về dạng chuẩn một](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-724) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-724 "Một người chưa học môn nào") — Mỗi hàng sinh viên có một ô liệt kê nhiều mã môn. Cần bao nhiêu hàng đăng ký khi chuyển sang mỗi hàng một môn?
- [Bài 725 · Phụ thuộc bộ phận và dạng chuẩn hai](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-725) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-725 "Đổi tên môn sau khi tách bảng") — Khóa đăng ký gồm sinh viên và môn, nhưng tên môn chỉ phụ thuộc vào mã môn. Nếu đổi tên một môn, cần sửa bao nhiêu bản sao?
- [Bài 726 · Phụ thuộc bắc cầu và dạng chuẩn ba](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-726) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-726 "Xóa sinh viên cuối cùng") — Mỗi sinh viên thuộc một khoa. Khi xóa sinh viên cuối cùng trong khoa, thông tin tên khoa còn nằm ở đâu?
- [Bài 727 · BCNF và phép tách không mất mát](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-727) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-727 "Khôi phục quan hệ bằng phép nối") — Với R(A,B,C), biết AB → C và C → B. Vì sao đưa cặp (C,B) sang bảng riêng vẫn nối lại đúng R?

### 3. Nâng cao · Tìm kiếm và đọc kế hoạch

Lần theo đường xuống lá, quét khoảng và so chi phí nối bảng.

#### Chỉ mục và cây B+

- [Bài 728 · Quét bảng hay tra chỉ mục?](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-728) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-728 "Đọc gần hết bảng") — Một bảng có 100 trang dữ liệu. Nếu nhiều hàng khớp nằm rải rác, khi nào tra chỉ mục mất nhiều lần đọc trang hơn quét bảng?
- [Bài 729 · Quét khoảng trên cây B+](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-729) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-729 "Đi ngang qua ranh giới nhánh") — Tìm khóa trong một khoảng đóng. Sau khi xuống đúng lá đầu, vì sao không phải quay lên gốc cho mỗi khóa tiếp theo?
- [Bài 730 · Tách lá đầy khi chèn khóa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-730) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-730 "Chèn vào nửa phải") — Một lá B+ chỉ chứa tối đa ba khóa. Sau khi chèn khóa thứ tư vào giữa dãy, khóa nào được sao lên cha?
- [Bài 731 · Thứ tự cột trong chỉ mục ghép](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-731) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-731 "Bỏ cột dẫn đầu") — Chỉ mục (môn, điểm) được sắp theo thứ tự từ điển. Nếu chỉ lọc điểm, các bản ghi cần tìm còn nằm trong một đoạn liền không?

#### Kế hoạch nối bảng

- [Bài 732 · Đọc kế hoạch nối hai bảng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-732) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-732 "Số lượt dựng và dò") — Một kế hoạch lặp qua từng cặp, kế hoạch khác dựng bảng băm rồi dò. Cắt giảm bảng ngoài ảnh hưởng thế nào tới công việc?

### 4. Ứng dụng · Giữ dữ liệu nhất quán

Phân tích sự cố, phiên bản nhìn thấy, lịch đợi khóa và cập nhật đồng thời.

#### Giao dịch và phục hồi

- [Bài 733 · Giao dịch và bốn tính chất ACID](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-733) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-733 "Hoàn tác lần trừ dang dở") — Chuyển điểm thưởng từ quỹ A sang B gồm hai lần ghi. Nếu lỗi xuất hiện giữa chừng, làm sao bảo toàn tổng?
- [Bài 734 · Ghi nhật ký trước khi ghi trang](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-734) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-734 "Khoảng thiếu trong nhật ký") — Trang dữ liệu vừa sửa đang trong RAM. Cần đẩy nhật ký đến số thứ tự nào trước khi ghi trang xuống đĩa?
- [Bài 735 · Phục hồi bằng REDO và UNDO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-735) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-735 "Cam kết trước khi đẩy trang") — Sau mất điện, trang có thể đã được ghi trước hoặc sau cam kết. Từ nhật ký đủ ảnh trước và sau, chọn giá trị nào để phục hồi?

#### Cô lập và phiên bản

- [Bài 736 · Đọc bẩn và thay đổi bị hủy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-736) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-736 "Đọc trước khi bên ghi hủy") — T1 ghi 90 rồi hủy. Giữa hai mốc ấy, T2 đọc được 90 hay vẫn thấy giá trị 60 đã cam kết?
- [Bài 737 · Đọc lại cùng một hàng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-737) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-737 "Giữ nguyên ảnh chụp") — T1 đọc điểm 7 hai lần. Nếu T2 cam kết điểm mới giữa hai câu lệnh, lần thứ hai có thấy sự thay đổi không?
- [Bài 738 · MVCC và ranh giới nhìn thấy phiên bản](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-738) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-738 "Ngay lúc phiên bản hai kết thúc") — Cùng một hàng có nhiều phiên bản. Khi ảnh chụp ở đúng mốc thay thế một bản, bản cũ hay bản mới được nhìn thấy?
- [Bài 739 · Hàng ảo trong truy vấn khoảng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-739) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-739 "Đếm lại sau một lần chèn") — T1 đếm điểm từ 8 trở lên. T2 không sửa các hàng cũ mà thêm một hàng. Vì sao lần đếm tiếp có thể thay đổi?
- [Bài 740 · Lệch ghi trên hai hàng khác nhau](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-740) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-740 "Kiểm tra sau khi người trước đã nghỉ") — Hai người cùng trực, phải luôn còn ít nhất một người. Nếu cả hai cùng xin nghỉ sau khi thấy người kia đang trực, điều gì xảy ra?

#### Đồng thời và xung đột

- [Bài 741 · Đồ thị xung đột của lịch giao dịch](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-741) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-741 "Cùng thứ tự ở hai hàng") — Một lịch đan xen có thể tương đương lịch tuần tự theo các xung đột không? Dùng hai hàng X, Y để tìm thứ tự bắt buộc.
- [Bài 742 · Khóa chia sẻ, độc quyền và hai pha](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-742) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-742 "Hai bên cùng muốn đọc") — T1 đang giữ khóa trên hàng X. T2 muốn đọc hoặc ghi hàng đó. Kiểu yêu cầu nào phải đợi?
- [Bài 743 · Bế tắc khi cập nhật hai hàng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-743) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-743 "Cùng khóa A trước") — Hai giao dịch phải sửa cùng hai hàng theo những thứ tự có thể khác nhau. Khi nào cả hai cùng phải chờ nhau?
- [Bài 744 · Ngăn mất cập nhật bằng cột phiên bản](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-744) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-744 "Đọc lại sau xung đột") — Hai lần chỉnh tồn kho cùng đọc giá trị 10. Nếu T1 cộng trước 3 và T2 vẫn ghi từ bản cũ, liệu phần cộng của T1 còn không?

## 10. An toàn thông tin · 24 bài

[Lộ trình đầy đủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#lo-trinh-an-toan-thong-tin) · [7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#an-toan-thong-tin-nhap-mon)

### 1. Nền tảng · Xác định phạm vi

Đặt mục tiêu bảo vệ, đánh giá rủi ro và giảm dữ liệu cần dùng.

#### Mục tiêu bảo vệ và rủi ro

- [Bài 745 · Bí mật, toàn vẹn và sẵn sàng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-745) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-745 "Bảng điểm trước hạn nộp") — Một trường lưu hồ sơ và lịch học. Trong từng sự cố giả định, thuộc tính nào của thông tin cần được khôi phục trước?
- [Bài 746 · Ước lượng tổn thất và chi phí phòng ngừa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-746) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-746 "Mức tiết kiệm trong một năm") — Có nên thêm quy trình kiểm tra bản sao lưu? So chi phí mỗi năm với mức tổn thất kỳ vọng có thể tránh.

#### Phạm vi và thời hạn dữ liệu

- [Bài 747 · Giảm dữ liệu theo mục đích](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-747) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-747 "Trích dữ liệu đăng ký") — Một báo cáo thống kê lượt đăng ký theo môn cần những cột nào? Tách dữ liệu dùng để tính khỏi dữ liệu được công bố.
- [Bài 748 · Thời hạn lưu trữ dữ liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-748) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-748 "Có một ngoại lệ được phê duyệt") — Bản ghi đến đúng ngày hết hạn phải được xử lý ra sao nếu có một yêu cầu lưu giữ hợp lệ?

### 2. Cốt lõi · Kiểm chứng nguồn và nội dung

Phân biệt mã hóa, kiểm tra toàn vẹn, xác minh chữ ký và danh tính.

#### Toàn vẹn, mã hóa và quản lý khóa

- [Bài 749 · Đối chiếu dấu băm của tệp phát hành](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-749) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-749 "Một bản kê chưa rõ nguồn") — Trước khi dùng một tệp tải về, ta có kết quả SHA-256 và một bản kê. Phải kiểm tra gì ngoài phép so hai chuỗi?
- [Bài 750 · Bố cục một gói mã hóa có xác thực](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-750) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-750 "Hai thông điệp ngắn") — Khi lưu bản mã AES-GCM, tại sao gói lưu dài hơn thông điệp? Tách phần dữ liệu, IV và thẻ xác thực.
- [Bài 751 · Vòng đời và phiên bản khóa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-751) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-751 "Kiểm kê sau một lượt chuyển") — Bắt đầu dùng phiên bản khóa mới cho tài liệu mới. Những tài liệu đã mã hóa trước đó có tự chuyển sang phiên bản mới không?
- [Bài 752 · Khóa dữ liệu và phong bì số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-752) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-752 "Một bản mã nhiều người nhận") — Một báo cáo cần gửi cho nhiều người được phép đọc. Có nhất thiết lưu lại toàn bộ bản mã cho từng người không?

#### Chữ ký, chứng thư và TLS

- [Bài 753 · Chữ ký số và danh tính người ký](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-753) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-753 "Chữ ký đúng dưới khóa chưa rõ nguồn") — Thư viện báo chữ ký hợp lệ với một khóa công khai. Còn cần bằng chứng nào trước khi gắn tài liệu với đơn vị phát hành?
- [Bài 754 · Chuỗi chứng thư và mốc hiệu lực](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-754) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-754 "Đúng hạn nhưng thiếu liên kết") — Chứng thư của một dịch vụ có thể đang đúng hạn nhưng vẫn chưa đủ tin cậy. Những điều kiện nào còn cần kiểm tra?
- [Bài 755 · TLS và tên dịch vụ HTTPS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-755) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-755 "Kiểm tra tên dịch vụ") — Khi mở trang học tập, có đường chứng thư hợp lệ đã đủ để khẳng định đang nối tới đúng tên dịch vụ chưa?
- [Bài 756 · Chữ ký gắn với dãy byte nào?](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-756) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-756 "Một chữ, hai cách ghi") — Hai chuỗi tiếng Việt nhìn giống nhau nhưng một chuỗi dùng dấu rời. Phải thống nhất cách biểu diễn trước khi ký như thế nào?

### 3. Nâng cao · Kiểm soát truy cập

Xác thực danh tính, kiểm tra quyền và phân tách công việc.

#### Danh tính và yếu tố xác thực

- [Bài 757 · Xác thực danh tính và phân quyền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-757) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-757 "Quyết định của dịch vụ điểm") — Một người đã đăng nhập vào hệ thống học tập. Máy chủ có thể cho phép sửa điểm chỉ dựa trên kết quả đăng nhập không?
- [Bài 758 · Xác thực nhiều yếu tố](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-758) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-758 "Hai bước xác thực") — Hai cách xác thực có nhất thiết thuộc hai yếu tố độc lập? Phân loại theo điều biết, vật sở hữu và đặc điểm vốn có.

#### Cấp quyền và tách nhiệm vụ

- [Bài 759 · Vai trò và tập quyền RBAC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-759) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-759 "Kiêm nhiệm biên tập") — Một người kiêm hai vai trò cùng có quyền xem. Tổng số quyền có bằng tổng số ô đã đánh dấu trong hai hàng không?
- [Bài 760 · Chính sách theo thuộc tính ABAC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-760) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-760 "Một phút sau 16 giờ 59") — Một bản thảo chỉ được đọc bởi người cùng nhóm trong thời gian mở. Điều gì xảy ra ở đúng thời điểm đóng?
- [Bài 761 · Rà soát đặc quyền tối thiểu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-761) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-761 "Đối chiếu quyền đã cấp") — Một tài khoản lập báo cáo chỉ cần đọc dữ liệu tổng hợp và xuất báo cáo. Có bao nhiêu quyền đang cấp vượt nhu cầu?
- [Bài 762 · Tách người lập và người duyệt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-762) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-762 "Hai vai trò cùng một chủ thể") — Một đề nghị chuyển điểm cần người duyệt khác người lập. Có quyền duyệt chung đã đủ để tự phê duyệt chưa?

### 4. Ứng dụng · Bảo vệ và phục hồi ứng dụng

Kiểm tra đầu vào và nhật ký, thực hành chọn bản phục hồi có bằng chứng.

#### Bảo vệ dữ liệu trong ứng dụng

- [Bài 763 · Kiểm tra dữ liệu ở biên ứng dụng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-763) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-763 "Nhận đăng ký theo nhóm") — Dịch vụ đăng ký chỗ nhận một chuỗi số. Nếu chỗ trống thay đổi, một số đúng định dạng còn chắc đặt được không?
- [Bài 764 · Hiển thị văn bản đúng ngữ cảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-764) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-764 "Độ dài chuỗi người dùng đọc") — Tên một môn trên trang chứa ký hiệu & hoặc dấu nhỏ hơn. Khi muốn hiển thị nguyên văn, nên đặt dữ liệu vào đâu?
- [Bài 765 · Tách tham số khỏi câu lệnh SQL](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-765) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-765 "Cùng tên khác kỳ") — Một biểu mẫu lọc môn theo tên và học kỳ. Làm sao thay giá trị mà giữ nguyên cấu trúc câu lệnh?
- [Bài 766 · Nhật ký kiểm toán đủ dùng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-766) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-766 "Thống kê không lưu hồ sơ") — Cần biết một lần duyệt có thành công mà không giữ nội dung hồ sơ trong log. Phải ghi những trường nào?

#### Duy trì và khôi phục dịch vụ

- [Bài 767 · Mục tiêu khôi phục dữ liệu và dịch vụ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-767) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-767 "Đánh giá lần khôi phục") — Bản sao gần nhất cách lúc xảy ra sự cố 12 phút, hệ thống chạy lại sau 40 phút. Đây là một hay hai chỉ tiêu khác nhau?
- [Bài 768 · Diễn tập khôi phục bản sao](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-768) · [Thử sức](https://khainguyen54.github.io/tin-hoc-truc-quan/#thu-suc-768 "Chọn bản có bằng chứng đầy đủ") — Đã có ba bản lưu nhưng cần chọn mốc gần nhất thực sự khôi phục được. Một tệp kiểm tra đúng dấu băm đã đủ chưa?
