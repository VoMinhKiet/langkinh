import { defineSim, type Params } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { initMang, KIEU, loiKe, stepMang, type MangState } from './model.ts'
import { drawHaiBen, drawMang, timMang } from './view.ts'

export const vanChuyenQuaMang = defineSim<MangState>({
  ...meta,
  content,
  mode: 'time',
  fixedDt: 1 / 60,
  init: (p) => initMang(p),
  step: stepMang,
  loiKe,
  keo: {
    tim: timMang,
    toi: (): Params => ({}),
    // Bấm vào pin ATP để bật tắt; bấm vào tường để thêm cửa hoặc bơm, đủ 3 thì gỡ hết.
    bam: (_s, p, ten): Params => (ten === 'pin' ? { hetATP: 1 - p.hetATP } : p.kieu === KIEU.DON_GIAN ? {} : { soProtein: (p.soProtein + 1) % 4 }),
  },
  draw: drawMang,
  hinhPhu: [{ ten: 'Đồ thị hai bên', tenHinhChinh: 'Ngôi nhà tế bào', draw: drawHaiBen }],
  graphs: [
    {
      title: 'Số phân tử hai bên màng',
      x: (s) => s.t,
      xLabel: 't',
      xUnit: 's',
      yLabel: 'Số phân tử',
      series: [
        { label: 'Ngoài tế bào', value: (s) => s.nNgoai, mau: 'blue' },
        { label: 'Trong tế bào', value: (s) => s.nTrong, mau: 'red' },
      ],
    },
  ],
  readouts: [
    { label: 'Thời gian t', unit: 's', digits: 1, value: (s) => s.t },
    { label: 'Lượt đi vào', digits: 0, value: (s) => s.vao },
    { label: 'Lượt đi ra', digits: 0, value: (s) => s.ra },
    { label: 'ATP đã dùng', digits: 0, value: (s) => s.atp },
  ],
})
