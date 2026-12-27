const {find,lesson,table,fmt}=api
const {dictionary,tokenize,search,counts,idf,compare,bleu}=vnText
const example={
 dictionary:'tin học, máy tính, khoa học, dữ liệu, học máy, xử lý',
 query:'học máy',
 documents:'Em học máy tính và tin học.\nHọc máy xử lý dữ liệu.\nEm học khoa học dữ liệu.',
 reference:'Em đi học về',candidate:'Em đi chơi về'
}
root.className='roomStack languageRoom'
root.innerHTML=`<div class="roomRow between"><div class="roomButtons" role="group" aria-label="Bài thực hành">
 <button data-task="search" aria-pressed="true">Tìm văn bản</button>
 <button data-task="compare" aria-pressed="false">Chấm hai câu</button>
 </div><button id="resetText">Dùng mẫu</button></div>
 <div class="roomGrid">
  <div class="roomStack">
   <div id="searchText" class="roomStack">
    <label>Truy vấn<input id="query" maxlength="250" autocomplete="off"></label>
    <label>Kho văn bản · mỗi dòng một tài liệu<textarea rows="5" id="documents" maxlength="4000" spellcheck="false"></textarea></label>
   </div>
   <div id="pairText" class="roomStack" hidden>
    <label>Câu tham chiếu<textarea rows="2" id="reference" maxlength="600" spellcheck="false"></textarea></label>
    <label>Câu cần chấm<textarea rows="2" id="candidate" maxlength="600" spellcheck="false"></textarea></label>
    <div class="roomButtons"><button id="omit">Thiếu một từ</button><button id="same">Hai câu giống nhau</button></div>
   </div>
   <div class="roomPaper roomStack">
    <label>Từ điển ghép tiếng<textarea rows="2" id="dictionary" maxlength="6000" spellcheck="false"></textarea></label>
    <label><input type="checkbox" id="joinTerms" checked>Dùng từ điển</label>
    <p class="roomHint">Ngăn cụm bằng dấu phẩy hoặc xuống dòng. Từ trái sang phải, ưu tiên cụm khớp dài nhất. Dấu câu chặn việc ghép từ.</p>
   </div>
   <small>Chỉ tính trong tab này. Mỗi lần dùng tối đa 12 tài liệu và 200 đơn vị mỗi câu khi chấm.</small>
  </div>
  <div class="roomStack">
   <p role="status" class="roomNote" id="textStatus"></p>
   <div id="textResult" class="roomStack"></div>
  </div>
 </div>`
