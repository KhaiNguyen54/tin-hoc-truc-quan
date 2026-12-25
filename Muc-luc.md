# Tin học trực quan · 427 bài thực hành 3D

Chọn tên bài để mở mô phỏng trên GitHub Pages. Số bài ghi theo thứ tự trong sách. Địa chỉ dùng mã cố định để giữ liên kết khi chèn bài mới.

## 1. Kiến trúc máy tính và hợp ngữ · 7 bài

- [Bài 01 · Bit và hệ nhị phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-1) — Tám công tắc chỉ có hai trạng thái bật và tắt. Làm sao chúng biểu diễn được 256 giá trị khác nhau?
- [Bài 02 · Chu trình thực thi lệnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-2) — Để cộng hai số, CPU phải tìm đúng lệnh trong bộ nhớ, hiểu lệnh rồi mới thực hiện phép tính.
- [Bài 03 · Thanh ghi và phép cộng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-3) — Thanh ghi là chỗ giữ dữ liệu ngay trong CPU. Chỉ một lệnh ADD có thể đọc hai thanh ghi rồi ghi kết quả vào một thanh ghi khác.
- [Bài 04 · Đọc và ghi bộ nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-4) — Lệnh SW chép một từ 32 bit từ thanh ghi vào RAM. Lệnh LW đọc lại bốn byte liên tiếp thành một từ.
- [Bài 05 · Rẽ nhánh và vòng lặp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-5) — Một vòng lặp có thể được tạo từ hai lệnh ngắn. Một lệnh trừ đi 1, một lệnh kiểm tra có nên quay lại.
- [Bài 06 · Đường ống lệnh và xung đột](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-36) — Năm tầng CPU có thể xử lý nhiều lệnh cùng lúc. Khi lệnh sau cần kết quả chưa sẵn sàng, đường ống phải tạm dừng.
- [Bài 07 · Ánh xạ bộ nhớ đệm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-37) — Một cache nhỏ vẫn có thể giữ các dữ liệu thường dùng. Vì sao hai khối khác nhau lại đẩy nhau ra dù cache còn chỗ?

## 2. Hệ điều hành · 80 bài

