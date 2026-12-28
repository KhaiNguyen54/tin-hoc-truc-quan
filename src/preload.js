// Hints only. openRoute remains responsible for validating links, running the
// scripts, retrying errors and handling every alias or cross-chapter route.
(()=>{
 const hash=location.hash
 function hint(href){
  const link=document.createElement('link')
  link.rel='preload'
  link.as='script'
  link.href=href
  document.head.append(link)
 }
 const room=hash.match(/^#phong-([a-z-]+)$/)
 if(room){
  const rooms=/*rooms*/{}
  if(Object.hasOwn(rooms,room[1]))hint(rooms[room[1]])
  return
 }
 const id=hash?Number(hash.match(/^#(?:bai|thu-suc)-(\d+)$/)?.[1]):17
 const byId=/*pack-ids*/[]
 if(byId[id]==null)return
 const files=/*packs*/[]
 const flat=/*flat-ids*/[]
 const chapters=/*chapters*/[]
 const dictionaries=/*term-urls*/[]
 hint(files[byId[id]])
 hint(dictionaries[chapters[id]])
 if(!flat.includes(id))hint(/*three-url*/null)
})()
