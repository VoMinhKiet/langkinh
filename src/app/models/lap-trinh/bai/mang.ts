import { ba, docSo, inRa, khoi, KHUNG_NHAP, lenh, noi, R, type Ba, type BaiHoc } from '../khoaHoc.ts'

const f = (py: string, c: string, than: Ba<string>) => khoi(`for ${py}`, `for (${c})`, than)
/** Khai báo mảng số nguyên. */
const mang = (ten: string, ...x: readonly number[]) => ba(`${ten} = [${x.join(', ')}]`, `int ${ten}[] = {${x.join(', ')}};`, `int[] ${ten} = {${x.join(', ')}};`)
const DOC_MANG = noi(docSo('n'), ba('a = []', 'int a[100];', 'int[] a = new int[n];'), f('i in range(n)', 'int i = 0; i < n; i++', ba('a.append(int(input()))', 'cin >> a[i];', 'a[i] = sc.nextInt();')))
const LON = noi(lenh('lon = a[0]', 'int lon = a[0];'), f('i in range(1, 5)', 'int i = 1; i < 5; i++', khoi('if a[i] > lon', 'if (a[i] > lon)', lenh('lon = a[i]', 'lon = a[i];'))))

export const BAI: BaiHoc = {
  id: 'mang',
  nho: {
    code: ba(R`a = [5, 8, 3]
a[0]        # 5, đếm từ 0
len(a)      # 3
a.append(9) # thêm vào cuối

for x in a:
    print(x)`, R`int a[3] = {5, 8, 3};
a[0]    // 5, dem tu 0

for (int i = 0; i < 3; i++)
    cout << a[i] << " ";`, R`int[] a = {5, 8, 3};
a[0]       // 5, đếm từ 0
a.length   // 3

for (int i = 0; i < a.length; i++)
    System.out.println(a[i]);`),
    chu: 'Mảng có `n` ngăn thì ngăn cuối mang số `n - 1`.',
  },
  trongAI: 'Với AI, mỗi từ trong câu là một mảng gồm hàng nghìn con số. Hai từ gần nghĩa nhau thì hai mảng gần giống nhau.',
  hoc: [
    {
      ten: 'Một tên, nhiều ngăn',
      chu: ba('Danh sách giữ nhiều giá trị theo thứ tự. Lấy một ngăn bằng số thứ tự trong ngoặc vuông, đếm từ 0. `a[-1]` là ngăn cuối.', 'Mảng giữ nhiều giá trị cùng kiểu. Phải ghi số ngăn lúc khai báo. Lấy một ngăn bằng số thứ tự trong ngoặc vuông, đếm từ 0.', 'Mảng giữ nhiều giá trị cùng kiểu, số ngăn cố định. Lấy một ngăn bằng số thứ tự trong ngoặc vuông, đếm từ 0.'),
      code: noi(mang('a', 5, 8, 3), inRa('a[0]', 'a[2]'), lenh('a[1] = 10', 'a[1] = 10;'), inRa('a[1]')),
    },
    {
      ten: 'Đi qua từng ngăn',
      chu: ba('`for x in a` lấy từng giá trị. Cần biết vị trí thì dùng `for i in range(len(a))`.', 'Cho `i` chạy từ 0 tới trước số ngăn. Đọc ra ngoài mảng, C++ không báo lỗi mà cho số vô nghĩa, nên phải tự cẩn thận. Ở đây app sẽ báo giúp.', 'Cho `i` chạy từ 0 tới trước `a.length`. Đọc ra ngoài mảng thì Java dừng và báo lỗi.'),
      code: noi(mang('a', 5, 8, 3), lenh('tong = 0', 'int tong = 0;'), ba('for x in a:\n    tong += x', 'for (int i = 0; i < 3; i++) {\n    tong += a[i];\n}', 'for (int i = 0; i < a.length; i++) {\n    tong += a[i];\n}'), inRa('tong')),
    },
    {
      ten: 'Tìm số lớn nhất',
      chu: 'Coi ngăn đầu là lớn nhất, rồi đi hết mảng. Gặp số lớn hơn thì cập nhật. Đừng bắt đầu bằng 0, vì mảng có thể toàn số âm.',
      code: noi(mang('a', 4, 9, 2, 7, 5), LON, inRa('lon')),
    },
  ],
  moPhong: [
    { ten: 'Tìm số lớn nhất', code: noi(mang('a', 4, 9, 2, 7, 5), LON, inRa('lon')) },
    { ten: 'Sắp xếp nổi bọt', code: noi(mang('a', 6, 3, 5, 1), f('i in range(3)', 'int i = 0; i < 3; i++', f('j in range(3 - i)', 'int j = 0; j < 3 - i; j++', khoi('if a[j] > a[j + 1]', 'if (a[j] > a[j + 1])', lenh('tam = a[j]\na[j] = a[j + 1]\na[j + 1] = tam', 'int tam = a[j];\na[j] = a[j + 1];\na[j + 1] = tam;')))), inRa('a[0]', 'a[1]', 'a[2]', 'a[3]')) },
  ],
  that: {
    ten: 'Đoàn tàu năm toa',
    boiCanh: 'Năm toa tàu đánh số từ 0 đến 4, mỗi toa đang có một số khách. Thêm khách vào một toa rồi tìm toa đông nhất.',
    canh: 'doan-tau',
    code: ba(R`toa = [12, 30, 8, 25, 17]
so = int(input())
them = int(input())
toa[so] += them
dong = 0
for i in range(5):
    if toa[i] > toa[dong]:
        dong = i
print(dong, toa[dong])`, R`int toa[5] = {12, 30, 8, 25, 17};
int so, them;
cin >> so >> them;
toa[so] += them;
int dong = 0;
for (int i = 0; i < 5; i++) {
    if (toa[i] > toa[dong]) {
        dong = i;
    }
}
cout << dong << " " << toa[dong] << endl;`, R`Scanner sc = new Scanner(System.in);
int[] toa = {12, 30, 8, 25, 17};
int so = sc.nextInt();
int them = sc.nextInt();
toa[so] += them;
int dong = 0;
for (int i = 0; i < 5; i++) {
    if (toa[i] > toa[dong]) {
        dong = i;
    }
}
System.out.println(dong + " " + toa[dong]);`),
    nut: [
      { k: 'so', ten: 'Toa số', md: 3, tu: 0, den: 4 },
      { k: 'so', ten: 'Khách lên thêm', md: 10, tu: 0, den: 30, donVi: 'người' },
    ],
    thu: 'Toa mang số 3 là toa thứ mấy tính từ đầu tàu?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: noi(mang('a', 10, 20, 30, 40), inRa('a[2]')),
      khac: ['20', '40', '2'],
      giai: 'Đếm từ 0: ngăn 0 là 10, ngăn 1 là 20, ngăn 2 là 30.',
    },
    {
      k: 'chon',
      de: 'Mảng có 6 ngăn. Ngăn cuối cùng mang số mấy?',
      chon: ['5', '6', '7', '0'],
      giai: 'Các ngăn là 0, 1, 2, 3, 4, 5. Đủ sáu ngăn.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: noi(mang('a', 1, 2, 3), lenh('a[0] = a[2]\na[2] = a[1]', 'a[0] = a[2];\na[2] = a[1];'), inRa('a[0]', 'a[1]', 'a[2]')),
      khac: ['3 2 1', '1 2 3', '3 1 2'],
      giai: 'Ngăn 0 nhận 3, rồi ngăn 2 nhận 2. Ngăn 1 không đổi.',
    },
    {
      k: 'dien',
      de: 'Điền để tính tổng cả mảng.',
      code: noi(mang('a', 5, 7, 9), lenh('tong = 0', 'int tong = 0;'), f('i in range(__)', 'int i = 0; i < __; i++', lenh('tong += __', 'tong += __;')), inRa('tong')),
      o: ['3', 'a[i]'],
      them: ['2', 'a[3]'],
      giai: 'Có 3 ngăn nên lặp 3 lần, mỗi lần cộng ngăn thứ `i`.',
    },
    {
      k: 'dien',
      de: 'Điền để tìm số nhỏ nhất.',
      code: noi(mang('a', 4, -2, 6, 1), lenh('nho = __', 'int nho = __;'), f('i in range(4)', 'int i = 0; i < 4; i++', khoi('if a[i] __ nho', 'if (a[i] __ nho)', lenh('nho = a[i]', 'nho = a[i];'))), inRa('nho')),
      o: ['a[0]', '<'],
      them: ['a[4]', '>'],
      giai: 'Bắt đầu từ ngăn đầu tiên, gặp số nhỏ hơn thì cập nhật. `a[4]` nằm ngoài mảng bốn ngăn.',
    },
    {
      k: 'loi',
      de: 'Chương trình đọc ra ngoài mảng. Chạm vào dòng sai.',
      code: noi(mang('a', 3, 6, 9), f('i in range(4)', 'int i = 0; i <= 3; i++', inRa('a[i]'))),
      dong: 2,
      sua: ba('for i in range(3):', 'for (int i = 0; i < 3; i++) {', 'for (int i = 0; i < 3; i++) {'),
      giai: 'Mảng chỉ có ngăn 0, 1, 2. Vòng lặp chạy tới 3 là đi quá một ngăn.',
    },
    {
      k: 'xep',
      de: 'Xếp để đếm số chẵn trong mảng.',
      code: noi(mang('a', 4, 7, 10, 3), lenh('dem = 0', 'int dem = 0;'), f('i in range(4)', 'int i = 0; i < 4; i++', khoi('if a[i] % 2 == 0', 'if (a[i] % 2 == 0)', lenh('dem += 1', 'dem++;'))), inRa('dem')),
      giai: 'Có mảng và bộ đếm trước, đi từng ngăn, ngăn nào chẵn thì đếm thêm một.',
    },
    {
      k: 'viet',
      de: 'Đọc `n`, rồi đọc `n` số nguyên. In các số đó theo thứ tự ngược lại, mỗi số một dòng.',
      goiY: 'Cất hết vào mảng, rồi cho `i` chạy từ `n - 1` về 0.',
      khung: KHUNG_NHAP,
      mau: noi(DOC_MANG, f('i in range(n - 1, -1, -1)', 'int i = n - 1; i >= 0; i--', inRa('a[i]'))),
      thu: ['3\n1\n2\n3\n', '1\n9\n', '4\n5\n5\n6\n7\n'],
      giai: 'Phải nhớ hết các số rồi mới in ngược được, nên lần này bắt buộc dùng mảng.',
    },
    {
      k: 'viet',
      de: 'Đọc `n`, rồi `n` điểm số nguyên. In số bạn có điểm cao hơn điểm trung bình của cả nhóm.',
      goiY: 'So sánh `a[i] * n > tong` để khỏi phải chia.',
      khung: KHUNG_NHAP,
      mau: noi(DOC_MANG, lenh('tong = 0', 'int tong = 0;'), f('i in range(n)', 'int i = 0; i < n; i++', lenh('tong += a[i]', 'tong += a[i];')), lenh('dem = 0', 'int dem = 0;'), f('i in range(n)', 'int i = 0; i < n; i++', khoi('if a[i] * n > tong', 'if (a[i] * n > tong)', lenh('dem += 1', 'dem++;'))), inRa('dem')),
      thu: ['4\n5\n7\n8\n10\n', '2\n6\n6\n', '5\n1\n1\n1\n1\n10\n'],
      giai: 'Đi qua mảng hai lượt: lượt một tính tổng, lượt hai mới so được.',
    },
    {
      k: 'viet',
      de: 'Đọc `n`, rồi `n` số nguyên, cuối cùng đọc số `x`. In vị trí đầu tiên của `x` trong mảng (đếm từ 0), không có thì in -1.',
      khung: KHUNG_NHAP,
      mau: noi(DOC_MANG, ba('x = int(input())', 'int x;\ncin >> x;', 'int x = sc.nextInt();'), lenh('vt = -1', 'int vt = -1;'), f('i in range(n)', 'int i = 0; i < n; i++', khoi('if a[i] == x and vt == -1', 'if (a[i] == x && vt == -1)', lenh('vt = i', 'vt = i;'))), inRa('vt')),
      thu: ['4\n8\n3\n5\n3\n3\n', '3\n1\n2\n3\n9\n', '1\n7\n7\n'],
      giai: 'Đây là tìm kiếm tuần tự. Điều kiện `vt == -1` giữ lại vị trí gặp đầu tiên.',
    },
  ],
}
