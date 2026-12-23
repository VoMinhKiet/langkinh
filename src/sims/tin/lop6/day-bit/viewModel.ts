import { NHIP_KE, type KichBan } from '../../../../engine/models/kichBan.ts'
import { dangVao, hetVet } from '../../../../engine/models/tungDong.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step, type Canh } from './model.ts'
import { draw, keo } from './view.ts'

export const sim = defineSim<KichBan<Canh>>({
  ...meta,
  content,
  nen: 'dem',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: NHIP_KE,
  init,
  step,
  xong: hetVet,
  dangVao,
  loiKe,
  keo,
  draw,
  san: { kieu: 'hinh', nap: () => import('./sanVe.ts').then((m) => m.san) },
})
