import { ba, CAT, docSo, ham, inRa, khoi, lenh, noi, R, tra, type Ba, type BaiHoc } from '../khoaHoc.ts'

const neu = (py: string, c: string, than: Ba<string>) => khoi(`if ${py}`, `if (${c})`, than)
const GT = ham('gt', ['n'], noi(neu('n == 1', 'n == 1', tra('1')), tra('n * gt(n - 1)')))
const goi = (x: string) => lenh(x, `${x};`)

export const BAI: BaiHoc = {
  id: 'de-quy',
  nho: {
    code: noi(ham('gt', ['n'], noi(neu('n == 1', 'n == 1', ba('return 1             # điểm dừng', 'return 1;   // diem dung', 'return 1;   // điểm dừng')), ba('return n * gt(n - 1)   # tự gọi', 'return n * gt(n - 1);   // tu goi', 'return n * gt(n - 1);   // tự gọi')))),
    chu: 'Hai phần bắt buộc: điểm dừng, và lần gọi sau phải nhỏ hơn lần trước.',
  },
  trongAI: 'AI chơi cờ thử một nước, rồi thử nước tiếp theo từ thế cờ mới, cứ thế đi sâu dần. Việc thử lồng nhau đó viết bằng đệ quy.',
  hoc: [
    {
      ten: 'Hàm tự gọi chính nó',
      chu: 'Bài lớn được đổi thành bài y hệt nhưng nhỏ hơn. Muốn tính 4! thì chỉ cần biết 3!, rồi nhân thêm 4.',
      code: noi(GT, CAT, inRa('gt(4)')),
    },
    {
      ten: 'Điểm dừng',
      chu: 'Phải có một trường hợp nhỏ tới mức trả lời được ngay. Thiếu điểm dừng, hàm gọi mãi tới khi máy hết chỗ nhớ và báo tràn ngăn xếp.',
      code: noi(ham('dem', ['n'], noi(neu('n == 0', 'n == 0', lenh('print("Hết")\nreturn', 'return;')), inRa('n'), goi('dem(n - 1)')), 'void'), CAT, goi('dem(3)')),
    },
    {
      ten: 'Đi xuống rồi quay lên',
      chu: 'Mỗi lần gọi là một khung mới xếp chồng lên. Chạm điểm dừng thì các khung lần lượt trả kết quả và biến mất, từ trên xuống. Lệnh đặt sau lời gọi sẽ chạy lúc quay lên.',
      code: noi(ham('di', ['n'], noi(neu('n == 0', 'n == 0', lenh('return', 'return;')), ba('print("xuống", n)', 'cout << "xuong " << n << endl;', 'System.out.println("xuống " + n);'), goi('di(n - 1)'), ba('print("lên", n)', 'cout << "len " << n << endl;', 'System.out.println("lên " + n);')), 'void'), CAT, goi('di(2)')),
    },
  ],
  moPhong: [
    { ten: 'Tính 4!', code: noi(GT, CAT, lenh('kq = gt(4)', 'int kq = gt(4);'), inRa('kq')) },
    { ten: 'Tổng 1 đến 3', code: noi(ham('tong', ['n'], noi(neu('n == 0', 'n == 0', tra('0')), lenh('truoc = tong(n - 1)', 'int truoc = tong(n - 1);'), tra('truoc + n'))), CAT, inRa('tong(3)')) },
  ],
  that: {
    ten: 'Búp bê Nga',
    boiCanh: 'Mở búp bê lớn thì thấy một con y hệt nhưng nhỏ hơn. Mở tới con nhỏ nhất thì dừng, rồi đóng lại từ trong ra ngoài.',
    canh: 'bup-be',
    code: ba(R`def mo(k):
    print("Mo", k)
    if k > 1:
        mo(k - 1)
    print("Dong", k)
---
n = int(input())
mo(n)`, R`void mo(int k) {
    cout << "Mo " << k << endl;
    if (k > 1) {
        mo(k - 1);
    }
    cout << "Dong " << k << endl;
}
---
int n;
cin >> n;
mo(n);`, R`static void mo(int k) {
    System.out.println("Mo " + k);
    if (k > 1) {
        mo(k - 1);
    }
    System.out.println("Dong " + k);
}
---
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
mo(n);`),
    nut: [{ k: 'so', ten: 'Số lớp búp bê', md: 4, tu: 1, den: 6, donVi: 'lớp' }],
    thu: 'Con mở đầu tiên được đóng thứ mấy?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: noi(ham('f', ['n'], noi(neu('n == 0', 'n == 0', tra('0')), tra('2 + f(n - 1)'))), CAT, inRa('f(4)')),
      khac: ['4', '6', '16'],
      giai: 'Mỗi lần gọi cộng thêm 2, gọi 4 lần mới tới điểm dừng, nên ra 8.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: noi(ham('f', ['n'], neu('n > 0', 'n > 0', noi(goi('f(n - 1)'), inRa('n'))), 'void'), CAT, goi('f(3)')),
      khac: ['3\n2\n1', '1\n1\n1', '3'],
      giai: 'Lệnh in đứng sau lời gọi nên phải chờ các lần gọi bên trong xong. Lần gọi nhỏ nhất in trước.',
    },
    {
      k: 'chon',
      de: 'Hàm đệ quy thiếu điểm dừng thì sao?',
      chon: ['Hàm gọi mãi tới khi máy báo tràn ngăn xếp', 'Máy tự dừng ở số 0', 'Hàm chỉ chạy một lần', 'Kết quả luôn là 0'],
      giai: 'Mỗi lần gọi chiếm một phần bộ nhớ. Gọi mãi không trả về thì bộ nhớ đó đầy.',
    },
    {
      k: 'dien',
      de: 'Điền để tính tổng từ 1 đến `n`.',
      code: noi(ham('tong', ['n'], noi(neu('n == 0', 'n == 0', tra('__')), tra('n + tong(__)'))), CAT, inRa('tong(5)')),
      o: ['0', 'n - 1'],
      them: ['n + 1', 'n'],
      giai: 'Tổng của không số nào là 0. Lần gọi sau phải nhỏ hơn để tiến về 0.',
    },
    {
      k: 'dien',
      de: 'Điền để tính `a` mũ `n`.',
      code: noi(ham('mu', ['a', 'n'], noi(neu('n == 0', 'n == 0', tra('__')), tra('a __ mu(a, n - 1)'))), CAT, inRa('mu(2, 5)')),
      o: ['1', '*'],
      them: ['0', '+'],
      giai: 'Mũ 0 bằng 1. `2` mũ `5` bằng `2` nhân `2` mũ `4`.',
    },
    {
      k: 'loi',
      de: 'Hàm gọi mãi không dừng. Chạm vào dòng sai.',
      code: noi(ham('gt', ['n'], noi(neu('n == 1', 'n == 1', tra('1')), tra('n * gt(n)'))), CAT, inRa('gt(3)')),
      dong: ba(4, 5, 5),
      sua: lenh('    return n * gt(n - 1)', '    return n * gt(n - 1);'),
      giai: 'Gọi lại với đúng `n` cũ thì bài toán không nhỏ đi, chẳng bao giờ tới điểm dừng.',
    },
    {
      k: 'xep',
      de: 'Xếp thành hàm tính giai thừa rồi in 5!.',
      code: noi(GT, CAT, inRa('gt(5)')),
      giai: 'Hỏi điểm dừng trước, rồi mới tới dòng tự gọi.',
    },
    {
      k: 'viet',
      de: 'Viết hàm đệ quy in từ `n` xuống 1, mỗi số một dòng.',
      khung: noi(ham('dem', ['n'], lenh('# viết tiếp ở đây\npass', '// viet tiep o day'), 'void'), CAT, docSo('n'), goi('dem(n)')),
      mau: noi(ham('dem', ['n'], neu('n > 0', 'n > 0', noi(inRa('n'), goi('dem(n - 1)'))), 'void'), CAT, docSo('n'), goi('dem(n)')),
      thu: ['3\n', '1\n', '5\n'],
      giai: 'Khi `n` bằng 0 hàm không làm gì cả, đó chính là điểm dừng.',
    },
    {
      k: 'viet',
      de: 'Dãy Fibonacci: số thứ 1 và thứ 2 đều là 1, từ số thứ 3 thì bằng tổng hai số liền trước. Đọc `n`, in số thứ `n`.',
      goiY: '`f(n) = f(n - 1) + f(n - 2)`. Điểm dừng là `n <= 2`.',
      khung: noi(ham('f', ['n'], tra('0')), CAT, docSo('n'), inRa('f(n)')),
      mau: noi(ham('f', ['n'], noi(neu('n <= 2', 'n <= 2', tra('1')), tra('f(n - 1) + f(n - 2)'))), CAT, docSo('n'), inRa('f(n)')),
      thu: ['1\n', '6\n', '10\n'],
      giai: 'Viết thì ngắn, nhưng `n` lớn sẽ rất chậm vì tính lại nhiều lần. Khi đó nên dùng vòng lặp.',
    },
    {
      k: 'viet',
      de: 'Viết hàm đệ quy tính tổng các chữ số của `n`.',
      goiY: 'Chữ số cuối là `n % 10`, phần còn lại là `n` chia 10 lấy thương.',
      khung: noi(ham('tcs', ['n'], tra('0')), CAT, docSo('n'), inRa('tcs(n)')),
      mau: noi(ham('tcs', ['n'], noi(neu('n < 10', 'n < 10', tra('n')), lenh('return n % 10 + tcs(n // 10)', 'return n % 10 + tcs(n / 10);'))), CAT, docSo('n'), inRa('tcs(n)')),
      thu: ['352\n', '7\n', '9999\n'],
      giai: 'Số có một chữ số thì tổng là chính nó. Mỗi lần gọi bớt đi một chữ số.',
    },
  ],
}
