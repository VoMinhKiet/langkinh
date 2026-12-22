import type { BaiPython } from '../../../../engine/models/python/baiPython.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { BUOC, CHU_TRONG } from './model.ts'

/** Hình chính: hộp biến ở trên, màn hình ở dưới. Bước print chưa có biến nên màn hình chiếm phần lớn khung. */
export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  vePython(ctx, s, view, { trong: CHU_TRONG, phanManHinh: p.buoc === BUOC.print ? 0.56 : 0.34 })
}

export function drawMa(ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void {
  veMaPython(ctx, s, view)
}
