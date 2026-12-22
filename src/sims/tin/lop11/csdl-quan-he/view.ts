import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { drawArrow } from '../../../../engine/views/drawing.ts'
import { boCucBang, veBangDuLieu } from '../../../../engine/views/veBangDuLieu.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import type { Khung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, TRAM } from './model.ts'

export const san = (p: Params) => (cd: Canh): San => {
  if (cd.bang) {
    const hai = cd.bang.length > 1
    return {
      vat: [],
      rieng(ctx, q, _s, c, co) {
        const [x0, y0] = q(0.02, 0.04)
        const [x1, y1] = q(0.98, 0.95)
        const w = x1 - x0
        const k: Khung[] = hai ? [{ x: x0, y: y0, w: w * 0.58, h: y1 - y0 }, { x: x0 + w * 0.63, y: y0, w: w * 0.37, h: y1 - y0 }] : [{ x: x0 + w * 0.06, y: y0, w: w * 0.88, h: y1 - y0 }]
        cd.bang!.forEach((b, i) => veBangDuLieu(ctx, k[i], b, c, co * (hai ? 1.2 : 1.45)))
        if (cd.noi) {
          const [a, b] = cd.bang!.map((t, i) => boCucBang(ctx, k[i], t, co * (hai ? 1.2 : 1.45), c.font))
          drawArrow(ctx, a.x + a.tong + 3, a.y + a.hD * (cd.noi.tu + 1.5), b.x - 5, b.y + b.hD * (cd.noi.den + 1.5), c.red, 4 * c.line)
        }
      },
    }
  }
  const hong = cd.i >= 1
  const X = [0.17, 0.5, 0.83]
  if (p.kieu === 0)
    return {
      vat: [
        { k: 'sv', hinh: 'mayChu', x: 0.5, y: 0.24, r: 0.17, net: hong ? 'ngac' : 'vui', mau: hong ? 'red' : 'blue', nhan: CHU.qt },
        ...(hong ? [{ k: 'x', hinh: 'sai', x: 0.5, y: 0.24, dx: 0.2, r: 0.06 } as Vat] : []),
        ...X.map((x, i): Vat => ({ k: `l${i}`, hinh: 'laptop', x, y: 0.74, r: 0.12, net: cd.i === 2 ? 'ngac' : 'vui', nhan: TRAM[i], mau: cd.i === 2 ? 'muted' : 'sky' })),
      ],
      noi: X.map((_, i) => ({ a: `l${i}`, b: 'sv', dut: hong, mau: hong ? 'muted' : 'green', dam: !hong })),
    }
  return {
    vat: X.flatMap((x, i): Vat[] => {
      const h = hong && i === 1
      return [
        { k: `s${i}`, hinh: 'mayChu', x, y: 0.25, r: 0.13, net: h ? 'ngac' : 'vui', mau: h ? 'red' : 'blue', nhan: '' },
        { k: `l${i}`, hinh: 'laptop', x, y: 0.75, r: 0.12, net: h && cd.i === 2 ? 'ngac' : cd.i === 2 ? 'cuoi' : 'vui', nhan: TRAM[i], mau: h && cd.i === 2 ? 'muted' : 'sky' },
        ...(h ? [{ k: 'x', hinh: 'sai', x, y: 0.25, dx: 0.17, r: 0.055 } as Vat] : []),
      ]
    }),
    noi: [...X.map((_, i) => ({ a: `l${i}`, b: `s${i}`, dut: hong && i === 1, mau: (hong && i === 1 ? 'muted' : 'green') as 'muted' | 'green', dam: !(hong && i === 1) })), { a: 's0', b: 's1', dut: hong }, { a: 's1', b: 's2', dut: hong }],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, p: Params, view: View): void => veKe(ctx, s, view, san(p))
export const keo = keoKe<Canh>(() => ({ vat: [] }))
