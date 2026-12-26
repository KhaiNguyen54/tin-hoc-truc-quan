sorter('pancake','Pancake Sort','pancake|lat banh|sap xep banh kep|sap xep lat banh|sap xep pancake',
 'Chỉ được lật ngược một đoạn bắt đầu từ đầu dãy. Đưa số lớn nhất lên đầu rồi lật lần nữa để đặt nó vào cuối phần chưa xếp.',
 'Lật k phần tử đưa vị trí i tới k − 1 − i.',
 'O(n²) thời gian, O(n) bộ nhớ tạm do cắt dãy. Tối đa 2(n − 1) lần lật.',
 'Sau mỗi vòng, phần nằm bên phải end đã ở đúng vị trí. Một lần lật không nhất thiết làm giảm số cặp nghịch thế.',
 `for end in range(len(a) - 1, 0, -1):
    p = 0
    for j in range(1, end + 1):
        if a[j] > a[p]:
            p = j
    if p != end:
        if p > 0:
            a = a[p::-1] + a[p + 1:]
        a = a[end::-1] + a[end + 1:]`)
sorter('odd-even','Odd–Even Sort','odd even sort|brick sort|odd even transposition sort|sap xep chan le|sap xep gach',
 'Luân phiên xét các cặp kề nhau bắt đầu ở vị trí chẵn rồi vị trí lẻ. Các cặp trong cùng một pha không dùng chung phần tử.',
 'Pha t xét i = t mod 2, t mod 2 + 2, …',
 'Θ(n²) phép so tuần tự, O(1) bộ nhớ phụ. Với đủ bộ xử lý, n pha có thể làm song song trong từng pha.',
 'Chỉ đổi khi phần tử trước lớn hơn phần tử sau nên các khóa bằng nhau giữ nguyên thứ tự.',
 `for t in range(len(a)):
    for i in range(t % 2, len(a) - 1, 2):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]`)
sorter('cycle','Cycle Sort','cycle|sap xep chu trinh|sap xep cycle',
 'Đếm số phần tử nhỏ hơn khóa đang giữ để biết nơi cần đặt nó. Giữ lại khóa bị thay ra rồi lặp đến khi đóng chu trình.',
 'Vị trí = đầu đoạn + số khóa nhỏ hơn, sau đó bỏ qua các khóa bằng nhau.',
 'Θ(n²) thời gian, O(1) bộ nhớ phụ. Giảm số lần ghi vào mảng.',
 'Biến x là khóa đang cầm trên tay. Trong lúc chu trình chưa đóng, chỉ nhìn a có thể thấy một khóa xuất hiện hai lần.',
 `writes = 0
for start in range(len(a) - 1):
    x = a[start]
    while True:
        p = start
        for i in range(start + 1, len(a)):
            if a[i] < x:
                p += 1
        if p == start and a[start] == x:
            break
        while a[p] == x:
            p += 1
        x, a[p] = a[p], x
        writes += 1
        if p == start:
            break`)
sorter('cocktail','Cocktail Sort','shaker sort|cocktail shaker|noi bot hai chieu',
 'Quét xuôi để đưa số lớn nhất về cuối, sau đó quét ngược để đẩy số nhỏ nhất về đầu.',
 'Sau một cặp lượt quét, đoạn chưa xếp thu hẹp từ cả hai phía.',
 'Bản này dùng Θ(n²) thời gian và O(1) bộ nhớ phụ.',
 'Khác biệt rõ nhất khi một số rất nhỏ đang ở gần cuối dãy.',
 `lo, hi = 0, len(a) - 1
while lo < hi:
    for i in range(lo, hi):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]
    hi -= 1
    for i in range(hi, lo, -1):
        if a[i] < a[i - 1]:
            a[i], a[i - 1] = a[i - 1], a[i]
    lo += 1`)
sorter('bubble','Bubble Sort','noi bot|bubble|sap xep noi bot',
 'Hai cột kề nhau sai thứ tự sẽ đổi chỗ. Sau một lượt, phần tử lớn nhất của đoạn còn lại đã ở cuối.',
 'Số lần so sánh = n(n − 1) / 2.',
 'Θ(n²) thời gian, O(1) bộ nhớ phụ.',
 'Mỗi lần đổi hai khóa kề nhau làm giảm đúng một nghịch thế. Bản này chạy đủ các lượt.',
 `for end in range(len(a) - 1, 0, -1):
    for i in range(end):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]`)
