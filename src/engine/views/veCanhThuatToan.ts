// Các cảnh của bài thuật toán: bảng ô hai chiều, dãy thẻ bài, thanh bị chia đôi, chồng lời gọi hàm, tháp Hà Nội, bàn cờ xếp hậu. Chỉ vẽ.
import type { Palette } from '../models/types.ts'
import { drawArrow, phaMau } from './drawing.ts'
import { veMat } from './nhanVat.ts'
import { chuVua, PHONG_MA, veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
const giua = (ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette, ma = false, mau = c.text) => {
  ctx.fillStyle = mau
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y, rong, co, ma ? PHONG_MA : c.font, true)
}

export interface LuoiO {
  hang: readonly (readonly string[])[]
  /** Hàng và cột đang xét; chỉ có hàng thì tô cả hàng. */
  i?: number
  j?: number
  /** Các ô vừa đổi hoặc đã đi qua, viết "hàng,cột". */
  vua?: ReadonlySet<string>
  qua?: ReadonlySet<string>
}
/** Bảng ô hai chiều có chỉ số hàng bên trái, chỉ số cột ở trên. */
export function veLuoiO(ctx: Ctx, k: Khung, p: LuoiO, c: Palette, co: number): void {
  const n = p.hang.length
  if (n === 0) return
  const m = Math.max(1, ...p.hang.map((h) => h.length))
  const h = Math.min(k.h / (n + 0.75), co * 3)
  const w = Math.min((k.w * 0.95) / (m + 0.9), h * 2)
  const x0 = k.x + (k.w - w * (m + 0.9)) / 2 + w * 0.9
  const y0 = k.y + (k.h - h * (n + 0.75)) / 2 + h * 0.75
  const cc = Math.min(co * 1.05, h * 0.42)
  for (let j = 0; j < m; j++) giua(ctx, String(j), x0 + (j + 0.5) * w, y0 - h * 0.35, w, cc, c, true, p.j === j ? c.red : c.muted)
  p.hang.forEach((hang, i) => {
    giua(ctx, String(i), x0 - w * 0.4, y0 + (i + 0.5) * h, w * 0.6, cc, c, true, p.i === i ? c.red : c.muted)
    hang.forEach((v, j) => {
      const dang = p.i === i && (p.j === undefined || p.j === j)
      const [vua, qua] = [p.vua?.has(`${i},${j}`), p.qua?.has(`${i},${j}`)]
      veKhung(ctx, x0 + j * w + 2, y0 + i * h + 2, w - 4, h - 4, 6, phaMau(ctx, c.surface, dang ? c.yellow : vua ? c.green : qua ? c.muted : c.sky, dang ? 0.8 : vua ? 0.7 : qua ? 0.25 : 0.35), dang || vua ? c.red : c.ink, (dang || vua ? 3.4 : 1.7) * c.line)
      giua(ctx, v, x0 + (j + 0.5) * w, y0 + (i + 0.52) * h, w * 0.8, Math.min(h * 0.5, co * 1.4), c, true)
    })
  })
}

export interface TheBai {
  /** Chữ ghi phía trên dãy thẻ. */
  nhan?: string
  so: readonly string[]
  /** Những thẻ đã lật. */
  mo: ReadonlySet<number>
  /** Những thẻ đã loại. */
  bo?: ReadonlySet<number>
  dang?: number
  thay?: number
  moc?: readonly { i: number; ten: string }[]
}
/** Dãy thẻ úp; lật tới thẻ nào thì thấy số ở thẻ đó. */
export function veTheBai(ctx: Ctx, k: Khung, p: TheBai, c: Palette, co: number): void {
  const n = p.so.length
  const w = Math.min((k.w * 0.99) / n, k.h * 0.36)
  const h = Math.min(w * 1.3, k.h * 0.4)
  const x0 = k.x + (k.w - w * n) / 2
  const y = k.y + k.h * 0.3
  if (p.nhan) {
    veKhung(ctx, k.x + k.w / 2 - co * 4, k.y, co * 8, co * 1.8, co * 0.9, phaMau(ctx, c.surface, c.yellow, 0.5), c.ink, 2 * c.line)
    giua(ctx, p.nhan, k.x + k.w / 2, k.y + co * 0.95, co * 7, co * 1.2, c, true)
  }
  const cs = Math.min(co, w * 0.42)
  p.so.forEach((v, i) => {
    const x = x0 + i * w
    const mo = p.mo.has(i)
    const thay = p.thay === i
    const dy = p.dang === i ? -k.h * 0.045 : 0
    ctx.globalAlpha = p.bo?.has(i) && !thay ? 0.32 : 1
    veKhung(ctx, x + w * 0.05, y + dy, w * 0.9, h, Math.min(8, w * 0.16), mo ? phaMau(ctx, c.surface, thay ? c.green : c.yellow, thay ? 0.75 : 0.35) : phaMau(ctx, c.surface, c.accent, 0.65), p.dang === i ? c.red : c.ink, (p.dang === i ? 3.6 : 1.8) * c.line)
    if (mo) giua(ctx, v, x + w / 2, y + dy + h * (thay ? 0.36 : 0.52), w * 0.78, Math.min(w * 0.5, co * 1.4), c, true)
    else giua(ctx, '?', x + w / 2, y + dy + h * 0.53, w, w * 0.45, c, false, c.surface)
    if (thay) veMat(ctx, x + w / 2, y + dy + h * 0.75, w * 0.22, 'cuoi', c)
    giua(ctx, String(i), x + w / 2, y + h + cs * 0.75, w, cs * 0.9, c, true, c.muted)
    ctx.globalAlpha = 1
  })
  const theo = new Map<number, string[]>()
  for (const m of p.moc ?? []) theo.set(m.i, [...(theo.get(m.i) ?? []), m.ten])
  for (const [i, ten] of theo) {
    if (i < 0 || i >= n) continue
    const x = x0 + (i + 0.5) * w
    const yT = y + h + cs * 1.4
    drawArrow(ctx, x, yT + cs * 1.1, x, yT, c.red, 2.6 * c.line)
    giua(ctx, ten.join(', '), Math.max(k.x + cs * 2, Math.min(k.x + k.w - cs * 2, x)), yT + cs * 1.7, w * 3, cs * 1.1, c, true, c.red)
  }
}

