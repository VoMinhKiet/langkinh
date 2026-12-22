import { buocDang, NHIP_PYTHON, type BaiPython } from '../../../../engine/models/python/baiPython.ts'
import { hetVet } from '../../../../engine/models/tungDong.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step } from './model.ts'
import { draw, drawMa } from './view.ts'

export const sim = defineSim<BaiPython>({
  ...meta,
  content,
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: NHIP_PYTHON,
  init,
  step,
  xong: hetVet,
  loiKe,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [{ ten: 'Chương trình', tenHinhChinh: 'Bộ nhớ và màn hình', draw: drawMa }],
  readouts: [
    { label: 'Số lệnh đã chạy', digits: 0, value: (s) => s.i },
    { label: 'Số biến đang có', digits: 0, value: (s) => buocDang(s).khung[0].bien.length },
  ],
})
