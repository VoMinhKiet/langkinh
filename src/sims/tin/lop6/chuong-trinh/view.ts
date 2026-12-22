import { formatDecimal } from '../../../../engine/models/decimal.ts'
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import type { Canh } from './model.ts'

export function san(cd: Canh): San {
  const m = cd.may
  if (cd.ve) {
    const tl = 0.0036
    const cho = (x: number, y: number) => ({ dx: (x - 50) * tl, dy: -(y + 50) * tl })
    return {
      rieng(ctx, p, s, c) {
        const [x0, y0] = p(0.5, 0.5)
        ctx.strokeStyle = c.red
        ctx.lineCap = 'round'
        ctx.lineWidth = 5 * c.line
        for (const [a, b, d, e] of m.net) {
          const [q, r] = [cho(a, b), cho(d, e)]
          ctx.beginPath()
          ctx.moveTo(x0 + q.dx * s, y0 + q.dy * s)
          ctx.lineTo(x0 + r.dx * s, y0 + r.dy * s)
          ctx.stroke()
        }
      },
      vat: [{ k: 'meo', hinh: 'meo', x: 0.5, y: 0.5, ...cho(m.x, m.y), r: 0.09 }],
    }
  }
  const bien = Object.entries(m.bien)
  return {
    dat: 0.84,
    vat: [
      { k: 'meo', hinh: 'meo', x: 0.27, y: 0.68, r: 0.2 },
      ...bien.map(([ten, gt], i): Vat => ({ k: `b${ten}`, hinh: 'o', x: 0.74, y: 0.36 + i * 0.22, r: 0.07, rong: 2.8, chu: `${ten}: ${typeof gt === 'number' ? formatDecimal(gt, 0) : gt}`, mau: 'accent' })),
    ],
    thoai: m.noi ? [{ k: 'meo', chu: m.noi, x: 0.32, y: 0.16, w: 0.5 }] : [],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe
export const keo = keoKe<Canh>(san)
