import { NHIP_PYTHON, type BaiPython } from '../../../../engine/models/python/baiPython.ts'
import { dangVao, hetVet } from '../../../../engine/models/tungDong.ts'
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step } from './model.ts'
import { draw, drawPhu } from './view.ts'

export const sim = defineSim<BaiPython>({
  ...meta,
  content,
  nen: 'diemAnh',
  mode: 'time',
  fixedDt: 1 / 60,
  nhip: NHIP_PYTHON,
  init,
  step,
  xong: hetVet,
  dangVao,
  loiKe,
  draw,
  san: { kieu: 'chu', nap: () => import('./san.ts').then((m) => m.san) },
  moSanHinhPhu: true,
  hinhPhu: [
    { ten: 'Chương trình', tenHinhChinh: 'Bộ nhớ và màn hình', draw: drawPhu },
  ],
})
