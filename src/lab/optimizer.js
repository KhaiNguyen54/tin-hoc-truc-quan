// A two-parameter quadratic. Hold the objective, units and initial point fixed
// across runs to isolate how the optimizers handle the penalty.
const loss=(p,t)=>((p[0]-t[0])**2+2*(p[1]-t[1])**2)/2
const pairText=p=>'('+p.map(fmt).join(' ; ')+')'
for(const [id,title,alias] of [
 ['adamw','AdamW','adamw|adam w|decoupled weight decay'],
 ['adam','Adam với L2','adam|adam l2|adaptive moment estimation'],
 ['momentum','Gradient Descent với Momentum','momentum|gradient descent with momentum|ha doc co quan tinh'],
 ['adagrad','AdaGrad','adagrad|ada grad|adaptive gradient algorithm'],
 ['rmsprop','RMSProp','rmsprop|rms prop|root mean square propagation'],
 ['gd','Gradient Descent','gradient descent|ha doc|ha gradient|batch gradient descent']
]){
 const decouple=id==='adamw',adam=decouple||id==='adam'
 const momentum=id==='momentum',rms=id==='rmsprop',accum=rms||id==='adagrad'
 const adjusted=decouple?'∇L(w)':'∇L(w) + λw'
 const update=adam?'w ← '+(decouple?'(1 − ηλ)':'')+'w − ηm̂ / (√v̂ + ε)':
  momentum?'w ← w − ηm':accum?'w ← w − ηg / (√v + ε)':'w ← w − ηg'
 const moments=adam?['m ← 0,9m + 0,1g,  v ← 0,999v + 0,001g²','m̂ ← m/(1 − 0,9ᵗ),  v̂ ← v/(1 − 0,999ᵗ)']:
  momentum?['m ← 0,9m + 0,1g']:rms?['v ← 0,9v + 0,1g²']:accum?['v ← v + g²']:[]
 register({id,title,alias,category:'Tối ưu hàm mất mát',kind:'optimizer',compare:'optimizer',
  intro:decouple?'Giảm trọng số tại bước cập nhật. Hai mômen chỉ học từ gradient của mất mát gốc.':
   adam?'Cộng phạt L2 vào gradient trước khi tính cả hai mômen. Mỗi tọa độ có độ dài bước riêng.':
   momentum?'Làm trơn gradient qua nhiều vòng. Khi liên tục đi cùng hướng, độ dài bước tích lũy dần.':
   rms?'Giữ trung bình trượt của bình phương gradient. Tác động của gradient cũ giảm dần theo thời gian.':
   accum?'Cộng dồn bình phương gradient riêng cho mỗi tọa độ. Tọa độ đổi mạnh trong quá khứ sẽ có bước học nhỏ hơn.':
   'Lấy gradient của toàn bộ hàm mục tiêu rồi đi ngược chiều đó. Tốc độ học η điều khiển độ dài bước.',
  rule:['g = '+adjusted,...moments,update].join('. ')+'.',
  cost:'Mỗi vòng cần O(d) thời gian cho hàm bậc hai có d tọa độ. '+(moments.length?'Các biến tích lũy dùng O(d) bộ nhớ.':'Có thể cập nhật từng tọa độ tại chỗ.'),
  note:'Mặt lưới biểu diễn L = ((x − a)² + 2(y − b)²)/2. Cờ đánh dấu (a, b), cực tiểu của L trước khi phạt. '+
   (adam?'β₁ = 0,9, β₂ = 0,999, ε = 10⁻⁸. Mũ trên m và v chỉ hiệu chỉnh sai lệch khởi tạo. Khi λ = 0, Adam và AdamW trùng nhau.':
    momentum?'Bản này dùng trung bình mũ chuẩn hóa với β = 0,9. Bước đầu có độ dài bằng 10% bước Gradient Descent cùng η.':
    accum?'Bình phương, căn bậc hai và phép chia đều tính theo từng tọa độ. ε = 10⁻⁸ để tránh chia cho 0. So sánh AdaGrad và RMSProp trên cùng dữ liệu.':
    'Mục tiêu tối ưu là L + λ‖w‖²/2. Với λ > 0, nghiệm (a/(1 + λ), 2b/(2 + λ)) dịch về gốc.'),
  fields:[field('x','x ban đầu',-3,-4,4),field('y','y ban đầu',2,-3,3),
   field('a','Mục tiêu a',2,-3,3),field('b','Mục tiêu b',-1,-2,2),
   field('rate','Tốc độ η (%)',25,1,50),field('penalty','Hệ số λ (%)',10,0,50),field('steps','Số vòng',12,1,40)],
  trace({x,y,a,b,rate,penalty,steps}){
   const target=[a,b],eta=rate/100,lambda=penalty/100
   const frames=[],m=[0,0],v=[0,0],path=[]
   let w=[x,y],i=0
   const code=['Đặt w = (x, y)'+(adam?', m = v = (0, 0)':momentum?', m = (0, 0)':accum?', v = (0, 0)':''),'g ← '+adjusted,
    ...moments,update,'Đo L(w) sau vòng cuối']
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
    if(momentum){
     const before=m.slice()
     direction=g.map((u,j)=>m[j]=.9*m[j]+.1*u)
     frame(2,'Hướng trung bình m = '+pairText(m)+'.','m = 0,9 × '+pairText(before)+' + 0,1 × '+pairText(g)+'.')
    }else if(accum){
     const before=v.slice()
     direction=g.map((u,j)=>{
      v[j]=rms?.9*v[j]+.1*u*u:v[j]+u*u
      return u/(Math.sqrt(v[j])+1e-8)
     })
     frame(2,'v = '+pairText(v)+'. Hướng đã điều chỉnh là '+pairText(direction)+'.',
      'vₓ = '+(rms?'0,9 × ':'')+fmt(before[0])+' + '+(rms?'0,1 × ':'')+'('+fmt(g[0])+')² = '+fmt(v[0])+'.')
    }else if(adam){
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
   frame(code.length-1,result+'.','L chỉ đo độ lệch mục tiêu, chưa cộng phạt. Thử đặt λ = 0 rồi so sánh quỹ đạo.')
   return {frames,code,result}
  }})
}
