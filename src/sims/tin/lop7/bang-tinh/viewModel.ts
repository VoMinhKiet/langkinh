import { dangVao, hetVet } from '../../../../engine/models/tungDong.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step, NHIP, type TrangThai } from './model.ts'
import { draw, keo } from './view.ts'

export const sim = defineSim<TrangThai>({
  ...meta,
  content,
  nen: 'phanMem',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: NHIP,
  init,
  step,
  xong: hetVet,
  dangVao,
  loiKe,
  keo,
  draw,
})
