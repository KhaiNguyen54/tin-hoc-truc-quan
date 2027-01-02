// The printed order and shared lesson IDs stay fixed. An explicit topic
// or introduction also governs the previous/next buttons, keys and swipes.
let activeTrack=null,studyBack=[]
const studyStates=new Map()
let navigationId=0
// A late download can fill the cache, but only the current route may update the UI.
function beginNavigation(){
 const id=++navigationId
 return ()=>id===navigationId
}
function resetCoverNavigation(){
 navigationId++
 quickCourse=-1
 update('tip','')
}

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
function routeState(){
 if(quickCourse>=0)return {introLesson:index,...(studyBack.length?{bookBack:studyBack}:{})}
 return studyBack.length?{bookBack:studyBack}:null
}
function readBack(){
 const refs=history.state?.bookBack
 if(!Array.isArray(refs)||refs.length>8)return []
 return refs.filter(r=>order.includes(r?.id)&&(r.track===null||trackBySlug(r.track)?.ids.includes(r.id)))
}
// Returning from a prerequisite is an in-page action. Keep the snapshot in
// memory even when saving snapshots across reloads is turned off.
function keepStudyState(){
 if(!L)return
 const key=lessonHash(index,activeTrack),snap=lessonSnapshot(key)
 studyStates.delete(key)
 if(snap)studyStates.set(key,snap)
 if(studyStates.size>64)studyStates.delete(studyStates.keys().next().value)
}
function saveStudyState(){
 // Only the originating tab can resume the short detours. Values go through
 // the same numeric allowlist as the normal reload action, never raw text.
 try{
  const key=storeKey+'.study'
  sessionStorage.removeItem(key)
  if(!prefs.resume)return
  if(activeTrack||studyBack.length)keepStudyState()
  if(studyStates.size)sessionStorage.setItem(key,JSON.stringify([...studyStates]))
 }catch{}
}
function takeStudyState(){
 try{
  const key=storeKey+'.study',raw=sessionStorage.getItem(key)
  sessionStorage.removeItem(key)
  if(!raw||raw.length>131072||!prefs.resume||(!document.wasDiscarded&&performance.getEntriesByType('navigation')[0]?.type!=='reload'))return
  const list=JSON.parse(raw)
  if(!Array.isArray(list))return
  for(const entry of list.slice(-64)){
   if(!Array.isArray(entry))continue
   const [path,s]=entry
   if(typeof path!=='string'||!order.includes(s?.id)||path.length>72)continue
   if(path==='#bai-'+s.id||parseTrack(path)?.id===s.id)studyStates.set(path,s)
  }
 }catch{}
}
function studySequence(){
 if(activeTrack)return activeTrack.ids
 if(quickCourse===chapter){
  const ids=guides[chapter].path.map(([id])=>id)
  if(ids.includes(index))return ids
 }
 return order
}
function studyNext(dir){
 const sequence=studySequence()
 return sequence[sequence.indexOf(index)+dir]
}
function turnLesson(dir){
 const id=studyNext(dir)
 if(!id)return
 const last=studyBack.at(-1)
 if(id===last?.id&&last.track===(activeTrack?.slug??null))return returnToStudy()
 go(id,true,activeTrack,studyBack)
}
function openRelated(id){
 const prev={id:index,track:activeTrack?.slug??null}
 const pos=studyBack.findLastIndex(ref=>ref.id===id)
 if(pos>=0){
  panel.close()
  return go(id,true,trackBySlug(studyBack[pos].track)||null,studyBack.slice(0,pos))
 }
 const stack=[...studyBack,prev].slice(-8)
 const t=activeTrack?.ids.includes(id)?activeTrack:null
 panel.close();go(id,true,t,stack)
}
function returnToStudy(){
 if(!studyBack.length)return
 const ref=studyBack.at(-1)
 go(ref.id,true,trackBySlug(ref.track)||null,studyBack.slice(0,-1))
}
function trackQuiz(){
 const next=studyNext(1)
 content.insertAdjacentHTML('beforeend','<button class="continueNet">'+(next?esc(activeTrack.short+' · '+lessons[next].title):'Xem lại chuyên đề')+icon('right')+'</button>')
 content.lastChild.onclick=()=>{if(!next)return showTrack(activeTrack);panel.close();turnLesson(1)}
}
function updateJourney(){
 const t=activeTrack,sequence=studySequence(),i=sequence.indexOf(index),intro=!t&&sequence!==order
 const caption=t||intro?(t?.short||'Nhập môn')+' · '+(i+1)+' / '+sequence.length:'Bài '+pad(i+1)+' / '+total
 const action=t?'Mở chuyên đề '+t.name:intro?'Mở lộ trình nhập môn':'Mở mục lục'
 const code='Mã bài '+index
 $('progress').innerHTML='<b>'+esc(caption)+'<span> · '+code+'</span></b><i><u style="width:'+(i+1)/sequence.length*100+'%"></u></i>'+icon(t?'topics':'book')
 label($('progress'),caption+' · '+code+' · '+action)
 $('progress').onclick=()=>t?showTrack(t):intro?studyPath():toc()
 for(const [id,dir] of [['prev',-1],['forward',1]]){
  const btn=$(id),next=studyNext(dir)
  btn.disabled=!next
  label(btn,(dir<0?'Bài trước':'Bài sau')+((t||intro)&&next?' · '+lessons[next].title:''))
 }
 const quick=$('chapter').querySelector('.routeOpen')
 if(quick){
  quick.innerHTML=esc(t?'Chuyên đề '+t.short:'Nhập môn 7 bài')+icon('right')
  quick.onclick=()=>t?showTrack(t):studyPath()
 }
 const back=$('backToStudy'),target=studyBack.at(-1)
 back.hidden=!target
 back.innerHTML=target?icon('left')+' Trở lại · '+esc(lessons[target.id].title):''
 back.onclick=returnToStudy
}
function showTracks(link=true){
 if(link)studyLink('#chuyen-de')
 const card=t=>{
  const n=t.ids.filter(id=>prefs.passed.includes(id)).length
  return `<section class="topicCard" style="--tone:${t.color}">
   <button class="topicOpen" data-topic="${t.slug}">
    <i>${icon(t.symbol)}</i><span><strong>${t.name}</strong><small>${n} / ${t.ids.length} bài đã trả lời đúng</small></span>${icon('right')}
   </button>
   <p>${t.task}</p>
   <a href="${roomHash(t)}" class="roomLink">${icon('flask')} ${t.room} ${icon('right')}</a>
  </section>`
 }
 dialog('Chuyên đề & thực hành',
  '<div class="roadTools"><button class="allPaths">'+icon('left')+' Lộ trình 10 chương</button></div>'+
  '<p class="roadIntro">Học theo chủ đề xuyên chương hoặc vào thẳng phòng thực hành. Bài đã học giữ nguyên dấu trang và tiến độ.</p>'+
  '<div class="topicGrid">'+tracks.map(card).join('')+'</div>','roadmap topicHub')
 content.querySelector('.allPaths').onclick=()=>showRoadmap()
 all('.topicOpen',content).forEach(b=>b.onclick=()=>showTrack(trackBySlug(b.dataset.topic)))
}
function showTrack(t,link=true){
 if(link)studyLink(trackHash(t))
 const done=ids=>ids.filter(id=>prefs.passed.includes(id)).length
 const current=$('startBook').hidden?index:prefs.last
 const next=t.ids.includes(current)?current:t.ids.find(id=>!prefs.passed.includes(id))||t.ids[0]
 const slot=id=>t.ids.indexOf(id)+1
 const lines=([name,list])=>`<details class="topicGroup"${list.includes(next)?' open':''}>
  <summary><span>${name}</span><small>${done(list)} / ${list.length}</small></summary>
  ${list.map(id=>`<button class="roadLesson" data-lesson="${id}" aria-current="${id===current}"><b>${pad(slot(id))}</b><span>${esc(lessons[id].title)}</span>
  ${prefs.passed.includes(id)?'<i aria-label="Đã trả lời đúng">'+icon('check')+'</i>':icon('right')}</button>`).join('')}
 </details>`
 dialog(t.name,`<div class="roadTools"><button class="allTopics">${icon('left')} Sáu chuyên đề</button>
  ${activeTrack&&$('startBook').hidden?'<button class="leaveTrack">Về thứ tự sách '+icon('book')+'</button>':''}</div>
  <div class="roadHero">
   <strong>${t.intro}</strong>
   <div><progress value="${done(t.ids)}" max="${t.ids.length}" aria-label="Số bài đã trả lời đúng"></progress>
    <small>${done(t.ids)} / ${t.ids.length} bài</small></div>
   <button data-lesson="${next}">${icon('play')}<span>${current===next?'Trở lại':'Học'} · ${esc(lessons[next].title)}</span></button>
  </div>
  <div class="roomActions"><a class="roomLink" href="${roomHash(t)}">${icon('flask')} ${t.room} ${icon('right')}</a>
  ${t.slug==='cloud'?'<button data-lesson="691" class="roomLink">'+icon('cube')+' Bầu trưởng Raft 3D '+icon('right')+'</button>':''}</div>
  ${t.units.map(lines).join('')}`,'roadmap topicMap')
 content.querySelector('.allTopics').onclick=()=>showTracks()
 const leave=content.querySelector('.leaveTrack')
 if(leave)leave.onclick=()=>{panel.close();go(index)}
 all('[data-lesson]',content).forEach(b=>b.onclick=()=>{panel.close();go(+b.dataset.lesson,true,t)})
}
