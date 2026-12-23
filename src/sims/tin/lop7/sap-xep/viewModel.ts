import { keoXoay } from '../../../../engine/models/xoay.ts'
import { dangVao, hetVet } from '../../../../engine/models/tungDong.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, KIEU, loiKe, step, NHIP, type TrangThai } from './model.ts'
import { draw, drawPhu } from './view.ts'

export const sim = defineSim<TrangThai>({
  ...meta,
  content,
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: NHIP,
  init,
  step,
  xong: hetVet,
  dangVao,
  loiKe,
  draw,
  keo: keoXoay,
  nen: (p) => (p.kieu === KIEU.noiBot ? 'nuoc' : 'banHoc'),
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Thuật toán', tenHinhChinh: 'Dãy số', draw: drawPhu },
  ],
  readouts: [
    { label: 'Số lần so sánh', digits: 0, value: (s) => s.canh[s.i].soSanh },
    { label: 'Số lần đổi chỗ', digits: 0, value: (s) => s.canh[s.i].doiCho },
  ],
})
