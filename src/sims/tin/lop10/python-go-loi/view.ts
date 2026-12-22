import type { BaiPython } from '../../../../engine/models/python/baiPython.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veHaiThe, veNgaRe } from '../../../../engine/views/veCanhPython.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { BUOC, CHU, NHOM, nhomLoi, soSanh } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  const c = view.palette
  if (p.buoc === BUOC.soi) return vePython(ctx, s, view, { phanManHinh: 0.46 })
  const ss = p.buoc === BUOC.doc ? null : soSanh(s, p)
  vePython(ctx, s, view, {
    an: p.buoc === BUOC.thu ? ['A'] : [],
    ngang: p.buoc === BUOC.thu ? 0.55 : p.buoc === BUOC.doc ? 0.32 : 0.5,
    canh: {
      phan: 0.32,
      ve: (k, co) => ss ? veHaiThe(ctx, k, { trai: { nhan: CHU.mongDoi, gt: ss.mong }, phai: { nhan: CHU.inRa, gt: ss.ra }, khop: ss.khop }, c, co) : veNgaRe(ctx, k, { hoi: CHU.hoi, nga: NHOM, chon: nhomLoi(s) }, c, co),
    },
  })
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
