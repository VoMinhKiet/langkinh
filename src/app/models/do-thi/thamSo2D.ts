// Model: với mỗi phương trình trong mặt phẳng, tham số nào làm gì với hình, và kéo điểm nắm thì tham số đổi ra sao.
import type { DiemNam, GiaTri } from './kieu.ts'
import { doiCao, lam, so } from './so.ts'

/** Kéo tới chỗ không hợp lệ thì giữ nguyên tham số. */
const THOI: GiaTri = {}
type Loi = (p: GiaTri) => string
export interface ThemPhang {
  nghia: Record<string, Loi>
  nam: (p: GiaTri) => DiemNam[]
}
const theoDau = (k: string, duong: string, am: string, khong: string): Loi => (p) => (p[k] > 0 ? duong : p[k] < 0 ? am : khong)
const catOy = (k: string): Loi => (p) => `${k} là chỗ cắt trục Oy: (0; ${so(p[k])}).`
const coSo: Loi = (p) => (p.a > 1 ? 'a > 1: hàm số đồng biến.' : p.a > 0 && p.a < 1 ? '0 < a < 1: hàm số nghịch biến.' : 'Cơ số phải dương và khác 1.')
const phapTuyen: Loi = () => 'a và b là tọa độ của vectơ pháp tuyến.'
const SONG: Record<string, Loi> = {
  a: (p) => `Biên độ là |a| = ${so(Math.abs(p.a))}.`,
  b: (p) => (p.b ? `Chu kì là 2π/|b| ≈ ${so((2 * Math.PI) / Math.abs(p.b))}. |b| càng lớn, sóng càng dày.` : 'b = 0: không còn sóng.'),
  c: () => 'c đẩy sóng sang trái hoặc sang phải.',
  d: (p) => doiCao('d', 'cả sóng', p.d),
}
/** Hai điểm nắm của sóng: đỉnh (biên độ) và chỗ qua đường giữa (độ cao). `dinh`, `giua` là pha tại hai điểm đó. */
const namSong = (dinh: number, giua: number) => (p: GiaTri): DiemNam[] =>
  p.b
    ? [
        { x: (dinh - p.c) / p.b, y: p.a + p.d, dung: true, keo: (_x, y, q) => ({ a: y - q.d }) },
        { x: (giua - p.c) / p.b, y: p.d, dung: true, keo: (_x, y) => ({ d: y }) },
      ]
    : []
/** Hệ số của parabol có đỉnh (x, y) và hệ số a. */
const parabolDinh = (a: number, x: number, y: number): GiaTri => ({ a, b: -2 * a * x, c: y + a * x * x })
const dinhCua = (p: GiaTri): [number, number] => [-p.b / (2 * p.a), p.c - (p.b * p.b) / (4 * p.a)]

