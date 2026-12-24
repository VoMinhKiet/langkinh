import { veDauDungSai } from '../../../../engine/views/veDoVat.ts'
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { veBieuTuong } from '../../../../engine/views/bieuTuong.ts'
import { drawArrow, phaMau } from '../../../../engine/views/drawing.ts'
import { chuVua, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, CM, dongDien, doSao, I_MAX, phaMuc, TOI_DA_PIN, V_PIN } from './model.ts'

type Ctx = CanvasRenderingContext2D
// Riêng màu mực là dữ liệu của mô phỏng nên được tính ra rgb(), không lấy từ bảng màu giao diện.
const mauRgb = ([r, g, b]: readonly [number, number, number]) => `rgb(${r} ${g} ${b})`

export function draw(ctx: Ctx, _s: KeVaChoi<Canh>, p: Params, view: View): void {
  nenPhang(ctx, view, true)
  ;[pha, mach, sao][p.buoc](ctx, p, view)
}
function giua(ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette): void {
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y, rong, co, c.font, true)
}
function pha(ctx: Ctx, p: Params, { width: w, height: h, palette: c, ...v }: View): void {
  const co = coTo({ width: w, height: h, palette: c, ...v })
  const muc = [p.c, p.m, p.y]
  const cao = h * 0.56
  const rong = Math.min(w * 0.13, cao * 0.5)
  muc.forEach((m, i) => {
    const x = w * (0.11 + i * 0.185)
    const y = h * 0.16
    const mau = mauRgb(phaMuc(i === 0 ? 100 : 0, i === 1 ? 100 : 0, i === 2 ? 100 : 0))
    veKhung(ctx, x - rong / 2, y, rong, cao, 8, c.surface, null)
    const hM = ((cao - 6) * m) / 100
    if (hM > 0) veKhung(ctx, x - rong / 2 + 3, y + cao - 3 - hM, rong - 6, hM, 5, mau, null)
    veKhung(ctx, x - rong / 2, y, rong, cao, 8, null, c.ink, 2.4 * c.line)
    giua(ctx, `${m}%`, x, y - co * 0.9, rong * 1.6, co * 1.1, c)
    giua(ctx, CHU.muc[i], x, y + cao + co, w * 0.18, co, c)
  })
  drawArrow(ctx, w * 0.575, h * 0.45, w * 0.64, h * 0.45, c.ink, 3.4 * c.line)
  const r = Math.min(w * 0.14, h * 0.28)
  ctx.beginPath()
  ctx.arc(w * 0.81, h * 0.45, r, 0, Math.PI * 2)
  ctx.fillStyle = mauRgb(phaMuc(p.c, p.m, p.y))
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 3 * c.line
  ctx.stroke()
  giua(ctx, CHU.ket, w * 0.81, h * 0.45 + r + co * 1.1, w * 0.34, co * 1.1, c)
}
function mach(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const i = dongDien(p.pin, p.dt)
  const chay = i > I_MAX
  const [x1, x2, y1, y2] = [w * 0.16, w * 0.84, h * 0.34, h * 0.78]
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 4 * c.line
  ctx.strokeRect(x1, y1, x2 - x1, y2 - y1)
  // Đèn ở cạnh trên: quầng sáng to dần theo dòng điện.
  const r = Math.min(h * 0.15, w * 0.09)
  const xD = w * 0.5
  if (!chay) {
    ctx.fillStyle = c.yellow
    ctx.globalAlpha = 0.18 + 0.6 * (i / I_MAX)
    ctx.beginPath()
    ctx.arc(xD, y1 - r * 0.25, r * (1.1 + 0.9 * (i / I_MAX)), 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1
  }
  veKhung(ctx, xD - r * 0.95, y1 - r * 1.2, r * 1.9, r * 2.2, r * 0.4, phaMau(ctx, c.surface, chay ? c.muted : c.yellow, chay ? 0.6 : 0.25), c.ink, 2 * c.line)
  ctx.globalAlpha = chay ? 0.4 : 1
  veBieuTuong(ctx, 'den', xD, y1 - r * 0.12, r * 0.85, c)
  ctx.globalAlpha = 1
  if (chay) veDauDungSai(ctx, xD + r * 1.2, y1 - r * 1.1, r * 0.4, false, c)
  // Ampe kế ở cạnh phải.
  const rA = Math.min(h * 0.12, w * 0.08)
  const yA = (y1 + y2) / 2
  ctx.beginPath()
  ctx.arc(x2, yA, rA, 0, Math.PI * 2)
  ctx.fillStyle = c.surface
  ctx.fill()
  ctx.lineWidth = 3 * c.line
  ctx.strokeStyle = c.ink
  ctx.stroke()
  giua(ctx, CHU.ampe, x2, yA, rA * 1.4, rA * 1.1, c)
  veKhung(ctx, x2 - rA - co * 6.4, yA - co, co * 6, co * 2, 6, phaMau(ctx, c.surface, chay ? c.red : c.green, 0.4), c.ink, 1.8 * c.line)
  giua(ctx, `${CHU.so(chay ? 0 : i, 3)} A`, x2 - rA - co * 3.4, yA + co * 0.05, co * 5.4, co * 1.2, c)
  // Pin ở cạnh dưới.
  const wP = Math.min((w * 0.56) / TOI_DA_PIN, h * 0.17)
  const hP = Math.min(h * 0.14, wP * 0.62)
  const x0 = w * 0.5 - (p.pin * wP) / 2
  for (let k = 0; k < p.pin; k++) {
    const x = x0 + k * wP
    veKhung(ctx, x + 1, y2 - hP / 2, wP * 0.84, hP, 4, phaMau(ctx, c.surface, c.green, 0.7), c.ink, 2 * c.line)
    veKhung(ctx, x + wP * 0.85, y2 - hP * 0.22, wP * 0.11, hP * 0.44, 2, c.yellow, c.ink, 1.6 * c.line)
    giua(ctx, '+', x + wP * 0.66, y2, wP * 0.3, hP * 0.7, c)
  }
  giua(ctx, `${CHU.pin}: ${CHU.so(p.pin * V_PIN, 1)} V`, w * 0.5, y2 + hP / 2 + co * 0.95, w * 0.5, co * 1.1, c)
}
function sao(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const R = Math.min(h * 0.46, w * 0.27)
  const { d, B, AB, BC, goc, tongGoc } = doSao(p.co / 100, p.keo)
  const [cx, cy] = [w * 0.335, h * 0.53]
  const dat = (q: readonly [number, number]) => [cx + q[0] * R, cy + q[1] * R] as const
  const D = d.map(dat)
  ctx.beginPath()
  for (const i of [0, 2, 4, 1, 3]) ctx.lineTo(...D[i])
  ctx.closePath()
  ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.6)
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.6 * c.line
  ctx.lineJoin = 'round'
  ctx.stroke()
  const b = dat(B)
  ctx.lineCap = 'round'
  for (const [m, n, mau] of [[D[4], b, c.red], [b, D[1], c.blue]] as const) {
    ctx.strokeStyle = mau
    ctx.lineWidth = 5.5 * c.line
    ctx.beginPath()
    ctx.moveTo(...m)
    ctx.lineTo(...n)
    ctx.stroke()
  }
  ;[D[4], b, D[1]].forEach((q, i) => {
    ctx.fillStyle = c.ink
    ctx.beginPath()
    ctx.arc(q[0], q[1], 5 * c.line, 0, Math.PI * 2)
    ctx.fill()
    giua(ctx, CHU.dau[i], q[0] + (i === 0 ? -co * 0.9 : i === 2 ? co * 0.9 : co * 0.5), q[1] - (i === 1 ? co : 0), co * 2, co * 1.2, c)
  })
  const xB = w * 0.83
  const dong: [string, string][] = [[`AB = ${CHU.so(AB * CM)} cm`, c.red], [`BC = ${CHU.so(BC * CM)} cm`, c.blue], [`AB : BC = ${CHU.so(AB / BC, 3)}`, c.yellow]]
  const wO = w * 0.31
  dong.forEach(([t, m], i) => {
    const y = h * (0.15 + i * 0.175)
    veKhung(ctx, xB - wO / 2, y - h * 0.075, wO, h * 0.15, 8, phaMau(ctx, c.surface, m, 0.35), c.ink, 2 * c.line)
    giua(ctx, t, xB, y, wO * 0.92, co * 1.15, c)
  })
  giua(ctx, CHU.tong(tongGoc), xB, h * 0.665, wO, co, c)
  giua(ctx, goc.map((g) => `${CHU.so(g, 0)}°`).join(' + '), xB, h * 0.665 + co * 1.5, wO, co, c)
}
