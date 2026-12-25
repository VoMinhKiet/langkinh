import { ba, R, type BaiHoc } from '../khoaHoc.ts'

export const BAI: BaiHoc = {
  id: 'phep-tinh',
  nho: {
    code: ba(R`17 + 5    # 22
17 - 5    # 12
17 * 5    # 85
17 / 5    # 3.4
17 // 5   # 3   thương
17 % 5    # 2   dư
2 ** 3    # 8   lũy thừa`, R`17 + 5     // 22
17 - 5     // 12
17 * 5     // 85
17 / 5     // 3   hai số nguyên
17 / 5.0   // 3.4
17 % 5     // 2   dư
pow(2, 3)  // 8`, R`17 + 5          // 22
17 - 5          // 12
17 * 5          // 85
17 / 5          // 3   hai số nguyên
17 / 5.0        // 3.4
17 % 5          // 2   dư
Math.pow(2, 3)  // 8.0`),
    chu: ba('`/` luôn ra số thực, `//` lấy thương, `%` lấy phần dư.', 'Hai số nguyên chia nhau thì ra số nguyên. `%` lấy phần dư.', 'Hai số nguyên chia nhau thì ra số nguyên. `%` lấy phần dư.'),
  },
  trongAI: 'Bên trong một mô hình AI phần lớn là phép nhân và phép cộng, chỉ là lặp lại hàng tỉ lần.',
  hoc: [
    {
      ten: 'Bốn phép quen thuộc',
      chu: 'Cộng `+`, trừ `-`, nhân `*`, chia `/`. Dấu nhân phải viết ra, `2a` không có nghĩa, phải là `2 * a`.',
      code: ba(R`a = 7
b = 2
print(a + b, a - b, a * b)
print(a / b)`, R`int a = 7, b = 2;
cout << a + b << " " << a - b << " " << a * b << endl;
cout << a / 2.0 << endl;`, R`int a = 7, b = 2;
System.out.println((a + b) + " " + (a - b) + " " + (a * b));
System.out.println(a / 2.0);`),
    },
    {
      ten: 'Chia lấy thương, chia lấy dư',
      chu: ba('`//` cho biết chia được mấy lần, `%` cho biết còn thừa bao nhiêu. Chia 17 cái kẹo cho 5 bạn: mỗi bạn 3 cái, thừa 2.', 'Hai số `int` chia nhau thì máy bỏ phần thập phân, `%` cho biết còn thừa bao nhiêu. Chia 17 cái kẹo cho 5 bạn: mỗi bạn 3 cái, thừa 2.', 'Hai số `int` chia nhau thì máy bỏ phần thập phân, `%` cho biết còn thừa bao nhiêu. Chia 17 cái kẹo cho 5 bạn: mỗi bạn 3 cái, thừa 2.'),
      code: ba(R`print(17 // 5)
print(17 % 5)`, R`cout << 17 / 5 << endl;
cout << 17 % 5 << endl;`, R`System.out.println(17 / 5);
System.out.println(17 % 5);`),
    },
    {
      ten: 'Phần dư dùng làm gì',
      chu: 'Số chẵn thì `n % 2` bằng 0. Chữ số cuối của `n` là `n % 10`. Đồng hồ quay vòng cũng là phần dư: 15 giờ là `15 % 12`, tức 3 giờ chiều.',
      code: ba(R`n = 2027
print(n % 2)
print(n % 10)
print(n // 10)`, R`int n = 2027;
cout << n % 2 << endl;
cout << n % 10 << endl;
cout << n / 10 << endl;`, R`int n = 2027;
System.out.println(n % 2);
System.out.println(n % 10);
System.out.println(n / 10);`),
    },
  ],
  moPhong: [
    {
      ten: 'Tách chữ số của 253',
      code: ba(R`n = 253
don_vi = n % 10
chuc = n // 10 % 10
tram = n // 100
print(tram + chuc + don_vi)`, R`int n = 253;
int donVi = n % 10;
int chuc = n / 10 % 10;
int tram = n / 100;
cout << tram + chuc + donVi << endl;`, R`int n = 253;
int donVi = n % 10;
int chuc = n / 10 % 10;
int tram = n / 100;
System.out.println(tram + chuc + donVi);`),
    },
  ],
  that: {
    ten: 'Chia kẹo',
    boiCanh: 'Có một túi kẹo chia đều cho cả nhóm, ai cũng bằng nhau. Mỗi bạn được mấy cái, còn thừa mấy cái?',
    canh: 'chia-keo',
    code: ba(R`keo = int(input())
ban = int(input())
moi_ban = keo // ban
thua = keo % ban
print(moi_ban, thua)`, R`int keo, ban;
cin >> keo >> ban;
int moiBan = keo / ban;
int thua = keo % ban;
cout << moiBan << " " << thua << endl;`, R`Scanner sc = new Scanner(System.in);
int keo = sc.nextInt();
int ban = sc.nextInt();
int moiBan = keo / ban;
int thua = keo % ban;
System.out.println(moiBan + " " + thua);`),
    nut: [
      { k: 'so', ten: 'Số kẹo', md: 17, tu: 1, den: 24, donVi: 'cái' },
      { k: 'so', ten: 'Số bạn', md: 5, tu: 1, den: 6, donVi: 'bạn' },
    ],
    thu: 'Tìm số kẹo để không thừa cái nào. Lúc đó phần dư bằng mấy?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: ba(R`print(23 % 4)`, R`cout << 23 % 4 << endl;`, R`System.out.println(23 % 4);`),
      khac: ['5', '5.75', '0'],
      giai: '23 chia 4 được 5, vì 4 * 5 = 20. Còn thừa 3.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: ba(R`print(9 // 2)`, R`cout << 9 / 2 << endl;`, R`System.out.println(9 / 2);`),
      khac: ['4.5', '5', '1'],
      giai: ba('`//` chỉ lấy thương, bỏ phần thập phân.', 'Cả 9 và 2 đều là số nguyên nên kết quả cũng là số nguyên.', 'Cả 9 và 2 đều là số nguyên nên kết quả cũng là số nguyên.'),
    },
    {
      k: 'chon',
      de: 'Kiểm tra `n` có chia hết cho 3 không thì xem giá trị nào?',
      chon: ba(['n % 3', 'n / 3', 'n // 3', 'n * 3'], ['n % 3', 'n / 3', 'n - 3', 'n * 3'], ['n % 3', 'n / 3', 'n - 3', 'n * 3']),
      giai: 'Chia hết nghĩa là phần dư bằng 0, nên nhìn vào `n % 3`.',
    },
    {
      k: 'dien',
      de: 'Điền để đổi 135 phút thành giờ và phút.',
      code: ba(R`tong = 135
gio = tong __ 60
phut = tong __ 60
print(gio, phut)`, R`int tong = 135;
int gio = tong __ 60;
int phut = tong __ 60;
cout << gio << " " << phut << endl;`, R`int tong = 135;
int gio = tong __ 60;
int phut = tong __ 60;
System.out.println(gio + " " + phut);`),
      o: ba(['//', '%'], ['/', '%'], ['/', '%']),
      them: ba(['/', '*'], ['-', '*'], ['-', '*']),
      giai: '135 phút gồm 2 lần 60 phút, còn thừa 15 phút.',
    },
    {
      k: 'dien',
      de: 'Điền để tính trung bình của 7 và 8, ra 7.5.',
      code: ba(R`a = 7
b = 8
tb = (a __ b) __ 2
print(tb)`, R`int a = 7, b = 8;
double tb = (a __ b) / __;
cout << tb << endl;`, R`int a = 7, b = 8;
double tb = (a __ b) / __;
System.out.println(tb);`),
      o: ba(['+', '/'], ['+', '2.0'], ['+', '2.0']),
      them: ba(['//', '%'], ['2', '-'], ['2', '-']),
      giai: ba('Dùng `//` thì phần `.5` bị bỏ mất.', 'Chia cho `2` thì ra 7, vì hai số nguyên chia nhau. Viết `2.0` để giữ phần thập phân.', 'Chia cho `2` thì ra 7.0, vì hai số nguyên chia nhau. Viết `2.0` để giữ phần thập phân.'),
    },
    {
      k: 'loi',
      de: 'Đoạn code phải in chữ số cuối của 482 là 2, nhưng in sai. Chạm vào dòng sai.',
      code: ba(R`n = 482
cuoi = n // 10
print(cuoi)`, R`int n = 482;
int cuoi = n / 10;
cout << cuoi << endl;`, R`int n = 482;
int cuoi = n / 10;
System.out.println(cuoi);`),
      dong: 2,
      sua: ba('cuoi = n % 10', 'int cuoi = n % 10;', 'int cuoi = n % 10;'),
      giai: 'Chia cho 10 lấy thương là bỏ đi chữ số cuối. Muốn lấy chữ số cuối thì dùng `%`.',
    },
    {
      k: 'xep',
      de: 'Xếp để in tổng hai chữ số của 47.',
      code: ba(R`n = 47
chuc = n // 10
don_vi = n % 10
print(chuc + don_vi)`, R`int n = 47;
int chuc = n / 10;
int donVi = n % 10;
cout << chuc + donVi << endl;`, R`int n = 47;
int chuc = n / 10;
int donVi = n % 10;
System.out.println(chuc + donVi);`),
      thua: ba(['don_vi = n / 10'], ['int donVi = n - 10;'], ['int donVi = n - 10;']),
      giai: 'Thương khi chia 10 là chữ số hàng chục, phần dư là chữ số hàng đơn vị.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: ba(R`print(2 ** 3 + 1)`, R`cout << pow(2, 3) + 1 << endl;`, R`System.out.println((int) Math.pow(2, 3) + 1);`),
      khac: ['7', '16', '24'],
      giai: 'Lũy thừa làm trước: 2 mũ 3 là 8, cộng 1 là 9.',
    },
    {
      k: 'viet',
      de: 'Đọc số giây, in số phút và số giây còn dư, cách nhau một dấu cách. Ví dụ 125 thì in 2 5.',
      goiY: 'Một phút có 60 giây.',
      khung: ba('', '', R`Scanner sc = new Scanner(System.in);
`),
      mau: ba(R`s = int(input())
print(s // 60, s % 60)`, R`int s;
cin >> s;
cout << s / 60 << " " << s % 60 << endl;`, R`Scanner sc = new Scanner(System.in);
int s = sc.nextInt();
System.out.println(s / 60 + " " + s % 60);`),
      thu: ['125\n', '59\n', '3600\n'],
      giai: 'Cặp thương và dư đi với nhau: thương là số phút, dư là số giây còn lại.',
    },
    {
      k: 'viet',
      de: 'Đọc một số có hai chữ số, in ra số viết ngược lại. Ví dụ 47 thì in 74.',
      goiY: 'Tách hàng chục và hàng đơn vị, rồi ghép lại: `đơn vị * 10 + chục`.',
      khung: ba('', '', R`Scanner sc = new Scanner(System.in);
`),
      mau: ba(R`n = int(input())
chuc = n // 10
don_vi = n % 10
print(don_vi * 10 + chuc)`, R`int n;
cin >> n;
int chuc = n / 10;
int donVi = n % 10;
cout << donVi * 10 + chuc << endl;`, R`Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
int chuc = n / 10;
int donVi = n % 10;
System.out.println(donVi * 10 + chuc);`),
      thu: ['47\n', '91\n', '20\n'],
      giai: 'Số 20 viết ngược thành 02, máy in ra 2 vì số không có chữ số 0 đứng đầu.',
    },
  ],
}
