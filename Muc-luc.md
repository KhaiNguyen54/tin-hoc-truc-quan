# Tin học trực quan · 291 bài thực hành 3D

Chọn tên bài để mở mô phỏng trên GitHub Pages. Số bài ghi theo thứ tự trong sách. Địa chỉ dùng mã cố định để giữ liên kết khi chèn bài mới.

## 1. Kiến trúc máy tính và hợp ngữ · 7 bài

- [Bài 01 · Bit và hệ nhị phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-1) — Tám công tắc chỉ có hai trạng thái bật và tắt. Làm sao chúng biểu diễn được 256 giá trị khác nhau?
- [Bài 02 · Chu trình thực thi lệnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-2) — Để cộng hai số, CPU phải tìm đúng lệnh trong bộ nhớ, hiểu lệnh rồi mới thực hiện phép tính.
- [Bài 03 · Thanh ghi và phép cộng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-3) — Thanh ghi là chỗ giữ dữ liệu ngay trong CPU. Chỉ một lệnh ADD có thể đọc hai thanh ghi rồi ghi kết quả vào một thanh ghi khác.
- [Bài 04 · Đọc và ghi bộ nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-4) — Lệnh SW chép một từ 32 bit từ thanh ghi vào RAM. Lệnh LW đọc lại bốn byte liên tiếp thành một từ.
- [Bài 05 · Rẽ nhánh và vòng lặp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-5) — Một vòng lặp có thể được tạo từ hai lệnh ngắn. Một lệnh trừ đi 1, một lệnh kiểm tra có nên quay lại.
- [Bài 06 · Đường ống lệnh và xung đột](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-36) — Năm tầng CPU có thể xử lý nhiều lệnh cùng lúc. Khi lệnh sau cần kết quả chưa sẵn sàng, đường ống phải tạm dừng.
- [Bài 07 · Ánh xạ bộ nhớ đệm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-37) — Một cache nhỏ vẫn có thể giữ các dữ liệu thường dùng. Vì sao hai khối khác nhau lại đẩy nhau ra dù cache còn chỗ?

## 2. Hệ điều hành · 7 bài

- [Bài 08 · Trạng thái tiến trình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-6) — Khi ứng dụng đọc một tệp từ ổ đĩa, CPU có thể xử lý công việc khác trong lúc đợi dữ liệu.
- [Bài 09 · Lập lịch vòng tròn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-7) — Nếu chương trình chạy lâu, tiến trình khác phải đợi bao lâu? Round Robin giới hạn thời gian CPU dành cho mỗi lượt.
- [Bài 10 · Tranh chấp dữ liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-8) — Hai luồng cùng tăng một biến đếm. Nếu cùng đọc giá trị cũ trước khi ghi, một lần tăng có thể bị mất.
- [Bài 11 · Bế tắc khi giữ khóa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-9) — P1 và P2 cùng cần hai khóa. Nếu mỗi tiến trình giữ một khóa và chờ khóa kia, cả hai có thể đứng yên mãi.
- [Bài 12 · Phân trang bộ nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-10) — CPU dùng địa chỉ ảo. Bộ quản lý bộ nhớ tra bảng trang để tìm đúng vị trí dữ liệu trong RAM.
- [Bài 13 · Lập lịch theo thời gian còn lại](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-38) — Một việc ngắn vừa đến khi CPU đang xử lý việc dài. Có nên ngắt việc đang chạy để giảm thời gian chờ trung bình?
- [Bài 14 · Thuật toán thay trang](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-39) — Khi RAM đầy mà trang cần đọc chưa có mặt, hệ điều hành phải chọn một trang để thay. Thêm khung có luôn giảm lỗi trang?

## 3. Mạng máy tính · 7 bài

- [Bài 15 · Đóng gói dữ liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-11) — Khi bạn tải một trang web, ai ghi địa chỉ lên dữ liệu? Mỗi tầng mạng thêm một phần thông tin để giao đúng nơi.
- [Bài 16 · Chuyển mạch Ethernet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-12) — Một bộ chuyển mạch mới bật chưa biết máy nào nối với cổng nào. Nó học sơ đồ mạng bằng cách quan sát các khung đi qua.
- [Bài 17 · Địa chỉ IP và mạng con](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-13) — Hai máy có địa chỉ gần giống nhau có cần qua bộ định tuyến? Độ dài tiền tố cho biết bao nhiêu bit thuộc về phần mạng.
- [Bài 18 · Phân giải tên DNS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-14) — Trình duyệt có tên miền nhưng cần địa chỉ IP để kết nối. Máy phân giải DNS tìm câu trả lời và có thể giữ lại để dùng lần sau.
- [Bài 19 · TCP và truyền lại](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-15) — Nếu một phần dữ liệu bị mất, TCP biết cần gửi lại phần nào nhờ số thứ tự byte và thông báo xác nhận ACK.
- [Bài 20 · Định tuyến với Dijkstra](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-40) — Các bộ định tuyến cùng biết sơ đồ liên kết. Từ A tới D, chặng nào nên đi trước để tổng chi phí tuyến nhỏ nhất?
- [Bài 21 · Cửa sổ tắc nghẽn TCP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-41) — Gửi càng nhiều có luôn nhanh hơn? Cửa sổ tắc nghẽn cwnd giới hạn lượng dữ liệu đang trên đường mà chưa được xác nhận.

## 4. Thiết kế thuật toán · 67 bài


### Đo chi phí và phân tích truy hồi

- [Bài 22 · Đếm phép toán và Big O](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-271) — Một vòng lặp lồng nhau tạo thành tam giác. Đếm chính xác số ô trước khi suy ra tốc độ tăng.
- [Bài 23 · Cây truy hồi và định lý Master](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-272) — Giữ cùng công việc tuyến tính tại mỗi nút, đổi số nhánh để thấy tầng nào quyết định tổng chi phí.

### Tìm kiếm và xử lý dãy

- [Bài 24 · Tìm kiếm tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-16) — Khi chưa biết dãy có thứ tự hay không, ta có thể kiểm tra từng phần tử cho đến khi tìm thấy giá trị cần tìm.
- [Bài 25 · Tìm kiếm nhị phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-18) — Nếu dãy đã được sắp tăng dần, một lần nhìn vào phần tử giữa có thể loại bỏ khoảng một nửa vùng tìm kiếm.
- [Bài 26 · Biên trái và biên phải](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-273) — Tìm cả đoạn chứa một giá trị lặp bằng hai lần tìm kiếm nhị phân trên khoảng nửa mở.
- [Bài 27 · Hai con trỏ tìm tổng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-274) — Tìm hai vị trí khác nhau có tổng bằng x trong một dãy đã sắp.
- [Bài 28 · Cửa sổ trượt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-275) — Tìm tổng lớn nhất của k số liên tiếp. Chỉ cập nhật hai đầu khi cửa sổ dịch chuyển.
- [Bài 29 · Tổng tiền tố](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-276) — Lập bảng tích lũy một lần để trả lời nhanh nhiều câu hỏi về tổng đoạn.

### Sắp xếp cơ bản

- [Bài 30 · Sắp xếp nổi bọt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-17) — Giống như bọt khí nổi lên mặt nước, sau mỗi lượt, số lớn nhất trong phần chưa sắp xếp sẽ “nổi” về cuối dãy.
- [Bài 31 · Nổi bọt dừng sớm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-289) — Gắn cờ cho mỗi lượt. Khi không đổi chỗ lần nào, dãy đã có thứ tự và có thể kết thúc.
- [Bài 32 · Sắp xếp chọn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-232) — Mỗi lượt chỉ đổi chỗ tối đa một lần. Đổi lại, ta phải đọc hết phần chưa xếp để xác nhận khóa nhỏ nhất.
- [Bài 33 · Đổi chỗ trực tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-234) — Mỗi lần tìm thấy khóa nhỏ hơn, đưa ngay nó về ô đầu của đoạn đang xét. So số lần ghi với sắp xếp chọn.
- [Bài 34 · Sắp xếp chèn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-233) — Một tiền tố đã có thứ tự đóng vai trò bộ bài trên tay. Nhấc khóa kế tiếp, dịch các khóa lớn hơn rồi đặt nó vào chỗ trống.
- [Bài 35 · Chèn nhị phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-243) — Tìm vị trí chèn bằng cách chia đôi đoạn đã sắp. Phép tìm nhanh hơn, nhưng một khóa nhỏ vẫn khiến nhiều bản ghi phải dịch.
- [Bài 36 · Nổi bọt hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-240) — Lượt xuôi đẩy phần tử lớn nhất về phải. Lượt ngược kéo phần tử nhỏ nhất về trái để thu hẹp đoạn chưa xếp từ cả hai phía.
- [Bài 37 · Sắp xếp Gnome](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-242) — Người làm vườn chỉ nhìn hai chậu kề nhau. Cặp đúng thì bước tới, cặp sai thì đổi chỗ rồi bước lùi để kiểm tra lại.

