import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veBangDuLieu } from '../../../../engine/views/veBangDuLieu.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San } from '../../../../engine/views/veSan.ts'
import type { Canh } from './model.ts'

export const san = (cd: Canh): San => ({
  vat: cd.bang.cot.length ? [] : [{ k: 'db', hinh: 'oCung', x: 0.5, y: 0.45, r: 0.2 }],
  chu: cd.bang.cot.length ? [] : [{ chu: cd.bang.ten, x: 0.5, y: 0.78, w: 0.6, dam: true, co: 1.4 }],
  rieng(ctx, q, _s, c, co) {
    if (!cd.bang.cot.length) return
    const [x0, y0] = q(0.03, 0.03)
    const [x1, y1] = q(0.97, 0.95)
    veBangDuLieu(ctx, { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, cd.bang, c, co * 1.3)
  },
})
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe<Canh>
export const keo = keoKe<Canh>(() => ({ vat: [] }))