[Lộ trình 7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#he-dieu-hanh-nhap-mon)

### Bắt đầu với hệ điều hành

- [Bài 08 · Hệ điều hành làm gì?](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-403) — Bạn bấm mở tệp. Ứng dụng nhờ hệ điều hành làm gì trước khi những byte đầu tiên xuất hiện?
- [Bài 09 · Trạng thái tiến trình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-6) — Khi ứng dụng đọc một tệp từ ổ đĩa, CPU có thể xử lý công việc khác trong lúc đợi dữ liệu.
- [Bài 10 · Lưu và khôi phục ngữ cảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-406) — Khi CPU đổi từ tiến trình này sang tiến trình khác, làm sao tiến trình cũ chạy tiếp đúng chỗ?
- [Bài 11 · Tạo tiến trình với fork và exec](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-407) — Mỗi tiến trình đang chạy cùng gọi fork một lần. Sau vài vòng có bao nhiêu tiến trình?

### Luồng và giao tiếp giữa tiến trình

- [Bài 12 · Luồng và giới hạn tăng tốc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-408) — Chia việc cho bốn lõi có luôn chạy nhanh gấp bốn lần? Hãy thử giữ lại một phần việc bắt buộc chạy tuần tự.
- [Bài 13 · Ống dẫn giữa hai tiến trình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-409) — Một chương trình ghi nhanh hơn chương trình kia đọc. Nếu ống dẫn hết chỗ, các byte còn lại đi đâu?
- [Bài 14 · Bộ nhớ chung và sao chép](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-410) — Hai tiến trình có thể nhìn cùng dữ liệu dù địa chỉ ảo khác nhau. Khi nào việc thiết lập vùng chung có lợi?

### Lập lịch trên một CPU

- [Bài 15 · FCFS · Ai đến trước chạy trước](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-411) — Ba chương trình cùng cần CPU. Hãy đọc biểu đồ thời gian từ trái sang phải để xem mỗi chương trình phải chờ bao lâu.
- [Bài 16 · SJF · Chọn việc ngắn nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-412) — Khi CPU rảnh, nếu biết công việc nào sẽ xong nhanh nhất thì chọn nó có lợi gì?
- [Bài 17 · SRTF · Thời gian còn lại ngắn nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-38) — Một việc ngắn vừa đến khi CPU đang xử lý việc dài. Có nên ngắt việc đang chạy để giảm thời gian chờ trung bình?
- [Bài 18 · Round Robin · Lập lịch vòng tròn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-7) — Nếu chương trình chạy lâu, tiến trình khác phải đợi bao lâu? Round Robin giới hạn thời gian CPU dành cho mỗi lượt.
- [Bài 19 · Lát thời gian và chi phí đổi việc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-427) — Chia nhỏ lát thời gian có giúp phản hồi sớm hơn nếu mỗi lần đổi tiến trình cũng tốn thời gian?

### Ưu tiên và chống bỏ đói

- [Bài 20 · Lập lịch theo ưu tiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-413) — Một tác vụ khẩn xuất hiện giữa chừng. Nó có thể được lấy CPU ngay hay phải đợi tác vụ hiện tại?
- [Bài 21 · Tăng ưu tiên theo thời gian chờ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-414) — Nếu việc ưu tiên thấp liên tục bị vượt qua, có thể nâng hạng của nó theo thời gian chờ thế nào?
- [Bài 22 · HRRN · Ưu tiên tỉ số phản hồi cao](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-415) — Làm thế nào cân nhắc đồng thời thời gian đã đợi và lượng CPU còn cần?
- [Bài 23 · MLFQ · Hàng đợi nhiều mức phản hồi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-416) — Cùng một tiến trình, vì sao lượt đầu được chạy ngay nhưng lượt sau lại phải nhường việc mới?

### Chia sẻ CPU và cân bằng tải

- [Bài 24 · Lottery · Chia CPU bằng xổ số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-417) — Một chương trình giữ 3 trong 10 vé. Sau 12 lượt, nó có chắc được chạy đúng 30% thời gian?
- [Bài 25 · Stride · Chia lượt theo bước nhảy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-418) — Nếu muốn giữ tỉ lệ vé nhưng tránh dao động do rút thăm, ta có thể ghi nợ CPU như thế nào?
- [Bài 26 · CFS · Thời gian chạy ảo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-419) — Nếu P2 có trọng số lớn hơn P1, làm sao đo thời gian đã dùng để chia CPU theo trọng số?
- [Bài 27 · Cân bằng tải trên hai lõi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-422) — Bốn việc độc lập đã sẵn sàng. Chia đều số việc có chắc giúp hai lõi kết thúc cùng lúc?

### Lập lịch thời gian thực

- [Bài 28 · RMS · Ưu tiên chu kỳ ngắn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-420) — Một cảm biến cần xử lý sau mỗi 5 ms, cảm biến kia sau mỗi 7 ms. Luôn ưu tiên cảm biến nhanh hơn có kịp cả hai hạn?
- [Bài 29 · EDF · Ưu tiên hạn gần nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-421) — Thay vì giữ nguyên mức ưu tiên, ta chọn lượt có hạn chót gần nhất. Lịch mới khác lịch RMS ở đâu?

### Vùng tới hạn và khóa

- [Bài 30 · Tranh chấp dữ liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-8) — Hai luồng cùng tăng một biến đếm. Nếu cùng đọc giá trị cũ trước khi ghi, một lần tăng có thể bị mất.
- [Bài 31 · Loại trừ tương hỗ với Peterson](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-371) — Hai luồng đều muốn vào vùng tới hạn. Biến lượt và hai cờ quan tâm giúp phân xử khi cả hai cùng giơ cờ.
- [Bài 32 · Test-and-Set và Compare-and-Swap](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-372) — Nhiều luồng cùng thử lấy một khóa đang rảnh. Hai lệnh nguyên tử bảo đảm chỉ một bên thắng nhưng số lần ghi logic có thể khác.
- [Bài 33 · Khóa quay và mutex ngủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-373) — Luồng thứ hai nên quay chờ hay nhường lõi? So chi phí xử lý và thời điểm lấy được khóa trên máy có hai lõi.
- [Bài 34 · Semaphore đếm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-374) — Năm tác vụ cùng muốn dùng một nhóm máy in. Theo dõi từng giấy phép trống và từng tác vụ phải ngủ.

### Phối hợp nhiều luồng

- [Bài 35 · Bộ đệm hữu hạn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-375) — Một bên đặt sản phẩm vào vòng đệm, bên kia lấy ra theo thứ tự. Điều gì xảy ra khi con trỏ ghi bắt kịp con trỏ đọc?
- [Bài 36 · Bài toán đọc và ghi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-376) — Một người ghi đang xếp hàng khi vẫn còn người đọc. Nếu thêm người đọc mới, cho vào luôn hay bắt đợi?
- [Bài 37 · Monitor và biến điều kiện](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-378) — Bốn luồng ngủ vì hàng đợi rỗng. Khi được đánh thức cùng lúc, chúng có chắc mỗi người đều lấy được một món?
- [Bài 38 · Hàng rào đồng bộ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-379) — Bốn luồng cùng tính một phần kết quả. Trước khi ghép, tất cả phải đợi luồng cuối cùng tới hàng rào.
- [Bài 39 · Đảo ngược và kế thừa ưu tiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-380) — Luồng ưu tiên cao H đợi khóa của L. Vì sao một công việc M không hề cần khóa lại có thể kéo dài thời gian chờ của H?

### Bế tắc và cách phòng ngừa

- [Bài 40 · Bế tắc khi giữ khóa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-9) — P1 và P2 cùng cần hai khóa. Nếu mỗi tiến trình giữ một khóa và chờ khóa kia, cả hai có thể đứng yên mãi.
- [Bài 41 · Bữa tối của các triết gia](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-377) — Mỗi người cần hai chiếc đũa cạnh mình mới ăn được. Nếu ai cũng cầm một chiếc rồi chờ, làm sao phá thế vòng tròn?
- [Bài 42 · Chu trình chờ tài nguyên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-381) — Một luồng đứng ngoài cũng bị kẹt sau nhóm bế tắc. Phân biệt người nằm trong vòng chờ với người chỉ phụ thuộc vào vòng đó.
- [Bài 43 · Bế tắc với nhiều bản sao tài nguyên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-382) — Mỗi loại tài nguyên có nhiều bản sao. Một vòng phụ thuộc chưa đủ kết luận. Liệu tài nguyên trả từ nơi khác có cứu được cả nhóm?

### Tránh và phục hồi bế tắc

- [Bài 44 · Thuật toán an toàn Banker](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-383) — Nếu mọi tiến trình đều yêu cầu tối đa như đã khai báo, hệ thống còn thứ tự nào để tất cả có thể hoàn thành?
- [Bài 45 · Banker xét yêu cầu cấp phát](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-384) — Tài nguyên đang rảnh và yêu cầu nằm trong định mức. Cấp ngay có làm mất chuỗi an toàn không?
- [Bài 46 · Phục hồi sau bế tắc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-385) — Ba tác vụ vướng vào một vòng khóa. Có cần hủy cả ba hay chỉ cần quay lui một tác vụ để phần còn lại chạy tiếp?

### Cấp phát và phân mảnh bộ nhớ

- [Bài 47 · Cấp phát liên tục với First Fit](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-355) — Tổng bộ nhớ còn nhiều, nhưng một yêu cầu liên tục chỉ dùng được một vùng đủ lớn. Nên dừng tìm ở đâu?
- [Bài 48 · Best Fit và Worst Fit](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-356) — Giữa nhiều vùng đủ chỗ, hãy thử để lại phần dư nhỏ nhất rồi đổi sang phần dư lớn nhất.
- [Bài 49 · Next Fit và con trỏ vòng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-357) — Lần cấp sau không nhất thiết phải quét từ đầu. Con trỏ vòng sẽ ghé vùng nào tiếp theo?
- [Bài 50 · Phân mảnh và dồn bộ nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-358) — Có 7 KiB trống nhưng vùng lớn nhất chỉ dài 3 KiB. Dời tiến trình có giúp cấp một khối 6 KiB?
- [Bài 51 · Hệ khối đôi Buddy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-359) — Từ một khối 32 KiB, chia đôi đến cỡ vừa đủ. Sau khi giải phóng có thể ghép lại tới đâu?

### Không gian địa chỉ và dịch địa chỉ

- [Bài 52 · Phân đoạn và kiểm tra biên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-360) — Một con trỏ gồm số đoạn và độ lệch. Chỉ cộng với địa chỉ nền sau khi kiểm tra giới hạn.
- [Bài 53 · Phân trang bộ nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-10) — CPU dùng địa chỉ ảo. Bộ quản lý bộ nhớ tra bảng trang để tìm đúng vị trí dữ liệu trong RAM.
- [Bài 54 · Phân trang hai cấp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-361) — Thay một bảng trang lớn bằng thư mục và các bảng con. Ba nhóm bit địa chỉ dẫn tới byte cần đọc.
- [Bài 55 · TLB và thời gian truy cập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-362) — Một lần tra nhanh có thể tiết kiệm bao nhiêu thời gian nếu chỉ 9 trong 10 địa chỉ tìm thấy trong TLB?

### Bộ nhớ ảo và thay trang

- [Bài 56 · Nạp trang theo yêu cầu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-363) — Một lỗi trang mất vài mili giây. Liệu chỉ mười lỗi trên một triệu truy cập có làm chậm đáng kể?
- [Bài 57 · Sao chép khi ghi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-364) — Sau fork, cha và con nhìn thấy cùng dữ liệu. Khi con ghi vào một trang, bản của cha có thay đổi?
- [Bài 58 · Thuật toán thay trang](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-39) — Khi RAM đầy mà trang cần đọc chưa có mặt, hệ điều hành phải chọn một trang để thay. Thêm khung có luôn giảm lỗi trang?
- [Bài 59 · Clock và cơ hội thứ hai](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-365) — Mỗi khung có một bit đánh dấu vừa dùng. Kim đồng hồ sẽ dừng ở đâu khi tất cả khung đều đã đầy?
- [Bài 60 · LFU và tuổi của bộ đếm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-366) — Một trang từng rất phổ biến có thể giữ khung quá lâu. Thử giảm một nửa bộ đếm để ưu tiên các lần dùng gần đây.
- [Bài 61 · Nghịch lý Bélády](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-367) — Cùng dãy truy cập, thêm một khung đôi khi lại gây nhiều lỗi hơn. Chạy song song hai bộ nhớ để tìm thời điểm đảo chiều.

### Kiểm soát áp lực bộ nhớ

- [Bài 62 · Tập làm việc và tải trang](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-368) — Hai tiến trình cùng hoạt động. Ước lượng tổng số trang cần giữ để hạn chế việc nạp và đẩy trang liên tục.
- [Bài 63 · Tần suất lỗi trang PFF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-369) — Làm sao quyết định tăng hoặc giảm số khung khi tiến trình chuyển sang giai đoạn truy cập khác?
- [Bài 64 · Cấp phát khung và thay trang cục bộ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-370) — Một tiến trình đọc dữ liệu mới. Vì sao tiến trình khác có thể mất trang dù chưa chạy thêm lệnh nào?

### Thiết bị và vào ra

- [Bài 65 · Thăm dò hay chờ ngắt?](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-404) — Thiết bị hoàn tất một yêu cầu sau vài mili giây. CPU nên hỏi liên tục hay đợi thiết bị báo?
- [Bài 66 · Chuyển dữ liệu bằng DMA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-405) — Để chuyển một khối dữ liệu vào RAM, CPU có cần tự chép từng từ máy?
- [Bài 67 · Độ trễ ổ đĩa từ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-386) — Đầu đọc đã đến đúng rãnh. Vì sao vẫn phải chờ trước khi đọc được dữ liệu?

### Lập lịch đầu đọc đĩa

- [Bài 68 · FCFS trên đĩa từ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-387) — Nếu phục vụ theo thứ tự đến, đầu đọc có phải liên tục đổi hướng giữa hai đầu đĩa?
- [Bài 69 · SSTF và yêu cầu gần nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-388) — Chọn yêu cầu có quãng dịch ngắn nhất tại mỗi lượt có luôn cho tổng đường đi nhỏ nhất?
- [Bài 70 · SCAN và hành trình tới biên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-389) — Đầu đọc đi như thang máy. Nếu còn việc ở hướng ngược lại, nó đổi hướng ở đâu?
- [Bài 71 · C-SCAN và quét vòng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-390) — Nếu chỉ phục vụ khi quét theo một chiều, đầu đọc phải quay lại bao xa để bắt đầu lượt tiếp theo?
- [Bài 72 · LOOK và điểm quay sớm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-391) — Nếu biết trụ xa nhất đang chờ, có thể tránh đi hết tới biên đĩa không?
- [Bài 73 · C-LOOK và bước nhảy vòng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-392) — Không quét tới biên và chỉ phục vụ một hướng, đầu đọc quay về trụ nào khi hết việc phía trước?

### Ổ thể rắn và mảng đĩa

- [Bài 74 · SSD và thu gom rác](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-393) — Máy tính chỉ ghi ba trang mới. Vì sao ổ SSD lại phải ghi đến tám trang vật lý?
- [Bài 75 · RAID 0 và RAID 1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-394) — Hai ổ cùng cỡ. Chia dải và phản chiếu khác nhau thế nào nếu một ổ ngừng hoạt động?
- [Bài 76 · RAID 5 và khôi phục khối](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-395) — Một khối dữ liệu biến mất. Khối chẵn lẻ và các khối còn lại có đủ để khôi phục không?

### Tổ chức tệp và khối dữ liệu

- [Bài 77 · Cấp phát tệp liên tục](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-396) — Hệ điều hành chỉ biết khối đầu và chiều dài của một tệp liên tục. Làm thế nào để đọc ngay một byte ở giữa?
- [Bài 78 · Cấp phát tệp liên kết](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-397) — Các khối nằm rải rác trên đĩa. Để đọc khối cuối, hệ thống phải đi qua bao nhiêu con trỏ?
- [Bài 79 · Cấp phát tệp theo chỉ mục](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-398) — Nếu gom địa chỉ khối dữ liệu vào một bảng, việc đọc ngẫu nhiên sẽ tốn bao nhiêu lượt truy cập đĩa?
- [Bài 80 · Bitmap và tìm khối trống](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-399) — Đĩa có đủ tổng số khối trống. Liệu có đủ một dải liên tục để cấp phát?
- [Bài 81 · inode và con trỏ gián tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-400) — Tệp lớn dần. Khi nào hệ thống phải đọc thêm một cấp chỉ mục để tìm đúng khối dữ liệu?

### Thư mục, quyền và tính nhất quán

- [Bài 82 · Tra cứu đường dẫn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-401) — Tại sao mở một tệp nhỏ trong nhiều thư mục lồng nhau vẫn có thể cần nhiều lần đọc đĩa?
- [Bài 83 · Quyền tệp trong Unix](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-423) — Một tệp ghi 640. Chủ sở hữu, thành viên nhóm và những người khác có thể làm gì?
- [Bài 84 · Nhật ký và khôi phục](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-402) — Mất điện sau khi chỉ cập nhật một trong hai khối. Khởi động lại sẽ thấy trạng thái cũ hay trạng thái mới?

### Ảo hóa và giới hạn tài nguyên

- [Bài 85 · Dịch địa chỉ trong máy ảo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-424) — Hệ điều hành khách tưởng nó đang quản lý RAM thật. Địa chỉ đó đi qua những bảng nào để tới bộ nhớ của máy chủ?
- [Bài 86 · Hạn mức CPU với cgroup](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-425) — Hai luồng có thể dùng hết 40 ms ngân sách chỉ trong 20 ms thực. Điều gì xảy ra với phần còn lại của chu kỳ?

### Thực hành tổng hợp

- [Bài 87 · Từ lệnh đọc tệp đến RAM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-426) — Mở lại cùng một đoạn tệp, ứng dụng thường nhận kết quả sớm hơn. Hãy lần theo hai yêu cầu đọc liên tiếp.

## 3. Mạng máy tính · 70 bài

[Lộ trình 7 bài nhập môn](https://khainguyen54.github.io/tin-hoc-truc-quan/#mang-nhap-mon)

### Gói tin đi từ đâu đến đâu?

- [Bài 88 · Đóng gói dữ liệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-11) — Khi bạn tải một trang web, ai ghi địa chỉ lên dữ liệu? Mỗi tầng mạng thêm một phần thông tin để giao đúng nơi.
- [Bài 89 · Độ trễ trên một liên kết](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-336) — Một gói tin cần bao lâu để ra khỏi máy gửi và đến máy nhận? Hai khoảng thời gian này phụ thuộc vào hai yếu tố khác nhau.
- [Bài 90 · Lưu rồi chuyển tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-337) — Ba gói đi qua ba liên kết. Vì sao đường truyền có thể chở cả ba nhanh hơn cách gửi lần lượt từ đầu đến cuối?
- [Bài 91 · Nút thắt và dữ liệu đang bay](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-338) — Trên đường có một đoạn chậm, cần gửi bao nhiêu byte trước khi chờ phản hồi để tận dụng hết đường truyền?
- [Bài 92 · Hàng đợi và mất gói](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-339) — Một router chỉ có vài chỗ trống. Khi gói đến dồn dập, gói nào bị bỏ và gói nào phải chờ?

### Từ tín hiệu đến khung dữ liệu

- [Bài 93 · Tín hiệu và mã đường truyền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-292) — Bên thu lấy mẫu vào lúc nào nếu năm bit liên tiếp giống nhau? Thử đổi từng bit và đếm các lần tín hiệu chuyển mức.
- [Bài 94 · Giới hạn Nyquist và Shannon](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-293) — Tăng số mức điều chế chưa chắc tăng tốc độ truyền tin cậy. So giới hạn do băng thông với giới hạn do nhiễu.
- [Bài 95 · Đóng khung và nhồi bit HDLC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-294) — Dữ liệu có thể trùng với cờ kết thúc khung. Bộ phát chèn bit để máy thu luôn phân biệt được hai trường hợp.
- [Bài 96 · Parity hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-295) — Một bit lật làm sai một hàng và một cột. Bốn góc hình chữ nhật cùng lật có làm báo động bật lên?
- [Bài 97 · Mã Hamming (7,4)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-296) — Ba bit dự phòng xác định được vị trí của một lỗi bất kỳ trong bảy bit. Xem các nhóm kiểm tra giao nhau ra sao.
- [Bài 98 · Kiểm tra lỗi CRC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-297) — Vì sao bên nhận có thể kiểm tra khung mà không cần biết trước dữ liệu gốc? Cùng chia từng bit cho đa thức sinh.

### Chia sẻ đường truyền và Wi-Fi

- [Bài 99 · Hiệu suất khung Ethernet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-298) — Khung Ethernet nhỏ nhất có 64 byte, nhưng khoảng cách giữa hai đầu khung liên tiếp dài hơn. Đo chi phí trên dây.
- [Bài 100 · ALOHA chia khe](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-299) — Mỗi trạm tự quyết định có phát đầu khe hay không. Khi phát quá thường xuyên, xác suất không ai gửi thành công tăng lên.
- [Bài 101 · Ethernet dùng chung và CSMA/CD](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-300) — Trạm B bắt đầu phát khi tín hiệu A còn đang trên cáp. A phải tiếp tục lắng nghe bao lâu để phát hiện va chạm?
- [Bài 102 · Wi-Fi và CSMA/CA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-301) — Kênh bận khi bộ đếm đang giảm. Máy Wi-Fi sẽ đếm lại từ đầu hay tiếp tục từ giá trị còn lại?
- [Bài 103 · Nút ẩn và RTS/CTS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-302) — Hai máy A và C cùng nghe điểm truy cập AP nhưng không nghe nhau. C định phát giữa lúc A đang truyền. Điều gì giúp C đợi?

### Chuyển mạch trong mạng LAN

- [Bài 104 · Chuyển mạch Ethernet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-12) — Một bộ chuyển mạch mới bật chưa biết máy nào nối với cổng nào. Nó học sơ đồ mạng bằng cách quan sát các khung đi qua.
- [Bài 105 · VLAN và thẻ 802.1Q](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-303) — A gửi quảng bá qua hai switch. Chọn VLAN của A để xem máy nào nhận được khung và thẻ nào xuất hiện trên trunk.
- [Bài 106 · Cây bao trùm STP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-304) — Ba switch tạo một vòng kín dễ làm quảng bá lặp vô hạn. Điều chỉnh chi phí đường tới gốc để tìm cổng cần chặn.
- [Bài 107 · Gộp liên kết LAG và LACP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-305) — Ba dây 1 Gb/s được gộp thành một liên kết logic. Tại sao sáu luồng vẫn có thể chen nhau trên một dây duy nhất?

### Chia mạng và cấp địa chỉ IPv4

- [Bài 108 · Địa chỉ IP và mạng con](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-13) — Hai máy có địa chỉ gần giống nhau có cần qua bộ định tuyến? Độ dài tiền tố cho biết bao nhiêu bit thuộc về phần mạng.
- [Bài 109 · Chia mạng VLSM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-306) — Một phòng cần 50 máy, phòng khác chỉ cần 12. Làm sao chia một /24 mà không cấp hai khối cùng cỡ?
- [Bài 110 · Gộp tuyến CIDR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-307) — Hai tuyến /26 liền nhau có luôn gộp được thành một /25 chính xác?
- [Bài 111 · DHCP và thời hạn thuê](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-310) — Máy mới chưa có địa chỉ IPv4. Khi nào máy được dùng địa chỉ và khi nào phải xin gia hạn?
- [Bài 112 · ARP và cổng mặc định](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-309) — Máy .20 muốn gửi sang mạng khác. Vì sao địa chỉ MAC đích lại là của cổng mặc định?

### Chuyển tiếp gói tin và IPv6

- [Bài 113 · Chọn tiền tố dài nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-308) — Một gói đồng thời khớp ba tuyến. Bộ định tuyến chọn cổng nào để chuyển tiếp?
- [Bài 114 · NAT và PAT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-311) — Hai máy dùng chung một địa chỉ IPv4 công cộng và cùng cổng nguồn. Router trả dữ liệu về đúng máy bằng cách nào?
- [Bài 115 · Phân mảnh IPv4](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-312) — Một datagram dài hơn MTU. Theo dõi vị trí từng mảnh và vì sao offset phải tính theo đơn vị 8 byte.
- [Bài 116 · TTL và ICMP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-313) — Với ba router nối tiếp, TTL bao nhiêu để một gói ICMP Echo đến được đích?
- [Bài 117 · Địa chỉ IPv6 và SLAAC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-314) — Máy nhận một tiền tố /64. Ghép định danh giao diện vào đâu trong địa chỉ 128 bit?
- [Bài 118 · NDP và tìm láng giềng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-315) — IPv6 tìm địa chỉ lớp liên kết mà không phát quảng bá tới mọi máy trong LAN như thế nào?

### Định tuyến trong một mạng

- [Bài 119 · RIP và Bellman–Ford](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-316) — Không biết toàn bộ sơ đồ, router A vẫn tính được số bước tới mạng X qua những láng giềng nào?
- [Bài 120 · RIP và poison reverse](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-317) — Sau khi mất đường tới X, A có thể tin nhầm B còn đường dù chính B học từ A.
- [Bài 121 · OSPF và lan truyền LSA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-318) — Khi giá liên kết A–B đổi, các router đồng bộ bản đồ trước khi tính lại đường đi ra sao?
- [Bài 122 · Định tuyến với Dijkstra](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-40) — Các bộ định tuyến cùng biết sơ đồ liên kết. Từ A tới D, chặng nào nên đi trước để tổng chi phí tuyến nhỏ nhất?

### Kết nối các mạng lớn

- [Bài 123 · BGP và chính sách liên miền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-319) — Hai nhà mạng cùng đưa đường đến một tiền tố. Tại sao đường nhiều AS hơn vẫn có thể thắng?
- [Bài 124 · Chuyển mạch nhãn MPLS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-320) — Theo dõi nhãn thay đổi qua các trạm chuyển mạch mà địa chỉ IP đích vẫn giữ nguyên.
- [Bài 125 · Phát đa hướng và RPF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-321) — Router nhận cùng gói multicast từ hai hướng. Làm sao tránh phát lại một bản sao đi vòng?

### Truyền tin tin cậy

- [Bài 126 · Gửi rồi đợi xác nhận](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-340) — Bạn gửi một gói và đợi tin báo đã nhận. Đường truyền làm gì trong lúc chờ?
- [Bài 127 · Gửi lại từ chỗ mất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-341) — Nếu chỉ gói thứ hai bị mất, vì sao bên gửi có thể phải phát lại cả gói thứ ba và thứ tư?
- [Bài 128 · Gửi lại có chọn lọc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-342) — Nếu máy nhận giữ các gói đến sớm, có thể tiết kiệm bao nhiêu lần gửi lại?

### Cổng, UDP và kết nối TCP

- [Bài 129 · Cổng và gói UDP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-343) — Một máy có một địa chỉ IP nhưng nhiều ứng dụng cùng chạy. Làm sao gói tin tới đúng ứng dụng?
- [Bài 130 · Tổng kiểm tra Internet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-344) — Một bit trên đường bị đổi. Làm thế nào máy nhận nhận thấy dữ liệu đã khác?
- [Bài 131 · Bắt tay TCP ba bước](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-345) — Trước khi gửi dữ liệu, hai máy cần biết phải chờ byte số mấy của nhau.
- [Bài 132 · Chia đoạn TCP theo MSS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-346) — Tệp 3 000 byte cần bao nhiêu đoạn TCP để đi qua mạng có MTU 1 500 byte?
- [Bài 133 · Đóng kết nối TCP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-350) — Máy A đã gửi xong nhưng B vẫn còn dữ liệu. TCP kết thúc từng hướng như thế nào?

### TCP khi mất gói và tắc nghẽn

- [Bài 134 · TCP và truyền lại](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-15) — Nếu một phần dữ liệu bị mất, TCP biết cần gửi lại phần nào nhờ số thứ tự byte và thông báo xác nhận ACK.
- [Bài 135 · Ước lượng thời gian chờ TCP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-348) — Đặt hẹn giờ quá ngắn sẽ gửi lại khi gói chỉ đang đi chậm. TCP học thời gian chờ từ mẫu RTT như thế nào?
- [Bài 136 · TCP và cửa sổ nhận](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-347) — Máy nhận đọc chậm hơn máy gửi. Làm sao bên gửi biết khi nào cần dừng?
- [Bài 137 · Cửa sổ tắc nghẽn TCP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-41) — Gửi càng nhiều có luôn nhanh hơn? Cửa sổ tắc nghẽn cwnd giới hạn lượng dữ liệu đang trên đường mà chưa được xác nhận.
- [Bài 138 · TCP Reno và phục hồi nhanh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-349) — Khi gói đi sau vẫn đến, ba xác nhận lặp có thể giúp TCP phát hiện chỗ trống trước khi hết giờ.

### Điều tiết lưu lượng và chất lượng dịch vụ

- [Bài 139 · Điều tiết bằng thùng thẻ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-351) — Vì sao một đường truyền cho phép gửi nhanh trong chốc lát nhưng vẫn giữ được giới hạn dài hạn?
- [Bài 140 · Chia lượt theo số byte](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-352) — Mỗi hàng gửi một gói mỗi lượt có công bằng khi gói của hàng B lớn gấp đôi?
- [Bài 141 · Báo nghẽn chủ động ECN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-353) — Router có thể báo hàng đợi đang dài lên trước khi buộc phải loại gói không?

### Tên miền và trang web

- [Bài 142 · DNS phân cấp và ủy quyền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-322) — Máy phân giải biết địa chỉ máy chủ gốc. Từ đâu nó tìm ra máy chủ có thẩm quyền cho www.example.org?
- [Bài 143 · Phân giải tên DNS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-14) — Trình duyệt có tên miền nhưng cần địa chỉ IP để kết nối. Máy phân giải DNS tìm câu trả lời và có thể giữ lại để dùng lần sau.
- [Bài 144 · HTTP/1.1 và kết nối bền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-323) — Tải lần lượt nhiều tệp nhỏ từ cùng máy chủ. Có cần bắt tay TCP lại cho mỗi tệp?
- [Bài 145 · Bộ đệm HTTP và ETag](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-324) — Khi bản sao hết hạn, máy chủ có thể xác nhận nó còn đúng mà không gửi lại cả tệp.
- [Bài 146 · TLS 1.3 và độ trễ HTTPS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-325) — Khi mở trang HTTPS, kết nối mới và kết nối đang mở có thời gian chờ byte đầu khác nhau ra sao?

### Web hiện đại và máy chủ biên

- [Bài 147 · HTTP/2 và ghép luồng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-326) — Hai phản hồi chia sẻ một TCP. Vì sao khối B1 đến nguyên vẹn vẫn phải đợi A1?
- [Bài 148 · HTTP/3 và các luồng QUIC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-327) — Dùng lại thứ tự A1, B1, A2, B2, A3, B3. Nếu mất A1 trên QUIC, các khối B sẽ ra sao?
- [Bài 149 · CDN và máy chủ biên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-328) — Năm lượt tải cùng một ảnh qua máy chủ biên. Giữ ảnh lâu hơn ảnh hưởng thế nào tới độ trễ trung bình?
- [Bài 150 · WebSocket song công](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-329) — Một kênh đã mở mang các tin ngắn theo cả hai chiều. Vì sao gửi cùng nội dung lại tốn số byte khác nhau?

### Thư điện tử, thiết bị và đồng hồ

- [Bài 151 · Gửi thư SMTP và đọc bằng IMAP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-330) — Ba người cùng miền nhận một bức thư. Máy gửi có cần chuyển thân thư ba lần qua liên kết giữa hai máy chủ?
- [Bài 152 · MQTT và ba mức QoS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-331) — Cảm biến công bố một giá trị đo. Chọn mức QoS và theo dõi số bản tin trên chặng tới broker.
- [Bài 153 · NTP và đồng bộ đồng hồ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-332) — Máy khách và máy chủ dùng đồng hồ khác nhau. Bốn dấu thời gian cho biết độ lệch chính xác đến đâu?

### Âm thanh, video và chia sẻ tệp

- [Bài 154 · RTP và bộ đệm phát lại](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-333) — Gói âm thanh có thể đến sai thứ tự. Nên chờ bao lâu để tránh bỏ những gói tới trễ?
- [Bài 155 · Video thích ứng DASH](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-334) — Tốc độ mạng giảm đột ngột. Trình phát phải hạ chất lượng ở đoạn nào để tránh dừng hình?
- [Bài 156 · Phân phối tệp ngang hàng P2P](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-335) — Nếu mỗi máy đã nhận được một phần tệp có thể tải phần đó lên cho máy khác, nút thắt sẽ nằm ở đâu?

### Thực hành tổng hợp

- [Bài 157 · Từ địa chỉ web tới trang đầu tiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-354) — Bạn gõ một địa chỉ vào trình duyệt. Hãy lần theo từng lần hỏi đáp cho tới khi nhận xong trang HTML.

## 4. Thiết kế thuật toán · 67 bài

### Đo chi phí và phân tích truy hồi

- [Bài 158 · Đếm phép toán và Big O](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-271) — Một vòng lặp lồng nhau tạo thành tam giác. Đếm chính xác số ô trước khi suy ra tốc độ tăng.
- [Bài 159 · Cây truy hồi và định lý Master](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-272) — Giữ cùng công việc tuyến tính tại mỗi nút, đổi số nhánh để thấy tầng nào quyết định tổng chi phí.

### Tìm kiếm và xử lý dãy

- [Bài 160 · Tìm kiếm tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-16) — Khi chưa biết dãy có thứ tự hay không, ta có thể kiểm tra từng phần tử cho đến khi tìm thấy giá trị cần tìm.
- [Bài 161 · Tìm kiếm nhị phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-18) — Nếu dãy đã được sắp tăng dần, một lần nhìn vào phần tử giữa có thể loại bỏ khoảng một nửa vùng tìm kiếm.
- [Bài 162 · Biên trái và biên phải](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-273) — Tìm cả đoạn chứa một giá trị lặp bằng hai lần tìm kiếm nhị phân trên khoảng nửa mở.
- [Bài 163 · Hai con trỏ tìm tổng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-274) — Tìm hai vị trí khác nhau có tổng bằng x trong một dãy đã sắp.
- [Bài 164 · Cửa sổ trượt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-275) — Tìm tổng lớn nhất của k số liên tiếp. Chỉ cập nhật hai đầu khi cửa sổ dịch chuyển.
- [Bài 165 · Tổng tiền tố](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-276) — Lập bảng tích lũy một lần để trả lời nhanh nhiều câu hỏi về tổng đoạn.

### Sắp xếp cơ bản

- [Bài 166 · Sắp xếp nổi bọt](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-17) — Giống như bọt khí nổi lên mặt nước, sau mỗi lượt, số lớn nhất trong phần chưa sắp xếp sẽ “nổi” về cuối dãy.
- [Bài 167 · Nổi bọt dừng sớm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-289) — Gắn cờ cho mỗi lượt. Khi không đổi chỗ lần nào, dãy đã có thứ tự và có thể kết thúc.
- [Bài 168 · Sắp xếp chọn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-232) — Mỗi lượt chỉ đổi chỗ tối đa một lần. Đổi lại, ta phải đọc hết phần chưa xếp để xác nhận khóa nhỏ nhất.
- [Bài 169 · Đổi chỗ trực tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-234) — Mỗi lần tìm thấy khóa nhỏ hơn, đưa ngay nó về ô đầu của đoạn đang xét. So số lần ghi với sắp xếp chọn.
- [Bài 170 · Sắp xếp chèn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-233) — Một tiền tố đã có thứ tự đóng vai trò bộ bài trên tay. Nhấc khóa kế tiếp, dịch các khóa lớn hơn rồi đặt nó vào chỗ trống.
- [Bài 171 · Chèn nhị phân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-243) — Tìm vị trí chèn bằng cách chia đôi đoạn đã sắp. Phép tìm nhanh hơn, nhưng một khóa nhỏ vẫn khiến nhiều bản ghi phải dịch.
- [Bài 172 · Nổi bọt hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-240) — Lượt xuôi đẩy phần tử lớn nhất về phải. Lượt ngược kéo phần tử nhỏ nhất về trái để thu hẹp đoạn chưa xếp từ cả hai phía.
- [Bài 173 · Sắp xếp Gnome](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-242) — Người làm vườn chỉ nhìn hai chậu kề nhau. Cặp đúng thì bước tới, cặp sai thì đổi chỗ rồi bước lùi để kiểm tra lại.

### Sắp xếp so sánh nâng cao

- [Bài 174 · Sắp xếp Shell](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-235) — Dùng bước nhảy lớn để đưa các khóa ở xa về gần vị trí đúng. Giảm dần bước nhảy đến 1 để hoàn tất bằng chèn thông thường.
- [Bài 175 · Sắp xếp lược](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-241) — Hai răng lược so các khóa cách xa nhau rồi thu hẹp dần khoảng cách. Ở bước 1, phải quét đến khi không còn đổi chỗ.
- [Bài 176 · Sắp xếp vun đống](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-236) — Biểu diễn mảng bằng cây nhị phân gần đầy. Đưa phần tử lớn nhất lên gốc rồi lần lượt chuyển nó sang đuôi đã xếp.
- [Bài 177 · Sắp xếp trộn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-49) — Merge sort chia đôi dãy rồi ghép hai dãy con đã sắp bằng cách lần lượt lấy phần tử nhỏ hơn ở đầu mỗi dãy.
- [Bài 178 · Trộn các đoạn tăng tự nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-290) — Tìm các đoạn không giảm sẵn có rồi trộn từng cặp. Càng ít đoạn càng cần ít lượt.
- [Bài 179 · Sắp xếp nhanh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-50) — Quicksort đặt phần tử chốt vào đúng vị trí rồi xử lý hai phần độc lập ở hai bên.
- [Bài 180 · Sắp xếp nhanh ba miền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-244) — Tách một đoạn thành ba miền nhỏ hơn, bằng và lớn hơn chốt. Mọi khóa bằng chốt sẽ hoàn tất trong một lần phân hoạch.
- [Bài 181 · Sắp xếp bằng cây tìm kiếm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-291) — Chèn từng khóa vào cây tìm kiếm nhị phân. Duyệt trái, gốc, phải để lấy dãy tăng.

### Sắp xếp theo phân phối

- [Bài 182 · Sắp xếp đếm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-237) — Biết trước miền khóa nhỏ cho phép xác định vị trí mà không so từng cặp. Tần số tích lũy cho ta biên phải của mỗi nhóm.
- [Bài 183 · Sắp xếp cơ số LSD](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-238) — Sắp theo hàng đơn vị trước, hàng chục sau. Tính ổn định ở mỗi lượt bảo toàn kết quả đã có từ các chữ số ít quan trọng hơn.
- [Bài 184 · Sắp xếp theo thùng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-239) — Chia miền khóa thành các khoảng rời nhau. Sắp xếp từng thùng nhỏ rồi nối theo thứ tự khoảng, không cần trộn giữa các thùng.

### Chia để trị và chọn phần tử

- [Bài 185 · Chọn phần tử thứ k](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-277) — Tìm khóa nhỏ thứ k mà chỉ xử lý phía chứa thứ hạng cần tìm sau mỗi phân hoạch.
- [Bài 186 · Đếm nghịch thế khi trộn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-279) — Đếm các cặp lệch thứ tự bằng cách cộng gộp nhiều cặp mỗi khi chọn một phần tử ở nửa phải.
- [Bài 187 · Đệ quy Tháp Hà Nội](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-280) — Chuyển một chồng đĩa từ A sang C qua B, không đặt đĩa lớn lên đĩa nhỏ.

### Tham lam và lập lịch

- [Bài 188 · Chọn hoạt động tham lam](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-19) — Một phòng học có nhiều yêu cầu đặt chỗ. Làm sao chọn được nhiều buổi nhất mà thời gian không chồng nhau?
- [Bài 189 · Ba lô chia được](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-268) — Có thể mua một phần lô hàng và trả theo khối lượng. Sắp theo giá trị mỗi kilôgam rồi lấy đến khi hết chỗ.
- [Bài 190 · Mã tiền tố Huffman](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-269) — Ký hiệu xuất hiện nhiều nên có mã ngắn. Ghép hai cây nhẹ nhất mỗi lần và đọc chuỗi bit từ gốc đến từng lá.
- [Bài 191 · Số phòng họp tối thiểu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-270) — Mọi cuộc họp đều phải có phòng. Xử lý lần lượt theo giờ bắt đầu và thử dùng lại phòng sắp trống sớm nhất.

### Quy hoạch động trên dãy và bảng

- [Bài 192 · Fibonacci và ghi nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-258) — F(6) gọi F(4) qua hai nhánh. Đếm số lần gọi hàm nếu tính lại từ đầu và nếu tra một bảng kết quả đã lưu.
- [Bài 193 · Quy hoạch động đổi tiền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-20) — Để đổi một số tiền bằng ít đồng nhất, ta lưu lời giải của từng số tiền nhỏ hơn rồi dùng lại chúng.
- [Bài 194 · Ba lô 0/1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-259) — Mỗi vật chỉ có một chiếc. Thử chọn đồ để tổng giá trị lớn nhất mà khối lượng không vượt sức chứa của ba lô.
- [Bài 195 · Ba lô không giới hạn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-260) — Mỗi loại hàng có thể lấy nhiều chiếc. Quan sát cách thay đổi một chỉ số trong công thức khiến một vật có thể xuất hiện lặp lại.
- [Bài 196 · Đoạn con lớn nhất Kadane](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-278) — Chọn một đoạn liên tiếp không rỗng có tổng lớn nhất, kể cả khi dãy toàn số âm.
- [Bài 197 · Dãy con tăng dài nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-261) — Có thể bỏ qua phần tử nhưng phải giữ nguyên thứ tự. Tìm một dãy con tăng nghiêm ngặt có nhiều phần tử nhất.
- [Bài 198 · Dãy con chung dài nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-262) — Tìm những chữ giữ cùng thứ tự trong hai chuỗi, dù giữa chúng có thể có ký tự khác. Bảng lưu độ dài trên từng cặp tiền tố.
- [Bài 199 · Khoảng cách Levenshtein](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-263) — Đổi chuỗi X thành Y với số lần chèn, xóa và thay ký tự ít nhất. Chạm từng ô để so sánh ba cách kết thúc.

### Quy hoạch động trên khoảng, lưới và tập

- [Bài 200 · Đặt ngoặc chuỗi ma trận](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-264) — Tích các ma trận giữ nguyên thứ tự nhưng có nhiều cách đặt ngoặc. Thay kích thước chung để xem cách nhân nào cần ít phép nhân vô hướng nhất.
- [Bài 201 · Lập lịch có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-265) — Một phòng chỉ phục vụ một nhóm mỗi lúc. Khi tiền thuê khác nhau, lịch có nhiều nhóm nhất có thể thu ít tiền hơn.
- [Bài 202 · Đếm đường đi trên lưới](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-266) — Robot chỉ đi sang phải hoặc xuống dưới. Di chuyển vật cản để xem số đường đến từng ô và tới đích thay đổi ra sao.
- [Bài 203 · Người du lịch Held–Karp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-267) — Xuất phát từ A, đi qua mỗi thành phố còn lại đúng một lần và trở về A với tổng chi phí nhỏ nhất. Đổi giá đường để chọn lại tuyến.

### Quay lui và nhánh cận

- [Bài 204 · Sinh hoán vị bằng quay lui](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-283) — Sắp thẻ vào các vị trí. Bật điều kiện cấm đứng đúng chỗ để sinh các hoán vị không điểm cố định.
- [Bài 205 · Quay lui tìm tổng tập con](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-281) — Chọn một số phần tử của [2,3,4,6] để đạt tổng S. Dừng sớm khi tổng còn lại không đủ.
- [Bài 206 · Nhánh cận cho ba lô](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-282) — Lấy nghiệm ba lô phân số làm cận trên cho bài 0/1. Đo số nút được bỏ qua khi đã có phương án tốt.

### Duyệt và cấu trúc đồ thị

- [Bài 207 · BFS theo lớp và đường ngắn nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-245) — Đi từ A tới F có mấy lộ trình ít cạnh nhất? Ta đếm mọi đường tối ưu nhưng chỉ lưu một cha để dựng lại một đường.
- [Bài 208 · DFS và thời điểm vào, ra](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-246) — Chỉ với hai mốc thời gian trên mỗi đỉnh, ta biết đỉnh nào thuộc cây con nào và phát hiện được cung quay về tổ tiên.
- [Bài 209 · Sắp xếp tô pô bằng Kahn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-247) — Mỗi cung là một điều kiện tiên quyết. Tác vụ nào có thể làm ngay và làm sao nhận biết lịch không thể hoàn thành?
- [Bài 210 · Thành phần mạnh Kosaraju](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-248) — Có đường từ tam giác trái sang phải. Khi nào hai cụm tạo thành một vùng mà mọi cặp đỉnh đều đi lại được hai chiều?
- [Bài 211 · Tarjan tìm cầu và đỉnh khớp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-249) — Xóa một cạnh hoặc một đỉnh có thể làm mạng bị chia cắt. Hai phép so sánh low khác nhau ở dấu bằng, vì sao?

### Đường đi ngắn nhất

- [Bài 212 · Dijkstra và nhãn cố định](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-250) — Nhãn nào có thể chốt và nhãn nào chỉ là dự đoán tạm? Dựng cây đường ngắn nhất có hướng tới tất cả đỉnh.
- [Bài 213 · Bellman–Ford và chu trình âm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-251) — Đi nhiều vòng có thể khiến tổng giá giảm mãi. Hãy xác định những đỉnh thật sự bị ảnh hưởng từ nguồn đã chọn.
- [Bài 214 · Floyd–Warshall cho mọi cặp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-252) — Một đỉnh trung gian mới có thể cải thiện bao nhiêu cặp nguồn và đích? Theo dõi từng ô trong ma trận khoảng cách.

### Tập rời và cây khung

- [Bài 215 · DSU và nén đường đi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-253) — Hai phần tử có thuộc cùng nhóm? Hãy theo các liên kết cha và xem việc sửa đường đi giúp lần truy vấn sau ngắn hơn.
- [Bài 216 · Cây khung Kruskal](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-254) — Có thể nối tất cả trạm với tổng dây ít nhất bằng cách chọn từ danh sách cạnh đã sắp xếp. Làm sao tránh tạo vòng?
- [Bài 217 · Cây khung Prim](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-255) — Từ một trạm khởi đầu, ta nối từng đỉnh mới vào cùng một cây. Khóa của đỉnh khác khoảng cách từ nguồn thế nào?

### Luồng và ghép cặp

- [Bài 218 · Luồng cực đại Edmonds–Karp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-256) — Một đường đã dùng hết dung lượng lại cần nhường chỗ cho đường khác. Cung ngược trong mạng dư cho phép sửa quyết định cũ.
- [Bài 219 · Ghép cặp lớn nhất hai phía](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-257) — Ba sinh viên chọn đề tài, mỗi đề tài chỉ nhận một người. Đổi một ghép cũ có thể giúp thêm người nhận đề tài.

### Tìm mẫu trong chuỗi

- [Bài 220 · Tìm mẫu trực tiếp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-284) — Trượt mẫu qua từng vị trí hợp lệ của văn bản. Đếm cả những ký tự phải so lại.
- [Bài 221 · Khớp mẫu KMP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-285) — Dùng tiền tố cũng là hậu tố để tránh quay lại những ký tự đã đọc của văn bản.
- [Bài 222 · Hàm Z tìm chuỗi con](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-286) — Ghép mẫu, dấu phân tách và văn bản để biến tìm kiếm thành bài đo tiền tố chung.

### Hình học tính toán và quét sự kiện

- [Bài 223 · Bao lồi bằng chuỗi đơn điệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-287) — Căng dây quanh các điểm. Dời điểm giữa để xem khi nào nó trở thành đỉnh của bao lồi.
- [Bài 224 · Quét đường thẳng tính độ phủ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-288) — Tính tổng thời lượng có ít nhất một phòng bận. Đoạn trùng nhau chỉ được cộng một lần.

## 5. Trí tuệ nhân tạo · 58 bài

### Tác tử và tìm kiếm trên đồ thị

- [Bài 225 · Tác tử và hành động](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-21) — Một tác tử quan sát môi trường rồi chọn hành động. Với robot trong mê cung, trước tiên phải biết nó được phép bước tới đâu.
- [Bài 226 · Tìm theo chiều rộng (BFS)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-22) — Giống gợn sóng lan ra quanh một điểm, BFS xét hết các ô gần trước khi chuyển sang lớp xa hơn.
- [Bài 227 · Tìm theo chiều sâu (DFS)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-23) — DFS đi theo một nhánh cho đến khi gặp đích hoặc hết lối mới. Khi gặp ngõ cụt, thuật toán lùi lại để thử hướng khác.
- [Bài 228 · Tìm sâu dần IDS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-182) — Khi chưa biết đích ở sâu đến đâu, ta có thể duyệt sâu nhiều lần. Mỗi lần cho phép đi xa thêm một cạnh trước khi quay lại.
- [Bài 229 · BFS hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-183) — Hai đội tìm đường cùng lúc từ điểm đi và điểm đến. Khi hai vùng đã thăm chạm nhau, ta nối hai chuỗi cha thành một tuyến.
- [Bài 230 · Tìm kiếm chi phí đồng nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-181) — Đường ít cạnh có thể đắt hơn đường vòng. UCS ưu tiên chi phí đã trả và chỉ kết luận khi lấy đích khỏi hàng đợi.
- [Bài 231 · Tìm kiếm tham lam theo h](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-184) — Chỉ nhìn khoảng cách ước lượng còn lại, tác tử có thể đến đích rất nhanh nhưng bỏ lỡ tuyến rẻ hơn.
- [Bài 232 · A* và ước lượng khoảng cách](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-24) — Để tìm đường, A* cân nhắc cả quãng đã đi và quãng dự đoán còn lại. Robot chọn ô có tổng chi phí ước tính nhỏ nhất.
- [Bài 233 · IDA* và ngưỡng chi phí](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-185) — IDA* dùng bộ nhớ theo đường đi hiện tại. Mỗi lượt duyệt sâu chỉ đi qua những nút có tổng chi phí ước tính không vượt ngưỡng.
- [Bài 234 · A* có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-186) — Tăng ảnh hưởng của heuristic có thể giảm số nút phải xét nhưng làm lời giải đắt hơn. Hãy tìm trọng số khiến tuyến đường đổi.

### Tìm kiếm cục bộ và tiến hóa

- [Bài 235 · Leo đồi và khởi động lại](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-187) — Đi tới hàng xóm tốt nhất có thể khiến ta mắc kẹt ở một đỉnh thấp. Thử leo lần nữa từ một sườn khác và giữ kỷ lục.
- [Bài 236 · Mô phỏng tôi luyện](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-188) — Chấp nhận một bước giảm điểm đôi khi giúp vượt qua thung lũng. Nhiệt độ điều khiển mức sẵn lòng thử nước đi mạo hiểm.
- [Bài 237 · Tìm kiếm Tabu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-189) — Một bộ nhớ ngắn hạn ngăn tác tử quay lại đỉnh vừa rời. Nhờ đó tác tử có thể đi xuống sườn rồi tìm một đỉnh cao hơn.
- [Bài 238 · Giải thuật di truyền](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-190) — Quần thể chuỗi bit tiến hóa qua chọn lọc, lai ghép và đột biến. Hãy đổi điểm cắt để ghép hai nửa tốt thành một cá thể mới.
- [Bài 239 · Tối ưu bầy đàn PSO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-191) — Ba hạt dò tìm cực tiểu trên một trục. Chúng phối hợp quán tính, ký ức tốt nhất của từng hạt và nghiệm tốt nhất cả bầy.
- [Bài 240 · Tối ưu đàn kiến ACO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-192) — Mỗi con kiến chọn lối đi dựa trên độ dài và dấu mùi của đàn. Tuyến được nhiều kiến chọn sẽ để lại dấu mùi đậm hơn ở vòng sau.

### Trò chơi và tương tác chiến lược

- [Bài 241 · Minimax trong trò chơi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-25) — Bạn muốn đạt điểm cao, còn đối thủ muốn hạ điểm của bạn. Minimax tính ngược từ kết quả cuối để tìm nước đi bảo đảm nhất.
- [Bài 242 · Cắt tỉa Alpha–Beta](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-217) — Bỏ qua lá không thể cải thiện quyết định của MAX. Đổi thứ tự duyệt để đo phần việc tiết kiệm.
- [Bài 243 · Negamax và phép đổi dấu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-220) — Dùng cùng một phép lấy cực đại ở mọi tầng bằng cách đổi góc nhìn sau mỗi lượt.
- [Bài 244 · Expectimax và nút cơ hội](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-218) — So sánh hai lựa chọn có kết quả ngẫu nhiên khi biết phân phối xác suất.
- [Bài 245 · Tìm kiếm cây Monte Carlo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-219) — Chia ngân sách thử nghiệm cho hai lối đi. Quan sát UCT cân bằng thăm dò và khai thác.
- [Bài 246 · Cân bằng Nash hỗn hợp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-221) — Hai người chọn hàng và cột đồng thời. Tìm tỉ lệ trộn khiến đối thủ không có lợi khi đổi chiến lược.
- [Bài 247 · Ghép cặp Gale–Shapley](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-222) — Phân công ba sinh viên cho ba phòng thí nghiệm. Một phòng có thể thay người đang tạm giữ.

### Thỏa mãn ràng buộc

- [Bài 248 · Thỏa mãn ràng buộc (CSP)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-43) — Bốn trạm vô tuyến dùng chung các kênh. Hai trạm nối với nhau không thể dùng cùng kênh. Cần ít nhất bao nhiêu kênh?
- [Bài 249 · Quay lui với MRV và bậc](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-193) — Khi lịch thi chưa đầy, nên xếp lớp ít lựa chọn hay lớp có nhiều liên hệ trước? Quan sát lúc một nhánh buộc phải quay lui.
- [Bài 250 · Kiểm tra trước và LCV](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-194) — Hai ca đều hợp lệ cho B, nhưng một ca làm ba lớp mất lựa chọn. Ta tính trước tác động này ra sao?
- [Bài 251 · Nhất quán cung với AC-3](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-195) — Ba công đoạn phải làm theo thứ tự X < Y < Z. Khi hạn cuối đổi, một ngày từng hợp lệ có thể mất toàn bộ ngày hỗ trợ.
- [Bài 252 · N hậu với min-conflicts](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-196) — Bàn cờ đã có đủ hậu nhưng còn các cặp tấn công nhau. Mỗi lần chỉ được sửa một cột, nên đặt hậu ở hàng nào?

### Logic và suy diễn

- [Bài 253 · Kiểm tra mô hình mệnh đề](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-197) — Biết mưa làm ướt đường có đủ để kết luận đường ướt là do mưa? Một hàng trong bảng chân trị có thể bác bỏ suy luận.
- [Bài 254 · Hợp giải bằng phản chứng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-198) — Thêm phủ định của điều cần chứng minh vào các giả thiết. Hai vế đối nhau có thể dẫn đến mệnh đề rỗng không?
- [Bài 255 · Suy diễn tiến với luật Horn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-199) — Từ tín hiệu của nhà xưởng, luật nào đủ điều kiện kích hoạt? Theo dõi từng tiền đề bằng bộ đếm để tránh suy diễn lặp.
- [Bài 256 · Suy diễn lùi theo mục tiêu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-200) — Muốn biết đã gửi tin chưa, ta có thể truy ngược từ T về các điều kiện đủ, ngay cả khi luật tạo thành vòng.
- [Bài 257 · Hợp nhất trong logic vị từ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-201) — Làm sao để hai biểu thức quan hệ trở thành giống hệt nhau? Hãy tìm phép thế mà không gán thừa cho các biến.
- [Bài 258 · DPLL cho bài toán SAT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-202) — Một tuyển chỉ còn duy nhất một cách làm đúng. Tận dụng điều đó để tìm phép gán thỏa mãn trước khi phải thử hai nhánh.

### Biểu diễn tri thức

- [Bài 259 · Mạng ngữ nghĩa và kế thừa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-204) — Biết chim thường bay, vì sao ta vẫn kết luận chim cánh cụt không bay? Hãy lần theo nguồn của từng thuộc tính.
- [Bài 260 · Suy luận mờ Mamdani](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-203) — Một phòng vừa hơi ấm vừa khá ẩm. Làm thế nào biến các mô tả có mức độ thành một lệnh tốc độ quạt cụ thể?

### Lập kế hoạch tự động

- [Bài 261 · Lập kế hoạch tiến STRIPS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-223) — Chuyển các mệnh đề đúng thành trạng thái mới bằng danh sách thêm và xóa.
- [Bài 262 · Hồi quy mục tiêu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-224) — Từ mục tiêu giao hàng, tìm điều kiện cần thỏa ngay trước mỗi hành động.
- [Bài 263 · Graphplan và loại trừ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-225) — Có thể vừa sở hữu bánh vừa từng ăn bánh sau mấy tầng hành động? Kiểm tra cặp loại trừ.
- [Bài 264 · Heuristic h_max và h_add](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-226) — Cùng một chiếc chìa mở hai cửa. So ước lượng chi phí khi lấy cực đại và khi cộng các mục tiêu.
- [Bài 265 · Lập kế hoạch phân cấp HTN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-227) — Tách nhiệm vụ giao hàng thành việc con. Phương pháp nào áp dụng được phụ thuộc vị trí robot.

### Xác suất và suy luận chính xác

- [Bài 266 · Cập nhật xác suất Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-205) — Dự báo cho biết trời sắp mưa. Để tính khả năng trời thực sự mưa, cần xét cả tỷ lệ cảnh báo nhầm và tần suất mưa ban đầu.
- [Bài 267 · Liệt kê trong mạng Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-206) — Sân ướt có thể do mưa, do tưới hoặc cả hai. Liệt kê bốn tình huống để tính xác suất trời đã mưa khi thấy sân ướt.
- [Bài 268 · D-separation và nút hội tụ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-207) — Trước khi nhìn sân, biết vòi tưới bật không làm thay đổi xác suất mưa. Sau khi thấy sân ướt, mối liên hệ có thể xuất hiện.
- [Bài 269 · Khử biến trong mạng Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-208) — Khi mây ảnh hưởng cả mưa và tưới, hai biến này không còn độc lập. Thử hai thứ tự khử để tính cùng một hậu nghiệm.
- [Bài 270 · Lan truyền niềm tin trên cây](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-209) — Trên cây, mỗi nhánh chỉ cần gửi một bảng nhỏ tới nút kế bên. Hai cảm biến cùng cung cấp bằng chứng cho khả năng có mưa.

### Lấy mẫu và lọc trạng thái

- [Bài 271 · Lấy mẫu loại bỏ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-210) — Sinh các ngày thời tiết giả lập, rồi chỉ giữ những ngày khớp bằng chứng sân ướt. Trong nhóm giữ lại, bao nhiêu ngày có mưa?
- [Bài 272 · Lấy mẫu có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-211) — Thay vì rút lại trạng thái sân ướt, giữ W = 1 và cân từng mẫu theo khả năng tạo ra quan sát này.
- [Bài 273 · Lấy mẫu Gibbs](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-212) — Biết sân ướt, ta luân phiên cập nhật hai nguyên nhân. Mỗi lần chỉ cần xét phân phối của một biến khi giữ biến còn lại cố định.
- [Bài 274 · Bộ lọc hạt định vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-213) — Robot không biết chính xác mình đang ở đâu. Sáu hạt giữ sáu giả thuyết vị trí, sau đó một phép đo sẽ thay đổi trọng số từng hạt.

### Ra quyết định khi có bất định

- [Bài 275 · Giá trị của thông tin](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-214) — Mang áo mưa có một chi phí nhỏ. Đi tay không có thể tốn nhiều hơn nếu mưa. Nên trả bao nhiêu để biết thêm dự báo?
- [Bài 276 · Quyết định Markov và Bellman](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-42) — Robot lấy ngay 4 điểm hay thử giành 10 điểm? Nếu thử thất bại, robot mất 1 điểm và phải quyết định lại.
- [Bài 277 · Lặp giá trị trên hành lang](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-228) — Robot có thể dừng lấy 2 điểm hoặc thử đi về đích 8 điểm. Thời gian còn lại làm thay đổi chính sách.
- [Bài 278 · Lặp chính sách trong MDP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-215) — Một robot ở hai trạm có thể ở lại nhận thưởng hoặc đổi trạm. Đánh giá chính sách hiện tại rồi tìm hành động tốt hơn.
- [Bài 279 · Quyết định POMDP với niềm tin](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-216) — Có hổ sau một trong hai cửa. Ta chỉ biết xác suất hổ ở trái. Nên mở cửa, rời đi hay trả phí để nghe thêm một lần?

### Robot và phối hợp đa tác tử

- [Bài 280 · Định vị bằng bộ lọc lưới](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-229) — Ước lượng vị trí trên hành lang vòng tròn khi bánh xe trượt và cảm biến màu có nhiễu.
- [Bài 281 · Cây khám phá nhanh RRT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-230) — Trồng cây đường đi liên tục quanh cột chắn. Thử kéo vật cản để kiểm tra lại cả đoạn nối.
- [Bài 282 · Đặt chỗ theo thời gian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-231) — Hai robot đổi đầu hành lang qua ô tránh. Tìm lịch không trùng vị trí và không đổi chỗ trên một cạnh.

## 6. Máy học · 87 bài

### Nền tảng và đánh giá

- [Bài 283 · Đặc trưng, nhãn và chia tập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-26) — Biết diện tích căn hộ, ta có thể ước tính giá bán. Cần giữ lại vài căn để kiểm tra xem máy dự đoán tốt đến đâu.
- [Bài 284 · Hồi quy tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-27) — Một đường thẳng cho ta dự đoán ở mỗi giá trị đầu vào. Đoạn nối dọc từ đường tới điểm thật cho thấy độ lệch.
- [Bài 285 · Hạ gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-28) — Hãy tìm đáy đường cong sai số. Gradient cho biết chiều tăng nhanh của sai số, nên ta thử bước theo chiều ngược lại.
- [Bài 286 · K láng giềng gần nhất](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-29) — Một điểm chưa có nhãn sẽ thuộc nhóm nào? Thuật toán k-NN hỏi những điểm ở gần nhất và chọn nhãn được nhiều phiếu nhất.
- [Bài 287 · Quá khớp và chọn mô hình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-30) — Một mô hình nhớ cả nhiễu trong dữ liệu học có thể mắc nhiều lỗi hơn trên mẫu mới. Hãy so sánh hai nhóm cột sai số.
- [Bài 288 · Kiểm định chéo K phần](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-85) — Một lần chia dữ liệu có thể cho kết quả quá lạc quan. K-fold cho từng mẫu làm dữ liệu xác thực đúng một lần.
- [Bài 289 · Ma trận nhầm lẫn và ROC–AUC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-86) — Hạ ngưỡng phát hiện thường tìm thêm ca dương nhưng cũng làm tăng báo động giả. Đường ROC ghi lại sự đánh đổi này.

### Tiền xử lý và chọn mô hình

- [Bài 290 · Điền khuyết và chuẩn hóa](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-125) — Một cảm biến mất một lần đo. Dùng dữ liệu huấn luyện để điền ô trống và đổi đơn vị trước khi dự đoán.
- [Bài 291 · Chọn biến bằng kiểm định χ²](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-126) — Một từ xuất hiện thường xuyên hơn trong thư rác. So sánh số đếm quan sát với số đếm kỳ vọng nếu từ và nhãn độc lập.
- [Bài 292 · Tạo mẫu thiểu số với SMOTE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-127) — Tạo thêm một quan sát trong đoạn nối hai điểm thiểu số. Vị trí láng giềng quyết định vùng được bổ sung.
- [Bài 293 · Tìm kiếm lưới với Grid Search](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-128) — Chọn mức phạt Ridge bằng dự đoán trên mẫu chưa tham gia khớp. Mỗi cột là một ứng viên, mỗi hàng là một nếp.
- [Bài 294 · Hiệu chuẩn bằng hồi quy đẳng điệu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-129) — Điểm càng cao cần đi kèm xác suất không giảm. Gộp các nhóm lân cận đang vi phạm thứ tự này.

### Hồi quy, tối ưu và bất định

- [Bài 295 · Bình phương tối thiểu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-51) — Giảm tổng bình phương phần dư. Điểm có x lớn ảnh hưởng mạnh đến độ dốc.
- [Bài 296 · Hồi quy tuyến tính bội](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-101) — Hai đầu vào cùng giải thích một đầu ra. Thử đổi một quan sát ở góc và nhìn mặt phẳng dự đoán nghiêng theo cả hai hướng.
- [Bài 297 · Hồi quy Ridge](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-52) — Phạt độ lớn bình phương của hệ số để giảm phương sai, chấp nhận một phần độ chệch.
- [Bài 298 · Hồi quy Lasso](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-53) — Chuẩn L1 có thể đưa hệ số về đúng 0, phù hợp khi giả thiết chỉ vài đặc trưng hữu ích.
- [Bài 299 · Elastic Net](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-54) — Kết hợp khả năng chọn biến của Lasso và co hệ số của Ridge.
- [Bài 300 · Hồi quy đa thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-55) — Bổ sung x² để khớp độ cong. Hàm phi tuyến theo x nhưng vẫn tuyến tính theo các hệ số.
- [Bài 301 · Hồi quy Huber](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-56) — Giới hạn ảnh hưởng của phần dư lớn bằng cách chuyển từ mất mát bậc hai sang tuyến tính.
- [Bài 302 · Hồi quy phân vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-102) — Khi báo thời gian chờ, dự đoán quá thấp có thể đắt hơn dự đoán quá cao. Phân vị τ cho phép đặt hai mức phạt khác nhau.
- [Bài 303 · Hồi quy Poisson](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-103) — Cần dự đoán số cuộc gọi trong một ca trực ngắn. Tách tốc độ gọi mỗi giờ khỏi thời lượng quan sát để so sánh các ca.
- [Bài 304 · Hồi quy bền vững RANSAC](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-104) — Một cảm biến đôi khi báo sai rất xa. RANSAC thử các đường qua hai điểm rồi tìm đường được nhiều quan sát ủng hộ.
- [Bài 305 · Hồi quy véc-tơ hỗ trợ SVR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-105) — Một độ lệch nhỏ có thể chấp nhận được. SVR đặt một dải dung sai quanh đường dự đoán và chỉ phạt phần vượt ra ngoài.
- [Bài 306 · Hồi quy k láng giềng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-106) — Muốn dự đoán một giá trị liên tục, ta có thể lấy trung bình nhãn của những mẫu gần nhất thay vì bỏ phiếu theo lớp.
- [Bài 307 · Hạ gradient ngẫu nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-87) — SGD cập nhật tham số từ từng mẫu, thay vì chờ tính hết gradient của toàn bộ tập học.
- [Bài 308 · Hồi quy Bayes](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-88) — Cập nhật cả phân phối của hệ số sau mỗi lần quan sát để theo dõi độ bất định.
- [Bài 309 · Hồi quy quá trình Gaussian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-96) — Hồi quy quá trình Gaussian cho cả dự đoán trung bình và độ bất định tại từng điểm. Dữ liệu gần đó giúp thu hẹp khoảng dự đoán.

### Phân loại và biên quyết định

- [Bài 310 · Hồi quy logistic](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-57) — Biến điểm tuyến tính thành xác suất và tối thiểu hóa entropy chéo nhị phân.
- [Bài 311 · Softmax đa lớp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-107) — Ba lớp cùng cạnh tranh cho một mẫu. Softmax biến ba điểm số thành xác suất có tổng bằng 1 rồi dùng nhãn thật để sửa trọng số.
- [Bài 312 · Perceptron](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-58) — Sửa vectơ trọng số mỗi khi mẫu nằm sai phía biên tuyến tính hoặc đúng trên biên.
- [Bài 313 · SVM tuyến tính](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-59) — Tìm siêu phẳng có lề lớn bằng mất mát bản lề và phạt chuẩn trọng số.
- [Bài 314 · SVM với nhân RBF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-60) — Thay tích vô hướng bằng độ tương tự Gaussian để tạo đường phân chia phi tuyến.
- [Bài 315 · Phân biệt tuyến tính LDA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-61) — Giả sử hai lớp Gaussian dùng chung ma trận hiệp phương sai. Hiệu hai điểm log tạo biên tuyến tính.
- [Bài 316 · Phân biệt bậc hai QDA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-62) — Cho mỗi lớp một ma trận hiệp phương sai riêng để mô hình hóa đám mây khác hình dạng.
- [Bài 317 · Naive Bayes Gaussian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-63) — Tách mật độ mỗi lớp thành tích các mật độ một chiều theo giả thiết độc lập có điều kiện.
- [Bài 318 · Naive Bayes đa thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-64) — Bộ lọc thư rác có thể dùng tần suất từ để tính tỉ số xác suất giữa hai lớp.
- [Bài 319 · Bayes Bernoulli](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-108) — Một từ không có mặt cũng là bằng chứng. Bayes Bernoulli dùng cả sự xuất hiện lẫn sự vắng mặt để phân loại thư.

### Cây quyết định và học tổ hợp

- [Bài 320 · CART và chỉ số Gini](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-65) — Tìm một ngưỡng nhị phân làm độ hỗn tạp có trọng số của hai nút con nhỏ nhất.
- [Bài 321 · ID3 và entropy](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-66) — Đo lượng thông tin thu được sau khi chọn một thuộc tính nhị phân.
- [Bài 322 · Bagging](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-67) — Lấy mẫu có hoàn lại nhiều lần, học các cây riêng rồi bỏ phiếu để giảm phương sai.
- [Bài 323 · Rừng ngẫu nhiên](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-68) — Random Forest kết hợp lấy mẫu có hoàn lại với chọn ngẫu nhiên tập đặc trưng tại nút.
- [Bài 324 · AdaBoost](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-69) — Tăng trọng số các quan sát bị phân loại sai để cây tiếp theo tập trung vào chúng.
- [Bài 325 · Gradient Boosting](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-70) — Học từng cây trên phần dư của mô hình hiện tại để giảm lỗi bình phương.
- [Bài 326 · XGBoost và độ lợi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-71) — Dùng đạo hàm bậc hai của hàm mất mát để ước lượng giá trị lá có phạt L2.
- [Bài 327 · LightGBM và tăng trưởng theo lá](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-98) — Mỗi lần tách, LightGBM ưu tiên lá có độ lợi lớn nhất trên toàn cây. Thử nguyên tắc này với một đặc trưng đã chia khoảng.
- [Bài 328 · CatBoost và mã hóa có thứ tự](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-99) — Mã hóa một nhóm bằng nhãn trung bình có thể vô tình tiết lộ chính nhãn đang dự đoán. CatBoost dùng thứ tự mẫu để tránh lỗi này.
- [Bài 329 · Stacking và dự đoán ngoài mẫu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-100) — Hai mô hình cơ sở cùng dự đoán một mục tiêu. Học cách phối hợp chúng từ những dự đoán ngoài tập huấn luyện của từng lượt.

### Phân cụm và ước lượng mật độ

- [Bài 330 · K-means](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-72) — Tối thiểu hóa tổng bình phương khoảng cách đến tâm gần nhất bằng cách luân phiên gán và cập nhật.
- [Bài 331 · Khởi tạo K-means++](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-92) — Hai tâm ban đầu quá gần nhau có thể làm K-means khó tìm được cụm tốt. K-means++ ưu tiên những điểm còn ở xa các tâm.
- [Bài 332 · K-medoids với PAM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-91) — Nếu phải chọn hai điểm giao hàng ngay tại nhà khách, vị trí trung bình có thể không hợp lệ. Medoid luôn là một mẫu có thật.
- [Bài 333 · Phân cụm mờ Fuzzy C-means](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-109) — Một điểm ở giữa hai cụm có thể thuộc cả hai ở những mức khác nhau. Cột hai màu cho thấy hai mức thuộc cộng lại bằng 1.
- [Bài 334 · Cây đặc trưng cụm BIRCH](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-110) — Làm sao gom dữ liệu đến liên tục khi không thể giữ mọi mẫu? Một bộ ba số đủ để cập nhật tâm và bán kính của một cụm.
- [Bài 335 · DBSCAN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-73) — Xác định vùng dày đặc bằng bán kính ε và số láng giềng tối thiểu, cho phép điểm nhiễu.
- [Bài 336 · Thứ tự mật độ OPTICS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-111) — Các thung lũng trên biểu đồ tiếp cận cho thấy những vùng điểm dày. OPTICS cho phép thử nhiều độ cao cắt trên cùng một thứ tự.
- [Bài 337 · Phân cụm phân cấp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-74) — Bắt đầu từ các cụm đơn và gộp hai cụm có khoảng cách liên kết đơn nhỏ nhất.
- [Bài 338 · Hỗn hợp Gaussian và EM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-75) — Mỗi mẫu có xác suất thuộc từng thành phần Gaussian. EM luân phiên ước lượng trách nhiệm và tham số.
- [Bài 339 · Mean Shift](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-76) — Đưa một điểm dò về đỉnh mật độ bằng cách lặp trung bình có trọng số theo khoảng cách.
- [Bài 340 · Ước lượng mật độ hạt nhân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-112) — Đặt một đường chuông trên mỗi quan sát. Khi cộng và chuẩn hóa các đường này, ta có một ước lượng mật độ liên tục.
- [Bài 341 · Phân cụm phổ trên đồ thị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-93) — Hai nhóm đỉnh có thể nằm gần nhau nhưng chỉ nối bằng một cạnh yếu. Phổ của ma trận Laplace giúp tìm ra ranh giới đó.

### Giảm chiều và phân rã ma trận

- [Bài 342 · Thành phần chính PCA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-77) — Chọn một trục để biểu diễn đám mây hai chiều bằng một tọa độ mỗi mẫu. PCA tìm hướng giữ phương sai lớn nhất.
- [Bài 343 · Phân rã giá trị kỳ dị SVD](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-78) — Một ma trận biến đường tròn đơn vị thành elip. Hai bán trục tiết lộ mức kéo giãn theo các phương đặc biệt.
- [Bài 344 · Phân rã không âm NMF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-79) — Một ma trận cường độ không âm có thể xấp xỉ bằng tổng các thành phần không âm. Mỗi thành phần chỉ cộng tín hiệu vào mẫu.
- [Bài 345 · Lân cận và t-SNE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-80) — t-SNE đặt các mẫu nhiều chiều lên bản đồ hai chiều bằng cách cố giữ những cặp có mức tương đồng cao ở gần nhau.
- [Bài 346 · PCA hạt nhân](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-95) — PCA hạt nhân tìm thành phần chính trong không gian đặc trưng phi tuyến chỉ từ những độ tương đồng giữa các mẫu.
- [Bài 347 · Tách nguồn bằng FastICA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-97) — Hai cảm biến thu các hỗn hợp khác nhau của hai nguồn độc lập. ICA tìm hướng chiếu có thể tách riêng từng tín hiệu.
- [Bài 348 · Khôi phục tọa độ bằng MDS](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-113) — Cho khoảng cách giữa bốn góc sân nhưng chưa biết tọa độ. MDS cổ điển dựng lại hình từ ma trận khoảng cách.
- [Bài 349 · Khoảng cách dọc mặt với Isomap](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-114) — Hai đầu chữ U ở gần nhau trong không gian nhưng cách xa nếu đi theo đường cong. Isomap thay khoảng cách thẳng bằng độ dài đường đi.
- [Bài 350 · Nhúng tuyến tính cục bộ LLE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-115) — Nếu mỗi mẫu được dựng lại từ vài láng giềng, ta có thể tìm tọa độ mới sao cho các trọng số dựng lại ấy vẫn phù hợp.

### Bất thường, gợi ý và luật kết hợp

- [Bài 351 · Ngoại lệ cục bộ với LOF](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-81) — Một điểm có thể nằm xa trung tâm mà vẫn thuộc một cụm dày. LOF so sánh mật độ tại điểm đó với mật độ của các láng giềng.
- [Bài 352 · Rừng cô lập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-82) — Một điểm nằm tách biệt thường dễ bị cô lập bằng ít nhát cắt ngẫu nhiên. Rừng cô lập lấy trung bình độ sâu trên nhiều cây.
- [Bài 353 · Phân rã ma trận gợi ý](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-83) — Mai đã chấm điểm hai phim. Có thể dự đoán hai ô còn thiếu từ cách những người khác chấm các phim này không?
- [Bài 354 · Gợi ý theo độ giống giữa phim](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-116) — Mai chưa xem phim D. Dùng đánh giá của những người đã xem cả bốn phim để đo xem D giống các phim A, B, C đến đâu.
- [Bài 355 · Luật kết hợp với Apriori](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-84) — Hai mặt hàng thường bán cùng nhau. Liệu một mặt hàng có thực sự xuất hiện nhiều hơn khi người mua đã chọn mặt hàng kia?
- [Bài 356 · Khai phá mẫu với FP-growth](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-94) — Khi nhiều giỏ có chung phần đầu, một cây tiền tố có thể lưu số lần xuất hiện và giúp tìm tập phổ biến mà không sinh toàn bộ ứng viên.

### Học bán giám sát và giải thích mô hình

- [Bài 357 · Lan truyền nhãn trên đồ thị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-130) — Hai đầu đường đi đã biết lớp. Các nút ở giữa trao đổi xác suất qua cạnh, với trọng số thể hiện độ tương đồng.
- [Bài 358 · Tầm quan trọng qua hoán vị](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-131) — Phá liên hệ giữa một cột và nhãn trong tập đánh giá. Mức tăng sai số cho biết mô hình dựa vào cột đó đến đâu.
- [Bài 359 · Giải thích dự đoán với SHAP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-132) — Chia chênh lệch của một dự đoán cho hai đặc trưng khi chúng tương tác. Thử thêm từng biến theo cả hai thứ tự.

### Mô hình chuỗi và trạng thái ẩn

- [Bài 360 · Thuật toán Forward cho HMM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-117) — Bạn chỉ thấy người đi đường mang ô hay không. Dưới một mô hình thời tiết đã biết, chuỗi quan sát đó có xác suất bao nhiêu?
- [Bài 361 · Giải mã Viterbi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-118) — Chuỗi thời tiết nào giải thích tốt nhất ba lần quan sát? Viterbi lưu đường có xác suất cao nhất đến mỗi trạng thái.
- [Bài 362 · Ước lượng Baum–Welch](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-119) — Không có nhãn thời tiết thật, có thể học xác suất chuyển từ dữ liệu mang ô không? Baum–Welch dùng số đếm kỳ vọng.
- [Bài 363 · Bộ lọc Kalman một chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-120) — Một cảm biến đo vị trí có nhiễu. Kalman kết hợp dự báo và số đo, dành trọng số cao hơn cho nguồn có độ bất định thấp hơn.

### Học tăng cường

- [Bài 364 · Khám phá với UCB1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-121) — Ba máy cho phần thưởng 0 hoặc 1. Nên chọn máy có kết quả tốt hay máy ít được thử? UCB1 cộng một khoản thưởng cho độ bất định.
- [Bài 365 · Học giá trị với TD(0)](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-122) — TD(0) học giá trị của một trạng thái sau mỗi lần chuyển. Mục tiêu dùng phần thưởng vừa nhận và ước lượng tại trạng thái kế tiếp.
- [Bài 366 · Đánh giá bằng Monte Carlo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-123) — Sau khi kết thúc một ván, ta biết chính xác các phần thưởng đã nhận. Monte Carlo dùng tổng thưởng từ mỗi lần ghé để học giá trị.
- [Bài 367 · Q-learning](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-89) — Robot có thể thử một lối đi tệ nhưng vẫn học cách định giá lựa chọn tốt nhất. Q-learning tách hành vi khám phá khỏi mục tiêu học.
- [Bài 368 · SARSA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-90) — Nếu robot vẫn thỉnh thoảng chọn nhánh nguy hiểm, giá trị đường dẫn đến ngã rẽ sẽ ra sao? SARSA học từ hành động thật sự được chọn.
- [Bài 369 · Gradient chính sách REINFORCE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-124) — Học trực tiếp xác suất chọn hành động. Sau một ván, REINFORCE điều chỉnh chính sách bằng tổng thưởng và đạo hàm log xác suất.

## 7. Học sâu · 58 bài

### Nơ-ron và mạng truyền thẳng

- [Bài 370 · Nơ-ron và tổng có trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-31) — Một nơ-ron kết hợp nhiều tín hiệu. Trọng số âm làm giảm tổng khi đầu vào dương, trọng số dương làm tăng tổng.
- [Bài 371 · Hàm kích hoạt ReLU](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-32) — ReLU giữ nguyên số dương và đưa mọi số âm về 0. Điểm gấp ở gốc giúp mạng biểu diễn các quan hệ phi tuyến.
- [Bài 372 · Sigmoid, tanh, Leaky ReLU và SiLU](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-163) — Một tín hiệu đi qua hàm kích hoạt. Độ dốc tại chính điểm đó quyết định phần gradient được truyền ngược.
- [Bài 373 · Lan truyền xuôi](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-33) — Cùng một đầu vào đi qua hai nhánh khác nhau. Mỗi nơ-ron ẩn dùng ReLU rồi chuyển kết quả tới nút cộng cuối cùng.
- [Bài 374 · Entropy chéo và làm trơn nhãn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-164) — Một mạng phân ba lớp tạo ba điểm số. Nhìn xác suất thay đổi và kiểm tra đạo hàm của mất mát theo từng điểm.
- [Bài 375 · Lan truyền ngược](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-34) — Dự đoán sai bao nhiêu và do trọng số nào? Lan truyền ngược lần theo các phép tính để đo độ nhạy của sai số với từng trọng số.
- [Bài 376 · Mạng MLP học XOR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-165) — Hai nơ-ron ẩn ReLU biến đổi bốn đỉnh hình vuông. Học trọng số đầu ra bằng toàn bộ bảng chân trị.

### Khởi tạo, chuẩn hóa và điều chuẩn

- [Bài 377 · Khởi tạo Xavier và He](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-166) — Vì sao một mạng sâu mất tín hiệu trước cả lần học đầu tiên? Thử truyền mômen bậc hai qua sáu lớp có cùng chiều rộng.
- [Bài 378 · Chuẩn hóa theo lô BatchNorm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-167) — Cùng một kênh của bốn mẫu được chuẩn hóa khi học. Khi dự đoán, mạng dùng thống kê đã lưu.
- [Bài 379 · LayerNorm và RMSNorm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-168) — Chuẩn hóa bốn đặc trưng của một token. So sánh tác động của việc trừ trung bình trong các khối Transformer.
- [Bài 380 · Điều chuẩn với Dropout](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-45) — Trong lúc học, Dropout tạm tắt một số kích hoạt. Mạng phải học cách dự đoán khi không thể luôn dựa vào một nhánh.

### Tối ưu và ổn định huấn luyện

- [Bài 381 · Momentum và Nesterov](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-169) — Quả cầu tích lũy vận tốc qua mỗi lần cập nhật. Nesterov đo độ dốc sau một bước nhìn trước.
- [Bài 382 · AdaGrad và RMSProp](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-170) — Những bước dốc lớn trong quá khứ ảnh hưởng đến bước hiện tại như thế nào? So sánh hai cách ghi nhớ bình phương gradient.
- [Bài 383 · Tối ưu bằng Adam](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-44) — Adam ước lượng cả hướng và độ lớn của gradient. Nhờ đó mỗi tham số có một độ dài bước cập nhật riêng.
- [Bài 384 · AdamW và suy giảm trọng số](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-171) — AdamW co trọng số riêng với bước đi thích nghi. So sánh λ = 0 và λ > 0 trên cùng hàm mục tiêu.
- [Bài 385 · Cắt theo chuẩn gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-172) — Một gradient lớn có thể làm bước cập nhật vượt xa vùng đang học. Giữ hướng và giới hạn độ dài bằng cùng một hệ số.
- [Bài 386 · Warmup và lịch cosine](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-173) — Điều chỉnh tốc độ học theo bước tối ưu. Một đoạn tăng tuyến tính nối với nửa chu kỳ cosine.

### Tích chập và thị giác máy tính

- [Bài 387 · Tích chập và phân loại ảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-35) — Máy nhìn chữ số qua các ô ảnh. Một bộ lọc trượt trên ảnh, tìm nét ngang rồi chuyển kết quả cho tầng phân loại.
- [Bài 388 · Bước trượt, đệm và độ giãn](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-133) — Cùng chín trọng số nhưng bộ lọc có thể nhìn xa hơn hoặc đi nhanh hơn. Hãy phân biệt khoảng cách lấy mẫu với bước dịch cả cửa sổ.
- [Bài 389 · Gộp cực đại và trung bình](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-134) — Lớp gộp rút gọn bản đồ đặc trưng. Phép gộp cũng quyết định vị trí nhận gradient khi huấn luyện.
- [Bài 390 · Gradient của bộ lọc tích chập](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-135) — Một trọng số được dùng tại nhiều vị trí ảnh. Khi học, mỗi vị trí gửi về một phần gradient để cùng sửa trọng số đó.
- [Bài 391 · Xếp tầng CNN từ LeNet đến VGG](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-136) — Thay một nhân 5×5 bằng hai tầng 3×3 ảnh hưởng thế nào đến số tham số, vùng tiếp nhận và kích thước đầu ra?
- [Bài 392 · Đường tắt trong ResNet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-137) — Đường tắt cộng trực tiếp đầu vào vào đầu ra của nhánh học. Khi truyền ngược, chính phép cộng này tạo thêm một đường cho gradient.
- [Bài 393 · Inception và tích chập 1×1](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-138) — Đưa cùng một bản đồ qua bốn nhánh song song. Nhân 1×1 có thể giảm số kênh trước phép lọc 3×3 hoặc 5×5 đắt hơn.
- [Bài 394 · Tách tích chập kiểu MobileNet](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-139) — Tách phép lọc không gian khỏi việc trộn kênh có thể giảm mạnh chi phí. So sánh hai cách xử lý cùng bản đồ 14×14.
- [Bài 395 · U-Net và phân đoạn ảnh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-140) — Dự đoán lớp cho từng điểm ảnh cần cả ngữ cảnh lẫn vị trí. U-Net ghép thông tin chi tiết từ nhánh mã hóa vào nhánh giải mã.
- [Bài 396 · YOLO, IoU và lọc hộp trùng](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-141) — Một vật có thể được dự đoán bởi nhiều hộp. Hãy kéo một hộp qua vật bên cạnh để thấy khi nào thuật toán NMS loại một phát hiện.
- [Bài 397 · Vision Transformer](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-142) — Thay vì đọc từng điểm ảnh, Vision Transformer chia ảnh thành mảnh rồi xử lý như một chuỗi. Kích thước mảnh quyết định chi phí chú ý.

### Mạng hồi tiếp và chuỗi

- [Bài 398 · RNN và hàm tanh](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-143) — Một cảm biến gửi ba số. Sau lần đọc cuối, mạng còn giữ được bao nhiêu thông tin từ lần đầu?
- [Bài 399 · Lan truyền ngược theo thời gian](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-144) — Một trọng số được dùng ba lần. Khi cập nhật nó, ta cộng những đạo hàm nào từ quá khứ?
- [Bài 400 · GRU và hai cổng nhớ](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-145) — Một ô GRU có thể giữ nguyên ký ức cũ nhưng đồng thời thử một nội dung thay thế. Hai cổng phối hợp ra sao?
- [Bài 401 · Bộ nhớ của LSTM](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-46) — Mạng hồi tiếp xử lý chuỗi theo thời gian. LSTM tách bộ nhớ bên trong khỏi tín hiệu gửi tới bước tiếp theo.
- [Bài 402 · RNN hai chiều](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-146) — Để gán nhãn cho một từ ở giữa câu, ta có thể đọc cả phần trước lẫn phần sau. Điều này thay đổi dự đoán thế nào?
- [Bài 403 · Seq2Seq với attention](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-147) — Mỗi lần sinh một từ, bộ giải mã nhìn lại câu nguồn. Từ nào của câu nguồn đóng góp nhiều nhất cho lần sinh kế tiếp?

### Biểu diễn từ và Transformer

- [Bài 404 · Word2Vec và lấy mẫu âm](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-148) — Với từ trung tâm “đọc”, ta muốn kéo “sách” lại gần và giảm điểm của hai từ nhiễu. Một bước học đổi các vectơ ra sao?
- [Bài 405 · Attention trong Transformer](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-47) — Mỗi vị trí trong chuỗi có thể tổng hợp tín hiệu từ nhiều vị trí khác. Attention dùng độ tương đồng để phân bổ trọng số.
- [Bài 406 · Mã hóa vị trí xoay RoPE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-149) — Hai từ cùng dịch sang phải ba vị trí. Vì sao tích vô hướng giữa truy vấn và khóa vẫn giữ nguyên?
- [Bài 407 · Attention đa đầu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-150) — Hai đầu đọc cùng ba token nhưng chú ý tới các vị trí khác nhau. Phép chiếu nào tạo ra khác biệt này?
- [Bài 408 · BERT và dự đoán từ bị che](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-151) — Trong câu “tôi [MASK] nhạc”, bộ mã hóa có thể dùng thông tin cả bên trái và bên phải để khôi phục từ bị che.
- [Bài 409 · GPT và giải mã nhân quả](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-152) — GPT dự báo từ kế tiếp mà không đọc trước đáp án. Mặt nạ tam giác chặn những đường truyền nào trong mỗi lớp?

### Tinh chỉnh và giải mã ngôn ngữ

- [Bài 410 · Tinh chỉnh hạng thấp LoRA](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-174) — Một ma trận lớn giữ nguyên. Nhánh phụ đi qua một nút thắt nhỏ để điều chỉnh đầu ra với ít tham số hơn.
- [Bài 411 · Chưng cất tri thức](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-175) — Mạng nhỏ học cả quan hệ giữa những lớp sai từ một mạng lớn. Nhiệt độ T làm mềm phân phối của hai mạng.
- [Bài 412 · Định tuyến chuyên gia MoE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-176) — Bộ định tuyến chọn một hoặc hai mạng con cho mỗi token. Theo dõi các đường được bật và cách các đầu ra được trộn.
- [Bài 413 · Lấy mẫu token với top-k và top-p](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-179) — Một mô hình ngôn ngữ đưa ra năm logit. Thay đổi nhiệt độ và cách lọc để thấy token nào còn cơ hội xuất hiện.
- [Bài 414 · Giải mã chùm Beam Search](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-180) — Lựa chọn tốt nhất ngay lúc này có thể làm hỏng cả chuỗi. Giữ nhiều nhánh và so sánh xác suất của từng đường đi.

### Mô hình sinh và khuếch tán

- [Bài 415 · Mã tự động và tái tạo](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-48) — Autoencoder học cách mã hóa dữ liệu rồi tái tạo đầu vào. Một lớp ẩn hẹp buộc mô hình giữ lại thông tin quan trọng.
- [Bài 416 · Mã hóa tự biến phân VAE](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-153) — Một đầu vào có thể ứng với nhiều mã ẩn. VAE học cả vị trí lẫn độ phân tán của các mã, rồi lấy mẫu để tái tạo dữ liệu.
- [Bài 417 · Mạng đối sinh GAN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-154) — Bộ sinh tạo mẫu giả. Bộ phân biệt học cách nhận ra chúng. Quan sát điều gì xảy ra khi hai bên lần lượt cập nhật tham số.
- [Bài 418 · WGAN với phạt gradient](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-155) — WGAN dùng một hàm chấm điểm thực. WGAN-GP kiểm soát độ dốc của hàm đó tại những điểm nằm giữa mẫu thật và giả.
- [Bài 419 · Luồng chuẩn hóa khả nghịch](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-156) — Khi kéo giãn một miền, mật độ xác suất tại đó giảm. Quan sát lưới bị biến dạng và dùng định thức để tính mật độ mới.
- [Bài 420 · DDPM và quá trình thêm nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-157) — Có thể chọn một mốc nhiễu và tạo ngay ảnh ở mốc đó. Ô vàng là điểm ảnh được dùng cho từng phép tính.
- [Bài 421 · DDPM và bước khử nhiễu](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-158) — Mạng ước lượng phần nhiễu trong xₜ. Dùng dự đoán đó để tính trung bình bước ngược, rồi thêm đúng lượng nhiễu còn lại.

### Đồ thị và học biểu diễn

- [Bài 422 · Tích chập trên đồ thị GCN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-159) — Các đỉnh có số hàng xóm khác nhau. GCN dùng bậc của cả hai đầu cạnh để cân bằng thông tin truyền tới từng đỉnh.
- [Bài 423 · Chú ý trên đồ thị GAT](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-160) — Cùng là hàng xóm nhưng mỗi đỉnh có thể đóng góp khác nhau. GAT học một hệ số chú ý cho từng liên kết đến đỉnh đích.
- [Bài 424 · Học tương phản SimCLR](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-161) — Hai góc nhìn từ cùng ảnh phải gần nhau trên không gian biểu diễn. Mỗi góc nhìn còn được so với các ảnh khác trong lô.
- [Bài 425 · Ghép ảnh và chữ với CLIP](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-162) — Mỗi ảnh có một mô tả đúng trong lô. CLIP học cả hai hướng, từ ảnh tìm chữ và từ chữ tìm ảnh.

### Học tăng cường sâu

- [Bài 426 · Mạng Q sâu DQN và Double DQN](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-177) — Từ một chuyển tiếp đã lưu, dùng mạng trực tuyến và mạng đích để tính mục tiêu rồi cập nhật giá trị hành động vừa làm.
- [Bài 427 · Tối ưu chính sách PPO](https://khainguyen54.github.io/tin-hoc-truc-quan/#bai-178) — Một hành động đã được lấy theo chính sách cũ. Thay đổi xác suất mới để xem phần nào của mục tiêu bị chặn.
