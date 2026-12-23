
;(()=>{
  // Interactive teaching models for machine learning and neural networks.
  const navy='#193748',dark='#103049',blue='#3399db',sky='#a5ddf6',green='#40bb9d',mint='#a1e0ca',
    coral='#ee735b',light='#fff4d5',gold='#ffc14b',metal='#c7d6da',plum='#9476c1',deep='#34606a',cream='#fff9e6'
  const clamp=(value,min,max)=>Math.max(min,Math.min(max,value))
  const snap=(v,a,b)=>clamp(Math.round(v),a,b)
  const fmt=v=>String(+v.toFixed(3)).replace('.',',').replace('-','−')
  const seq=n=>Array.from({length:n},(_,i)=>i)
  function init(d,hint,az=-8,el=32,y=1,w=14){
    d.view(az,el,y,w);d.base();d.hint(hint)
  }
  function label(d,x,y,z,s,g,bg=navy,h=.45){d.tag(x,y,z,String(s),h,bg===gold||bg===light||bg===mint||bg===sky?navy:light,bg,g)}
  function wire(d,a,b,on,c=metal,r=.06,g){
    d.line(a,b,on?r*1.55:r,on?gold:c,g)
    if(on)d.ball(...a.map((x,i)=>(x+b[i])/2),r*2.45,light,g)
  }
  function rail(d,x1,x2,y,z,c=metal){
    d.line([x1,y,z],[x2,y,z],.069,c)
    for(const x of [x1,x2]){d.cyl(x,y*.5,z,.088,y,navy);d.ball(x,y,z,.14,c)}
  }
  function stud(d,x,y,z,r,c,g){
    d.cyl(x,y+.03,z,r*1.09,.10,navy,g)
    d.cyl(x,y+.14,z,r,.19,c,g)
    d.cyl(x,y+.245,z,r*.63,.026,cream,g)
  }
  function grid(d,x,y,z,w,h,n,m){
    d.box(x,y+h/2,z,w+.14,h+.15,.17,navy)
    for(let i=0;i<=n;i++)d.box(x-w/2+w*i/n,y+h/2,z+.1,.021,h,.021,deep)
    for(let j=0;j<=m;j++)d.box(x,y+h*j/m,z+.1,w,.021,.021,deep)
    d.box(x,y,z+.14,w,.05,.035,metal)
    d.box(x-w/2,y+h/2,z+.14,.05,h,.035,metal)
  }
  function globe(d,x,y,z,r,c,title,ops,on=false){
    const g=d.group(x,y,z,ops)
    d.cyl(0,-y+.07,0,r*.9,.13,navy,g)
    d.cyl(0,-y+.17,0,r*.78,.08,on?gold:metal,g)
    d.cyl(0,-y/2,0,.06,y,metal,g)
    d.ball(0,0,0,r,c,g)
    d.cyl(0,0,0,r*1.1,.092,on?gold:navy,g)
    d.ball(0,r*.96,0,.118,on?light:gold,g)
    label(d,0,r+.43,0,title,g,on?gold:navy)
    return g
  }
  function slider(d,x1,x2,z,key,name,v,min,max,step=.1,keep=true){
    const x=x1+(v-min)/(max-min)*(x2-x1)
    rail(d,x1,x2,.3,z)
    const g=d.group(x,.3,z,{name,plane:'xz',drop:X=>d.set(key,min+(X-x1)*(max-min)/(x2-x1),keep),click:()=>d.set(key,v>=max?min:v+step,keep),id:key+'-slider'})
    d.box(0,0,0,.65,.39,.65,gold,g)
    d.cyl(0,.29,0,.22,.25,light,g)
    label(d,0,.26,.34,name+' '+fmt(v),g,gold)
  }
  models[26]=(d,p,k,f)=>{
    init(d,'Kéo từng căn hộ qua vạch phân chia để đổi tập.',-6,43,.92,14.7)
    const {areas,prices,bits,w}=f.state
    for(const z of [-1.42,1.42]){
      d.box(0,.06,z,11.1,.1,2.46,z<0?'#358677':'#386f99')
      label(d,-4.89,.24,z,z<0?'Học':'Thử')
    }
    d.box(0,.07,0,11.3,.08,.09,gold)
    for(let i=0;i<5;i++){
      const x=-3.62+i*2.12,id='ABCDE'[i],train=(bits>>i)&1,to=bits^(1<<i),color=train?mint:sky
      const change=()=>{if(to&&to!==31)d.set('mask'+p.group,to);else d.jump(0)}
      const g=d.group(x,.13,train?-1.42:1.42,{name:'Căn '+id+' · '+areas[i]+' m²',id:'flat-'+i,drop:(u,y,z)=>{if(!!train!==(z<0))change();else d.jump(k)},click:change})
      const levels=2+(i>>1),h=.5+levels*.41
      d.box(0,.08,0,1.66,.16,1.68,navy,g)
      d.box(0,h/2+.14,0,1.37,h,1.25,color,g)
      d.box(0,h+.18,0,1.54,.17,1.41,train?green:blue,g)
      d.box(.3,h+.32,-.23,.54,.15,.55,light,g)
      d.box(-.29,.42,.64,.35,.52,.08,navy,g)
      d.box(.31,.33,.66,.38,.27,.08,cream,g)
      for(let r=0;r<levels;r++){
        for(let a=-1;a<=1;a++)d.box(.407*a,.84+r*.41,.63,.26,.26,.079,(a+r+i)%2?deep:gold,g)
        d.box(-.69,.84+r*.41,-.18,.07,.22,.58,navy,g)
      }
      label(d,0,h+.76,0,id+' · '+areas[i]+'m²',g,train?mint:sky,.413)
      const t=train?(k===1?prices[i]/areas[i]+'/m²':prices[i]):k<2?'?':k===2?'≈'+Math.round(areas[i]*w):prices[i]
      label(d,0,.18,.97,t,g,!train&&k>=2?gold:navy)
    }
  }
  models[27]=(d,p,k,f)=>{
    init(d,'Kéo hai núm vàng lên xuống để đổi b và độ dốc w.',-5,18,1.78,14)
    const X=x=>-4.65+x*2.25,Y=y=>.36+y*.274,at=x=>p.w*x+p.b
    grid(d,0,.36,-1,9.35,4.52,8,8)
    for(let i=0;i<=4;i++){
      label(d,X(i),.10,-.2,i,undefined,navy,.41)
      if(i)label(d,-5.24,Y(4*i),-.7,4*i,undefined,navy,.41)
    }
    f.state.pts.forEach(([x,y])=>{
      const xp=X(x),yp=Y(y)
      d.ball(xp,yp,-.57,x===3?.21:.135,x===3?coral:sky)
      if(k===3||x===3&&k>=1)d.line([xp,yp,-.57],[xp,Y(at(x)),-.57],x===3?.071:.03,coral)
    })
    d.line([X(0),Y(p.b),-.57],[X(4.15),Y(at(4.15)),-.57],.081,green)
    for(const i of [0,4]){
      const g=d.group(X(i),Y(at(i)),-.39,{id:'endpoint'+i,name:i?'Độ dốc w':'Độ lệch b',plane:'xy',drop:(x,y)=>d.set(i?'w':'b',i?((y-.36)/.274-p.b)/4:(y-.36)/.274,true),click:()=>d.set(i?'w':'b',i?(p.w===3?0:p.w+.5):(p.b+1)%5,true)})
      d.ball(0,0,0,.25,gold,g)
      d.line([0,0,0],[0,0,.45],.105,metal,g)
      d.ball(0,0,.45,.145,gold,g)
    }
    label(d,-2.5,.26,2.18,'b = '+fmt(p.b),null,gold)
    label(d,.55,.26,2.18,'ŷ = '+fmt(at(3)),null,mint)
    label(d,3.56,.26,2.18,'w = '+fmt(p.w),null,gold)
    label(d,X(3),Y(9)+.56,-.41,'y = 9')
  }
  models[28]=(d,p,k,f)=>{
    init(d,'Kéo viên bi ngang để đặt w ban đầu trong đoạn 1 đến 5.',-10,25,1.35,14.2)
    const {w,a,i,states,q}=f.state
    const X=v=>4.67*(v-3)/a,Y=v=>.31+3.8*((v-3)/a)**2
    for(let j=-12;j<12;j++){
      const x1=4.67*j/12,x2=4.67*(j+1)/12,y1=.31+3.8*(j/12)**2,y2=.31+3.8*((j+1)/12)**2
      d.box((x1+x2)/2,(y1+y2)/2,0,Math.hypot(x2-x1,y2-y1)+.03,.13,2.98,j%2?sky:'#8cb6cb').rotation.z=Math.atan2(y2-y1,x2-x1)
      for(const z of [-1.46,1.46])d.line([x1,y1+.1,z],[x2,y2+.1,z],.051,navy)
      if(j%4===0)d.cyl(x1,y1/2,0,.08,y1,metal)
    }
    d.cyl(4.67,2.05,0,.08,4.1,metal)
    const ball=d.group(X(w),Y(w)+.48,0,{id:'descent',name:'Tham số w',plane:'xy',drop:x=>d.set('start',3+x*a/4.67),click:()=>d.set('start',p.start%5+1)})
    d.ball(0,0,0,.44,gold,ball)
    label(d,0,.84,0,'w = '+fmt(w),ball,gold)
    if(f.line===1){
      const dx=.8,dy=dx*(w-3)*7.6/(a*4.67)
      d.line([X(w)-dx,Y(w)-dy+.14,1],[X(w)+dx,Y(w)+dy+.14,1],.055,coral)
    }
    for(let j=0;j<i;j++)d.ball(X(states[j]),Y(states[j])+.20,-.9,.12,coral)
    if(f.line===2&&q!==undefined)d.line([X(w),Y(w)+.48,0],[X(q),Y(q)+.48,0],.055,coral)
    for(const v of [3-a,3,3+a])label(d,X(v),.16,2.1,fmt(v))
    label(d,0,3.33,-1.75,'L = (w − 3)²',undefined,mint)
  }
  models[29]=(d,p,k,f)=>{
    init(d,'Kéo viên vàng đến giao điểm khác để phân loại lại.',-5,59,.58,13.95)
    const {pts,x,y,A,B}=f.state,X=v=>(v-4)*.94-.97,Z=v=>(3-v)*.94
    d.box(X(4),.08,0,7.97,.14,5.8,'#658994')
    for(let i=0;i<=8;i++)d.box(X(i),.17,0,.026,.02,5.66,sky)
    for(let j=0;j<=6;j++)d.box(X(4),.17,Z(j),7.55,.02,.026,sky)
    const g=d.group(X(x),.5,Z(y),{id:'query',name:'Điểm truy vấn',drop:(a,b,c)=>d.set('cell',10*snap(3-c/.94,1,5)+snap((a+.97)/.94+4,1,7),true),click:()=>d.jump(k<3?k+1:0)})
    d.cyl(0,-.21,0,.32,.14,navy,g)
    d.ball(0,.04,0,.26,gold,g)
    pts.forEach(({u,v,t},i)=>{
      const fx=X(u),fz=Z(v),on=k>=2?i<p.k:k===1&&i===0
      if(on){
        d.line([fx,.29,fz],[X(x),.34,Z(y)],.039,gold)
        d.cyl(fx,.218,fz,.314,.088,gold)
      }
      if(t){
        const tri=[[fx,.38,fz-.27],[fx-.24,.38,fz+.15],[fx+.24,.38,fz+.15]]
        for(let j=0;j<3;j++)d.line(tri[j],tri[(j+1)%3],.073,coral)
        d.cyl(fx,.327,fz,.156,.18,coral)
      }else d.ball(fx,.394,fz,.208,blue)
    })
    label(d,4.22,.24,-2.26,'k = '+p.k,undefined,gold)
    label(d,4.22,.24,-1.05,'Tròn   '+(k<2?'–':A),undefined,sky)
    label(d,4.22,.24,.08,'Tam giác   '+(k<2?'–':B),undefined,light,.395)
    label(d,4.22,.24,1.72,k===3?A>B?'Tròn':'Tam giác':'?',undefined,k===3?gold:navy)
  }
  models[30]=(d,p,k,f)=>{
    init(d,'Kéo cọc vàng theo trục ngang để đổi số mô hình.',-8,29,1.16,14.5)
    const {tr,va,i,b}=f.state,X=j=>-4.55+j*1.3
    for(const [values,z,color] of [[va,-1.13,coral],[tr,.39,green]]){
      values.forEach((v,j)=>{
        const h=v*.083
        d.box(X(j),h/2,z,.82,h,.78,j>i?deep:color)
        d.box(X(j),h+.073,z,.83,.14,.8,j===i?gold:j>i?metal:light)
        if(j===i)label(d,X(j),h+.5,z,v+'%',undefined,z<0?light:mint)
      })
    }
    rail(d,X(0),X(7),.24,2.36)
    const g=d.group(X(p.m-1),.31,2.36,{id:'candidate',name:'Mức phức tạp tối đa',drop:x=>d.set('m',1+(x+4.55)/1.3),click:()=>d.set('m',p.m===8?2:p.m+1)})
    d.box(0,.03,0,.77,.57,.65,gold,g)
    label(d,0,.63,0,'m = '+p.m,g,gold)
    label(d,-3.36,4.29,-2.03,'Xác thực',undefined,light)
    label(d,.16,4.20,-2.03,'Huấn luyện',undefined,mint)
    if(f.line===3){
      d.box(X(b),.05,-.35,1.1,.1,3.3,gold)
      label(d,3.75,3.85,-2.03,'Chọn '+(b+1),null,gold)
    }
  }


  models[31]=(d,p,k)=>{
    init(d,'Kéo nơ-ron lên xuống đổi x và b. Chạm dây để đổi w.',-9,40,1.04,14.3)
    const val=p.x1*p.w1+p.x2*p.w2+p.b
    const out=[4.46,1.42,.45],sum=[1.49,1.42,.45]
    for(const [j,z] of [[1,-1.58],[2,1.58]]){
      const key='x'+j,wKey='w'+j,v=p[key],w=p[wKey],x=-4.23,y=.68+v*.377,id=j===1?'₁':'₂'
      globe(d,x,y,z,.52,j===1?sky:green,'x'+id+' = '+v,{id:key,name:'Đầu vào '+j,plane:'xy',click:()=>d.set(key,(v+1)%6,true),drop:(a,b)=>d.set(key,snap((b-.68)/.377,0,5),true)},k===j-1)
      const g=d.group(0,0,0,{name:'Trọng số nhánh '+j,click:()=>d.set(wKey,w===3?-3:w+1,true)})
      wire(d,[x,y,z],sum,k===j-1,w<0?coral:green,.046+.041*Math.abs(w),g)
      label(d,-1.68,1.22,z+(j===1?-.36:.69),'w'+id+' = '+fmt(w),g,k===j-1?gold:navy)
    }
    const B=[1.49,.74+(p.b+2)*.44,-1.98]
    wire(d,B,sum,k===2,plum)
    globe(d,...B,.46,plum,'b = '+fmt(p.b),{id:'bias',name:'Độ lệch b',plane:'xy',click:()=>d.set('b',p.b===2?-2:p.b+1,true),drop:(x,y)=>d.set('b',snap((y-.74)/.44-2,-2,2),true)},k===2)
    wire(d,sum,out,k===3)
    globe(d,...sum,.71,gold,'Σ',{name:'Cộng các nhánh',click:()=>d.jump(2)},k===2)
    globe(d,...out,.66,green,'z = '+(k>=2?fmt(val):'?'),{name:'Xem tổng',click:()=>d.jump(3)},k===3)
    label(d,2.4,.29,2.36,k===0?'p₁ = '+fmt(p.x1*p.w1):k===1?'p₂ = '+fmt(p.x2*p.w2):'z = '+fmt(val),undefined,light,.5)
  }
  models[32]=(d,p,k)=>{
    init(d,'Kéo viên bi dọc trục ngang hoặc chọn một phím số.',-7,23,1.48,14)
    const X=z=>1.13*z,Y=z=>.65+.844*Math.max(0,z)
    grid(d,0,.65,-1.14,9.04,3.376,8,4)
    for(let i=1;i<=4;i++)label(d,-5.04,Y(i),-.85,i)
    for(let z=-4;z<=4;z++){
      const g=d.group(X(z),.16,1.89,{name:'Chọn z = '+fmt(z),click:()=>d.set('z',z,true)})
      d.box(0,0,0,.98,.24,1.45,p.z===z?gold:z<0?sky:mint,g)
      label(d,0,.27,0,fmt(z),g,p.z===z?gold:navy,.43)
    }
    for(const [a,b,c] of [[-4,0,blue],[0,4,green]]){
      d.box((X(a)+X(b))/2,(Y(a)+Y(b))/2,-.19,Math.hypot(X(b)-X(a),Y(b)-Y(a)),.15,1.12,c).rotation.z=Math.atan2(Y(b)-Y(a),X(b)-X(a))
      for(let z of [-.7,.28])d.line([X(a),Y(a)+.09,z],[X(b),Y(b)+.09,z],.043,light)
    }
    d.line([0,Y(-1),-.83],[0,Y(4),-.83],.035,metal)
    d.line([X(p.z),Y(0),.33],[X(p.z),Y(p.z),.33],.047,coral)
    const g=d.group(X(p.z),Y(p.z)+.44,-.2,{name:'Đầu vào z',plane:'xy',id:'relu',drop:x=>d.set('z',x/1.13,true),click:()=>d.jump(2)})
    d.ball(0,0,0,.37,gold,g)
    label(d,0,.69,0,'a = '+(k?Math.max(0,p.z):'?'),g,gold)
    label(d,-2.39,3.54,-.47,'ReLU(z) = max(0, z)',undefined,light,.49)
  }
  models[33]=(d,p,k)=>{
    init(d,'Kéo nút x lên xuống. Chạm từng lớp để truyền tín hiệu.',-10,36,1.14,14.55)
    const a=Math.max(0,p.x-1),b=Math.max(0,3-p.x)
    const input=[-4.32,1+(p.x+2)*.26,0],output=[4.32,1.64,0],h1=[0,2.15,-1.68],h2=[0,1.12,1.68]
    for(const [h,n,col] of [[h1,1,green],[h2,2,coral]]){
      wire(d,input,h,k===n,col,.091)
      wire(d,h,output,k===3,blue,.091)
      globe(d,...h,.61,n===1?mint:sky,'h'+(n===1?'₁':'₂')+' = '+(k>=n?n===1?a:b:'?'),{name:'Xem nhánh '+n,click:()=>d.jump(n)},k===n)
    }
    globe(d,...input,.61,gold,'x = '+fmt(p.x),{name:'Tín hiệu x',plane:'xy',id:'forward',drop:(x,y)=>d.set('x',(y-1)/.26-2,true),click:()=>d.set('x',p.x===6?-2:p.x+1,true)},!k)
    globe(d,...output,.71,green,'ŷ = '+(k===3?a+b:'?'),{name:'Kết quả',click:()=>d.jump(3)},k===3)
    label(d,-2.39,2.49,-1.43,'x − 1',undefined,mint)
    label(d,-2.39,1.12,1.82,'3 − x',undefined,light)
    label(d,2.57,2.12,.03,'Σ',null,gold,.54)
    label(d,0,.26,2.58,'ReLU',null,navy)
  }
  models[34]=(d,p,k)=>{
    init(d,'Kéo nút w lên xuống. Chạm từng khối để xem đạo hàm.',-5,37,1.14,14.35)
    const y=p.x*p.w,g=2*(y-3),grad=g*p.x,next=p.w-.1*grad
    const a=[-4.02,1+p.w*.63,-1.05],b=[0,1.91,-1.05],c=[4.02,1.91,-1.05],dd=[2.04,.86,1.73],e=[-2.04,.86,1.73]
    ;[[a,b],[b,c],[c,dd],[dd,e],[e,a]].forEach(([src,tgt],i)=>wire(d,src,tgt,k===i,i<2?green:coral,.094))
    globe(d,...a,.68,sky,'w = '+fmt(p.w),{name:'Trọng số ban đầu',id:'backprop',plane:'xy',drop:(x,b)=>d.set('w',(b-1)/.63,true),click:()=>d.set('w',p.w===3?0:p.w+.5,true)},k===4)
    globe(d,...b,.65,green,'ŷ = '+fmt(y),{name:'Tính dự đoán',click:()=>d.jump(0)},k===0)
    globe(d,...c,.65,coral,'L = '+(k?fmt((y-3)**2):'?'),{name:'Tính mất mát',click:()=>d.jump(1)},k===1)
    for(const [pt,j,v,title] of [[dd,2,g,'dL/dŷ'],[e,3,grad,'dL/dw']]){
      const slot=d.group(...pt,{name:title,click:()=>d.jump(j)})
      d.box(0,0,0,2.18,1.26,1.3,navy,slot)
      d.box(0,.59,0,2.21,.17,1.34,k===j?gold:coral,slot)
      label(d,0,.9,.16,title,slot,k===j?gold:light)
      label(d,0,.06,.81,k>=j?fmt(v):'?',slot)
    }
    label(d,0,.39,-.03,k===4?'w mới = '+fmt(next):'x = '+p.x,null,k===4?gold:mint)
  }
  models[35]=(d,p,k,f)=>{
    init(d,'Kéo chốt vàng ở góc khung. Chạm ô để lật điểm ảnh.',-5,56,.56,14)
    const {img,F,k:i,S,phase}=f.state
    const X=c=>-4.83+c*.859,Z=r=>-1.72+r*.86
    label(d,X(2),.5,-2.58,'Ảnh 5×5',undefined,sky)
    label(d,.54,.5,-2.58,'Bộ lọc',undefined,light)
    label(d,4.08,.5,-2.58,'Đặc trưng',undefined,mint)
    img.forEach((v,j)=>{
      const g=d.group(X(j%5),.17,Z(Math.floor(j/5)),{name:'Đổi điểm ảnh',click:()=>d.set('flips'+p.digit,p['flips'+p.digit]^(1<<j),true)})
      d.box(0,0,0,.798,.29,.798,v?navy:cream,g)
      if(v)d.cyl(0,.17,0,.103,.06,sky,g)
    })
    const frame=d.group(X(i%3+1),.51,Z(Math.floor(i/3)+1),{name:'Cửa sổ tích chập',id:'window',drop:(x,y,z)=>d.jump(1+2*(3*snap((z-Z(1))/.86,0,2)+snap((x-X(1))/.859,0,2))),click:()=>d.jump(Math.min(20,k+1))})
    for(const side of [-1,1]){
      d.box(1.28*side,0,0,.137,.2,2.66,gold,frame)
      d.box(0,0,1.28*side,2.66,.2,.137,gold,frame)
    }
    d.ball(-1.27,.115,-1.28,.226,gold,frame)
    d.box(0,0,-.43,2.52,.09,.083,gold,frame)
    for(let j=0;j<9;j++){
      const row=Math.floor(j/3),x=.54+(j%3-1)*.897,z=Z(row+1)
      d.box(x,.21,z,.846,.36,.814,j<3?gold:metal)
      label(d,x,.54,z,j<3?'1':'0',undefined,j<3?gold:navy,.391)
      const known=phase>=3||j<i||i===j&&phase===2,v=known?F[j]:0
      const g=d.group(x+3.54,.06,z,{name:'Đáp ứng ô '+(j+1),click:()=>d.jump(2*j+2)})
      const h=.23+v*.185
      d.box(0,h*.5,0,.818,h,.818,j===i&&phase<3?gold:known?green:deep,g)
      label(d,0,h+.17,0,known?v:'?',g,navy,.39)
    }
    label(d,.54,.32,2.14,'Trượt 1 ô',undefined,light)
    label(d,4.08,.32,2.14,phase<3?'Vùng '+(i+1):phase===3?'S = '+S:'Số '+(S>6?7:1),undefined,phase===4?gold:navy)
  }


  models[44]=(d,p,k,f)=>{
    init(d,'Kéo thanh vàng đổi α. Chạm các trụ để xem từng phép tính.',-8,27,1.07,14.7)
    const {w,t,m,v,g,mh,vh,next}=f.state
    const data=[g,m,v,mh,next],lbl=['g','m','v','m̂','w mới'],col=[sky,plum,mint,light,coral],den=[6,2,.15,6,6]
    for(let i=0;i<5;i++){
      const x=(i-2)*2.22,val=data[i],active=f.line===i,visible=i<3||i<=f.line
      const unit=d.group(x,0,-.75,{name:'Hiện '+lbl[i],click:()=>d.jump(5*(t-1)+i)})
      const h=visible?.12+Math.min(2.78,2.78*Math.abs(val)/den[i]):.06
      stud(d,0,0,0,.76,active?gold:metal,unit)
      d.cyl(0,.31+h*.5,0,.483,h,col[i],unit)
      d.cyl(0,.35+h,0,.51,.109,active?gold:navy,unit)
      label(d,0,h+.78,0,visible?fmt(val):'?',unit,active?gold:navy,.447)
      label(d,0,.38,1.12,lbl[i],unit,col[i]===light?light:navy,.47)
      if(i<4)wire(d,[x,.15,-.75],[x+2.22,.15,-.75],active)
    }
    label(d,0,3.66,-2.47,'w = '+fmt(w)+'    ·    v̂ = '+(f.line>=3?fmt(vh):'?'),null,light,.44)
    slider(d,-3.94,3.94,2.57,'alpha','α',p.alpha,.1,1,.1)
    label(d,-4.93,.41,2.52,'0,1')
    label(d,4.93,.41,2.52,'1')
  }
  models[45]=(d,p,k,f)=>{
    init(d,'Kéo nút vàng đổi p. Chạm nơ-ron để đổi mặt nạ.',-10,36,1.12,14.3)
    const {h,a,mask,u,sum}=f.state
    for(let i=0;i<4;i++){
      const x=-4.59+i*2.3,on=k===0||k===4||mask[i],v=k<2||k===4?h[i]:a[i]
      const y=.73+Math.min(2.12,v*.156)
      const g=d.group(x,0,-.22,{name:'Đổi mẫu mặt nạ',click:()=>d.set('seed',(p.seed+1)%3,true)})
      stud(d,0,0,0,.64,on?mint:coral,g)
      d.cyl(0,.46+(y-.46)*.5,0,.079,y-.46,on?light:navy,g)
      d.ball(0,y,0,.423,on?blue:deep,g)
      d.cyl(0,y,0,.481,.096,on?gold:coral,g)
      label(d,0,y+.78,0,on?fmt(v):'Tắt',g,on?mint:light)
      label(d,0,.25,1.08,'h'+['₁','₂','₃','₄'][i]+' = '+h[i],g)
      if(k>0&&k<4)label(d,0,2.92,-2.03,fmt(u[i]),g,on?mint:light)
      if(on)wire(d,[x,y,-.23],[4.38,1.91,-1.56],k===3||k===4,green,.058)
    }
    globe(d,4.38,1.91,-1.56,.66,gold,k===4?'10':k===3?fmt(sum):'Σ',{name:'Xem tổng',click:()=>d.jump(k===3?4:3)},k>=3)
    slider(d,-4.34,2.87,2.57,'p','p',p.p,0,.75,.25)
    label(d,4.55,.38,1.29,k===4?'Suy luận':'Học',null,light)
  }
  models[46]=(d,p,k,f)=>{
    init(d,'Kéo van vàng theo chiều ngang để thay đổi cổng quên f.',-7,32,1.05,14.2)
    const {prev,a,u,v,c,h,i}=f.state
    const points=[[-4.51,1.54,-.56],[-1.58,1.54,-.56],[1.46,1.54,-.56],[4.48,1.54,-.56]]
    for(let j=0;j<3;j++)wire(d,points[j],points[j+1],f.line===[0,2,3][j],green,.129)
    const labels=['c cũ','Giữ','c mới','h'],qty=[prev,u,c,h]
    points.forEach(([x,y,z],j)=>{
      const g=d.group(x,y,z,{name:labels[j],click:()=>d.jump(4*i+[0,0,2,3][j])})
      const col=[sky,plum,green,coral][j]
      d.cyl(0,-.82,0,.59,1.43,col,g)
      d.cyl(0,-1.35,0,.67,.23,navy,g)
      d.cyl(0,-.091,0,.67,.18,metal,g)
      d.ball(0,.16,0,.49,col,g)
      label(d,0,1.21,0,labels[j],g,light)
      label(d,0,.61,.16,j>1&&f.line<j?'?':fmt(qty[j]),g)
    })
    wire(d,[1.46,1.2,-2.31],[1.46,1.54,-.56],f.line===1,sky,.108)
    d.cyl(1.46,.59,-2.31,.46,1.12,sky)
    label(d,1.46,2.54,-2.56,'Ghi '+fmt(v),null,sky,.415)
    label(d,-2.52,2.52,-2.56,'Ứng viên '+fmt(a),null,mint,.415)
    slider(d,-4.28,2.62,2.17,'forget','f',p.forget,0,1)
    label(d,4.44,.44,2.04,'t = '+(i+1),null,light)
  }
  models[47]=(d,p,k,f)=>{
    init(d,'Kéo thanh r. Chạm vị trí 3 để bật hoặc bỏ mặt nạ.',-9,32,1.05,14.3)
    const {s,a,v,z}=f.state
    const center=[4.48,1.42,-.18]
    for(let i=0;i<3;i++){
      const x=-4.43+2.9*i,masked=i===2&&p.mask&&k>=1
      const col=masked?deep:[sky,green,plum][i],height=.23+(k<2?.69*(s[i]+2.14):a[i]*2.83)
      const g=d.group(x,0,-1.13,{name:i===2?'Bật hoặc tắt mặt nạ':'Xem trọng số',click:()=>i===2?d.set('mask',1-p.mask,true):d.jump(2)})
      const hh=masked?.28:height
      stud(d,0,.11,0,.79,col,g)
      d.box(0,.43+hh/2,0,1.05,hh,1.05,col,g)
      d.box(0,.45+hh,0,1.1,.12,1.1,masked?coral:light,g)
      label(d,0,.96+hh,0,masked?'Đã che':k<2?'s '+fmt(s[i]):'a '+fmt(a[i]),g,masked?light:navy,.421)
      label(d,0,.24,1.76,'v'+['₁','₂','₃'][i]+' = '+v[i],g,i===1?mint:light)
      if(!masked)wire(d,[x,.56+hh,-1.13],center,k===3,metal,k>=2?.025+a[i]*.12:.04)
    }
    globe(d,...center,.65,gold,k===3?'z '+fmt(z):'Σ',{name:'Tổng có trọng số',click:()=>d.jump(3)},k===3)
    slider(d,-4.58,3.54,2.43,'r','r',p.r,-3,3,.5)
  }
  models[48]=(d,p,k,f)=>{
    init(d,'Kéo cột vào lên xuống. Chạm khối giữa để đổi chiều mã.',-6,43,.93,14.5)
    const {x,z,y,loss}=f.state,X=j=>-4.13+2.75*j
    const zX=i=>z.length===1?0:(i-.5)*5.5
    z.forEach((q,i)=>{
      const unit=d.group(zX(i),.72,0,{name:'Đổi chiều mã',click:()=>d.set('mode',1-p.mode,true)})
      d.box(0,0,0,1.52,1.31,1.24,plum,unit)
      d.box(0,.63,0,1.58,.105,1.28,gold,unit)
      label(d,0,1.02,0,k?'z = '+fmt(q):'z',unit,light)
    })
    x.forEach((v,i)=>{
      const xi=X(i),code=zX(p.mode?0:i>>1),h=.24+.229*v,hh=.24+(k>=2?y[i]*.229:0)
      const edit=u=>d.set('pixels'+p.example,p['pixels'+p.example]+(u-v)*10**i,true)
      const unit=d.group(xi,h,2.02,{id:'v'+i,name:'Mức xám '+(i+1),plane:'xy',drop:(a,b)=>edit(snap((b-.24)/.229,0,8)),click:()=>edit((v+1)%9)})
      d.box(0,-h/2,0,1.12,h,1.12,blue,unit)
      d.box(0,0,0,1.18,.131,1.19,gold,unit)
      label(d,0,.38,.35,v,unit,gold)
      wire(d,[xi,.24,2.02],[code,.53,0],k===1,sky,.051)
      wire(d,[code,.53,0],[xi,.24,-2.02],k===2,mint,.051)
      d.box(xi,hh/2,-2.02,1.12,hh,1.12,green)
      label(d,xi,hh+.37,-2.02,k>=2?fmt(y[i]):'?',undefined,mint)
    })
    label(d,0,.79,2.17,k===3?'MSE '+fmt(loss):'Vào',null,navy,.405)
    label(d,0,.79,-2.17,'Ra',null,navy,.405)
  }
})();

