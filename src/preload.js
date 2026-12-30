// Hints only. openRoute remains responsible for validating links, running the
// scripts, retrying errors and handling every alias or cross-chapter route.
(()=>{
 const hash=location.hash
 function hint(href,as='script'){
  const link=document.createElement('link')
  link.rel='preload'
  link.as=as
  if(as==='font'){
   link.type='font/woff2'
   link.crossOrigin='anonymous'
  }
  link.href=href
  document.head.append(link)
 }
 // Wait for the actual route in rooms and for old links. Only the cover
 // and known lesson pages use all three weights on the first screen.
 function bookFonts(){
  if(navigator.connection?.saveData)return
  for(const url of /*book-fonts*/[])hint(url,'font')
 }
 if(!hash){bookFonts();return}
 const graphics=/*three-url*/null
 if(/^#(?:phong-ai|lab-ai)(?:\/[a-z0-9-]+)?$/.test(hash)){
  hint(graphicsFile(graphics))
  hint(/*lab-url*/null)
  return
 }
 const room=hash.match(/^#phong-([a-z-]+)$/)
 if(room){
  const rooms=/*rooms*/{}
  if(Object.hasOwn(rooms,room[1]))hint(rooms[room[1]])
  return
 }
 // A chapter roadmap can start at the last visited lesson, so defer those
 // and old aliases to openRoute. Track and beginner links are deterministic.
 function initialLesson(){
  if(hash==='#lo-trinh')return 17
  if(hash==='#chuyen-de')return 577
  const direct=hash.match(/^#(?:bai|thu-suc)-(\d+)$/)
  if(direct)return Number(direct[1])
  const track=hash.match(/^#chuyen-de-([a-z-]+)(?:\/bai-(\d+))?$/)
  if(track){
   const tracks=/*tracks*/{}
   if(!Object.hasOwn(tracks,track[1]))return
   const ids=tracks[track[1]]
   if(!track[2])return ids[0]
   if(ids.includes(Number(track[2])))return Number(track[2])
   return
  }
  const intros=/*intros*/{}
  return intros[hash]
 }
 const id=initialLesson()
 const byId=/*pack-ids*/[]
 if(byId[id]==null)return
 const files=/*packs*/[]
 const flat=/*flat-ids*/[]
 const chapters=/*chapters*/[]
 const dictionaries=/*term-urls*/[]
 hint(files[byId[id]])
 hint(dictionaries[chapters[id]])
 if(!flat.includes(id))hint(graphicsFile(graphics))
 bookFonts()
})()
