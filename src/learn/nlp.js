const {tokenize,dictionary,counts,cosine,idf}=vnText
teach(653,'Đếm ký tự và byte UTF-8',
 'Tại sao một chữ nhìn thấy có thể cần nhiều byte? So cách đếm của JavaScript với dung lượng chuỗi khi lưu UTF-8.',
 [choose('Chuỗi','A','đ','ộ','🌱','học')],
 'Liệt kê mã Unicode.|Đếm đơn vị UTF-16.|Cộng số byte của từng mã trong UTF-8.',
 'U+0000…007F → 1     đến 07FF → 2     đến FFFF → 3     còn lại → 4',
 'Với mỗi giá trị vô hướng Unicode hợp lệ, xem nó nằm trong khoảng nào để biết số byte UTF-8.',
 'Unicode gán mã cho ký tự. UTF-8 và UTF-16 là hai cách biểu diễn các mã đó. Trong JavaScript, độ dài chuỗi đếm đơn vị mã UTF-16. Một mã ngoài mặt phẳng cơ bản cần hai đơn vị.|Một cụm ký tự nhìn như một chữ còn có thể gồm nhiều mã, ví dụ nguyên âm kèm dấu rời. Ví dụ ở đây không tính dấu đầu tệp hay ký tự kết thúc chuỗi.',
 ['Mã U+0041 của chữ A cần mấy byte UTF-8?','1|2|4','Mã nằm trong khoảng 0 đến 127.'],
 ['Cỡ dữ liệu của từ học',4,'Chuỗi “học” gồm U+0068, U+1ECD, U+0063. Lưu UTF-8 không kèm ký tự kết thúc cần mấy byte?','5|3|6'],
 ({x})=>{
  const s=['A','đ','ộ','🌱','học'][x],codes=Array.from(s,c=>c.codePointAt(0))
  const names=codes.map(v=>'U+'+v.toString(16).toUpperCase().padStart(4,'0'))
  const sizes=codes.map(v=>v<=127?1:v<=2047?2:v<=65535?3:4)
  return [
   ['Array.from(s)',`Chuỗi “${s}” có ${codes.length} mã Unicode, lần lượt là ${names.join(', ')}.`,table([['Chữ','Mã'],...Array.from(s,(c,i)=>[c,names[i]])]),codes.length],
   ['s.length',`JavaScript đếm ${s.length} đơn vị UTF-16. Có ${s.length-codes.length} mã cần một cặp đơn vị.`,bars(names,codes.map(v=>v>65535?2:1)),s.length],
   ['Cộng số byte UTF-8',`Kích thước từng mã trong UTF-8 là ${sizes.join(', ')} byte. Tổng cộng ${sum(sizes)} byte cho “${s}”.`,bars(names,sizes,-1,'byte'),sum(sizes)]
  ]
 },{results:['Số điểm mã Unicode','Số đơn vị mã UTF-16',['Dung lượng UTF-8','byte']],
    needs:[469],alias:'Unicode code point byte UTF-16 encoding'})

teach(654,'Chuẩn hóa dấu tiếng Việt',
 'Hai chữ nhìn giống hệt nhau có thể bị đếm thành hai từ. Làm sao gom những cách mã hóa tương đương?',
 [choose('Chữ ghép sẵn','á','ộ','ắ'),opt('y','Dạng đích','NFC','NFD')],
 'Viết một bản ghép và một bản tách dấu.|Đưa cả hai về cùng dạng Unicode.|So chuỗi mã và đếm số mã sau đổi.',
 'a ≡ b ⇒ NFC(a) = NFC(b)     NFD(a) = NFD(b)',
 'Nếu hai dãy mã tương đương chính tắc, chuẩn hóa cả hai về cùng dạng sẽ cho hai chuỗi bằng nhau.',
 'NFD phân rã ký tự và sắp xếp dấu theo quy tắc chính tắc. NFC còn ghép các thành phần khi Unicode có dạng ghép phù hợp. Việc này giữ dấu tiếng Việt.|So sánh nguyên bản theo từng đơn vị mã có thể bỏ sót bản khớp. Chuyển hoa thường, bỏ dấu và xác định ranh giới từ là các quyết định riêng, cần nhất quán giữa dữ liệu và truy vấn.',
 ['NFC có tự biến “hòa” thành “hoa” không?','Không|Có|Chỉ khi viết hoa','Chuẩn hóa chính tắc không xóa dấu huyền.'],
 ['Nguyên âm và hai dấu',{x:2,y:1},'Chữ “ắ” phân rã thành a, dấu trăng và dấu sắc. Sau NFD có bao nhiêu mã Unicode?','3|2|1'],
 ({x,y})=>{
  const a=['á','ộ','ắ'][x],b=a.normalize('NFD'),form=y?'NFD':'NFC',codes=s=>Array.from(s,c=>c.codePointAt(0).toString(16).toUpperCase())
  const out=codes(b.normalize(form))
  return [
   ['a và NFD(a)',`Chữ “${a}” ở bản ghép có 1 mã. Bản rời có ${codes(b).length} mã thập lục phân ${codes(b).join(' + ')}.`,bars(['Ghép','Tách'],[1,codes(b).length]),codes(b).length],
   ['normalize("'+form+'")',`So trực tiếp cho hai chuỗi khác nhau. Chọn ${form}, mỗi bản chuyển về dãy ${out.join(' + ')}.`,table([['Bản',form],['A',out.join(' ')],['B',out.join(' ')]]),form],
   ['Đếm theo điểm mã',`Sau ${form} hai bản của “${a}” bằng nhau. Mỗi bản gồm ${out.length} mã mà vẫn hiển thị thành một chữ.`,bars(['A','B'],[out.length,out.length]),out.length]
  ]
 },{results:['Số điểm mã ở bản tách','Dạng chuẩn đã chọn','Số điểm mã sau chuẩn hóa'],
    needs:[653],alias:'NFC NFD canonical equivalence dấu thanh'})

