import type { BaiPython } from '../../../../engine/models/python/baiPython.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veDoanTau } from '../../../../engine/views/veCanhPython.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { doanTau, TRONG } from './model.ts'

export const draw = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void =>
  vePython(ctx, s, view, { ngang: 0.45, an: ['A'], trong: TRONG, canh: { phan: 0.38, ve: (k, co) => veDoanTau(ctx, k, doanTau(s), view.palette, co) } })
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
