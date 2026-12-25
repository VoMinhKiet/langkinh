import { ba, docSo, inRa, KHUNG_NHAP, noi, R, type BaiHoc } from '../khoaHoc.ts'

/** Dựng một khối chọn: mỗi ngăn là [giá trị, chuỗi in ra], ngăn cuối là phần còn lại. */
const chonIn = (bien: string, ngan: readonly (readonly [string, string])[], conLai: string) =>
  ba(
    `match ${bien}:\n${ngan.map(([v, t]) => `    case ${v}:\n        print("${t}")`).join('\n')}\n    case _:\n        print("${conLai}")`,
    `switch (${bien}) {\n${ngan.map(([v, t]) => `    case ${v}: cout << "${t}" << endl; break;`).join('\n')}\n    default: cout << "${conLai}" << endl;\n}`,
    `switch (${bien}) {\n${ngan.map(([v, t]) => `    case ${v}: System.out.println("${t}"); break;`).join('\n')}\n    default: System.out.println("${conLai}");\n}`,
  )

export const BAI: BaiHoc = {
  id: 'switch-case',
  nho: {
    code: ba(R`match phim:
    case 1:
        print("Trà")
    case 2:
        print("Sữa")
    case _:
        print("Không có")`, R`switch (phim) {
    case 1: cout << "Tra"; break;
    case 2: cout << "Sua"; break;
    default: cout << "Khong co";
}`, R`switch (phim) {
    case 1: System.out.println("Trà"); break;
    case 2: System.out.println("Sữa"); break;
    default: System.out.println("Không có");
}`),
    chu: ba('Python gọi là `match`, có từ bản 3.10. `case _` nhận mọi thứ còn lại.', 'Quên `break` là máy chạy lọt xuống ngăn dưới.', 'Quên `break` là máy chạy lọt xuống ngăn dưới.'),
  },
  trongAI: 'Khi bạn ra lệnh cho trợ lý ảo, phần nghe hiểu do AI làm. Biết bạn muốn gì rồi thì một khối chọn sẽ gọi đúng việc: báo thức, gọi điện, mở nhạc.',
  hoc: [
    {
      ten: 'Nhiều ngăn, một giá trị',
      chu: ba('Khi chỉ so một biến với nhiều giá trị cụ thể, `match` dễ đọc hơn một dãy `elif`. Máy tới thẳng ngăn khớp rồi thoát ra.', 'Khi chỉ so một biến với nhiều giá trị cụ thể, `switch` dễ đọc hơn một dãy `else if`. Biến phải là số nguyên hoặc `char`.', 'Khi chỉ so một biến với nhiều giá trị cụ thể, `switch` dễ đọc hơn một dãy `else if`. Biến là số nguyên, `char` hoặc `String`.'),
      code: noi(ba('den = 2', 'int den = 2;', 'int den = 2;'), chonIn('den', [['1', 'Dung lai'], ['2', 'Di tiep']], 'Den hong')),
    },
    {
      ten: ba('case _ là ngăn còn lại', 'break để thoát ra', 'break để thoát ra'),
      chu: ba('`case _` đặt cuối cùng, nhận mọi giá trị không khớp ngăn nào. Python không cần `break`.', 'Hết một ngăn phải có `break`. Không có thì máy chạy luôn ngăn kế tiếp dù không khớp. `default` nhận mọi giá trị còn lại.', 'Hết một ngăn phải có `break`. Không có thì máy chạy luôn ngăn kế tiếp dù không khớp. `default` nhận mọi giá trị còn lại.'),
      code: ba('n = 9\nmatch n:\n    case 1:\n        print("một")\n    case _:\n        print("số khác")', 'int n = 1;\nswitch (n) {\n    case 1: cout << "mot" << endl;\n    case 2: cout << "hai" << endl; break;\n    case 3: cout << "ba" << endl;\n}', 'int n = 1;\nswitch (n) {\n    case 1: System.out.println("một");\n    case 2: System.out.println("hai"); break;\n    case 3: System.out.println("ba");\n}'),
    },
    {
      ten: 'Gộp nhiều giá trị',
      chu: ba('Dấu `|` nghĩa là hoặc: `case 7 | 8` nhận cả hai.', 'Viết hai `case` liền nhau, ngăn trên để trống, là chúng dùng chung một việc.', 'Viết hai `case` liền nhau, ngăn trên để trống, là chúng dùng chung một việc.'),
      code: ba('thu = 8\nmatch thu:\n    case 7 | 8:\n        print("Nghỉ")\n    case _:\n        print("Đi học")', 'int thu = 8;\nswitch (thu) {\n    case 7:\n    case 8: cout << "Nghi" << endl; break;\n    default: cout << "Di hoc" << endl;\n}', 'int thu = 8;\nswitch (thu) {\n    case 7:\n    case 8: System.out.println("Nghỉ"); break;\n    default: System.out.println("Đi học");\n}'),
    },
  ],
  moPhong: [
    { ten: 'Đi thẳng tới ngăn khớp', code: noi(docSo('mua'), chonIn('mua', [['1', 'Xuan'], ['2', 'Ha'], ['3', 'Thu'], ['4', 'Dong']], 'Khong co mua nay'), inRa('mua')), vao: '3\n' },
  ],
  that: {
    ten: 'Máy bán nước',
    boiCanh: 'Mỗi phím trên máy ứng với một món. Bấm phím không có món thì máy trả lại tiền.',
    canh: 'may-ban-nuoc',
    code: ba(R`phim = int(input())
match phim:
    case 1:
        mon = "Nuoc suoi"
        gia = 5
    case 2:
        mon = "Tra chanh"
        gia = 10
    case 3:
        mon = "Sua tuoi"
        gia = 12
    case _:
        mon = "Tra lai tien"
        gia = 0
print(mon, gia)`, R`int phim, gia;
cin >> phim;
string mon;
switch (phim) {
    case 1: mon = "Nuoc suoi"; gia = 5; break;
    case 2: mon = "Tra chanh"; gia = 10; break;
    case 3: mon = "Sua tuoi"; gia = 12; break;
    default: mon = "Tra lai tien"; gia = 0;
}
cout << mon << " " << gia << endl;`, R`Scanner sc = new Scanner(System.in);
int phim = sc.nextInt(), gia;
String mon;
switch (phim) {
    case 1: mon = "Nuoc suoi"; gia = 5; break;
    case 2: mon = "Tra chanh"; gia = 10; break;
    case 3: mon = "Sua tuoi"; gia = 12; break;
    default: mon = "Tra lai tien"; gia = 0;
}
System.out.println(mon + " " + gia);`),
    nut: [{ k: 'chon', ten: 'Bấm phím', md: '2', cac: [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']] }],
    thu: 'Phím 4 không có trong danh sách. Máy xử lý ở ngăn nào?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: noi(ba('n = 2', 'int n = 2;', 'int n = 2;'), chonIn('n', [['1', 'Do'], ['2', 'Vang'], ['3', 'Xanh']], 'Tat')),
      khac: ['Do', 'Vang\nXanh', 'Tat'],
      giai: '`n` bằng 2 nên máy vào đúng ngăn 2 rồi thoát.',
    },
    {
      k: 'doan',
      de: ba('Màn hình hiện gì?', 'Để ý chỗ thiếu `break`. Màn hình hiện gì?', 'Để ý chỗ thiếu `break`. Màn hình hiện gì?'),
      code: ba('n = 7\nmatch n:\n    case 1 | 2:\n        print("A")\n    case 6 | 7:\n        print("B")\n    case _:\n        print("C")', 'int n = 1;\nswitch (n) {\n    case 1: cout << "A";\n    case 2: cout << "B"; break;\n    default: cout << "C";\n}', 'int n = 1;\nswitch (n) {\n    case 1: System.out.print("A");\n    case 2: System.out.print("B"); break;\n    default: System.out.print("C");\n}'),
      khac: ba(['A', 'C', 'B\nC'], ['A', 'ABC', 'C'], ['A', 'ABC', 'C']),
      giai: ba('7 nằm trong nhóm `6 | 7`.', 'Vào ngăn 1, in A, không có `break` nên lọt xuống ngăn 2, in B rồi mới thoát.', 'Vào ngăn 1, in A, không có `break` nên lọt xuống ngăn 2, in B rồi mới thoát.'),
    },
    {
      k: 'dien',
      de: 'Điền từ khóa còn thiếu.',
      code: ba('n = 1\n__ n:\n    __ 1:\n        print("Một")\n    case _:\n        print("Khác")', 'int n = 1;\nswitch (n) {\n    __ 1: cout << "Mot" << endl; __;\n    default: cout << "Khac" << endl;\n}', 'int n = 1;\nswitch (n) {\n    __ 1: System.out.println("Một"); __;\n    default: System.out.println("Khác");\n}'),
      o: ba(['match', 'case'], ['case', 'break'], ['case', 'break']),
      them: ba(['if', 'else'], ['if', 'else'], ['if', 'else']),
      giai: ba('`match` nêu biến cần xét, `case` là từng ngăn.', '`case` mở một ngăn, `break` đóng ngăn lại.', '`case` mở một ngăn, `break` đóng ngăn lại.'),
    },
    {
      k: 'dien',
      de: 'Điền ngăn nhận mọi giá trị còn lại.',
      code: ba('huong = "X"\nmatch huong:\n    case "B":\n        print("Bắc")\n    case __:\n        print("Không rõ")', "char huong = 'X';\nswitch (huong) {\n    case 'B': cout << \"Bac\" << endl; break;\n    __: cout << \"Khong ro\" << endl;\n}", "char huong = 'X';\nswitch (huong) {\n    case 'B': System.out.println(\"Bắc\"); break;\n    __: System.out.println(\"Không rõ\");\n}"),
      o: ba(['_'], ['default'], ['default']),
      them: ba(['else', '*'], ['else', 'case'], ['else', 'case']),
      giai: ba('Dấu gạch dưới `_` nghĩa là "cái gì cũng được".', '`default` không có giá trị đi kèm.', '`default` không có giá trị đi kèm.'),
    },
    {
      k: 'loi',
      de: 'Chọn 1 phải in Bat, nhưng kết quả sai hoặc báo lỗi. Chạm vào dòng cần sửa.',
      code: ba('n = 1\nmatch n:\n    case 1\n        print("Bat")\n    case _:\n        print("Tat")', 'int n = 1;\nswitch (n) {\n    case 1: cout << "Bat" << endl;\n    default: cout << "Tat" << endl;\n}', 'int n = 1;\nswitch (n) {\n    case 1: System.out.println("Bat");\n    default: System.out.println("Tat");\n}'),
      dong: 3,
      sua: ba('    case 1:', '    case 1: cout << "Bat" << endl; break;', '    case 1: System.out.println("Bat"); break;'),
      giai: ba('Cuối mỗi `case` phải có dấu hai chấm.', 'Thiếu `break` nên in Bat xong máy in luôn Tat.', 'Thiếu `break` nên in Bat xong máy in luôn Tat.'),
    },
    {
      k: 'chon',
      de: 'Việc nào hợp với khối chọn theo giá trị nhất?',
      chon: ['Bấm phím 1 đến 5 để chọn món', 'Kiểm tra điểm từ 6.5 trở lên', 'Tìm số lớn nhất trong ba số', 'Kiểm tra tuổi nằm giữa 13 và 18'],
      giai: 'Khối chọn so sánh bằng với từng giá trị cụ thể. Khoảng giá trị thì dùng `if`.',
    },
    {
      k: 'xep',
      de: 'Xếp thành khối chọn hoàn chỉnh.',
      code: ba('n = 1\nmatch n:\n    case 1:\n        print("Lên")\n    case _:\n        print("Xuống")', 'int n = 1;\nswitch (n) {\n    case 1: cout << "Len" << endl; break;\n    default: cout << "Xuong" << endl;\n}', 'int n = 1;\nswitch (n) {\n    case 1: System.out.println("Lên"); break;\n    default: System.out.println("Xuống");\n}'),
      giai: 'Ngăn nhận phần còn lại đặt cuối cùng.',
    },
    {
      k: 'viet',
      de: 'Đọc số 1, 2 hoặc 3. In Do, Vang, Xanh tương ứng. Số khác thì in Sai.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('n'), chonIn('n', [['1', 'Do'], ['2', 'Vang'], ['3', 'Xanh']], 'Sai')),
      thu: ['1\n', '2\n', '3\n', '9\n'],
      giai: 'Viết bằng `if` cũng ra kết quả như vậy. Khối chọn chỉ giúp dễ đọc hơn.',
    },
    {
      k: 'viet',
      de: 'Đọc số tháng của năm thường (1 đến 12), in số ngày của tháng đó.',
      goiY: ba('Gộp các tháng 30 ngày: `case 4 | 6 | 9 | 11`.', 'Gộp các tháng 30 ngày: viết liền `case 4: case 6: case 9: case 11:`.', 'Gộp các tháng 30 ngày: viết liền `case 4: case 6: case 9: case 11:`.'),
      khung: KHUNG_NHAP,
      mau: noi(docSo('t'), ba('match t:\n    case 2:\n        n = 28\n    case 4 | 6 | 9 | 11:\n        n = 30\n    case _:\n        n = 31', 'int n;\nswitch (t) {\n    case 2: n = 28; break;\n    case 4: case 6: case 9: case 11: n = 30; break;\n    default: n = 31;\n}', 'int n;\nswitch (t) {\n    case 2: n = 28; break;\n    case 4: case 6: case 9: case 11: n = 30; break;\n    default: n = 31;\n}'), inRa('n')),
      thu: ['1\n', '2\n', '4\n', '11\n', '12\n'],
      giai: 'Bảy tháng có 31 ngày rơi vào ngăn còn lại, đỡ phải liệt kê.',
    },
    {
      k: 'viet',
      de: 'Máy tính nhỏ: đọc `a`, `b` và mã phép tính (1 cộng, 2 trừ, 3 nhân) trên ba dòng. In kết quả. Mã khác thì in 0.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('a', 'b', 'm'), ba('match m:\n    case 1:\n        kq = a + b\n    case 2:\n        kq = a - b\n    case 3:\n        kq = a * b\n    case _:\n        kq = 0', 'int kq;\nswitch (m) {\n    case 1: kq = a + b; break;\n    case 2: kq = a - b; break;\n    case 3: kq = a * b; break;\n    default: kq = 0;\n}', 'int kq;\nswitch (m) {\n    case 1: kq = a + b; break;\n    case 2: kq = a - b; break;\n    case 3: kq = a * b; break;\n    default: kq = 0;\n}'), inRa('kq')),
      thu: ['6\n4\n1\n', '6\n4\n2\n', '6\n4\n3\n', '6\n4\n7\n'],
      giai: 'Mỗi ngăn làm một phép tính, phần in viết một lần ở cuối.',
    },
  ],
}
