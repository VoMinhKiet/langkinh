// Các cảnh nhỏ đặt phía trên bộ nhớ của bài Python: ngã rẽ if, dải số có robot nhảy, xâu kí tự thành chuỗi hạt, cỗ máy hàm. Chỉ vẽ.
import type { Palette } from '../models/types.ts'
import { drawArrow, phaMau } from './drawing.ts'
import { veDauDungSai, veRobot } from './veDoVat.ts'
import { veMat } from './nhanVat.ts'
import { chuVua, phongMa, PHONG_MA, veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
const giua = (ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette, ma = false) => {
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y, rong, co, ma ? PHONG_MA : c.font, true)
}

export interface NgaRe {
  hoi: string
  /** Các ngả từ trái sang phải; `chon` là ngả đang đi (−1 là chưa chọn). */
  nga: readonly string[]
  chon: number
}
/** Ngã rẽ: robot đứng ở câu hỏi, chọn xong thì chạy xuống đúng ngả. */
export function veNgaRe(ctx: Ctx, k: Khung, p: NgaRe, c: Palette, co: number): void {
  const n = p.nga.length
  const hO = Math.min(k.h * 0.3, co * 2.2)
  const y1 = k.y + hO / 2 + 2
  const y2 = k.y + k.h - hO / 2 - 4
  const wH = Math.min(k.w * 0.5, co * 13)
  const wN = Math.min((k.w / n) * 0.88, co * 12)
  const xN = (i: number) => k.x + (k.w * (i + 0.5)) / n
  const xG = k.x + k.w / 2
  for (let i = 0; i < n; i++) {
    const chon = p.chon === i
    drawArrow(ctx, xG + (xN(i) - xG) * 0.12, y1 + hO / 2, xN(i), y2 - hO / 2 - 3, chon ? c.red : c.muted, (chon ? 5 : 2.4) * c.line)
  }
  veKhung(ctx, xG - wH / 2, y1 - hO / 2, wH, hO, hO / 2, phaMau(ctx, c.surface, c.yellow, 0.5), c.ink, 2.2 * c.line)
  giua(ctx, p.hoi, xG, y1, wH * 0.9, co * 1.1, c, true)
  p.nga.forEach((t, i) => {
    const chon = p.chon === i
    ctx.globalAlpha = p.chon >= 0 && !chon ? 0.45 : 1
    veKhung(ctx, xN(i) - wN / 2, y2 - hO / 2, wN, hO, 8, phaMau(ctx, c.surface, [c.green, c.sky, c.particle2][i % 3], chon ? 0.75 : 0.35), chon ? c.red : c.ink, (chon ? 3.4 : 1.8) * c.line)
    giua(ctx, t, xN(i), y2, wN * 0.92, co, c)
    ctx.globalAlpha = 1
  })
  const r = Math.min(co * 1.3, k.h * 0.19)
  if (p.chon >= 0) veRobot(ctx, xN(p.chon) + (p.chon < n / 2 ? wN / 2 + r * 0.6 : -wN / 2 - r * 0.6), y2 - hO / 2 - r * 0.3, r, 'cuoi', c)
  else veRobot(ctx, xG + wH / 2 + r * 1.4, y1 + r * 0.2, r, 'vui', c)
}

export interface DaiSo {
  tu: number
  den: number
  /** Số đang xét; để trống là chưa bắt đầu hoặc đã xong. */
  dang?: number
  /** Các số được tô nổi (đã nhận), và các số đã xét qua. */
  chon?: ReadonlySet<number>
  qua?: ReadonlySet<number>
}
/** Dải số có robot nhảy từng ô. */
export function veDaiSo(ctx: Ctx, k: Khung, p: DaiSo, c: Palette, co: number): void {
  const n = p.den - p.tu + 1
  const o = Math.min((k.w * 0.98) / n, k.h * 0.5)
  const x0 = k.x + (k.w - o * n) / 2
  const y = k.y + k.h - o - 3
  for (let i = 0; i < n; i++) {
    const v = p.tu + i
    const [dang, chon, qua] = [v === p.dang, p.chon?.has(v), p.qua?.has(v)]
    veKhung(ctx, x0 + i * o + 1.5, y, o - 3, o, Math.min(8, o * 0.2), phaMau(ctx, c.surface, dang ? c.yellow : chon ? c.green : qua ? c.muted : c.surface, dang ? 0.8 : chon ? 0.6 : qua ? 0.18 : 0), dang ? c.red : c.ink, (dang ? 3.4 : 1.6) * c.line)
    giua(ctx, String(v), x0 + (i + 0.5) * o, y + o * 0.54, o * 0.8, Math.min(o * 0.5, co * 1.3), c)
  }
  const r = Math.min(o * 0.5, (k.h - o) * 0.42)
  if (p.dang !== undefined && p.dang >= p.tu && p.dang <= p.den) veRobot(ctx, x0 + (p.dang - p.tu + 0.5) * o, y - r * 1.25, r, 'vui', c)
}

