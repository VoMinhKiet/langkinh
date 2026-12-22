// Model: ba mô phỏng nhỏ (pha mực, mạch điện, ngôi sao năm cánh) để thấy lợi ích của phần mềm mô phỏng. Thuần TS, không React/DOM.
// Nguồn: Tin học 9, Kết nối tri thức, Bài 5 "Tìm hiểu phần mềm mô phỏng" (trang 20–22), Bài 6 "Thực hành: Khai thác phần mềm mô phỏng" (23–26). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Pha mực theo cách trừ màu đơn giản: đỏ = 255(1 − lơ), lục = 255(1 − hồng), lam = 255(1 − vàng). Mực thật không trong suốt lí tưởng nên màu hơi khác.
// Mạch điện: I = U/R, pin và ampe kế coi là lí tưởng (bỏ qua điện trở trong). Dòng lớn nhất của đèn 0,5 A là số bài tự đặt.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const V_PIN = 1.5
export const I_MAX = 0.5
export const TOI_DA_PIN = 8
export const phaMuc = (c: number, m: number, y: number): [number, number, number] => [c, m, y].map((v) => Math.round(255 * (1 - v / 100))) as [number, number, number]
export const dongDien = (pin: number, dt: number): number => (pin * V_PIN) / dt
type Diem = readonly [number, number]
/** Năm đỉnh ngôi sao trên đường tròn bán kính 1 nhân `co`, đỉnh đầu ở trên cùng, có thể bị kéo ngang. */
export function dinhSao(co: number, keo: number): Diem[] {
  return Array.from({ length: 5 }, (_, i): Diem => {
    const g = (-90 + i * 72) * (Math.PI / 180)
    return [(Math.cos(g) + (i === 0 ? keo / 100 : 0)) * co, Math.sin(g) * co]
  })
}
const cat = (a: Diem, b: Diem, c: Diem, d: Diem): Diem => {
  const [r, s] = [[b[0] - a[0], b[1] - a[1]], [d[0] - c[0], d[1] - c[1]]]
  const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0])
  return [a[0] + t * r[0], a[1] + t * r[1]]
}
export const dai = (a: Diem, b: Diem): number => Math.hypot(a[0] - b[0], a[1] - b[1])
/** Đo trên cạnh nằm ngang của ngôi sao (đỉnh 4 tới đỉnh 1): A là đỉnh trái, B là giao điểm thứ hai, C là đỉnh phải. */
export function doSao(co: number, keo: number) {
  const d = dinhSao(co, keo)
  const B = cat(d[4], d[1], d[0], d[2])
  const AB = dai(d[4], B)
  const BC = dai(B, d[1])
  const goc = (i: number) => {
    const [p, q] = [d[(i + 2) % 5], d[(i + 3) % 5]]
    const [u, v] = [[p[0] - d[i][0], p[1] - d[i][1]], [q[0] - d[i][0], q[1] - d[i][1]]]
    return (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]))) * 180) / Math.PI
  }
  const gocs = [0, 1, 2, 3, 4].map(goc)
  return { d, B, AB, BC, tiSo: AB / BC, goc: gocs, tongGoc: gocs.reduce((a, b) => a + b, 0) }
}
/** Đơn vị đo trên hình: bán kính 100% ứng với 10 cm. */
export const CM = 10
export type Canh = LoiKe
export const CHU = {
  muc: ['Xanh lơ', 'Hồng sẫm', 'Vàng'], ket: 'Màu pha được', pin: 'Pin', ampe: 'A', dau: ['A', 'B', 'C'],
  so: (n: number, d = 2) => formatDecimal(n, d), tong: (g: number) => `Tổng 5 góc nhọn: ${formatDecimal(g, 0)}°`,
}
export function tenMau(c: number, m: number, y: number): string {
  const [a, b, d] = [c, m, y].map((v) => (v >= 75 ? 1 : v <= 25 ? 0 : -9))
  const k = a * 4 + b * 2 + d
  return ['trắng (chưa có mực)', 'vàng', 'hồng sẫm', 'đỏ', 'xanh lơ', 'xanh lá', 'xanh lam', 'gần như đen'][k] ?? 'một màu pha trộn'
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 0) return moKe([{ nhan: 'Pha màu', chu: `Ra màu ${tenMau(p.c, p.m, p.y)}. Pha hỏng thì kéo lại từ đầu, không tốn giọt mực nào.` }])
  if (p.buoc === 1) {
    const i = dongDien(p.pin, p.dt)
    const u = formatDecimal(p.pin * V_PIN, 1)
    const s = `${u} V : ${formatDecimal(p.dt, 1)} Ω = ${formatDecimal(i, 3)} A.`
    return moKe([i > I_MAX ? { nhan: 'Đèn cháy!', chu: `${s} Quá 0,5 A nên đèn cháy. Bớt pin là có đèn mới, ngoài đời thì không.` } : { nhan: 'Đèn sáng', chu: `${s} Ampe kế mắc nối tiếp với đèn cho biết con số này.` }])
  }
  const r = doSao(p.co / 100, p.keo)
  const ti = formatDecimal(r.tiSo, 3)
  return moKe([p.keo === 0 ? { nhan: 'Tỉ lệ vàng', chu: `AB : BC = ${ti}. Đổi cỡ ngôi sao, tỉ số vẫn thế. Đó là tỉ lệ vàng.` } : { nhan: 'Sao méo', chu: `AB : BC = ${ti}, hết là tỉ lệ vàng. Nhưng tổng năm góc nhọn vẫn là 180°!` }])
}
