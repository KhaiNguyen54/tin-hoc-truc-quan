// Generate the table of contents from the portable edition, using exactly
// the same groups, reading order, stable links and quiz names as the app.
const fs=require('node:fs')
const vm=require('node:vm')
const path=require('node:path')
const folder=path.resolve(__dirname,'..')
const site='https://khainguyen54.github.io/tin-hoc-truc-quan/'
function loadCatalog(){
 const html=fs.readFileSync(path.join(folder,'Mo-phong.html'),'utf8')
 const code=html.split('<script>')[2].split('const storeKey=')[0]
  .replace(/const \$=id=>[\s\S]*?const subjects=/,'const subjects=')
 return vm.runInNewContext(code+'\n;({order,lessons,subjects,courses,number,courseHash,guides,focusTerms,courseStages,stageLabels,tracks,trackHash,roomHash,lessonHash,readingsFor})')
}
function markdown(catalog){
 const {order,lessons,subjects,courses,number,courseHash,guides,courseStages,stageLabels,tracks,trackHash,roomHash,lessonHash}=catalog
 const label=s=>s.replace(/\s+/g,' ').replace(/([\\[\]])/g,'\\$1').trim()
 const link=(text,hash,tip='')=>'['+label(text)+']('+site+hash+(tip?' "'+tip.replace(/"/g,'&quot;')+'"':'')+')'
 const lines=[
  `# Tin học trực quan · ${order.length} bài thực hành`,'',
  [link('Mở sách',''),link('Lộ trình '+subjects.length+' chương','#lo-trinh'),link('Chuyên đề và thực hành','#chuyen-de'),link('Phòng AI','#phong-ai')].join(' · '),'',
  'Chọn tên bài để mở mô phỏng, hoặc **Thử sức** để đến thẳng bài tập. Số thứ tự theo vị trí trong sách. Mã trong đường dẫn được giữ cố định khi thêm bài. Mỗi chương có 7 bài nhập môn và 4 chặng học.','',
  '> Liên kết dùng tên miền GitHub Pages. Nếu bạn đang thử một nhánh chưa phát hành, hãy mở bản HTML của nhánh và dùng phần sau dấu `#` của liên kết, kể cả dấu `#`.','',
  '## Sáu chuyên đề xuyên chương','',
  'Các chuyên đề dùng lại bài trong sách, cùng dấu trang và tiến độ. Một bài có thể thuộc nhiều chuyên đề.','',
  '| Chuyên đề | Số bài | Thực hành |','|---|---:|---|'
 ]
 for(const t of tracks){
  const raft=t.slug==='cloud'?' · '+link('Raft 3D',lessonHash(691,t)):''
  lines.push(`| ${link(t.name,trackHash(t))} | ${t.ids.length} | ${link(t.room,roomHash(t))}${raft} |`)
 }
 const listed=[]
 subjects.forEach((subject,c)=>{
  lines.push('',`## ${c+1}. ${subject} · ${courses[c].length} bài`,'',
   link('Lộ trình đầy đủ',courseHash(c))+' · '+link('7 bài nhập môn',guides[c].hash))
  courseStages(c).forEach(({title,goal,part},i)=>{
   lines.push('',`### ${i+1}. ${stageLabels[i]} · ${title}`,'',goal)
   for(const [group,ids] of part){
    lines.push('','#### '+group,'')
    for(const id of ids){
     const l=lessons[id],n=String(number(id)).padStart(2,'0')
     listed.push(id)
     lines.push('- '+link('Bài '+n+' · '+l.title,lessonHash(id))+' · '+
       link('Thử sức','#thu-suc-'+id,l.review.title)+' — '+l.intro.replace(/\s+/g,' ').trim())
    }
   }
  })
 })
 if(listed.join()!==order.join()||new Set(listed).size!==order.length)throw Error('Inconsistent table of contents')
 return lines.join('\n')+'\n'
}
function write(check=false){
 const file=path.join(folder,'Muc-luc.md')
 const data=loadCatalog(),text=markdown(data)
 if(check){
  if(fs.readFileSync(file,'utf8')!==text)throw Error('Outdated catalog. Run node scripts/catalog.cjs')
 }else fs.writeFileSync(file,text)
 console.log('Muc-luc.md',data.courses.map(c=>c.length).join(' + '),'=',data.order.length,'lessons,',data.tracks.length,'tracks')
}
module.exports={loadCatalog,markdown,write}
if(require.main===module)write(process.argv.includes('--check'))