/** Thanh dài tỉ lệ với n so với lúc đầu: thấy ngay việc chia đôi nhanh cỡ nào. */
export function veThanhDai(ctx: Ctx, k: Khung, p: { n: number; goc: number; chu: string }, c: Palette, co: number): void {
  const h = Math.min(k.h * 0.42, co * 2.6)
  const y = k.y + (k.h - h) / 2
  veKhung(ctx, k.x, y, k.w, h, 8, c.surface, c.muted, 1.6 * c.line)
  const w = Math.max(3, (k.w * p.n) / p.goc)
  if (p.n > 0) veKhung(ctx, k.x, y, w, h, Math.min(8, w / 2), phaMau(ctx, c.surface, c.green, 0.75), c.ink, 2.2 * c.line)
  giua(ctx, p.chu, k.x + k.w / 2, y - co * 0.9, k.w, co * 1.25, c)
}

export interface LoiGoi {
  ten: string
  /** Việc còn dở của lời gọi này. */
  viec: string
  ra?: string
}
/** Chồng lời gọi hàm: gọi sâu thêm thì chồng cao thêm, trả về thì gỡ từ trên xuống. */
export function veChongGoi(ctx: Ctx, k: Khung, ds: readonly LoiGoi[], toiDa: number, c: Palette, co: number): void {
  const h = Math.min(k.h / toiDa, co * 2.3)
  const w = Math.min(k.w * 0.72, co * 22)
  const buoc = Math.min((k.w - w) / Math.max(1, toiDa - 1), co * 1.6)
  const x0 = k.x + (k.w - w - buoc * (toiDa - 1)) / 2
  ds.forEach((g, i) => {
    const x = x0 + i * buoc
    const y = k.y + k.h - (i + 1) * h
    const tren = i === ds.length - 1
    veKhung(ctx, x, y + 2, w, h - 4, 8, phaMau(ctx, c.surface, g.ra !== undefined ? c.green : tren ? c.yellow : c.sky, g.ra !== undefined || tren ? 0.65 : 0.4), tren ? c.red : c.ink, (tren ? 3.4 : 1.8) * c.line)
    giua(ctx, g.ten, x + w * 0.25, y + h / 2, w * 0.46, Math.min(co * 1.2, h * 0.5), c, true)
    giua(ctx, g.ra !== undefined ? `= ${g.ra}` : g.viec, x + w * 0.72, y + h / 2, w * 0.5, Math.min(co * 1.1, h * 0.46), c, true)
  })
}

