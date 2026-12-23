// Vẽ ngăn xếp (chồng đĩa), hàng đợi (hàng người), cây và đồ thị. Chỉ vẽ; mọi trạng thái do model đưa.
import type { CanhHinh, ChuyenDay, NutHinh } from '../models/cauTruc.ts'
import type { DiemVe, Palette } from '../models/types.ts'
import { drawArrow, mauChu, phaMau, rongChu } from './drawing.ts'
import { veDau } from './veDoVat.ts'
import { chuVua, PHONG_MA, veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
function viet(ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette, o: { ma?: boolean; mau?: string; can?: CanvasTextAlign } = {}): void {
  ctx.fillStyle = o.mau ?? c.text
  ctx.textAlign = o.can ?? 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y, rong, co, o.ma ? PHONG_MA : c.font, true)
}
const TAM = ['red', 'yellow', 'green', 'blue', 'particle2', 'accent'] as const
/** Màu theo giá trị, để cùng một phần tử giữ nguyên màu khi đổi chỗ. */
const mauCua = (ctx: Ctx, v: string, c: Palette) => phaMau(ctx, c.surface, c[TAM[([...v].reduce((a, x) => a + x.charCodeAt(0), 0)) % 6]], 0.6)

/** Ngăn xếp: chồng đĩa trong ống, chỉ vào ra ở đỉnh. */
export function veNganXep(ctx: Ctx, k: Khung, p: ChuyenDay & { toiDa: number; dinh: string; rong: string }, c: Palette, co: number): void {
  const muc = p.muc ?? []
  const h = Math.min(k.h / (p.toiDa + 0.6), co * 3)
  const w = Math.min(k.w * 0.5, co * 11)
  const x = k.x + (k.w - w) / 2 - Math.min(co * 2, k.w * 0.08)
  const yD = k.y + k.h - 5
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 4 * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(x - 6, yD - h * p.toiDa - 4)
  ctx.lineTo(x - 6, yD)
  ctx.lineTo(x + w + 6, yD)
  ctx.lineTo(x + w + 6, yD - h * p.toiDa - 4)
  ctx.stroke()
  const dia = (v: string, i: number, bay: number, noi: boolean) => {
    const y = yD - (i + 1) * h - bay * (h * (p.toiDa - i) + h * 0.12)
    ctx.globalAlpha = bay > 0.85 ? Math.max(0, (1 - bay) / 0.15) : 1
    veKhung(ctx, x, y + 1, w, h - 4, Math.min(h * 0.42, 14), mauCua(ctx, v, c), noi ? c.red : c.ink, (noi ? 3.4 : 2) * c.line)
    viet(ctx, v.replace(/^'|'$/g, ''), x + w / 2, y + h / 2 - 1, w * 0.8, Math.min(h * 0.68, co * 1.6), c, { ma: true })
    ctx.globalAlpha = 1
  }
  muc.forEach((v, i) => dia(v, i, p.bot === 'cuoi' && i === muc.length - 1 ? p.u : 0, i === muc.length - 1))
  if (p.them !== undefined) dia(p.them, muc.length, 1 - p.u, true)
  if (!muc.length && p.them === undefined) viet(ctx, p.rong, x + w / 2, yD - h * 0.7, w * 0.9, Math.min(co * 1.1, h * 0.55), c, { mau: c.muted })
  if (muc.length) {
    const y = yD - (muc.length - 0.5) * h
    const xT = x + w + 14
    drawArrow(ctx, xT + co * 2, y, xT, y, c.red, 3 * c.line)
    const cD = Math.min(co * 1.2, h * 0.7)
    veKhung(ctx, xT + co * 2.1, y - cD * 0.85, Math.min(cD * 3, k.x + k.w - xT - co * 2.1), cD * 1.7, cD * 0.6, c.surface, c.red, 1.8 * c.line)
    viet(ctx, p.dinh, xT + co * 2.1 + Math.min(cD * 3, k.x + k.w - xT - co * 2.1) / 2, y, cD * 2.6, cD, c, { mau: mauChu(ctx, c.red, c) })
  }
}
/** Hàng đợi: hàng người cầm số, vào ở cuối, ra ở đầu. */
export function veHangDoi(ctx: Ctx, k: Khung, p: ChuyenDay & { toiDa: number; dau: string; cuoi: string; quay: string }, c: Palette, co: number): void {
  const muc = p.muc ?? []
  const wQ = Math.min(k.w * 0.16, co * 5)
  const w = (k.w - wQ) / (p.toiDa + 0.5)
  const r = Math.min(w * 0.36, k.h * 0.19)
  const y = k.y + k.h * 0.3
  const hQ = r * 3.4
  veKhung(ctx, k.x + 2, y - r * 1.1, wQ - 6, hQ, 8, phaMau(ctx, c.surface, c.blue, 0.45), c.ink, 2.4 * c.line)
  viet(ctx, p.quay, k.x + wQ / 2 - 1, y + r * 0.6, wQ - 14, co * 1.15, c)
  const nguoi = (v: string, i: number, mo: number) => {
    const x = k.x + wQ + (i + 0.5) * w
    ctx.globalAlpha = mo
    veDau(ctx, x, y, r, i < 0.5 ? 'cuoi' : 'vui', c, Number(v.charCodeAt(v.length - 1)) % 3)
    veKhung(ctx, x - r * 0.95, y + r * 1.1, r * 1.9, r * 1.15, 6, mauCua(ctx, v, c), c.ink, 2 * c.line)
    viet(ctx, v, x, y + r * 1.7, r * 1.7, Math.min(r * 0.85, co * 1.5), c, { ma: true })
    ctx.globalAlpha = 1
  }
  muc.forEach((v, i) => nguoi(v, p.bot === 'dau' ? i - p.u : i, p.bot === 'dau' && i === 0 ? 1 - p.u : 1))
  if (p.them !== undefined) nguoi(p.them, p.toiDa - 0.4 - (p.toiDa - 0.4 - muc.length) * p.u, Math.min(1, p.u * 3))
  if (muc.length) {
    const yT = y + r * 2.45
    const cc = Math.min(co * 1.15, (k.y + k.h - yT) * 0.5)
    const moc = (i: number, chu: string) => {
      const x = k.x + wQ + (i + 0.5) * w
      drawArrow(ctx, x, yT + cc * 1.1, x, yT, c.red, 2.8 * c.line)
      viet(ctx, chu, x, yT + cc * 1.75, w * 1.6, cc, c, { mau: mauChu(ctx, c.red, c) })
    }
    if (muc.length === 1) moc(0, `${p.dau}, ${p.cuoi}`)
    else {
      moc(0, p.dau)
      moc(muc.length - 1, p.cuoi)
    }
  }
}
/** Dãy kí tự hoặc dãy số nằm ngang, có mũi tên chỉ phần tử đang xét. */
export function veDayXet(ctx: Ctx, k: Khung, p: { muc: readonly string[]; dang: number; nhan: string }, c: Palette, co: number): void {
  const wN = Math.min(k.w * 0.16, co * 4)
  const w = Math.min((k.w - wN) / p.muc.length, k.h * 0.62, co * 3)
  const x0 = k.x + wN + (k.w - wN - w * p.muc.length) / 2
  viet(ctx, p.nhan, k.x + wN / 2, k.y + w / 2, wN, co * 1.2, c, { ma: true })
  p.muc.forEach((v, i) => {
    const d = i === p.dang
    ctx.globalAlpha = p.dang >= 0 && i < p.dang ? 0.4 : 1
    veKhung(ctx, x0 + i * w + 2, k.y, w - 4, w, 6, d ? phaMau(ctx, c.surface, c.yellow, 0.7) : c.surface, d ? c.red : c.ink, (d ? 3.4 : 1.8) * c.line)
    viet(ctx, v, x0 + (i + 0.5) * w, k.y + w * 0.53, w, Math.min(w * 0.6, co * 1.6), c, { ma: true })
    ctx.globalAlpha = 1
    if (d) drawArrow(ctx, x0 + (i + 0.5) * w, Math.min(k.y + k.h, k.y + w + co * 1.3), x0 + (i + 0.5) * w, k.y + w + 3, c.red, 3 * c.line)
  })
}