teach(655,'Từ tiếng đến từ ghép',
 '“Em học tin học” có bốn tiếng viết cách nhau. Nếu từ điển có cụm “tin học”, máy sẽ trả về những đơn vị nào?',
 [choose('Mục từ','tin học','học máy','học máy, máy tính'),opt('y','Câu','Em học tin học','Em học máy tính')],
 'Chuẩn hóa và tìm ranh giới tiếng.|Tra các mục có cùng tiếng đầu.|Ghép cụm dài nhất rồi đi tiếp.',
 'i mới = i + số tiếng đã nhận',
 'Ở mỗi vị trí thử các cụm bắt đầu bằng tiếng hiện tại. Nếu không có cụm nào khớp, lấy một tiếng.',
 'Trong tiếng Việt khoảng trắng thường phân cách tiếng. Một từ có thể có nhiều tiếng. Dấu gạch dưới ở kết quả biểu thị các tiếng thuộc cùng đơn vị theo từ điển.|Bộ tách tham lam chọn cụm dài nhất tại vị trí hiện tại. Nó không biết ngữ cảnh nên có thể ghép nhầm “học máy” trong câu có “máy tính”. Bảng tra chỉ xét nhóm cùng tiếng đầu.',
 ['Từ điển thiếu cụm khớp thì con trỏ tiến mấy tiếng?','1|0|2','Giữ nguyên một tiếng giúp thuật toán luôn tiến về cuối câu.'],
 ['Hai mục từ chồng lấn',{x:2,y:1},'Tách “Em học máy tính” từ trái sang phải, mỗi bước chọn cụm dài nhất trong từ điển gồm “học máy” và “máy tính”. Nếu không khớp, lấy một tiếng. Đơn vị thứ hai là gì?','học_máy|học|máy_tính'],
 ({x,y})=>{
  const s=y?'Em học máy tính':'Em học tin học',d=['tin học','học máy','học máy, máy tính'][x]
  const a=tokenize(s),index=dictionary(d),b=tokenize(s,index),matches=index.get(a[1])?.length||0
  return [
   ['Tách theo khoảng trắng',`Hạ chữ hoa và tách “${s}” thành ${a.length} tiếng. Tiếng đầu “em” đứng riêng.`,flow(a,0),a.length],
   ['Tra nhóm bắt đầu bằng học',`Tại tiếng “học” có ${matches} mục cùng tiền tố trong từ điển “${d}”. Cần khớp cả cụm.`,flow(a,1),matches],
   ['Nhận cụm rồi tăng i',`Kết quả ${b.join(' · ')} có ${b.length} đơn vị. Đơn vị thứ hai là “${b[1]}”.`,flow(b,1),b[1]]
  ]
 },{results:['Số tiếng','Mục bắt đầu bằng “học”','Đơn vị thứ hai'],
    needs:[654],alias:'word segmentation Vietnamese tokenization longest matching'})


