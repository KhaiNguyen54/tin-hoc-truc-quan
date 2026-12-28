const {find,table,signal,lesson}=api
const assets=/*sql-assets*/null
const demos=[
 ['Nối bảng · JOIN',714,'Một sinh viên có thể xuất hiện nhiều lần. Tìm bốn dòng đăng ký của ba người.',
`SELECT s.ten, m.ten AS mon, d.diem
FROM dang_ky AS d
JOIN sinh_vien AS s ON s.id = d.sv
JOIN mon_hoc AS m ON m.ma = d.mon
ORDER BY s.id, m.ma;`],
 ['Tính trung bình · GROUP BY',718,'Tính trung bình từng môn. Thử đổi HAVING để giữ cả môn B.',
`SELECT mon, COUNT(*) AS so_luot,
       AVG(diem) AS trung_binh
FROM dang_ky
GROUP BY mon
HAVING AVG(diem) >= 7
ORDER BY mon;`],
 ['Người chưa đăng ký · LEFT JOIN',715,'Với Dũng, COUNT(d.mon) bằng 0 trong khi COUNT(*) bằng 1.',
`SELECT s.ten, COUNT(d.mon) AS so_mon,
       COUNT(*) AS so_hang
FROM sinh_vien s
LEFT JOIN dang_ky d ON d.sv = s.id
GROUP BY s.id, s.ten
ORDER BY s.id;`],
 ['Lọc hàng và bỏ trùng',712,'Thử bỏ DISTINCT để thấy An có hai đăng ký.',
`SELECT DISTINCT s.ten
FROM sinh_vien s
JOIN dang_ky d ON s.id = d.sv
WHERE d.diem >= 6
ORDER BY s.ten;`],
 ['Tìm giao hai tập · INTERSECT',713,'Chỉ sinh viên 1 xuất hiện trong cả hai tập.',
`SELECT sv FROM dang_ky WHERE mon = 'A'
INTERSECT
SELECT sv FROM dang_ky WHERE mon = 'B';`],
 ['Đủ các môn · NOT EXISTS',716,'Ai đã học tất cả các môn trừ C? Thử bỏ điều kiện loại môn C.',
`SELECT s.ten FROM sinh_vien s
WHERE NOT EXISTS (
  SELECT 1 FROM mon_hoc m
  WHERE m.ma <> 'C' AND NOT EXISTS (
    SELECT 1 FROM dang_ky d
    WHERE d.sv = s.id AND d.mon = m.ma
  )
);`],
 ['Đồng hạng · RANK và DENSE_RANK',720,'Thêm một điểm 8 bằng CTE. Quan sát thứ hạng kế tiếp sau hai điểm bằng nhau.',
`WITH bang(diem) AS (
 SELECT diem FROM dang_ky UNION ALL SELECT 8
)
SELECT diem,
 RANK() OVER (ORDER BY diem DESC) AS hang,
 DENSE_RANK() OVER (ORDER BY diem DESC) AS lien
FROM bang ORDER BY diem DESC;`],
 ['Môn tiên quyết · WITH RECURSIVE',721,'Lần từ C qua B tới A. Dùng UNION để không lặp vô hạn nếu một mã xuất hiện lại.',
`WITH RECURSIVE can_hoc(ma) AS (
 SELECT tien_quyet FROM mon_hoc WHERE ma = 'C'
 UNION
 SELECT m.tien_quyet
 FROM mon_hoc m JOIN can_hoc c ON m.ma = c.ma
 WHERE m.tien_quyet IS NOT NULL
)
SELECT ma FROM can_hoc ORDER BY ma;`],
 ['Chỉ mục · EXPLAIN QUERY PLAN',731,'So kế hoạch trước và sau khi thêm chỉ mục. SQLite được tự chọn cách thực thi. ROLLBACK bỏ chỉ mục thử.',
`BEGIN;
EXPLAIN QUERY PLAN
 SELECT sv FROM dang_ky WHERE mon = 'A' AND diem >= 8;
CREATE INDEX mon_diem ON dang_ky(mon, diem);
EXPLAIN QUERY PLAN
 SELECT sv FROM dang_ky WHERE mon = 'A' AND diem >= 8;
ROLLBACK;`],
 ['Hủy thay đổi · ROLLBACK',733,'So sánh điểm trước và sau khi hủy giao dịch. Bảng mẫu trở về như cũ.',
`BEGIN;
UPDATE dang_ky SET diem = 10
WHERE sv = 1 AND mon = 'A';
SELECT diem FROM dang_ky WHERE sv = 1 AND mon = 'A';
ROLLBACK;
SELECT diem FROM dang_ky WHERE sv = 1 AND mon = 'A';`],
 ['Xóa theo khóa ngoại · CASCADE',710,'Xóa An cũng xóa hai đăng ký của An. ROLLBACK khôi phục cả hai bảng.',
`BEGIN;
DELETE FROM sinh_vien WHERE id = 1;
SELECT COUNT(*) AS con_lai FROM dang_ky;
ROLLBACK;
SELECT COUNT(*) AS ban_dau FROM dang_ky;`],
 ['Chặn xóa · RESTRICT',710,'Có chủ ý tạo lỗi khóa ngoại. Môn A được tham chiếu bởi môn B và các lượt đăng ký. Xem lại dữ liệu sau thông báo lỗi.',
`DELETE FROM mon_hoc WHERE ma = 'A';`],
 ['Chỉ xóa khi chưa có đăng ký',711,'Điều kiện giữ An và chỉ xóa Dũng. ROLLBACK hủy thao tác thử.',
`BEGIN;
DELETE FROM sinh_vien
WHERE NOT EXISTS (
 SELECT 1 FROM dang_ky WHERE sv = sinh_vien.id
);
SELECT ten FROM sinh_vien ORDER BY id;
ROLLBACK;`],
 ['Đếm NULL · COUNT',719,'Thêm đăng ký chưa có điểm. Đếm dòng rồi đếm riêng các giá trị đã biết.',
`BEGIN;
INSERT INTO dang_ky(sv,mon) VALUES (4,'C');
SELECT COUNT(*) AS so_hang, COUNT(diem) AS co_diem
FROM dang_ky;
ROLLBACK;`],
 ['Giữ thay đổi · COMMIT',733,'Lưu đăng ký của Dũng trong phiên này. Chạy thêm lần nữa sẽ trùng khóa chính. Dùng Đặt lại bảng để có dữ liệu ban đầu.',
`BEGIN;
INSERT OR ROLLBACK INTO dang_ky VALUES (4,'C',8);
COMMIT;
SELECT * FROM dang_ky ORDER BY sv, mon;`]
]
root.className='roomStack sqlRoom'
root.innerHTML=`<div class="roomRow between">
 <p id="sqlVersion">SQLite · một kết nối trong bộ nhớ</p>
 <button id="newDatabase">${icon('reset')} Đặt lại bảng</button>
 </div>
 <div class="roomGrid">
  <div class="roomPaper roomStack">
   <label>Ví dụ SQL<select id="sqlSample">${demos.map(([title],i)=>`<option value="${i}">${i+1} · ${title}</option>`).join('')}</select></label>
   <p id="sqlTask"></p>
   <label>Chỉnh câu lệnh<textarea id="statement" rows="10" maxlength="8000" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></label>
   <div class="roomButtons"><button id="execute" class="action" disabled>${icon('play')} Chạy SQL</button>
    <button id="cancelQuery" hidden>Dừng và tạo lại bảng</button><button id="copySample">Mẫu ban đầu</button>
   </div>
   <small>Ctrl + Enter hoặc ⌘ + Enter để chạy. Đổi ví dụ thay nội dung ô nhập, vẫn giữ các bảng. Đóng phòng sẽ xóa dữ liệu của phiên.</small>
  </div>
  <div class="roomStack">
   <p class="roomNote" role="status" id="sqlStatus">Đang mở SQLite…</p>
   <div id="sqlResults" class="roomStack"></div>
   <div class="roomPaper roomStack">
    <h3>Ba bảng ban đầu</h3>
    <div id="sqlSchema"><code>sinh_vien(id, ten)
mon_hoc(ma, ten, tien_quyet)
dang_ky(sv, mon, diem)</code></div>
    <div class="roomButtons"><button id="viewTables" disabled>Xem dữ liệu hiện tại</button></div>
    <details><summary>Lệnh tạo bảng và dữ liệu mẫu</summary><pre id="seedSQL"></pre></details>
    <details><summary>Phạm vi thực hành</summary>
     <p>Phòng dùng sql.js chạy SQLite với một kết nối cục bộ. Dùng bài MVCC để theo dõi nhiều giao dịch đồng thời. Không nhập dữ liệu cá nhân.</p>
     <p>Tối đa 20 lệnh, 10.000 hàng mỗi kết quả và 4 giây mỗi lần chạy. Hiện tối đa 80 hàng, 24 cột, 300 ký tự mỗi ô và 1.500 ô trong một lượt. Khi quá thời gian, phòng đóng kết nối để dừng truy vấn.</p>
    </details>
   </div>
   <div id="sqlLesson"></div>${lesson(738)}
  </div>
 </div>`
