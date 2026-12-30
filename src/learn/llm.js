const {compare,bleu,tokenize}=vnText
teach(667,'fastText và mảnh ký tự',
 'Lần đầu gặp một từ, mô hình có thể tận dụng các mảnh chữ đã thấy như thế nào? Thử trên từ “mây”.',
 [number('Độ dài mảnh',3,2,4),opt('y','Mục từ “mây”','Chưa gặp','Đã gặp')],
 'Gắn hai dấu biên vào từ.|Trượt theo ký tự và tra từng mảnh.|Cộng các véc-tơ thành phần.',
 'z(w) = Σ g∈G(w) z(g)',
 'Cộng véc-tơ của các mảnh đã tra. Với từ đã học, đưa thêm véc-tơ của cả mục từ vào tổng.',
 'fastText dùng các n-gram ký tự để chia sẻ thông tin giữa từ. Ví dụ dùng một độ dài n, đã chuẩn hóa NFC, dấu ‹ và › biểu thị biên. Xét biểu diễn dạng tổng, không xét va chạm khi tra bảng.|Bảng mẫu gán véc-tơ (1, 0) cho mảnh chạm biên và (0, 1) cho mảnh bên trong. Mục từ nếu có góp (1, 1). Trọng số thực tế được học từ dữ liệu.',
 ['Tại sao đánh dấu đầu và cuối từ?','Để phân biệt mảnh ở biên|Để bỏ nguyên âm|Để xóa mọi từ lạ','Một cụm chữ đầu từ có thể có vai trò khác khi nằm giữa từ.'],
 ['Biểu diễn một từ mới',2,'Từ chưa gặp “‹mây›” có bốn mảnh dài 2. Hai mảnh biên góp (1, 0) mỗi mảnh, hai mảnh giữa góp (0, 1) mỗi mảnh. Tổng là gì?','(2; 2)|(3; 3)|(1; 1)'],
 ({x,y})=>{
  const s='‹mây›',a=steps(s.length-x+1,i=>s.slice(i,i+x)),v=a.map(t=>/[‹›]/.test(t)?1:0)
  const u=sum(v)+y,w=a.length-sum(v)+y
  return [
   ['Gắn biên ‹ ›',`“${s}” có 5 ký tự kể cả biên. Chọn độ dài ${x}, được 5 − ${x} + 1 = ${a.length} mảnh.`,flow([...s],0),a.length],
   ['Tra véc-tơ mảnh',`Có ${sum(v)} mảnh ở biên và ${a.length-sum(v)} mảnh bên trong. Mảnh đầu là “${a[0]}”.`,table([['Mảnh','x','y'],...a.map((s,i)=>[s,v[i],1-v[i]])]),sum(v)],
   ['Cộng theo tọa độ',`Mục từ góp thêm ${pair(y,y)}. Tổng véc-tơ mảnh và mục từ bằng ${pair(u,w)}.`,bars(['x','y'],[u,w]),pair(u,w)]
  ]
 },{results:['Số mảnh ký tự','Số mảnh chạm biên','Véc-tơ tổng'],
    needs:[148,657,654],alias:'fastText subword embedding OOV từ ngoài từ vựng'})

teach(668,'GloVe và số lần đồng hiện',
 'Nếu hai từ chỉ gặp nhau một lần thì sai số của cặp đó nên được tính như cặp xuất hiện nhiều lần không?',
 [number('Số lần X',4,1,24),second('Điểm dự đoán s',1,0,4)],
 'Lấy log số đồng hiện dương.|Tính trọng số có trần.|Nhân trọng số với bình phương phần dư.',
 'f(X) = min(1, (X/16)⁰·⁷⁵)     Jᵢⱼ = f(X)(s − ln X)²',
 'Tính trọng số theo số đếm, giới hạn ở một. Nhân với bình phương hiệu giữa dự đoán và lôgarit tự nhiên của số đếm.',
 'GloVe học từ ma trận số lần đồng hiện. Điểm s gồm tích vô hướng của véc-tơ từ và véc-tơ ngữ cảnh, cộng hai độ chệch. Xét một cặp có số đếm dương.|Bài dùng ngưỡng minh họa 16 để thấy cả hai miền. Trọng số làm giảm tác động của cặp hiếm, còn log giúp thu hẹp chênh lệch giữa số đếm lớn và nhỏ.',
 ['Nếu s bằng đúng ln X thì đóng góp mất mát là gì?','0|X|1','Bình phương phần dư bằng 0 dù trọng số khác 0.'],
 ['Cặp chỉ xuất hiện một lần',{x:1,y:2},'X = 1, s = 2, trọng số (1/16) mũ 3/4 bằng 1/8. Mất mát f(X)(s − ln X)² bằng bao nhiêu?','0,5|4|0,25'],
 ({x,y})=>{
  const target=Math.log(x),f=Math.min(1,(x/16)**.75),r=(y-target)**2
  return [
   ['Mục tiêu = ln X',`Cặp xuất hiện ${x} lần, mục tiêu ln(${x}) ≈ ${value(target)}. Điểm dự đoán đang là ${y}.`,bars(['ln X','s'],[target,y]),target],
   ['f = min(1, (X/16)³ᐟ⁴)',`Với X = ${x}, trọng số bằng ${value(f)}. Từ ngưỡng 16 trở đi giá trị giữ nguyên ở 1.`,plot([steps(24,i=>[i+1,Math.min(1,((i+1)/16)**.75)])],[[x,f,'f']],{axes:['Số lần gặp X','Trọng số f']}),f],
   ['Jᵢⱼ = f × (s − ln X)²',`Bình phương phần dư xấp xỉ ${value(r)}. Nhân trọng số trước khi làm tròn cho mất mát ${value(f*r)}.`,bars(['Sai số²','Có trọng số'],[r,r*f],1),r*f]
  ]
 },{results:['Mục tiêu logarit','Trọng số cặp từ','Mất mát của cặp'],
    needs:[148,590,662],alias:'GloVe global vectors co-occurrence word embedding'})

