import { buocKe, loiKeKe, nhipKe, dangVaoKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: 'diemAnh',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(4),
  init,
  step: buocKe,
  xong: xongKe,
  dangVao: dangVaoKe,
  loiKe: loiKeKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Các bước', tenHinhChinh: 'Sân chơi', buoc: [0], draw: drawPhu },
    { ten: 'Sơ đồ khối', tenHinhChinh: 'Sân chơi', buoc: [1, 3], draw: drawPhu },
    { ten: 'Sơ đồ khối', tenHinhChinh: 'Cửa nhà', buoc: [2], draw: drawPhu },
  ],
})
