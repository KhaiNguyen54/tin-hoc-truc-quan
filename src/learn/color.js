// Pixel coordinates start in the upper left. No external image is needed.
const gray=n=>between(Math.round(n),0,255)
const patch=fn=>steps(3,r=>steps(3,c=>fn(r,c)))
teach(625,'Từ tọa độ đến điểm ảnh',
 'Ảnh xám rộng 5 cột được lưu nối tiếp theo hàng. Biết tọa độ, làm sao đọc đúng điểm ảnh trong bộ nhớ?',
 [number('Cột x',2,0,4),second('Hàng y',1,0,3)],
 'Đặt gốc ở góc trên trái.|Bỏ qua các hàng trước.|Cộng độ lệch trong hàng.',
 'i = yW + x     0 ≤ x < W, 0 ≤ y < H',
 'Số thứ tự bắt đầu từ không. Nhân chỉ số hàng với chiều rộng rồi cộng chỉ số cột.',
 'Điểm ảnh, hay pixel, là một mẫu trên lưới ảnh. Mỗi giá trị xám ở đây chiếm một byte, các hàng không có phần đệm. Mức xám mẫu bằng 12 lần chỉ số.|Nếu hàng có phần đệm hoặc mỗi điểm lưu nhiều kênh, cần dùng số byte thực của một hàng và một điểm. Phân biệt tọa độ (x, y) với thứ tự truy cập mảng [y][x].',
 ['Điểm đầu hàng thứ hai có chỉ số nào?','5|1|6','Hàng đầu có chỉ số 0 tới 4, nên hàng kế tiếp bắt đầu ở 5.'],
 ['Vị trí trong mảng xám',{x:3,y:2},'Ảnh rộng 5 điểm, đánh số từ 0 và lưu theo hàng. Tọa độ (3; 2) ở chỉ số nào?','13|17|12'],
 ({x,y})=>{
  const i=5*y+x,grid=steps(4,r=>steps(5,c=>12*(5*r+c)))
  return [
   ['W = 5, H = 4',`Có 5 cột và 4 hàng. Điểm cần tra ở cột ${x}, hàng ${y}, tính từ 0.`,pixels(grid,steps(4,r=>5*r+x)),20],
   ['base = 5 × y',`Bỏ qua ${y} hàng với 5 điểm mỗi hàng, được địa chỉ tương đối ${5*y}.`,pixels(grid,steps(5,c=>5*y+c)),5*y],
   ['i = base + x',`Cộng thêm ${x} được chỉ số ${i}. Mức xám ở ô viền cam là 12 × ${i} = ${12*i}.`,pixels(grid,i),i]
  ]
 },{results:[['Kích thước ảnh','điểm ảnh'],'Chỉ số đầu hàng','Chỉ số trong mảng'],
    needs:[430],alias:'pixel image raster tọa độ RGB grayscale'})

