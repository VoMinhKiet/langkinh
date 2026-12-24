// Model: các công cụ trên đồ thị phẳng: kéo điểm nắm, tiếp tuyến, diện tích hình phẳng, bảng giá trị.
import type { DiemNam, Dong, GiaTri, HamSo, PTPhang } from './kieu.ts'
import { chiaDoi, lam, lamTron, so, td, tong } from './so.ts'

/** Tham số mới khi kéo điểm nắm `h` tới (x, y): đưa về nấc tròn, tham số phải dương thì không cho xuống tới 0. */
export function keoNam(pt: PTPhang, h: DiemNam, x: number, y: number, p: GiaTri): GiaTri {
  const b = h.buoc ?? pt.ts[0].buoc
  const nac = (v: number) => Math.round(v / b) * b
  const ra = { ...p }
  for (const [k, v] of Object.entries(h.keo(h.dung ? x : nac(x), nac(y), p))) {
    const t = pt.ts.find((s) => s.k === k)
    if (!t || !Number.isFinite(v) || Math.abs(v) > 200) return p
    ra[k] = lam(Number((t.min > 0 ? Math.max(Math.min(t.min, t.buoc), v) : v).toFixed(6)))
  }
  return ra
}

/** Đạo hàm bằng số. Hai phía lệch nhau (chỗ gãy, chỗ đứt) thì trả NaN. */
function daoHam(f: HamSo, x: number): number {
  const h = 1e-4
  const a = f(x)
  const trai = (a - f(x - h)) / h
  const phai = (f(x + h) - a) / h
  return Number.isFinite(trai + phai) && Math.abs(trai - phai) < 0.05 * (1 + Math.abs(trai)) ? (f(x + h) - f(x - h)) / (2 * h) : NaN
}
export interface TiepTuyen {
  y0?: number
  /** Tiếp tuyến y = kx + m. */
  k?: number
  m?: number
  dong: Dong[]
  loi: string
}
/** Tiếp tuyến của đồ thị hàm số tại x0. */
export function tiepTuyen(f: HamSo, x0: number): TiepTuyen {
  const y0 = f(x0)
  if (!Number.isFinite(y0)) return { dong: [], loi: `Hàm số không xác định tại x = ${so(x0)}.` }
  const k = lamTron(daoHam(f, x0))
  if (!Number.isFinite(k)) return { y0, dong: [], loi: 'Tại điểm này đồ thị không có tiếp tuyến với hệ số góc xác định.' }
  const m = y0 - k * x0
  const hai = (v: number) => lam(Number(v.toFixed(2)))
  const dung = [k, m].every((v) => Math.abs(v - hai(v)) < 1e-5)
  return {
    y0, k, m,
    dong: [['Tiếp điểm', td(x0, y0)], ["Hệ số góc y'", (dung ? '' : '≈ ') + so(k)], ['Tiếp tuyến', `y ${dung ? '=' : '≈'} ${tong([[hai(k), 'x'], [hai(m), '']])}`]],
    loi: k > 0 ? 'Hệ số góc dương: tại đây đồ thị đang đi lên.' : k < 0 ? 'Hệ số góc âm: tại đây đồ thị đang đi xuống.' : 'Hệ số góc bằng 0: tiếp tuyến nằm ngang.',
  }
}

export interface DienTich {
  /** Không tính được: chỉ có lời báo, không tô miền. */
  hong: boolean
  dong: Dong[]
  loi: string
}
/** Tích phân và diện tích trên đoạn giữa hai cận, bằng công thức Simpson. `g` là hàm thứ hai, không có thì là trục Ox. `dut`: các tiệm cận đứng. */
export function dienTich(f: HamSo, can1: number, can2: number, g?: HamSo, dut: readonly number[] = []): DienTich {
  const hong = (loi: string): DienTich => ({ hong: true, dong: [], loi })
  const a = Math.min(can1, can2)
  const b = Math.max(can1, can2)
  if (a === b) return hong('Hai cận bằng nhau nên chưa có miền nào.')
  const h = (x: number) => f(x) - (g ? g(x) : 0)
  const N = 4000
  const d = (b - a) / N
  const x = (i: number) => (i === N ? b : a + i * d)
  if (dut.some((c) => c >= a && c <= b)) return hong('Trong đoạn này có tiệm cận đứng nên không tính được diện tích.')
  for (let i = 0; i <= N; i++) if (!Number.isFinite(h(x(i)))) return hong('Hàm số không xác định trên cả đoạn này. Hãy dời hai cận.')
  // Tách ở những chỗ đổi dấu, để diện tích cộng từng phần còn tích phân thì bù trừ.
  const moc = [a]
  for (let i = 0; i < N; i++) {
    if (h(x(i)) * h(x(i + 1)) < 0) moc.push(chiaDoi(h, x(i), x(i + 1)))
    else if (i && h(x(i)) === 0) moc.push(x(i))
  }
  moc.push(b)
  let I = 0
  let S = 0
  for (let i = 0; i + 1 < moc.length; i++) {
    const [u, v] = [moc[i], moc[i + 1]]
    if (v - u < 1e-9) continue
    const n = 400
    const e = (v - u) / n
    let s = h(u) + h(v)
    for (let j = 1; j < n; j++) s += h(u + j * e) * (j % 2 ? 4 : 2)
    s = (s * e) / 3
    I += s
    S += Math.abs(s)
  }
  const viet = (v: number) => {
    const t = lamTron(v)
    return (Math.abs(t - Number(t.toFixed(2))) > 1e-5 ? '≈\u00a0' : '') + so(t)
  }
  return {
    hong: false,
    dong: [['Diện tích', viet(S)], ...(g ? [] : [['Tích phân', viet(I)] as const])],
    loi: g || Math.abs(S - I) < 1e-6 ? '' : 'Phần nằm dưới Ox làm tích phân bớt đi, còn diện tích thì luôn cộng vào.',
  }
}

export const SO_COT = 7
/** Các giá trị x của bảng giá trị. */
export const cotX = (tu: number, buoc: number): number[] => Array.from({ length: SO_COT }, (_, i) => lam(Number((tu + i * buoc).toFixed(9))))
/** Chữ trong một ô của bảng giá trị. */
export const oGiaTri = (y: number): string => (Number.isFinite(y) && Math.abs(y) < 1e12 ? so(y) : 'không có')