const status=find('#sqlStatus'),input=find('#statement'),sample=find('#sqlSample'),out=find('#sqlResults')
let worker,timer,busy=true,generation=0,loader,initialized=false
function note(type,message){
 status.className=type==='error'?'roomError':'roomNote'
 status.dataset.state=type
 status.textContent=message
}
function flip(wait){
 busy=wait
 find('#execute').disabled=wait||!initialized
 find('#viewTables').disabled=wait||!initialized
 find('#cancelQuery').hidden=!wait||!initialized
}
function terminate(){
 generation++
 clearTimeout(timer)
 loader?.abort()
 worker?.terminate()
 worker=loader=null
 initialized=false
}
signal.addEventListener('abort',terminate,{once:true})
function fail(msg){
 terminate();flip(false)
 note('error',msg+' Nhấn Đặt lại bảng để mở CSDL mẫu mới.')
}
function display({tables,count,error}){
 let clipped=false
 out.innerHTML=tables.map(t=>{
  clipped||=t.rows.length<t.total||t.columns>t.headers.length||t.rows.some(row=>row.length<t.columns)
  return table(`Lệnh ${t.count} · ${t.total} hàng`,t.headers,t.rows)
 }).join('')
 const suffix=clipped?' Chỉ hiển thị một phần dữ liệu.':''
 if(error)note('error','Lỗi SQL · '+error+'. Các lệnh trước có thể đã chạy. Kiểm tra bảng hoặc đặt lại.'+suffix)
 else if(!count)note('error','Chưa có câu lệnh SQL để chạy.')
 else note('result','Đã chạy '+count+' lệnh.'+(tables.length?' Có '+tables.length+' bảng kết quả.':' Không có bảng trả về.')+suffix)
 if(matchMedia('(max-width:750px)').matches)status.scrollIntoView({block:'start'})
}
async function start(){
 terminate()
 const ticket=generation
 flip(true)
 out.replaceChildren();find('#seedSQL').textContent=''
 note('loading','Đang nạp SQLite và tạo các bảng mẫu…')
 timer=setTimeout(()=>fail('Tải SQLite quá lâu.'),20000)
 try{
  const resolve=path=>new URL((document.documentElement.hasAttribute('data-cpu')?'../':'')+path,document.baseURI).href
  let wasm,workerURL
  if(assets.embedded){
   // A data URL also works when WebKit blocks blob: in offline mode.
   workerURL=assets.worker
   wasm=Uint8Array.from(atob(assets.wasm),c=>c.charCodeAt(0)).buffer
  }else{
   loader=new AbortController()
   const response=await fetch(resolve(assets.wasm),{signal:loader.signal})
   if(!response.ok)throw Error('wasm')
   wasm=await response.arrayBuffer()
   workerURL=resolve(assets.worker)
  }
  if(generation!==ticket)return
  worker=new Worker(workerURL)
  worker.onerror=event=>{
   event.preventDefault()
   if(generation===ticket)fail('Trình duyệt không chạy được SQLite trong Web Worker.')
  }
  worker.onmessage=({data})=>{
   if(generation!==ticket)return
   clearTimeout(timer)
   if(data.type==='ready'){
    initialized=true
    find('#sqlVersion').textContent='SQLite '+data.version+' · một kết nối trong bộ nhớ'
    find('#seedSQL').textContent=data.seed.trim()
    note('ready','Đã tạo 4 sinh viên, 3 môn học và 4 lượt đăng ký. Chọn Chạy SQL để xem kết quả.')
   }else if(data.type==='result')display(data)
   else return fail('Chưa khởi tạo được SQLite.')
   flip(false)
  }
  worker.postMessage({type:'init',wasm},[wasm])
 }catch{if(generation===ticket)fail('Không tải được SQLite hoặc WebAssembly.')}
}
function run(sql){
 if(busy||!initialized)return
 out.replaceChildren()
 if(!sql.trim())return note('error','Hãy nhập câu lệnh SQL.')
 flip(true);note('running','Đang thực thi…')
 timer=setTimeout(()=>fail('Đã dừng truy vấn sau 4 giây và hủy kết nối.'),4000)
 worker.postMessage({type:'query',sql})
}
function choose(){
 const [,id,hint,sql]=demos[sample.value]
 input.value=sql
 find('#sqlTask').textContent=hint
 find('#sqlLesson').innerHTML=lesson(id)
 if(!busy&&initialized){
  out.replaceChildren()
  note('ready','Đã chọn câu lệnh mẫu. Dữ liệu trong phiên vẫn được giữ.')
 }
}
sample.onchange=choose
find('#copySample').onclick=choose
find('#cancelQuery').onclick=start
find('#newDatabase').onclick=()=>{
 if(!initialized||busy)return start()
 // Reuse compiled SQLite, but close the old connection and seed a new one.
 flip(true)
 out.replaceChildren()
 note('loading','Đang đặt lại các bảng…')
 timer=setTimeout(()=>fail('Chưa đặt lại được bảng.'),4000)
 worker.postMessage({type:'reset'})
}
find('#execute').onclick=()=>run(input.value)
find('#viewTables').onclick=()=>run('SELECT * FROM sinh_vien ORDER BY id; SELECT * FROM mon_hoc ORDER BY ma; SELECT * FROM dang_ky ORDER BY sv,mon;')
input.onkeydown=e=>{
 if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();run(input.value)}
}
choose()
start()
