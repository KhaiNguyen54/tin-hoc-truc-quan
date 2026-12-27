lab(568,'Tensor, nhân ma trận và cộng bias','tensor shape axes matrix multiplication broadcasting linear affine layer batch',
 'Hai mẫu cùng đi qua một lớp tuyến tính. Vì sao chỉ cần hai số bias để cộng vào bốn ô đầu ra?',
 'Xác định trục mẫu và trục đặc trưng.|Nhân một hàng của X với một cột của W.|Cộng cùng vector b vào từng hàng và kiểm tra kích thước.',
 'X có dạng (B,d), W có dạng (d,h)|chọn hàng i và cột j|Pᵢⱼ = Xᵢ₁W₁ⱼ + Xᵢ₂W₂ⱼ|Yᵢⱼ = Pᵢⱼ + bⱼ|tính mọi ô để có Y dạng (B,h)',
 'Y = XW + b,   Yᵢⱼ = Σₖ XᵢₖWₖⱼ + bⱼ\n(B,d) @ (d,h) → (B,h),   b có dạng (h,)',
 'Tensor là mảng nhiều chiều. Một lô B hàng có d đặc trưng mỗi hàng. Theo quy ước ở đây W chứa h cột ứng với h đầu ra, nên hai trục d phải khớp. Có thư viện lưu W theo chiều ngược lại và dùng chuyển vị khi tính.|Broadcasting căn các chiều từ phía cuối. Vector b có h phần tử được dùng chung cho B hàng, không cần học B bản sao. Lớp này có d × h + h tham số, độc lập với số mẫu.',
 'X có hai hàng (1,2), (3,4). W có hai hàng (2,1), (−1,2). Chọn ô hàng 2 cột 2 và bias (1,−1).|Tích hàng cột là 3 × 1 + 4 × 2 = 11. Cộng b₂ = −1 cho Y₂₂ = 10.|XW có hai hàng (0,5), (2,11). Sau cộng b, Y là (1,4), (3,10). Tổng số tham số là 2 × 2 + 2 = 6.',
 quiz('X dạng (8,3), W dạng (3,5), b dài 5. Y có dạng nào?','(8,5)|(3,5)|(8,3)',0,'Hai trục có độ dài 3 bị rút gọn trong tích, còn lại 8 mẫu và 5 đầu ra.'),
 [num('w','Ô W₂₂',2,-2,4),num('cell','Ô Y',4,1,4)],['cell',3,'Giữ hàng 2 nhưng đổi sang cột 1. Bias nào đi vào tổng?'],
 ({w,cell})=>{
  const X=[[1,2],[3,4]],W=[[2,1],[-1,w]],bias=[1,-1],i=Math.floor((cell-1)/2),j=(cell-1)%2
  const product=X.map(row=>range(2).map(c=>row[0]*W[0][c]+row[1]*W[1][c])),Y=product.map(row=>row.map((v,c)=>v+bias[c]))
  return walk({X,W,bias,i,j,product,Y},['X và W cùng có hai hàng, hai cột.','Chọn hàng '+(i+1)+' của X và cột '+(j+1)+' của W.',X[i][0]+' × '+W[0][j]+' + '+X[i][1]+' × '+W[1][j]+' = '+product[i][j]+'.','Cộng bias '+bias[j]+' được '+Y[i][j]+'.','Hai hàng đầu ra ('+Y[0].join(', ')+'), ('+Y[1].join(', ')+').'],k=>['Ô '+(i+1)+','+(j+1),'Tích '+(k<2?'?':product[i][j]),'Y '+(k<3?'?':Y[i][j])])
 },
 (b,p,k,{X,W,bias,i,j,Y})=>{
  b.tip('Chạm ô Y để chọn hàng và cột. Chạm góc phải dưới của W để đổi trọng số.')
  const pick=(u,v)=>stepPick(b,'cell',2*u+v+1,'Tính ô '+(u+1)+','+(v+1))
  for(const [n,m,x] of [['X',X,-3.6],['W',W,-.74],['Y',Y,3.68]]){
   b.label(x,.7,-2.6,n,.47,ink)
   matrix(b,x,-.68,2,2,1.18,(u,v)=>{
    const target=n==='X'?u===i:n==='W'?v===j:u===i&&v===j
    return [n==='Y'&&k<4&&(!target||k<3)?'?':m[u][v],target&&k?gold:n==='Y'?mint:blue,n==='X'?pick(u,j):n==='W'?u*v?b.flip('w'):pick(i,v):pick(u,v),target?.48:.3]
   })
  }
  b.label(1.32,.7,-2.6,'b',.47,ink)
  bias.forEach((v,c)=>b.tile(1.32,-1.27+1.18*c,.99,v,c===j&&k>=3?gold:purple,pick(i,c),.38))
  b.label(-.47,.42,1.1,k<2?'X W + b = Y':X[i][0]+'×'+W[0][j]+' + '+X[i][1]+'×'+W[1][j]+(k>=3?' + ('+bias[j]+') = '+Y[i][j]:''),.51,ink)
 })

