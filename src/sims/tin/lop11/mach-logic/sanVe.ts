// Hình của "Xưởng mạch": bảng mạch, dây cong phát sáng, chấm nối to để kéo bằng ngón tay.
import { taoSan } from '../../../../engine/models/sanChoi.ts'
import { nuaCo, viTri } from '../../../../engine/models/sanNoi.ts'
import type { Palette, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { coTo, nenPhang } from '../../../../engine/views/veTin.ts'
import { chamRa, chamVao, diemTrenDay, duongDay, haiDauDay, LK, luat, soCua, tenLinhKien, tinHieu, type XuongMach } from './san.ts'
import { veCong, veCongTac, veDen } from './view.ts'

type Ctx = CanvasRenderingContext2D
type D2 = [number, number]
function veDay(ctx: Ctx, a: D2, b: D2, bat: boolean, u: number, c: Palette): void {
  const [cx, cy, dx, dy] = duongDay(a, b)
  const net = (mau: string, day: number) => {
    ctx.strokeStyle = mau
    ctx.lineWidth = day * c.line
    ctx.beginPath()
    ctx.moveTo(...a)
    ctx.bezierCurveTo(cx, cy, dx, dy, ...b)
    ctx.stroke()
  }
  ctx.lineCap = 'round'
  net(phaMau(ctx, c.surface, c.ink, 0.12), 9)
  if (!bat) return net(c.muted, 3)
  ctx.globalAlpha = 0.3
  net(c.yellow, 12)
  ctx.globalAlpha = 1
  net(c.yellow, 4.5)
  if (u >= 1) return
  ctx.fillStyle = c.surface
  for (let i = 0; i < 3; i++) {
    const [x, y] = diemTrenDay(a, b, (u * 1.6 + i / 3) % 1)
    ctx.beginPath()
    ctx.arc(x, y, 3.6 * c.line, 0, Math.PI * 2)
    ctx.fill()
  }
}
function veCham(ctx: Ctx, [x, y]: D2, r: number, bat: boolean, c: Palette): void {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = bat ? c.yellow : phaMau(ctx, c.surface, c.muted, 0.35)
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.stroke()
}
function draw(ctx: Ctx, s: XuongMach, view: View): void {
  nenPhang(ctx, view)
  const c = view.palette
  const r = nuaCo(view)
  const co = coTo(view)
  const t = tinHieu(s)
  for (const d of s.day) {
    const h = haiDauDay(s, d, view)
    if (h) veDay(ctx, h[0], h[1], t.get(d.tu) === 1, s.song, c)
  }
  for (const n of s.nut) {
    const [x, y] = viTri(n, view)
    const v = t.get(n.id) ?? 0
    const ten = tenLinhKien(s, n)
    // Chân linh kiện nối từ thân ra chấm.
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 3 * c.line
    ctx.beginPath()
    if (n.loai !== LK.den) {
      ctx.moveTo(x + r * 0.7, y)
      ctx.lineTo(...chamRa(n, view))
    }
    for (let i = 0; i < soCua(n.loai); i++) {
      const [px, py] = chamVao(n, view, i)
      ctx.moveTo(px, py)
      ctx.lineTo(x - r * 0.5, py)
    }
    ctx.stroke()
    if (n.loai === LK.congTac) veCongTac(ctx, x, y, r * 0.95, ten, n.bat, c)
    else if (n.loai === LK.den) veDen(ctx, x, y, r * 0.85, v, ten, c)
    else veCong(ctx, x, y, r * 1.02, n.loai - LK.cong, c, co)
    if (n.loai !== LK.den) veCham(ctx, chamRa(n, view), r * 0.27, v === 1, c)
    for (let i = 0; i < soCua(n.loai); i++) {
      const d = s.day.find((q) => q.den === n.id && q.cua === i)
      veCham(ctx, chamVao(n, view, i), r * 0.27, !!d && t.get(d.tu) === 1, c)
    }
  }
  if (s.keo?.kieu === 'day') {
    const tu = s.nut.find((n) => n.id === (s.keo as { tu: number }).tu)
    if (tu) veDay(ctx, chamRa(tu, view), [s.keo.x * view.width, s.keo.y * view.height], t.get(tu.id) === 1, 1, c)
  }
}
export const san = taoSan<XuongMach>({ ...luat, draw })
