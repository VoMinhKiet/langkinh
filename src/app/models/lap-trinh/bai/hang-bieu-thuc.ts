import { ba, R, type BaiHoc } from '../khoaHoc.ts'

export const BAI: BaiHoc = {
  id: 'hang-bieu-thuc',
  nho: {
    code: ba(R`PI = 3.14          # hằng: viết hoa
r = 5
s = PI * r * r     # biểu thức`, R`const double PI = 3.14;
double r = 5;
double s = PI * r * r;`, R`final double PI = 3.14;
double r = 5;
double s = PI * r * r;`),
    chu: ba('Tên viết hoa là lời hứa: giá trị này không đổi.', '`const` khóa hộp lại, ai đổi là báo lỗi.', '`final` khóa hộp lại, ai đổi là báo lỗi.'),
  },
  trongAI: 'Khi huấn luyện AI có những con số được chọn trước và giữ nguyên, như số vòng học. Người viết đặt chúng thành hằng số ở đầu chương trình để dễ tìm và dễ chỉnh.',
  hoc: [
    {
      ten: 'Hằng số',
      chu: ba('Giá trị giữ nguyên suốt chương trình thì viết tên bằng chữ in hoa. Python không khóa nó, chữ in hoa là dấu hiệu nhắc nhau đừng đổi.', 'Thêm `const` phía trước. Từ đó không gán lại được nữa. Tên hằng thường viết hoa để dễ nhận ra.', 'Thêm `final` phía trước. Từ đó không gán lại được nữa. Tên hằng thường viết hoa để dễ nhận ra.'),
      code: ba(R`GIA_VE = 45000
so_ve = 3
print(GIA_VE * so_ve)`, R`const int GIA_VE = 45000;
int soVe = 3;
cout << GIA_VE * soVe << endl;`, R`final int GIA_VE = 45000;
int soVe = 3;
System.out.println(GIA_VE * soVe);`),
    },
    {
      ten: 'Biểu thức',
      chu: 'Biểu thức là một phép tính ghép từ số, biến và dấu phép tính. Máy tính ra một giá trị rồi mới cất hoặc in.',
      code: ba(R`gia = 20000
so_ly = 3
tien = gia * so_ly + 5000
print(tien)`, R`int gia = 20000;
int soLy = 3;
int tien = gia * soLy + 5000;
cout << tien << endl;`, R`int gia = 20000;
int soLy = 3;
int tien = gia * soLy + 5000;
System.out.println(tien);`),
    },
    {
      ten: 'Thứ tự tính',
      chu: 'Giống môn Toán: trong ngoặc trước, rồi nhân chia, rồi cộng trừ. Cùng bậc thì tính từ trái sang phải. Chỉ dùng ngoặc tròn, lồng bao nhiêu lớp cũng được.',
      code: ba(R`print(2 + 3 * 4)
print((2 + 3) * 4)
print(20 - 5 - 3)`, R`cout << 2 + 3 * 4 << endl;
cout << (2 + 3) * 4 << endl;
cout << 20 - 5 - 3 << endl;`, R`System.out.println(2 + 3 * 4);
System.out.println((2 + 3) * 4);
System.out.println(20 - 5 - 3);`),
    },
  ],
  moPhong: [
    {
      ten: 'Máy gỡ biểu thức từng lớp',
      code: ba(R`PHI = 5
a = 3
b = 4
x = PHI + a * b
y = (PHI + a) * b
print(x, y)`, R`const int PHI = 5;
int a = 3;
int b = 4;
int x = PHI + a * b;
int y = (PHI + a) * b;
cout << x << " " << y << endl;`, R`final int PHI = 5;
int a = 3;
int b = 4;
int x = PHI + a * b;
int y = (PHI + a) * b;
System.out.println(x + " " + y);`),
    },
  ],
  that: {
    ten: 'Hóa đơn trà sữa',
    boiCanh: 'Giá một ly và phí giao hàng là hằng số. Số ly thì mỗi khách một khác. Hóa đơn tự tính lại khi số ly đổi.',
    canh: 'hoa-don',
    code: ba(R`GIA = 25000
PHI_GIAO = 15000
so_ly = int(input())
tien = GIA * so_ly + PHI_GIAO
print(tien)`, R`const int GIA = 25000;
const int PHI_GIAO = 15000;
int soLy;
cin >> soLy;
int tien = GIA * soLy + PHI_GIAO;
cout << tien << endl;`, R`final int GIA = 25000;
final int PHI_GIAO = 15000;
Scanner sc = new Scanner(System.in);
int soLy = sc.nextInt();
int tien = GIA * soLy + PHI_GIAO;
System.out.println(tien);`),
    nut: [{ k: 'so', ten: 'Số ly', md: 2, tu: 1, den: 6, donVi: 'ly' }],
    thu: 'Mua 2 ly và mua 4 ly: tiền có gấp đôi không? Nhìn dòng phí giao.',
  },
  tap: [
    {
      k: 'chon',
      de: 'Thứ nào hợp làm hằng số nhất?',
      chon: ['Số ngày trong một tuần', 'Điểm kiểm tra của bạn', 'Nhiệt độ ngoài trời', 'Số tiền trong ví'],
      giai: 'Một tuần luôn có 7 ngày. Ba thứ còn lại thay đổi liên tục.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: ba(R`print(10 - 2 * 3)`, R`cout << 10 - 2 * 3 << endl;`, R`System.out.println(10 - 2 * 3);`),
      khac: ['24', '16', '8'],
      giai: 'Nhân trước: `2 * 3` là 6, rồi `10 - 6` là 4.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: ba(R`a = 6
b = 2
print((a + b) * (a - b))`, R`int a = 6, b = 2;
cout << (a + b) * (a - b) << endl;`, R`int a = 6, b = 2;
System.out.println((a + b) * (a - b));`),
      khac: ['16', '12', '40'],
      giai: 'Hai ngoặc tính trước: 8 và 4. Rồi `8 * 4` là 32.',
    },
    {
      k: 'dien',
      de: 'Điền để tính tiền mua `n` quyển vở, cộng thêm phí túi.',
      code: ba(R`GIA = 8000
TUI = 2000
n = 5
tien = GIA __ n __ TUI
print(tien)`, R`const int GIA = 8000;
const int TUI = 2000;
int n = 5;
int tien = GIA __ n __ TUI;
cout << tien << endl;`, R`final int GIA = 8000;
final int TUI = 2000;
int n = 5;
int tien = GIA __ n __ TUI;
System.out.println(tien);`),
      o: ['*', '+'],
      them: ['-', '/'],
      giai: 'Giá nhân số quyển, rồi cộng tiền túi một lần: 8000 * 5 + 2000 = 42000.',
    },
    {
      k: 'dien',
      de: ba('Điền tên hằng đúng quy ước.', 'Điền từ để khóa giá trị lại.', 'Điền từ để khóa giá trị lại.'),
      code: ba(R`__ = 60
phut = 3
print(phut * __)`, R`__ int GIAY = 60;
int phut = 3;
cout << phut * __ << endl;`, R`__ int GIAY = 60;
int phut = 3;
System.out.println(phut * __);`),
      o: ba(['GIAY', 'GIAY'], ['const', 'GIAY'], ['final', 'GIAY']),
      them: ba(['60', 'phut'], ['final', '"GIAY"'], ['const', '"GIAY"']),
      giai: ba('Hằng số viết hoa. Dùng lại đúng tên đó ở dòng dưới.', '`const` đứng trước kiểu dữ liệu.', '`final` đứng trước kiểu dữ liệu.'),
    },
    {
      k: 'loi',
      de: ba('Chương trình chạy được nhưng tính sai trung bình cộng của 4 và 8. Chạm vào dòng sai.', 'Trình biên dịch báo lỗi. Chạm vào dòng sai.', 'Trình biên dịch báo lỗi. Chạm vào dòng sai.'),
      code: ba(R`a = 4
b = 8
tb = a + b / 2
print(tb)`, R`const int MAX = 100;
int diem = 90;
MAX = 200;
cout << diem << endl;`, R`final int MAX = 100;
int diem = 90;
MAX = 200;
System.out.println(diem);`),
      dong: 3,
      sua: ba('tb = (a + b) / 2', 'diem = 200;', 'diem = 200;'),
      giai: ba('Chia được làm trước cộng, nên `b / 2` tính trước. Phải thêm ngoặc: `(a + b) / 2`.', '`MAX` là hằng số nên không gán lại được.', '`MAX` là hằng số nên không gán lại được.'),
    },
    {
      k: 'chon',
      de: 'Tính trung bình cộng của `a`, `b`, `c` viết thế nào?',
      chon: ['(a + b + c) / 3', 'a + b + c / 3', 'a + (b + c) / 3', '[a + b + c] / 3'],
      giai: 'Cần cộng cả ba trước rồi mới chia, nên phải có ngoặc tròn.',
    },
    {
      k: 'xep',
      de: 'Xếp để đổi 5 giờ ra giây.',
      code: ba(R`GIAY_MOI_GIO = 3600
gio = 5
giay = gio * GIAY_MOI_GIO
print(giay)`, R`const int GIAY_MOI_GIO = 3600;
int gio = 5;
int giay = gio * GIAY_MOI_GIO;
cout << giay << endl;`, R`final int GIAY_MOI_GIO = 3600;
int gio = 5;
int giay = gio * GIAY_MOI_GIO;
System.out.println(giay);`),
      giai: 'Biểu thức chỉ dùng được những hộp đã có giá trị ở phía trên.',
    },
    {
      k: 'viet',
      de: 'Đọc số tuần, in ra số ngày. Đặt số ngày trong tuần thành hằng số.',
      goiY: 'Số ngày bằng số tuần nhân 7.',
      khung: ba('', '', R`Scanner sc = new Scanner(System.in);
`),
      mau: ba(R`NGAY = 7
tuan = int(input())
print(tuan * NGAY)`, R`const int NGAY = 7;
int tuan;
cin >> tuan;
cout << tuan * NGAY << endl;`, R`Scanner sc = new Scanner(System.in);
final int NGAY = 7;
int tuan = sc.nextInt();
System.out.println(tuan * NGAY);`),
      thu: ['1\n', '4\n', '52\n'],
      giai: 'Đặt tên cho số 7 thì người đọc hiểu ngay nó là gì.',
    },
    {
      k: 'viet',
      de: 'Đọc ba số nguyên `a`, `b`, `c` trên ba dòng. In giá trị của `(a + b) * c`.',
      khung: ba('', '', R`Scanner sc = new Scanner(System.in);
`),
      mau: ba(R`a = int(input())
b = int(input())
c = int(input())
print((a + b) * c)`, R`int a, b, c;
cin >> a >> b >> c;
cout << (a + b) * c << endl;`, R`Scanner sc = new Scanner(System.in);
int a = sc.nextInt();
int b = sc.nextInt();
int c = sc.nextInt();
System.out.println((a + b) * c);`),
      thu: ['1\n2\n3\n', '10\n-4\n5\n'],
      giai: 'Bỏ ngoặc thì máy nhân `b * c` trước, kết quả sẽ khác.',
    },
  ],
}
