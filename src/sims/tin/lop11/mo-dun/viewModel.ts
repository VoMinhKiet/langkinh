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
  nhip: nhipKe(),
  init,
  step: buocKe,
  xong: xongKe,
  dangVao: dangVaoKe,
  loiKe: loiKeKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Các bước', tenHinhChinh: 'Bài toán', buoc: [0], draw: drawPhu },
    { ten: 'Chương trình', tenHinhChinh: 'Các mô đun', buoc: [1, 2], draw: drawPhu },
    { ten: 'Lệnh', tenHinhChinh: 'Danh sách liên kết', buoc: [3], draw: drawPhu },
  ],
})
