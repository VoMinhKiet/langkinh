import { canhTruoc, type BaiPython } from '../../../../engine/models/python/baiPython.ts'
import { vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veNgaRe } from '../../../../engine/views/veCanhPython.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { BUOC, NGA, ngaChon } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  const n = p.buoc === BUOC.logic ? null : NGA[p.buoc as 1 | 2 | 3]
  vePython(ctx, s, view, n ? { ngang: 0.42, canh: { phan: 0.4, ve: (k, co) => veNgaRe(ctx, k, { hoi: n.hoi, nga: n.nga, chon: ngaChon(s, p.buoc), u: ngaChon(canhTruoc(s), p.buoc) < 0 ? vaoBuoc(s) : 1 }, view.palette, co) } } : { phanManHinh: 0.5 })
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
