const {fmt,find,draw,lesson,describe,signal}=api
const {table,plot,steps,pair}=lessonKit
const vector=(arrows,segments=[])=>({kind:'vectors',arrows,segments})
const experiments=[
 {title:'Bảng chân trị',id:577,
  hint:'Thử đổi Q khi P sai. Mệnh đề P → Q chỉ sai trong đúng một trường hợp.',
  fields:[['P',1,0,1,1,['Sai','Đúng']],['Q',0,0,1,1,['Sai','Đúng']],['Phép toán',0,0,3,1,['P → Q','P ∧ Q','P ∨ Q','P ↔ Q']]],
  sets:[['Giả thiết sai',0,0,0],['Cùng đúng',1,1,1]],
  compute(p,q,op){
   const yn=x=>x?'Đ':'S',operator=this.fields[2][5][op]
   const F=(a,b)=>[!a||b,a&&b,a||b,a===b][op]
   const rows=[[1,1],[1,0],[0,1],[0,0]].map(([a,b])=>[yn(a),yn(b),yn(!a),yn(F(a,b))])
   const reason=['¬P ∨ Q','Cả hai vế đúng','Ít nhất một vế đúng','Hai vế cùng giá trị'][op]
   return [table([['P','Q','¬P',operator],...rows],4-2*p-q),operator+' · '+(F(p,q)?'Đúng':'Sai'),
    reason+'. Hàng đang chọn có P = '+yn(p)+', Q = '+yn(q)+'. Đ là đúng, S là sai.']
  }},
 {title:'Chiếu véc-tơ lên một hướng',id:592,
  hint:'Phần còn lại u − h vuông góc với hướng v. Thử thay v bằng một véc-tơ cùng phương.',
  fields:['u₁','u₂','v₁','v₂'].map((k,i)=>[k,[3,2,2,0][i],-4,4]),
  sets:[['Vuông góc',2,2,-1,1],['Véc-tơ đích 0',3,2,0,0]],
  compute(x,y,a,b){
   const norm=a*a+b*b,dot=x*a+y*b,arrows=[[0,0,x,y,'u'],[0,0,a,b,'v']]
   if(!norm)return [vector(arrows),'Thiếu hướng chiếu','v = (0, 0) nên v · v bằng 0. Chọn ít nhất một thành phần khác 0 để xác định đường thẳng.']
   const k=dot/norm,h=k*a,j=k*b
   return [vector([...arrows,[0,0,h,j,'h']],[[[x,y],[h,j]]]),'h = '+pair(h,j),
    `h = (u · v)/(v · v) × v = (${dot}/${norm}) × ${pair(a,b)}. Phần dư u − h = ${pair(x-h,y-j)}.`]
  }},
 {title:'Ma trận 2 × 2 và diện tích',id:593,
  hint:'Hai cột là ảnh của hai véc-tơ cơ sở. Đổi ma trận để xem hình vuông đơn vị biến thành hình gì.',
  fields:['a₁₁','a₁₂','a₂₁','a₂₂','x','y'].map((k,i)=>[k,[0,-1,1,0,2,1][i],-3,3]),
  sets:[['Xoay 90°',0,-1,1,0,2,1],['Mất một chiều',1,1,0,0,2,1],['Đơn vị',1,0,0,1,2,1]],
  compute(a,b,c,d,x,y){
   const u=a*x+b*y,v=c*x+d*y,det=a*d-b*c,rank=det?2:[a,b,c,d].some(Boolean)?1:0
   const square=[[0,0],[1,0],[1,1],[0,1],[0,0]],image=[[0,0],[a,c],[a+b,c+d],[b,d],[0,0]]
   return [vector([[0,0,x,y,'v'],[0,0,u,v,'Av'],[0,0,a,c,'c₁'],[0,0,b,d,'c₂']],[square,image]),'Av = '+pair(u,v),
    `Nhân hai hàng ${pair(a,b)} và ${pair(c,d)} với v = ${pair(x,y)}. Định thức a₁₁a₂₂ − a₁₂a₂₁ = ${det}. Hạng ${rank}, diện tích mới ${Math.abs(det)}.`]
  }},
 {title:'Từ dây cung tới tiếp tuyến',id:602,
  hint:'Kéo h về 0. Hai điểm gần nhau hơn và hệ số góc của dây cung tiến tới đạo hàm.',
  fields:[['Điểm x',1,-2,2,.1],['Bước h',1,-1,1,.05]],
  sets:[['Dây cung',1,1],['Giới hạn',1,0]],
  compute(x,h){
   const y=x*x,slope=2*x+h,f=t=>y+slope*(t-x)
   const lines=[steps(121,i=>{const t=(i-60)/20;return [t,t*t]}),[[x-1,f(x-1)],[x+1,f(x+1)]]]
   return [plot(lines,[[x,y,'A'],...(h?[[x+h,(x+h)**2,'B']]:[])]),`Hệ số góc = ${fmt(slope)}`,
    h?`Với f(x) = x², [f(x+h) − f(x)]/h = 2x + h = ${fmt(slope)}. Hệ số góc tiếp tuyến tại A là ${fmt(2*x)}.`:
    `Khi h = 0, thương sai phân không xác định. Đường màu cam là tiếp tuyến có hệ số góc bằng giới hạn 2x = ${fmt(2*x)}.`]
  }},
 {title:'Gradient và tốc độ học',id:605,
  hint:'Bắt đầu ở A rồi đi ngược gradient của f = x² + 2y². So giá trị tại hai đầu đường đi.',
  fields:[['Điểm x',3,-4,4],['Điểm y',-2,-4,4],['Tốc độ η',.2,0,.65,.05],['Số bước',3,1,8]],
  sets:[['Giảm dần',3,-2,.2,4],['Dao động',3,-2,.5,6],['Bước quá lớn',3,-2,.6,5]],
  compute(x,y,r,n){
   const path=[[x,y]],loss=(a,b)=>a*a+2*b*b
   for(let i=1;i<=n;i++){
    const [a,b]=path.at(-1)
    path.push([a*(1-2*r),b*(1-4*r)])
   }
   const [u,v]=path.at(-1),start=loss(x,y),end=loss(u,v)
   const ellipse=t=>steps(81,i=>[Math.sqrt(t)*Math.cos(i*Math.PI/40),Math.sqrt(t/2)*Math.sin(i*Math.PI/40)])
   return [plot([ellipse(start),path,ellipse(start/4)],[[x,y,'A'],[u,v,'B']],{equal:true}),
    `f(A) = ${fmt(start)} → f(B) = ${fmt(end)}`,
    `∇f(A) = ${pair(2*x,4*y)}. Mỗi bước nhân x với 1 − 2η và y với 1 − 4η. Sau ${n} bước, B = ${pair(u,v)}. `+
    (end>start?'Hàm tăng, hãy giảm η.':end===start?'Giá trị hàm chưa giảm.':'Các đường elip nối những điểm có cùng giá trị hàm.')]
  }},
 {title:'Diện tích dưới đường chuẩn',id:616,
  hint:'Với Z có phân phối chuẩn tắc, xác suất là diện tích tô màu. Chiều cao tại một điểm là mật độ.',
  fields:[['Cận dưới a',-1,-4,4,.05],['Cận trên b',1,-4,4,.05]],
  sets:[['Trong 1σ',-1,1],['Trong 2σ',-2,2],['Chỉ một điểm',0,0]],
  compute(a,b){
   const curve=steps(161,i=>[(i-80)/20,density((i-80)/20)])
   if(a>b)return [plot([curve]),'Cận dưới lớn hơn cận trên','Không có giá trị Z thỏa mãn a ≤ Z ≤ b. Hãy đổi lại hai cận.']
   const p=area(a,b)
   return [plot([curve],[[a,density(a),'a'],[b,density(b),'b']],{shade:[a,b]}),
    `P(${fmt(a)} ≤ Z ≤ ${fmt(b)}) ≈ ${fmt(100*p)}%`,
    `Tích phân mật độ từ ${fmt(a)} đến ${fmt(b)} ≈ ${fmt(p)}. Mật độ ở a ≈ ${fmt(density(a))}, ở b ≈ ${fmt(density(b))}.`]
  }}
]
root.className='mathRoom roomGrid'
root.innerHTML=`<div class="roomStack mathTools">
 <label>Thí nghiệm<select id="experiment">${experiments.map((ex,i)=>`<option value="${i}">${i+1} · ${ex.title}</option>`).join('')}</select></label>
 <p class="roomHint" id="mathHint"></p>
 <div id="mathFields" class="roomPaper"></div>
 <div id="mathSets" class="roomButtons"></div>
 </div>
 <div class="roomStack mathOutput">
  <div class="roomPaper roomStack"><canvas id="mathChart" role="img"></canvas>
   <div role="status" aria-atomic="true" class="roomNote"><h3 id="mathAnswer"></h3><p id="mathWork"></p></div>
   <details><summary>Đọc số liệu trên hình</summary><div id="mathDescription"></div></details>
  </div>
  <div id="mathLink" class="roomStack"></div>
 </div>`
