const {find,lesson,signal}=api
const subtle=globalThis.crypto?.subtle
const sample='Lịch học nhóm đã đổi sang thứ sáu.'
const reading=lesson(753)+lesson(756)+lesson(750)
if(!subtle||!globalThis.isSecureContext){
 root.className='roomStack'
 root.innerHTML=`<p class="roomError" role="alert">Trình duyệt chưa cho phép Web Crypto ở địa chỉ này. Dùng bản HTTPS của sách, localhost hoặc trình duyệt hỗ trợ Web Crypto cho tệp cục bộ. Vẫn có thể thử mô phỏng trong các bài dưới đây.</p>${reading}`
 return
}
root.className='roomStack signatureRoom'
root.innerHTML=`<p class="roomHint">Thử với lời nhắn mẫu. Trình duyệt tạo khóa tạm, chỉ dùng tại đây đến khi đóng phòng. Không nhập dữ liệu riêng.</p>
 <div class="roomRow between">
  <div class="roomButtons" role="group" aria-label="Chọn thí nghiệm">
   <button id="signDemo" aria-pressed="true">Chữ ký số</button><button id="sealDemo" aria-pressed="false">Mã hóa có xác thực</button></div>
  <button id="resetKeys">Tạo lại khóa</button>
 </div>
 <div class="roomGrid">
  <div class="roomStack roomPaper">
   <label>Thông điệp mẫu<textarea id="message" rows="3" maxlength="600" spellcheck="false">${esc(sample)}</textarea></label>
   <div class="roomRow between"><small id="byteCount"></small><button id="sampleMessage">Khôi phục câu mẫu</button></div>
   <div id="signatureControls" class="roomStack">
    <button class="action" id="signMessage">1. Ký với khóa riêng A</button>
    <label>Khóa dùng để xác minh<select id="checkKey"><option value="0">Khóa công khai A</option><option value="1">Khóa công khai B</option></select></label>
    <label><input type="checkbox" id="trusted">Giả sử đã đối chiếu khóa đang chọn với nguồn độc lập</label>
    <button class="action" id="verifyMessage">2. Xác minh câu đang nhập</button>
   </div>
   <div id="sealControls" class="roomStack" hidden>
    <button class="action" id="seal">1. Mã hóa câu đang nhập</button>
    <button id="unseal">2. Giải mã gói đã tạo</button>
    <p class="roomHint">Mỗi lần mã hóa dùng một IV ngẫu nhiên mới dài 12 byte. Thẻ xác thực dài 16 byte nằm ở cuối bản mã do Web Crypto trả về.</p>
   </div>
  </div>
  <div class="roomStack">
   <div id="verification" role="status" aria-atomic="true"></div>
   <div id="cryptoOutput" class="roomPaper roomStack"></div>
   <p id="cryptoHint" class="roomHint"></p>
   ${reading}
  </div>
 </div>`