### Sắp xếp so sánh nâng cao

- [Bài 38 · Sắp xếp Shell](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-235) — Dùng bước nhảy lớn để đưa các khóa ở xa về gần vị trí đúng. Giảm dần bước nhảy đến 1 để hoàn tất bằng chèn thông thường.
- [Bài 39 · Sắp xếp lược](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-241) — Hai răng lược so các khóa cách xa nhau rồi thu hẹp dần khoảng cách. Ở bước 1, phải quét đến khi không còn đổi chỗ.
- [Bài 40 · Sắp xếp vun đống](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-236) — Biểu diễn mảng bằng cây nhị phân gần đầy. Đưa phần tử lớn nhất lên gốc rồi lần lượt chuyển nó sang đuôi đã xếp.
- [Bài 41 · Sắp xếp trộn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-49) — Merge sort chia đôi dãy rồi ghép hai dãy con đã sắp bằng cách lần lượt lấy phần tử nhỏ hơn ở đầu mỗi dãy.
- [Bài 42 · Trộn các đoạn tăng tự nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-290) — Tìm các đoạn không giảm sẵn có rồi trộn từng cặp. Càng ít đoạn càng cần ít lượt.
- [Bài 43 · Sắp xếp nhanh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-50) — Quicksort đặt phần tử chốt vào đúng vị trí rồi xử lý hai phần độc lập ở hai bên.
- [Bài 44 · Sắp xếp nhanh ba miền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-244) — Tách một đoạn thành ba miền nhỏ hơn, bằng và lớn hơn chốt. Mọi khóa bằng chốt sẽ hoàn tất trong một lần phân hoạch.
- [Bài 45 · Sắp xếp bằng cây tìm kiếm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-291) — Chèn từng khóa vào cây tìm kiếm nhị phân. Duyệt trái, gốc, phải để lấy dãy tăng.

### Sắp xếp theo phân phối

- [Bài 46 · Sắp xếp đếm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-237) — Biết trước miền khóa nhỏ cho phép xác định vị trí mà không so từng cặp. Tần số tích lũy cho ta biên phải của mỗi nhóm.
- [Bài 47 · Sắp xếp cơ số LSD](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-238) — Sắp theo hàng đơn vị trước, hàng chục sau. Tính ổn định ở mỗi lượt bảo toàn kết quả đã có từ các chữ số ít quan trọng hơn.
- [Bài 48 · Sắp xếp theo thùng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-239) — Chia miền khóa thành các khoảng rời nhau. Sắp xếp từng thùng nhỏ rồi nối theo thứ tự khoảng, không cần trộn giữa các thùng.

### Chia để trị và chọn phần tử

- [Bài 49 · Chọn phần tử thứ k](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-277) — Tìm khóa nhỏ thứ k mà chỉ xử lý phía chứa thứ hạng cần tìm sau mỗi phân hoạch.
- [Bài 50 · Đếm nghịch thế khi trộn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-279) — Đếm các cặp lệch thứ tự bằng cách cộng gộp nhiều cặp mỗi khi chọn một phần tử ở nửa phải.
- [Bài 51 · Đệ quy Tháp Hà Nội](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-280) — Chuyển một chồng đĩa từ A sang C qua B, không đặt đĩa lớn lên đĩa nhỏ.

### Tham lam và lập lịch

- [Bài 52 · Chọn hoạt động tham lam](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-19) — Một phòng học có nhiều yêu cầu đặt chỗ. Làm sao chọn được nhiều buổi nhất mà thời gian không chồng nhau?
- [Bài 53 · Ba lô chia được](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-268) — Có thể mua một phần lô hàng và trả theo khối lượng. Sắp theo giá trị mỗi kilôgam rồi lấy đến khi hết chỗ.
- [Bài 54 · Mã tiền tố Huffman](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-269) — Ký hiệu xuất hiện nhiều nên có mã ngắn. Ghép hai cây nhẹ nhất mỗi lần và đọc chuỗi bit từ gốc đến từng lá.
- [Bài 55 · Số phòng họp tối thiểu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-270) — Mọi cuộc họp đều phải có phòng. Xử lý lần lượt theo giờ bắt đầu và thử dùng lại phòng sắp trống sớm nhất.

### Quy hoạch động trên dãy và bảng

- [Bài 56 · Fibonacci và ghi nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-258) — F(6) gọi F(4) qua hai nhánh. Đếm số lần gọi hàm nếu tính lại từ đầu và nếu tra một bảng kết quả đã lưu.
- [Bài 57 · Quy hoạch động đổi tiền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-20) — Để đổi một số tiền bằng ít đồng nhất, ta lưu lời giải của từng số tiền nhỏ hơn rồi dùng lại chúng.
- [Bài 58 · Ba lô 0/1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-259) — Mỗi vật chỉ có một chiếc. Thử chọn đồ để tổng giá trị lớn nhất mà khối lượng không vượt sức chứa của ba lô.
- [Bài 59 · Ba lô không giới hạn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-260) — Mỗi loại hàng có thể lấy nhiều chiếc. Quan sát cách thay đổi một chỉ số trong công thức khiến một vật có thể xuất hiện lặp lại.
- [Bài 60 · Đoạn con lớn nhất Kadane](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-278) — Chọn một đoạn liên tiếp không rỗng có tổng lớn nhất, kể cả khi dãy toàn số âm.
- [Bài 61 · Dãy con tăng dài nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-261) — Có thể bỏ qua phần tử nhưng phải giữ nguyên thứ tự. Tìm một dãy con tăng nghiêm ngặt có nhiều phần tử nhất.
- [Bài 62 · Dãy con chung dài nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-262) — Tìm những chữ giữ cùng thứ tự trong hai chuỗi, dù giữa chúng có thể có ký tự khác. Bảng lưu độ dài trên từng cặp tiền tố.
- [Bài 63 · Khoảng cách Levenshtein](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-263) — Đổi chuỗi X thành Y với số lần chèn, xóa và thay ký tự ít nhất. Chạm từng ô để so sánh ba cách kết thúc.

### Quy hoạch động trên khoảng, lưới và tập

- [Bài 64 · Đặt ngoặc chuỗi ma trận](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-264) — Tích các ma trận giữ nguyên thứ tự nhưng có nhiều cách đặt ngoặc. Thay kích thước chung để xem cách nhân nào cần ít phép nhân vô hướng nhất.
- [Bài 65 · Lập lịch có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-265) — Một phòng chỉ phục vụ một nhóm mỗi lúc. Khi tiền thuê khác nhau, lịch có nhiều nhóm nhất có thể thu ít tiền hơn.
- [Bài 66 · Đếm đường đi trên lưới](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-266) — Robot chỉ đi sang phải hoặc xuống dưới. Di chuyển vật cản để xem số đường đến từng ô và tới đích thay đổi ra sao.
- [Bài 67 · Người du lịch Held–Karp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-267) — Xuất phát từ A, đi qua mỗi thành phố còn lại đúng một lần và trở về A với tổng chi phí nhỏ nhất. Đổi giá đường để chọn lại tuyến.

### Quay lui và nhánh cận

- [Bài 68 · Sinh hoán vị bằng quay lui](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-283) — Sắp thẻ vào các vị trí. Bật điều kiện cấm đứng đúng chỗ để sinh các hoán vị không điểm cố định.
- [Bài 69 · Quay lui tìm tổng tập con](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-281) — Chọn một số phần tử của [2,3,4,6] để đạt tổng S. Dừng sớm khi tổng còn lại không đủ.
- [Bài 70 · Nhánh cận cho ba lô](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-282) — Lấy nghiệm ba lô phân số làm cận trên cho bài 0/1. Đo số nút được bỏ qua khi đã có phương án tốt.

### Duyệt và cấu trúc đồ thị