export interface ChuoiHat {
  xau: string
  /** Vị trí được tô nổi. */
  chon?: ReadonlySet<number>
  /** Vị trí đã duyệt qua. */
  qua?: number
}
/** Xâu kí tự thành chuỗi hạt, có chỉ số từ 0 ở dưới. */
export function veChuoiHat(ctx: Ctx, k: Khung, p: ChuoiHat, c: Palette, co: number): void {
  const kt = [...p.xau]
  const n = Math.max(1, kt.length)
  const o = Math.min((k.w * 0.98) / n, k.h * 0.6)
  const x0 = k.x + (k.w - o * n) / 2
  const cs = Math.min(co, o * 0.5)
  const y = k.y + (k.h - o - cs * 1.4) / 2
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.beginPath()
  ctx.moveTo(x0 + o / 2, y + o / 2)
  ctx.lineTo(x0 + (n - 0.5) * o, y + o / 2)
  ctx.stroke()
  kt.forEach((h, i) => {
    const chon = p.chon?.has(i)
    ctx.beginPath()
    ctx.arc(x0 + (i + 0.5) * o, y + o / 2, o * 0.45, 0, Math.PI * 2)
    ctx.fillStyle = phaMau(ctx, c.surface, chon ? c.yellow : (p.qua ?? -1) > i ? c.muted : c.sky, chon ? 0.85 : (p.qua ?? -1) > i ? 0.25 : 0.45)
    ctx.fill()
    ctx.lineWidth = (chon ? 3.4 : 1.8) * c.line
    ctx.strokeStyle = chon ? c.red : c.ink
    ctx.stroke()
    giua(ctx, h === ' ' ? '␣' : h, x0 + (i + 0.5) * o, y + o * 0.52, o * 0.8, Math.min(o * 0.55, co * 1.5), c, true)
    ctx.fillStyle = c.muted
    phongMa(ctx, cs * 0.9, chon)
    ctx.fillText(String(i), x0 + (i + 0.5) * o, y + o + cs * 0.75)
  })
}

export interface MayHam {
  ten: string
  vao: readonly string[]
  /** Giá trị trả về; để trống là chưa trả hoặc hàm không trả về gì. */
  ra?: string
  dangChay: boolean
}
/** Cỗ máy hàm: đối số rơi vào phễu bên trái, kết quả chạy ra bên phải. */
export function veMayHam(ctx: Ctx, k: Khung, p: MayHam, c: Palette, co: number): void {
  const cy = k.y + k.h * 0.55
  const wM = Math.min(k.w * 0.36, co * 11)
  const hM = Math.min(k.h * 0.66, co * 4.2)
  const xG = k.x + k.w * 0.5
  const wT = Math.min(k.w * 0.24, co * 7)
  const hT = Math.min(hM * 0.72, co * 2)
  const x1 = xG - wM / 2
  const x2 = xG + wM / 2
  p.vao.forEach((v, i) => {
    const y = cy + (i - (p.vao.length - 1) / 2) * hT * 1.12
    const h = p.vao.length > 1 ? Math.min(hT, (k.h * 0.92) / p.vao.length / 1.15) : hT
    veKhung(ctx, x1 - wT - co * 2, y - h / 2, wT, h, 7, phaMau(ctx, c.surface, c.sky, 0.6), c.ink, 2 * c.line)
    giua(ctx, v, x1 - wT / 2 - co * 2, y, wT * 0.92, co * 1.05, c, true)
    drawArrow(ctx, x1 - co * 1.8, y, x1 - 4, cy + (y - cy) * 0.5, c.ink, 2.6 * c.line)
  })
  veKhung(ctx, x1, cy - hM / 2, wM, hM, 14, phaMau(ctx, c.surface, p.dangChay ? c.yellow : c.muted, p.dangChay ? 0.65 : 0.25), c.ink, 2.6 * c.line)
  giua(ctx, `${p.ten}( )`, xG, cy, wM * 0.88, co * 1.25, c, true)
  if (p.ra !== undefined) {
    drawArrow(ctx, x2 + 4, cy, x2 + co * 1.8, cy, c.ink, 2.6 * c.line)
    veKhung(ctx, x2 + co * 2, cy - hT / 2, wT, hT, 7, phaMau(ctx, c.surface, c.green, 0.7), c.red, 3 * c.line)
    giua(ctx, p.ra, x2 + co * 2 + wT / 2, cy, wT * 0.92, co * 1.15, c, true)
  }
}

