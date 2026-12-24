// Model: các phương trình trong mặt phẳng và giao điểm của hai đồ thị.
// Công thức theo chương trình Toán lớp 9 đến lớp 12, SGK Kết nối tri thức. TODO-KIEMTRA: chưa ghi số trang.
import type { DiemTen, DoThiPhang, GiaTri, ManhCT, PTPhang, ThamSoDT } from './kieu.ts'
import { catOx, daThuc, dongCatOx, lam, lech, nghiem, so, td, tong, xap } from './so.ts'
import { THEM_PHANG } from './thamSo2D.ts'

export const thamSo = (k: string, mac: number, min = -5, max = 5, buoc = 0.5): ThamSoDT => ({ k, mac, min, max, buoc })
const T = thamSo
export const o = (k: string): ManhCT => ({ o: k })
const phan = (tu: ManhCT[], mau: ManhCT[]): ManhCT => ({ tu, mau })
const rong = (bao: string): DoThiPhang => ({ rong: true, diem: [], dong: [], bao })
const HAM = 'Hàm số'
const LUONG = 'Lượng giác, mũ, lôgarit'
const DUONG = 'Đường trong mặt phẳng'

const songSin = (p: GiaTri, f: (x: number) => number): DoThiPhang => {
  const ham = (x: number) => p.a * f(p.b * x + p.c) + p.d
  if (!lam(p.a) || !lam(p.b)) return { ham, diem: [], dong: [], bao: 'Hệ số bằng 0 nên đồ thị là đường thẳng nằm ngang.' }
  const A = Math.abs(p.a)
  return { ham, diem: [], dong: [['Chu kì', '2π / |b| ≈ ' + so((2 * Math.PI) / Math.abs(p.b))], ['Giá trị lớn nhất', so(p.d + A)], ['Giá trị nhỏ nhất', so(p.d - A)]] }
}
const coSoSai = (a: number) => a <= 0 || a === 1
const coSo = () => rong('Cơ số a phải lớn hơn 0 và khác 1.')

