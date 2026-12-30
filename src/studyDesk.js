// The front cover is a real destination. Merely visiting it must never count
// as opening a lesson, or cause a lesson pack or the 3D library to download.
function continueLearning(){
 const {last,lastPath}=prefs
 if(!lessons[last])return
 quickCourse=lastPath==='intro'?chapterOf[last]:-1
 go(last,true,trackBySlug(lastPath)||null)
}
function fillStart(){
 const first=guides[0].path[0][0],last=prefs.last
 const returning=!!lessons[last]
 update('bookSize',total+' bài · '+subjects.length+' chương · '+tracks.length+' phòng thực hành')
 update('welcome',returning?'Học tiếp từ đâu?':'Bắt đầu học')
 update('startHint',returning?'Mở lại bài gần nhất hoặc chọn một bài mới.':'Dự đoán kết quả, chạy mô phỏng từng bước rồi thử đổi dữ liệu.')
 $('continueBook').hidden=!returning
 const path=prefs.lastPath==='intro'?'Nhập môn':trackBySlug(prefs.lastPath)?.short
 update('lastLabel',returning?[path,lessons[last].title,'Mã bài '+last].filter(Boolean).join(' · '):'')
 update('beginLabel',guides[0].path.length+' bài nhập môn · '+lessons[first].title)
 $('continueBook').onclick=continueLearning
 $('beginBook').onclick=()=>{quickCourse=0;go(first)}
 // A learner may change their mind while a cold lesson is downloading.
 // Opening a menu on the cover also cancels that pending navigation.
 function menu(show){
  request++
  quickCourse=-1
  update('tip','')
  show()
 }
 $('findLesson').onclick=()=>menu(()=>{toc(0);content.querySelector('.search').focus()})
 $('startPaths').onclick=()=>menu(()=>showRoadmap(-1,false))
 $('startTopics').onclick=()=>menu(()=>showTracks(false))
}
function showStart(){
 request++
 stopPlayback()
 document.querySelector('.turn')?.remove()
 mobileTurn?.cancel()
 document.querySelector('.shell').inert=true
 document.title='Tin học trực quan · Sách tương tác'
 update('tip','')
 quickCourse=-1
 fillStart()
 $('startBook').hidden=false
 window.scrollTo(0,0)
 if(L)$('bookTitle').focus({preventScroll:true})
}
function revealBook(){
 const fromStart=!$('startBook').hidden
 if(!L||fromStart){
  $('startBook').hidden=true
  document.querySelector('.shell').inert=false
  update('tip','')
 }
 return fromStart
}
function focusLesson(){
 document.title=L.title+' · Tin học trực quan'
 window.scrollTo(0,0)
 $('name').focus({preventScroll:true})
}

// The text reader, step-by-step trace and the input comparison all use
// the same units as the live figure. Exercises keep the unadorned answer.
function visibleStats(frame){
 const m=frame.measurement
 return m?[m.label+' · '+m.display]:frame.stats
}

// Keep the cells between steps. Only a changed label or value needs a
// replacement text node. The chart and the reader still share the units.
function updateStats(frame){
 const root=$('stats'),m=frame.measurement
 const count=m?1:frame.stats.length
 while(root.childElementCount>count)root.lastElementChild.remove()
 for(let i=0;i<count;i++){
  const text=m?'':String(frame.stats[i])
  const value=m?String(m.display):text.match(/[0-9]+(?:[,.][0-9]+)?(?:\/[0-9]+)?$/)?.[0]||''
  const label=m?m.label+' · ':text.slice(0,text.length-value.length)
  let cell=root.children[i]
  if(!cell){
   cell=document.createElement('span')
   cell.append(document.createTextNode(''),document.createElement('b'))
   root.append(cell)
  }
  if(cell.firstChild.data!==label)cell.firstChild.data=label
  if(cell.lastChild.textContent!==value)cell.lastChild.textContent=value
 }
}

// Reuse the exact listing used for stepping, including a learner's edited
// assembly program. Don't parse code as HTML or announce two live regions.
function currentInstruction(line){
 const text=currentCode()[line]?.trim()
 $('activeLine').hidden=!text
 if(!text)return
 update('lineNumber','Dòng '+(line+1))
 if($('instruction').textContent!==text){
  update('instruction',text)
  if(big.open)$('instruction').scrollLeft=0
 }
}
function bringModelIntoView(){
 if(big.open||!small.matches)return
 const r=$('graphic').getBoundingClientRect(),limit=$('playback').getBoundingClientRect().top
 if(r.top<0||$('activeLine').getBoundingClientRect().bottom>limit){
  $('graphic').scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'})
 }
}
