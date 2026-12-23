import type { BaiPython } from '../../../../engine/models/python/baiPython.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veBanCo, veChongGoi, veThapHaNoi } from '../../../../engine/views/veCanhThuatToan.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { banCo, BUOC, caoNhat, chong, thap } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  const c = view.palette
  vePython(ctx, s, view, {
    boNho: false, phanManHinh: p.buoc === BUOC.thap ? 0.24 : 0.2,
    canh: {
      phan: p.buoc === BUOC.thap ? 0.56 : 0.62,
      ve: (k, co) => {
        if (p.buoc === BUOC.thap) veThapHaNoi(ctx, k, thap(s, p), view, co)
        else if (p.buoc === BUOC.hau) veBanCo(ctx, k, banCo(s), c)
        else veChongGoi(ctx, k, chong(s, p), caoNhat(s), c, co)
      },
    },
  })
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
