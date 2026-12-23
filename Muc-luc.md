# Tin học trực quan · 180 bài thực hành 3D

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

## 4. Thiết kế thuật toán · 7 bài

- [Bài 22 · Tìm kiếm tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-16) — Khi chưa biết dãy có thứ tự hay không, ta có thể kiểm tra từng phần tử cho đến khi tìm thấy giá trị cần tìm.
- [Bài 23 · Sắp xếp nổi bọt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-17) — Giống như bọt khí nổi lên mặt nước, sau mỗi lượt, số lớn nhất trong phần chưa sắp xếp sẽ “nổi” về cuối dãy.
- [Bài 24 · Tìm kiếm nhị phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-18) — Nếu dãy đã được sắp tăng dần, một lần nhìn vào phần tử giữa có thể loại bỏ khoảng một nửa vùng tìm kiếm.
- [Bài 25 · Sắp xếp trộn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-49) — Merge sort chia đôi dãy rồi ghép hai dãy con đã sắp bằng cách lần lượt lấy phần tử nhỏ hơn ở đầu mỗi dãy.
- [Bài 26 · Sắp xếp nhanh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-50) — Quicksort đặt phần tử chốt vào đúng vị trí rồi xử lý hai phần độc lập ở hai bên.
- [Bài 27 · Chọn hoạt động tham lam](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-19) — Một phòng học có nhiều yêu cầu đặt chỗ. Làm sao chọn được nhiều buổi nhất mà thời gian không chồng nhau?
- [Bài 28 · Quy hoạch động đổi tiền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-20) — Để đổi một số tiền bằng ít đồng nhất, ta lưu lời giải của từng số tiền nhỏ hơn rồi dùng lại chúng.

## 5. Trí tuệ nhân tạo · 7 bài

- [Bài 29 · Tác tử và hành động](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-21) — Một tác tử quan sát môi trường rồi chọn hành động. Với robot trong mê cung, trước tiên phải biết nó được phép bước tới đâu.
- [Bài 30 · Tìm theo chiều rộng (BFS)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-22) — Giống gợn sóng lan ra quanh một điểm, BFS xét hết các ô gần trước khi chuyển sang lớp xa hơn.
- [Bài 31 · Tìm theo chiều sâu (DFS)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-23) — DFS đi theo một nhánh cho đến khi gặp đích hoặc hết lối mới. Khi gặp ngõ cụt, thuật toán lùi lại để thử hướng khác.
- [Bài 32 · A* và ước lượng khoảng cách](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-24) — Để tìm đường, A* cân nhắc cả quãng đã đi và quãng dự đoán còn lại. Robot chọn ô có tổng chi phí ước tính nhỏ nhất.
- [Bài 33 · Minimax trong trò chơi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-25) — Bạn muốn đạt điểm cao, còn đối thủ muốn hạ điểm của bạn. Minimax tính ngược từ kết quả cuối để tìm nước đi bảo đảm nhất.
- [Bài 34 · Quyết định Markov và Bellman](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-42) — Robot lấy ngay 4 điểm hay thử giành 10 điểm? Nếu thử thất bại, robot mất 1 điểm và phải quyết định lại.
- [Bài 35 · Thỏa mãn ràng buộc (CSP)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-43) — Bốn trạm vô tuyến dùng chung các kênh. Hai trạm nối với nhau không thể dùng cùng kênh. Cần ít nhất bao nhiêu kênh?

## 6. Máy học · 87 bài


### Nền tảng và đánh giá

- [Bài 36 · Đặc trưng, nhãn và chia tập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-26) — Biết diện tích căn hộ, ta có thể ước tính giá bán. Cần giữ lại vài căn để kiểm tra xem máy dự đoán tốt đến đâu.
- [Bài 37 · Hồi quy tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-27) — Một đường thẳng cho ta dự đoán ở mỗi giá trị đầu vào. Đoạn nối dọc từ đường tới điểm thật cho thấy độ lệch.
- [Bài 38 · Hạ gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-28) — Hãy tìm đáy đường cong sai số. Gradient cho biết chiều tăng nhanh của sai số, nên ta thử bước theo chiều ngược lại.
- [Bài 39 · K láng giềng gần nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-29) — Một điểm chưa có nhãn sẽ thuộc nhóm nào? Thuật toán k-NN hỏi những điểm ở gần nhất và chọn nhãn được nhiều phiếu nhất.
- [Bài 40 · Quá khớp và chọn mô hình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-30) — Một mô hình nhớ cả nhiễu trong dữ liệu học có thể mắc nhiều lỗi hơn trên mẫu mới. Hãy so sánh hai nhóm cột sai số.
- [Bài 41 · Kiểm định chéo K phần](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-85) — Một lần chia dữ liệu có thể cho kết quả quá lạc quan. K-fold cho từng mẫu làm dữ liệu xác thực đúng một lần.
- [Bài 42 · Ma trận nhầm lẫn và ROC–AUC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-86) — Hạ ngưỡng phát hiện thường tìm thêm ca dương nhưng cũng làm tăng báo động giả. Đường ROC ghi lại sự đánh đổi này.