- [Bài 71 · BFS theo lớp và đường ngắn nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-245) — Đi từ A tới F có mấy lộ trình ít cạnh nhất? Ta đếm mọi đường tối ưu nhưng chỉ lưu một cha để dựng lại một đường.
- [Bài 72 · DFS và thời điểm vào, ra](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-246) — Chỉ với hai mốc thời gian trên mỗi đỉnh, ta biết đỉnh nào thuộc cây con nào và phát hiện được cung quay về tổ tiên.
- [Bài 73 · Sắp xếp tô pô bằng Kahn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-247) — Mỗi cung là một điều kiện tiên quyết. Tác vụ nào có thể làm ngay và làm sao nhận biết lịch không thể hoàn thành?
- [Bài 74 · Thành phần mạnh Kosaraju](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-248) — Có đường từ tam giác trái sang phải. Khi nào hai cụm tạo thành một vùng mà mọi cặp đỉnh đều đi lại được hai chiều?
- [Bài 75 · Tarjan tìm cầu và đỉnh khớp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-249) — Xóa một cạnh hoặc một đỉnh có thể làm mạng bị chia cắt. Hai phép so sánh low khác nhau ở dấu bằng, vì sao?

### Đường đi ngắn nhất

- [Bài 76 · Dijkstra và nhãn cố định](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-250) — Nhãn nào có thể chốt và nhãn nào chỉ là dự đoán tạm? Dựng cây đường ngắn nhất có hướng tới tất cả đỉnh.
- [Bài 77 · Bellman–Ford và chu trình âm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-251) — Đi nhiều vòng có thể khiến tổng giá giảm mãi. Hãy xác định những đỉnh thật sự bị ảnh hưởng từ nguồn đã chọn.
- [Bài 78 · Floyd–Warshall cho mọi cặp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-252) — Một đỉnh trung gian mới có thể cải thiện bao nhiêu cặp nguồn và đích? Theo dõi từng ô trong ma trận khoảng cách.

### Tập rời và cây khung

- [Bài 79 · DSU và nén đường đi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-253) — Hai phần tử có thuộc cùng nhóm? Hãy theo các liên kết cha và xem việc sửa đường đi giúp lần truy vấn sau ngắn hơn.
- [Bài 80 · Cây khung Kruskal](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-254) — Có thể nối tất cả trạm với tổng dây ít nhất bằng cách chọn từ danh sách cạnh đã sắp xếp. Làm sao tránh tạo vòng?
- [Bài 81 · Cây khung Prim](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-255) — Từ một trạm khởi đầu, ta nối từng đỉnh mới vào cùng một cây. Khóa của đỉnh khác khoảng cách từ nguồn thế nào?

### Luồng và ghép cặp

- [Bài 82 · Luồng cực đại Edmonds–Karp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-256) — Một đường đã dùng hết dung lượng lại cần nhường chỗ cho đường khác. Cung ngược trong mạng dư cho phép sửa quyết định cũ.
- [Bài 83 · Ghép cặp lớn nhất hai phía](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-257) — Ba sinh viên chọn đề tài, mỗi đề tài chỉ nhận một người. Đổi một ghép cũ có thể giúp thêm người nhận đề tài.

### Tìm mẫu trong chuỗi

- [Bài 84 · Tìm mẫu trực tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-284) — Trượt mẫu qua từng vị trí hợp lệ của văn bản. Đếm cả những ký tự phải so lại.
- [Bài 85 · Khớp mẫu KMP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-285) — Dùng tiền tố cũng là hậu tố để tránh quay lại những ký tự đã đọc của văn bản.
- [Bài 86 · Hàm Z tìm chuỗi con](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-286) — Ghép mẫu, dấu phân tách và văn bản để biến tìm kiếm thành bài đo tiền tố chung.

### Hình học tính toán và quét sự kiện

- [Bài 87 · Bao lồi bằng chuỗi đơn điệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-287) — Căng dây quanh các điểm. Dời điểm giữa để xem khi nào nó trở thành đỉnh của bao lồi.
- [Bài 88 · Quét đường thẳng tính độ phủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-288) — Tính tổng thời lượng có ít nhất một phòng bận. Đoạn trùng nhau chỉ được cộng một lần.

## 5. Trí tuệ nhân tạo · 58 bài


### Tác tử và tìm kiếm trên đồ thị

- [Bài 89 · Tác tử và hành động](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-21) — Một tác tử quan sát môi trường rồi chọn hành động. Với robot trong mê cung, trước tiên phải biết nó được phép bước tới đâu.
- [Bài 90 · Tìm theo chiều rộng (BFS)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-22) — Giống gợn sóng lan ra quanh một điểm, BFS xét hết các ô gần trước khi chuyển sang lớp xa hơn.
- [Bài 91 · Tìm theo chiều sâu (DFS)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-23) — DFS đi theo một nhánh cho đến khi gặp đích hoặc hết lối mới. Khi gặp ngõ cụt, thuật toán lùi lại để thử hướng khác.
- [Bài 92 · Tìm sâu dần IDS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-182) — Khi chưa biết đích ở sâu đến đâu, ta có thể duyệt sâu nhiều lần. Mỗi lần cho phép đi xa thêm một cạnh trước khi quay lại.
- [Bài 93 · BFS hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-183) — Hai đội tìm đường cùng lúc từ điểm đi và điểm đến. Khi hai vùng đã thăm chạm nhau, ta nối hai chuỗi cha thành một tuyến.
- [Bài 94 · Tìm kiếm chi phí đồng nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-181) — Đường ít cạnh có thể đắt hơn đường vòng. UCS ưu tiên chi phí đã trả và chỉ kết luận khi lấy đích khỏi hàng đợi.
- [Bài 95 · Tìm kiếm tham lam theo h](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-184) — Chỉ nhìn khoảng cách ước lượng còn lại, tác tử có thể đến đích rất nhanh nhưng bỏ lỡ tuyến rẻ hơn.
- [Bài 96 · A* và ước lượng khoảng cách](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-24) — Để tìm đường, A* cân nhắc cả quãng đã đi và quãng dự đoán còn lại. Robot chọn ô có tổng chi phí ước tính nhỏ nhất.
- [Bài 97 · IDA* và ngưỡng chi phí](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-185) — IDA* dùng bộ nhớ theo đường đi hiện tại. Mỗi lượt duyệt sâu chỉ đi qua những nút có tổng chi phí ước tính không vượt ngưỡng.
- [Bài 98 · A* có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-186) — Tăng ảnh hưởng của heuristic có thể giảm số nút phải xét nhưng làm lời giải đắt hơn. Hãy tìm trọng số khiến tuyến đường đổi.

### Tìm kiếm cục bộ và tiến hóa

- [Bài 99 · Leo đồi và khởi động lại](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-187) — Đi tới hàng xóm tốt nhất có thể khiến ta mắc kẹt ở một đỉnh thấp. Thử leo lần nữa từ một sườn khác và giữ kỷ lục.
- [Bài 100 · Mô phỏng tôi luyện](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-188) — Chấp nhận một bước giảm điểm đôi khi giúp vượt qua thung lũng. Nhiệt độ điều khiển mức sẵn lòng thử nước đi mạo hiểm.
- [Bài 101 · Tìm kiếm Tabu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-189) — Một bộ nhớ ngắn hạn ngăn tác tử quay lại đỉnh vừa rời. Nhờ đó tác tử có thể đi xuống sườn rồi tìm một đỉnh cao hơn.
- [Bài 102 · Giải thuật di truyền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-190) — Quần thể chuỗi bit tiến hóa qua chọn lọc, lai ghép và đột biến. Hãy đổi điểm cắt để ghép hai nửa tốt thành một cá thể mới.
- [Bài 103 · Tối ưu bầy đàn PSO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-191) — Ba hạt dò tìm cực tiểu trên một trục. Chúng phối hợp quán tính, ký ức tốt nhất của từng hạt và nghiệm tốt nhất cả bầy.
- [Bài 104 · Tối ưu đàn kiến ACO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-192) — Mỗi con kiến chọn lối đi dựa trên độ dài và dấu mùi của đàn. Tuyến được nhiều kiến chọn sẽ để lại dấu mùi đậm hơn ở vòng sau.

### Trò chơi và tương tác chiến lược

