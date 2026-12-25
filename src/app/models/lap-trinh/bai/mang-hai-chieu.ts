import { ba, docSo, inRa, khoi, lenh, noi, R, type Ba, type BaiHoc } from '../khoaHoc.ts'

const f = (py: string, c: string, than: Ba<string>) => khoi(`for ${py}`, `for (${c})`, than)
const bang = (ten: string, x: readonly (readonly number[])[]) =>
  ba(`${ten} = [\n${x.map((h) => `    [${h.join(', ')}],`).join('\n')}\n]`, `int ${ten}[${x.length}][${x[0].length}] = {\n${x.map((h) => `    {${h.join(', ')}},`).join('\n')}\n};`, `int[][] ${ten} = {\n${x.map((h) => `    {${h.join(', ')}},`).join('\n')}\n};`)
const HANG = (h: string, than: Ba<string>) => f(`i in range(${h})`, `int i = 0; i < ${h}; i++`, than)
const COT = (c: string, than: Ba<string>) => f(`j in range(${c})`, `int j = 0; j < ${c}; j++`, than)
const DOC = noi(docSo('h', 'c'), ba('b = []\nfor i in range(h):\n    b.append([int(x) for x in input().split()])', 'int b[20][20];\nfor (int i = 0; i < h; i++) {\n    for (int j = 0; j < c; j++) {\n        cin >> b[i][j];\n    }\n}', 'int[][] b = new int[h][c];\nfor (int i = 0; i < h; i++) {\n    for (int j = 0; j < c; j++) {\n        b[i][j] = sc.nextInt();\n    }\n}'))
const TIM = [[0, 1, 0, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0], [0, 0, 1, 0, 0]] as const

