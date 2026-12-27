// A few book entry points for each public syllabus, not credit equivalencies.
const syllabi=[
 ['MIT 6.004 · Computation Structures, 2017',
  'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/syllabus/',
  'Theo tín hiệu từ cổng logic qua thanh ghi tới lệnh và bộ nhớ. Đối chiếu nguyên lý xử lý lệnh. Sách dùng RV32I nên tên thanh ghi và mã lệnh có thể khác.',
  [516,443,470,483,523]],
 ['MIT 6.1810 · Operating System Engineering, 2024',
  'https://pdos.csail.mit.edu/6.1810/2024/schedule.html',
  'Theo dấu một tiến trình từ bảng trang, sao chép khi ghi, khóa đến ghi nhật ký. Mô hình tách từng cơ chế. Các bài thực hành của MIT kết hợp chúng trong nhân xv6.',
  [361,364,373,402,426]],
 ['Stanford CS144 · Introduction to Computer Networking',
  'https://cs144.github.io/',
  'Dự đoán điều TCP làm khi mất gói, rồi phân biệt giới hạn nhận và tắc nghẽn. Thử thay chi phí liên kết khi chuyển sang định tuyến. Đề cương còn có bài thực hành viết ngăn xếp mạng.',
  [345,15,41,349,40]],
 ['MIT 6.006 · Introduction to Algorithms, 2020',
  'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/',
  'Đi từ phép trộn đến cấu trúc dữ liệu, đồ thị và quy hoạch động. Với mỗi mô hình, hãy phát biểu điều luôn đúng sau một bước và giải thích chi phí khi tăng kích thước đầu vào.',
  [49,544,545,245,250,262]],
 ['UC Berkeley CS188 · Introduction to Artificial Intelligence, 2024',
  'https://inst.eecs.berkeley.edu/~cs188/archive/fa24/',
  'Phân biệt tìm đường, thỏa ràng buộc, đối kháng và quyết định khi kết quả chưa chắc chắn. Với mạng Bayes, hãy ghi rõ đâu là bằng chứng quan sát.',
  [24,43,25,42,208]],
 ['Stanford CS229 · Machine Learning, 2018',
  'https://cs229.stanford.edu/syllabus-autumn2018.html',
  'So sánh hồi quy, phân loại, phân cụm và học tổ hợp. Trước khi tính, xác định biến mục tiêu và dữ liệu được phép dùng để khớp mô hình.',
  [27,57,59,72,70]],
 ['Stanford CS231n · Deep Learning for Computer Vision',
  'https://cs231n.stanford.edu/schedule.html',
  'Bắt đầu với gradient rồi theo dõi kích thước đặc trưng qua tích chập và attention. Khi học mô hình sinh, phân biệt cơ chế đối sinh và từng bước khử nhiễu.',
  [34,35,47,142,154,158]]
]
function syllabusLinks(at,lessonButton){
 const [title,url,guide,ids]=syllabi[at]
 return '<details class="sourceGuide"><summary>Đối chiếu với đề cương đại học</summary>'+
  '<p>'+esc(guide)+'</p>'+ids.map(id=>lessonButton(id,'sourceLesson')).join('')+
  '<p>Một số bài cùng chủ đề trong đề cương tiếng Anh</p>'+
  '<a href="'+url+'" target="_blank" rel="noreferrer" lang="en">'+esc(title)+'</a>'+
  '<small>Mở tài liệu gốc ở thẻ mới. Mỗi trường có cách sắp xếp và yêu cầu thực hành riêng.</small></details>'
}

// The application limits belong to the lesson module and travel with that
// course only. Compute the comparison from the learner's own input and trace.
function showScope(article){
 const {assume,caution,compare,sources}=L.scope
 const section=document.createElement('section')
 section.className='scopeGuide'
 const explanation=compare(values,frames.at(-1).state)
 section.innerHTML='<h4>Khi nào áp dụng được?</h4><p>'+esc(assume)+'</p><h4>Điểm dễ nhầm</h4><p>'+esc(caution)+'</p>'+
  '<details><summary>Đối chiếu bằng dữ liệu đang chọn</summary><p>'+readableMath(explanation)+'</p>'+
  '<button class="primary">Kiểm tra trên mô hình '+icon('cube')+'</button></details>'+
  '<details><summary>Nguồn và cách kiểm chứng</summary>'+sources.map(([text,url])=>
   '<a href="'+url+'" target="_blank" rel="noreferrer">'+esc(text)+'</a>').join('')+
  '<small>Tài liệu tiếng Anh, mở ở thẻ mới.</small></details>'
 article.querySelector('.studyLinks').after(section)
 section.querySelector('button').onclick=()=>{
  panel.close()
  studio.tools.jump(frames.length-1)
  $('counter').focus({preventScroll:true})
  if(small.matches&&!big.open)$('lab').scrollIntoView()
 }
}
