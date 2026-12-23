import { dangVao, hetVet } from '../../../../engine/models/tungDong.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step, NHIP, type TrangThai } from './model.ts'
import { draw, drawPhu, drawPhu1, keo } from './view.ts'

export const sim = defineSim<TrangThai>({
  ...meta,
  content,
  nen: 'mach',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: NHIP,
  init,
  step,
  xong: hetVet,
  dangVao,
  loiKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Bảng chia cho 2', tenHinhChinh: 'Dãy đèn', buoc: [1], draw: drawPhu },
    { ten: 'Bảng quy tắc', tenHinhChinh: 'Phép tính', buoc: [2, 3], draw: drawPhu1 },
  ],
})
