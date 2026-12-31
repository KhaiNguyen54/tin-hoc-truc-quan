const $=id=>document.getElementById(id), all=(selector,root=document)=>[...root.querySelectorAll(selector)]
const icons={
 search:'M17 17l4 4M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0',
 topics:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM17.5 14v7M14 17.5h7',
 text:'M4 4h16v12H9l-5 4V4zM8 8h8M8 12h5',
 photo:'M3 4h18v16H3zM3 17l5-5 4 4 3-4 6 6M16 8a1.4 1.4 0 1 1-2.8 0A1.4 1.4 0 1 1 16 8',
 math:'M3 5h7M6.5 1.5v7M15 5h7M4 14l6 6M10 14l-6 6M15 15h7M15 19h7',
 data:'M4 5a8 3 0 1 0 16 0a8 3 0 1 0-16 0v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0',
 shield:'M12 2l8 3v6q0 6-8 11-8-5-8-11V5ZM8 11l3 3 5-5',
 move:'M12 2v20M8.5 5.5 12 2l3.5 3.5M8.5 18.5 12 22l3.5-3.5M2 12h20M5.5 8.5 2 12l3.5 3.5M18.5 8.5 22 12l-3.5 3.5',
 route:'M6 8a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z M18 21a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z M9 5.5h8a3.25 3.25 0 1 1 0 6.5H7a3.25 3.25 0 1 0 0 6.5h8',
 flask:'M9 3h6M10 3v6l-6 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V3M7 14h10M10 17h.1M14 18h.1',
 book:'M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2v15',
 muted:'M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6',
 audio:'M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8M18 5q7 7 0 14',
 expand:'M3 9V3h6m6 0h6v6M3 15v6h6m12-6v6h-6',
 settings:'M9 3 10 1.8h4L15 4l2 1 2.5-.3 2 3.6L20 10v4l1.5 1.7-2 3.6L17 19l-2 1-1 2.2h-4L9 20l-2-1-2.5.3-2-3.6L4 14v-4L2.5 8.3l2-3.6L7 5 9 4z M15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0',
 right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',close:'M5 5l14 14M5 19 19 5',
 mark:'M5 21V5Q5 3 7 3H17Q19 3 19 5V21L12 16Z',
 cube:'M12 2 2.5 7.4v10L12 22l9.5-4.6v-10zM2.5 7.4 12 12l9.5-4.6M12 12v10M7 5 16.5 10',
 bulb:'M9 18h6m-5 3h4M8.5 15.5C8 13 5 12.5 5 8.8a7 7 0 0 1 14 0c0 3.7-3 4.2-3.5 6.7zM10 8l2 2 2-2m-2 2v5',
 zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6.5 6.5M7 10h6m-3-3v6',
 reset:'M3 4v6h6M3 10a9 9 0 1 1 1.5 7',next:'M5 5l10 7L5 19Z M19 5v14',back:'M19 5 9 12l10 7Z M5 5v14',
 play:'M6 4 19 12 6 20Z',pause:'M6 5h3v14H6zM15 5h3v14h-3z',
 cpu:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 pc:'M2 4h20v13H2zM8 21h8m-4 0v-4M6 8l3 2-3 3m6 0h4',
 net:'M9 2h6v5H9zM2 17h6v5H2zM16 17h6v5h-6zM12 7v5M5 17v-5h14v5',
 bars:'M3 21h18M5 17v-6h2v6zM11 17V3h2v14zM17 17V7h2v10z',
 bot:'M5 7h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2V9q0-2 2-2z M12 7V3H9 M8 12v1m8-1v1m-6 4h4M1 12v3m22-3v3',
 chart:'M2 3v18h20M5 16l5-6 4 3 7-9m-5 0h5v5',
 deep:'M6 6l12 6-12 6V6m0-2a2 2 0 1 1-.01 0M18 10a2 2 0 1 1-.01 0M6 16a2 2 0 1 1-.01 0M18 4a2 2 0 1 1-.01 0M18 16a2 2 0 1 1-.01 0M8 6h8M8 18h8M18 8v2m0 4v2',
 shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.5',
 check:'M4 12l5 5L20 6'
}
function icon(id){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[id]+'" '+(['play','pause'].includes(id)?'style="fill:currentColor"':'')+'/></svg>'}
const subjects=['Kiến trúc máy tính và hợp ngữ','Hệ điều hành','Mạng máy tính','Thiết kế thuật toán','Trí tuệ nhân tạo','Máy học','Học sâu',...extraChapters.map(c=>c.name)]
const courses=Object.values(groupsByChapter).map(groups=>groups.flatMap(g=>g[1]).filter(i=>lessons[i]))
const order=courses.flat(),total=order.length
const graphicsFiles=/*three-url*/null
const termURLs=/*term-urls*/null
const chapterOf=[],pageOf=[]
courses.forEach((ids,at)=>ids.forEach(id=>chapterOf[id]=at))
order.forEach((id,i)=>pageOf[id]=i+1)
const number=id=>pageOf[id]??0
let studio
const symbol=['cpu','pc','net','bars','bot','chart','deep',...extraChapters.map(c=>c.symbol),'mark'],color=['#396b9b','#618d69','#c77d2c','#15726e','#815b97','#c55b44','#3e81a3',...extraChapters.map(c=>c.color),'#a0493a']
const pad=n=>String(n).padStart(2,'0'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const storeKey='tinhoc3d.v1'
let canStore=true,savedText=readPreferences()
const prefs=bookPreferences(savedText)
window.addEventListener('storage',e=>{if(e.key===storeKey||e.key===null)syncPreferences()})
window.addEventListener('pageshow',e=>{if(e.persisted)syncPreferences()})
const small=matchMedia('(max-width:940px)'),reduced=()=>prefs.reduced||matchMedia('(prefers-reduced-motion:reduce)').matches
let index=17,L,chapter,values,frames,pos=0,run=false,timer,spd=1,toastTimer,ac
// A step often changes only a number. Retain the text node so that a
// simple update doesn't invalidate styles on the surrounding book.
function setText(el,text){
 const node=el.firstChild
 if(text&&node?.nodeType===3&&!node.nextSibling){
  if(node.data!==text)node.data=text
 }else if(node||text)el.textContent=text
}
function update(id,msg){setText($(id),String(msg))}
function toast(msg){clearTimeout(toastTimer);update('tip',msg);toastTimer=setTimeout(()=>update('tip',''),2800)}
function ping(hz=490){if(!prefs.voice)return
 try{ac=ac||new AudioContext();if(ac.state==='suspended')ac.resume()
 const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=hz;o.connect(g);g.connect(ac.destination);g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.13);o.start();o.stop(ac.currentTime+.15)}catch{}}
