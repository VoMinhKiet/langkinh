// Model: diện tích hình thang cong và tích phân. Thuần TS, không React/DOM.
// Nguồn: Toán 12 tập 2, Kết nối tri thức, Bài 12 "Tích phân", từ trang 12 (TODO-KIEMTRA: MKiet đối chiếu sách giấy).
//   Hình thang cong: giới hạn bởi đồ thị y = f(x) (liên tục, không âm trên [a; b]), trục hoành và hai đường thẳng x = a, x = b (a < b).
//   Diện tích hình thang cong: S = F(b) − F(a), F là một nguyên hàm của f trên [a; b].
//   HĐ2 (tr. 13): S(x) là diện tích phần từ a tới x; kẹp S(x + h) − S(x) giữa hai hình chữ nhật thì được S′(x) = f(x).
//   Tích phân từ a đến b của f(x): hiệu số F(b) − F(a). Quy ước: a = b thì bằng 0; a > b thì tích phân từ a đến b bằng số đối của tích phân từ b đến a.
// Bốn mái nhà là hàm số do bài tự chọn cho số đẹp, không lấy từ SGK.
// ĐƠN GIẢN HÓA (ghi cả trong content.md): SGK không dùng cách chia thành n cột; ở đây lát gạch chỉ để thấy bằng mắt vì sao
//   diện tích bị kẹp giữa hai tổng. Cả bốn hàm đều dương trên [0; 8] nên tích phân (với a < b) luôn bằng diện tích.
import { formatNumber } from '../../../../engine/models/ticks.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Các bước dạy, đúng thứ tự `cacBuoc` trong meta.ts. */
export const BUOC = { demO: 0, latGach: 1, quetSon: 2, tichPhan: 3 }
/** Đoạn kéo được: 0 ≤ x ≤ 8. Mái vẫn vẽ tiếp ra ngoài đoạn này. */
export const MIEN = { min: 0, max: 8 }

export interface MaiNha {
  congThuc: string
  nguyenHam: string
  f: (x: number) => number
  /** Một nguyên hàm của f, chọn sao cho F(0) = 0. */
  F: (x: number) => number
  /** Các điểm đạo hàm bằng 0 trong [0; 8], để tìm chỗ cao nhất và thấp nhất trên một đoạn. */
  cucTri: readonly number[]
}

/** Cùng thứ tự với `luaChon` của tham số `mai` trong meta.ts. */
export const CAC_MAI: readonly MaiNha[] = [
  { congThuc: 'f(x) = −0,15x² + 1,2x + 2', nguyenHam: 'F(x) = −0,05x³ + 0,6x² + 2x', f: (x) => -0.15 * x * x + 1.2 * x + 2, F: (x) => -0.05 * x ** 3 + 0.6 * x * x + 2 * x, cucTri: [4] },
  { congThuc: 'f(x) = 0,4x + 1', nguyenHam: 'F(x) = 0,2x² + x', f: (x) => 0.4 * x + 1, F: (x) => 0.2 * x * x + x, cucTri: [] },
  { congThuc: 'f(x) = 0,15x² − 1,2x + 4', nguyenHam: 'F(x) = 0,05x³ − 0,6x² + 4x', f: (x) => 0.15 * x * x - 1.2 * x + 4, F: (x) => 0.05 * x ** 3 - 0.6 * x * x + 4 * x, cucTri: [4] },
  {
    congThuc: 'f(x) = 0,08x³ − 0,96x² + 2,88x + 1',
    nguyenHam: 'F(x) = 0,02x⁴ − 0,32x³ + 1,44x² + x',
    f: (x) => 0.08 * x ** 3 - 0.96 * x * x + 2.88 * x + 1,
    F: (x) => 0.02 * x ** 4 - 0.32 * x ** 3 + 1.44 * x * x + x,
    cucTri: [2, 6],
  },
]
export const maiCua = (p: Params): MaiNha => CAC_MAI[p.mai]

/** Độ cao thấp nhất và cao nhất của mái trên đoạn [x1; x2]. */
export function bienCua(m: MaiNha, x1: number, x2: number): { min: number; max: number } {
  let min = Math.min(m.f(x1), m.f(x2))
  let max = Math.max(m.f(x1), m.f(x2))
  for (const x of m.cucTri) {
    if (x > x1 && x < x2) {
      min = Math.min(min, m.f(x))
      max = Math.max(max, m.f(x))
    }
  }
  return { min, max }
}

