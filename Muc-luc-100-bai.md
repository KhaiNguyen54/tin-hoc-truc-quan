# Tin học trực quan · 100 bài thực hành 3D

Các liên kết trỏ tới bản HTML trong repo. Nếu học ngoại tuyến, mở Mo-phong.html và chọn bài theo số trong mục lục. Mỗi bài có hai trang gồm lý thuyết và thực hành.

## 1. Kiến trúc máy tính và hợp ngữ · 7 bài

- [Bài 01 · Bit và hệ nhị phân](public/index.html#lesson-1) — Tám công tắc chỉ có hai trạng thái bật và tắt. Làm sao chúng biểu diễn được 256 giá trị khác nhau?
- [Bài 02 · Chu trình thực thi lệnh](public/index.html#lesson-2) — Để cộng hai số, CPU phải tìm đúng lệnh trong bộ nhớ, hiểu lệnh rồi mới thực hiện phép tính.
- [Bài 03 · Thanh ghi và phép cộng](public/index.html#lesson-3) — Thanh ghi là chỗ giữ dữ liệu ngay trong CPU. Chỉ một lệnh ADD có thể đọc hai thanh ghi rồi ghi kết quả vào một thanh ghi khác.
- [Bài 04 · Đọc và ghi bộ nhớ](public/index.html#lesson-4) — Lệnh SW chép một từ 32 bit từ thanh ghi vào RAM. Lệnh LW đọc lại bốn byte liên tiếp thành một từ.
- [Bài 05 · Rẽ nhánh và vòng lặp](public/index.html#lesson-5) — Một vòng lặp có thể được tạo từ hai lệnh ngắn. Một lệnh trừ đi 1, một lệnh kiểm tra có nên quay lại.
- [Bài 06 · Đường ống lệnh và xung đột](public/index.html#lesson-6) — Năm tầng CPU có thể xử lý nhiều lệnh cùng lúc. Khi lệnh sau cần kết quả chưa sẵn sàng, đường ống phải tạm dừng.
- [Bài 07 · Ánh xạ bộ nhớ đệm](public/index.html#lesson-7) — Một cache nhỏ vẫn có thể giữ các dữ liệu thường dùng. Vì sao hai khối khác nhau lại đẩy nhau ra dù cache còn chỗ?

## 2. Hệ điều hành · 7 bài

- [Bài 08 · Trạng thái tiến trình](public/index.html#lesson-8) — Khi ứng dụng đọc một tệp từ ổ đĩa, CPU có thể xử lý công việc khác trong lúc đợi dữ liệu.
- [Bài 09 · Lập lịch vòng tròn](public/index.html#lesson-9) — Nếu chương trình chạy lâu, tiến trình khác phải đợi bao lâu? Round Robin giới hạn thời gian CPU dành cho mỗi lượt.
- [Bài 10 · Tranh chấp dữ liệu](public/index.html#lesson-10) — Hai luồng cùng tăng một biến đếm. Nếu cùng đọc giá trị cũ trước khi ghi, một lần tăng có thể bị mất.
- [Bài 11 · Bế tắc khi giữ khóa](public/index.html#lesson-11) — P1 và P2 cùng cần hai khóa. Nếu mỗi tiến trình giữ một khóa và chờ khóa kia, cả hai có thể đứng yên mãi.
- [Bài 12 · Phân trang bộ nhớ](public/index.html#lesson-12) — CPU dùng địa chỉ ảo. Bộ quản lý bộ nhớ tra bảng trang để tìm đúng vị trí dữ liệu trong RAM.
- [Bài 13 · Lập lịch theo thời gian còn lại](public/index.html#lesson-13) — Một việc ngắn vừa đến khi CPU đang xử lý việc dài. Có nên ngắt việc đang chạy để giảm thời gian chờ trung bình?
- [Bài 14 · Thuật toán thay trang](public/index.html#lesson-14) — Khi RAM đầy mà trang cần đọc chưa có mặt, hệ điều hành phải chọn một trang để thay. Thêm khung có luôn giảm lỗi trang?

## 3. Mạng máy tính · 7 bài

- [Bài 15 · Đóng gói dữ liệu](public/index.html#lesson-15) — Khi bạn tải một trang web, ai ghi địa chỉ lên dữ liệu? Mỗi tầng mạng thêm một phần thông tin để giao đúng nơi.
- [Bài 16 · Chuyển mạch Ethernet](public/index.html#lesson-16) — Một bộ chuyển mạch mới bật chưa biết máy nào nối với cổng nào. Nó học sơ đồ mạng bằng cách quan sát các khung đi qua.
- [Bài 17 · Địa chỉ IP và mạng con](public/index.html#lesson-17) — Hai máy có địa chỉ gần giống nhau có cần qua bộ định tuyến? Độ dài tiền tố cho biết bao nhiêu bit thuộc về phần mạng.
- [Bài 18 · Phân giải tên DNS](public/index.html#lesson-18) — Trình duyệt có tên miền nhưng cần địa chỉ IP để kết nối. Máy phân giải DNS tìm câu trả lời và có thể giữ lại để dùng lần sau.
- [Bài 19 · TCP và truyền lại](public/index.html#lesson-19) — Nếu một phần dữ liệu bị mất, TCP biết cần gửi lại phần nào nhờ số thứ tự byte và thông báo xác nhận ACK.
- [Bài 20 · Định tuyến với Dijkstra](public/index.html#lesson-20) — Các bộ định tuyến cùng biết sơ đồ liên kết. Từ A tới D, chặng nào nên đi trước để tổng chi phí tuyến nhỏ nhất?
- [Bài 21 · Cửa sổ tắc nghẽn TCP](public/index.html#lesson-21) — Gửi càng nhiều có luôn nhanh hơn? Cửa sổ tắc nghẽn cwnd giới hạn lượng dữ liệu đang trên đường mà chưa được xác nhận.

## 4. Thiết kế thuật toán · 7 bài

- [Bài 22 · Tìm kiếm tuyến tính](public/index.html#lesson-22) — Khi chưa biết dãy có thứ tự hay không, ta có thể kiểm tra từng phần tử cho đến khi tìm thấy giá trị cần tìm.
- [Bài 23 · Sắp xếp nổi bọt](public/index.html#lesson-23) — Giống như bọt khí nổi lên mặt nước, sau mỗi lượt, số lớn nhất trong phần chưa sắp xếp sẽ “nổi” về cuối dãy.
- [Bài 24 · Tìm kiếm nhị phân](public/index.html#lesson-24) — Nếu dãy đã được sắp tăng dần, một lần nhìn vào phần tử giữa có thể loại bỏ khoảng một nửa vùng tìm kiếm.
- [Bài 25 · Sắp xếp trộn](public/index.html#lesson-25) — Merge sort chia đôi dãy rồi ghép hai dãy con đã sắp bằng cách lần lượt lấy phần tử nhỏ hơn ở đầu mỗi dãy.
- [Bài 26 · Sắp xếp nhanh](public/index.html#lesson-26) — Quicksort đặt phần tử chốt vào đúng vị trí rồi xử lý hai phần độc lập ở hai bên.
- [Bài 27 · Chọn hoạt động tham lam](public/index.html#lesson-27) — Một phòng học có nhiều yêu cầu đặt chỗ. Làm sao chọn được nhiều buổi nhất mà thời gian không chồng nhau?
- [Bài 28 · Quy hoạch động đổi tiền](public/index.html#lesson-28) — Để đổi một số tiền bằng ít đồng nhất, ta lưu lời giải của từng số tiền nhỏ hơn rồi dùng lại chúng.

## 5. Trí tuệ nhân tạo · 7 bài

- [Bài 29 · Tác tử và hành động](public/index.html#lesson-29) — Một tác tử quan sát môi trường rồi chọn hành động. Với robot trong mê cung, trước tiên phải biết nó được phép bước tới đâu.
- [Bài 30 · Tìm theo chiều rộng (BFS)](public/index.html#lesson-30) — Giống gợn sóng lan ra quanh một điểm, BFS xét hết các ô gần trước khi chuyển sang lớp xa hơn.
- [Bài 31 · Tìm theo chiều sâu (DFS)](public/index.html#lesson-31) — DFS đi theo một nhánh cho đến khi gặp đích hoặc hết lối mới. Khi gặp ngõ cụt, thuật toán lùi lại để thử hướng khác.
- [Bài 32 · A* và ước lượng khoảng cách](public/index.html#lesson-32) — Để tìm đường, A* cân nhắc cả quãng đã đi và quãng dự đoán còn lại. Robot chọn ô có tổng chi phí ước tính nhỏ nhất.
- [Bài 33 · Minimax trong trò chơi](public/index.html#lesson-33) — Bạn muốn đạt điểm cao, còn đối thủ muốn hạ điểm của bạn. Minimax tính ngược từ kết quả cuối để tìm nước đi bảo đảm nhất.
- [Bài 34 · Quyết định Markov và Bellman](public/index.html#lesson-34) — Robot lấy ngay 4 điểm hay thử giành 10 điểm? Nếu thử thất bại, robot mất 1 điểm và phải quyết định lại.
- [Bài 35 · Thỏa mãn ràng buộc (CSP)](public/index.html#lesson-35) — Bốn trạm vô tuyến dùng chung các kênh. Hai trạm nối với nhau không thể dùng cùng kênh. Cần ít nhất bao nhiêu kênh?

## 6. Máy học · 55 bài

### Nền tảng và đánh giá

- [Bài 36 · Đặc trưng, nhãn và chia tập](public/index.html#lesson-36) — Biết diện tích căn hộ, ta có thể ước tính giá bán. Cần giữ lại vài căn để kiểm tra xem máy dự đoán tốt đến đâu.
- [Bài 37 · Hồi quy tuyến tính](public/index.html#lesson-37) — Một đường thẳng cho ta dự đoán ở mỗi giá trị đầu vào. Đoạn nối dọc từ đường tới điểm thật cho thấy độ lệch.
- [Bài 38 · Hạ gradient](public/index.html#lesson-38) — Hãy tìm đáy đường cong sai số. Gradient cho biết chiều tăng nhanh của sai số, nên ta thử bước theo chiều ngược lại.
- [Bài 39 · K láng giềng gần nhất](public/index.html#lesson-39) — Một điểm chưa có nhãn sẽ thuộc nhóm nào? Thuật toán k-NN hỏi những điểm ở gần nhất và chọn nhãn được nhiều phiếu nhất.
- [Bài 40 · Quá khớp và chọn mô hình](public/index.html#lesson-40) — Một mô hình nhớ cả nhiễu trong dữ liệu học có thể mắc nhiều lỗi hơn trên mẫu mới. Hãy so sánh hai nhóm cột sai số.
- [Bài 41 · Kiểm định chéo K phần](public/index.html#lesson-41) — Một lần chia dữ liệu có thể cho kết quả quá lạc quan. K-fold cho từng mẫu làm dữ liệu xác thực đúng một lần.
- [Bài 42 · Ma trận nhầm lẫn và ROC–AUC](public/index.html#lesson-42) — Hạ ngưỡng phát hiện thường tìm thêm ca dương nhưng cũng làm tăng báo động giả. Đường ROC ghi lại sự đánh đổi này.
### Hồi quy, tối ưu và bất định

- [Bài 43 · Bình phương tối thiểu](public/index.html#lesson-43) — Giảm tổng bình phương phần dư. Điểm có x lớn ảnh hưởng mạnh đến độ dốc.
- [Bài 44 · Hồi quy Ridge](public/index.html#lesson-44) — Phạt độ lớn bình phương của hệ số để giảm phương sai, chấp nhận một phần độ chệch.
- [Bài 45 · Hồi quy Lasso](public/index.html#lesson-45) — Chuẩn L1 có thể đưa hệ số về đúng 0, phù hợp khi giả thiết chỉ vài đặc trưng hữu ích.
- [Bài 46 · Elastic Net](public/index.html#lesson-46) — Kết hợp khả năng chọn biến của Lasso và co hệ số của Ridge.
- [Bài 47 · Hồi quy đa thức](public/index.html#lesson-47) — Bổ sung x² để khớp độ cong. Hàm phi tuyến theo x nhưng vẫn tuyến tính theo các hệ số.
- [Bài 48 · Hồi quy Huber](public/index.html#lesson-48) — Giới hạn ảnh hưởng của phần dư lớn bằng cách chuyển từ mất mát bậc hai sang tuyến tính.
- [Bài 49 · Hạ gradient ngẫu nhiên](public/index.html#lesson-49) — SGD cập nhật tham số từ từng mẫu, thay vì chờ tính hết gradient của toàn bộ tập học.
- [Bài 50 · Hồi quy Bayes](public/index.html#lesson-50) — Cập nhật cả phân phối của hệ số sau mỗi lần quan sát để theo dõi độ bất định.
- [Bài 51 · Hồi quy quá trình Gaussian](public/index.html#lesson-51) — Hồi quy quá trình Gaussian cho cả dự đoán trung bình và độ bất định tại từng điểm. Dữ liệu gần đó giúp thu hẹp khoảng dự đoán.
### Phân loại và biên quyết định

- [Bài 52 · Hồi quy logistic](public/index.html#lesson-52) — Biến điểm tuyến tính thành xác suất và tối thiểu hóa entropy chéo nhị phân.
- [Bài 53 · Perceptron](public/index.html#lesson-53) — Sửa vectơ trọng số mỗi khi mẫu nằm sai phía biên tuyến tính hoặc đúng trên biên.
- [Bài 54 · SVM tuyến tính](public/index.html#lesson-54) — Tìm siêu phẳng có lề lớn bằng mất mát bản lề và phạt chuẩn trọng số.
- [Bài 55 · SVM với nhân RBF](public/index.html#lesson-55) — Thay tích vô hướng bằng độ tương tự Gaussian để tạo đường phân chia phi tuyến.
- [Bài 56 · Phân biệt tuyến tính LDA](public/index.html#lesson-56) — Giả sử hai lớp Gaussian dùng chung ma trận hiệp phương sai. Hiệu hai điểm log tạo biên tuyến tính.
- [Bài 57 · Phân biệt bậc hai QDA](public/index.html#lesson-57) — Cho mỗi lớp một ma trận hiệp phương sai riêng để mô hình hóa đám mây khác hình dạng.
- [Bài 58 · Naive Bayes Gaussian](public/index.html#lesson-58) — Tách mật độ mỗi lớp thành tích các mật độ một chiều theo giả thiết độc lập có điều kiện.
- [Bài 59 · Naive Bayes đa thức](public/index.html#lesson-59) — Bộ lọc thư rác có thể dùng tần suất từ để tính tỉ số xác suất giữa hai lớp.
### Cây quyết định và học tổ hợp

- [Bài 60 · CART và chỉ số Gini](public/index.html#lesson-60) — Tìm một ngưỡng nhị phân làm độ hỗn tạp có trọng số của hai nút con nhỏ nhất.
- [Bài 61 · ID3 và entropy](public/index.html#lesson-61) — Đo lượng thông tin thu được sau khi chọn một thuộc tính nhị phân.
- [Bài 62 · Bagging](public/index.html#lesson-62) — Lấy mẫu có hoàn lại nhiều lần, học các cây riêng rồi bỏ phiếu để giảm phương sai.
- [Bài 63 · Rừng ngẫu nhiên](public/index.html#lesson-63) — Random Forest kết hợp lấy mẫu có hoàn lại với chọn ngẫu nhiên tập đặc trưng tại nút.
- [Bài 64 · AdaBoost](public/index.html#lesson-64) — Tăng trọng số các quan sát bị phân loại sai để cây tiếp theo tập trung vào chúng.
- [Bài 65 · Gradient Boosting](public/index.html#lesson-65) — Học từng cây trên phần dư của mô hình hiện tại để giảm lỗi bình phương.
- [Bài 66 · XGBoost và độ lợi](public/index.html#lesson-66) — Dùng đạo hàm bậc hai của hàm mất mát để ước lượng giá trị lá có phạt L2.
- [Bài 67 · LightGBM và tăng trưởng theo lá](public/index.html#lesson-67) — Mỗi lần tách, LightGBM ưu tiên lá có độ lợi lớn nhất trên toàn cây. Thử nguyên tắc này với một đặc trưng đã chia khoảng.
- [Bài 68 · CatBoost và mã hóa có thứ tự](public/index.html#lesson-68) — Mã hóa một nhóm bằng nhãn trung bình có thể vô tình tiết lộ chính nhãn đang dự đoán. CatBoost dùng thứ tự mẫu để tránh lỗi này.
- [Bài 69 · Stacking và dự đoán ngoài mẫu](public/index.html#lesson-69) — Hai mô hình cơ sở cùng dự đoán một mục tiêu. Học cách phối hợp chúng từ những dự đoán ngoài tập huấn luyện của từng lượt.
### Phân cụm và ước lượng mật độ

- [Bài 70 · K-means](public/index.html#lesson-70) — Tối thiểu hóa tổng bình phương khoảng cách đến tâm gần nhất bằng cách luân phiên gán và cập nhật.
- [Bài 71 · Khởi tạo K-means++](public/index.html#lesson-71) — Hai tâm ban đầu quá gần nhau có thể làm K-means khó tìm được cụm tốt. K-means++ ưu tiên những điểm còn ở xa các tâm.
- [Bài 72 · K-medoids với PAM](public/index.html#lesson-72) — Nếu phải chọn hai điểm giao hàng ngay tại nhà khách, vị trí trung bình có thể không hợp lệ. Medoid luôn là một mẫu có thật.
- [Bài 73 · DBSCAN](public/index.html#lesson-73) — Xác định vùng dày đặc bằng bán kính ε và số láng giềng tối thiểu, cho phép điểm nhiễu.
- [Bài 74 · Phân cụm phân cấp](public/index.html#lesson-74) — Bắt đầu từ các cụm đơn và gộp hai cụm có khoảng cách liên kết đơn nhỏ nhất.
- [Bài 75 · Hỗn hợp Gaussian và EM](public/index.html#lesson-75) — Mỗi mẫu có xác suất thuộc từng thành phần Gaussian. EM luân phiên ước lượng trách nhiệm và tham số.
- [Bài 76 · Mean Shift](public/index.html#lesson-76) — Đưa một điểm dò về đỉnh mật độ bằng cách lặp trung bình có trọng số theo khoảng cách.
- [Bài 77 · Phân cụm phổ trên đồ thị](public/index.html#lesson-77) — Hai nhóm đỉnh có thể nằm gần nhau nhưng chỉ nối bằng một cạnh yếu. Phổ của ma trận Laplace giúp tìm ra ranh giới đó.
### Giảm chiều và phân rã ma trận

- [Bài 78 · Thành phần chính PCA](public/index.html#lesson-78) — Chọn một trục để biểu diễn đám mây hai chiều bằng một tọa độ mỗi mẫu. PCA tìm hướng giữ phương sai lớn nhất.
- [Bài 79 · Phân rã giá trị kỳ dị SVD](public/index.html#lesson-79) — Một ma trận biến đường tròn đơn vị thành elip. Hai bán trục tiết lộ mức kéo giãn theo các phương đặc biệt.
- [Bài 80 · Phân rã không âm NMF](public/index.html#lesson-80) — Một ma trận cường độ không âm có thể xấp xỉ bằng tổng các thành phần không âm. Mỗi thành phần chỉ cộng tín hiệu vào mẫu.
- [Bài 81 · Lân cận và t-SNE](public/index.html#lesson-81) — t-SNE đặt các mẫu nhiều chiều lên bản đồ hai chiều bằng cách cố giữ những cặp có mức tương đồng cao ở gần nhau.
- [Bài 82 · PCA hạt nhân](public/index.html#lesson-82) — PCA hạt nhân tìm thành phần chính trong không gian đặc trưng phi tuyến chỉ từ những độ tương đồng giữa các mẫu.
- [Bài 83 · Tách nguồn bằng FastICA](public/index.html#lesson-83) — Hai cảm biến thu các hỗn hợp khác nhau của hai nguồn độc lập. ICA tìm hướng chiếu có thể tách riêng từng tín hiệu.
### Bất thường, gợi ý và luật kết hợp

- [Bài 84 · Ngoại lệ cục bộ với LOF](public/index.html#lesson-84) — Một điểm có thể nằm xa trung tâm mà vẫn thuộc một cụm dày. LOF so sánh mật độ tại điểm đó với mật độ của các láng giềng.
- [Bài 85 · Rừng cô lập](public/index.html#lesson-85) — Một điểm nằm tách biệt thường dễ bị cô lập bằng ít nhát cắt ngẫu nhiên. Rừng cô lập lấy trung bình độ sâu trên nhiều cây.
- [Bài 86 · Phân rã ma trận gợi ý](public/index.html#lesson-86) — Mai đã chấm điểm hai phim. Có thể dự đoán hai ô còn thiếu từ cách những người khác chấm các phim này không?
- [Bài 87 · Luật kết hợp với Apriori](public/index.html#lesson-87) — Hai mặt hàng thường bán cùng nhau. Liệu một mặt hàng có thực sự xuất hiện nhiều hơn khi người mua đã chọn mặt hàng kia?
- [Bài 88 · Khai phá mẫu với FP-growth](public/index.html#lesson-88) — Khi nhiều giỏ có chung phần đầu, một cây tiền tố có thể lưu số lần xuất hiện và giúp tìm tập phổ biến mà không sinh toàn bộ ứng viên.
### Học tăng cường

- [Bài 89 · Q-learning](public/index.html#lesson-89) — Robot có thể thử một lối đi tệ nhưng vẫn học cách định giá lựa chọn tốt nhất. Q-learning tách hành vi khám phá khỏi mục tiêu học.
- [Bài 90 · SARSA](public/index.html#lesson-90) — Nếu robot vẫn thỉnh thoảng chọn nhánh nguy hiểm, giá trị đường dẫn đến ngã rẽ sẽ ra sao? SARSA học từ hành động thật sự được chọn.

## 7. Học sâu · 10 bài

- [Bài 91 · Nơ-ron và tổng có trọng số](public/index.html#lesson-91) — Một nơ-ron kết hợp nhiều tín hiệu. Trọng số âm làm giảm tổng khi đầu vào dương, trọng số dương làm tăng tổng.
- [Bài 92 · Hàm kích hoạt ReLU](public/index.html#lesson-92) — ReLU giữ nguyên số dương và đưa mọi số âm về 0. Điểm gấp ở gốc giúp mạng biểu diễn các quan hệ phi tuyến.
- [Bài 93 · Lan truyền xuôi](public/index.html#lesson-93) — Cùng một đầu vào đi qua hai nhánh khác nhau. Mỗi nơ-ron ẩn dùng ReLU rồi chuyển kết quả tới nút cộng cuối cùng.
- [Bài 94 · Lan truyền ngược](public/index.html#lesson-94) — Dự đoán sai bao nhiêu và do trọng số nào? Lan truyền ngược lần theo các phép tính để đo độ nhạy của sai số với từng trọng số.
- [Bài 95 · Tích chập và phân loại ảnh](public/index.html#lesson-95) — Máy nhìn chữ số qua các ô ảnh. Một bộ lọc trượt trên ảnh, tìm nét ngang rồi chuyển kết quả cho tầng phân loại.
- [Bài 96 · Tối ưu bằng Adam](public/index.html#lesson-96) — Adam ước lượng cả hướng và độ lớn của gradient. Nhờ đó mỗi tham số có một độ dài bước cập nhật riêng.
- [Bài 97 · Điều chuẩn với Dropout](public/index.html#lesson-97) — Trong lúc học, Dropout tạm tắt một số kích hoạt. Mạng phải học cách dự đoán khi không thể luôn dựa vào một nhánh.
- [Bài 98 · Bộ nhớ của LSTM](public/index.html#lesson-98) — Mạng hồi quy xử lý chuỗi theo thời gian. LSTM tách bộ nhớ bên trong khỏi tín hiệu gửi tới bước tiếp theo.
- [Bài 99 · Attention trong Transformer](public/index.html#lesson-99) — Mỗi vị trí trong chuỗi có thể tổng hợp tín hiệu từ nhiều vị trí khác. Attention dùng độ tương đồng để phân bổ trọng số.
- [Bài 100 · Mã tự động và tái tạo](public/index.html#lesson-100) — Autoencoder học cách mã hóa dữ liệu rồi tái tạo đầu vào. Một lớp ẩn hẹp buộc mô hình giữ lại thông tin quan trọng.
