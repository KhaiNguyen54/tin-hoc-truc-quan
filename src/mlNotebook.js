// Standalone pencil-and-paper cases. The live trace follows the current lab inputs.
const mlExamples={
26:['w = (1/n) Σ(yᵢ/xᵢ),  MAE = (1/m) Σ|yⱼ − wxⱼ|',
 'Hai căn hộ có diện tích 40 và 50 m², giá 760 và 1 050 triệu đồng. Giữ riêng căn 60 m² giá 1 260 triệu.',
 'Đơn giá là 760/40 = 19 và 1 050/50 = 21. Mỗi căn có trọng số bằng nhau nên w = 20.',
 'Dự báo căn giữ riêng là 60×20 = 1 200 triệu. Sai số tuyệt đối bằng 60 triệu. Chỉ mở nhãn 1 260 sau khi dự báo.'],
27:['ŷ = wx + b,  L = (y − ŷ)²','Cho x = 3, y = 9, w = 2, b = 1.','Thế số cho ŷ = 2×3+1 = 7. Phần dư y − ŷ = 2.','L = 2² = 4. Nếu chỉ tăng b thêm 1, dự báo thành 8 và L giảm còn 1.'],
28:['wₜ₊₁ = wₜ − η∇L(wₜ)','Với L = (w−3)², đạo hàm tại w = 1 là 2×(1−3) = −4.','Dùng η = 0,25. Bước dịch là −0,25×(−4) = 1, đưa w lên 2.','L giảm từ 4 xuống 1. Vòng sau w = 2−0,25×(−2) = 2,5 và L = 0,25.'],
29:['ŷ = argmax_c Σᵢ∈Nₖ 𝟙[yᵢ=c]','Từ gốc, ba mẫu A(1,0), B(1,1), B(0,2) có khoảng cách 1, √2 và 2.','Với k = 3, cả ba bỏ phiếu. A nhận 1 và B nhận 2.','Chọn B. Nếu chỉ dùng k = 1, mẫu A gần nhất thắng. Cần chọn k trên tập xác thực.'],
30:['m* = argminₘ L_valid(m)','Ba mô hình có lỗi học 20%, 10%, 4% và lỗi xác thực 23%, 15%, 19%.','Chênh lệch xác thực trừ học lần lượt là 3, 5 và 15 điểm phần trăm.','Chọn mô hình thứ hai vì 15% là nhỏ nhất. Mô hình thứ ba giảm lỗi học thêm 6 điểm nhưng tăng lỗi xác thực 4 điểm.'],
85:['MAE_CV = (1/K) Σⱼ MAEⱼ  (các nếp cùng cỡ)','Ba nếp kiểm tra có sai số tuyệt đối (1,3), (0,2), (2,4). Mỗi nếp dùng mô hình học từ hai nếp kia.','MAE từng nếp bằng 2, 1 và 3.','MAE_CV = (2+1+3)/3 = 2. Nếu cỡ nếp khác nhau, dùng trọng số theo cỡ để tính MAE trên từng mẫu.'],
86:['AUC = P(s⁺ > s⁻) + ½P(s⁺ = s⁻)','So điểm dương (90,70,60) với điểm âm (80,40,20). Có 3×3 = 9 cặp.','Điểm 90 thắng 3 cặp, 70 thắng 2, 60 thắng 2. Không có cặp hòa.','AUC = 7/9 ≈ 0,778. Ở ngưỡng 70, TPR = 2/3 và FPR = 1/3 là một điểm trên đường ROC.'],
51:['w = Σxy / Σx²','Dùng x = (1,2,3,4,5), y = (1,3,4,5,7) và chặn bằng 0.','Σxy = 1+6+12+20+35 = 74. Σx² = 1+4+9+16+25 = 55.','w = 74/55. Tại x = 5, phần dư 7−370/55 = 3/11.'],
52:['w = Σxy / (Σx² + λ)','Với mô hình qua gốc và phạt λw²/2, dùng Σxy = 74, Σx² = 55.','Đặt λ = 10. Đạo hàm bằng 0 cho 65w = 74.','w ≈ 1,138. Tại x = 5, ŷ ≈ 5,692 so với 6,727 khi λ = 0.'],
53:['S(t,λ) = sign(t) max(|t|−λ,0),  w = S(Σxy,λ)/Σx²','Dùng t = 74, Σx² = 55 và λ = 10.','Ngưỡng mềm cho S = 1×max(74−10,0) = 64. Chia 55 được w ≈ 1,164.','Tăng λ lên 75. S = 0 và hệ số biến mất. Ngưỡng phụ thuộc cách chuẩn hóa hàm mất mát.'],
54:['w = S(Σxy, λ/2) / (Σx² + λ/2)','Chia đều mức phạt λ = 10 cho hai thành phần L1 và L2.','Tử số sau ngưỡng mềm là 74−5 = 69. Mẫu số sau phạt bậc hai là 55+5 = 60.','w = 69/60 = 1,15. Điểm x = 5 có dự đoán 5,75 và phần dư 7−5,75 = 1,25.'],
55:['ŷ = wx + bx²,  (XᵀX + λI)β = Xᵀy','Với mẫu (1,3), (2,8) và λ = 0, cột thứ hai là (1,4).','Hai phương trình w+b = 3 và 2w+4b = 8 cho 2b = 2, vậy b = 1 và w = 2.','Tại x = 3 dự báo 2×3+9 = 15. Khớp đúng hai mẫu chưa đảm bảo ngoại suy chính xác.'],
56:['uᵢ = min(1, δ/|rᵢ|),  w′ = Σuᵢxᵢyᵢ / Σuᵢxᵢ²','Bắt đầu w = 1, δ = 1 với hai mẫu (1,1) và (2,6). Phần dư là 0 và 4.','Quy ước u = 1 khi phần dư bằng 0. Hai trọng số là 1 và 1/4.','Khớp lại được w′ = (1+12/4)/(1+4/4) = 2. OLS không trọng số cho 13/5 = 2,6.'],
87:['w′ = w − η(w − yᵢ)','Dự báo hằng số w = 2. Rút mẫu có yᵢ = 5 và lấy η = 0,1.','Gradient của nửa bình phương sai số mẫu là 2−5 = −3.','w′ = 2−0,1×(−3) = 2,3. Nếu mẫu kế tiếp có y = 1, w lại giảm còn 2,17.'],
88:['τ′ = τ + x²,  m′ = (τm + xy)/τ′  (nhiễu có phương sai 1)','Tiên nghiệm w có trung bình 0, độ chính xác τ = 1. Quan sát (1,2).','τ′ = 2 và m′ = (0+2)/2 = 1. Phương sai mới là 1/2.','Thêm (2,3). Độ chính xác tăng thành 6, trung bình bằng (2×1+6)/6 = 4/3.'],
96:['μ* = k*ᵀ(K + σ²I)⁻¹y,  s² = k** − k*ᵀ(K + σ²I)⁻¹k*','Một mẫu có y = 2, nhân tại mẫu bằng 1, nhiễu có phương sai 0,04. Dự báo hàm ẩn ngay tại mẫu.','Giải 1,04α = 2 cho α ≈ 1,923. Vì k* = 1 nên μ* ≈ 1,923.','s² = 1−1/1,04 ≈ 0,0385. Dự báo một phép đo mới cần cộng thêm 0,04.'],
57:['p = 1/(1+e⁻ᶻ),  ∇wL = (p−y)x','Đặt w = 0, b = 0. Với x = (−3,−1) và y = 0, logit z = 0, xác suất p = 0,5.','Gradient theo w là (−1,5; −0,5) và theo b là 0,5.','Với η = 0,15, w mới bằng (0,225; 0,075) và b = −0,075. Logit mới −0,825 cho p ≈ 0,305.'],
58:['m = y(wᵀx+b),  m ≤ 0 ⇒ (w,b) ← (w+yx,b+y)','Khởi tạo w = (0,0), b = 0. Xét x = (2,−1), y = 1.','Lề bằng 0 nên cập nhật w = (2,−1), b = 1.','Điểm sau cập nhật là 2×2+(−1)²+1 = 6. Mẫu này đã ở đúng phía.'],
59:['L = λ‖w‖²/2 + max(0, 1−y(wᵀx+b))','Cho w = 1, b = 0, x = 0,5, y = 1. Lề 0,5 nhỏ hơn 1.','Với λ = 0,2 và η = 0,15, phần co đưa w về 0,97. Phần hinge cộng 0,075.','w′ = 1,045, b′ = 0,15. Lề mới là 0,6725. Dù đúng lớp, điểm vẫn nằm trong lề.'],
60:['f(x) = Σ αᵢyᵢ exp(−γ‖xᵢ−x‖²)','Đặt γ = 0,5, hai tâm 0 và 2 có nhãn +1 và −1. Cả hai hệ số bằng 1.','Tại x = 0, hai trọng số hạt nhân là 1 và e⁻² ≈ 0,135.','f(0) ≈ 0,865 nên chọn lớp dương. Tại x = 1 hai trọng số bằng nhau, điểm nằm trên biên.'],
61:['gₖ = −½(x−μₖ)ᵀΣ⁻¹(x−μₖ) + ln πₖ','Hai lớp cùng phương sai 2, μ lần lượt 0 và 4. Xét x = 1, hai tiên nghiệm bằng nhau.','Bình phương khoảng cách đã chuẩn hóa là 1/2 và 9/2.','Khử phần ln π chung, so sánh −0,25 và −2,25. Chọn lớp thứ nhất, biên nằm tại x = 2.'],
62:['gₖ = −½[(x−μₖ)²/σₖ² + ln σₖ²] + ln πₖ','Hai lớp có trung bình 0, phương sai 1 và 4, tiên nghiệm bằng nhau.','Tại x = 2, đại lượng trong ngoặc là 4 và 1+ln 4 ≈ 2,386.','Điểm phân biệt bỏ phần chung là −2 và −1,193. Chọn lớp thứ hai dù hai tâm trùng nhau.'],
63:['p(k | x) ∝ πₖ ∏ⱼ N(xⱼ | μₖⱼ, σₖⱼ²)','Tâm A = (0,0), B = (1,1). Mọi phương sai là 1, các biến độc lập có điều kiện, tiên nghiệm bằng nhau.','Tại (0,0), tỉ số mật độ A/B cho từng biến là exp(1/2).','Nhân hai tỉ số được e. Xác suất A là e/(1+e) ≈ 0,731.'],
64:['log odds = ln(π₁/π₀) + Σ nₜ ln(P(t|1)/P(t|0))','Hai lớp đồng xác suất. Với từ “quà” tỉ số xác suất là 9/2, với từ “mai” là 2/4.','Hai lần “quà” và một lần “mai” cho odds = (9/2)²×(2/4) = 10,125.','Xác suất thư rác là 10,125/(1+10,125) ≈ 0,910. Mỗi lần lặp lại đều đóng góp.'],
65:['G = 1−Σpₖ²,  J = Σ(nᵢ/n)Gᵢ','Chia tám mẫu thành hai nhóm bốn. Bên trái có một dương, bên phải toàn dương.','Gini trái = 1−(1/4)²−(3/4)² = 0,375. Bên phải bằng 0.','J = 0,5×0,375 = 0,1875. Gini gốc là 2×5×3/64 = 0,46875. Mức giảm là 0,28125.'],
66:['H = −Σ pₖ log₂ pₖ,  IG = H(gốc) − Σ(nᵢ/n)Hᵢ','Nút có năm dương và ba âm cho H ≈ 0,9544 bit.','Tách thành hai nhóm bằng nhau, tỉ lệ dương 1/4 và 1. Entropy hai nhóm là 0,8113 và 0.','IG ≈ 0,9544−0,8113/2 ≈ 0,5488 bit. Ưu tiên độ lợi lớn hơn.'],
67:['P(i nằm ngoài mẫu) = (1−1/n)ⁿ','Rút bốn lần có hoàn lại từ bốn mẫu. Mỗi lần xác suất bỏ qua A là 3/4.','Cả bốn lần đều bỏ qua A có xác suất 81/256 ≈ 0,316.','Trung bình 4×81/256 ≈ 1,266 mẫu không xuất hiện. Chỉ dùng các cây bỏ qua A để dự báo ngoài túi cho A.'],
68:['Var(trung bình) = σ²[ρ+(1−ρ)/B]','Giả sử mười cây cùng phương sai 1 và tương quan từng cặp 0,2.','Phương sai tổng là 10×1+10×9×0,2 = 28.','Chia cho 10² được 0,28. Với vô số cây vẫn còn 0,2. Lấy ngẫu nhiên đặc trưng có thể giảm tương quan.'],
69:['α = ½ ln((1−ε)/ε),  w′ᵢ ∝ wᵢ exp(−αyᵢhᵢ)','Tám mẫu đồng trọng số, một mẫu sai nên ε = 1/8.','α = ½ ln 7 ≈ 0,973. Mẫu sai nhân √7, mỗi mẫu đúng nhân 1/√7.','Tổng trọng lượng bảy mẫu đúng bằng một mẫu sai. Sau chuẩn hóa, mẫu sai nhận 1/2 và mỗi mẫu đúng 1/14.'],
70:['r = y−F,  F′ = F + ηh','Với mất mát bình phương, xét hai mẫu cùng lá có y = (2,4) và F = (2,2).','Phần dư 0 và 2. Giá trị lá tốt nhất là trung bình (0+2)/2 = 1.','Với η = 0,5, cả hai dự báo thành 2,5. Tổng lỗi bình phương giảm từ 4 xuống 0,25+2,25 = 2,5.'],
71:['w* = −G/(H+λ),  Δ = ½[Σ Gⱼ²/(Hⱼ+λ) − G²/(H+λ)] − γ','Hai lá có (G,H) là (−3,2) và (1,2). Đặt λ = 1 và γ = 0.','Giá trị tối ưu là 1 và −1/3. Nút cha có G = −2, H = 4.','Δ = ½(9/3+1/3−4/5) ≈ 1,267. Phép chia có lợi trước khi xét ràng buộc khác.'],
98:['Δ = SSE(cha) − SSE(trái) − SSE(phải)','Lá chứa (1,2,5,6) có trung bình 3,5. SSE = 6,25+2,25+2,25+6,25 = 17.','Chia ở giữa, hai trung bình là 1,5 và 5,5, mỗi lá có SSE = 0,5.','Độ lợi bằng 16. Nếu lá khác chỉ có độ lợi 9, chiến lược theo lá sẽ tách lá vừa tính trước.'],
99:['v = (s + aπ)/(n+a)','Cùng nhóm A có ba nhãn theo thứ tự 1,0,1. Chọn a = 1 và π = 0,5.','Trước mẫu đầu, v = 0,5. Sau khi ghi nhãn 1, mẫu hai nhận (1+0,5)/2 = 0,75.','Mẫu ba chỉ thấy hai nhãn trước nên v = (1+0,5)/3 = 0,5. Không dùng nhãn của chính mẫu đang mã hóa.'],
100:['w = clip(Σd(y−a)/Σd²,0,1),  d = b−a','Hai bộ dự báo ngoài mẫu cho a = (1,2), b = (3,4). Nhãn thật y = (2,3).','d = (2,2), y−a = (1,1). Suy ra w = (2+2)/(4+4) = 0,5.','Trộn 0,5a+0,5b được (2,3). Cần tập kiểm thử riêng vì w đã học từ hai nhãn này.'],
72:['J = Σ ‖xᵢ−μ_cᵢ‖²','Cho các điểm 0, 2, 7, 9 và hai tâm 0, 7. Điểm 2 gần 0 hơn 7, điểm 9 gần 7 hơn 0.','Hai cụm (0,2) và (7,9) có tâm mới 1 và 8.','J giảm từ 0+4+0+4 = 8 xuống 1+1+1+1 = 4. Gán lại không đổi nên dừng.'],
92:['P(xᵢ) = Dᵢ² / Σⱼ Dⱼ²','Ba điểm 0, 2 và 5. Tâm đầu là 0, khoảng cách đến tâm lần lượt 0, 2 và 5.','Trọng số bình phương là 0, 4, 25. Điểm 5 có xác suất 25/29.','Rút u = 0,1 cho ngưỡng 2,9. Tổng tích lũy đầu tiên vượt ngưỡng là 4, vậy chọn 2 dù 5 có xác suất cao hơn.'],
91:['J(M) = Σᵢ minₘ∈M d(xᵢ,m)','Với 0, 1, 8 và hai đại diện 0, 1, chi phí là 0+0+7 = 7.','Thử thay 1 bằng 8. Mẫu 1 cách đại diện gần nhất một đơn vị, hai mẫu còn lại trùng đại diện.','Tổng mới 1 < 7. Chấp nhận đổi vì đạt mức giảm 6, bằng mức tốt nhất trong hai cách đổi.'],
73:['Nε(x) = {u ∣ d(u,x) ≤ ε},  lõi khi |Nε| ≥ MinPts','Dùng 0, 1, 2, 6 với ε = 1, MinPts = 3, tính cả chính điểm đang xét.','Điểm 1 có ba láng giềng nên là lõi. Điểm 0 và 2 chỉ có hai nhưng nằm cạnh lõi nên là biên.','Điểm 6 chỉ thấy chính nó, không thể tới từ lõi, nên là nhiễu.'],
74:['D(A∪B,C) = min(D(A,C),D(B,C))','Với liên kết đơn trên 0, 2, 5, ba khoảng cách là 2, 5, 3.','Gộp 0 và 2 ở độ cao 2. Khoảng cách cụm này đến 5 là min(5,3) = 3.','Lần gộp cuối ở độ cao 3. Nếu dùng liên kết đầy đủ, độ cao tương ứng là 5.'],
75:['rᵢₖ ∝ πₖ exp(−‖xᵢ−μₖ‖²/2),  μ′ₖ = Σrᵢₖxᵢ/Σrᵢₖ','Hai Gaussian phương sai 1 có trọng số bằng nhau, tâm 0 và 2. Dữ liệu gồm 0 và 2.','Tại 0, trách nhiệm của tâm 0 là 1/(1+e⁻²) ≈ 0,881. Tại 2 là 0,119.','Tâm đầu mới xấp xỉ (0×0,881+2×0,119)/1 = 0,238. Tâm thứ hai dịch về 1,762.'],
76:['wᵢ = exp(−dᵢ²/(2h²)),  m′ = Σ wᵢxᵢ / Σ wᵢ','Tâm dò 0, băng thông h = 1 và hai mẫu 0, 2.','Trọng số là 1 và e⁻² ≈ 0,1353.','m′ = (0+2×0,1353)/1,1353 ≈ 0,2384. Mỗi lần lặp tính lại khoảng cách từ tâm mới.'],
93:['L = D−W,  Lv₂ = λ₂v₂','Đồ thị đường đi ba đỉnh với trọng số 1 có bậc (1,2,1). L có đường chéo (1,2,1), phần tử kề là −1.','Nhân L với (1,0,−1) thu lại chính vectơ đó. Ba trị riêng là 0,1,3 nên đây là hướng thứ hai.','Chia vectơ cho √2. Hai đầu có dấu đối nhau, đỉnh giữa có tọa độ 0 và hai cách tách đối xứng có cùng chi phí.'],
77:['C = X₀ᵀX₀/(n−1),  t = X₀u₁','Lấy ba điểm (0,0), (1,1), (2,2). Trừ tâm (1,1) cho hai cột cùng bằng (−1,0,1).','C có cả bốn phần tử bằng 1. Trị riêng là 2 và 0, hướng chính u₁ = (1,1)/√2.','Chiếu xuống được (−√2,0,√2). Hướng này giữ 2/(2+0) = 100% phương sai.'],
78:['Aᵣ = Σᵢ≤ᵣ σᵢuᵢvᵢᵀ,  ‖A−Aᵣ‖²_F = Σᵢ>ᵣ σᵢ²','Với ma trận chéo A = diag(3,2), AᵀA = diag(9,4).','Căn trị riêng cho σ₁ = 3, σ₂ = 2. Giữ thành phần đầu được diag(3,0).','Bình phương lỗi Frobenius bằng 2² = 4. Tỉ lệ năng lượng giữ lại là 9/13 ≈ 69,23%.'],
79:['H ← H ⊙ (WᵀX)/(WᵀWH)','X = (2,4)ᵀ, W = (1,2)ᵀ, H = 1. Ví dụ mẫu số dương nên bỏ ε.','WᵀX = 10 và WᵀWH = 5. Cập nhật H thành 1×10/5 = 2.','WH = (2,4)ᵀ. Sai số bình phương từ 1+4 = 5 về 0 chỉ sau bước H.'],
80:['qᵢⱼ = (1+‖yᵢ−yⱼ‖²)⁻¹ / Σₖ≠ₗ(1+‖yₖ−yₗ‖²)⁻¹','Ba tọa độ 0, 1, 3 tạo ba khoảng cách 1, 3, 2. Trọng số lần lượt là 0,5, 0,1, 0,2.','Tính cả hai chiều cho tổng 2×0,8 = 1,6. Vậy q₁₂ = 0,5/1,6 = 0,3125.','Nếu p₁₂ = 0,4 thì đóng góp cặp vào gradient tại điểm 1 là 4×0,0875×0,5×(−1) = −0,175. Hạ gradient kéo điểm 1 về phía điểm 2.'],
95:['H = I − 11ᵀ/n,  C = HKH,  t = √λ u','Nhân hai mẫu có đường chéo 1, ngoài chéo 0,2. Trung bình mỗi hàng và toàn bảng là 0,6.','Trừ trung bình hàng và cột rồi cộng trung bình chung cho đường chéo 0,4 và ngoài chéo −0,4.','Trị riêng lớn nhất 0,8 có vectơ (1,−1)/√2. Hai tọa độ bằng ±√0,4 ≈ ±0,632.'],
97:['v = Zᵀu³/n − 3 mean(u²)w,  w′ = v/‖v‖','Một chiều đã làm trắng có Z = (−1,1)ᵀ. Với w = 1, u = Zw = (−1,1)ᵀ.','Zᵀu³/2 = 1 và 3 mean(u²)w = 3. Suy ra v = −2.','Chuẩn hóa cho w′ = −1. |w′w| = 1 nên hướng không đổi dù dấu đảo. Trong ICA, dấu của nguồn không xác định duy nhất.'],
81:['LOFₖ(x) = meanₒ∈Nₖ(x) [LRD(o)/LRD(x)]','Trên đường thẳng 0, 1, 4 với k = 1, điểm 4 gần nhất với 1. Khoảng cách k của điểm 1 bằng 1.','Khoảng cách tiếp cận từ 4 đến 1 bằng max(3,1) = 3. LRD(4) = 1/3. Với điểm 1, láng giềng là 0 nên LRD(1) = 1.','LOF(4) = 1/(1/3) = 3. Mật độ cục bộ thấp hơn láng giềng ba lần.'],
82:['s = 2^(−mean(h)/c(n)),  c(n) = 2Hₙ₋₁ − 2(n−1)/n','Với n = 4, tổng điều hòa H₃ = 1+1/2+1/3 = 11/6. Do đó c(4) = 13/6.','Hai cây cô lập điểm ở độ sâu 1 và 2. Cả hai lá đơn nên độ dài trung bình là 1,5.','Điểm số bằng 2^(−9/13) ≈ 0,619. Đường đi ngắn hơn cho điểm bất thường cao hơn.'],
83:['e = r−pᵀq,  p′ = p+η(eq−λp),  q′ = q+η(ep−λq)','Cho p = (1,2), q = (2,1), r = 5, λ = 0. Dự đoán 4, sai số 1.','Với η = 0,1, p′ = (1,2; 2,1). Dùng p cũ để cập nhật đồng thời q′ = (2,1; 1,2).','Dự báo mới 1,2×2,1+2,1×1,2 = 5,04. Sai số tuyệt đối giảm còn 0,04.'],
84:['conf(A→B) = support(A∩B)/support(A),  lift = conf/support(B)','Trong 10 giỏ có 5 giỏ chứa A, 4 chứa B và 3 chứa cả hai.','Độ hỗ trợ cặp bằng 3/10. Với ngưỡng 0,2 cặp này được giữ. Độ tin cậy A→B = 3/5.','Lift = 0,6/0,4 = 1,5. Tỉ lệ có B trong nhóm có A cao hơn mức chung 50%.'],
94:['count(S∪{B}) = Σ trọng số tiền tố của B chứa S','Sau khi lọc và sắp, có ba giỏ [A,B], [A,B], [A,C,B]. Thứ tự cố định A trước C trước B.','Hai đường đến B cho cơ sở điều kiện [A]×2 và [A,C]×1.','A có tổng 3, C có tổng 1. Ngưỡng 2 giữ mẫu {A,B} và loại {C,B}.'],
89:['Q′ = Q + α[r + γ maxᵤQ(s′,u) − Q]','Cho Q hiện tại bằng 0, r = −1, γ = 0,9 và hai giá trị ở J là 4, −3.','Chọn giá trị cao nhất để lập mục tiêu −1+0,9×4 = 2,6 dù hành vi có thể chọn nhánh khác.','Với α = 0,5, Q′ = 0+0,5×2,6 = 1,3. Tại trạng thái kết thúc chỉ dùng phần thưởng.'],
90:['Q′ = Q + α[r + γQ(s′,a′) − Q]','Cho Q hiện tại bằng 0, r = −1, γ = 0,9 và hai giá trị ở J là 4, −3. Hành động tiếp theo thực sự chọn B.','Dùng Q(J,B) = −3 để có mục tiêu −1+0,9×(−3) = −3,7.','Với α = 0,5, Q′ = −1,85. So với Q-learning, lần khám phá này làm thay đổi cả mục tiêu.']
}