### Tiền xử lý và chọn mô hình

- [Bài 43 · Điền khuyết và chuẩn hóa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-125) — Một cảm biến mất một lần đo. Dùng dữ liệu huấn luyện để điền ô trống và đổi đơn vị trước khi dự đoán.
- [Bài 44 · Chọn biến bằng kiểm định χ²](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-126) — Một từ xuất hiện thường xuyên hơn trong thư rác. So sánh số đếm quan sát với số đếm kỳ vọng nếu từ và nhãn độc lập.
- [Bài 45 · Tạo mẫu thiểu số với SMOTE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-127) — Tạo thêm một quan sát trong đoạn nối hai điểm thiểu số. Vị trí láng giềng quyết định vùng được bổ sung.
- [Bài 46 · Tìm kiếm lưới với Grid Search](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-128) — Chọn mức phạt Ridge bằng dự đoán trên mẫu chưa tham gia khớp. Mỗi cột là một ứng viên, mỗi hàng là một nếp.
- [Bài 47 · Hiệu chuẩn bằng hồi quy đẳng điệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-129) — Điểm càng cao cần đi kèm xác suất không giảm. Gộp các nhóm lân cận đang vi phạm thứ tự này.

### Hồi quy, tối ưu và bất định

- [Bài 48 · Bình phương tối thiểu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-51) — Giảm tổng bình phương phần dư. Điểm có x lớn ảnh hưởng mạnh đến độ dốc.
- [Bài 49 · Hồi quy tuyến tính bội](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-101) — Hai đầu vào cùng giải thích một đầu ra. Thử đổi một quan sát ở góc và nhìn mặt phẳng dự đoán nghiêng theo cả hai hướng.
- [Bài 50 · Hồi quy Ridge](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-52) — Phạt độ lớn bình phương của hệ số để giảm phương sai, chấp nhận một phần độ chệch.
- [Bài 51 · Hồi quy Lasso](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-53) — Chuẩn L1 có thể đưa hệ số về đúng 0, phù hợp khi giả thiết chỉ vài đặc trưng hữu ích.
- [Bài 52 · Elastic Net](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-54) — Kết hợp khả năng chọn biến của Lasso và co hệ số của Ridge.
- [Bài 53 · Hồi quy đa thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-55) — Bổ sung x² để khớp độ cong. Hàm phi tuyến theo x nhưng vẫn tuyến tính theo các hệ số.
- [Bài 54 · Hồi quy Huber](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-56) — Giới hạn ảnh hưởng của phần dư lớn bằng cách chuyển từ mất mát bậc hai sang tuyến tính.
- [Bài 55 · Hồi quy phân vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-102) — Khi báo thời gian chờ, dự đoán quá thấp có thể đắt hơn dự đoán quá cao. Phân vị τ cho phép đặt hai mức phạt khác nhau.
- [Bài 56 · Hồi quy Poisson](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-103) — Cần dự đoán số cuộc gọi trong một ca trực ngắn. Tách tốc độ gọi mỗi giờ khỏi thời lượng quan sát để so sánh các ca.
- [Bài 57 · Hồi quy bền vững RANSAC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-104) — Một cảm biến đôi khi báo sai rất xa. RANSAC thử các đường qua hai điểm rồi tìm đường được nhiều quan sát ủng hộ.
- [Bài 58 · Hồi quy véc-tơ hỗ trợ SVR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-105) — Một độ lệch nhỏ có thể chấp nhận được. SVR đặt một dải dung sai quanh đường dự đoán và chỉ phạt phần vượt ra ngoài.
- [Bài 59 · Hồi quy k láng giềng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-106) — Muốn dự đoán một giá trị liên tục, ta có thể lấy trung bình nhãn của những mẫu gần nhất thay vì bỏ phiếu theo lớp.
- [Bài 60 · Hạ gradient ngẫu nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-87) — SGD cập nhật tham số từ từng mẫu, thay vì chờ tính hết gradient của toàn bộ tập học.
- [Bài 61 · Hồi quy Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-88) — Cập nhật cả phân phối của hệ số sau mỗi lần quan sát để theo dõi độ bất định.
- [Bài 62 · Hồi quy quá trình Gaussian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-96) — Hồi quy quá trình Gaussian cho cả dự đoán trung bình và độ bất định tại từng điểm. Dữ liệu gần đó giúp thu hẹp khoảng dự đoán.