/** Chỗ các nút ở lần vẽ gần nhất, để biết đang bấm vào nút nào. */
const choCu = new WeakMap<object, readonly { k: string; x: number; y: number; r: number }[]>()
export const nutDuoi = (khoa: object, d: DiemVe): string | null => choCu.get(khoa)?.find((n) => Math.hypot(d.x - n.x, d.y - n.y) <= Math.max(n.r * 1.2, 16))?.k ?? null

export interface DoThiVe {
  nut: readonly NutHinh[]
  canh: readonly CanhHinh[]
  /** Nút có bạn nhỏ đang đứng. */
  nguoi?: string
  /** Vật dùng làm khóa để nhớ chỗ các nút. */
  nho?: object
}
export function veDoThi(ctx: Ctx, k: Khung, p: DoThiVe, c: Palette, co: number, rTo = co * 1.35): void {
  const R0 = Math.min(rTo, k.h * 0.16, k.w * 0.09)
  const vi = p.nut.map((n) => ({ k: n.k, x: k.x + R0 * 1.5 + n.x * (k.w - R0 * 3), y: k.y + R0 * 1.35 + n.y * (k.h - R0 * 2.7) }))
  let gan = Infinity
  vi.forEach((a, i) => vi.slice(i + 1).forEach((b) => (gan = Math.min(gan, Math.hypot(a.x - b.x, a.y - b.y)))))
  const r = Math.min(R0, gan * 0.4)
  if (p.nho) choCu.set(p.nho, vi.map((v) => ({ ...v, r })))
  const tai = new Map(vi.map((v) => [v.k, v]))
  for (const dam of [false, true])
    for (const e of p.canh) {
      const [a, b] = [tai.get(e.a), tai.get(e.b)]
      if (!a || !b || !!e.dam !== dam) continue
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 1
      const [ux, uy] = [(b.x - a.x) / d, (b.y - a.y) / d]
      const mau = dam ? c.red : e.xong ? c.ink : c.muted
      if (e.mui) drawArrow(ctx, a.x + ux * r, a.y + uy * r, b.x - ux * (r + 2), b.y - uy * (r + 2), mau, (dam ? 4 : 2.4) * c.line)
      else {
        ctx.strokeStyle = mau
        ctx.lineWidth = (dam ? 4.6 : e.xong ? 3.4 : 2) * c.line
        ctx.beginPath()
        ctx.moveTo(a.x + ux * r, a.y + uy * r)
        ctx.lineTo(b.x - ux * r, b.y - uy * r)
        ctx.stroke()
      }
    }
  const NEN: Record<NutHinh['loai'], [keyof Palette, number]> = { thuong: ['surface', 0], dang: ['yellow', 0.85], mo: ['blue', 0.5], xong: ['green', 0.6], cho: ['particle2', 0.4], ao: ['surface', 0] }
  p.nut.forEach((n, i) => {
    const v = vi[i]
    const [m, t] = NEN[n.loai]
    ctx.beginPath()
    ctx.arc(v.x, v.y, n.loai === 'ao' ? r * 0.72 : r, 0, Math.PI * 2)
    ctx.fillStyle = t ? phaMau(ctx, c.surface, c[m] as string, t) : c.surface
    ctx.fill()
    ctx.strokeStyle = n.loai === 'dang' ? c.red : n.loai === 'ao' ? c.muted : c.ink
    ctx.lineWidth = (n.loai === 'dang' ? 4 : 2.2) * c.line
    if (n.loai === 'ao') ctx.setLineDash([5, 4])
    ctx.stroke()
    ctx.setLineDash([])
    viet(ctx, n.chu, v.x, v.y + 1, r * 1.6, n.loai === 'ao' ? r * 0.55 : r * 0.95, c, { ma: true, mau: n.loai === 'ao' ? c.muted : c.text })
    if (n.so) {
      const q = r * 0.52
      ctx.beginPath()
      ctx.arc(v.x + r * 0.95, v.y - r * 0.85, q, 0, Math.PI * 2)
      ctx.fillStyle = c.surface
      ctx.fill()
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 1.6 * c.line
      ctx.stroke()
      viet(ctx, n.so, v.x + r * 0.95, v.y - r * 0.83, q * 1.7, q * 1.25, c, { mau: mauChu(ctx, c.red, c) })
    }
  })
  const ng = p.nguoi === undefined ? undefined : tai.get(p.nguoi)
  if (ng) veDau(ctx, ng.x - r * 1.15, ng.y - r * 0.9, r * 0.62, 'cuoi', c, 2)
}
/** Dòng chú thích "ô màu: nghĩa" xếp ngang, canh giữa. */
export function veChuGiai(ctx: Ctx, k: Khung, ds: readonly { loai: NutHinh['loai']; chu: string }[], c: Palette, co: number): void {
  const MAU: Record<NutHinh['loai'], [string, number]> = { thuong: [c.surface, 0], dang: [c.yellow, 0.85], mo: [c.blue, 0.5], xong: [c.green, 0.6], cho: [c.particle2, 0.4], ao: [c.surface, 0] }
  let cc = co
  const rong = (s: number) => {
    ctx.font = `600 ${s}px ${c.font}`
    return ds.map((d) => rongChu(ctx, d.chu) + s * 2.6)
  }
  let w = rong(cc)
  const tong = w.reduce((a, b) => a + b, 0)
  if (tong > k.w) {
    cc *= k.w / tong
    w = rong(cc)
  }
  let x = k.x + (k.w - w.reduce((a, b) => a + b, 0)) / 2
  const y = k.y + k.h / 2
  ds.forEach((d, i) => {
    ctx.beginPath()
    ctx.arc(x + cc * 0.7, y, cc * 0.5, 0, Math.PI * 2)
    ctx.fillStyle = phaMau(ctx, c.surface, MAU[d.loai][0], MAU[d.loai][1])
    ctx.fill()
    ctx.strokeStyle = d.loai === 'dang' ? c.red : c.ink
    ctx.lineWidth = 2 * c.line
    ctx.stroke()
    viet(ctx, d.chu, x + cc * 1.5, y, w[i], cc, c, { can: 'left' })
    x += w[i]
  })
}
