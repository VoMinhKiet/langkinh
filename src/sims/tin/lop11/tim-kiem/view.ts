import type { BaiPython } from '../../../../engine/models/python/baiPython.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veThanhDai, veTheBai } from '../../../../engine/views/veCanhThuatToan.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { BUOC, thanh, theBai } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  const c = view.palette
  if (p.buoc === BUOC.chiaDoi) return vePython(ctx, s, view, { ngang: 0.45, canh: { phan: 0.42, ve: (k, co) => veThanhDai(ctx, k, thanh(s, p), c, co) } })
  vePython(ctx, s, view, { boNho: false, phanManHinh: 0.22, canh: { phan: 0.6, ve: (k, co) => veTheBai(ctx, k, theBai(s, p), c, co) } })
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