- [Bài 105 · Minimax trong trò chơi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-25) — Bạn muốn đạt điểm cao, còn đối thủ muốn hạ điểm của bạn. Minimax tính ngược từ kết quả cuối để tìm nước đi bảo đảm nhất.
- [Bài 106 · Cắt tỉa Alpha–Beta](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-217) — Bỏ qua lá không thể cải thiện quyết định của MAX. Đổi thứ tự duyệt để đo phần việc tiết kiệm.
- [Bài 107 · Negamax và phép đổi dấu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-220) — Dùng cùng một phép lấy cực đại ở mọi tầng bằng cách đổi góc nhìn sau mỗi lượt.
- [Bài 108 · Expectimax và nút cơ hội](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-218) — So sánh hai lựa chọn có kết quả ngẫu nhiên khi biết phân phối xác suất.
- [Bài 109 · Tìm kiếm cây Monte Carlo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-219) — Chia ngân sách thử nghiệm cho hai lối đi. Quan sát UCT cân bằng thăm dò và khai thác.
- [Bài 110 · Cân bằng Nash hỗn hợp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-221) — Hai người chọn hàng và cột đồng thời. Tìm tỉ lệ trộn khiến đối thủ không có lợi khi đổi chiến lược.
- [Bài 111 · Ghép cặp Gale–Shapley](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-222) — Phân công ba sinh viên cho ba phòng thí nghiệm. Một phòng có thể thay người đang tạm giữ.

### Thỏa mãn ràng buộc

- [Bài 112 · Thỏa mãn ràng buộc (CSP)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-43) — Bốn trạm vô tuyến dùng chung các kênh. Hai trạm nối với nhau không thể dùng cùng kênh. Cần ít nhất bao nhiêu kênh?
- [Bài 113 · Quay lui với MRV và bậc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-193) — Khi lịch thi chưa đầy, nên xếp lớp ít lựa chọn hay lớp có nhiều liên hệ trước? Quan sát lúc một nhánh buộc phải quay lui.
- [Bài 114 · Kiểm tra trước và LCV](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-194) — Hai ca đều hợp lệ cho B, nhưng một ca làm ba lớp mất lựa chọn. Ta tính trước tác động này ra sao?
- [Bài 115 · Nhất quán cung với AC-3](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-195) — Ba công đoạn phải làm theo thứ tự X < Y < Z. Khi hạn cuối đổi, một ngày từng hợp lệ có thể mất toàn bộ ngày hỗ trợ.
- [Bài 116 · N hậu với min-conflicts](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-196) — Bàn cờ đã có đủ hậu nhưng còn các cặp tấn công nhau. Mỗi lần chỉ được sửa một cột, nên đặt hậu ở hàng nào?

### Logic và suy diễn

- [Bài 117 · Kiểm tra mô hình mệnh đề](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-197) — Biết mưa làm ướt đường có đủ để kết luận đường ướt là do mưa? Một hàng trong bảng chân trị có thể bác bỏ suy luận.
- [Bài 118 · Hợp giải bằng phản chứng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-198) — Thêm phủ định của điều cần chứng minh vào các giả thiết. Hai vế đối nhau có thể dẫn đến mệnh đề rỗng không?
- [Bài 119 · Suy diễn tiến với luật Horn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-199) — Từ tín hiệu của nhà xưởng, luật nào đủ điều kiện kích hoạt? Theo dõi từng tiền đề bằng bộ đếm để tránh suy diễn lặp.
- [Bài 120 · Suy diễn lùi theo mục tiêu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-200) — Muốn biết đã gửi tin chưa, ta có thể truy ngược từ T về các điều kiện đủ, ngay cả khi luật tạo thành vòng.
- [Bài 121 · Hợp nhất trong logic vị từ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-201) — Làm sao để hai biểu thức quan hệ trở thành giống hệt nhau? Hãy tìm phép thế mà không gán thừa cho các biến.
- [Bài 122 · DPLL cho bài toán SAT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-202) — Một tuyển chỉ còn duy nhất một cách làm đúng. Tận dụng điều đó để tìm phép gán thỏa mãn trước khi phải thử hai nhánh.

### Biểu diễn tri thức

- [Bài 123 · Mạng ngữ nghĩa và kế thừa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-204) — Biết chim thường bay, vì sao ta vẫn kết luận chim cánh cụt không bay? Hãy lần theo nguồn của từng thuộc tính.
- [Bài 124 · Suy luận mờ Mamdani](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-203) — Một phòng vừa hơi ấm vừa khá ẩm. Làm thế nào biến các mô tả có mức độ thành một lệnh tốc độ quạt cụ thể?

### Lập kế hoạch tự động

- [Bài 125 · Lập kế hoạch tiến STRIPS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-223) — Chuyển các mệnh đề đúng thành trạng thái mới bằng danh sách thêm và xóa.
- [Bài 126 · Hồi quy mục tiêu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-224) — Từ mục tiêu giao hàng, tìm điều kiện cần thỏa ngay trước mỗi hành động.
- [Bài 127 · Graphplan và loại trừ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-225) — Có thể vừa sở hữu bánh vừa từng ăn bánh sau mấy tầng hành động? Kiểm tra cặp loại trừ.
- [Bài 128 · Heuristic h_max và h_add](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-226) — Cùng một chiếc chìa mở hai cửa. So ước lượng chi phí khi lấy cực đại và khi cộng các mục tiêu.
- [Bài 129 · Lập kế hoạch phân cấp HTN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-227) — Tách nhiệm vụ giao hàng thành việc con. Phương pháp nào áp dụng được phụ thuộc vị trí robot.

### Xác suất và suy luận chính xác

- [Bài 130 · Cập nhật xác suất Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-205) — Dự báo cho biết trời sắp mưa. Để tính khả năng trời thực sự mưa, cần xét cả tỷ lệ cảnh báo nhầm và tần suất mưa ban đầu.
- [Bài 131 · Liệt kê trong mạng Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-206) — Sân ướt có thể do mưa, do tưới hoặc cả hai. Liệt kê bốn tình huống để tính xác suất trời đã mưa khi thấy sân ướt.
- [Bài 132 · D-separation và nút hội tụ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-207) — Trước khi nhìn sân, biết vòi tưới bật không làm thay đổi xác suất mưa. Sau khi thấy sân ướt, mối liên hệ có thể xuất hiện.
- [Bài 133 · Khử biến trong mạng Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-208) — Khi mây ảnh hưởng cả mưa và tưới, hai biến này không còn độc lập. Thử hai thứ tự khử để tính cùng một hậu nghiệm.
- [Bài 134 · Lan truyền niềm tin trên cây](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-209) — Trên cây, mỗi nhánh chỉ cần gửi một bảng nhỏ tới nút kế bên. Hai cảm biến cùng cung cấp bằng chứng cho khả năng có mưa.

### Lấy mẫu và lọc trạng thái

- [Bài 135 · Lấy mẫu loại bỏ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-210) — Sinh các ngày thời tiết giả lập, rồi chỉ giữ những ngày khớp bằng chứng sân ướt. Trong nhóm giữ lại, bao nhiêu ngày có mưa?
- [Bài 136 · Lấy mẫu có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-211) — Thay vì rút lại trạng thái sân ướt, giữ W = 1 và cân từng mẫu theo khả năng tạo ra quan sát này.
- [Bài 137 · Lấy mẫu Gibbs](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-212) — Biết sân ướt, ta luân phiên cập nhật hai nguyên nhân. Mỗi lần chỉ cần xét phân phối của một biến khi giữ biến còn lại cố định.
- [Bài 138 · Bộ lọc hạt định vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-213) — Robot không biết chính xác mình đang ở đâu. Sáu hạt giữ sáu giả thuyết vị trí, sau đó một phép đo sẽ thay đổi trọng số từng hạt.

### Ra quyết định khi có bất định

- [Bài 139 · Giá trị của thông tin](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-214) — Mang áo mưa có một chi phí nhỏ. Đi tay không có thể tốn nhiều hơn nếu mưa. Nên trả bao nhiêu để biết thêm dự báo?
- [Bài 140 · Quyết định Markov và Bellman](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-42) — Robot lấy ngay 4 điểm hay thử giành 10 điểm? Nếu thử thất bại, robot mất 1 điểm và phải quyết định lại.
- [Bài 141 · Lặp giá trị trên hành lang](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-228) — Robot có thể dừng lấy 2 điểm hoặc thử đi về đích 8 điểm. Thời gian còn lại làm thay đổi chính sách.
- [Bài 142 · Lặp chính sách trong MDP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-215) — Một robot ở hai trạm có thể ở lại nhận thưởng hoặc đổi trạm. Đánh giá chính sách hiện tại rồi tìm hành động tốt hơn.
- [Bài 143 · Quyết định POMDP với niềm tin](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-216) — Có hổ sau một trong hai cửa. Ta chỉ biết xác suất hổ ở trái. Nên mở cửa, rời đi hay trả phí để nghe thêm một lần?

