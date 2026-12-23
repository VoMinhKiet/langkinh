import { dangVao, hetVet } from '../../../../engine/models/tungDong.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step, NHIP, type TrangThai } from './model.ts'
import { draw, drawPhu } from './view.ts'

export const sim = defineSim<TrangThai>({
  ...meta,
  content,
  nen: 'lop',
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
    { ten: 'Thuật toán', tenHinhChinh: 'Các lá bài', buoc: [2, 3], draw: drawPhu },
  ],
  readouts: [
    { label: 'Tuần tự, nhiều nhất', unit: 'lần', digits: 0, value: (s) => s.canh[s.canh.length - 1].con?.[0] ?? s.ds.length },
    { label: 'Nhị phân, nhiều nhất', unit: 'lần', digits: 0, value: (s) => (s.canh[s.canh.length - 1].con?.length ?? 1) - 1 },
  ],
})
