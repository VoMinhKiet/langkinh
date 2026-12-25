import { ba, KHUNG_NHAP, R, type BaiHoc } from '../khoaHoc.ts'

const HS = ba(R`class HocSinh:
    def __init__(self, ten, diem):
        self.ten = ten
        self.diem = diem`, R`struct HocSinh {
    string ten;
    double diem;
};`, R`static class HocSinh {
    String ten;
    double diem;
    HocSinh(String ten, double diem) {
        this.ten = ten;
        this.diem = diem;
    }
}`) as { py: string; cpp: string; java: string }
const voi = (py: string, cpp: string, java: string) => ba(`${HS.py}\n---\n${py}`, `${HS.cpp}\n---\n${cpp}`, `${HS.java}\n---\n${java}`)
const O = { py: 'class O:\n    def __init__(self, dai, rong):\n        self.dai = dai\n        self.rong = rong', cpp: 'struct O {\n    int dai;\n    int rong;\n};', java: 'static class O {\n    int dai;\n    int rong;\n    O(int dai, int rong) {\n        this.dai = dai;\n        this.rong = rong;\n    }\n}' }
const voiO = (py: string, cpp: string, java: string) => ba(`${O.py}\n---\n${py}`, `${O.cpp}\n---\n${cpp}`, `${O.java}\n---\n${java}`)