lab(569,'Kiểm tra gradient bằng sai phân','gradient checking centered finite differences numerics backpropagation đạo hàm sai phân trung tâm',
 'Đạo hàm tính bằng tay có khớp mạng đang chạy? Thử dịch một trọng số sang hai phía rồi đo độ dốc.',
 'Tính gradient giải tích bằng quy tắc dây chuyền.|Đánh giá hàm mất mát tại hai đầu một đoạn ngắn.|So độ dốc dây cung với gradient và thử thu nhỏ bước.',
 'L(u) = (u² − 1)²|g = 4w(w² − 1)|a = L(w − ε), b = L(w + ε)|ĝ = (b − a)/(2ε)|sai lệch = abs(ĝ − g)',
 'L′(w) = 4w(w²−1)\nĝ = [L(w+ε)−L(w−ε)]/(2ε)\nĝ − L′(w) = 4wε² trong số học chính xác',
 'Tắt dropout, giữ nguyên lô và cố định mọi trọng số khác. Dùng hai lần tính xuôi để kiểm tra độc lập từng tọa độ của gradient. Sai phân trung tâm có sai số bậc hai theo ε ở vùng trơn.|Giảm ε quá mức khiến hai giá trị gần nhau bị làm tròn giống nhau. Mô phỏng dùng số thực dấu phẩy động JavaScript và hiển thị giá trị đã làm tròn. Tránh kiểm tra ngay tại điểm gãy như ReLU ở 0.',
 'Với w = 2, L = 9. Quy tắc dây chuyền cho 4 × 2 × (4−1) = 24.|Lấy ε = 0,1. L(1,9) = 6,8121 và L(2,1) = 11,6281.|Độ dốc = (11,6281−6,8121)/0,2 = 24,08. Chênh 0,08. Giảm ε xuống 0,01 thì chênh lý thuyết chỉ còn 0,0008.',
 quiz('Muốn xấp xỉ đạo hàm bằng hai giá trị tại w±ε thì chia hiệu cho số nào?','ε|2ε|ε²',1,'Khoảng cách giữa hai đầu là (w+ε)−(w−ε) = 2ε.'),
 [opt('step','Bước ε','0,1','0,01','10⁻⁶','10⁻¹⁶'),num('w','Trọng số',2,1,4)],['step',3,'Dùng ε = 10⁻¹⁶ tại w = 2. Hai số sau khi cộng trừ còn phân biệt được không?'],
 ({step,w})=>{
  const eps=[.1,.01,1e-6,1e-16][step],L=u=>(u*u-1)**2,g=4*w*(w*w-1),a=L(w-eps),b=L(w+eps),est=(b-a)/(2*eps),err=Math.abs(est-g)
  return walk({eps,g,a,b,est,err},['Tại w = '+w+', L = '+L(w)+'.','Đạo hàm giải tích g = '+g+'.','Hai giá trị L xấp xỉ '+fmt(a,7)+' và '+fmt(b,7)+'.',a===b?'Hai giá trị trùng nhau trong máy, độ dốc tính được bằng 0.':'Chia hiệu cho 2ε, độ dốc ≈ '+fmt(est,7)+'.','Sai lệch tuyệt đối ≈ '+fmt(err,9)+'.'],k=>['g '+(k?g:'?'),'ĝ '+(k<3?'?':fmt(est,5)),'Lệch '+(k<4?'?':fmt(err,6))])
 },
 (b,{w},k,{g,a,b:plus,est,err})=>{
  b.tip('Chạm cột giữa để đổi trọng số. Xem hai mức mất mát tiến sát nhau khi giảm bước.')
  const vals=[a,(w*w-1)**2,plus]
  posts(b,vals.map((v,i)=>['L(' + ['w−ε','w','w+ε'][i]+')',k>=2||i===1?v:0,colors[i],i===1?b.flip('w'):b.go(2),k>=2||i===1?fmt(v,5):'?']),Math.max(...vals))
  meters(b,[['Giải tích',k?g:'?',mint,b.go(1)],['Sai phân',k<3?'?':fmt(est,5),blue,b.go(3)],['Sai lệch',k<4?'?':fmt(err,7),gold,b.go(4)]])
 })