### Phân loại và biên quyết định

- [Bài 63 · Hồi quy logistic](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-57) — Biến điểm tuyến tính thành xác suất và tối thiểu hóa entropy chéo nhị phân.
- [Bài 64 · Softmax đa lớp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-107) — Ba lớp cùng cạnh tranh cho một mẫu. Softmax biến ba điểm số thành xác suất có tổng bằng 1 rồi dùng nhãn thật để sửa trọng số.
- [Bài 65 · Perceptron](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-58) — Sửa vectơ trọng số mỗi khi mẫu nằm sai phía biên tuyến tính hoặc đúng trên biên.
- [Bài 66 · SVM tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-59) — Tìm siêu phẳng có lề lớn bằng mất mát bản lề và phạt chuẩn trọng số.
- [Bài 67 · SVM với nhân RBF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-60) — Thay tích vô hướng bằng độ tương tự Gaussian để tạo đường phân chia phi tuyến.
- [Bài 68 · Phân biệt tuyến tính LDA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-61) — Giả sử hai lớp Gaussian dùng chung ma trận hiệp phương sai. Hiệu hai điểm log tạo biên tuyến tính.
- [Bài 69 · Phân biệt bậc hai QDA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-62) — Cho mỗi lớp một ma trận hiệp phương sai riêng để mô hình hóa đám mây khác hình dạng.
- [Bài 70 · Naive Bayes Gaussian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-63) — Tách mật độ mỗi lớp thành tích các mật độ một chiều theo giả thiết độc lập có điều kiện.
- [Bài 71 · Naive Bayes đa thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-64) — Bộ lọc thư rác có thể dùng tần suất từ để tính tỉ số xác suất giữa hai lớp.
- [Bài 72 · Bayes Bernoulli](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-108) — Một từ không có mặt cũng là bằng chứng. Bayes Bernoulli dùng cả sự xuất hiện lẫn sự vắng mặt để phân loại thư.

### Cây quyết định và học tổ hợp

- [Bài 73 · CART và chỉ số Gini](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-65) — Tìm một ngưỡng nhị phân làm độ hỗn tạp có trọng số của hai nút con nhỏ nhất.
- [Bài 74 · ID3 và entropy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-66) — Đo lượng thông tin thu được sau khi chọn một thuộc tính nhị phân.
- [Bài 75 · Bagging](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-67) — Lấy mẫu có hoàn lại nhiều lần, học các cây riêng rồi bỏ phiếu để giảm phương sai.
- [Bài 76 · Rừng ngẫu nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-68) — Random Forest kết hợp lấy mẫu có hoàn lại với chọn ngẫu nhiên tập đặc trưng tại nút.
- [Bài 77 · AdaBoost](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-69) — Tăng trọng số các quan sát bị phân loại sai để cây tiếp theo tập trung vào chúng.
- [Bài 78 · Gradient Boosting](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-70) — Học từng cây trên phần dư của mô hình hiện tại để giảm lỗi bình phương.
- [Bài 79 · XGBoost và độ lợi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-71) — Dùng đạo hàm bậc hai của hàm mất mát để ước lượng giá trị lá có phạt L2.
- [Bài 80 · LightGBM và tăng trưởng theo lá](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-98) — Mỗi lần tách, LightGBM ưu tiên lá có độ lợi lớn nhất trên toàn cây. Thử nguyên tắc này với một đặc trưng đã chia khoảng.
- [Bài 81 · CatBoost và mã hóa có thứ tự](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-99) — Mã hóa một nhóm bằng nhãn trung bình có thể vô tình tiết lộ chính nhãn đang dự đoán. CatBoost dùng thứ tự mẫu để tránh lỗi này.
- [Bài 82 · Stacking và dự đoán ngoài mẫu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-100) — Hai mô hình cơ sở cùng dự đoán một mục tiêu. Học cách phối hợp chúng từ những dự đoán ngoài tập huấn luyện của từng lượt.

### Phân cụm và ước lượng mật độ

