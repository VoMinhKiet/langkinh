// SIM DEMO để thử khung engine. Sẽ xóa ở Bước 7.
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { initBall, stepBall, type BallState } from './model.ts'
import { drawBall } from './view.ts'

export const demoBongRoi = defineSim<BallState>({
  ...meta,
  content,
  mode: 'time',
  init: initBall,
  step: stepBall,
  draw: drawBall,
  graphs: [
    {
      title: 'Độ cao theo thời gian',
      x: (s) => s.t,
      xLabel: 't',
      xUnit: 's',
      yLabel: 'y',
      yUnit: 'm',
      series: [{ label: 'y', value: (s) => s.y }],
    },
    {
      title: 'Vận tốc theo thời gian',
      x: (s) => s.t,
      xLabel: 't',
      xUnit: 's',
      yLabel: 'v',
      yUnit: 'm/s',
      series: [{ label: 'v', value: (s) => s.v }],
    },
  ],
  readouts: [
    { label: 'Thời gian t', unit: 's', value: (s) => s.t },
    { label: 'Độ cao y', unit: 'm', value: (s) => s.y },
    { label: 'Vận tốc v', unit: 'm/s', value: (s) => s.v },
    { label: 'Số lần nảy', digits: 0, value: (s) => s.bounces },
  ],
})