lab(570,'Học từ vựng con bằng BPE','byte pair encoding tokenizer subword tokenization NLP từ con tách token',
 'Tách một từ thành từng ký tự làm chuỗi dài. Nếu chỉ được thêm một ký hiệu mới, cặp nào tiết kiệm nhiều vị trí nhất trong ví dụ?',
 'Bắt đầu bằng các ký tự riêng.|Đếm cặp kề nhau trong từng từ, nhân với số lần xuất hiện.|Gộp cặp phổ biến nhất từ trái qua phải rồi đếm lại.',
 'tách từ thành ký hiệu|đếm cặp có trọng số|chọn cặp nhiều nhất|gộp các lần không chồng lấn|đếm lại số token',
 'C(a,b) = Σ_t tần_suất(t) × số_cặp_t(a,b)\nSố token sau gộp = số cũ − số lần gộp không chồng lấn',
 'BPE học một danh sách phép gộp có thứ tự. Khi mã hóa dữ liệu mới, áp các quy tắc đã học theo ưu tiên của chúng. Mô hình ở đây khởi đầu từ ký tự, không có ký hiệu kết thúc từ và không gộp qua khoảng trắng. Các hệ thực tế có thể khởi đầu từ byte.|Nếu hai cặp có cùng tần suất, dùng cặp gặp trước khi duyệt kho. Phải đếm lại sau mỗi lượt vì hàng xóm của token mới đã thay đổi. Quy tắc tham lam này không bảo đảm từ vựng tối ưu toàn cục.',
 'Kho có 2 lần “ban” và 1 lần “ba”. Ban đầu cần 2 × 3 + 2 = 8 token. Cặp b,a xuất hiện 3 lần, a,n xuất hiện 2.|Gộp b,a thành ba. Hai từ ban còn [ba,n], từ ba còn [ba]. Tổng còn 2 × 2 + 1 = 5 token.|Lượt hai, ba,n có tần suất 2. Gộp thành ban, còn 3 token trong cả kho. Từ vựng tăng từ 3 lên 5 ký hiệu.',
 quiz('Trong chuỗi a a a, cặp a,a xuất hiện hai lần chồng nhau. Một lượt gộp từ trái sang phải tạo được bao nhiêu token aa?','1|2|3',0,'Lần đầu đã dùng hai ký hiệu đầu, chỉ còn một a.'),
 [num('freq','Số từ ban',2,1,5),num('rounds','Lượt gộp',2,1,2)],['rounds',1,'Dừng sau quy tắc đầu. Xem “ban” còn mấy token trước lần đếm tiếp.'],
 ({freq,rounds})=>{
  let words=[['b','a','n'],['b','a']],pair=[],count=0,vocab=3,round=0
  const out=[],size=()=>freq*words[0].length+words[1].length
  const add=(line,msg)=>out.push(frame(line,msg,{words,pair,count,vocab,round,size:size()},'Token '+size(),'Từ vựng '+vocab,'Lượt '+round))
  add(0,'Tách b, a, n. Tổng '+size()+' token.')
  while(round<rounds){
   round++
   const pairs=new Map()
   words.forEach((w,j)=>w.slice(1).forEach((x,i)=>{
    const key=w[i]+' '+x
    pairs.set(key,(pairs.get(key)??0)+(j===0?freq:1))
   }))
   const best=Array.from(pairs).sort((a,b)=>b[1]-a[1])[0]
   pair=best[0].split(' ');count=best[1]
   add(1,Array.from(pairs).map(([s,n])=>s+' có '+n+' lần').join(', ')+'.')
   add(2,'Chọn '+pair.join(' + ')+', tần suất '+count+'.')
   words=words.map(w=>{
    const row=[]
    for(let i=0;i<w.length;i++){
     if(w[i]===pair[0]&&w[i+1]===pair[1]){row.push(pair.join(''));i++}else row.push(w[i])
    }
    return row
   })
   vocab++
   add(3,'Thêm '+pair.join('')+' vào từ vựng và gộp theo thứ tự.')
   add(4,'Kho còn '+size()+' token.')
  }
  return out
 },
 (b,p,k,{words,pair,count,size},f)=>{
  b.tip('Chạm số bản để thêm từ “ban”. Chạm ký hiệu để chuyển bước, chạm cặp để đổi số lượt.')
  words.forEach((row,i)=>{
   const z=-1.92+i*1.43
   b.tile(-4.18,z,2,'× '+(i?1:p.freq),i?steel:blue,i?b.go(0):b.flip('freq'))
   row.forEach((v,j)=>b.tile(-1.66+j*2.56,z,2.36,v,f.line===2&&pair.includes(v)?gold:v.length>1?mint:cream,b.go(k+1)))
  })
  meters(b,[['Cặp',k?pair.join(' + '):'?',gold,b.flip('rounds')],['Số lần',k?count:'?',purple,b.go(1)],['Token',size,mint,b.go(99)]],1.03)
 })

