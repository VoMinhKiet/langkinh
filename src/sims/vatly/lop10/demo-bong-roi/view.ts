import { formatNumber, niceTicks } from '../../../../engine/models/ticks.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, drawLabel } from '../../../../engine/views/drawing.ts'
import type { BallState } from './model.ts'

/** Vẽ cảnh: trời, đất, thước độ cao, bóng có bóng đổ, vectơ vận tốc và gia tốc (có nhãn chữ, không chỉ dùng màu). */
export function drawBall(ctx: CanvasRenderingContext2D, s: BallState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = c.fontPx * 0.8
  const r = Math.max(10, Math.min(26, w / 18))
  const top = fs + 2 * r // chừa chỗ cho bóng khi ở độ cao tối đa
  const bottom = fs * 2.4
  const left = fs * 4
  const worldH = Math.max(p.h0, 1) * 1.05
  const scale = (h - top - bottom) / worldH
  const groundY = h - bottom

  // Trời.
  const sky = ctx.createLinearGradient(0, 0, 0, groundY)
  sky.addColorStop(0, c.sky)
  sky.addColorStop(1, c.surface)
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, groundY)

  // Đất.
  ctx.fillStyle = c.ground
  ctx.fillRect(0, groundY, w, h - groundY)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 3 * c.line
  ctx.beginPath()
  ctx.moveTo(0, groundY)
  ctx.lineTo(w, groundY)
  ctx.stroke()

  // Thước đo độ cao bên trái.
  ctx.font = `${fs}px ${c.font}`
  ctx.fillStyle = c.muted
  ctx.strokeStyle = c.muted
  ctx.lineWidth = c.line
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  ctx.beginPath()
  ctx.moveTo(left, top)
  ctx.lineTo(left, groundY)
  for (const t of niceTicks(0, worldH, 6).ticks) {
    if (t > worldH) continue
    const y = groundY - t * scale
    ctx.moveTo(left - fs * 0.4, y)
    ctx.lineTo(left, y)
    // Nhãn "0 m" nằm đúng trên vạch mặt đất nên đặt cao lên một chút để không bị vạch gạch ngang qua chữ.
    ctx.textBaseline = t === 0 ? 'bottom' : 'middle'
    ctx.fillText(`${formatNumber(t)} m`, left - fs * 0.6, t === 0 ? y - 2 : y)
  }
  ctx.stroke()

  // Vạch độ cao ban đầu.
  ctx.setLineDash([6, 4])
  ctx.beginPath()
  ctx.moveTo(left, groundY - p.h0 * scale)
  ctx.lineTo(w - fs, groundY - p.h0 * scale)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.textAlign = 'right'
  ctx.textBaseline = 'bottom'
  ctx.fillText('độ cao ban đầu', w - fs, groundY - p.h0 * scale - 2)

  const cx = left + (w - left) / 2
  const heightPx = s.y * scale // y là độ cao của đáy bóng so với sàn

  // Bóng đổ trên sàn: nhỏ và nhạt dần khi bóng lên cao.
  const near = 1 / (1 + heightPx / (r * 4))
  ctx.save()
  ctx.globalAlpha = 0.35 * near + 0.1
  ctx.fillStyle = c.ink
  ctx.beginPath()
  ctx.ellipse(cx, groundY + 3, r * (0.55 + 0.5 * near), r * 0.2, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Bóng: bị bẹp lại khi chạm sàn.
  const squash = heightPx < 3 && Math.abs(s.v) > 1 ? Math.min(0.35, Math.abs(s.v) / 40) : 0
  const ry = r * (1 - squash)
  const rx = r * (1 + squash * 0.8)
  const cy = groundY - heightPx - ry
  ctx.fillStyle = c.red
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 3 * c.line
  ctx.beginPath()
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  // Chấm sáng cho có khối.
  ctx.fillStyle = c.surface
  ctx.globalAlpha = 0.7
  ctx.beginPath()
  ctx.ellipse(cx - rx * 0.35, cy - ry * 0.4, rx * 0.22, ry * 0.15, -0.6, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 1

  // Vectơ vận tốc (xanh, có nhãn): dài theo |v|, hướng lên khi v > 0.
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  const ax = cx + r * 2.2
  if (Math.abs(s.v) > 0.05) {
    const len = Math.min(Math.abs(s.v) * (r * 0.28), r * 7)
    const dir = s.v > 0 ? -1 : 1
    drawArrow(ctx, ax, cy, ax, cy + dir * len, c.vectorV, 4 * c.line)
    drawLabel(ctx, `v = ${formatNumber(s.v)} m/s`, ax + 8, cy + dir * len * 0.5, c, c.vectorV)
  }
  // Vectơ gia tốc g (hướng xuống) ở bên trái bóng.
  const gx = cx - r * 2.2
  drawArrow(ctx, gx, cy, gx, cy + r * 2.6, c.ink, 4 * c.line)
  ctx.textAlign = 'right'
  drawLabel(ctx, `g = ${formatNumber(p.g)} m/s²`, gx - 8, cy + r * 1.3, c)
}