teach(669,'CRF và chuẩn hóa theo cả chuỗi',
 'Với hai vị trí và hai nhãn N, V, tăng ưu tiên cho một chuyển tiếp sẽ làm xác suất cả dãy thay đổi thế nào?',
 [number('Trọng số N → V',3,1,8),second('Trọng số V → N',1,1,5)],
 'Lập bốn chuỗi nhãn có thể.|Cộng các trọng số của mọi chuỗi.|Chia trọng số N V cho tổng đó.',
 'P(y|x) = w(x,y) / Z(x)     Z(x) = Σᵧ w(x,y)',
 'Với một đầu vào cố định, lấy trọng số dương của một dãy chia tổng trọng số trên tất cả dãy hợp lệ.',
 'Trường ngẫu nhiên có điều kiện tuyến tính (CRF) kết hợp chứng cứ ở từng vị trí và chuyển tiếp giữa các nhãn. Bài này đặt thừa số tại mỗi vị trí bằng 1, chỉ hai trọng số chuyển tiếp thay đổi.|Trọng số dương có thể viết dưới dạng mũ của tổng điểm. Với chuỗi dài, tính Z bằng quy hoạch động tiến, còn tìm dãy tốt nhất dùng phép lấy cực đại.',
 ['Tổng xác suất của bốn dãy sau chuẩn hóa bằng bao nhiêu?','1|4|Z','Tổng các tử đúng bằng mẫu số Z.'],
 ['Phân phối của bốn dãy',{x:4,y:2},'Các chuỗi NN, NV, VN, VV có trọng số lần lượt 1, 4, 2, 1. Xác suất của NV bằng bao nhiêu?','0,5|0,8|0,25'],
 ({x,y})=>{
  const names=['NN','NV','VN','VV'],w=[1,x,y,1],z=sum(w)
  return [
   ['Hai nhãn × hai nhãn',`Có 4 dãy. Hai dãy đổi nhãn có trọng số NV = ${x} và VN = ${y}. NN và VV đều bằng 1.`,table([['Từ / đến','N','V'],['N',1,x],['V',y,1]],1,2),4],
   ['Z = Σ w',`Cộng theo cả bốn đường, Z = 1 + ${x} + ${y} + 1 = ${z}. Không chỉ cộng hàng bắt đầu bằng N.`,bars(names,w,1),z],
   ['P(NV|x) = w(NV) / Z',`Xác suất dãy NV bằng ${x}/${z} ≈ ${value(x/z)}. Thay trọng số VN cũng làm mẫu của NV thay đổi.`,bars(names,w.map(v=>v/z),1),x/z]
  ]
 },{results:['Số chuỗi nhãn','Tổng trọng số','Xác suất chuỗi NV'],
    needs:[663,666,117],alias:'conditional random field partition function sequence labeling'})

