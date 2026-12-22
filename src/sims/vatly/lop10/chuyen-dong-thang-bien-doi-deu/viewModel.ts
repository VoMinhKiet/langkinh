import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { daXong, initXe, loiKe, stepXe, type XeState } from './model.ts'
import { drawDoThiVT, drawXe } from './view.ts'

export const chuyenDongThangBienDoiDeu = defineSim<XeState>({
  ...meta,
  content,
  mode: 'time',
  init: initXe,
  step: stepXe,
  xong: daXong,
  loiKe,
  draw: drawXe,
  hinhPhu: [{ ten: 'Đồ thị v–t', tenHinhChinh: 'Xe buýt', draw: drawDoThiVT }],
  graphs: [
    {
      title: 'Đồ thị vận tốc – thời gian',
      x: (s) => s.t,
      xLabel: 't',
      xUnit: 's',
      yLabel: 'v',
      yUnit: 'm/s',
      series: [{ label: 'v', value: (s) => s.v, mau: 'vectorV' }],
    },
    {
      title: 'Đồ thị tọa độ – thời gian',
      x: (s) => s.t,
      xLabel: 't',
      xUnit: 's',
      yLabel: 'x',
      yUnit: 'm',
      series: [{ label: 'x', value: (s) => s.x }],
    },
  ],
  readouts: [
    { label: 'Thời gian t', unit: 's', value: (s) => s.t },
    { label: 'Tọa độ x', unit: 'm', value: (s) => s.x },
    { label: 'Vận tốc v', unit: 'm/s', value: (s) => s.v },
    { label: 'Độ dịch chuyển d', unit: 'm', value: (s) => s.d },
    { label: 'Quãng đường s', unit: 'm', value: (s) => s.s },
  ],
})