teach(656,'Chọn cách tách từ theo toàn câu',
 'Hai cách ghép “học máy tính” cạnh tranh nhau. Nếu có điểm cho từng từ thì nên xét cả câu như thế nào?',
 [number('Điểm học_máy',5,1,10),second('Điểm máy_tính',7,1,10)],
 'Liệt kê các cạnh của đồ thị từ.|Cộng điểm dọc từng đường đi.|Chọn đường tốt nhất đến cuối.',
 'D[j] = maxᵢ (D[i] + s(i,j))     D[0] = 0',
 'Với mỗi ranh giới j, thử mọi từ hợp lệ kết thúc tại đó. Cộng điểm từ với điểm tốt nhất của phần trước.',
 'Đặt một đỉnh ở mỗi ranh giới tiếng. Cạnh i đến j đại diện một mục từ phủ đúng đoạn đó. Mỗi tiếng đơn có điểm 0. Có thể dùng quy hoạch động vì điểm đang cộng độc lập theo từ.|Trong ví dụ, điểm là giả định và hai cụm đều có điểm dương. Nếu hòa, ưu tiên “máy_tính”. Mô hình thật có thể học điểm dựa trên cả ngữ cảnh.',
 ['Có được dùng cả “học_máy” và “máy_tính” trên cùng đường đi không?','Không, vì chồng tiếng|Có, vì khác từ|Có nếu hòa','Tiếng “máy” chỉ được dùng một lần trên đường đi.'],
 ['Một điểm cuối quyết định',{x:6,y:9},'Tách “học máy tính” sao cho mỗi tiếng thuộc đúng một từ. Hai cụm “học_máy” và “máy_tính” được 6 và 9 điểm, tiếng đơn được 0. Tổng lớn nhất là bao nhiêu?','9|15|6'],
 ({x,y})=>{
  const rows=[['Đoạn','Điểm'],['học_máy',x],['máy_tính',y],['tiếng đơn',0]],win=x>y
  return [
   ['Ba cạnh đơn, hai cạnh ghép',`Ba tiếng cho 4 mốc biên. Hai cạnh dài có điểm ${x} và ${y} nhưng cùng phủ tiếng “máy”.`,table(rows),5],
   ['D[2] = max(0, s₀₂)',`Kết thúc ở mốc 2, ghép “học_máy” cho ${x} điểm, hơn hai tiếng đơn 0 điểm.`,bars(['D[0]','D[1]','D[2]'],[0,0,x],2),x],
   ['D[3] = max(D[2], D[1] + s₁₃)',`Đến mốc 3, so ${x} + 0 với 0 + ${y}. Chọn “${win?'học_máy · tính':'học · máy_tính'}”, được ${Math.max(x,y)} điểm.`,table(rows,win?1:2),Math.max(x,y)]
  ]
 },{results:['Số cạnh ứng viên','Điểm tốt nhất sau hai tiếng','Điểm tốt nhất cả câu'],
    needs:[655,20],alias:'word lattice dynamic programming phân đoạn từ'})

teach(657,'Cửa sổ n-gram và số lần lặp',
 'Câu “mưa rồi mưa rồi tạnh” tạo ra bao nhiêu cụm liên tiếp? Phân biệt số lần xuất hiện và số cụm khác nhau.',
 [number('Độ dài n',2,1,5),opt('y','Thêm từ cuối','Không','Thêm rồi')],
 'Đánh số đơn vị trong câu.|Trượt cửa sổ một đơn vị mỗi lần.|Gộp các cụm giống hệt nhau.',
 'số cửa sổ = max(0, L − n + 1)',
 'Có L đơn vị và cần n đơn vị liên tiếp, nên vị trí đầu cuối cùng là L trừ n nếu tính từ 0.',
 'N-gram giữ trật tự trong một vùng ngắn. Unigram có một đơn vị, bigram có hai. Các cửa sổ được phép chồng nhau. Ví dụ bỏ qua ký hiệu đầu và cuối câu.|Khi tăng n, số ngữ cảnh khả dĩ tăng nhanh nhưng dữ liệu cho từng cụm thường ít hơn. Từ chưa từng xuất hiện là lý do cần làm trơn khi ước lượng xác suất.',
 ['Trong “a a a” có mấy lần bigram “a a”?','2|1|3','Hai cửa sổ bắt đầu ở vị trí 0 và 1.'],
 ['Đếm loại cụm thay cho số cửa sổ',{x:2,y:1},'“mưa rồi mưa rồi tạnh rồi” có bao nhiêu bigram khác nhau, không thêm dấu biên?','4|5|3'],
 ({x,y})=>{
  const a=tokenize('mưa rồi mưa rồi tạnh'+(y?' rồi':'')),h=counts(a,x),n=a.length-x+1
  return [
   ['L = số đơn vị',`Câu có ${a.length} tiếng. Cửa sổ đầu dài ${x} tiếng tạo cụm “${a.slice(0,x).join(' ')}”.`,flow(a,0),a.length],
   ['Bước trượt = 1',`Từ chỉ số 0 tới ${n-1} có ${a.length} − ${x} + 1 = ${n} lần lấy cụm.`,flow(a,n-1),n],
   ['Đếm khóa trong bảng',`Gộp các cửa sổ trùng nhau, còn ${h.size} loại trong ${n} lượt. Cụm đầu xuất hiện ${[...h.values()][0]} lần.`,table([['Cụm','Lần'],...h]),h.size]
  ]
 },{results:['Độ dài dãy','Số cửa sổ','Số n-gram khác nhau'],
    needs:[655],alias:'n-gram unigram bigram trigram cửa sổ trượt'})

