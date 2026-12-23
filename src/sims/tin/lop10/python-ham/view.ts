import { buocDang, type BaiPython } from '../../../../engine/models/python/baiPython.ts'
import { vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veMayHam } from '../../../../engine/views/veCanhPython.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { mayHam } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  vePython(ctx, s, view, { ngang: 0.6, an: ['A'], hienTen: true, canh: { phan: 0.32, ve: (k, co) => veMayHam(ctx, k, { ...mayHam(s, p), uVao: buocDang(s).loai === 'goi' ? vaoBuoc(s) : 1, uRa: buocDang(s).loai === 'tra-ve' ? vaoBuoc(s) : 1 }, view.palette, co) } })
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