export const BAI: BaiHoc = {
  id: 'mang-hai-chieu',
  nho: {
    code: ba(R`b = [[1, 2, 3],
     [4, 5, 6]]
b[1][2]     # 6: hàng 1, cột 2
len(b)      # 2 hàng
len(b[0])   # 3 cột`, R`int b[2][3] = {{1, 2, 3},
               {4, 5, 6}};
b[1][2]   // 6: hang 1, cot 2`, R`int[][] b = {{1, 2, 3},
             {4, 5, 6}};
b[1][2]       // 6: hàng 1, cột 2
b.length      // 2 hàng
b[0].length   // 3 cột`),
    chu: 'Hàng trước, cột sau. Cả hai đều đếm từ 0.',
  },
  trongAI: 'Ảnh đen trắng là một bảng số: mỗi ô ghi độ sáng của một điểm. AI nhận ra con mèo bằng cách tính toán trên bảng số đó.',
  hoc: [
    {
      ten: 'Bảng có hàng và cột',
      chu: 'Mảng hai chiều là mảng mà mỗi ngăn lại là một mảng. `b[i][j]` là ô ở hàng `i`, cột `j`.',
      code: noi(bang('b', [[1, 2, 3], [4, 5, 6]]), inRa('b[0][2]', 'b[1][0]'), lenh('b[1][0] = 9', 'b[1][0] = 9;'), inRa('b[1][0]')),
    },
    {
      ten: 'Đi qua cả bảng',
      chu: 'Vòng ngoài chọn hàng, vòng trong đi hết các cột của hàng đó. Lại là hai vòng `for` lồng nhau.',
      code: noi(bang('b', [[1, 2, 3], [4, 5, 6]]), lenh('tong = 0', 'int tong = 0;'), HANG('2', COT('3', lenh('tong += b[i][j]', 'tong += b[i][j];'))), inRa('tong')),
    },
    {
      ten: 'Chỉ một hàng, chỉ một cột',
      chu: 'Tổng một hàng thì giữ nguyên số hàng, cho cột chạy. Tổng một cột thì giữ nguyên số cột, cho hàng chạy.',
      code: noi(bang('b', [[1, 2, 3], [4, 5, 6]]), lenh('hang1 = 0\ncot2 = 0', 'int hang1 = 0, cot2 = 0;'), COT('3', lenh('hang1 += b[1][j]', 'hang1 += b[1][j];')), HANG('2', lenh('cot2 += b[i][2]', 'cot2 += b[i][2];')), inRa('hang1', 'cot2')),
    },
  ],
  moPhong: [{ ten: 'Cộng từng ô của bảng', code: noi(bang('b', [[1, 2, 3], [4, 5, 6]]), lenh('tong = 0', 'int tong = 0;'), HANG('2', COT('3', lenh('tong += b[i][j]', 'tong += b[i][j];'))), inRa('tong')) }],
  that: {
    ten: 'Tranh điểm ảnh',
    boiCanh: 'Bức tranh 5 × 5 là một bảng số: 1 là ô tô màu, 0 là ô trống. Chọn một ô để lật màu, máy đếm lại số ô đã tô.',
    canh: 'tranh-diem',
    code: noi(
      bang('tranh', TIM),
      docSo('hang', 'cot'),
      lenh('tranh[hang][cot] = 1 - tranh[hang][cot]\ndem = 0', 'tranh[hang][cot] = 1 - tranh[hang][cot];\nint dem = 0;'),
      HANG('5', COT('5', lenh('dem += tranh[i][j]', 'dem += tranh[i][j];'))),
      inRa('dem'),
    ),
    nut: [
      { k: 'so', ten: 'Hàng', md: 0, tu: 0, den: 4 },
      { k: 'so', ten: 'Cột', md: 2, tu: 0, den: 4 },
    ],
    thu: 'Vì sao `1 - x` lại lật được 0 thành 1 và 1 thành 0?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: noi(bang('b', [[2, 4], [6, 8], [1, 3]]), inRa('b[1][0]')),
      khac: ['4', '2', '1'],
      giai: 'Hàng 1 là `6, 8`. Cột 0 của hàng đó là 6.',
    },
    {
      k: 'chon',
      de: 'Bảng có 3 hàng, 5 cột. Ô ở góc dưới bên phải là ô nào?',
      chon: ['b[2][4]', 'b[3][5]', 'b[4][2]', 'b[5][3]'],
      giai: 'Hàng cuối là 2, cột cuối là 4, vì đếm từ 0.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: noi(bang('b', [[1, 2], [3, 4]]), lenh('s = 0', 'int s = 0;'), HANG('2', lenh('s += b[i][i]', 's += b[i][i];')), inRa('s')),
      khac: ['10', '3', '7'],
      giai: 'Chỉ cộng `b[0][0]` và `b[1][1]`, tức đường chéo: 1 + 4 = 5.',
    },
    {
      k: 'dien',
      de: 'Điền để tính tổng cột 1.',
      code: noi(bang('b', [[1, 5], [2, 6], [3, 7]]), lenh('s = 0', 'int s = 0;'), HANG('3', lenh('s += b[__][__]', 's += b[__][__];')), inRa('s')),
      o: ['i', '1'],
      them: ['0', '3'],
      giai: 'Cột giữ nguyên là 1, hàng chạy theo `i`: 5 + 6 + 7 = 18.',
    },
    {
      k: 'dien',
      de: 'Điền để đếm các ô bằng 0 trong bảng 2 hàng, 3 cột.',
      code: noi(bang('b', [[0, 1, 0], [1, 0, 1]]), lenh('dem = 0', 'int dem = 0;'), HANG('__', COT('__', khoi('if b[i][j] == 0', 'if (b[i][j] == 0)', lenh('dem += 1', 'dem++;')))), inRa('dem')),
      o: ['2', '3'],
      them: ['1', '6'],
      giai: 'Vòng ngoài đi hết 2 hàng, vòng trong đi hết 3 cột.',
    },
    {
      k: 'loi',
      de: 'Chương trình đọc ra ngoài bảng. Chạm vào dòng sai.',
      code: noi(ba('b = [[1, 2, 3], [4, 5, 6]]', 'int b[2][3] = {{1, 2, 3}, {4, 5, 6}};', 'int[][] b = {{1, 2, 3}, {4, 5, 6}};'), lenh('s = 0', 'int s = 0;'), HANG('2', COT('3', lenh('s += b[j][i]', 's += b[j][i];'))), inRa('s')),
      dong: 5,
      sua: lenh('        s += b[i][j]', '        s += b[i][j];'),
      giai: '`j` chạy tới 2 nhưng bảng chỉ có hàng 0 và 1. Hàng phải đứng trước: `b[i][j]`.',
    },
    {
      k: 'xep',
      de: 'Xếp để in tổng của từng hàng.',
      code: noi(ba('b = [[1, 2], [3, 4]]', 'int b[2][2] = {{1, 2}, {3, 4}};', 'int[][] b = {{1, 2}, {3, 4}};'), HANG('2', noi(lenh('s = 0', 'int s = 0;'), COT('2', lenh('s += b[i][j]', 's += b[i][j];')), inRa('s')))),
      giai: 'Mỗi hàng cần một tổng mới, nên đặt `s = 0` trong vòng ngoài, trước vòng trong.',
    },
    {
      k: 'viet',
      de: ba('Đọc số hàng, số cột, rồi đọc bảng (mỗi hàng một dòng, các số cách nhau dấu cách). In tổng tất cả các ô.', 'Đọc số hàng, số cột, rồi đọc các số của bảng. In tổng tất cả các ô.', 'Đọc số hàng, số cột, rồi đọc các số của bảng. In tổng tất cả các ô.'),
      khung: DOC,
      mau: noi(DOC, lenh('s = 0', 'int s = 0;'), HANG('h', COT('c', lenh('s += b[i][j]', 's += b[i][j];'))), inRa('s')),
      thu: ['2\n2\n1 2\n3 4\n', '1\n3\n5 5 5\n'],
      giai: 'Phần đọc bảng gần như lúc nào cũng viết y vậy, nên đã cho sẵn.',
    },
    {
      k: 'viet',
      de: 'Đọc bảng như câu trước. In số lớn nhất trong bảng.',
      goiY: 'Bắt đầu với `lon = b[0][0]`.',
      khung: DOC,
      mau: noi(DOC, lenh('lon = b[0][0]', 'int lon = b[0][0];'), HANG('h', COT('c', khoi('if b[i][j] > lon', 'if (b[i][j] > lon)', lenh('lon = b[i][j]', 'lon = b[i][j];')))), inRa('lon')),
      thu: ['2\n3\n1 9 2\n3 4 5\n', '2\n2\n-5 -7\n-2 -9\n'],
      giai: 'Giống tìm số lớn nhất trong mảng, chỉ thêm một vòng lặp.',
    },
    {
      k: 'viet',
      de: 'Đọc bảng như câu trước. In tổng của từng cột, mỗi tổng một dòng.',
      goiY: 'Lần này vòng ngoài là cột `j`, vòng trong là hàng `i`.',
      khung: DOC,
      mau: noi(DOC, COT('c', noi(lenh('s = 0', 'int s = 0;'), HANG('h', lenh('s += b[i][j]', 's += b[i][j];')), inRa('s')))),
      thu: ['2\n3\n1 2 3\n4 5 6\n', '3\n1\n1\n1\n1\n'],
      giai: 'Muốn tính theo cột thì đưa cột ra vòng ngoài.',
    },
  ],
}