- [Bài 83 · K-means](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-72) — Tối thiểu hóa tổng bình phương khoảng cách đến tâm gần nhất bằng cách luân phiên gán và cập nhật.
- [Bài 84 · Khởi tạo K-means++](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-92) — Hai tâm ban đầu quá gần nhau có thể làm K-means khó tìm được cụm tốt. K-means++ ưu tiên những điểm còn ở xa các tâm.
- [Bài 85 · K-medoids với PAM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-91) — Nếu phải chọn hai điểm giao hàng ngay tại nhà khách, vị trí trung bình có thể không hợp lệ. Medoid luôn là một mẫu có thật.
- [Bài 86 · Phân cụm mờ Fuzzy C-means](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-109) — Một điểm ở giữa hai cụm có thể thuộc cả hai ở những mức khác nhau. Cột hai màu cho thấy hai mức thuộc cộng lại bằng 1.
- [Bài 87 · Cây đặc trưng cụm BIRCH](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-110) — Làm sao gom dữ liệu đến liên tục khi không thể giữ mọi mẫu? Một bộ ba số đủ để cập nhật tâm và bán kính của một cụm.
- [Bài 88 · DBSCAN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-73) — Xác định vùng dày đặc bằng bán kính ε và số láng giềng tối thiểu, cho phép điểm nhiễu.
- [Bài 89 · Thứ tự mật độ OPTICS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-111) — Các thung lũng trên biểu đồ tiếp cận cho thấy những vùng điểm dày. OPTICS cho phép thử nhiều độ cao cắt trên cùng một thứ tự.
- [Bài 90 · Phân cụm phân cấp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-74) — Bắt đầu từ các cụm đơn và gộp hai cụm có khoảng cách liên kết đơn nhỏ nhất.
- [Bài 91 · Hỗn hợp Gaussian và EM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-75) — Mỗi mẫu có xác suất thuộc từng thành phần Gaussian. EM luân phiên ước lượng trách nhiệm và tham số.
- [Bài 92 · Mean Shift](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-76) — Đưa một điểm dò về đỉnh mật độ bằng cách lặp trung bình có trọng số theo khoảng cách.
- [Bài 93 · Ước lượng mật độ hạt nhân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-112) — Đặt một đường chuông trên mỗi quan sát. Khi cộng và chuẩn hóa các đường này, ta có một ước lượng mật độ liên tục.
- [Bài 94 · Phân cụm phổ trên đồ thị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-93) — Hai nhóm đỉnh có thể nằm gần nhau nhưng chỉ nối bằng một cạnh yếu. Phổ của ma trận Laplace giúp tìm ra ranh giới đó.

### Giảm chiều và phân rã ma trận

- [Bài 95 · Thành phần chính PCA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-77) — Chọn một trục để biểu diễn đám mây hai chiều bằng một tọa độ mỗi mẫu. PCA tìm hướng giữ phương sai lớn nhất.
- [Bài 96 · Phân rã giá trị kỳ dị SVD](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-78) — Một ma trận biến đường tròn đơn vị thành elip. Hai bán trục tiết lộ mức kéo giãn theo các phương đặc biệt.
- [Bài 97 · Phân rã không âm NMF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-79) — Một ma trận cường độ không âm có thể xấp xỉ bằng tổng các thành phần không âm. Mỗi thành phần chỉ cộng tín hiệu vào mẫu.
- [Bài 98 · Lân cận và t-SNE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-80) — t-SNE đặt các mẫu nhiều chiều lên bản đồ hai chiều bằng cách cố giữ những cặp có mức tương đồng cao ở gần nhau.
- [Bài 99 · PCA hạt nhân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-95) — PCA hạt nhân tìm thành phần chính trong không gian đặc trưng phi tuyến chỉ từ những độ tương đồng giữa các mẫu.
- [Bài 100 · Tách nguồn bằng FastICA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-97) — Hai cảm biến thu các hỗn hợp khác nhau của hai nguồn độc lập. ICA tìm hướng chiếu có thể tách riêng từng tín hiệu.
- [Bài 101 · Khôi phục tọa độ bằng MDS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-113) — Cho khoảng cách giữa bốn góc sân nhưng chưa biết tọa độ. MDS cổ điển dựng lại hình từ ma trận khoảng cách.
- [Bài 102 · Khoảng cách dọc mặt với Isomap](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-114) — Hai đầu chữ U ở gần nhau trong không gian nhưng cách xa nếu đi theo đường cong. Isomap thay khoảng cách thẳng bằng độ dài đường đi.
- [Bài 103 · Nhúng tuyến tính cục bộ LLE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-115) — Nếu mỗi mẫu được dựng lại từ vài láng giềng, ta có thể tìm tọa độ mới sao cho các trọng số dựng lại ấy vẫn phù hợp.

### Bất thường, gợi ý và luật kết hợp

