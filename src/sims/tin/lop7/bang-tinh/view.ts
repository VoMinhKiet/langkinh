import type { KeoDef, Params, View } from '../../../../engine/models/types.ts'
import { oBam, veCanhBang } from '../../../../engine/views/veCanhBang.ts'
import { chonO, type TrangThai } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: TrangThai, _p: Params, view: View): void {
  veCanhBang(ctx, view, s.canh[s.i], { giaiToiDa: 2 })
}
export const keo: KeoDef<TrangThai> = {
  tim: (s, _p, d) => (s.bam ? oBam(d, s.canh[s.i], { giaiToiDa: 2 }) : null),
  toi: (s, p, _ten, d) => chonO(p, oBam(d, s.canh[s.i], { giaiToiDa: 2 }) ?? ''),
  bam: (_s, p, ten) => chonO(p, ten),
}