teach(658,'Làm trơn xác suất từ kế tiếp',
 'Sau “trời”, ta thấy “mưa” sáu lần và “nắng” hai lần. Một từ khác đã có trong từ vựng nhưng chưa theo sau “trời” có xác suất bao nhiêu?',
 [number('Số cộng α',0,0,3),second('Cỡ từ vựng V',4,3,10)],
 'Ghi lại số đếm sau cùng một ngữ cảnh.|Cộng α cho mỗi mục trong từ vựng.|Chia số đếm mới cho tổng mới.',
 'P(w|h) = (C(h,w) + α) / (C(h) + αV)',
 'Cộng cùng một lượng vào số lần của từng từ, nên tổng số lần cũng tăng bằng lượng đó nhân số từ.',
 'Ước lượng bằng tần suất gán xác suất 0 cho tiếp nối chưa gặp. Làm trơn cộng một gọi là Laplace. Các giá trị dương khác cho họ làm trơn cộng α.|Xét một từ hiếm còn nằm trong từ vựng đã biết. Với từ ngoài từ vựng cần một chính sách riêng như dùng ký hiệu chưa biết hoặc tách thành đơn vị con.',
 ['Nếu α = 1 và V = 4, tổng số đếm tăng bao nhiêu?','4|1|8','Mỗi trong bốn mục nhận thêm một đơn vị.'],
 ['Một từ chưa theo sau “trời”',{x:1,y:8},'Ngữ cảnh xuất hiện 8 lần, từ cần xét có số đếm 0. Với α = 1 và V = 8, xác suất sau làm trơn bằng bao nhiêu?','0,0625|0,125|0'],
 ({x,y})=>{
  const names=['mưa','nắng',...steps(y-2,i=>'w'+(i+3))],a=[6,2,...Array(y-2).fill(0)]
  const b=a.map(v=>v+x),n=sum(b),p=b.map(v=>v/n)
  return [
   ['C(h) = 6 + 2',`Có 8 lần tiếp nối trong ${y} từ ứng viên. Mục w3 chưa từng theo sau “trời”.`,bars(names,a,2),8],
   ['C′(h) = 8 + αV',`Cộng ${x} cho từng từ. Tổng khối lượng mới là 8 + ${x} × ${y} = ${n}.`,bars(names,b,2),n],
   ['P(w3|trời) = α / C′(h)',`Từ w3 có xác suất ${x}/${n} ≈ ${value(p[2])}. Tổng trên cả ${y} từ vẫn bằng 1.`,bars(names,p,2),p[2]]
  ]
 },{results:['Số lượt có ngữ cảnh','Mẫu số sau làm trơn','Xác suất từ chưa gặp'],
    needs:[657,611],alias:'Laplace smoothing conditional probability language model'})

teach(659,'Độ bối rối của mô hình ngôn ngữ',
 'Cho xác suất mô hình gán cho hai từ đúng kế tiếp. Một từ bất ngờ làm độ bối rối của cả đoạn thay đổi ra sao?',
 [number('Số bit từ đầu',1,0,5),second('Số bit từ sau',2,0,5)],
 'Đổi số bit thành xác suất từng từ.|Lấy trung bình lượng tin âm log.|Đổi từ đơn vị bit sang perplexity.',
 'H = −Σ log₂ pᵢ / N     PP = 2ᴴ',
 'Tính số bit bất ngờ trung bình của các từ đúng dưới mô hình. Lấy hai lũy thừa số bit đó.',
 'Perplexity là nghịch đảo trung bình nhân của các xác suất có điều kiện. Ở đây chọn xác suất dạng 2 mũ âm để dễ tính bằng tay, bỏ ký hiệu kết thúc câu.|So sánh trên cùng tập đánh giá và cùng cách chia đơn vị. Chỉ số thấp hơn cho biết mô hình gán xác suất cao hơn cho chuỗi chuẩn theo trung bình nhân, chưa đo được tính xác thực của câu sinh.',
 ['Nếu mọi từ đúng đều có xác suất 1 thì PP bằng bao nhiêu?','1|0|2','Lượng tin trung bình bằng 0 bit, nên PP bằng 2⁰.'],
 ['Hai từ chênh nhau hai bit',{x:1,y:3},'Xác suất có điều kiện của hai từ đúng là 1/2 và 1/8. Perplexity bằng bao nhiêu?','4|5|8'],
 ({x,y})=>{
  const a=[2**-x,2**-y],h=(x+y)/2
  return [
   ['pᵢ = 2⁻ᵇⁱ',`Xác suất của hai từ đúng lần lượt là 1/${2**x} và 1/${2**y}. Tích bằng 1/${2**(x+y)}.`,bars(['Từ 1','Từ 2'],a),value(a[0]*a[1])],
   ['H = (b₁ + b₂) / 2',`Tổng lượng tin là ${x} + ${y} = ${x+y} bit. Chia cho 2 được ${value(h)} bit mỗi từ.`,bars(['b₁','b₂','H'],[x,y,h],2),h],
   ['PP = 2ᴴ',`Lũy thừa cơ số 2 của ${value(h)} cho độ bối rối ${value(2**h)}. Mốc tốt nhất ứng với PP bằng 1.`,bars(['Mốc','PP'],[1,2**h],1),2**h]
  ]
 },{results:['Xác suất cả chuỗi','Số bit trung bình mỗi từ','Độ bối rối'],
    needs:[658,622],alias:'perplexity language modeling log likelihood cross entropy'})