lab(571,'Bộ nhớ KV khi sinh token','Transformer causal decoding KV cache key value GQA grouped query attention MQA inference memory',
 'Mỗi token sinh thêm cần giữ lại bao nhiêu byte? Thử giảm số đầu lưu khóa và giá trị mà vẫn giữ bốn đầu truy vấn.',
 'Đếm số đầu KV phân biệt trong mỗi lớp.|Nhân hai tensor K và V với số chiều, số lớp và số byte mỗi số.|Nối thêm một vị trí rồi so MHA, GQA và MQA.',
 'Hkv = số nhóm đầu truy vấn|một lớp = 2 × Hkv × d × s|mỗi token = L × một lớp|đã lưu = T × mỗi token|sau nối = (T + 1) × mỗi token',
 'KV bytes = 2 × B × L × T × Hkv × d × s\nSố đầu Q dùng chung mỗi cặp K,V = Hq / Hkv',
 'Khi giải mã tự hồi quy với mô hình cố định, các khóa K và giá trị V của phần trước không đổi dưới mặt nạ nhân quả. Lưu chúng để khỏi tính lại ở bước mới. Truy vấn mới vẫn phải đọc các vị trí quá khứ trong attention đầy đủ.|Ví dụ B = 1 chuỗi, L = 4 lớp, Hq = 4 đầu truy vấn, d = 8 chiều mỗi đầu, s = 2 byte. MHA dùng 4 đầu KV, GQA dùng 2, MQA dùng 1. Đây là ba cấu hình mô hình, không tự ý xóa đầu ở mô hình đã học. Chỉ đếm bộ nhớ KV hữu ích, chưa tính trọng số hoặc khối cấp phát thừa.',
 'Giả sử GQA với hai đầu KV. Mỗi lớp giữ 2 × 2 × 8 × 2 = 64 byte cho một vị trí.|Bốn lớp cần 4 × 64 = 256 byte mỗi token. Với 5 token đã có, cache dùng 1.280 byte.|Nối thêm một token thành 1.536 byte. MHA với 4 đầu KV sẽ cần 3.072 byte tại cùng độ dài.',
 quiz('Giữ B, L, T, d, s cố định. Từ 4 đầu KV xuống 1 đầu KV, bộ nhớ KV còn bao nhiêu?','Một nửa|Một phần tư|Không đổi',1,'Bộ nhớ tỉ lệ thuận với số đầu KV phân biệt.'),
 [num('tokens','Đã lưu',5,1,8),opt('mode','Kiểu đầu','GQA','MHA','MQA')],['mode',1,'Đổi sang MHA, giữ nguyên độ dài. So số byte mỗi token và đường nối giữa các đầu.'],
 ({tokens,mode})=>{
  const heads=[2,4,1][mode],layer=2*heads*8*2,per=layer*4,cache=tokens*per,after=cache+per
  return walk({heads,layer,per,cache,after},['Mỗi cặp K,V phục vụ '+(4/heads)+' đầu Q.','Một lớp thêm '+layer+' byte mỗi vị trí.','Bốn lớp thêm '+per+' byte mỗi token.',tokens+' vị trí đã dùng '+cache+' byte.','Thêm vị trí mới, tổng '+after+' byte.'],k=>['Đầu KV '+heads,'B/token '+(k<2?'?':per),'Byte '+(k<3?'?':k===3?cache:after)])
 },
 (b,p,k,{heads,per,cache,after})=>{
  b.tip('Chạm đầu KV để đổi kiểu chia sẻ. Các dây nối cho biết đầu Q nào đọc cùng cặp K,V.')
  range(4).forEach(i=>{
   const x=xx(i,4),j=Math.floor(i*heads/4)
   b.tile(x,-2.22,1.66,'Q'+(i+1),colors[j],b.go(0),.32,.8)
   b.wire([[x,-2.22],[xx(j,heads),-.54]],true,colors[j],.18)
  })
  range(heads).forEach(j=>b.tile(xx(j,heads),-.54,2.08,'KV'+(j+1),colors[j],b.flip('mode'),.39,.82))
  meters(b,[['B/token',k<2?'?':per,cream,b.go(2)],['Đã có',k<3?'?':cache+' B',blue,b.go(3)],['Thêm 1',k<4?'?':after+' B',gold,b.go(4)]],1.06)
 })

lab(572,'Softmax theo khối trong FlashAttention','online softmax flash attention tiled memory efficient exact attention max rescaling',
 'Khi khối sau có điểm lớn hơn khối trước, làm sao ghép hai tổng mà vẫn ra đúng kết quả attention?',
 'Giữ giá trị lớn nhất m, mẫu số l và tử số u.|Mỗi khi m tăng, đổi thang cả l và u cũ.|Cộng đóng góp khối mới, chỉ chia một lần ở cuối.',
 'khối 1: m = 0, l = 2, u = 1 + 3|m_mới = max(m, max(khối 2))|ρ = exp(m − m_mới)|l = ρl + tổng trọng số mới|u = ρu + tổng trọng số × v mới|trả u/l',
 'm′ = max(m,max sᵢ),   ρ = exp(m−m′)\nl′ = ρl + Σ exp(sᵢ−m′)\nu′ = ρu + Σ exp(sᵢ−m′)vᵢ,   o = u′/l′',
 'Một hàng attention là trung bình có trọng số softmax của các vector V. Trừ cùng hằng số khỏi mọi điểm không đổi kết quả. Khi gặp cực đại mới, những số mũ cũ phải nhân exp(m−m′) để cùng thang với khối sắp cộng.|FlashAttention kết hợp phép cập nhật này với chia khối để giảm đọc ghi bộ nhớ, tránh lưu cả ma trận điểm. Mô hình chỉ mô tả phép toán một hàng với V vô hướng. Tính toán tương đương attention đầy đủ trong số học chính xác, không phải phép đo tốc độ GPU.',
 'Điểm hai khối là (0,0) và (ln 2, ln 2), giá trị là (1,3) và (4,6). Khối đầu cho m = 0, l = 2, u = 4.|Cực đại mới ln 2 làm ρ = 1/2. Phần cũ còn l = 1, u = 2. Khối mới có hai trọng số 1 nên l = 3, u = 2+4+6 = 12.|Đầu ra 12/3 = 4. Đối chiếu cách tính trực tiếp (1+3+2×4+2×6)/(1+1+2+2) = 4.',
 quiz('Khi m tăng thêm ln 4, tử và mẫu cũ cùng nhân hệ số nào?','4|1/2|1/4',2,'ρ = exp(−ln 4) = 1/4.'),
 [num('factor','exp(điểm 2)',2,1,6),opt('mask','Vị trí 4','Giữ','Che')],['mask',1,'Che token cuối và so kết quả với công thức trực tiếp trên ba token đầu.'],
 ({factor,mask})=>{
  const m=Math.log(factor),rho=Math.exp(-m),count=mask?1:2,l=2*rho+count,u=4*rho+4+(mask?0:6),out=u/l
  return walk({m,rho,l,u,out},['Khối 1. m = 0, l = 2, u = 4.','Cực đại mới ln '+factor+' ≈ '+fmt(m)+'.','Đổi thang bằng '+fmt(rho)+'. Phần cũ còn l = '+fmt(2*rho)+', u = '+fmt(4*rho)+'.','Mẫu mới l = '+fmt(2*rho)+' + '+count+' ≈ '+fmt(l)+'.','Tử mới u = '+fmt(4*rho)+' + '+(mask?4:10)+' ≈ '+fmt(u)+'.','Đầu ra u/l ≈ '+fmt(out,5)+'.'],k=>['ρ '+(k<2?'?':fmt(rho)),'l '+fmt(k<2?2:k<3?2*rho:l),'u '+fmt(k<2?4:k<4?4*rho:u)])
 },
 (b,p,k,{rho,l,u,out})=>{
  b.tip('Chạm cột cuối để che token. Cột là trọng số chưa chia, hai cột đầu được đổi thang cùng nhau.')
  posts(b,[1,3,4,6].map((v,i)=>{
   const val=i<2?k>=2?rho:1:k<3||p.mask&&i===3?0:1
   return ['v = '+v,val,i<2?blue:p.mask&&i===3?steel:mint,i===3?b.flip('mask'):b.go(i===2?3:2),i===3&&p.mask?'Che':fmt(val)]
  }),1)
  meters(b,[['Mẫu l',fmt(k<2?2:k<3?2*rho:l),blue,b.go(3)],['Tử u',fmt(k<2?4:k<4?4*rho:u),mint,b.go(4)],['u/l',k<5?'?':fmt(out),gold,b.go(5)]])
 })

