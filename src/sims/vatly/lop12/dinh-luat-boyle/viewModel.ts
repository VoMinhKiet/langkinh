import { defineSim, type Params } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { BUOC, capNhatBoyle, initBoyle, loiKe, stepBoyle, type BoyleState } from './model.ts'
import { drawDoThiPV, drawLucDau, drawOngTiem, theTichTai, theTichTrenDoThi, timPit } from './view.ts'

export const dinhLuatBoyle = defineSim<BoyleState>({
  ...meta,
  content,
  mode: 'time',
  init: initBoyle,
  step: stepBoyle,
  capNhat: capNhatBoyle,
  loiKe,
  keo: {
    tim: (s, _p, d) => timPit(s, d),
    toi: (_s, _p, ten, d): Params => ({ V: theTichTai(d, ten) }),
  },
  draw: drawOngTiem,
  hinhPhu: [
    { ten: 'Lúc chưa kéo', tenHinhChinh: 'Bây giờ', buoc: [BUOC.nenKhi, BUOC.hatKhi], draw: drawLucDau },
    {
      ten: 'Đồ thị p–V',
      tenHinhChinh: 'Ống tiêm',
      buoc: [BUOC.ghiSo, BUOC.nhietDo],
      draw: drawDoThiPV,
      keo: { tim: () => 'V', toi: (_s, _p, _ten, d): Params => ({ V: theTichTrenDoThi(d) }) },
    },
  ],
  readouts: [
    { label: 'Thể tích V', unit: 'cm³', digits: 1, value: (s) => s.ong.V },
    { label: 'Áp suất p', unit: 'bar', digits: 2, value: (s) => s.ong.p },
    { label: 'Tích p × V', unit: 'bar·cm³', digits: 1, value: (s) => s.ong.p * s.ong.V },
    { label: 'Nhiệt độ T', unit: 'K', digits: 0, value: (s) => s.nhietDo + 273 },
  ],
})