export interface ThapHaNoi {
  /** Mỗi cọc là danh sách đĩa từ dưới lên, đĩa 1 nhỏ nhất. */
  coc: readonly (readonly number[])[]
  tong: number
  ten: readonly string[]
  /** Đĩa đang bay từ cọc này sang cọc kia; u từ 0 tới 1. */
  bay?: { tu: number; den: number; u: number }
}
export function veThapHaNoi(ctx: Ctx, k: Khung, p: ThapHaNoi, c: Palette, co: number): void {
  const yD = k.y + k.h - co * 1.7
  const wC = k.w / 3
  const hD = Math.min((yD - k.y) / (p.tong + 2.2), co * 2)
  const cao = hD * (p.tong + 0.7)
  const xC = (i: number) => k.x + (i + 0.5) * wC
  veKhung(ctx, k.x + wC * 0.05, yD, k.w - wC * 0.1, co * 0.45, 4, phaMau(ctx, c.surface, c.ground, 0.7), c.ink, 2 * c.line)
  for (let i = 0; i < 3; i++) {
    veKhung(ctx, xC(i) - co * 0.2, yD - cao, co * 0.4, cao, 4, phaMau(ctx, c.surface, c.ground, 0.7), c.ink, 1.8 * c.line)
    giua(ctx, p.ten[i], xC(i), yD + co * 1.1, wC, co * 1.1, c)
  }
  const mau = [c.red, c.yellow, c.green, c.blue, c.particle2]
  const dia = (d: number, x: number, y: number) => {
    const w = wC * (0.3 + (0.6 * d) / p.tong)
    veKhung(ctx, x - w / 2, y - hD + 2, w, hD - 3, hD * 0.4, phaMau(ctx, c.surface, mau[(d - 1) % 5], 0.8), c.ink, 2 * c.line)
    giua(ctx, String(d), x, y - hD / 2, w, Math.min(hD * 0.55, co), c)
  }
  p.coc.forEach((ds, i) => ds.forEach((d, j) => {
    if (p.bay && p.bay.tu === i && j === ds.length - 1) return
    dia(d, xC(i), yD - j * hD)
  }))
  if (p.bay) {
    const { tu, den, u } = p.bay
    const ds = p.coc[tu]
    const d = ds[ds.length - 1]
    const [y1, y2, yT] = [yD - (ds.length - 1) * hD, yD - p.coc[den].length * hD, yD - cao - hD * 0.25]
    // Nhấc lên, đi ngang, hạ xuống.
    const x = u < 0.3 ? xC(tu) : u > 0.7 ? xC(den) : xC(tu) + ((xC(den) - xC(tu)) * (u - 0.3)) / 0.4
    const y = u < 0.3 ? y1 + ((yT - y1) * u) / 0.3 : u > 0.7 ? yT + ((y2 - yT) * (u - 0.7)) / 0.3 : yT
    dia(d, x, y)
  }
}

export interface BanCo {
  n: number
  /** Cột của quân hậu ở từng hàng đã đặt. */
  hau: readonly number[]
  /** Ô đang thử; `duoc` là kết quả xét. */
  thu?: { r: number; c: number; duoc?: boolean }
}
export function veBanCo(ctx: Ctx, k: Khung, p: BanCo, c: Palette): void {
  const o = Math.min(k.w, k.h) / p.n
  const x0 = k.x + (k.w - o * p.n) / 2
  const y0 = k.y + (k.h - o * p.n) / 2
  const biAn = (r: number, cot: number) => p.hau.some((h, i) => i < r && (h === cot || Math.abs(h - cot) === r - i))
  for (let r = 0; r < p.n; r++) for (let j = 0; j < p.n; j++) {
    ctx.fillStyle = (r + j) % 2 ? phaMau(ctx, c.surface, c.ground, 0.5) : c.surface
    ctx.fillRect(x0 + j * o, y0 + r * o, o, o)
    if (r >= p.hau.length && biAn(r, j)) {
      ctx.strokeStyle = c.muted
      ctx.lineWidth = 2 * c.line
      ctx.beginPath()
      ctx.moveTo(x0 + (j + 0.4) * o, y0 + (r + 0.4) * o)
      ctx.lineTo(x0 + (j + 0.6) * o, y0 + (r + 0.6) * o)
      ctx.moveTo(x0 + (j + 0.6) * o, y0 + (r + 0.4) * o)
      ctx.lineTo(x0 + (j + 0.4) * o, y0 + (r + 0.6) * o)
      ctx.stroke()
    }
  }
  veKhung(ctx, x0, y0, o * p.n, o * p.n, 2, null, c.ink, 3 * c.line)
  p.hau.forEach((j, r) => veHau(ctx, x0 + (j + 0.5) * o, y0 + (r + 0.5) * o, o * 0.38, 'vui', c, c.yellow))
  if (p.thu) {
    const { r, c: j, duoc } = p.thu
    veKhung(ctx, x0 + j * o + 2, y0 + r * o + 2, o - 4, o - 4, 4, null, duoc === undefined ? c.accent : duoc ? c.green : c.red, 5 * c.line)
    if (p.hau[r] !== j) {
      ctx.globalAlpha = 0.65
      veHau(ctx, x0 + (j + 0.5) * o, y0 + (r + 0.5) * o, o * 0.34, duoc === false ? 'ngac' : 'vui', c, duoc === false ? c.red : c.surface)
      ctx.globalAlpha = 1
    }
  }
}
function veHau(ctx: Ctx, x: number, y: number, r: number, net: 'vui' | 'ngac', c: Palette, mau: string): void {
  ctx.fillStyle = mau
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(x - r * 0.8, y + r)
  ctx.lineTo(x - r, y - r * 0.5)
  ctx.lineTo(x - r * 0.45, y - r * 0.05)
  ctx.lineTo(x, y - r)
  ctx.lineTo(x + r * 0.45, y - r * 0.05)
  ctx.lineTo(x + r, y - r * 0.5)
  ctx.lineTo(x + r * 0.8, y + r)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  veMat(ctx, x, y + r * 0.45, r * 0.5, net, c)
}
