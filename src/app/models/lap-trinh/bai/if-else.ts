import { ba, docSo, inRa, KHUNG_NHAP, noi, R, type BaiHoc } from '../khoaHoc.ts'

export const BAI: BaiHoc = {
  id: 'if-else',
  nho: {
    code: ba(R`if diem >= 8:
    print("Giỏi")
elif diem >= 5:
    print("Đạt")
else:
    print("Cố lên")`, R`if (diem >= 8) {
    cout << "Gioi";
} else if (diem >= 5) {
    cout << "Dat";
} else {
    cout << "Co len";
}`, R`if (diem >= 8) {
    System.out.println("Giỏi");
} else if (diem >= 5) {
    System.out.println("Đạt");
} else {
    System.out.println("Cố lên");
}`),
    chu: ba('Có dấu `:` ở cuối và thụt vào 4 dấu cách.', 'Điều kiện trong ngoặc tròn, việc cần làm trong ngoặc nhọn.', 'Điều kiện trong ngoặc tròn, việc cần làm trong ngoặc nhọn.'),
  },
  trongAI: 'AI đời đầu là hàng nghìn câu "nếu thì" do người viết. AI bây giờ tự tìm ra ranh giới từ dữ liệu, nhưng cuối cùng vẫn phải rẽ nhánh.',
  hoc: [
    {
      ten: 'if: đúng mới làm',
      chu: ba('Máy hỏi điều kiện sau `if`. Đúng thì chạy phần thụt vào, sai thì bỏ qua. Dòng không thụt vào nằm ngoài `if`, lúc nào cũng chạy.', 'Máy hỏi điều kiện trong ngoặc tròn. Đúng thì chạy phần trong `{ }`, sai thì bỏ qua. Dòng nằm sau `}` lúc nào cũng chạy.', 'Máy hỏi điều kiện trong ngoặc tròn. Đúng thì chạy phần trong `{ }`, sai thì bỏ qua. Dòng nằm sau `}` lúc nào cũng chạy.'),
      code: ba('nhiet = 38\nif nhiet > 35:\n    print("Nóng quá")\nprint("Xong")', 'int nhiet = 38;\nif (nhiet > 35) {\n    cout << "Nong qua" << endl;\n}\ncout << "Xong" << endl;', 'int nhiet = 38;\nif (nhiet > 35) {\n    System.out.println("Nóng quá");\n}\nSystem.out.println("Xong");'),
    },
    {
      ten: 'else: còn lại thì làm việc này',
      chu: '`else` không có điều kiện. Nó nhận mọi trường hợp mà `if` bỏ qua, nên luôn có đúng một nhánh được chạy.',
      code: ba('n = 7\nif n % 2 == 0:\n    print("chẵn")\nelse:\n    print("lẻ")', 'int n = 7;\nif (n % 2 == 0) {\n    cout << "chan" << endl;\n} else {\n    cout << "le" << endl;\n}', 'int n = 7;\nif (n % 2 == 0) {\n    System.out.println("chẵn");\n} else {\n    System.out.println("lẻ");\n}'),
    },
    {
      ten: ba('elif: nhiều ngã rẽ', 'else if: nhiều ngã rẽ', 'else if: nhiều ngã rẽ'),
      chu: 'Máy hỏi từ trên xuống và dừng ở nhánh đúng đầu tiên. Vì vậy điều kiện khó hơn phải đặt trước.',
      code: ba('diem = 9\nif diem >= 8:\n    print("Giỏi")\nelif diem >= 5:\n    print("Đạt")\nelse:\n    print("Cố lên")', 'int diem = 9;\nif (diem >= 8) {\n    cout << "Gioi" << endl;\n} else if (diem >= 5) {\n    cout << "Dat" << endl;\n} else {\n    cout << "Co len" << endl;\n}', 'int diem = 9;\nif (diem >= 8) {\n    System.out.println("Giỏi");\n} else if (diem >= 5) {\n    System.out.println("Đạt");\n} else {\n    System.out.println("Cố lên");\n}'),
    },
  ],
  moPhong: [
    {
      ten: 'Tìm số lớn hơn',
      code: noi(docSo('a', 'b'), ba('if a > b:\n    lon = a\nelse:\n    lon = b', 'int lon;\nif (a > b) {\n    lon = a;\n} else {\n    lon = b;\n}', 'int lon;\nif (a > b) {\n    lon = a;\n} else {\n    lon = b;\n}'), inRa('lon')),
      vao: '4\n9\n',
    },
    {
      ten: 'Xếp loại điểm',
      code: ba('diem = 6\nif diem >= 8:\n    loai = "A"\nelif diem >= 5:\n    loai = "B"\nelse:\n    loai = "C"\nprint(loai)', "int diem = 6;\nchar loai;\nif (diem >= 8) {\n    loai = 'A';\n} else if (diem >= 5) {\n    loai = 'B';\n} else {\n    loai = 'C';\n}\ncout << loai << endl;", "int diem = 6;\nchar loai;\nif (diem >= 8) {\n    loai = 'A';\n} else if (diem >= 5) {\n    loai = 'B';\n} else {\n    loai = 'C';\n}\nSystem.out.println(loai);"),
    },
  ],
  that: {
    ten: 'Vườn tự tưới',
    boiCanh: 'Cảm biến đo độ ẩm đất. Đất khô thì bật vòi, đất úng thì mở rãnh thoát, còn lại để yên.',
    canh: 'tuoi-cay',
    code: ba(R`do_am = int(input())
if do_am < 40:
    viec = "tuoi"
elif do_am > 80:
    viec = "thoat nuoc"
else:
    viec = "de yen"
print(viec)`, R`int doAm;
cin >> doAm;
string viec;
if (doAm < 40) {
    viec = "tuoi";
} else if (doAm > 80) {
    viec = "thoat nuoc";
} else {
    viec = "de yen";
}
cout << viec << endl;`, R`Scanner sc = new Scanner(System.in);
int doAm = sc.nextInt();
String viec;
if (doAm < 40) {
    viec = "tuoi";
} else if (doAm > 80) {
    viec = "thoat nuoc";
} else {
    viec = "de yen";
}
System.out.println(viec);`),
    nut: [{ k: 'so', ten: 'Độ ẩm đất', md: 25, tu: 0, den: 100, buoc: 5, donVi: '%' }],
    thu: 'Để đúng 40 thì vòi có mở không? Vì sao?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: ba('x = 3\nif x > 5:\n    print("A")\nprint("B")', 'int x = 3;\nif (x > 5) {\n    cout << "A" << endl;\n}\ncout << "B" << endl;', 'int x = 3;\nif (x > 5) {\n    System.out.println("A");\n}\nSystem.out.println("B");'),
      khac: ['A', 'A\nB', 'Không hiện gì'],
      giai: 'Điều kiện sai nên bỏ qua A. Dòng in B nằm ngoài `if` nên vẫn chạy.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: ba('d = 9\nif d >= 5:\n    print("Đạt")\nelif d >= 8:\n    print("Giỏi")\nelse:\n    print("Thi lại")', 'int d = 9;\nif (d >= 5) {\n    cout << "Dat" << endl;\n} else if (d >= 8) {\n    cout << "Gioi" << endl;\n} else {\n    cout << "Thi lai" << endl;\n}', 'int d = 9;\nif (d >= 5) {\n    System.out.println("Đạt");\n} else if (d >= 8) {\n    System.out.println("Giỏi");\n} else {\n    System.out.println("Thi lại");\n}'),
      khac: ba(['Giỏi', 'Đạt\nGiỏi', 'Thi lại'], ['Gioi', 'Dat\nGioi', 'Thi lai'], ['Giỏi', 'Đạt\nGiỏi', 'Thi lại']),
      giai: '9 đã thỏa điều kiện đầu tiên nên máy dừng ở đó. Muốn đúng thì phải hỏi mức 8 trước.',
    },
    {
      k: 'dien',
      de: 'Điền để in trị tuyệt đối của `n`.',
      code: noi(docSo('n'), ba('if n __ 0:\n    n = __\nprint(n)', 'if (n __ 0) {\n    n = __;\n}\ncout << n << endl;', 'if (n __ 0) {\n    n = __;\n}\nSystem.out.println(n);')),
      o: ['<', '-n'],
      them: ['>', '0'],
      vao: '-6\n',
      giai: 'Chỉ số âm mới cần đổi dấu. Số dương và số 0 để nguyên.',
    },
    {
      k: 'dien',
      de: 'Dưới 12 tuổi thì vé 20 nghìn, còn lại 40 nghìn. Điền cho đúng.',
      code: ba('tuoi = 10\n__ tuoi < 12:\n    ve = 20\n__:\n    ve = 40\nprint(ve)', 'int tuoi = 10, ve;\n__ (tuoi < 12) {\n    ve = 20;\n} __ {\n    ve = 40;\n}\ncout << ve << endl;', 'int tuoi = 10, ve;\n__ (tuoi < 12) {\n    ve = 20;\n} __ {\n    ve = 40;\n}\nSystem.out.println(ve);'),
      o: ['if', 'else'],
      them: ba(['elif', 'and'], ['else if', 'while'], ['else if', 'while']),
      giai: '"Còn lại" chính là `else`, không cần viết thêm điều kiện.',
    },
    {
      k: 'loi',
      de: 'Chạm vào dòng làm chương trình báo lỗi.',
      code: ba('n = 5\nif n > 0\n    print("dương")', 'int n = 5;\nif n > 0 {\n    cout << "duong" << endl;\n}', 'int n = 5;\nif n > 0 {\n    System.out.println("dương");\n}'),
      dong: 2,
      sua: ba('if n > 0:', 'if (n > 0) {', 'if (n > 0) {'),
      giai: ba('Cuối dòng `if` phải có dấu hai chấm.', 'Điều kiện phải nằm trong ngoặc tròn.', 'Điều kiện phải nằm trong ngoặc tròn.'),
    },
    {
      k: 'xep',
      de: ba('Xếp thành chương trình xét số dương hay không. Nhớ kéo cả thụt đầu dòng.', 'Xếp thành chương trình xét số dương hay không.', 'Xếp thành chương trình xét số dương hay không.'),
      code: ba('n = 5\nif n > 0:\n    print("dương")\nelse:\n    print("không dương")', 'int n = 5;\nif (n > 0) {\n    cout << "duong" << endl;\n} else {\n    cout << "khong duong" << endl;\n}', 'int n = 5;\nif (n > 0) {\n    System.out.println("dương");\n} else {\n    System.out.println("không dương");\n}'),
      giai: '`else` luôn đi sau `if` của nó, không đứng một mình được.',
    },
    {
      k: 'chon',
      de: 'Trong một chuỗi if, else if, else, có bao nhiêu nhánh được chạy?',
      chon: ['Đúng một nhánh', 'Mọi nhánh có điều kiện đúng', 'Ít nhất hai nhánh', 'Không nhánh nào khi tất cả điều kiện sai'],
      giai: 'Máy dừng ở nhánh đúng đầu tiên. Nếu không nhánh nào đúng thì chạy `else`.',
    },
    {
      k: 'viet',
      de: 'Đọc một số nguyên. In chan nếu số đó chẵn, le nếu số đó lẻ.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('n'), ba('if n % 2 == 0:\n    print("chan")\nelse:\n    print("le")', 'if (n % 2 == 0) {\n    cout << "chan" << endl;\n} else {\n    cout << "le" << endl;\n}', 'if (n % 2 == 0) {\n    System.out.println("chan");\n} else {\n    System.out.println("le");\n}')),
      thu: ['4\n', '9\n', '0\n'],
      giai: 'Số 0 chia 2 dư 0 nên là số chẵn.',
    },
    {
      k: 'viet',
      de: 'Đọc ba số nguyên trên ba dòng, in số lớn nhất.',
      goiY: 'Coi số đầu là lớn nhất, rồi so lần lượt với hai số còn lại.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('a', 'b', 'c'), ba('lon = a\nif b > lon:\n    lon = b\nif c > lon:\n    lon = c', 'int lon = a;\nif (b > lon) lon = b;\nif (c > lon) lon = c;', 'int lon = a;\nif (b > lon) lon = b;\nif (c > lon) lon = c;'), inRa('lon')),
      thu: ['3\n9\n5\n', '8\n1\n2\n', '-5\n-9\n-1\n', '4\n4\n4\n'],
      giai: 'Cách này dùng lại được cho cả 100 số, chỉ cần thêm vòng lặp.',
    },
    {
      k: 'viet',
      de: 'Điện: 50 số đầu giá 2 nghìn một số, từ số 51 trở đi giá 3 nghìn. Đọc số điện đã dùng, in số tiền (nghìn đồng).',
      goiY: 'Dùng quá 50 số thì tiền là `50 * 2 + (n - 50) * 3`.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('n'), ba('if n <= 50:\n    tien = n * 2\nelse:\n    tien = 50 * 2 + (n - 50) * 3', 'int tien;\nif (n <= 50) {\n    tien = n * 2;\n} else {\n    tien = 50 * 2 + (n - 50) * 3;\n}', 'int tien;\nif (n <= 50) {\n    tien = n * 2;\n} else {\n    tien = 50 * 2 + (n - 50) * 3;\n}'), inRa('tien')),
      thu: ['30\n', '50\n', '80\n'],
      giai: 'Chỉ phần vượt quá 50 mới tính giá cao. Đây là cách tính tiền điện bậc thang, số tiền trong bài là ví dụ.',
    },
  ],
}
