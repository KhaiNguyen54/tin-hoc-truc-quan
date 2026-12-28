const {nodes,empty,request,live}=replicas
const {find,lesson}=api
const options=values=>values.map(([v,s])=>`<option value="${v}">${s}</option>`).join('')
const policy=options([[1,'1 máy'],[2,'2 máy'],[3,'3 máy']])
root.className='roomStack clusterRoom'
root.innerHTML=`<div class="roomRow between">
 <p>Ngắt một đường truyền rồi thử ghi, đọc hoặc nối lại.</p>
 <div class="roomButtons"><button id="undoCluster">${icon('back')} Lùi</button><button id="redoCluster">Tiến ${icon('next')}</button>
 <button id="resetCluster">Đặt lại</button></div></div>
 <div class="nodeGrid">${nodes.map((n,i)=>`<button class="clusterNode" data-node="${i}" aria-pressed="true">
  ${icon('pc')}<b>Máy ${n}</b><span class="nodeValue"></span><span class="nodeState"></span></button>`).join('')}</div>
 <div class="roomGrid">
  <div class="roomPaper roomStack">
   <h3>Chính sách trên 3 bản sao</h3>
   <div class="clusterPolicy">
    <label>Ghi W<select id="writeCount">${policy}</select></label>
    <label>Đọc R<select id="readCount">${policy}</select></label>
   </div>
   <label>Máy hỏi trước<select id="firstNode">${options(nodes.map((n,i)=>[i,n+' → '+nodes[(i+1)%3]+' → '+nodes[(i+2)%3]]))}</select></label>
   <label>Lỗi cho lần ghi mới<select id="loss">
    <option value="ok">Gửi và nhận bình thường</option>
    <option value="before">Mất yêu cầu trước khi lưu</option>
    <option value="after">Mất phản hồi sau khi lưu</option>
   </select></label>
   <div class="roomButtons"><button class="action" id="writeNode">Ghi +1</button><button id="retryNode"></button></div>
   <div class="roomButtons"><button id="readNode">Đọc</button><button id="syncNodes">Đồng bộ</button></div>
  </div>
  <div class="roomStack">
   <div class="roomPaper roomStack">
    <div class="roomRow between"><h3>Quan sát hai phía</h3><strong id="liveCount"></strong></div>
    <div id="clientReply" role="status" aria-atomic="true"></div>
    <p id="nodeRule"></p>
    <details><summary>Quy ước của mô hình</summary>
     <p>Một bộ điều phối luôn hoạt động, tuần tự hóa các lần tăng và lưu biên nhận bền vững. Mỗi lần tăng thành công tạo một phiên bản mới, chỉ cập nhật W máy đầu tiên đang nối. Đọc lấy bản cao nhất của R phản hồi đầu tiên. Hỏi theo vòng từ máy đã chọn.</p>
     <p>Thử lại dùng mã ghi gần nhất, giả sử đường truyền thông điệp đã tốt. Kiểm tra đủ W máy trước khi xét biên nhận. Nối lại chỉ khôi phục liên lạc. Đồng bộ sao chép bản cao nhất đang thấy sang các máy đang nối.</p>
     <p>R + W &gt; 3 bảo đảm giao nhau với lần ghi dùng W đó. Đây là mô phỏng một bộ đếm, không phải thuật toán Raft hay bảo đảm mọi dạng nhất quán.</p>
    </details>
   </div>
   <div id="nodeLog" class="roomStack"></div>
   ${lesson(685)}${lesson(691,'Thử bầu trưởng Raft trong mô hình 3D')}
  </div>
 </div>`
const controls={writeCount:'w',readCount:'r',firstNode:'first',loss:'fault'}
const fresh=()=>({data:empty(),mask:0,w:2,r:2,first:0,fault:'ok',serial:0,
 status:'ready',client:'Chưa có yêu cầu.',explain:'Cả ba máy bắt đầu ở v0. Chọn Ghi +1 để tạo phiên bản v1.',used:[],log:[]})
