// Model: các hình trong không gian Oxyz, vị trí tương đối của hai hình và tên mặt cắt.
// Mặt phẳng, mặt cầu, đường thẳng theo SGK Toán 12 Kết nối tri thức (TODO-KIEMTRA: chưa ghi số trang). Các mặt cong còn lại là phần xem thêm.
import type { Diem3, DoThiKhoi, Dong, GiaTri, MatCong, PTKhoi } from './kieu.ts'
import { o, thamSo as T } from './phang.ts'
import { chiaDoi, doiCao, lam, lech, so, td3, tong, xap } from './so.ts'

const VONG = 2 * Math.PI
/** Mặt z = f(x, y) trên cả nền [-R, R]². */
export const matNen = (f: (x: number, y: number) => number) => (R: number): MatCong[] => [{ f: (u, v) => [u, v, f(u, v)], u: [-R, R], v: [-R, R], nu: 48, nv: 48, bu: 4, bv: 4 }]
const rong = (bao: string): DoThiKhoi => ({ rong: true, dong: [], bao })
const doCao = (a: number): Dong => ['Độ cao', `từ ${so(-Math.abs(a))} đến ${so(Math.abs(a))}`]
const TOA_DO = 'Hình học tọa độ lớp 12'
const CONG = 'Mặt cong'
const XOAY = 'Mặt tròn xoay'
const phapTuyen = (k: string) => () => `Tọa độ ${k} của vectơ pháp tuyến. Mặt phẳng nghiêng theo.`
const chiPhuong = (k: string) => () => `Tọa độ ${k} của vectơ chỉ phương.`

