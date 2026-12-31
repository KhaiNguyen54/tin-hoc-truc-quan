// Study paths are shorter than the full course.
const guides={
 0:{path:archPath,hash:'#kien-truc-may-tinh-nhap-mon',intro:'Khi chạy một vòng lặp, CPU lấy lệnh ở đâu, tính gì và lưu kết quả vào đâu?' },
 1:{path:osPath,hash:'#he-dieu-hanh-nhap-mon',intro:'Từ khi mở ứng dụng đến lúc đọc tệp, máy tính chia việc như thế nào?'},
 2:{path:netPath,hash:'#mang-nhap-mon',intro:'Từ lúc gõ địa chỉ đến khi nhận trang web, một gói tin đi qua những đâu?'},
 3:{path:algoPath,hash:'#thuat-toan-nhap-mon',intro:'Làm thế nào biết một cách giải đúng và cần bao nhiêu thao tác?'},
 4:{path:aiPath,hash:'#ai-nhap-mon',intro:'Khi có nhiều lựa chọn và thông tin chưa đầy đủ, tác tử nên quyết định thế nào?'},
 5:{path:mlPath,hash:'#may-hoc-nhap-mon',intro:'Một dự đoán được học từ đâu và làm thế nào đánh giá trên dữ liệu mới?'},
 6:{path:dlPath,hash:'#hoc-sau-nhap-mon',intro:'Tín hiệu đi qua mạng thế nào và sai số giúp sửa từng trọng số ra sao?'}
}
extraChapters.forEach((c,i)=>guides[7+i]=c.guide)
let quickCourse=-1
const focusTerms=Object.create(null)
function registerTerms(at,terms,focus,projects){
 const g=guides[at]
 Object.assign(focusTerms,focus)
 g.terms=terms
 g.projects=projects
 // Recognize sentence-initial nouns without conflating case-sensitive acronyms.
 const entries=Object.keys(g.terms)
 g.lookup=new Map(entries.map(term=>[term,term]))
 for(const term of entries){
  if(term.toLowerCase()!==term)continue
  const capital=term[0].toUpperCase()+term.slice(1)
  if(!g.lookup.has(capital))g.lookup.set(capital,term)
 }
 const names=[...g.lookup.keys()].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))
 // Keep the leading boundary separate for browsers without lookbehind.
 g.pattern=new RegExp('(^|[^\\p{L}\\d])('+names.join('|')+')(?![\\p{L}\\d])','gu')
}
function studyPath(at=chapter){
 const {path,intro,hash}=guides[at]
 studyLink(hash)
 const completed=path.filter(([id])=>prefs.passed.includes(id)).length
 dialog('Lộ trình '+path.length+' bài nhập môn','<p>'+intro+' Chọn một bài, thử trả lời rồi bấm <b>Từng bước</b>. Chạm vào từ gạch chân để xem nghĩa.</p>'+
 '<div class="routeCount">Đã trả lời đúng '+completed+' / '+path.length+' câu dự đoán</div>'+
 (completed===path.length?'<button class="finishIntro">Thử sức với sắp xếp nổi bọt '+icon('right')+'</button>':'')+
 path.map(([id,q],i)=>'<button class="routeItem" aria-current="'+(id===index)+'"><b>'+(prefs.passed.includes(id)?'✓':i+1)+'</b><span>'+esc(lessons[id].title)+'<small>'+esc(q)+'</small></span>'+icon('right')+'</button>').join('')+
 '<button class="openCourseMap">Lộ trình từ cơ bản đến nâng cao '+icon('right')+'</button>'+
 '<button class="fullCourse">Xem cả '+courses[at].length+' bài '+subjects[at]+' '+icon('book')+'</button>','path')
 all('.routeItem',content).forEach((b,i)=>b.onclick=()=>{quickCourse=at;panel.close();go(path[i][0])})
 const finish=content.querySelector('.finishIntro')
 if(finish)finish.onclick=()=>{panel.close();location.hash='thu-suc-17'}
 content.querySelector('.openCourseMap').onclick=()=>showRoadmap(at)
 content.querySelector('.fullCourse').onclick=()=>toc(at)
}
function afterQuiz(){
 const {path}=guides[chapter],i=quickCourse===chapter?path.findIndex(([id])=>id===index):-1
 const following=courses[chapter][courses[chapter].indexOf(index)+1]
 const next=i>=0?path[i+1]?.[0]:following
 content.insertAdjacentHTML('beforeend','<button class="continueNet">'+(next?(i>=0?'Nhập môn · ':'Bài tiếp · ')+esc(lessons[next].title):'Xem lại lộ trình')+icon('right')+'</button>')
 content.lastChild.onclick=()=>{if(!next)return i>=0?studyPath():showRoadmap(chapter);panel.close();go(next)}
 if(following&&following!==next){
  content.insertAdjacentHTML('beforeend','<button class="continueCourse">Theo mục lục · '+esc(lessons[following].title)+icon('right')+'</button>')
  content.lastChild.onclick=()=>{quickCourse=-1;panel.close();go(following)}
 }
}
// Common words such as "chốt" can be verbs instead of technical terms.
function termFits(term,s,start,end,formula=false){
 if(term==='chốt')return [50,244,277].includes(index)
 if(term==='cầu')return !/yêu $/i.test(s.slice(0,start))
 if(term==='nhân')return !formula&&!/(nạn|nguyên|cá|tác) $/i.test(s.slice(0,start))&&!/^ (đôi|với|bản|số)/i.test(s.slice(end))
 if(term==='mẫu')return !/^ số/i.test(s.slice(end))
 return true
}
function guidedText(formula=false){
 const {pattern,lookup}=guides[chapter],seen=new Set()
 return s=>esc(s).replace(pattern,(match,prefix,word,offset,text)=>{
  const term=lookup.get(word)
  if(seen.has(term)||!termFits(term,text,offset+prefix.length,offset+match.length,formula))return match
  seen.add(term)
  const button='<button class="term" aria-label="Giải thích '+word+'">'+word+'</button>'
  // Short linked words keep their natural spacing next to punctuation.
  return prefix+(!formula&&word.length<=4?'<span class="shortWord" data-word="'+word+'">'+button+'</span>':button)
 })
}
function linkFormulaTerms(article){
 const box=article.querySelector('.formulaWords')
 if(!box)return
 const {lookup,terms}=guides[chapter]
 const buttons=all('.term',box)
 if(!buttons.length)return
 const meaning=box.appendChild(document.createElement('div'))
 meaning.className='wordMeaning'
 meaning.setAttribute('role','status')
 for(const button of buttons){
  button.setAttribute('aria-expanded','false')
  button.onclick=()=>{
   const term=lookup.get(button.textContent)
   const open=button.getAttribute('aria-expanded')!=='true'
   buttons.forEach(b=>b.setAttribute('aria-expanded',open&&b===button))
   meaning.textContent=open?term+' · '+terms[term]:''
  }
 }
}
function guidedTrial(article){
 const [key,v,hint,caption]=trialFor(index),p=L.params.find(a=>a.name===key)
 const choice=caption||p.label+' · '+(p.options?.[v]??String(v).replace(/^(\-?\d+)\./,'$1,'))
 article.insertAdjacentHTML('beforeend','<section class="netTrial"><h4>Thử một thay đổi</h4><p>'+esc(hint)+'</p>'+
 '<button class="primary">Thử với '+esc(choice)+' '+icon('play')+'</button>'+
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
 const {terms,pattern,lookup}=guides[chapter]
 word=lookup.get(word)||''
 dialog('Tra thuật ngữ · '+subjects[chapter],'<input type="search" class="search" placeholder="Tìm tên hoặc ý nghĩa…" aria-label="Tìm thuật ngữ" aria-controls="termResults"><span class="srOnly" id="termCount" role="status"></span><div id="termResults"></div>','lexicon')
 const list=$('termResults'),field=content.querySelector('input')
 const words=Object.keys(terms).sort((a,b)=>a.localeCompare(b,'vi'))
 const glossary=new Map(words.map(t=>[t,normalizeTitle(t+' '+terms[t])]))
 const notes=notebook(index)
 const key=focusTerms[index]
 const local=new Set(key?[key]:[])
 for(const s of [L.title,L.intro,...L.steps,L.detail,L.reading,notes.formula,...notes.steps,L.review.question,...L.review.solution.map(([,text])=>text),L.review.limit]){
  if(!s)continue
  for(const m of s.matchAll(pattern)){
   const term=lookup.get(m[2])
   if(termFits(term,s,m.index+m[1].length,m.index+m[0].length,s===L.reading))local.add(term)
  }
 }
 const show=()=>{
  const q=normalizeTitle(field.value)
  const exact=word&&q===normalizeTitle(word)
  const matched=exact?[word]:words.filter(t=>glossary.get(t).includes(q))
  if(key&&matched.includes(key)){
   matched.splice(matched.indexOf(key),1)
   matched.unshift(key)
  }
  update('termCount',matched.length+' thuật ngữ')
  const definitions=entries=>'<dl>'+entries.map(t=>'<dt>'+esc(t)+'</dt><dd>'+esc(terms[t])+'</dd>').join('')+'</dl>'
  const group=(title,entries)=>entries.length?'<h3>'+title+'</h3>'+definitions(entries):''
  list.innerHTML=exact?definitions(matched):
   group('Trong bài này',matched.filter(t=>local.has(t)))+group('Thuật ngữ khác',matched.filter(t=>!local.has(t)))||'<p>Không tìm thấy thuật ngữ này.</p>'
  panel.scrollTop=0
 }
 field.oninput=show;field.value=word;show()
 if(word)field.select()
 else{
  content.insertAdjacentHTML('afterbegin','<button class="termsOpen">'+icon('left')+' Trở về lý thuyết</button>')
  content.firstChild.onclick=()=>study()
 }
}

function addLessonComparison(article,anchor){
 const spec=chapter===0?archComparison(index,values):osComparison(index,values)
 if(!spec)return
 const {title,columns,items,inputs,note,metric}=spec
 const box=document.createElement('details')
 box.className='osBench'
 box.innerHTML='<summary>'+title+'</summary><div aria-live="polite"></div>'
 anchor.before(box)
 const body=box.lastChild
 box.ontoggle=async()=>{
  if(!box.open||body.querySelector('.benchRows'))return
  body.textContent='Đang tính…'
  try{await Promise.all(items.map(([id])=>loadLesson(id)))}catch{
   body.textContent='Chưa tải được mô phỏng. Đóng rồi mở bảng để thử lại.'
   return
  }
  if(!article.isConnected||!box.isConnected||!panel.open)return
  const results=items.map(([id,name,extra])=>{
   const l=lessons[id]
   const params=Object.fromEntries(l.params.map(p=>[p.name,extra?.[p.name]??inputs[p.name]??p.value]))
   const [detail,x,y]=metric(l.sim(params).at(-1).state)
   return {id,name,params,detail,x,y}
  })
  const maxima=['x','y'].map(k=>Math.max(1,...results.map(r=>r[k])))
  const meter=(x,k)=>'<span class="opMeter" style="--size:'+100*x/maxima[k]+'%">'+String(+x.toFixed(2)).replace('.',',')+'</span>'
  body.innerHTML='<p>'+esc(note)+'</p><p class="readHint">Chọn một hàng để xem kết quả trên mô hình 3D. Bấm bước trước để xem lại cách tính.</p>'+
   '<div class="benchRows"><div><b>'+(chapter===0?'Cấu hình':'Thuật toán')+'</b><b>'+columns[0]+'</b><b>'+columns[1]+'</b></div>'+
   results.map(r=>'<button><span>'+r.name+'<small>'+esc(r.detail)+'</small></span>'+meter(r.x,0)+meter(r.y,1)+'</button>').join('')+'</div>'
  all('button',body).forEach((b,i)=>b.onclick=async()=>{
   const {id,params}=results[i]
   panel.close()
   await go(id)
   if(index!==id)return
   studio.tools.set(params)
   studio.tools.jump(frames.length-1)
   if(small.matches&&!big.open)$('lab').scrollIntoView()
  })
 }
}
