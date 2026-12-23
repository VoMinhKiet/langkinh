import { buocKe, loiKeKe, nhipKe, dangVaoKe, xongKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { capNhat, init, type Canh } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

export const sim = defineSim<KeVaChoi<Canh>>({
  ...meta,
  content,
  nen: 'dem',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: nhipKe(),
  init,
  step: buocKe,
  capNhat,
  xong: xongKe,
  dangVao: dangVaoKe,
  loiKe: loiKeKe,
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Cổng và máy', tenHinhChinh: 'Gửi thư trong phòng', buoc: [0], draw: drawPhu },
    { ten: 'Từng thiết bị', tenHinhChinh: 'Đường ra Internet', buoc: [1], draw: drawPhu },
    { ten: 'So đường truyền', tenHinhChinh: 'Hai đầu cần nối', buoc: [2], draw: drawPhu },
    { ten: 'So ba kiểu', tenHinhChinh: 'Sơ đồ mạng', buoc: [3], draw: drawPhu },
    { ten: 'Bốn bước', tenHinhChinh: 'Mạng của trường', buoc: [4], draw: drawPhu },
  ],
})
