import { dangVao, hetVet } from '../../../../engine/models/tungDong.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step, NHIP, type TrangThai } from './model.ts'
import { draw, drawPhu } from './view.ts'

export const sim = defineSim<TrangThai>({
  ...meta,
  content,
  nen: 'pho',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: NHIP,
  init,
  step,
  xong: hetVet,
  dangVao,
  loiKe,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Thuật toán', tenHinhChinh: 'Bạn giao hàng', buoc: [2, 3], draw: drawPhu },
  ],
})
