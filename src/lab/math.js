function search(id,title,alias,intro,rule,cost,note,program){
 py(id,'Tìm kiếm',title,alias,[series('a','Dãy tăng dần',[1,3,5,8,12,15,18,24],1,20),field('x','Giá trị cần tìm',15,-99,99)],
 intro,rule,cost,note+' Chỉ số bắt đầu từ 0, kết quả −1 nghĩa là không thấy.',
 'n = len(a)\nfound = -1\n'+program+'\nprint(found)',{compare:'search',validate:({a})=>{
  if(id!=='linear'&&a.some((x,i)=>i&&a[i-1]>x))fail(title+' cần dãy không giảm. Hãy đổi thứ tự các số rồi thử lại.')
 }})
}
search('jump','Jump Search','tim kiem buoc nhay|tim kiem nhay|jump search|block search',
 'Nhảy qua từng khối của dãy đã xếp. Khi gặp cuối khối không nhỏ hơn x, dò từng ô trong khối đó.',
 'Bước m = ⌊√n⌋. Số ô cần xét xấp xỉ n/m + m.',
 'O(√n) thời gian và O(1) bộ nhớ phụ.',
 'Bỏ qua được cả một khối khi phần tử cuối của nó vẫn nhỏ hơn x.',
 `m = int(n ** 0.5)
lo = 0
while lo < n and a[min(lo + m, n) - 1] < x:
    lo += m
for i in range(lo, min(lo + m, n)):
    if a[i] == x:
        found = i
        break`)
search('interpolation','Interpolation Search','tim kiem noi suy|noi suy tren day|noi suy',
 'Ước tính vị trí của x dựa vào giá trị hai đầu. Thu hẹp đoạn theo kết quả so sánh tại vị trí dự đoán.',
 'p = l + ⌊(x − a[l])(r − l) / (a[r] − a[l])⌋',
 'Trung bình O(log log n) với phân bố đều phù hợp. Xấu nhất O(n), bộ nhớ phụ O(1).',
 'Nếu hai giá trị đầu mút bằng nhau, cần tránh chia cho 0.',
 `l, r = 0, n - 1
while l <= r and a[l] <= x <= a[r]:
    if a[l] == a[r]:
        found = l
        break
    p = l + (x - a[l]) * (r - l) // (a[r] - a[l])
    if a[p] == x:
        found = p
        break
    if a[p] < x:
        l = p + 1
    else:
        r = p - 1`)
search('exponential','Exponential Search','tim kiem mu|tim kiem theo cap so nhan|galloping search|tim kiem luy thua',
 'Nhân đôi chỉ số tới khi vượt giá trị cần tìm hoặc vượt cuối dãy. Tìm nhị phân trong đoạn vừa khoanh lại.',
 'Các mốc thử là 1, 2, 4, 8, … Sau đó m = ⌊(l+r)/2⌋.',
 'O(log(i+2)) khi tìm thấy ở vị trí i đầu tiên, O(log n) trong trường hợp xấu, bộ nhớ phụ O(1).',
 'Giai đoạn đầu có lợi khi đích ở gần đầu một dãy rất dài.',
 `bound = 1
while bound < n and a[bound] < x:
    bound *= 2
l, r = bound // 2, min(bound, n - 1)
while l <= r:
    m = (l + r) // 2
    if a[m] == x:
        found = m
        break
    if a[m] < x:
        l = m + 1
    else:
        r = m - 1`)
search('ternary','Ternary Search','tim kiem tam phan|tim kiem chia ba|tim kiem ba phan',
 'Chia dãy thành ba phần bằng hai mốc. So sánh x với cả hai mốc để giữ lại tối đa một phần.',
 'd = ⌊(r − l)/3⌋, hai mốc là l + d và r − d.',
 'O(log n) thời gian và O(1) bộ nhớ phụ.',
 'Bài này tìm khóa trên dãy tăng dần. Bài toán tìm cực trị của hàm đơn đỉnh có quy tắc thu hẹp khác.',
 `l, r = 0, n - 1
while l <= r:
    d = (r - l) // 3
    p, q = l + d, r - d
    if a[p] == x or a[q] == x:
        found = p if a[p] == x else q
        break
    if x < a[p]:
        r = p - 1
    elif x > a[q]:
        l = q + 1
    else:
        l, r = p + 1, q - 1`)
