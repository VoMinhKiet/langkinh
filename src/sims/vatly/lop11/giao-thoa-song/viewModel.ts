import { defineSim, type Params } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { capNhatSong, initSong, loiKe, stepSong, type SongState } from './model.ts'
import { boCuc, drawGiaoThoa, drawNhinNgang, timPhaoNgang, timVat } from './view.ts'

export const giaoThoaSong = defineSim<SongState>({
  ...meta,
  content,
  mode: 'time',
  init: initSong,
  step: stepSong,
  capNhat: capNhatSong,
  loiKe,
  keo: {
    tim: (_s, p, d) => timVat(p, d),
    toi: (_s, _p, ten, d): Params => {
      const b = boCuc(d.width, d.height)
      if (ten === 'vit') return { kc: 2 * Math.abs(b.x(d.x)) }
      return { xP: b.x(d.x), yP: b.y(d.y) }
    },
  },
  draw: drawGiaoThoa,
  hinhPhu: [
    {
      ten: 'Nhìn ngang',
      tenHinhChinh: 'Nhìn từ trên',
      draw: drawNhinNgang,
      keo: {
        tim: (_s, p, d) => timPhaoNgang(p, d),
        toi: (_s, _p, _ten, d): Params => ({ xP: boCuc(d.width, d.height).x(d.x) }),
      },
    },
  ],
  graphs: [
    {
      title: 'Hai sóng tại phao cộng lại thế nào?',
      x: (s) => s.t,
      xLabel: 't',
      xUnit: 's',
      yLabel: 'Li độ (số lần A)',
      series: [
        { label: 'Phao (tổng)', value: (s) => s.u, mau: 'red' },
        { label: 'Sóng từ S₁', value: (s) => s.u1, mau: 'blue' },
        { label: 'Sóng từ S₂', value: (s) => s.u2, mau: 'green' },
      ],
    },
  ],
  readouts: [
    { label: 'Đường đi d₁', unit: 'cm', digits: 1, value: (s) => s.d1 },
    { label: 'Đường đi d₂', unit: 'cm', digits: 1, value: (s) => s.d2 },
    { label: 'Hiệu d₂ − d₁', unit: 'cm', digits: 1, value: (s) => s.d2 - s.d1 },
    { label: '(d₂ − d₁) : λ', digits: 2, value: (s) => s.hieuTheoSong },
  ],
})
