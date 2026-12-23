import { buocKe, loiKeKe, nhipKe, dangVaoKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: 'chat',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(2,3),
  init,
  step: buocKe,
  xong: xongKe,
  dangVao: dangVaoKe,
  loiKe: loiKeKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Tự hỏi bốn điều', tenHinhChinh: 'Trò chuyện', buoc: [0], draw: drawPhu },
    { ten: 'Số người nhận', tenHinhChinh: 'Tin giả lan', buoc: [1], draw: drawPhu },
  ],
})
