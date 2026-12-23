(() => {
  const ink='#203953', blue='#275ea0', teal='#047764', red='#b4482d', gold='#e69b24', white='#fffdf1', muted='#62768a';
  const fmt = n => Number(n.toFixed(4)).toString().replace('.',',').replace('-','−');
  const sig = n => (n>0?'+':'')+fmt(n);
  const fac = n => n<0?'('+fmt(n)+')':fmt(n);
  const range = n => Array.from({length:n},(_,i)=>i);
  const grad = (id,colors,rad=false) => {
    const tag = rad?'radialGradient':'linearGradient';
    return '<'+tag+' id="edu-'+id+'" '+(rad?'cx=".32" cy=".22" r=".8"':'x1="0" x2="0" y1="0" y2="1"')+'>'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</'+tag+'>'
  };
  const paint = id => 'url(#edu-'+id+')';
  const defs = '<defs>'+[
    grad('sky',['#fffee9','#f2ead2']),
    grad('aqua',['#e3fff9','#a3d7ce']),
    grad('ice',['#f7fdfd','#cadeed']),
    grad('peach',['#fff1df','#f0b995']),
    grad('slate',['#466482','#1d344b']),
    grad('yellow',['#fff8ba','#ffca58']),
    grad('ball',['#fffee1','#ffcf55','#d98418'],true),
    grad('sea',['#e0fffd','#66c5bc','#128275'],true),
    grad('fire',['#ffead2','#fd9e67','#c64b2f'],true),
    grad('lapis',['#eff9fe','#88bdeb','#326ba7'],true),
    '<pattern id="edu-grid" patternUnits="userSpaceOnUse" width="22" height="22"><path d="M22 0H0V22" fill="none" stroke="#6ea6b3" stroke-width=".8" opacity=".42"/></pattern>'
  ].join('')+'</defs>';
  const rect=(x,y,w,h,fill,stroke='none',r=6,b=1.4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${b}"/>`;
  const txt=(x,y,s,size=18,color=ink,w=600,align='middle')=>`<text x="${x}" y="${y+size*.34}" fill="${color}" text-anchor="${align}" font-size="${size}" font-weight="${w}" font-family="Arial,sans-serif">${s}</text>`;
  const circ=(x,y,r,fill,stroke='none',sw=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const path=(d,c=ink,w=2,fill='none',more='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="${fill}" ${more}/>`;
  const ln=(x,y,X,Y,c=ink,w=1.7,dash='')=>path(`M${x},${y} L${X},${Y}`,c,w,'none',dash?'stroke-dasharray="'+dash+'"':'');
  const arrow=(x,y,X,Y,c=ink,w=2) => {
    const a=Math.atan2(Y-y,X-x),l=11, dx=l*Math.cos(a),dy=l*Math.sin(a);
    return ln(x,y,X-dx/2,Y-dy/2,c,w)+path(`M${X},${Y} l${-dx+dy*.5},${-dy-dx*.5} l${-dy},${dx}Z`,c,1,c);
  };
  const plate=(x,y,w,h,g,stroke=muted,r=9,z=4)=>rect(x+1,y+z,w,h,'#26365033','none',r)+rect(x,y+z-1,w,h,stroke,stroke,r)+rect(x,y,w,h,paint(g),stroke,r)+ln(x+r,y+2,x+w-r,y+2,'#ffffffaa',1);

  const canvas = (art) => defs+rect(1,2,518,304,paint('grid'),'#9fb3ad',12,1)+art;
  const chip = (x,y,w,s,bg=ink,fg=white,sz=17)=>rect(x-w/2,y-15,w,30,bg,'none',8)+txt(x,y,s,sz,fg,700);
  const pick = (key,val,art)=>'<g data-set="'+key+'" data-value="'+val+'" style="cursor:pointer">'+art+'</g>';
  const frame=(line,msg,svg,...stats)=>({line,msg,svg:canvas(svg),stats});
  const number=(name,label,value,min,max,step=1)=>({name,label,value,min,max,step,slider:true});
  const choice=(name,label,options,value=0)=>({name,label,value,options});
  const hidden=(name,value)=>({name,value,hidden:true});
  const dot=(x,y,r,g='sea',s=teal)=>circ(x+1,y+2,r,'#26365033')+circ(x,y,r,paint(g),s);
  const motion=()=>typeof matchMedia==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  function slide(art,dx,dy,duration=.42){
    if(!motion()||!dx&&!dy)return art
    return '<g><animateTransform attributeName="transform" type="translate" from="'+dx+' '+dy+'" to="0 0" dur="'+duration+'s" calcMode="spline" keySplines=".22 .71 .24 1" values="'+dx+' '+dy+';0 0"/>'+art+'</g>'
  }
  function pulse(x,y,X,Y){
    if(!motion())return ''
    return '<g pointer-events="none"><animateTransform attributeName="transform" type="translate" from="'+x+' '+y+'" to="'+X+' '+Y+'" dur=".54s" fill="freeze"/><animate attributeName="opacity" values="0;1;1;0" dur=".54s" fill="freeze"/>'+dot(0,0,7,'ball','#a6631a')+'</g>'
  }
  const tag=(x,y,w,s,active=false)=>chip(x,y,w,s,active?'#ffdc85':'#fef8e9',active?'#633917':ink,17);
  const apart=(x,y,n)=> {
    let out=rect(x-27,y-16,54,40,'#b1d3db',ink,2)+rect(x-19,y-23,38,47,'#efce91',ink,2)
    for(let a=0;a<3;a++)for(let b=0;b<3;b++)out+=rect(x-14+11*a,y-18+11*b,6,7,(n+a*b)%3?'#507893':'#fffbcb',ink,1,1);
    return out+rect(x-6,y+14,12,10,ink,ink,1)+ln(x-30,y+25,x+30,y+25,ink,3)
  };
  lessons[26]={
    alias:'train test split, feature, label',
    title:'Đặc trưng, nhãn và chia tập',
    intro:'Biết diện tích căn hộ, ta có thể ước tính giá bán. Cần giữ lại vài căn để kiểm tra xem máy dự đoán tốt đến đâu.',
    steps:['Diện tích x là thông tin đầu vào. Giá bán y là nhãn cần dự đoán.','Học đơn giá trung bình từ các căn trong tập huấn luyện.','Che giá tập kiểm thử. Dự đoán trước rồi mới mở giá để đối chiếu.'],
    code:['T, K = chia_tập(các_căn_hộ)','w = trung_bình(y / x với mỗi căn ở T)','ŷ = w × x     # chỉ dùng x của căn ở K','sai_số = |ŷ − y|'],
    detail:'Mỗi căn hộ là một mẫu. Đặc trưng mô tả những gì ta biết lúc dự đoán. Nhãn là giá trị muốn biết. Ví dụ này dùng giá tính theo triệu đồng và chỉ một đặc trưng là diện tích tính theo m².\nThử kéo căn hộ sang vùng khác để thay đổi hai nhóm. Đơn giá được tính bằng cách lấy trung bình cộng các đơn giá, mỗi căn có một phiếu ngang nhau. Hai nhóm đều cần ít nhất một căn.\nTrong thực tế, nếu dùng kết quả kiểm thử để chọn cách dự đoán, bạn sẽ cần một tập kiểm thử mới để đánh giá khách quan.',
    quiz:['Dùng diện tích để dự đoán giá bán. Đâu là nhãn?',['Diện tích căn hộ','Giá bán thực tế','Mã căn hộ'],1,'Nhãn là giá trị cần dự đoán. Mã căn hộ chỉ giúp phân biệt các mẫu.'],
    params:[choice('group','Cách chia',['Cách 1','Cách 2','Cách 3']),hidden('mask0',7),hidden('mask1',21),hidden('mask2',10)],
    sim({group,...masks}){
      const areas=[40,50,60,70,80],prices=[800,1100,1080,1470,1520],ord=range(5)
      const bits=masks['mask'+group]
      const train=i=>bits>>i&1,T=ord.filter(train),K=ord.filter(i=>!train(i))
      const w=T.reduce((a,i)=>a+prices[i]/areas[i],0)/T.length
      return range(4).map(t=>{
        let art=txt(260,23,'Chạm thẻ để chuyển nhóm',17)
        ord.forEach(i=>{
          const x=58+i*101,h=train(i),color=h?teal:blue,next=bits^(1<<i)
          let card=plate(x-46,48,92,136,h?'aqua':'ice',color,7)+txt(x,63,'Căn '+ 'ABCDE'[i],17,color,700)+apart(x,103,i)
          card+=txt(x,145,areas[i]+' m²',17)+txt(x,169,h||t===3?prices[i]:'? triệu',18,color)
          card+=arrow(x,194,x,216,color)+chip(x,238,92,h?'Học':'Kiểm thử',h?teal:white,h?white:blue,16)
          if(t===1&&h)card+=chip(x,279,88,fmt(prices[i]/areas[i])+'/m²',ink)
          if(t>=2&&!h)card+=chip(x,279,93,(t===2?'≈ ':'Δ ')+fmt(Math.round(t===2?w*areas[i]:Math.abs(w*areas[i]-prices[i]))),t===3?red:ink)
          art+=next===31||next===0?card:pick('mask'+group,next,card)
        })
        if(!t)art+=txt(260,277,'Giá bán tính theo triệu đồng',17,muted)
        const msgs=['Kéo căn hộ để đổi nhóm. Mỗi nhóm cần ít nhất một căn. Giá kiểm thử được che khi học.','Chia giá cho diện tích từng căn học. Đơn giá trung bình là '+fmt(+w.toFixed(2))+' triệu đồng/m².','Lấy đơn giá đã học nhân với diện tích từng căn kiểm thử. Kết quả làm tròn đến triệu đồng.','Mở nhãn kiểm thử. Δ là độ lệch tuyệt đối giữa giá dự đoán và giá thật, làm tròn đến triệu đồng.']
        return {...frame(t,msgs[t],art,'Học · '+T.length,'Kiểm thử · '+K.length,...(t?['w ≈ '+fmt(+w.toFixed(2))]:[])),state:{areas,prices,bits,w}}
      })
    }
  }
  const axes=(xs,ys,X,Y,xlabel,ylabel)=>{
    let out=''
    xs.forEach(v=>{out+=ln(X(v),44,X(v),261,'#7892aa66',1)+txt(X(v),281,fmt(v),16)})
    ys.forEach(v=>{out+=ln(55,Y(v),485,Y(v),'#7892aa66',1)+txt(42,Y(v),fmt(v),16,ink,600,'end')})
    return out+arrow(55,261,500,261,ink)+arrow(55,261,55,33,ink)+txt(26,19,ylabel,17,ink,700,'start')+txt(508,283,xlabel,17,ink,700,'end')
  }
  lessons[27]={
    alias:'linear regression',
    title:'Hồi quy tuyến tính',
    intro:'Một đường thẳng cho ta dự đoán ở mỗi giá trị đầu vào. Đoạn nối dọc từ đường tới điểm thật cho thấy độ lệch.',
    steps:['Hệ số w cho biết dự đoán tăng bao nhiêu khi x tăng 1 đơn vị.','Độ lệch b là giá trị dự đoán tại x = 0.','Tại x = 3, so dự đoán ŷ với giá trị thật y = 9. Bình phương sai số để đo mức phạt.'],
    code:['x = 3, y = 9','ŷ = w × x + b','e = y − ŷ','L = e²'],
    detail:'Dấu mũ trên ŷ cho biết đây là dự đoán. Mỗi chấm xanh hoặc đỏ là một quan sát. Đổi b để tịnh tiến cả đường thẳng lên xuống. Đổi w để xoay đường quanh giao điểm với trục đứng.\nĐặt w = 2 và b = 3. Đường đi qua quan sát x = 3, nhưng đã khớp tất cả các điểm khác chưa? Khi huấn luyện, ta thường tối thiểu hóa trung bình bình phương sai số trên toàn bộ tập học. Nếu chỉ cộng sai số có dấu, dự đoán quá cao và quá thấp có thể triệt tiêu lẫn nhau.',
    quiz:['Với x = 3, w = 2 và b = 1, mô hình dự đoán bao nhiêu?',['7','9','6'],0,'Nhân 2 với 3 rồi cộng 1 được 7. Giá trị thật 9 chưa tham gia phép dự đoán.'],
    params:[number('w','Hệ số w',2,0,3,.5),number('b','Độ lệch b',1,0,4)],
    sim({w,b}) {
      const X=x=>55+95*x,Y=y=>261-13.5*y,p=3*w+b,e=9-p
      const pts=[[.4,2],[.9,3.4],[1.5,3.9],[2,6.7],[2.5,5.4],[3,9],[3.4,7.9],[3.9,10.5],[4.25,10]]
      return range(4).map(t=>{
        let art=axes(range(5),[0,4,8,12,16],X,Y,'x','y')+chip(258,22,204,'ŷ = '+fmt(w)+'x + '+b)
        art+=ln(55,Y(b),X(4.45),Y(4.45*w+b),teal,4)+ln(X(3),261,X(3),Y(Math.max(p,9)),red,2,'4 5')
        if(t===3)art+=pts.map(([x,y])=>ln(X(x),Y(y),X(x),Y(w*x+b),red,2,'4 3')).join('')
        pts.forEach(([x,y])=>{art+=dot(X(x),Y(y),x===3?9:6,'lapis',blue)})
        art+=chip(X(3)-63,Y(9)-19,76,'y = 9',blue)
        if(t>0){
          art+=ln(X(3),Y(p),X(3),Y(9),red,t>1?5:2)+circ(X(3),Y(p),10,'none',red,3)
          art+=chip(X(3)+63,p<3?Y(p)-22:p>=9?Y(p)-22:Y(p)+11,86,'ŷ = '+fmt(p),red)
        }
        const msgs=['Đổi w để xoay đường, đổi b để nâng hoặc hạ đường. Chấm lớn là điểm cần xét tại x = 3.','Tại x = 3, dự đoán ŷ = '+fmt(w)+' × 3 + '+b+' = '+fmt(p)+'.','Sai số e = 9 − '+fmt(p)+' = '+fmt(e)+'. '+(e>0?'Mô hình dự đoán thấp.':e<0?'Mô hình dự đoán cao.':'Đường đi qua điểm thật.'),'L = '+fac(e)+'² = '+fmt(e*e)+' cho riêng điểm x = 3. Các đoạn đỏ còn lại minh họa sai số tại điểm khác.']
        return {...frame(t,msgs[t],art,'x = 3','y = 9',t===0?'b = '+fmt(b):t===1?'ŷ = '+fmt(p):t===2?'e = '+fmt(e):'L = '+fmt(e*e)),state:{pts}}
      })
    }
  }
  lessons[28]={
    alias:'gradient descent',
    title:'Hạ gradient',
    intro:'Hãy tìm đáy đường cong sai số. Gradient cho biết chiều tăng nhanh của sai số, nên ta thử bước theo chiều ngược lại.',
    steps:['Đặt viên bi tại w. Độ cao L cho biết mức sai số.','Đạo hàm g âm thì tăng w, g dương thì giảm w.','Tốc độ học η quyết định độ dài mỗi bước. Bước quá lớn có thể vượt đáy và đi xa dần.'],
    code:['L = (w − 3)²','g = 2 × (w − 3)','Δw = −η × g','w = w + Δw'],
    detail:'Trong mô hình một biến này, gradient chính là đạo hàm. Đồ thị diễn tả hàm mất mát, viên bi chỉ vị trí của tham số sau từng lần cập nhật.\nThử η = 0,5. Một bước đủ để tới đáy vì g bằng hai lần khoảng cách có dấu đến 3. Với η = 0,75, viên bi đi qua đáy rồi quay lại gần hơn. Với η = 1, viên bi dao động đều nếu chưa ở đáy. Với η = 1,25, độ lệch tăng 50% mỗi bước. Đây là tính chất của hàm bậc hai cụ thể này.',
    quiz:['Bắt đầu tại w = 1, η = 0,25. Sau một bước, w bằng bao nhiêu?',['0','3','2'],2,'g = 2 × (1 − 3) = −4. Trừ đi 0,25 × (−4) tức là cộng 1 vào w.'],
    params:[number('eta','Tốc độ η',.25,.25,1.25,.25),number('start','w ban đầu',1,1,5)],
    sim({eta,start}){
      const states=[start]
      while(states.length<5&&states.at(-1)!==3)states.push(states.at(-1)-eta*2*(states.at(-1)-3))
      const a=Math.max(3,Math.ceil(Math.abs(states.at(-1)-3))),X=w=>257+(w-3)*191/a,Y=L=>261-202*L/a**2
      const loss=w=>(w-3)**2
      let art=axes([3-a,3,3+a],[0,a*a],X,Y,'w','L')+path('M'+X(3-a)+',59 Q257,463 '+X(3+a)+',59',teal,4)
      art+=chip(260,22,191,'L = (w − 3)²',ink)
      const f=[]
      function add(i,line,msg){
        const w=states[i],q=states[i+1],x=X(w),y=Y(loss(w))
        let s=art
        states.slice(0,i).forEach((v,j)=>{
          let n=states[j+1]
          s+=ln(X(v),Y(loss(v)),X(n),Y(loss(n)),muted,2,'3 5')+circ(X(v),Y(loss(v)),5,white,muted)
        })
        s+=ln(x,y,x,261,red,1.5,'4 4')
        if(line===1&&w!==3){
          const h=.26*a,g=2*(w-3)
          s+=ln(X(w-h),Y(loss(w)-g*h),X(w+h),Y(loss(w)+g*h),red,3)
        }
        if(line===2&&q!==undefined&&Math.abs(X(q)-x)>12)s+=arrow(x,y,X(q),Y(loss(q)),blue,3)
        const prev=states[i-1]??w
        s+=slide(dot(x,y,14,'ball','#a76316'),X(prev)-x,Y(loss(prev))-y)+chip(257,71,125,'w = '+fmt(w),ink)
        f.push({...frame(line,msg,s,'L = '+fmt(loss(w)),'g = '+fmt(2*(w-3)),'Lần '+i),state:{w,i,q,a,states}})
      }
      add(0,0,start===3?'Đã ở đáy. Đổi w ban đầu để xem các bước cập nhật.':'Viên bi bắt đầu ở w = '+start+'. Đích là đáy đường cong tại w = 3.')
      states.forEach((w,i)=>{
        if(i===states.length-1)return
        const g=2*(w-3),n=states[i+1]
        add(i,1,'Đạo hàm g = '+fmt(g)+'. Đường tiếp tuyến màu đỏ '+(g<0?'dốc xuống về bên phải.':'dốc lên về bên phải.'))
        add(i,2,'Δw = −'+fmt(eta)+' × '+fac(g)+' = '+fmt(n-w)+'. Cập nhật ngược chiều gradient.')
        add(i+1,3,'w mới = '+fmt(n)+'. '+(n===3?'Đã đến đáy, L bằng 0.':eta>1?'Sai số tăng. Thử giảm tốc độ học.':eta===1?'Đổi phía nhưng vẫn cách đáy như cũ.':'Khoảng cách đến đáy đã giảm.'))
      })
      if(start===3)add(0,3,'Vì g bằng 0, thao tác cập nhật giữ nguyên w = 3 với mọi tốc độ học.')
      return f
    }
  }


  lessons[29]={
    alias:'k-NN, KNN, k-nearest neighbors',
    title:'K láng giềng gần nhất',
    intro:'Một điểm chưa có nhãn sẽ thuộc nhóm nào? Thuật toán k-NN hỏi những điểm ở gần nhất và chọn nhãn được nhiều phiếu nhất.',
    steps:['Đặt điểm mới trên lưới. Tính khoảng cách đến từng mẫu đã biết.','Sắp mẫu từ gần đến xa rồi giữ lại k điểm đầu tiên.','Mỗi láng giềng bỏ một phiếu theo nhãn của nó. Đổi k để xem đa số có thay đổi không.'],
    code:['d = √((x − u)² + (y − v)²)','xếp_tăng_dần(theo = d)','nhóm = k_mẫu_đầu_tiên','kết_quả = nhãn_nhiều_phiếu_nhất(nhóm)'],
    detail:'Hai trục trong hình dùng cùng tỉ lệ nên có thể đo khoảng cách bằng đường thẳng. Thử kéo viên vàng đến các giao điểm rồi so kết quả với k = 1 và k = 3. Nếu hai điểm cách đều, ví dụ này ưu tiên mẫu xuất hiện trước trong danh sách.\nKhi một trục là tiền và trục kia là số phòng, độ lớn của tiền có thể lấn át đặc trưng còn lại. Người ta thường chuẩn hóa các đặc trưng dựa trên tập huấn luyện trước khi đo khoảng cách.',
    quiz:['Ba điểm gần nhất lần lượt là tròn, tam giác, tam giác. Với k = 3, chọn gì?',['Tròn','Tam giác','Hòa phiếu'],1,'Hai láng giềng mang nhãn tam giác. Mẫu gần nhất chỉ có một phiếu như hai mẫu còn lại.'],
    params:[number('k','Số láng giềng k',3,1,7,2),hidden('cell',34)],
    sim({k,cell}){
      const x=cell%10,y=Math.floor(cell/10),X=v=>36+36*v,Y=v=>268-36*v
      const pts=[[3.48,3.48,0],[5.40,3.52,1],[4.5,1.48,1],[2.5,4.5,0],[1.5,2.5,0],[5.6,5.5,1],[2.5,1.5,0],[7.5,2.5,1],[6.5,.5,1],[1.5,5.6,0],[3.5,5.5,0],[7.5,4.5,1]].map(([u,v,t])=>({u,v,t,d:Math.hypot(u-x,v-y)})).sort((a,b)=>a.d-b.d)
      const shape=(u,v,t)=>t?path('M'+u+','+(v-11)+'l11,19h-22Z',red,2,paint('fire')):dot(u,v,9,'lapis',blue)
      let base='<defs><clipPath id="edu-knn"><rect x="7" y="6" width="344" height="297"/></clipPath></defs>'
      range(9).forEach(i=>{
        base+=ln(X(i),Y(0),X(i),Y(6),'#829aaa',1)+txt(X(i),287,i,15)
        if(i<7)base+=ln(X(0),Y(i),X(8),Y(i),'#829aaa',1)+txt(19,Y(i),i,15)
      })
      base+=arrow(X(0),Y(0),344,Y(0))+arrow(X(0),Y(0),X(0),27)+txt(50,24,'y')+txt(343,286,'x')
      return range(4).map(t=>{
        const near=pts.slice(0,k),B=near.filter(o=>o.t).length,A=k-B
        let art=base+'<g clip-path="url(#edu-knn)">'
        if(t>=2)art+=circ(X(x),Y(y),near.at(-1).d*36,'#eeb94830',gold,2)
        pts.forEach((o,i)=>{
          if(t<2||i<k)art+=ln(X(x),Y(y),X(o.u),Y(o.v),t<2?'#596e8790':ink,t<2?1:2,'5 4')
        })
        pts.forEach(({u,v,t:m},i)=>{
          if(t>=2&&i<k)art+=circ(X(u),Y(v),15,'none',gold,3)
          art+=shape(X(u),Y(v),m)
        })
        if(t===1)art+=ln(X(x),Y(y),X(near[0].u),Y(near[0].v),red,3)+circ(X(near[0].u),Y(near[0].v),14,'none',gold,3)
        art+=circ(X(x),Y(y),12,'#ffdf8b',ink,2)+(t===3?shape(X(x),Y(y),A>B?0:1):txt(X(x),Y(y),'?',18))+'</g>'
        for(let i=1;i<8;i++)for(let j=1;j<6;j++)art+=pick('cell',j*10+i,rect(X(i)-18,Y(j)-18,36,36,'transparent','none',0))
        art+=plate(358,21,149,264,'sky',muted)+txt(432,48,'Bỏ phiếu',19)+chip(432,86,126,'k = '+k,ink)
        art+=shape(378,126,0)+txt(403,126,'Tròn',16,ink,600,'start')+txt(490,126,t>=2?A:'–',19,blue)
        art+=shape(378,164,1)+txt(397,164,'Tam giác',16,ink,600,'start')+txt(490,164,t>=2?B:'–',19,red)
        art+=ln(373,192,490,192,muted,1)+txt(432,216,t===1?'Gần nhất':'Kết quả',16)+chip(432,252,128,t===3?(A>B?'Tròn':'Tam giác'):t===1?'d ≈ '+fmt(+near[0].d.toFixed(2)):'?',t===3?(A>B?blue:red):muted)
        const msg=['Kéo viên vàng đến một giao điểm trong lưới. Hai trục có cùng tỉ lệ.','Mẫu gần nhất cách điểm mới khoảng '+fmt(+near[0].d.toFixed(2))+' đơn vị, thuộc nhóm '+(near[0].t?'tam giác.':'tròn.'),'Độ dài đoạn vàng xa nhất xấp xỉ '+fmt(+near[k-1].d.toFixed(2))+'. Đế vàng đánh dấu '+k+' mẫu được chọn.','Nhóm '+(A>B?'tròn':'tam giác')+' thắng '+Math.max(A,B)+'–'+Math.min(A,B)+'. Đổi k và thử lại.']
        return {...frame(t,msg[t],art,'Điểm ('+x+', '+y+')','k = '+k,'12 mẫu'),state:{pts,x,y,A,B}}
      })
    }
  }
  lessons[30]={
    alias:'overfitting, cross-validation',
    title:'Quá khớp và chọn mô hình',
    intro:'Một mô hình nhớ cả nhiễu trong dữ liệu học có thể mắc nhiều lỗi hơn trên mẫu mới. Hãy so sánh hai nhóm cột sai số.',
    steps:['Huấn luyện nhiều mô hình có độ phức tạp tăng dần.','Chọn mô hình có lỗi xác thực thấp nhất trong số đã thử.','Chỉ sau khi chốt lựa chọn mới đánh giá trên tập kiểm thử độc lập.'],
    code:['với độ_phức_tạp từ 1 đến m','    học trên tập huấn luyện','    tính lỗi trên tập xác thực','chọn mô hình có lỗi xác thực nhỏ nhất'],
    detail:'Đồ thị dùng số liệu minh họa. Tỉ lệ lỗi là phần trăm dự đoán sai trên mỗi tập. Nếu cả hai tỉ lệ đều cao, mô hình có thể quá đơn giản. Nếu lỗi huấn luyện tiếp tục giảm còn lỗi xác thực tăng bền vững, hãy xem xét quá khớp.\nThử giảm giới hạn m xuống 3. Ta chỉ có thể chọn trong số các mô hình đã đánh giá. Khi tăng m, quan sát dấu chọn nằm ở đâu so với điểm có lỗi huấn luyện thấp nhất. Giữ kín tập kiểm thử trong suốt quá trình này.',
    quiz:['Lỗi học tiếp tục giảm, lỗi xác thực tăng kéo dài. Dấu hiệu gì đáng chú ý?',['Thiếu khớp','Tập học trống','Quá khớp'],2,'Mô hình ngày càng vừa với mẫu đã học nhưng dự đoán kém hơn trên dữ liệu xác thực.'],
    params:[number('m','Độ phức tạp tối đa',8,2,8),choice('noise','Nhiễu',['Thấp','Cao'])],
    sim({m,noise}){
      const tr=noise?[43,35,24,15,10,7,4,1]:[37,27,18,12,8,6,4,2],va=noise?[45,37,31,29,31,36,41,46]:[39,29,21,16,14,16,19,24]
      const X=v=>62+(v-1)*59,Y=v=>261-4.25*v
      let base=axes(range(8).map(i=>i+1),[0,10,20,30,40,50],X,Y,'m','Lỗi (%)')
      base+=chip(222,23,164,'Huấn luyện',teal)+chip(406,23,151,'Xác thực',red)
      const f=[]
      function draw(i,line,msg){
        const b=va.indexOf(Math.min(...va.slice(0,i+1)))
        let art=base+ln(X(i+1),48,X(i+1),261,muted,1.5,'5 4')
        if(line===3)art+=rect(X(b+1)-16,49,32,212,'#f4bd4d4a',gold)
        for(const a of [tr,va]){
          const c=a===tr?teal:red
          a.forEach((v,j)=>{
            if(j)art+=ln(X(j),Y(a[j-1]),X(j+1),Y(v),j>i?c+'55':c,j>i?2:3,a===tr?'':'6 4')
            art+=circ(X(j+1),Y(v),j===i?7:5,a===tr?(j<=i?c:c+'55'):white,j>i?c+'55':c,2.4)
          })
        }
        if(line===3)art+=chip(X(b+1),va[b]>30?217:78,97,'✓ m = '+(b+1),ink)
        f.push({...frame(line,msg,art,'m = '+(i+1),'Học '+tr[i]+'%','Xác thực '+va[i]+'%'),state:{tr,va,i,b}})
      }
      draw(0,0,'Cột xanh là lỗi học, cột đỏ là lỗi xác thực. Cột xám thuộc những mức chưa xét.')
      for(let i=1;i<m;i++){
        draw(i,1,'Mức '+(i+1)+' làm lỗi huấn luyện giảm từ '+tr[i-1]+'% xuống '+tr[i]+'%.')
        draw(i,2,'Lỗi xác thực '+(va[i]>va[i-1]?'tăng':'giảm')+' từ '+va[i-1]+'% '+(va[i]>va[i-1]?'lên':'xuống')+' '+va[i]+'%. '+(va[i]>va[i-1]?'Mô hình phức tạp hơn lại dự đoán kém hơn.':'Mô hình dự đoán tốt hơn trên tập xác thực.'))
      }
      const b=va.indexOf(Math.min(...va.slice(0,m)))
      draw(m-1,3,'Chọn mức '+(b+1)+' vì lỗi xác thực thấp nhất trong '+m+' mức đã thử là '+va[b]+'%. Chưa dùng tập kiểm thử.')
      return f
    }
  }


  const node=(x,y,r,v,on=false,color='ice',sz=23)=>{
    const stroke=on?'#a76b20':ink
    return circ(x+1,y+5,r+4,'#35425340')+circ(x,y+3,r+3,ink,ink)+circ(x,y,r+3,paint('slate'),ink)+circ(x,y,r-2,paint(on?'yellow':color),stroke,2)+path('M'+(x-r+5)+','+y+' A'+(r-5)+','+(r-5)+' 0 0 1 '+(x+r-5)+','+y,'#ffffffba',2)+txt(x,y,v,sz,ink,700)
  }
  const wire=(x,y,X,Y,on=false,v=1)=>{
    const w=2+Math.abs(v)*1.6,c=on?gold:v<0?red:teal
    return ln(x,y,X,Y,'#2b425b',w+2)+ln(x,y,X,Y,c,w)+ln(x,y-1,X,Y-1,'#fffdfa88',1.4)+ (on?pulse(x,y,X,Y):'')
  }
  const nextVal=(v,lo=0,hi=5)=>v===hi?lo:v+1
  const labelNode=(x,y,v,l,on,c='ice')=>node(x,y,33,v,on,c)+txt(x,y+56,l,17)
  lessons[31]={
    alias:'neuron, affine, perceptron',
    title:'Nơ-ron và tổng có trọng số',
    intro:'Một nơ-ron kết hợp nhiều tín hiệu. Trọng số âm làm giảm tổng khi đầu vào dương, trọng số dương làm tăng tổng.',
    steps:['Nhân từng đầu vào với trọng số trên dây tương ứng.','Cộng các tích, rồi cộng độ lệch b. Dây dày hơn có trọng số lớn hơn về độ lớn.','Kết quả z là tổng trước khi áp dụng hàm kích hoạt.'],
    code:['p₁ = x₁ × w₁','p₂ = x₂ × w₂','z = p₁ + p₂ + b','trả về z'],
    detail:'Trọng số đo độ nhạy của tổng với từng đầu vào. Khi tăng x₁ thêm một đơn vị, z thay đổi đúng w₁ nếu mọi thứ khác giữ nguyên. Độ lệch dịch chuyển tổng ngay cả khi cả hai đầu vào bằng 0.\nChạm các nút x₁ và x₂ để đổi giá trị từ 0 đến 5, hoặc nút b để đổi độ lệch từ −2 đến 2. Thử đặt w₂ = 0 rồi thay đổi x₂. Nhánh dưới còn tác động đến tổng không? Bài kế tiếp sẽ cho z đi qua một hàm kích hoạt.',
    quiz:['Với x = (2, 3), w = (1, −1) và b = 2 thì z bằng bao nhiêu?',['1','7','−1'],0,'Tổng gồm 2 × 1, 3 × (−1) và độ lệch 2. Ta được 2 − 3 + 2 = 1.'],
    params:[number('w1','Trọng số w₁',1,-3,3),number('w2','Trọng số w₂',-1,-3,3),hidden('x1',2),hidden('x2',3),hidden('b',2)],
    sim({w1,w2,x1,x2,b}){
      const a=x1*w1,c=x2*w2,z=a+c+b
      return range(4).map(t=>{
        let art=wire(64,76,290,164,t===0,w1)+wire(64,227,290,164,t===1,w2)+wire(290,53,290,164,t===2)+arrow(329,164,406,164,t===3?teal:ink,4)
        art+=tag(162,63,119,'w₁ = '+sig(w1),t===0)+tag(162,249,115,'w₂ = '+sig(w2),t===1)
        art+=pick('x1',nextVal(x1),labelNode(64,76,x1,'x₁',t===0))+pick('x2',nextVal(x2),labelNode(64,227,x2,'x₂',t===1))
        art+=pick('b',nextVal(b,-2,2),node(290,53,31,sig(b),t===2,'peach'))+txt(345,53,'b',20)
        art+=node(290,164,39,'Σ',t===2,'aqua',32)+node(450,164,37,t===3?fmt(z):'?',t===3,'aqua')+txt(450,221,'Tổng z')
        art+=chip(292,265,136,t===0?'p₁ = '+fmt(a):t===1?'p₂ = '+fmt(c):'z = '+fmt(z),ink)
        const msg=['Chạm x₁, x₂ hoặc b để đổi số. Nhánh trên cho '+x1+' × '+fac(w1)+' = '+fmt(a)+'.','Nhánh dưới cho '+x2+' × '+fac(w2)+' = '+fmt(c)+'. '+(w2===0?'Trọng số 0 loại bỏ ảnh hưởng của đầu vào.':''),'Cộng cả hai nhánh và độ lệch. '+fmt(a)+' + '+fac(c)+' + '+fac(b)+' = '+fmt(z)+'.','Nơ-ron chuyển tổng z = '+fmt(z)+' đến hàm kích hoạt.']
        return frame(t,msg[t],art,'p₁ = '+fmt(a),'p₂ = '+fmt(c),'b = '+fmt(b),...(t>=2?['z = '+fmt(z)]:[]))
      })
    }
  }
  const relu=z=>Math.max(0,z)
  lessons[32]={
    alias:'rectified linear unit, ReLU',
    title:'Hàm kích hoạt ReLU',
    intro:'ReLU giữ nguyên số dương và đưa mọi số âm về 0. Điểm gấp ở gốc giúp mạng biểu diễn các quan hệ phi tuyến.',
    steps:['Nhận tổng z từ nơ-ron trước.','So sánh z với 0 và lấy giá trị lớn hơn.','Dò từ z theo chiều đứng lên đồ thị, rồi đọc giá trị đầu ra a.'],
    code:['nhận z','nếu z ≤ 0 thì a = 0','nếu z > 0 thì a = z','trả về a'],
    detail:'Nếu chỉ xếp nhiều lớp biến đổi dạng wx + b, cả mạng vẫn tương đương một biến đổi cùng dạng. Chèn ReLU giữa các lớp cho phép ghép những đoạn thẳng có độ dốc khác nhau.\nThử lần lượt z = −2, 0 và 2. Khi z âm, thay đổi nhỏ chưa đủ đi qua 0 sẽ không làm đầu ra đổi. Khi z dương, đầu ra thay đổi đúng bằng đầu vào. Tại 0, hai phía có độ dốc khác nhau nên không có đạo hàm thông thường. Nhiều thư viện chọn giá trị 0 cho bước lan truyền ngược ở đó.',
    quiz:['Nếu z = −2 thì ReLU(z) bằng bao nhiêu?',['−2','0','2'],1,'Giá trị lớn hơn giữa 0 và −2 là 0. ReLU không lấy trị tuyệt đối.'],
    params:[number('z','Đầu vào z',-2,-4,4)],
    sim({z}){
      const a=relu(z),X=v=>173+34*v,Y=v=>221-40*v
      return [0,z<=0?1:2,3].map((line,t)=>{
        let art=chip(174,26,222,'a = max(0, z)',ink)
        for(let i=-4;i<=4;i++){
          art+=ln(X(i),60,X(i),221,'#7f9bab88',1)+txt(X(i),243,fmt(i),16)
          if(i>0)art+=ln(37,Y(i),309,Y(i),'#7f9bab88',1)+txt(155,Y(i),i,16)
        }
        art+=arrow(21,221,337,221)+arrow(X(0),232,X(0),42)+txt(333,240,'z')+txt(191,52,'a')
        art+=path('M37,221H173L309,61',teal,4)+ln(X(z),221,X(z),Y(a),red,2,'5 4')+ln(X(z),Y(a),173,Y(a),red,2,'5 4')
        art+=dot(X(z),Y(a),11,'ball',red)
        range(9).forEach(i=>{art+=pick('z',i-4,rect(X(i-4)-16,54,32,202,'transparent','none',0))})
        art+=wire(431,57,431,247,t===1)+node(431,57,32,fmt(z),!t)+plate(374,128,114,44,'sky',ink)+txt(431,150,'ReLU',18)+node(431,247,33,t===2?a:'?',t===2,'aqua')
        art+=chip(172,280,194,'z = '+fmt(z)+'   →   a = '+(t===2?a:'?'),ink)
        const msg=['Chạm một phím số để chọn z. Viên bi đánh dấu điểm trên đường ReLU.',z>0?'z dương, giữ nguyên giá trị. Điểm nằm trên nhánh đi lên.':z===0?'Hai nhánh gặp nhau tại gốc. Cả hai cách đều cho 0.':'z âm nên 0 lớn hơn z. Nhánh bên trái nằm ngang.','ReLU('+fmt(z)+') = '+a+'. Đổi dấu đầu vào rồi quan sát nhánh còn lại.']
        return frame(line,msg[t],art,'z = '+fmt(z),'a = '+(t===2?a:'?'))
      })
    }
  }
  lessons[33]={
    alias:'forward propagation, MLP',
    title:'Lan truyền xuôi',
    intro:'Cùng một đầu vào đi qua hai nhánh khác nhau. Mỗi nơ-ron ẩn dùng ReLU rồi chuyển kết quả tới nút cộng cuối cùng.',
    steps:['Tính x − 1 trên nhánh trên và 3 − x trên nhánh dưới.','Áp dụng ReLU cho từng nhánh trước khi cộng.','Cộng hai đầu ra ẩn để lấy dự đoán. Mỗi nhánh có thể đóng góp khác nhau khi x đổi.'],
    code:['nhận x','h₁ = max(0, x − 1)','h₂ = max(0, 3 − x)','ŷ = h₁ + h₂'],
    detail:'Đây là mạng với một đầu vào, hai nơ-ron trong lớp ẩn và một đầu ra tuyến tính. Từ “xuôi” chỉ hướng truyền dữ liệu từ đầu vào đến dự đoán. Trong bước này, trọng số không thay đổi.\nThử x bằng 1, 2 rồi 3. Tổng vẫn là 2 vì phần tăng của một nhánh vừa bằng phần giảm của nhánh kia. Khi x vượt 3, nhánh dưới bằng 0 nên tổng chỉ còn nhánh trên. Khi x nhỏ hơn 1, nhánh trên bằng 0 và chỉ nhánh dưới đóng góp.',
    quiz:['Khi x = 2, đầu ra của hai nhánh ReLU(x − 1) và ReLU(3 − x) cộng lại là gì?',['0','1','2'],2,'Nhánh trên cho 1 và nhánh dưới cũng cho 1. Nút cuối cộng hai tín hiệu để được 2.'],
    params:[number('x','Đầu vào x',2,-2,6)],
    sim({x}){
      const a=relu(x-1),b=relu(3-x)
      return range(4).map(t=>{
        let art=txt(62,27,'Đầu vào')+txt(260,27,'Lớp ẩn')+txt(455,27,'Đầu ra')
        art+=wire(63,158,260,96,t===1)+wire(63,158,260,222,t===2,-1)+wire(260,96,454,158,t===3)+wire(260,222,454,158,t===3)
        art+=tag(135,85,110,'x − 1',t===1)+tag(135,232,110,'3 − x',t===2)+tag(367,85,76,'× 1')+tag(367,232,76,'× 1')
        art+=labelNode(63,158,fmt(x),'x',t===0)+node(260,96,32,t>0?a:'?',t===1,'aqua')+node(260,222,32,t>1?b:'?',t===2,'aqua')+labelNode(454,158,t===3?a+b:'Σ','ŷ',t===3,'peach')
        art+=chip(260,159,123,'ReLU',ink)+txt(260,281,'ŷ = '+(t>0?a:'?')+' + '+(t>1?b:'?')+' = '+(t===3?a+b:'?'),19)
        const msg=['Tín hiệu x = '+fmt(x)+' tách thành hai nhánh. Mỗi nhánh có trọng số và độ lệch riêng.','Nhánh trên tính ReLU('+fmt(x-1)+') = '+a+'.','Nhánh dưới tính ReLU('+fmt(3-x)+') = '+b+'.','Nút đầu ra cộng '+a+' + '+b+' = '+(a+b)+'. Thử x nằm ngoài đoạn từ 1 đến 3.']
        return frame(t,msg[t],art,'x = '+fmt(x),'h₁ = '+(t>0?a:'?'),'h₂ = '+(t>1?b:'?'),...(t===3?['ŷ = '+(a+b)]:[]))
      })
    }
  }


  lessons[34]={
    alias:'backpropagation, chain rule',
    title:'Lan truyền ngược',
    intro:'Dự đoán sai bao nhiêu và do trọng số nào? Lan truyền ngược lần theo các phép tính để đo độ nhạy của sai số với từng trọng số.',
    steps:['Chạy xuôi để dự đoán ŷ = wx. So với nhãn y = 3 bằng mất mát bình phương L.','Đi ngược, nhân đạo hàm từng đoạn để tìm gradient g theo w.','Sau khi có g, dùng hạ gradient để cập nhật w với tốc độ 0,1.'],
    code:['ŷ = w × x','L = (ŷ − y)²','dL/dŷ = 2 × (ŷ − y)','g = (dL/dŷ) × x','w_mới = w − 0,1 × g'],
    detail:'Lan truyền ngược tính đạo hàm, còn cập nhật trọng số là việc của bộ tối ưu. Trong ví dụ một trọng số, L phụ thuộc vào w qua dự đoán ŷ. Quy tắc dây chuyền cho dL/dw = (dL/dŷ) × (dŷ/dw). Vì ŷ = wx nên đạo hàm thứ hai là x.\nVới x = 2 và w = 1, gradient âm khiến thao tác trừ đi gradient làm w tăng. Hãy thử w = 2 để xem chiều thay đổi đảo lại, hoặc x = 0 để thấy gradient có thể bằng 0 ngay cả khi dự đoán sai.',
    quiz:['Với x = 2, w = 1 và y = 3, gradient của L theo w bằng bao nhiêu?',['−4','−2','4'],0,'Dự đoán là 2. Nhân đạo hàm 2 × (2 − 3) với x = 2 được −4.'],
    params:[number('x','Đầu vào x',2,0,3),number('w','Trọng số w',1,0,3,.5)],
    sim({x,w}){
      const p=x*w,e=p-3,g=2*e*x,n=w-.1*g,L=e*e,L2=(x*n-3)**2
      return range(5).map(t=>{
        let art=chip(260,25,216,'Lan truyền xuôi',teal)
        art+=arrow(109,92,216,92,teal,4)+arrow(300,92,404,92,teal,4)
        if(t<2)art+=t?pulse(300,92,404,92):pulse(109,92,216,92)
        art+=txt(160,68,'× '+x,18,teal)+txt(352,68,'(ŷ − 3)²',18,teal)
        art+=labelNode(67,92,fmt(w),'w',t===4)+labelNode(260,92,fmt(p),'ŷ',t===0,'aqua')+labelNode(448,92,t?fmt(L):'?', 'L',t===1,'peach')
        art+=path('M448 165 V193 Q448 205 435 205 H407',red,3)
        art+=arrow(410,205,276,205,t>=2?red:muted,3)+arrow(244,205,77,205,t>=3?red:muted,3)
        if(t===2)art+=pulse(410,205,276,205)
        if(t===3)art+=pulse(244,205,77,205)
        art+=txt(353,180,'× 2(ŷ − 3)',17,red)+txt(156,180,'× x',17,red)+circ(260,205,7,red)
        art+=tag(353,231,109,t>=2?fmt(2*e):'?',t===2)+tag(156,231,127,t>=3?'g = '+fmt(g):'g = ?',t===3)
        art+=chip(260,278,288,t===4?'w mới = '+fmt(n)+'   ·   L mới = '+fmt(L2):'Lan truyền ngược',t===4?ink:red)
        const msgs=['Chạy xuôi. Nhân trọng số với đầu vào để được ŷ = '+fmt(w)+' × '+x+' = '+fmt(p)+'.','Mất mát L = ('+fmt(p)+' − 3)² = '+fmt(L)+'.','Đi ngược qua phép bình phương. dL/dŷ = 2 × '+fac(e)+' = '+fmt(2*e)+'.','Nhân với dŷ/dw = x. Ta có g = '+fmt(2*e)+' × '+x+' = '+fmt(g)+'.','Cập nhật w = '+fmt(w)+' − 0,1 × '+fac(g)+' = '+fmt(n)+'. '+(!x?'x bằng 0 nên đổi w cũng không làm ŷ đổi.':g?'Mất mát giảm sau một bước.':'Dự đoán đã đúng.')]
        return frame(t,msgs[t],art,'x = '+x,'y = 3','w = '+fmt(t<4?w:n))
      })
    }
  }
  lessons[35]={
    alias:'CNN, convolution',
    title:'Tích chập và phân loại ảnh',
    intro:'Máy nhìn chữ số qua các ô ảnh. Một bộ lọc trượt trên ảnh, tìm nét ngang rồi chuyển kết quả cho tầng phân loại.',
    steps:['Đặt bộ lọc 3×3 lên ảnh 5×5. Nhân từng cặp ô tương ứng rồi cộng lại.','Dịch một ô mỗi lần, không đệm viền. Ghi kết quả vào bản đồ đặc trưng.','Cộng hàng đầu bản đồ để phân biệt mẫu 1 và 7 theo quy tắc minh họa.'],
    code:['với i, j từ 0 đến 2','    vùng = ảnh[i:i+3, j:j+3]','    F[i,j] = tổng(vùng × bộ_lọc)','S = tổng(F[0])','chọn 7 nếu S > 6, ngược lại chọn 1'],
    detail:'Ô tối mang giá trị 1, ô sáng là 0. Bộ lọc chỉ có ba số 1 ở hàng trên. Mỗi kết quả là số điểm ảnh tối trên cạnh trên của cửa sổ vàng. Chín vị trí đặt cửa sổ cho bản đồ 3×3. Các thư viện học sâu thường gọi phép nhân và cộng không lật bộ lọc này là tích chập.\nTầng cuối dùng ngưỡng đặt tay, chưa qua huấn luyện. Chạm ô để đổi ảnh rồi chạy lại. Nếu thêm một nét ngang phía trên chữ số 1, bộ phân loại đơn giản có thể nhầm thành 7. Mạng thực tế thường học nhiều bộ lọc và cả tầng phân loại từ dữ liệu.',
    quiz:['Ảnh 5×5, bộ lọc 3×3, bước trượt 1 và không đệm. Bản đồ rộng mấy ô?',['5 ô','3 ô','2 ô'],1,'Cạnh trái của bộ lọc có thể bắt đầu ở cột 0, 1 hoặc 2. Vậy chiều rộng là 5 − 3 + 1 = 3 ô.'],
    params:[choice('digit','Ảnh mẫu',['Số 7','Số 1','Số 1 có nhiễu']),hidden('flips0',0),hidden('flips1',0),hidden('flips2',0)],
    sim({digit,...masks}){
      const flips=masks['flips'+digit]
      const img=['1111100010001000100001000','0010001100001000010001110','1111001100001000010001110'][digit].split('').map((v,i)=>Number(v)^((flips>>i)&1))
      const patch=k=>img.slice(Math.floor(k/3)*5+k%3,Math.floor(k/3)*5+k%3+3)
      const sum=a=>a.reduce((s,v)=>s+v,0)
      const F=range(9).map(k=>sum(patch(k))),S=sum(F.slice(0,3))
      function render(k,phase){
        let art=txt(103,28,'Ảnh 5 × 5')+txt(280,28,'Bộ lọc')+txt(439,28,'Đặc trưng')
        const [r,c]=[Math.floor(k/3),k%3],done=phase>=3
        img.forEach((v,i)=>{
          const x=15+i%5*35,y=51+Math.floor(i/5)*35
          art+=pick('flips'+digit,flips^(1<<i),rect(x,y,33,33,v?paint('slate'):white,'#728595',3)+txt(x+16.5,y+16.5,v,17,v?white:muted,600))
        })
        if(!done){
          const box=rect(13+c*35,49+r*35,107,107,'#ffcf4428','#c37d12',5,4)+rect(13+c*35,49+r*35,107,37,'#eca92535','#ffdf70',4,3)
          art+='<g pointer-events="none">'+(phase===1&&k?slide(box,c?-35:70,c?0:-35):box)+'</g>'
        }
        range(9).forEach(i=>{
          const x=i%3*37,y=83+Math.floor(i/3)*37,a=i<3,active=i===k&&!done,seen=done||i<k||active&&phase===2
          art+=rect(225+x,y,35,35,a?paint('yellow'):paint('sky'),a?'#986116':muted,4)+txt(242+x,y+17,a?1:0,18,a?ink:muted)
          art+=rect(385+x,y,35,35,active?paint('yellow'):done&&a?paint('aqua'):seen?paint('ice'):white,active?gold:muted,4)
          art+=txt(402+x,y+17,seen?F[i]:active?'?':'·',19)
        })
        art+=txt(207,139,'×',23)+arrow(343,139,376,139,ink,3)
        art+=txt(280,216,'Dịch 1 ô',16,muted)+txt(440,216,'3 × 3',16,muted)
        const calc=phase===0?'?':patch(k).join(' + ')+' = '+(phase===2?F[k]:'?')
        art+=chip(260,268,465,done?'S = '+F.slice(0,3).join(' + ')+' = '+S+(phase===4?'    →    Số '+(S>6?'7':'1'):''):'F['+r+', '+c+'] = '+calc,done?teal:ink)
        const msgs=['Chạm ô để sửa ảnh. Cửa sổ vàng chọn vùng đầu tiên. Bộ lọc chỉ giữ hàng trên cùng.','Nhân ba ô hàng trên với 1 và sáu ô còn lại với 0.','Ghi '+F[k]+' vào ô ['+r+', '+c+'] của bản đồ đặc trưng.','Tầng phân loại cộng ba ô đầu bản đồ. S = '+S+'.','S '+(S>6?'lớn hơn 6 nên chọn 7.':'không vượt 6 nên chọn 1.')+' Đây là quy tắc đặt tay, chỉ minh họa hai lớp.']
        return {...frame(phase,msgs[phase],art,'Vùng '+(k+1)+'/9',done?'S = '+S:'Hàng '+r+' · Cột '+c),state:{img,F,k,S,phase}}
      }
      const f=[render(0,0)]
      for(let k=0;k<9;k++)f.push(render(k,1),render(k,2))
      return f.concat([render(8,3),render(8,4)])
    }
  }

  const seminar = [
    [
      'Đánh giá ngoài mẫu',
      'Trên tập kiểm thử K, sai số tuyệt đối trung bình là MAE = Σ|yᵢ − ŷᵢ|/|K|. Cách chia đầu cho w = (20 + 22 + 18)/3 = 20 triệu đồng/m². Hai căn D và E có giá dự đoán 1.400 và 1.600 triệu đồng. MAE = (70 + 80)/2 = 75 triệu đồng. Chỉ hai căn chưa đủ để kết luận về toàn thị trường.',
      'Nếu chỉ học từ B và D, MAE bằng bao nhiêu? Đơn giá mới là 21,5. Ba căn A, C, E có sai số 60, 210, 200 nên MAE ≈ 156,67 triệu đồng. Hai lần đo dùng tập kiểm thử khác nhau. Muốn so sánh hai phương pháp, cần đánh giá chúng trên cùng một tập độc lập.',
      'Nếu cùng một căn xuất hiện trong nhiều tin đăng, hãy chia theo mã căn để tránh rò rỉ thông tin. Với bài toán dự đoán giá tương lai, nên dùng dữ liệu cũ để học và dữ liệu giai đoạn sau để kiểm tra.'
    ],[
      'Ước lượng bình phương tối thiểu',
      'Với n quan sát, J(w,b) = Σ(wxᵢ + b − yᵢ)²/n. Đặt hai đạo hàm riêng bằng 0 cho w = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)² và b = ȳ − wx̄. Công thức cần ít nhất hai giá trị x khác nhau. Đơn giá trung bình ở bài trước dùng một tiêu chuẩn khác.',
      'Tự khớp ba điểm (1, 3), (2, 5), (3, 10). Ta có x̄ = 2, ȳ = 6, tử số bằng 7 và mẫu số bằng 2. Do đó w = 3,5 và b = −1. Dự đoán là 2,5, 6 và 9,5 nên J = (0,25 + 1 + 0,25)/3 = 0,5.',
      'Tăng y cuối lên 16. Khi đó w = 6,5 và b = −5. Sai số được bình phương nên một quan sát bất thường có thể kéo mạnh đường hồi quy. Hãy kiểm tra đồ thị phần dư trước khi diễn giải hệ số.'
    ],[
      'Điều kiện hội tụ',
      'Đặt dₜ = wₜ − 3. Thế quy tắc cập nhật vào ta được dₜ₊₁ = (1 − 2η)dₜ. Nếu điểm đầu chưa tối ưu, dₜ tiến về 0 khi và chỉ khi |1 − 2η| nhỏ hơn 1, tức 0 < η < 1. Mỗi bước nhân mất mát với (1 − 2η)².',
      'Từ w₀ = 1 với η = 0,25, tính số bước nhỏ nhất để L < 0,01. Vì Lₜ = 4 × (1/4)ᵗ nên bước 4 cho 0,015625, bước 5 cho khoảng 0,00391. Mô phỏng vẽ bốn lần cập nhật đầu.',
      'Với nhiều tham số và hàm bậc hai có Hessian xác định dương H, mỗi hướng riêng co theo 1 − ηλᵢ. Để mọi hướng cùng co, chọn 0 < η < 2/λ lớn nhất của H. Hàm một biến ở đây có H = 2.'
    ],[
      'Khoảng cách và độ phức tạp',
      'Khoảng cách Euclid là căn tổng bình phương chênh lệch tọa độ. Có thể xếp theo bình phương để bỏ phép căn vì căn bậc hai tăng trên miền không âm. Với 12 mẫu, hai đặc trưng và truy vấn (4, 3), điểm tròn (3,48, 3,48) có d² = 0,5008. Hai tam giác gần tiếp theo cho d² lần lượt 2,2304 và 2,5604.',
      'Dự đoán khi k = 5 tại điểm mặc định. Hai điểm tiếp theo đều là hình tròn ở d² = 4,5. Nhóm tròn thắng 3–2. Khi chuẩn hóa, dùng z = (x − μ)/σ với μ và σ tính riêng trên dữ liệu học. Cột có σ = 0 cần được xử lý trước khi chia.',
      'Với n mẫu, d đặc trưng, quét toàn bộ tốn O(nd). Sắp xếp mọi khoảng cách thêm O(n log n). Duy trì một đống cực đại chứa k phần tử giảm phần chọn láng giềng xuống O(n log k) với k ≥ 2.'
    ],[
      'Chọn siêu tham số',
      'Trong chế độ nhiễu thấp, m = 5 cho lỗi học 8% và lỗi xác thực 14%. Ở m = 8, lỗi học chỉ còn 2% nhưng lỗi xác thực lên 24%. Khoảng cách tổng quát hóa quan sát được tăng từ 6 lên 22 điểm phần trăm.',
      'Nếu lỗi xác thực của hai mô hình lần lượt là 14% và 15% trên 100 mẫu, chênh lệch chỉ là một dự đoán sai. Hãy dùng kiểm định chéo 5 phần. Mỗi lần huấn luyện trên 4 phần và xác thực trên phần còn lại, sau đó so trung bình và độ phân tán của lỗi giữa các lần.',
      'Với 8 ứng viên, 5 phần và một lần khớp lại mô hình đã chọn trên toàn bộ dữ liệu phát triển, số lần huấn luyện là 8 × 5 + 1 = 41. Học mọi bước tiền xử lý bên trong từng lần chia. Tập kiểm thử cuối vẫn được giữ kín.'
    ],[
      'Hình học của một nơ-ron',
      'Với x và w là hai véc-tơ d chiều, z = wᵀx + b là phép biến đổi affine. Đặt ngưỡng z = 0 tạo một siêu phẳng có véc-tơ pháp tuyến w nếu w khác 0. Bộ số mặc định cho đường x₂ = x₁ + 2 và z = 1 tại (2, 3).',
      'Dịch điểm (2, 3) theo hướng ngắn nhất đến biên. Khoảng cách là |z|/‖w‖₂ = 1/√2. Hình chiếu x − zw/‖w‖² = (1,5, 3,5). Thế lại được 1,5 − 3,5 + 2 = 0.',
      'Một lớp có d đầu vào và h nơ-ron độc lập cần hd trọng số và h độ lệch. Với 128 đầu vào, 64 nơ-ron, tổng số tham số là 8.256. Khi tính gradient, ∂z/∂wᵢ = xᵢ còn ∂z/∂b = 1.'
    ],[
      'Đạo hàm và nơ-ron bất hoạt',
      'Nếu a = max(0, z) và L là mất mát, quy tắc dây chuyền cho ∂L/∂z = (∂L/∂a) × 𝟙[z > 0] khi chọn đạo hàm tại 0 bằng 0. Mỗi ví dụ có đầu vào âm chặn tín hiệu qua cổng này.',
      'Với ∂L/∂a = −3 và z lần lượt bằng −2, 0, 2, gradient theo z là 0, 0, −3. Thay bằng Leaky ReLU có hệ số 0,01 ở miền âm, kết quả tại −2 là −0,03. Vì sao hệ số nhỏ này có thể giúp huấn luyện?',
      'Nếu z âm trên mọi mẫu, một nơ-ron ReLU có thể không nhận được gradient để đổi trọng số từ mất mát dữ liệu qua nhánh đó. Độ dốc nhỏ phía âm vẫn cho tín hiệu cập nhật khi đầu vào khác 0. Điều đó không bảo đảm tối ưu toàn cục.'
    ],[
      'Viết mạng dưới dạng ma trận',
      'Với đầu vào vô hướng, W₁ có hai hàng 1 và −1, b₁ có hai phần tử −1 và 3. Tầng sau có W₂ = [1, 1], b₂ = 0. Vậy ŷ = W₂ ReLU(W₁x + b₁) + b₂. ReLU tác động theo từng tọa độ.',
      'Viết hàm theo từng khoảng. Với x < 1, ŷ = 3 − x. Trong đoạn [1, 3], ŷ = 2. Với x > 3, ŷ = x − 1. Đạo hàm trên ba khoảng mở lần lượt là −1, 0 và 1. Hàm liên tục nhưng gấp khúc ở 1 và 3.',
      'Nếu bỏ cả hai ReLU, hàm còn (x − 1) + (3 − x) = 2 với mọi x. Với một lô gồm 32 mẫu xếp thành cột, hãy xác định kích thước các ma trận. Đầu vào là 1×32, lớp ẩn 2×32 và đầu ra 1×32.'
    ],[
      'Kiểm tra gradient bằng sai phân',
      'Tại x = 2, y = 3 và w = 1, L = (2w − 3)² nên dL/dw = −4. Dùng h = 0,001, tính [L(w+h) − L(w−h)]/(2h). Hai mất mát lần lượt là 0,996004 và 1,004004. Thương cũng bằng −4.',
      'Sau một lần cập nhật với η = 0,1, w tăng lên 1,4. Dự đoán mới là 2,8 nên mất mát giảm còn 0,04. Tính thêm một bước. Gradient mới bằng −0,8 và w mới bằng 1,48, cho L = 0,0016.',
      'Sai phân trung tâm cần hai lần chạy xuôi cho mỗi tham số. Với hàng triệu tham số, chỉ nên kiểm tra một tập con. Lan truyền ngược tính các gradient cùng lúc bằng cách tái sử dụng giá trị trung gian đã lưu. Tránh kiểm tra đúng điểm gấp khúc của ReLU.'
    ],[
      'Kích thước và số tham số',
      'Với đầu vào rộng W, nhân rộng K, đệm P mỗi bên, bước S và độ giãn 1, chiều rộng đầu ra là ⌊(W + 2P − K)/S⌋ + 1. Ảnh 5×5 qua nhân 3×3, bước 1, không đệm cho 3×3. Đổi bước thành 2 sẽ cho 2×2.',
      'Ảnh RGB 32×32 đi qua 16 bộ lọc 3×3, mỗi bộ có độ sâu 3, đệm 1 và bước 1. Đầu ra là 32×32×16. Tính cả một độ lệch mỗi bộ lọc, ta cần (3 × 3 × 3 + 1) × 16 = 448 tham số nhờ dùng chung trọng số ở mọi vị trí.',
      'Chọn mẫu số 1 có nhiễu. Ba đáp ứng đầu là 3, 3, 2, tổng 8 vượt ngưỡng 6 nên mô hình đoán sai. Tìm cách lật chỉ một điểm ảnh để đổi dự đoán. Tắt ô giữa hàng đầu làm tổng giảm 3 xuống 5 vì ô này thuộc ba cửa sổ đầu tiên.'
    ]
  ]
  seminar.forEach(([title,...body],i)=>{lessons[26+i].detail+='\n\n'+title+'\n'+body.join('\n')})


  const approx=v=>fmt(+v.toFixed(3))
  // A compact calculation trail is available in diagram mode on older devices.
  function trail(line,msg,state,stats,labels,values,active=line){
    const dx=492/labels.length
    let art=chip(260,34,356,'Các đại lượng trong phép tính')
    labels.forEach((label,i)=>{
      const x=14+dx*(i+.5),on=i===active,v=values[i]
      if(i)art+=arrow(x-dx+39,148,x-39,148,teal,3)
      art+=node(x,148,36,v===null?'?':approx(v),on,'ice',17)
      art+=txt(x,87,label,17,ink)
      art+=txt(x,212,'Bước '+(i+1),16,on?red:muted)
    })
    art+=chip(260,267,467,stats.join('    •    '),teal)
    return {...frame(line,msg,art,...stats),state}
  }
  lessons[44]={
    alias:'Adam, adaptive moments',
    title:'Tối ưu bằng Adam',
    intro:'Adam ước lượng cả hướng và độ lớn của gradient. Nhờ đó mỗi tham số có một độ dài bước cập nhật riêng.',
    steps:['Bắt đầu với m₀ = v₀ = 0. Tính gradient g của L = (w − 3)².','Làm trơn g và g² rồi hiệu chỉnh độ chệch do khởi tạo ở 0.','Chia mômen thứ nhất đã hiệu chỉnh cho căn của mômen thứ hai trước khi cập nhật.'],
    code:['g = 2(w − 3)','m = 0,9m + 0,1g','v = 0,999v + 0,001g²','m̂ = m/(1−0,9ᵗ), v̂ = v/(1−0,999ᵗ)','w ← w − αm̂ / (√v̂ + ε)'],
    detail:'Adam dùng trung bình trượt hàm mũ cho từng tọa độ của véc-tơ gradient. m theo dõi xu hướng có dấu, còn v theo dõi mômen bậc hai chưa trừ trung bình. ε = 10⁻⁸ giữ mẫu số dương. Thời điểm t đếm từ 1.\nVới w₀ = 1, g₁ = −4, m₁ = −0,4 và v₁ = 0,016. Chia cho 1 − βᵗ với từng β tương ứng được m̂₁ = −4, v̂₁ = 16. Tại α = 0,2, trọng số mới xấp xỉ 1,2. Ở bước sau, g₂ ≈ −3,6, m₂ ≈ −0,72 và v₂ ≈ 0,028944.\nThử tăng α lên 1 rồi theo dõi bốn bước. Vì trung bình trượt giữ thông tin từ gradient cũ, dấu của m có thể khác dấu g hiện tại. Mất mát có nhất thiết giảm ở từng bước không? Sau một lần đi qua điểm tối ưu, quán tính có thể làm mất mát tăng.\nAdam thường cần hai bộ đệm có kích thước bằng số tham số. Với 1 triệu tham số lưu bằng FP32, riêng m và v cần khoảng 8 MB. Đọc thêm công trình Adam của Kingma và Ba, ICLR 2015.',
    quiz:['Ở t = 1, nếu g = −4 và m₀ = 0 thì m̂₁ bằng bao nhiêu?',['−0,4','−4','16'],1,'m₁ bằng −0,4. Chia cho 1 − 0,9 được −4.'],
    params:[number('alpha','Tốc độ α',.2,.1,1,.1),number('start','w ban đầu',1,0,6)],
    sim({alpha,start}){
      let w=start,m=0,v=0
      const out=[]
      for(let t=1;t<=4;t++){
        const g=2*(w-3)
        const oldM=m,oldV=v
        m=.9*m+.1*g;v=.999*v+.001*g*g
        const mh=m/(1-.9**t),vh=v/(1-.999**t),next=w-alpha*mh/(Math.sqrt(vh)+1e-8)
        const msgs=['Lần '+t+'. Tại w ≈ '+approx(w)+', gradient g ≈ '+approx(g)+'.','Mômen thứ nhất m ≈ '+fmt(m)+'. Các gradient gần đây có trọng số lớn hơn.','Mômen thứ hai v ≈ '+fmt(v)+'. Dấu âm biến mất khi bình phương gradient.','Hiệu chỉnh độ chệch. m̂ ≈ '+approx(mh)+' và v̂ ≈ '+approx(vh)+'.','Dịch trọng số khoảng '+approx(next-w)+'. Khi đó w ≈ '+approx(next)+' và L ≈ '+approx((next-3)**2)+'.']
        msgs.forEach((s,j)=>{
          const a=j>=1?m:oldM,b=j>=2?v:oldV
          out.push(trail(j,s,{t,w,g,m:a,v:b,mh,vh,next},['t = '+t,'w ≈ '+approx(j===4?next:w),'g ≈ '+approx(g)],['g','m','v','m̂','w mới'],[g,a,b,j>=3?mh:null,j===4?next:null]))
        })
        w=next
      }
      return out
    }
  }
  lessons[45]={
    alias:'regularization, dropout',
    title:'Điều chuẩn với Dropout',
    intro:'Trong lúc học, Dropout tạm tắt một số kích hoạt. Mạng phải học cách dự đoán khi không thể luôn dựa vào một nhánh.',
    steps:['Mỗi nơ-ron được giữ với xác suất q = 1 − p.','Đặt nhánh bị tắt về 0. Chia giá trị nhánh còn lại cho q để bảo toàn kỳ vọng.','Khi suy luận, dùng tất cả các nhánh với giá trị gốc.'],
    code:['q = 1 − p','mᵢ ~ Bernoulli(q)','h̃ᵢ = mᵢ hᵢ / q','y_học = tổng(h̃)','y_suy_luận = tổng(h)'],
    detail:'Bài này dùng inverted dropout với bốn kích hoạt h = [1, 2, 3, 4]. Khi học, các biến mᵢ độc lập nhận 1 với xác suất q. Khi suy luận, bỏ thao tác lấy mẫu và chia cho q. Chọn một trong ba bộ số ngẫu nhiên cố định để có thể tua lại chính xác. Các nhánh có số ngẫu nhiên từ p trở lên được giữ.\nVới p = 0,5 và mặt nạ [1, 0, 1, 0], đầu ra tạm thời là [2, 0, 6, 0], tổng bằng 8. Suy luận cho tổng 10. Hai con số khác nhau vẫn phù hợp với E[mᵢhᵢ/q] = hᵢ vì kỳ vọng lấy trên mọi mặt nạ.\nTính phương sai của tổng khi mặt nạ độc lập và h cố định. Var(mᵢhᵢ/q) = p hᵢ²/q. Cộng lại được 30 khi p = 0,5. Nếu tăng p lên 0,75, phương sai thành 90. Không nên chọn p bằng 1 vì sẽ chia cho 0.\nKỳ vọng bảo toàn ở đây áp dụng cho từng kích hoạt và tổng tuyến tính minh họa. Sau các hàm phi tuyến, đầu ra suy luận không nhất thiết trùng kỳ vọng dự đoán khi lấy mẫu. Đọc thêm Srivastava và cộng sự, JMLR 2014.',
    quiz:['Với p = 0,5, kích hoạt 3 được giữ lại. Giá trị truyền đi lúc học là gì?',['1,5','3','6'],2,'Xác suất giữ q = 0,5. Chia 3 cho q được 6.'],
    params:[number('p','Tỉ lệ tắt p',.5,0,.75,.25),choice('seed','Mẫu',['A','B','C'])],
    sim({p,seed}){
      const u=[[.82,.16,.62,.38],[.26,.93,.07,.78],[.11,.37,.46,.65]][seed],q=1-p
      const h=[1,2,3,4],mask=u.map(v=>+(v>=p)),a=h.map((v,i)=>v*mask[i]/q),sum=a.reduce((s,v)=>s+v,0)
      const msgs=['Bốn nhánh truyền các giá trị 1, 2, 3 và 4. Xác suất giữ là '+fmt(q)+'.','Giữ các nhánh có số ngẫu nhiên từ p trở lên. Mặt nạ là ['+mask.join(', ')+'].','Chia mỗi kích hoạt còn lại cho '+fmt(q)+'. Nhánh bị tắt chỉ truyền 0.','Tổng lúc học với mặt nạ này xấp xỉ '+approx(sum)+'.','Khi suy luận, bật lại cả bốn nhánh. Tổng bằng 10, không cần chia cho q.']
      return msgs.map((s,j)=>trail(j,s,{h,a,mask,u,sum},['p = '+fmt(p),'q = '+fmt(q),j===4?'Học '+fmt(sum)+' · Suy luận 10':'Học'],['h₁','h₂','h₃','h₄','Tổng'],[...(j===0||j===4?h:j===1?mask:a),j<3?null:j===3?sum:10],j<3?-1:4))
    }
  }
  lessons[46]={
    alias:'LSTM, RNN, recurrent neural networks',
    title:'Bộ nhớ của LSTM',
    intro:'Mạng hồi tiếp xử lý chuỗi theo thời gian. LSTM tách bộ nhớ bên trong khỏi tín hiệu gửi tới bước tiếp theo.',
    steps:['Cổng quên f điều tiết phần ký ức cũ được giữ lại.','Cổng vào i cho phép ghi một phần ứng viên a vào trạng thái c.','Cổng ra o điều tiết phần tanh(c) đi vào trạng thái ẩn h.'],
    code:['u = f × c_trước','v = i × a','c = u + v','h = o × tanh(c)'],
    detail:'Một ô LSTM thường tính ba cổng bằng hàm sigmoid trên [hₜ₋₁, xₜ] và một ứng viên bằng tanh của một phép biến đổi affine khác. Mô phỏng tách riêng đường nhớ một chiều, cố định i = 0,5, o = 0,8 và c₀ = 1. Thay đổi f để quan sát khả năng giữ thông tin. Các mức 0 và 1 là giới hạn lý tưởng hóa của sigmoid.\nVới f = 0,8, ba ứng viên lần lượt là 0,6, −0,4 và 0,2. Khi đó c₁ = 0,8 × 1 + 0,5 × 0,6 = 1,1. Tương tự c₂ = 0,68 và c₃ = 0,644. Kết quả cuối là h₃ ≈ 0,454.\nNếu coi các cổng và ứng viên cố định, đạo hàm theo đường nhớ trực tiếp là ∂cₜ/∂cₜ₋₁ = f. Sau 10 bước, 0,8¹⁰ ≈ 0,107 trong khi 0,5¹⁰ ≈ 0,00098. Các đường qua h và các cổng còn có thể đóng góp vào đạo hàm toàn phần.\nThử chuỗi không ghi thêm. Với f = 0,5, sau ba bước chỉ còn 1/8 ký ức đầu. LSTM tiêu chuẩn có bốn phép biến đổi affine riêng, nên lớp với d đầu vào và h chiều ẩn có 4h(d+h+1) tham số nếu mỗi cổng hoặc ứng viên dùng một véc-tơ lệch.',
    quiz:['Với c cũ = 1, f = 0,8, i = 0,5 và a = 0,6 thì c mới bằng bao nhiêu?',['1,1','0,8','0,3'],0,'Cộng 0,8 phần ký ức cũ với 0,5 × 0,6 = 0,3 phần ghi thêm.'],
    params:[number('forget','Cổng f',.8,0,1,.1),choice('seq','Ứng viên',['Đổi dấu','Toàn 0','Dương'])],
    sim({forget,seq}){
      const candidates=[[.6,-.4,.2],[0,0,0],[.6,.4,.2]][seq],out=[]
      let prev=1
      candidates.forEach((a,i)=>{
        const u=forget*prev,v=.5*a,c=u+v,h=.8*Math.tanh(c)
        const msgs=['Bước '+(i+1)+'. Giữ '+fmt(forget)+' × '+fmt(prev)+' = '+fmt(u)+' từ bộ nhớ trước.','Cổng vào cho ghi 0,5 × '+fac(a)+' = '+fmt(v)+'.','Kết hợp hai luồng để được c = '+fmt(u)+' + '+fac(v)+' = '+fmt(c)+'.','Qua cổng ra, h = 0,8 × tanh('+fmt(c)+') ≈ '+approx(h)+'.']
        msgs.forEach((s,j)=>out.push(trail(j,s,{prev,a,u,v,c,h,i,candidates},['t = '+(i+1),'f = '+fmt(forget),j===3?'h ≈ '+approx(h):'o = 0,8'],['Giữ','Ghi','c mới','h'],[u,j>=1?v:null,j>=2?c:null,j===3?h:null])))
        prev=c
      })
      return out
    }
  }
  lessons[47]={
    alias:'attention, transformer',
    title:'Attention trong Transformer',
    intro:'Mỗi vị trí trong chuỗi có thể tổng hợp tín hiệu từ nhiều vị trí khác. Attention dùng độ tương đồng để phân bổ trọng số.',
    steps:['So truy vấn q với từng khóa k bằng tích vô hướng đã chia cho √d.','Dùng mặt nạ để loại vị trí tương lai khi cần. Softmax đổi điểm thành trọng số có tổng 1.','Cộng các giá trị v theo trọng số vừa tính.'],
    code:['sᵢ = (q · kᵢ) / √d','nếu bị che thì sᵢ = −∞','a = softmax(s)','z = tổng(aᵢ × vᵢ)'],
    detail:'Mô hình minh họa một đầu attention tại vị trí thứ hai. Đặt d = 2, q = [r, 0], ba khóa [1, 0], [0, 1], [−1, 0] và ba giá trị vô hướng 1, 2, 4. Khi r = 1, các điểm là 1/√2, 0 và −1/√2. Lấy mũ rồi chia cho tổng được trọng số xấp xỉ 0,576, 0,284 và 0,140. Tổng có trọng số xấp xỉ 1,704.\nỞ chế độ nhân quả, truy vấn thứ hai chỉ được nhìn hai vị trí đầu. Che vị trí thứ ba trước khi chuẩn hóa làm trọng số cuối bằng 0. Thử r = 0. Khi đó các vị trí được phép nhìn có trọng số bằng nhau, cho đầu ra 1,5 nếu che và 7/3 nếu mở.\nTrong Transformer, Q, K, V đến từ ba phép chiếu học được. Nhiều đầu chạy song song rồi ghép kết quả. Khối còn có kết nối tắt, chuẩn hóa, mạng truyền thẳng và thông tin vị trí. Attention đầy đủ trên n vị trí cần n² cặp điểm, tính tích vô hướng tốn O(n²d) cho một đầu.\nĐể tránh tràn số, có thể trừ điểm lớn nhất khỏi tất cả điểm trước khi lấy mũ. Hệ số chung trong tử và mẫu triệt tiêu nên kết quả giữ nguyên. Đọc thêm Vaswani và cộng sự, NeurIPS 2017.',
    quiz:['Nếu ba điểm bằng nhau và không che vị trí nào, mỗi trọng số là bao nhiêu?',['0','1/3','1'],1,'Ba số mũ bằng nhau. Sau khi chia cho tổng, mỗi số chiếm một phần ba.'],
    params:[number('r','Truy vấn r',1,-3,3,.5),choice('mask','Mặt nạ',['Mở','Nhân quả'])],
    sim({r,mask}){
      const s=[r/Math.SQRT2,0,-r/Math.SQRT2],v=[1,2,4],e=s.map((x,i)=>mask&&i===2?0:Math.exp(x)),sum=e.reduce((a,b)=>a+b),a=e.map(x=>x/sum),z=v.reduce((t,x,i)=>t+x*a[i],0)
      const msgs=['Truy vấn q = ['+fmt(r)+', 0]. Tích vô hướng chia √2 cho điểm ['+s.map(approx).join(' • ')+'].',mask?'Đang ở vị trí 2 nên phải che vị trí 3. Điểm bị che tương ứng với −∞.':'Chế độ mở cho phép cả ba vị trí đóng góp.','Softmax tạo trọng số ['+a.map(approx).join(' • ')+']. Tổng bằng 1 trước khi làm tròn.','Nhân trọng số với 1, 2, 4 và cộng lại. z ≈ '+approx(z)+'.']
      return msgs.map((msg,j)=>trail(j,msg,{s,v,a,z},['r = '+fmt(r),j===3?'z ≈ '+approx(z):'d = 2',mask?'Nhân quả':'Mở'],['Vị trí 1','Vị trí 2','Vị trí 3','z'],[...(j<2?s.map((x,i)=>j&&mask&&i===2?null:x):a),j===3?z:null],j<3?-1:3))
    }
  }
  lessons[48]={
    alias:'autoencoder, VAE, GAN',
    title:'Mã tự động và tái tạo',
    intro:'Autoencoder học cách mã hóa dữ liệu rồi tái tạo đầu vào. Một lớp ẩn hẹp buộc mô hình giữ lại thông tin quan trọng.',
    steps:['Đọc bốn mức xám. Gom các điểm ảnh theo cặp hoặc chung một nhóm.','Mã hóa bằng trung bình của từng nhóm. Bộ giải mã chép giá trị này về từng vị trí.','So ảnh tái tạo với đầu vào bằng sai số bình phương trung bình.'],
    code:['đọc x = [x₁, x₂, x₃, x₄]','z = mã_hóa(x)','x̂ = giải_mã(z)','MSE = tổng((x − x̂)²) / 4'],
    detail:'Ví dụ dùng bộ mã tuyến tính cố định để nhìn rõ tác động của nén. Không có thao tác huấn luyện trong mô phỏng. Khi mã có hai chiều, hai hàng của ma trận mã hóa là [½, ½, 0, 0] và [0, 0, ½, ½]. Bộ giải mã lặp lại mỗi tọa độ hai lần.\nVới x = [0, 2, 6, 8], ta có z = [1, 7] và x̂ = [1, 1, 7, 7]. MSE = (1 + 1 + 1 + 1)/4 = 1. Thu hẹp mã còn một chiều cho z = 4 và MSE = (16 + 4 + 4 + 16)/4 = 10. Nếu từng cặp giống nhau, mã hai chiều tái tạo chính xác.\nMột autoencoder thực thụ học cả bộ mã và bộ giải mã qua nhiều mẫu. Khi mạng tuyến tính, dữ liệu đã trừ trung bình, mất mát bình phương và đạt cực tiểu toàn cục, không gian tái tạo tối ưu có thể lấy từ các thành phần chính của PCA. Các trục trong không gian mã có thể khác.\nPhân biệt các mục tiêu. Autoencoder khử nhiễu học phục hồi mẫu sạch từ đầu vào nhiễu. VAE dùng phân phối tiềm ẩn và thêm hạng KL. GAN huấn luyện bộ sinh cùng bộ phân biệt bằng trò chơi đối kháng, không nhất thiết mã hóa ngược từng mẫu.',
    quiz:['Với x = [0, 2, 6, 8], lấy trung bình từng cặp. Mã hai chiều bằng gì?',['[0, 8]','[4, 4]','[1, 7]'],2,'Trung bình cặp đầu bằng 1 và cặp sau bằng 7.'],
    params:[choice('mode','Chiều mã',['2','1']),choice('example','Dữ liệu',['Tăng','Theo cặp','Xen kẽ']),hidden('pixels0',8620),hidden('pixels1',7711),hidden('pixels2',8080)],
    sim(p){
      const x=range(4).map(i=>Math.floor(p['pixels'+p.example]/10**i)%10)
      const z=p.mode?[x.reduce((a,b)=>a+b)/4]:[(x[0]+x[1])/2,(x[2]+x[3])/2],y=x.map((_,i)=>z[p.mode?0:i>>1]),loss=x.reduce((t,v,i)=>t+(v-y[i])**2,0)/4
      const msgs=['Bốn cột đầu vào biểu diễn mức xám từ 0 đến 8.','Nén bốn mức thành mã ['+z.map(fmt).join(' • ')+'].','Giải mã bằng cách chép giá trị chung cho từng thành viên trong nhóm.','MSE = '+fmt(loss)+'. '+(loss?'Hai mức khác nhau trong một nhóm không thể cùng bằng trung bình.':'Các điểm trong mỗi nhóm giống nhau nên tái tạo chính xác.')]
      return msgs.map((msg,j)=>trail(j,msg,{x,z,y,loss},['Đầu vào 4','Mã '+z.length,j===3?'MSE '+approx(loss):'Đầu ra 4'],['Ô 1','Ô 2','Ô 3','Ô 4','MSE'],[...(j>=2?y:x),j===3?loss:null],j<3?-1:4))
    }
  }
})();

