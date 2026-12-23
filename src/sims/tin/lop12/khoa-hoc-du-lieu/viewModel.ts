import { buocKe, loiKeKe, nhipKe, dangVaoKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: 'banVe',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(3),
  init,
  step: buocKe,
  xong: xongKe,
  dangVao: dangVaoKe,
  loiKe: loiKeKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Các bước', tenHinhChinh: 'Căng tin', buoc: [0], draw: drawPhu },
    { ten: 'Số máy và thời gian', tenHinhChinh: 'Phòng máy', buoc: [1], draw: drawPhu },
    { ten: 'Bảng tổng hợp', tenHinhChinh: 'Bảng gốc', buoc: [2], draw: drawPhu },
  ],
})