teach(660,'Trọng số từ khóa TF–IDF',
 'Hai tài liệu nhắc đến “ảnh” nhiều như nhau. Độ phổ biến của từ này trong cả kho ảnh hưởng gì đến trọng số?',
 [number('Số lần trong bài',2,1,5),second('Số bài chứa từ',2,1,5)],
 'Đếm tần số trong tài liệu.|Tính độ hiếm theo số tài liệu chứa từ.|Nhân hai thừa số.',
 'TF = số lần     IDF = 1 + ln((N+1)/(df+1))     w = TF × IDF',
 'Lấy số tài liệu cộng một chia số tài liệu có từ cộng một, tính lôgarit tự nhiên rồi cộng một. Nhân với số lần xuất hiện.',
 'Trong năm tài liệu, df đếm số tài liệu có chứa “ảnh”, mỗi tài liệu góp tối đa một lần. TF ở đây dùng số đếm nguyên. Có nhiều quy ước làm trơn, cần dùng cùng công thức ở truy vấn và tài liệu.|Với công thức này, từ có trong mọi tài liệu mang IDF bằng 1. Bước chuẩn hóa độ dài véc-tơ khi so bằng cosine là bước riêng.',
 ['Một từ lặp 7 lần trong một tài liệu làm df tăng mấy đơn vị cho tài liệu đó?','1|7|0','Tần số tài liệu chỉ kiểm tra từ có mặt hay không.'],
 ['Từ có mặt khắp kho',{x:3,y:5},'Từ xuất hiện 3 lần trong một bài và có ở cả 5 tài liệu. Dùng TF là số lần xuất hiện, IDF = 1 + ln(6/(df+1)). Tích TF × IDF bằng bao nhiêu?','3|0|15'],
 ({x,y})=>{
  const d=idf(5,y)
  return [
   ['TF = C(t, bài)',`“Ảnh” xuất hiện ${x} lần trong bài đang xét, còn số bài có chứa từ là ${y} trong 5 bài.`,bars(['TF','df','N'],[x,y,5],0),x],
   ['IDF = 1 + ln(6 / (df+1))',`Độ hiếm bằng 1 + ln(6/${y+1}) ≈ ${value(d)}. Nếu df tăng, giá trị này giảm.`,bars(range(5).map(i=>'df '+(i+1)),steps(5,i=>idf(5,i+1)),y-1),d],
   ['w = TF × IDF',`Nhân ${x} với IDF chưa làm tròn, trọng số từ “ảnh” trong bài là ${value(x*d)}.`,bars(['TF','IDF','w'],[x,d,x*d],2),x*d]
  ]
 },{results:['Số lần xuất hiện','Trọng số nghịch đảo IDF','Trọng số TF–IDF'],
    needs:[657],alias:'tfidf term frequency inverse document frequency trọng số từ'})


teach(661,'Cosine giữa truy vấn và tài liệu',
 'Với hai tọa độ “ảnh” và “nhạc”, một tài liệu dài có luôn khớp truy vấn “ảnh” tốt hơn không?',
 [number('Trọng số ảnh',3,0,6),second('Trọng số nhạc',4,0,6)],
 'Đặt hai véc-tơ cùng hệ từ vựng.|Tính tích vô hướng và hai độ dài.|Chuẩn hóa nếu cả hai khác không.',
 'cos(q,d) = (q·d) / (‖q‖ ‖d‖)',
 'Chia tổng các tích theo tọa độ cho tích độ dài. Nếu một véc-tơ có độ dài bằng 0, không thể tính góc.',
 'Truy vấn q = (1, 0) chỉ nhắc đến ảnh. Véc-tơ d dùng hai trọng số không âm nên cosine nằm từ 0 đến 1 khi xác định. Nhân cả d với cùng số dương không đổi kết quả.|Tài liệu rỗng hoặc truy vấn chỉ có từ ngoài từ vựng có thể cho véc-tơ 0. Cần báo thiếu dữ liệu để so sánh, tránh tự xếp nó ngang một kết quả có điểm 0.',
 ['Véc-tơ (0, 2) so với (1, 0) cho cosine nào?','0|1|Không xác định','Hai hướng vuông góc, cả hai độ dài đều dương.'],
 ['Tài liệu sau khi lọc từ',{x:0,y:0},'Với q = (1, 0), một tài liệu sau lọc chỉ còn d = (0, 0). Cosine bằng gì?','Không xác định|0|1'],
 ({x,y})=>{
  const n=Math.hypot(x,y),score=cosine(new Map([['ảnh',1]]),new Map([['ảnh',x],['nhạc',y]]))
  const view={kind:'vectors',arrows:[[0,0,1,0,'q'],[0,0,x,y,'d']]}
  return [
   ['q = (1, 0)',`Trục ngang biểu diễn “ảnh”. Đặt d = ${pair(x,y)} cùng gốc với truy vấn q = (1, 0).`,view,pair(x,y)],
   ['q·d = x, ‖q‖ = 1',`Tích vô hướng bằng 1 × ${x} + 0 × ${y} = ${x}. Độ dài d là √${x*x+y*y} ≈ ${value(n)}.`,bars(['Tích','‖q‖','‖d‖'],[x,1,n],2),n],
   ['cos = x / ‖d‖',n?`Chia ${x} cho √${x*x+y*y}, được cosine ${value(score)}. Chỉ hướng của d ảnh hưởng tới điểm.`:'Độ dài d bằng 0, phép chia 0/0 không xác định. Cần thêm từ có trọng số.',view,score??'Không xác định']
  ]
 },{results:['Véc-tơ tài liệu','Độ dài véc-tơ tài liệu','Độ tương đồng cosine'],
    needs:[590,591,660],alias:'cosine similarity information retrieval vector space'})

