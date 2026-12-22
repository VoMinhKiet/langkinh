import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhKe, canhNay, NHIP_KE } from '../../../../engine/models/kichBan.ts'
import { sangBuocSau } from '../../../../engine/models/tungDong.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { HinhVat, San, Vat } from '../../../../engine/views/veSan.ts'
import { coTo, nenPhang, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { BO_PHAN, type Canh, NAY, SO_BANH, THE_HE } from './model.ts'

function veBanh(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, nac: number, sang: boolean, c: Palette): void {
  const RANG = 20
  ctx.beginPath()
  for (let i = 0; i < RANG * 2; i++) {
    const g = ((i - 0.5) / (RANG * 2)) * Math.PI * 2 + (nac / 10) * Math.PI * 2
    const rr = i % 2 ? r : r * 0.9
    for (const d of [0, 1]) ctx.lineTo(x + Math.cos(g + (d * Math.PI) / RANG) * rr, y + Math.sin(g + (d * Math.PI) / RANG) * rr)
  }
  ctx.closePath()
  ctx.fillStyle = phaMau(ctx, c.surface, sang ? c.yellow : c.blue, sang ? 0.6 : 0.3)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  phongChu(ctx, c, r * 0.27, true)
  // Bánh quay ngược chiều kim đồng hồ: số lớn hơn 1 đi lên đỉnh, nơi có mũi tên đọc.
  for (let k = 0; k < 10; k++) {
    const g = -Math.PI / 2 + ((k - nac) / 10) * Math.PI * 2
    ctx.fillText(String(k), x + Math.cos(g) * r * 0.68, y + Math.sin(g) * r * 0.68)
  }
  ctx.fillStyle = c.ink
  ctx.beginPath()
  ctx.arc(x, y, r * 0.12, 0, Math.PI * 2)
  ctx.fill()
}
/** Máy cộng: vẽ trực tiếp để bánh xe quay liên tục giữa hai cảnh. */
function veMayCong(ctx: CanvasRenderingContext2D, a: Canh, b: Canh, u: number, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const co = coTo(view)
  const r = Math.min(w / (SO_BANH * 2.25), h * 0.26)
  const x = (i: number) => w / 2 + ((SO_BANH - 1) / 2 - i) * r * 2.14
  const y = h * 0.56
  ctx.lineWidth = 2 * c.line
  ctx.strokeStyle = c.ink
  veKhung(ctx, x(SO_BANH - 1) - r * 1.12, y - r * 1.75, r * 2.14 * (SO_BANH - 1) + r * 2.24, r * 3, 12, phaMau(ctx, c.surface, c.ground, 0.35), c.ink, 2.2 * c.line)
  for (let i = 0; i < SO_BANH; i++) {
    const nac = a.nac[i] + (b.nac[i] - a.nac[i]) * u
    const quay = b.nac[i] !== a.nac[i] && u > 0
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2 * c.line
    veBanh(ctx, x(i), y, r, nac, quay || (u === 0 && a.hang === i), c)
    // Ô đọc số và mũi tên chỉ vào đỉnh bánh xe.
    ctx.fillStyle = c.red
    ctx.beginPath()
    ctx.moveTo(x(i) - r * 0.13, y - r * 1.2)
    ctx.lineTo(x(i) + r * 0.13, y - r * 1.2)
    ctx.lineTo(x(i), y - r * 0.92)
    ctx.closePath()
    ctx.fill()
    veKhung(ctx, x(i) - r * 0.3, y - r * 1.66, r * 0.6, r * 0.44, 4, c.surface, c.ink, 1.8 * c.line)
    ctx.fillStyle = c.text
    phongChu(ctx, c, r * 0.36, true)
    ctx.fillText(String(Math.round(nac) % 10), x(i), y - r * 1.43)
  }
  phongChu(ctx, c, co * 1.5, true)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = c.text
  ctx.fillText(`${a.a} + ${a.b}`, w / 2, Math.max(co, (y - r * 1.75) / 2))
}
function babbage(cd: Canh): San {
  const hinh: HinhVat[] = ['bang', 'ram', 'cpu', 'mayIn']
  const x = [0.13, 0.38, 0.63, 0.88]
  const o = cd.o - 1
  return {
    vat: hinh.map((h, i): Vat => ({ k: `b${i}`, hinh: h, x: x[i], y: 0.4, r: 0.13, nhan: BO_PHAN[i], noi: i === o, mo: cd.o === 0 || cd.o === 5 || i === o ? 1 : 0.5 })),
    noi: [{ a: 'b0', b: 'b1', mui: true }, { a: 'b1', b: 'b2', mui: true }, { a: 'b2', b: 'b3', mui: true }],
    chu: NAY.flatMap((t, i) => (cd.o === 5 || i === o ? [{ chu: t, x: x[i], y: 0.8, w: 0.23, dam: true, co: 1.1, nen: 'green' as const }] : [])),
  }
}
function theHe(cd: Canh): San {
  const hinh: HinhVat[] = ['chanKhong', 'transistor', 'ram', 'cpu', 'cpu']
  const x = (i: number) => 0.11 + i * 0.195
  const t = THE_HE[cd.o]
  return {
    dat: 0.72,
    vat: [
      ...THE_HE.map((_, i): Vat => ({ k: `m${i}`, hinh: 'tron', x: x(i), y: 0.86, r: 0.045, chu: String(i + 1), mau: i === cd.o ? 'yellow' : 'surface', noi: i === cd.o })),
      { k: 'may', hinh: cd.o === 4 ? 'dienThoai' : cd.o === 3 ? 'mayTinh' : 'mayChu', x: 0.27, y: 0.72, dy: -t.co * 1.7, r: t.co * 1.7, net: 'cuoi' },
      { k: 'ban', hinh: 'ban2', x: 0.52, y: 0.72, dy: -0.17, r: 0.17 },
      { k: 'linh', hinh: hinh[cd.o], x: 0.8, y: 0.36, r: 0.12 - cd.o * 0.012 },
    ],
    noi: [0, 1, 2, 3].map((i) => ({ a: `m${i}`, b: `m${i + 1}`, dam: i < cd.o, mau: i < cd.o ? ('accent' as const) : ('muted' as const) })),
    chu: [
      { chu: t.nam, x: 0.8, y: 0.1, co: 1.5, dam: true },
      { chu: t.linh, x: 0.8, y: 0.61, co: 1.1, dam: true, w: 0.36 },
      { chu: t.may, x: 0.27, y: 0.06, w: 0.45, dam: true },
    ],
  }
}
export const san = (cd: Canh): San => (cd.loai === 'babbage' ? babbage(cd) : theHe(cd))
export function draw(ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  if (!s.the && s.canh[s.i].loai === 'banh') return veMayCong(ctx, canhNay(s), canhKe(s), sangBuocSau(s, NHIP_KE, 0.5), view)
  veKe(ctx, s, view, san)
}
export const keo = keoKe<Canh>(san)
