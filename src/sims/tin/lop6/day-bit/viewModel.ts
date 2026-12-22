import { NHIP_KE, type KichBan } from '../../../../engine/models/kichBan.ts'
import { hetVet } from '../../../../engine/models/tungDong.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step, type Canh } from './model.ts'
import { draw, keo } from './view.ts'

export const sim = defineSim<KichBan<Canh>>({
  ...meta,
  content,
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: NHIP_KE,
  init,
  step,
  xong: hetVet,
  loiKe,
  keo,
  draw,
})