lab(573,'Lượng tử hóa trọng số INT8','symmetric quantization scale clipping saturation dequantization INT8 inference precision',
 'Lưu mỗi trọng số bằng một byte tiết kiệm bộ nhớ, nhưng thang đo nào giữ được cả giá trị nhỏ lẫn điểm ngoại lệ?',
 'Chọn biên đối xứng và suy ra bước lượng tử.|Làm tròn rồi chặn mã trong khoảng cho phép.|Khôi phục giá trị gần đúng và đo sai số từng tọa độ.',
 's = biên / 127|mã thô = round(w / s)|q = chặn mã vào [−127,127]|w_mới = s × q|MAE = trung bình độ lệch tuyệt đối',
 'q = clip(round(w/s),−127,127),   ŵ = s × q\nNếu không bão hòa thì |ŵ−w| ≤ s/2',
 'Thang đối xứng có điểm 0 biểu diễn chính xác và dùng 255 mã từ −127 đến 127, bỏ mã −128. Mô phỏng dùng chung một hệ số s dương cho bốn trọng số, làm tròn nửa đơn vị ra xa 0.|Biên quá hẹp gây cắt giá trị lớn. Biên quá rộng làm bước s thô. Bốn trọng số FP32 tốn 16 byte. Nếu dùng bốn mã INT8 và một hệ số FP32 chung thì cần 8 byte trước căn chỉnh. Tốc độ còn tùy phần cứng và các phép đổi kiểu.',
 'Với biên 12,7, s = 12,7/127 = 0,1. Dãy gốc −0,26, 0,04, 0,53, 14 cho mã thô −3, 0, 5, 140.|Chặn 140 ở 127. Khôi phục được −0,3, 0, 0,5, 12,7.|Các lỗi tuyệt đối 0,04, 0,04, 0,03, 1,3 cho MAE = 1,41/4 = 0,3525. Lỗi cuối vượt s/2 vì bị cắt.',
 quiz('Biên bằng 6,35 cho bước 0,05. Trọng số 10 được khôi phục gần nhất ở đâu?','6,35|10|0,05',0,'Giá trị 10 vượt biên. Mã bão hòa 127 cho 127 × 0,05 = 6,35.'),
 [num('bound','Biên',12.7,6.35,25.4,6.35),num('tail','Trọng số 4',14,4,20)],['bound',19.05,'Mở rộng biên đến 19,05. So lỗi ở ba số nhỏ và số lớn.'],
 ({bound,tail})=>{
  const w=[-.26,.04,.53,tail],s=bound/127,raw=w.map(v=>Math.sign(v)*Math.floor(Math.abs(v)/s+.5+1e-10)),q=raw.map(n=>between(n,-127,127))
  const restored=q.map(n=>n*s),errors=w.map((v,i)=>Math.abs(v-restored[i])),mae=meanOf(errors)
  return walk({w,s,raw,q,restored,errors,mae},['Bước s = '+fmt(bound)+'/127 = '+fmt(s)+'.','Mã thô '+raw.join(', ')+'.',raw[3]>127?'Mã cuối bị chặn tại 127.':'Mọi mã đều vừa miền INT8 đã chọn.','Khôi phục '+restored.map(v=>fmt(v)).join(' · ')+'.','MAE ≈ '+fmt(mae,5)+'.'],k=>['s '+fmt(s),'Cắt '+(k<2?'?':raw[3]>127?1:0),'MAE '+(k===4?fmt(mae,5):'?')])
 },
 (b,p,k,{w,raw,q,restored,errors,mae,s})=>{
  b.tip('Chạm cột cuối để tăng ngoại lệ. Cột cao theo độ lớn, nhãn giữ dấu. Màu cam báo bão hòa.')
  const values=[w,raw,q,restored,errors][k]
  posts(b,values.map((v,i)=>['w'+(i+1),Math.abs(v),k>=2&&q[i]!==raw[i]?orange:blue,i===3?b.flip('tail'):b.go(i+1),fmt(v)]),Math.max(...values.map(Math.abs)))
  meters(b,[['Bước',fmt(s),blue,b.go(0)],['Đang xem',['Gốc','Mã thô','INT8','Khôi phục','Sai số'][k],cream,b.go(k+1)],['MAE',k<4?'?':fmt(mae,4),gold,b.go(4)]])
 })