### Robot và phối hợp đa tác tử

- [Bài 144 · Định vị bằng bộ lọc lưới](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-229) — Ước lượng vị trí trên hành lang vòng tròn khi bánh xe trượt và cảm biến màu có nhiễu.
- [Bài 145 · Cây khám phá nhanh RRT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-230) — Trồng cây đường đi liên tục quanh cột chắn. Thử kéo vật cản để kiểm tra lại cả đoạn nối.
- [Bài 146 · Đặt chỗ theo thời gian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-231) — Hai robot đổi đầu hành lang qua ô tránh. Tìm lịch không trùng vị trí và không đổi chỗ trên một cạnh.

## 6. Máy học · 87 bài


### Nền tảng và đánh giá

- [Bài 147 · Đặc trưng, nhãn và chia tập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-26) — Biết diện tích căn hộ, ta có thể ước tính giá bán. Cần giữ lại vài căn để kiểm tra xem máy dự đoán tốt đến đâu.
- [Bài 148 · Hồi quy tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-27) — Một đường thẳng cho ta dự đoán ở mỗi giá trị đầu vào. Đoạn nối dọc từ đường tới điểm thật cho thấy độ lệch.
- [Bài 149 · Hạ gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-28) — Hãy tìm đáy đường cong sai số. Gradient cho biết chiều tăng nhanh của sai số, nên ta thử bước theo chiều ngược lại.
- [Bài 150 · K láng giềng gần nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-29) — Một điểm chưa có nhãn sẽ thuộc nhóm nào? Thuật toán k-NN hỏi những điểm ở gần nhất và chọn nhãn được nhiều phiếu nhất.
- [Bài 151 · Quá khớp và chọn mô hình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-30) — Một mô hình nhớ cả nhiễu trong dữ liệu học có thể mắc nhiều lỗi hơn trên mẫu mới. Hãy so sánh hai nhóm cột sai số.
- [Bài 152 · Kiểm định chéo K phần](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-85) — Một lần chia dữ liệu có thể cho kết quả quá lạc quan. K-fold cho từng mẫu làm dữ liệu xác thực đúng một lần.
- [Bài 153 · Ma trận nhầm lẫn và ROC–AUC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-86) — Hạ ngưỡng phát hiện thường tìm thêm ca dương nhưng cũng làm tăng báo động giả. Đường ROC ghi lại sự đánh đổi này.

### Tiền xử lý và chọn mô hình

- [Bài 154 · Điền khuyết và chuẩn hóa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-125) — Một cảm biến mất một lần đo. Dùng dữ liệu huấn luyện để điền ô trống và đổi đơn vị trước khi dự đoán.
- [Bài 155 · Chọn biến bằng kiểm định χ²](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-126) — Một từ xuất hiện thường xuyên hơn trong thư rác. So sánh số đếm quan sát với số đếm kỳ vọng nếu từ và nhãn độc lập.
- [Bài 156 · Tạo mẫu thiểu số với SMOTE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-127) — Tạo thêm một quan sát trong đoạn nối hai điểm thiểu số. Vị trí láng giềng quyết định vùng được bổ sung.
- [Bài 157 · Tìm kiếm lưới với Grid Search](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-128) — Chọn mức phạt Ridge bằng dự đoán trên mẫu chưa tham gia khớp. Mỗi cột là một ứng viên, mỗi hàng là một nếp.
- [Bài 158 · Hiệu chuẩn bằng hồi quy đẳng điệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-129) — Điểm càng cao cần đi kèm xác suất không giảm. Gộp các nhóm lân cận đang vi phạm thứ tự này.

### Hồi quy, tối ưu và bất định

- [Bài 159 · Bình phương tối thiểu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-51) — Giảm tổng bình phương phần dư. Điểm có x lớn ảnh hưởng mạnh đến độ dốc.
- [Bài 160 · Hồi quy tuyến tính bội](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-101) — Hai đầu vào cùng giải thích một đầu ra. Thử đổi một quan sát ở góc và nhìn mặt phẳng dự đoán nghiêng theo cả hai hướng.
- [Bài 161 · Hồi quy Ridge](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-52) — Phạt độ lớn bình phương của hệ số để giảm phương sai, chấp nhận một phần độ chệch.
- [Bài 162 · Hồi quy Lasso](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-53) — Chuẩn L1 có thể đưa hệ số về đúng 0, phù hợp khi giả thiết chỉ vài đặc trưng hữu ích.
- [Bài 163 · Elastic Net](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-54) — Kết hợp khả năng chọn biến của Lasso và co hệ số của Ridge.
- [Bài 164 · Hồi quy đa thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-55) — Bổ sung x² để khớp độ cong. Hàm phi tuyến theo x nhưng vẫn tuyến tính theo các hệ số.
- [Bài 165 · Hồi quy Huber](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-56) — Giới hạn ảnh hưởng của phần dư lớn bằng cách chuyển từ mất mát bậc hai sang tuyến tính.
- [Bài 166 · Hồi quy phân vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-102) — Khi báo thời gian chờ, dự đoán quá thấp có thể đắt hơn dự đoán quá cao. Phân vị τ cho phép đặt hai mức phạt khác nhau.
- [Bài 167 · Hồi quy Poisson](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-103) — Cần dự đoán số cuộc gọi trong một ca trực ngắn. Tách tốc độ gọi mỗi giờ khỏi thời lượng quan sát để so sánh các ca.
- [Bài 168 · Hồi quy bền vững RANSAC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-104) — Một cảm biến đôi khi báo sai rất xa. RANSAC thử các đường qua hai điểm rồi tìm đường được nhiều quan sát ủng hộ.
- [Bài 169 · Hồi quy véc-tơ hỗ trợ SVR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-105) — Một độ lệch nhỏ có thể chấp nhận được. SVR đặt một dải dung sai quanh đường dự đoán và chỉ phạt phần vượt ra ngoài.
- [Bài 170 · Hồi quy k láng giềng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-106) — Muốn dự đoán một giá trị liên tục, ta có thể lấy trung bình nhãn của những mẫu gần nhất thay vì bỏ phiếu theo lớp.
- [Bài 171 · Hạ gradient ngẫu nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-87) — SGD cập nhật tham số từ từng mẫu, thay vì chờ tính hết gradient của toàn bộ tập học.
- [Bài 172 · Hồi quy Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-88) — Cập nhật cả phân phối của hệ số sau mỗi lần quan sát để theo dõi độ bất định.
- [Bài 173 · Hồi quy quá trình Gaussian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-96) — Hồi quy quá trình Gaussian cho cả dự đoán trung bình và độ bất định tại từng điểm. Dữ liệu gần đó giúp thu hẹp khoảng dự đoán.

### Phân loại và biên quyết định

- [Bài 174 · Hồi quy logistic](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-57) — Biến điểm tuyến tính thành xác suất và tối thiểu hóa entropy chéo nhị phân.
- [Bài 175 · Softmax đa lớp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-107) — Ba lớp cùng cạnh tranh cho một mẫu. Softmax biến ba điểm số thành xác suất có tổng bằng 1 rồi dùng nhãn thật để sửa trọng số.
- [Bài 176 · Perceptron](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-58) — Sửa vectơ trọng số mỗi khi mẫu nằm sai phía biên tuyến tính hoặc đúng trên biên.
- [Bài 177 · SVM tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-59) — Tìm siêu phẳng có lề lớn bằng mất mát bản lề và phạt chuẩn trọng số.
- [Bài 178 · SVM với nhân RBF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-60) — Thay tích vô hướng bằng độ tương tự Gaussian để tạo đường phân chia phi tuyến.
- [Bài 179 · Phân biệt tuyến tính LDA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-61) — Giả sử hai lớp Gaussian dùng chung ma trận hiệp phương sai. Hiệu hai điểm log tạo biên tuyến tính.
- [Bài 180 · Phân biệt bậc hai QDA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-62) — Cho mỗi lớp một ma trận hiệp phương sai riêng để mô hình hóa đám mây khác hình dạng.
- [Bài 181 · Naive Bayes Gaussian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-63) — Tách mật độ mỗi lớp thành tích các mật độ một chiều theo giả thiết độc lập có điều kiện.
- [Bài 182 · Naive Bayes đa thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-64) — Bộ lọc thư rác có thể dùng tần suất từ để tính tỉ số xác suất giữa hai lớp.
- [Bài 183 · Bayes Bernoulli](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-108) — Một từ không có mặt cũng là bằng chứng. Bayes Bernoulli dùng cả sự xuất hiện lẫn sự vắng mặt để phân loại thư.

