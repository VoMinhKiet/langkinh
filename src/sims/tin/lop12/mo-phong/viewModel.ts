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
  nhip: nhipKe(3),
  init,
  step: buocKe,
  xong: xongKe,
  loiKe: loiKeKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'So các phương án', tenHinhChinh: 'Căng tin', buoc: [0], draw: drawPhu },
    { ten: 'Theo từng ngày', tenHinhChinh: 'Lớp học', buoc: [1], draw: drawPhu },
    { ten: 'Độ lệch', tenHinhChinh: 'Kết quả gieo', buoc: [2], draw: drawPhu },
  ],
})
