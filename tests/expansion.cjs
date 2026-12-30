const fs=require('node:fs'),vm=require('node:vm')
const baseline=require('./fixtures/catalog-576.json')
module.exports=({assert,lessons,order,courses,courseRoutes,guides,focusTerms,notebook,tracks,trackOf,parseTrack,lessonHash,trackHash,roomHash,readingsFor})=>{
 const script=fs.readFileSync('src/app.js','utf8')
 const legacy=script.slice(script.indexOf('const legacyNumbers='),script.indexOf('// Share in-flight requests'))
 const location={}
 const route=vm.runInNewContext(legacy+'\nroute',{order,location,parseTrack})
 for(const [i,id] of baseline.aliases.entries()){
  location.hash='#lesson-'+(i+1)
  assert.equal(route(),id,'Legacy link '+location.hash)
 }
 for(const [id,title] of Object.entries(baseline.lessons))
  assert.equal(lessons[id].title,title,'Changed identity '+id)
 for(const id of order){
  for(const prefix of ['#bai-','#thu-suc-']){
   location.hash=prefix+id
   assert.equal(route(),id,location.hash)
  }
  const l=lessons[id]
  for(const ref of l.needs||[])assert.ok(lessons[ref]&&ref!==id,'Prerequisite '+id+' -> '+ref)
  if(id<=576)continue
  const dictionary=guides[courses.findIndex(ids=>ids.includes(id))]
  const word=focusTerms[id]
  assert.ok(word&&dictionary.terms[word]?.length>14,'Undefined glossary entry '+id)
  assert.equal(dictionary.lookup.get(word),word,'Term alias '+id)
  const defaults=Object.fromEntries(l.params.map(p=>[p.name,p.value]))
  const sample=l.sim(defaults),[name,value]=l.trial
  for(const f of [...sample,...l.sim({...defaults,...l.review.inputs})]){
   assert.ok(f.measurement?.label.trim()&&f.measurement.display.trim(),'Unlabelled measurement '+id)
   assert.doesNotMatch(f.measurement.display,/undefined|NaN|\[object /,'Unreadable result '+id)
  }
  assert.ok(Object.hasOwn(defaults,name),'Missing trial parameter '+id)
  assert.notEqual(defaults[name],value,'Trial starts at the default '+id)
  assert.notDeepEqual(l.sim({...defaults,[name]:value}),sample,'Trial changes no step '+id)
  assert.deepEqual(l.sim(defaults),sample,'Example not reproducible '+id)
  const steps=notebook(id).steps
  assert.equal(steps[0],sample[0].msg,'Incorrect worked example '+id)
  assert.equal(steps.at(-1),sample.at(-1).msg,'Incorrect worked result '+id)
 }
 const state=(id,p={},k=-1)=>{
  const l=lessons[id]
  return l.sim({...Object.fromEntries(l.params.map(q=>[q.name,q.value])),...p}).at(k).state
 }
 const answer=(id,p)=>state(id,p).result
 const context=(x,y)=>lessons[673].sim({x,y}).map(f=>f.measurement.display)
 assert.deepEqual(context(512,128),['416 token','288 token','3 đoạn'])
 assert.deepEqual(context(256,256),['160 token','96 token','96 token'])
 assert.deepEqual(context(256,128),['160 token','32 token','0 đoạn'])
 // A phone shows the active expression without the introductory text.
 // Each symbol in it must have a visible explanation on the same step.
 for(let x=256;x<=1024;x+=128)for(let y=64;y<=256;y+=64){
  const [first,second,last]=lessons[673].sim({x,y})
  assert.deepEqual([...first.state.visual.names],['Giới hạn W','Cố định P','Còn lại'])
  assert.deepEqual([...second.state.visual.names],['Cố định P','Trả lời G',x<96+y?'Số dư R':'Tài liệu R'])
  assert.ok(first.msg.includes('W = '+x+' token')&&first.msg.includes('P = 96 token'))
  assert.ok(second.msg.includes('G = '+y+' token')&&second.msg.includes('R = '+x+' − 96 − '+y))
  assert.ok(last.msg.includes('R = '))
  if(x>=96+y){
   assert.ok(last.msg.includes('D = 80 token')&&last.msg.includes('k = '+Math.floor((x-96-y)/80)+' đoạn'))
   assert.equal(last.state.visual.data[1],Math.floor((x-96-y)/80)*80)
  }
 }
 const close=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<tol,a+' vs '+b)
 for(const x of [0,1])for(const y of [0,1])
  assert.equal(answer(577,{x,y}),!x&&y?'Sai':'Đúng')
 assert.equal(answer(592,{x:4,y:2}),'(4; 2)')
 assert.equal(answer(593,{x:0,y:2}),'(−1; 2)')
 assert.equal(answer(593,{x:2,y:3}),'(3; 0)')
 assert.equal(answer(596,{x:0,y:0}),'2')
 assert.equal(answer(597,{x:0}),'0')
 assert.equal(answer(599,{x:3}),'Không có')
 close(state(607,{x:2,y:-2,rate:.5}).loss,8)
 assert.equal(answer(609,{x:15,side:1}),'1')
 close(state(616,{x:1}).probability,.682689492137)
 close(state(616,{x:2}).probability,.954499736104)
 assert.deepEqual(state(617,{x:400}).flips.slice(0,20),state(617,{x:20}).flips)
 assert.equal(state(617,{x:20,y:1}).flips.join(''),'11001100101100100100')
 close(state(618,{x:25}).se,.1)
 close(state(620,{x:9}).probability,11/1024)
 close(state(621,{x:10}).beta,1-.8**10)
 for(let x=0;x<=100;x+=5){
  assert.equal(answer(622,{x}),answer(622,{x:100-x}))
  if(x>0&&x<100)assert.equal(answer(623,{x,y:x}),'0')
  assert.equal(answer(624,{x}),answer(624,{x:100-x}))
 }
 assert.equal(answer(626,{x:2,y:1}),'0')
 assert.equal(answer(628,{x:0,y:255,b:0}),'150')
 assert.equal(answer(628,{x:0,y:36,b:12}),'23')
 assert.equal(answer(629,{x:94,y:97}),'(127; 128)')
 for(const v of [0,128,255])assert.equal(answer(629,{x:v,y:v}),'(128; 128)')
 assert.equal(answer(631,{x:10}),'0')
 assert.equal(answer(631,{x:220}),'255')
 assert.equal(answer(635,{x:4}),'30')
 assert.equal(answer(637,{x:30,y:90}),'3')
 assert.equal(answer(637,{x:30,y:100}),'0')
 assert.equal(answer(638,{x:1,y:1}),'0')
 for(const x of [0,1])for(const y of [0,1])assert.equal(+answer(642,{x,y}),x?1:3-y)
 assert.equal(answer(645,{x:16,y:145}),'146')
 assert.equal(answer(645,{x:32,y:145}),'144')
 assert.equal(answer(645,{x:16,y:127}),'128')
 assert.equal(answer(648,{x:10,y:12}),'240')
 assert.equal(answer(650,{x:2,y:4}),'1')
 assert.equal(answer(650,{x:0,y:1}),'0')
 assert.equal(answer(653,{x:3}),'4')
 assert.equal(answer(655,{x:1,y:0}),'học')
 for(const y of [0,1])for(const x of [0,1,2]){
  const step=lessons[655].sim({x,y})[1]
  assert.equal(step.measurement.display,x===0?'0':'1','Only entries beginning with học')
 }
 assert.equal(answer(661,{x:0,y:2}),'0')
 assert.equal(answer(661,{x:0,y:0}),'Không xác định')
 assert.equal(answer(664,{x:0,y:1}),'Sai số gốc')
 assert.equal(answer(673,{x:256,y:256}),'Vượt mức')
 assert.equal(answer(673,{x:256,y:128}),'0')
 assert.equal(answer(674,{x:0,y:1}),'1')
 assert.equal(answer(677,{x:5}),'125%')
 const {tokenize,dictionary,compare,bleu,search}=vm.runInNewContext(fs.readFileSync('src/learn/text.js','utf8')+';vnText')
 const lex=dictionary('tin học, khoa học, tin học ứng dụng')
 assert.equal(tokenize('TIN HỌC ỨNG DỤNG'.normalize('NFD'),lex).join(' '),'tin_học_ứng_dụng')
 assert.equal(tokenize('Tin. Học!',lex).join(' '),'tin học')
 assert.equal(search([[],['học']],['máy']).results[0].score,null)
 const a=tokenize('em đi học về'),b=tokenize('em đi chơi về'),c=tokenize('em học về')
 close(compare(a,b).rouge,.75)
 close(compare(a,c).wer,.25)
 assert.equal(compare(a,c).ops.map(o=>o[0]).join(''),'=D==')
 assert.equal(compare([],a).wer,null)
 assert.equal(compare(a,[]).wer,1)
 assert.equal(compare([],[]).rouge,null)
 assert.equal(bleu(a,[]).score,null)
 assert.equal(bleu(a,['em']).score,null)
 close(bleu(a,b).score,.5)
 close(bleu(a,c).bp,Math.exp(-1/3))
 assert.equal(bleu(['a','b'],['a','a','a']).parts[0].hit,1)
 const cluster=vm.runInNewContext(fs.readFileSync('src/learn/replicas.js','utf8')+';replicas')
 for(let mask=0;mask<8;mask++){
  const up=3-[1,2,4].filter(bit=>bit&mask).length
  for(const w of [1,2,3])for(const r of [1,2,3]){
   const initial=cluster.empty(),write=cluster.request(initial,{mask,w})
   assert.equal(write.status,!up?'refused':up<w?'wait':'written')
   assert.equal(write.state.versions.filter(Boolean).length,up>=w?w:0)
   assert.equal(initial.latest,0)
   const read=cluster.request(write.state,{mask,r,action:'read'})
   assert.equal(read.status,!up?'refused':up<r?'wait':'read')
   if(up>=w&&up>=r)assert.equal(read.reply,1)
   const reconnected=cluster.request(write.state,{r,action:'read',first:2})
   if(w+r>3&&up>=w)assert.equal(reconnected.reply,1)
   assert.equal(answer(681,{x:w,y:r}),String(Math.max(0,w+r-3)))
   assert.equal(state(680,{x:mask}).versions.length,3)
  }
 }
 for(const x of [0,1,2]){
  const s=state(685,{x})
  assert.equal(s.reply,x===2?1:null)
  assert.equal(s.result,x===0?'0':'1')
 }
 for(const y of [0,1])for(const x of [0,1])assert.equal(answer(686,{x,y}),!y&&x?'2':'1')
 for(let x=0;x<4;x++)for(let y=0;y<4;y++){
  const snapshots=lessons[691].sim({x,y}).map(f=>f.state)
  for(const [k,s] of snapshots.entries()){
   const b=+(!(x&1)&&!(y&1)&&k>=2),c=+(!(x&2)&&!(y&2)&&k>=3)
   assert.equal(s.votes,1+b+c)
   assert.equal(s.leader,b||c?0:-1,'Raft majority only after receiving votes')
   for(const [start,end] of s.arrows){
    assert.ok(k>=1&&k<=3)
    assert.equal(k===1?start:end,0)
    assert.ok(!(s.mask&(1<<start|1<<end)))
   }
  }
 }
 assert.equal(answer(692,{x:1,y:3}),'5')
 assert.equal(answer(692,{x:0,y:2}),'6')
 assert.equal(answer(697,{x:0,y:192}),'0')
 assert.equal(answer(699,{x:3}),'0')
 assert.equal(answer(700,{x:10,y:90}),'2')
 assert.equal(answer(701,{x:3,y:3}),'0')
 assert.equal(answer(708,{x:3}),'Quan sát')
 assert.equal(answer(710,{x:1,y:0}),'4')
 assert.equal(answer(715,{x:0,y:2}),'4')
 assert.equal(answer(715,{x:1,y:2}),'0')
 assert.equal(answer(717,{x:0,y:4}),'0')
 assert.equal(answer(720,{x:1,y:9}),'3')
 assert.equal(answer(727,{x:0,y:0}),'0')
 assert.equal(answer(727,{x:1,y:1}),'0')
 for(let x=2;x<=28;x++)for(let y=0;y<=14;y++){
  const scan=state(729,{x,y}),matches=[2,4,6,9,12,14,17,18,20,24,28,32].filter(k=>k>=x&&k<=x+y)
  assert.deepEqual(scan.keys,matches)
  assert.equal(+scan.result,matches.length)
  assert.ok(scan.start<=scan.end)
 }
 for(let y=9;y<=12;y++)for(let x=0;x<=12;x++){
  const v=state(738,{x,y})
  const present=x>=2&&x<y
  assert.equal(v.visible,+present,'Exactly one committed MVCC version at '+x+' deleted '+y)
  assert.equal(v.result,present?(x<5?'v1':x<8?'v2':'v3'):'Không có hàng')
 }
 for(const x of [0,1])for(const y of [0,1]){
  assert.equal(answer(735,{x,y}),x===y?'Không cần đổi':x?'UNDO':'REDO')
  assert.equal(answer(743,{x,y}),y?'0':x?'1':'2')
 }
 assert.equal(answer(740,{x:0}),'0')
 assert.equal(answer(744,{x:0,y:4}),'14')
 assert.equal(answer(744,{x:1,y:4}),'13')
 for(const x of [0,1])for(const y of [0,1]){
  assert.equal(answer(753,{x,y}),x?'Không khớp':y?'Khớp với khóa':'Đủ hai kiểm tra')
  assert.equal(answer(757,{x,y}),x?'Cần xác thực':y?'Cho phép':'Từ chối quyền')
 }
 assert.equal(answer(750,{x:0,y:1}),'28')
 assert.equal(answer(754,{x:5,y:0}),'2')
 assert.equal(answer(754,{x:20,y:0}),'2')
 assert.equal(answer(754,{x:21,y:0}),'1')
 assert.equal(answer(756,{x:1,y:1}),'Trùng byte')
 assert.equal(answer(756,{x:2,y:1}),'Khác byte')
 assert.equal(answer(767,{x:15,y:60}),'2')
 assert.equal(answer(768,{x:2,y:1}),'45')
 assert.deepEqual(courses.map(a=>a.length),[107,97,93,77,107,100,79,48,36,24])
 assert.deepEqual([...order].sort((a,b)=>a-b),Array.from({length:768},(_,i)=>i+1))
 assert.equal(totalNewLessons(),192)
 function totalNewLessons(){
  const added=order.filter(id=>id>576)
  for(const key of ['title','intro','formula','reading','detail'])
   assert.equal(new Set(added.map(id=>lessons[id][key])).size,added.length,'Repeated '+key)
  assert.deepEqual([...added].filter(id=>!lessons[id].flat).sort((a,b)=>a-b),[597,607,648,679,691,729])
  for(const id of added){
   assert.ok(trackOf(id)?.ids.includes(id),'Not in a track '+id)
   const sources=readingsFor(id)
   assert.ok(sources.length&&sources.every(([, ,text,url])=>text&&new URL(url).protocol==='https:'))
  }
  return added.length
 }
 assert.equal(tracks.length,6)
 assert.equal(new Set(tracks.map(roomHash)).size,tracks.length)
 for(const t of tracks){
  assert.equal(t.ids.length,new Set(t.ids).size,t.slug)
  assert.equal(parseTrack(trackHash(t)).track,t)
  for(const id of t.ids){
   assert.ok(lessons[id],t.slug+' · '+id)
   location.hash=lessonHash(id,t)
   assert.equal(route(),id)
   assert.equal(parseTrack(location.hash).track,t)
  }
 }
 const nlpTrack=tracks.find(t=>t.slug==='nlp').ids
 assert.equal(nlpTrack[nlpTrack.indexOf(151)+1],674)
 assert.equal(parseTrack('#chuyen-de-nlp/bai-729'),undefined)
 assert.equal(parseTrack('#chuyen-de-sql/bai-0'),undefined)
 assert.equal(parseTrack('#chuyen-de-xyz'),undefined)
}