### Cây quyết định và học tổ hợp

- [Bài 184 · CART và chỉ số Gini](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-65) — Tìm một ngưỡng nhị phân làm độ hỗn tạp có trọng số của hai nút con nhỏ nhất.
- [Bài 185 · ID3 và entropy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-66) — Đo lượng thông tin thu được sau khi chọn một thuộc tính nhị phân.
- [Bài 186 · Bagging](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-67) — Lấy mẫu có hoàn lại nhiều lần, học các cây riêng rồi bỏ phiếu để giảm phương sai.
- [Bài 187 · Rừng ngẫu nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-68) — Random Forest kết hợp lấy mẫu có hoàn lại với chọn ngẫu nhiên tập đặc trưng tại nút.
- [Bài 188 · AdaBoost](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-69) — Tăng trọng số các quan sát bị phân loại sai để cây tiếp theo tập trung vào chúng.
- [Bài 189 · Gradient Boosting](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-70) — Học từng cây trên phần dư của mô hình hiện tại để giảm lỗi bình phương.
- [Bài 190 · XGBoost và độ lợi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-71) — Dùng đạo hàm bậc hai của hàm mất mát để ước lượng giá trị lá có phạt L2.
- [Bài 191 · LightGBM và tăng trưởng theo lá](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-98) — Mỗi lần tách, LightGBM ưu tiên lá có độ lợi lớn nhất trên toàn cây. Thử nguyên tắc này với một đặc trưng đã chia khoảng.
- [Bài 192 · CatBoost và mã hóa có thứ tự](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-99) — Mã hóa một nhóm bằng nhãn trung bình có thể vô tình tiết lộ chính nhãn đang dự đoán. CatBoost dùng thứ tự mẫu để tránh lỗi này.
- [Bài 193 · Stacking và dự đoán ngoài mẫu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-100) — Hai mô hình cơ sở cùng dự đoán một mục tiêu. Học cách phối hợp chúng từ những dự đoán ngoài tập huấn luyện của từng lượt.

### Phân cụm và ước lượng mật độ

- [Bài 194 · K-means](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-72) — Tối thiểu hóa tổng bình phương khoảng cách đến tâm gần nhất bằng cách luân phiên gán và cập nhật.
- [Bài 195 · Khởi tạo K-means++](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-92) — Hai tâm ban đầu quá gần nhau có thể làm K-means khó tìm được cụm tốt. K-means++ ưu tiên những điểm còn ở xa các tâm.
- [Bài 196 · K-medoids với PAM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-91) — Nếu phải chọn hai điểm giao hàng ngay tại nhà khách, vị trí trung bình có thể không hợp lệ. Medoid luôn là một mẫu có thật.
- [Bài 197 · Phân cụm mờ Fuzzy C-means](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-109) — Một điểm ở giữa hai cụm có thể thuộc cả hai ở những mức khác nhau. Cột hai màu cho thấy hai mức thuộc cộng lại bằng 1.
- [Bài 198 · Cây đặc trưng cụm BIRCH](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-110) — Làm sao gom dữ liệu đến liên tục khi không thể giữ mọi mẫu? Một bộ ba số đủ để cập nhật tâm và bán kính của một cụm.
- [Bài 199 · DBSCAN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-73) — Xác định vùng dày đặc bằng bán kính ε và số láng giềng tối thiểu, cho phép điểm nhiễu.
- [Bài 200 · Thứ tự mật độ OPTICS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-111) — Các thung lũng trên biểu đồ tiếp cận cho thấy những vùng điểm dày. OPTICS cho phép thử nhiều độ cao cắt trên cùng một thứ tự.
- [Bài 201 · Phân cụm phân cấp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-74) — Bắt đầu từ các cụm đơn và gộp hai cụm có khoảng cách liên kết đơn nhỏ nhất.
- [Bài 202 · Hỗn hợp Gaussian và EM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-75) — Mỗi mẫu có xác suất thuộc từng thành phần Gaussian. EM luân phiên ước lượng trách nhiệm và tham số.
- [Bài 203 · Mean Shift](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-76) — Đưa một điểm dò về đỉnh mật độ bằng cách lặp trung bình có trọng số theo khoảng cách.
- [Bài 204 · Ước lượng mật độ hạt nhân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-112) — Đặt một đường chuông trên mỗi quan sát. Khi cộng và chuẩn hóa các đường này, ta có một ước lượng mật độ liên tục.
- [Bài 205 · Phân cụm phổ trên đồ thị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-93) — Hai nhóm đỉnh có thể nằm gần nhau nhưng chỉ nối bằng một cạnh yếu. Phổ của ma trận Laplace giúp tìm ra ranh giới đó.

### Giảm chiều và phân rã ma trận

- [Bài 206 · Thành phần chính PCA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-77) — Chọn một trục để biểu diễn đám mây hai chiều bằng một tọa độ mỗi mẫu. PCA tìm hướng giữ phương sai lớn nhất.
- [Bài 207 · Phân rã giá trị kỳ dị SVD](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-78) — Một ma trận biến đường tròn đơn vị thành elip. Hai bán trục tiết lộ mức kéo giãn theo các phương đặc biệt.
- [Bài 208 · Phân rã không âm NMF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-79) — Một ma trận cường độ không âm có thể xấp xỉ bằng tổng các thành phần không âm. Mỗi thành phần chỉ cộng tín hiệu vào mẫu.
- [Bài 209 · Lân cận và t-SNE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-80) — t-SNE đặt các mẫu nhiều chiều lên bản đồ hai chiều bằng cách cố giữ những cặp có mức tương đồng cao ở gần nhau.
- [Bài 210 · PCA hạt nhân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-95) — PCA hạt nhân tìm thành phần chính trong không gian đặc trưng phi tuyến chỉ từ những độ tương đồng giữa các mẫu.
- [Bài 211 · Tách nguồn bằng FastICA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-97) — Hai cảm biến thu các hỗn hợp khác nhau của hai nguồn độc lập. ICA tìm hướng chiếu có thể tách riêng từng tín hiệu.
- [Bài 212 · Khôi phục tọa độ bằng MDS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-113) — Cho khoảng cách giữa bốn góc sân nhưng chưa biết tọa độ. MDS cổ điển dựng lại hình từ ma trận khoảng cách.
- [Bài 213 · Khoảng cách dọc mặt với Isomap](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-114) — Hai đầu chữ U ở gần nhau trong không gian nhưng cách xa nếu đi theo đường cong. Isomap thay khoảng cách thẳng bằng độ dài đường đi.
- [Bài 214 · Nhúng tuyến tính cục bộ LLE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-115) — Nếu mỗi mẫu được dựng lại từ vài láng giềng, ta có thể tìm tọa độ mới sao cho các trọng số dựng lại ấy vẫn phù hợp.

### Bất thường, gợi ý và luật kết hợp

- [Bài 215 · Ngoại lệ cục bộ với LOF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-81) — Một điểm có thể nằm xa trung tâm mà vẫn thuộc một cụm dày. LOF so sánh mật độ tại điểm đó với mật độ của các láng giềng.
- [Bài 216 · Rừng cô lập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-82) — Một điểm nằm tách biệt thường dễ bị cô lập bằng ít nhát cắt ngẫu nhiên. Rừng cô lập lấy trung bình độ sâu trên nhiều cây.
- [Bài 217 · Phân rã ma trận gợi ý](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-83) — Mai đã chấm điểm hai phim. Có thể dự đoán hai ô còn thiếu từ cách những người khác chấm các phim này không?
- [Bài 218 · Gợi ý theo độ giống giữa phim](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-116) — Mai chưa xem phim D. Dùng đánh giá của những người đã xem cả bốn phim để đo xem D giống các phim A, B, C đến đâu.
- [Bài 219 · Luật kết hợp với Apriori](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-84) — Hai mặt hàng thường bán cùng nhau. Liệu một mặt hàng có thực sự xuất hiện nhiều hơn khi người mua đã chọn mặt hàng kia?
- [Bài 220 · Khai phá mẫu với FP-growth](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-94) — Khi nhiều giỏ có chung phần đầu, một cây tiền tố có thể lưu số lần xuất hiện và giúp tìm tập phổ biến mà không sinh toàn bộ ứng viên.

### Học bán giám sát và giải thích mô hình

