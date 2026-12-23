// Khối hộp nhìn xiên (thấy mặt trước, mặt trên, mặt phải) và "giấy sáng" cho thẻ trên phông tối. Chỉ hình học và màu.
import type { Palette } from '../models/types.ts'
import { phaMau } from './drawing.ts'
import { mauSang, mauToi } from './khoi3d.ts'

type Ctx = CanvasRenderingContext2D

const nhoGiay = new WeakMap<Palette, Palette>()
/** Bộ màu cho thẻ giấy, hộp gỗ: luôn nền sáng chữ sẫm, kể cả khi hình có phông tối, để giá trị nổi lên và dễ đọc. */
export function giaySang(ctx: Ctx, c: Palette): Palette {
  let kq = nhoGiay.get(c)
  if (!kq) {
    const [toi, sang] = [mauToi(ctx, c), mauSang(ctx, c)]
    kq = toi === c.ink ? c : { ...c, ink: toi, text: toi, surface: sang, muted: phaMau(ctx, toi, sang, 0.35), accent: phaMau(ctx, c.particle2, toi, 0.2), sky: phaMau(ctx, sang, c.blue, 0.35), ground: phaMau(ctx, sang, c.green, 0.5), grid: phaMau(ctx, sang, toi, 0.18) }
    nhoGiay.set(c, kq)
  }
  return kq
}

/** Khối hộp xiên: (x, y, w, h) là mặt trước, `d` là bề dày lùi lên phía trên bên phải. */
export function veHopXien(ctx: Ctx, x: number, y: number, w: number, h: number, d: number, mau: string, c: Palette, vien: string = c.ink, net = 1.8 * c.line): void {
  const [toi, sang] = [mauToi(ctx, c), mauSang(ctx, c)]
  const dy = d * 0.62
  ctx.save()
  ctx.lineJoin = 'round'
  ctx.lineWidth = net
  ctx.strokeStyle = vien
  const mat = (p: readonly (readonly [number, number])[], m: string) => {
    ctx.beginPath()
    p.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)))
    ctx.closePath()
    ctx.fillStyle = m
    ctx.fill()
    ctx.stroke()
  }
  mat([[x + w, y], [x + w + d, y - dy], [x + w + d, y + h - dy], [x + w, y + h]], phaMau(ctx, mau, toi, 0.3))
  mat([[x, y], [x + d, y - dy], [x + w + d, y - dy], [x + w, y]], phaMau(ctx, mau, sang, 0.45))
  mat([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], mau)
  ctx.restore()
}

/** Bóng đổ mềm dưới chân vật. */
export function veBongDat(ctx: Ctx, x: number, y: number, rx: number, c: Palette, dam = 0.2): void {
  ctx.save()
  ctx.globalAlpha = dam
  ctx.fillStyle = mauToi(ctx, c)
  ctx.beginPath()
  ctx.ellipse(x, y, rx, Math.max(1, rx * 0.16), 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}