teach(626,'Lấy mẫu và hiện tượng răng cưa',
 'Một dải ảnh xen kẽ sọc sáng tối từng cột. Nếu chỉ giữ mỗi cột thứ hai thì chuyện gì xảy ra?',
 [number('Bước lấy mẫu',3,1,4),second('Pha đầu',0,0,1)],
 'Tạo 12 cột xen kẽ.|Đánh dấu các cột lấy mẫu.|So độ tương phản trước và sau.',
 'g[k] = f[x₀ + ks]     Δ = max(g) − min(g)',
 'Đọc cột ở vị trí ban đầu cộng k lần bước nhảy. Độ tương phản ở đây đo bằng chênh lệch giữa mức cao nhất và thấp nhất.',
 'Lấy mẫu thưa có thể biến sọc dày thành sọc giả, thậm chí thành một màu duy nhất. Hai ảnh khác nhau khi đó có thể cho cùng dãy mẫu.|Lọc thông thấp trước khi giảm kích thước giúp hạn chế tần số vượt khả năng biểu diễn của lưới mới. Phóng to lại không khôi phục thông tin đã mất.',
 ['Đổi pha từ 0 sang 1 khi bước bằng 2 làm gì?','Đổi tối thành sáng|Tăng số sọc|Giữ nguyên màu','Hai pha chọn hai nhóm cột chẵn và lẻ.'],
 ['Chỉ giữ cột chẵn',2,'Dải 0, 255, 0, 255 lặp lại. Lấy từ cột 0, bước 2. Chênh lệch lớn nhất trừ nhỏ nhất còn bao nhiêu?','0|255|127,5'],
 ({x,y})=>{
  const a=steps(12,i=>255*(i%2)),cols=range(12).filter(i=>i>=y&&(i-y)%x===0),b=cols.map(i=>a[i]),d=Math.max(...b)-Math.min(...b)
  return [
   ['f[i] = 255 × (i mod 2)',`Nguồn có 12 cột, xen kẽ 0 và 255. Bước lấy mẫu đang là ${x}.`,pixels([a,a,a]),255],
   ['i = '+y+' + k × '+x,`Các cột ${cols.join(', ')} được giữ lại. Có ${b.length} mẫu.`,pixels([a],cols),b.length],
   ['Δ = max − min',`Sau lấy mẫu, độ chênh là ${Math.max(...b)} − ${Math.min(...b)} = ${d}. ${d?'Vẫn phân biệt được sáng tối.':'Các sọc đã biến mất.'}`,pixels([b,b,b]),d]
  ]
 },{results:['Độ chênh ban đầu','Số mẫu được lấy','Độ chênh sau lấy mẫu'],
    alias:'sampling aliasing Nyquist downsample',needs:[625,293]})

teach(627,'Lượng tử hóa mức xám',
 'Giảm số bit lưu một điểm ảnh làm mất bao nhiêu sắc độ? Theo dõi phép làm tròn về mức gần nhất.',
 [number('Số bit',3,1,8),second('Mức xám',140,0,255)],
 'Tính số mức cho phép.|Đổi từ 0…255 sang mã rời rạc.|Tái tạo mức xám gần nhất.',
 'L = 2ᵇ     k = round(v(L−1)/255)     v′ = round(255k/(L−1))',
 'B bit cho hai mũ b mức, gồm cả hai đầu đen và trắng. Chia trục thành số mức trừ một khoảng.',
 'Lượng tử hóa làm tròn biên độ trên cùng lưới điểm. Với ít mức, một dải sáng trơn có thể lộ các đường bậc thang.|Ví dụ dùng các mức cách đều, có cả 0 và 255. Mã k để lưu khác với cường độ tái tạo khi hiển thị lại trên màn 8 bit.',
 ['Hai bit cho bao nhiêu mức?','4|2|3','Các mã hai bit lần lượt là 00, 01, 10 và 11.'],
 ['Mã và màu hiển thị',{x:2,y:160},'Ánh xạ đến mức gần nhất trong bốn mức 0, 85, 170, 255. Mức xám 160 sẽ được tái tạo thành bao nhiêu?','170|85|2'],
 ({x,y})=>{
  const n=2**x,k=Math.round(y*(n-1)/255),r=gray(255*k/(n-1))
  return [
   ['L = 2^'+x,`Dùng ${x} bit thì có ${n} mã từ 0 đến ${n-1}. Mức nguồn là ${y}.`,pixels([steps(12,i=>gray(255*i/11))]),n],
   ['k = round(v(L−1)/255)',`Nhân ${y} với ${n-1}/255 rồi làm tròn được mã ${k}.`,table([['Nguồn','Mã','Cực đại'],[y,k,n-1]]),k],
   ['v′ = round(255k/(L−1))',`Đổi mã ${k} ra mức xám ${r}. Sai lệch tuyệt đối so với ${y} là ${Math.abs(y-r)}.`,pixels([[y,r]],1),r]
  ]
 },{results:['Số mức xám','Chỉ số mức gần nhất','Mức xám khôi phục'],
    needs:[625,1],alias:'quantization levels banding'})