teach(670,'Căn chỉnh từ trong dịch máy',
 'Dịch “áo đỏ” thành “red shirt” cần đổi vị trí hai từ. Làm sao đo lỗi của các liên kết nguồn và đích?',
 [choose('Liên kết dự đoán','Cùng thứ tự','Đảo vị trí','Chỉ áo → shirt','Cả bốn')],
 'Đặt hai liên kết chuẩn.|Đếm số cặp dự đoán trùng chuẩn.|Đo tỉ lệ lỗi căn chỉnh AER.',
 'AER = 1 − 2|A ∩ S| / (|A| + |S|)',
 'Khi tập liên kết có thể và tập liên kết chắc chắn trùng nhau, lấy một trừ hai lần số cặp đúng chia tổng số cặp.',
 'Căn chỉnh từ nối đơn vị nguồn với đơn vị đích tương ứng. Trong ví dụ S chỉ gồm áo → shirt và đỏ → red. Ký hiệu A là tập dự đoán. Có thể có nhiều hoặc không có liên kết cho một từ.|Trường hợp tổng quát AER dùng cả liên kết chắc chắn và liên kết có thể. Bản dịch tự nhiên còn cần ngữ pháp và ngữ nghĩa, không thể chấm chỉ bằng thứ tự.',
 ['Đảo đúng hai cặp chuẩn cho AER nào?','0|1|0,5','Hai cặp dự đoán đều đúng, độ khớp bằng 1 nên lỗi bằng 0.'],
 ['Bỏ quên một tính từ',2,'Có hai liên kết chuẩn chắc chắn. Hệ thống dự đoán duy nhất “áo → shirt” và dự đoán này đúng. AER = 1 − 2 × số đúng / tổng kích thước hai tập bằng bao nhiêu?','0,3333|0,5|0,6667'],
 ({x})=>{
  const a=[[[1,0],[0,1]],[[0,1],[1,0]],[[0,1],[0,0]],[[1,1],[1,1]]][x]
  const n=sum(a.flat()),hit=a[0][1]+a[1][0],r=1-2*hit/(n+2)
  return [
   ['S = {(áo,shirt), (đỏ,red)}','Tiếng Anh đặt “red” trước “shirt”. Hai đường nối chuẩn cắt nhau khi giữ thứ tự của mỗi câu.',{kind:'map',left:['áo','đỏ'],right:['red','shirt'],links:[1,0],active:0},2],
   ['Đếm ô 1 ở đường chéo phụ',`Bảng dự đoán có ${n} liên kết. Hai ô áo–shirt và đỏ–red đóng góp ${hit} cặp đúng.`,table([['','red','shirt'],['áo',...a[0]],['đỏ',...a[1]]]),hit],
   ['AER = 1 − 2 × đúng / tổng',`Tổng hai tập là ${n} + 2 = ${n+2}. Lỗi căn chỉnh bằng 1 − ${2*hit}/${n+2} ≈ ${value(r)}.`,bars(['Khớp','Lỗi'],[1-r,r],1),r]
  ]
 },{results:['Số liên kết chuẩn','Số liên kết đúng','Tỉ lệ lỗi căn chỉnh'],
    needs:[147,650],alias:'machine translation alignment AER dịch máy'})


teach(671,'Dịch nhãn khi huấn luyện decoder',
 'Muốn dự đoán từ kế tiếp mà không lộ đáp án ở chính vị trí đó, ta xếp đầu vào và nhãn lệch nhau ra sao?',
 [number('Vị trí xét',2,1,5),opt('y','Câu đích','trời mưa','hôm nay nắng')],
 'Đưa ký hiệu bắt đầu vào trước câu.|Dịch nhãn sang trái một vị trí và thêm kết thúc.|Loại ô đệm khỏi hàm mất mát.',
 'xₜ = yₜ₋₁     L = Σₜ mₜ ℓₜ / Σₜ mₜ',
 'Đầu vào vị trí t là từ đúng ngay trước đó. Chỉ cộng và chia theo những nhãn có mặt nạ bằng một.',
 'Trong teacher forcing, decoder nhận tiền tố chuẩn khi huấn luyện, kể cả khi dự đoán trước sai. Dùng mặt nạ nhân quả để mỗi vị trí chỉ đọc từ hiện tại trở về trước trong dãy đầu vào.|BĐ và KT biểu thị bắt đầu và kết thúc. Bài dùng KT làm nhãn cần học. Các vị trí sau đó dùng đệm ở cả hai hàng, không góp vào trung bình. Khi sinh tự do, tiền tố gồm các từ máy đã chọn.',
 ['Nhãn đầu tiên khi đầu vào là BĐ thuộc loại nào?','Từ đầu câu|BĐ|Đệm','Dãy nhãn đi trước một đơn vị so với dãy đầu vào.'],
 ['Dừng đúng sau tiếng cuối',{x:4,y:1},'Câu đích “hôm nay nắng” có ba từ. Đầu vào bắt đầu bằng BĐ, nhãn kết thúc bằng KT. Khi dự đoán từ tiếp theo, nhãn tại vị trí thứ 4 là gì?','KT|nắng|Đệm'],
 ({x,y})=>{
  const a=tokenize(y?'hôm nay nắng':'trời mưa'),n=a.length+1
  const seq=['BĐ',...a],out=[...a,'KT'],at=x-1
  const rows=steps(5,i=>[i+1,seq[i]??'Đệm',out[i]??'Đệm',+(i<n)])
  const view=c=>table([['t','Vào','Nhãn','m'],...rows],x,c)
  return [
   ['x = [BĐ] + từ',`Câu có ${a.length} đơn vị trước KT. Đầu vào ở vị trí ${x} là “${rows[at][1]}”.`,view(1),rows[at][1]],
   ['y = từ + [KT]',`Sau khi dịch, nhãn KT nằm ở cột thời gian ${n}. Vị trí ${x} ứng với “${rows[at][2]}”.`,view(2),n],
   ['m = 1 nếu còn nhãn thật',`Có ${n} vị trí tính mất mát. Tại ${x}, mặt nạ bằng ${rows[at][3]} và nhãn là “${rows[at][2]}”.`,view(3),rows[at][2]]
  ]
 },{results:['Đầu vào ở bước xét','Vị trí nhãn kết thúc','Nhãn đích ở bước xét'],
    needs:[147,152],alias:'teacher forcing decoder training labels padding mask nhân quả'})

