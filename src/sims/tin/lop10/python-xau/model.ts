// Model: xâu kí tự, tìm kiếm, tách và nối. Mọi giá trị lấy từ bộ chạy Python (engine/models/python). Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 24 "Xâu kí tự" (trang 125–128), Bài 25 "Một số lệnh làm việc với xâu kí tự" (129–133). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
import { type BaiPython, buocDang, loiKePython, moBaiPython, NHIP_PYTHON } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { kiTu: 0, dem: 1, tim: 2, tach: 3 }
export const XAU = ['TIN HỌC', 'PYTHON', 'hoa sen']
export const CAU = ['hoa sen', 'con meo', 'trang']
export const TIM = ['ng', 'trời', 'x']
export const TEN = ['Trần  An', ' Lê   Bình ']
export const TROI = 'ngang trời'
const DAU = ['Mỗi hạt là một kí tự, dấu cách ␣ cũng là một kí tự.', 'Đi qua từng kí tự, đếm các nguyên âm a, e, i, o, u.', 'in hỏi "có hay không", find hỏi "ở vị trí nào".', 'split tách xâu thành danh sách các từ, join nối lại.']
export const maNguon = (p: Params): string => [
  `s = '${XAU[p.xau]}'
print(len(s))
print(s[0])
print(s[${p.a}:${p.b}])
s[0] = 'B'`,
  `s = '${CAU[p.cau]}'
dem = 0
for ch in s:
    if ch in 'aeiou':
        dem = dem + 1
print('Có', dem, 'nguyên âm')`,
  `s = '${TROI}'
t = '${TIM[p.tim]}'
print(t in s)
print(s.find(t))
print(s.find(t, 1))`,
  `s = '${TEN[p.ten]}'
A = s.split()
print(A)
s = ' '.join(A)
print(s)
print('-'.join(A))`,
][p.buoc]
export const init = (p: Params): BaiPython => moBaiPython(maNguon(p))
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
export const loiKe = (s: BaiPython, p: Params): LoiKe =>
  p.buoc === BUOC.kiTu && buocDang(s).loai === 'loi' ? { nhan: 'Báo lỗi', chu: 'Xâu không cho sửa từng kí tự. Muốn khác đi thì phải tạo xâu mới.' } : loiKePython(s, DAU[p.buoc])
/** Xâu đang nằm trong biến s và những hạt cần tô ở cảnh đang xem. */
export function hat(s: BaiPython, p: Params): { xau: string; chon: Set<number>; qua?: number } {
  const goc = [[XAU[p.xau], CAU[p.cau], TROI, TEN[p.ten]][p.buoc]][0]
  const b = buocDang(s)
  const dong = b.dong
  const day = (tu: number, den: number) => new Set(Array.from({ length: Math.max(0, den - tu) }, (_, i) => tu + i))
  const n = goc.length
  if (p.buoc === BUOC.kiTu) return { xau: goc, chon: dong === 2 ? day(0, n) : dong === 3 || dong === 5 ? day(0, 1) : dong === 4 ? day(p.a, Math.min(p.b, n)) : new Set() }
  if (p.buoc === BUOC.dem) {
    const lan = s.vet.buoc.slice(0, s.i).filter((v) => v.loai === 'lap').length
    const xong = s.vet.buoc.slice(0, s.i).some((v) => v.loai === 'het-lap')
    return { xau: goc, chon: lan > 0 && !xong ? day(lan - 1, lan) : new Set(), qua: xong ? n : lan - 1 }
  }
  if (p.buoc === BUOC.tim) {
    const t = TIM[p.tim]
    const vt = dong === 5 ? goc.indexOf(t, 1) : dong >= 3 ? goc.indexOf(t) : -1
    return { xau: goc, chon: vt < 0 ? new Set() : day(vt, vt + t.length) }
  }
  const xau = dong >= 4 ? goc.trim().split(/\s+/).join(' ') : goc
  return { xau, chon: dong >= 2 ? new Set([...xau].flatMap((h, i) => (h === ' ' ? [] : [i]))) : new Set() }
}
