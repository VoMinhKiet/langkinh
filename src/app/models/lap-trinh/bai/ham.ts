import { ba, CAT, docSo, ham, inRa, khoi, lenh, noi, R, tra, type BaiHoc } from '../khoaHoc.ts'


export const BAI: BaiHoc = {
  id: 'ham',
  nho: {
    code: ba(R`def tong(a, b):
    return a + b

print(tong(3, 4))   # 7`, R`int tong(int a, int b) {
    return a + b;
}

cout << tong(3, 4);   // 7`, R`static int tong(int a, int b) {
    return a + b;
}

System.out.println(tong(3, 4));   // 7`),
    chu: 'Hàm là cái máy: bỏ nguyên liệu vào ngoặc, `return` đưa thành phẩm ra.',
  },
  trongAI: 'Bản thân một mô hình AI cũng là một hàm rất lớn: đưa câu hỏi vào, nhận câu trả lời ra. Lập trình viên gọi nó bằng đúng một dòng.',
  hoc: [
    {
      ten: 'Viết một lần, gọi nhiều lần',
      chu: ba('`def tên(...):` để tạo hàm. Tạo xong hàm chưa chạy, phải gọi tên nó kèm ngoặc thì mới chạy.', 'Hàm viết phía trên `main`. `void` là hàm chỉ làm việc, không trả gì. Tạo xong hàm chưa chạy, phải gọi thì mới chạy.', 'Hàm viết trong lớp, cạnh `main`, có chữ `static`. `void` là hàm chỉ làm việc, không trả gì. Phải gọi thì hàm mới chạy.'),
      code: ba('def chao():\n    print("Xin chào")\n---\nchao()\nchao()', 'void chao() {\n    cout << "Xin chao" << endl;\n}\n---\nchao();\nchao();', 'static void chao() {\n    System.out.println("Xin chào");\n}\n---\nchao();\nchao();'),
    },
    {
      ten: 'Tham số và return',
      chu: 'Tham số là hộp nhận giá trị lúc gọi. `return` trả kết quả về đúng chỗ đã gọi và kết thúc hàm luôn. In ra màn hình không phải là trả về.',
      code: noi(ham('dien_tich', ['d', 'r'], tra('d * r')), CAT, lenh('s = dien_tich(5, 3)', 'int s = dien_tich(5, 3);'), inRa('s + 1')),
    },
    {
      ten: 'Hộp bên trong hàm là hộp riêng',
      chu: 'Biến tạo trong hàm chỉ sống trong hàm. Truyền một số vào thì hàm nhận bản chép, sửa bản chép không đụng tới biến gốc.',
      code: noi(ham('gap_doi', ['x'], noi(lenh('x = x * 2', 'x = x * 2;'), tra('x'))), CAT, lenh('x = 5', 'int x = 5;'), inRa('gap_doi(x)'), inRa('x')),
    },
  ],
  moPhong: [
    { ten: 'Gọi hàm rồi quay về', code: noi(ham('tong', ['a', 'b'], noi(lenh('kq = a + b', 'int kq = a + b;'), tra('kq'))), CAT, lenh('x = tong(3, 4)', 'int x = tong(3, 4);'), lenh('y = tong(x, 10)', 'int y = tong(x, 10);'), inRa('y')) },
  ],
  that: {
    ten: 'Máy ép nước',
    boiCanh: 'Mỗi quả cho 80 ml nước. Máy là một hàm: bỏ số quả vào, nhận lại số ml. Ép cam rồi ép táo đều dùng cùng một máy.',
    canh: 'may-ep',
    code: ba(R`def ep(so_qua):
    ml = so_qua * 80
    return ml
---
cam = int(input())
tao = int(input())
ly_cam = ep(cam)
ly_tao = ep(tao)
print(ly_cam, ly_tao)`, R`int ep(int soQua) {
    int ml = soQua * 80;
    return ml;
}
---
int cam, tao;
cin >> cam >> tao;
int lyCam = ep(cam);
int lyTao = ep(tao);
cout << lyCam << " " << lyTao << endl;`, R`static int ep(int soQua) {
    int ml = soQua * 80;
    return ml;
}
---
Scanner sc = new Scanner(System.in);
int cam = sc.nextInt();
int tao = sc.nextInt();
int lyCam = ep(cam);
int lyTao = ep(tao);
System.out.println(lyCam + " " + lyTao);`),
    nut: [
      { k: 'so', ten: 'Cam', md: 3, tu: 0, den: 5, donVi: 'quả' },
      { k: 'so', ten: 'Táo', md: 2, tu: 0, den: 5, donVi: 'quả' },
    ],
    thu: 'Hàm được viết một lần nhưng chạy mấy lần?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: noi(ham('f', ['x'], tra('x * x')), CAT, inRa('f(3) + f(2)')),
      khac: ['25', '10', '36'],
      giai: '`f(3)` trả về 9, `f(2)` trả về 4, cộng lại là 13.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: noi(ham('doi', ['a'], noi(lenh('a = 100', 'a = 100;'), tra('a'))), CAT, lenh('a = 1\ndoi(a)', 'int a = 1;\ndoi(a);'), inRa('a')),
      khac: ['100', '101', 'Báo lỗi'],
      giai: 'Hàm chỉ sửa hộp `a` của riêng nó. Hộp `a` bên ngoài vẫn là 1, vì kết quả trả về không được cất lại.',
    },
    {
      k: 'chon',
      de: '`return` làm gì?',
      chon: ['Trả kết quả về chỗ gọi và kết thúc hàm', 'In kết quả ra màn hình', 'Chạy lại hàm từ đầu', 'Xóa hàm khỏi chương trình'],
      giai: 'Muốn thấy kết quả trên màn hình thì phải in giá trị mà hàm trả về.',
    },
    {
      k: 'dien',
      de: 'Điền để hàm trả về chu vi hình chữ nhật.',
      code: noi(ham('chu_vi', ['d', 'r'], lenh('__ (d + r) * 2', '__ (d + r) * 2;')), CAT, inRa('__(5, 3)')),
      o: ['return', 'chu_vi'],
      them: ['int', 'd'],
      giai: 'Trả về bằng `return`, gọi hàm bằng đúng tên của nó.',
    },
    {
      k: 'dien',
      de: 'Điền để hàm trả về số lớn hơn.',
      code: noi(ham('lon_hon', ['a', 'b'], noi(khoi('if a > b', 'if (a > b)', tra('__')), tra('__'))), CAT, inRa('lon_hon(4, 9)')),
      o: ['a', 'b'],
      them: ['a > b', '0'],
      giai: 'Gặp `return a` là hàm dừng ngay, nên dòng cuối chỉ chạy khi `a` không lớn hơn.',
    },
    {
      k: 'loi',
      de: ba('Phải in 10 nhưng máy in None. Chạm vào dòng sai.', 'Trình biên dịch báo lỗi. Chạm vào dòng sai.', 'Trình biên dịch báo lỗi. Chạm vào dòng sai.'),
      code: ba('def gap_doi(x):\n    x * 2\n---\nprint(gap_doi(5))', 'int gapDoi(int x) {\n    return x * 2;\n}\n---\nint kq = gapDoi(5, 2);\ncout << kq << endl;', 'static int gapDoi(int x) {\n    return x * 2;\n}\n---\nint kq = gapDoi(5, 2);\nSystem.out.println(kq);'),
      dong: ba(2, 6, 6),
      sua: ba('    return x * 2', '    int kq = gapDoi(5);', '    int kq = gapDoi(5);'),
      giai: ba('Hàm tính xong mà không `return` thì kết quả bị bỏ đi, chỗ gọi nhận `None`.', 'Hàm có một tham số thì lúc gọi chỉ được đưa một giá trị.', 'Hàm có một tham số thì lúc gọi chỉ được đưa một giá trị.'),
    },
    {
      k: 'xep',
      de: 'Xếp để tạo hàm cộng thuế 10% rồi dùng nó.',
      code: noi(ham('co_thue', ['gia'], noi(lenh('thue = gia * 10 // 100', 'int thue = gia * 10 / 100;'), tra('gia + thue'))), CAT, inRa('co_thue(200)')),
      giai: 'Trong hàm, phải tính thuế xong mới trả về được.',
    },
    {
      k: 'viet',
      de: 'Viết hàm `binh_phuong(x)` trả về `x * x`. Phần đọc số và in đã có sẵn.',
      khung: noi(ham('binh_phuong', ['x'], lenh('# viết tiếp ở đây\nreturn 0', '// viet tiep o day\nreturn 0;')), CAT, docSo('n'), inRa('binh_phuong(n)')),
      mau: noi(ham('binh_phuong', ['x'], tra('x * x')), CAT, docSo('n'), inRa('binh_phuong(n)')),
      thu: ['4\n', '-3\n', '0\n'],
      giai: 'Hàm không cần biết số tới từ đâu. Nó chỉ nhận `x` và trả kết quả.',
    },
    {
      k: 'viet',
      de: 'Viết hàm trả về tổng các số từ 1 đến `n`. Đọc hai số `a`, `b` trên hai dòng, in hai tổng tương ứng trên hai dòng.',
      goiY: 'Trong hàm dùng vòng `for` cộng dồn, cuối hàm `return`.',
      khung: noi(ham('tong_den', ['n'], lenh('return 0', 'return 0;')), CAT, docSo('a', 'b'), inRa('tong_den(a)'), inRa('tong_den(b)')),
      mau: noi(ham('tong_den', ['n'], noi(lenh('s = 0', 'int s = 0;'), khoi('for i in range(1, n + 1)', 'for (int i = 1; i <= n; i++)', lenh('s += i', 's += i;')), tra('s'))), CAT, docSo('a', 'b'), inRa('tong_den(a)'), inRa('tong_den(b)')),
      thu: ['5\n10\n', '1\n100\n'],
      giai: 'Một hàm dùng cho cả hai số, không phải chép vòng lặp hai lần.',
    },
    {
      k: 'viet',
      de: 'Viết hàm kiểm tra số nguyên tố, trả về 1 nếu đúng, 0 nếu sai. Đọc `n` và in kết quả.',
      goiY: 'Thử chia `n` cho các số từ 2 tới khi `i * i > n`. Chia hết một lần là không phải số nguyên tố.',
      khung: noi(ham('nguyen_to', ['n'], lenh('return 0', 'return 0;')), CAT, docSo('n'), inRa('nguyen_to(n)')),
      mau: noi(ham('nguyen_to', ['n'], noi(khoi('if n < 2', 'if (n < 2)', tra('0')), lenh('i = 2', 'int i = 2;'), khoi('while i * i <= n', 'while (i * i <= n)', noi(khoi('if n % i == 0', 'if (n % i == 0)', tra('0')), lenh('i += 1', 'i++;'))), tra('1'))), CAT, docSo('n'), inRa('nguyen_to(n)')),
      thu: ['7\n', '9\n', '1\n', '2\n', '97\n'],
      giai: 'Số 1 không phải số nguyên tố, số 2 thì có. Hai trường hợp này hay bị quên nhất.',
    },
  ],
}
