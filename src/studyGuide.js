// Both chapters share navigation and exercises. Study paths are shorter than the full course.
const guides={
 1:{path:osPath,terms:osTerms,hash:'#he-dieu-hanh-nhap-mon',intro:'Từ khi mở ứng dụng đến lúc đọc tệp, máy tính chia việc như thế nào?'},
 2:{path:netPath,terms:netTerms,hash:'#mang-nhap-mon',intro:'Từ lúc gõ địa chỉ đến khi nhận trang web, một gói tin đi qua những đâu?'}
}
for(const g of Object.values(guides)){
 const names=Object.keys(g.terms).sort((a,b)=>b.length-a.length)
 g.pattern=new RegExp('(?<![\\p{L}\\d])('+names.join('|')+')(?![\\p{L}\\d])','gu')
}
function studyPath(at=chapter){
 const {path,intro}=guides[at]
 const completed=path.filter(([id])=>prefs.passed.includes(id)).length
 dialog('Lộ trình '+path.length+' bài nhập môn','<p>'+intro+' Chọn một bài, thử trả lời rồi bấm <b>Từng bước</b>. Chạm vào từ gạch chân để xem nghĩa.</p>'+
 '<div class="routeCount">Đã trả lời đúng '+completed+' / '+path.length+' câu dự đoán</div>'+
 path.map(([id,q],i)=>'<button class="routeItem" aria-current="'+(id===index)+'"><b>'+(prefs.passed.includes(id)?'✓':i+1)+'</b><span>'+esc(lessons[id].title)+'<small>'+esc(q)+'</small></span>'+icon('right')+'</button>').join('')+
 '<button class="fullCourse">Xem cả '+courses[at].length+' bài '+subjects[at]+' '+icon('book')+'</button>','path')
 all('.routeItem',content).forEach((b,i)=>b.onclick=()=>{panel.close();go(path[i][0])})
 content.querySelector('.fullCourse').onclick=()=>toc(at)
}
function afterQuiz(){
 const {path}=guides[chapter],i=path.findIndex(([id])=>id===index)
 const following=courses[chapter][courses[chapter].indexOf(index)+1]
 const next=i>=0?path[i+1]?.[0]:following
 content.insertAdjacentHTML('beforeend','<button class="continueNet">'+(next?(i>=0?'Nhập môn · ':'Bài tiếp · ')+esc(lessons[next].title):'Xem lại lộ trình')+icon('right')+'</button>')
 content.lastChild.onclick=()=>{if(!next)return studyPath();panel.close();go(next)}
 if(following&&following!==next){
  content.insertAdjacentHTML('beforeend','<button class="continueCourse">Theo mục lục · '+esc(lessons[following].title)+icon('right')+'</button>')
  content.lastChild.onclick=()=>{panel.close();go(following)}
 }
}
function guidedText(){
 const {pattern}=guides[chapter],seen=new Set()
 return s=>esc(s).replace(pattern,word=>{
  if(seen.has(word))return word
  seen.add(word)
  return '<button class="term" aria-label="Giải thích '+word+'">'+word+'</button>'
 })
}
function guidedTrial(article){
 const [key,v,hint]=L.trial||netTry[index],p=L.params.find(a=>a.name===key)
 article.insertAdjacentHTML('beforeend','<section class="netTrial"><h4>Thử một thay đổi</h4><p>'+esc(hint)+'</p>'+
 '<button class="primary">Thử với '+esc(p.label)+' · '+esc(p.options?.[v]??v)+' '+icon('play')+'</button>'+
 '<small>Thay một thông số từ bộ dữ liệu mẫu. Dùng Từng bước để theo dõi, hoặc bấm số bước để đối chiếu kết quả.</small></section>')
 article.querySelector('.netTrial button').onclick=()=>{
  panel.close()
  const sample=Object.fromEntries(L.params.map(p=>[p.name,p.value]))
  studio.tools.set({...sample,[key]:v})
  $('next').focus({preventScroll:true})
  if(small.matches&&!big.open)$('lab').scrollIntoView()
 }
}
function termDialog(word=''){
 const {terms,pattern}=guides[chapter]
 dialog('Tra thuật ngữ · '+subjects[chapter],'<input type="search" class="search" placeholder="Tìm tên hoặc ý nghĩa…" aria-label="Tìm thuật ngữ"><dl></dl>','lexicon')
 const list=content.querySelector('dl'),field=content.querySelector('input')
 const words=Object.keys(terms).sort((a,b)=>a.localeCompare(b))
 const local=new Set([L.title,L.intro,...L.steps,L.detail].join(' ').match(pattern))
 const show=()=>{
  const q=normalizeTitle(field.value)
  const matched=words.filter(t=>normalizeTitle(t+' '+terms[t]).includes(q))
  if(word&&q===normalizeTitle(word)){list.innerHTML='<dt>'+esc(word)+'</dt><dd>'+esc(terms[word])+'</dd>';return}
  const group=(title,entries)=>entries.length?'<h3>'+title+'</h3>'+entries.map(t=>'<dt>'+esc(t)+'</dt><dd>'+esc(terms[t])+'</dd>').join(''):''
  list.innerHTML=group('Trong bài này',matched.filter(t=>local.has(t)))+group('Thuật ngữ khác',matched.filter(t=>!local.has(t)))||'<p>Không tìm thấy thuật ngữ này.</p>'
 }
 field.oninput=show;field.value=word;show()
 if(word)field.select()
 else{
  content.insertAdjacentHTML('afterbegin','<button class="termsOpen">'+icon('left')+' Trở về lý thuyết</button>')
  content.firstChild.onclick=()=>study()
 }
}