sorter('insertion','Insertion Sort','insertion|sap xep chen',
 'Giữ đoạn đầu có thứ tự. Mỗi lượt lấy thêm một khóa rồi dời các khóa lớn hơn sang phải để chèn nó.',
 'Dời a[j] khi a[j] > x, đặt x ở j + 1.',
 'Tốt nhất Θ(n), xấu nhất Θ(n²), bộ nhớ phụ O(1).',
 'Trong lúc dịch, x vẫn giữ giá trị đang chèn. Hai ô giống nhau trong dãy lúc này không phải dữ liệu bị mất.',
 `for i in range(1, len(a)):
    x = a[i]
    j = i - 1
    while j >= 0 and a[j] > x:
        a[j + 1] = a[j]
        j -= 1
    a[j + 1] = x`)
sorter('selection','Selection Sort','sap xep chon|selection',
 'Tìm phần tử nhỏ nhất trong phần chưa xếp rồi đổi nó vào vị trí đầu của đoạn đó.',
 'Mỗi lượt cố định thêm một vị trí, có n − 1 lượt.',
 'Θ(n²) thời gian, O(1) bộ nhớ phụ.',
 'Số lần so sánh không phụ thuộc thứ tự ban đầu. Một lần đổi xa có thể làm đảo thứ tự các khóa bằng nhau.',
 `for i in range(len(a) - 1):
    p = i
    for j in range(i + 1, len(a)):
        if a[j] < a[p]:
            p = j
    if i != p:
        a[i], a[p] = a[p], a[i]`)
sorter('quick','Quick Sort','quicksort|sap xep nhanh|phan hoach lomuto',
 'Chọn phần tử cuối làm chốt. Đưa các giá trị nhỏ hơn hoặc bằng chốt sang trái rồi xử lý riêng hai nửa.',
 'Đặt chốt vào p, sau đó gọi lại trên [l, p − 1] và [p + 1, r].',
 'Trung bình O(n log n), xấu nhất O(n²). Ngăn xếp lời gọi sâu O(n) trong trường hợp xấu.',
 'Theo dõi l, r khi lời gọi mới bắt đầu. Dãy đã tăng làm bản chọn chốt cuối bị lệch hẳn một phía.',
 `def quick(l, r):
    if l >= r:
        return
    p = l
    for j in range(l, r):
        if a[j] <= a[r]:
            a[p], a[j] = a[j], a[p]
            p += 1
    a[p], a[r] = a[r], a[p]
    quick(l, p - 1)
    quick(p + 1, r)
quick(0, len(a) - 1)`)
sorter('merge','Merge Sort','mergesort|sap xep tron',
 'Chia đôi đoạn cho tới khi mỗi đoạn chỉ còn một phần tử. Ghép hai dãy con đã xếp theo thứ tự tăng dần.',
 'T(n) = 2T(n/2) + Θ(n) khi n là lũy thừa của 2.',
 'Θ(n log n) thời gian, O(n) bộ nhớ phụ.',
 'Mỗi lần ghép, chỉ cần so hai phần tử đầu chưa dùng của hai nửa. Khi hòa, lấy bên trái để giữ tính ổn định.',
 `def merge(l, r):
    if r - l < 2:
        return
    m = (l + r) // 2
    merge(l, m)
    merge(m, r)
    left = a[l:m]
    right = a[m:r]
    i, j = 0, 0
    for k in range(l, r):
        if j == len(right) or (i < len(left) and left[i] <= right[j]):
            a[k] = left[i]
            i += 1
        else:
            a[k] = right[j]
            j += 1
merge(0, len(a))`)
sorter('shell','Shell Sort','shellsort|sap xep shell',
 'Chèn từng phần tử vào dãy con cách đều nhau. Khi khoảng cách giảm tới 1, thực hiện lượt chèn cuối.',
 'gap bắt đầu bằng ⌊n/2⌋, sau mỗi lượt chia nguyên cho 2.',
 'O(n²) trong trường hợp xấu với dãy bước này, bộ nhớ phụ O(1).',
 'Khoảng cách lớn giúp phần tử đi xa nhanh. Hiệu năng phụ thuộc dãy khoảng cách đã chọn.',
 `gap = len(a) // 2
while gap > 0:
    for i in range(gap, len(a)):
        x = a[i]
        j = i
        while j >= gap and a[j - gap] > x:
            a[j] = a[j - gap]
            j -= gap
        a[j] = x
    gap //= 2`)
