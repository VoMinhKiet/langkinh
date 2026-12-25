import { ba, docSo, KHUNG_NHAP, noi, R, type BaiHoc } from '../khoaHoc.ts'

export const BAI: BaiHoc = {
  id: 'con-tro',
  nho: {
    code: ba(R`a = [1, 2]
b = a        # cùng trỏ tới một danh sách
b[0] = 9     # a cũng thấy 9
c = a.copy() # bản chép riêng`, R`int a = 5;
int *p = &a;   // p giu dia chi cua a
*p = 9;        // sua a qua p
cout << a;     // 9`, R`int[] a = {1, 2};
int[] b = a;          // cùng trỏ tới một mảng
b[0] = 9;             // a cũng thấy 9
int[] c = a.clone();  // bản chép riêng`),
    chu: ba('Python không có con trỏ để tự viết, nhưng mỗi biến chứa một mũi tên chỉ tới dữ liệu.', '`&a` là hỏi địa chỉ, `*p` là đi tới địa chỉ đó.', 'Java không cho tự viết con trỏ, nhưng biến mảng và đối tượng là mũi tên chỉ tới dữ liệu.'),
  },
  trongAI: 'Một mô hình AI nặng hàng chục GB. Không ai chép nó cho từng người dùng, mọi yêu cầu cùng trỏ tới một bản nằm sẵn trong bộ nhớ.',
  hoc: [
    {
      ten: ba('Biến là mũi tên', 'Ô nhớ nào cũng có địa chỉ', 'Biến mảng là mũi tên'),
      chu: ba('Danh sách nằm ở một chỗ trong bộ nhớ, biến chỉ giữ mũi tên tới đó. `b = a` là chép mũi tên, không chép danh sách.', 'Bộ nhớ như dãy nhà có số nhà. `&a` cho biết số nhà của `a`. Con trỏ là biến dùng để cất số nhà, khai báo `int *p`.', 'Mảng nằm ở một chỗ trong bộ nhớ, biến chỉ giữ mũi tên tới đó. `b = a` là chép mũi tên, không chép mảng.'),
      code: ba('a = [1, 2, 3]\nb = a\nb[0] = 9\nprint(a[0])\nprint(a is b)', 'int a = 5;\nint *p = &a;\ncout << *p << endl;\ncout << (p == &a) << endl;', 'int[] a = {1, 2, 3};\nint[] b = a;\nb[0] = 9;\nSystem.out.println(a[0]);\nSystem.out.println(a == b);'),
    },
    {
      ten: ba('Muốn bản riêng thì phải chép', 'Đi theo mũi tên', 'Muốn bản riêng thì phải chép'),
      chu: ba('`a.copy()` tạo một danh sách mới có cùng nội dung. Sửa bản chép thì bản gốc không đổi.', '`*p` là ô nhớ mà `p` đang chỉ tới. Đọc `*p` là đọc `a`, gán `*p` là sửa `a`.', '`a.clone()` tạo một mảng mới có cùng nội dung. Sửa bản chép thì bản gốc không đổi.'),
      code: ba('a = [1, 2, 3]\nb = a.copy()\nb[0] = 9\nprint(a[0], b[0])', 'int a = 5;\nint *p = &a;\n*p = 9;\ncout << a << endl;', 'int[] a = {1, 2, 3};\nint[] b = a.clone();\nb[0] = 9;\nSystem.out.println(a[0] + " " + b[0]);'),
    },
    {
      ten: 'Để hàm sửa được biến bên ngoài',
      chu: ba('Đưa danh sách vào hàm là đưa mũi tên, nên hàm sửa được danh sách gốc. Đưa một số thì hàm chỉ nhận được bản chép.', 'Đưa một số vào hàm thì hàm nhận bản chép. Đưa địa chỉ vào thì hàm sửa được biến gốc. Con trỏ chưa chỉ tới đâu thì gán `nullptr`.', 'Đưa mảng vào hàm là đưa mũi tên, nên hàm sửa được mảng gốc. Đưa một số thì hàm chỉ nhận được bản chép. Mũi tên chưa chỉ tới đâu là `null`.'),
      code: ba('def tang(x):\n    x[0] += 1\n---\na = [5]\ntang(a)\nprint(a[0])', 'void tang(int *x) {\n    *x += 1;\n}\n---\nint a = 5;\ntang(&a);\ncout << a << endl;', 'static void tang(int[] x) {\n    x[0] += 1;\n}\n---\nint[] a = {5};\ntang(a);\nSystem.out.println(a[0]);'),
    },
  ],
  moPhong: [
    { ten: 'Mũi tên chỉ đi đâu', code: ba('a = [5, 7]\nb = [1, 2]\np = a\np[0] = 9\np = b\np[1] = 4\nprint(a[0], b[1])', 'int a = 5;\nint b = 7;\nint *p = &a;\n*p = 9;\np = &b;\n*p = *p + 1;\ncout << a << " " << b << endl;', 'int[] a = {5, 7};\nint[] b = {1, 2};\nint[] p = a;\np[0] = 9;\np = b;\np[1] = 4;\nSystem.out.println(a[0] + " " + b[1]);') },
    { ten: 'Hàm sửa biến bên ngoài', code: ba('def doi_cho(x):\n    tam = x[0]\n    x[0] = x[1]\n    x[1] = tam\n---\na = [3, 8]\ndoi_cho(a)\nprint(a[0], a[1])', 'void doiCho(int *x, int *y) {\n    int tam = *x;\n    *x = *y;\n    *y = tam;\n}\n---\nint a = 3, b = 8;\ndoiCho(&a, &b);\ncout << a << " " << b << endl;', 'static void doiCho(int[] x) {\n    int tam = x[0];\n    x[0] = x[1];\n    x[1] = tam;\n}\n---\nint[] a = {3, 8};\ndoiCho(a);\nSystem.out.println(a[0] + " " + a[1]);') },
  ],
  that: {
    ten: 'Người đưa thư',
    boiCanh: 'Ba phòng trọ có sẵn vài lá thư. Người đưa thư chỉ cầm mảnh giấy ghi địa chỉ, tới đúng phòng đó rồi bỏ thư vào.',
    canh: 'phong-tro',
    code: ba(R`phong = [[2], [5], [1]]
so = int(input())
thu = int(input())
p = phong[so]
p[0] += thu
print(phong[0][0], phong[1][0], phong[2][0])`, R`int phong[3] = {2, 5, 1};
int so, thu;
cin >> so >> thu;
int *p = &phong[so];
*p += thu;
cout << phong[0] << " " << phong[1] << " " << phong[2] << endl;`, R`Scanner sc = new Scanner(System.in);
int[][] phong = {{2}, {5}, {1}};
int so = sc.nextInt();
int thu = sc.nextInt();
int[] p = phong[so];
p[0] += thu;
System.out.println(phong[0][0] + " " + phong[1][0] + " " + phong[2][0]);`),
    nut: [
      { k: 'so', ten: 'Tới phòng số', md: 1, tu: 0, den: 2 },
      { k: 'so', ten: 'Số thư mang tới', md: 3, tu: 0, den: 5, donVi: 'lá' },
    ],
    thu: 'Code chỉ sửa qua `p`, không nhắc tới `phong` nữa. Vì sao số thư trong phòng vẫn đổi?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: ba('a = [1, 2, 3]\nb = a\nb[1] = 7\nprint(a[1])', 'int a = 4;\nint *p = &a;\n*p = *p + 3;\ncout << a << endl;', 'int[] a = {1, 2, 3};\nint[] b = a;\nb[1] = 7;\nSystem.out.println(a[1]);'),
      khac: ba(['2', '1', '9'], ['4', '3', '43'], ['2', '1', '9']),
      giai: ba('`a` và `b` cùng chỉ tới một danh sách, sửa qua tên nào cũng vậy.', '`*p` chính là `a`, nên `a` thành 7.', '`a` và `b` cùng chỉ tới một mảng, sửa qua tên nào cũng vậy.'),
    },
    {
      k: 'chon',
      de: ba('`b = a` với `a` là danh sách nghĩa là gì?', '`int *p = &a;` nghĩa là gì?', '`int[] b = a;` nghĩa là gì?'),
      chon: ba(['b chỉ tới cùng danh sách với a', 'b là bản chép riêng của a', 'b nhận phần tử đầu của a', 'a bị xóa, chỉ còn b'], ['p giữ địa chỉ của a', 'p giữ giá trị của a', 'p bằng a nhân với chính nó', 'a giữ địa chỉ của p'], ['b chỉ tới cùng mảng với a', 'b là bản chép riêng của a', 'b nhận phần tử đầu của a', 'a bị xóa, chỉ còn b']),
      giai: ba('Muốn bản chép riêng thì phải gọi `a.copy()`.', '`&` là hỏi địa chỉ. Giá trị thì phải đi theo mũi tên bằng `*p`.', 'Muốn bản chép riêng thì phải gọi `a.clone()`.'),
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: ba('a = [1, 2]\nb = a.copy()\nb[0] = 5\nprint(a[0], b[0])', 'int a = 1, b = 2;\nint *p = &a;\np = &b;\n*p = 5;\ncout << a << " " << b << endl;', 'int[] a = {1, 2};\nint[] b = a.clone();\nb[0] = 5;\nSystem.out.println(a[0] + " " + b[0]);'),
      khac: ba(['5 5', '5 1', '1 1'], ['5 2', '5 5', '1 2'], ['5 5', '5 1', '1 1']),
      giai: ba('`copy()` tạo danh sách khác, nên `a` không bị ảnh hưởng.', 'Trước khi gán, `p` đã chuyển sang chỉ `b`. Chỉ `b` đổi thành 5.', '`clone()` tạo mảng khác, nên `a` không bị ảnh hưởng.'),
    },
    {
      k: 'dien',
      de: ba('Điền để `b` là bản chép riêng, `a` vẫn giữ số 1.', 'Điền để `p` chỉ tới `a` rồi đổi `a` thành 10.', 'Điền để `b` là bản chép riêng, `a` vẫn giữ số 1.'),
      code: ba('a = [1, 2]\nb = a.__()\n__[0] = 8\nprint(a[0])', 'int a = 1;\nint *p = __a;\n__p = 10;\ncout << a << endl;', 'int[] a = {1, 2};\nint[] b = a.__();\n__[0] = 8;\nSystem.out.println(a[0]);'),
      o: ba(['copy', 'b'], ['&', '*'], ['clone', 'b']),
      them: ba(['append', 'a'], ['+', '-'], ['length', 'a']),
      giai: ba('Chép xong thì sửa `b`, `a` không đổi.', 'Lấy địa chỉ bằng `&`, đi tới ô nhớ bằng `*`.', 'Chép xong thì sửa `b`, `a` không đổi.'),
    },
    {
      k: 'dien',
      de: 'Điền để hàm cộng thêm 10 vào biến bên ngoài.',
      code: ba('def cong(x):\n    x[__] += 10\n---\na = [5]\ncong(__)\nprint(a[0])', 'void cong(int *x) {\n    __ += 10;\n}\n---\nint a = 5;\ncong(__);\ncout << a << endl;', 'static void cong(int[] x) {\n    x[__] += 10;\n}\n---\nint[] a = {5};\ncong(__);\nSystem.out.println(a[0]);'),
      o: ba(['0', 'a'], ['*x', '&a'], ['0', 'a']),
      them: ba(['1', 'a[0]'], ['x', 'a'], ['1', 'a[0]']),
      giai: ba('Đưa cả danh sách vào thì hàm mới sửa được. Đưa `a[0]` thì chỉ là đưa số 5.', 'Đưa địa chỉ vào, và sửa ô nhớ ở địa chỉ đó.', 'Đưa cả mảng vào thì hàm mới sửa được. Đưa `a[0]` thì chỉ là đưa số 5.'),
    },
    {
      k: 'loi',
      de: ba('Muốn giữ nguyên bản gốc `a`, nhưng máy in 9. Chạm vào dòng sai.', 'Trình biên dịch báo lỗi. Chạm vào dòng sai.', 'Muốn giữ nguyên bản gốc `a`, nhưng máy in 9. Chạm vào dòng sai.'),
      code: ba('a = [1, 2]\nb = a\nb[0] = 9\nprint(a[0])', 'int a = 1;\nint *p = a;\n*p = 9;\ncout << a << endl;', 'int[] a = {1, 2};\nint[] b = a;\nb[0] = 9;\nSystem.out.println(a[0]);'),
      dong: 2,
      sua: ba('b = a.copy()', 'int *p = &a;', 'int[] b = a.clone();'),
      giai: ba('`b = a` chỉ chép mũi tên. Phải dùng `copy()`.', 'Con trỏ cần địa chỉ, phải viết `&a`.', '`b = a` chỉ chép mũi tên. Phải dùng `clone()`.'),
    },
    {
      k: 'chon',
      de: ba('Biến có giá trị `None` nghĩa là gì?', 'Con trỏ bằng `nullptr` nghĩa là gì?', 'Biến mảng bằng `null` nghĩa là gì?'),
      chon: ['Nó chưa chỉ tới dữ liệu nào', 'Nó chỉ tới số 0', 'Nó chỉ tới chính nó', 'Dữ liệu bên trong bị xóa hết'],
      giai: ba('Lấy `None[0]` là Python báo lỗi, vì không có gì ở đó.', 'Đi theo `nullptr` bằng `*p` là chương trình sập, nên phải kiểm tra trước khi dùng.', 'Dùng biến `null` là Java báo `NullPointerException`, nên phải kiểm tra trước khi dùng.'),
    },
    {
      k: 'xep',
      de: 'Xếp để đổi chỗ hai giá trị nhờ mũi tên, rồi in 8 3.',
      code: ba('a = [3, 8]\np = a\ntam = p[0]\np[0] = p[1]\np[1] = tam\nprint(a[0], a[1])', 'int a = 3, b = 8;\nint *p = &a, *q = &b;\nint tam = *p;\n*p = *q;\n*q = tam;\ncout << a << " " << b << endl;', 'int[] a = {3, 8};\nint[] p = a;\nint tam = p[0];\np[0] = p[1];\np[1] = tam;\nSystem.out.println(a[0] + " " + a[1]);'),
      giai: 'Vẫn là cách đổi chỗ bằng cốc thứ ba, chỉ khác là làm qua mũi tên.',
    },
    {
      k: 'viet',
      de: ba('Viết hàm `gap_doi(x)` nhân đôi phần tử đầu của danh sách `x`. Phần còn lại đã có sẵn.', 'Viết hàm `gapDoi(int *x)` nhân đôi biến mà `x` chỉ tới. Phần còn lại đã có sẵn.', 'Viết hàm `gapDoi(int[] x)` nhân đôi phần tử đầu của mảng `x`. Phần còn lại đã có sẵn.'),
      khung: ba('def gap_doi(x):\n    # viết ở đây\n    pass\n---\na = [int(input())]\ngap_doi(a)\nprint(a[0])', 'void gapDoi(int *x) {\n    // viet o day\n}\n---\nint a;\ncin >> a;\ngapDoi(&a);\ncout << a << endl;', 'static void gapDoi(int[] x) {\n    // viết ở đây\n}\n---\nScanner sc = new Scanner(System.in);\nint[] a = {sc.nextInt()};\ngapDoi(a);\nSystem.out.println(a[0]);'),
      mau: ba('def gap_doi(x):\n    x[0] = x[0] * 2\n---\na = [int(input())]\ngap_doi(a)\nprint(a[0])', 'void gapDoi(int *x) {\n    *x = *x * 2;\n}\n---\nint a;\ncin >> a;\ngapDoi(&a);\ncout << a << endl;', 'static void gapDoi(int[] x) {\n    x[0] = x[0] * 2;\n}\n---\nScanner sc = new Scanner(System.in);\nint[] a = {sc.nextInt()};\ngapDoi(a);\nSystem.out.println(a[0]);'),
      thu: ['6\n', '-5\n', '0\n'],
      giai: 'Hàm không `return` gì mà biến bên ngoài vẫn đổi, vì hàm đi theo mũi tên tới tận nơi.',
    },
    {
      k: 'viet',
      de: ba('Đọc hai số `a`, `b`. Cất vào danh sách `x`, chép ra danh sách `y` riêng, đổi `y[0]` thành 0. In `x[0]` và `y[0]` cách nhau một dấu cách.', 'Đọc hai số `a`, `b` trên hai dòng. Cho con trỏ `p` chỉ tới số lớn hơn, đổi số đó thành 0 qua `p`. In `a` và `b` cách nhau một dấu cách.', 'Đọc hai số `a`, `b`. Cất vào mảng `x`, chép ra mảng `y` riêng, đổi `y[0]` thành 0. In `x[0]` và `y[0]` cách nhau một dấu cách.'),
      khung: KHUNG_NHAP,
      mau: noi(docSo('a', 'b'), ba('x = [a, b]\ny = x.copy()\ny[0] = 0\nprint(x[0], y[0])', 'int *p = &a;\nif (b > a) p = &b;\n*p = 0;\ncout << a << " " << b << endl;', 'int[] x = {a, b};\nint[] y = x.clone();\ny[0] = 0;\nSystem.out.println(x[0] + " " + y[0]);')),
      thu: ['3\n8\n', '9\n2\n'],
      giai: ba('In ra số gốc và số 0. Nếu ra hai số 0 thì bạn mới chép mũi tên.', 'Con trỏ cho phép chọn biến lúc chương trình đang chạy, rồi sửa qua một tên duy nhất.', 'In ra số gốc và số 0. Nếu ra hai số 0 thì bạn mới chép mũi tên.'),
    },
  ],
}