teach(662,'Cặp từ thường đi cùng nhau',
 'Một cặp từ xuất hiện nhiều có thật sự gắn bó? So tần suất quan sát với tần suất dự kiến khi hai vị trí độc lập.',
 [number('Số cặp A B',4,1,8),second('Số B ở vị trí sau',16,8,32,8)],
 'Đếm A ở trước và B ở sau.|Ước lượng số lần ghép ngẫu nhiên.|Lấy log tỷ lệ quan sát trên kỳ vọng.',
 'PMI(A,B) = log₂ (N C(A,B) / (C(A) C(B)))',
 'Nhân số cửa sổ với số lần A đi trước B, chia cho tích hai số đếm biên, rồi lấy lôgarit cơ số hai.',
 'Thông tin tương hỗ điểm đo mức liên hệ của một cặp cụ thể. Trong 64 cửa sổ hai từ, có 8 lần A ở vị trí đầu. Chỉ xét số đếm dương để phép log có nghĩa.|Một cặp hiếm có thể đạt PMI cao do rất ít quan sát. Khi khai thác cụm từ cần xem cả số lần và ngữ cảnh, hoặc đặt ngưỡng tần suất tối thiểu.',
 ['Nếu số quan sát bằng kỳ vọng độc lập, PMI bằng mấy bit?','0|1|2','Tỷ số bằng 1 và log₂ 1 = 0.'],
 ['Liên hệ giữa hai vị trí trong cặp',{x:8,y:16},'Có 64 cặp, A đứng đầu 8 lần, B đứng sau 16 lần, cùng xuất hiện 8 lần. PMI bằng bao nhiêu bit?','2|4|1'],
 ({x,y})=>{
  const expected=y/8,ratio=x/expected,pmi=Math.log2(ratio)
  return [
   ['N = 64',`Trong 64 cửa sổ, hàng A có 8 lượt. Cột B có ${y} lượt, gồm ${x} lượt ở hàng A.`,table([['','B','Khác'],['A',x,8-x],['Khác',y-x,56-y+x]],1,1),x],
   ['E = 8 × C(B) / 64',`Nếu độc lập, dự kiến 8 × ${y} / 64 = ${expected} lần. Thực tế bằng ${value(ratio)} lần mốc đó.`,bars(['Kỳ vọng','Thực tế'],[expected,x],1),expected],
   ['PMI = log₂(C / E)',`Log₂ của ${value(ratio)} cho ${value(pmi)} bit. Cặp gặp ${x===expected?'đúng bằng':x>expected?'nhiều hơn':'ít hơn'} mức dự kiến khi độc lập.`,bars(['Mốc','PMI'],[0,pmi],1),pmi]
  ]
 },{results:['Số lần cùng xuất hiện','Số lần dự kiến khi độc lập',['Thông tin tương hỗ điểm','bit']],
    needs:[657,624],alias:'PMI collocation pointwise mutual information'})

teach(663,'Gán từ loại theo ngữ cảnh',
 '“Bàn” là danh từ trong “cái bàn” nhưng có thể là động từ trong “đang bàn”. Một bộ gán nhãn kết hợp chứng cứ ra sao?',
 [choose('Tiếng trước','cái','đang'),second('Điểm từ điển cho N',4,1,9)],
 'Tìm các nhãn khả dĩ.|Cộng điểm ngữ cảnh cho từng nhãn.|Chọn nhãn có tổng lớn hơn.',
 's(t) = s từ(t) + s ngữ cảnh(t)',
 'Tính riêng hai tổng cho nhãn danh từ N và động từ V, rồi chọn tổng lớn hơn. Nếu hòa chọn N.',
 'Gán nhãn từ loại xác định vai trò ngữ pháp của từ trong câu. Bảng điểm minh họa cho nhãn động từ 3 điểm từ điển. “Cái” cộng 5 cho N, “đang” cộng 5 cho V.|Điểm không phải xác suất. Mô hình chuỗi như HMM hoặc CRF còn có thể cân nhắc quan hệ giữa hai nhãn kề nhau và tìm cả dãy tốt nhất.',
 ['Nếu hai nhãn cùng nhận thêm 1 điểm thì thứ tự thế nào?','Giữ nguyên|Đảo ngược|Luôn hòa','Hiệu hai tổng không thay đổi.'],
 ['Gán nhãn sau phó từ',{x:1,y:5},'“Bàn” có N = 5, V = 3. Sau “đang”, V được cộng 5. Chọn nhãn có tổng lớn hơn.','V|N|Hòa'],
 ({x,y})=>{
  const w=x?'đang':'cái',a=y+(x?0:5),b=3+(x?5:0),t=a>=b?'N':'V'
  return [
   ['Ứng viên {N, V}',`“Bàn” nhận ${y} điểm danh từ và 3 điểm động từ trước khi xét từ “${w}”.`,bars(['N','V'],[y,3]),pair(y,3)],
   ['Cộng 5 theo từ trước',`Trong “${w} bàn”, cộng 5 vào ${x?'V':'N'}. Tổng mới của N bằng ${a}, của V bằng ${b}.`,bars(['N','V'],[a,b],x),pair(a,b)],
   ['arg max s(t)',`So ${a} với ${b}, ${a===b?'phá hòa ưu tiên N':'nhãn cao hơn là '+t}. Từ “bàn” nhận nhãn ${t} trong ví dụ.`,table([['Từ','Nhãn'],['bàn',t]],1),t]
  ]
 },{results:['Điểm danh từ và động từ','Điểm sau xét ngữ cảnh','Nhãn từ loại'],
    needs:[655,118],alias:'POS tagging noun verb gán nhãn từ loại'})

