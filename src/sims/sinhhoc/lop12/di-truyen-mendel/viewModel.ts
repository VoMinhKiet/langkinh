import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { BUOC, initMendel, loiKe, stepMendel, type MendelState } from './model.ts'
import { drawLoMendel, drawMendel, drawNhiemSacThe, drawPunnett } from './view.ts'

/** Quy số hạt về tổng 16 để so thẳng với 9 : 3 : 3 : 1. */
const tren16 = (s: MendelState, i: number) => (s.n === 0 ? 0 : (16 * s.dem[i]) / s.n)

export const diTruyenMendel = defineSim<MendelState>({
  ...meta,
  content,
  mode: 'time',
  fixedDt: 1 / 60,
  init: initMendel,
  step: stepMendel,
  loiKe,
  draw: drawMendel,
  hinhPhu: [
    { ten: 'Nhiễm sắc thể', tenHinhChinh: 'Cây đậu', buoc: [BUOC.f1], draw: drawNhiemSacThe },
    { ten: 'Bảng Punnett', tenHinhChinh: 'Tung đồng xu', buoc: [BUOC.f2, BUOC.haiCap], draw: drawPunnett },
    { ten: 'Số của Mendel', tenHinhChinh: 'Hạt của bạn', buoc: [BUOC.gieoNhieu], draw: drawLoMendel },
  ],
  readouts: [
    { label: 'Vàng trơn (trên 16)', digits: 2, value: (s) => tren16(s, 0) },
    { label: 'Vàng nhăn (trên 16)', digits: 2, value: (s) => tren16(s, 1) },
    { label: 'Xanh trơn (trên 16)', digits: 2, value: (s) => tren16(s, 2) },
    { label: 'Xanh nhăn (trên 16)', digits: 2, value: (s) => tren16(s, 3) },
  ],
})
