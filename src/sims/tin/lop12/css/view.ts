import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { veKeTrang } from '../../../../engine/views/veKeTrang.ts'
import { keoKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { chuaNut, chuVua, coTo, nenPhang, PHONG_MA, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, chuDocDuoc, maHexa, rongChiem, rongKhung } from './model.ts'

type Ctx = CanvasRenderingContext2D
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, p: Params, view: View): void {
  const cd = canhNay(s)
  if (cd.loai === 'trang') return void veKeTrang(ctx, view, cd)
  nenPhang(ctx, view)
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  if (cd.loai === 'hai') {
    const y = chuaNut(view)
    const wT = (w - 24) / 2
    veKeTrang(ctx, view, cd, { khung: { x: 8, y, w: wT, h: h - y - 8 } })
    veKeTrang(ctx, view, { ...cd, ...cd.hai!, ten: CHU.t2 }, { khung: { x: 16 + wT, y, w: wT, h: h - y - 8 } })
    return
  }
  if (cd.loai === 'mau') return veMau(ctx, p, w, h, co, chuaNut(view), c)
  veHop(ctx, cd.dang!, p, w, h, co, chuaNut(view), c)
}
/** Ba thanh đỏ, lục, lam và ô màu trộn ra. Màu ở đây là dữ liệu của bài nên dựng thẳng từ ba số. */
function veMau(ctx: Ctx, p: Params, w: number, h: number, co: number, y0: number, c: Palette): void {
  const gt = [p.r, p.g, p.b]
  const cao = h - y0 - co * 0.6
  const rT = Math.min(w * 0.13, co * 3.2)
  gt.forEach((v, i) => {
    const x = w * 0.04 + i * rT * 1.25
    const hT = cao - co * 1.6
    const o = [0, 0, 0]
    o[i] = 255
    veKhung(ctx, x, y0, rT, hT, 6, c.surface, null)
    ctx.fillStyle = `rgb(${o.join(',')})`
    ctx.fillRect(x, y0 + hT * (1 - v / 255), rT, (hT * v) / 255)
    veKhung(ctx, x, y0, rT, hT, 6, null, c.ink, 2.4 * c.line)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    chuVua(ctx, `${'RGB'[i]} ${v}`, x + rT / 2, y0 + hT + co * 0.95, rT * 1.2, co * 1.05, c.font, true)
  })
  const xO = w * 0.04 + rT * 3.9
  const wO = w * 0.96 - xO
  veKhung(ctx, xO, y0, wO, cao, 10, `rgb(${gt.join(',')})`, c.ink, 3 * c.line)
  ctx.fillStyle = chuDocDuoc(p.r, p.g, p.b) === 'den' ? 'rgb(0,0,0)' : 'rgb(255,255,255)'
  chuVua(ctx, CHU.mau, xO + wO / 2, y0 + cao * 0.4, wO * 0.9, co * 2, c.font, true)
  chuVua(ctx, maHexa(p.r, p.g, p.b), xO + wO / 2, y0 + cao * 0.65, wO * 0.9, co * 1.6, PHONG_MA, true)
}
function veHop(ctx: Ctx, dang: number, p: Params, w: number, h: number, co: number, y0: number, c: Palette): void {
  const cao0 = 70
  const tong = rongChiem(p)
  const caoT = cao0 + 2 * (p.dem + p.vien + p.le)
  const tl = Math.min((w * 0.94) / tong, (h - y0 - co * 2.2) / caoT, (w * 0.6) / Math.max(160, p.rong))
  const [xG, yG] = [w / 2, y0 + (h - y0 - co * 2) / 2]
  const hop = (them: number, nen: string | null, vien: string | null, dut = false) => {
    const [a, b] = [(p.rong + 2 * them) * tl, (cao0 + 2 * them) * tl]
    ctx.setLineDash(dut ? [7, 5] : [])
    veKhung(ctx, xG - a / 2, yG - b / 2, a, b, 0, nen, vien, 2 * c.line)
    ctx.setLineDash([])
    return { a, b }
  }
  if (dang >= 4) hop(p.dem + p.vien + p.le, phaMau(ctx, c.surface, c.yellow, 0.45), c.muted, true)
  if (dang >= 3) hop(p.dem + p.vien, c.green, null)
  if (dang >= 2) hop(p.dem, phaMau(ctx, c.surface, c.sky, 0.9), null)
  hop(0, c.surface, c.ink)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const viet = (t: string, y: number, rong: number, coC: number) => chuVua(ctx, t, xG, y, rong, coC, c.font, true)
  ctx.fillStyle = c.text
  viet(`${CHU.nd} ${p.rong} px`, yG, p.rong * tl * 0.92, co * 1.1)
  // Tên từng lớp nằm trong chính dải của lớp đó, dải quá mỏng thì bỏ vì mã và lời kể đã ghi.
  const nhan = (tu: number, day: number, t: string, mau: string) => {
    const cD = day * tl
    if (cD < 9) return
    ctx.fillStyle = mau
    viet(`${t} ${day}`, yG - (cao0 / 2 + tu + day / 2) * tl, p.rong * tl, Math.min(co, cD * 0.85))
  }
  if (dang >= 2) nhan(0, p.dem, CHU.dem, c.text)
  if (dang >= 3) nhan(p.dem, p.vien, CHU.vien, c.surface)
  if (dang >= 4) nhan(p.dem + p.vien, p.le, CHU.le, c.text)
  if (dang < 3) return
  // Thước đo bề rộng khung, không kể margin.
  const nua = (rongKhung(p) * tl) / 2
  const y = h - co * 0.75
  const yT = h - co * 1.75
  ctx.strokeStyle = ctx.fillStyle = c.text
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  for (const d of [-1, 1]) {
    ctx.moveTo(xG + d * nua, yT - 6)
    ctx.lineTo(xG + d * nua, yT + 6)
  }
  ctx.moveTo(xG - nua, yT)
  ctx.lineTo(xG + nua, yT)
  ctx.stroke()
  viet(`${CHU.tong} ${rongKhung(p)} px`, y, w * 0.9, co * 1.1)
}
export const drawPhu = vePhuKe<Canh>
export const keo = keoKe<Canh>(() => ({ vat: [] }))
