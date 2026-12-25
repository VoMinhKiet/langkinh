import { ba, R, type BaiHoc } from '../khoaHoc.ts'

export const BAI: BaiHoc = {
  id: 'kieu-du-lieu',
  nho: {
    code: ba(R`tuoi = 16          # int
cao = 1.65         # float
ten = "Lan"        # str
la_nu = True       # bool`, R`int tuoi = 16;
double cao = 1.65;
char lop = 'A';
string ten = "Lan";
bool laNu = true;`, R`int tuoi = 16;
double cao = 1.65;
char lop = 'A';
String ten = "Lan";
boolean laNu = true;`),
    chu: ba('Biến là hộp có tên. Python tự nhìn giá trị để biết kiểu.', 'Biến là hộp có tên. C++ bắt ghi kiểu trước tên, và kiểu đó không đổi nữa.', 'Biến là hộp có tên. Java bắt ghi kiểu trước tên, và kiểu đó không đổi nữa.'),
  },
  trongAI: 'Với máy, ảnh là số, chữ là số, giọng nói cũng là số. Muốn đưa thứ gì cho AI học, việc đầu tiên là chọn đúng kiểu dữ liệu để cất nó.',
  hoc: [
    {
      ten: 'Biến là chiếc hộp có tên',
      chu: ba('Viết `tên = giá trị`. Tên không có dấu cách, không bắt đầu bằng số. Chữ hoa và chữ thường là hai tên khác nhau.', 'Viết `kiểu tên = giá trị;`. Tên không có dấu cách, không bắt đầu bằng số. Chữ hoa và chữ thường là hai tên khác nhau.', 'Viết `kiểu tên = giá trị;`. Tên không có dấu cách, không bắt đầu bằng số. Chữ hoa và chữ thường là hai tên khác nhau.'),
      code: ba(R`diem = 9
print(diem)
diem = 10
print(diem)`, R`int diem = 9;
cout << diem << endl;
diem = 10;
cout << diem << endl;`, R`int diem = 9;
System.out.println(diem);
diem = 10;
System.out.println(diem);`),
    },
    {
      ten: 'Bốn loại hộp hay gặp',
      chu: ba('`int` là số nguyên, `float` là số có phần thập phân, `str` là chữ, `bool` chỉ có `True` hoặc `False`. Hàm `type(...)` cho biết kiểu.', '`int` là số nguyên, `double` là số thực, `string` là chữ, `bool` là đúng hoặc sai (in ra 1 hoặc 0). Một kí tự thì dùng `char` với nháy đơn.', '`int` là số nguyên, `double` là số thực, `String` là chữ, `boolean` là đúng hoặc sai. Một kí tự thì dùng `char` với nháy đơn.'),
      code: ba(R`print(type(16))
print(type(1.65))
print(type("Lan"))
print(type(True))`, R`int a = 16;
double b = 1.65;
bool c = true;
cout << a << " " << b << " " << c << endl;`, R`int a = 16;
double b = 1.65;
boolean c = true;
System.out.println(a + " " + b + " " + c);`),
    },
    {
      ten: 'Đổi kiểu',
      chu: ba('`int("5")` đổi chữ thành số nguyên, `float("2.5")` đổi thành số thực, `str(5)` đổi thành chữ. `int(3.9)` cắt bỏ phần thập phân, không làm tròn.', '`(int) 3.9` cắt bỏ phần thập phân, không làm tròn. `stoi("5")` đổi chữ thành số, `to_string(5)` đổi số thành chữ.', '`(int) 3.9` cắt bỏ phần thập phân, không làm tròn. `Integer.parseInt("5")` đổi chữ thành số, `String.valueOf(5)` đổi số thành chữ.'),
      code: ba(R`print("5" + "3")
print(int("5") + int("3"))
print(int(3.9))`, R`string a = "5", b = "3";
cout << a + b << endl;
cout << stoi(a) + stoi(b) << endl;
cout << (int) 3.9 << endl;`, R`String a = "5", b = "3";
System.out.println(a + b);
System.out.println(Integer.parseInt(a) + Integer.parseInt(b));
System.out.println((int) 3.9);`),
    },
  ],
  moPhong: [
    {
      ten: 'Cất đồ vào hộp',
      code: ba(R`ten = "Lan"
tuoi = 16
cao = 1.65
la_nu = True
tuoi = 17
print(ten, tuoi, cao, la_nu)`, R`string ten = "Lan";
int tuoi = 16;
double cao = 1.65;
bool laNu = true;
tuoi = 17;
cout << ten << " " << tuoi << " " << cao << " " << laNu << endl;`, R`String ten = "Lan";
int tuoi = 16;
double cao = 1.65;
boolean laNu = true;
tuoi = 17;
System.out.println(ten + " " + tuoi + " " + cao + " " + laNu);`),
    },
    {
      ten: 'Đổi kiểu',
      code: ba(R`x = 3.9
y = int(x)
z = str(y) + "0"
print(x, y, z)`, R`double x = 3.9;
int y = (int) x;
string z = to_string(y) + "0";
cout << x << " " << y << " " << z << endl;`, R`double x = 3.9;
int y = (int) x;
String z = y + "0";
System.out.println(x + " " + y + " " + z);`),
    },
  ],
  that: {
    ten: 'Thẻ học sinh',
    boiCanh: 'Máy in thẻ của trường cất mỗi thông tin vào một hộp đúng kiểu. Sửa thông tin và xem thẻ đổi theo.',
    canh: 'the-hoc-sinh',
    code: ba(R`ten = input()
tuoi = int(input())
cao = float(input())
doan_vien = tuoi >= 16
print(ten, tuoi, cao)
print(doan_vien)`, R`string ten;
int tuoi;
double cao;
getline(cin, ten);
cin >> tuoi >> cao;
bool doanVien = tuoi >= 16;
cout << ten << " " << tuoi << " " << cao << endl;
cout << doanVien << endl;`, R`Scanner sc = new Scanner(System.in);
String ten = sc.nextLine();
int tuoi = sc.nextInt();
double cao = sc.nextDouble();
boolean doanVien = tuoi >= 16;
System.out.println(ten + " " + tuoi + " " + cao);
System.out.println(doanVien);`),
    nut: [
      { k: 'chu', ten: 'Tên', md: 'Minh', toiDa: 10 },
      { k: 'so', ten: 'Tuổi', md: 15, tu: 11, den: 18 },
      { k: 'so', ten: 'Chiều cao', md: 1.62, tu: 1.3, den: 1.9, buoc: 0.01, donVi: 'm' },
    ],
    thu: 'Kéo tuổi qua mốc 16 (tuổi đủ để vào Đoàn) và nhìn ô đúng, sai trên thẻ.',
  },
  tap: [
    {
      k: 'chon',
      de: 'Cất điểm trung bình 8.25 thì dùng kiểu nào?',
      chon: ba(['float', 'int', 'str', 'bool'], ['double', 'int', 'char', 'bool'], ['double', 'int', 'char', 'boolean']),
      giai: ba('Số có phần thập phân là `float`.', 'Số có phần thập phân là `double`. Cất vào `int` thì chỉ còn 8.', 'Số có phần thập phân là `double`. Cất vào `int` thì Java báo lỗi.'),
    },
    {
      k: 'chon',
      de: 'Số điện thoại 0912345678 nên cất kiểu nào?',
      chon: ba(['str', 'int', 'float', 'bool'], ['string', 'int', 'double', 'bool'], ['String', 'int', 'double', 'boolean']),
      giai: 'Cất thành số thì mất số 0 ở đầu. Số điện thoại cũng không bao giờ đem cộng trừ, nên nó là chữ.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: ba(R`a = "2"
b = "3"
print(a + b)`, R`string a = "2";
string b = "3";
cout << a + b << endl;`, R`String a = "2";
String b = "3";
System.out.println(a + b);`),
      khac: ['5', '2 3', '2 + 3'],
      giai: 'Hai hộp đều chứa chữ. Cộng hai chuỗi chữ là nối chúng lại.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: ba(R`x = 7.9
print(int(x))`, R`double x = 7.9;
cout << (int) x << endl;`, R`double x = 7.9;
System.out.println((int) x);`),
      khac: ['8', '7.9', '79'],
      giai: 'Đổi sang `int` là cắt bỏ phần thập phân, không phải làm tròn.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: ba(R`x = 5
y = x
x = 9
print(x, y)`, R`int x = 5;
int y = x;
x = 9;
cout << x << " " << y << endl;`, R`int x = 5;
int y = x;
x = 9;
System.out.println(x + " " + y);`),
      khac: ['9 9', '5 5', '5 9'],
      giai: '`y` đã chép số 5 từ trước. Sau đó `x` đổi thành 9 thì `y` vẫn giữ 5.',
    },
    {
      k: 'dien',
      de: ba('Điền kiểu để phép cộng ra 8.0.', 'Điền kiểu dữ liệu cho đúng.', 'Điền kiểu dữ liệu cho đúng.'),
      code: ba(R`a = "5.5"
b = "2.5"
print(__(a) + __(b))`, R`__ ten = "Mai";
__ tuoi = 15;
cout << ten << " " << tuoi << endl;`, R`__ ten = "Mai";
__ tuoi = 15;
System.out.println(ten + " " + tuoi);`),
      o: ba(['float', 'float'], ['string', 'int'], ['String', 'int']),
      them: ba(['int', 'str'], ['char', 'bool'], ['char', 'boolean']),
      giai: ba('`int("5.5")` báo lỗi vì chuỗi có dấu chấm. Phải dùng `float`.', 'Tên là chữ nên dùng `string`, tuổi là số nguyên nên dùng `int`.', 'Tên là chữ nên dùng `String` (viết hoa chữ S), tuổi là số nguyên nên dùng `int`.'),
    },
    {
      k: 'loi',
      de: 'Chạm vào dòng sai.',
      code: ba(R`ten = "Hoa"
2lop = "10A"
print(ten)`, R`string ten = "Hoa";
int tuoi = "16";
cout << ten << endl;`, R`String ten = "Hoa";
int tuoi = "16";
System.out.println(ten);`),
      dong: 2,
      sua: ba('lop2 = "10A"', 'int tuoi = 16;', 'int tuoi = 16;'),
      giai: ba('Tên biến không được bắt đầu bằng chữ số.', '`"16"` nằm trong nháy nên là chữ, không cất vào hộp `int` được.', '`"16"` nằm trong nháy nên là chữ, không cất vào hộp `int` được.'),
    },
    {
      k: 'xep',
      de: 'Xếp để in ra 11: cất 10 vào hộp, thêm 1, rồi in.',
      code: ba(R`diem = 10
diem = diem + 1
print(diem)`, R`int diem = 10;
diem = diem + 1;
cout << diem << endl;`, R`int diem = 10;
diem = diem + 1;
System.out.println(diem);`),
      giai: 'Hộp phải có sẵn giá trị thì mới lấy ra cộng thêm được.',
    },
    {
      k: 'viet',
      de: 'Đọc một số thực, in ra phần nguyên của nó.',
      goiY: ba('Đọc bằng `float(input())`, rồi `int(...)`.', 'Đọc vào biến `double`, rồi `(int)`.', 'Đọc bằng `sc.nextDouble()`, rồi `(int)`.'),
      khung: ba('', '', R`Scanner sc = new Scanner(System.in);
`),
      mau: ba(R`x = float(input())
print(int(x))`, R`double x;
cin >> x;
cout << (int) x << endl;`, R`Scanner sc = new Scanner(System.in);
double x = sc.nextDouble();
System.out.println((int) x);`),
      thu: ['3.7\n', '10.01\n', '0.99\n'],
      giai: 'Phần nguyên là số còn lại sau khi cắt bỏ phần thập phân.',
    },
    {
      k: 'viet',
      de: 'Đọc hai số nguyên trên hai dòng. In chúng theo thứ tự ngược lại, mỗi số một dòng.',
      goiY: 'Cất vào hai biến `a`, `b` rồi in `b` trước.',
      khung: ba('', '', R`Scanner sc = new Scanner(System.in);
`),
      mau: ba(R`a = int(input())
b = int(input())
print(b)
print(a)`, R`int a, b;
cin >> a >> b;
cout << b << endl;
cout << a << endl;`, R`Scanner sc = new Scanner(System.in);
int a = sc.nextInt();
int b = sc.nextInt();
System.out.println(b);
System.out.println(a);`),
      thu: ['3\n8\n', '-2\n5\n'],
      giai: 'Vì mỗi số nằm trong một hộp riêng nên muốn lấy hộp nào trước cũng được.',
    },
  ],
}