/** Sai số làm tròn của số thực; nhỏ hơn mọi độ chia trong bài. */
const EPS = 1e-9

export type LoaiO = 'nguyen' | 'cat'
/** Gọi `xem` cho từng ô vuông cạnh `canh` có dính vào bức tường: ô nằm trọn trong tường, hay ô bị mái hoặc hai cạnh bên cắt. */
export function duyetO(m: MaiNha, lo: number, hi: number, canh: number, xem: (x: number, y: number, loai: LoaiO) => void): void {
  for (let i = Math.floor(lo / canh + EPS); i * canh < hi - EPS; i++) {
    const x = i * canh
    const { min, max } = bienCua(m, Math.max(lo, x), Math.min(hi, x + canh))
    const du = x >= lo - EPS && x + canh <= hi + EPS
    for (let j = 0; j * canh < max - EPS; j++) xem(x, j * canh, du && min >= (j + 1) * canh - EPS ? 'nguyen' : 'cat')
  }
}
export function demO(m: MaiNha, lo: number, hi: number, canh: number): { nguyen: number; cat: number } {
  const dem = { nguyen: 0, cat: 0 }
  duyetO(m, lo, hi, canh, (_x, _y, loai) => dem[loai]++)
  return dem
}

/** Độ cao cột gạch thứ i trong n cột: `thieu` lấy chỗ mái thấp nhất trên cột, `thua` lấy chỗ cao nhất. */
export function caoCot(m: MaiNha, lo: number, hi: number, n: number, i: number, kieu: 'thieu' | 'thua'): number {
  const d = (hi - lo) / n
  const { min, max } = bienCua(m, lo + i * d, lo + (i + 1) * d)
  return kieu === 'thieu' ? min : max
}
export function tongGach(m: MaiNha, lo: number, hi: number, n: number, kieu: 'thieu' | 'thua'): number {
  let tong = 0
  for (let i = 0; i < n; i++) tong += caoCot(m, lo, hi, n, i, kieu)
  return (tong * (hi - lo)) / n
}

export interface TuongState {
  a: number
  b: number
  /** Hai cạnh bên của bức tường, trái rồi phải (a và b có thể bị đổi chỗ). */
  lo: number
  hi: number
  Fa: number
  Fb: number
  /** Tích phân từ a đến b: F(b) − F(a). */
  tichPhan: number
  /** Diện tích bức tường, không bao giờ âm. */
  dienTich: number
  thieu: number
  thua: number
  /** Chỗ cây lăn đang đứng (luôn nằm trong bức tường), độ cao mái ở đó và phần đã sơn. */
  x: number
  fx: number
  daSon: number
  /** Số ô cạnh 1 và số ô cạnh 0,5. */
  oLon: { nguyen: number; cat: number }
  oNho: { nguyen: number; cat: number }
}

export function initTuong(p: Params): TuongState {
  const m = maiCua(p)
  const lo = Math.min(p.a, p.b)
  const hi = Math.max(p.a, p.b)
  const x = Math.min(hi, Math.max(lo, p.x))
  const [Fa, Fb] = [m.F(p.a), m.F(p.b)]
  return {
    a: p.a,
    b: p.b,
    lo,
    hi,
    Fa,
    Fb,
    tichPhan: Fb - Fa,
    dienTich: Math.abs(Fb - Fa),
    thieu: tongGach(m, lo, hi, p.n, 'thieu'),
    thua: tongGach(m, lo, hi, p.n, 'thua'),
    x,
    fx: m.f(x),
    daSon: m.F(x) - m.F(lo),
    oLon: demO(m, lo, hi, 1),
    oNho: demO(m, lo, hi, 0.5),
  }
}

const so = (v: number) => formatNumber(v)
/** Dấu đứng trước một số đã viết gọn hai chữ số: "=" nếu viết vậy là đúng hẳn, "≈" nếu đã làm tròn. */
export const dau = (...v: number[]): '=' | '≈' => (v.every((x) => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6) ? '=' : '≈')

/** Bề rộng dải sơn thêm ở bước Quét sơn. */
export const DAI_THEM = 0.1

