// Vẽ sơ đồ khối; khối đang chạy được tô vàng, đường vừa đi được tô đậm.
import type { Canh4, KhoiSoDo, SoDoKhoi } from '../models/soDoKhoi.ts'
import type { Palette } from '../models/types.ts'
import { phaMau } from './drawing.ts'
import { ngatDong, phongChu, veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D

function duongKhoi(ctx: Ctx, loai: KhoiSoDo['loai'], x: number, y: number, w: number, h: number): void {
  ctx.beginPath()
  if (loai === 'dau') ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2)
  else if (loai === 'viec') ctx.rect(x - w / 2, y - h / 2, w, h)
  else if (loai === 'vao') {
    const n = Math.min(h * 0.4, w * 0.15)
    ctx.moveTo(x - w / 2 + n, y - h / 2)
    ctx.lineTo(x + w / 2, y - h / 2)
    ctx.lineTo(x + w / 2 - n, y + h / 2)
    ctx.lineTo(x - w / 2, y + h / 2)
    ctx.closePath()
  } else {
    ctx.moveTo(x, y - h / 2)
    ctx.lineTo(x + w / 2, y)
    ctx.lineTo(x, y + h / 2)
    ctx.lineTo(x - w / 2, y)
    ctx.closePath()
  }
}

export function veSoDoKhoi(ctx: Ctx, k: Khung, s: SoDoKhoi, dang: string, truoc: string, c: Palette, coLonNhat: number): void {
  if (k.w < 40 || k.h < 40) return
  ctx.save()
  const ox = Math.min(k.w / s.cot, (k.h / s.hang) * 4.2)
  const oy = Math.min(k.h / s.hang, ox * 1.1)
  const x0 = k.x + (k.w - ox * s.cot) / 2
  const y0 = k.y + (k.h - oy * s.hang) / 2
  const tam = (x: number, y: number): [number, number] => [x0 + (x + 0.5) * ox, y0 + (y + 0.5) * oy]
  const co_ = (b: KhoiSoDo) => ({ w: ox * (b.w ?? 0.86), h: oy * (b.loai === 'hoi' ? 0.84 : b.loai === 'dau' ? 0.5 : 0.62) })
  // Một cỡ chữ chung cho cả sơ đồ, nhỏ dần tới khi khối nào cũng chứa đủ chữ.
  const trong = (b: KhoiSoDo) => {
    const { w, h } = co_(b)
    return b.loai === 'hoi' ? { w: w * 0.66, h: h * 0.62 } : { w: w - (b.loai === 'vao' ? h * 0.7 : h * 0.3), h: h * 0.94 }
  }
  let co = coLonNhat
  const vua = () => {
    phongChu(ctx, c, co, true)
    return s.khoi.every((b) => {
      const t = trong(b)
      const d = ngatDong(ctx, b.chu, t.w)
      return d.length * co * 1.2 <= t.h && d.every((x) => ctx.measureText(x).width <= t.w * 1.02)
    })
  }
  while (co > 5 && !vua()) co *= 0.95
  const net = Math.max(1.6, co * 0.11) * c.line
  const mep = (b: KhoiSoDo, m: Canh4): [number, number] => {
    const [x, y] = tam(b.x, b.y)
    const { w, h } = co_(b)
    return m === 'd' ? [x, y + h / 2] : m === 't' ? [x, y - h / 2] : m === 'p' ? [x + w / 2 - (b.loai === 'vao' ? h * 0.2 : 0), y] : [x - w / 2 + (b.loai === 'vao' ? h * 0.2 : 0), y]
  }
  for (const n of s.noi) {
    const [a, b] = [s.khoi.find((v) => v.k === n.a), s.khoi.find((v) => v.k === n.b)]
    if (!a || !b) continue
    const di = n.a === truoc && n.b === dang
    const diem = [mep(a, n.ra ?? 'd'), ...(n.qua ?? []).map(([x, y]) => tam(x, y)), mep(b, n.vao ?? 't')]
    ctx.strokeStyle = di ? c.accent : c.ink
    ctx.fillStyle = ctx.strokeStyle
    ctx.lineWidth = net * (di ? 2.2 : 1)
    ctx.lineJoin = 'round'
    const [p, q] = diem.slice(-2)
    const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1
    const [ux, uy] = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]
    const m = co * (di ? 0.75 : 0.6)
    ctx.beginPath()
    diem.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : i === diem.length - 1 ? ctx.lineTo(x - ux * m * 0.8, y - uy * m * 0.8) : ctx.lineTo(x, y)))
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(q[0], q[1])
    ctx.lineTo(q[0] - ux * m - uy * m * 0.55, q[1] - uy * m + ux * m * 0.55)
    ctx.lineTo(q[0] - ux * m + uy * m * 0.55, q[1] - uy * m - ux * m * 0.55)
    ctx.closePath()
    ctx.fill()
    if (n.chu) {
      const [r, t] = [diem[0], diem[1]]
      phongChu(ctx, c, co, true)
      ctx.fillStyle = c.text
      ctx.textBaseline = 'middle'
      const ngang = Math.abs(t[0] - r[0]) > Math.abs(t[1] - r[1])
      ctx.textAlign = ngang ? (t[0] > r[0] ? 'left' : 'right') : 'left'
      if (ngang) ctx.fillText(n.chu, r[0] + Math.sign(t[0] - r[0]) * co * 0.25, r[1] - co * 0.7)
      else ctx.fillText(n.chu, r[0] + co * 0.5, r[1] + Math.sign(t[1] - r[1]) * Math.min(co * 0.75, Math.abs(t[1] - r[1]) * 0.45))
    }
  }
  const MAU = { dau: c.green, vao: c.blue, viec: c.surface, hoi: c.particle2 }
  for (const b of s.khoi) {
    const [x, y] = tam(b.x, b.y)
    const { w, h } = co_(b)
    const la = b.k === dang
    ctx.fillStyle = la ? phaMau(ctx, c.surface, c.yellow, 0.75) : phaMau(ctx, c.surface, MAU[b.loai], b.loai === 'viec' ? 0 : 0.3)
    ctx.strokeStyle = la ? c.accent : c.ink
    ctx.lineWidth = net * (la ? 2 : 1)
    duongKhoi(ctx, b.loai, x, y, w, h)
    ctx.fill()
    ctx.stroke()
    phongChu(ctx, c, co, true)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const d = ngatDong(ctx, b.chu, trong(b).w)
    d.forEach((t, i) => ctx.fillText(t, x, y + (i - (d.length - 1) / 2) * co * 1.2 + co * 0.04))
  }
  ctx.restore()
}
/** Nền trắng bo góc cho sơ đồ ở hình thứ hai. */
export function nenSoDo(ctx: Ctx, k: Khung, c: Palette): Khung {
  veKhung(ctx, k.x, k.y, k.w, k.h, 10, c.surface, c.ink, 2 * c.line)
  return { x: k.x + 6, y: k.y + 4, w: k.w - 12, h: k.h - 8 }
}