const rgb=[number('Đỏ R′',120,0,255),second('Lục G′',80,0,255),num('b','Lam B′',40,0,255)]
teach(628,'Tách kênh RGB và chuyển xám',
 'Hai màu có cùng tổng ba kênh có sáng như nhau khi chuyển xám? Thử tăng riêng kênh lục.',
 rgb,'Đọc ba kênh từ một điểm.|Nhân theo trọng số độ chói.|Cộng rồi làm tròn một lần.',
 'Y′ = 0,299R′ + 0,587G′ + 0,114B′',
 'Mỗi kênh đã mã hóa được nhân với trọng số tương ứng. Kênh lục có trọng số lớn nhất trong công thức này.',
 'Ba kênh đỏ, lục, lam tạo màu cộng. Mô hình dùng luma theo hệ số BT.601 với các mức 8 bit toàn dải, không tuyến tính hóa gamma.|Đây là giá trị xám quy ước trên tín hiệu video. Muốn đo độ chói vật lý hay độ tương phản theo WCAG phải dùng quy trình chuyển đổi thích hợp.',
 ['Với cùng cường độ, kênh nào góp nhiều nhất cho Y′?','Lục|Đỏ|Lam','0,587 lớn hơn 0,299 và 0,114.'],
 ['Một điểm đỏ thuần',{x:255,y:0,b:0},'Với RGB = (255, 0, 0), Y′ theo hệ số 0,299 và làm tròn là bao nhiêu?','76|85|255'],
 ({x,y,b})=>{
  const a=[x,y,b],v=luma(...a),out=gray(v)
  return [
   ['RGB = ['+a+']',`Ba cường độ là ${x}, ${y}, ${b}. Tách từng kênh và giữ hai kênh còn lại bằng 0.`,pixels([[[x,0,0],[0,y,0],[0,0,b]]]),a.join(' · ')],
   ['Y′ = wR R′ + wG G′ + wB B′',`Các đóng góp ${value(.299*x)}, ${value(.587*y)} và ${value(.114*b)} có tổng ${value(v)}.`,bars(['R′','G′','B′'],[.299*x,.587*y,.114*b]),v],
   ['Gán RGB = (Y′, Y′, Y′)',`Làm tròn ${value(v)} được mức ${out}. Đặt ba kênh bằng nhau để ảnh ra chỉ còn sắc xám.`,pixels([[a,out]]),out]
  ]
 },{results:['Ba kênh đỏ, lục, lam','Độ chói trước làm tròn','Mức xám 8 bit'],
    needs:[625],alias:'color grayscale luma BT.601'})

