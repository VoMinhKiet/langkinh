import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step, xong, type TrangThai } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<TrangThai>({
  ...meta,
  content,
  nen: 'soTay',
  mode: 'time',
  fixedDt: 1 / 60,
  init,
  step,
  xong: xong,
  loiKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Bảng số liệu', tenHinhChinh: 'Biểu đồ', draw: drawPhu },
  ],
})