- [Bài 104 · Ngoại lệ cục bộ với LOF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-81) — Một điểm có thể nằm xa trung tâm mà vẫn thuộc một cụm dày. LOF so sánh mật độ tại điểm đó với mật độ của các láng giềng.
- [Bài 105 · Rừng cô lập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-82) — Một điểm nằm tách biệt thường dễ bị cô lập bằng ít nhát cắt ngẫu nhiên. Rừng cô lập lấy trung bình độ sâu trên nhiều cây.
- [Bài 106 · Phân rã ma trận gợi ý](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-83) — Mai đã chấm điểm hai phim. Có thể dự đoán hai ô còn thiếu từ cách những người khác chấm các phim này không?
- [Bài 107 · Gợi ý theo độ giống giữa phim](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-116) — Mai chưa xem phim D. Dùng đánh giá của những người đã xem cả bốn phim để đo xem D giống các phim A, B, C đến đâu.
- [Bài 108 · Luật kết hợp với Apriori](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-84) — Hai mặt hàng thường bán cùng nhau. Liệu một mặt hàng có thực sự xuất hiện nhiều hơn khi người mua đã chọn mặt hàng kia?
- [Bài 109 · Khai phá mẫu với FP-growth](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-94) — Khi nhiều giỏ có chung phần đầu, một cây tiền tố có thể lưu số lần xuất hiện và giúp tìm tập phổ biến mà không sinh toàn bộ ứng viên.

### Học bán giám sát và giải thích mô hình

- [Bài 110 · Lan truyền nhãn trên đồ thị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-130) — Hai đầu đường đi đã biết lớp. Các nút ở giữa trao đổi xác suất qua cạnh, với trọng số thể hiện độ tương đồng.
- [Bài 111 · Tầm quan trọng qua hoán vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-131) — Phá liên hệ giữa một cột và nhãn trong tập đánh giá. Mức tăng sai số cho biết mô hình dựa vào cột đó đến đâu.
- [Bài 112 · Giải thích dự đoán với SHAP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-132) — Chia chênh lệch của một dự đoán cho hai đặc trưng khi chúng tương tác. Thử thêm từng biến theo cả hai thứ tự.

### Mô hình chuỗi và trạng thái ẩn

- [Bài 113 · Thuật toán Forward cho HMM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-117) — Bạn chỉ thấy người đi đường mang ô hay không. Dưới một mô hình thời tiết đã biết, chuỗi quan sát đó có xác suất bao nhiêu?
- [Bài 114 · Giải mã Viterbi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-118) — Chuỗi thời tiết nào giải thích tốt nhất ba lần quan sát? Viterbi lưu đường có xác suất cao nhất đến mỗi trạng thái.
- [Bài 115 · Ước lượng Baum–Welch](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-119) — Không có nhãn thời tiết thật, có thể học xác suất chuyển từ dữ liệu mang ô không? Baum–Welch dùng số đếm kỳ vọng.
- [Bài 116 · Bộ lọc Kalman một chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-120) — Một cảm biến đo vị trí có nhiễu. Kalman kết hợp dự báo và số đo, dành trọng số cao hơn cho nguồn có độ bất định thấp hơn.

### Học tăng cường

- [Bài 117 · Khám phá với UCB1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-121) — Ba máy cho phần thưởng 0 hoặc 1. Nên chọn máy có kết quả tốt hay máy ít được thử? UCB1 cộng một khoản thưởng cho độ bất định.
- [Bài 118 · Học giá trị với TD(0)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-122) — TD(0) học giá trị của một trạng thái sau mỗi lần chuyển. Mục tiêu dùng phần thưởng vừa nhận và ước lượng tại trạng thái kế tiếp.
- [Bài 119 · Đánh giá bằng Monte Carlo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-123) — Sau khi kết thúc một ván, ta biết chính xác các phần thưởng đã nhận. Monte Carlo dùng tổng thưởng từ mỗi lần ghé để học giá trị.
- [Bài 120 · Q-learning](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-89) — Robot có thể thử một lối đi tệ nhưng vẫn học cách định giá lựa chọn tốt nhất. Q-learning tách hành vi khám phá khỏi mục tiêu học.
- [Bài 121 · SARSA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-90) — Nếu robot vẫn thỉnh thoảng chọn nhánh nguy hiểm, giá trị đường dẫn đến ngã rẽ sẽ ra sao? SARSA học từ hành động thật sự được chọn.
- [Bài 122 · Gradient chính sách REINFORCE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-124) — Học trực tiếp xác suất chọn hành động. Sau một ván, REINFORCE điều chỉnh chính sách bằng tổng thưởng và đạo hàm log xác suất.

## 7. Học sâu · 58 bài


### Nơ-ron và mạng truyền thẳng

