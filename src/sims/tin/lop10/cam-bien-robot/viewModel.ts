import { buocKe, dangVaoKe, loiKeKe, nhipKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: (p) => (p.buoc === 3 ? 'banHoc' : 'kho'),
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(),
  init,
  step: buocKe,
  xong: xongKe,
  dangVao: dangVaoKe,
  loiKe: loiKeKe,
  draw,
  keo,
  hinhPhu: [
    { ten: 'Các bước đo', tenHinhChinh: 'Robot và thùng hàng', buoc: [1], draw: drawPhu },
    { ten: 'Bảng số đo', tenHinhChinh: 'Robot nhìn từ trên', buoc: [3], draw: drawPhu },
  ],
})