// Additional small cases for sequence models. These use independent inputs.
Object.assign(mlExamples,{
117:['αₜ(j) = bⱼ(oₜ) Σᵢ αₜ₋₁(i) Aᵢⱼ',
 'Mưa và nắng có tiên nghiệm (0,6; 0,4). Xác suất có ô tương ứng là 0,8 và 0,2. Ngày đầu thấy ô nên α₁ = (0,48; 0,08).',
 'Xác suất chuyển sang mưa từ hai trạng thái là 0,7 và 0,25. Trước quan sát thứ hai, khối lượng ở mưa là 0,48×0,7+0,08×0,25 = 0,356. Ở nắng là 0,204.',
 'Ngày hai không thấy ô. α₂ = (0,356×0,2; 0,204×0,8) = (0,0712; 0,1632). Xác suất chuỗi là 0,2344.'],
118:['δₜ(j) = bⱼ(oₜ) maxᵢ[δₜ₋₁(i)Aᵢⱼ]',
 'Sau quan sát có ô, hai điểm tốt nhất là 0,48 (mưa) và 0,08 (nắng). Xét ngày sau không ô.',
 'Đến mưa được 0,2×max(0,48×0,7; 0,08×0,25) = 0,0672. Đến nắng được 0,8×max(0,48×0,3; 0,08×0,75) = 0,1152.',
 'Chọn nắng ở cuối và lần theo nhánh thắng về mưa. Xác suất đồng thời của đường đi và quan sát là 0,1152.'],
119:['A′ᵢⱼ = Σₜ ξₜ(i,j) / Σₜ γₜ(i)  (t < T)',
 'Sau bước tiến và lùi, giả sử khối lượng hậu nghiệm của bốn chuyển tiếp MM, MN, NM, NN tại t = 1 là (0,3; 0,2; 0,1; 0,4).',
 'Tại t = 2, các khối lượng là (0,2; 0,2; 0,1; 0,5). Tổng kỳ vọng rời M là 0,5+0,4 = 0,9. Tổng kỳ vọng MM là 0,5.',
 'Bước M cho A′MM = 0,5/0,9 ≈ 0,556. A′MN = 0,4/0,9 ≈ 0,444. Hàng mới cộng lại bằng 1.'],
120:['K = P⁻/(P⁻+R),  x′ = x⁻+K(z−x⁻)',
 'Dự báo đứng yên tại 4 m. Phương sai cũ là 1 và nhiễu quá trình có phương sai 1, nên P⁻ = 2.',
 'Cảm biến đo 7 m với R = 4. K = 2/(2+4) = 1/3. Độ lệch phép đo là 7−4 = 3 m.',
 'x′ = 4+3/3 = 5 m. Phương sai còn (1−1/3)×2 = 4/3 m².'],
121:['UCBᵢ = r̄ᵢ + √(2 ln t / nᵢ)',
 'Sau bốn lượt, A được kéo ba lần với thưởng trung bình 0,8. B được kéo một lần với thưởng 0,4.',
 'Ở lượt t = 5, A có điểm 0,8+√(2 ln 5/3) ≈ 1,836. B có điểm 0,4+√(2 ln 5) ≈ 2,194.',
 'Chọn B. Nếu nhận 1, trung bình của B thành (0,4+1)/2 = 0,7. Phần thưởng khám phá giảm khi số lượt tăng ở cùng t.'],
122:['V′(s) = V(s) + α[r + γV(s′) − V(s)]',
 'Cho V(A) = 1, V(B) = 3. Chuyển A sang B nhận 2, γ = 0,9.',
 'Mục tiêu TD là 2+0,9×3 = 4,7. Sai số TD là 4,7−1 = 3,7.',
 'Với α = 0,5, V′(A) = 1+0,5×3,7 = 2,85. Nếu B là đích, mục tiêu chỉ còn 2.'],
123:['Gₜ = rₜ₊₁ + γGₜ₊₁,  V(s) = mean(Gₜ | Sₜ = s)',
 'Ván thứ nhất đi A → B → đích nhận 1 rồi 4. Với γ = 0,9, G tại B bằng 4.',
 'Tính lùi cho A được 1+0,9×4 = 4,6. Ván thứ hai đi từ A đến đích và nhận 2.',
 'Trung bình hai lần trở về từ A là (4,6+2)/2 = 3,3. Không cần giá trị dự đoán tại B.'],
124:['θ′ = θ + η Σₜ γᵗGₜ(aₜ−p)',
 'Với θ = 0, p = 0,5. Chọn phải rồi trái, nhận −1 và 4, nên G₁ = 4 và G₀ = −1+0,9×4 = 2,6.',
 'Gradient mẫu bằng 2,6×0,5 + 0,9×4×(−0,5) = −0,5.',
 'Với η = 0,2, θ′ = −0,1. Xác suất phải giảm từ 0,5 xuống khoảng 0,475.']
})

// Keep the worked examples in new lesson definitions next to their simulations.
function notebook(id){
 const lesson=lessons[id],paragraphs=lesson.detail.split('\n').filter(Boolean)
 const worked=mlExamples[id]||dlExamples[id]||aiExamples[id]||algoExamples[id]||netExamples[id]
 if(worked){
 const [formula,...steps]=worked
 return {formula,steps,paragraphs}
 }
 const isStep=s=>/^(Bước )?\d+\. /.test(s)
 const steps=paragraphs.filter(isStep).map(s=>s.replace(/^(Bước )?\d+\. /,''))
 const theory=paragraphs.filter(s=>!isStep(s))
 // A paragraph beginning with “Ví dụ” can also specify model assumptions.
 const lead=theory.length>2&&theory.find(s=>s.startsWith('Ví dụ '))||''
 return {formula:lesson.formula||lesson.code.join('\n'),steps,lead,paragraphs:theory.filter(s=>s!==lead)}
}
