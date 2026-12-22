import { defineSim, type Params } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { BUOC, capNhatPin, initPin, loiKe, stepPin, type PinState } from './model.ts'
import { drawNhinGan, drawPin, drawThang, drawTrongCau, timNut } from './view.ts'

export const pinDienHoa = defineSim<PinState>({
  ...meta,
  content,
  mode: 'time',
  init: initPin,
  step: stepPin,
  capNhat: capNhatPin,
  loiKe,
  keo: {
    tim: (_s, p, d) => timNut(p, d),
    toi: (): Params => ({}),
    bam: (_s, p, ten): Params => (ten === 'cong-tac' ? { day: 1 - p.day } : { cauMuoi: 1 - p.cauMuoi }),
  },
  draw: drawPin,
  hinhPhu: [
    { ten: 'Nhìn thật gần', tenHinhChinh: 'Cả chiếc pin', buoc: [BUOC.electron], draw: drawNhinGan },
    { ten: 'Trong cầu muối', tenHinhChinh: 'Cả chiếc pin', buoc: [BUOC.cauMuoi], draw: drawTrongCau },
    { ten: 'Thang điện cực', tenHinhChinh: 'Cả chiếc pin', buoc: [BUOC.doiThanh], draw: drawThang },
  ],
  readouts: [
    { label: 'E° của cực dương', unit: 'V', digits: 3, value: (s) => s.eDuong },
    { label: 'E° của cực âm', unit: 'V', digits: 3, value: (s) => s.eAm },
    { label: 'Sức điện động E°pin', unit: 'V', digits: 3, value: (s) => s.E },
  ],
})
