;(()=>{
// Only the 3D renderer consumes these snapshots. Keep records instead of pre-rendered markup.
const arr={name:'a',label:'Dãy số',value:'5, 1, 4, 2, 8',pattern:'^\\s*[1-9](?:[ ,]+[1-9]){4}\\s*$',hint:'Nhập 5 số từ 1 đến 9, cách nhau bằng dấu phẩy hoặc khoảng trắng.'}
const parse=str=>str.trim().split(/[, ]+/).map((v,id)=>({v:+v,id}))
lessons[17]={
 title:'Sắp xếp nổi bọt',intro:'Giống như bọt khí nổi lên mặt nước, sau mỗi lượt, số lớn nhất trong phần chưa sắp xếp sẽ “nổi” về cuối dãy.',
 steps:['Duyệt từ trái sang phải, so sánh hai phần tử liền kề.','Nếu số bên trái lớn hơn số bên phải, đổi chỗ chúng.','Chốt số cuối và lặp lại với phần dãy còn lại.'],
 code:['for i in range(n - 1):','    for j in range(n - 1 - i):','        if a[j] > a[j + 1]:','            a[j], a[j+1] = a[j+1], a[j]'],
 detail:'Vì sao chỉ cần n − 1 lượt? Mỗi lần so sánh đẩy số lớn hơn sang phải. Khi hoàn thành một lượt, số lớn nhất của phần đang xét đã đứng đúng vị trí, nên lần sau ta có thể bỏ qua nó. Cuối cùng chỉ còn một phần tử, tự nó đã đúng chỗ.\nVới 5 phần tử, đoạn Python trên so sánh 4 + 3 + 2 + 1 = 10 lần, kể cả khi dãy đã có thứ tự. Độ phức tạp thời gian là O(n²), bộ nhớ phụ O(1). Điều kiện > giữ nguyên thứ tự tương đối của hai số bằng nhau.\nThử dãy 5, 4, 3, 2, 1 rồi dãy 1, 2, 3, 4, 5. Số lần so sánh có thay đổi cùng số lần đổi chỗ không?',
 quiz:['Sau lượt đầu, dãy [5, 1, 4, 2, 8] trở thành gì?',['[1, 4, 2, 5, 8]','[1, 2, 4, 5, 8]','[1, 5, 4, 2, 8]'],0,'Số 5 vượt qua 1, 4 và 2 rồi dừng trước 8. Cặp 4 và 2 sẽ được xét ở lượt sau.'],
 params:[arr],
 sim(p){
 const a=parse(p.a),f=[];let c=0,d=0,end=5,turn=1
 const push=(i,line,msg,mode='pair')=>f.push({a:[...a],i,end,mode,state:{sorted:a.map(r=>r.v),ids:a.map(r=>r.id),comparisons:c,writes:d*2},line,msg,stats:['Lượt '+turn+'/4','So sánh '+c,'Đổi chỗ '+d]})
 push(0,0,'Bắt đầu với cặp '+a[0].v+' và '+a[1].v+'. Theo bạn, hai số này có cần đổi chỗ không?')
 for(let k=0;k<4;k++){
 turn=k+1
 for(let j=0;j<4-k;j++){
 const x=a[j].v,y=a[j+1].v
 if(j||k)push(j,1,'Xét hai vị trí '+j+' và '+(j+1)+'. Số bên trái là '+x+', số bên phải là '+y+'.')
 c++;push(j,2,x+' '+(x>y?'>':'≤')+' '+y+(x>y?' nên cần đổi chỗ hai số.':' nên giữ nguyên thứ tự.'))
 if(x>y){[a[j],a[j+1]]=[a[j+1],a[j]];d++;push(j,3,'Đổi chỗ '+x+' và '+y+'. Số lớn hơn đã dịch sang phải một vị trí.','swap')}
 }
 end--;if(end===1)end=0
 push(-1,0,end?'Kết thúc lượt '+turn+'. Số '+a[end].v+' đã đúng vị trí. Lượt tới xét '+end+' số đầu.':'Dãy đã tăng dần sau 10 lần so sánh và '+d+' lần đổi chỗ. Thử đổi dãy số để so sánh kết quả.')
 }
 return f
 }}
lessons[16]={
 title:'Tìm kiếm tuyến tính',intro:'Khi chưa biết dãy có thứ tự hay không, ta có thể kiểm tra từng phần tử cho đến khi tìm thấy giá trị cần tìm.',
 steps:['Bắt đầu tại chỉ số 0, tức vị trí đầu tiên.','So sánh giá trị đang xét với mục tiêu. Nếu bằng nhau, trả về chỉ số.','Nếu hết dãy vẫn chưa gặp, trả về −1.'],
 code:['def tim(a, x):','    for i in range(len(a)):','        if a[i] == x:','            return i','    return -1'],
 detail:'Nếu có nhiều phần tử trùng nhau, thuật toán trả về chỉ số đầu tiên theo chiều duyệt. Khi đã tìm thấy, lệnh return kết thúc hàm ngay, dù còn nhiều phần tử chưa xét.\nTrường hợp tốt nhất chỉ cần một phép so sánh, khi mục tiêu nằm ở đầu dãy. Trường hợp xấu nhất cần n lần, nên độ phức tạp thời gian xấu nhất là O(n). Biến chỉ số không phụ thuộc kích thước dãy, nên bộ nhớ phụ là O(1).\nThử tìm 4 trong dãy 4, 3, 2, 4, 1. Đổi mục tiêu thành 9 và quan sát số lần so sánh.',
 quiz:['Tìm số 9 trong [5, 1, 4, 2, 8] cần mấy lần so sánh?',['1 lần','4 lần','5 lần'],2,'Dãy chưa sắp xếp và không chứa số 9. Ta phải kiểm tra cả 5 phần tử mới chắc chắn.'],
 params:[arr,{name:'x',label:'Tìm',min:1,max:9,value:4}],
 sim({a,x}){a=parse(a);let f=[],c=0
 const add=(i,line,msg)=>f.push({a:[...a],i,end:5,line,msg,stats:['Tìm '+x,'So sánh '+c,i<0?'Hết dãy':'Chỉ số '+i]})
 add(0,1,'Tìm số '+x+' từ trái qua phải. Chỉ số bên dưới bắt đầu từ 0.')
 for(let [j,b] of a.entries()){c++;add(j,2,'Tại vị trí '+j+', '+b.v+(b.v===x?' = '+x+'. Đã tìm thấy!':' khác '+x+'. Tiếp tục duyệt.'));if(b.v===x){add(j,3,'Trả về '+j+', chỉ số đầu tiên chứa số '+x+'. Dừng tìm kiếm.');return f}}
 add(-1,4,'Không có số '+x+' trong dãy. Trả về −1.');return f}
}
lessons[18]={
 title:'Tìm kiếm nhị phân',intro:'Nếu dãy đã được sắp tăng dần, một lần nhìn vào phần tử giữa có thể loại bỏ khoảng một nửa vùng tìm kiếm.',
 steps:['Đặt L ở đầu và R ở cuối dãy đã sắp xếp.','Chọn chỉ số giữa m, làm tròn xuống. Dừng nếu a[m] bằng x.','Nếu a[m] nhỏ hơn x, tìm bên phải. Nếu lớn hơn, tìm bên trái.'],
 code:['while L <= R:','    m = (L + R) // 2','    if a[m] == x: return m','    if a[m] < x: L = m + 1','    else: R = m - 1'],
 detail:'Luôn duy trì quy tắc sau. Nếu x có trong dãy thì ít nhất một bản sao của x nằm trong đoạn [L, R]. Ví dụ, nếu phần tử giữa nhỏ hơn x, toàn bộ phần bên trái cũng nhỏ hơn x. Vì thế bỏ cả phần tử giữa là an toàn.\nKhi L vượt R, khoảng tìm kiếm rỗng và ta báo không tìm thấy. Số bước tăng theo O(log n). Với nhiều phần tử bằng nhau, phiên bản này có thể trả về bất kỳ vị trí nào chứa x.\nThử mục tiêu 3 và quan sát bước làm khoảng tìm kiếm trở thành rỗng.',
 quiz:['Tìm 5 trong [1, 2, 4, 5, 8]. Sau khi xét 4, giữ lại phần nào?',['[1, 2]','[5, 8]','[4, 5, 8]'],1,'Vì 4 < 5 nên cả 4 lẫn các số nhỏ hơn bên trái đều có thể bỏ qua.'],
 params:[{name:'x',label:'Mục tiêu',min:1,max:9,value:5},{name:'z',label:'Dãy',options:['1, 2, 4, 5, 8','2, 3, 5, 7, 9'],value:0}],
 sim({z,x}){let a=z?[2,3,5,7,9]:[1,2,4,5,8],L=0,R=4,m=2,f=[]
 function add(line,msg){
 f.push({L,R,a,m,line,msg,stats:['L = '+L,'R = '+R,'Tìm '+x]})}
 add(0,'Tìm số '+x+' trong dãy đã sắp tăng dần. Hiện có 5 phần tử.')
 while(L<=R){m=(L+R)>>1;add(1,'Chỉ số giữa là '+m+'. Giá trị tại đó là '+a[m]+'.')
 if(a[m]===x){add(2,'Đã gặp số '+x+' tại chỉ số '+m+'. Dừng tìm kiếm.');return f}
 if(a[m]<x){L=m+1;add(3,a[m]+' < '+x+'. Bỏ phần bên trái, kể cả vị trí giữa.')}else{R=m-1;add(4,a[m]+' > '+x+'. Bỏ phần bên phải, kể cả vị trí giữa.')}}
 add(0,'L > R, không còn phần tử nào để xét. Dãy không chứa '+x+'.');return f}
}
lessons[19]={
 title:'Chọn hoạt động tham lam',intro:'Một phòng học có nhiều yêu cầu đặt chỗ. Làm sao chọn được nhiều buổi nhất mà thời gian không chồng nhau?',
 steps:['Sắp các buổi theo thời điểm kết thúc tăng dần.','Chọn buổi kết thúc sớm nhất trong các buổi còn phù hợp.','Loại buổi bắt đầu trước khi buổi đã chọn kết thúc.'],
 code:['end = 0','for s, f in sorted_by_finish:','    if s >= end:','        chon(s, f)','        end = f'],
 detail:'Mỗi buổi chiếm khoảng [s, f), nghĩa là có thể bắt đầu buổi khác ngay tại thời điểm f. Giả sử một lịch tối ưu bắt đầu bằng buổi X. Thay X bằng buổi kết thúc sớm nhất sẽ không ảnh hưởng các buổi sau. Vì vậy luôn có một lịch tối ưu bắt đầu bằng lựa chọn tham lam này.\nChi phí sắp xếp là O(n log n), sau đó quét một lần O(n). Nếu mỗi buổi mang một lợi nhuận khác nhau và cần tối đa hóa tổng tiền, quy tắc này có thể sai.\nNhấn thanh C để đổi giờ bắt đầu. Quan sát việc chỉ lùi một giờ có thể thay đổi toàn bộ lịch.',
 quiz:['Có A [1,3), B [2,5), C [3,4). Chọn tối đa mấy buổi?',['1 buổi','2 buổi','3 buổi'],1,'A kết thúc đúng khi C bắt đầu nên có thể chọn cả hai. B trùng giờ với cả A và C.'],
 params:[{name:'s',label:'C bắt đầu',min:1,max:5,value:3},{name:'b',label:'B kết thúc',min:3,max:6,value:5}],
 sim({s,b}){let a=[[1,3,'A'],[2,b,'B'],[s,s+1,'C']],f=[],end=0,chosen=[],skip=[]
 const add=(line,msg,cur='')=>{
 f.push({a,chosen:[...chosen],skip:[...skip],cur,end,line,msg,stats:['Đã chọn '+(chosen.join(', ')||'0'),'Trống từ '+end+'h']})}
 add(0,'Nhấn thanh C để dời lịch. Mỗi hàng là một yêu cầu đặt phòng.')
 const order=[...a].sort((x,y)=>x[1]-y[1]);add(1,'Thứ tự xét theo giờ kết thúc là '+order.map(v=>v[2]).join(' → ')+'.')
 for(let [x,y,name] of order){add(2,'Buổi '+name+' bắt đầu lúc '+x+'h, phòng trống từ '+end+'h.',name)
 if(x>=end){chosen.push(name);add(3,'Chọn '+name+' vì không trùng giờ.');end=y;add(4,'Cập nhật thời điểm phòng trống thành '+end+'h.')}else{skip.push(name);add(2,'Bỏ '+name+' vì phòng còn bận khi buổi này bắt đầu.')}}
 add(1,'Lịch tối ưu gồm '+chosen.length+' buổi. Khoảng thời gian tiếp giáp nhau được phép.');return f}
}
lessons[20]={
 title:'Quy hoạch động đổi tiền',intro:'Để đổi một số tiền bằng ít đồng nhất, ta lưu lời giải của từng số tiền nhỏ hơn rồi dùng lại chúng.',
 steps:['Gọi dp[t] là số đồng ít nhất để tạo tổng t. Tổng 0 cần 0 đồng.','Thử từng đồng c không vượt t, kết hợp với lời giải cho t − c.','Lưu kết quả nhỏ nhất rồi truy vết để biết các đồng đã dùng.'],
 code:['dp[0] = 0','for t in range(1, n + 1):','    dp[t] = min(1 + dp[t - c]','                for c in coins if c <= t)'],
 detail:'Mỗi loại đồng được dùng không giới hạn. Nếu lời giải tối ưu cho t có đồng cuối là c thì phần còn lại cũng phải tối ưu cho t − c. Nếu không, chỉ cần thay phần còn lại bằng phương án tốt hơn.\nThử mọi đồng cuối giúp ta tránh bỏ sót lời giải. Có n tổng và k loại đồng nên thời gian là O(nk), bộ nhớ O(n). Với ví dụ này luôn có đồng 1, nên tổng nào cũng đổi được.\nSo sánh hai bộ đồng khi cần đổi 6. Với 1, 3, 4, cách chọn đồng lớn nhất trước sẽ cần đến ba đồng.',
 quiz:['Với đồng 1, 3 và 4, ít nhất cần mấy đồng để đổi 6?',['1 đồng','2 đồng','3 đồng'],1,'3 + 3 dùng hai đồng. Chọn đồng 4 trước sẽ cần thêm hai đồng 1.'],
 params:[{name:'n',label:'Tổng',min:3,max:8,value:6},{name:'k',label:'Mệnh giá',options:['1, 3, 4','1, 2, 5'],value:0}],
 sim({n,k}){let coins=k?[1,2,5]:[1,3,4],f=[],dp=[0],parent=[0]
 function add(j,line,msg){
 const used=[]
 for(let t=j;t>0;t-=parent[t])used.push(parent[t])
 f.push({dp:[...dp],used,j,coins,line,msg,stats:['Mục tiêu '+n,'Tổng '+j,'Ít nhất '+dp[j]+' đồng']})}
 add(0,0,'Khởi tạo dp[0] = 0. Các ô có dấu hỏi chưa được tính.')
 for(let j=1;j<=n;j++){
 let v=coins.filter(x=>x<=j).reduce((u,v)=>dp[j-v]<dp[j-u]?v:u)
 dp[j]=dp[j-v]+1;parent[j]=v
 add(j,2,'Tổng '+j+': thêm đồng '+v+' vào lời giải của tổng '+(j-v)+'. Cần 1 + '+dp[j-v]+' = '+dp[j]+' đồng.')}
 add(n,3,'Truy vết từ tổng '+n+' được '+f.at(-1).used.join(' + ')+' = '+n+'. Đây là cách đổi dùng ít đồng nhất.');return f}
}
})()
