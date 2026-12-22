import { defineSim, type Params } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { BUOC, daXong, initTocDo, loiKe, SO_MANH, stepTocDo, tocDoTrungBinh, type TocDoState } from './model.ts'
import { drawHopSo, drawTocDo, drawVaChamNho, drawMatNgoai, nhietDoTai, timCoc } from './view.ts'

export const tocDoPhanUng = defineSim<TocDoState>({
  ...meta,
  content,
  mode: 'time',
  fixedDt: 1 / 60,
  init: initTocDo,
  step: stepTocDo,
  xong: daXong,
  loiKe,
  keo: {
    tim: timCoc,
    toi: (_s, _p, ten, d): Params => (ten === 'nhietKe' ? { nhietDo: nhietDoTai(d) } : {}),
    // Bấm vào cốc bên phải để bẻ nhỏ dần, hết thì quay lại nguyên viên.
    bam: (_s, p, ten): Params => (ten === 'coc' ? { nghien: (p.nghien + 1) % SO_MANH.length } : {}),
  },
  draw: drawTocDo,
  hinhPhu: [
    { ten: 'Nhìn thật gần', tenHinhChinh: 'Hai cốc nước', buoc: [BUOC.nongLanh], draw: drawVaChamNho },
    { ten: 'Đếm mặt ngoài', tenHinhChinh: 'Hai cốc nước', buoc: [BUOC.beNho], draw: drawMatNgoai },
    { ten: 'Hộp để so', tenHinhChinh: 'Hộp của bạn', buoc: [BUOC.vaCham, BUOC.nongDo], draw: drawHopSo },
  ],
  graphs: [
    {
      title: 'Số hạt theo thời gian',
      x: (s) => s.t,
      xLabel: 't',
      xUnit: 's',
      yLabel: 'Số hạt',
      series: [
        { label: 'A', value: (s) => s.hop.nA, mau: 'blue' },
        { label: 'B', value: (s) => s.hop.nB, mau: 'red' },
        { label: 'C (sản phẩm)', value: (s) => s.hop.nC, mau: 'green' },
      ],
    },
  ],
  readouts: [
    { label: 'Thời gian t', unit: 's', digits: 1, value: (s) => s.t },
    { label: 'Va chạm A–B', digits: 0, value: (s) => s.hop.vaCham },
    { label: 'Va chạm hiệu quả', digits: 0, value: (s) => s.hop.hieuQua },
    { label: 'Tốc độ trung bình', unit: 'hạt C/s', digits: 1, value: (s) => tocDoTrungBinh(s.hop) },
  ],
})
