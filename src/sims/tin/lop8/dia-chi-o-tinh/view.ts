import type { Params, View } from '../../../../engine/models/types.ts'
import { veCanhBang } from '../../../../engine/views/veCanhBang.ts'
import { coSai, type TrangThai } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: TrangThai, _p: Params, view: View): void {
  const cd = s.canh[s.i]
  veCanhBang(ctx, view, cd, { giaiToiDa: 2, net: coSai(cd) ? 'ngac' : 'vui' })
}
