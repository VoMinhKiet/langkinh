import { buocKe, loiKeKe, nhipKe, dangVaoKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { capNhat, init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: 'dem',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(3,4),
  init,
  step: buocKe,
  capNhat,
  xong: xongKe,
  dangVao: dangVaoKe,
  loiKe: loiKeKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'So với từng mẫu', tenHinhChinh: 'Chữ viết tay', buoc: [1], draw: drawPhu },
    { ten: 'Các luật', tenHinhChinh: 'Hỏi và đáp', buoc: [2], draw: drawPhu },
  ],
})
