import { buocKe, loiKeKe, nhipKe, dangVaoKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: 'mach',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(0, 4),
  init,
  step: buocKe,
  xong: xongKe,
  dangVao: dangVaoKe,
  loiKe: loiKeKe,
  keo,
  draw,
  hinhPhu: [
    { ten: 'Bảng chân trị', tenHinhChinh: 'Mạch và đèn', buoc: [1], draw: drawPhu },
    { ten: 'Bảng cộng hai bit', tenHinhChinh: 'Mạch và đèn', buoc: [2], draw: drawPhu },
  ],
  san: { kieu: 'hinh', nap: () => import('./sanVe.ts').then((m) => m.san) },
})
