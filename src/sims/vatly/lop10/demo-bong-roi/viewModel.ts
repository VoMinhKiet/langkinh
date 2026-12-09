// SIM DEMO để thử khung engine. Sẽ xóa ở Bước 7.
import { defineSim } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { initBall, stepBall, type BallState } from './model.ts'
import { drawBall } from './view.ts'

export const demoBongRoi = defineSim<BallState>({
  id: 'demo',
  title: 'Demo: quả bóng rơi',
  mon: 'vatly',
  lop: 10,
  tomTat: 'Rơi tự do có nảy lại. Dùng để thử khung mô phỏng.',
  content,
  mode: 'time',
  params: [
    { key: 'h0', label: 'Độ cao ban đầu', unit: 'm', min: 1, max: 20, step: 0.5, default: 10 },
    { key: 'g', label: 'Gia tốc rơi tự do g', unit: 'm/s²', min: 1, max: 25, step: 0.1, default: 9.8, live: true },
    { key: 'e', label: 'Hệ số nảy', min: 0, max: 0.95, step: 0.05, default: 0.6, live: true },
  ],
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