const encoder=new TextEncoder(),decoder=new TextDecoder()
const signing={name:'ECDSA',namedCurve:'P-256'},verification={name:'ECDSA',hash:'SHA-256'}
const bytes=()=>encoder.encode(find('#message').value)
const hex=data=>Array.from(new Uint8Array(data),b=>b.toString(16).padStart(2,'0')).join('')
const bits=(s,n=96)=>s.length>n?s.slice(0,n)+'…':s
let keys,signature,packet,mode='sign',busy=false,valid=null
function show(code,text,error=false){
 const box=find('#verification')
 box.className=error?'roomError':'roomNote'
 box.dataset.result=code
 box.textContent=text
}
function render(){
 const sign=mode==='sign'
 find('#byteCount').textContent=bytes().length+' byte UTF-8'
 find('#signDemo').setAttribute('aria-pressed',sign)
 find('#sealDemo').setAttribute('aria-pressed',!sign)
 find('#signatureControls').hidden=!sign
 find('#sealControls').hidden=sign
 for(const el of root.querySelectorAll('input,textarea,select,button'))el.disabled=busy||(!keys&&el.id!=='resetKeys')
 find('#verifyMessage').disabled=busy||!signature
 find('#unseal').disabled=busy||!packet
 find('#cryptoHint').textContent=sign?'Ký, sửa một chữ rồi xác minh. Chữ ký kiểm tra đúng dãy byte. Dấu chọn mô phỏng một bằng chứng bên ngoài, không tự xác thực ai.':
  'Giải mã đọc gói đã tạo trước đó, kể cả khi ô nhập đã đổi. AES-GCM bảo vệ bí mật và kiểm tra tính toàn vẹn với khóa dùng chung.'
 find('#cryptoOutput').innerHTML=sign?
  `<h3>ECDSA · P-256 · SHA-256</h3>${signature?`<p>Chữ ký A · ${signature.byteLength} byte</p><code id="signatureHex">${hex(signature)}</code>`:
   '<p>Chọn Ký để tạo chữ ký. Nội dung thông điệp vẫn đọc được.</p>'}`:
  `<h3>AES-GCM · khóa 256 bit</h3>${packet?`<p>IV · ${packet.iv.length} byte</p><code>${hex(packet.iv)}</code>
   <p>Bản mã kèm thẻ · ${packet.data.byteLength} byte</p><code id="sealedHex">${bits(hex(packet.data))}</code>
   <p>Gói gồm IV, bản mã và thẻ · ${packet.iv.length+packet.data.byteLength} byte</p>`:'<p>Chọn Mã hóa để tạo một gói mới.</p>'}`
}
function verdict(){
 if(valid===null)return show('ready','Chưa xác minh. Ký câu mẫu rồi kiểm tra với khóa đang chọn.')
 const key=find('#checkKey').value==='0'?'A':'B'
 if(!valid)return show('invalid','Chữ ký không khớp với câu hiện tại và khóa '+key+'. Kiểm tra lại thông điệp và khóa.',true)
 const trusted=find('#trusted').checked
 show(trusted?'trusted':'valid','Chữ ký khớp với khóa '+key+'. '+(trusted?
  'Trong giả định đã đối chiếu nguồn khóa, cả hai điều kiện đều đạt.':'Chưa đủ căn cứ gắn khóa với người phát hành.'))
}
async function perform(fn){
 if(busy||signal.aborted)return
 const focus=document.activeElement
 busy=true;render()
 try{await fn()}catch{
  if(!signal.aborted)show('error','Web Crypto chưa hoàn thành thao tác. Hãy tạo lại khóa hoặc dùng trình duyệt hỗ trợ ECDSA P-256 và AES-GCM.',true)
 }finally{
  busy=false
  if(!signal.aborted){
   render()
   if(focus&&root.contains(focus)&&!focus.disabled)focus.focus({preventScroll:true})
  }
 }
}
function reset(){
 return perform(async()=>{
  keys=signature=packet=null
  valid=null
  find('#message').value=sample
  find('#checkKey').value='0'
  find('#trusted').checked=false
  show('creating','Đang tạo hai cặp khóa ký và một khóa mã hóa tạm thời…')
  const generated=await Promise.all([
   subtle.generateKey(signing,false,['sign','verify']),
   subtle.generateKey(signing,false,['sign','verify']),
   subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  ])
  if(signal.aborted)return
  keys=generated
  show('ready','Khóa tạm đã sẵn sàng. Khóa riêng và khóa AES không thể xuất qua Web Crypto.')
 })
}
function change(next){
 mode=next
 valid=null
 render()
 if(mode==='sign')verdict()
 else show('ready',packet?'Có một gói đã lưu trong phòng.':'Thử mã hóa cùng câu hai lần, rồi so hai IV.')
}
find('#message').oninput=()=>{
 valid=null
 find('#byteCount').textContent=bytes().length+' byte UTF-8'
 if(mode==='sign')show('ready',signature?'Thông điệp đã đổi. Xác minh lại với chữ ký cũ.':'Ký để tạo chữ ký cho thông điệp.')
 else show('ready','Ô nhập đã đổi. Chọn Mã hóa để tạo gói cho nội dung mới.')
}
find('#sampleMessage').onclick=()=>{find('#message').value=sample;find('#message').oninput()}
find('#signDemo').onclick=()=>change('sign')
find('#sealDemo').onclick=()=>change('seal')
find('#resetKeys').onclick=reset
find('#signMessage').onclick=()=>perform(async()=>{
 signature=await subtle.sign(verification,keys[0].privateKey,bytes())
 if(signal.aborted)return
 valid=null
 show('signed','Đã ký bằng khóa riêng A. Chọn khóa công khai rồi xác minh.')
})
find('#checkKey').onchange=()=>{valid=null;find('#trusted').checked=false;verdict()}
find('#trusted').onchange=verdict
find('#verifyMessage').onclick=()=>perform(async()=>{
 valid=await subtle.verify(verification,keys[+find('#checkKey').value].publicKey,signature,bytes())
 if(!signal.aborted)verdict()
})
find('#seal').onclick=()=>perform(async()=>{
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const data=await subtle.encrypt({name:'AES-GCM',iv,tagLength:128},keys[2],bytes())
 if(signal.aborted)return
 packet={iv,data}
 show('sealed','Đã tạo gói mới. Nhấn Giải mã để kiểm tra thẻ và đọc thông điệp.')
})
find('#unseal').onclick=()=>perform(async()=>{
 const clear=await subtle.decrypt({name:'AES-GCM',iv:packet.iv,tagLength:128},keys[2],packet.data)
 if(!signal.aborted)show('opened','Thẻ khớp. Thông điệp đã giải mã là “'+decoder.decode(clear)+'”.')
})
signal.addEventListener('abort',()=>{keys=signature=packet=null},{once:true})
reset()
