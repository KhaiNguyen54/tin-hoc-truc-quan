// Each room registers a factory. Keep user input, workers and event handlers
// scoped to a single visit, including when leaving by Back or another hash.
const roomFactories=Object.create(null)
const roomFiles=/*room-urls*/null
/*room-embedded*/
let visit
function leaveRoom(){
 if(!visit)return
 const old=visit
 visit=null
 old.stop.abort()
 if($('workroom').open)$('workroom').close()
 // Replace the root as well so delegated listeners cannot escape the room.
 const body=$('roomBody'),empty=document.createElement('div')
 empty.id='roomBody'
 body.replaceWith(empty)
 if(!$('startBook').hidden)document.title='Tin học trực quan · Sách tương tác'
 else if(L)document.title=L.title+' · Tin học trực quan'
}
function exitRoom(){
 if(!visit)return
 const {track:t,from}=visit
 // A fresh deep link goes back to this topic. From the book, preserve the
 // currently displayed lesson, its edits and any previous prerequisite.
 const target=from|| (L?lessonHash(index,activeTrack):trackHash(t))
 try{history.replaceState(routeState(),'',target)}catch{location.hash=target;return}
 openRoute()
}
function lessonAnchor(t,id,text=lessons[id].title){
 return `<a class="roomLesson" href="${lessonHash(id,t.ids.includes(id)?t:null)}">${icon('book')}<span>${esc(text)}</span>${icon('right')}</a>`
}
function roomTable(title,headers,rows){
 const row=(r,cell)=>'<tr>'+r.map(v=>'<'+cell+'>'+esc(v)+'</'+cell+'>').join('')+'</tr>'
 return `<div class="roomTable" tabindex="0" role="region" aria-label="${esc(title)}">
  <table><caption>${esc(title)}</caption><thead>${row(headers,'th')}</thead>
  <tbody>${rows.map(r=>row(r,'td')).join('')}</tbody></table></div>`
}
async function enterRoom(t,from){
 const ticket=++request,dialog=$('workroom'),root=$('roomBody')
 const stop=new AbortController()
 visit={track:t,stop,from}
 stopPlayback();mobileTurn?.cancel();document.querySelector('.turn')?.remove()
 document.title=t.room+' · Tin học trực quan'
 dialog.dataset.slug=t.slug
 dialog.style.setProperty('--tone',t.color)
 $('roomSymbol').innerHTML=icon(t.symbol)
 $('roomTitle').textContent=t.room
 $('roomTrack').href=trackHash(t)
 $('roomTrack').textContent=t.name
 $('exitRoom').onclick=exitRoom
 dialog.oncancel=e=>{e.preventDefault();exitRoom()}
 root.innerHTML='<p role="status">Đang mở phòng thực hành…</p>'
 // A preloaded room can open at its final height on the first paint.
 // Keep the close action available while waiting on a slow connection.
 function show(){
  if(dialog.open||stop.signal.aborted||ticket!==request)return
  dialog.showModal();dialog.scrollTop=0
 }
 let pending
 if(L)show()
 else pending=setTimeout(show,250)
 try{
  if(!roomFactories[t.slug])await loadAsset(roomFiles[t.slug],()=>!!roomFactories[t.slug])
  if(stop.signal.aborted||ticket!==request)return
  show()
  const find=s=>root.querySelector(s)
  roomFactories[t.slug](root,{
   find,signal:stop.signal,lesson:(id,text)=>lessonAnchor(t,id,text),
   table:roomTable,draw:paintDiagram,describe:diagramText,
   fmt:lessonKit.value,link:trackHash(t)
  })
 }catch(error){
  if(stop.signal.aborted||ticket!==request)return
  show()
  stop.abort()
  root.innerHTML='<p role="alert">Chưa mở được phòng. Kiểm tra kết nối hoặc tải lại sách để lấy bản mới nhất.</p><button class="action">Thử lại</button>'
  root.querySelector('button').onclick=()=>{leaveRoom();enterRoom(t,from)}
 }finally{clearTimeout(pending)}
}
// Preserve the dialog the learner came from without giving a shared URL
// extra parameters or storing lab data. Other clicks retain native behavior.
function followRoomLink(event){
 const link=event.target.closest('a.roomLink')
 if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return
 const room=tracks.find(t=>roomHash(t)===link.hash)
 if(!room)return
 const from=isStudyLink(location.hash)?location.hash:$('startBook').hidden?lessonHash(index,activeTrack):'#chuyen-de'
 try{history.pushState({fromRoom:from},'',link.hash)}catch{return}
 event.preventDefault()
 openRoute()
}
