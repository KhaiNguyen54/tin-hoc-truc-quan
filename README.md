# Tin học trực quan · Phòng thí nghiệm 3D

Sách tiếng Việt có 7 môn và [427 bài](Muc-luc.md). [Mở sách](https://khainguyen54.github.io/tin-hoc-truc-quan/) · [Lộ trình 7 bài nhập môn mạng](https://khainguyen54.github.io/tin-hoc-truc-quan/#mang-nhap-mon) · [Bản HTML ngoại tuyến](https://khainguyen54.github.io/tin-hoc-truc-quan/Mo-phong.html).

## Học với sách

- Mục lục hỗ trợ tìm kiếm trong cả 7 môn. Dùng địa chỉ cố định `#bai-N` để chia sẻ. Các liên kết `#lesson-1` đến `#lesson-354` vẫn mở đúng bài cũ.
- Nhấn mũi tên dưới sách, dùng phím ← hoặc → hoặc vuốt ngang bên ngoài vùng mô phỏng. Trên điện thoại, nhấn Mô phỏng bên cạnh Ý tưởng để đến trang thực hành.
- Kéo nền để xoay, cuộn hoặc chụm hai ngón tay để thu phóng. Giữ Shift và kéo để dịch góc nhìn. Nhấn biểu tượng khối lập phương để đặt lại máy ảnh. Sau khi đặt tiêu điểm lên mô hình, dùng phím mũi tên để xoay, + và − để thu phóng, 0 để đặt lại.
- Xem hướng dẫn dưới mô hình. Vật thể có thể đổi tham số, đổi dữ liệu, di chuyển qua các bước hoặc cho phép xem một bộ phận. Vật thể trang trí giữ vị trí cố định. Kéo cột trong bài Sắp xếp nổi bọt sang ngang để đổi thứ tự hoặc kéo dọc để sửa giá trị. Trong bài SVM với nhân RBF, chạy huấn luyện rồi kéo điểm vàng để quan sát phân loại bằng nhân RBF.
- Nhấn kính lúp để mở phòng thí nghiệm lớn. Nút mũi tên vòng tròn tua lại với dữ liệu hiện tại. Dữ liệu mẫu khôi phục đầu vào gốc. Dấu trang và kết quả câu hỏi được lưu cục bộ nếu trình duyệt cho phép.
- [Hệ điều hành](https://khainguyen54.github.io/tin-hoc-truc-quan/#he-dieu-hanh-nhap-mon) có 80 bài trong 21 nhóm. Bắt đầu với 7 bài nhập môn, sau đó thử so sánh lập lịch CPU, lập lịch đĩa và thay trang.
- [Mạng máy tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-11) có 70 bài trong 17 nhóm. Chạm từ gạch chân để xem nghĩa. Mở **Lý thuyết & tính tay → Thử một thay đổi** để làm thí nghiệm.
- Câu hỏi dự đoán dùng ví dụ gốc. Các mô phỏng dùng dữ liệu nhỏ để tính lại bằng tay. Một số bài tập trung vào một bộ phận của phương pháp, chẳng hạn tăng trưởng theo lá của LightGBM, thống kê có thứ tự của CatBoost, một lượt cập nhật SVM hoặc tầng phân loại đặt tay cho ảnh nhỏ. Đây là các bài thực hành nguyên lý. Danh mục không bao trùm mọi biến thể nghiên cứu.

## Chương 4 · [Thiết kế thuật toán](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-271)

Có **67 bài trong 16 nhóm**. Mỗi bài có lý thuyết, công thức, ví dụ giải qua ba bước, phân tích thời gian và bộ nhớ phụ, câu hỏi dự đoán và mô phỏng 3D. Chọn **Lý thuyết & tính tay** rồi mở **Độ phức tạp** để đọc giả định và lập luận. Thẻ **Mô phỏng** cho phép nhảy thẳng tới phép tính. Mỗi nhóm có một đồ án riêng.

### So sánh 19 thuật toán sắp xếp

Tìm “sort” trong mục lục hoặc mở [Sắp xếp nổi bọt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-17). Vào **Lý thuyết & tính tay → Độ phức tạp**, chọn một dãy có khóa trùng rồi so sánh các hàng. Chọn tên thuật toán trong bảng để chạy đúng dãy đó. Với dãy riêng, nhập 5 số và nhấn **Nạp** trước khi so sánh. Kéo cột hoặc thẻ để đổi dữ liệu.

| Nhóm | Các bài | Thử nghiệm |
| --- | --- | --- |
| Cơ bản | Bubble, Bubble dừng sớm, Selection, Interchange, Insertion, Binary Insertion, Cocktail Shaker, Gnome | [So thứ tự hai khóa bằng nhau sau khi chọn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-232) |
| So sánh nâng cao | Shell, Comb, Heap, Merge, Natural Merge, Quick, Quick ba miền, Tree | [Theo dõi thao tác vun đống](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-236) hoặc [tách miền khóa bằng chốt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-244) |
| Phân phối | Counting, LSD Radix, Bucket | [Sắp theo hàng đơn vị rồi hàng chục](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-238) |

Bảng dùng dãy 5 khóa từ 1 đến 9 để mọi bài có cùng đầu vào. Riêng Radix nhận số đến 99. Các chữ A–E đánh dấu vị trí gốc. Đếm phép so giữa hai khóa và số lần ghi bản ghi, bao gồm ghi vào vùng đệm. Một lần đổi hai ô tính hai lần ghi. Phép xử lý chữ số và bảng tần suất có chi phí riêng. Không dùng hai bộ đếm để suy ra thời gian chạy thực tế.

### Các hướng thiết kế khác

| Nội dung | Thử nghiệm |
| --- | --- |
| Phân tích, tìm kiếm, xử lý dãy và chia để trị | [Đổi hệ số trong cây truy hồi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-272), [tìm hạng k](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-277), [đếm nghịch thế](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-279) |
| Tham lam, quy hoạch động, quay lui và nhánh cận | So [ba lô phân số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-268), [ba lô 0/1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-259) và [cắt nhánh theo cận](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-282) |
| Duyệt đồ thị, đường ngắn nhất, cây khung, luồng và ghép cặp | [Thử chu trình âm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-251), [tạo cây khung](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-254), [đối chiếu luồng và lát cắt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-256) |
| Xử lý chuỗi và hình học | [Khớp mẫu KMP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-285), [kéo điểm để đổi bao lồi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-287) |

## Chương 5 · [Trí tuệ nhân tạo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-21)

Chương có **58 bài trong 11 nhóm**. Mở **Lý thuyết & tính tay** để xem giả định, công thức hoặc quy tắc suy luận và ví dụ giải qua ba bước. Trong thẻ **Mô phỏng**, chọn một dòng để đưa mô hình đến đúng bước. Thử thay tham số hoặc kéo vật thể rồi nhấn bộ đếm bước để đối chiếu với mẫu gốc. Mỗi nhóm có một **Đồ án** kèm tiêu chí tự kiểm tra.

| Nhóm | Nội dung | Thử trực tiếp |
| --- | --- | --- |
| Tác tử và tìm kiếm | BFS, DFS, IDS, BFS hai chiều, UCS, tìm kiếm tham lam, A*, IDA*, A* có trọng số | [Đổi trọng số cạnh để tìm đường rẻ nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-181) |
| Tối ưu | Leo đồi, tôi luyện, Tabu, di truyền, PSO, ACO | [Đổi nhiệt độ và theo dõi xác suất chấp nhận](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-188) |
| Trò chơi | Minimax, Alpha–Beta, Negamax, Expectimax, MCTS, Nash, Gale–Shapley | [Đổi thứ tự duyệt, so số lá bị cắt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-217) |
| Ràng buộc | CSP, MRV, LCV, kiểm tra trước, AC-3, min-conflicts | [Sửa xung đột trên bàn cờ N hậu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-196) |
| Logic | Bảng chân trị, hợp giải, luật Horn, suy diễn tiến và lùi, hợp nhất, DPLL | [Thử tìm phản ví dụ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-197) |
| Tri thức | Mạng ngữ nghĩa, kế thừa, suy luận mờ Mamdani | [Đổi nhiệt độ và độ ẩm để điều khiển quạt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-203) |
| Lập kế hoạch | STRIPS, hồi quy, Graphplan, h_max, h_add, HTN | [Lập kế hoạch giao hàng tiến](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-223) và [hồi quy mục tiêu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-224) |
| Xác suất | Bayes, liệt kê, d-separation, khử biến, truyền niềm tin | [Quan sát hai nguyên nhân cùng làm ướt cỏ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-207) |
| Lấy mẫu | Loại bỏ, lấy mẫu trọng số, Gibbs, lọc hạt | [So ước lượng có trọng số với xác suất chính xác](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-211) |
| Quyết định | Giá trị thông tin, Bellman, lặp giá trị, lặp chính sách, POMDP | [Chọn nghe thêm hoặc mở cửa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-216) |
| Robot | Định vị bằng bộ lọc lưới, RRT, tìm đường đa tác tử | [Dời ô tránh để hai robot đổi chỗ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-231) |

Các thí nghiệm dùng bài toán nhỏ và dãy mẫu có thể lặp lại để đối chiếu bằng tay. Chẳng hạn, MCTS dùng cây một tầng quyết định, Graphplan minh họa hai tầng hành động và RRT dùng 12 mẫu định sẵn. Không tìm thấy đường trong ngân sách thử chưa đủ để kết luận vô nghiệm.

## Chương 6 · [Máy học](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-26)

Chương có **87 bài**. Chọn **Lý thuyết & tính tay** để đọc giả định, công thức và ví dụ ba bước. Chọn **Mô phỏng** trong cửa sổ này hoặc nhấn số bước trên trang phải để xem từng phép tính. Nhấn một dòng để mở đúng trạng thái 3D. Khi thay dữ liệu, mục này so sánh kết quả cuối với mẫu ban đầu. Mục **Đồ án** hướng dẫn thiết kế thí nghiệm và đánh giá.

### 32 bài bổ sung

| Nhóm | Nội dung mới | Gợi ý thực hành |
| --- | --- | --- |
| Chuẩn bị và đánh giá | Điền khuyết và chuẩn hóa, χ², SMOTE, Grid Search, hồi quy đẳng điệu | [Đổi nhãn cuối và chọn lại λ bằng hai nếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-128) |
| Hồi quy và phân loại | Hồi quy bội, phân vị, Poisson, RANSAC, SVR, KNN hồi quy, Softmax và Bernoulli NB | [Kéo một điểm và quan sát mặt phẳng dự báo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-101) |
| Phân cụm, mật độ, giảm chiều và gợi ý | Fuzzy C-means, BIRCH, OPTICS, KDE, MDS, Isomap, LLE, lọc cộng tác theo mục | [Thay bán kính của đồ thị Isomap](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-114) |
| Bán giám sát và giải thích | Lan truyền nhãn, độ quan trọng qua hoán vị, SHAP | [Chia đóng góp của tương tác xz](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-132) |
| Chuỗi và mô hình trạng thái | Forward, Viterbi, Baum–Welch và bộ lọc Kalman | [Tính xác suất chuỗi quan sát](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-117) rồi [tìm đường đi có xác suất lớn nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-118) |
| Học tăng cường | UCB1, TD(0), Monte Carlo, REINFORCE | [Tính giá trị bằng TD](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-122) rồi [đối chiếu với Monte Carlo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-123) |

Các bài minh họa dùng tập mẫu nhỏ. BIRCH tập trung vào dựng cây CF. SHAP dùng hai biến với mốc cố định. SVR giải trường hợp tuyến tính một chiều đối xứng. Các giả định này được nêu trong từng bài.

## Chương 7 · [Học sâu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-31)

Chương gồm **58 bài**, trong đó có 48 bài mới. Mỗi bài có phần **Lý thuyết**, **Tính tay** với ba bước và **Mô phỏng** theo dữ liệu đang chọn. Thẻ **Đồ án** chứa một bài tập tổng hợp riêng cho từng nhóm, kèm gợi ý kiểm tra kết quả. Nhấn số bước trên trang phải để nhảy tới phép tính cần xem.

| Nhóm | Nội dung | Thực hành |
| --- | --- | --- |
| Nơ-ron và mạng truyền thẳng | Tổng có trọng số, ReLU, sigmoid, tanh, Leaky ReLU, SiLU, entropy chéo, làm trơn nhãn, lan truyền xuôi và ngược | [Lật bit và huấn luyện lớp ra của MLP giải XOR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-165) |
| Khởi tạo và chuẩn hóa | Xavier, He, BatchNorm, LayerNorm, RMSNorm, Dropout | [Đổi một mẫu trong lô và đối chiếu lúc suy luận](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-167) |
| Tối ưu | Momentum, Nesterov, AdaGrad, RMSProp, Adam, AdamW, cắt gradient, warmup và lịch cosine | [Kéo đầu véc-tơ gradient qua ngưỡng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-172) |
| Thị giác máy tính | Tích chập, gộp, gradient, LeNet, VGG, ResNet, Inception, MobileNet, U-Net, YOLO, ViT | [Ngắt và nối lại nhánh tắt U-Net](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-140) |
| Chuỗi | RNN, BPTT, GRU, LSTM, RNN hai chiều, Seq2Seq | [Truy ngược gradient qua ba bước](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-144) |
| Transformer | Word2Vec, attention, RoPE, attention đa đầu, BERT, GPT | [Dự đoán từ bị che](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-151) và [dự đoán từ kế tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-152) |
| Tinh chỉnh và giải mã | LoRA, chưng cất, MoE, nhiệt độ, top-k, top-p, beam search | [So sánh tham lam với chùm hai nhánh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-180) |
| Mô hình sinh | Autoencoder, VAE, GAN, WGAN-GP, luồng chuẩn hóa và DDPM | [Thêm nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-157) và [khử nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-158) |
| Đồ thị và học biểu diễn | GCN, GAT, SimCLR, CLIP | [Đối chiếu xác suất ghép ảnh và chữ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-162) |
| Học tăng cường sâu | DQN, Double DQN, PPO | [Đổi mạng chọn hành động](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-177) |

**Phạm vi thực hành.** Các kiến trúc được thu nhỏ để chạy trực tiếp trong trình duyệt và đối chiếu bằng tay. Chẳng hạn, bài YOLO tính IoU và lọc hộp đã giải mã, ViT tính phép chiếu mảnh ảnh và kích thước attention, BERT và GPT dùng một khối với trọng số minh họa. Bài PPO tính mục tiêu trên một mẫu. Các bài này không tải trọng số mô hình lớn hay yêu cầu máy chủ GPU.

## Cập nhật sách

Chọn **GitHub Actions** làm nguồn tại [Settings → Pages](https://github.com/KhaiNguyen54/tin-hoc-truc-quan/settings/pages) một lần khi thiết lập kho.

Chỉ commit mã nguồn và push lên `main`. [Publish textbook](https://github.com/KhaiNguyen54/tin-hoc-truc-quan/actions/workflows/pages.yml) tự dựng sách, kiểm tra và triển khai thư mục `public/` khi kiểm tra thành công. Không cần commit `Mo-phong.html` hoặc `public/index.html`.

## Dựng và kiểm tra tại máy (tùy chọn)

Máy cần Python 3 và Node.js. Chạy `python3 build.py`, `node tests/validate.js` rồi `python3 -m http.server 3000 --directory public`. Web tải mô phỏng theo bài từ `public/assets/`. Để đọc ngoại tuyến, mở `Mo-phong.html`.

- src/book.html, src/book.css, src/app.js và src/course.js chứa giao diện, hiệu ứng lật trang, mục lục, đồ án và điều khiển học tập.
- src/engine.js dựng hình bằng Three.js r160, xử lý chiếu, bắt vật thể bằng tia, kéo thả trên mặt phẳng và hiển thị bằng CPU nếu WebGL không khả dụng. Tốc độ và chất lượng bóng đổ phụ thuộc thiết bị.
- systems.js, netai.js, learning.js và src/algo.js chứa dữ liệu, thuật toán và nội dung bài học ban đầu. Các tệp src/sys3.js, src/net3.js, src/learn3.js, src/algo3.js dựng các mô hình 3D liên quan. src/ml.js, src/patterns.js, src/reduce.js, src/eval.js và src/extra.js bổ sung các phòng thí nghiệm máy học.
- Chương Thiết kế thuật toán dùng src/algoCourse.js cho thứ tự, bài gốc, đồ án và bảng so sánh. Các mô phỏng nằm trong src/algo.js, src/algo3.js, src/algoSort.js, src/algoConcepts.js, src/algoGraphs.js và src/algoDynamic.js. Mỗi thuật toán sắp xếp xuất dãy khóa, mã gốc, số phép so và số lần ghi trong trạng thái cuối.
- Chương AI dùng `src/aiCourse.js` cho thứ tự bài, ví dụ của 7 bài gốc và đồ án. 51 bài mới nằm trong `src/aiSearch.js`, `src/aiLogic.js`, `src/aiProbability.js` và `src/aiPlanning.js`. Mỗi bài có mã riêng, công thức, ba bước tính, hàm tạo dãy trạng thái và hàm vẽ mô hình.
- Các bài Máy học bổ sung nằm trong `src/mlRegression.js`, `src/mlUnsupervised.js`, `src/mlSequences.js` và `src/mlWorkflow.js`. Ví dụ tính tay nằm trong `src/mlNotebook.js` hoặc ngay trong định nghĩa bài. Chạy `python3 tests/machine_learning.py` với máy chủ cổng 3000 hoặc chỉ định biến môi trường `BOOK_URL` để kiểm tra bốn chương Thiết kế thuật toán, AI, Máy học và Học sâu.
- Các bài Học sâu bổ sung nằm trong `src/dlTraining.js`, `src/dlVision.js`, `src/dlSequence.js`, `src/dlGenerative.js`. Tệp `src/dlCourse.js` định nghĩa nhóm bài, đề đồ án và ví dụ cho 10 bài gốc.
- Chạy `node tests/validate.js` để kiểm tra các dãy trạng thái. Các bài kiểm tra trình duyệt tests/os.py, tests/network.py, tests/navigation.py, tests/algorithms.py, tests/screens.py và tests/stability.py dùng Playwright cho Python, Chromium tại /usr/bin/chromium và máy chủ cổng 3000 hoặc BOOK_URL. Kiểm tra độ ổn định gồm lật nhanh, đổi bài khi phóng to, dữ liệu lưu bị lỗi, gộp sự kiện thanh trượt, tái sử dụng bộ đệm CPU và khôi phục WebGL.
- Be Vietnam Pro và Source Serif 4 đi kèm giấy phép SIL OFL. Three.js dùng giấy phép MIT. Các giấy phép nằm trong src và được nhúng vào HTML. Ảnh nền được tạo riêng cho sách.