sorter('stooge','Stooge Sort','stoogesort|sap xep stooge',
 'Sửa thứ tự hai đầu. Đệ quy trên hai phần ba đầu, hai phần ba cuối rồi hai phần ba đầu một lần nữa.',
 'T(n) = 3T(⌈2n/3⌉) + O(1).',
 'Θ(n^log₁.₅(3)) ≈ Θ(n²·⁷¹), ngăn xếp O(log n).',
 'Các đoạn giao nhau được xử lý nhiều lần. Mẫu giới hạn sáu phần tử để dễ đếm số lời gọi.',
 `def stooge(l, r):
    if a[l] > a[r]:
        a[l], a[r] = a[r], a[l]
    if r - l + 1 > 2:
        k = (r - l + 1) // 3
        stooge(l, r - k)
        stooge(l + k, r)
        stooge(l, r - k)
stooge(0, len(a) - 1)`,{fields:[series('a','Dãy ban đầu',[5,1,4,2,3],1,6)]})
sorter('bitonic','Bitonic Sort','bitonic|mang sap xep bitonic|sap xep bitonic',
 'Ghép cặp các nửa có chiều sắp xếp đối nhau để tạo dãy bitonic. So sánh các cặp cách nhau nửa đoạn rồi thu ngắn khoảng cách.',
 'Kích thước đoạn phải là 2ᵏ. Sau mỗi vòng ghép, chiều dài đoạn đã xếp tăng gấp đôi.',
 'Θ(n log² n) phép so sánh. Bộ nhớ phụ O(1) với hai vòng lặp chỉ số.',
 'Dãy bitonic tăng rồi giảm hoặc là một phép xoay của dãy như vậy. Từng tầng so sánh có thể chạy song song.',
 `n = len(a)
size = 2
while size <= n:
    gap = size // 2
    while gap > 0:
        for l in range(0, n, 2 * gap):
            for i in range(l, l + gap):
                j = i + gap
                up = (i // size) % 2 == 0
                if (up and a[i] > a[j]) or (not up and a[i] < a[j]):
                    a[i], a[j] = a[j], a[i]
        gap //= 2
    size *= 2`,{fields:[series('a','Dãy ban đầu',[7,3,8,4,1,5,6,2],2,16)],validate:({a})=>{
  if(![2,4,8,16].includes(a.length))fail('Bitonic cần đúng 2, 4, 8 hoặc 16 phần tử.')
 }})

sorter('heap','Heap Sort','heapsort|sap xep vun dong|sap xep heap|sap xep bang dong',
 'Xây đống cực đại ngay trong dãy. Đổi phần tử ở gốc với phần tử cuối vùng chưa sắp xếp, rồi vun lại gốc.',
 'Hai con của i có chỉ số 2i + 1 và 2i + 2. Đổi với con lớn hơn nếu nó vượt cha.',
 'Xây đống O(n). Lấy cực đại n − 1 lần, tổng O(n log n) thời gian và O(1) bộ nhớ phụ.',
 'Đoạn bên phải end đã cố định. Việc đổi gốc với cuối dãy có thể làm đảo thứ tự các khóa bằng nhau.',
 `def sift(i, n):
    while 2*i + 1 < n:
        j = 2*i + 1
        if j+1 < n and a[j+1] > a[j]:
            j += 1
        if a[i] >= a[j]:
            break
        a[i], a[j] = a[j], a[i]
        i = j
for i in range(len(a)//2-1, -1, -1):
    sift(i, len(a))
for end in range(len(a)-1, 0, -1):
    a[0], a[end] = a[end], a[0]
    sift(0, end)`)
