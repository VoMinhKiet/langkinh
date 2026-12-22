// Model: kiểm thử tính đúng, đếm số lần chạy của phép toán tích cực, so độ tăng và ước lượng thời gian. Chạy thật bằng bộ chạy Python. Thuần TS, không React/DOM.
// Nguồn: Tin học 11 (Khoa học máy tính), Kết nối tri thức, Bài 23 "Kiểm thử và đánh giá chương trình" (trang 106–110), Bài 24 "Đánh giá độ phức tạp thời gian thuật toán" (111–114), Bài 25 thực hành (115–117). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// GIẢ ĐỊNH (ghi trong content.md): máy làm được 1 triệu phép tính mỗi giây (SGK, Vận dụng 1 Bài 25: mỗi phép 1 micro giây).
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type BaiPython, buocDang, loiKePython, moBaiPython, NHIP_PYTHON, soBien } from '../../../../engine/models/python/baiPython.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { dung: 0, dem: 1, tang: 2, gio: 3 }
export const CO = [10, 100, 1000, 10000, 100000]
const DAU = ['Tính tổng 1 + 2 + … + n. So với đáp án n(n + 1)/2.', 'Mỗi chấm là một lần lệnh dem = dem + 1 được chạy.', 'Cột trái là n chấm, cột phải là n × n chấm. n cứ gấp đôi mỗi vòng.', 'Máy làm 1 triệu phép tính mỗi giây. Ba chương trình cần n, n², n³ phép.']
export const maNguon = (p: Params): string => [
  `n = ${p.n}
S = 0
for i in range(${p.sua ? 'n + 1' : 'n'}):
    S = S + i
print(S)`,
  p.kieu ? `n = ${p.n}
dem = 0
for i in range(n):
    for j in range(n):
        dem = dem + 1
print(dem)` : `n = ${p.n}
dem = 0
for i in range(n):
    dem = dem + 1
print(dem)`,
  `n = 1
while n <= 16:
    print(n, n * n)
    n = n * 2`,
  `n = ${CO[p.m]}
mot_giay = 10 ** 6
print(n / mot_giay)
print(n ** 2 / mot_giay)
print(n ** 3 / mot_giay)`,
][p.buoc]
export const init = (p: Params): BaiPython => moBaiPython(maNguon(p))
export const step = (s: BaiPython, dt: number): void => tienThoiGian(s, dt, NHIP_PYTHON)
export const CHU = { mong: 'Đáp án', ra: 'Máy in ra', cham: (n: number) => `${n} lần`, n: 'n', nn: 'n × n' }
export const O_LON = ['O(n)', 'O(n²)', 'O(n³)']
export const dapAn = (n: number): number => (n * (n + 1)) / 2
/** Viết thời gian (giây) thành chữ dễ hiểu. */
export function vietGio(s: number): string {
  for (const [ten, d] of [['năm', 365 * 86400], ['ngày', 86400], ['giờ', 3600], ['phút', 60], ['giây', 1]] as const) if (s >= d) return `${formatDecimal(s / d, s / d < 10 && !Number.isInteger(s / d) ? 1 : 0)} ${ten}`
  return s >= 0.001 ? `${formatDecimal(s * 1000, 0)} mili giây` : `${formatDecimal(s * 1e6, 0)} micro giây`
}
/** Số chấm đã hiện ở bước đếm lệnh. */
export const soCham = (s: BaiPython): number => (s.i ? soBien(buocDang(s), 'dem') || 0 : 0)
/** n của cặp chấm ở bước tăng gấp đôi: lấy theo lần in gần nhất. */
export const nTang = (s: BaiPython): number => {
  const d = buocDang(s).ra.trim().split('\n').filter(Boolean)
  return d.length ? Number(d[d.length - 1].split(' ')[0]) : 0
}
/** Thời gian ba chương trình, chỉ hiện những dòng đã in. */
export const gio = (s: BaiPython, p: Params): string[] => {
  const da = buocDang(s).ra.trim().split('\n').filter(Boolean).length
  return [1, 2, 3].map((mu, i) => (i < da ? vietGio(CO[p.m] ** mu / 1e6) : '…'))
}
export function loiKe(s: BaiPython, p: Params): LoiKe {
  if (s.i === s.tong - 1) {
    if (p.buoc === BUOC.dung) return p.sua ? { nhan: 'Đúng', chu: `range(n + 1) chạy tới tận ${p.n} nên cộng đủ.` } : { nhan: 'Sai', chu: `range(n) dừng ở ${p.n - 1}, thiếu mất số ${p.n}. Máy không báo lỗi, phải tự kiểm thử.` }
    if (p.buoc === BUOC.dem) return { nhan: p.kieu ? 'O(n²)' : 'O(n)', chu: p.kieu ? `Lệnh chạy ${p.n} × ${p.n} = ${p.n * p.n} lần: tăng theo bình phương của n.` : `Lệnh chạy ${p.n} lần: tăng đều theo n.` }
    if (p.buoc === BUOC.tang) return { nhan: 'Nhận xét', chu: 'n gấp đôi thì n × n gấp bốn. n càng lớn, khoảng cách càng khủng khiếp.' }
    return { nhan: 'So sánh', chu: `n = ${CO[p.m].toLocaleString('vi-VN')}: O(n) mất ${vietGio(CO[p.m] / 1e6)}, còn O(n³) mất ${vietGio(CO[p.m] ** 3 / 1e6)}.` }
  }
  return loiKePython(s, DAU[p.buoc])
}
