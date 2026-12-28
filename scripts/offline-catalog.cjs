// Companion index for a downloaded copy. Ship it next to Mo-phong.html.
// Every link works without the search script and stays on the local disk.
const fs=require('node:fs')
const path=require('node:path')
const {loadCatalog}=require('./catalog.cjs')
const root=path.resolve(__dirname,'..')
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const book='Mo-phong.html'
const font=(family,weight)=>{
 const data=fs.readFileSync(path.join(root,'src',family+weight+'.woff2'))
 return `@font-face{font-family:${family};font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${data.toString('base64')}) format("woff2")}`
}
function offlineCatalog(catalog){
 const {subjects,courses,courseHash,guides,number,order,lessons,focusTerms,tracks,roomHash,trackHash,lessonHash}=catalog
 const link=(hash,title)=>`<a href="${book}${hash}">${escape(title)}</a>`
 const two=n=>String(n).padStart(2,'0')
 const entry=id=>{
  const l=lessons[id],title=escape(l.title)
  const keywords=[l.family,l.alias,focusTerms[id]].filter(Boolean).join(' ')
  return `<li data-id="${id}" data-terms="${escape(keywords)}">
   <span class="no"><small>Bài</small>${two(number(id))}</span>
   <div><a class="name" href="${book}${lessonHash(id)}">${title}</a><span class="identity">Mã ${lessonHash(id)}</span><p>${escape(l.intro)}</p></div>
   <a class="quiz" href="${book}#thu-suc-${id}" aria-label="Thử sức · ${title}">Thử sức</a>
  </li>`
 }
 const chapter=(subject,i)=>`<details>
  <summary><span class="no">${two(i+1)}</span><strong>${escape(subject)}</strong><span class="count">${courses[i].length}</span></summary>
  <p class="paths">${link(guides[i].hash,'Nhập môn 7 bài')} ${link(courseHash(i),'Lộ trình chương')}</p>
  <ul>${courses[i].map(entry).join('\n')}</ul>
 </details>`
 const workshop=t=>`<div class="room" style="--ink:${t.color}">
   ${link(trackHash(t),t.name)} ${link(roomHash(t),t.room+' ↗')}
   ${t.slug==='cloud'?link(lessonHash(691,t),'Raft 3D ↗'):''}
  </div>`
 const licenses=['Be','Serif'].map(f=>fs.readFileSync(path.join(root,'src',f+'-LICENSE.txt'),'utf8')).join('\n')
 return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mục lục ngoại tuyến · Tin học trực quan</title>
<style>
${font('Be',400)}${font('Be',600)}${font('Serif',700)}
*{box-sizing:border-box}
:root{--ink:#233e40;--teal:#126560;--rule:#d8c9ac;--rust:#9d4222;--paper:#fffaf0}
[hidden]{display:none!important}
body{margin:0;background:#f3ead6;color:var(--ink);font:16px/1.6 Be,Arial,sans-serif;overflow-wrap:anywhere}
a{color:var(--teal);text-underline-offset:.21em;text-decoration-thickness:1px}
a:hover{color:var(--rust);text-decoration-thickness:2px}
:focus-visible{outline:3px solid #137faf;outline-offset:3px}
main{max-width:1120px;margin:auto;padding:0 clamp(16px,3.5vw,48px) 32px;background:var(--paper);min-height:100vh;box-shadow:0 0 20px #6d422214}
header,nav,.paths,.search{display:flex;align-items:center;gap:.55em 1.25em;flex-wrap:wrap}
header{justify-content:space-between;padding:clamp(30px,5vw,54px) 0 24px;border-bottom:double 4px var(--rule);position:relative}
header:before{content:"";position:absolute;top:0;right:0;height:28px;width:23px;background:#a23b2d;clip-path:polygon(0 0,100% 0,100% 100%,50% 74%,0 100%)}
h1,h2{font-family:Serif,Georgia,serif;color:#174d4e;line-height:1.18}
h1{font-size:clamp(1.92rem,5vw,3.3rem);letter-spacing:-.035em;margin:5px 0 10px}
h2{font-size:1.46rem;margin:0 0 18px}
.kicker{font-size:.79rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--rust)}
p{margin:0}
nav{font-weight:600;font-size:.94rem;align-self:end}
nav a{padding:8px 0}
nav a:first-child{background:var(--teal);color:white;text-decoration:none;border-radius:8px;padding:11px 18px}
nav a:first-child:hover{background:#174d4e}
.search{margin:24px 0 28px}
input{font:inherit;background:white;color:inherit;border:1px solid #9f8a65;border-radius:8px;padding:12px;min-width:0;flex:1}
input::placeholder{color:#526462}
label,output,.no,.count{font-weight:600}
output{font-size:.9rem;color:var(--teal);font-variant-numeric:tabular-nums}
.layout{display:grid;grid-template-columns:minmax(0,2.15fr) minmax(240px,1fr);gap:clamp(24px,4vw,52px)}
details{border-top:1px solid var(--rule)}
details:last-of-type{border-bottom:1px solid var(--rule)}
summary{list-style:none;display:grid;grid-template-columns:2em 1fr auto 12px;gap:10px;align-items:center;padding:16px 6px;cursor:pointer}
summary::-webkit-details-marker{display:none}
summary:hover,details[open] summary{background:#edf2e7}
summary:after{content:"";width:7px;height:7px;border-right:2px solid;border-bottom:2px solid;transform:rotate(45deg) translateY(-2px);color:var(--teal);margin-right:5px}
details[open] summary:after{transform:rotate(225deg) translate(-2px,-1px)}
strong,.name{font-weight:600}
.no,.count{font-variant-numeric:tabular-nums;font-size:.94rem;color:var(--rust)}
.count{color:#4d6564;font-size:.84rem}
.paths{font-size:.92rem;padding:12px 4px}
ul{margin:0;padding:0;list-style:none}
li{display:grid;grid-template-columns:2em 1fr auto;align-items:start;gap:6px 10px;padding:14px 4px;border-top:1px dotted var(--rule)}
li .no{display:grid;align-content:start;text-align:center;line-height:1.25}
li small{font-weight:400;font-size:.8rem}
.identity{display:block;font-size:.81rem;color:#506863;margin-top:3px}
li p{font-size:.89rem;color:#455b5d;margin:4px 0 0}
.quiz{font-size:.91rem;white-space:nowrap;padding:1px 0 9px}
.room{padding:0 0 0 14px;margin:0 0 20px;border-left:3px solid var(--ink)}
.room a{display:inline-block;margin-right:.85em;font-size:.91rem;padding:4px 0}
.room a:first-child{display:block;font-size:1rem;font-weight:600;text-decoration:none;padding:0;color:var(--ink);margin:0}
.room a:first-child:hover{text-decoration:underline}
footer{margin-top:24px;border-top:1px solid var(--rule);padding:18px 0 0;font-size:.89rem;color:#455b5d}
footer a{display:inline-block;padding:6px 0}
.jump{display:none}
@media(max-width:750px){
 .layout{display:block}aside{margin-top:36px}.jump{display:block}
 header{gap:14px}.search{display:grid;grid-template-columns:1fr auto;gap:6px;margin:20px 0}
 input{width:100%;grid-row:2;grid-column:1/-1}
}
@media(max-width:520px){
 summary{gap:8px;padding:14px 2px;grid-template-columns:1.6em 1fr auto 12px}
 li{grid-template-columns:2em 1fr;gap:4px 8px;padding-inline:0}
 .quiz{grid-column:2;justify-self:start}
 nav{gap:8px 14px;font-size:.89rem}nav a:first-child{padding:9px 12px}
}
</style>
</head>
<body>
<main id="dau">
<header>
 <div><p class="kicker">Mục lục ngoại tuyến</p><h1>Tin học trực quan</h1>
 <p>${order.length} bài · ${subjects.length} chương · ${tracks.length} chuyên đề</p></div>
 <nav aria-label="Mở sách">${link('','Mở sách')} ${link('#lo-trinh','Lộ trình')} ${link('#phong-ai','Phòng AI')}<a class="jump" href="#phong">Thực hành</a></nav>
</header>
<div class="search" hidden>
 <label for="query">Tìm bài học</label>
 <input id="query" type="search" placeholder="Tên bài, từ khóa hoặc #bai-673" autocomplete="off">
 <output for="query" aria-live="polite">${order.length} bài</output>
</div>
<div class="layout">
<section aria-labelledby="program"><h2 id="program">Các chương</h2>
 <p id="empty" hidden>Chưa tìm thấy bài phù hợp. Hãy thử từ khóa ngắn hơn hoặc xóa ô tìm kiếm.</p>
 ${subjects.map(chapter).join('\n')}
</section>
<aside id="phong"><h2>Chuyên đề &amp; thực hành</h2>
 ${tracks.map(workshop).join('\n')}
</aside>
</div>
<footer>Giữ tệp này cạnh <b>${book}</b> trong cùng thư mục. Số thứ tự trong sách có thể khác mã trên liên kết.<br><a href="#dau">Về đầu trang ↑</a></footer>
</main>
<script>
const search=document.querySelector('#query')
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replaceAll('đ','d').trim()
const chapters=[...document.querySelectorAll('details')].map(ch=>({
 ch,items:[...ch.querySelectorAll('li')].map(li=>[li,normalize(
  'bài '+li.querySelector('.no').lastChild.data+' '+li.querySelector('.name').textContent+' '+
  li.querySelector('p').textContent+' '+li.dataset.terms)])
}))
let filtering=false
function filter(){
 const term=normalize(search.value),exact=term.match(/^(?:#|#?bai-|#?thu-suc-)(\\d+)$/)
 const words=term.split(/\\s+/)
 let total=0
 for(const part of chapters){
  const ch=part.ch
  if(!filtering)part.wasOpen=ch.open
  let count=0
  for(const [li,text] of part.items){
   const show=exact?li.dataset.id===exact[1]:words.every(word=>text.includes(word))
   li.hidden=!show
   if(show)count++
  }
  ch.querySelector('.count').textContent=count
  ch.hidden=!count
  ch.open=term?!!count:part.wasOpen
  total+=count
 }
 filtering=!!term
 document.querySelector('output').textContent=total+' bài'
 document.querySelector('#empty').hidden=!!total
}
search.addEventListener('input',filter)
document.querySelector('.search').hidden=false
filter()
</script>
<!-- ${licenses.replaceAll('--','—')} -->
</body></html>
`
}
module.exports={offlineCatalog}
if(require.main===module)fs.writeFileSync(path.join(root,'Muc-luc.html'),offlineCatalog(loadCatalog()))
