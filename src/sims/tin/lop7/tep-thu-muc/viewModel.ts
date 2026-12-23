import { buocKe, loiKeKe, nhipKe, dangVaoKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: (p) => (p.buoc === 4 ? 'pho' : 'kho'),
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(1),
  init,
  step: buocKe,
  xong: xongKe,
  dangVao: dangVaoKe,
  loiKe: loiKeKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Lệnh', tenHinhChinh: 'Cây thư mục', buoc: [2], draw: drawPhu },
    { ten: 'Kiểm tra', tenHinhChinh: 'Mật khẩu', buoc: [3], draw: drawPhu },
  ],
})
