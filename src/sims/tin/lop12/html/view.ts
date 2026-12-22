import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veKeTrang } from '../../../../engine/views/veKeTrang.ts'
import { keoKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { Canh } from './model.ts'

export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => {
  veKeTrang(ctx, view, canhNay(s))
}
export const drawPhu = vePhuKe<Canh>
export const keo = keoKe<Canh>(() => ({ vat: [] }))