export const THEM_PHANG: Record<string, ThemPhang> = {
  thang: {
    nghia: { a: theoDau('a', 'a > 0: đường thẳng đi lên từ trái sang phải.', 'a < 0: đường thẳng đi xuống từ trái sang phải.', 'a = 0: đường thẳng nằm ngang.'), b: catOy('b') },
    nam: (p) => [
      { x: 0, y: p.b, keo: (_x, y) => ({ b: y }) },
      { x: 2, y: 2 * p.a + p.b, keo: (_x, y, q) => ({ a: (y - q.b) / 2 }) },
    ],
  },
  parabol: {
    nghia: {
      a: theoDau('a', 'a > 0: bề lõm quay lên. |a| càng lớn, parabol càng hẹp.', 'a < 0: bề lõm quay xuống. |a| càng lớn, parabol càng hẹp.', 'a = 0: chỉ còn đường thẳng.'),
      b: (p) => (p.a ? `b cùng a quyết định trục đối xứng: x = −b/(2a) = ${so(-p.b / (2 * p.a))}.` : 'b là hệ số góc của đường thẳng.'),
      c: catOy('c'),
    },
    nam: (p) => {
      if (!lam(p.a)) return [{ x: 0, y: p.c, keo: (_x, y) => ({ c: y }) }]
      const [X, Y] = dinhCua(p)
      return [
        { x: X, y: Y, keo: (x, y, q) => parabolDinh(q.a, x, y) },
        {
          x: X + 1, y: Y + p.a, buoc: 0.5,
          keo: (_x, y, q) => {
            const [x0, y0] = dinhCua(q)
            return lam(y - y0) ? parabolDinh(y - y0, x0, y0) : THOI
          },
        },
      ]
    },
  },
  bacba: {
    nghia: {
      a: theoDau('a', 'a > 0: đầu bên phải đi lên.', 'a < 0: đầu bên phải đi xuống.', 'a = 0: không còn là bậc ba.'),
      b: (p) => (p.a ? `b và a cho tâm đối xứng tại x = −b/(3a) = ${so(-p.b / (3 * p.a))}.` : 'b là hệ số của x².'),
      c: (p) => `c là độ dốc tại x = 0, hiện bằng ${so(p.c)}.`,
      d: catOy('d'),
    },
    nam: (p) => [{ x: 0, y: p.d, keo: (_x, y) => ({ d: y }) }],
  },
  bacbon: {
    nghia: {
      a: theoDau('a', 'a > 0: hai đầu đi lên.', 'a < 0: hai đầu đi xuống.', 'a = 0: không còn là bậc bốn.'),
      b: (p) => (!p.a ? 'b là hệ số của x².' : p.a * p.b < 0 ? 'a và b trái dấu: có ba cực trị.' : 'a và b không trái dấu: có một cực trị.'),
      c: catOy('c'),
    },
    nam: (p) => [{ x: 0, y: p.c, keo: (_x, y) => ({ c: y }) }],
  },
  phanthuc: {
    nghia: {
      a: (p) => (p.c ? `a/c cho tiệm cận ngang: y = ${so(p.a / p.c)}.` : 'a là hệ số của x ở tử.'),
      b: (p) => (p.d ? `b/d cho chỗ cắt Oy: (0; ${so(p.b / p.d)}).` : 'b là số hạng tự do ở tử.'),
      c: () => 'c = 0 thì mất tiệm cận đứng.',
      d: (p) => (p.c ? `−d/c cho tiệm cận đứng: x = ${so(-p.d / p.c)}.` : 'd là số hạng tự do ở mẫu.'),
    },
    // Kéo tâm đối xứng: dời cả đồ thị, giữ nguyên độ cong K.
    nam: (p) =>
      p.c
        ? [{
            x: -p.d / p.c, y: p.a / p.c,
            keo: (x, y, q) => {
              const K = (q.b * q.c - q.a * q.d) / (q.c * q.c)
              const a = y * q.c
              const d = -x * q.c
              return { a, d, b: K * q.c + (a * d) / q.c }
            },
          }]
        : [],
  },
  can: {
    nghia: { a: theoDau('a', 'a > 0: đồ thị đi lên.', 'a < 0: đồ thị đi xuống.', 'a = 0: nằm ngang.'), b: (p) => `Đồ thị bắt đầu từ x = ${so(p.b)}.`, c: (p) => doiCao('c', 'cả đồ thị', p.c) },
    nam: (p) => [
      { x: p.b, y: p.c, keo: (x, y) => ({ b: x, c: y }) },
      { x: p.b + 4, y: p.c + 2 * p.a, keo: (_x, y, q) => ({ a: (y - q.c) / 2 }) },
    ],
  },
  tri: {
    nghia: { a: theoDau('a', 'a > 0: chữ V ngửa.', 'a < 0: chữ V úp.', 'a = 0: nằm ngang.'), b: (p) => `Đỉnh nằm ở x = ${so(p.b)}.`, c: (p) => `Đỉnh nằm ở độ cao y = ${so(p.c)}.` },
    nam: (p) => [
      { x: p.b, y: p.c, keo: (x, y) => ({ b: x, c: y }) },
      { x: p.b + 1, y: p.c + p.a, keo: (_x, y, q) => ({ a: y - q.c }) },
    ],
  },
  sin: { nghia: SONG, nam: namSong(Math.PI / 2, 0) },
  cos: { nghia: SONG, nam: namSong(0, Math.PI / 2) },
  tan: {
    nghia: { a: (p) => (p.a * p.b > 0 ? 'a và b cùng dấu: mỗi nhánh đi lên.' : p.a * p.b < 0 ? 'a và b trái dấu: mỗi nhánh đi xuống.' : 'Hệ số bằng 0: trùng trục Ox.'), b: () => '|b| càng lớn, các nhánh càng sát nhau.' },
    nam: () => [],
  },
  mu: { nghia: { a: coSo }, nam: (p) => [{ x: 1, y: p.a, keo: (_x, y) => (y > 0 && lam(y - 1) ? { a: y } : THOI) }] },
  log: { nghia: { a: coSo }, nam: (p) => [{ x: p.a, y: 1, keo: (x) => (x > 0 && lam(x - 1) ? { a: x } : THOI) }] },
  tongquat: {
    nghia: { a: phapTuyen, b: phapTuyen, c: (p) => (lam(p.c) ? 'Đổi c thì đường thẳng dời song song với chính nó.' : 'c = 0: đường thẳng đi qua gốc O.') },
    nam: (p) =>
      lam(p.b) ? [{ x: 0, y: -p.c / p.b, keo: (_x, y, q) => ({ c: -q.b * y }) }] : lam(p.a) ? [{ x: -p.c / p.a, y: 0, keo: (x, _y, q) => ({ c: -q.a * x }) }] : [],
  },
  tron: {
    nghia: { a: (p) => `Hoành độ của tâm I là ${so(p.a)}.`, b: (p) => `Tung độ của tâm I là ${so(p.b)}.`, R: (p) => `Bán kính bằng ${so(p.R)}. Vế phải là R² = ${so(p.R * p.R)}.` },
    nam: (p) => [
      { x: p.a, y: p.b, keo: (x, y) => ({ a: x, b: y }) },
      { x: p.a + p.R, y: p.b, keo: (x, _y, q) => (x - q.a > 0 ? { R: x - q.a } : THOI) },
    ],
  },
  elip: {
    nghia: { a: (p) => `Elip cắt Ox tại x = ±${so(p.a)}.`, b: (p) => `Elip cắt Oy tại y = ±${so(p.b)}.` },
    nam: (p) => [
      { x: p.a, y: 0, keo: (x) => (x > 0 ? { a: x } : THOI) },
      { x: 0, y: p.b, keo: (_x, y) => (y > 0 ? { b: y } : THOI) },
    ],
  },
  hypebol: {
    nghia: { a: (p) => `Hai đỉnh nằm ở x = ±${so(p.a)}.`, b: (p) => `b/a là độ dốc của hai tiệm cận: ${so(p.b / p.a)}.` },
    nam: (p) => [{ x: p.a, y: 0, keo: (x) => (x > 0 ? { a: x } : THOI) }],
  },
  pchinhtac: {
    nghia: { p: (p) => `p là khoảng cách từ tiêu điểm F tới đường chuẩn, bằng ${so(p.p)}.` },
    nam: (p) => [{ x: p.p / 2, y: 0, buoc: 0.25, keo: (x) => (x > 0 ? { p: 2 * x } : THOI) }],
  },
}
