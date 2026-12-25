import { ba, docSo, inRa, khoi, KHUNG_NHAP, lenh, noi, R, type BaiHoc } from '../khoaHoc.ts'

const demXuong = noi(lenh('n = 3', 'int n = 3;'), khoi('while n > 0', 'while (n > 0)', noi(inRa('n'), lenh('n -= 1', 'n--;'))), ba('print("Phóng!")', 'cout << "Phong!" << endl;', 'System.out.println("Phóng!");'))
const TONG_CS = noi(lenh('tong = 0', 'int tong = 0;'), khoi('while n > 0', 'while (n > 0)', noi(lenh('tong += n % 10', 'tong += n % 10;'), lenh('n //= 10', 'n /= 10;'))), inRa('tong'))

export const BAI: BaiHoc = {
  id: 'while',
  nho: {
    code: ba(R`while n > 0:
    print(n)
    n -= 1   # đừng quên`, R`while (n > 0) {
    cout << n << endl;
    n--;   // dung quen
}`, R`while (n > 0) {
    System.out.println(n);
    n--;   // đừng quên
}`),
    chu: 'Ba thứ cần có: giá trị ban đầu, điều kiện, và một dòng làm điều kiện tiến dần tới sai.',
  },
  trongAI: 'AI học bằng vòng lặp: đoán, xem sai bao nhiêu, chỉnh lại. Khi nào sai đủ ít thì dừng.',
  hoc: [
    {
      ten: 'Còn đúng thì còn làm',
      chu: 'Máy hỏi điều kiện, đúng thì chạy phần thân, xong quay lại hỏi tiếp. Khi điều kiện sai thì đi tiếp xuống dưới.',
      code: demXuong,
    },
    {
      ten: 'Lặp mãi không dừng',
      chu: 'Quên dòng thay đổi `n` thì điều kiện đúng mãi, máy chạy không nghỉ. Ở đây nếu bạn lỡ viết vậy, app sẽ tự dừng và báo cho bạn. Từ khóa `break` giúp thoát khỏi vòng lặp giữa chừng.',
      code: noi(lenh('n = 1', 'int n = 1;'), khoi('while True', 'while (true)', noi(lenh('n *= 3', 'n *= 3;'), khoi('if n > 50', 'if (n > 50)', lenh('break', 'break;')))), inRa('n')),
    },
    {
      ten: ba('Làm trước, hỏi sau', 'do ... while', 'do ... while'),
      chu: ba('Có việc phải làm ít nhất một lần, như hỏi mật khẩu. Python dùng `while True` rồi `break` khi xong.', '`do { } while (...)` làm thân trước rồi mới hỏi, nên chạy ít nhất một lần. Cuối dòng có dấu `;`.', '`do { } while (...)` làm thân trước rồi mới hỏi, nên chạy ít nhất một lần. Cuối dòng có dấu `;`.'),
      code: ba('while True:\n    so = int(input("Số dương: "))\n    if so > 0:\n        break\nprint("Nhận", so)', 'int so;\ndo {\n    cout << "So duong: ";\n    cin >> so;\n} while (so <= 0);\ncout << "Nhan " << so << endl;', 'Scanner sc = new Scanner(System.in);\nint so;\ndo {\n    System.out.print("Số dương: ");\n    so = sc.nextInt();\n} while (so <= 0);\nSystem.out.println("Nhận " + so);'),
      vao: '-4\n7\n',
    },
  ],
  moPhong: [
    { ten: 'Đếm ngược', code: demXuong },
    { ten: 'Tổng các chữ số', code: noi(lenh('n = 352', 'int n = 352;'), TONG_CS) },
  ],
  that: {
    ten: 'Sạc điện thoại',
    boiCanh: 'Cứ 8 phút pin thêm 10%. Máy lặp lại việc sạc cho tới khi đầy, rồi báo tổng số phút.',
    canh: 'sac-pin',
    code: ba(R`pin = int(input())
phut = 0
while pin < 100:
    pin += 10
    phut += 8
print(phut)`, R`int pin, phut = 0;
cin >> pin;
while (pin < 100) {
    pin += 10;
    phut += 8;
}
cout << phut << endl;`, R`Scanner sc = new Scanner(System.in);
int pin = sc.nextInt();
int phut = 0;
while (pin < 100) {
    pin += 10;
    phut += 8;
}
System.out.println(phut);`),
    nut: [{ k: 'so', ten: 'Pin lúc cắm', md: 40, tu: 0, den: 100, buoc: 10, donVi: '%' }],
    thu: 'Cắm sạc khi pin đã 100% thì vòng lặp chạy mấy lần?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện số nào ở cuối?',
      code: noi(lenh('x = 1', 'int x = 1;'), khoi('while x < 20', 'while (x < 20)', lenh('x *= 2', 'x *= 2;')), inRa('x')),
      khac: ['16', '20', '64'],
      giai: '1, 2, 4, 8, 16, 32. Lúc `x` là 16 điều kiện vẫn đúng nên còn nhân thêm lần nữa.',
    },
    {
      k: 'doan',
      de: 'Phần thân chạy mấy lần? Xem số in ra.',
      code: noi(lenh('i = 5\ndem = 0', 'int i = 5, dem = 0;'), khoi('while i < 5', 'while (i < 5)', lenh('dem += 1\ni += 1', 'dem++;\ni++;')), inRa('dem')),
      khac: ['1', '5', 'Lặp mãi không dừng'],
      giai: 'Ngay lần hỏi đầu, 5 nhỏ hơn 5 đã sai, nên thân không chạy lần nào.',
    },
    {
      k: 'chon',
      de: 'Vòng lặp này có dừng không?',
      code: noi(lenh('n = 3', 'int n = 3;'), khoi('while n > 0', 'while (n > 0)', noi(inRa('n'), lenh('n -= 1', 'n--;')))),
      chon: ['Có, vì n giảm dần về 0', 'Không, vì n luôn là 3', 'Không, vì n càng lúc càng lớn', 'Có, nhưng chỉ khi gõ thêm break'],
      giai: 'Mỗi vòng `n` bớt 1, tới 0 thì điều kiện sai và vòng lặp dừng.',
    },
    {
      k: 'dien',
      de: 'Điền để in 1 2 3 4, mỗi số một dòng.',
      code: noi(lenh('i = 1', 'int i = 1;'), khoi('while i <= __', 'while (i <= __)', noi(inRa('i'), lenh('i __ 1', 'i __ 1;')))),
      o: ['4', '+='],
      them: ['5', '-='],
      giai: 'Dấu `<=` nhận cả số 4. Mỗi vòng `i` tăng 1 để tiến tới điểm dừng.',
    },
    {
      k: 'dien',
      de: 'Điền để tính tổng các chữ số của `n`.',
      code: noi(lenh('n = 47\ntong = 0', 'int n = 47, tong = 0;'), khoi('while n > 0', 'while (n > 0)', lenh('tong += n __ 10\nn __ 10', 'tong += n __ 10;\nn __ 10;')), inRa('tong')),
      o: ba(['%', '//='], ['%', '/='], ['%', '/=']),
      them: ba(['//', '-='], ['*', '-='], ['*', '-=']),
      giai: 'Lấy chữ số cuối bằng phần dư, rồi bỏ nó đi bằng phép chia lấy thương.',
    },
    {
      k: 'loi',
      de: 'Muốn in 3, 2, 1 nhưng máy chạy mãi. Chạm vào dòng sai.',
      code: noi(lenh('n = 3', 'int n = 3;'), khoi('while n > 0', 'while (n > 0)', noi(inRa('n'), lenh('n += 1', 'n++;')))),
      dong: 4,
      sua: lenh('    n -= 1', '    n--;'),
      giai: '`n` càng tăng thì `n > 0` càng đúng. Phải giảm `n` thì mới tới lúc dừng.',
    },
    {
      k: 'xep',
      de: 'Xếp để tìm lũy thừa của 2 đầu tiên vượt quá 100.',
      code: noi(lenh('x = 1', 'int x = 1;'), khoi('while x <= 100', 'while (x <= 100)', lenh('x = x * 2', 'x = x * 2;')), inRa('x')),
      giai: 'Dòng nhân đôi nằm trong vòng lặp, dòng in nằm ngoài để chỉ in một lần.',
    },
    {
      k: 'viet',
      de: 'Đọc `n`, in các số từ `n` xuống 1, mỗi số một dòng.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('n'), khoi('while n > 0', 'while (n > 0)', noi(inRa('n'), lenh('n -= 1', 'n--;')))),
      thu: ['3\n', '1\n', '6\n'],
      giai: 'In trước rồi mới giảm. Đổi thứ tự thì mất số `n` và thừa số 0.',
    },
    {
      k: 'viet',
      de: 'Đọc các số cho tới khi gặp số 0. In tổng của chúng.',
      goiY: 'Đọc số đầu tiên trước vòng lặp, rồi trong thân: cộng, đọc số tiếp theo.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('n'), lenh('tong = 0', 'int tong = 0;'), khoi('while n != 0', 'while (n != 0)', noi(lenh('tong += n', 'tong += n;'), ba('n = int(input())', 'cin >> n;', 'n = sc.nextInt();'))), inRa('tong')),
      thu: ['5\n3\n2\n0\n', '0\n', '10\n-4\n0\n'],
      giai: 'Không biết trước có bao nhiêu số thì `while` hợp hơn `for`.',
    },
    {
      k: 'viet',
      de: 'Có 100 nghìn trong ống heo. Đọc số tiền bỏ thêm mỗi tuần, in số tuần để có ít nhất 500 nghìn.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('them'), lenh('heo = 100\ntuan = 0', 'int heo = 100, tuan = 0;'), khoi('while heo < 500', 'while (heo < 500)', lenh('heo += them\ntuan += 1', 'heo += them;\ntuan++;')), inRa('tuan')),
      thu: ['50\n', '100\n', '30\n'],
      giai: 'Mỗi vòng lặp là một tuần: thêm tiền và đếm thêm một.',
    },
  ],
}
