import { ba, docSo, inRa, KHUNG_NHAP, noi, R, type BaiHoc } from '../khoaHoc.ts'

export const BAI: BaiHoc = {
  id: 'logic',
  nho: {
    code: ba(R`a == b     # bằng
a != b     # khác
a >= b     # lớn hơn hoặc bằng
dk1 and dk2   # cả hai đúng
dk1 or dk2    # ít nhất một đúng
not dk1       # lật ngược`, R`a == b     // bằng
a != b     // khác
a >= b     // lớn hơn hoặc bằng
dk1 && dk2   // cả hai đúng
dk1 || dk2   // ít nhất một đúng
!dk1         // lật ngược`, R`a == b     // bằng
a != b     // khác
a >= b     // lớn hơn hoặc bằng
dk1 && dk2   // cả hai đúng
dk1 || dk2   // ít nhất một đúng
!dk1         // lật ngược`),
    chu: 'Một dấu `=` để cất, hai dấu `==` để hỏi.',
  },
  trongAI: 'Lọc thư rác, mở khóa bằng khuôn mặt, gợi ý phim: cuối cùng máy vẫn phải trả lời một câu đúng hoặc sai.',
  hoc: [
    {
      ten: 'So sánh cho ra đúng hoặc sai',
      chu: ba('Sáu phép so sánh: `==` `!=` `<` `>` `<=` `>=`. Kết quả là `True` hoặc `False`.', 'Sáu phép so sánh: `==` `!=` `<` `>` `<=` `>=`. Kết quả kiểu `bool`, in ra 1 là đúng, 0 là sai.', 'Sáu phép so sánh: `==` `!=` `<` `>` `<=` `>=`. Kết quả là `true` hoặc `false`. So sánh hai `String` thì dùng `a.equals(b)`.'),
      code: ba('print(7 > 3)\nprint(7 == 3)\nprint(7 != 3)', 'cout << (7 > 3) << endl;\ncout << (7 == 3) << endl;\ncout << (7 != 3) << endl;', 'System.out.println(7 > 3);\nSystem.out.println(7 == 3);\nSystem.out.println(7 != 3);'),
    },
    {
      ten: 'Và, hoặc, không',
      chu: ba('`and` chỉ đúng khi cả hai đúng. `or` chỉ sai khi cả hai sai. `not` lật đúng thành sai và ngược lại.', '`&&` (và) chỉ đúng khi cả hai đúng. `||` (hoặc) chỉ sai khi cả hai sai. `!` (không) lật đúng thành sai và ngược lại.', '`&&` (và) chỉ đúng khi cả hai đúng. `||` (hoặc) chỉ sai khi cả hai sai. `!` (không) lật đúng thành sai và ngược lại.'),
      code: ba('mua = True\nco_o = False\nprint(mua and co_o)\nprint(mua or co_o)\nprint(not mua)', 'bool mua = true, coO = false;\ncout << (mua && coO) << endl;\ncout << (mua || coO) << endl;\ncout << !mua << endl;', 'boolean mua = true, coO = false;\nSystem.out.println(mua && coO);\nSystem.out.println(mua || coO);\nSystem.out.println(!mua);'),
    },
    {
      ten: 'Nằm trong khoảng',
      chu: ba('"Từ 13 đến 18" là hai câu hỏi nối bằng và: `tuoi >= 13 and tuoi <= 18`. Python còn cho viết `13 <= tuoi <= 18`.', '"Từ 13 đến 18" là hai câu hỏi nối bằng và: `tuoi >= 13 && tuoi <= 18`. Viết `13 <= tuoi <= 18` thì C++ hiểu sai.', '"Từ 13 đến 18" là hai câu hỏi nối bằng và: `tuoi >= 13 && tuoi <= 18`. Viết `13 <= tuoi <= 18` thì Java báo lỗi.'),
      code: ba('tuoi = 20\nprint(tuoi >= 13 and tuoi <= 18)', 'int tuoi = 20;\ncout << (tuoi >= 13 && tuoi <= 18) << endl;', 'int tuoi = 20;\nSystem.out.println(tuoi >= 13 && tuoi <= 18);'),
    },
  ],
  moPhong: [
    {
      ten: 'Máy xét từng vế',
      code: noi(ba('tuoi = 15\ncao = 1.5\ndu_tuoi = tuoi >= 12\ndu_cao = cao >= 1.4\nduoc_choi = du_tuoi and du_cao', 'int tuoi = 15;\ndouble cao = 1.5;\nbool duTuoi = tuoi >= 12;\nbool duCao = cao >= 1.4;\nbool duocChoi = duTuoi && duCao;', 'int tuoi = 15;\ndouble cao = 1.5;\nboolean duTuoi = tuoi >= 12;\nboolean duCao = cao >= 1.4;\nboolean duocChoi = duTuoi && duCao;'), ba('print(duoc_choi, not duoc_choi)', 'cout << duocChoi << " " << !duocChoi << endl;', 'System.out.println(duocChoi + " " + !duocChoi);')),
    },
  ],
  that: {
    ten: 'Cửa soát vé phim T13',
    boiCanh: 'Phim dán nhãn T13: từ đủ 13 tuổi mới được xem. Khách cần có vé giấy hoặc vé điện tử, một trong hai là đủ.',
    canh: 'rap-phim',
    code: ba(R`tuoi = int(input())
ve_giay = int(input()) == 1
ve_dien_tu = int(input()) == 1
co_ve = ve_giay or ve_dien_tu
duoc_vao = tuoi >= 13 and co_ve
print(duoc_vao)`, R`int tuoi, a, b;
cin >> tuoi >> a >> b;
bool veGiay = a == 1;
bool veDienTu = b == 1;
bool coVe = veGiay || veDienTu;
bool duocVao = tuoi >= 13 && coVe;
cout << duocVao << endl;`, R`Scanner sc = new Scanner(System.in);
int tuoi = sc.nextInt();
boolean veGiay = sc.nextInt() == 1;
boolean veDienTu = sc.nextInt() == 1;
boolean coVe = veGiay || veDienTu;
boolean duocVao = tuoi >= 13 && coVe;
System.out.println(duocVao);`),
    nut: [
      { k: 'so', ten: 'Tuổi', md: 14, tu: 8, den: 20 },
      { k: 'chon', ten: 'Vé giấy', md: '1', cac: [['0', 'Không'], ['1', 'Có']] },
      { k: 'chon', ten: 'Vé điện tử', md: '0', cac: [['0', 'Không'], ['1', 'Có']] },
    ],
    thu: 'Tắt cả hai loại vé, rồi bật từng loại. Khi nào cửa mở?',
  },
  tap: [
    {
      k: 'chon',
      de: 'Hỏi "`x` có bằng 10 không" thì viết thế nào?',
      chon: ['x == 10', 'x = 10', 'x != 10', 'x => 10'],
      giai: 'Một dấu `=` là cất 10 vào `x`. Muốn hỏi thì cần hai dấu.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: ba('a = 5\nprint(a > 3 and a < 5)', 'int a = 5;\ncout << (a > 3 && a < 5) << endl;', 'int a = 5;\nSystem.out.println(a > 3 && a < 5);'),
      khac: ba(['True', '5', 'Báo lỗi'], ['1', '5', 'true'], ['true', '5', 'Báo lỗi']),
      giai: '5 lớn hơn 3 là đúng, nhưng 5 nhỏ hơn 5 là sai. Và thì cần cả hai cùng đúng.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: ba('n = 8\nprint(n % 2 == 0 or n > 100)', 'int n = 8;\ncout << (n % 2 == 0 || n > 100) << endl;', 'int n = 8;\nSystem.out.println(n % 2 == 0 || n > 100);'),
      khac: ba(['False', '8', '0'], ['0', '8', 'false'], ['false', '8', '0']),
      giai: '8 là số chẵn nên vế đầu đã đúng. Với hoặc, một vế đúng là đủ.',
    },
    {
      k: 'dien',
      de: 'Điền để kiểm tra điểm nằm từ 0 đến 10.',
      code: ba('diem = 7\nhop_le = diem >= 0 __ diem __ 10\nprint(hop_le)', 'int diem = 7;\nbool hopLe = diem >= 0 __ diem __ 10;\ncout << hopLe << endl;', 'int diem = 7;\nboolean hopLe = diem >= 0 __ diem __ 10;\nSystem.out.println(hopLe);'),
      o: ba(['and', '<='], ['&&', '<='], ['&&', '<=']),
      them: ba(['or', '=='], ['||', '=='], ['||', '==']),
      giai: 'Phải thỏa cả hai đầu của khoảng nên dùng và. Dùng hoặc thì điểm 50 cũng lọt.',
    },
    {
      k: 'dien',
      de: 'Cuối tuần là thứ 7 hoặc Chủ nhật (ghi là 8). Điền cho đúng.',
      code: ba('thu = 8\nnghi = thu == 7 __ thu __ 8\nprint(nghi)', 'int thu = 8;\nbool nghi = thu == 7 __ thu __ 8;\ncout << nghi << endl;', 'int thu = 8;\nboolean nghi = thu == 7 __ thu __ 8;\nSystem.out.println(nghi);'),
      o: ba(['or', '=='], ['||', '=='], ['||', '==']),
      them: ba(['and', '='], ['&&', '='], ['&&', '=']),
      giai: 'Không ngày nào vừa là thứ 7 vừa là Chủ nhật, nên dùng và thì luôn sai.',
    },
    {
      k: 'loi',
      de: 'Đoạn code hỏi `n` có chia hết cho cả 2 và 3 không. Với `n = 4` nó trả lời sai. Chạm vào dòng cần sửa.',
      code: ba('n = 4\nkq = n % 2 == 0 or n % 3 == 0\nprint(kq)', 'int n = 4;\nbool kq = n % 2 == 0 || n % 3 == 0;\ncout << kq << endl;', 'int n = 4;\nboolean kq = n % 2 == 0 || n % 3 == 0;\nSystem.out.println(kq);'),
      dong: 2,
      sua: ba('kq = n % 2 == 0 and n % 3 == 0', 'bool kq = n % 2 == 0 && n % 3 == 0;', 'boolean kq = n % 2 == 0 && n % 3 == 0;'),
      giai: 'Chữ "cả" trong đề là dấu hiệu của và. 4 chia hết cho 2 nhưng không chia hết cho 3.',
    },
    {
      k: 'chon',
      de: 'Câu nào ngược nghĩa với "`x` lớn hơn 5"?',
      chon: ['x <= 5', 'x < 5', 'x != 5', 'x == 5'],
      giai: 'Không lớn hơn 5 thì có thể nhỏ hơn hoặc bằng đúng 5.',
    },
    {
      k: 'xep',
      de: 'Xếp để kiểm tra năm 2028 chia hết cho 4.',
      code: ba('nam = 2028\ndu = nam % 4\nchia_het = du == 0\nprint(chia_het)', 'int nam = 2028;\nint du = nam % 4;\nbool chiaHet = du == 0;\ncout << chiaHet << endl;', 'int nam = 2028;\nint du = nam % 4;\nboolean chiaHet = du == 0;\nSystem.out.println(chiaHet);'),
      giai: 'Tính phần dư trước, hỏi phần dư có bằng 0 không, rồi mới in câu trả lời.',
    },
    {
      k: 'viet',
      de: ba('Đọc một số nguyên. In True nếu nó là số chẵn, False nếu lẻ.', 'Đọc một số nguyên. In 1 nếu nó là số chẵn, 0 nếu lẻ.', 'Đọc một số nguyên. In true nếu nó là số chẵn, false nếu lẻ.'),
      goiY: 'Số chẵn thì `n % 2 == 0`.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('n'), ba('print(n % 2 == 0)', 'cout << (n % 2 == 0) << endl;', 'System.out.println(n % 2 == 0);')),
      thu: ['8\n', '7\n', '0\n'],
      giai: ba('In thẳng phép so sánh cũng được, không cần `if`.', 'Khi in một phép so sánh bằng `cout` thì phải đặt nó trong ngoặc.', 'In thẳng phép so sánh cũng được, không cần `if`.'),
    },
    {
      k: 'viet',
      de: 'Đọc ba cạnh `a`, `b`, `c` trên ba dòng. In kết quả của câu hỏi: ba cạnh này có tạo thành tam giác không?',
      goiY: 'Tổng hai cạnh bất kì phải lớn hơn cạnh còn lại. Có ba điều kiện nối bằng và.',
      khung: KHUNG_NHAP,
      mau: noi(docSo('a', 'b', 'c'), ba('kq = a + b > c and a + c > b and b + c > a', 'bool kq = a + b > c && a + c > b && b + c > a;', 'boolean kq = a + b > c && a + c > b && b + c > a;'), inRa('kq')),
      thu: ['3\n4\n5\n', '1\n2\n3\n', '9\n2\n3\n', '5\n5\n5\n'],
      giai: 'Bộ 1, 2, 3 không thành tam giác, vì 1 cộng 2 chỉ bằng 3 chứ không lớn hơn.',
    },
  ],
}