teach(672,'So sánh độ dài khi chấm câu dịch',
 'Hai câu dịch có số từ khác nhau. Vì sao cộng log xác suất và lấy trung bình theo độ dài có thể cho hai lựa chọn khác nhau?',
 [choose('Cách chấm','Tổng log','Trung bình log'),second('Chi phí câu B',6,3,10)],
 'Đọc tổng chi phí âm log của hai câu.|Chuẩn hóa theo số đơn vị nếu được chọn.|Lấy chi phí thấp nhất.',
 'C(y) = −Σ log p(yₜ|y trước, x) / Tᵅ     α ∈ {0,1}',
 'Cộng âm log xác suất có điều kiện, rồi chia cho độ dài lũy thừa alpha. Alpha bằng không giữ nguyên tổng.',
 'Bài so hai ứng viên đã sinh. Câu A dài 2 đơn vị có chi phí 4. Câu B dài 4 đơn vị. Độ dài tính cả ký hiệu kết thúc theo cùng quy ước. Khi hòa ưu tiên A.|Thêm một đơn vị có xác suất dưới một làm tổng chi phí tăng. Chuẩn hóa thay đổi thiên hướng về độ dài nhưng không bảo đảm câu được chọn đúng nghĩa. Cần kiểm tra thêm bản dịch mẫu.',
 ['Với α = 0, mẫu số của câu 4 đơn vị là mấy?','1|4|0','Mọi độ dài dương mũ 0 đều bằng 1.'],
 ['So sánh chi phí trên mỗi đơn vị',1,'Câu A tốn 4 cho 2 đơn vị, câu B tốn 6 cho 4 đơn vị. Nếu ưu tiên chi phí trung bình thấp hơn trên mỗi đơn vị, chọn câu nào?','B|A|Hòa'],
 ({x,y})=>{
  const a=4/2**x,b=y/4**x,chosen=a<=b?'A':'B'
  return [
   ['T = (2, 4)',`Câu B dài gấp đôi câu A, tổng chi phí âm log lần lượt là ${y} và 4. Hệ số α = ${x}.`,table([['Câu','T','Tổng'],['A',2,4],['B',4,y]]),pair(4,y)],
   ['C = tổng / Tᵅ',`A tốn 4/${2**x} = ${a}. B tốn ${y}/${4**x} = ${value(b)}. Ta cần chi phí nhỏ hơn.`,bars(['A','B'],[a,b]),pair(a,b)],
   ['Chọn min(C)',`Với α = ${x}, ${a===b?'hai chi phí hòa, ưu tiên A':'giá trị nhỏ nhất là '+value(Math.min(a,b))}. Chọn câu ${chosen}.`,bars(['A','B'],[a,b],+(b<a)),chosen]
  ]
 },{results:['Chi phí gốc của A và B','Chi phí đã chuẩn hóa','Câu dịch được chọn'],
    needs:[659,180],alias:'length normalization translation decoding'})

