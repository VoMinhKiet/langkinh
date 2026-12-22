// Model: các loại lỗi, in giá trị trung gian và kiểm thử. Mọi giá trị và thông báo lấy từ bộ chạy Python (engine/models/python). Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 29 "Nhận biết lỗi chương trình" (trang 147–150), Bài 30 "Kiểm thử và gỡ lỗi chương trình" (151–155), Bài 31, 32 thực hành (156–164). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Câu thông báo lỗi viết theo Python 3; lời giải thích tiếng Việt là của bộ chạy.
import { type BaiPython, buocDang, loiKePython, moBaiPython, NHIP_PYTHON } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { doc: 0, logic: 1, soi: 2, thu: 3 }
export const NHOM = ['Cú pháp: chưa chạy', 'Ngoại lệ: đang chạy']
export const CHU = { hoi: 'Lỗi thuộc nhóm nào?', mongDoi: 'Đáp án đúng', inRa: 'Máy in ra' }
export const CO_LOI = [
  `print('Xin chào')
print('Tạm biệt'
print('Hết')`,
  `diem = 8
print('Bắt đầu')
print(diemm)`,
  `tong = 20
so_ban = 0
print(tong / so_ban)`,
  `tuoi = 15
print(tuoi + ' tuổi')`,
  `A = [4, 7, 1]
for i in range(4):
    print(A[i])`,
  `s = 'mười'
print('Đổi ra số')
n = int(s)`,
]
export const TEN_LOI = ['SyntaxError', 'NameError', 'ZeroDivisionError', 'TypeError', 'IndexError', 'ValueError']
export const BO_THU = ['3, 9, 4', '-5, -2, -7', '0, 0']
const DAU = ['Đoán xem máy sẽ dừng ở dòng nào.', 'Tính trung bình cộng của 6, 7 và 8. Đáp án đúng là 7.', 'Thêm print vào vòng lặp để thấy bên trong đang diễn ra gì.', 'm giữ số lớn nhất tìm được. Hãy thử nhiều bộ dữ liệu khác nhau.']
export const maNguon = (p: Params): string => [
  CO_LOI[p.loi],
  `a, b, c = 6, 7, 8
tb = ${p.sua ? '(a + b + c) / 3' : 'a + b + c / 3'}
print(round(tb, 2))`,
  `a, b = ${p.a}, ${p.b}
while a != b:
    print(a, b)
    if a > b:
        a = a - b
    else:
        b = b - a
print('ƯCLN:', a)`,
  `A = [${BO_THU[p.bo]}]
m = ${p.dau ? 'A[0]' : '0'}
for x in A:
    if x > m:
        m = x
print(m)`,
][p.buoc]
export const init = (p: Params): BaiPython => moBaiPython(maNguon(p))
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
/** Đáp án tính riêng, không dựa vào chương trình đang kiểm. */
export const dapAn = (p: Params): string => (p.buoc === BUOC.logic ? '7' : String(Math.max(...BO_THU[p.bo].split(',').map(Number))))
/** So đáp án với thứ máy in ra; chưa in thì chưa biết. */
export function soSanh(s: BaiPython, p: Params): { mong: string; ra: string; khop?: boolean } {
  const ra = buocDang(s).ra.trim()
  return ra ? { mong: dapAn(p), ra, khop: Number(ra) === Number(dapAn(p)) } : { mong: dapAn(p), ra: '…' }
}
/** Nhóm lỗi: 0 là lỗi cú pháp (máy chưa chạy dòng nào), 1 là lỗi ngoại lệ; −1 là chưa gặp. */
export const nhomLoi = (s: BaiPython): number => {
  const l = buocDang(s).loi
  return !l ? -1 : l.ten === 'SyntaxError' ? 0 : 1
}
export function loiKe(s: BaiPython, p: Params): LoiKe {
  if ((p.buoc === BUOC.logic || p.buoc === BUOC.thu) && s.i === s.tong - 1) {
    const { khop, mong, ra } = soSanh(s, p)
    if (!khop) return { nhan: 'Sai âm thầm', chu: p.buoc === BUOC.logic ? `Máy không báo lỗi nhưng ra ${ra.replace('.', ',')}, không phải ${mong}: phép chia được làm trước.` : `Mọi số đều nhỏ hơn 0 nên m không đổi. Đáp án đúng là ${mong}.` }
    return { nhan: 'Khớp', chu: p.buoc === BUOC.logic ? 'Có ngoặc thì cộng trước rồi mới chia.' : p.dau ? 'Bộ này đúng. Thử đủ các bộ khác rồi hãy yên tâm.' : 'Bộ này đúng, nhưng chưa chắc bộ nào cũng đúng. Thử dãy toàn số âm xem.' }
  }
  return loiKePython(s, DAU[p.buoc])
}
