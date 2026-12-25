import { ba, docSo, inRa, KHUNG_NHAP, noi, R, type BaiHoc } from '../khoaHoc.ts'

const DOI_CHO = noi(ba(R`a = 3
b = 8
tam = a
a = b
b = tam`, R`int a = 3, b = 8;
int tam = a;
a = b;
b = tam;`, R`int a = 3, b = 8;
int tam = a;
a = b;
b = tam;`), inRa('a', 'b'))

export const BAI: BaiHoc = {
  id: 'phep-gan',
  nho: {
    code: ba(R`x = 10
x += 5   # x = x + 5
x -= 3   # x = x - 3
x *= 2   # x = x * 2`, R`int x = 10;
x += 5;   // x = x + 5
x -= 3;   // x = x - 3
x *= 2;   // x = x * 2
x++;      // x = x + 1`, R`int x = 10;
x += 5;   // x = x + 5
x -= 3;   // x = x - 3
x *= 2;   // x = x * 2
x++;      // x = x + 1`),
    chu: 'Dấu `=` là mũi tên từ phải sang trái: tính vế phải xong mới cất vào hộp bên trái.',
  },
  trongAI: 'Mỗi lần học, AI chỉnh hàng triệu con số một chút theo kiểu `w -= sai`. Đó chính là toán tử gán, lặp đi lặp lại.',
  hoc: [
    {
      ten: 'Dấu = không phải là bằng',
      chu: '`x = x + 1` trong Toán là vô lý, trong lập trình là: lấy giá trị cũ của `x`, cộng 1, rồi cất lại vào `x`.',
      code: noi(ba('x = 5\nx = x + 1', 'int x = 5;\nx = x + 1;', 'int x = 5;\nx = x + 1;'), inRa('x')),
    },
    {
      ten: 'Viết gọn',
      chu: ba('`x += 5` nghĩa là `x = x + 5`. Tương tự có `-=`, `*=`, `/=`, `//=`, `%=`. Python không có `x++`.', '`x += 5` nghĩa là `x = x + 5`. Tương tự có `-=`, `*=`, `/=`, `%=`. Tăng một đơn vị thì viết `x++`, giảm một thì `x--`.', '`x += 5` nghĩa là `x = x + 5`. Tương tự có `-=`, `*=`, `/=`, `%=`. Tăng một đơn vị thì viết `x++`, giảm một thì `x--`.'),
      code: noi(ba('x = 10\nx += 5\nx *= 2\nx -= 1', 'int x = 10;\nx += 5;\nx *= 2;\nx--;', 'int x = 10;\nx += 5;\nx *= 2;\nx--;'), inRa('x')),
    },
    {
      ten: 'Đổi chỗ hai biến',
      chu: ba('Muốn đổi nước giữa hai cốc phải có cốc thứ ba. Hai biến cũng vậy, cần biến `tam`. Python còn cho viết tắt: `a, b = b, a`.', 'Muốn đổi nước giữa hai cốc phải có cốc thứ ba. Hai biến cũng vậy, cần biến `tam`. C++ có sẵn `swap(a, b)`.', 'Muốn đổi nước giữa hai cốc phải có cốc thứ ba. Hai biến cũng vậy, cần biến `tam`.'),
      code: DOI_CHO,
    },
  ],
  moPhong: [
    { ten: 'Đổi chỗ bằng cốc thứ ba', code: DOI_CHO },
    {
      ten: 'Cộng dồn',
      code: noi(ba('tong = 0\ntong += 4\ntong += 7\ntong *= 2\ntong -= 2', 'int tong = 0;\ntong += 4;\ntong += 7;\ntong *= 2;\ntong -= 2;', 'int tong = 0;\ntong += 4;\ntong += 7;\ntong *= 2;\ntong -= 2;'), inRa('tong')),
    },
  ],
  that: {
    ten: 'Ống heo tiết kiệm',
    boiCanh: 'Trong ống heo có sẵn 50 nghìn. Bỏ thêm tiền vào, mẹ thưởng cho gấp đôi, rồi lấy ra 20 nghìn mua sổ.',
    canh: 'heo-dat',
    code: ba(R`heo = 50
bo_vao = int(input())
heo += bo_vao
heo *= 2
heo -= 20
print(heo)`, R`int heo = 50;
int boVao;
cin >> boVao;
heo += boVao;
heo *= 2;
heo -= 20;
cout << heo << endl;`, R`Scanner sc = new Scanner(System.in);
int heo = 50;
int boVao = sc.nextInt();
heo += boVao;
heo *= 2;
heo -= 20;
System.out.println(heo);`),
    nut: [{ k: 'so', ten: 'Bỏ thêm', md: 30, tu: 0, den: 100, buoc: 10, donVi: 'nghìn' }],
    thu: 'Nếu mẹ thưởng trước rồi mới bỏ thêm tiền thì số cuối có đổi không?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: noi(ba('x = 4\nx += 6\nx *= 2', 'int x = 4;\nx += 6;\nx *= 2;', 'int x = 4;\nx += 6;\nx *= 2;'), inRa('x')),
      khac: ['16', '10', '12'],
      giai: '4 cộng 6 là 10, cất lại. Rồi 10 nhân 2 là 20.',
    },
    {
      k: 'chon',
      de: '`x -= 3` nghĩa là gì?',
      chon: ['x = x - 3', 'x = 3 - x', 'x = -3', 'x bằng âm 3 thì đúng'],
      giai: 'Lấy giá trị cũ của `x`, bớt 3, rồi cất lại.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: noi(ba('a = 1\nb = 2\na = b\nb = a', 'int a = 1, b = 2;\na = b;\nb = a;', 'int a = 1, b = 2;\na = b;\nb = a;'), inRa('a', 'b')),
      khac: ['2 1', '1 2', '1 1'],
      giai: 'Dòng `a = b` làm mất số 1 cũ của `a`. Sau đó cả hai cùng là 2, vì thiếu cốc thứ ba.',
    },
    {
      k: 'dien',
      de: 'Điền để đổi chỗ `a` và `b`.',
      code: noi(ba('a = 5\nb = 9\ntam = a\na = __\nb = __', 'int a = 5, b = 9;\nint tam = a;\na = __;\nb = __;', 'int a = 5, b = 9;\nint tam = a;\na = __;\nb = __;'), inRa('a', 'b')),
      o: ['b', 'tam'],
      them: ['a', '5'],
      giai: '`tam` giữ giá trị cũ của `a`. Khi `a` đã nhận `b`, ta lấy lại từ `tam`.',
    },
    {
      k: 'dien',
      de: 'Điền toán tử để `diem` từ 10 thành 7, rồi thành 21.',
      code: noi(ba('diem = 10\ndiem __ 3\ndiem __ 3', 'int diem = 10;\ndiem __ 3;\ndiem __ 3;', 'int diem = 10;\ndiem __ 3;\ndiem __ 3;'), inRa('diem')),
      o: ['-=', '*='],
      them: ['+=', '='],
      giai: '10 trừ 3 còn 7, 7 nhân 3 là 21.',
    },
    {
      k: 'loi',
      de: ba('Chạm vào dòng mà Python không hiểu.', 'Đoạn code phải in 15 nhưng in 5. Chạm vào dòng sai.', 'Đoạn code phải in 15 nhưng in 5. Chạm vào dòng sai.'),
      code: ba('dem = 0\ndem++\nprint(dem)', 'int x = 10;\nx = 5;\ncout << x << endl;', 'int x = 10;\nx = 5;\nSystem.out.println(x);'),
      dong: 2,
      sua: ba('dem += 1', 'x += 5;', 'x += 5;'),
      giai: ba('Python không có `++`. Tăng một đơn vị thì viết `dem += 1`.', '`x = 5` thay luôn số cũ. Muốn cộng thêm thì phải là `x += 5`.', '`x = 5` thay luôn số cũ. Muốn cộng thêm thì phải là `x += 5`.'),
    },
    {
      k: 'xep',
      de: 'Xếp để đổi chỗ `x` và `y`, rồi in 2 1.',
      code: noi(ba('x, y = 1, 2\ntam = x\nx = y\ny = tam', 'int x = 1, y = 2;\nint tam = x;\nx = y;\ny = tam;', 'int x = 1, y = 2;\nint tam = x;\nx = y;\ny = tam;'), inRa('x', 'y')),
      giai: 'Cất `x` vào `tam` trước, vì ngay sau đó `x` bị thay bằng `y`.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: noi(ba('n = 17\nn %= 5\nn += n', 'int n = 17;\nn %= 5;\nn += n;', 'int n = 17;\nn %= 5;\nn += n;'), inRa('n')),
      khac: ['2', '6', '34'],
      giai: '17 chia 5 dư 2. Rồi `n += n` là 2 cộng 2.',
    },
    {
      k: 'viet',
      de: 'Đọc số dư ban đầu, số tiền nạp và số tiền tiêu trên ba dòng. In số dư còn lại.',
      goiY: 'Nạp thì `+=`, tiêu thì `-=`.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('du', 'nap', 'tieu'), ba('du += nap\ndu -= tieu', 'du += nap;\ndu -= tieu;', 'du += nap;\ndu -= tieu;'), inRa('du')),
      thu: ['100\n50\n30\n', '0\n20\n20\n', '500\n0\n120\n'],
      giai: 'Một hộp `du` được sửa hai lần, không cần tạo thêm hộp mới.',
    },
    {
      k: 'viet',
      de: 'Đọc `a` và `b` trên hai dòng, đổi chỗ hai biến rồi in `a` và `b` cách nhau một dấu cách.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('a', 'b'), ba('tam = a\na = b\nb = tam', 'int tam = a;\na = b;\nb = tam;', 'int tam = a;\na = b;\nb = tam;'), inRa('a', 'b')),
      thu: ['3\n8\n', '-1\n0\n'],
      giai: 'Đổi chỗ là thao tác gặp lại rất nhiều khi học sắp xếp.',
    },
  ],
}