teach(673,'Cửa sổ ngữ cảnh của LLM',
 'Mô hình đọc và viết trong cùng một giới hạn. Mỗi token là một mẩu văn bản. Còn chỗ cho bao nhiêu đoạn tài liệu?',
 [number('Giới hạn W',512,256,1024,128),second('Dự trữ G',128,64,256,64)],
 'Từ giới hạn W, trừ P = 96 token cho chỉ dẫn và câu hỏi.|Chừa G token để trả lời. Phần còn lại cho tài liệu là R.|Mỗi đoạn cần D = 80 token. Tính số đoạn nguyên k.',
 'R = W − P − G     k = ⌊R / D⌋ nếu R ≥ 0',
 'Lấy giới hạn W trừ P token cố định và G token dành cho câu trả lời. Nếu số dư R không âm, chia R cho độ dài D của một đoạn, lấy phần nguyên để được số đoạn k.',
 'Tokenizer ánh xạ văn bản sang token. Mỗi token có thể là một mảnh từ. Giả sử mô hình tự hồi quy dùng chung giới hạn cho đầu vào và phần sinh. Có sẵn 96 token gồm chỉ dẫn, câu hỏi và định dạng, mỗi đoạn kể cả dấu ngăn tốn 80 token.|Số token thực tế phụ thuộc tokenizer và mẫu hội thoại. Nếu riêng phần cố định và dự trữ đã vượt giới hạn, phải giảm một trong hai. Đủ chỗ không bảo đảm mô hình tận dụng đúng nguồn.',
 ['Có thể dùng số ký tự thay thẳng cho số token không?','Không, cần bộ tách của mô hình|Có với mọi tiếng Việt|Có nếu câu dài','Cùng văn bản có thể được hai bộ từ vựng mã hóa khác nhau.'],
 ['Ngân sách tài liệu sau truy hồi',{x:384,y:128},'Cửa sổ 384 token, phần cố định 96, dự trữ sinh 128. Mỗi đoạn cần 80 token. Đưa được mấy đoạn nguyên?','2|3|4'],
 ({x,y})=>{
  const free=x-y-96,k=Math.floor(free/80),result=free<0?'Vượt mức':k
  return [
   ['W − P',`Từ giới hạn W = ${x} token, trừ P = 96 token cho chỉ dẫn và câu hỏi. Còn ${x-96} token cho tài liệu và câu trả lời.`,bars(['Giới hạn W','Cố định P','Còn lại'],[x,96,x-96],2,'token'),x-96],
   ['R = W − P − G',`Dành G = ${y} token để trả lời. Số dư R = ${x} − 96 − ${y} = ${value(free)} token. ${free<0?'Hãy giảm G hoặc tăng W.':'Đây là phần dành cho tài liệu.'}`,bars(['Cố định P','Trả lời G',free<0?'Số dư R':'Tài liệu R'],[96,y,free],2,'token'),free,free<0?{measurement:{label:'Còn thiếu',display:(-free)+' token'}}:{}],
   [free<0?'R < 0 → vượt giới hạn':'k = floor(R / D)',free<0?`Số dư R = ${value(free)} token. Ngay cả khi bỏ hết tài liệu, chỉ dẫn và câu trả lời vẫn vượt giới hạn ${-free} token.`:`Còn R = ${free} token. Mỗi đoạn cần D = 80 token. Lấy phần nguyên của ${free} / 80 được k = ${k} đoạn, dư ${free%80} token.`,bars(['Cố định P','Tài liệu','Trả lời G'],[96,Math.max(0,k)*80,y],1,'token'),result,free<0?{measurement:{label:'Vượt giới hạn',display:(-free)+' token'}}:{}]
  ]
 },{results:[['Còn sau phần cố định','token'],['Phần dành cho tài liệu','token'],['Xếp được','đoạn']],
    needs:[570,47,151,152,558,571],alias:'LLM context window token budget prompt RAG'})

