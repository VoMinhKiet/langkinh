import { buocKe, loiKeKe, nhipKe, dangVaoKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: 'soTay',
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
    { ten: 'Mã nguồn', tenHinhChinh: 'Trang web', buoc: [0, 2], draw: drawPhu },
    { ten: 'Mã CSS', tenHinhChinh: 'Cây phần tử', buoc: [1], draw: drawPhu },
    { ten: 'Mã nguồn', tenHinhChinh: 'Ai thắng?', buoc: [3], draw: drawPhu },
  ],
})