const GOC: Omit<PTPhang, 'nghia' | 'nam'>[] = [
  {
    nhom: HAM, ten: 'Đường thẳng', id: 'thang', ct: ['y = ', o('a'), 'x + ', o('b')], ts: [T('a', 1), T('b', 1)],
    viet: (p) => 'y = ' + tong([[p.a, 'x'], [p.b, '']]),
    tinh: (p) => {
      const ng = nghiem([p.a, p.b])
      return { ham: (x) => p.a * x + p.b, diem: [...catOx(ng), { x: 0, y: p.b, ten: '' }], dong: [['Hệ số góc', so(p.a)], ...(lam(p.a) ? [dongCatOx(ng)] : []), ['Cắt Oy', td(0, p.b)]] }
    },
  },
  {
    nhom: HAM, ten: 'Parabol', id: 'parabol', ct: ['y = ', o('a'), 'x² + ', o('b'), 'x + ', o('c')], ts: [T('a', 1), T('b', -2), T('c', -3)],
    viet: (p) => 'y = ' + tong([[p.a, 'x²'], [p.b, 'x'], [p.c, '']]),
    tinh: (p) => {
      const h = [p.a, p.b, p.c]
      const ham = (x: number) => daThuc(h, x)
      if (!lam(p.a)) return { ham, diem: [], dong: [], bao: 'a = 0 nên đồ thị là đường thẳng, không còn là parabol.' }
      const ng = nghiem(h)
      const x = lam(-p.b / (2 * p.a))
      const y = ham(x)
      return {
        ham, diem: [{ x, y, ten: 'Đỉnh' }, ...catOx(ng), { x: 0, y: p.c, ten: '' }],
        dong: [['Đỉnh', td(x, y)], ['Trục đối xứng', 'x = ' + so(x)], ['Δ', so(p.b * p.b - 4 * p.a * p.c)], dongCatOx(ng)],
      }
    },
  },
  {
    nhom: HAM, ten: 'Bậc ba', id: 'bacba', ct: ['y = ', o('a'), 'x³ + ', o('b'), 'x² + ', o('c'), 'x + ', o('d')], ts: [T('a', 1), T('b', 0), T('c', -3), T('d', 1)],
    viet: (p) => 'y = ' + tong([[p.a, 'x³'], [p.b, 'x²'], [p.c, 'x'], [p.d, '']]),
    tinh: (p) => {
      const h = [p.a, p.b, p.c, p.d]
      const ham = (x: number) => daThuc(h, x)
      const ng = nghiem(h)
      if (!lam(p.a)) return { ham, diem: [], dong: [dongCatOx(ng)], bao: 'a = 0 nên đây không còn là hàm số bậc ba.' }
      const c = nghiem([3 * p.a, 2 * p.b, p.c])
      const u = -p.b / (3 * p.a)
      const cuc: DiemTen[] = c.length === 2 ? c.map((x, i) => ({ x, y: ham(x), ten: (i === 0) === p.a > 0 ? 'Cực đại' : 'Cực tiểu' })) : []
      return {
        ham, diem: [...cuc, ...catOx(ng)],
        dong: [...(cuc.length ? cuc.map((q) => [q.ten, td(q.x, q.y)] as const) : [['Cực trị', 'không có'] as const]), ['Tâm đối xứng', td(u, ham(u))], dongCatOx(ng)],
      }
    },
  },
  {
    nhom: HAM, ten: 'Bậc bốn', id: 'bacbon', ct: ['y = ', o('a'), 'x⁴ + ', o('b'), 'x² + ', o('c')], ts: [T('a', 0.5), T('b', -2.5), T('c', 1)],
    viet: (p) => 'y = ' + tong([[p.a, 'x⁴'], [p.b, 'x²'], [p.c, '']]),
    tinh: (p) => {
      const h = [p.a, 0, p.b, 0, p.c]
      const ham = (x: number) => daThuc(h, x)
      const ng = nghiem(h)
      if (!lam(p.a)) return { ham, diem: [], dong: [dongCatOx(ng)], bao: 'a = 0 nên đây không còn là hàm số bậc bốn.' }
      const cuc: DiemTen[] = nghiem([4 * p.a, 0, 2 * p.b, 0]).map((x) => ({ x, y: ham(x), ten: ham(x) > ham(x + 0.001) && ham(x) > ham(x - 0.001) ? 'Cực đại' : 'Cực tiểu' }))
      return { ham, diem: [...cuc, ...catOx(ng)], dong: [...cuc.map((q) => [q.ten, td(q.x, q.y)] as const), dongCatOx(ng)] }
    },
  },
  {
    nhom: HAM, ten: 'Phân thức', id: 'phanthuc', ct: ['y = ', phan([o('a'), 'x + ', o('b')], [o('c'), 'x + ', o('d')])], ts: [T('a', 2), T('b', 1), T('c', 1), T('d', -1)],
    viet: (p) => `y = (${tong([[p.a, 'x'], [p.b, '']])}) / (${tong([[p.c, 'x'], [p.d, '']])})`,
    tinh: (p) => {
      if (!lam(p.c) && !lam(p.d)) return rong('Mẫu bằng 0 nên không có đồ thị. Đổi c hoặc d khác 0.')
      const ham = (x: number) => (p.a * x + p.b) / (p.c * x + p.d)
      if (!lam(p.c)) return { ham, diem: [], dong: [], bao: 'c = 0 nên đồ thị là đường thẳng.' }
      const x0 = lam(-p.d / p.c)
      const y0 = lam(p.a / p.c)
      if (!lam(p.a * p.d - p.b * p.c)) return { ham: () => y0, thung: [{ x: x0, y: y0 }], diem: [], dong: [], bao: `ad − bc = 0 nên y luôn bằng ${so(y0)}, trừ tại x = ${so(x0)}.` }
      const ng = nghiem([p.a, p.b])
      return {
        ham, cuc: () => [x0], tiemCan: [{ x: x0 }, { a: 0, b: y0 }], diem: [{ x: x0, y: y0, ten: 'Tâm', rong: true }, ...catOx(ng)],
        dong: [['Tiệm cận đứng', 'x = ' + so(x0)], ['Tiệm cận ngang', 'y = ' + so(y0)], ['Tâm đối xứng', td(x0, y0)], dongCatOx(ng)],
      }
    },
  },
  {
    nhom: HAM, ten: 'Căn bậc hai', id: 'can', ct: ['y = ', o('a'), ' √(x − ', o('b'), ') + ', o('c')], ts: [T('a', 1), T('b', -1), T('c', 0)],
    viet: (p) => `y = ${tong([[p.a, `√${lech('x', p.b)}`], [p.c, '']])}`,
    tinh: (p) => ({
      ham: (x) => (x < p.b ? NaN : p.a * Math.sqrt(x - p.b) + p.c), dau: p.b, diem: [{ x: p.b, y: p.c, ten: 'Điểm đầu' }],
      dong: [['Tập xác định', 'x ≥ ' + so(p.b)], ['Điểm đầu', td(p.b, p.c)]],
    }),
  },
  {
    nhom: HAM, ten: 'Giá trị tuyệt đối', id: 'tri', ct: ['y = ', o('a'), ' |x − ', o('b'), '| + ', o('c')], ts: [T('a', 1), T('b', 1), T('c', -2)],
    viet: (p) => `y = ${tong([[p.a, `|${lech('x', p.b).replace(/[()]/g, '')}|`], [p.c, '']])}`,
    tinh: (p) => {
      const ng = lam(p.a) && -p.c / p.a >= 0 ? [...new Set([p.b + p.c / p.a, p.b - p.c / p.a].map(lam))].sort((a, b) => a - b) : []
      return { ham: (x) => p.a * Math.abs(x - p.b) + p.c, diem: [{ x: p.b, y: p.c, ten: 'Đỉnh' }, ...catOx(ng)], dong: [['Đỉnh', td(p.b, p.c)], dongCatOx(ng)] }
    },
  },
  {
    nhom: LUONG, ten: 'Sin', id: 'sin', ct: ['y = ', o('a'), ' sin(', o('b'), 'x + ', o('c'), ') + ', o('d')], ts: [T('a', 2), T('b', 1), T('c', 0), T('d', 0)],
    viet: (p) => `y = ${tong([[p.a, `sin(${tong([[p.b, 'x'], [p.c, '']])})`], [p.d, '']])}`,
    tinh: (p) => songSin(p, Math.sin),
  },
  {
    nhom: LUONG, ten: 'Cos', id: 'cos', ct: ['y = ', o('a'), ' cos(', o('b'), 'x + ', o('c'), ') + ', o('d')], ts: [T('a', 2), T('b', 1), T('c', 0), T('d', 0)],
    viet: (p) => `y = ${tong([[p.a, `cos(${tong([[p.b, 'x'], [p.c, '']])})`], [p.d, '']])}`,
    tinh: (p) => songSin(p, Math.cos),
  },
  {
    nhom: LUONG, ten: 'Tan', id: 'tan', ct: ['y = ', o('a'), ' tan(', o('b'), 'x)'], ts: [T('a', 1), T('b', 1)],
    viet: (p) => `y = ${tong([[p.a, `tan(${tong([[p.b, 'x']])})`]])}`,
    tinh: (p) => {
      if (!lam(p.a) || !lam(p.b)) return { ham: () => 0, diem: [], dong: [], bao: 'Hệ số bằng 0 nên đồ thị trùng với trục Ox.' }
      const chuKi = Math.PI / Math.abs(p.b)
      const cuc = (a: number, b: number) => {
        const ra: number[] = []
        for (let k = Math.ceil(a / chuKi - 0.5); (k + 0.5) * chuKi <= b; k++) ra.push((k + 0.5) * chuKi)
        return ra
      }
      return { ham: (x) => p.a * Math.tan(p.b * x), cuc, tiemCanTheoCuc: true, diem: [], dong: [['Chu kì', 'π / |b| ≈ ' + so(chuKi)], ['Tiệm cận đứng', 'tại cos(bx) = 0']] }
    },
  },
  {
    nhom: LUONG, ten: 'Mũ', id: 'mu', ct: ['y = ', o('a'), { mu: 'x' }], ts: [T('a', 2, 0.1, 5, 0.1)],
    viet: (p) => `y = ${so(p.a)}ˣ`,
    tinh: (p) =>
      coSoSai(p.a) ? coSo() : { ham: (x) => p.a ** x, tiemCan: [{ a: 0, b: 0 }], diem: [{ x: 0, y: 1, ten: '' }], dong: [['Chiều biến thiên', p.a > 1 ? 'đồng biến' : 'nghịch biến'], ['Đi qua', td(0, 1)], ['Tiệm cận ngang', 'y = 0']] },
  },
  {
    nhom: LUONG, ten: 'Lôgarit', id: 'log', ct: ['y = log', { o: 'a', duoi: true }, ' x'], ts: [T('a', 2, 0.1, 5, 0.1)],
    viet: (p) => `y = log(cơ số ${so(p.a)}) x`,
    tinh: (p) =>
      coSoSai(p.a)
        ? coSo()
        : { ham: (x) => (x <= 0 ? NaN : Math.log(x) / Math.log(p.a)), cuc: () => [0], tiemCan: [{ x: 0 }], diem: [{ x: 1, y: 0, ten: '' }], dong: [['Tập xác định', 'x > 0'], ['Chiều biến thiên', p.a > 1 ? 'đồng biến' : 'nghịch biến'], ['Đi qua', td(1, 0)], ['Tiệm cận đứng', 'x = 0']] },
  },
  {
    nhom: DUONG, ten: 'Đường thẳng tổng quát', id: 'tongquat', ct: [o('a'), 'x + ', o('b'), 'y + ', o('c'), ' = 0'], ts: [T('a', 1), T('b', 2), T('c', -4)],
    viet: (p) => tong([[p.a, 'x'], [p.b, 'y'], [p.c, '']]) + ' = 0',
    tinh: (p) => {
      if (!lam(p.a) && !lam(p.b)) return rong('a và b cùng bằng 0 nên đây không phải phương trình đường thẳng.')
      const chung: DoThiPhang = {
        an: (x, y) => p.a * x + p.b * y + p.c,
        diem: [...(lam(p.a) ? [{ x: lam(-p.c / p.a), y: 0, ten: '' }] : []), ...(lam(p.b) ? [{ x: 0, y: lam(-p.c / p.b), ten: '' }] : [])],
        dong: [['Vectơ pháp tuyến', '{n} = ' + td(p.a, p.b)], ['Vectơ chỉ phương', '{u} = ' + td(p.b, -p.a)]],
      }
      return lam(p.b) ? { ...chung, ham: (x) => -(p.a * x + p.c) / p.b } : { ...chung, cong: [{ f: (t) => [-p.c / p.a, t], t0: -90, t1: 90 }] }
    },
  },
  {
    nhom: DUONG, ten: 'Đường tròn', id: 'tron', ct: ['(x − ', o('a'), ')² + (y − ', o('b'), ')² = ', o('R'), '²'], ts: [T('a', 1), T('b', 1), T('R', 3, 0.5, 8)],
    viet: (p) => `${lech('x', p.a)}² + ${lech('y', p.b)}² = ${so(p.R * p.R)}`,
    tinh: (p) =>
      p.R <= 0
        ? rong('Bán kính R phải lớn hơn 0.')
        : {
            cong: [{ f: (t) => [p.a + p.R * Math.cos(t), p.b + p.R * Math.sin(t)], t0: 0, t1: 2 * Math.PI, kin: true }],
            an: (x, y) => (x - p.a) ** 2 + (y - p.b) ** 2 - p.R * p.R,
            doan: [[p.a, p.b, p.a + p.R, p.b]], diem: [{ x: p.a, y: p.b, ten: 'I' }], dong: [['Tâm', 'I' + td(p.a, p.b)], ['Bán kính', so(p.R)]],
          },
  },
  {
    nhom: DUONG, ten: 'Elip', id: 'elip', ct: [phan(['x²'], [o('a'), '²']), ' + ', phan(['y²'], [o('b'), '²']), ' = 1'], ts: [T('a', 5, 0.5, 8), T('b', 3, 0.5, 8)],
    viet: (p) => `x²/${so(p.a * p.a)} + y²/${so(p.b * p.b)} = 1`,
    tinh: (p) => {
      if (p.a <= 0 || p.b <= 0) return rong('a và b phải lớn hơn 0.')
      const c = Math.sqrt(Math.abs(p.a ** 2 - p.b ** 2))
      const ngang = p.a >= p.b
      const F: DiemTen[] = c < 1e-9 ? [] : [{ x: ngang ? -c : 0, y: ngang ? 0 : -c, ten: 'F₁' }, { x: ngang ? c : 0, y: ngang ? 0 : c, ten: 'F₂' }]
      const tieuCu = xap(2 * c)
      return {
        cong: [{ f: (t) => [p.a * Math.cos(t), p.b * Math.sin(t)], t0: 0, t1: 2 * Math.PI, kin: true }],
        an: (x, y) => (x / p.a) ** 2 + (y / p.b) ** 2 - 1, diem: F,
        dong: F.length ? [['Tiêu điểm', F.map((q) => td(q.x, q.y)).join(', ')], ['Tiêu cự', `2c ${tieuCu.startsWith('≈') ? '' : '= '}${tieuCu}`]] : [],
        bao: !F.length ? 'a = b nên elip trở thành đường tròn.' : ngang ? '' : 'Phương trình chính tắc trong SGK lấy a > b. Ở đây a < b nên elip đứng.',
      }
    },
  },
  {
    nhom: DUONG, ten: 'Hypebol', id: 'hypebol', ct: [phan(['x²'], [o('a'), '²']), ' − ', phan(['y²'], [o('b'), '²']), ' = 1'], ts: [T('a', 2, 0.5, 8), T('b', 1.5, 0.5, 8)],
    viet: (p) => `x²/${so(p.a * p.a)} − y²/${so(p.b * p.b)} = 1`,
    tinh: (p) => {
      if (p.a <= 0 || p.b <= 0) return rong('a và b phải lớn hơn 0.')
      const c = Math.hypot(p.a, p.b)
      const nhanh = (s: number) => ({ f: (t: number) => [s * p.a * Math.cosh(t), p.b * Math.sinh(t)] as const, t0: -5.5, t1: 5.5 })
      return {
        cong: [nhanh(1), nhanh(-1)], an: (x, y) => (x / p.a) ** 2 - (y / p.b) ** 2 - 1,
        tiemCan: [{ a: p.b / p.a, b: 0 }, { a: -p.b / p.a, b: 0 }], diem: [{ x: -c, y: 0, ten: 'F₁' }, { x: c, y: 0, ten: 'F₂' }],
        dong: [['Tiêu điểm', `${td(-c, 0)}, ${td(c, 0)}`], ['Hai đường tiệm cận', `y = ±${so(p.b / p.a)}x`]],
      }
    },
  },
  {
    nhom: DUONG, ten: 'Parabol chính tắc', id: 'pchinhtac', ct: ['y² = 2 · ', o('p'), ' · x'], ts: [T('p', 2, 0.5, 8)],
    viet: (p) => `y² = ${so(2 * p.p)}x`,
    tinh: (p) =>
      p.p <= 0
        ? rong('p phải lớn hơn 0.')
        : {
            cong: [{ f: (t) => [(t * t) / (2 * p.p), t], t0: -60, t1: 60, trong: true }], an: (x, y) => y * y - 2 * p.p * x, duongChuan: -p.p / 2,
            diem: [{ x: p.p / 2, y: 0, ten: 'F' }], dong: [['Tiêu điểm', 'F' + td(p.p / 2, 0)], ['Đường chuẩn', 'x = ' + so(-p.p / 2)]],
          },
  },
]
export const PT_PHANG: readonly PTPhang[] = GOC.map((x) => ({ ...x, ...THEM_PHANG[x.id] }))

