import { buocKe, loiKeKe, nhipKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(1,2),
  init,
  step: buocKe,
  xong: xongKe,
  loiKe: loiKeKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Sổ kiểm tra', tenHinhChinh: 'Tiệm sửa máy', buoc: [0], draw: drawPhu },
    { ten: 'Việc cần làm', tenHinhChinh: 'Tin học ở đây', buoc: [3], draw: drawPhu },
  ],
})
