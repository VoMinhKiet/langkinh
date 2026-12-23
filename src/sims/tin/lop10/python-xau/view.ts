import type { BaiPython } from '../../../../engine/models/python/baiPython.ts'
import { vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veChuoiHat } from '../../../../engine/views/veCanhPython.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { BUOC, hat } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  vePython(ctx, s, view, { ngang: 0.5, an: p.buoc === BUOC.kiTu ? [] : ['s'], canh: { phan: 0.3, ve: (k, co) => veChuoiHat(ctx, k, { ...hat(s, p), u: vaoBuoc(s) }, view.palette, co) } })
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