- [Bài 221 · Lan truyền nhãn trên đồ thị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-130) — Hai đầu đường đi đã biết lớp. Các nút ở giữa trao đổi xác suất qua cạnh, với trọng số thể hiện độ tương đồng.
- [Bài 222 · Tầm quan trọng qua hoán vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-131) — Phá liên hệ giữa một cột và nhãn trong tập đánh giá. Mức tăng sai số cho biết mô hình dựa vào cột đó đến đâu.
- [Bài 223 · Giải thích dự đoán với SHAP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-132) — Chia chênh lệch của một dự đoán cho hai đặc trưng khi chúng tương tác. Thử thêm từng biến theo cả hai thứ tự.

### Mô hình chuỗi và trạng thái ẩn

- [Bài 224 · Thuật toán Forward cho HMM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-117) — Bạn chỉ thấy người đi đường mang ô hay không. Dưới một mô hình thời tiết đã biết, chuỗi quan sát đó có xác suất bao nhiêu?
- [Bài 225 · Giải mã Viterbi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-118) — Chuỗi thời tiết nào giải thích tốt nhất ba lần quan sát? Viterbi lưu đường có xác suất cao nhất đến mỗi trạng thái.
- [Bài 226 · Ước lượng Baum–Welch](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-119) — Không có nhãn thời tiết thật, có thể học xác suất chuyển từ dữ liệu mang ô không? Baum–Welch dùng số đếm kỳ vọng.
- [Bài 227 · Bộ lọc Kalman một chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-120) — Một cảm biến đo vị trí có nhiễu. Kalman kết hợp dự báo và số đo, dành trọng số cao hơn cho nguồn có độ bất định thấp hơn.

### Học tăng cường

- [Bài 228 · Khám phá với UCB1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-121) — Ba máy cho phần thưởng 0 hoặc 1. Nên chọn máy có kết quả tốt hay máy ít được thử? UCB1 cộng một khoản thưởng cho độ bất định.
- [Bài 229 · Học giá trị với TD(0)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-122) — TD(0) học giá trị của một trạng thái sau mỗi lần chuyển. Mục tiêu dùng phần thưởng vừa nhận và ước lượng tại trạng thái kế tiếp.
- [Bài 230 · Đánh giá bằng Monte Carlo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-123) — Sau khi kết thúc một ván, ta biết chính xác các phần thưởng đã nhận. Monte Carlo dùng tổng thưởng từ mỗi lần ghé để học giá trị.
- [Bài 231 · Q-learning](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-89) — Robot có thể thử một lối đi tệ nhưng vẫn học cách định giá lựa chọn tốt nhất. Q-learning tách hành vi khám phá khỏi mục tiêu học.
- [Bài 232 · SARSA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-90) — Nếu robot vẫn thỉnh thoảng chọn nhánh nguy hiểm, giá trị đường dẫn đến ngã rẽ sẽ ra sao? SARSA học từ hành động thật sự được chọn.
- [Bài 233 · Gradient chính sách REINFORCE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-124) — Học trực tiếp xác suất chọn hành động. Sau một ván, REINFORCE điều chỉnh chính sách bằng tổng thưởng và đạo hàm log xác suất.

## 7. Học sâu · 58 bài


### Nơ-ron và mạng truyền thẳng

- [Bài 234 · Nơ-ron và tổng có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-31) — Một nơ-ron kết hợp nhiều tín hiệu. Trọng số âm làm giảm tổng khi đầu vào dương, trọng số dương làm tăng tổng.
- [Bài 235 · Hàm kích hoạt ReLU](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-32) — ReLU giữ nguyên số dương và đưa mọi số âm về 0. Điểm gấp ở gốc giúp mạng biểu diễn các quan hệ phi tuyến.
- [Bài 236 · Sigmoid, tanh, Leaky ReLU và SiLU](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-163) — Một tín hiệu đi qua hàm kích hoạt. Độ dốc tại chính điểm đó quyết định phần gradient được truyền ngược.
- [Bài 237 · Lan truyền xuôi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-33) — Cùng một đầu vào đi qua hai nhánh khác nhau. Mỗi nơ-ron ẩn dùng ReLU rồi chuyển kết quả tới nút cộng cuối cùng.
- [Bài 238 · Entropy chéo và làm trơn nhãn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-164) — Một mạng phân ba lớp tạo ba điểm số. Nhìn xác suất thay đổi và kiểm tra đạo hàm của mất mát theo từng điểm.
- [Bài 239 · Lan truyền ngược](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-34) — Dự đoán sai bao nhiêu và do trọng số nào? Lan truyền ngược lần theo các phép tính để đo độ nhạy của sai số với từng trọng số.
- [Bài 240 · Mạng MLP học XOR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-165) — Hai nơ-ron ẩn ReLU biến đổi bốn đỉnh hình vuông. Học trọng số đầu ra bằng toàn bộ bảng chân trị.

### Khởi tạo, chuẩn hóa và điều chuẩn

- [Bài 241 · Khởi tạo Xavier và He](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-166) — Vì sao một mạng sâu mất tín hiệu trước cả lần học đầu tiên? Thử truyền mômen bậc hai qua sáu lớp có cùng chiều rộng.
- [Bài 242 · Chuẩn hóa theo lô BatchNorm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-167) — Cùng một kênh của bốn mẫu được chuẩn hóa khi học. Khi dự đoán, mạng dùng thống kê đã lưu.
- [Bài 243 · LayerNorm và RMSNorm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-168) — Chuẩn hóa bốn đặc trưng của một token. So sánh tác động của việc trừ trung bình trong các khối Transformer.
- [Bài 244 · Điều chuẩn với Dropout](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-45) — Trong lúc học, Dropout tạm tắt một số kích hoạt. Mạng phải học cách dự đoán khi không thể luôn dựa vào một nhánh.

### Tối ưu và ổn định huấn luyện

- [Bài 245 · Momentum và Nesterov](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-169) — Quả cầu tích lũy vận tốc qua mỗi lần cập nhật. Nesterov đo độ dốc sau một bước nhìn trước.
- [Bài 246 · AdaGrad và RMSProp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-170) — Những bước dốc lớn trong quá khứ ảnh hưởng đến bước hiện tại như thế nào? So sánh hai cách ghi nhớ bình phương gradient.
- [Bài 247 · Tối ưu bằng Adam](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-44) — Adam ước lượng cả hướng và độ lớn của gradient. Nhờ đó mỗi tham số có một độ dài bước cập nhật riêng.
- [Bài 248 · AdamW và suy giảm trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-171) — AdamW co trọng số riêng với bước đi thích nghi. So sánh λ = 0 và λ > 0 trên cùng hàm mục tiêu.
- [Bài 249 · Cắt theo chuẩn gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-172) — Một gradient lớn có thể làm bước cập nhật vượt xa vùng đang học. Giữ hướng và giới hạn độ dài bằng cùng một hệ số.
- [Bài 250 · Warmup và lịch cosine](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-173) — Điều chỉnh tốc độ học theo bước tối ưu. Một đoạn tăng tuyến tính nối với nửa chu kỳ cosine.

### Tích chập và thị giác máy tính

