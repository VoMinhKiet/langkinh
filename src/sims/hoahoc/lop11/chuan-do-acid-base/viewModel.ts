import { defineSim, type Params } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { BUOC, capNhatChuanDo, initChuanDo, KHOA, loiKe, stepChuanDo, type ChuanDoState } from './model.ts'
import { drawChuanDo, drawDoThiPH, drawNhinGan, timKhoa } from './view.ts'

export const chuanDoAcidBase = defineSim<ChuanDoState>({
  ...meta,
  content,
  mode: 'time',
  init: initChuanDo,
  step: stepChuanDo,
  capNhat: capNhatChuanDo,
  loiKe,
  keo: {
    tim: (_s, p, d) => timKhoa(p, d),
    toi: () => ({}),
    bam: (_s, p): Params => ({ khoa: p.khoa === KHOA.dong ? KHOA.tungGiot : KHOA.dong }),
  },
  draw: drawChuanDo,
  hinhPhu: [
    { ten: 'Nhìn thật gần', tenHinhChinh: 'Dụng cụ', buoc: [BUOC.nhoGiot, BUOC.dongKhoa], draw: drawNhinGan },
    { ten: 'Đồ thị pH', tenHinhChinh: 'Dụng cụ', buoc: [BUOC.thuocPH, BUOC.tinh], draw: drawDoThiPH },
  ],
  readouts: [
    { label: 'NaOH đã dùng', unit: 'mL', digits: 2, value: (s) => s.V },
    { label: 'pH dung dịch', digits: 1, value: (s) => s.pH },
  ],
})