/** Giao điểm của hai đồ thị: đi dọc đồ thị thứ nhất, tìm chỗ phương trình thứ hai bằng 0. Hai đồ thị trùng nhau thì trả danh sách rỗng. */
export function giaoDiem(A: DoThiPhang, B: DoThiPhang): { x: number; y: number }[] {
  if (A.rong || B.rong) return []
  const { ham: hamA } = A
  const { ham: hamB } = B
  const an = B.an ?? (hamB ? (x: number, y: number) => y - hamB(x) : () => NaN)
  const cong = A.cong ?? (hamA ? [{ f: (t: number) => [t, hamA(t)] as const, t0: -60, t1: 60 }] : [])
  const ra: { x: number; y: number }[] = []
  const them = ([x, y]: readonly [number, number]) => {
    if (Math.abs(an(x, y)) < 1e-5 && !ra.some((q) => Math.hypot(q.x - x, q.y - y) < 1e-3)) ra.push({ x: lam(x), y: lam(y) })
  }
  let trung = 0
  for (const c of cong) {
    const g = (t: number) => an(...c.f(t))
    const N = 6000
    const h = (c.t1 - c.t0) / N
    let t2 = c.t0
    let g2 = g(t2)
    let g1 = NaN
    for (let i = 1; i <= N; i++) {
      const t = c.t0 + i * h
      const v = g(t)
      if (Math.abs(v) < 1e-10 && ++trung > 200) return []
      if (v === 0) them(c.f(t))
      else if (g2 * v < 0) {
        let a = t2
        let b = t
        for (let j = 0; j < 60; j++) {
          const q = (a + b) / 2
          if (g(a) * g(q) <= 0) b = q
          else a = q
        }
        them(c.f((a + b) / 2))
      } else if (Math.abs(g2) < Math.abs(g1) && Math.abs(g2) <= Math.abs(v) && Math.abs(g2) < 0.05) {
        let a = t2 - h // chỗ tiếp xúc: |g| chạm đáy mà không đổi dấu
        let b = t
        for (let j = 0; j < 80; j++) {
          const l = a + (b - a) / 3
          const r = b - (b - a) / 3
          if (Math.abs(g(l)) < Math.abs(g(r))) b = r
          else a = l
        }
        them(c.f((a + b) / 2))
      }
      g1 = g2
      g2 = v
      t2 = t
    }
  }
  return ra.sort((a, b) => a.x - b.x)
}
