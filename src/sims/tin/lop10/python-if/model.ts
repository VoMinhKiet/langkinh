// Model: biểu thức lôgic và câu lệnh if. Mọi giá trị lấy từ bộ chạy Python (engine/models/python). Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 19 "Câu lệnh điều kiện if" (trang 101–105). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Giá điện theo đề bài của SGK (nghìn đồng một kWh): 0–50 là 1,678; 51–100 là 1,734; từ 101 là 2,014. Đây không phải giá điện hiện nay.
// Trong chương trình, 83.9 = 50 × 1,678 và 170.6 = 50 × 1,678 + 50 × 1,734, tính sẵn để dòng lệnh ngắn.
import { type BaiPython, loiKePython, moBaiPython, NHIP_PYTHON } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { logic: 0, chanLe: 1, dien: 2, lui: 3 }
const DAU = ['print là in ra màn hình. Kết quả của phép so sánh là True hoặc False.', 'Số chẵn là số chia 2 dư 0. Máy sẽ chọn một trong hai ngả.', 'Giá điện chia ba bậc. Máy thử từng điều kiện từ trên xuống.', 'Những dòng lùi vào mới thuộc về if.']
export function maNguon(p: Params): string {
  if (p.buoc === BUOC.logic) return `n = int(input('n = '))
print(n > 10)
print(n % 2 == 0)
print(n > 10 and n % 2 == 0)
print(n > 10 or n % 2 == 0)
print(not n > 10)`
  if (p.buoc === BUOC.chanLe) return `n = int(input('n = '))
if n % 2 == 0:
    print(n, 'là số chẵn')
else:
    print(n, 'là số lẻ')
print('Xong')`
  if (p.buoc === BUOC.dien) return `k = int(input('Số kWh: '))
if k <= 50:
    t = k * 1.678
elif k <= 100:
    t = 83.9 + (k - 50) * 1.734
else:
    t = 170.6 + (k - 100) * 2.014
print('Phải trả', round(t))`
  return `diem = ${p.diem}
if diem >= 5:
    print('Đạt')
${p.lui ? '    ' : ''}print('Chúc mừng!')`
}
export const init = (p: Params): BaiPython => moBaiPython(maNguon(p), { nhap: [String(p.buoc === BUOC.dien ? p.k : p.n)] })
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
export const loiKe = (s: BaiPython, p: Params): LoiKe => {
  if (p.buoc === BUOC.lui && s.i === s.tong - 1 && s.vet.loi === null) {
    const sai = p.diem < 5 && !p.lui
    return { nhan: 'Xong', chu: sai ? 'Dòng cuối không lùi vào nên nằm ngoài if: đậu hay trượt cũng được chúc mừng.' : p.lui ? 'Cả hai dòng print cùng thuộc if: chỉ khi đạt mới được chúc mừng.' : 'Lần này trông đúng, nhưng thử điểm dưới 5 xem sao.' }
  }
  return loiKePython(s, DAU[p.buoc])
}
/** Ngã rẽ của từng bước: câu hỏi, các ngả, và dòng lệnh đầu tiên của mỗi ngả để biết đã chọn ngả nào. */
export const NGA = {
  1: { hoi: 'n % 2 == 0 ?', nga: ['Đúng: số chẵn', 'Sai: số lẻ'], dong: [3, 5] },
  2: { hoi: 'k là bao nhiêu?', nga: ['0–50', '51–100', 'trên 100'], dong: [3, 5, 7] },
  3: { hoi: 'diem >= 5 ?', nga: ['Đúng: Đạt', 'Sai: bỏ qua'], dong: [3, -1] },
} as const
/** Ngả đã chọn ở cảnh đang xem; −1 là chưa tới. */
export function ngaChon(s: BaiPython, buoc: number): number {
  const n = NGA[buoc as 1 | 2 | 3]
  if (!n) return -1
  const da = s.vet.buoc.slice(0, s.i)
  const i = da.findIndex((b) => b.loai === 'dung' || b.loai === 'sai')
  if (i < 0) return -1
  if (buoc === BUOC.lui) return da[i].loai === 'dung' ? 0 : 1
  const cuoi = da.filter((b) => b.loai === 'dung' || b.loai === 'sai' || b.loai === 'khac')
  const dung = cuoi.findIndex((b) => b.loai === 'dung')
  if (dung >= 0) return dung
  // Mọi điều kiện đều sai: chỉ kết luận khi đã thử hết.
  return cuoi.length >= n.nga.length - 1 ? n.nga.length - 1 : -1
}
/** Tiền điện tính tay, dùng để đối chiếu chương trình. */
export const tienDien = (k: number): number => Math.min(k, 50) * 1.678 + Math.max(0, Math.min(k, 100) - 50) * 1.734 + Math.max(0, k - 100) * 2.014
