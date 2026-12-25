import { ba, docSo, inRa, khoi, KHUNG_NHAP, lenh, noi, R, type BaiHoc } from '../khoaHoc.ts'

const f = (py: string, c: string, than: ReturnType<typeof ba<string>>) => khoi(`for ${py}`, `for (${c})`, than)
const TONG = noi(lenh('tong = 0', 'int tong = 0;'), f('i in range(1, 6)', 'int i = 1; i <= 5; i++', lenh('tong += i', 'tong += i;')), inRa('tong'))

export const BAI: BaiHoc = {
  id: 'for',
  nho: {
    code: ba(R`for i in range(5):
    print(i)   # 0 1 2 3 4

range(1, 6)      # 1 2 3 4 5
range(0, 10, 2)  # 0 2 4 6 8`, R`for (int i = 0; i < 5; i++) {
    cout << i << " ";   // 0 1 2 3 4
}
// (bat dau; dieu kien; buoc nhay)`, R`for (int i = 0; i < 5; i++) {
    System.out.println(i);   // 0 1 2 3 4
}
// (bắt đầu; điều kiện; bước nhảy)`),
    chu: ba('`range(a, b)` lấy `a` nhưng không lấy `b`.', 'Đọc là: bắt đầu từ đâu, còn đúng thì chạy, mỗi vòng nhảy bao nhiêu.', 'Đọc là: bắt đầu từ đâu, còn đúng thì chạy, mỗi vòng nhảy bao nhiêu.'),
  },
  trongAI: 'AI đọc hết một triệu tấm ảnh bằng đúng một vòng `for`: lấy ảnh thứ `i`, học, sang ảnh kế tiếp.',
  hoc: [
    {
      ten: 'Biết trước số lần thì dùng for',
      chu: ba('`for i in range(3)` chạy 3 lần, `i` lần lượt là 0, 1, 2. Máy đếm từ 0.', '`for (int i = 0; i < 3; i++)` chạy 3 lần, `i` lần lượt là 0, 1, 2.', '`for (int i = 0; i < 3; i++)` chạy 3 lần, `i` lần lượt là 0, 1, 2.'),
      code: f('i in range(3)', 'int i = 0; i < 3; i++', inRa('i')),
    },
    {
      ten: 'Bắt đầu, kết thúc, bước nhảy',
      chu: ba('`range(bắt đầu, kết thúc, bước)`. Số kết thúc không được lấy. Bước âm thì đếm lùi.', 'Đổi `i++` thành `i += 2` để nhảy hai, thành `i--` để đếm lùi.', 'Đổi `i++` thành `i += 2` để nhảy hai, thành `i--` để đếm lùi.'),
      code: noi(f('i in range(2, 9, 2)', 'int i = 2; i < 9; i += 2', inRa('i')), f('i in range(3, 0, -1)', 'int i = 3; i > 0; i--', inRa('i'))),
    },
    {
      ten: 'Cộng dồn và đếm',
      chu: 'Đặt một hộp bằng 0 trước vòng lặp, mỗi vòng thêm vào đó. Muốn đếm có điều kiện thì đặt `if` trong thân.',
      code: noi(lenh('dem = 0', 'int dem = 0;'), f('i in range(1, 11)', 'int i = 1; i <= 10; i++', khoi('if i % 3 == 0', 'if (i % 3 == 0)', lenh('dem += 1', 'dem++;'))), inRa('dem')),
    },
  ],
  moPhong: [
    { ten: 'Tổng 1 + 2 + 3 + 4 + 5', code: TONG },
    { ten: 'Đếm số chẵn từ 1 đến 6', code: noi(lenh('dem = 0', 'int dem = 0;'), f('i in range(1, 7)', 'int i = 1; i <= 6; i++', khoi('if i % 2 == 0', 'if (i % 2 == 0)', lenh('dem += 1', 'dem++;'))), inRa('dem')) },
  ],
  that: {
    ten: 'Xâu vòng tay',
    boiCanh: 'Xâu từng hạt một. Cứ mỗi nhịp thì hạt cuối nhịp là hạt đỏ, các hạt khác màu vàng.',
    canh: 'xau-hat',
    code: ba(R`so_hat = int(input())
nhip = int(input())
do = 0
for i in range(1, so_hat + 1):
    if i % nhip == 0:
        print("Do")
        do += 1
    else:
        print("Vang")
print(do)`, R`int soHat, nhip, hatDo = 0;
cin >> soHat >> nhip;
for (int i = 1; i <= soHat; i++) {
    if (i % nhip == 0) {
        cout << "Do" << endl;
        hatDo++;
    } else {
        cout << "Vang" << endl;
    }
}
cout << hatDo << endl;`, R`Scanner sc = new Scanner(System.in);
int soHat = sc.nextInt();
int nhip = sc.nextInt();
int hatDo = 0;
for (int i = 1; i <= soHat; i++) {
    if (i % nhip == 0) {
        System.out.println("Do");
        hatDo++;
    } else {
        System.out.println("Vang");
    }
}
System.out.println(hatDo);`),
    nut: [
      { k: 'so', ten: 'Số hạt', md: 12, tu: 3, den: 20, donVi: 'hạt' },
      { k: 'so', ten: 'Nhịp', md: 3, tu: 1, den: 6 },
    ],
    thu: 'Đặt nhịp bằng 1 thì vòng tay có màu gì? Phép `i % 1` ra bao nhiêu?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: noi(lenh('s = 0', 'int s = 0;'), f('i in range(1, 5)', 'int i = 1; i < 5; i++', lenh('s += i', 's += i;')), inRa('s')),
      khac: ['15', '4', '5'],
      giai: '`i` là 1, 2, 3, 4, không có số 5. Tổng là 10.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: f('i in range(0, 6, 2)', 'int i = 0; i < 6; i += 2', ba('print(i, end=" ")', 'cout << i << " ";', 'System.out.print(i + " ");')),
      khac: ['0 2 4 6', '2 4 6', '0 1 2 3 4 5'],
      giai: 'Bắt đầu từ 0, nhảy hai, dừng trước số 6.',
    },
    {
      k: 'chon',
      de: 'Muốn lặp đúng 10 lần thì viết dòng nào?',
      chon: ba(['for i in range(10):', 'for i in range(1, 10):', 'for i in range(0, 10, 2):', 'for i in 10:'], ['for (int i = 0; i < 10; i++)', 'for (int i = 1; i < 10; i++)', 'for (int i = 0; i <= 10; i++)', 'for (int i = 10; i < 0; i++)'], ['for (int i = 0; i < 10; i++)', 'for (int i = 1; i < 10; i++)', 'for (int i = 0; i <= 10; i++)', 'for (int i = 10; i < 0; i++)']),
      giai: ba('`range(1, 10)` chỉ có 9 số, từ 1 đến 9.', 'Từ 0 đến 9 là 10 số. Bắt đầu từ 1 mà dùng `<` thì chỉ có 9.', 'Từ 0 đến 9 là 10 số. Bắt đầu từ 1 mà dùng `<` thì chỉ có 9.'),
    },
    {
      k: 'dien',
      de: 'Điền để tính 1 × 2 × 3 × 4 × 5.',
      code: noi(lenh('tich = __', 'int tich = __;'), f('i in range(1, 6)', 'int i = 1; i <= 5; i++', lenh('tich __ i', 'tich __ i;')), inRa('tich')),
      o: ['1', '*='],
      them: ['0', '+='],
      giai: 'Bắt đầu từ 0 thì nhân bao nhiêu cũng ra 0. Tính tích phải bắt đầu từ 1.',
    },
    {
      k: 'dien',
      de: 'Điền để đếm lùi 5 4 3 2 1.',
      code: ba('for i in range(5, __, __):\n    print(i)', 'for (int i = 5; i > __; __) {\n    cout << i << endl;\n}', 'for (int i = 5; i > __; __) {\n    System.out.println(i);\n}'),
      o: ba(['0', '-1'], ['0', 'i--'], ['0', 'i--']),
      them: ba(['1', '+1'], ['1', 'i++'], ['1', 'i++']),
      giai: 'Dừng trước số 0 thì số cuối in ra là 1.',
    },
    {
      k: 'loi',
      de: 'Muốn tính tổng từ 1 đến 3 là 6, máy in 3. Chạm vào dòng sai.',
      code: noi(lenh('tong = 0', 'int tong = 0;'), f('i in range(1, 4)', 'int i = 1; i <= 3; i++', lenh('tong = i', 'tong = i;')), inRa('tong')),
      dong: 3,
      sua: lenh('    tong += i', '    tong += i;'),
      giai: '`tong = i` thay số cũ bằng số mới, nên cuối cùng chỉ còn 3. Cộng dồn phải là `+=`.',
    },
    {
      k: 'xep',
      de: 'Xếp để đếm các số chia hết cho 7 từ 1 đến 50.',
      code: noi(lenh('dem = 0', 'int dem = 0;'), f('i in range(1, 51)', 'int i = 1; i <= 50; i++', khoi('if i % 7 == 0', 'if (i % 7 == 0)', lenh('dem += 1', 'dem++;'))), inRa('dem')),
      giai: 'Đặt bộ đếm bằng 0 bên ngoài vòng lặp. Đặt bên trong thì vòng nào cũng về 0.',
    },
    {
      k: 'viet',
      de: 'Đọc `n`, in tổng các số từ 1 đến `n`.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('n'), lenh('s = 0', 'int s = 0;'), f('i in range(1, n + 1)', 'int i = 1; i <= n; i++', lenh('s += i', 's += i;')), inRa('s')),
      thu: ['5\n', '1\n', '100\n'],
      giai: 'Kiểm lại bằng công thức `n * (n + 1) / 2`: với 100 là 5050.',
    },
    {
      k: 'viet',
      de: 'Đọc `n`, in bảng cửu chương của `n`: mười dòng, mỗi dòng một kết quả từ `n × 1` đến `n × 10`.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('n'), f('i in range(1, 11)', 'int i = 1; i <= 10; i++', inRa('n * i'))),
      thu: ['7\n', '3\n'],
      giai: 'Biến đếm `i` vừa để đếm số lần, vừa dùng luôn trong phép tính.',
    },
    {
      k: 'viet',
      de: 'Đọc số lượng `n`, rồi đọc `n` điểm số nguyên. In số điểm từ 8 trở lên.',
      goiY: 'Đọc từng điểm ngay trong vòng lặp.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('n'), lenh('dem = 0', 'int dem = 0;'), f('i in range(n)', 'int i = 0; i < n; i++', noi(ba('d = int(input())', 'int d;\ncin >> d;', 'int d = sc.nextInt();'), khoi('if d >= 8', 'if (d >= 8)', lenh('dem += 1', 'dem++;')))), inRa('dem')),
      thu: ['4\n9\n7\n8\n5\n', '2\n1\n2\n', '3\n10\n10\n10\n'],
      giai: 'Không cần cất cả `n` điểm, đọc tới đâu xét tới đó.',
    },
  ],
}
