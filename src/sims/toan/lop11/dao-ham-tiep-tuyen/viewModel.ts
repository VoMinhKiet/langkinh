import { defineSim, type DiemVe, type Params } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { BUOC, initDoc, loiKe, MIEN, type DocState } from './model.ts'
import { boCuc, drawDoThiDaoHam, drawKinhLup, drawNgonDoi, timVat } from './view.ts'

/** Hoành độ dưới con trỏ, làm tròn 0,1 để số hiện ra gọn và Q bắt trúng được P. */
const hoanhDo = (d: DiemVe) => Math.round(Math.min(MIEN.max, Math.max(MIEN.min, boCuc(d.width, d.height).x(d.x))) * 10) / 10

export const daoHamTiepTuyen = defineSim<DocState>({
  ...meta,
  content,
  mode: 'static',
  init: initDoc,
  loiKe,
  keo: {
    tim: timVat,
    toi: (_s, _p, ten, d): Params => (ten === 'Q' ? { x: hoanhDo(d) } : { x0: hoanhDo(d) }),
  },
  draw: drawNgonDoi,
  hinhPhu: [
    { ten: 'Kính lúp', tenHinhChinh: 'Cả ngọn đồi', buoc: [BUOC.keoQ], draw: drawKinhLup },
    {
      ten: 'Đồ thị f′',
      tenHinhChinh: 'Ngọn đồi y = f(x)',
      buoc: [BUOC.daoHam],
      draw: drawDoThiDaoHam,
      keo: { tim: () => 'P', toi: (_s, _p, _ten, d): Params => ({ x0: hoanhDo(d) }) },
    },
  ],
  readouts: [
    { label: 'Hoành độ x₀', digits: 2, value: (s) => s.x0 },
    { label: 'Độ cao f(x₀)', digits: 2, value: (s) => s.y0 },
    { label: 'Đạo hàm f′(x₀)', digits: 2, value: (s) => s.k0 },
    { label: 'Tấm ván nghiêng', unit: '°', digits: 0, value: (s) => (Math.atan(s.k0) * 180) / Math.PI },
  ],
})
