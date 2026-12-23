import { dangVao, hetVet } from '../../../../engine/models/tungDong.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step, NHIP, type TrangThai } from './model.ts'
import { draw, drawPhu } from './view.ts'

export const sim = defineSim<TrangThai>({
  ...meta,
  content,
  nen: 'dem',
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
    { ten: 'Bên trong gói tin', tenHinhChinh: 'Đường đi của gói tin', buoc: [2, 3, 4], draw: drawPhu },
  ],
  readouts: [
    { label: 'Số gói phải gửi', digits: 0, value: (s) => s.goi.length },
    { label: 'Số gói đã nhận', digits: 0, value: (s) => s.canh[s.i].daNhan.length },
  ],
})