export function loiKe(s: TuongState, p: Params): LoiKe {
  if (p.buoc === BUOC.demO) {
    if (s.lo === s.hi) return { nhan: 'Tường mất rồi', chu: 'Hai cạnh a và b trùng nhau nên bức tường không còn bề rộng.' }
    if (s.a > s.b) return { nhan: 'Đổi chỗ', chu: 'Cạnh a đang ở bên phải cạnh b. Kéo a về bên trái để đếm tiếp nhé.' }
    const { nguyen, cat } = s.oLon
    return { nhan: 'Đếm được', chu: `Hình thang cong này có ${nguyen} ô nguyên, ${cat} ô bị cắt. Diện tích nằm giữa ${nguyen} và ${nguyen + cat}.` }
  }
  if (p.buoc === BUOC.latGach) {
    const hieu = s.thua - s.thieu
    const haiSo = `lát thiếu ${so(s.thieu)}, lát thừa ${so(s.thua)}`
    if (hieu > 1.5) return { nhan: `${p.n} cột gạch`, chu: `Còn lệch nhiều: ${haiSo}. Diện tích thật nằm giữa hai số này.` }
    if (hieu > 0.3) return { nhan: `${p.n} cột gạch`, chu: `Chỗ hở nhỏ dần: ${haiSo}. Diện tích thật bị kẹp ở giữa.` }
    return { nhan: 'Rất sát', chu: `${p.n} cột: ${haiSo}. Cả hai cùng tiến về ${so(s.dienTich)}.` }
  }
  if (p.buoc === BUOC.quetSon) {
    if (s.x === s.lo) return { nhan: 'Chưa sơn', chu: 'Cây lăn đang ở mép trái nên diện tích đã sơn bằng 0. Kéo bạn thợ sang phải.' }
    if (s.x === s.hi) return { nhan: 'Sơn xong', chu: `Cả bức tường ${dau(s.dienTich) === '=' ? 'là' : 'khoảng'} ${so(s.dienTich)}. Số này là tích phân của f(x) từ ${so(s.a)} đến ${so(s.b)}.` }
    return { nhan: 'Đang sơn', chu: `Đã sơn ${so(s.daSon)}. Chỗ này tường cao ${so(s.fx)}, lăn thêm ${so(DAI_THEM)} thì sơn thêm gần ${so(s.fx * DAI_THEM)}.` }
  }
  if (s.a === s.b) return { nhan: 'Bằng 0', chu: 'Hai cận bằng nhau nên bức tường không có bề rộng. Tích phân bằng 0.' }
  if (s.a > s.b) return { nhan: 'Đổi dấu', chu: `Cận dưới lớn hơn cận trên nên tích phân mang dấu trừ. Diện tích tường vẫn là ${so(s.dienTich)}.` }
  return { nhan: 'Tích phân', chu: `Lấy nguyên hàm F ở cận trên trừ F ở cận dưới. Kết quả ${so(s.tichPhan)} đúng bằng diện tích tường.` }
}

/** Chữ trên hình. */
export function nhanTrenHinh(s: TuongState, p: Params) {
  const m = maiCua(p)
  const [a, b] = [so(s.a), so(s.b)]
  return {
    nhacKeo: '← Kéo a, b →',
    a: `a = ${a}`,
    b: `b = ${b}`,
    x: `x = ${so(s.x)}`,
    cao: `cao ${so(s.fx)}`,
    oLon: `Ô nguyên: ${s.oLon.nguyen}`,
    oNho: `Ô nguyên: ${s.oNho.nguyen} × 0,25 = ${so(s.oNho.nguyen * 0.25)}`,
    oNhoCat: `Cả ô bị cắt: ${so((s.oNho.nguyen + s.oNho.cat) * 0.25)}`,
    thieu: `Lát thiếu: ${so(s.thieu)}`,
    thua: `Lát thừa: ${so(s.thua)}`,
    daSon: `Đã sơn: ${so(s.daSon)}`,
    congThuc: m.congThuc,
    nguyenHam: m.nguyenHam,
    canDuoi: a,
    canTren: b,
    sauDauTichPhan: `f(x)dx = F(${b}) − F(${a}) ${dau(s.tichPhan)} ${so(s.tichPhan)}`,
    Fa: `F(${a}) ${dau(s.Fa)} ${so(s.Fa)}`,
    Fb: `F(${b}) ${dau(s.Fb)} ${so(s.Fb)}`,
    hieu: `F(${b}) − F(${a})`,
    S: `S(${so(s.x)}) ${dau(s.daSon)} ${so(s.daSon)}`,
    doDocS: `S′(${so(s.x)}) = f(${so(s.x)}) ${dau(s.fx)} ${so(s.fx)}`,
  }
}