teach(674,'BLEU và n-gram trùng có giới hạn',
 'Ứng viên lặp lại đúng một từ nhiều lần có được điểm cao? So với câu chuẩn “trời mưa rất to”.',
 [choose('Bản dịch','trời mưa rất to','trời mưa mưa to','trời mưa rất','trời mưa to quá'),opt('y','Bậc BLEU','1','2')],
 'Đếm khớp và chặn ở số lần trong câu chuẩn.|Lấy trung bình nhân độ chính xác theo bậc.|Nhân hệ số phạt câu ngắn.',
 'BLEU₂ = BP √(p₁p₂)     BP = exp(min(0, 1 − r/c))',
 'Lấy căn của tích tỷ lệ khớp một từ và hai từ. Nhân với hệ số phạt nếu độ dài ứng viên c nhỏ hơn độ dài chuẩn r.',
 'Ví dụ một câu, một bản chuẩn, tách theo tiếng, không làm trơn và trình bày điểm trên thang 0 đến 1. Mỗi cụm chỉ được ghi nhận tối đa bằng số lần có trong chuẩn. Với BLEU bậc 1 chỉ dùng p₁.|BLEU nguyên bản dùng tổng số đếm trên tập câu và độ dài toàn tập. Điểm một câu ngắn rất nhạy với n-gram thiếu. Nếu không có cửa sổ ở bậc yêu cầu, phòng thực hành báo thiếu dữ liệu.',
 ['Từ “mưa” có một lần trong chuẩn, lặp ba lần trong ứng viên thì tính đúng mấy lần?','1|2|3','Chặn số lần khớp bằng số lần có trong chuẩn.'],
 ['Cụm lặp không tăng điểm',{x:1,y:1},'Chuẩn “trời mưa rất to”, ứng viên “trời mưa mưa to”. Có 3/4 unigram và 1/3 bigram khớp. BLEU-2 không làm trơn bằng gì?','0,5|0,75|0,25'],
 ({x,y})=>{
  const ref=tokenize('trời mưa rất to'),a=tokenize(['trời mưa rất to','trời mưa mưa to','trời mưa rất','trời mưa to quá'][x]),n=1+y
  const {score,bp,parts}=bleu(ref,a,n),p=parts[0],gm=score/bp
  return [
   ['C đúng = min(C đoán, C chuẩn)',`Với “${a.join(' ')}”, có ${p.hit}/${p.total} tiếng khớp sau khi chặn lặp. Chuẩn dài 4 tiếng.`,flow(a,1),p.p],
   ['Trung bình nhân p₁…pₙ',`${y?'Bigram khớp '+parts[1].hit+'/'+parts[1].total+'.':'Chỉ dùng unigram.'} Trung bình nhân cho bậc ${n} ≈ ${value(gm)}.`,table([['n','Đúng','Tổng','p'],...parts.map((v,i)=>[i+1,v.hit,v.total,v.p])],n),gm],
   ['BLEU = BP × trung bình nhân',`r = 4 và c = ${a.length} cho BP ≈ ${value(bp)}. Nhân trước khi làm tròn được BLEU-${n} ≈ ${value(score)}.`,bars(['BP','Trung bình','BLEU'],[bp,gm,score],2),score]
  ]
 },{results:['Tỉ lệ tiếng khớp','Trung bình nhân','Điểm BLEU'],
    needs:[657,670],alias:'BLEU clipped precision brevity penalty đánh giá dịch'})


const reference='em đi học về'
const variations=[reference,'em đi chơi về','em học về','em vừa đi học về','em học đi về']
const evalInput=()=>choose('Đầu ra',...variations)
teach(675,'ROUGE-L và thứ tự từ',
 'So bản tóm tắt với câu chuẩn “em đi học về”. Các từ giống nhau nhưng đảo vị trí có còn được tính hết không?',
 [evalInput()],
 'Đếm số đơn vị trong hai câu.|Tìm dãy con chung dài nhất.|Tính F₁ từ độ dài dãy con.',
 'P = L/c     R = L/r     F₁ = 2L / (r + c)',
 'Là số đơn vị giữ đúng thứ tự tối đa, L được nhân đôi rồi chia tổng độ dài câu chuẩn r và đầu ra c.',
 'ROUGE-L dùng dãy con chung dài nhất (LCS), không bắt buộc liền nhau nhưng phải giữ thứ tự. Ta dùng F₁ cân bằng giữa độ chính xác và độ bao phủ, tách theo tiếng và chỉ so một cặp câu.|Khi có nhiều dãy con cùng dài nhất, chỉ độ dài được dùng trong điểm này. Một từ khác nghĩa có thể làm đảo ý của câu mà điểm vẫn khá cao, nên cần đọc kết quả.',
 ['Dãy “em học về” có là dãy con của “em đi học về” không?','Có|Không, vì thiếu đi|Chỉ khi đảo vị trí','Có thể bỏ qua “đi” mà vẫn giữ trật tự ba tiếng còn lại.'],
 ['Hai câu cùng độ dài',1,'Bản chuẩn “em đi học về”, đầu ra “em đi chơi về”. Dùng ROUGE-L dạng F₁ và tách theo tiếng. Điểm là bao nhiêu?','0,75|0,6|0,25'],
 ({x})=>{
  const a=tokenize(reference),b=tokenize(variations[x]),v=compare(a,b)
  const lengths=b.map((_,i)=>compare(a,b.slice(0,i+1)).common)
  return [
   ['r = 4, c = độ dài đầu ra',`Chuẩn có 4 tiếng. Đầu ra “${variations[x]}” có ${b.length} tiếng, tổng hai độ dài là ${4+b.length}.`,flow(b,0),4+b.length],
   ['L = LCS(chuẩn, đầu ra)',`Độ dài LCS khi lần lượt thêm từng tiếng đầu ra là ${lengths.join(', ')}. Cuối cùng L = ${v.common}.`,bars(b,lengths,b.length-1),v.common],
   ['F₁ = 2L / (r + c)',`Dùng hai lần độ dài dãy chung, ROUGE-L = ${2*v.common}/${4+b.length} ≈ ${value(v.rouge)}. Điểm 1 mới là trùng hoàn toàn.`,bars(['P','R','F₁'],[v.precision,v.recall,v.rouge],2),v.rouge]
  ]
 },{results:['Tổng độ dài hai câu','Độ dài dãy con chung','Điểm ROUGE-L'],
    needs:[262,655],alias:'ROUGE-L long common subsequence recall summary tóm tắt'})

