import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { init, loiKe, step, type TrangThai } from './model.ts'
import { draw, drawPhu } from './view.ts'

export const sim = defineSim<TrangThai>({
  ...meta,
  content,
  nen: 'banHoc',
  mode: 'time',
  nhip: 0.5,
  fixedDt: 1 / 60,
  init,
  step,
  loiKe,
  draw,
  moSanHinhPhu: true,
  hinhPhu: [{ ten: 'Chương trình', tenHinhChinh: 'Sa bàn', buoc: [1, 2], draw: drawPhu }],
  san: { kieu: 'hinh', nap: () => import('./sanVe.ts').then((m) => m.san) },
})
