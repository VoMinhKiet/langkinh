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
  nhip: nhipKe(),
  init,
  step: buocKe,
  xong: xongKe,
  loiKe: loiKeKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Mã CSS', tenHinhChinh: 'Trang web', buoc: [0], draw: drawPhu },
    { ten: 'Mã CSS', tenHinhChinh: 'Trộn màu', buoc: [2], draw: drawPhu },
    { ten: 'Mã nguồn', tenHinhChinh: 'Hai trang web', buoc: [1], draw: drawPhu },
    { ten: 'Mã CSS', tenHinhChinh: 'Khung của phần tử', buoc: [3], draw: drawPhu },
  ],
})
