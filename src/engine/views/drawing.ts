// Hàm vẽ dùng chung cho các bài: mũi tên vectơ có nhãn, chữ có viền để dễ đọc trên nền tranh.
import type { Palette } from '../models/types.ts'

/** Vẽ mũi tên từ (x1,y1) đến (x2,y2). Mũi tên quá ngắn thì bỏ qua. */
export function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 4,
): void {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy)
  if (len < 3) return
  const ux = dx / len
  const uy = dy / len
  const head = Math.min(len * 0.6, width * 3.2)
  const bx = x2 - ux * head
  const by = y2 - uy * head
  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = width
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(bx, by)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x2, y2)
  ctx.lineTo(bx - uy * head * 0.55, by + ux * head * 0.55)
  ctx.lineTo(bx + uy * head * 0.55, by - ux * head * 0.55)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

/** Chữ có viền màu nền (surface) quanh chữ, đọc được trên mọi nền. */
export function drawLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  palette: Palette,
  color: string = palette.text,
): void {
  ctx.save()
  ctx.lineJoin = 'round'
  ctx.lineWidth = 4 * palette.line
  ctx.strokeStyle = palette.surface
  ctx.strokeText(text, x, y)
  ctx.fillStyle = color
  ctx.fillText(text, x, y)
  ctx.restore()
}
