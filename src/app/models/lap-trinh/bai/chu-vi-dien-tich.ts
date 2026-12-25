import { ba, docSo, inRa, KHUNG_NHAP, noi, R, type BaiHoc } from '../khoaHoc.ts'

const TINH = ba('chu_vi = (dai + rong) * 2\ndien_tich = dai * rong', 'int chuVi = (dai + rong) * 2;\nint dienTich = dai * rong;', 'int chuVi = (dai + rong) * 2;\nint dienTich = dai * rong;')
const IN = ba('print(chu_vi, dien_tich)', 'cout << chuVi << " " << dienTich << endl;', 'System.out.println(chuVi + " " + dienTich);')

export const BAI: BaiHoc = {
  id: 'chu-vi-dien-tich',
  nho: {
    code: noi(docSo('dai', 'rong'), TINH, IN),
    chu: 'Mọi bài toán đều đi ba bước: nhập, tính, xuất.',
  },
  trongAI: 'Khi nhờ AI giải toán, bạn cũng phải nói rõ ba điều này: cho gì, tính thế nào, muốn nhận lại gì.',
  hoc: [
    {
      ten: 'Đọc đề, tìm ba phần',
      chu: 'Cho gì? Chiều dài, chiều rộng. Tính gì? Chu vi, diện tích. Công thức? Chu vi là `(dài + rộng) * 2`, diện tích là `dài * rộng`.',
    },
    {
      ten: 'Viết thành code',
      chu: 'Mỗi phần thành một nhóm dòng. Đặt tên biến đúng nghĩa thì đọc code như đọc đề.',
      code: noi(docSo('dai', 'rong'), TINH, IN),
      vao: '5\n3\n',
    },
    {
      ten: 'Cẩn thận dấu ngoặc và đơn vị',
      chu: 'Quên ngoặc thành `dai + rong * 2` là ra kết quả khác. Hai cạnh phải cùng đơn vị. Chu vi đo bằng mét, diện tích đo bằng mét vuông.',
      code: ba('dai = 5\nrong = 3\nprint(dai + rong * 2)\nprint((dai + rong) * 2)', 'int dai = 5, rong = 3;\ncout << dai + rong * 2 << endl;\ncout << (dai + rong) * 2 << endl;', 'int dai = 5, rong = 3;\nSystem.out.println(dai + rong * 2);\nSystem.out.println((dai + rong) * 2);'),
    },
  ],
  moPhong: [{ ten: 'Hình chữ nhật 6 × 4', code: noi(docSo('dai', 'rong'), TINH, IN), vao: '6\n4\n' }],
  that: {
    ten: 'Rào vườn, trồng rau',
    boiCanh: 'Mảnh vườn chữ nhật cần rào quanh, mỗi mét rào 50 nghìn. Mỗi mét vuông trồng được 9 cây rau.',
    canh: 'manh-vuon',
    code: ba(R`dai = int(input())
rong = int(input())
chu_vi = (dai + rong) * 2
dien_tich = dai * rong
tien_rao = chu_vi * 50
so_cay = dien_tich * 9
print(tien_rao, so_cay)`, R`int dai, rong;
cin >> dai >> rong;
int chuVi = (dai + rong) * 2;
int dienTich = dai * rong;
int tienRao = chuVi * 50;
int soCay = dienTich * 9;
cout << tienRao << " " << soCay << endl;`, R`Scanner sc = new Scanner(System.in);
int dai = sc.nextInt();
int rong = sc.nextInt();
int chuVi = (dai + rong) * 2;
int dienTich = dai * rong;
int tienRao = chuVi * 50;
int soCay = dienTich * 9;
System.out.println(tienRao + " " + soCay);`),
    nut: [
      { k: 'so', ten: 'Dài', md: 6, tu: 2, den: 10, donVi: 'm' },
      { k: 'so', ten: 'Rộng', md: 4, tu: 1, den: 6, donVi: 'm' },
    ],
    thu: 'Thử 8 × 2 và 5 × 5. Tiền rào giống nhau, vậy mảnh nào trồng được nhiều hơn?',
  },
  tap: [
    {
      k: 'chon',
      de: 'Công thức nào tính đúng chu vi hình chữ nhật?',
      chon: ['(dai + rong) * 2', 'dai + rong * 2', 'dai * rong * 2', 'dai + rong'],
      giai: 'Cộng hai cạnh trước rồi mới nhân đôi, nên cần ngoặc.',
    },
    {
      k: 'doan',
      de: 'Người dùng gõ 7 rồi 2. Màn hình hiện gì?',
      code: noi(docSo('d', 'r'), inRa('d * r', '(d + r) * 2')),
      vao: '7\n2\n',
      khac: ['18 14', '14 11', '9 18'],
      giai: 'In diện tích trước: 7 nhân 2 là 14. Chu vi là 9 nhân 2, bằng 18.',
    },
    {
      k: 'dien',
      de: 'Hình vuông cạnh `a`. Điền để in chu vi rồi diện tích.',
      code: noi(docSo('a'), inRa('a * __', 'a * __')),
      o: ['4', 'a'],
      them: ['2', '3'],
      vao: '5\n',
      giai: 'Hình vuông có bốn cạnh bằng nhau. Diện tích là cạnh nhân cạnh.',
    },
    {
      k: 'dien',
      de: 'Diện tích hình tam giác bằng đáy nhân cao chia 2. Đáy 5, cao 3 thì phải ra 7.5.',
      code: ba('day = 5\ncao = 3\ns = day __ cao __ 2\nprint(s)', 'int day = 5, cao = 3;\ndouble s = day __ cao / __;\ncout << s << endl;', 'int day = 5, cao = 3;\ndouble s = day __ cao / __;\nSystem.out.println(s);'),
      o: ba(['*', '/'], ['*', '2.0'], ['*', '2.0']),
      them: ba(['//', '+'], ['2', '+'], ['2', '+']),
      giai: ba('`/` giữ phần thập phân, `//` thì cắt mất `.5`.', '15 chia 2 giữa hai số nguyên chỉ còn 7. Viết `2.0` thì ra 7.5.', '15 chia 2 giữa hai số nguyên chỉ còn 7. Viết `2.0` thì ra 7.5.'),
    },
    {
      k: 'loi',
      de: 'Hình 6 × 4 có chu vi 20 nhưng máy in 14. Chạm vào dòng sai.',
      code: ba('dai = 6\nrong = 4\nchu_vi = dai + rong * 2\nprint(chu_vi)', 'int dai = 6;\nint rong = 4;\nint chuVi = dai + rong * 2;\ncout << chuVi << endl;', 'int dai = 6;\nint rong = 4;\nint chuVi = dai + rong * 2;\nSystem.out.println(chuVi);'),
      dong: 3,
      sua: ba('chu_vi = (dai + rong) * 2', 'int chuVi = (dai + rong) * 2;', 'int chuVi = (dai + rong) * 2;'),
      giai: 'Không có ngoặc thì máy nhân `rong * 2` trước.',
    },
    {
      k: 'xep',
      de: 'Xếp thành chương trình tính diện tích hình chữ nhật.',
      code: ba('dai = int(input())\nrong = int(input())\ndien_tich = dai * rong\nprint(dien_tich)', 'int dai, rong;\ncin >> dai >> rong;\nint dienTich = dai * rong;\ncout << dienTich << endl;', 'Scanner sc = new Scanner(System.in);\nint dai = sc.nextInt();\nint rong = sc.nextInt();\nint dienTich = dai * rong;\nSystem.out.println(dienTich);'),
      thua: ba(['dien_tich = dai + rong'], ['int dienTich = dai + rong;'], ['int dienTich = dai + rong;']),
      vao: '5\n3\n',
      giai: 'Nhập, tính, xuất. Bước tính phải đứng sau khi đã có đủ hai cạnh.',
    },
    {
      k: 'chon',
      de: 'Phòng dài 5 m, rộng 4 m, lát gạch vuông cạnh 50 cm. Trong code nên làm gì trước?',
      chon: ['Đổi tất cả về cùng một đơn vị', 'Lấy 5 * 4 / 50', 'Tính chu vi căn phòng', 'Làm tròn cạnh viên gạch thành 1 m'],
      giai: 'Mét trộn với xăng-ti-mét thì máy vẫn tính, nhưng kết quả sai. Máy không tự biết đơn vị.',
    },
    {
      k: 'viet',
      de: 'Đọc chiều dài và chiều rộng trên hai dòng. In chu vi ở dòng 1, diện tích ở dòng 2.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('d', 'r'), inRa('(d + r) * 2'), inRa('d * r')),
      thu: ['5\n3\n', '10\n10\n', '7\n1\n'],
      giai: 'Nếu máy in ra 11 và 15 với hình 5 × 3 thì bạn đang quên ngoặc.',
    },
    {
      k: 'viet',
      de: 'Đọc chu vi và chiều dài của hình chữ nhật (chu vi là số chẵn). In chiều rộng.',
      goiY: ba('Nửa chu vi là `chu_vi // 2`, trừ đi chiều dài.', 'Nửa chu vi là `chuVi / 2`, trừ đi chiều dài.', 'Nửa chu vi là `chuVi / 2`, trừ đi chiều dài.'),
      khung: KHUNG_NHAP,
      mau: noi(docSo('c', 'd'), ba('print(c // 2 - d)', 'cout << c / 2 - d << endl;', 'System.out.println(c / 2 - d);')),
      thu: ['20\n6\n', '30\n8\n'],
      giai: 'Đổi công thức trên giấy trước, rồi mới viết code. Máy chỉ tính, không tự biến đổi giúp.',
    },
    {
      k: 'viet',
      de: 'Đọc dài và rộng căn phòng (mét). Gạch vuông cạnh 1 m, giá 90 nghìn một viên. In số tiền mua gạch (nghìn đồng).',
      khung: KHUNG_NHAP,
      mau: noi(docSo('d', 'r'), ba('GIA = 90', 'const int GIA = 90;', 'final int GIA = 90;'), inRa('d * r * GIA')),
      thu: ['5\n4\n', '3\n3\n'],
      giai: 'Gạch 1 m × 1 m nên số viên bằng đúng số mét vuông.',
    },
  ],
}
