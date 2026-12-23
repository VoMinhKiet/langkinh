import { buocKe, dangVaoKe, loiKeKe, nhipKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: (p) => (p.buoc === 0 ? 'banHoc' : p.buoc === 1 ? 'kho' : 'pho'),
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(),
  init,
  step: buocKe,
  xong: xongKe,
  dangVao: dangVaoKe,
  loiKe: loiKeKe,
  draw,
  keo,
  hinhPhu: [{ ten: 'Bảng so sánh', tenHinhChinh: 'Hình minh họa', draw: drawPhu }],
})
