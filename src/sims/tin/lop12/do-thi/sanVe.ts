// Hình của "Quần đảo": đảo cát có cây dừa, cầu gỗ, đảo đã ghé thì thắp đèn và ghi số thứ tự.
import { taoSan } from '../../../../engine/models/sanChoi.ts'
import { nuaCo, nutTheoId, viTri } from '../../../../engine/models/sanNoi.ts'
import type { Palette, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { chuVua } from '../../../../engine/views/veTin.ts'
import { luat, type QuanDao, tenDao } from './san.ts'

type Ctx = CanvasRenderingContext2D
type D2 = [number, number]
function veCau(ctx: Ctx, a: D2, b: D2, r: number, sang: number, c: Palette): void {
  const dai = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (dai < 1) return
  ctx.save()
  ctx.translate(...a)
  ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]))
  const g = r * 0.2
  ctx.fillStyle = c.ink
  ctx.globalAlpha = 0.14
  ctx.fillRect(0, g * 1.2, dai, g * 1.4)
  ctx.globalAlpha = 1
  const go = phaMau(ctx, c.yellow, c.red, 0.32)
  ctx.fillStyle = phaMau(ctx, go, c.surface, 0.3)
  ctx.fillRect(0, -g, dai, g * 2)
  ctx.strokeStyle = phaMau(ctx, go, c.ink, 0.45)
  ctx.lineWidth = 1.6 * c.line
  ctx.beginPath()
  for (let x = r * 0.3; x < dai; x += r * 0.3) {
    ctx.moveTo(x, -g)
    ctx.lineTo(x, g)
  }
  ctx.moveTo(0, -g)
  ctx.lineTo(dai, -g)
  ctx.moveTo(0, g)
  ctx.lineTo(dai, g)
  ctx.stroke()
  if (sang > 0) {
    ctx.fillStyle = c.red
    ctx.fillRect(0, -g * 0.55, dai * sang, g * 1.1)
  }
  ctx.restore()
}
function veDao(ctx: Ctx, [x, y]: D2, r: number, ten: string, thu: number, c: Palette): void {
  const e = (rx: number, ry: number, dy: number, mau: string, mo = 1) => {
    ctx.globalAlpha = mo
    ctx.fillStyle = mau
    ctx.beginPath()
    ctx.ellipse(x, y + dy, rx, ry, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1
  }
  if (thu > 0) e(r * 1.5, r * 1.2, r * 0.12, c.yellow, 0.4)
  e(r * 1.24, r * 0.92, r * 0.26, c.surface, 0.75) // bọt sóng quanh bờ
  const cat = phaMau(ctx, c.yellow, c.surface, 0.45)
  e(r * 1.1, r * 0.8, r * 0.2, phaMau(ctx, cat, c.ink, 0.22))
  e(r * 1.1, r * 0.8, r * 0.08, cat)
  e(r * 0.86, r * 0.6, 0, phaMau(ctx, c.green, c.surface, thu > 0 ? 0.1 : 0.32))
  // Cây dừa nghiêng ở mép đảo.
  const [gx, gy] = [x + r * 0.62, y - r * 0.1]
  ctx.lineCap = 'round'
  ctx.strokeStyle = phaMau(ctx, phaMau(ctx, c.yellow, c.red, 0.35), c.ink, 0.35)
  ctx.lineWidth = r * 0.13
  ctx.beginPath()
  ctx.moveTo(gx, gy)
  ctx.quadraticCurveTo(gx + r * 0.05, gy - r * 0.5, gx + r * 0.28, gy - r * 0.82)
  ctx.stroke()
  ctx.strokeStyle = phaMau(ctx, c.green, c.ink, 0.25)
  ctx.lineWidth = r * 0.14
  ctx.beginPath()
  for (const g of [-2.7, -2, -1.1, -0.4, 0.2]) {
    ctx.moveTo(gx + r * 0.28, gy - r * 0.82)
    ctx.quadraticCurveTo(gx + r * (0.28 + Math.cos(g) * 0.3), gy - r * (0.98 - Math.sin(g) * 0.2), gx + r * (0.28 + Math.cos(g) * 0.5), gy - r * (0.76 - Math.sin(g) * 0.24))
  }
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(x - r * 0.12, y, r * 0.44, 0, Math.PI * 2)
  ctx.fillStyle = thu > 0 ? c.yellow : c.surface
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.stroke()
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, ten, x - r * 0.12, y + 1, r * 0.8, r * 0.56, c.font, true)
  if (thu > 0) {
    ctx.beginPath()
    ctx.arc(x - r * 0.95, y - r * 0.55, r * 0.36, 0, Math.PI * 2)
    ctx.fillStyle = c.red
    ctx.fill()
    ctx.strokeStyle = c.surface
    ctx.stroke()
    ctx.fillStyle = c.surface
    chuVua(ctx, String(thu), x - r * 0.95, y - r * 0.55 + 1, r * 0.6, r * 0.46, c.font, true)
  }
}
/** Người thám hiểm đứng ở đầu đường đang đi. */
function veThuyen(ctx: Ctx, x: number, y: number, r: number, c: Palette): void {
  ctx.fillStyle = c.red
  ctx.strokeStyle = c.surface
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.arc(x, y - r * 0.5, r * 0.24, 0, Math.PI * 2)
  ctx.moveTo(x, y)
  ctx.lineTo(x - r * 0.2, y - r * 0.38)
  ctx.lineTo(x + r * 0.2, y - r * 0.38)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.arc(x, y - r * 0.5, r * 0.1, 0, Math.PI * 2)
  ctx.fill()
}
/** Mặt biển nhìn từ trên xuống: nước xanh, vài vệt sóng trắng. */
function veBien(ctx: Ctx, { width: w, height: h }: View, c: Palette): void {
  const g = ctx.createLinearGradient(0, 0, w * 0.4, h)
  g.addColorStop(0, phaMau(ctx, c.sky, c.blue, 0.22))
  g.addColorStop(1, phaMau(ctx, c.sky, c.blue, 0.48))
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = c.surface
  ctx.globalAlpha = 0.5
  ctx.lineWidth = 2.2 * c.line
  ctx.lineCap = 'round'
  ctx.beginPath()
  for (let i = 0; i < 26; i++) {
    const [x, y] = [((i * 0.618) % 1) * w, ((i * 0.377 + 0.06) % 1) * h]
    ctx.moveTo(x - 14, y)
    ctx.quadraticCurveTo(x - 7, y - 7, x, y)
    ctx.quadraticCurveTo(x + 7, y - 7, x + 14, y)
  }
  ctx.stroke()
  ctx.globalAlpha = 1
}
function draw(ctx: Ctx, s: QuanDao, view: View): void {
  const c = view.palette
  veBien(ctx, view, c)
  const r = nuaCo(view)
  const vt = (id: number): D2 => {
    const n = nutTheoId(s.nut, id)
    return n ? viTri(n, view) : [0, 0]
  }
  const y = s.duyet
  const da = y ? Math.floor(y.t) : 0
  for (const [a, b] of s.day) {
    // Cây cầu đã dẫn tới một đảo mới thì có vệt đỏ chạy theo hướng đi.
    const i = y ? y.thuTu.findIndex((id, k) => (id === a && y.cha[k] === b) || (id === b && y.cha[k] === a)) : -1
    const sang = y && i > 0 ? Math.max(0, Math.min(1, y.t - i)) : 0
    const nguoc = y && i > 0 && y.cha[i] === b
    veCau(ctx, vt(nguoc ? b : a), vt(nguoc ? a : b), r, sang, c)
  }
  if (s.keo?.kieu === 'day') veCau(ctx, vt(s.keo.tu), [s.keo.x * view.width, s.keo.y * view.height], r, 0, c)
  for (const n of s.nut) {
    const i = y ? y.thuTu.indexOf(n.id) : -1
    veDao(ctx, viTri(n, view), r, tenDao(s, n.id), y && i >= 0 && (i === 0 || y.t >= i + 1) ? i + 1 : 0, c)
  }
  if (y && da < y.thuTu.length && da > 0) {
    const [p, q] = [vt(y.cha[da]), vt(y.thuTu[da])]
    const u = y.t - da
    veThuyen(ctx, p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, r, c)
  }
}
export const san = taoSan<QuanDao>({ ...luat, draw })
