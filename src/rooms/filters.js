// Work on one selected rectangle. Width, height and byte arrays here are
// local to that rectangle. There is no DOM dependency in the pixel kernels.
const imageLab=(()=>{
 const threshold=['Ngưỡng sáng',128,0,255]
 const modes=[
  ['gray','Độ sáng Y′',628,'Lấy 0,299R′ + 0,587G′ + 0,114B′ rồi làm tròn.'],
  ['red','Kênh đỏ R′',628,'Cho kênh đỏ hiện bằng thang xám. Vùng sáng có giá trị đỏ lớn.'],
  ['green','Kênh lục G′',628,'Cho kênh lục hiện bằng thang xám.'],
  ['blue','Kênh lam B′',628,'Cho kênh lam hiện bằng thang xám.'],
  ['cb','Chênh lam Cb',629,'Mức 128 trung tính. Tính 128 + (B′ − Y′)/1,772 trước khi làm tròn.'],
  ['cr','Chênh đỏ Cr',629,'Mức 128 trung tính. Tính 128 + (R′ − Y′)/1,402 trước khi làm tròn.'],
  ['contrast','Kéo giãn tương phản',631,'Ánh xạ hai mốc đen, trắng về 0 và 255. Giá trị vượt ngoài được chặn.',['Mốc đen',50,0,254],['Mốc trắng',200,1,255]],
  ['equalize','Cân bằng histogram',632,'Trừ tần số tích lũy dương nhỏ nhất rồi chuẩn hóa. Giữ nguyên vùng chỉ có một mức xám.'],
  ['levels','Lượng tử mức xám',627,'Chia thành 2 mũ b mức, sau đó dựng lại trên thang 0–255.',['Số bit b',3,1,8]],
  ['threshold','Tách bằng ngưỡng',638,'Điểm có mức xám từ ngưỡng trở lên thành trắng, còn lại thành đen.',threshold],
  ['otsu','Ngưỡng tự động Otsu',638,'Tìm ngưỡng t có phương sai giữa hai lớp lớn nhất. Lớp trắng có mức xám lớn hơn t.'],
  ['mean','Lọc trung bình',633,'Thay tâm bằng trung bình cửa sổ vuông cạnh 2r + 1.',['Bán kính r',1,1,4]],
  ['gauss','Làm mờ Gaussian',634,'Lọc theo hàng rồi theo cột với trọng số [1, 2, 1] chia 4. Chỉ làm tròn ở cuối.',['Số lượt',2,1,5]],
  ['median','Lọc trung vị',635,'Sắp chín mức trong vùng 3 × 3 và lấy giá trị thứ năm.'],
  ['sobel','Độ lớn biên Sobel',636,'Kết hợp hai đạo hàm Sobel bằng căn tổng bình phương. Chia để đưa đáp ứng lên màn hình.',['Số chia',2,1,8]],
  ['canny','Biên Canny',637,'Làm mờ, tính Sobel, làm mảnh theo 4 hướng. Chỉ giữ biên yếu nối tới biên mạnh qua 8 hướng.',['Ngưỡng cao',135,1,1020],['Ngưỡng thấp (% cao)',40,1,100]],
  ['erode','Co vùng trắng',639,'Lấy mức nhỏ nhất trong ô vuông 3 × 3 của mặt nạ nhị phân.',threshold],
  ['dilate','Giãn vùng trắng',640,'Lấy mức lớn nhất trong ô vuông 3 × 3 của mặt nạ nhị phân.',threshold],
  ['open','Phép mở',641,'Co rồi giãn với cùng ô vuông 3 × 3 để loại đốm trắng nhỏ.',threshold],
  ['close','Phép đóng',641,'Giãn rồi co với cùng ô vuông 3 × 3 để lấp khe nhỏ.',threshold],
  ['components','Miền liên thông',642,'Gán màu cho từng miền sáng. Màu có thể lặp, số miền đếm theo nhãn.',threshold,['Số hướng kề',4,4,8,4]],
  ['bounds','Hộp bao vùng sáng',649,'Một hộp duy nhất bao mọi điểm đạt ngưỡng. Đây là phép đo độ sáng, không nhận dạng vật thể bằng AI.',threshold],
  ['dct','DCT khối 8 × 8',645,'Dịch đi 128, dùng DCT trực chuẩn, làm tròn hệ số theo cùng bước q rồi biến đổi ngược. Đây là một công đoạn minh họa JPEG.',['Bước q',16,8,128,8]],
  ['frequency','Lọc thông thấp Fourier',644,'Biến đổi từng hàng, giữ dải tần thấp rồi biến đổi ngược. 100% giữ cả tần số Nyquist. Nối dài bằng điểm cuối tới lũy thừa hai.',['Tần số cắt (%)',25,0,100]],
  ['harris','Góc Harris',647,'Tìm cực đại dương của det(M) − 0,04 tr(M)². M cộng các tích đạo hàm Sobel trong ô vuông 3 × 3.',['Ngưỡng (% cực đại)',8,1,100]]
 ]
 const limit=(n,max)=>Math.max(0,Math.min(n,max))
 const byte=n=>limit(Math.round(n),255)
 const index=(x,y,w,h)=>limit(y,h-1)*w+limit(x,w-1)
 function levelsOf(pixels){
  const gray=new Uint8Array(pixels.length/4)
  for(let i=0,k=0;i<gray.length;i++,k+=4)gray[i]=byte(luma(pixels[k],pixels[k+1],pixels[k+2]))
  return gray
 }
 function histogram(g){
  const bins=new Uint32Array(256)
  for(const v of g)bins[v]++
  return bins
 }
 function otsu(bins){
  let count=0,sum=0
  bins.forEach((n,i)=>{count+=n;sum+=n*i})
  let best=-1,t=null,a=0,b=0
  for(let i=0;i<255;i++){
   a+=bins[i];b+=bins[i]*i
   if(!a||a===count)continue
   const score=a*(count-a)*(b/a-(sum-b)/(count-a))**2
   if(score>best){best=score;t=i}
  }
  return t
 }
 // Box and binomial kernels are separable. Extend edge pixels for filters.
 function blur(src,w,h,r=1,gauss=false){
  const temp=new Float64Array(src.length),out=new Float64Array(src.length)
  const sweep=(input,output,stride,len)=>{
   for(let i=0;i<input.length;i++){
    const p=Math.floor(i/stride)%len
    let v=0
    for(let k=-r;k<=r;k++)v+=input[i+(limit(p+k,len-1)-p)*stride]*(gauss&&!k?2:1)
    output[i]=v/(gauss?4:2*r+1)
   }
  }
  sweep(src,temp,1,w);sweep(temp,out,w,h)
  return out
 }
 function median(src,w,h){
  const window=new Uint8Array(9)
  return src.map((_,i)=>{
   const x=i%w,y=Math.floor(i/w)
   for(let k=0;k<9;k++)window[k]=src[index(x+k%3-1,y+Math.floor(k/3)-1,w,h)]
   return window.sort()[4]
  })
 }
 function gradient(g,w,h){
  const gx=new Float32Array(g.length),gy=new Float32Array(g.length),mag=new Float32Array(g.length)
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){
   const l=x?i-1:i,r=x<w-1?i+1:i,up=y?-w:0,down=y<h-1?w:0
   gx[i]=g[r+up]-g[l+up]+2*(g[r]-g[l])+g[r+down]-g[l+down]
   gy[i]=g[l+down]-g[l+up]+2*(g[i+down]-g[i+up])+g[r+down]-g[r+up]
   mag[i]=Math.hypot(gx[i],gy[i])
  }
  return {gx,gy,mag}
 }
 // Bounded breadth-first traversal for both hysteresis and component labels.
 function expand(queue,end,mask,w,h,diagonal,take){
  for(let a=0;a<end;a++){
   const p=queue[a],x=p%w,y=Math.floor(p/w)
   for(let v=Math.max(y-1,0);v<=Math.min(y+1,h-1);v++)
    for(let u=Math.max(x-1,0);u<=Math.min(x+1,w-1);u++){
     const next=v*w+u
     if(mask[next]&&(diagonal||x===u||y===v)){
      mask[next]=0;queue[end++]=next;take(next)
     }
    }
  }
 }
 function canny(g,w,h,high,ratio){
  const {gx,gy,mag}=gradient(blur(g,w,h,1,true),w,h),low=high*ratio/100
  const weak=new Uint8Array(g.length),out=new Uint8Array(g.length),queue=new Int32Array(g.length)
  const dirs=[[1,0],[1,1],[0,1],[-1,1]]
  let total=0
  for(let i=0;i<g.length;i++){
   const m=mag[i]
   if(m<low)continue
   const [dx,dy]=dirs[(Math.round(Math.atan2(gy[i],gx[i])*4/Math.PI)+4)%4]
   const x=i%w,y=Math.floor(i/w)
   if(m<=mag[index(x-dx,y-dy,w,h)]||m<mag[index(x+dx,y+dy,w,h)])continue
   if(m>=high){out[i]=255;queue[total++]=i}
   else weak[i]=1
  }
  expand(queue,total,weak,w,h,true,i=>out[i]=255)
  return out
 }
 function morph(mask,w,h,grow){
  // Pixels outside the selected region are background.
  return mask.map((_,i)=>{
   const x=i%w,y=Math.floor(i/w)
   for(let v=y-1;v<=y+1;v++)for(let u=x-1;u<=x+1;u++){
    const on=u>=0&&u<w&&v>=0&&v<h&&!!mask[v*w+u]
    if(on===grow)return grow?255:0
   }
   return grow?0:255
  })
 }
 // Separable orthonormal DCT-II and inverse, with a constant quantizer.
 const basis=Array.from({length:8},(_,u)=>Float64Array.from({length:8},(_,x)=>
  u?Math.cos((2*x+1)*u*Math.PI/16)/2:1/Math.sqrt(8)))
 function dct(src,w,h,q){
  const out=new Uint8Array(src.length),block=new Float64Array(64),temp=new Float64Array(64)
  function pass(a,b,back){
   for(let j=0;j<8;j++)for(let i=0;i<8;i++){
    let z=0
    for(let k=0;k<8;k++)z+=a[j*8+k]*(back?basis[k][i]:basis[i][k])
    b[i*8+j]=z
   }
  }
  for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){
   let sum=0
   for(let i=0;i<64;i++){
    block[i]=src[index(x+i%8,y+(i>>3),w,h)]-128
    sum+=block[i]
   }
   pass(block,temp,false);pass(temp,block,false)
   // Compute DC exactly. A flat 145 patch has DC=136, so 136/16=8.5
   // must round toward +infinity, even with a floating point cosine basis.
   block[0]=sum/8
   for(let i=0;i<64;i++)block[i]=Math.round(block[i]/q)*q
   pass(block,temp,true);pass(temp,block,true)
   for(let j=0;j<8&&y+j<h;j++)for(let i=0;i<8&&x+i<w;i++)
    out[(y+j)*w+x+i]=byte(block[j*8+i]+128)
  }
  return out
 }
 function fft(re,im,inverse){
  const n=re.length
  for(let i=1,j=0;i<n;i++){
   let bit=n>>1
   while(j&bit){j^=bit;bit>>=1}
   j^=bit
   if(i<j){
    const r=re[i],s=im[i]
    re[i]=re[j];im[i]=im[j];re[j]=r;im[j]=s
   }
  }
  for(let m=1;m<n;m*=2){
   const omega=(inverse?1:-1)*Math.PI/m
   for(let i=0;i<m;i++){
    const c=Math.cos(omega*i),s=Math.sin(omega*i)
    for(let j=i;j<n;j+=2*m){
     const k=j+m,r=c*re[k]-s*im[k],v=s*re[k]+c*im[k]
     re[k]=re[j]-r;im[k]=im[j]-v
     re[j]+=r;im[j]+=v
    }
   }
  }
 }
 function lowpass(g,w,h,pct){
  const n=2**Math.ceil(Math.log2(w)),k=Math.floor(n*pct/200)
  const re=new Float64Array(n),im=new Float64Array(n),out=new Uint8Array(g.length)
  for(let y=0;y<h;y++){
   re.set(g.subarray(y*w,(y+1)*w))
   re.fill(re[w-1],w);im.fill(0)
   fft(re,im,false)
   for(let i=k+1;i<n-k;i++)re[i]=im[i]=0
   fft(re,im,true)
   for(let i=0;i<w;i++)out[y*w+i]=byte(re[i]/n)
  }
  return out
 }
 function corners(g,w,h,pct){
  const {gx,gy}=gradient(g,w,h)
  const moments=(a,b)=>blur(a.map((x,i)=>x*b[i]),w,h)
  const xx=moments(gx,gx),xy=moments(gx,gy),yy=moments(gy,gy)
  const score=xx.map((a,i)=>a*yy[i]-xy[i]**2-.04*(a+yy[i])**2)
  const threshold=score.reduce((m,v)=>Math.max(m,v),0)*pct/100
  const points=[]
  for(let i=0;i<score.length;i++){
   const s=score[i]
   if(s<=0||s<threshold)continue
   const x=i%w,y=Math.floor(i/w)
   let peak=true
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
    const j=index(x+a,y+b,w,h)
    if(score[j]>s||score[j]===s&&j<i)peak=false
   }
   if(peak)points.push(i)
  }
  return points
 }
 function filter(pixels,w,h,mode,first,second){
  const g=levelsOf(pixels),bins=histogram(g),out=pixels.slice()
  let result,info=''
  const paint=(i,r,b,c)=>{out[4*i]=r;out[4*i+1]=b;out[4*i+2]=c}
  const marker=i=>paint(i,237,53,17)
  const mask=()=>g.map(v=>v>=first?255:0)
  switch(mode){
   case 'gray':result=g;break
   case 'red':case 'green':case 'blue':{
    const channel=['red','green','blue'].indexOf(mode)
    result=g.map((_,i)=>pixels[4*i+channel]);break
   }
   case 'cb':case 'cr':
    result=g.map((_,i)=>{
     const k=4*i,l=luma(pixels[k],pixels[k+1],pixels[k+2])
     return byte(128+(mode==='cb'?(pixels[k+2]-l)/1.772:(pixels[k]-l)/1.402))
    })
    break
   case 'contrast':
    if(first>=second)throw RangeError('Mốc đen phải nhỏ hơn mốc trắng. Hãy đổi một trong hai mốc.')
    result=g.map(v=>byte((v-first)*255/(second-first)));break
   case 'equalize':{
    const base=bins.find(v=>v>0)
    let total=0
    const lut=bins.map(n=>byte(255*((total+=n)-base)/Math.max(1,g.length-base)))
    result=base===g.length?g:g.map(v=>lut[v]);break
   }
   case 'levels':{
    const last=2**first-1
    result=g.map(v=>byte(Math.round(v*last/255)*255/last));break
   }
   case 'threshold':result=mask();break
   case 'otsu':{
    const t=otsu(bins)
    info=t===null?'Chỉ một mức xám, không thể tách hai lớp. Giữ mức xám gốc.':'Ngưỡng t = '+t+'.'
    result=t===null?g:g.map(v=>v>t?255:0);break
   }
   case 'mean':result=blur(g,w,h,first);break
   case 'gauss':
    result=g
    for(let j=0;j<first;j++)result=blur(result,w,h,1,true)
    break
   case 'median':result=median(g,w,h);break
   case 'sobel':result=gradient(g,w,h).mag.map(v=>v/first);break
   case 'canny':result=canny(g,w,h,first,second);break
   case 'erode':case 'dilate':case 'open':case 'close':{
    const grow=mode==='dilate'||mode==='close'
    result=morph(mask(),w,h,grow)
    if(mode==='open'||mode==='close')result=morph(result,w,h,!grow)
    break
   }
   case 'components':{
    const labels=new Int32Array(g.length),queue=new Int32Array(g.length),m=mask()
    let total=0
    const assign=i=>labels[i]=total
    for(let i=0;i<m.length;i++)if(m[i]){
     total++;assign(i);m[i]=0;queue[0]=i
     expand(queue,1,m,w,h,second===8,assign)
    }
    labels.forEach((k,i)=>k?paint(i,50+97*k%205,82+157*k%173,53+47*k%202):paint(i,0,0,0))
    info=`Đếm được ${total} miền với ${second} hướng kề.`
    break
   }
   case 'bounds':{
    let x0=w,y0=h,x1=-1,y1=-1
    for(let i=0;i<g.length;i++)if(g[i]>=first){
     const x=i%w,y=Math.floor(i/w)
     x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)
    }
    for(let x=x0;x<=x1;x++){marker(y0*w+x);marker(y1*w+x)}
    for(let y=y0;y<=y1;y++){marker(y*w+x0);marker(y*w+x1)}
    info=x1<0?'Không có điểm nào đạt ngưỡng.':`Hộp rộng ${x1-x0+1}, cao ${y1-y0+1} điểm.`
    break
   }
   case 'dct':
    result=dct(g,w,h,first)
    info='Nếu nằm giữa hai số nguyên thì làm tròn về phía lớn hơn. Khối thiếu lặp lại điểm biên.'
    break
   case 'frequency':result=lowpass(g,w,h,first);break
   case 'harris':{
    const list=corners(g,w,h,first)
    for(const i of list)for(let d=-2;d<=2;d++){
     marker(index(i%w+d,Math.floor(i/w),w,h))
     marker(index(i%w,Math.floor(i/w)+d,w,h))
    }
    info='Đánh dấu '+list.length+' góc.'
    break
   }
   default:throw Error('Chế độ chưa được hỗ trợ.')
  }
  if(result)result.forEach((v,i)=>{const n=byte(v);paint(i,n,n,n)})
  return {pixels:out,before:bins,after:histogram(levelsOf(out)),info}
 }
 return {modes,filter}
})()
