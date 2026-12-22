// Model: từ bảng số liệu tới ba loại biểu đồ. Thuần TS, không React/DOM.
// Nguồn: Tin học 8, Kết nối tri thức, Bài 7 "Trình bày dữ liệu bằng biểu đồ" (trang 32–35): biểu đồ cột để so sánh, đoạn thẳng để xem xu hướng, hình tròn để xem tỉ lệ.
// Số liệu tự đặt. (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const LOAI = { cot: 0, doan: 1, tron: 2 }
export const BUOC = { cot: 0, doan: 1, tron: 2, chon: 3, tuThu: 4 }
export const DE: readonly { ten: string; cot1: string; cot2: string; muc: readonly string[] }[] = [
  { ten: 'Chủ đề Tin học yêu thích', cot1: 'Chủ đề', cot2: 'Số bạn', muc: ['Soạn thảo', 'Bảng tính', 'Tìm kiếm', 'Lập trình', 'Đồ họa'] },
  { ten: 'Lượt mượn sách ở thư viện', cot1: 'Tháng', cot2: 'Số lượt', muc: ['Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12', 'Tháng 1'] },
]

export interface TrangThai {
  t: number
  v: number[]
  tong: number
}
/** Biểu đồ mọc lên trong chừng này giây rồi đứng yên. */
export const T_MOC = 1.4
export const init = (p: Params): TrangThai => {
  const v = [1, 2, 3, 4, 5].map((i) => p[`v${i}`])
  // Ở bước Tự thử biểu đồ hiện ngay để kéo được, không mọc lại từ đầu mỗi lần đổi số.
  return { t: p.buoc === BUOC.tuThu ? T_MOC : 0, v, tong: v.reduce((a, b) => a + b, 0) }
}
export const step = (s: TrangThai, dt: number): void => {
  s.t = Math.min(T_MOC, s.t + dt)
}
export const xong = (s: TrangThai): boolean => s.t >= T_MOC - 1e-9
/** Mức mọc của biểu đồ, từ 0 tới 1. */
export const moc = (s: TrangThai): number => {
  const u = Math.min(1, s.t / T_MOC)
  return u * u * (3 - 2 * u)
}

/** Phần trăm của từng mục, tròn đến hàng đơn vị theo cách phần dư lớn nhất để tổng luôn đúng 100. Tổng bằng 0 thì trả về toàn 0. */
export function phanTram(v: readonly number[]): number[] {
  const tong = v.reduce((a, b) => a + b, 0)
  if (tong <= 0) return v.map(() => 0)
  const that = v.map((x) => (x * 100) / tong)
  const kq = that.map(Math.floor)
  const thieu = 100 - kq.reduce((a, b) => a + b, 0)
  that.map((x, i) => [x - kq[i], i] as const).sort((a, b) => b[0] - a[0]).slice(0, thieu).forEach(([, i]) => kq[i]++)
  return kq
}

/** Vạch chia trục: bội của 1, 2, 5 × 10^k, có chừng 4 đến 6 vạch, vạch cao nhất không thấp hơn giá trị lớn nhất. */
export function vachTruc(lonNhat: number): number[] {
  const can = Math.max(5, lonNhat) / 5
  const mu = 10 ** Math.floor(Math.log10(can))
  const buoc = [1, 2, 5, 10].map((k) => k * mu).find((k) => k >= can - 1e-9)!
  return Array.from({ length: Math.ceil(Math.max(5, lonNhat) / buoc - 1e-9) + 1 }, (_, i) => i * buoc)
}
/** Trục giữ mức 30 hoặc 50 khi số còn nhỏ, để kéo cột mà trục ít nhảy. */
export const dinhTruc = (v: readonly number[], keoDuoc = false): number[] => {
  const m = Math.max(...v)
  return vachTruc(m <= 30 && !keoDuoc ? 30 : Math.max(50, m))
}

const thoi = (de: number) => de === 1
/** Loại biểu đồ có hợp với bảng dữ liệu không, và vì sao. */
export function danhGia(loai: number, de: number): { hop: boolean; vi: string } {
  if (loai === LOAI.cot) return { hop: true, vi: thoi(de) ? 'Cột dùng được: so lượt mượn từng tháng với nhau.' : 'Cột rất hợp: cần so các chủ đề với nhau.' }
  if (loai === LOAI.doan) return thoi(de) ? { hop: true, vi: 'Đoạn thẳng rất hợp: thấy ngay lượt mượn tăng hay giảm theo tháng.' } : { hop: false, vi: 'Đoạn thẳng không hợp: các chủ đề không có trước sau nên đường nối vô nghĩa.' }
  return thoi(de) ? { hop: false, vi: 'Hình tròn không hợp: khó thấy sự tăng giảm theo thời gian.' } : { hop: true, vi: 'Hình tròn hợp khi muốn biết mỗi chủ đề chiếm bao nhiêu phần của cả lớp.' }
}

export function loiKe(s: TrangThai, p: Params): LoiKe {
  const d = DE[p.de]
  const m = Math.max(...s.v)
  const dau = d.muc[s.v.indexOf(m)]
  if (s.tong === 0) return { nhan: 'Chưa có gì', chu: 'Mọi số đều bằng 0 nên biểu đồ trống.' }
  if (p.buoc === BUOC.cot) return { nhan: 'So sánh', chu: `Cột càng cao thì số càng lớn. Cao nhất là ${dau}: ${m} bạn.` }
  if (p.buoc === BUOC.doan) return { nhan: 'Xu hướng', chu: 'Nối các điểm theo thứ tự thời gian: đường đi lên là tăng, đi xuống là giảm.' }
  if (p.buoc === BUOC.tron) return { nhan: 'Tỉ lệ', chu: `Cả lớp là một hình tròn. ${dau} chiếm phần lớn nhất: ${phanTram(s.v)[s.v.indexOf(m)]}%.` }
  const g = danhGia(p.loai, p.de)
  return { nhan: g.hop ? 'Nên dùng' : 'Không nên', chu: g.vi }
}
