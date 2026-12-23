// Hình của "Bút vẽ hoa văn": khối lệnh nổi bên trái, tờ giấy và cây bút bên phải.
import { taoSan } from '../../../../engine/models/sanChoi.ts'
import type { Palette, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { chuVua, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { type ButVe, boCuc, chayBut, chuLenh, type LoaiLenh, luat, TOI_DA } from './san.ts'

type Ctx = CanvasRenderingContext2D
const mauKhoi = (c: Palette): Record<LoaiLenh, string> => ({ tien: c.blue, phai: c.green, trai: c.particle2, mau: c.red })
/** Khối lệnh có gờ sáng ở trên, cạnh dày ở dưới và mấu ghép. */
function veKhoiNoi(ctx: Ctx, x: number, y: number, w: number, h: number, mau: string, c: Palette, chu: string, mau2 = c.surface): void {
  veKhung(ctx, x, y + h * 0.12, w, h * 0.86, h * 0.2, phaMau(ctx, mau, c.ink, 0.4), null)
  veKhung(ctx, x, y, w, h * 0.86, h * 0.2, mau, c.ink, 2 * c.line)
  ctx.fillStyle = phaMau(ctx, mau, c.surface, 0.4)
  ctx.fillRect(x + h * 0.2, y + h * 0.08, w - h * 0.4, h * 0.09)
  ctx.fillStyle = mau2
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x + h * 0.32, y + h * 0.48, w - h * 0.5, h * 0.42, c.font, true)
}
function draw(ctx: Ctx, s: ButVe, view: View): void {
  nenPhang(ctx, view)
  const c = view.palette
  const b = boCuc(view, s.lenh.length)
  const g = b.giay
  veKhung(ctx, g.x + 4, g.y + 6, g.w, g.h, 10, phaMau(ctx, c.surface, c.ink, 0.25), null)
  veKhung(ctx, g.x, g.y, g.w, g.h, 10, c.surface, c.ink, 2.4 * c.line)

  // Vòng lặp ôm các khối bên trong như một cái ngoặc.
  const vang = phaMau(ctx, c.yellow, c.red, 0.12)
  const le = b.h * 0.28
  const cao = b.h * (s.lenh.length + 1.95)
  veKhung(ctx, b.x, b.y + b.h * 0.12, b.w, cao, b.h * 0.24, phaMau(ctx, vang, c.ink, 0.4), null)
  veKhung(ctx, b.x, b.y, b.w, cao, b.h * 0.24, vang, c.ink, 2 * c.line)
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  ctx.fillStyle = c.ink
  chuVua(ctx, 'Lặp', b.x + b.h * 0.35, b.y + b.h * 0.5, b.w * 0.28, b.h * 0.44, c.font, true)
  veKhung(ctx, b.x + b.w * 0.36, b.y + b.h * 0.14, b.w * 0.27, b.h * 0.7, b.h * 0.35, c.surface, c.ink, 2 * c.line)
  ctx.textAlign = 'center'
  ctx.fillStyle = c.text
  chuVua(ctx, String(s.lap), b.x + b.w * 0.495, b.y + b.h * 0.51, b.w * 0.24, b.h * 0.44, c.font, true)
  ctx.fillStyle = c.ink
  chuVua(ctx, 'lần', b.x + b.w * 0.76, b.y + b.h * 0.5, b.w * 0.24, b.h * 0.44, c.font, true)
  const [xK, wK] = [b.x + le, b.w - le * 1.5]
  veKhung(ctx, xK - 3, b.y + b.h * 0.94, wK + 6, b.h * (s.lenh.length + 0.92), 8, phaMau(ctx, c.surface, vang, 0.25), c.ink, 1.4 * c.line)
  const mau = mauKhoi(c)
  s.lenh.forEach((l, i) => {
    if (s.keo?.xa && s.keo.i === i) return
    veKhoiNoi(ctx, xK, b.y + (i + 1) * b.h, wK, b.h, mau[l.loai], c, chuLenh(l))
  })
  if (s.lenh.length < TOI_DA) {
    ctx.setLineDash([7, 5])
    veKhung(ctx, xK + 2, b.y + (s.lenh.length + 1.06) * b.h, wK - 4, b.h * 0.72, b.h * 0.18, null, c.muted, 2 * c.line)
    ctx.setLineDash([])
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    chuVua(ctx, '＋ thêm khối', xK + wK / 2, b.y + (s.lenh.length + 1.43) * b.h, wK * 0.9, b.h * 0.36, c.font, true)
  }

  const { doan } = chayBut(s.lenh, s.lap)
  if (doan.length > 0) {
    let [x1, x2, y1, y2] = [0, 0, 0, 0]
    for (const d of doan) {
      x1 = Math.min(x1, d.x2)
      x2 = Math.max(x2, d.x2)
      y1 = Math.min(y1, d.y2)
      y2 = Math.max(y2, d.y2)
    }
    const tl = Math.min((g.w * 0.84) / Math.max(40, x2 - x1), (g.h * 0.84) / Math.max(40, y2 - y1), 4)
    const [ox, oy] = [g.x + g.w / 2 - ((x1 + x2) / 2) * tl, g.y + g.h / 2 - ((y1 + y2) / 2) * tl]
    const but = [c.blue, c.red, c.green, c.accent, phaMau(ctx, c.yellow, c.red, 0.35)]
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = Math.max(1.8, Math.min(4.5, 26 / Math.sqrt(doan.length))) * c.line
    let [bx, by] = [ox, oy]
    for (let i = 0; i < doan.length && i < s.t; i++) {
      const d = doan[i]
      const u = Math.min(1, s.t - i)
      ctx.strokeStyle = but[d.mau % but.length]
      ctx.beginPath()
      ctx.moveTo(ox + d.x1 * tl, oy + d.y1 * tl)
      bx = ox + (d.x1 + (d.x2 - d.x1) * u) * tl
      by = oy + (d.y1 + (d.y2 - d.y1) * u) * tl
      ctx.lineTo(bx, by)
      ctx.stroke()
    }
    veBut(ctx, bx, by, Math.min(g.h * 0.1, 30), c)
  }
  if (s.keo?.xa) {
    const l = s.lenh[s.keo.i]
    if (l) veKhoiNoi(ctx, xK + 8, s.keo.y - b.h * 0.5, wK, b.h, mau[l.loai], c, chuLenh(l))
  }
}
function veBut(ctx: Ctx, x: number, y: number, r: number, c: Palette): void {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(0.5)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(-r * 0.22, -r * 0.6)
  ctx.lineTo(r * 0.22, -r * 0.6)
  ctx.closePath()
  ctx.fillStyle = phaMau(ctx, c.yellow, c.surface, 0.6)
  ctx.fill()
  ctx.stroke()
  veKhung(ctx, -r * 0.22, -r * 1.7, r * 0.44, r * 1.1, 2, c.yellow, c.ink, 2 * c.line)
  veKhung(ctx, -r * 0.22, -r * 1.95, r * 0.44, r * 0.3, 3, c.red, c.ink, 2 * c.line)
  ctx.restore()
}
export const san = taoSan<ButVe>({ ...luat, draw })