- [Bài 123 · Nơ-ron và tổng có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-31) — Một nơ-ron kết hợp nhiều tín hiệu. Trọng số âm làm giảm tổng khi đầu vào dương, trọng số dương làm tăng tổng.
- [Bài 124 · Hàm kích hoạt ReLU](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-32) — ReLU giữ nguyên số dương và đưa mọi số âm về 0. Điểm gấp ở gốc giúp mạng biểu diễn các quan hệ phi tuyến.
- [Bài 125 · Sigmoid, tanh, Leaky ReLU và SiLU](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-163) — Một tín hiệu đi qua hàm kích hoạt. Độ dốc tại chính điểm đó quyết định phần gradient được truyền ngược.
- [Bài 126 · Lan truyền xuôi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-33) — Cùng một đầu vào đi qua hai nhánh khác nhau. Mỗi nơ-ron ẩn dùng ReLU rồi chuyển kết quả tới nút cộng cuối cùng.
- [Bài 127 · Entropy chéo và làm trơn nhãn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-164) — Một mạng phân ba lớp tạo ba điểm số. Nhìn xác suất thay đổi và kiểm tra đạo hàm của mất mát theo từng điểm.
- [Bài 128 · Lan truyền ngược](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-34) — Dự đoán sai bao nhiêu và do trọng số nào? Lan truyền ngược lần theo các phép tính để đo độ nhạy của sai số với từng trọng số.
- [Bài 129 · Mạng MLP học XOR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-165) — Hai nơ-ron ẩn ReLU biến đổi bốn đỉnh hình vuông. Học trọng số đầu ra bằng toàn bộ bảng chân trị.

### Khởi tạo, chuẩn hóa và điều chuẩn

- [Bài 130 · Khởi tạo Xavier và He](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-166) — Vì sao một mạng sâu mất tín hiệu trước cả lần học đầu tiên? Thử truyền mômen bậc hai qua sáu lớp có cùng chiều rộng.
- [Bài 131 · Chuẩn hóa theo lô BatchNorm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-167) — Cùng một kênh của bốn mẫu được chuẩn hóa khi học. Khi dự đoán, mạng dùng thống kê đã lưu.
- [Bài 132 · LayerNorm và RMSNorm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-168) — Chuẩn hóa bốn đặc trưng của một token. So sánh tác động của việc trừ trung bình trong các khối Transformer.
- [Bài 133 · Điều chuẩn với Dropout](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-45) — Trong lúc học, Dropout tạm tắt một số kích hoạt. Mạng phải học cách dự đoán khi không thể luôn dựa vào một nhánh.

### Tối ưu và ổn định huấn luyện

- [Bài 134 · Momentum và Nesterov](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-169) — Quả cầu tích lũy vận tốc qua mỗi lần cập nhật. Nesterov đo độ dốc sau một bước nhìn trước.
- [Bài 135 · AdaGrad và RMSProp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-170) — Những bước dốc lớn trong quá khứ ảnh hưởng đến bước hiện tại như thế nào? So sánh hai cách ghi nhớ bình phương gradient.
- [Bài 136 · Tối ưu bằng Adam](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-44) — Adam ước lượng cả hướng và độ lớn của gradient. Nhờ đó mỗi tham số có một độ dài bước cập nhật riêng.
- [Bài 137 · AdamW và suy giảm trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-171) — AdamW co trọng số riêng với bước đi thích nghi. So sánh λ = 0 và λ > 0 trên cùng hàm mục tiêu.
- [Bài 138 · Cắt theo chuẩn gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-172) — Một gradient lớn có thể làm bước cập nhật vượt xa vùng đang học. Giữ hướng và giới hạn độ dài bằng cùng một hệ số.
- [Bài 139 · Warmup và lịch cosine](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-173) — Điều chỉnh tốc độ học theo bước tối ưu. Một đoạn tăng tuyến tính nối với nửa chu kỳ cosine.

### Tích chập và thị giác máy tính

