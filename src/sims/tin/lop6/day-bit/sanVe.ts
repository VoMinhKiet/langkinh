// Hình của "Bảng đèn 0 và 1": bảng đèn trong đêm, đèn nào cũng ghi số bit của nó.
import { taoSan } from '../../../../engine/models/sanChoi.ts'
import type { View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { COT, HANG, khungBang, luat, type TranhBit } from './san.ts'

function draw(ctx: CanvasRenderingContext2D, s: TranhBit, view: View): void {
  nenPhang(ctx, view)
  const c = view.palette
  const { x, y, o } = khungBang(view)
  const le = o * 0.28
  veKhung(ctx, x - le, y - le, o * COT + le * 2, o * HANG + le * 2, o * 0.4, phaMau(ctx, c.surface, c.ink, 0.06), c.ink, 3 * c.line)
  const tat = phaMau(ctx, c.surface, c.muted, 0.24)
  const vien = phaMau(ctx, c.yellow, c.red, 0.35)
  const quang = phaMau(ctx, c.surface, c.yellow, 0.3)
  ctx.font = `700 ${o * 0.42}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (s.hang >= 0) {
    ctx.fillStyle = phaMau(ctx, c.surface, c.blue, 0.4)
    ctx.fillRect(x, y + s.hang * o, o * COT, o)
  }
  const tron = (ds: number, r: number, mau: string) => {
    ctx.fillStyle = mau
    ctx.beginPath()
    s.o.forEach((v, i) => {
      if (v !== ds) return
      const [cx, cy] = [x + ((i % COT) + 0.5) * o, y + (Math.floor(i / COT) + 0.5) * o]
      ctx.moveTo(cx + r, cy)
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
    })
    ctx.fill()
  }
  tron(1, o * 0.52, quang)
  tron(1, o * 0.43, vien)
  tron(1, o * 0.37, c.yellow)
  tron(0, o * 0.34, tat)
  const chuBat = view.coDien ? c.ink : phaMau(ctx, c.surface, c.surface, 0)
  s.o.forEach((v, i) => {
    ctx.fillStyle = v ? chuBat : c.muted
    ctx.fillText(String(v), x + ((i % COT) + 0.5) * o, y + (Math.floor(i / COT) + 0.52) * o)
  })
}
export const san = taoSan<TranhBit>({ ...luat, draw })
