// Nét mặt hoạt hình dùng chung cho các vật trong hình (phao, hạt, bóng đèn, chậu cây...), để bài gần gũi với người mới học.
import type { Palette } from '../models/types.ts'

export type NetMat = 'vui' | 'cuoi' | 'ngu' | 'ngac'

/** Vẽ hai mắt và miệng quanh tâm (x, y) của một vật có bán kính r. */
export function veMat(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, net: NetMat, c: Palette): void {
  const mx = r * 0.36
  const my = y - r * 0.08
  ctx.save()
  ctx.strokeStyle = c.ink
  ctx.fillStyle = c.ink
  ctx.lineWidth = Math.max(1.2, r * 0.09)
  ctx.lineCap = 'round'
  // Mắt: ngủ hoặc cười thì là hai vòng cung, còn lại là hai chấm tròn có đốm sáng.
  for (const huong of [-1, 1]) {
    const ex = x + huong * mx
    ctx.beginPath()
    if (net === 'ngu') {
      ctx.arc(ex, my - r * 0.04, r * 0.13, 0.15 * Math.PI, 0.85 * Math.PI)
      ctx.stroke()
    } else if (net === 'cuoi') {
      ctx.arc(ex, my + r * 0.08, r * 0.15, 1.12 * Math.PI, 1.88 * Math.PI)
      ctx.stroke()
    } else {
      ctx.arc(ex, my, r * 0.12, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = c.surface
      ctx.beginPath()
      ctx.arc(ex + r * 0.04, my - r * 0.04, r * 0.045, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = c.ink
    }
  }
  // Má hồng.
  ctx.globalAlpha = 0.35
  ctx.fillStyle = c.red
  for (const huong of [-1, 1]) {
    ctx.beginPath()
    ctx.ellipse(x + huong * r * 0.6, y + r * 0.2, r * 0.14, r * 0.09, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  // Miệng.
  ctx.fillStyle = c.ink
  ctx.beginPath()
  if (net === 'cuoi') {
    ctx.arc(x, y + r * 0.2, r * 0.26, 0, Math.PI)
    ctx.closePath()
    ctx.fill()
  } else if (net === 'ngac') {
    ctx.ellipse(x, y + r * 0.34, r * 0.1, r * 0.14, 0, 0, Math.PI * 2)
    ctx.fill()
  } else {
    ctx.arc(x, y + r * (net === 'ngu' ? 0.28 : 0.16), r * (net === 'ngu' ? 0.1 : 0.2), 0.12 * Math.PI, 0.88 * Math.PI)
    ctx.stroke()
  }
  ctx.restore()
}