- [Bài 140 · Tích chập và phân loại ảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-35) — Máy nhìn chữ số qua các ô ảnh. Một bộ lọc trượt trên ảnh, tìm nét ngang rồi chuyển kết quả cho tầng phân loại.
- [Bài 141 · Bước trượt, đệm và độ giãn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-133) — Cùng chín trọng số nhưng bộ lọc có thể nhìn xa hơn hoặc đi nhanh hơn. Hãy phân biệt khoảng cách lấy mẫu với bước dịch cả cửa sổ.
- [Bài 142 · Gộp cực đại và trung bình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-134) — Lớp gộp rút gọn bản đồ đặc trưng. Phép gộp cũng quyết định vị trí nhận gradient khi huấn luyện.
- [Bài 143 · Gradient của bộ lọc tích chập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-135) — Một trọng số được dùng tại nhiều vị trí ảnh. Khi học, mỗi vị trí gửi về một phần gradient để cùng sửa trọng số đó.
- [Bài 144 · Xếp tầng CNN từ LeNet đến VGG](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-136) — Thay một nhân 5×5 bằng hai tầng 3×3 ảnh hưởng thế nào đến số tham số, vùng tiếp nhận và kích thước đầu ra?
- [Bài 145 · Đường tắt trong ResNet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-137) — Đường tắt cộng trực tiếp đầu vào vào đầu ra của nhánh học. Khi truyền ngược, chính phép cộng này tạo thêm một đường cho gradient.
- [Bài 146 · Inception và tích chập 1×1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-138) — Đưa cùng một bản đồ qua bốn nhánh song song. Nhân 1×1 có thể giảm số kênh trước phép lọc 3×3 hoặc 5×5 đắt hơn.
- [Bài 147 · Tách tích chập kiểu MobileNet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-139) — Tách phép lọc không gian khỏi việc trộn kênh có thể giảm mạnh chi phí. So sánh hai cách xử lý cùng bản đồ 14×14.
- [Bài 148 · U-Net và phân đoạn ảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-140) — Dự đoán lớp cho từng điểm ảnh cần cả ngữ cảnh lẫn vị trí. U-Net ghép thông tin chi tiết từ nhánh mã hóa vào nhánh giải mã.
- [Bài 149 · YOLO, IoU và lọc hộp trùng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-141) — Một vật có thể được dự đoán bởi nhiều hộp. Hãy kéo một hộp qua vật bên cạnh để thấy khi nào thuật toán NMS loại một phát hiện.
- [Bài 150 · Vision Transformer](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-142) — Thay vì đọc từng điểm ảnh, Vision Transformer chia ảnh thành mảnh rồi xử lý như một chuỗi. Kích thước mảnh quyết định chi phí chú ý.

### Mạng hồi tiếp và chuỗi

- [Bài 151 · RNN và hàm tanh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-143) — Một cảm biến gửi ba số. Sau lần đọc cuối, mạng còn giữ được bao nhiêu thông tin từ lần đầu?
- [Bài 152 · Lan truyền ngược theo thời gian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-144) — Một trọng số được dùng ba lần. Khi cập nhật nó, ta cộng những đạo hàm nào từ quá khứ?
- [Bài 153 · GRU và hai cổng nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-145) — Một ô GRU có thể giữ nguyên ký ức cũ nhưng đồng thời thử một nội dung thay thế. Hai cổng phối hợp ra sao?
- [Bài 154 · Bộ nhớ của LSTM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-46) — Mạng hồi tiếp xử lý chuỗi theo thời gian. LSTM tách bộ nhớ bên trong khỏi tín hiệu gửi tới bước tiếp theo.
- [Bài 155 · RNN hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-146) — Để gán nhãn cho một từ ở giữa câu, ta có thể đọc cả phần trước lẫn phần sau. Điều này thay đổi dự đoán thế nào?
- [Bài 156 · Seq2Seq với attention](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-147) — Mỗi lần sinh một từ, bộ giải mã nhìn lại câu nguồn. Từ nào của câu nguồn đóng góp nhiều nhất cho lần sinh kế tiếp?

### Biểu diễn từ và Transformer

- [Bài 157 · Word2Vec và lấy mẫu âm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-148) — Với từ trung tâm “đọc”, ta muốn kéo “sách” lại gần và giảm điểm của hai từ nhiễu. Một bước học đổi các vectơ ra sao?
- [Bài 158 · Attention trong Transformer](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-47) — Mỗi vị trí trong chuỗi có thể tổng hợp tín hiệu từ nhiều vị trí khác. Attention dùng độ tương đồng để phân bổ trọng số.
- [Bài 159 · Mã hóa vị trí xoay RoPE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-149) — Hai từ cùng dịch sang phải ba vị trí. Vì sao tích vô hướng giữa truy vấn và khóa vẫn giữ nguyên?
- [Bài 160 · Attention đa đầu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-150) — Hai đầu đọc cùng ba token nhưng chú ý tới các vị trí khác nhau. Phép chiếu nào tạo ra khác biệt này?
- [Bài 161 · BERT và dự đoán từ bị che](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-151) — Trong câu “tôi [MASK] nhạc”, bộ mã hóa có thể dùng thông tin cả bên trái và bên phải để khôi phục từ bị che.
- [Bài 162 · GPT và giải mã nhân quả](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-152) — GPT dự báo từ kế tiếp mà không đọc trước đáp án. Mặt nạ tam giác chặn những đường truyền nào trong mỗi lớp?