export interface HaiThe {
  trai: { nhan: string; gt: string }
  phai: { nhan: string; gt: string }
  /** Hai bên có khớp không; để trống là chưa biết. */
  khop?: boolean
}
/** Hai tấm thẻ đặt cạnh nhau để so: kết quả mong đợi và kết quả chương trình in ra. */
export function veHaiThe(ctx: Ctx, k: Khung, p: HaiThe, c: Palette, co: number): void {
  const w = Math.min(k.w * 0.38, co * 12)
  const h = Math.min(k.h * 0.94, co * 4.6)
  const y = k.y + (k.h - h) / 2
  const xG = k.x + k.w / 2
  const ho = Math.min(k.w * 0.1, co * 2.4)
  for (const [the, x, mau] of [[p.trai, xG - ho - w, c.sky], [p.phai, xG + ho, c.yellow]] as const) {
    veKhung(ctx, x, y, w, h, 12, phaMau(ctx, c.surface, mau, 0.5), c.ink, 2.2 * c.line)
    giua(ctx, the.nhan, x + w / 2, y + h * 0.26, w * 0.92, co, c)
    giua(ctx, the.gt, x + w / 2, y + h * 0.66, w * 0.9, co * 1.7, c, true)
  }
  if (p.khop === undefined) giua(ctx, '?', xG, y + h / 2, ho * 1.6, co * 2, c)
  else veDauDungSai(ctx, xG, y + h / 2, Math.min(ho * 0.7, h * 0.3), p.khop, c)
}

export interface DoanTau {
  ten: string
  muc: readonly string[]
  /** Toa vừa đổi. */
  vua?: ReadonlySet<number>
  conTro?: { i: number; ten: string }
}
/** Danh sách là một đoàn tàu: đầu tàu mang tên danh sách, mỗi toa chở một phần tử, chỉ số ghi ở dưới. */
export function veDoanTau(ctx: Ctx, k: Khung, p: DoanTau, c: Palette, co: number): void {
  const n = p.muc.length
  const o = Math.min(k.w / (Math.max(n, 4) + 1.7), k.h * 0.5)
  const y = k.y + k.h - o * 1.55
  const x0 = k.x + (k.w - o * (n + 1.5)) / 2
  const banh = (x: number) => {
    ctx.beginPath()
    ctx.arc(x, y + o * 1.02, o * 0.13, 0, Math.PI * 2)
    ctx.fillStyle = c.muted
    ctx.fill()
    ctx.lineWidth = 2 * c.line
    ctx.strokeStyle = c.ink
    ctx.stroke()
  }
  // Đầu tàu quay sang trái.
  veKhung(ctx, x0 + o * 0.16, y - o * 0.12, o * 0.26, o * 0.4, 3, c.muted, c.ink, 2 * c.line)
  veKhung(ctx, x0, y + o * 0.2, o * 1.3, o * 0.74, o * 0.16, phaMau(ctx, c.surface, c.red, 0.65), c.ink, 2.4 * c.line)
  veKhung(ctx, x0 + o * 0.62, y - o * 0.2, o * 0.68, o * 1.14, o * 0.1, phaMau(ctx, c.surface, c.red, 0.65), c.ink, 2.4 * c.line)
  veMat(ctx, x0 + o * 0.3, y + o * 0.56, o * 0.28, n ? 'cuoi' : 'ngac', c)
  giua(ctx, p.ten, x0 + o * 0.96, y + o * 0.36, o * 0.6, o * 0.5, c, true)
  banh(x0 + o * 0.28)
  banh(x0 + o * 0.98)
  p.muc.forEach((g, i) => {
    const x = x0 + o * (1.5 + i)
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 4 * c.line
    ctx.beginPath()
    ctx.moveTo(x - o * 0.22, y + o * 0.8)
    ctx.lineTo(x + o * 0.1, y + o * 0.8)
    ctx.stroke()
    const vua = p.vua?.has(i)
    const tro = p.conTro?.i === i
    veKhung(ctx, x, y + o * 0.06, o * 0.9, o * 0.86, o * 0.08, phaMau(ctx, c.surface, vua || tro ? c.yellow : c.sky, vua || tro ? 0.8 : 0.45), vua ? c.red : c.ink, (vua ? 3.6 : 2) * c.line)
    giua(ctx, g, x + o * 0.45, y + o * 0.5, o * 0.78, Math.min(o * 0.46, co * 1.7), c, true)
    banh(x + o * 0.22)
    banh(x + o * 0.68)
    ctx.fillStyle = c.muted
    phongMa(ctx, Math.min(co, o * 0.34), true)
    ctx.fillText(String(i), x + o * 0.45, y + o * 1.34)
    if (tro) {
      const yT = y - Math.min(o * 0.5, k.h * 0.2)
      drawArrow(ctx, x + o * 0.45, yT, x + o * 0.45, y + o * 0.02, c.red, 3 * c.line)
      giua(ctx, p.conTro!.ten, x + o * 0.45, yT - co * 0.6, o, co * 1.2, c, true)
    }
  })
}