export const PT_KHOI: readonly PTKhoi[] = [
  {
    nhom: TOA_DO, ten: 'Mặt phẳng', id: 'matphang', ct: [o('a'), 'x + ', o('b'), 'y + ', o('c'), 'z + ', o('d'), ' = 0'], ts: [T('a', 1), T('b', 1), T('c', 2), T('d', -2, -10, 10)],
    viet: (p) => tong([[p.a, 'x'], [p.b, 'y'], [p.c, 'z'], [p.d, '']]) + ' = 0',
    nghia: { a: phapTuyen('x'), b: phapTuyen('y'), c: phapTuyen('z'), d: (p) => (lam(p.d) ? 'Đổi d thì mặt phẳng dời song song với chính nó.' : 'd = 0: mặt phẳng đi qua gốc O.') },
    tinh: (p) => {
      const n: Diem3 = [p.a, p.b, p.c]
      const d2 = p.a ** 2 + p.b ** 2 + p.c ** 2
      if (!lam(d2)) return rong('a, b, c cùng bằng 0 nên đây không phải phương trình mặt phẳng.')
      // Rút tọa độ có hệ số lớn nhất theo hai tọa độ kia, để mặt đứng hay nằm đều vẽ được.
      const w = [0, 1, 2].reduce((m, i) => (Math.abs(n[i]) > Math.abs(n[m]) ? i : m), 2)
      const u = (w + 1) % 3
      const v = (w + 2) % 3
      const f = (s: number, t: number): Diem3 => {
        const q: [number, number, number] = [0, 0, 0]
        q[u] = s
        q[v] = t
        q[w] = -(n[u] * s + n[v] * t + p.d) / n[w]
        return q
      }
      const dai = Math.sqrt(d2)
      return {
        mat: (R) => [{ f, u: [-R, R], v: [-R, R], nu: 20, nv: 20, bu: 2, bv: 2 }],
        an: (x, y, z) => p.a * x + p.b * y + p.c * z + p.d,
        vecto: [{ goc: nhanSo(n, -p.d / d2), huong: nhanSo(n, 1 / dai), ten: 'n' }],
        dong: [['Vectơ pháp tuyến', '{n} = ' + td3(n)], ['Khoảng cách từ O', xap(Math.abs(p.d) / dai)]],
      }
    },
  },
  {
    nhom: TOA_DO, ten: 'Mặt cầu', id: 'matcau', ct: ['(x − ', o('a'), ')² + (y − ', o('b'), ')² + (z − ', o('c'), ')² = ', o('R'), '²'], ts: [T('a', 0), T('b', 0), T('c', 0), T('R', 4, 0.5, 8)],
    viet: (p) => `${lech('x', p.a)}² + ${lech('y', p.b)}² + ${lech('z', p.c)}² = ${so(p.R * p.R)}`,
    nghia: { a: (p) => `Tâm I có x = ${so(p.a)}.`, b: (p) => `Tâm I có y = ${so(p.b)}.`, c: (p) => `Tâm I có z = ${so(p.c)}.`, R: (p) => `Bán kính bằng ${so(p.R)}. Vế phải là R² = ${so(p.R * p.R)}.` },
    tinh: (p) =>
      p.R <= 0
        ? rong('Bán kính R phải lớn hơn 0.')
        : {
            mat: () => [{ f: (u, v) => [p.a + p.R * Math.cos(u) * Math.sin(v), p.b + p.R * Math.sin(u) * Math.sin(v), p.c + p.R * Math.cos(v)], u: [0, VONG], v: [0, Math.PI], nu: 48, nv: 24, bu: 3, bv: 3 }],
            an: (x, y, z) => (x - p.a) ** 2 + (y - p.b) ** 2 + (z - p.c) ** 2 - p.R * p.R,
            diem: [{ q: [p.a, p.b, p.c], ten: 'I' }], dong: [['Tâm', 'I' + td3([p.a, p.b, p.c])], ['Bán kính', so(p.R)]],
          },
  },
  {
    nhom: TOA_DO, ten: 'Đường thẳng', id: 'thang3', gon: true,
    ct: [{ tu: ['x − ', o('m')], mau: [o('a')] }, ' = ', { tu: ['y − ', o('n')], mau: [o('b')] }, ' = ', { tu: ['z − ', o('q')], mau: [o('c')] }],
    ts: [{ ...T('m', 1), ten: 'x₀' }, { ...T('n', -1), ten: 'y₀' }, { ...T('q', 1), ten: 'z₀' }, T('a', 1), T('b', 2), T('c', 1)],
    viet: (p) => `Đường thẳng qua ${td3([p.m, p.n, p.q])}, hướng ${td3([p.a, p.b, p.c])}`,
    nghia: { m: () => 'Tọa độ x của điểm M.', n: () => 'Tọa độ y của điểm M.', q: () => 'Tọa độ z của điểm M.', a: chiPhuong('x'), b: chiPhuong('y'), c: chiPhuong('z') },
    tinh: (p) => {
      const M: Diem3 = [p.m, p.n, p.q]
      const u: Diem3 = [p.a, p.b, p.c]
      if (!lam(dai(u))) return rong('a, b, c cùng bằng 0 nên chưa có hướng của đường thẳng.')
      return {
        duong: { M, u }, vecto: [{ goc: M, huong: u, ten: 'u' }], diem: [{ q: M, ten: 'M' }], dong: [['Đi qua', 'M' + td3(M)], ['Vectơ chỉ phương', '{u} = ' + td3(u)]],
        bao: u.some((c) => !lam(c)) ? 'Có hệ số bằng 0: SGK viết đường này ở dạng tham số.' : '',
      }
    },
  },
  {
    nhom: CONG, ten: 'Paraboloid', id: 'paraboloid', ct: ['z = ', o('a'), 'x² + ', o('b'), 'y² + ', o('c')], ts: [T('a', 0.3, -2, 2, 0.1), T('b', 0.3, -2, 2, 0.1), T('c', -3)],
    viet: (p) => 'z = ' + tong([[p.a, 'x²'], [p.b, 'y²'], [p.c, '']]),
    nghia: { a: () => 'a uốn mặt theo hướng Ox.', b: () => 'b uốn mặt theo hướng Oy.', c: (p) => doiCao('c', 'cả mặt', p.c) },
    tinh: (p) => ({
      mat: matNen((x, y) => p.a * x * x + p.b * y * y + p.c), an: (x, y, z) => z - p.a * x * x - p.b * y * y - p.c, diem: [{ q: [0, 0, p.c], ten: '' }],
      dong: [['Hình dạng', p.a * p.b > 0 ? (p.a > 0 ? 'cái bát ngửa' : 'cái bát úp') : p.a * p.b < 0 ? 'yên ngựa' : p.a || p.b ? 'máng trụ' : 'mặt phẳng ngang'], ['Đi qua', td3([0, 0, p.c])]],
    }),
  },
  {
    nhom: CONG, ten: 'Yên ngựa', id: 'yen', ct: ['z = ', o('a'), 'x² − ', o('b'), 'y²'], ts: [T('a', 0.2, -2, 2, 0.1), T('b', 0.2, -2, 2, 0.1)],
    viet: (p) => 'z = ' + tong([[p.a, 'x²'], [-p.b, 'y²']]),
    nghia: { a: () => 'a uốn mặt theo hướng Ox.', b: () => 'b uốn mặt theo hướng Oy.' },
    tinh: (p) => ({ mat: matNen((x, y) => p.a * x * x - p.b * y * y), an: (x, y, z) => z - p.a * x * x + p.b * y * y, dong: [['Điểm giữa', td3([0, 0, 0])]] }),
  },
  {
    nhom: CONG, ten: 'Gợn nước', id: 'gon', ct: ['z = ', o('a'), ' cos(', o('b'), ' √(x² + y²))'], ts: [T('a', 1, -4, 4), T('b', 2, 0, 5)],
    viet: (p) => `z = ${tong([[p.a, `cos(${so(p.b)}√(x² + y²))`]])}`,
    nghia: { a: (p) => `Gợn cao nhất ${so(Math.abs(p.a))}.`, b: () => 'b càng lớn, các vòng gợn càng sát nhau.' },
    tinh: (p) => ({ mat: matNen((x, y) => p.a * Math.cos(p.b * Math.hypot(x, y))), an: (x, y, z) => z - p.a * Math.cos(p.b * Math.hypot(x, y)), dong: [doCao(p.a)] }),
  },
  {
    nhom: CONG, ten: 'Mặt sóng', id: 'song', ct: ['z = ', o('a'), ' sin(', o('b'), 'x) cos(', o('c'), 'y)'], ts: [T('a', 1.5, -4, 4), T('b', 1), T('c', 1)],
    viet: (p) => `z = ${tong([[p.a, `sin(${tong([[p.b, 'x']])}) cos(${tong([[p.c, 'y']])})`]])}`,
    nghia: { a: (p) => `Sóng cao nhất ${so(Math.abs(p.a))}.`, b: () => '|b| càng lớn, sóng càng dày theo Ox.', c: () => '|c| càng lớn, sóng càng dày theo Oy.' },
    tinh: (p) => ({ mat: matNen((x, y) => p.a * Math.sin(p.b * x) * Math.cos(p.c * y)), an: (x, y, z) => z - p.a * Math.sin(p.b * x) * Math.cos(p.c * y), dong: [doCao(p.a)] }),
  },
  {
    nhom: XOAY, ten: 'Mặt trụ', id: 'tru', ct: ['x² + y² = ', o('R'), '²'], ts: [T('R', 3, 0.5, 8)],
    viet: (p) => `x² + y² = ${so(p.R * p.R)}`,
    nghia: { R: (p) => `Mọi điểm trên mặt cách trục Oz ${so(p.R)} đơn vị.` },
    tinh: (p) =>
      p.R <= 0
        ? rong('Bán kính R phải lớn hơn 0.')
        : { mat: (R) => [{ f: (u, v) => [p.R * Math.cos(u), p.R * Math.sin(u), v], u: [0, VONG], v: [-R, R], nu: 48, nv: 20, bu: 4, bv: 2 }], an: (x, y) => x * x + y * y - p.R * p.R, dong: [['Bán kính đáy', so(p.R)], ['Trục', 'Oz']] },
  },
  {
    nhom: XOAY, ten: 'Mặt nón', id: 'non', ct: ['z² = ', o('k'), '² · (x² + y²)'], ts: [T('k', 1, 0.2, 5, 0.1)],
    viet: (p) => `z² = ${so(p.k * p.k, 4)}(x² + y²)`,
    nghia: { k: () => 'k càng lớn, nón càng nhọn.' },
    tinh: (p) =>
      !lam(p.k)
        ? rong('k phải khác 0.')
        : { mat: (R) => [{ f: (u, v) => [(v / p.k) * Math.cos(u), (v / p.k) * Math.sin(u), v], u: [0, VONG], v: [-R, R], nu: 48, nv: 32, bu: 4, bv: 4 }], an: (x, y, z) => z * z - p.k * p.k * (x * x + y * y), dong: [['Đỉnh', 'O(0; 0; 0)'], ['Trục', 'Oz']] },
  },
  {
    nhom: XOAY, ten: 'Mặt xuyến', id: 'xuyen', ct: ['(√(x² + y²) − ', o('R'), ')² + z² = ', o('r'), '²'], ts: [T('R', 3, 1, 8), T('r', 1.2, 0.2, 4, 0.1)],
    viet: (p) => `(√(x² + y²) − ${so(p.R)})² + z² = ${so(p.r * p.r)}`,
    nghia: { R: () => 'R là khoảng cách từ tâm vòng tới giữa ống.', r: () => 'r là bán kính của ống.' },
    tinh: (p) =>
      p.r <= 0 || p.R <= 0
        ? rong('R và r phải lớn hơn 0.')
        : {
            mat: () => [{ f: (u, v) => [(p.R + p.r * Math.cos(v)) * Math.cos(u), (p.R + p.r * Math.cos(v)) * Math.sin(u), p.r * Math.sin(v)], u: [0, VONG], v: [0, VONG], nu: 60, nv: 24, bu: 4, bv: 3 }],
            an: (x, y, z) => (Math.hypot(x, y) - p.R) ** 2 + z * z - p.r * p.r,
            dong: [['Bán kính vòng lớn', so(p.R)], ['Bán kính ống', so(p.r)]], bao: p.r > p.R ? 'r > R nên mặt xuyến tự cắt chính nó.' : '',
          },
  },
]