let task='search'
const value=key=>find('#'+key).value
const show=n=>n==null?'Không xác định':fmt(n)
const percent=n=>n==null?'Không xác định':fmt(n*100)+'%'
function tokens(terms,q){
 const items=terms.map(t=>`<span class="${q?.has(t)?'match':''}">${esc(t)}</span>`).join('')
 return `<div class="wordTiles">${items||'<small>Không có từ</small>'}</div>`
}
function result(status,html,warn=false){
 const note=find('#textStatus')
 note.className=warn?'roomError':'roomNote'
 note.textContent=status
 find('#textResult').innerHTML=html
}
function lookup(split){
 const lines=value('documents').split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
 if(lines.length>12)return result('Kho có '+lines.length+' tài liệu. Hãy giữ lại tối đa 12 dòng.','',true)
 if(!lines.length)return result('Nhập ít nhất một dòng cho kho văn bản.','',true)
 const docs=lines.map(split),query=split(value('query'))
 const {df,q,results}=search(docs,query)
 const words=Array.from(counts(query),([k,n])=>[k,n,df.get(k)||0,df.has(k)?fmt(idf(docs.length,df.get(k))):'—',df.has(k)?fmt(q.get(k)):'—'])
 const status=!query.length?'Nhập từ khóa để so điểm tìm kiếm.':!q.size?'Truy vấn không có từ nào trong kho. Véc-tơ bằng 0 nên không xác định được cosine.':
  `${query.length} đơn vị trong truy vấn. Điểm cao nhất thuộc tài liệu ${results[0].i+1} · ${show(results[0].score)}.`
 result(status,`<div class="roomStack roomPaper">
  <h3>Truy vấn đã tách</h3>${tokens(query,q)}
  ${words.length?table('Trọng số của truy vấn',['Từ','TF','df','IDF','TF × IDF'],words):''}
  <small>TF là số lần xuất hiện. IDF = 1 + ln((${docs.length} + 1)/(df + 1)). Chỉ tính các từ có trong kho. Dấu gạch dưới nối các tiếng cùng một từ.</small>
  </div><div class="roomPaper roomStack">
  <h3>Xếp hạng bằng cosine</h3>
  ${results.map(({i,score})=>`<div><div class="roomRow between"><b>Tài liệu ${i+1}</b><output data-rank="${i}">${show(score)}</output></div>
   <div class="wordBar" aria-hidden="true"><i style="width:${100*(score||0)}%"></i></div>${tokens(docs[i],q)}</div>`).join('')}
  <small>Từ có nền đậm xuất hiện trong truy vấn. Cosine đo góc giữa hai véc-tơ TF–IDF. Khi bằng điểm, giữ thứ tự nhập.</small>
  </div>${lesson(655)}${lesson(660)}${lesson(661)}`,!q.size)
}
function score(split){
 const ref=split(value('reference')),hyp=split(value('candidate'))
 const r=ref.length,c=hyp.length
 if(Math.max(r,c)>200)return result('Một câu vượt 200 đơn vị. Hãy rút ngắn câu để xem từng thao tác.','',true)
 const {ops,common,wer,rouge,edits}=compare(ref,hyp)
 const {parts,bp,score}=bleu(ref,hyp)
 const names={'=':'Đúng',S:'Thay',D:'Thiếu',I:'Thêm'}
 const n=key=>ops.filter(o=>o[0]===key).length
 const report=!r?'Thiếu câu tham chiếu. WER và BLEU-2 cần một câu tham chiếu có từ.':
  `${r} đơn vị tham chiếu, ${c} đơn vị đầu ra. ${edits} lỗi, gồm ${n('S')} thay, ${n('D')} thiếu và ${n('I')} thêm.`
 result(report,`<div class="roomStats">
  <div>BLEU-2<strong id="bleu">${show(score)}</strong></div>
  <div>ROUGE-L F1<strong id="rouge">${show(rouge)}</strong></div>
  <div>WER<strong id="wer">${percent(wer)}</strong></div>
  </div>
  <div class="roomPaper roomStack"><h3>Căn chỉnh tối thiểu cho WER</h3>
   ${ops.length?table('Đối chiếu theo thứ tự',['Tham chiếu','Đầu ra','Thao tác'],ops.map(([op,a,b])=>[a||'—',b||'—',names[op]])):'<p>Hai câu đều rỗng.</p>'}
   <p>${r?`WER = ${edits}/${r} = ${percent(wer)}. Khi có nhiều từ thêm, tỉ lệ có thể vượt 100%.`:'Không có mẫu số để tính WER.'}</p>
   <p>${r+c?`Dãy con chung dài nhất có ${common} đơn vị. ROUGE-L F1 = 2 × ${common}/(${r} + ${c}) ≈ ${show(rouge)}.`:'ROUGE-L F1 không xác định khi cả hai câu rỗng.'}</p>
   <p>BLEU-2 cho một câu dùng số lần khớp có chặn theo tham chiếu, không làm trơn. ${parts.map(({hit,total},i)=>`p${i+1} = ${total?hit+'/'+total:'không xác định'}.`).join(' ')}
   ${score==null?'Cần ít nhất hai đơn vị đầu ra và một đơn vị tham chiếu.':`Phạt độ ngắn BP ≈ ${fmt(bp)}. BP × √(p1 × p2) ≈ ${show(score)}.`}</p>
   <small>Đã chuẩn hóa Unicode NFC, chuyển về chữ thường và bỏ dấu câu. Điểm dựa trên đơn vị tách được, chưa đánh giá đúng nghĩa hay độ tin cậy.</small>
  </div>${lesson(674)}${lesson(675)}${lesson(677)}`,!r)
}
function compute(){
 const d=find('#joinTerms').checked?dictionary(value('dictionary')):null
 const split=s=>tokenize(s,d)
 if(task==='search')lookup(split)
 else score(split)
}
function reset(){
 for(const [key,v] of Object.entries(example))find('#'+key).value=v
 find('#joinTerms').checked=true
 compute()
}
for(const btn of root.querySelectorAll('[data-task]'))btn.onclick=()=>{
 task=btn.dataset.task
 for(const el of root.querySelectorAll('[data-task]'))el.setAttribute('aria-pressed',el===btn)
 find('#pairText').hidden=task==='search'
 find('#searchText').hidden=task!=='search'
 compute()
}
root.oninput=compute
find('#resetText').onclick=reset
find('#same').onclick=()=>{find('#candidate').value=value('reference');compute()}
find('#omit').onclick=()=>{
 find('#reference').value=example.reference
 find('#candidate').value='Em học về'
 compute()
}
reset()