search('binary','Binary Search','tim kiem nhi phan|tim nhi phan',
 'Xét ô giữa rồi loại nửa chắc chắn không chứa khóa. Lặp tới khi tìm thấy hoặc đoạn rỗng.',
 'm = ⌊(l + r) / 2⌋',
 'O(log n) thời gian và O(1) bộ nhớ phụ.',
 'Khi a[m] < x, mọi vị trí từ l tới m đều bị loại vì dãy không giảm.',
 `l, r = 0, n - 1
while l <= r:
    m = (l + r) // 2
    if a[m] == x:
        found = m
        break
    if a[m] < x:
        l = m + 1
    else:
        r = m - 1`)
search('linear','Linear Search','tim kiem tuyen tinh|tim kiem tuan tu|sequential search',
 'Xét lần lượt từng ô cho đến khi thấy x hoặc hết dãy.',
 'Dừng ở i đầu tiên thỏa a[i] = x.',
 'O(n) thời gian và O(1) bộ nhớ phụ.',
 'Dùng được với cả dãy chưa xếp.',
 `for i in range(n):
    if a[i] == x:
        found = i
        break`)
const lists='Xử lý dãy'
py('majority',lists,'Boyer–Moore · Bỏ phiếu','majority vote|boyer moore majority|boyer moore voting|phan tu da so|bo phieu da so|tim so dong',
 [series('a','Phiếu bầu',[2,1,2,3,2,2,2])],
 'Ghép hai phiếu khác nhau để loại chúng. Nếu có phần tử chiếm hơn nửa, nó sẽ là ứng viên cuối cùng.',
 'Ứng viên chỉ thắng khi số lần xuất hiện > n/2.',
 'O(n) thời gian, O(1) bộ nhớ phụ.',
 'Bộ đếm ở lượt đầu chỉ là chênh lệch sau khi loại cặp. Cần đếm lại tần suất thật để xác nhận.',
 `votes = 0
for x in a:
    if votes == 0:
        candidate = x
    if x == candidate:
        votes += 1
    else:
        votes -= 1
count = a.count(candidate)
if count * 2 > len(a):
    print(candidate)
else:
    print("Không có đa số")`)
