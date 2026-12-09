import { formatNumber, niceTicks } from '../../../../engine/models/ticks.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import type { BallState } from './model.ts'

export function drawBall(ctx: CanvasRenderingContext2D, s: BallState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = c.fontPx * 0.8
  const r = Math.max(8, Math.min(18, w / 22))
  const top = fs + 2 * r // chừa chỗ cho bóng khi ở độ cao tối đa
  const bottom = fs * 2
  const left = fs * 4
  const worldH = Math.max(p.h0, 1) * 1.05
  const scale = (h - top - bottom) / worldH
  const groundY = h - bottom

  // Thước đo độ cao bên trái.
  ctx.font = `${fs}px ${c.font}`
  ctx.fillStyle = c.muted
  ctx.strokeStyle = c.muted
  ctx.lineWidth = 1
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
    ctx.fillText(`${formatNumber(t)} m`, left - fs * 0.6, y)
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

  // Sàn.
  ctx.strokeStyle = c.text
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(left, groundY)
  ctx.lineTo(w - fs, groundY)
  ctx.stroke()

  // Bóng: y là độ cao của đáy bóng so với sàn.
  const cx = left + (w - left) / 2
  const cy = groundY - s.y * scale - r
  ctx.fillStyle = c.accent
  ctx.strokeStyle = c.text
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
}
