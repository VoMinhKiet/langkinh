import type { BaiPython } from '../../../../engine/models/python/baiPython.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veMayHam } from '../../../../engine/views/veCanhPython.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { mayHam } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  vePython(ctx, s, view, { ngang: 0.6, an: ['A'], hienTen: true, canh: { phan: 0.27, ve: (k, co) => veMayHam(ctx, k, mayHam(s, p), view.palette, co) } })
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
