import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { chuVua, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { batTat, BUOC, type Canh, CHU, CONG, congCot, SO_BIT, tinhCong } from './model.ts'

type Ctx = CanvasRenderingContext2D
const day = (ctx: Ctx, c: Palette, bat: number, ...d: [number, number][]) => {
  ctx.strokeStyle = bat ? c.red : c.muted
  ctx.lineWidth = (bat ? 5 : 2.4) * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  d.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  ctx.stroke()
}
/** Kí hiệu cổng lôgic, tâm (x, y), nửa cỡ r. */
export function veCong(ctx: Ctx, x: number, y: number, r: number, g: number, c: Palette, co: number): void {
  ctx.fillStyle = phaMau(ctx, c.surface, [c.sky, c.green, c.particle2, c.yellow][g], 0.6)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 3 * c.line
  ctx.beginPath()
  if (g === 0) {
    ctx.moveTo(x - r, y - r * 0.8)
    ctx.lineTo(x + r * 0.2, y - r * 0.8)
    ctx.arc(x + r * 0.2, y, r * 0.8, -Math.PI / 2, Math.PI / 2)
    ctx.lineTo(x - r, y + r * 0.8)
    ctx.closePath()
  } else if (g === 2) {
    ctx.moveTo(x - r, y - r * 0.8)
    ctx.lineTo(x + r * 0.7, y)
    ctx.lineTo(x - r, y + r * 0.8)
    ctx.closePath()
  } else {
    ctx.moveTo(x - r, y - r * 0.8)
    ctx.quadraticCurveTo(x + r * 0.45, y - r * 0.8, x + r, y)
    ctx.quadraticCurveTo(x + r * 0.45, y + r * 0.8, x - r, y + r * 0.8)
    ctx.quadraticCurveTo(x - r * 0.55, y, x - r, y - r * 0.8)
  }
  ctx.fill()
  ctx.stroke()
  if (g === 2) {
    ctx.beginPath()
    ctx.arc(x + r * 0.86, y, r * 0.15, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  }
  if (g === 3) {
    ctx.beginPath()
    ctx.moveTo(x - r * 1.2, y - r * 0.8)
    ctx.quadraticCurveTo(x - r * 0.75, y, x - r * 1.2, y + r * 0.8)
    ctx.stroke()
  }
  viet(ctx, CONG[g], x - r * (g === 2 ? 0.4 : 0.05), y, r * (g === 2 ? 0.95 : 1.3), Math.min(co * 1.1, r * 0.55), c)
}
const viet = (ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette) => {
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y, rong, co, c.font, true)
}
export function veCongTac(ctx: Ctx, x: number, y: number, r: number, ten: string, bat: number, c: Palette): void {
  veKhung(ctx, x - r, y - r * 0.55, r * 2, r * 1.1, r * 0.55, phaMau(ctx, c.surface, bat ? c.green : c.muted, bat ? 0.75 : 0.3), c.ink, 2.6 * c.line)
  ctx.beginPath()
  ctx.arc(x + (bat ? 1 : -1) * r * 0.45, y, r * 0.42, 0, Math.PI * 2)
  ctx.fillStyle = c.surface
  ctx.fill()
  ctx.stroke()
  viet(ctx, String(bat), x + (bat ? 1 : -1) * r * 0.45, y, r * 0.7, r * 0.6, c)
  viet(ctx, ten, x, y - r * 0.95, r * 2, r * 0.7, c)
}
export function veDen(ctx: Ctx, x: number, y: number, r: number, sang: number, ten: string, c: Palette): void {
  if (sang) {
    ctx.strokeStyle = c.yellow
    ctx.lineWidth = 4 * c.line
    for (let i = 0; i < 8; i++) {
      const g = (i * Math.PI) / 4
      ctx.beginPath()
      ctx.moveTo(x + Math.cos(g) * r * 1.15, y + Math.sin(g) * r * 1.15)
      ctx.lineTo(x + Math.cos(g) * r * 1.45, y + Math.sin(g) * r * 1.45)
      ctx.stroke()
    }
  }
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = sang ? c.yellow : phaMau(ctx, c.surface, c.muted, 0.3)
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.6 * c.line
  ctx.stroke()
  veMat(ctx, x, y, r * 0.8, sang ? 'cuoi' : 'ngu', c)
  viet(ctx, ten, x, y + r * 1.75, r * 4, r * 0.62, c)
}
const boCuc = ({ width: w, height: h }: { width: number; height: number }) => {
  const r = Math.min(w * 0.075, h * 0.12)
  const tranh = w < 480 ? 0.045 : 0 // khung hẹp: đèn trên nằm ngay dưới nút mở hình thứ hai
  return { r, x: Math.max(r * 1.6, w * 0.13), yA: h * (0.36 + tranh), yB: h * (0.72 + tranh) }
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, p: Params, view: View): void {
  if (s.the) return veKe(ctx, s, view, () => ({ vat: [] }))
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const co = coTo(view)
  const b = boCuc(view)
  if (p.buoc === BUOC.cong) {
    const mot = p.cong === 2
    const y = (b.yA + b.yB) / 2
    const [rG, xG, xD] = [b.r * 1.9, w * 0.5, w * 0.83]
    const kq = tinhCong(p.cong, p.a, p.b)
    const yA = mot ? y : b.yA
    day(ctx, c, p.a, [b.x + b.r, yA], [w * 0.3, yA], [w * 0.3, mot ? y : y - rG * 0.4], [xG - rG * 0.8, mot ? y : y - rG * 0.4])
    if (!mot) day(ctx, c, p.b, [b.x + b.r, b.yB], [w * 0.3, b.yB], [w * 0.3, y + rG * 0.4], [xG - rG * 0.8, y + rG * 0.4])
    day(ctx, c, kq, [xG + rG * 0.8, y], [xD - b.r, y])
    veCong(ctx, xG, y, rG, p.cong, c, co * 1.3)
    veCongTac(ctx, b.x, yA, b.r, 'A', p.a, c)
    if (!mot) veCongTac(ctx, b.x, b.yB, b.r, 'B', p.b, c)
    veDen(ctx, xD, y, b.r, kq, String(kq), c)
    return
  }
  if (p.buoc === BUOC.nua) {
    const rG = b.r * 1.25
    const xG = w * 0.56
    const xD = w * 0.84
    const [x1, x2] = [w * 0.3, w * 0.37]
    const [d1, d2] = [rG * 0.36, rG * 0.36]
    day(ctx, c, p.a, [b.x + b.r, b.yA - d1], [xG - rG * 0.8, b.yA - d1])
    day(ctx, c, p.a, [x1, b.yA - d1], [x1, b.yB - d2], [xG - rG * 0.8, b.yB - d2])
    day(ctx, c, p.b, [b.x + b.r, b.yB + d2], [xG - rG * 0.8, b.yB + d2])
    day(ctx, c, p.b, [x2, b.yB + d2], [x2, b.yA + d1], [xG - rG * 0.8, b.yA + d1])
    for (const [x, y, bat] of [[x1, b.yA - d1, p.a], [x2, b.yB + d2, p.b]]) {
      ctx.beginPath()
      ctx.arc(x, y, 5 * c.line, 0, Math.PI * 2)
      ctx.fillStyle = bat ? c.red : c.muted
      ctx.fill()
    }
    const [S, C] = [p.a ^ p.b, p.a & p.b]
    day(ctx, c, S, [xG + rG * 0.8, b.yA], [xD - b.r * 0.8, b.yA])
    day(ctx, c, C, [xG + rG * 0.8, b.yB], [xD - b.r * 0.8, b.yB])
    veCong(ctx, xG, b.yA, rG, 3, c, co)
    veCong(ctx, xG, b.yB, rG, 0, c, co)
    veCongTac(ctx, b.x, b.yA - d1, b.r * 0.9, 'A', p.a, c)
    veCongTac(ctx, b.x, b.yB + d2, b.r * 0.9, 'B', p.b, c)
    veDen(ctx, xD, b.yA, b.r * 0.75, S, `${CHU.tong}: ${S}`, c)
    veDen(ctx, xD, b.yB, b.r * 0.75, C, `${CHU.nho}: ${C}`, c)
    return
  }
  const xong = canhNay(s).cot
  const cot = congCot(p.x, p.y)
  const o = Math.min(w * 0.11, h * 0.19)
  const xC = (i: number) => w * 0.52 + (1.5 - i) * o * 1.25
  const y = [0.17, 0.38, 0.6, 0.85].map((t) => h * t)
  const oBit = (i: number, hang: number, v: string, mau: string, dam: number, vien = c.ink) => {
    const rO = hang ? o : o * 0.72
    veKhung(ctx, xC(i) - rO / 2, y[hang] - rO / 2, rO, rO, 7, phaMau(ctx, c.surface, mau, dam), vien, (vien === c.red ? 3.6 : 2) * c.line)
    viet(ctx, v, xC(i), y[hang] + 1, rO, rO * 0.62, c)
  }
  const i = xong - 1
  if (i >= 0 && i < SO_BIT) veKhung(ctx, xC(i) - o * 0.62, y[0] - o * 0.5, o * 1.24, y[3] - y[0] + o * 1.1, 10, phaMau(ctx, c.surface, c.yellow, 0.35), null)
  for (let k = 0; k <= SO_BIT; k++) {
    if (k > 0 && xong >= k && cot[k - 1].ra) oBit(k, 0, '1', c.red, 0.45, k === xong ? c.red : c.ink)
    if (k < SO_BIT) {
      oBit(k, 1, String(cot[k].a), c.sky, 0.5)
      oBit(k, 2, String(cot[k].b), c.particle2, 0.35)
      oBit(k, 3, xong > k ? String(cot[k].tong) : '', c.green, xong > k ? 0.6 : 0, xong === k + 1 ? c.red : c.ink)
    } else if (cot[SO_BIT - 1].ra && xong > SO_BIT) oBit(k, 3, '1', c.green, 0.6, c.red)
  }
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 3 * c.line
  ctx.beginPath()
  ctx.moveTo(xC(4) - o * 0.5, (y[2] + y[3]) / 2)
  ctx.lineTo(xC(0) + o * 0.5, (y[2] + y[3]) / 2)
  ctx.stroke()
  viet(ctx, '+', xC(4), (y[1] + y[2]) / 2, o, o * 0.7, c)
  const xT = (xC(4) - o * 0.5) / 2
  viet(ctx, CHU.nho, xT, y[0], xT * 1.8, co, c)
  viet(ctx, CHU.tong, xT, y[3], xT * 1.6, co * 1.1, c)
  const xP = (w + xC(0) + o * 0.5) / 2
  const rP = (w - xC(0) - o * 0.5) * 0.85
  viet(ctx, `= ${p.x}`, xP, y[1], rP, co * 1.3, c)
  viet(ctx, `= ${p.y}`, xP, y[2], rP, co * 1.3, c)
  if (xong > SO_BIT) viet(ctx, `= ${p.x + p.y}`, xP, y[3], rP, co * 1.5, c)
}
export const drawPhu = vePhuKe<Canh>
const goc = keoKe<Canh>(() => ({ vat: [] }))
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim(s, p, d) {
    if (s.the) return goc.tim(s, p, d)
    if (p.buoc !== BUOC.cong && p.buoc !== BUOC.nua) return null
    const b = boCuc(d)
    if (d.x > b.x + b.r * 1.5) return null
    if (p.buoc === BUOC.cong && p.cong === 2) return Math.abs(d.y - (b.yA + b.yB) / 2) < b.r * 1.6 ? 'a' : null
    return Math.abs(d.y - b.yA) < b.r * 1.6 ? 'a' : Math.abs(d.y - b.yB) < b.r * 1.6 ? 'b' : null
  },
  toi: (_s, p) => p,
  bam: (s, p, ten) => (s.the ? goc.bam!(s, p, ten) : batTat(p, ten)),
}
