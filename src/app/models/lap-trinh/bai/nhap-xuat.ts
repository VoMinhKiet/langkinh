import { ba, R, type BaiHoc } from '../khoaHoc.ts'

export const BAI: BaiHoc = {
  id: 'nhap-xuat',
  nho: {
    code: ba(R`ten = input("Tên? ")
print("Chào", ten)`, R`string ten;
cin >> ten;
cout << "Chao " << ten << endl;`, R`Scanner sc = new Scanner(System.in);
String ten = sc.nextLine();
System.out.println("Chào " + ten);`),
    chu: ba('`input` là tai, `print` là miệng của chương trình.', '`cin >>` đưa dữ liệu vào, `cout <<` đưa dữ liệu ra. Mũi tên chỉ đúng chiều đi.', '`Scanner` là tai, `System.out.println` là miệng của chương trình.'),
  },
  trongAI: 'Bạn gõ câu hỏi cho chatbot là nhập, câu trả lời hiện ra là xuất. Phần ở giữa hai bước đó mới là phần máy tính toán.',
  hoc: [
    {
      ten: 'In ra màn hình',
      chu: ba('`print(...)` in mọi thứ trong ngoặc rồi xuống dòng. Chữ phải đặt trong nháy, dấu phẩy ngăn các phần và tự chèn một dấu cách.', '`cout <<` đẩy từng phần ra màn hình. Chữ đặt trong nháy kép, `endl` là xuống dòng, cuối câu lệnh có dấu `;`. Các bài C++ viết chữ không dấu vì nhiều máy Windows in chữ có dấu bị vỡ.', '`System.out.println(...)` in rồi xuống dòng, `print` thì không xuống dòng. Dấu `+` nối các phần lại. Mỗi câu lệnh kết thúc bằng dấu `;`.'),
      code: ba(R`print("Xin chào")
print("Tôi", 16, "tuổi")`, R`cout << "Xin chao" << endl;
cout << "Toi " << 16 << " tuoi" << endl;`, R`System.out.println("Xin chào");
System.out.println("Tôi " + 16 + " tuổi");`),
    },
    {
      ten: 'Đọc từ bàn phím',
      chu: ba('`input(...)` in lời nhắc, chờ gõ xong rồi trả về một chuỗi chữ. Cất chuỗi đó vào biến để dùng tiếp.', '`cin >> ten` chờ gõ rồi cất vào biến `ten`. Phải khai báo biến trước. `cin` dừng ở dấu cách, cả dòng thì dùng `getline(cin, ten)`.', 'Tạo một `Scanner` tên `sc`, rồi `sc.nextLine()` đọc cả dòng chữ, `sc.nextInt()` đọc số nguyên, `sc.nextDouble()` đọc số thực.'),
      code: ba(R`ten = input("Bạn tên gì? ")
print("Chào", ten)`, R`string ten;
cout << "Ban ten gi? ";
cin >> ten;
cout << "Chao " << ten << endl;`, R`Scanner sc = new Scanner(System.in);
System.out.print("Bạn tên gì? ");
String ten = sc.nextLine();
System.out.println("Chào " + ten);`),
      vao: 'Lan\n',
    },
    {
      ten: 'Đọc số',
      chu: ba('`input` luôn trả về chữ. Muốn tính toán thì bọc thêm `int(...)` cho số nguyên hoặc `float(...)` cho số thực.', 'Biến kiểu `int` thì `cin` tự đọc thành số nguyên, kiểu `double` thì đọc thành số thực. Đọc nhiều số liền nhau cũng được.', 'Đọc số bằng `nextInt()` rồi mới đọc chữ bằng `nextLine()` thì cần thêm một `sc.nextLine()` ở giữa để bỏ dấu xuống dòng còn sót.'),
      code: ba(R`tuoi = int(input("Tuổi? "))
print("Sang năm bạn", tuoi + 1, "tuổi")`, R`int a, b;
cin >> a >> b;
cout << "Tong: " << a + b << endl;`, R`Scanner sc = new Scanner(System.in);
int tuoi = sc.nextInt();
System.out.println("Sang năm bạn " + (tuoi + 1) + " tuổi");`),
      vao: '16\n4\n',
    },
  ],
  moPhong: [
    {
      ten: 'Máy hỏi tên và tuổi',
      code: ba(R`ten = input("Tên: ")
tuoi = int(input("Tuổi: "))
print("Chào", ten)
print("Sang năm", tuoi + 1, "tuổi")`, R`string ten;
int tuoi;
cout << "Ten: ";
cin >> ten;
cout << "Tuoi: ";
cin >> tuoi;
cout << "Chao " << ten << endl;
cout << "Sang nam " << tuoi + 1 << " tuoi" << endl;`, R`Scanner sc = new Scanner(System.in);
System.out.print("Tên: ");
String ten = sc.nextLine();
System.out.print("Tuổi: ");
int tuoi = sc.nextInt();
System.out.println("Chào " + ten);
System.out.println("Sang năm " + (tuoi + 1) + " tuổi");`),
      vao: 'Lan\n16\n',
    },
  ],
  that: {
    ten: 'Quầy trà sữa',
    boiCanh: 'Quầy cần biết tên khách và số ly, rồi gọi loa. Đổi tên và số ly ở dưới, xem loa đọc gì.',
    canh: 'quay-nuoc',
    code: ba(R`ten = input()
so_ly = int(input())
print("Mời bạn", ten)
print("nhận", so_ly, "ly trà sữa")`, R`string ten;
int soLy;
getline(cin, ten);
cin >> soLy;
cout << "Moi ban " << ten << endl;
cout << "nhan " << soLy << " ly tra sua" << endl;`, R`Scanner sc = new Scanner(System.in);
String ten = sc.nextLine();
int soLy = sc.nextInt();
System.out.println("Mời bạn " + ten);
System.out.println("nhận " + soLy + " ly trà sữa");`),
    nut: [
      { k: 'chu', ten: 'Tên khách', md: 'Lan', toiDa: 10 },
      { k: 'so', ten: 'Số ly', md: 2, tu: 1, den: 5, donVi: 'ly' },
    ],
    thu: 'Code không đổi mà loa đọc khác đi. Vì sao?',
  },
  tap: [
    {
      k: 'chon',
      de: 'Lệnh nào in ra màn hình chữ Xin chao?',
      chon: ba(['print("Xin chao")', 'print(Xin chao)', 'input("Xin chao")', 'cout << "Xin chao"'], ['cout << "Xin chao";', 'cin >> "Xin chao";', 'cout >> "Xin chao";', 'print("Xin chao")'], ['System.out.println("Xin chao");', 'system.out.println("Xin chao");', 'System.in.println("Xin chao");', 'print("Xin chao")']),
      giai: ba('Chữ phải nằm trong nháy. Thiếu nháy thì Python tưởng đó là tên biến.', '`cout` đi với `<<`, và câu lệnh kết thúc bằng `;`.', '`System` viết hoa chữ S, và câu lệnh kết thúc bằng `;`.'),
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: ba(R`print("2 + 3")
print(2 + 3)`, R`cout << "2 + 3" << endl;
cout << 2 + 3 << endl;`, R`System.out.println("2 + 3");
System.out.println(2 + 3);`),
      khac: ['5\n5', '2 + 3\n2 + 3', '5\n2 + 3'],
      giai: 'Trong nháy là chữ, in ra y nguyên. Ngoài nháy là phép tính, máy tính xong mới in.',
    },
    {
      k: 'doan',
      de: 'Người dùng gõ 7. Màn hình hiện số nào ở cuối?',
      code: ba(R`n = int(input())
print(n + 1)`, R`int n;
cin >> n;
cout << n + 1 << endl;`, R`Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
System.out.println(n + 1);`),
      vao: '7\n',
      khac: ['7', '71', 'n + 1'],
      giai: '`n` nhận số 7, rồi `n + 1` là 8.',
    },
    {
      k: 'dien',
      de: 'Điền để máy đọc tên rồi chào.',
      code: ba(R`ten = __()
__("Chào", ten)`, R`string ten;
__ >> ten;
__ << "Chao " << ten << endl;`, R`Scanner sc = new Scanner(System.in);
String ten = sc.__();
System.out.__("Chào " + ten);`),
      o: ba(['input', 'print'], ['cin', 'cout'], ['nextLine', 'println']),
      them: ba(['int', 'ten'], ['endl', 'ten'], ['nextInt', 'Scanner']),
      vao: 'Minh\n',
      giai: ba('Nghe trước bằng `input`, nói sau bằng `print`.', 'Dữ liệu vào dùng `cin`, dữ liệu ra dùng `cout`.', 'Đọc cả dòng chữ bằng `nextLine`, in bằng `println`.'),
    },
    {
      k: 'dien',
      de: 'Điền để đọc một số nguyên rồi in ra gấp đôi.',
      code: ba(R`n = __(input())
print(__ * 2)`, R`__ n;
cin >> n;
cout << __ * 2 << endl;`, R`Scanner sc = new Scanner(System.in);
int n = sc.__();
System.out.println(__ * 2);`),
      o: ba(['int', 'n'], ['int', 'n'], ['nextInt', 'n']),
      them: ba(['str', '"n"'], ['string', '"n"'], ['nextLine', '"n"']),
      vao: '21\n',
      giai: ba('Không có `int(...)` thì `n` là chữ, `"21" * 2` sẽ ra 2121.', 'Biến `int` thì `cin` đọc thành số. Để `"n"` trong nháy thì đó chỉ là một chữ cái.', '`nextInt` đọc số nguyên. Để `"n"` trong nháy thì đó chỉ là một chữ cái.'),
    },
    {
      k: 'loi',
      de: 'Chương trình báo lỗi. Chạm vào dòng sai.',
      code: ba(R`ten = input("Tên? ")
print("Chào, ten)
print("Hẹn gặp lại")`, R`string ten;
cin >> ten;
cout << "Chao " << ten << endl
cout << "Hen gap lai" << endl;`, R`Scanner sc = new Scanner(System.in);
String ten = sc.nextLine();
System.out.println("Chào " + ten)
System.out.println("Hẹn gặp lại");`),
      dong: ba(2, 3, 3),
      sua: ba('print("Chào", ten)', 'cout << "Chao " << ten << endl;', 'System.out.println("Chào " + ten);'),
      vao: 'An\n',
      giai: ba('Chuỗi mở nháy mà không đóng nháy.', 'Dòng 3 thiếu dấu `;` ở cuối.', 'Dòng 3 thiếu dấu `;` ở cuối.'),
    },
    {
      k: 'xep',
      de: 'Xếp các dòng để đọc hai số rồi in tổng.',
      code: ba(R`a = int(input())
b = int(input())
print(a + b)`, R`int a, b;
cin >> a >> b;
cout << a + b << endl;`, R`Scanner sc = new Scanner(System.in);
int a = sc.nextInt();
int b = sc.nextInt();
System.out.println(a + b);`),
      thua: ba(['print("a + b")'], ['cout << "a + b" << endl;'], ['System.out.println("a + b");']),
      vao: '4\n5\n',
      giai: 'Có đủ hai số rồi mới cộng được. Dòng có `"a + b"` trong nháy chỉ in ra chữ.',
    },
    {
      k: 'chon',
      de: 'Khi máy chạy tới lệnh đọc từ bàn phím thì chuyện gì xảy ra?',
      chon: ['Máy dừng lại chờ tới khi bạn gõ xong và nhấn Enter', 'Máy tự nghĩ ra một giá trị', 'Máy bỏ qua dòng đó', 'Máy đọc chữ đang có trên màn hình'],
      giai: 'Lệnh nhập làm chương trình đứng chờ. Gõ xong và nhấn Enter thì mới chạy tiếp dòng dưới.',
    },
    {
      k: 'viet',
      de: 'Đọc một số nguyên, in ra số liền sau nó.',
      goiY: 'Số liền sau của `n` là `n + 1`.',
      khung: ba('', '', R`Scanner sc = new Scanner(System.in);
`),
      mau: ba(R`n = int(input())
print(n + 1)`, R`int n;
cin >> n;
cout << n + 1 << endl;`, R`Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
System.out.println(n + 1);`),
      thu: ['5\n', '99\n', '-1\n'],
      giai: 'Ba bước quen thuộc của mọi chương trình: nhập, tính, xuất.',
    },
    {
      k: 'viet',
      de: 'Đọc tên ở dòng đầu, năm sinh ở dòng sau. In tên ở dòng 1, tuổi năm 2027 ở dòng 2.',
      goiY: 'Tuổi bằng 2027 trừ năm sinh.',
      khung: ba('', '', R`Scanner sc = new Scanner(System.in);
`),
      mau: ba(R`ten = input()
nam = int(input())
print(ten)
print(2027 - nam)`, R`string ten;
int nam;
getline(cin, ten);
cin >> nam;
cout << ten << endl;
cout << 2027 - nam << endl;`, R`Scanner sc = new Scanner(System.in);
String ten = sc.nextLine();
int nam = sc.nextInt();
System.out.println(ten);
System.out.println(2027 - nam);`),
      thu: ['An\n2010\n', 'Mai\n2012\n'],
      giai: 'Tên là chữ nên để nguyên, năm sinh phải đọc thành số thì mới trừ được.',
    },
  ],
}
