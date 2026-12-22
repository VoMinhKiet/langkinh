import type { BaiPython } from '../../../../engine/models/python/baiPython.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veLuoiO } from '../../../../engine/views/veCanhThuatToan.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { luoi, TRONG } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  vePython(ctx, s, view, { ngang: 0.48, an: ['A', 'hang'], trong: TRONG, canh: { phan: 0.46, ve: (k, co) => veLuoiO(ctx, k, luoi(s, p), view.palette, co) } })
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