lab(574,'Tối ưu theo cặp ưu tiên với DPO','direct preference optimization alignment RLHF pairwise preference reference policy log odds',
 'Với cùng câu hỏi, người chấm thích đáp án A hơn B. DPO đo xem mô hình đã ưu tiên A hơn mô hình tham chiếu bao nhiêu.',
 'Lấy log tỉ số xác suất hai đáp án dưới mô hình đang học.|Trừ cùng đại lượng ở mô hình tham chiếu cố định.|Nhân với β rồi tính mất mát logistic.',
 'r = ln π(A) − ln π(B)|r₀ = ln π_ref(A) − ln π_ref(B)|z = β × (r − r₀)|p = 1/(1 + exp(−z))|L = −ln p',
 'z = β [ln(πθ(A)/πθ(B)) − ln(πref(A)/πref(B))]\nL_DPO = −ln σ(z) = ln(1+exp(−z))',
 'Dữ liệu chứa đề bài, đáp án được chọn và đáp án bị loại. Với chuỗi, log xác suất một đáp án là tổng log xác suất các token phản hồi có điều kiện trên đề và phần trước. Mô hình tham chiếu giữ nguyên trong khi cập nhật mô hình học.|Ví dụ thu nhỏ chỉ có hai đáp án nên π(B) = 1−π(A). Tham chiếu chọn mỗi đáp án với xác suất 0,5. σ(z) là xác suất ưu tiên theo mô hình so sánh. Nó khác xác suất sinh A nói chung. Hàm mục tiêu dùng nhãn ưu tiên, không xác nhận đáp án đúng về sự kiện.',
 'Với π(A) = 0,6, π(B) = 0,4, log tỉ số bằng ln 1,5 ≈ 0,4055.|Tham chiếu cho ln(0,5/0,5) = 0. Chọn β = 1 nên z ≈ 0,4055.|σ(z) = 0,6 và L = −ln 0,6 ≈ 0,5108. Nếu mô hình giống tham chiếu thì L = ln 2 ≈ 0,6931.',
 quiz('Khi hai mô hình có cùng tỉ số A/B, xác suất ưu tiên σ(z) là bao nhiêu?','0|0,5|1',1,'Hiệu hai log tỉ số bằng 0 nên σ(0) = 1/2.'),
 [num('prob','π(A)',.6,.1,.9,.1),num('beta','Hệ số β',1,.25,2,.25)],['beta',2,'Giữ nguyên xác suất sinh A, tăng β. Xác suất ưu tiên và mất mát thay đổi ra sao?'],
 ({prob,beta})=>{
  const r=Math.log(prob)-Math.log(1-prob),z=beta*r,pref=1/(1+Math.exp(-z)),loss=Math.log1p(Math.exp(-z))
  return walk({r,z,pref,loss},['Log tỉ số đang học ≈ '+fmt(r,4)+'.','Tham chiếu cân bằng nên log tỉ số bằng 0.','Nhân hiệu với '+fmt(beta)+', z ≈ '+fmt(z,4)+'.','Xác suất ưu tiên là '+labelPct(pref)+'.','Mất mát DPO ≈ '+fmt(loss,5)+'.'],k=>['z '+(k<2?'?':fmt(z)),'Ưu tiên '+(k<3?'?':labelPct(pref)),'L '+(k<4?'?':fmt(loss,4))])
 },
 (b,{prob},k,{z,pref,loss})=>{
  b.tip('Chạm cột đang học để đổi phân phối. Chạm z để đổi β rồi so xác suất ưu tiên với xác suất sinh.')
  posts(b,[['Học A',prob],['Học B',1-prob],['Gốc A',.5],['Gốc B',.5]].map(([n,v],i)=>[n,v,i<2?mint:steel,i<2?b.flip('prob'):b.go(1),labelPct(v)]),1)
  meters(b,[['z',k<2?'?':fmt(z),blue,b.flip('beta')],['Ưu tiên',k<3?'?':labelPct(pref),gold,b.go(3)],['Mất mát',k<4?'?':fmt(loss,4),purple,b.go(4)]])
 })