sorter('comb','Comb Sort','comb sort|sap xep rang luoc|sap xep luoc',
 'So sánh các phần tử cách nhau một khoảng lớn để đưa nhanh số nhỏ về đầu. Thu hẹp khoảng cách tới 1.',
 'gap ← max(1, ⌊10 × gap / 13⌋). Đổi nếu a[i] > a[i + gap].',
 'O(n²) thời gian trong trường hợp xấu, O(1) bộ nhớ phụ.',
 'Khi khoảng cách bằng 1, cần thêm một lượt không đổi chỗ để chứng nhận dãy đã tăng.',
 `gap = len(a)
swapped = True
while gap > 1 or swapped:
    gap = max(1, 10*gap//13)
    swapped = False
    for i in range(len(a)-gap):
        j = i + gap
        if a[i] > a[j]:
            a[i], a[j] = a[j], a[i]
            swapped = True`)
sorter('gnome','Gnome Sort','gnome sort|sap xep chu lun',
 'Đi sang phải khi hai phần tử đã đúng thứ tự. Nếu gặp cặp ngược thì đổi chỗ và quay lại một bước để kiểm tra.',
 'Nếu i = 0 hoặc a[i − 1] ≤ a[i] thì i ← i + 1. Sau mỗi lần đổi, i ← i − 1.',
 'Θ(n + I) thời gian với I là số nghịch thế, tối đa O(n²). Bộ nhớ phụ O(1).',
 'Đổi hai phần tử kề nhau sai thứ tự loại đúng một nghịch thế. Các khóa bằng nhau không đổi chỗ.',
 `i = 1
while i < len(a):
    if i == 0 or a[i-1] <= a[i]:
        i += 1
    else:
        a[i-1], a[i] = a[i], a[i-1]
        i -= 1`)
sorter('counting','Counting Sort','counting sort|sap xep dem|sap xep bang cach dem',
 'Dành một ô đếm cho mỗi giá trị từ nhỏ nhất đến lớn nhất. Đọc các ô từ trái sang phải để ghi lại từng số đúng số lần xuất hiện.',
 'count[x − min] ← count[x − min] + 1. Số ô R = max − min + 1.',
 'Θ(n + R) thời gian, Θ(R) bộ nhớ phụ. Mô hình giới hạn R ≤ 32.',
 'Chọn mảng count để xem bảng tần số. Bản này chỉ ghi lại khóa. Nếu mỗi khóa kèm một bản ghi, cần dùng tổng tiền tố và mảng kết quả để giữ tính ổn định.',
 `lo = min(a)
count = [0] * (max(a)-lo+1)
for x in a:
    count[x-lo] += 1
i = 0
for j in range(len(count)):
    for t in range(count[j]):
        a[i] = lo + j
        i += 1`,{validate:({a})=>{if(Math.max(...a)-Math.min(...a)>=32)fail('Counting Sort cần giá trị lớn nhất và nhỏ nhất cách nhau tối đa 31.') }})
sorter('radix','Radix Sort · LSD','radix sort|lsd radix|sap xep co so|sap xep theo chu so',
 'Xử lý hàng đơn vị, hàng chục rồi hàng trăm. Mỗi lượt dùng đếm ổn định để bảo toàn thứ tự của các hàng đã xét.',
 'Chữ số ở hàng p là ⌊(x − min) / p⌋ mod 10, với p lần lượt là 1, 10, 100, …',
 'O(d(n + 10)) thời gian cho d chữ số, O(n + 10) bộ nhớ phụ.',
 'Trừ cùng một số giúp xử lý cả đầu vào âm. Duyệt ngược khi ghi ra out để các giá trị cùng chữ số giữ thứ tự ban đầu.',
 `lo = min(a)
hi = max(a) - lo
p = 1
while p <= hi:
    count = [0] * 10
    for x in a:
        d = (x-lo)//p % 10
        count[d] += 1
    for j in range(1,10):
        count[j] += count[j-1]
    out = [0] * len(a)
    for i in range(len(a)-1,-1,-1):
        d = (a[i]-lo)//p % 10
        count[d] -= 1
        out[count[d]] = a[i]
    a = out
    p *= 10`)