const chart=find('#mathChart'),ctx=drawingContext(chart),mode=find('#experiment')
let diagram
function paint(){
 if(!ctx||!diagram)return
 const w=chart.clientWidth,h=chart.clientHeight,d=Math.min(2,devicePixelRatio||1)
 if(!w||!h)return
 chart.width=Math.round(w*d);chart.height=Math.round(h*d)
 ctx.setTransform(d,0,0,d,0,0)
 draw(ctx,diagram,w,h)
}
function calculate(){
 const ex=experiments[mode.value]
 const values=Array.from(find('#mathFields').querySelectorAll('input,select'),el=>+el.value)
 values.forEach((v,i)=>{const output=find('#mathValue'+i);if(output)output.textContent=fmt(v)})
 const [g,title,text]=ex.compute(...values)
 diagram=g
 find('#mathAnswer').textContent=title
 find('#mathWork').textContent=text
 chart.setAttribute('aria-label',ex.title+'. '+title)
 find('#mathDescription').innerHTML=describe(g).map(s=>'<p>'+esc(s)+'</p>').join('')
 paint()
}
function choose(){
 const ex=experiments[mode.value]
 find('#mathHint').textContent=ex.hint
 find('#mathFields').innerHTML=ex.fields.map(([name,v,min,max,step=1,options],i)=>{
  const id='mathField'+i
  return `<div><label for="${id}">${name}</label>`+
   (options?`<select id="${id}">${options.map((s,j)=>`<option value="${j}" ${j===v?'selected':''}>${s}</option>`).join('')}</select>`:
   `<span id="mathValue${i}"></span><input type="range" id="${id}" value="${v}" min="${min}" max="${max}" step="${step}">`)+'</div>'
 }).join('')
 find('#mathSets').innerHTML=ex.sets.map(([text],i)=>`<button data-preset="${i}">${text}</button>`).join('')+'<button data-preset="-1">Đặt lại</button>'
 find('#mathLink').innerHTML=lesson(ex.id)+(ex.id===593?lesson(597,'Xoay khối trong không gian 3D'):ex.id===605?lesson(607,'Theo dõi mặt mất mát 3D'):'')
 calculate()
}
find('#mathSets').onclick=e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 if(btn.dataset.preset==='-1')return choose()
 experiments[mode.value].sets[btn.dataset.preset].slice(1).forEach((v,i)=>{find('#mathField'+i).value=v})
 calculate()
}
find('#mathFields').oninput=calculate
mode.onchange=choose
choose()
if(!ctx){
 chart.hidden=true
 find('.mathOutput details').open=true
}else if(window.ResizeObserver){
 const observer=new ResizeObserver(paint)
 observer.observe(chart)
 signal.addEventListener('abort',()=>observer.disconnect(),{once:true})
}else window.addEventListener('resize',paint,{signal})
document.fonts.ready.then(()=>{if(!signal.aborted)paint()})