teach(629,'Chênh màu trong Y′CbCr',
 'Vì sao xám trung tính cho hai kênh màu ở giữa thang? Thử một điểm có nhiều lam hơn đỏ.',
 [number('Lam B′',200,0,255),second('Đỏ và lục',100,0,255)],
 'Tính luma theo toàn dải.|Trừ luma khỏi kênh lam và đỏ.|Đổi tỉ lệ và dịch tâm về 128.',
 'Cb = 128 + (B′ − Y′)/1,772     Cr = 128 + (R′ − Y′)/1,402',
 'Kênh Cb mô tả chênh lệch lam, Cr mô tả chênh lệch đỏ. Mã 128 là mốc trung tính cho cả hai.',
 'Luma và hai thành phần màu tách độ sáng mã hóa khỏi sai khác màu. Mẫu dùng quy ước JPEG toàn dải, làm tròn rồi chặn về 0 đến 255.|Giảm độ phân giải kênh màu là một bước khác, có thể làm nhòe biên màu. Bản thân phép đổi hệ màu trong số thực có thể đảo được.',
 ['Với RGB = (0, 0, 0), Cb bằng bao nhiêu?','128|0|255','Hiệu B′ − Y′ bằng 0 nên Cb ở giữa thang.'],
 ['Màu xám trong Y′CbCr',{x:80,y:80},'R′ = G′ = B′ = 80. Cb và Cr theo quy ước JPEG toàn dải là cặp nào?','(128; 128)|(80; 80)|(0; 0)'],
 ({x,y})=>{
  const l=luma(y,y,x),cb=gray(chroma(y,y,x,'cb')),cr=gray(chroma(y,y,x,'cr'))
  return [
   ['Y′ = 0,886R′ + 0,114B′',`Vì R′ và G′ cùng bằng ${y}, cộng trọng số của chúng được 0,886. Với B′ = ${x}, Y′ = ${value(l)}.`,pixels([[[y,y,x],gray(l)]]),l],
   ['B′ − Y′, R′ − Y′',`Chênh lam là ${value(x-l)}, chênh đỏ là ${value(y-l)}. Cả hai có thể mang dấu âm.`,bars(['Lam','Đỏ'],[x-l,y-l]),pair(x-l,y-l)],
   ['Cb, Cr ← chặn và làm tròn',`Chia cho 1,772 và 1,402 rồi cộng 128. Cặp mã sau làm tròn và chặn về 0…255 là ${pair(cb,cr)}.`,bars(['Y′','Cb','Cr'],[gray(l),cb,cr]),pair(cb,cr)]
  ]
 },{results:['Độ chói','Chênh xanh lam và đỏ','Cặp giá trị Cb, Cr'],
    needs:[628],alias:'chroma YCbCr JPEG'})


teach(630,'Histogram và tần suất mức xám',
 'Một ảnh nhỏ có nhiều vùng tối. Dùng bốn khoảng mức xám để đếm điểm mà không cần nhìn từng vị trí.',
 [number('Điểm giữa',64,0,255),second('Khoảng số',1,0,3)],
 'Chia miền 0…255 thành bốn khoảng.|Mỗi điểm bỏ một phiếu.|Đọc số phiếu trong khoảng đã chọn.',
 'h[j] = số điểm có ⌊v/64⌋ = j',
 'Chia mức xám cho sáu mươi tư và lấy phần nguyên để có chỉ số khoảng. Tổng bốn cột bằng số điểm.',
 'Histogram là bảng tần số. Ở đây khoảng 0 gồm 0 tới 63, khoảng 1 gồm 64 tới 127, khoảng 2 gồm 128 tới 191 và khoảng 3 gồm 192 tới 255.|Đổi vị trí điểm không làm đổi số đếm. Hai ảnh khác nhau về hình dạng vẫn có thể có cùng histogram.',
 ['Mức 128 rơi vào khoảng nào, đánh số từ 0?','2|1|3','128 chia 64 đúng bằng 2. Đây là đầu khoảng thứ ba.'],
 ['Đúng tại biên một khoảng',{x:128,y:2},'Ảnh có các mức 0, 40, 64, 80, 128, 144, 172, 192, 255. Có mấy điểm thuộc khoảng 128…191?','3|4|2'],
 ({x,y})=>{
  const a=[[0,40,64],[80,x,144],[172,192,255]],h=[0,0,0,0]
  for(const v of a.flat())h[Math.floor(v/64)]++
  return [
   [`⌊${x}/64⌋`,`Điểm giữa có mức ${x} nên tăng một phiếu cho cột ${Math.floor(x/64)}.`,pixels(a,4),Math.floor(x/64)],
   ['h[j] ← h[j] + 1',`Cộng đủ 9 phiếu, bốn cột lần lượt có ${h.join(', ')} điểm.`,bars(range(4),h),sum(h)],
   ['Đọc h['+y+']',`Cột ${y} chứa ${h[y]} điểm từ ${64*y} tới ${64*y+63}, chiếm khoảng ${fmt(100*h[y]/9,1)}% ảnh.`,bars(range(4),h,y),h[y]]
  ]
 },{results:['Chỉ số nhóm','Tổng số điểm ảnh','Số điểm trong nhóm'],
    needs:[625],alias:'biểu đồ tần số bin'})

