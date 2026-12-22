import { defineSim, type Params } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { BUOC, capNhatCay, initCay, loiKe, stepCay, type CayState } from './model.ts'
import { drawCay, drawDuongCong, drawTrongLa, nangTai, timMatTroi } from './view.ts'

export const quangHopThucVat = defineSim<CayState>({
  ...meta,
  content,
  mode: 'time',
  init: initCay,
  step: stepCay,
  capNhat: capNhatCay,
  loiKe,
  keo: {
    tim: (_s, p, d) => timMatTroi(p, d),
    toi: (_s, _p, _ten, d): Params => ({ nang: nangTai(d) }),
  },
  draw: drawCay,
  hinhPhu: [
    { ten: 'Trong lục lạp', tenHinhChinh: 'Cả cây', buoc: [BUOC.cayAnGi], draw: drawTrongLa },
    { ten: 'Đồ thị', tenHinhChinh: 'Cả cây', buoc: [BUOC.nang, BUOC.co2, BUOC.nhietDo], draw: drawDuongCong },
  ],
  readouts: [
    { label: 'Cường độ quang hợp', unit: '%', digits: 0, value: (s) => s.quangHop },
    { label: 'O₂ nhả ra (đã trừ hô hấp)', unit: '%', digits: 0, value: (s) => s.o2Nha },
    { label: 'Đường glucose đã làm', unit: 'phân tử', digits: 0, value: (s) => s.duong },
  ],
})
