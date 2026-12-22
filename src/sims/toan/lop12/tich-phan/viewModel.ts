import { defineSim, type DiemVe, type KeoDef, type Params } from '../../../../engine/models/types.ts'
import content from './content.md?raw'
import { meta } from './meta.ts'
import { BUOC, initTuong, loiKe, MIEN, type TuongState } from './model.ts'
import { boCuc, drawDoThiF, drawDoThiS, drawLatThua, drawONho, drawTuong, timVat } from './view.ts'

/** Hoành độ dưới con trỏ. Bước Đếm ô bắt vào vạch ô để ô nào cũng nguyên bề ngang; các bước khác làm tròn 0,1. */
const hoanhDo = (d: DiemVe, chia: number) => Math.round(Math.min(MIEN.max, Math.max(MIEN.min, boCuc(d.width, d.height).x(d.x))) * chia) / chia

const keo: KeoDef<TuongState> = {
  tim: timVat,
  toi: (_s, p, ten, d): Params => {
    if (ten === 'x') return { x: hoanhDo(d, 10) }
    if (p.buoc === BUOC.tichPhan) return { [ten]: hoanhDo(d, 10) }
    // Bước Đếm ô: a luôn đứng bên trái b ít nhất một ô.
    const x = hoanhDo(d, 1)
    return ten === 'a' ? { a: Math.max(MIEN.min, Math.min(x, p.b - 1)) } : { b: Math.min(MIEN.max, Math.max(x, p.a + 1)) }
  },
}

export const tichPhan = defineSim<TuongState>({
  ...meta,
  content,
  mode: 'static',
  init: initTuong,
  loiKe,
  keo,
  draw: drawTuong,
  hinhPhu: [
    { ten: 'Ô nhỏ hơn', tenHinhChinh: 'Ô cạnh 1', buoc: [BUOC.demO], draw: drawONho, keo },
    { ten: 'Lát thừa', tenHinhChinh: 'Lát thiếu', buoc: [BUOC.latGach], draw: drawLatThua },
    { ten: 'Đồ thị S(x)', tenHinhChinh: 'Bức tường', buoc: [BUOC.quetSon], draw: drawDoThiS, keo: { tim: () => 'x', toi: (_s, _p, _ten, d): Params => ({ x: hoanhDo(d, 10) }) } },
    { ten: 'Nguyên hàm F', tenHinhChinh: 'Bức tường', buoc: [BUOC.tichPhan], draw: drawDoThiF, keo },
  ],
  readouts: [
    { label: 'F(a)', digits: 2, value: (s) => s.Fa },
    { label: 'F(b)', digits: 2, value: (s) => s.Fb },
    { label: 'Tích phân từ a đến b', digits: 2, value: (s) => s.tichPhan },
    { label: 'Diện tích tường', digits: 2, value: (s) => s.dienTich },
  ],
})