teach(631,'Kéo giãn tương phản',
 'Ảnh chỉ có các mức 50 tới 200. Làm sao dùng hết dải hiển thị mà giữ được thứ tự sáng tối?',
 [number('Mức cần đổi',100,0,255)],
 'Chọn hai mốc đen và trắng.|Đưa giá trị về đoạn đơn vị.|Nhân 255 và chặn hai đầu.',
 'v′ = round(255 × clip((v − 50)/150, 0, 1))',
 'Trừ mốc đen rồi chia độ rộng dải. Kẹp thương vào đoạn không đến một trước khi chuyển sang thang tám bit.',
 'Kéo giãn tuyến tính làm các khác biệt nhỏ dễ nhận thấy hơn. Tất cả giá trị dưới mốc đen thành 0, trên mốc trắng thành 255.|Nếu hai mốc trùng nhau, không có dải để kéo. Xưởng ảnh giữ nguyên ảnh hằng thay vì chia cho không.',
 ['Mức 50 được đưa tới đâu?','0|50|255','Sau khi trừ mốc đen, phần còn lại bằng 0.'],
 ['Giữa hai mốc',125,'Kéo dải [50, 200] về [0, 255]. Mức 125 sau làm tròn nửa lên là bao nhiêu?','128|125|127'],
 ({x})=>{
  const t=between((x-50)/150,0,1),r=gray(255*t)
  return [
   ['Δ = v − 50',`Mức ${x} cách mốc đen ${x-50} đơn vị có dấu. Hai mốc cách nhau 150.`,pixels([[50,x,200]],1),x-50],
   ['t = clip((v−50)/150)',`Chia ${x-50} cho 150 và chặn trong [0, 1], được t ≈ ${value(t)}.`,plot([[[0,0],[50,0],[200,1],[255,1]]],[[x,t,'t']],{axes:['Mức xám vào','Tỉ lệ t']}),t],
   ['v′ = round(255t)',`Từ mức ${x}, thu được ${value(255*t)} trước làm tròn và ${r} khi ghi ảnh 8 bit.`,pixels([[x,r]],1),r]
  ]
 },{results:['Độ lệch so với mốc đen','Tỉ lệ sau khi chặn','Mức xám mới'],
    alias:'contrast stretching',needs:[627,630]})

teach(632,'Cân bằng histogram',
 'Nhiều điểm tụ ở vài mức tối. Ánh xạ theo số điểm tích lũy khác gì kéo giãn tuyến tính?',
 [number('Số điểm mức 40',4,1,6),opt('y','Mức xét','80','40','160')],
 'Đếm tần số từng mức.|Cộng dồn từ tối tới sáng.|Trừ mốc đầu và chuẩn hóa.',
 'v′ = round(255 × (C(v) − Cₘᵢₙ)/(N − Cₘᵢₙ))',
 'C là số điểm có mức không vượt quá v. Trừ giá trị tích lũy dương đầu tiên ở cả tử và mẫu.',
 'Phép biến đổi dùng thứ hạng tích lũy. Mọi điểm cùng mức nhận cùng đầu ra, nên không thể buộc các cột của ảnh rời rạc cao bằng nhau.|Giả sử có x điểm mức 40, hai điểm mức 80 và hai điểm mức 160. Tăng x chỉ tăng phần bị trừ trong quy ước này. Với ảnh hằng phải xử lý riêng.',
 ['Cần biết thông tin gì ngoài mức nhỏ nhất và lớn nhất?','Số điểm từng mức|Vị trí bốn góc|Tên tệp','Ánh xạ được xác định bởi toàn bộ phân phối tích lũy.'],
 ['Cột ở giữa histogram',{x:2,y:0},'Có hai điểm ở mỗi mức 40, 80 và 160. C(v) đếm số điểm có mức ≤ v. Kéo tuyến tính từ C(40)…C(160) về 0…255 và làm tròn nửa lên. Mức 80 được đổi thành gì?','128|170|85'],
 ({x,y})=>{
  const levels=[40,80,160],i=[1,0,2][y],c=[x,x+2,x+4],r=gray(255*(c[i]-x)/4)
  return [
   ['N = x + 4',`Histogram có ${x}, 2 và 2 điểm, tổng cộng ${x+4} điểm.`,bars(levels,[x,2,2],i),x+4],
   ['C ← tổng tiền tố',`Đến mức ${levels[i]}, có ${c[i]} điểm. Số tích lũy dương đầu tiên là ${x}.`,bars(levels,c,i),c[i]],
   ['round(255(C − x)/4)',`Lấy 255 × (${c[i]} − ${x})/4 và làm tròn, được mức ${r}.`,pixels([levels,[0,128,255]],3+i),r]
  ]
 },{results:['Số điểm ảnh','Số điểm cộng dồn','Mức xám sau cân bằng'],
    needs:[630,631],alias:'equalization cumulative distribution CDF'})

