import { buocKe, dangVaoKe, loiKeKe, nhipKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import { keoXoay } from '../../../../engine/models/xoay.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, type Canh } from './model.ts'
import { draw, drawPhu } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: 'tron',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(),
  init,
  step: buocKe,
  xong: xongKe,
  dangVao: dangVaoKe,
  loiKe: loiKeKe,
  draw,
  keo: keoXoay,
  hinhPhu: [{ ten: 'Bảng số liệu', tenHinhChinh: 'Bảng khối', draw: drawPhu }],
})
