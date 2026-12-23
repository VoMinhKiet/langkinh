// Hình: máy tính xách tay to bên trái, robot trong suốt bên phải có dãy ô nhớ; khối lệnh hóa thành thẻ bit bay qua dây nối. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import { buocCu, vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, phaMau } from '../../../../engine/views/drawing.ts'
import { mauToi } from '../../../../engine/views/khoi3d.ts'
import { type TenBieuTuong, veBieuTuong } from '../../../../engine/views/bieuTuong.ts'
import { veDauDungSai, veRobot } from '../../../../engine/views/veDoVat.ts'
import { vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { giaySang } from '../../../../engine/views/veKhoiXien.ts'
import { chuaNut, chuVua, coTo, nenPhang, PHONG_MA, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, duongDi, KIEM, type Lenh, MA, nhiPhan, SO_O } from './model.ts'

type Ctx = CanvasRenderingContext2D
type C<K extends Canh['kieu']> = Extract<Canh, { kieu: K }>
type O = { x: number; y: number; w: number; h: number }
const lan = (a: number, b: number, u: number) => a + (b - a) * u
const giua = (o: O): readonly [number, number] => [o.x + o.w / 2, o.y + o.h / 2]
const chu = (ctx: Ctx, s: string, x: number, y: number, w: number, co: number, c: Palette, ma = false) => {
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, s, x, y, w, co, ma ? PHONG_MA : c.font, true)
}
/** Khối lệnh có mấu ghép ở trên và dưới. */
function veLenh(ctx: Ctx, l: Lenh, o: O, c: Palette, co: number, noi = false): void {
  const m = Math.min(o.h * 0.22, 8)
  ctx.beginPath()
  ctx.moveTo(o.x + 5, o.y)
  ctx.lineTo(o.x + o.w * 0.12, o.y)
  ctx.lineTo(o.x + o.w * 0.15, o.y + m)
  ctx.lineTo(o.x + o.w * 0.25, o.y + m)
  ctx.lineTo(o.x + o.w * 0.28, o.y)
  ctx.lineTo(o.x + o.w - 5, o.y)
  ctx.quadraticCurveTo(o.x + o.w, o.y, o.x + o.w, o.y + 5)
  ctx.lineTo(o.x + o.w, o.y + o.h - 5)
  ctx.quadraticCurveTo(o.x + o.w, o.y + o.h, o.x + o.w - 5, o.y + o.h)
  ctx.lineTo(o.x + o.w * 0.28, o.y + o.h)
  ctx.lineTo(o.x + o.w * 0.25, o.y + o.h + m)
  ctx.lineTo(o.x + o.w * 0.15, o.y + o.h + m)
  ctx.lineTo(o.x + o.w * 0.12, o.y + o.h)
  ctx.lineTo(o.x + 5, o.y + o.h)
  ctx.quadraticCurveTo(o.x, o.y + o.h, o.x, o.y + o.h - 5)
  ctx.lineTo(o.x, o.y + 5)
  ctx.quadraticCurveTo(o.x, o.y, o.x + 5, o.y)
  ctx.closePath()
  ctx.fillStyle = phaMau(ctx, c.surface, c[MA[l].mau], 0.62)
  ctx.fill()
  ctx.strokeStyle = noi ? c.red : c.ink
  ctx.lineWidth = (noi ? 4 : 2) * c.line
  ctx.stroke()
  chu(ctx, MA[l].ten, o.x + o.w / 2, o.y + o.h / 2 + m * 0.4, o.w * 0.9, Math.min(co, o.h * 0.56), c)
}
/** Tấm thẻ bit: ô 1 sáng, ô 0 tối, có chữ số trong ô khi đủ rộng. */
function veBit(ctx: Ctx, l: Lenh, o: O, c: Palette): void {
  const s = nhiPhan(MA[l].so)
  const w = o.w / 8
  veKhung(ctx, o.x - 3, o.y - 3, o.w + 6, o.h + 6, 5, phaMau(ctx, c.surface, c[MA[l].mau], 0.62), c.ink, 2 * c.line)
  for (let i = 0; i < 8; i++) {
    const mot = s[i] === '1'
    veKhung(ctx, o.x + i * w + 1, o.y + 1, w - 2, o.h - 2, 3, mot ? c.ink : c.surface, null)
    if (w < 7) continue
    ctx.fillStyle = mot ? c.surface : c.ink
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    chuVua(ctx, s[i], o.x + (i + 0.5) * w, o.y + o.h * 0.54, w, Math.min(o.h * 0.72, w * 1.3), PHONG_MA, true)
  }
}
/** Máy tính xách tay; trả về phần màn hình để vẽ tiếp. */
function veLap(ctx: Ctx, o: O, c: Palette, ten: string, co: number): O {
  const de = o.h * 0.13
  veKhung(ctx, o.x + o.w * 0.05, o.y, o.w * 0.9, o.h - de, 12, mauToi(ctx, c), c.ink, 2.4 * c.line)
  const m: O = { x: o.x + o.w * 0.05 + 9, y: o.y + 9, w: o.w * 0.9 - 18, h: o.h - de - 18 }
  veKhung(ctx, m.x, m.y, m.w, m.h, 5, phaMau(ctx, c.surface, c.sky, 0.45), null)
  const dau = co * 1.6
  veKhung(ctx, m.x, m.y, m.w, dau, 5, phaMau(ctx, c.surface, c.blue, 0.4), null)
  chu(ctx, ten, m.x + m.w / 2, m.y + dau / 2, m.w * 0.9, co * 0.95, c)
  ctx.beginPath()
  ctx.moveTo(o.x + o.w * 0.05, o.y + o.h - de)
  ctx.lineTo(o.x + o.w * 0.95, o.y + o.h - de)
  ctx.lineTo(o.x + o.w, o.y + o.h)
  ctx.lineTo(o.x, o.y + o.h)
  ctx.closePath()
  ctx.fillStyle = c.grid
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.stroke()
  veKhung(ctx, o.x + o.w * 0.4, o.y + o.h - de * 0.72, o.w * 0.2, de * 0.42, 3, phaMau(ctx, c.grid, c.surface, 0.6), null)
  return { x: m.x + 6, y: m.y + dau + 6, w: m.w - 12, h: m.h - dau - 12 }
}
const oLenh = (m: O, n: number, i: number, tong = n): O => {
  const h = Math.min(m.h / Math.max(tong, 4) - 5, m.w * 0.24)
  const y0 = m.y + (m.h - (h + 5) * n) / 2
  return { x: m.x + m.w * 0.04, y: y0 + i * (h + 5), w: m.w * 0.92, h }
}
/** Thân robot trong suốt có dãy ô nhớ; trả về chỗ các ô. */
function veRobotTo(ctx: Ctx, o: O, c: Palette, co: number, ten: string, vui: boolean): (i: number) => O {
  const rD = Math.min(o.h * 0.17, o.w * 0.24)
  veRobot(ctx, o.x + o.w / 2, o.y + rD * 1.35, rD, vui ? 'vui' : 'ngac', c)
  const y = o.y + rD * 2.35
  const h = o.h - rD * 2.35 - co * 0.4
  for (const k of [0.02, 0.84]) veKhung(ctx, o.x + o.w * k, y + h * 0.55, o.w * 0.14, h * 0.5, 7, mauToi(ctx, c), c.ink, 2 * c.line)
  veKhung(ctx, o.x + o.w * 0.09, y, o.w * 0.82, h, 14, phaMau(ctx, c.surface, c.green, 0.3), c.ink, 2.4 * c.line)
  chu(ctx, ten, o.x + o.w / 2, y + co * 1.05, o.w * 0.74, co * 0.95, c)
  const m: O = { x: o.x + o.w * 0.15, y: y + co * 1.9, w: o.w * 0.7, h: h - co * 2.5 }
  const cao = m.h / SO_O
  const cho = (i: number): O => ({ x: m.x + 3, y: m.y + i * cao + 3, w: m.w - 6, h: cao - 6 })
  for (let i = 0; i < SO_O; i++) {
    const q = cho(i)
    veKhung(ctx, q.x - 3, q.y - 3, q.w + 6, q.h + 6, 5, phaMau(ctx, c.surface, c.grid, 0.4), c.ink, 1.4 * c.line)
  }
  return cho
}
const chiaDoi = (w: number, h: number): { may: O; rb: O } => {
  const cao = Math.min(h * 0.94, w * 0.62)
  const rong = Math.min(w * 0.4, cao * 1.05)
  return { may: { x: w * 0.03, y: (h - cao * 0.9) / 2, w: rong, h: cao * 0.9 }, rb: { x: w * 0.97 - rong * 0.84, y: (h - cao) / 2, w: rong * 0.84, h: cao } }
}
function veMay(ctx: Ctx, w: number, h: number, b: C<'may'>, u: number, c: Palette, co: number): void {
  const o: O = { x: w * 0.04, y: h * 0.06, w: w * 0.44, h: h * 0.86 }
  const m = veLap(ctx, o, c, CHU.may, co)
  const n = b.lenh.length
  const phai: O = { x: w * 0.56, y: m.y, w: w * 0.4, h: m.h }
  b.lenh.forEach((l, i) => {
    const q = oLenh(m, n, i)
    veLenh(ctx, l, q, c, co, i === b.dang)
    if (i >= b.dich) return
    const t = i === b.dang ? u : 1
    const den: O = { x: phai.x, y: q.y + q.h * 0.14, w: phai.w, h: q.h * 0.72 }
    if (t >= 1) drawArrow(ctx, q.x + q.w + 6, q.y + q.h / 2, den.x - 8, q.y + q.h / 2, c.accent, 4 * c.line)
    ctx.globalAlpha = Math.min(1, t * 1.6)
    veBit(ctx, l, { x: lan(q.x, den.x, t), y: den.y, w: lan(q.w, den.w, t), h: den.h }, c)
    ctx.globalAlpha = 1
  })
}
function veKenh(ctx: Ctx, cach: number, x1: number, y1: number, x2: number, y2: number, c: Palette, co: number): void {
  if (cach === 0) {
    ctx.lineCap = 'round'
    for (const [n, m] of [[9, c.ink], [5, c.grid]] as const) {
      ctx.strokeStyle = m
      ctx.lineWidth = n * c.line
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.bezierCurveTo(lan(x1, x2, 0.4), y1 + co * 3, lan(x1, x2, 0.6), y2 + co * 3, x2, y2)
      ctx.stroke()
    }
  } else {
    ctx.strokeStyle = cach === 1 ? c.blue : c.green
    ctx.lineWidth = 4 * c.line
    ctx.lineCap = 'round'
    const r = Math.abs(x2 - x1)
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath()
      ctx.arc(x1, y1, (r * i) / 3.6, -0.55, 0.55)
      ctx.stroke()
    }
  }
}
function veNap(ctx: Ctx, w: number, h: number, a: C<'nap'>, b: C<'nap'>, u: number, c: Palette, co: number): void {
  const { may, rb } = chiaDoi(w, h)
  const m = veLap(ctx, may, c, CHU.may, co)
  const [x1, y1, x2, y2] = [may.x + may.w * 0.98, may.y + may.h * 0.8, rb.x + rb.w * 0.09, rb.y + rb.h * 0.72]
  if (b.noi) veKenh(ctx, b.cach, x1, y1, x2, y2, c, co)
  ctx.save()
  if (b.chay) ctx.translate(Math.sin(u * Math.PI * 4) * 5 * (1 - u), 0)
  const cho = veRobotTo(ctx, rb, c, co, CHU.boNho, b.chay)
  for (let i = 0; i < b.roi - (b.roi > a.roi ? 1 : 0); i++) veBit(ctx, b.lenh[i], cho(i), c)
  ctx.restore()
  b.lenh.forEach((l, i) => veLenh(ctx, l, oLenh(m, b.lenh.length, i), c, co, b.roi > a.roi && i === b.roi - 1))
  if (b.noi || a.noi) {
    const [cx, cy] = [(x1 + x2) / 2, Math.min(y1, y2) - co * 5.4]
    const ten = CHU.cach[b.cach]
    const wT = Math.min(x2 - x1 + may.w * 0.05, co * 6.4)
    veKhung(ctx, cx - wT / 2, cy - co * 0.9, wT, co * 1.8, co * 0.5, phaMau(ctx, c.surface, c.yellow, 0.5), c.ink, 1.8 * c.line)
    chu(ctx, ten, cx, cy, wT * 0.88, co, c)
  }
  if (b.roi > a.roi) {
    // Thẻ bit rời khối lệnh, chui qua dây rồi rơi vào ô nhớ.
    const [p, q] = [oLenh(m, b.lenh.length, b.roi - 1), cho(b.roi - 1)]
    const [[px, py], [qx, qy]] = [giua(p), giua(q)]
    const ds: [number, number][] = [[px, py], [x1, y1 + (b.cach ? 0 : co)], [x2, y2 + (b.cach ? 0 : co)], [qx, qy]]
    const t = Math.min(2.999, u * 3)
    const i = Math.floor(t)
    const [x, y] = u >= 1 ? [qx, qy] : [lan(ds[i][0], ds[i + 1][0], t - i), lan(ds[i][1], ds[i + 1][1], t - i)]
    const k = u >= 1 ? 1 : 0.8
    veBit(ctx, b.lenh[b.roi - 1], { x: x - (q.w * k) / 2, y: y - (q.h * k) / 2, w: q.w * k, h: q.h * k }, c)
  }
}
/** Sàn chạy thử: lưới ô, vệt bánh xe và robot nhỏ. */
function veSanChay(ctx: Ctx, o: O, ct: readonly Lenh[], toi: number, tu: number, u: number, c: Palette): void {
  veKhung(ctx, o.x, o.y, o.w, o.h, 10, phaMau(ctx, c.surface, c.sky, 0.3), c.ink, 2 * c.line)
  const e = Math.min(o.w / 3, o.h / 3)
  const [gx, gy] = [o.x + o.w / 2 - e * 0.5, o.y + o.h - (o.h - e * 2.2) / 2]
  ctx.strokeStyle = c.grid
  ctx.lineWidth = 1.2 * c.line
  ctx.beginPath()
  for (let x = gx % e + Math.ceil((o.x - (gx % e)) / e) * e; x < o.x + o.w; x += e) { ctx.moveTo(x, o.y + 2); ctx.lineTo(x, o.y + o.h - 2) }
  for (let y = gy - Math.floor((gy - o.y) / e) * e; y < o.y + o.h; y += e) { ctx.moveTo(o.x + 2, y); ctx.lineTo(o.x + o.w - 2, y) }
  ctx.stroke()
  const d = duongDi(ct).map(([x, y]) => [gx + x * e, gy - y * e] as const)
  const nay = toi > tu ? lan(tu, toi, u) : toi
  ctx.strokeStyle = c.accent
  ctx.lineWidth = 5 * c.line
  ctx.setLineDash([9, 7])
  ctx.beginPath()
  ctx.moveTo(d[0][0], d[0][1])
  const i = Math.min(d.length - 2, Math.floor(nay))
  for (let k = 1; k <= i; k++) ctx.lineTo(d[k][0], d[k][1])
  const [x, y] = [lan(d[i][0], d[i + 1][0], nay - i), lan(d[i][1], d[i + 1][1], nay - i)]
  ctx.lineTo(x, y)
  ctx.stroke()
  ctx.setLineDash([])
  veRobot(ctx, x, y, e * 0.3, nay >= 2 ? 'vui' : 'ngac', c)
}
function veQuen(ctx: Ctx, w: number, h: number, a: C<'quen'>, b: C<'quen'>, u: number, c: Palette, co: number): void {
  const hep = w < 480
  const cot = (ten: string, ct: readonly Lenh[], o: O, cu: readonly Lenh[], nen: string): void => {
    veKhung(ctx, o.x, o.y, o.w, o.h, 12, phaMau(ctx, c.surface, nen, 0.28), c.ink, 2.2 * c.line)
    chu(ctx, ten, o.x + o.w / 2, o.y + co * 1.1, o.w * 0.9, co, c)
    const m: O = { x: o.x + 5, y: o.y + co * 2, w: o.w - 10, h: o.h - co * 2.4 }
    const moi = ct.length > cu.length
    ct.forEach((l, i) => {
      const q = oLenh(m, ct.length, i, 5)
      const them = moi && i === 2
      ctx.globalAlpha = them && !b.bay ? Math.min(1, u * 1.5) : 1
      veLenh(ctx, l, them && !b.bay ? { ...q, x: q.x - (1 - u) * o.w * 0.4 } : q, c, co, ct.length === 5 && i === 2)
      ctx.globalAlpha = 1
    })
  }
  const wC = w * (hep ? 0.3 : 0.27)
  const o1: O = { x: w * 0.02, y: h * 0.05, w: wC, h: h * 0.9 }
  const o2: O = { x: o1.x + wC + w * (hep ? 0.035 : 0.06), y: h * 0.05, w: wC, h: h * 0.9 }
  cot(CHU.may, b.may, o1, a.may, c.blue)
  cot(CHU.robot, b.robot, o2, a.robot, c.green)
  // Dấu bằng hoặc khác giữa hai bản.
  const [mx, my] = [(o1.x + o1.w + o2.x) / 2, h * 0.5]
  const giong = b.may.length === b.robot.length
  const r = Math.max(co * 0.95, w * 0.022)
  if (b.bay && u < 1) drawArrow(ctx, o1.x + o1.w * 0.7, h * 0.3, lan(o1.x + o1.w * 0.7, o2.x + o2.w * 0.3, u), h * 0.3, c.accent, 8 * c.line)
  ctx.beginPath()
  ctx.arc(mx, my, r, 0, Math.PI * 2)
  ctx.fillStyle = giong ? c.green : c.red
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.stroke()
  ctx.fillStyle = c.surface
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, giong ? '=' : '≠', mx, my, r * 1.7, r * 1.6, c.font, true)
  const xS = o2.x + wC + w * 0.03
  veSanChay(ctx, { x: xS, y: h * 0.05, w: w * 0.98 - xS, h: h * 0.9 }, b.robot, b.toi, a.toi, u, c)
}
const HINH_KIEM: readonly TenBieuTuong[] = ['den', 'usb', 'lienKet', 'theNho']
function veKiem(ctx: Ctx, w: number, h: number, a: C<'kiem'>, b: C<'kiem'>, u: number, c: Palette, co: number): void {
  const rR = Math.min(w * 0.12, h * 0.2)
  const nhay = b.chay ? Math.abs(Math.sin(u * Math.PI * 3)) * rR * 0.35 * (1 - u * u) : 0
  veRobot(ctx, w * 0.16, h * 0.52 - nhay, rR, b.chay ? 'vui' : 'ngu', c)
  const [x0, wK] = [w * 0.33, w * 0.64]
  const cao = Math.min(h * 0.23, co * 5.4)
  const y0 = (h - cao * KIEM.length) / 2
  KIEM.forEach((k, i) => {
    const o: O = { x: x0, y: y0 + i * cao + 4, w: wK, h: cao - 8 }
    const nay = i === b.dang
    const hong = nay && b.hong === i
    veKhung(ctx, o.x, o.y, o.w, o.h, 10, nay ? phaMau(ctx, c.surface, c.yellow, 0.55) : phaMau(ctx, c.surface, c.sky, 0.25), hong ? c.red : c.ink, (nay ? 3.4 : 1.8) * c.line)
    const r = o.h * 0.32
    veBieuTuong(ctx, HINH_KIEM[i], o.x + r * 1.6, o.y + o.h / 2, r, c)
    ctx.fillStyle = c.text
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    const xC = o.x + r * 3
    chuVua(ctx, k.ten, xC, o.y + o.h / 2, o.w - r * 6, Math.min(co * 1.2, o.h * 0.5), c.font, true)
    const da = i < b.xong
    if (!da && !hong) return
    const t = i >= a.xong && (hong ? a.dang !== i : true) ? u : 1
    veDauDungSai(ctx, o.x + o.w - r * 1.6, o.y + o.h / 2, r * (0.3 + 0.7 * t), !hong, c)
  })
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  nenPhang(ctx, view)
  const c = giaySang(ctx, view.palette)
  const u = vaoBuoc(s)
  const [a, b] = [s.canh[buocCu(s)], canhNay(s)]
  const tren = b.phu ? chuaNut(view) : 0
  const [w, h, co] = [view.width, view.height - tren, coTo(view)]
  ctx.save()
  ctx.translate(0, tren)
  if (b.kieu === 'may') veMay(ctx, w, h, b, u, c, co)
  else if (b.kieu === 'nap') veNap(ctx, w, h, a as C<'nap'>, b, u, c, co)
  else if (b.kieu === 'quen') veQuen(ctx, w, h, a as C<'quen'>, b, u, c, co)
  else veKiem(ctx, w, h, a as C<'kiem'>, b, u, c, co)
  ctx.restore()
}
export const drawPhu = vePhuKe<Canh>