const opName={'=':'Khớp',S:'Thay',I:'Chèn',D:'Xóa'}
const alignment=ops=>table([['Chuẩn','Đầu ra','Phép'],...ops.map(([k,s,t])=>[s||'–',t||'–',opName[k]])],1+ops.findIndex(([k])=>k!=='='))
teach(676,'Căn hàng và đường sửa ngắn nhất',
 'Cùng một từ bị thiếu có thể làm mọi cột phía sau lệch đi. Làm sao đặt khoảng trống để so đầu ra với câu chuẩn?',
 [evalInput()],
 'Ghi hai dãy tiếng cần căn.|Tính chi phí ít nhất để đổi các tiền tố.|Truy ngược để khôi phục một căn hàng.',
 'D[i,j] = min(D[i−1,j]+1, D[i,j−1]+1, D[i−1,j−1]+δ)',
 'Bỏ một tiếng chuẩn, chèn một tiếng mới hoặc đi chéo. Đường chéo tốn không nếu hai tiếng trùng, tốn một nếu thay.',
 'Căn hàng theo khoảng cách Levenshtein không cho đổi chỗ hai tiếng bằng một thao tác. Mỗi bước xóa, chèn hoặc thay tốn 1. D[i,0] bằng i và D[0,j] bằng j.|Bảng cuối là một cách căn tối ưu, đọc từ câu chuẩn sang đầu ra. Khi hòa lúc truy ngược, giữ cặp trùng trước, sau đó ưu tiên thay rồi xóa rồi chèn. Tổng chi phí tối ưu không đổi.',
 ['Một cột chỉ có từ ở hàng đầu ra biểu thị phép nào?','Chèn|Xóa|Khớp','Để biến chuẩn thành đầu ra cần thêm từ đó.'],
 ['Hai tiếng đổi chỗ',4,'Đổi “em đi học về” thành “em học đi về” bằng chèn, xóa, thay với phí 1. Chi phí nhỏ nhất là bao nhiêu?','2|1|0'],
 ({x})=>{
  const a=tokenize(reference),b=tokenize(variations[x]),v=compare(a,b)
  const row=steps(b.length+1,j=>compare(a,b.slice(0,j)).edits)
  return [
   ['D[0,j] = j',`Để tạo “${variations[x]}” từ chuỗi rỗng cần ${b.length} lần chèn. Đây là ô cuối hàng khởi tạo.`,bars(range(b.length+1),range(b.length+1),b.length),b.length],
   ['D[4,j] theo độ dài tiền tố',`So đủ 4 tiếng chuẩn với các tiền tố đầu ra, hàng cuối là ${row.join(', ')}. Ô cuối cho chi phí ${v.edits}.`,bars(range(row.length),row,b.length),v.edits],
   ['Truy từ D[4,c] về D[0,0]',`Căn thành ${v.ops.length} cột. Các phép theo thứ tự là ${v.ops.map(o=>o[0]).join(' ')}. Có ${v.edits} phép tốn 1.`,alignment(v.ops),v.edits]
  ]
 },{results:['Chi phí khởi tạo','Khoảng cách chỉnh sửa','Số phép sửa tối thiểu'],
    needs:[263,655],alias:'alignment insertion deletion substitution edit distance'})