- [Bài 251 · Tích chập và phân loại ảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-35) — Máy nhìn chữ số qua các ô ảnh. Một bộ lọc trượt trên ảnh, tìm nét ngang rồi chuyển kết quả cho tầng phân loại.
- [Bài 252 · Bước trượt, đệm và độ giãn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-133) — Cùng chín trọng số nhưng bộ lọc có thể nhìn xa hơn hoặc đi nhanh hơn. Hãy phân biệt khoảng cách lấy mẫu với bước dịch cả cửa sổ.
- [Bài 253 · Gộp cực đại và trung bình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-134) — Lớp gộp rút gọn bản đồ đặc trưng. Phép gộp cũng quyết định vị trí nhận gradient khi huấn luyện.
- [Bài 254 · Gradient của bộ lọc tích chập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-135) — Một trọng số được dùng tại nhiều vị trí ảnh. Khi học, mỗi vị trí gửi về một phần gradient để cùng sửa trọng số đó.
- [Bài 255 · Xếp tầng CNN từ LeNet đến VGG](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-136) — Thay một nhân 5×5 bằng hai tầng 3×3 ảnh hưởng thế nào đến số tham số, vùng tiếp nhận và kích thước đầu ra?
- [Bài 256 · Đường tắt trong ResNet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-137) — Đường tắt cộng trực tiếp đầu vào vào đầu ra của nhánh học. Khi truyền ngược, chính phép cộng này tạo thêm một đường cho gradient.
- [Bài 257 · Inception và tích chập 1×1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-138) — Đưa cùng một bản đồ qua bốn nhánh song song. Nhân 1×1 có thể giảm số kênh trước phép lọc 3×3 hoặc 5×5 đắt hơn.
- [Bài 258 · Tách tích chập kiểu MobileNet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-139) — Tách phép lọc không gian khỏi việc trộn kênh có thể giảm mạnh chi phí. So sánh hai cách xử lý cùng bản đồ 14×14.
- [Bài 259 · U-Net và phân đoạn ảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-140) — Dự đoán lớp cho từng điểm ảnh cần cả ngữ cảnh lẫn vị trí. U-Net ghép thông tin chi tiết từ nhánh mã hóa vào nhánh giải mã.
- [Bài 260 · YOLO, IoU và lọc hộp trùng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-141) — Một vật có thể được dự đoán bởi nhiều hộp. Hãy kéo một hộp qua vật bên cạnh để thấy khi nào thuật toán NMS loại một phát hiện.
- [Bài 261 · Vision Transformer](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-142) — Thay vì đọc từng điểm ảnh, Vision Transformer chia ảnh thành mảnh rồi xử lý như một chuỗi. Kích thước mảnh quyết định chi phí chú ý.

### Mạng hồi tiếp và chuỗi

- [Bài 262 · RNN và hàm tanh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-143) — Một cảm biến gửi ba số. Sau lần đọc cuối, mạng còn giữ được bao nhiêu thông tin từ lần đầu?
- [Bài 263 · Lan truyền ngược theo thời gian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-144) — Một trọng số được dùng ba lần. Khi cập nhật nó, ta cộng những đạo hàm nào từ quá khứ?
- [Bài 264 · GRU và hai cổng nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-145) — Một ô GRU có thể giữ nguyên ký ức cũ nhưng đồng thời thử một nội dung thay thế. Hai cổng phối hợp ra sao?
- [Bài 265 · Bộ nhớ của LSTM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-46) — Mạng hồi tiếp xử lý chuỗi theo thời gian. LSTM tách bộ nhớ bên trong khỏi tín hiệu gửi tới bước tiếp theo.
- [Bài 266 · RNN hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-146) — Để gán nhãn cho một từ ở giữa câu, ta có thể đọc cả phần trước lẫn phần sau. Điều này thay đổi dự đoán thế nào?
- [Bài 267 · Seq2Seq với attention](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-147) — Mỗi lần sinh một từ, bộ giải mã nhìn lại câu nguồn. Từ nào của câu nguồn đóng góp nhiều nhất cho lần sinh kế tiếp?

### Biểu diễn từ và Transformer

- [Bài 268 · Word2Vec và lấy mẫu âm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-148) — Với từ trung tâm “đọc”, ta muốn kéo “sách” lại gần và giảm điểm của hai từ nhiễu. Một bước học đổi các vectơ ra sao?
- [Bài 269 · Attention trong Transformer](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-47) — Mỗi vị trí trong chuỗi có thể tổng hợp tín hiệu từ nhiều vị trí khác. Attention dùng độ tương đồng để phân bổ trọng số.
- [Bài 270 · Mã hóa vị trí xoay RoPE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-149) — Hai từ cùng dịch sang phải ba vị trí. Vì sao tích vô hướng giữa truy vấn và khóa vẫn giữ nguyên?
- [Bài 271 · Attention đa đầu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-150) — Hai đầu đọc cùng ba token nhưng chú ý tới các vị trí khác nhau. Phép chiếu nào tạo ra khác biệt này?
- [Bài 272 · BERT và dự đoán từ bị che](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-151) — Trong câu “tôi [MASK] nhạc”, bộ mã hóa có thể dùng thông tin cả bên trái và bên phải để khôi phục từ bị che.
- [Bài 273 · GPT và giải mã nhân quả](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-152) — GPT dự báo từ kế tiếp mà không đọc trước đáp án. Mặt nạ tam giác chặn những đường truyền nào trong mỗi lớp?

### Tinh chỉnh và giải mã ngôn ngữ

- [Bài 274 · Tinh chỉnh hạng thấp LoRA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-174) — Một ma trận lớn giữ nguyên. Nhánh phụ đi qua một nút thắt nhỏ để điều chỉnh đầu ra với ít tham số hơn.
- [Bài 275 · Chưng cất tri thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-175) — Mạng nhỏ học cả quan hệ giữa những lớp sai từ một mạng lớn. Nhiệt độ T làm mềm phân phối của hai mạng.
- [Bài 276 · Định tuyến chuyên gia MoE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-176) — Bộ định tuyến chọn một hoặc hai mạng con cho mỗi token. Theo dõi các đường được bật và cách các đầu ra được trộn.
- [Bài 277 · Lấy mẫu token với top-k và top-p](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-179) — Một mô hình ngôn ngữ đưa ra năm logit. Thay đổi nhiệt độ và cách lọc để thấy token nào còn cơ hội xuất hiện.
- [Bài 278 · Giải mã chùm Beam Search](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-180) — Lựa chọn tốt nhất ngay lúc này có thể làm hỏng cả chuỗi. Giữ nhiều nhánh và so sánh xác suất của từng đường đi.

### Mô hình sinh và khuếch tán

- [Bài 279 · Mã tự động và tái tạo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-48) — Autoencoder học cách mã hóa dữ liệu rồi tái tạo đầu vào. Một lớp ẩn hẹp buộc mô hình giữ lại thông tin quan trọng.
- [Bài 280 · Mã hóa tự biến phân VAE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-153) — Một đầu vào có thể ứng với nhiều mã ẩn. VAE học cả vị trí lẫn độ phân tán của các mã, rồi lấy mẫu để tái tạo dữ liệu.
- [Bài 281 · Mạng đối sinh GAN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-154) — Bộ sinh tạo mẫu giả. Bộ phân biệt học cách nhận ra chúng. Quan sát điều gì xảy ra khi hai bên lần lượt cập nhật tham số.
- [Bài 282 · WGAN với phạt gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-155) — WGAN dùng một hàm chấm điểm thực. WGAN-GP kiểm soát độ dốc của hàm đó tại những điểm nằm giữa mẫu thật và giả.
- [Bài 283 · Luồng chuẩn hóa khả nghịch](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-156) — Khi kéo giãn một miền, mật độ xác suất tại đó giảm. Quan sát lưới bị biến dạng và dùng định thức để tính mật độ mới.
- [Bài 284 · DDPM và quá trình thêm nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-157) — Có thể chọn một mốc nhiễu và tạo ngay ảnh ở mốc đó. Ô vàng là điểm ảnh được dùng cho từng phép tính.
- [Bài 285 · DDPM và bước khử nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-158) — Mạng ước lượng phần nhiễu trong xₜ. Dùng dự đoán đó để tính trung bình bước ngược, rồi thêm đúng lượng nhiễu còn lại.

### Đồ thị và học biểu diễn

- [Bài 286 · Tích chập trên đồ thị GCN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-159) — Các đỉnh có số hàng xóm khác nhau. GCN dùng bậc của cả hai đầu cạnh để cân bằng thông tin truyền tới từng đỉnh.
- [Bài 287 · Chú ý trên đồ thị GAT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-160) — Cùng là hàng xóm nhưng mỗi đỉnh có thể đóng góp khác nhau. GAT học một hệ số chú ý cho từng liên kết đến đỉnh đích.
- [Bài 288 · Học tương phản SimCLR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-161) — Hai góc nhìn từ cùng ảnh phải gần nhau trên không gian biểu diễn. Mỗi góc nhìn còn được so với các ảnh khác trong lô.
- [Bài 289 · Ghép ảnh và chữ với CLIP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-162) — Mỗi ảnh có một mô tả đúng trong lô. CLIP học cả hai hướng, từ ảnh tìm chữ và từ chữ tìm ảnh.

### Học tăng cường sâu

- [Bài 290 · Mạng Q sâu DQN và Double DQN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-177) — Từ một chuyển tiếp đã lưu, dùng mạng trực tuyến và mạng đích để tính mục tiêu rồi cập nhật giá trị hành động vừa làm.
- [Bài 291 · Tối ưu chính sách PPO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-178) — Một hành động đã được lấy theo chính sách cũ. Thay đổi xác suất mới để xem phần nào của mục tiêu bị chặn.
