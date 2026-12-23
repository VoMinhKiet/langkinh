import { buocKe, loiKeKe, nhipKe, dangVaoKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { capNhat, init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: 'lop',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(3),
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
    { ten: 'Các con gần nhất', tenHinhChinh: 'Mèo hay thỏ', buoc: [0], draw: drawPhu },
    { ten: 'Bảng đếm từ', tenHinhChinh: 'Hộp thư', buoc: [1], draw: drawPhu },
    { ten: 'Các bước', tenHinhChinh: 'Khách hàng', buoc: [2], draw: drawPhu },
  ],
})