teach(677,'WER của bản chép lời',
 'Máy chép lời bỏ sót một từ trong bốn từ chuẩn. Tỷ lệ lỗi dựa trên độ dài câu nào?',
 [choose('Bản chép',...variations,'em vừa mới đi học về rồi đấy mà')],
 'Căn theo câu chuẩn.|Đếm số thay S, xóa D, chèn I.|Chia tổng số lỗi cho độ dài chuẩn.',
 'WER = (S + D + I) / N',
 'Đếm ba loại thao tác với chi phí một. Chia cho số đơn vị của bản tham chiếu và nhân một trăm để viết theo phần trăm.',
 'WER thường đo lỗi theo từ. Bài chọn bốn từ đơn “em đi học về”. Khi dùng bộ tách khác phải báo rõ đơn vị và cùng cách chuẩn hóa hai bản.|Đầu ra thêm nhiều từ có thể làm tỷ lệ vượt 100%. Nếu chuẩn rỗng thì mẫu số bằng 0, nên báo riêng số từ thừa thay vì chia cho 0.',
 ['Chuẩn bốn từ, máy chèn thêm hai từ và không sai nơi khác. WER bằng mấy?','50%|33,33%|0%','Mẫu số là 4 từ chuẩn, nên 2/4 bằng một nửa.'],
 ['Đối chiếu bản chép với câu chuẩn',2,'Chuẩn “em đi học về”, bản chép “em học về”. Tách theo tiếng và căn tối ưu. WER bằng bao nhiêu?','25%|33,33%|75%'],
 ({x})=>{
  const a=tokenize(reference),b=tokenize([...variations,'em vừa mới đi học về rồi đấy mà'][x]),v=compare(a,b)
  const c=['S','D','I'].map(op=>v.ops.filter(o=>o[0]===op).length),pct=value(v.wer*100)+'%'
  return [
   ['N = độ dài chuẩn',`Bản chuẩn có 4 đơn vị, bản chép có ${b.length}. Sau căn chỉnh có ${v.ops.length} cột kể cả khoảng trống.`,v.ops.length<=5?alignment(v.ops):bars(['Chuẩn','Máy'],[a.length,b.length]),a.length],
   ['Lỗi = S + D + I',`Đếm được ${c[0]} thay, ${c[1]} xóa và ${c[2]} chèn. Tổng số lỗi nhỏ nhất là ${v.edits}.`,bars(['S','D','I'],c),v.edits],
   ['WER (%) = 100 × lỗi / N',`Lấy ${v.edits} lỗi chia 4 từ chuẩn, được WER = ${pct}. ${v.wer>1?'Nhiều từ thừa khiến WER vượt 100%.':'Độ dài đầu ra không thay mẫu số.'}`,bars(['Lỗi','N'],[v.edits,4],0),pct]
  ]
 },{results:['Số từ trong câu chuẩn','Tổng số lỗi','Tỉ lệ lỗi từ'],
    needs:[676],alias:'word error rate ASR speech recognition tỷ lệ lỗi từ'})

teach(678,'Đánh giá theo nhóm dữ liệu',
 'Mô hình chép tốt nhóm câu phổ biến nhưng kém ở nhóm hiếm. Một điểm trung bình cho toàn bộ có che khuất khác biệt này?',
 [number('Cỡ nhóm A (từ)',90,10,100,10),second('Lỗi nhóm B',5,0,10)],
 'Tính WER riêng từng nhóm.|Gộp số lỗi rồi chia tổng số từ.|So với trung bình đều hai nhóm.',
 'WER gộp = (Eₐ+Eᵦ)/(Nₐ+Nᵦ)     WER đều = (Eₐ/Nₐ + Eᵦ/Nᵦ)/2',
 'Cách gộp cho mỗi từ cùng trọng số. Cách lấy trung bình hai tỷ lệ cho mỗi nhóm cùng trọng số.',
 'Nhóm A có 10% lỗi. Nhóm B có 10 từ. Đây là dữ liệu tổng hợp để xem vai trò của mẫu số, không đại diện cho cộng đồng người nói nào.|Công bố số từ và tỷ lệ từng nhóm giúp phát hiện phân bố đánh giá không cân bằng. Với nhóm ít từ, cần thêm dữ liệu và khoảng bất định trước khi suy diễn.',
 ['Nếu hai nhóm có cùng số từ, hai cách trung bình có gì khác?','Bằng nhau|Gộp luôn thấp hơn|Gộp luôn cao hơn','Hai trọng số theo số từ khi ấy đều bằng một nửa.'],
 ['Khi mỗi nhóm một phiếu',{x:40,y:8},'A lỗi 4/40, B lỗi 8/10. Nếu mỗi nhóm có trọng số 1/2, WER trung bình là bao nhiêu?','45%|24%|90%'],
 ({x,y})=>{
  const micro=100*(x/10+y)/(x+10),macro=(10+10*y)/2
  return [
   ['Eₐ = Nₐ / 10',`Nhóm A có ${x/10} lỗi trên ${x} từ, tức 10%. Nhóm B có ${y} lỗi trên 10 từ, tức ${10*y}%.`,table([['Nhóm','Lỗi','Từ','%'],['A',x/10,x,10],['B',y,10,10*y]]),10*y+'%'],
   ['Gộp E và N trước',`Trên cả hai nhóm có ${x/10+y} lỗi trong ${x+10} từ. WER gộp xấp xỉ ${value(micro)}%.`,bars(['A (%)','B (%)','Gộp'],[10,y*10,micro],2),value(micro)+'%'],
   ['Chia đều giữa hai nhóm',`Cho hai nhóm cùng trọng số, (10% + ${10*y}%) / 2 = ${macro}%. Chênh với cách gộp ${value(Math.abs(macro-micro))} điểm phần trăm.`,bars(['Gộp','Đều'],[micro,macro],1),macro+'%']
  ]
 },{results:['Tỉ lệ lỗi nhóm A','Tỉ lệ lỗi gộp','Trung bình hai nhóm'],
    needs:[677,619],alias:'macro micro average đánh giá mô hình fairness phân nhóm'})
