import { defineSim, type Params } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { BUOC, capNhatParabol, daXong, initParabol, loiKe, type ParabolState } from './model.ts'
import { drawBienThien, drawDoThi, drawSan, toaDo, timVat } from './view.ts'

const tron = (v: number, chia: number) => Math.round(v * chia) / chia
const kep = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

export const hamSoBacHai = defineSim<ParabolState>({
  ...meta,
  content,
  mode: 'time',
  fixedDt: 1 / 60,
  init: initParabol,
  step: (s, dt) => { s.t += dt },
  xong: daXong,
  capNhat: capNhatParabol,
  loiKe,
  keo: {
    tim: timVat,
    toi: (s, p, ten, d): Params => {
      const [x, y] = toaDo(s, p, d)
      if (p.buoc === BUOC.nem) return { dinhX: kep(tron(x, 10), 1.5, 3.5), dinhY: kep(tron(y, 10), 2.2, 6) }
      if (p.buoc === BUOC.doiXung) return { d: kep(tron(Math.abs(x - s.xI), 10), 0, Math.min(3, s.xI)) }
      if (ten === 'M') return { x0: kep(tron(x, 2), -100, 100) }
      // Kéo đỉnh ở bước Đồ thị: giữ nguyên a, tính lại b và c để đỉnh nằm dưới con trỏ.
      const [xI, yI] = [tron(x, 2), tron(y, 2)]
      return { b: kep(tron(-2 * s.a * xI, 100), -100, 100), c: kep(tron(yI + s.a * xI * xI, 100), -100, 100) }
    },
  },
  draw: (ctx, s, p, view) => (p.buoc === BUOC.doThi ? drawDoThi : drawSan)(ctx, s, p, view),
  hinhPhu: [
    { ten: 'Cả parabol', tenHinhChinh: 'Sân bóng', buoc: [BUOC.nem, BUOC.doiXung, BUOC.heSo], draw: drawDoThi },
    { ten: 'Bảng biến thiên', tenHinhChinh: 'Đồ thị', buoc: [BUOC.doThi], draw: drawBienThien },
  ],
  readouts: [
    { label: 'Biệt thức Δ', value: (s) => s.delta },
    { label: 'Hoành độ đỉnh I', value: (s) => s.xI },
    { label: 'Tung độ đỉnh I', value: (s) => s.yI },
    { label: 'Tung độ điểm M', value: (s) => s.yM },
  ],
})
