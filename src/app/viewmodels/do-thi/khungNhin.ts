// ViewModel: khung nhìn của đồ thị phẳng: đổi giữa tọa độ và điểm ảnh, dời, phóng, dò điểm gần con trỏ.
import type { DoThiPhang } from '../../models/do-thi/kieu.ts'
import { buocDep } from '../../models/do-thi/so.ts'

/** Tâm nhìn (tx, ty), số điểm ảnh của một đơn vị, và cỡ khung. */
export interface NhinPhang {
  tx: number
  ty: number
  don: number
  rong: number
  cao: number
}
/** Góc nhìn trong không gian: xoay quanh Oz, ngẩng lên, và nửa cạnh của khối đang nhìn. */
export interface NhinKhoi {
  xoay: number
  ngang: number
  R: number
}
export const xCua = (v: NhinPhang, px: number): number => v.tx + (px - v.rong / 2) / v.don
export const yCua = (v: NhinPhang, py: number): number => v.ty - (py - v.cao / 2) / v.don

/** Phóng `h` lần quanh điểm (px, py): điểm đó đứng yên trên màn hình. */
export function phongQuanh(v: NhinPhang, h: number, px: number, py: number): void {
  const x = xCua(v, px)
  const y = yCua(v, py)
  v.don = Math.max(0.5, Math.min(600, v.don * h))
  v.tx = x - (px - v.rong / 2) / v.don
  v.ty = y + (py - v.cao / 2) / v.don
}

/** Đưa các điểm đáng xem vào khung; tất cả nằm gần gốc thì giữ gốc O ở giữa với cỡ quen thuộc. */
export function vuaKhung(v: NhinPhang, diem: readonly { x: number; y: number }[]): void {
  const chuan = v.rong < 500 ? 32 : 46
  Object.assign(v, { tx: 0, ty: 0, don: chuan })
  const q = diem.filter((p) => Number.isFinite(p.x + p.y) && Math.hypot(p.x, p.y) < 400)
  if (!q.some((p) => Math.abs(p.x) > (v.rong / 2 - 40) / chuan || Math.abs(p.y) > (v.cao / 2 - 40) / chuan)) return
  const [x0, x1] = [Math.min(0, ...q.map((p) => p.x)), Math.max(0, ...q.map((p) => p.x))]
  const [y0, y1] = [Math.min(0, ...q.map((p) => p.y)), Math.max(0, ...q.map((p) => p.y))]
  Object.assign(v, { tx: (x0 + x1) / 2, ty: (y0 + y1) / 2, don: Math.max(0.5, Math.min(chuan, (v.rong - 110) / (x1 - x0 || 1), (v.cao - 90) / (y1 - y0 || 1))) })
}

export interface DiemDo {
  x: number
  y: number
  /** Thứ tự màu của đồ thị chứa điểm này. */
  q: number
}
/** Điểm trên đồ thị gần con trỏ nhất, trong bán kính `tam` điểm ảnh. `pi`: trục Ox đang chia theo π. */
export function doDiem(v: NhinPhang, ds: readonly { t: DoThiPhang; q: number }[], px: number, py: number, tam: number, pi: boolean): DiemDo | null {
  const [X, Y] = [xCua(v, px), yCua(v, py)]
  let tot: DiemDo | null = null
  let xa = tam / v.don
  const xet = (x: number, y: number, q: number) => {
    const k = Math.hypot(x - X, y - Y)
    if (k < xa) {
      xa = k
      tot = { x, y, q }
    }
  }
  for (const { t, q } of ds) {
    if (t.rong) continue
    if (t.ham) {
      // Dò theo nấc tròn để tọa độ đọc lên khớp với phương trình, ví dụ (2; −3) chứ không phải (2; −2,99).
      const s = pi ? Math.PI / 12 / Math.max(1, Math.round(v.don / 80)) : buocDep(2 / v.don)
      for (let i = Math.ceil(xCua(v, px - tam) / s); i * s <= xCua(v, px + tam); i++) xet(i * s, t.ham(i * s), q)
    } else for (const c of t.cong ?? []) for (let j = 0; j <= 4000; j++) xet(...c.f(c.t0 + ((c.t1 - c.t0) * j) / 4000), q)
  }
  return tot
}