py('rain',lists,'Trapping Rain Water','hung nuoc mua|luong nuoc mua|bay nuoc mua|chua nuoc mua|trapping rain water|tinh luong nuoc dong|hứng nước',
 [series('a','Độ cao',[3,0,2,0,4,1,2],1,17,0,99)],
 'Tính lượng nước có thể đọng giữa các cột rộng một đơn vị. Bên có mực chắn thấp hơn quyết định lượng nước được tính trước.',
 'Nước ở i = min(max phía trái, max phía phải) − a[i], tính cả i vào hai phía.',
 'O(n) thời gian và O(1) bộ nhớ phụ.',
 'Hai biên l, r tiến dần vào giữa. Biến water cộng dồn phần nước đã xác định.',
 `l, r = 0, len(a) - 1
left, right, water = 0, 0, 0
while l <= r:
    if left <= right:
        left = max(left, a[l])
        water += left - a[l]
        l += 1
    else:
        right = max(right, a[r])
        water += right - a[r]
        r -= 1
print(water)`)
py('next-greater',lists,'Next Greater Element','phan tu lon hon tiep theo|next greater|phan tu lon hon ben phai|ngan xep don dieu|monotonic stack',
 [basicArray()],
 'Với mỗi ô, tìm số lớn hơn gần nhất bên phải. Ngăn xếp giữ chỉ số các ô chưa có đáp án.',
 'Khi a[i] > a[đỉnh], lấy đỉnh ra và ghi a[i] vào đáp án tương ứng.',
 'O(n) thời gian và O(n) bộ nhớ phụ.',
 'Mỗi vị trí được đẩy vào và lấy ra nhiều nhất một lần. Dùng −1 khi không có phần tử lớn hơn.',
 `stack = []
answer = [-1] * len(a)
for i in range(len(a)):
    while stack and a[stack[-1]] < a[i]:
        j = stack.pop()
        answer[j] = a[i]
    stack.append(i)
print(answer)`)
py('stock-span',lists,'Stock Span','do dai gia co phieu|nhip gia co phieu|stock span',
 [series('a','Giá theo ngày',[90,75,60,70,60,75,85],1,17,0,999)],
 'Mỗi ngày, đếm số ngày liên tiếp trở về trước có giá không cao hơn hôm nay, tính cả hôm nay.',
 'span[i] = i − j, j là ngày gần nhất bên trái có giá cao hơn, hoặc −1.',
 'O(n) thời gian và O(n) bộ nhớ phụ.',
 'Xóa các ngày rẻ hơn hoặc bằng vì chúng không thể trở thành mốc chặn gần nhất về sau.',
 `stack = []
span = []
for i in range(len(a)):
    while stack and a[stack[-1]] <= a[i]:
        stack.pop()
    j = stack[-1] if stack else -1
    span.append(i - j)
    stack.append(i)
print(span)`)
py('dutch',lists,'Cờ Hà Lan','dutch national flag|co ha lan|sap xep ba mau|sort colors|dijkstra three way partition',
 [series('a','Dãy màu 0, 1, 2',[2,1,0,2,1,0,0],1,18,0,2)],
 'Chia dãy thành ba vùng màu bằng cách giữ một vùng chưa xét ở giữa.',
 'a[0:l] toàn 0, a[l:i] toàn 1, a[r+1:n] toàn 2.',
 'O(n) thời gian và O(1) bộ nhớ phụ.',
 'Khi đổi với đầu phải, phần tử chuyển đến i chưa được xét nên giữ nguyên i.',
 `l, i, r = 0, 0, len(a) - 1
while i <= r:
    if a[i] == 0:
        a[l], a[i] = a[i], a[l]
        l += 1
        i += 1
    elif a[i] == 2:
        a[i], a[r] = a[r], a[i]
        r -= 1
    else:
        i += 1
print(a)`)
py('two-sum',lists,'Two Sum','two sum|tong hai so|cap so co tong|hai phan tu co tong',
 [basicArray(),field('x','Tổng cần tìm',9,-198,198)],
 'Duyệt từng cặp chỉ số khác nhau để tìm hai phần tử có tổng bằng x. Dùng được trên dãy bất kỳ.',
 'Tìm i < j sao cho a[i] + a[j] = x.',
 'O(n²) thời gian, O(1) bộ nhớ phụ.',
 'Bản duyệt cặp giúp thấy rõ từng phép thử. Dùng bảng băm có thể giảm thời gian kỳ vọng xuống O(n) với O(n) bộ nhớ.',
 `pair = []
for i in range(len(a)):
    for j in range(i + 1, len(a)):
        if a[i] + a[j] == x:
            pair = [i, j]
            break
    if pair:
        break
print(pair)`)
py('kadane',lists,'Kadane','tong doan con lon nhat|maximum subarray|kadane',
 [series('a','Dãy số',[-2,3,-1,4,-6,2])],
 'Đoạn tốt nhất kết thúc ở i hoặc bắt đầu ngay tại i, hoặc nối thêm a[i] vào đoạn trước.',
 'end = max(a[i], end + a[i]), best = max(best, end).',
 'O(n) thời gian, O(1) bộ nhớ phụ.',
 'Khởi tạo bằng phần tử đầu tiên để vẫn tìm được đoạn không rỗng khi cả dãy âm.',
 `end = a[0]
best = end
for i in range(1, len(a)):
    end = max(a[i], end + a[i])
    best = max(best, end)
print(best)`)
py('rotate',lists,'Xoay dãy bằng ba lần đảo','rotate array|dao ba lan|xoay mang|xoay day|dich vong',
 [basicArray(),field('k','Dịch sang phải',2,0,99)],
 'Đảo cả dãy, sau đó đảo riêng k phần tử đầu và phần còn lại. Hai nhóm đổi chỗ mà vẫn giữ thứ tự trong nhóm.',
 'Vị trí mới của i là (i + k) mod n.',
 'O(n) thời gian, O(1) bộ nhớ phụ.',
 'Nếu k lớn hơn chiều dài dãy, lấy phần dư trước khi đảo.',
 `def reverse(l, r):
    while l < r:
        a[l], a[r] = a[r], a[l]
        l += 1
        r -= 1
k = k % len(a)
reverse(0, len(a) - 1)
reverse(0, k - 1)
reverse(k, len(a) - 1)
print(a)`)
py('product',lists,'Tích trừ chính mình','product except self|product of array except self|tich cac phan tu tru chinh no|tich tru chinh minh',
 [series('a','Dãy số',[1,2,3,4],1,10,-9,9)],
 'Quét từ trái rồi từ phải để tính tích của mọi giá trị ngoài vị trí hiện tại, kể cả khi có số 0.',
 'out[i] = tích bên trái i × tích bên phải i.',
 'O(n) thời gian, O(1) bộ nhớ phụ ngoài mảng kết quả.',
 'Tích rỗng bằng 1. Hai lượt quét không cần phép chia.',
 `out = [1] * len(a)
p = 1
for i in range(len(a)):
    out[i] = p
    p *= a[i]
p = 1
for i in range(len(a) - 1, -1, -1):
    out[i] *= p
    p *= a[i]
print(out)`)
const math='Số học & đệ quy'
py('euclid',math,'Euclid · Ước chung lớn nhất','euclid|gcd|ucln|uoc chung lon nhat|euclidean algorithm|euclide',
 [field('a','Số thứ nhất',84,0,99999),field('b','Số thứ hai',30,0,99999)],
 'Chia hai số rồi thay cặp ban đầu bằng số chia và phần dư. Dừng khi số thứ hai bằng 0.',
 'gcd(a, b) = gcd(b, a mod b), gcd(a, 0) = a với a > 0.',
 'O(log(min(a,b) + 1)) lượt chia với a, b dương. Bộ nhớ phụ O(1).',
 'Mọi ước chung của a và b cũng chia hết a − q × b và ngược lại. Các phần dư không âm giảm dần.',
 `while b != 0:
    r = a % b
    a, b = b, r
print(a)`,{validate:({a,b})=>{if(!a&&!b)fail('Hãy để ít nhất một số dương.')}})
py('josephus',math,'Bài toán Josephus','josephus|vong tron loai nguoi|nguoi song sot',
 [field('n','Số người',7,1,20),field('k','Bước đếm',3,1,100)],
 'Đánh số người từ 1 tới n, đếm vòng tròn. Mỗi khi đếm tới k, lấy người đó ra và tiếp tục từ người kế tiếp.',
 'Vị trí loại = (vị trí bắt đầu + k − 1) mod số người còn lại.',
 'O(n²) thời gian trong trường hợp xấu do xóa giữa danh sách, O(n) bộ nhớ.',
 'Để chỉ tìm người cuối, có thể dùng công thức chỉ số từ 0 là J(1) = 0 và J(n) = (J(n−1) + k) mod n.',
 `people = list(range(1, n + 1))
i = 0
while len(people) > 1:
    i = (i + k - 1) % len(people)
    out = people.pop(i)
print(people[0])`)
py('sieve',math,'Sàng Eratosthenes','sang so nguyen to|eratosthenes|sang eratosthenes|prime sieve|sieve of eratosthenes',
 [field('n','Giới hạn trên',24,2,31)],
 'Đánh dấu các bội hợp số. Những chỉ số từ 2 còn mang số 1 là số nguyên tố.',
 'Với mỗi p nguyên tố, gạch p², p² + p, … tới n.',
 'O(n log log n) thời gian và O(n) bộ nhớ.',
 'Các bội của p dưới p² đã có ước nguyên tố nhỏ hơn p. Mọi hợp số không quá n có ước nguyên tố không quá √n.',
 `prime = [1] * (n + 1)
prime[0], prime[1] = 0, 0
p = 2
while p * p <= n:
    if prime[p] == 1:
        for i in range(p * p, n + 1, p):
            prime[i] = 0
    p += 1
result = []
for i in range(2, n + 1):
    if prime[i]:
        result.append(i)
print(result)`)
py('fib',math,'Fibonacci','fibo|fibonacci|day fi bo na ci',
 [field('n','Chỉ số n',8,0,18)],
 'Ghi hai số đầu, sau đó cộng hai số vừa có để tạo số kế tiếp.',
 'F₀ = 0, F₁ = 1, Fᵢ = Fᵢ₋₁ + Fᵢ₋₂.',
 'O(n) thời gian và O(n) bộ nhớ để lưu dãy.',
 'Nếu chỉ cần số cuối, có thể giữ hai số gần nhất và giảm bộ nhớ phụ còn O(1).',
 `f = [0, 1]
for i in range(2, n + 1):
    f.append(f[i - 1] + f[i - 2])
print(f[n])`)
py('pascal',math,'Tam giác Pascal','pascal triangle|tam giac pascal|he so nhi thuc',
 [field('n','Số hàng',6,1,10)],
 'Hai đầu mỗi hàng bằng 1. Ô bên trong bằng tổng hai ô liền kề phía trên.',
 'C(i,j) = C(i−1,j−1) + C(i−1,j).',
 'Θ(n²) thời gian và Θ(n²) bộ nhớ khi giữ toàn bộ tam giác.',
 'Hàng thứ i nếu đếm từ 0 là các hệ số của (1+x)ⁱ. Tổng hàng bằng 2ⁱ.',
 `triangle = [[1]]
for i in range(1, n):
    row = [1]
    for j in range(1, i):
        row.append(triangle[i - 1][j - 1] + triangle[i - 1][j])
    row.append(1)
    triangle.append(row)
print(triangle[-1])`)
py('factorial',math,'Giai thừa đệ quy','factorial|giai thua|de quy giai thua',
 [field('n','Số n',5,0,12)],
 'Giảm đối số một đơn vị cho mỗi lần gọi. Các lời gọi trả kết quả ngược lại từ trường hợp cơ sở.',
 '0! = 1, n! = n × (n − 1)!',
 'Θ(n) thời gian và Θ(n) mức ngăn xếp.',
 'Theo dõi mức gọi để thấy lúc đệ quy đi xuống và lúc từng phép nhân được tính.',
 `def fact(x):
    if x < 2:
        return 1
    return x * fact(x - 1)
result = fact(n)
print(result)`)
for(const smallest of [true,false]){
 const op=smallest?'<':'>',sign=smallest?'':'-'
 py(smallest?'second-smallest':'second-largest','Xử lý dãy',smallest?'Số nhỏ thứ hai':'Số lớn thứ hai',
  smallest?'second smallest|nho thu hai|nho thu 2|be thu hai':'second largest|lon thu hai|lon thu 2|second maximum',[basicArray()],
  'Duyệt một lần, giữ hai giá trị phân biệt tốt nhất. Khi gặp kỷ lục mới, chuyển kỷ lục cũ xuống hạng hai.',
  'Giữ first '+op+' second. Bỏ qua giá trị trùng first.',
  'O(n) thời gian và O(1) bộ nhớ phụ.',
  'Nếu mọi số bằng nhau, không có hạng hai phân biệt. Giá trị None thể hiện trường hợp đó.',
  `first = second = float("${sign}inf")
for x in a:
    if x ${op} first:
        first, second = x, first
    elif first ${op} x ${op} second:
        second = x
print(second if second != float("${sign}inf") else None)`)
}
py('sliding-window','Xử lý dãy','Tổng lớn nhất trong cửa sổ k','sliding window|cua so truot|tong k phan tu lien tiep|maximum sum subarray of size k',
 [basicArray(),field('k','Độ rộng cửa sổ',3,1,12)],
 'Tính tổng k số đầu. Dịch cửa sổ sang phải một ô bằng cách bỏ số cũ bên trái và thêm số mới bên phải.',
 'S mới = S cũ − a[i − k] + a[i]. Duy trì giá trị lớn nhất đã gặp.',
 'O(n) thời gian và O(1) bộ nhớ phụ.',
 'Khởi tạo từ cửa sổ đầu tiên để xử lý đúng cả dãy toàn số âm.',
 `total = 0
for i in range(k):
    total += a[i]
best = total
for i in range(k, len(a)):
    total = total - a[i-k] + a[i]
    best = max(total, best)
print(best)`,{validate:({a,k})=>{if(k>a.length)fail('Độ rộng k không được vượt chiều dài dãy.')}})
py('floyd-cycle','Xử lý dãy','Floyd · Rùa và thỏ','floyd cycle|floyd tortoise and hare|rua va tho|phat hien chu trinh floyd|tortoise and hare|floyd cycle detection',
 [series('a','Chỉ số kế tiếp tại từng vị trí',[1,2,3,4,5,3],1,14,0,13)],
 'Coi a[i] là địa chỉ tiếp theo. Cho rùa đi một bước và thỏ đi hai bước tới khi gặp nhau. Đưa rùa về đầu rồi đi cùng tốc độ để tìm điểm vào chu trình.',
 'Sau t lượt, độ chênh quãng đường là t. Khi hai con gặp nhau, t chia hết cho độ dài chu trình.',
 'O(μ + λ) thời gian và O(1) bộ nhớ phụ, với μ là độ dài phần đuôi, λ là độ dài vòng.',
 'Trong bài này mọi địa chỉ đều dẫn tới một phần tử hợp lệ, nên chắc chắn có vòng. Xuất chỉ số điểm vào vòng, bắt đầu từ 0.',
 `slow = a[0]
fast = a[a[0]]
while slow != fast:
    slow = a[slow]
    fast = a[a[fast]]
slow = 0
while slow != fast:
    slow = a[slow]
    fast = a[fast]
print(slow)`,{validate:({a})=>{if(a.some(x=>x>=a.length))fail('Mỗi địa chỉ cần nằm trong 0–'+(a.length-1)+'.')}})
for(const edit of [false,true]){
 py(edit?'levenshtein':'lcs','Quy hoạch động',edit?'Khoảng cách Levenshtein':'Dãy con chung dài nhất',
 edit?'edit distance|levenshtein|khoang cach chinh sua':'lcs|longest common subsequence|day con chung dai nhat',
 [series('a','Dãy thứ nhất',[1,3,4,2,5],1,9),series('b','Dãy thứ hai',[1,4,3,5],1,9)],
 edit?'Biến dãy đầu thành dãy sau với ít nhất số lần chèn, xóa và thay một phần tử. Mỗi ô trong bảng cho biết đáp án cho hai tiền tố.':
 'Tìm độ dài dãy con xuất hiện theo cùng thứ tự trong cả hai dãy. Các phần tử được chọn không cần liên tiếp.',
 edit?'D[i,j] = min(D[i−1,j]+1, D[i,j−1]+1, D[i−1,j−1]+[aᵢ ≠ bⱼ]).':
 'Nếu trùng, lấy ô chéo trên trái cộng 1. Nếu khác, lấy max của ô trái và ô trên.',
 'O(mn) thời gian và O(mn) bộ nhớ. Có thể chỉ giữ hai hàng nếu chỉ cần đáp số.',
 'Hàng i dùng i phần tử đầu dãy thứ nhất. Cột j dùng j phần tử đầu dãy thứ hai. Hàng và cột 0 biểu diễn dãy rỗng.',
 `m, n = len(a), len(b)
D = [[0] * (n + 1) for _ in range(m + 1)]
`+(edit?`for i in range(m + 1):
    D[i][0] = i
for j in range(n + 1):
    D[0][j] = j
`:'')+`for i in range(1, m + 1):
    for j in range(1, n + 1):
        if a[i-1] == b[j-1]:
            D[i][j] = D[i-1][j-1]`+(edit?'':' + 1')+`
        else:
            D[i][j] = `+(edit?'1 + min(D[i-1][j], D[i][j-1], D[i-1][j-1])':'max(D[i-1][j], D[i][j-1])')+`
print(D[m][n])`)
}
py('next-permutation','Xử lý dãy','Hoán vị kế tiếp','next permutation|next lexicographical permutation|hoan vi lien sau|sinh hoan vi ke tiep|hoan vi ke tiep',
 [series('a','Hoán vị',[1,3,5,4,2],1,14)],
 'Tìm từ phải sang trái cặp tăng cuối cùng. Đổi phần tử trái với số vừa lớn hơn nó ở đuôi rồi đảo đuôi.',
 'Chọn i lớn nhất có a[i] < a[i+1], sau đó chọn j lớn nhất có a[j] > a[i].',
 'O(n) thời gian, O(1) bộ nhớ phụ.',
 'Đuôi đang không tăng. Đảo ngược tạo đuôi nhỏ nhất sau khi tăng vị trí i. Nếu không có cặp tăng thì quay về hoán vị nhỏ nhất.',
 `i = len(a) - 2
while i >= 0 and a[i] >= a[i+1]:
    i -= 1
if i >= 0:
    j = len(a) - 1
    while a[j] <= a[i]:
        j -= 1
    a[i], a[j] = a[j], a[i]
l, r = i + 1, len(a) - 1
while l < r:
    a[l], a[r] = a[r], a[l]
    l += 1
    r -= 1
print(a)`)
