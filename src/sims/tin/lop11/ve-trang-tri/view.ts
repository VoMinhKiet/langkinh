// Hình: tờ giấy vẽ trên bàn, hai hình tròn giao nhau thành lá, rồi các cánh xoay quanh tâm. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { DiemVe, KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import { chu, haiCanh, lan } from '../../../../engine/views/veChu.ts'
import { vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { chuaNut, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, la, R } from './model.ts'

type Ctx = CanvasRenderingContext2D
type C<K extends Canh['kieu']> = Extract<Canh, { kieu: K }>
const MAU = ['red', 'yellow', 'blue', 'green', 'accent', 'particle2'] as const
const RAD = Math.PI / 180

/** Tờ giấy: tâm và tỉ lệ px trên cm, đủ chỗ cho hình rộng `cm`. */
function giay(w: number, h: number, tren: number, cm: number) {
  const canh = Math.min(w * 0.94, h * 1.55)
  return { x: (w - canh) / 2, y: tren * 0.35, w: canh, h: h + tren * 0.65 - 6, cx: w / 2, cy: tren + h / 2 - tren * 0.12, tl: Math.min(canh * 0.94, h * 0.97) / cm }
}
function veGiay(ctx: Ctx, g: ReturnType<typeof giay>, c: Palette): void {
  ctx.save()
  ctx.translate(g.x + g.w / 2, g.y + g.h / 2)
  ctx.rotate(-0.012)
  veKhung(ctx, -g.w / 2 + 6, -g.h / 2 + 8, g.w, g.h, 4, phaMau(ctx, c.yellow, c.ink, 0.45), null)
  veKhung(ctx, -g.w / 2, -g.h / 2, g.w, g.h, 4, c.surface, c.ink, 1.8 * c.line)
  ctx.restore()
  // Lưới mờ để canh hình.
  ctx.strokeStyle = c.grid
  ctx.lineWidth = 1 * c.line
  ctx.globalAlpha = 0.55
  ctx.beginPath()
  const b = g.tl * 2 > 26 ? g.tl * 2 : g.tl * 4
  for (let x = g.cx % b; x < g.x + g.w; x += b) if (x > g.x + 8 && x < g.x + g.w - 8) { ctx.moveTo(x, g.y + 12); ctx.lineTo(x, g.y + g.h - 12) }
  for (let y = g.cy % b; y < g.y + g.h; y += b) if (y > g.y + 12 && y < g.y + g.h - 12) { ctx.moveTo(g.x + 8, y); ctx.lineTo(g.x + g.w - 8, y) }
  ctx.stroke()
  ctx.globalAlpha = 1
}
/** Đường viền lá đứng, đầu dưới ở (0, 0), đầu trên ở (0, −dài). */
function duongLa(ctx: Ctx, d: number, tl: number): void {
  const m = la(d)
  const t = Math.acos(d / (2 * R))
  ctx.beginPath()
  ctx.arc((-d / 2) * tl, (-m.dai / 2) * tl, R * tl, t, -t, true)
  ctx.arc((d / 2) * tl, (-m.dai / 2) * tl, R * tl, Math.PI + t, Math.PI - t, true)
  ctx.closePath()
}
function veLa(ctx: Ctx, d: number, tl: number, mau: string, gan: boolean, c: Palette, trong = 0.78): void {
  const m = la(d)
  duongLa(ctx, d, tl)
  ctx.globalAlpha *= trong
  ctx.fillStyle = mau
  ctx.fill()
  ctx.globalAlpha /= trong
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.stroke()
  if (gan) veGan(ctx, m.dai, m.rong, tl, c)
}
function veGan(ctx: Ctx, dai: number, rong: number, tl: number, c: Palette): void {
  ctx.beginPath()
  ctx.moveTo(0, -dai * 0.1 * tl)
  ctx.lineTo(0, -dai * 0.86 * tl)
  for (const k of [0.32, 0.48, 0.64]) for (const s of [-1, 1]) {
    ctx.moveTo(0, -dai * k * tl)
    ctx.lineTo(s * rong * 0.24 * tl, -(dai * k + rong * 0.2) * tl)
  }
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.stroke()
}
function veCat(ctx: Ctx, w: number, h: number, tren: number, a: C<'cat'>, b: C<'cat'>, u: number, c: Palette, co: number): void {
  const g = giay(w, h, tren, 2 * R + 1.4)
  g.tl = Math.min(g.tl, (g.w * 0.92) / (2 * R + b.d))
  veGiay(ctx, g, c)
  const v = (n: number) => (b.muc < n ? 0 : a.muc >= n ? 1 : u)
  const m = la(b.d)
  const an = 1 - v(3)
  const [xt, xp] = [g.cx - (b.d / 2) * g.tl, g.cx + (b.d / 2) * g.tl]
  const tron = (x: number, mau: string, mo: number) => {
    ctx.globalAlpha = mo * an
    ctx.beginPath()
    ctx.arc(x, g.cy, R * g.tl, 0, Math.PI * 2)
    ctx.fillStyle = mau
    ctx.globalAlpha = mo * an * 0.4
    ctx.fill()
    ctx.globalAlpha = mo * an
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2.4 * c.line
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(x, g.cy, 4 * c.line, 0, Math.PI * 2)
    ctx.fillStyle = c.ink
    ctx.fill()
    ctx.globalAlpha = 1
  }
  if (an > 0) {
    tron(xt, c.blue, 1)
    if (v(1) > 0) {
      tron(lan(xt, xp, v(1)), c.yellow, 1)
      if (v(1) === 1 && b.muc < 3) {
        ctx.strokeStyle = c.accent
        ctx.lineWidth = 3 * c.line
        ctx.setLineDash([6, 5])
        ctx.beginPath()
        ctx.moveTo(xt, g.cy)
        ctx.lineTo(xp, g.cy)
        ctx.stroke()
        ctx.setLineDash([])
      }
    }
  }
  if (b.muc >= 2) {
    ctx.save()
    ctx.translate(g.cx, g.cy + (m.dai / 2) * g.tl)
    ctx.globalAlpha = v(2)
    veLa(ctx, b.d, g.tl, c.green, false, c, 0.85)
    ctx.globalAlpha = v(4)
    if (v(4) > 0) veGan(ctx, m.dai, m.rong, g.tl, c)
    ctx.restore()
  }
  if (b.muc === 3) {
    // Số đo của lá: dài ở bên phải, rộng ở dưới bụng lá.
    ctx.globalAlpha = u
    const x = g.cx + (m.rong / 2) * g.tl + co * 1.6
    ctx.strokeStyle = c.accent
    ctx.lineWidth = 2.6 * c.line
    ctx.beginPath()
    ctx.moveTo(x - 7, g.cy - (m.dai / 2) * g.tl)
    ctx.lineTo(x + 7, g.cy - (m.dai / 2) * g.tl)
    ctx.moveTo(x, g.cy - (m.dai / 2) * g.tl)
    ctx.lineTo(x, g.cy + (m.dai / 2) * g.tl)
    ctx.moveTo(x - 7, g.cy + (m.dai / 2) * g.tl)
    ctx.lineTo(x + 7, g.cy + (m.dai / 2) * g.tl)
    ctx.moveTo(g.cx - (m.rong / 2) * g.tl, g.cy)
    ctx.lineTo(g.cx + (m.rong / 2) * g.tl, g.cy)
    ctx.stroke()
    chu(ctx, CHU.dai(b.d), x + co * 0.8, g.cy, w * 0.2, co * 1.2, c.text, c, 'left')
    if (m.rong * g.tl > co * 3.4) chu(ctx, CHU.rong(b.d), g.cx, g.cy - co * 0.95, m.rong * g.tl * 0.8, co * 1.1, c.text, c)
    else chu(ctx, CHU.rong(b.d), g.cx - (m.rong / 2) * g.tl - co * 0.6, g.cy, w * 0.2, co * 1.1, c.text, c, 'right')
    ctx.globalAlpha = 1
  }
}
const khungHoa = (w: number, h: number, tren: number, b: C<'hoa'>) => giay(w, h, tren, Math.max(13, 2 * Math.hypot(b.xa + la(b.d).dai * Math.cos(b.nghieng * RAD), la(b.d).dai * Math.sin(b.nghieng * RAD)) + 0.8))
function veHoa(ctx: Ctx, w: number, h: number, tren: number, a: C<'hoa'>, b: C<'hoa'>, u: number, c: Palette, co: number): void {
  const g = khungHoa(w, h, tren, b)
  veGiay(ctx, g, c)
  const goc = 360 / b.n
  const m = la(b.d)
  if (b.tia) {
    ctx.strokeStyle = c.muted
    ctx.lineWidth = 1.6 * c.line
    ctx.setLineDash([4, 6])
    ctx.beginPath()
    for (let i = 0; i < b.n; i++) {
      ctx.moveTo(g.cx, g.cy)
      ctx.lineTo(g.cx + Math.sin(i * goc * RAD) * (m.dai + 0.4) * g.tl, g.cy - Math.cos(i * goc * RAD) * (m.dai + 0.4) * g.tl)
    }
    ctx.stroke()
    ctx.setLineDash([])
  }
  const cu = Math.min(a.so, b.so)
  for (let i = 0; i < b.so; i++) {
    // Cánh mới tách từ cánh liền trước rồi xoay tới chỗ của mình, lần lượt từng cánh.
    const t = i < cu ? 1 : Math.min(1, Math.max(0, u * (b.so - cu) - (i - cu)))
    if (t === 0) continue
    ctx.save()
    ctx.translate(g.cx, g.cy)
    ctx.rotate((i - 1 + (i === 0 ? 1 : t)) * goc * RAD)
    ctx.translate(0, -b.xa * g.tl)
    ctx.rotate(b.nghieng * RAD)
    veLa(ctx, b.d, g.tl, c[MAU[b.n % 3 === 0 ? i % 3 : b.n % 2 === 0 ? i % 2 : i % MAU.length]], i < b.coGan, c, 0.7)
    ctx.restore()
  }
  if (b.tia && b.so >= 2) {
    // Cung đánh dấu góc giữa hai cánh đầu.
    const r = m.dai * 0.5 * g.tl
    ctx.beginPath()
    ctx.arc(g.cx, g.cy, r, -Math.PI / 2, -Math.PI / 2 + goc * RAD)
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 5 * c.line
    ctx.stroke()
    const t = (goc / 2) * RAD
    const [x, y] = [g.cx + Math.sin(t) * (m.dai + 1.2) * g.tl, g.cy - Math.cos(t) * (m.dai * 0.86) * g.tl]
    const wN = co * 4.4
    veKhung(ctx, x - co * 0.4, y - co, wN, co * 2, co, phaMau(ctx, c.surface, c.yellow, 0.7), c.ink, 2.2 * c.line)
    chu(ctx, CHU.goc(b.n), x - co * 0.4 + wN / 2, y + 1, wN * 0.84, co * 1.15, c.text, c)
  }
  const rT = Math.min(Math.max(b.xa * 0.8, 1), 1.9) * g.tl
  const [day, full] = [b.so === b.n, b.xong || b.so === b.n]
  if (full) {
    ctx.beginPath()
    ctx.arc(g.cx, g.cy, rT, 0, Math.PI * 2)
    ctx.fillStyle = phaMau(ctx, c.yellow, c.surface, 0.2)
    ctx.fill()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2.4 * c.line
    ctx.stroke()
    veMat(ctx, g.cx, g.cy, rT * 0.8, day && b.coGan === b.so ? 'cuoi' : 'ngac', c)
  } else {
    ctx.beginPath()
    ctx.arc(g.cx, g.cy, 6 * c.line, 0, Math.PI * 2)
    ctx.fillStyle = c.accent
    ctx.fill()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2 * c.line
    ctx.stroke()
  }
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  nenPhang(ctx, view)
  const { palette: c } = view
  const { a, b, u } = haiCanh(s)
  const tren = chuaNut(view)
  const [w, h, co] = [view.width, view.height - tren, coTo(view)]
  if (b.kieu === 'cat') veCat(ctx, w, h, tren, a as C<'cat'>, b, u, c, co)
  else veHoa(ctx, w, h, tren, a as C<'hoa'>, b, u, c, co)
}
export const drawPhu = vePhuKe<Canh>
/** Bước cuối: kéo ngang cho cánh nghiêng, kéo dọc cho cánh ra xa hay vào gần tâm. */
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim: (s, p, d: DiemVe) => (canhNay(s).kieu === 'hoa' && p.buoc === 3 && d.y > d.height * 0.14 ? 'canh' : null),
  toi: (_s, p, _ten, d, dau): Params => {
    if (!dau) return p
    return { ...p, xa: dau.p.xa - ((d.y - dau.d.y) / d.height) * 12, nghieng: dau.p.nghieng + ((d.x - dau.d.x) / d.width) * 160 }
  },
}
