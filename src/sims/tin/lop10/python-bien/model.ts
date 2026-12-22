// Model: các lệnh Python đầu tiên. Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 16 (trang 86–90), Bài 17 "Biến và lệnh gán" (91–96), Bài 18 "Các lệnh vào ra đơn giản" (97–100).
// (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Chương trình do bài tự soạn. Mọi giá trị trong hình lấy từ bộ chạy Python (engine/models/python), không viết tay.
// ĐƠN GIẢN HÓA (ghi cả trong content.md): hình dung biến là một cái hộp. Thật ra biến Python là cái tên dán vào giá trị trong bộ nhớ.
import { loiKePython, moBaiPython, NHIP_PYTHON, type BaiPython } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Các bước dạy, đúng thứ tự `cacBuoc` trong meta.ts. */
export const BUOC = { print: 0, bien: 1, kieu: 2, input: 3, tinh: 4 }

const MA_NGUON: readonly string[] = [
  `print('Xin chào!')
print('2 + 3')
print(2 + 3)
print('Tổng là', 2 + 3)
print(7 / 2, 7 // 2, 7 % 2)`,
  `a = 5
b = 3
print(a, b)
a = a + b
print(a, b)
a, b = b, a
print(a, b)`,
  `tuoi = 15
cao = 1.62
ten = 'Lan'
thich_tin = True
x = 10
y = '10'
print(x + x)
print(y + y)
print(type(cao))`,
  `ten = input('Bạn tên gì? ')
n = input('Gõ một số: ')
n = int(n)
print('Chào', ten)
print('Số liền sau là', n + 1)`,
  `a = int(input('a = '))
b = int(input('b = '))
tong = a + b
thuong = a // b
du = a % b
print('Tổng:', tong)
print('Chia:', thuong, 'dư', du)
print('Chia đúng:', a / b)`,
]
const MO_DAU: readonly string[] = [
  'print là lệnh in ra màn hình. Máy sắp chạy từng dòng, từ trên xuống.',
  'Mỗi biến là một cái hộp có tên. Dấu = cất giá trị vào hộp.',
  'Mỗi giá trị có một kiểu. Python tự nhận ra kiểu khi bạn gán.',
  'input đợi người dùng gõ. Thứ gõ vào luôn là xâu kí tự.',
  'Chương trình hỏi hai số rồi tính tổng, thương nguyên và số dư.',
]

export const maNguon = (p: Params): string => MA_NGUON[p.buoc]
/** Những gì người dùng gõ khi chương trình gọi input(). */
export const duLieuGo = (p: Params): string[] => (p.buoc === BUOC.input ? ['Lan', String(p.a)] : [String(p.a), String(p.b)])

export const init = (p: Params): BaiPython => moBaiPython(maNguon(p), { nhap: duLieuGo(p) })
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
export const loiKe = (s: BaiPython, p: Params): LoiKe => loiKePython(s, MO_DAU[p.buoc])
export const CHU_TRONG = 'Chưa có biến nào. Có lệnh gán thì hộp mới xuất hiện.'
