// Tree snapshots contain only keys, links, heights and depth. Geometric layout is separate.
const treeFamily='Cây & cấu trúc dữ liệu'
function treeLab(id,title,alias,intro,rule,cost,note){
 const avl=id==='avl'
 register({id,title,alias,category:treeFamily,kind:'tree',intro,rule,cost,note,
  fields:[series('a','Thứ tự chèn',[30,10,20,50,40,60,25],1,12,-99,99)],compare:'tree',
  trace({a}){
   const code=['for x in dãy khóa:','    đi trái nếu x < nút, phải nếu x > nút','    gắn lá mới, bỏ qua khóa đã có',
    ...(avl?['    B = cao(trái) − cao(phải)','    nếu |B| > 1, xoay để cân bằng']:[]),'duyệt trái → nút → phải']
   const frames=[],root={next:null}
   let count=0,rotations=0
   function height(n){return n?1+Math.max(height(n.l),height(n.r)):0}
   const balance=n=>height(n.l)-height(n.r)
   function shot(line,msg,active,why=''){
    const nodes=[]
    function walk(n,parent,depth){
     if(!n)return
     walk(n.l,n.key,depth+1)
     nodes.push({key:n.key,parent,depth,b:balance(n),h:height(n)})
     walk(n.r,n.key,depth+1)
    }
    walk(root.next,null,0)
    const h=height(root.next)
    frames.push({line,msg,why,stats:['Nút '+nodes.length,'Cao '+h,...(avl?['Xoay '+rotations]:[])],
     state:{nodes,h,active,count,rotations,next:a[count]}})
   }
   function rotate(parent,key,dir,type){
    const n=parent[key],other=dir==='l'?'r':'l',p=n[other]
    n[other]=p[dir];p[dir]=n;parent[key]=p;rotations++
    shot(4,'Trường hợp '+type+'. Xoay '+(dir==='l'?'trái':'phải')+' tại '+n.key+'. '+p.key+' trở thành gốc của cây con.',p.key,
     'Thứ tự duyệt giữa không đổi. Chỉ liên kết cha và con quanh điểm xoay được cập nhật.')
   }
   function insert(parent,key,x){
    const n=parent[key]
    if(!n){
     parent[key]={key:x,l:null,r:null};count++
     shot(2,'Đặt '+x+(parent===root?' làm gốc.':' vào bên '+(key==='l'?'trái':'phải')+' của '+parent.key+'.'),x)
     return true
    }
    if(x===n.key){count++;shot(2,x+' đã có trong cây. Bỏ qua bản sao.',x);return false}
    const left=x<n.key
    shot(1,x+(left?' < ':' > ')+n.key+'. Đi sang '+(left?'trái.':'phải.'),n.key,'Tất cả khóa bên trái nhỏ hơn khóa tại nút, bên phải lớn hơn.')
    if(!insert(n,left?'l':'r',x))return false
    if(avl){
     const b=balance(n)
     shot(3,'Tại '+n.key+', B = '+height(n.l)+' − '+height(n.r)+' = '+b+'. '+(Math.abs(b)>1?'Cần xoay.':'Cây con cân bằng.'),n.key,
      'Chiều cao được tính theo số nút trên đường dài nhất từ gốc xuống lá. Cây rỗng cao 0.')
     if(b>1){
      const type=balance(n.l)<0?'LR':'LL'
      if(type==='LR')rotate(n,'l','l',type)
      rotate(parent,key,'r',type)
     }else if(b< -1){
      const type=balance(n.r)>0?'RL':'RR'
      if(type==='RL')rotate(n,'r','r',type)
      rotate(parent,key,'l',type)
     }
    }
    return true
   }
   shot(0,'Chèn các khóa từ trái sang phải. Bắt đầu bằng '+a[0]+'.',null,'Kéo một thẻ ở hàng dưới sang vị trí khác để thay đổi thứ tự chèn.')
   for(const x of a)insert(root,'next',x)
   const sorted=frames.at(-1).state.nodes.map(t=>t.key)
   shot(code.length-1,'Duyệt giữa thu được '+sorted.join(', ')+'.',null,'Đọc cây con trái, nút hiện tại, rồi cây con phải.')
   return {code,frames,result:sorted.join(', ')}
  }
 })
}
treeLab('avl','Cây AVL','avl|avl tree|cay nhi phan can bang|xoay cay avl|ad elson velsky landis',
 'Chèn từng khóa như cây tìm kiếm nhị phân. Trên đường trở lên, xoay cây con nào có hai bên lệch chiều cao quá một.',
 'B(v) = h(trái) − h(phải). Sau khi cân bằng, |B(v)| ≤ 1.',
 'Mỗi lần chèn O(log n), tối đa hai phép xoay đơn. Cây tốn O(n) bộ nhớ.',
 'Xét đường từ nút lệch xuống khóa mới. LL và RR cần một lần xoay. LR và RL cần hai lần xoay. Mô hình tính lại chiều cao để minh họa, bản cài đặt chuẩn lưu chiều cao tại nút.')
