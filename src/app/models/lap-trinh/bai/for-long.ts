import { ba, docSo, inRa, khoi, KHUNG_NHAP, lenh, noi, R, type Ba, type BaiHoc } from '../khoaHoc.ts'

const f = (py: string, c: string, than: Ba<string>) => khoi(`for ${py}`, `for (${c})`, than)
const IN = (x: string) => ba(`print("${x}", end="")`, `cout << "${x}";`, `System.out.print("${x}");`)
const XUONG = ba('print()', 'cout << endl;', 'System.out.println();')

export const BAI: BaiHoc = {
  id: 'for-long',
  nho: {
    code: ba(R`for i in range(3):        # hàng
    for j in range(4):    # cột
        print("*", end="")
    print()               # xuống hàng`, R`for (int i = 0; i < 3; i++) {       // hang
    for (int j = 0; j < 4; j++) {   // cot
        cout << "*";
    }
    cout << endl;   // xuong hang
}`, R`for (int i = 0; i < 3; i++) {       // hàng
    for (int j = 0; j < 4; j++) {   // cột
        System.out.print("*");
    }
    System.out.println();   // xuống hàng
}`),
    chu: 'Vòng ngoài nhích một nấc thì vòng trong chạy hết một lượt, như kim giờ và kim phút.',
  },
  trongAI: 'Một tấm ảnh là các hàng và cột điểm màu. AI nhìn ảnh bằng hai vòng `for` lồng nhau, đi qua từng điểm một.',
  hoc: [
    {
      ten: 'Vòng lặp nằm trong vòng lặp',
      chu: 'Mỗi lần vòng ngoài chạy, vòng trong bắt đầu lại từ đầu và chạy hết. Ngoài 3 lần, trong 4 lần thì tổng cộng là 3 × 4 = 12 lần.',
      code: f('i in range(1, 3)', 'int i = 1; i <= 2; i++', f('j in range(1, 4)', 'int j = 1; j <= 3; j++', inRa('i', 'j'))),
    },
    {
      ten: 'Vẽ hình chữ nhật bằng dấu sao',
      chu: 'Vòng trong in các dấu trên một hàng, chưa xuống dòng. Hết vòng trong mới xuống dòng một lần.',
      code: f('i in range(3)', 'int i = 0; i < 3; i++', noi(f('j in range(5)', 'int j = 0; j < 5; j++', IN('*')), XUONG)),
    },
    {
      ten: 'Vòng trong phụ thuộc vòng ngoài',
      chu: 'Cho `j` chạy tới `i` thì hàng 1 có 1 dấu, hàng 2 có 2 dấu, tạo thành tam giác.',
      code: f('i in range(1, 5)', 'int i = 1; i <= 4; i++', noi(f('j in range(i)', 'int j = 0; j < i; j++', IN('*')), XUONG)),
    },
  ],
  moPhong: [{ ten: 'Hai hàng, ba cột', code: f('i in range(2)', 'int i = 0; i < 2; i++', noi(f('j in range(3)', 'int j = 0; j < 3; j++', IN('*')), XUONG)) }],
  that: {
    ten: 'Sắp ghế rạp phim',
    boiCanh: 'Ghế xếp theo hàng và cột. Hàng cuối là ghế đôi, ghi chữ D, các hàng khác là ghế thường, ghi chữ T.',
    canh: 'ghe-rap',
    code: ba(R`hang = int(input())
cot = int(input())
for i in range(1, hang + 1):
    for j in range(1, cot + 1):
        if i == hang:
            print("D", end="")
        else:
            print("T", end="")
    print()`, R`int hang, cot;
cin >> hang >> cot;
for (int i = 1; i <= hang; i++) {
    for (int j = 1; j <= cot; j++) {
        if (i == hang) {
            cout << "D";
        } else {
            cout << "T";
        }
    }
    cout << endl;
}`, R`Scanner sc = new Scanner(System.in);
int hang = sc.nextInt();
int cot = sc.nextInt();
for (int i = 1; i <= hang; i++) {
    for (int j = 1; j <= cot; j++) {
        if (i == hang) {
            System.out.print("D");
        } else {
            System.out.print("T");
        }
    }
    System.out.println();
}`),
    nut: [
      { k: 'so', ten: 'Số hàng', md: 3, tu: 1, den: 5, donVi: 'hàng' },
      { k: 'so', ten: 'Ghế mỗi hàng', md: 6, tu: 2, den: 8, donVi: 'ghế' },
    ],
    thu: 'Ghế được đặt theo thứ tự nào: hết một hàng rồi sang hàng khác, hay hết một cột?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Lệnh ở trong cùng chạy bao nhiêu lần?',
      code: noi(lenh('dem = 0', 'int dem = 0;'), f('i in range(4)', 'int i = 0; i < 4; i++', f('j in range(5)', 'int j = 0; j < 5; j++', lenh('dem += 1', 'dem++;'))), inRa('dem')),
      khac: ['9', '5', '16'],
      giai: 'Mỗi lần trong bốn lần ngoài, vòng trong chạy năm lần: 4 × 5 = 20.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: f('i in range(1, 4)', 'int i = 1; i <= 3; i++', noi(f('j in range(i)', 'int j = 0; j < i; j++', IN('*')), XUONG)),
      khac: ['***\n***\n***', '***\n**\n*', '*\n*\n*'],
      giai: 'Hàng thứ `i` có `i` dấu sao.',
    },
    {
      k: 'chon',
      de: 'Lệnh xuống dòng nên đặt ở đâu để vẽ được hình chữ nhật?',
      chon: ['Trong vòng ngoài, sau vòng trong', 'Trong vòng trong', 'Trước cả hai vòng lặp', 'Sau cả hai vòng lặp'],
      giai: 'Mỗi hàng xuống dòng một lần. Đặt trong vòng trong thì mỗi dấu nằm riêng một dòng.',
    },
    {
      k: 'dien',
      de: 'Điền để vẽ hình 2 hàng, 4 cột.',
      code: f('i in range(__)', 'int i = 0; i < __; i++', noi(f('j in range(__)', 'int j = 0; j < __; j++', IN('#')), XUONG)),
      o: ['2', '4'],
      them: ['8', '3'],
      giai: 'Vòng ngoài đếm hàng, vòng trong đếm cột.',
    },
    {
      k: 'dien',
      de: 'Điền để tính tổng `i × j` với `i` từ 1 đến 2, `j` từ 1 đến 3.',
      code: noi(lenh('s = 0', 'int s = 0;'), f('i in range(1, 3)', 'int i = 1; i <= 2; i++', f('j in range(1, 4)', 'int j = 1; j <= 3; j++', lenh('s += __ * __', 's += __ * __;'))), inRa('s')),
      o: ['i', 'j'],
      them: ['s', '2'],
      giai: 'Với `i` là 1: 1 + 2 + 3. Với `i` là 2: 2 + 4 + 6. Tổng là 18.',
    },
    {
      k: 'loi',
      de: 'Phải ra 6 lần nhưng máy chạy mãi hoặc đếm sai. Chạm vào dòng sai.',
      code: ba('dem = 0\nfor i in range(2):\n    for j in range(i):\n        dem += 1\nprint(dem)', 'int dem = 0;\nfor (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 3; i++) {\n        dem++;\n    }\n}\ncout << dem << endl;', 'int dem = 0;\nfor (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 3; i++) {\n        dem++;\n    }\n}\nSystem.out.println(dem);'),
      dong: 3,
      sua: ba('    for j in range(3):', '    for (int j = 0; j < 3; j++) {', '    for (int j = 0; j < 3; j++) {'),
      giai: ba('Vòng trong phải chạy 3 lần cố định, không phụ thuộc `i`.', 'Vòng trong tăng nhầm `i`, nên `j` mãi là 0 và không bao giờ dừng.', 'Vòng trong tăng nhầm `i`, nên `j` mãi là 0 và không bao giờ dừng.'),
    },
    {
      k: 'xep',
      de: 'Xếp để vẽ hình vuông 3 × 3.',
      code: f('i in range(3)', 'int i = 0; i < 3; i++', noi(f('j in range(3)', 'int j = 0; j < 3; j++', IN('*')), XUONG)),
      giai: 'Vòng ngoài mở trước, đóng sau. Xuống dòng nằm giữa hai lần đóng.',
    },
    {
      k: 'viet',
      de: 'Đọc số hàng và số cột trên hai dòng, vẽ hình chữ nhật bằng dấu `*`.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('h', 'c'), f('i in range(h)', 'int i = 0; i < h; i++', noi(f('j in range(c)', 'int j = 0; j < c; j++', IN('*')), XUONG))),
      thu: ['2\n5\n', '3\n3\n', '1\n1\n'],
      giai: ba('Trong Python viết `print("*" * c)` cũng được, nhưng hai vòng lặp thì làm được nhiều hình hơn.', 'Hai vòng lặp là khuôn chung, đổi điều kiện vòng trong sẽ ra hình khác.', 'Hai vòng lặp là khuôn chung, đổi điều kiện vòng trong sẽ ra hình khác.'),
    },
    {
      k: 'viet',
      de: 'Đọc `n`, vẽ tam giác ngược: hàng đầu `n` dấu `*`, mỗi hàng bớt một dấu, hàng cuối còn một.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('n'), f('i in range(n, 0, -1)', 'int i = n; i > 0; i--', noi(f('j in range(i)', 'int j = 0; j < i; j++', IN('*')), XUONG))),
      thu: ['4\n', '1\n', '6\n'],
      giai: 'Cho vòng ngoài đếm lùi, vòng trong vẫn in `i` dấu.',
    },
    {
      k: 'viet',
      de: 'Đọc `n`. Đếm số cặp (i, j) với i và j từ 1 đến `n` mà `i + j` chia hết cho 5.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('n'), lenh('dem = 0', 'int dem = 0;'), f('i in range(1, n + 1)', 'int i = 1; i <= n; i++', f('j in range(1, n + 1)', 'int j = 1; j <= n; j++', khoi('if (i + j) % 5 == 0', 'if ((i + j) % 5 == 0)', lenh('dem += 1', 'dem++;')))), inRa('dem')),
      thu: ['4\n', '10\n', '2\n'],
      giai: 'Hai vòng lặp lồng nhau thử hết mọi cặp. Cách này gọi là vét cạn.',
    },
  ],
}