let history=[fresh()],at=0
function push(change,line){
 const prev=history[at]
 const log=[line,...prev.log].slice(0,5)
 history.length=at+1
 history.push({...prev,...change,log})
 if(history.length>64)history.shift()
 at=history.length-1;render()
}
function render(){
 const s=history[at],online=live(s.mask,s.first)
 for(const [id,k] of Object.entries(controls))find('#'+id).value=s[k]
 for(const [i,n] of nodes.entries()){
  const btn=find('[data-node="'+i+'"]'),ok=online.includes(i)
  btn.setAttribute('aria-pressed',ok)
  btn.querySelector('.nodeState').textContent=ok?'Đang nối':'Đã ngắt'
  btn.querySelector('.nodeValue').textContent='v'+s.data.versions[i]
  btn.classList.toggle('used',s.used.includes(i))
  btn.title=ok?'Ngắt máy '+n:'Nối lại máy '+n
 }
 find('#undoCluster').disabled=at===0
 find('#redoCluster').disabled=at===history.length-1
 find('#retryNode').disabled=!s.serial
 find('#retryNode').textContent='Thử lại'+(s.serial?' m'+s.serial:'')
 find('#liveCount').textContent=online.length+'/3 máy đang nối'
 const notice=find('#clientReply')
 notice.dataset.status=s.status
 notice.className=['timeout','wait','refused'].includes(s.status)?'roomError':'roomNote'
 notice.innerHTML=`<b>Máy khách</b><p>${esc(s.client)}</p><b>Trong cụm · mới nhất v${s.data.latest}</b><p>${esc(s.explain)}</p>`
 find('#nodeRule').textContent=`W + R = ${s.w+s.r}. `+(s.w+s.r>3?'Mọi nhóm ghi và đọc theo cấu hình này đều giao nhau.':'Hai nhóm ghi và đọc có thể rời nhau.')+
  ' Số máy cần chờ vẫn giữ nguyên nếu một máy mất liên lạc.'
 find('#nodeLog').innerHTML=s.log.length?'<h3>Thao tác gần nhất</h3><ol>'+s.log.map(text=>'<li>'+esc(text)+'</li>').join('')+'</ol>':''
}
function action(type){
 const prev=history[at],retry=type==='retry',newWrite=type==='write'
 const serial=prev.serial+Number(newWrite),key='m'+serial
 const args={mask:prev.mask,first:prev.first,w:prev.w,r:prev.r,key,action:retry?'write':type,fault:newWrite?prev.fault:'ok'}
 const {state,status,used,online,need,reply}=request(prev.data,args)
 const verb={write:'Ghi '+key,retry:'Thử lại '+key,read:'Đọc',sync:'Đồng bộ'}[type]
 const names=used.map(i=>nodes[i]).join(', ')
 const [message,explain]={
  written:[`Đã tăng đến v${reply}.`,`${names} lưu v${reply}. Đã ghi biên nhận cho ${key}.`],
  cached:[`Nhận lại v${reply}.`,`Đã có biên nhận ${key}. Bộ đếm không tăng lần hai.`],
  read:[`Nhận v${reply}.`,`Lấy bản cao nhất từ ${names}. `+(reply<state.latest?'Đây là bản cũ.':'Đã thấy bản mới nhất.')],
  synced:['Đồng bộ xong.',`Các máy ${names} cùng giữ v${reply}. Máy ngắt vẫn giữ bản riêng.`],
  refused:['Từ chối vì không liên lạc được máy nào.','Không có dữ liệu nào bị xóa.'],
  wait:[`Chờ đủ ${need} máy, hiện chỉ có ${online.length}.`,'Chưa thực hiện thao tác. Nối thêm máy rồi thử lại.'],
  timeout:['Hết thời gian chờ. Chưa thể kết luận đã ghi hay chưa.',
   used.length?`${names} đã lưu v${state.latest}, nhưng phản hồi bị mất. Thử lại cùng mã ${key} để lấy biên nhận.`:
    `Yêu cầu ${key} bị mất trước khi lưu. Thử lại cùng mã để thực hiện lần tăng này.`]
 }[status]
 // Only the most recent write can be replayed from these controls.
 const data={...state,receipts:Object.hasOwn(state.receipts,key)?{[key]:state.receipts[key]}:{}}
 push({data,status,client:verb+' · '+message,explain,serial,used},verb+' · '+message)
 if(matchMedia('(max-width:750px)').matches)find('#clientReply').scrollIntoView({block:'nearest'})
}
for(const [id,key] of Object.entries(controls))find('#'+id).onchange=e=>{
 const v=e.target.value,label=({w:'Ghi W',r:'Đọc R',first:'Thứ tự',fault:'Lỗi ghi'})[key]
 config({[key]:key==='fault'?v:+v},label+' · '+e.target.selectedOptions[0].text)
}
function config(patch,line){
 push({...patch,status:'config',used:[],client:line+'. Chưa gửi yêu cầu mới.',explain:'Giữ nguyên các phiên bản đã lưu.'},line)
}
for(const btn of root.querySelectorAll('[data-node]'))btn.onclick=()=>{
 const i=+btn.dataset.node,mask=history[at].mask^(1<<i)
 config({mask},(mask&(1<<i)?'Ngắt ':'Nối lại ')+'máy '+nodes[i])
}
for(const [id,type] of [['writeNode','write'],['retryNode','retry'],['readNode','read'],['syncNodes','sync']])
 find('#'+id).onclick=()=>action(type)
find('#undoCluster').onclick=()=>{if(at){at--;render()}}
find('#redoCluster').onclick=()=>{if(at<history.length-1){at++;render()}}
find('#resetCluster').onclick=()=>{history=[fresh()];at=0;render()}
render()