function label(el,t){el.title=t;el.setAttribute('aria-label',t)}
all('[data-i]').forEach(b=>{b.insertAdjacentHTML('afterbegin',icon(b.dataset.i));if(b.title)label(b,b.title)})
function setPrefs(){
 document.body.classList.toggle('large',prefs.large)
 document.body.classList.toggle('reduced',prefs.reduced)
 document.body.classList.toggle('opaque',prefs.opaque)
 document.body.classList.toggle('scrollScene',prefs.scrollScene)
 studio?.quality()
 if($('quality'))updateQuality()
 $('sound').innerHTML=icon(prefs.voice?'audio':'muted')
 $('sound').setAttribute('aria-pressed',prefs.voice)
 $('sound').title=prefs.voice?'Tắt âm thanh':'Bật âm thanh'
 $('sound').setAttribute('aria-label','Âm thanh khi thao tác')
}
$('sound').onclick=()=>{prefs.voice=!prefs.voice;save();setPrefs();ping()}
$('expand').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('Trình duyệt chặn toàn màn hình. Hãy mở tệp HTML trong thẻ riêng.')}}
document.onfullscreenchange=()=>label($('expand'),document.fullscreenElement?'Thoát toàn màn hình':'Toàn màn hình')
const panel=$('panel'),content=$('content'),big=$('big')
if(window.ResizeObserver)new ResizeObserver(([entry])=>{
 const h=entry.target.offsetHeight
 if(h)panel.style.setProperty('--headerHeight',h+'px')
}).observe(panel.querySelector('.dialogHeader'))
function dialog(title,html,kind=''){
 stopPlayback();panel.className=kind;update('panelTitle',title);content.innerHTML=html
 if(!panel.open)panel.showModal()
 else if(!panel.contains(document.activeElement))$('close').focus({preventScroll:true})
 panel.scrollTop=0
}
$('close').onclick=()=>panel.close()
for(const d of [panel,big])d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})
function updateQuality(){
 $('quality').value=prefs.quality
 if(L?.flat&&!labOpened){
  update('qualityHint','Bài này dùng hình 2D. Tùy chọn sẽ áp dụng khi chuyển sang cảnh 3D.')
  return
 }
 const s=studio?.status()
 update('qualityHint',s?('Đang dùng '+(s.lightMode?'chế độ nhẹ':'chế độ chi tiết')+' · '+(s.webgl?'WebGL':'CPU')+'. '+
  (s.losses?'Đã mất kết nối đồ họa '+s.losses+' lần. ':'')+
  (s.lightMode?'Giảm độ phân giải, bỏ bóng đổ và chuyển động giữa các bước.':'Chọn Nhẹ nếu thao tác bị giật hoặc máy nóng.')):'Chọn Nhẹ nếu thao tác bị giật hoặc máy nóng.')
}
$('prefs').onclick=()=>{
 dialog('Tùy chỉnh sách','<label>Chữ lớn hơn<input type="checkbox" id="bigger"></label><label>Giảm chuyển động<input type="checkbox" id="reduce"></label><label>Giảm độ trong suốt<input type="checkbox" id="opaque"></label><label>Âm thanh khi thao tác<input type="checkbox" id="listen"></label><hr><p>Nhấn ← hoặc → để lật trang, phím cách để chạy hoặc dừng. Nhấn dải ruy băng để lưu bài vào mục lục.</p><p>Dấu trang và kết quả dự đoán được lưu trên trình duyệt khi thiết bị cho phép.</p>')
 content.querySelector('hr').insertAdjacentHTML('beforebegin','<label>Luôn mở phần đọc công thức bằng lời<input type="checkbox" id="readWords"></label><label>Nhớ bước và góc nhìn khi tải lại tab<input type="checkbox" id="resumeStep"></label><label>Cuộn trang khi vuốt trên mô hình<input type="checkbox" id="scrollScene" aria-describedby="scrollHint"></label><p class="settingHint" id="scrollHint">Khi bật, hãy dùng nút bốn mũi tên để xoay và dịch. Bạn vẫn có thể chạm vào vật thể.</p><label>Đồ họa 3D<select id="quality" aria-describedby="qualityHint"><option value="auto">Tự động</option><option value="light">Nhẹ</option><option value="detail">Chi tiết</option></select></label><p class="settingHint" id="qualityHint" role="status"></p>')
 $('quality').onchange=e=>{prefs.quality=e.target.value;save();setPrefs()}
 updateQuality()
 for(let [id,key] of [['bigger','large'],['reduce','reduced'],['opaque','opaque'],['listen','voice'],['readWords','words'],['resumeStep','resume'],['scrollScene','scrollScene']]){
 $(id).dataset.pref=key;$(id).checked=prefs[key];$(id).onchange=e=>{prefs[key]=e.target.checked;save();setPrefs();if(key==='resume')saveResume();if(key==='large'||key==='reduced')draw();ping()}
 }
 addProgressTools();noteLibrary()
}
$('more').onclick=()=>study()
$('challenge').onclick=()=>{$('challenge').focus({preventScroll:true});openReview()}
$('counter').onclick=()=>study(L.complexity?3:groupsByChapter[chapter]?2:1)
const normalizeTitle=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim().replace(/\s+/g,' ')
// Most deep links never search. The lab and the contents share one index.
let normalizedCatalog
function lessonSearch(){
 return normalizedCatalog??=new Map(order.map(id=>{
  const {title,family,alias}=lessons[id]
  return [id,normalizeTitle([title,family,subjects[chapterOf[id]],alias].join(' '))]
 }))
}
function matchesFor(q){
 if(q==='os')return courses[1]
 if(q==='ai')return courses[4]
 if(q==='sort')return sortIds
 const catalog=lessonSearch(),words=q.split(' '),exact=[],related=[]
 for(const id of order){
  const text=catalog.get(id)
  if(text.includes(q))exact.push(id)
  else if(words.length>1&&words.every(w=>text.includes(w)))related.push(id)
 }
 return exact.concat(related)
}
function toc(at=chapter,selected=false){
 const saved=at===subjects.length
 const ids=saved?order.filter(id=>prefs.marks.includes(id)):courses[at]
 const prompt='Tìm trong '+total+' bài'
 dialog('Mục lục · '+total+' bài',`<div class="subjects">
  <div class="bookSearch">${icon('search')}
   <input type="search" class="search" aria-label="${prompt}" placeholder="Tên bài hoặc #bai-17" maxlength="600" aria-controls="tocResults" enterkeyhint="search">
   <button id="clearSearch" hidden aria-label="Xóa tìm kiếm" title="Xóa tìm kiếm">${icon('close')}</button>
  </div>
 </div><div class="lessons">
  <h3 id="tocHeading" tabindex="-1" aria-live="polite" aria-atomic="true"></h3>
  <div id="tocResults" role="region" aria-labelledby="tocHeading"></div>
 </div>`,'toc')
 const buttons=content.firstChild,list=$('tocResults')
 const search=buttons.querySelector('.search'),clear=$('clearSearch')
 buttons.insertAdjacentHTML('beforeend',[...subjects,'Đã đánh dấu'].map((s,c)=>
  `<button class="tocBtn" aria-current="${at===c}"><i style="background:${color[c]}">${icon(symbol[c])}</i>${s}</button>`
 ).join(''))
 all('.tocBtn',buttons).forEach((b,n)=>b.onclick=()=>toc(n,true))
 if(guides[at]){
  const start=document.createElement('button')
  start.className='routeShortcut'
  start.innerHTML=icon('route')+'<span>Lộ trình<span class="longLabel"> từ cơ bản đến nâng cao</span></span>'
  start.onclick=()=>showRoadmap(at);buttons.append(start)
 }
 const moreTracks=document.createElement('button')
 moreTracks.innerHTML=icon('topics')+'<span>Chuyên đề<span class="longLabel"> & thực hành</span></span>'
 moreTracks.className='topicShortcut'
 moreTracks.onclick=()=>showTracks();buttons.append(moreTracks)
 let sel
 if(groupsByChapter[at]){
  sel=document.createElement('select')
  sel.className='groupSelect';sel.setAttribute('aria-label','Chuyển nhóm bài học')
  sel.innerHTML='<option value="">Đến nhóm bài học…</option>'+groupsByChapter[at].map(([name],i)=>'<option value="'+i+'">'+esc(name)+'</option>').join('')
  buttons.append(sel)
  sel.onchange=()=>{
   if(search.value){search.value='';render()}
   const h=all('h4',list)[+sel.value]
   list.scrollTop=sel.value&&h?h.offsetTop-8:0
   if(small.matches)$('tocHeading').scrollIntoView({block:'start'})
  }
 }
 // Keep the input and its keyboard in place. One listener serves all rows,
 // even when the first character matches almost the entire catalog.
 function render(){
  const q=normalizeTitle(search.value)
  // Stable IDs differ from the printed sequence. Accept the same anchors as
  // the offline catalog, as well as a pasted link copied from an exercise.
  const link=q.replace(/^https?:\/\/[^#]*#/,'#').match(/^(#?bai-|#?thu-suc-|#)(\d+)$/)
  const id=link&&Number(link[2]),review=link?.[1].endsWith('thu-suc-')
  const items=link?(lessons[id]?[id]:[]):q?matchesFor(q):ids
  panel.classList.toggle('searching',!!q)
  if(q&&sel)sel.value=''
  clear.hidden=!search.value
  update('tocHeading',q?items.length+' kết quả':saved?'Bài đã lưu':'Chương '+pad(at+1)+' · '+items.length+' bài')
  list.innerHTML=items.map((id,i)=>{
   const {family,title}=lessons[id],n=number(id)
   const heading=!q&&family&&family!==lessons[items[i-1]]?.family?'<h4>'+esc(family)+'</h4>':''
   const done=!q&&prefs.passed.includes(id)?'<i title="Đã trả lời đúng">✓</i>':''
   const pages=q?'<small>Mã bài '+id+'</small>':'<small>'+pad(n*2-1)+'–'+pad(n*2)+'</small>'
   return heading+`<button class="tocBtn" data-open="${id}"${review?' data-review':''} aria-current="${$('startBook').hidden&&id===index}"><span>${pad(n)}</span>${review?'Thử sức · ':''}${esc(title)}${done}${pages}</button>`
  }).join('')
  if(!items.length)list.innerHTML=q?
   '<p>Thử một từ khóa ngắn hơn hoặc tìm theo tên thuật toán.</p><button class="tocBtn" data-lab>Thử mô phỏng trong Phòng AI</button>':
   '<p>Nhấn dải ruy băng đỏ trên trang sách để lưu bài ở đây.</p>'
  const current=!q&&at===chapter&&list.querySelector('[aria-current=true]')
  list.scrollTop=current?Math.max(0,current.offsetTop-48):0
  if(small.matches)panel.scrollTop=0
 }
 list.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  // Let openRoute close the table of contents. Closing it before hashchange
  // could remove a challenge hash when it points to the current lesson.
  if(b.hasAttribute('data-lab')){labQuery=search.value.slice(0,600);location.hash='phong-ai'}
  else if(b.hasAttribute('data-review')){
   const hash='#thu-suc-'+b.dataset.open
   if(location.hash===hash)openRoute();else location.hash=hash
  }else{quickCourse=-1;panel.close();go(Number(b.dataset.open))}
 }
 search.oninput=render
 clear.onclick=()=>{search.value='';render();search.focus()}
 search.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Escape'&&search.value){e.preventDefault();clear.click()}
  if(e.key==='ArrowDown'||e.key==='Enter'){
   e.preventDefault()
   const first=list.querySelector('button')
   if(e.key==='Enter'&&list.querySelectorAll('[data-open]').length===1)first.click()
   else first?.focus()
  }
 }
 render()
 if(selected){
  const target=small.matches?$('tocHeading'):buttons.querySelector('[aria-current=true]')
  target.focus({preventScroll:true})
  target.scrollIntoView({block:small.matches?'start':'nearest'})
 }
}
$('menu').onclick=()=>toc()
$('topics').onclick=()=>showTracks()
$('paths').onclick=()=>showRoadmap()
function rememberLesson(){
 const path=activeTrack?.slug??(quickCourse===chapter?'intro':null)
 if(!L||prefs.last===index&&prefs.recent[chapter]===index&&prefs.lastPath===path)return
 prefs.lastPath=path
 prefs.recent[chapter]=prefs.last=index;save()
}
function isStudyLink(hash){
 return hash==='#lo-trinh'||hash==='#chuyen-de'||tracks.some(t=>trackHash(t)===hash)||courseRoutes.some((_,i)=>courseHash(i)===hash||guides[i].hash===hash)
}
function studyLink(hash){
 if(location.hash===hash)return
 try{history[isStudyLink(location.hash)?'replaceState':'pushState'](null,'',hash)}catch{}
}
function leaveMap(){
 if(!$('startBook').hidden&&isStudyLink(location.hash)){
  try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
 }else if(L&&isStudyLink(location.hash)){
  try{history.replaceState(routeState(),'',lessonHash(index,activeTrack))}catch{}
 }
}
panel.addEventListener('close',()=>{
 if(panel.open)return
 leaveMap()
 if(panel.classList.contains('challengeDialog')&&location.hash==='#thu-suc-'+index){
  try{history.replaceState(routeState(),'',lessonHash(index,activeTrack))}catch{}
 }
 // Object handlers can retain the old frame and its meshes after navigation.
 if(panel.classList.contains('sceneDialog'))content.replaceChildren()
})
function updateMark(){
 const marked=prefs.marks.includes(index);$('mark').setAttribute('aria-pressed',marked)
 label($('mark'),marked?'Bỏ đánh dấu':'Đánh dấu bài')
}
$('mark').onclick=()=>{
 let m=prefs.marks,k=m.indexOf(index)
 if(k<0)m.push(index);else m.splice(k,1)
 updateMark();const saved=save();toast(!saved?'Thay đổi chỉ lưu ở tab này. Tải tiến độ trong Tùy chỉnh.':k<0?'Đã lưu vào Mục lục → Đã đánh dấu':'Đã bỏ đánh dấu');ping()
}
$('tabs').innerHTML=subjects.map((s,i)=>'<button style="--tab:'+color[i]+'" aria-label="'+s+'" title="'+s+'">'+icon(symbol[i])+'</button>').join('')
all('#tabs button').forEach((b,i)=>b.onclick=()=>i===chapter?toc(i):go(courses[i][0]))
$('editRV').onclick=()=>L.edit?.()
let printedCode
function currentCode(){return frames[0].program?.lines||frames[0].listing||L.code}
function renderCode(code){
 printedCode=code
 const visited=L.edit?new Set(frames.slice(1).map(f=>f.line)):null
 $('code').innerHTML=code.map((s,i)=>{
  let text=esc(s)
  if(visited?.has(i))text='<button data-line="'+i+'" title="Tới lần thực thi tiếp theo của dòng này">'+text+'</button>'
  else if(!visited)text=text.replace(/\b(for|in|while|def|if|else|return|and|or|not|then|end)\b/g,'<strong>$1</strong>').replace(/\b(range|len|abs|min|max|sum)\b/g,'<em>$1</em>')
  return '<div data-n="'+(i+1)+'">'+text+'</div>'
 }).join('')
 if(big.open)$('labCode').innerHTML=$('code').innerHTML
}
// The same source line can appear many times in a loop or recursive call.
for(const block of [$('code'),$('labCode')])block.onclick=e=>{
 const button=e.target.closest('button[data-line]')
 if(!button||!L.edit)return
 const line=+button.dataset.line
 const next=frames.findIndex((f,i)=>i>pos&&f.line===line)
 const step=next<0?frames.findIndex((f,i)=>i>0&&f.line===line):next
 if(step<=0)return
 studio.tools.jump(step)
 if(small.matches&&!big.open)toast('Bước '+step+' · '+frames[step].msg)
}
function highlightCode(block,line){
 const active=block.children[line]
 const old=block.querySelector('.lit')
 if(old!==active){
  old?.classList.remove('lit')
  active?.classList.add('lit')
 }
 if(L.edit||block.id==='labCode'&&!small.matches)revealLine(block)
}
function revealLine(block){
 const active=block.querySelector('.lit')
 if(!active||block.scrollHeight<=block.clientHeight)return
 const y=active.getBoundingClientRect().top-block.getBoundingClientRect().top
 if(y<0||y+active.offsetHeight>block.clientHeight)block.scrollTop+=y-block.clientHeight/2
}
function renderLesson(){
 reviewReturn=null
 if(!$('viewPad').hidden)viewPad(false)
 update('viewStatus','')
 L=lessons[index];useStudio(L.flat);chapter=chapterOf[index]
 $('more').firstChild.textContent=groupsByChapter[chapter]?'Lý thuyết & tính tay ':'Đọc sâu hơn '
 updateMark()
 all('#tabs button').forEach((b,i)=>b.setAttribute('aria-current',i===chapter))
 update('subjectName',subjects[chapter])
 $('subjectName').style.setProperty('--subject',color[chapter])
 $('chapter').innerHTML='Chương '+pad(chapter+1)+' <span>◆</span> <span class="chapterName">'+esc(subjects[chapter])+'</span><span class="chapterId">Mã bài '+index+'</span>'
 $('lesson').classList.toggle('dense',[6,8,9,13,22,23,24,25,35].includes(index)||chapter===0||index>=36);$('lesson').classList.toggle('roomy',[10,11,15,16,17,18,20,21,27,28,32].includes(index));$('name').classList.toggle('long',L.title.length>=26);update('name',L.title);document.title=L.title+' · Tin học trực quan'
 const text=guides[chapter]?guidedText():esc
 if(guides[chapter]){
  $('chapter').innerHTML+=' <button class="routeOpen">Nhập môn 7 bài '+icon('right')+'</button>'
  $('chapter').querySelector('.routeOpen').onclick=()=>studyPath()
 }
 $('intro').innerHTML=text(L.intro);$('steps').innerHTML=L.steps.map(s=>'<li>'+text(s)+'</li>').join('')
 all('#lesson .term').forEach(b=>b.onclick=()=>termDialog(b.textContent))
 $('editRV').hidden=!L.edit
 $('lab').classList.toggle('spatialLesson',index>576&&!L.flat)
 const [q,choices,correct,why]=L.quiz
 update('question',q)
 $('choices').className=choices.some(z=>z.length>28)?'stacked':''
 $('choices').innerHTML=choices.map((c,j)=>'<button><b>'+String.fromCharCode(65+j)+'.</b>'+esc(c)+'</button>').join('')
 all('#choices button').forEach((b,i)=>b.onclick=()=>{
 const ok=i===correct
 b.className=ok?'good':'bad';ping(ok?710:245)
 if(ok&&!prefs.passed.includes(index)){prefs.passed.push(index);save()}
 dialog(ok?'Chính xác!':'Cùng xem lại','<p>'+esc(q)+'</p><p><b>'+String.fromCharCode(65+correct)+'. '+esc(choices[correct])+'</b></p><p>'+esc(why)+'</p><button class="primary" id="try">Trở về bài học</button>')
 $('try').onclick=()=>panel.close()
 const observe=document.createElement('button')
 observe.className='observeStep'
 observe.textContent='Kiểm tra trên mô hình'
 observe.onclick=()=>{panel.close();$('jump').click()}
 $('try').after(observe)
 if(ok&&activeTrack)trackQuiz()
 else if(ok&&guides[chapter])afterQuiz()
 addQuestion(content)
 })
 update('num1',pad(number(index)*2-1));update('num2',pad(number(index)*2))
 update('smallChapter','Bài '+pad(number(index))+'  ·  Mã bài '+index+'  ·  '+L.title)
 update('figure','Hình '+(chapter+1)+'.'+(courses[chapter].indexOf(index)+1)+'  ·  '+L.title)
 updateJourney()
 const snapshot=resumeData;resumeData=null
 const resumed=restoreResume(snapshot)
 const stored=studyStates.get(lessonHash(index,activeTrack))
 if(!resumed&&!restoreResume(stored,true))defaults()
}
function defaults(){values=Object.fromEntries(L.params.map(p=>[p.name,p.value]));inputs();calc()}
let pendingInput=0
function parameterFields(numbers=false){
 return L.params.filter(p=>!p.hidden).map(p=>{
 let input
 if(p.options)input='<select name="'+p.name+'">'+p.options.map((v,i)=>'<option value="'+i+'" '+(i===values[p.name]?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'
 else if(p.pattern)input='<input type="text" required name="'+p.name+'" title="'+esc(p.hint)+'" value="'+esc(values[p.name])+'">'
 else if(!numbers&&(p.slider||[5,7,27,28,29,31,32,33,34].includes(index)))input='<input type="range" name="'+p.name+'" min="'+p.min+'" max="'+p.max+'" step="'+(p.step||1)+'" value="'+values[p.name]+'"><output aria-hidden="true">'+String(values[p.name]).replace('.',',')+'</output>'
 else input='<input type="number" required name="'+p.name+'" min="'+p.min+'" max="'+p.max+'" step="'+(p.step||1)+'" value="'+values[p.name]+'">'
 return '<label>'+esc(p.label)+input+'</label>'
 }).join('')
}
function inputs(){
 cancelAnimationFrame(pendingInput)
 const form=$('params')
 form.innerHTML=parameterFields()+(L.params.some(p=>p.pattern)?'<button type="submit">Nạp</button><button type="button" aria-label="Dãy ngẫu nhiên" title="Dãy ngẫu nhiên" id="random">'+icon('shuffle')+'</button>':'')
 for(const input of all('input[type=range]',form))input.setAttribute('aria-valuetext',spokenMath(input.value))
 if($('random'))$('random').onclick=()=>{values.a=Array.from({length:5},()=>1+Math.floor(Math.random()*(index===238?99:9))).join(', ');inputs();calc()}
 form.onchange=e=>{if(e.target.type!=='text')commit()}
 form.oninput=e=>{
 stopPlayback();e.target.setCustomValidity('')
 if(e.target.type==='range'){
 e.target.nextElementSibling.value=e.target.value.replace('.',',')
 e.target.setAttribute('aria-valuetext',spokenMath(e.target.value))
 cancelAnimationFrame(pendingInput)
 pendingInput=requestAnimationFrame(()=>commit())
 }
 }
 form.onsubmit=e=>{e.preventDefault();commit(true)}
}
function commit(force=false,form=$('params')){
 cancelAnimationFrame(pendingInput)
 let changed=false,pend={}
 for(const field of all('input,select',form)){
 const p=L.params.find(z=>z.name===field.name)
 if(p.pattern)field.setCustomValidity(new RegExp(p.pattern).test(field.value)?'':p.hint)
 if(!field.reportValidity())return false
 const v=p.pattern?field.value:+field.value
 if(v!==values[p.name])changed=true
 pend[p.name]=v
 }
 if(force||changed){
 const keep=!force&&groupsByChapter[chapter]?(pos===frames.length-1?Infinity:pos):0
 Object.assign(values,pend);calc(keep)
 }
 return true
}
function calc(where=0,prepared){stopPlayback();frames=prepared||L.sim({...values});pos=Math.min(where,frames.length-1)
 if(L.edit||printedCode!==currentCode())renderCode(currentCode())
 if(L.edit){
  update('editRV',values.source?'Mã đã sửa · Xem máy và chỉnh lệnh':'Sửa lệnh và xem thanh ghi')
 }
 draw()}
function draw(){
 const frame=frames[pos]
 const explanation=reviewReturn||!$('reviewWalk').hidden?syncReviewWalk():''
 studio.build()
 updateStats(frame)
 $('caption').classList.toggle('long',frame.msg.length>92)
 const counter=$('counter'),step='Bước '+pos+' / '+(frames.length-1)
 setText(counter,step)
 // The tooltip describes the action. Only the accessible name needs
 // the live count too. Changing title invalidates styles on every step.
 counter.setAttribute('aria-label',step+' · '+counter.title)
 // Use one continuous announcement and one visible text node. Only
 // long binary words need markup for wrapping between groups of bits.
 update('spokenStep','Bước '+pos+'. '+(explanation?spokenMath(explanation)+' ':'')+spokenMath(frame.msg))
 if(/[01]{12,}₂/.test(frame.msg))$('explanation').innerHTML=mathMarkup(frame.msg)
 else update('explanation',frame.msg)
 $('back').disabled=!pos;$('next').disabled=pos===frames.length-1
 highlightCode($('code'),frame.line)
 currentInstruction(frame.line)
 if(big.open){
  highlightCode($('labCode'),frame.line)
  if(run||!$('labDetails').contains(document.activeElement))$('labDetails').scrollTop=0
 }
 if(pos===frames.length-1)stopPlayback();$('play').disabled=frames.length<2;playLabel()
}
function reportView(action=''){
 const v=studio.viewState()
 update('viewStatus',action+(v?'Góc ngang '+Math.round(v[0])+' độ, góc cao '+Math.round(v[1])+' độ, phóng '+Math.round(100*v[2])+'%.':'Góc nhìn ban đầu, 100%.'))
}
$('plus').onclick=()=>{studio.zoom(1.2);reportView()}
$('minus').onclick=()=>{studio.zoom(1/1.2);reportView()}
$('homeView').onclick=()=>{studio.reset();reportView()}
function viewPad(open){
 $('arrows').parentElement.classList.toggle('steering',open)
 $('viewPad').hidden=!open
 $('arrows').setAttribute('aria-expanded',open)
 $('arrows').innerHTML=icon(open?'close':'move')
 label($('arrows'),open?'Trở về các nút thu phóng':'Xoay hoặc dịch bằng nút')
 if(open)update('viewStatus',$('panView').getAttribute('aria-pressed')==='true'?'Dùng các mũi tên để dịch.':'Dùng các mũi tên để xoay.')
}
$('arrows').onclick=()=>viewPad($('viewPad').hidden)
for(const b of all('#viewPad button'))b.title=b.getAttribute('aria-label')
const directions={Left:'sang trái',Right:'sang phải',Up:'lên trên',Down:'xuống dưới'}
$('panView').onclick=()=>{
 const pan=$('panView').getAttribute('aria-pressed')!=='true'
 $('panView').setAttribute('aria-pressed',pan)
 for(const b of all('#viewPad [data-view]'))label(b,(pan?'Dịch ':'Xoay ')+directions[b.dataset.view])
 update('viewStatus',pan?'Đã chuyển sang dịch góc nhìn.':'Đã chuyển sang xoay mô hình.')
}
function steerView(direction,shift=false){
 const pan=shift||$('panView').getAttribute('aria-pressed')==='true'
 studio.nudge('Arrow'+direction,pan)
 reportView(pan?'Đã dịch '+directions[direction]+'. ':'')
}
for(const b of all('#viewPad [data-view]'))b.onclick=()=>steerView(b.dataset.view)
// The optional lab reuses the same one-hand controls as the textbook.
function dockAngles(before){
 viewPad(false)
 update('viewStatus','')
 before.before($('arrows'),$('viewPad'))
 before.parentElement.after($('viewStatus'))
 before.parentElement.onkeydown=steerKeys
}
function steerKeys(e){
 if($('viewPad').hidden||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='Escape'){
  e.preventDefault();viewPad(false);$('arrows').focus()
 }else if(['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(e.key)){
  e.preventDefault()
  steerView(e.key.slice(5),e.shiftKey)
 }
}
$('cam').onkeydown=steerKeys
$('readScene').onclick=()=>{$('readScene').focus({preventScroll:true});openSceneReader()}
$('help3').onclick=()=>{
 stopPlayback()
 if(L.flat){
  dialog('Cách dùng hình 2D','<p>Kéo nút vàng hoặc dùng phím trái và phải trên hình để đổi dữ liệu. Dùng các ô bên dưới để điều chỉnh từng tham số.</p><p>Bấm <b>Từng bước</b> để theo dõi phép tính. Chọn <b>Đọc hình</b> hoặc nhấn Enter khi đang ở hình để nghe dữ liệu và chuyển bước bằng bàn phím.</p><button class="primary">Đọc hình</button>')
  content.lastChild.onclick=openSceneReader
  return
 }
 const h=$('modelHint').textContent
 dialog('Điều khiển mô hình','<p><b>'+esc(h)+'</b></p><p>Chọn nút bốn mũi tên để xoay bằng từng lần chạm. Bật <b>Dịch</b> để di chuyển khung nhìn. Đóng dãy mũi tên để dùng lại nút +, − và hình khối đặt lại góc nhìn.</p><p>'+(prefs.scrollScene?'Bạn đang dùng thao tác vuốt để cuộn trang. Tắt tùy chọn này trong Tùy chỉnh để kéo vật thể.':'Kéo vùng trống để xoay. Chụm hoặc tách hai ngón tại vị trí muốn thu phóng. Chạm hoặc kéo vật thể để thử dữ liệu khác.')+'</p><p>Dùng Tab chọn mô hình. Các phím mũi tên xoay, Shift cùng mũi tên dịch, + và − thu phóng, 0 đặt lại, Enter mở phần đọc.</p><p>Câu hỏi dự đoán dùng ví dụ gốc. Nhấn Dữ liệu mẫu để khôi phục.</p>')
 content.insertAdjacentHTML('beforeend','<button class="primary">Đọc mô hình và chọn vật thể</button>')
 content.lastChild.onclick=openSceneReader
}
function playLabel(){
 const again=pos===frames?.length-1
 const action=run?'Dừng':again?'Chạy lại':'Chạy'
 if($('play').textContent===action)return
 $('play').innerHTML=icon(run?'pause':again?'reset':'play')+action
 $('play').title=action+' mô phỏng'
}
function stopPlayback(){if(run){run=false;clearTimeout(timer);playLabel()}}
function advance(){if(!run)return;if(pos>=frames.length-1||document.hidden)return stopPlayback();pos++;draw();ping(435+pos*4);if(run)timer=setTimeout(advance,1650/spd)}
$('play').onclick=()=>{
 if(run)return stopPlayback()
 if(!commit()||frames.length<2)return
 bringModelIntoView()
 if(pos===frames.length-1){pos=0;draw()}
 run=true;advance()
}
$('speed').onclick=()=>{spd=spd===1?1.5:spd===1.5?2:spd===2?.5:1;update('speed',String(spd).replace('.',',')+'×');label($('speed'),$('speed').textContent+' · Thay đổi tốc độ');if(run){clearTimeout(timer);timer=setTimeout(advance,1650/spd)}}
$('next').onclick=()=>{stopPlayback();if(!commit())return;pos=Math.min(pos+1,frames.length-1);draw();ping()}
$('back').onclick=()=>{stopPlayback();pos=Math.max(pos-1,0);draw();ping(350)}
$('reset').onclick=()=>{stopPlayback();pos=0;inputs();draw();ping(295)}
$('jump').onclick=()=>{studio.canvas.focus({preventScroll:true});$('lab').scrollIntoView({behavior:reduced()?'instant':'smooth',block:'start'})}
$('preset').onclick=()=>{defaults();ping()}
function syncBig(){
 // In the normal book the sticky bar starts after the camera and its help.
 // Only the expanded reader has a separate, scrollable explanations region.
 $('labDetails').prepend($('help3').parentElement)
 $('labTitle').textContent=L.title
 $('labCode').innerHTML=$('code').innerHTML
}
const scrollableScene=matchMedia('(min-width:941px),(max-width:940px) and (min-height:400px) and (orientation:portrait),(max-width:479px) and (min-height:400px),(orientation:landscape) and (min-width:480px) and (max-height:550px)')
function scrollRegion(details,enabled){
 if(enabled){
  details.tabIndex=0
  details.setAttribute('role','region')
  details.setAttribute('aria-label','Diễn giải và dữ liệu mô phỏng. Cuộn để đọc tiếp.')
 }else for(const key of ['tabindex','role','aria-label'])details.removeAttribute(key)
}
function sceneRegion(){scrollRegion($('labDetails'),big.open&&scrollableScene.matches)}
scrollableScene.addEventListener('change',sceneRegion)
$('zoom').onclick=()=>{
 if(big.open){big.close();restoreLab();return}
 document.querySelector('.turn')?.remove()
 big.append($('lab'));$('zoom').innerHTML=icon('close');label($('zoom'),'Thu nhỏ');syncBig();big.showModal()
 sceneRegion();big.scrollTop=$('labDetails').scrollTop=0
 $('zoom').focus({preventScroll:true});studio.resize()
 // Only a visible dialog has line positions to measure.
 revealLine($('labCode'))
}
function restoreLab(){
 if(big.open||$('lab').parentNode!==big)return
 sceneRegion()
 $('stage3').after($('help3').parentElement)
 document.querySelector('.spread').append($('lab'));$('zoom').innerHTML=icon('zoom');label($('zoom'),'Phóng to mô phỏng');studio.resize()
 if(!panel.open&&!labOpened)$('zoom').focus({preventScroll:true})
}
big.onclose=restoreLab
// Preserve historical #lesson-N bookmarks from all eight earlier editions.
// The current book uses stable #bai-ID anchors, independent of course order.
const legacyNumbers=[
 1,2,3,4,5,36,37,6,7,8,9,10,38,39,11,12,13,14,15,40,41,16,17,18,
 49,50,19,20,21,22,23,24,25,42,43,26,27,28,29,30,85,86,51,52,53,54,55,56,
 87,88,96,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,98,99,100,72,92,91,
 73,74,75,76,93,77,78,79,80,95,97,81,82,83,84,94,89,90,31,32,33,34,35,44,
 45,46,47,48,113,114,115,81,82,83,116,84,94,130,131,132,117,118,119,120,121,122,123,89,
 90,124,31,32,33,34,35,44,45,46,47,48,45,169,170,44,171,172,173,35,133,134,135,136,
 137,138,139,140,141,142,143,144,145,46,146,147,148,47,149,150,151,152,174,175,176,179,180,48,
 153,154,155,156,157,158,159,160,161,162,177,178,166,167,168,45,169,170,44,171,172,173,35,133,
 134,135,136,137,138,139,140,141,142,143,144,145,46,146,147,148,47,149,150,151,152,174,175,176,
 179,180,48,153,154,155,156,157,158,159,160,161,162,177,178,90,124,31,32,163,33,164,34,165,
 166,167,168,45,169,170,44,171,172,173,35,133,134,135,136,137,138,139,140,141,142,143,144,145,
 46,146,147,148,47,149,150,151,152,174,175,176,179,180,48,153,154,155,156,157,158,159,160,161,
 162,177,178,122,123,89,90,124,31,32,163,33,164,34,165,166,167,168,45,169,170,44,171,172,
 173,35,133,134,135,136,137,138,139,140,141,142,143,144,145,46,146,147,148,47,149,150,151,152,
 174,175,176,179,180,48,153,154,155,156,157,158,159,160,161,162,177,178,84,94,130,131,132,117,
 118,119,120,121,122,123,89,90,124,31,32,163,33,164,34,165,166,167,168,45,169,170,44,171,
 172,173,35,133,134,135,136,137,138,139,140,141,142,143,144,145,46,146,147,148,47,149,150,151,
 152,174,175,176,179,180,48,153,154,155,156,157,158,159,160,161,162,177,178,73,111,74,75,76,
 112,93,77,78,79,80,95,97,113,114,115,81,82,83,116,84,94,130,131,132,117,118,119,120,
 121,122,123,89,90,124,31,32,163,33,164,34,165,166,167,168,45,169,170,44,171,172,173,35,
 133,134,135,136,137,138,139,140,141,142,143,144,145,46,146,147,148,47,149,150,151,152,174,175,
 176,179,180,48,153,154,155,156,157,158,159,160,161,162,177,178,
 // Last positional fallbacks before the curriculum expanded.
 168,45,169,170,44,171,172,173,35,133,134,135,136,137,138,139,140,141,142,576,143,144,145,46,146,147,575,570,148,47,149,150,572,151,152,571,174,175,573,176,179,180,48,153,154,155,156,157,158,159,160,161,162,177,178,574
]
function route(){
 const slug=location.hash.slice(1),n=Number(slug.match(/^lesson-(\d+)$/)?.[1])
 if(slug.startsWith('chuyen-de-'))return parseTrack(location.hash)?.id||NaN
 return n?legacyNumbers[n-1]:Number(slug.match(/^(?:bai|thu-suc)-(\d+)$/)?.[1])
}
// Share in-flight requests and ignore stale completions after navigation.
const fetching=new Map()
function loadTerms(at){
 if(guides[at].pattern)return
 return loadAsset(termURLs[at],()=>!!guides[at].pattern)
}
function loadSpace(){
 if(globalThis.THREE&&typeof makeStudio==='function')return
 return loadAsset(graphicsFile(graphicsFiles),()=>globalThis.THREE&&typeof makeStudio==='function')
}
// The modules replace catalog entries. Keep the original URL and family for
// retrying an interrupted load and only touch lessons from that one module.
const assetsByLesson=lessons.map(l=>({pack:l?.pack,family:l?.family}))
const resumeKey=storeKey+'.resume'
let resumeData=takeResume()
takeStudyState()
window.addEventListener('pagehide',saveResume)
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveResume()})
const packMembers=new Map()
assetsByLesson.forEach(({pack},id)=>{
 if(!pack)return
 if(!packMembers.has(pack))packMembers.set(pack,[])
 packMembers.get(pack).push(id)
})
function loadAsset(file,ready){
 if(fetching.has(file))return fetching.get(file)
 const script=document.createElement('script')
 script.src=(document.documentElement.hasAttribute('data-cpu')?'../':'')+file
 let timeout
 const pending=new Promise((resolve,reject)=>{
  timeout=setTimeout(()=>reject(Error('Tải quá lâu')),18000)
  script.onerror=()=>reject(Error('Lỗi kết nối'))
  script.onload=()=>{
   try{if(ready())resolve();else reject(Error('Thiếu nội dung'))}catch(error){reject(error)}
  }
 }).finally(()=>{
  clearTimeout(timeout)
  script.onerror=script.onload=null
  fetching.delete(file);script.remove()
 })
 fetching.set(file,pending)
 document.head.append(script)
 return pending
}
function lessonReady(id){
 const lesson=lessons[id]
 return lesson?.sim&&models[id]&&lesson.reading&&lesson.review?.solution?.length
}
function loadLesson(n){
 if(lessonReady(n))return
 const {pack}=assetsByLesson[n]
 return loadAsset(pack,()=>{
  for(const i of packMembers.get(pack)){
   if(!lessonReady(i))return false
   lessons[i].family=assetsByLesson[i].family
  }
  return true
 })
}
// Avoid chaining the 3D library's first evaluation, renderer creation and
// the first lesson into a single long script task on a slower device.
function yieldToBrowser(){
 return globalThis.scheduler?.yield?.()??new Promise(resolve=>setTimeout(resolve,0))
}
let mobileTurn,request=0
async function go(n,hash=true,track=null,back=[]){
 if(!lessons[n]||track&&!track.ids.includes(n))return
 const ticket=++request
 if(!L){
  document.querySelector('.shell').inert=true
  update('name',lessons[n].title)
  update('intro','Đang tải mô phỏng…')
 }
 if(!lessonReady(n)||!guides[chapterOf[n]].pattern||(!lessons[n].flat&&!globalThis.THREE)){
  stopPlayback()
  const wait=setTimeout(()=>{if(ticket===request)toast('Đang tải '+lessons[n].title+'…')},450)
  try{await Promise.all([loadLesson(n),loadTerms(chapterOf[n]),lessons[n].flat?null:loadSpace()])}catch{
   if(ticket===request){
    dialog(!lessons[n].flat&&!globalThis.THREE?'Chưa tải được thư viện 3D':'Chưa tải được bài','<p>Kiểm tra kết nối để tiếp tục học '+esc(lessons[n].title)+'. Nếu sách vừa cập nhật, hãy tải lại trang.</p><button class="primary">Thử lại</button> <button class="reloadPage">Tải lại trang</button>')
    content.querySelector('.primary').onclick=()=>{
     if(!L&&!hash&&!lessons[n].flat&&!globalThis.THREE){location.reload();return}
     panel.close()
     if(hash)go(n,true,track,back);else openRoute()
    }
    content.querySelector('.reloadPage').onclick=()=>{
     // The cached catalog can point to a retired module after a Pages deploy.
     // Reload the requested lesson, preserving a course route on first load.
     if(hash)try{history.replaceState({bookBack:back},'',lessonHash(n,track))}catch{}
     location.reload()
    }
    if(!L&&$('startBook').hidden){
     update('intro','Chưa tải được mô phỏng. Hãy kiểm tra kết nối rồi thử lại.')
     clearTimeout(toastTimer)
     $('tip').innerHTML='<button id="retryPage">Thử tải lại</button>'
     $('retryPage').onclick=()=>location.reload()
    }
   }
   return
  }finally{clearTimeout(wait)}
  if(ticket!==request)return
  if(!L&&!lessons[n].flat&&!spatialStudio){
   await yieldToBrowser()
   if(ticket!==request)return
   spatialStudio??=makeStudio()
   await yieldToBrowser()
   if(ticket!==request)return
   if(!spatialStudio.renderer&&models[n].stand){
    spatialStudio.prepare(n)
    await yieldToBrowser()
    if(ticket!==request)return
   }
  }
  if($('tip').textContent.startsWith('Đang tải'))update('tip','')
 }
 const firstOpen=!L,fromStart=revealBook()
 const previousTrack=activeTrack
 if(L&&index!==n&&(activeTrack||studyBack.length||back.length))keepStudyState()
 activeTrack=track;studyBack=back
 if(activeTrack)quickCourse=-1
 if(L&&index===n){
  updateJourney()
  if(hash){
   const link=lessonHash(index,activeTrack)
   if(location.hash!==link||!!history.state?.introLesson!==(quickCourse>=0))try{history[fromStart?'pushState':'replaceState'](routeState(),'',link)}catch{}
   rememberLesson()
  }else if(route()===index)rememberLesson()
  if(fromStart){focusLesson();studio.resize()}
  return
 }
 stopPlayback();document.querySelector('.turn')?.remove();mobileTurn?.cancel()
 if(big.open)big.close()
 restoreLab()
 // Scroll the existing page before changing its text and controls. Doing
 // this at the end of the turn forces a layout of the new page in the click.
 if(!firstOpen&&!fromStart)window.scrollTo(0,0)
 const animate=!!L&&!fromStart&&!reduced(),flip=animate&&!small.matches
 const rev=activeTrack&&previousTrack===activeTrack?
  activeTrack.ids.indexOf(n)<activeTrack.ids.indexOf(index):number(n)<number(index)
 const clone=el=>{
 const copy=el.cloneNode(true);copy.inert=true
 for(const el of [copy,...all('[id]',copy)]){el.dataset.copy=el.id;el.removeAttribute('id')}
 const canvas=copy.querySelector('canvas')
 if(canvas&&studio&&studio.canvas.width)studio.copyFrame(canvas)
 return copy
 }
 const old=flip&&clone($(rev?'lesson':'lab')),fixed=flip&&clone($(rev?'lab':'lesson'))
 index=n
 renderLesson()
 if(chapter!==quickCourse||!guides[chapter].path.some(([id])=>id===index))quickCourse=-1
 if(hash||route()===index)rememberLesson()
 if(hash){try{history.pushState(routeState(),'',lessonHash(index,activeTrack))}catch{}}
 if(flip){
 let turn=document.createElement('div');turn.className='turn';turn.setAttribute('aria-hidden','true')
 const sheet=document.createElement('div');sheet.className='sheet'+(rev?' reverse':'')
 sheet.append(old,clone($(rev?'lab':'lesson')))
 turn.append(fixed,sheet);document.querySelector('main').append(turn)
 turn.addEventListener('animationend',()=>turn.remove(),{once:true});setTimeout(()=>turn.remove(),850)
 }else if(animate){
  // A phone displays one long column. Slide within its 3vw margin instead
  // of rotating and blending two screens of content on every frame.
  mobileTurn=document.querySelector('.spread').animate([
   {transform:'translateX('+(rev?-2:2)+'vw)'},{transform:'translateX(0)'}
  ],{duration:410,easing:'ease-out'})
 }
 if(fromStart)focusLesson()
 ping(328)
}
$('prev').onclick=()=>turnLesson(-1);$('forward').onclick=()=>turnLesson(1)
// The lab is downloaded only when requested. The standalone book embeds it here.
let aiLab,labLoading,labQuery='',labOpened=false
const labURL=/*lab-url*/null
/*lab-embedded*/
function loadLab(){
 if(aiLab)return Promise.resolve()
 if(!labLoading)labLoading=loadAsset(labURL,()=>!!aiLab).finally(()=>{labLoading=null})
 return labLoading
}
document.addEventListener('click',followRoomLink)
async function openRoute(){
 leaveRoom()
 if(panel.open)panel.close()
 if(big.open)big.close()
 restoreLab()
 const labRoute=location.hash.match(/^#(?:phong-ai|lab-ai)(?:\/([a-z0-9-]+))?$/)
 if(labRoute){
  const ticket=++request
  stopPlayback();document.querySelector('.turn')?.remove();mobileTurn?.cancel()
  const wait=setTimeout(()=>{if(ticket===request)toast('Đang mở Phòng AI…')},450)
  try{
   await Promise.all([loadSpace(),loadLab()])
   if(ticket!==request)return
   useStudio(false)
   labOpened=true
   aiLab.enter(labRoute[1],labQuery,studio,L?index:17,!$('startBook').hidden?'#':L?lessonHash(index,activeTrack):null)
   labQuery=''
  }catch(err){
   if(ticket!==request)return
   if(labOpened){aiLab?.leave();labOpened=false}
   dialog('Chưa mở được Phòng AI','<p>Kiểm tra kết nối rồi thử lại. Bạn vẫn có thể đọc sách.</p><button class="primary">Thử lại</button> <button class="toBook">Về sách</button>')
   content.querySelector('.primary').onclick=()=>openRoute()
   const back=$('startBook').hidden?lessonHash(L?index:17,activeTrack):'#'
   content.querySelector('.toBook').onclick=()=>location.hash=back
   panel.onclose=()=>{panel.onclose=null;if(!labOpened&&!labLoading&&location.hash.match(/^#(?:phong-ai|lab-ai)/))location.hash=back}
  }finally{clearTimeout(wait);if($('tip').textContent==='Đang mở Phòng AI…')update('tip','')}
  return
 }
 if(labOpened){
  labOpened=false;aiLab.leave()
  if(L){
   useStudio(L.flat);draw()
   if(location.hash===lessonHash(index,activeTrack)){
    try{history.replaceState(routeState(),'',location.hash)}catch{}
   }
  }
 }
 const hash=location.hash,at=courseRoutes.findIndex((_,i)=>courseHash(i)===hash)
 if(!hash)return showStart()
 const room=tracks.find(t=>roomHash(t)===hash)
 if(room){
  const from=history.state?.fromRoom
  return enterRoom(room,typeof from==='string'&&(isStudyLink(from)||L&&from===lessonHash(index,activeTrack))?from:null)
 }
 const tagged=parseTrack(hash)
 if(tagged?.id)return go(tagged.id,false,tagged.track,readBack())
 if(hash==='#chuyen-de'||tagged){
  if(!$('startBook').hidden)return tagged?showTrack(tagged.track,false):showTracks(false)
  const dest=L?index:tagged?.track.ids[0]||577
  await go(dest,false,activeTrack,studyBack)
  if(L&&location.hash===hash)tagged?showTrack(tagged.track,false):showTracks(false)
  return
 }
 if(hash==='#lo-trinh'||at>=0){
  if(!$('startBook').hidden)return showRoadmap(at,false)
  const dest=L?index:at<0?17:prefs.recent[at]||courses[at][0]
  await go(dest,false,activeTrack,studyBack)
  if(L&&hash===location.hash)showRoadmap(at,false)
  return
 }
 const guide=Object.values(guides).find(g=>g.hash===hash),n=route()
 if(lessons[n])quickCourse=history.state?.introLesson===n&&guides[chapterOf[n]].path.some(([id])=>id===n)?chapterOf[n]:-1
 await go(guide?guide.path[0][0]:lessons[n]?n:17,false,null,readBack())
 if(guide&&index===guide.path[0][0]&&L&&location.hash===guide.hash)studyPath()
 if(L&&index===n&&hash==='#thu-suc-'+n&&location.hash===hash)openReview()
}
window.onhashchange=openRoute
document.addEventListener('keydown',e=>{
 if(visit||labOpened||!L||!$('startBook').hidden||panel.open||e.defaultPrevented||e.target.closest('input,select,[data-set]')||e.ctrlKey||e.metaKey||e.altKey)return
 if(e.key===' '&&!e.target.closest('button')){e.preventDefault();$('play').click()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  const dir=e.key==='ArrowLeft'?-1:1
  if(e.target===$('instruction')){
   // Native key scrolling can keep moving after a step resets the line.
   // Finish this scroll before the learner can move to the next instruction.
   e.preventDefault()
   e.target.scrollBy({left:dir*40,behavior:'instant'})
  }else if(!big.open){e.preventDefault();turnLesson(dir)}
 }
})
let start
document.querySelector('main').addEventListener('touchstart',e=>{start=e.touches.length===1&&!e.target.closest('input,select,button,#graphic')?e.touches[0]:null},{passive:true})
document.querySelector('main').addEventListener('touchcancel',()=>{start=null},{passive:true})
document.querySelector('main').addEventListener('touchend',e=>{if(start){let last=e.changedTouches[0],dx=last.clientX-start.clientX;if(Math.abs(dx)>90&&Math.abs(last.clientY-start.clientY)<48)turnLesson(dx<0?1:-1);start=null}},{passive:true})
setPrefs()
openRoute()
