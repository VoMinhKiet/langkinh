// Vẽ một bảng dữ liệu (bảng của cơ sở dữ liệu quan hệ): tên bảng, tiêu đề cột có dấu khóa, từng dòng được giữ hay bỏ. Chỉ vẽ.
import type { BangDuLieuVe } from '../models/bangDuLieu.ts'
import type { Palette } from '../models/types.ts'
import { phaMau } from './drawing.ts'
import { veDauDungSai } from './veDoVat.ts'
import { chuVua, PHONG_MA, veKhung, type Khung } from './veTin.ts'

/** Chia chỗ của bảng trong khung; dùng chung cho vẽ và bấm chuột. */
export function boCucBang(ctx: CanvasRenderingContext2D | null, k: Khung, b: BangDuLieuVe, co: number, phong: string = PHONG_MA): { x: number; y: number; hD: number; rong: number[]; tong: number; co: number; le: number } {
  const le = b.giu ? co * 1.7 : 0
  const hD = Math.min(co * 2, k.h / (b.hang.length + 2.1))
  let c = Math.min(co, hD * 0.62)
  const do1 = (s: string, ph = phong) => {
    if (!ctx) return s.length * c * 0.56
    ctx.font = `bold ${c}px ${ph}`
    return ctx.measureText(s).width
  }
  let rong = b.cot.map((t, i) => Math.max(do1(t, PHONG_MA) + c * (t === b.khoaChinh || t === b.khoaNgoai ? 3 : 1.4), ...b.hang.map((h) => do1(String(h[i])) + c * 1.4)))
  const tong = rong.reduce((a, r) => a + r, 0)
  const cho = k.w - le
  if (tong > cho) {
    rong = rong.map((r) => (r * cho) / tong)
    c = Math.max(c * 0.6, (c * cho) / tong)
  }
  const t2 = Math.min(tong, cho)
  return { x: k.x + le + (cho - t2) / 2, y: k.y + hD, hD, rong, tong: t2, co: c, le }
}

export function veBangDuLieu(ctx: CanvasRenderingContext2D, k: Khung, b: BangDuLieuVe, c: Palette, coLon: number): void {
  const { x, y, hD, rong, tong, co, le } = boCucBang(ctx, k, b, coLon, c.font)
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  ctx.fillStyle = c.text
  chuVua(ctx, b.ten, x + tong / 2, y - hD * 0.5, Math.max(tong, k.w * 0.6), Math.min(coLon * 1.1, hD * 0.7), c.font, true)
  veKhung(ctx, x, y, tong, hD * (b.hang.length + 1), 4, c.surface, c.ink, 2.2 * c.line)
  veKhung(ctx, x, y, tong, hD, 4, phaMau(ctx, c.surface, c.sky, 0.75), c.ink, 2.2 * c.line)
  b.hang.forEach((_h, r) => {
    const yR = y + hD * (r + 1)
    const giu = b.giu?.[r]
    const nen = b.loi && b.dang === r ? c.red : b.dang === r ? c.yellow : giu ? c.green : null
    if (nen) veKhung(ctx, x + 1, yR + 1, tong - 2, hD - 2, 2, phaMau(ctx, c.surface, nen, b.dang === r ? 0.6 : 0.35), null)
    if (b.giu && giu !== undefined) veDauDungSai(ctx, x - le * 0.55, yR + hD / 2, Math.min(hD * 0.36, le * 0.42), giu, c)
  })
  let xC = x
  b.cot.forEach((t, i) => {
    if (i) {
      ctx.strokeStyle = c.muted
      ctx.lineWidth = 1.2 * c.line
      ctx.beginPath()
      ctx.moveTo(xC, y)
      ctx.lineTo(xC, y + hD * (b.hang.length + 1))
      ctx.stroke()
    }
    const khoa = t === b.khoaChinh ? c.yellow : t === b.khoaNgoai ? c.green : null
    const lui = khoa ? co * 1.5 : 0
    if (khoa) veChia(ctx, xC + co * 0.95, y + hD / 2, co * 0.5, khoa, c)
    ctx.fillStyle = c.text
    chuVua(ctx, t, xC + lui + (rong[i] - lui) / 2, y + hD / 2 + 1, rong[i] - lui - co * 0.5, co, PHONG_MA, true)
    b.hang.forEach((h, r) => {
      const yR = y + hD * (r + 1.5)
      if (b.moi?.includes(`${r},${i}`)) veKhung(ctx, xC + 2, yR - hD / 2 + 2, rong[i] - 4, hD - 4, 3, phaMau(ctx, c.surface, c.yellow, 0.7), c.red, 2.4 * c.line)
      ctx.globalAlpha = b.giu?.[r] === false && b.dang !== r ? 0.4 : 1
      ctx.fillStyle = c.text
      chuVua(ctx, String(h[i]), xC + rong[i] / 2, yR + 1, rong[i] - co * 0.6, co, c.font)
      ctx.globalAlpha = 1
    })
    xC += rong[i]
  })
  ctx.strokeStyle = c.muted
  ctx.lineWidth = 1 * c.line
  for (let r = 1; r < b.hang.length; r++) {
    ctx.beginPath()
    ctx.moveTo(x, y + hD * (r + 1))
    ctx.lineTo(x + tong, y + hD * (r + 1))
    ctx.stroke()
  }
}
/** Chìa khóa nhỏ đánh dấu cột khóa. */
export function veChia(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, mau: string, c: Palette): void {
  ctx.strokeStyle = c.ink
  ctx.fillStyle = mau
  ctx.lineWidth = 1.6 * c.line
  ctx.beginPath()
  ctx.arc(x - r * 0.45, y, r * 0.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.lineWidth = 2.6 * c.line
  ctx.beginPath()
  ctx.moveTo(x + r * 0.05, y)
  ctx.lineTo(x + r, y)
  ctx.moveTo(x + r * 0.9, y)
  ctx.lineTo(x + r * 0.9, y + r * 0.45)
  ctx.moveTo(x + r * 0.5, y)
  ctx.lineTo(x + r * 0.5, y + r * 0.35)
  ctx.stroke()
}