### Tinh chỉnh và giải mã ngôn ngữ

- [Bài 163 · Tinh chỉnh hạng thấp LoRA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-174) — Một ma trận lớn giữ nguyên. Nhánh phụ đi qua một nút thắt nhỏ để điều chỉnh đầu ra với ít tham số hơn.
- [Bài 164 · Chưng cất tri thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-175) — Mạng nhỏ học cả quan hệ giữa những lớp sai từ một mạng lớn. Nhiệt độ T làm mềm phân phối của hai mạng.
- [Bài 165 · Định tuyến chuyên gia MoE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-176) — Bộ định tuyến chọn một hoặc hai mạng con cho mỗi token. Theo dõi các đường được bật và cách các đầu ra được trộn.
- [Bài 166 · Lấy mẫu token với top-k và top-p](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-179) — Một mô hình ngôn ngữ đưa ra năm logit. Thay đổi nhiệt độ và cách lọc để thấy token nào còn cơ hội xuất hiện.
- [Bài 167 · Giải mã chùm Beam Search](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-180) — Lựa chọn tốt nhất ngay lúc này có thể làm hỏng cả chuỗi. Giữ nhiều nhánh và so sánh xác suất của từng đường đi.

### Mô hình sinh và khuếch tán

- [Bài 168 · Mã tự động và tái tạo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-48) — Autoencoder học cách mã hóa dữ liệu rồi tái tạo đầu vào. Một lớp ẩn hẹp buộc mô hình giữ lại thông tin quan trọng.
- [Bài 169 · Mã hóa tự biến phân VAE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-153) — Một đầu vào có thể ứng với nhiều mã ẩn. VAE học cả vị trí lẫn độ phân tán của các mã, rồi lấy mẫu để tái tạo dữ liệu.
- [Bài 170 · Mạng đối sinh GAN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-154) — Bộ sinh tạo mẫu giả. Bộ phân biệt học cách nhận ra chúng. Quan sát điều gì xảy ra khi hai bên lần lượt cập nhật tham số.
- [Bài 171 · WGAN với phạt gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-155) — WGAN dùng một hàm chấm điểm thực. WGAN-GP kiểm soát độ dốc của hàm đó tại những điểm nằm giữa mẫu thật và giả.
- [Bài 172 · Luồng chuẩn hóa khả nghịch](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-156) — Khi kéo giãn một miền, mật độ xác suất tại đó giảm. Quan sát lưới bị biến dạng và dùng định thức để tính mật độ mới.
- [Bài 173 · DDPM và quá trình thêm nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-157) — Có thể chọn một mốc nhiễu và tạo ngay ảnh ở mốc đó. Ô vàng là điểm ảnh được dùng cho từng phép tính.
- [Bài 174 · DDPM và bước khử nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-158) — Mạng ước lượng phần nhiễu trong xₜ. Dùng dự đoán đó để tính trung bình bước ngược, rồi thêm đúng lượng nhiễu còn lại.

### Đồ thị và học biểu diễn

- [Bài 175 · Tích chập trên đồ thị GCN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-159) — Các đỉnh có số hàng xóm khác nhau. GCN dùng bậc của cả hai đầu cạnh để cân bằng thông tin truyền tới từng đỉnh.
- [Bài 176 · Chú ý trên đồ thị GAT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-160) — Cùng là hàng xóm nhưng mỗi đỉnh có thể đóng góp khác nhau. GAT học một hệ số chú ý cho từng liên kết đến đỉnh đích.
- [Bài 177 · Học tương phản SimCLR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-161) — Hai góc nhìn từ cùng ảnh phải gần nhau trên không gian biểu diễn. Mỗi góc nhìn còn được so với các ảnh khác trong lô.
- [Bài 178 · Ghép ảnh và chữ với CLIP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-162) — Mỗi ảnh có một mô tả đúng trong lô. CLIP học cả hai hướng, từ ảnh tìm chữ và từ chữ tìm ảnh.

### Học tăng cường sâu

- [Bài 179 · Mạng Q sâu DQN và Double DQN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-177) — Từ một chuyển tiếp đã lưu, dùng mạng trực tuyến và mạng đích để tính mục tiêu rồi cập nhật giá trị hành động vừa làm.
- [Bài 180 · Tối ưu chính sách PPO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-178) — Một hành động đã được lấy theo chính sách cũ. Thay đổi xác suất mới để xem phần nào của mục tiêu bị chặn.