teach(664,'Cây phụ thuộc và nút gốc',
 'Trong “Lan đọc sách”, mỗi từ trỏ về từ chi phối nó. Nếu hai từ cùng trỏ vào nhau thì còn một cây hợp lệ không?',
 [choose('Cha của “đọc”','Gốc 0','Lan 1','sách 3'),opt('y','Cha của “sách”','đọc 2','Gốc 0')],
 'Gán một chỉ số cha cho mỗi từ.|Đếm số từ trỏ thẳng tới gốc giả.|Lần ngược để phát hiện vòng.',
 'head(i) ∈ {0,…,n}     số i có head(i) = 0 là 1',
 'Có đúng một từ mang cha 0. Từ mỗi nút đi theo liên kết cha phải tới 0 mà không lặp nút.',
 'Trong cây phụ thuộc một gốc, mỗi từ có một cha hoặc là gốc thật trỏ tới 0. Ví dụ giữ cha của Lan là đọc. Bảng đọc theo chiều từ phụ đến từ chi phối.|Kiểm tra hình dạng cây mới là điều kiện cần. Cây hợp lệ về cấu trúc vẫn có thể gán sai quan hệ chủ ngữ, tân ngữ hoặc chọn sai từ trung tâm.',
 ['Mỗi từ đã có một cha. Cần kiểm tra thêm điều gì?','Một gốc và không chu trình|Các từ dài bằng nhau|Mọi cha đứng trước con','Một chu trình vẫn có thể thỏa điều kiện mỗi từ có đúng một cha.'],
 ['Kiểm tra cây phụ thuộc',{x:1,y:1},'Lan → đọc, đọc → Lan, sách → 0. Với một cha cho mỗi từ, trở ngại nào làm cấu trúc này sai?','Có chu trình|Có hai gốc|Thiếu từ sách'],
 ({x,y})=>{
  const head=[0,2,[0,1,3][x],y?0:2],names=['Gốc','Lan','đọc','sách'],roots=head.slice(1).filter(v=>!v).length
  let i=1
  const path=[]
  while(i&&!path.includes(i)){path.push(i);i=head[i]}
  const verdict=i?'Có chu trình':roots!==1?'Sai số gốc':'Hợp lệ'
  const rows=[['Vị trí','Từ','Cha'],...names.slice(1).map((n,j)=>[j+1,n,head[j+1]])]
  return [
   ['head[1] = 2',`Ba từ đánh số 1 đến 3. Dãy chỉ số cha là ${head.slice(1).join(', ')}. Lan luôn trỏ đến từ 2.`,table(rows,1),3],
   ['Đếm head = 0',`Đếm được ${roots} từ trỏ thẳng đến 0. Cần đúng 1 từ như vậy để giữ quy ước một gốc.`,table(rows,head.indexOf(0,1)),roots],
   ['Lần theo chuỗi cha',`Đi từ Lan được ${[...path,i].join(' → ')}. ${i?'Gặp lại từ '+i:'Đã tới gốc giả'}, kết luận cho cả ba từ là “${verdict}”.`,flow([...path,i].map(j=>names[j]),path.length),verdict]
  ]
 },{results:['Số từ trong câu','Số gốc','Cấu trúc phụ thuộc'],
    needs:[655,663],alias:'dependency parsing head root cycle phân tích cú pháp'})