teach(633,'Lọc trung bình trên cửa sổ',
 'Một điểm sáng bất thường nằm giữa tám điểm mức 20. Sau khi lấy trung bình chín điểm, ô tâm sẽ nhận mức nào?',
 [number('Mức ở tâm',200,0,255)],
 'Cắt vùng 3 × 3 quanh tâm.|Cộng chín mức với trọng số bằng nhau.|Chia 9 và làm tròn.',
 'g = (8 × 20 + v)/9',
 'Mỗi điểm trong cửa sổ có trọng số một phần chín. Tổng các trọng số bằng một nên ảnh hằng được giữ nguyên.',
 'Bộ lọc hộp tính trung bình lân cận. Giá trị thay thế ở tâm được tính từ ảnh gốc. Nếu ghi đè trước khi trượt, các cửa sổ sau sẽ vô tình dùng kết quả đã lọc.|Bộ lọc làm yếu nhiễu nhưng làm mờ cả biên. Ví dụ chỉ tính một tâm nên không cần giả định cách đệm ngoài ảnh.',
 ['Nếu mọi điểm đều là 20 thì tâm ra bao nhiêu?','20|0|180','180 là tổng trước chuẩn hóa. Chia 9 khôi phục đúng 20.'],
 ['Thay một điểm bằng trung bình',245,'Vùng có tám điểm 20 và một điểm 245. Trung bình chín điểm bằng bao nhiêu?','45|20|65'],
 ({x})=>{
  const a=patch((i,j)=>i===1&&j===1?x:20),v=gray((160+x)/9)
  return [
   ['W = 3 × 3',`Chọn 9 điểm. Ô giữa bằng ${x} và 8 ô xung quanh cùng mức 20.`,pixels(a,4),9],
   ['S = 8 × 20 + v',`Tám ô ngoài góp 160, cộng ô giữa được ${160+x}.`,bars(['Vành','Tâm'],[160,x]),160+x],
   ['g = round(S/9)',`Lấy ${160+x} chia 9, làm tròn thành ${v}. So ô tâm trước và sau lọc.`,pixels([[x,v]],1),v]
  ]
 },{results:[['Cửa sổ','điểm ảnh'],'Tổng mức xám','Trung bình làm tròn'],
    needs:[625],alias:'box filter mean blur kernel'})