/* ---- Vectơ ---- */
const vo = (a: Diem3, b: Diem3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const dai = (a: Diem3): number => Math.hypot(...a)
const tru = (a: Diem3, b: Diem3): Diem3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
function nhanSo(a: Diem3, k: number): Diem3 {
  return [lam(a[0] * k), lam(a[1] * k), lam(a[2] * k)]
}
const tichCoHuong = (a: Diem3, b: Diem3): Diem3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const doGoc = (rad: number): string => so((rad * 180) / Math.PI, 1) + '°'
/** Góc nhọn giữa hai vectơ, theo độ. */
const gocGiua = (a: Diem3, b: Diem3): string => doGoc(Math.acos(Math.min(1, Math.abs(vo(a, b)) / dai(a) / dai(b))))
const tren = (M: Diem3, u: Diem3, t: number): Diem3 => {
  const q = (i: 0 | 1 | 2) => lam(Number((M[i] + u[i] * t).toFixed(9)))
  return [q(0), q(1), q(2)]
}

/* ---- Vị trí tương đối ---- */
export interface HinhKhoi {
  pt: PTKhoi
  p: GiaTri
  t: DoThiKhoi
}
export interface QuanHe {
  dong: Dong[]
  /** Các điểm chung, để chấm lên hình. */
  diem: Diem3[]
}
const THU_TU = ['thang3', 'matphang', 'matcau']
const viTri = (chu: string, them: Dong[] = [], diem: Diem3[] = []): QuanHe => ({ dong: [['Vị trí', chu], ...them], diem })

/** Hai hình trong không gian gặp nhau thế nào. */
export function quanHe(A: HinhKhoi, B: HinhKhoi): QuanHe {
  if (A.t.rong || B.t.rong) return { dong: [], diem: [] }
  const [ia, ib] = [A, B].map((h) => THU_TU.indexOf(h.pt.id))
  if (ia < 0 || ib < 0) return { dong: [['Hai hình', A.t.duong || B.t.duong ? 'xem điểm chung trên hình' : 'đường chung tô trắng trên hình']], diem: diemChung(A, B) }
  if (ia > ib) return quanHe(B, A)
  const p = A.p
  const q = B.p
  const abc = (x: GiaTri): Diem3 => [x.a, x.b, x.c]
  switch (`${A.pt.id}-${B.pt.id}`) {
    case 'matphang-matphang': {
      const n = abc(p)
      const m = abc(q)
      if (!lam(dai(tichCoHuong(n, m)))) {
        const i = m.findIndex((x) => lam(x))
        return viTri(lam(p.d * m[i] - q.d * n[i]) ? 'hai mặt phẳng song song' : 'hai mặt phẳng trùng nhau')
      }
      return viTri(lam(vo(n, m)) ? 'cắt nhau theo một đường thẳng' : 'vuông góc với nhau', [['Góc giữa hai mặt', gocGiua(n, m)]])
    }
    case 'matphang-matcau': {
      const d = Math.abs(vo(abc(p), abc(q)) + p.d) / dai(abc(p))
      const kc: Dong[] = [['Từ I tới mặt phẳng', xap(d)]]
      if (Math.abs(d - q.R) < 1e-9) return viTri('tiếp xúc nhau', kc)
      return d > q.R ? viTri('không cắt nhau', kc) : viTri('cắt nhau theo đường tròn', [...kc, ['Bán kính đường tròn', xap(Math.sqrt(q.R * q.R - d * d))]])
    }
    case 'matcau-matcau': {
      const d = dai(tru(abc(p), abc(q)))
      const kc: Dong[] = [['Khoảng cách hai tâm', xap(d)]]
      const hieu = Math.abs(p.R - q.R)
      if (!lam(d) && !lam(hieu)) return viTri('hai mặt cầu trùng nhau')
      if (Math.abs(d - p.R - q.R) < 1e-9 || Math.abs(d - hieu) < 1e-9) return viTri('tiếp xúc nhau', kc)
      return viTri(d > p.R + q.R ? 'nằm ngoài nhau' : d < hieu ? 'mặt này nằm trong mặt kia' : 'cắt nhau theo đường tròn', kc)
    }
  }
  const M: Diem3 = [p.m, p.n, p.q]
  const u = abc(p)
  const w = abc(q)
  if (B.pt.id === 'matphang') {
    const m = vo(w, u)
    const c = vo(w, M) + q.d
    if (!lam(m)) return viTri(lam(c) ? 'đường thẳng song song với mặt phẳng' : 'đường thẳng nằm trong mặt phẳng')
    const D = tren(M, u, -c / m)
    return viTri(lam(dai(tichCoHuong(w, u))) ? 'cắt nhau' : 'vuông góc với nhau', [['Giao điểm', td3(D)], ['Góc', doGoc(Math.asin(Math.min(1, Math.abs(m) / dai(w) / dai(u))))]], [D])
  }
  if (B.pt.id === 'matcau') {
    const IM = tru(M, w)
    const a = vo(u, u)
    const b = 2 * vo(u, IM)
    const delta = b * b - 4 * a * (vo(IM, IM) - q.R * q.R)
    if (Math.abs(delta) < 1e-9) {
      const D = tren(M, u, -b / 2 / a)
      return viTri('tiếp xúc nhau', [['Tiếp điểm', td3(D)]], [D])
    }
    if (delta < 0) return viTri('không cắt nhau')
    const E = [-1, 1].map((s) => tren(M, u, (-b + s * Math.sqrt(delta)) / 2 / a))
    return viTri('cắt nhau tại hai điểm', [['Hai giao điểm', E.map(td3).join(', ')]], E)
  }
  // Hai đường thẳng.
  const n = tichCoHuong(u, w)
  const MN = tru([q.m, q.n, q.q], M)
  if (!lam(dai(n))) return viTri(lam(dai(tichCoHuong(MN, u))) ? 'song song' : 'trùng nhau')
  const goc: Dong = ['Góc', gocGiua(u, w)]
  if (lam(Number(vo(MN, n).toFixed(9)))) return viTri('chéo nhau', [['Khoảng cách', xap(Math.abs(vo(MN, n)) / dai(n))], goc])
  const D = tren(M, u, vo(tichCoHuong(MN, w), n) / vo(n, n))
  return viTri(lam(vo(u, w)) ? 'cắt nhau' : 'vuông góc và cắt nhau', [['Giao điểm', td3(D)], goc], [D])
}
/** Đường thẳng gặp một mặt cong bất kì: dò dọc đường thẳng, tối đa tám điểm. */
function diemChung(A: HinhKhoi, B: HinhKhoi): Diem3[] {
  if (B.t.duong) [A, B] = [B, A]
  const { duong } = A.t
  const { an } = B.t
  if (!duong || !an) return []
  const L = dai(duong.u)
  const h = 0.02 / L
  const g = (s: number) => an(...tren(duong.M, duong.u, s))
  const ra: Diem3[] = []
  for (let s = -40 / L; s < 40 / L && ra.length < 8; s += h) if (g(s) !== 0 && g(s) * g(s + h) <= 0) ra.push(tren(duong.M, duong.u, chiaDoi(g, s, s + h)))
  return ra
}

/* ---- Mặt cắt ---- */
/** Tên của mặt cắt khi cắt hình bằng mặt phẳng vuông góc với trục thứ `tr` (0: x, 1: y, 2: z) tại `h`. Không gọi tên được thì trả ''. */
export function tenMatCat({ id }: PTKhoi, p: GiaTri, tr: number, h: number): string {
  const tron = (r2: number) => (r2 > 1e-9 ? `đường tròn bán kính ${xap(Math.sqrt(r2))}` : r2 > -1e-9 ? 'một điểm' : 'không cắt')
  switch (id) {
    case 'matcau':
      return tron(p.R ** 2 - (h - [p.a, p.b, p.c][tr]) ** 2)
    case 'tru':
      return tr === 2 ? tron(p.R ** 2) : Math.abs(h) < p.R ? 'hai đường thẳng song song' : Math.abs(h) === p.R ? 'một đường thẳng' : 'không cắt'
    case 'non':
      return tr === 2 ? tron((h / p.k) ** 2) : lam(h) ? 'đường hypebol' : 'hai đường thẳng cắt nhau'
    case 'matphang': {
      const n = [p.a, p.b, p.c]
      const con = n[tr] * h + p.d
      n[tr] = 0
      return n.some((x) => lam(x)) ? 'một đường thẳng' : lam(con) ? 'không cắt' : 'cả mặt phẳng'
    }
    case 'paraboloid':
    case 'yen': {
      const a = p.a
      const b = id === 'yen' ? -p.b : p.b
      const c = p.c ?? 0
      if (tr < 2) return lam(tr ? a : b) ? 'đường parabol' : 'một đường thẳng'
      if (!lam(a) || !lam(b)) return ''
      if (a * b < 0) return lam(h - c) ? 'đường hypebol' : 'hai đường thẳng cắt nhau'
      const k = (h - c) / a
      return k > 1e-9 && lam(a - b) ? 'đường elip' : tron(k)
    }
    default:
      return ''
  }
}

/** Phạm vi nhìn vừa đủ thấy hết các hình. */
export function banKinhNhin(ds: readonly HinhKhoi[]): number {
  const can = ({ pt, p }: HinhKhoi): number => {
    switch (pt.id) {
      case 'matcau': return Math.max(Math.abs(p.a), Math.abs(p.b), Math.abs(p.c)) + p.R
      case 'xuyen': return p.R + p.r
      case 'tru': return p.R * 1.2
      case 'thang3': return Math.max(Math.abs(p.m), Math.abs(p.n), Math.abs(p.q)) + 1
      default: return 0
    }
  }
  return Math.min(40, Math.max(5, ...ds.map(can)))
}