export const BAI: BaiHoc = {
  id: 'struct',
  nho: {
    code: ba(R`class HocSinh:
    def __init__(self, ten, diem):
        self.ten = ten
        self.diem = diem

hs = HocSinh("Lan", 9)
print(hs.ten)`, R`struct HocSinh {
    string ten;
    double diem;
};

HocSinh hs = {"Lan", 9};
cout << hs.ten;`, R`static class HocSinh {
    String ten;
    double diem;
}

HocSinh hs = new HocSinh();
hs.ten = "Lan";`),
    chu: ba('Python và Java không có `struct`, dùng `class` thay thế. Dấu chấm đọc là "của".', 'Dấu chấm đọc là "của": `hs.ten` là tên của `hs`. Sau `}` phải có dấu `;`.', 'Java không có `struct`, dùng `class` thay thế. Dấu chấm đọc là "của".'),
  },
  trongAI: 'Mỗi tin nhắn gửi tới chatbot được gói thành một bản ghi gồm người gửi, nội dung và thời gian. Cả cuộc trò chuyện là một mảng các bản ghi đó.',
  hoc: [
    {
      ten: 'Gói nhiều thông tin thành một thẻ',
      chu: ba('Tên, điểm của một học sinh nên đi cùng nhau. `class` là khuôn thẻ, hàm `__init__` điền thông tin lúc tạo thẻ mới, `self` là chính thẻ đó.', 'Tên, điểm của một học sinh nên đi cùng nhau. `struct` là khuôn thẻ, mỗi biến kiểu `HocSinh` là một thẻ.', 'Tên, điểm của một học sinh nên đi cùng nhau. `class` là khuôn thẻ, `new` tạo thẻ mới, hàm cùng tên với lớp điền thông tin, `this` là chính thẻ đó.'),
      code: voi('hs = HocSinh("Lan", 9)\nprint(hs.ten, hs.diem)', 'HocSinh hs = {"Lan", 9};\ncout << hs.ten << " " << hs.diem << endl;', 'HocSinh hs = new HocSinh("Lan", 9);\nSystem.out.println(hs.ten + " " + hs.diem);'),
    },
    {
      ten: 'Đọc và sửa bằng dấu chấm',
      chu: '`hs.diem` là điểm của thẻ `hs`. Đọc hay gán đều dùng như một biến bình thường.',
      code: voi('hs = HocSinh("Lan", 7)\nhs.diem += 2\nprint(hs.diem)', 'HocSinh hs = {"Lan", 7};\nhs.diem += 2;\ncout << hs.diem << endl;', 'HocSinh hs = new HocSinh("Lan", 7);\nhs.diem += 2;\nSystem.out.println(hs.diem);'),
    },
    {
      ten: 'Cả lớp là một mảng thẻ',
      chu: 'Mảng các thẻ giữ được cả danh sách lớp. Lấy thẻ thứ `i` rồi chấm vào thông tin cần dùng.',
      code: voi('lop = [HocSinh("Lan", 9), HocSinh("Nam", 6)]\nfor hs in lop:\n    print(hs.ten, hs.diem)', 'HocSinh lop[2] = {{"Lan", 9}, {"Nam", 6}};\nfor (int i = 0; i < 2; i++) {\n    cout << lop[i].ten << " " << lop[i].diem << endl;\n}', 'HocSinh[] lop = {new HocSinh("Lan", 9), new HocSinh("Nam", 6)};\nfor (int i = 0; i < 2; i++) {\n    System.out.println(lop[i].ten + " " + lop[i].diem);\n}'),
    },
  ],
  moPhong: [
    { ten: 'Hai thẻ học sinh', code: voi('a = HocSinh("Lan", 7)\nb = HocSinh("Nam", 8)\na.diem = b.diem + 1\nprint(a.ten, a.diem)', 'HocSinh a = {"Lan", 7};\nHocSinh b = {"Nam", 8};\na.diem = b.diem + 1;\ncout << a.ten << " " << a.diem << endl;', 'HocSinh a = new HocSinh("Lan", 7);\nHocSinh b = new HocSinh("Nam", 8);\na.diem = b.diem + 1;\nSystem.out.println(a.ten + " " + a.diem);') },
  ],
  that: {
    ten: 'Thẻ nhân vật',
    boiCanh: 'Mỗi nhân vật trong game là một thẻ gồm tên, máu và sức đánh. Hiệp sĩ đánh Rồng, máu của Rồng giảm theo sức đánh.',
    canh: 'the-nhan-vat',
    code: ba(R`class NhanVat:
    def __init__(self, ten, mau, suc):
        self.ten = ten
        self.mau = mau
        self.suc = suc
---
suc = int(input())
lan = int(input())
hiep_si = NhanVat("Hiep si", 50, suc)
rong = NhanVat("Rong", 100, 20)
for i in range(lan):
    rong.mau -= hiep_si.suc
if rong.mau < 0:
    rong.mau = 0
print(rong.ten, rong.mau)`, R`struct NhanVat {
    string ten;
    int mau;
    int suc;
};
---
int suc, lan;
cin >> suc >> lan;
NhanVat hiepSi = {"Hiep si", 50, suc};
NhanVat rong = {"Rong", 100, 20};
for (int i = 0; i < lan; i++) {
    rong.mau -= hiepSi.suc;
}
if (rong.mau < 0) {
    rong.mau = 0;
}
cout << rong.ten << " " << rong.mau << endl;`, R`static class NhanVat {
    String ten;
    int mau;
    int suc;
    NhanVat(String ten, int mau, int suc) {
        this.ten = ten;
        this.mau = mau;
        this.suc = suc;
    }
}
---
Scanner sc = new Scanner(System.in);
int suc = sc.nextInt();
int lan = sc.nextInt();
NhanVat hiepSi = new NhanVat("Hiep si", 50, suc);
NhanVat rong = new NhanVat("Rong", 100, 20);
for (int i = 0; i < lan; i++) {
    rong.mau -= hiepSi.suc;
}
if (rong.mau < 0) {
    rong.mau = 0;
}
System.out.println(rong.ten + " " + rong.mau);`),
    nut: [
      { k: 'so', ten: 'Sức đánh', md: 15, tu: 5, den: 40, buoc: 5 },
      { k: 'so', ten: 'Số lần đánh', md: 3, tu: 0, den: 6, donVi: 'lần' },
    ],
    thu: 'Bỏ câu `if` thì máu Rồng có thể ra số bao nhiêu?',
  },
  tap: [
    {
      k: 'doan',
      de: 'Màn hình hiện số nào?',
      code: voiO('a = O(4, 3)\nprint(a.dai * a.rong)', 'O a = {4, 3};\ncout << a.dai * a.rong << endl;', 'O a = new O(4, 3);\nSystem.out.println(a.dai * a.rong);'),
      khac: ['7', '43', '14'],
      giai: 'Lấy dài của `a` là 4, rộng của `a` là 3, nhân lại được 12.',
    },
    {
      k: 'chon',
      de: 'Lấy điểm của học sinh `hs` thì viết thế nào?',
      chon: ['hs.diem', 'diem.hs', 'hs[diem]', 'hs(diem)'],
      giai: 'Tên thẻ đứng trước, thông tin cần lấy đứng sau dấu chấm.',
    },
    {
      k: 'doan',
      de: 'Màn hình hiện gì?',
      code: voiO('a = O(1, 2)\nb = O(5, 6)\na.dai = b.rong\nprint(a.dai, b.dai)', 'O a = {1, 2};\nO b = {5, 6};\na.dai = b.rong;\ncout << a.dai << " " << b.dai << endl;', 'O a = new O(1, 2);\nO b = new O(5, 6);\na.dai = b.rong;\nSystem.out.println(a.dai + " " + b.dai);'),
      khac: ['5 5', '6 6', '1 5'],
      giai: '`a.dai` nhận rộng của `b` là 6. Thẻ `b` không bị đụng tới nên dài vẫn là 5.',
    },
    {
      k: 'dien',
      de: 'Điền để tạo thẻ rồi in tên.',
      code: voi('hs = __("Mai", 8)\nprint(hs.__)', '__ hs = {"Mai", 8};\ncout << hs.__ << endl;', 'HocSinh hs = __ HocSinh("Mai", 8);\nSystem.out.println(hs.__);'),
      o: ba(['HocSinh', 'ten'], ['HocSinh', 'ten'], ['new', 'ten']),
      them: ba(['class', 'Mai'], ['struct', 'Mai'], ['class', 'Mai']),
      giai: ba('Gọi tên lớp như gọi hàm để tạo thẻ mới.', 'Tên struct dùng như một kiểu dữ liệu mới.', '`new` tạo ra một thẻ mới từ khuôn.'),
    },
    {
      k: 'dien',
      de: 'Điền để đếm học sinh có điểm từ 8 trở lên.',
      code: voi('lop = [HocSinh("A", 9), HocSinh("B", 5), HocSinh("C", 8)]\ndem = 0\nfor i in range(3):\n    if lop[__].__ >= 8:\n        dem += 1\nprint(dem)', 'HocSinh lop[3] = {{"A", 9}, {"B", 5}, {"C", 8}};\nint dem = 0;\nfor (int i = 0; i < 3; i++) {\n    if (lop[__].__ >= 8) dem++;\n}\ncout << dem << endl;', 'HocSinh[] lop = {new HocSinh("A", 9), new HocSinh("B", 5), new HocSinh("C", 8)};\nint dem = 0;\nfor (int i = 0; i < 3; i++) {\n    if (lop[__].__ >= 8) dem++;\n}\nSystem.out.println(dem);'),
      o: ['i', 'diem'],
      them: ['3', 'ten'],
      giai: 'Lấy thẻ thứ `i` trước, rồi chấm vào điểm của thẻ đó.',
    },
    {
      k: 'loi',
      de: 'Chương trình báo lỗi. Chạm vào dòng sai.',
      code: voiO('a = O(4, 3)\ncv = (a.dai + rong) * 2\nprint(cv)', 'O a = {4, 3};\nint cv = (a.dai + rong) * 2;\ncout << cv << endl;', 'O a = new O(4, 3);\nint cv = (a.dai + rong) * 2;\nSystem.out.println(cv);'),
      dong: ba(7, 8, 12),
      sua: ba('cv = (a.dai + a.rong) * 2', '    int cv = (a.dai + a.rong) * 2;', '    int cv = (a.dai + a.rong) * 2;'),
      giai: 'Máy không biết `rong` của ai. Phải viết `a.rong`.',
    },
    {
      k: 'chon',
      de: 'Vì sao nên gói tên, tuổi, điểm vào một thẻ thay vì ba mảng rời?',
      chon: ['Thông tin của một người luôn đi cùng nhau', 'Máy chạy nhanh hơn gấp ba', 'Không cần đặt tên biến nữa', 'Vì mảng không chứa được chữ'],
      giai: 'Sắp xếp ba mảng rời rất dễ lệch: tên người này đi với điểm người kia. Gói lại thì đổi chỗ cả thẻ.',
    },
    {
      k: 'xep',
      de: 'Xếp để tạo một thẻ, tăng điểm rồi in.',
      code: voi('hs = HocSinh("An", 6)\nhs.diem += 1\nprint(hs.diem)', 'HocSinh hs = {"An", 6};\nhs.diem += 1;\ncout << hs.diem << endl;', 'HocSinh hs = new HocSinh("An", 6);\nhs.diem += 1;\nSystem.out.println(hs.diem);'),
      giai: 'Khuôn thẻ khai báo trước, có thẻ rồi mới sửa và in được.',
    },
    {
      k: 'viet',
      de: 'Khuôn `O` có `dai` và `rong` đã cho sẵn. Đọc hai số, tạo một thẻ rồi in chu vi.',
      khung: voiO('a = O(int(input()), int(input()))\n', 'O a;\ncin >> a.dai >> a.rong;\n', `${'Scanner sc = new Scanner(System.in);'}\nO a = new O(sc.nextInt(), sc.nextInt());\n`),
      mau: voiO('a = O(int(input()), int(input()))\nprint((a.dai + a.rong) * 2)', 'O a;\ncin >> a.dai >> a.rong;\ncout << (a.dai + a.rong) * 2 << endl;', 'Scanner sc = new Scanner(System.in);\nO a = new O(sc.nextInt(), sc.nextInt());\nSystem.out.println((a.dai + a.rong) * 2);'),
      thu: ['5\n3\n', '1\n1\n'],
      giai: 'Vẫn là công thức cũ, chỉ khác là hai cạnh nằm chung trong một thẻ.',
    },
    {
      k: 'viet',
      de: 'Tự tạo khuôn `SanPham` gồm `gia` và `so_luong`. Đọc giá rồi số lượng của một món, in tổng tiền.',
      goiY: ba('`class SanPham:` rồi `def __init__(self, gia, so_luong):`.', '`struct SanPham { int gia; int so_luong; };` viết phía trên `main`.', '`static class SanPham { int gia; int so_luong; }`, tạo bằng `new SanPham()`.'),
      khung: ba('# khuôn SanPham viết ở đây\n\n---\n', '// khuon SanPham viet o day\n\n---\n', `// khuôn SanPham viết ở đây\n\n---\n${(KHUNG_NHAP as { java: string }).java}`),
      mau: ba('class SanPham:\n    def __init__(self, gia, so_luong):\n        self.gia = gia\n        self.so_luong = so_luong\n---\nsp = SanPham(int(input()), int(input()))\nprint(sp.gia * sp.so_luong)', 'struct SanPham {\n    int gia;\n    int so_luong;\n};\n---\nSanPham sp;\ncin >> sp.gia >> sp.so_luong;\ncout << sp.gia * sp.so_luong << endl;', 'static class SanPham {\n    int gia;\n    int so_luong;\n}\n---\nScanner sc = new Scanner(System.in);\nSanPham sp = new SanPham();\nsp.gia = sc.nextInt();\nsp.so_luong = sc.nextInt();\nSystem.out.println(sp.gia * sp.so_luong);'),
      thu: ['20\n3\n', '15\n0\n', '7\n8\n'],
      giai: 'Có khuôn rồi thì thêm món thứ hai, thứ ba chỉ tốn một dòng mỗi món.',
    },
  ],
}