lab(575,'Trí nhớ của mô hình không gian trạng thái','linear state space model SSM recurrent convolution impulse response hidden state chuỗi',
 'Một xung gửi từ bốn nhịp trước còn ảnh hưởng bao nhiêu đến đầu ra hiện tại? Kiểm tra bằng cả truy hồi và tích chập.',
 'Giữ trạng thái h ban đầu bằng 0.|Ở mỗi nhịp, giữ lại a lần trạng thái cũ rồi cộng đầu vào mới.|Khai triển thành tổng các đầu vào quá khứ có trọng số.',
 'h₀ = 0|ở nhịp t: giữ = a × h trước|hₜ = giữ + xₜ|yₜ = hₜ|so với tổng a^(T−j) × xⱼ',
 'hₜ = A hₜ₋₁ + B xₜ,   yₜ = C hₜ\nVới A=a, B=C=1 và h₀=0, yₜ = Σⱼ₌₁ᵗ a^(t−j) xⱼ',
 'Một mô hình không gian trạng thái tuyến tính rời rạc truyền thông tin qua vector trạng thái. Với tham số cố định và trạng thái đầu bằng 0, có thể khai triển thành tích chập nhân quả. Ở đây thu về một chiều để nhìn rõ từng đóng góp.|Nếu 0 ≤ a < 1, tác động của một xung đơn giảm theo cấp số nhân. a = 1 cho bộ cộng dồn. Khi các hệ số thay đổi theo đầu vào như ở mô hình chọn lọc, một nhân tích chập cố định thường không còn biểu diễn đủ phép cập nhật.',
 'Gửi x = (4, 0, 2, 0, 0), a = 0,5. Nhịp đầu h₁ = 4, nhịp hai h₂ = 2.|Nhịp ba h₃ = 0,5 × 2 + 2 = 3. Tiếp theo h₄ = 1,5 và h₅ = 0,75.|Tính trực tiếp ở nhịp 5 được 4 × 0,5⁴ + 2 × 0,5² = 0,25 + 0,5 = 0,75. Hai cách khớp.',
 quiz('Với a = 0,5, một xung 8 không có đầu vào khác còn lại bao nhiêu sau hai lần nhân a?','4|2|0',1,'8 × 0,5² = 2.'),
 [num('a','Hệ số a',.5,0,1,.1),num('pulse','Xung 3',2,0,4)],['a',1,'Đặt a = 1 để xem cả hai xung tồn tại tới cuối chuỗi.'],
 ({a,pulse})=>{
  const x=[4,0,pulse,0,0],out=[],history=[]
  let h=0,carry=0,t=-1
  const direct=totalOfValues(x.map((v,i)=>v*a**(4-i)))
  const add=(line,msg)=>out.push(frame(line,msg,{t,h,carry,x,history:history.slice(),direct},'Nhịp '+(t+1),'Giữ '+fmt(carry,4),'h '+fmt(h,4)))
  add(0,'Bắt đầu với h = 0.')
  x.forEach((v,i)=>{
   t=i;carry=a*h
   add(1,'Nhịp '+(i+1)+'. Giữ '+fmt(a)+' × '+fmt(h,4)+' = '+fmt(carry,4)+'.')
   h=carry+v
   add(2,'Cộng x = '+v+' được h = '+fmt(h,4)+'.')
   history.push(h);add(3,'Đọc đầu ra y = '+fmt(h,4)+'.')
  })
  add(4,'Tổng theo nhân tích chập là '+fmt(direct,4)+', khớp truy hồi.')
  return out
 },
 (b,p,k,{x,t,h,carry,history},f)=>{
  b.tip('Chạm xung thứ ba để đổi đầu vào. Chạm một cột khác để xem trạng thái ở nhịp đó.')
  posts(b,x.map((v,i)=>['x = '+v,history[i]??(t===i&&f.line===2?h:0),t===i?gold:i<t?mint:steel,i===2?b.flip('pulse'):b.go(3*i+3),i<history.length?fmt(history[i],4):'?']),8)
  meters(b,[['Giữ lại',fmt(carry,4),blue,b.flip('a')],['Đầu vào',t<0?'—':x[t],mint,b.go(k+1)],['Trạng thái',fmt(h,4),gold,b.go(99)]])
 })