teach(665,'Ghép cụm từ bằng bảng CKY',
 'Từ ba nhãn “Lan đọc sách”, thử dựng một câu theo vài quy tắc nhị phân. Một lỗi từ loại có thể chặn phép ghép nào?',
 [choose('Nhãn “đọc”','V','N'),opt('y','Nhãn “sách”','N','V')],
 'Ghi nhãn từng từ vào đường chéo.|Ghép đoạn hai từ theo luật VP → V N.|Tìm cách chia câu thành N và VP.',
 'T[i,j] chứa A nếu có A → B C với B ∈ T[i,k], C ∈ T[k,j]',
 'Đoạn từ i tới trước j chia tại k. Nếu hai đoạn nhỏ chứa hai nhãn ở vế phải thì thêm nhãn vế trái cho đoạn lớn.',
 'CKY phân tích câu bằng quy hoạch động trên các đoạn liên tiếp. Dùng bộ luật nhỏ chỉ có S → N VP và VP → V N, trong đó S là câu, VP là cụm động từ, N là danh từ và V là động từ.|Với câu dài cần thử mọi điểm chia của mỗi đoạn. Một văn phạm tổng quát có thể cho nhiều cây. Bộ luật minh họa cố ý chỉ chấp nhận một dạng câu.',
 ['Nhãn nào được thêm khi ghép V rồi N?','VP|S|N','Luật VP → V N ghép động từ và danh từ đứng sau.'],
 ['Ghép cụm theo văn phạm',{x:0,y:1},'Các từ có nhãn N, V, V. Chỉ có S → N VP và VP → V N. Có bao nhiêu cách tạo S phủ cả ba từ?','0|1|2'],
 ({x,y})=>{
  const tags=['N',x?'N':'V',y?'V':'N'],ok=+(!x&&!y)
  const rows=[['Đoạn','Nhãn'],['[0,1)','N'],['[1,3)',ok?'VP':'∅'],['[0,3)',ok?'S':'∅']]
  return [
   ['T[i,i+1] ← nhãn',`Bảng có 3 đoạn đơn ứng với dãy ${tags.join(' ')}. “Lan” luôn có nhãn N.`,table([['Lan','đọc','sách'],tags],1),3],
   ['T[1,3] ← VP nếu V N',`Đoạn “đọc sách” có hai nhãn ${tags.slice(1).join(' ')}, nên ${ok?'ghép được':'không ghép được'} VP theo luật đã cho.`,table(rows,2),ok],
   ['T[0,3] ← S nếu N VP',`Chia sau “Lan” cho ${ok} cách tạo S. Chia sau “đọc” không thể cho N ở đoạn đầu dài 2 từ.`,table(rows,3),ok]
  ]
 },{results:['Số đoạn đơn','Số cách ghép cụm động từ','Số cách tạo câu'],
    needs:[663,264],alias:'constituency parsing CKY chart CFG ngữ pháp phi ngữ cảnh'})

teach(666,'Nhận diện thực thể bằng nhãn BIO',
 'Trong câu “An đến Hà Nội”, làm sao giữ trọn tên địa danh và phân biệt nó với tên người?',
 [choose('Nhãn “Nội”','I-LOC','B-LOC','O'),opt('y','Nhãn “An”','B-PER','O')],
 'Đặt nhãn cho từng tiếng giữ nguyên chữ hoa.|Bắt đầu một đoạn tại mỗi nhãn B.|Kéo dài đoạn khi gặp I cùng loại.',
 'B = bắt đầu     I = bên trong     O = ở ngoài',
 'Đọc từ trái sang phải. Nhãn B mở một thực thể mới dù ngay trước nó có một thực thể cùng loại.',
 'NER tìm vị trí và loại của một thực thể trong văn bản. PER chỉ người, LOC chỉ địa điểm. Ở đây gán nhãn theo tiếng, dùng quy ước BIO2.|Để tính khớp chính xác, cùng loại còn phải cùng hai ranh giới. Gán hai nhãn B-LOC liên tiếp sẽ tách một tên địa danh thành hai đoạn riêng.',
 ['Dùng B-LOC rồi I-LOC cho hai tiếng tạo mấy thực thể?','1|2|0','Tiếng thứ hai nối vào địa danh đã mở ở tiếng đầu.'],
 ['Tách thực thể theo nhãn BIO2',1,'Chuỗi B-PER, O, B-LOC, B-LOC mở tổng cộng bao nhiêu thực thể theo BIO2?','3|2|1'],
 ({x,y})=>{
  const words=['An','đến','Hà','Nội'],tags=[y?'O':'B-PER','O','B-LOC',['I-LOC','B-LOC','O'][x]],spans=[]
  tags.forEach((t,i)=>{
   if(t.startsWith('B-'))spans.push([words[i],t.slice(2)])
   if(t.startsWith('I-'))spans.at(-1)[0]+=' '+words[i]
  })
  return [
   ['Gán 4 nhãn BIO',`Trong 4 tiếng, “An” mang nhãn ${tags[0]}, “đến” ở ngoài. “Hà” mở địa danh bằng B-LOC.`,table([['Tiếng','BIO'],...words.map((w,i)=>[w,tags[i]])],3),4],
   ['Tìm vị trí B',`Các vị trí bắt đầu tính từ 1 là ${tags.flatMap((t,i)=>t.startsWith('B')?[i+1]:[]).join(', ')}. Mỗi vị trí tạo đoạn mới.`,flow(tags,3),spans.length],
   ['Nối I cùng loại',`Nhãn cuối ${tags[3]} cho danh sách ${spans.map(a=>a[0]).join(' · ')}. Có tất cả ${spans.length} thực thể.`,table([['Đoạn','Loại'],...spans]),spans.length]
  ]
 },{results:['Số nhãn','Số vị trí bắt đầu','Số thực thể'],
    needs:[655,663],alias:'named entity recognition NER BIO2 span sequence labeling'})