treeLab('bst','Cây tìm kiếm nhị phân','bst|binary search tree|cay nhi phan tim kiem|cay bst',
 'Khóa nhỏ hơn đi sang trái, lớn hơn đi sang phải. Thứ tự chèn quyết định hình dạng của cây.',
 'Mỗi khóa trong cây con trái < gốc < mỗi khóa trong cây con phải.',
 'Thêm một khóa tốn O(h) với h là chiều cao. Nếu chèn dãy đã sắp, h có thể bằng n.',
 'Thử chèn một dãy tăng dần và so với AVL để thấy vì sao cần giữ cây cân bằng.')
register({id:'fenwick',title:'Cây Fenwick',alias:'fenwick|fenwick tree|binary indexed tree|cay chi so nhi phan|cay bit',
 category:treeFamily,kind:'fenwick',intro:'Lưu tổng của các đoạn phủ nhau để cập nhật một phần tử và tính tổng tiền tố mà không phải cộng lại cả dãy.',
 rule:'lowbit(i) là lũy thừa lớn nhất của 2 chia hết i. Cập nhật i += lowbit(i), truy vấn i −= lowbit(i).',
 cost:'Mỗi truy vấn và cập nhật O(log n). Dựng bằng n lần cập nhật tốn O(n log n), bộ nhớ O(n).',
 note:'Chỉ số bắt đầu từ 1. Ô bit[i] giữ tổng đoạn [i − lowbit(i) + 1, i]. Các đoạn của truy vấn không giao nhau.',
 fields:[series('a','Dãy số',[3,1,4,2,6,5,1,2],1,12),field('k','Cộng tới vị trí',6,1,12)],
 validate({a,k}){if(k>a.length)fail('Vị trí cuối cần nằm trong dãy, đánh số từ 1.')},
 trace({a,k}){
  const code=['bit = [0] × (n + 1)','for j từ 1 tới n, i = j','    bit[i] += a[j − 1]','    i += lowbit(i) đến khi vượt n','i = k, tổng = 0','tổng += bit[i]','i -= lowbit(i) đến khi bằng 0','trả tổng']
  const frames=[],bit=Array(a.length+1).fill(0)
  let total=0
  function add(line,msg,active=0,j=0){
   const lo=active?active-(active&-active)+1:0
   frames.push({line,msg,why:active?'Ô '+active+' phụ trách đoạn '+lo+' đến '+active+'.':'Chỉ số 0 là điểm dừng.',
    stats:['i = '+active,'Tổng '+total],state:{bit:[...bit],lo,active,j,total}})
  }
  add(0,'Dựng cây từ các ô 0. Chỉ số bên dưới bắt đầu bằng 1.')
  for(let j=1;j<=a.length;j++){
   add(1,'Thêm giá trị '+a[j-1]+' từ vị trí '+j+'.',j,j)
   for(let i=j;i<=a.length;){
    const old=bit[i]
    bit[i]+=a[j-1]
    add(2,'bit['+i+'] = '+old+' + ('+a[j-1]+') = '+bit[i]+'.',i,j)
    const next=i+(i&-i)
    if(next<=a.length)add(3,'Đi tới ô cha '+i+' + '+(i&-i)+' = '+next+'.',next,j)
    i=next
   }
  }
  add(4,'Bắt đầu truy vấn từ ô '+k+'.',k)
  for(let i=k;i;){
   const old=total;total+=bit[i]
   add(5,'Tổng = '+old+' + ('+bit[i]+') = '+total+'.',i)
   const next=i-(i&-i)
   add(6,'Lùi về '+i+' − '+(i&-i)+' = '+next+'.',next)
   i=next
  }
  add(7,'Tổng '+k+' phần tử đầu bằng '+total+'.')
  return {code,frames,result:String(total)}
 }
})