lab(576,'Học chuyển giao và đóng băng lớp','transfer learning fine tuning freeze backbone feature extractor linear probing head',
 'Khi chỉ có ít dữ liệu mới, ta có thể học riêng đầu ra hay cần cập nhật cả bộ trích đặc trưng?',
 'Chạy xuôi qua bộ trích đặc trưng và đầu dự đoán.|Tính gradient của cả hai tại cùng bộ trọng số cũ.|Đóng băng hoặc mở bộ trích rồi so dự đoán sau một bước.',
 'h = u × x, dự đoán = v × h|e = dự đoán − y|g_v = e × h, g_u = e × v × x|v_mới = v − ηg_v|u_mới = u nếu đóng, nếu mở thì u − ηg_u|tính lại dự đoán và mất mát',
 'L = (vux − y)²/2\n∂L/∂v = (vux−y)ux,   ∂L/∂u = (vux−y)vx',
 'Học chuyển giao dùng lại trọng số từ tác vụ nguồn. Đóng băng bộ trích giữ nguyên biểu diễn để huấn luyện một đầu mới. Tinh chỉnh cho phép thay đổi một phần hoặc toàn bộ biểu diễn. Mạng tối giản có bộ trích u và đầu v, mỗi phần chỉ một trọng số.|Khi đóng băng, ta vẫn minh họa gradient tiềm năng của u nhưng không áp dụng nó. Khi mở, cả hai gradient đều tính trước khi sửa trọng số. Cần theo dõi dữ liệu xác thực để chọn mức mở và tốc độ học, vì giảm lỗi trên một mẫu chưa bảo đảm tổng quát hóa.',
 'x = 2, y = 3, u = 2, v = 1. Đặc trưng h = 4, dự đoán 4, e = 1, L = 0,5.|g_v = 4 và g_u = 2. Với η = 0,05, v mới bằng 0,8. Nếu giữ u = 2, dự đoán mới 3,2 và L = 0,02.|Mở u cho u mới = 1,9. Dự đoán mới 0,8 × 1,9 × 2 = 3,04 nên L = 0,0008.',
 quiz('Khi đóng băng u, gradient cho v có còn phụ thuộc đặc trưng do u tạo ra không?','Có, vì g_v = e × h|Không, h bị đặt về 0|Không còn cập nhật nào',0,'Đóng băng chỉ ngăn cập nhật u. Đầu v vẫn học trên đặc trưng h.'),
 [num('eta','Tốc độ η',.05,.01,.15,.01),opt('unfreeze','Bộ trích','Đóng','Mở')],['unfreeze',1,'Mở bộ trích. So dự đoán sau một bước với khi chỉ học đầu ra.'],
 ({eta,unfreeze})=>{
  const v=1-eta*4,u=unfreeze?2-eta*2:2,pred=2*u*v,loss=(pred-3)**2/2
  return walk({u,v,pred,loss},['Đặc trưng 2 × 2 = 4, dự đoán 4.','Sai số 4 − 3 = 1 nên L = 0,5.','Cùng trọng số cũ cho g_v = 4, g_u = 2.','Đầu ra cập nhật v = '+fmt(v)+'.',unfreeze?'Mở bộ trích. u = '+fmt(u)+'.':'Giữ nguyên u = 2 dù g_u khác 0.','Dự đoán mới '+fmt(pred,4)+', mất mát ≈ '+fmt(loss,7)+'.'],k=>['u '+(k<4?2:fmt(u)),'v '+(k<3?1:fmt(v)),'L '+(k<5?'0,5':fmt(loss,6))])
 },
 (b,p,k,{u,v,pred,loss})=>{
  b.tip('Chạm bộ trích để đóng hoặc mở. Hai gradient luôn lấy từ cùng một lần chạy xuôi.')
  rack(b,[['Đầu vào','x = 2'],[p.unfreeze?'Trích · mở':'Trích · giữ','u = '+(k<4?2:fmt(u))],['Đầu ra','v = '+(k<3?1:fmt(v))],['Dự đoán',k<5?4:fmt(pred,4)]],[0,3,2,2,1,3][k],[b.go(0),b.flip('unfreeze'),b.go(3),b.go(5)])
  meters(b,[['g_u',k<2?'?':2,p.unfreeze?mint:steel,b.flip('unfreeze')],['g_v',k<2?'?':4,blue,b.go(2)],['Mất mát',k<5?'0,5':fmt(loss,7),gold,b.go(5)]])
 })

lessons[572].scope={
 assume:'Chỉ tính cực đại và tổng trên các vị trí được phép chú ý. Mỗi hàng cần ít nhất một điểm hữu hạn hợp lệ. Giữ cùng cực đại cho tử và mẫu, nhân cả hai với cùng hệ số khi đổi thang. Với V nhiều chiều, thực hiện phép cộng cho từng thành phần.',
 caution:'Bỏ qua khối bị che hoàn toàn. Nếu mọi vị trí trong cả hàng đều bị che thì tổng trọng số bằng 0, phép chia không xác định. Cần quy ước riêng trong triển khai. Chia khối giúp giảm truy cập bộ nhớ, còn số cặp truy vấn và khóa trong attention dày đặc vẫn tăng theo bình phương độ dài.',
 compare:({factor,mask},{l,u,out})=>{
  const den=2+factor*(mask?1:2),num=4+factor*(mask?4:10)
  return (mask?'Vị trí 4 bị che nên bỏ cả trọng số và giá trị tương ứng. ':'Giữ cả bốn vị trí. ')+
   'Tính trực tiếp cho tử 1 + 3 + '+factor+' × '+(mask?'4':'(4 + 6)')+' = '+num+' và mẫu 2 + '+factor+' × '+(mask?1:2)+' = '+den+'. Chia cả hai cho '+factor+' được u ≈ '+fmt(u,5)+' và l ≈ '+fmt(l,5)+'. Hai cách cùng cho '+num+'/'+den+' ≈ '+fmt(out,5)+'. Chỉ làm tròn khi hiển thị.'
 },
 sources:[['Milakov và Gimelshein (2018), Online normalizer calculation for softmax, thuật toán 3','https://arxiv.org/abs/1805.02867'],['Dao và cộng sự (2022), FlashAttention, thuật toán 1','https://arxiv.org/abs/2205.14135']]
}
