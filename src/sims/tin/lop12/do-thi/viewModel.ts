import { type BaiPython, NHIP_PYTHON } from '../../../../engine/models/python/baiPython.ts'
import { hetVet } from '../../../../engine/models/tungDong.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step } from './model.ts'
import { draw, drawPhu, keo } from './view.ts'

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
  keo,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [{ ten: 'Chương trình', tenHinhChinh: 'Đồ thị', draw: drawPhu }],
})
