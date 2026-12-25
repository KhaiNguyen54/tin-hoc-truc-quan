// A two-parameter quadratic. Hold the objective, units and initial point fixed
// across runs to isolate how the optimizers handle the penalty.
const loss=(p,t)=>((p[0]-t[0])**2+2*(p[1]-t[1])**2)/2
const pairText=p=>'('+p.map(fmt).join(' ; ')+')'
for(const [id,title,alias] of [
 ['adamw','AdamW','adamw|adam w|decoupled weight decay'],
 ['adam','Adam với L2','adam|adam l2|adaptive moment estimation'],
 ['gd','Gradient Descent','gradient descent|ha doc|ha gradient|batch gradient descent']
]){
 const decouple=id==='adamw',adaptive=id!=='gd'
 const adjusted=decouple?'∇L(w)':'∇L(w) + λw'
 const update=adaptive?'w ← '+(decouple?'(1 − ηλ)':'')+'w − ηm̂ / (√v̂ + ε)':'w ← w − ηg'
 register({id,title,alias,category:'Tối ưu hàm mất mát',kind:'optimizer',compare:'optimizer',
  intro:decouple?'Giảm trọng số tại bước cập nhật. Hai mômen chỉ học từ gradient của mất mát gốc.':
   adaptive?'Cộng phạt L2 vào gradient trước khi tính cả hai mômen. Mỗi tọa độ có độ dài bước riêng.':
   'Lấy gradient của toàn bộ hàm mục tiêu rồi đi ngược chiều đó. Tốc độ học η điều khiển độ dài bước.',
  rule:'g = '+adjusted+'. '+update+'.',
  cost:'Mỗi vòng cần O(d) thời gian cho hàm bậc hai có d tọa độ. '+(adaptive?'Hai vectơ mômen dùng O(d) bộ nhớ.':'Có thể cập nhật từng tọa độ tại chỗ.'),
  note:'Mặt lưới biểu diễn L = ((x − a)² + 2(y − b)²)/2. Cờ đánh dấu (a, b), cực tiểu của L trước khi phạt. '+
   (adaptive?'β₁ = 0,9, β₂ = 0,999, ε = 10⁻⁸. Mũ trên m và v chỉ hiệu chỉnh sai lệch khởi tạo. Khi λ = 0, Adam và AdamW trùng nhau.':
    'Mục tiêu tối ưu là L + λ‖w‖²/2. Với λ > 0, nghiệm (a/(1 + λ), 2b/(2 + λ)) dịch về gốc.'),
  fields:[field('x','x ban đầu',-3,-4,4),field('y','y ban đầu',2,-3,3),
   field('a','Mục tiêu a',2,-3,3),field('b','Mục tiêu b',-1,-2,2),
   field('rate','Tốc độ η (%)',25,1,50),field('penalty','Hệ số λ (%)',10,0,50),field('steps','Số vòng',12,1,40)],
  trace({x,y,a,b,rate,penalty,steps}){
   const target=[a,b],eta=rate/100,lambda=penalty/100
   const frames=[],m=[0,0],v=[0,0],path=[]
   let w=[x,y],i=0
   const code=['Đặt w = (x, y)'+(adaptive?', m = v = (0, 0)':''),'g ← '+adjusted,
    ...(adaptive?['m ← 0,9m + 0,1g,  v ← 0,999v + 0,001g²','m̂ ← m/(1 − 0,9ᵗ),  v̂ ← v/(1 − 0,999ᵗ)']:[]),update,'Đo L(w) sau vòng cuối']
   function frame(line,msg,why){
    frames.push({line,msg,why,stats:['Vòng '+i,'L = '+fmt(loss(w,target)),'η = '+fmt(eta),'λ = '+fmt(lambda)],
     state:{target,w,it:i,path:path.slice(),m:m.slice(),v:v.slice()}})
   }
   path.push({p:w,step:0})
   frame(0,'Bắt đầu tại w = '+pairText(w)+'. Cờ xanh ở '+pairText(target)+'.','L = (('+x+' − '+a+')² + 2('+y+' − '+b+')²)/2 = '+fmt(loss(w,target))+'.')
   for(i=1;i<=steps;i++){
    const gradient=[w[0]-a,2*(w[1]-b)]
    const g=gradient.map((u,j)=>u+(decouple?0:lambda*w[j]))
    frame(1,'∇L = '+pairText(gradient)+(decouple?'. Chưa trừ phần giảm trọng số.':' · cộng λw, g = '+pairText(g)+'.'),
     '∂L/∂x = '+fmt(w[0])+' − '+a+'. ∂L/∂y = 2 × ('+fmt(w[1])+' − '+b+'). '+(decouple?'AdamW tách phần giảm trọng số ra khỏi mômen.':'λw = '+pairText(w.map(t=>lambda*t))+'.'))
    let direction=g
    if(adaptive){
     const old=m.slice(),oldV=v.slice()
     for(let j=0;j<2;j++){
      m[j]=.9*m[j]+.1*g[j]
      v[j]=.999*v[j]+.001*g[j]*g[j]
     }
     frame(2,'m = '+pairText(m)+' · v = '+pairText(v)+'.',
      'Xét x. mₓ = 0,9 × '+fmt(old[0])+' + 0,1 × '+fmt(g[0])+' = '+fmt(m[0])+'. vₓ = 0,999 × '+fmt(oldV[0])+' + 0,001 × ('+fmt(g[0])+')² = '+fmt(v[0])+'.')
     const mh=m.map(t=>t/(1-.9**i)),vh=v.map(t=>t/(1-.999**i))
     direction=mh.map((t,j)=>t/(Math.sqrt(vh[j])+1e-8))
     frame(3,'Hiệu chỉnh ở t = '+i+'. m̂ = '+pairText(mh)+', v̂ = '+pairText(vh)+'.',
      'Chia m cho 1 − 0,9^'+i+' và v cho 1 − 0,999^'+i+'. Tính riêng từng tọa độ, m̂ / (√v̂ + ε) = '+pairText(direction)+'.')
    }
    const previous=w,scale=decouple?1-eta*lambda:1
    w=w.map((x,j)=>scale*x-eta*direction[j])
    path.push({p:w,step:frames.length})
    frame(code.length-2,'w mới = '+pairText(w)+'. L từ '+fmt(loss(previous,target))+' tới '+fmt(loss(w,target))+'.',
     'w = '+fmt(scale)+' × '+pairText(previous)+' − '+fmt(eta)+' × '+pairText(direction)+'. '+(decouple?'Hệ số đầu bằng 1 − ηλ.':'Gradient đã gồm phần phạt.'))
   }
   i=steps
   const result='w = '+pairText(w)+' · L = '+fmt(loss(w,target))
   frame(code.length-1,result+'.','L chỉ đo độ lệch mục tiêu, chưa cộng phạt. Thử đặt λ = 0 để so sánh Adam với AdamW.')
   return {frames,code,result}
  }})
}