teach(634,'Làm mờ Gaussian tách hai lượt',
 'Vì sao điểm giữa có ảnh hưởng gấp bốn điểm góc trong mặt nạ Gaussian gần đúng 3 × 3?',
 [number('Xung sáng',160,0,255),opt('y','Đặt tại','Tâm','Cạnh','Góc')],
 'Tạo mặt nạ từ hai dãy 1, 2, 1.|Nhân điểm sáng với trọng số.|Chia tổng trọng số 16.',
 'K = [1, 2, 1]ᵀ [1, 2, 1] / 16',
 'Lọc ngang rồi lọc dọc bằng dãy một, hai, một chia bốn. Tích hai hệ số chuẩn hóa là một phần mười sáu.',
 'Mặt nạ nhị thức là xấp xỉ Gaussian đối xứng. Cửa sổ mẫu chỉ có một điểm sáng, các điểm khác bằng không.|Tách mặt nạ cho phép tính hai lượt một chiều. Giữ số thực sau lượt ngang để sai số làm tròn không cộng dồn.',
 ['Tổng trọng số nguyên của mặt nạ là bao nhiêu?','16|9|8','Tổng mỗi dãy bằng 4. Tích ngoài có tổng bằng 4 × 4.'],
 ['Từ góc tới tâm',{x:192,y:2},'Trong vùng 3 × 3, chỉ một ô góc có mức 192, các ô khác bằng 0. Dùng tích ngoài của [1,2,1] với chính nó, chia 16. Mức ở tâm bằng bao nhiêu?','12|48|24'],
 ({x,y})=>{
  const i=[4,1,0][y],w=[4,2,1][y],v=gray(x*w/16)
  return [
   ['a = [1, 2, 1]',`Đặt mức ${x} ở ô thứ ${i+1} khi đếm theo hàng từ 1. Các ô khác bằng 0.`,pixels(patch((a,b)=>3*a+b===i?x:0),i),x],
   ['K = aᵀa',`Tích hai trọng số tại vị trí này là ${w}. Nhân mức ${x} được ${w*x}.`,table([[1,2,1],[2,4,2],[1,2,1]],Math.floor(i/3),i%3),w*x],
   ['g = round(vK/16)',`Lấy ${w*x} chia 16 rồi làm tròn. Ô tâm nhận mức ${v}.`,pixels([[x,v]],1),v]
  ]
 },{results:['Mức xám đầu vào','Tổng có trọng số','Mức xám ô tâm'],
    needs:[633],alias:'Gaussian blur separable kernel'})

teach(635,'Lọc trung vị và nhiễu xung',
 'Trong một vùng màu phẳng, bao nhiêu đốm trắng đủ làm trung vị của chín điểm đổi màu?',
 [number('Đốm trắng',1,0,9)],
 'Đọc chín điểm không kèm trọng số.|Xếp theo mức tăng dần.|Chọn phần tử thứ năm.',
 'g = sort(W)[4] với chỉ số đầu bằng 0',
 'Với chín số, lấy giá trị thứ năm theo thứ tự tăng. Có bốn vị trí ở mỗi phía.',
 'Trung vị là thống kê thứ tự. Một số ít đốm rất sáng thường không làm thay đổi kết quả trên nền phẳng.|Đây là bộ lọc phi tuyến. Nó cũng có thể loại mất một chi tiết thật nếu chi tiết đó chiếm ít ô hơn nền trong cửa sổ.',
 ['Một đốm trắng trên tám điểm mức 30 cho trung vị nào?','30|55|255','Sau khi xếp, 255 đứng cuối còn vị trí thứ năm là 30.'],
 ['Quá nửa cửa sổ',5,'Năm ô có mức 255 và bốn ô có mức 30. Trung vị bằng gì?','255|30|155'],
 ({x})=>{
  const order=[4,0,8,2,6,1,7,3,5],a=patch((i,j)=>order.indexOf(3*i+j)<x?255:30),b=a.flat().sort((u,v)=>u-v)
  return [
   ['Đếm điểm có mức 255',`Trong cửa sổ có ${x} đốm 255 và ${9-x} điểm nền mức 30.`,pixels(a),x],
   ['Sắp tăng dần',`Xếp ${9-x} số 30 trước ${x} số 255. Đánh dấu vị trí thứ năm trong dãy.`,pixels([b],4),5],
   ['m = a[4]',`Phần tử thứ năm là ${b[4]}, nên trung vị ${x>=5?'đã thành màu trắng':'vẫn giữ nền'}.`,pixels([[b[4]]]),b[4]]
  ]
 },{results:['Số đốm nhiễu','Vị trí giữa dãy','Mức xám trung vị'],
    needs:[633],alias:'median salt pepper muối tiêu'})
