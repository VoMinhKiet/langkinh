// Phần chung của các sân chơi "đặt món rồi nối dây": vị trí, tìm món dưới ngón tay, kéo đi, nối, xóa. Thuần TS.
// Toạ độ lưu theo tỉ lệ khung (0 đến 1) để đổi cỡ màn hình hay xoay điện thoại thì bản vẽ vẫn nằm trong khung.
import type { DiemPhim, KhungSan } from './sanChoi.ts'
import type { DiemVe } from './types.ts'

export interface NutSan {
  id: number
  loai: number
  x: number
  y: number
}
/** Đang kéo: dời một món, hoặc kéo một sợi dây từ món `tu` tới chỗ con trỏ. */
export type KeoSan = { kieu: 'vat'; id: number; dx: number; dy: number; tuX: number; tuY: number; xa: boolean } | { kieu: 'day'; tu: number; x: number; y: number }
export interface SanNut {
  nut: NutSan[]
  so: number
  keo: KeoSan | null
}
export interface SanNoi extends SanNut {
  day: [number, number][]
}

/** Nửa cỡ của một món, vừa ngón tay ở mọi cỡ màn hình. */
export const nuaCo = (k: KhungSan): number => Math.max(19, Math.min(40, k.width * 0.052, k.height * 0.085))
export const viTri = (n: { x: number; y: number }, k: KhungSan): [number, number] => [n.x * k.width, n.y * k.height]
export const nutTheoId = <N extends NutSan>(ds: readonly N[], id: number): N | undefined => ds.find((n) => n.id === id)

/** Món nằm dưới điểm bấm (món đặt sau nằm trên). */
export function nutDuoiTay<N extends NutSan>(ds: readonly N[], d: DiemVe, he = 1.25): N | null {
  const r = nuaCo(d) * he
  return ds.findLast((n) => Math.hypot(n.x * d.width - d.x, n.y * d.height - d.y) <= r) ?? null
}
/** Khoảng cách từ điểm bấm tới đoạn thẳng ab. */
export function cachDoan(d: DiemVe, [ax, ay]: [number, number], [bx, by]: [number, number]): number {
  const dai = (bx - ax) ** 2 + (by - ay) ** 2
  const t = dai === 0 ? 0 : Math.max(0, Math.min(1, ((d.x - ax) * (bx - ax) + (d.y - ay) * (by - ay)) / dai))
  return Math.hypot(d.x - ax - t * (bx - ax), d.y - ay - t * (by - ay))
}
/** Giữ món nằm trọn trong khung. */
function kep(d: DiemVe, x: number, y: number): [number, number] {
  const r = nuaCo(d) * 1.35
  return [Math.max(r, Math.min(d.width - r, x)) / d.width, Math.max(r, Math.min(d.height - r * 1.3, y)) / d.height]
}
/** Đặt một món mới, trả về món đó, hoặc null khi đã đủ số lượng. */
export function datNut(s: SanNut, d: DiemVe, loai: number, toiDa: number): NutSan | null {
  if (s.nut.length >= toiDa) return null
  const [x, y] = kep(d, d.x, d.y)
  const n = { id: s.so++, loai, x, y }
  s.nut.push(n)
  return n
}
export function camNut(s: SanNut, n: NutSan, d: DiemVe): void {
  const [x, y] = viTri(n, d)
  s.keo = { kieu: 'vat', id: n.id, dx: x - d.x, dy: y - d.y, tuX: d.x, tuY: d.y, xa: false }
}
export function keoDay(s: SanNut, tu: number, d: DiemVe): void {
  s.keo = { kieu: 'day', tu, x: d.x / d.width, y: d.y / d.height }
}
export function dangKeoToi(s: SanNut, d: DiemVe): void {
  const k = s.keo
  if (!k) return
  if (k.kieu === 'day') {
    k.x = d.x / d.width
    k.y = d.y / d.height
    return
  }
  // Chạm rung tay vài điểm ảnh thì chưa tính là kéo.
  if (!k.xa && Math.hypot(d.x - k.tuX, d.y - k.tuY) < 6) return
  k.xa = true
  const n = nutTheoId(s.nut, k.id)
  if (n) [n.x, n.y] = kep(d, d.x + k.dx, d.y + k.dy)
}
/** Nối hai món; đã nối rồi hoặc nối với chính nó thì thôi. */
export function noiDay(s: SanNoi, a: number, b: number): boolean {
  if (a === b || s.day.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) return false
  s.day.push([a, b])
  return true
}
export function xoaNut(s: SanNoi, id: number): void {
  s.nut = s.nut.filter((n) => n.id !== id)
  s.day = s.day.filter(([a, b]) => a !== id && b !== id)
}
/** Dây nằm dưới điểm bấm, trả về số thứ tự, −1 nếu không có. */
export function dayDuoiTay(s: SanNoi, d: DiemVe, he = 14): number {
  let [tot, xa] = [-1, he]
  s.day.forEach(([a, b], i) => {
    const [p, q] = [nutTheoId(s.nut, a), nutTheoId(s.nut, b)]
    if (!p || !q) return
    const c = cachDoan(d, viTri(p, d), viTri(q, d))
    if (c < xa) [tot, xa] = [i, c]
  })
  return tot
}
export const lang = (s: SanNoi, id: number): number[] => s.day.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []))

/** Các chỗ trống trải đều trong khung, để đặt món bằng bàn phím. */
export function choTrong(s: SanNut, k: KhungSan, cot = 5, hang = 4): DiemPhim[] {
  const r = nuaCo(k) * 2
  return Array.from({ length: cot * hang }, (_, i) => ({
    x: ((i % cot) + 0.5) * (k.width / cot),
    y: (Math.floor(i / cot) + 0.5) * (k.height / hang),
    nhan: `Chỗ trống, hàng ${Math.floor(i / cot) + 1}, cột ${(i % cot) + 1}`,
  })).filter((p) => s.nut.every((n) => Math.hypot(n.x * k.width - p.x, n.y * k.height - p.y) > r))
}
