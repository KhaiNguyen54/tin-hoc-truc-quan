// A track is an ordered view of the existing catalog. The same lesson ID
// owns its quiz, bookmark and notes even when it appears in several tracks.
const tracks=[
 {slug:'toan',name:'Toán cho tin học và AI',short:'Toán',room:'Bảng Toán',symbol:'math',color:'#25685e',
  intro:'Thử một mệnh đề, biến đổi véc-tơ rồi theo đường giảm của hàm mất mát.',
  task:'Đổi ma trận, tìm hình chiếu hoặc tô diện tích dưới đường chuẩn.',
  units:[
   ['Logic và tổ hợp',lessonIds(577,588)],
   ['Đại số tuyến tính',lessonIds(589,600)],
   ['Giải tích và tối ưu',[...lessonIds(601,610),27,569]],
   ['Xác suất và thông tin',[...lessonIds(611,624),205]]
  ]},
 {slug:'anh',name:'Xử lý ảnh và thị giác máy tính',short:'CV',room:'Xưởng ảnh',symbol:'photo',color:'#9b4822',
  intro:'Từ một điểm màu tới bản đồ biên, camera và cách đánh giá mô hình.',
  task:'Mở ảnh cục bộ, chọn một vùng và kéo vạch để xem trước và sau.',
  units:[
   ['Màu và độ tương phản',lessonIds(625,632)],
   ['Lọc và tách vùng',lessonIds(633,642)],
   ['Tần số, đặc trưng và hai camera',[...lessonIds(643,647),652,648]],
   ['Định vị, phân đoạn và giải thích',[649,35,133,134,136,140,650,141,651]]
  ]},
 {slug:'nlp',name:'Ngôn ngữ tự nhiên và LLM',short:'NLP',room:'Phòng NLP',symbol:'text',color:'#70518e',
  intro:'Tách từ tiếng Việt, xếp hạng tài liệu, theo dõi mô hình và chấm đầu ra.',
  task:'Sửa từ điển và so hai câu bằng BLEU, ROUGE-L, WER.',
  units:[
   ['Văn bản và tìm kiếm',[...lessonIds(653,656),570,...lessonIds(657,662),556]],
   ['Nhãn, cú pháp và biểu diễn',[663,118,664,665,666,148,667,668,669]],
   ['Từ dịch máy đến mô hình ngôn ngữ',[47,147,670,671,180,672,152,571,673,558]],
   ['Đọc ngữ cảnh và đánh giá',[151,674,262,675,263,676,677,678]]
  ]},
 {slug:'sql',name:'Cơ sở dữ liệu',short:'CSDL',room:'Phòng SQL',symbol:'data',color:'#375980',
  intro:'Từ sổ đăng ký học phần tới cây B+, giao dịch và kiểm soát đồng thời.',
  task:'Chạy SQL trên dữ liệu sinh viên và xem kế hoạch truy vấn SQLite.',
  units:[
   ['Quan hệ và truy vấn',lessonIds(709,721)],
   ['Phụ thuộc hàm và chuẩn hóa',lessonIds(722,727)],
   ['Chỉ mục và kế hoạch',lessonIds(728,732)],
   ['Giao dịch và phục hồi',[...lessonIds(733,742),9,743,744,693]]
  ]},
 {slug:'cloud',name:'Hệ phân tán và Cloud',short:'Cloud',room:'Cụm ba máy',symbol:'net',color:'#1e697b',
  intro:'Đi từ một thông điệp bị mất tới bầu trưởng, triển khai và theo dõi mô hình.',
  task:'Ngắt máy, đổi chính sách đọc ghi hoặc theo dõi bầu trưởng Raft 3D.',
  units:[
   ['Đọc, ghi và lỗi mạng',[340,...lessonIds(679,686)]],
   ['Phân bố và đồng thuận',[...lessonIds(687,692),733,693,694]],
   ['Docker và Kubernetes',[424,695,696,425,...lessonIds(697,702)]],
   ['Phát hành và MLOps',lessonIds(703,708)]
  ]},
 {slug:'an-toan',name:'An toàn thông tin',short:'ATTT',room:'Phòng chữ ký số',symbol:'shield',color:'#84413d',
  intro:'Bảo vệ dữ liệu, kiểm tra nguồn, cấp quyền và diễn tập khôi phục.',
  task:'Ký, xác minh và mã hóa một thông điệp bằng Web Crypto tại máy.',
  units:[
   ['Rủi ro và dữ liệu',lessonIds(745,748)],
   ['Mật mã và kiểm chứng nguồn',[...lessonIds(749,754),325,755,756]],
   ['Danh tính và quyền truy cập',[423,...lessonIds(757,762)]],
   ['Ứng dụng và phục hồi',lessonIds(763,768)]
  ]}
]
for(const t of tracks)t.ids=t.units.flatMap(([,list])=>list)
const trackBySlug=slug=>tracks.find(t=>t.slug===slug)
// The two-phase commit belongs to the network chapter and ACID to databases.
const trackOf=id=>id===693?trackBySlug('cloud'):tracks.find(t=>t.ids.includes(id))
const trackHash=t=>t?'#chuyen-de-'+t.slug:'#chuyen-de'
const lessonHash=(id,t)=>t?trackHash(t)+'/bai-'+id:'#bai-'+id
const roomHash=t=>'#phong-'+t.slug
function parseTrack(hash){
 const m=hash.match(/^#chuyen-de-([a-z-]+)(?:\/bai-(\d+))?$/)
 if(!m)return
 const track=trackBySlug(m[1]),id=Number(m[2])
 if(track&&(!m[2]||track.ids.includes(id)))return {track,id:id||null}
}
