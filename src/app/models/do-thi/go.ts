// Model: đọc phương trình người dùng tự gõ. Nhận cách viết quen tay: 2x² − 3x + 1, sin 2x, √(x+1), |x−2|, 1,5x, x^3.
import type { DiemTen, GiaTri, HamSo, PTKhoi, PTPhang } from './kieu.ts'
import { matNen } from './khongGian.ts'
import { thamSo } from './phang.ts'
import { catOx, chiaDoi, docSo, lamTron, so, td } from './so.ts'

type Ham3 = (x: number, y: number, p: GiaTri) => number
type Bien = 'x' | 'xy'
type Manh = { loai: 'so'; v: number; hang: boolean } | { loai: 'ham'; ten: string } | { loai: 'bien'; ten: string } | { loai: 'ts'; ten: string } | { loai: 'dau'; ten: string }
interface DocDuoc {
  f: Ham3
  /** Các chữ được dùng làm tham số, theo bảng chữ cái. */
  ts: string[]
  /** Phương trình viết lại cho đẹp. */
  chu: string
}

const MU_NHO = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const HAM: Record<string, HamSo> = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  cot: (x) => 1 / Math.tan(x),
  sqrt: Math.sqrt,
  ln: (x) => (x > 0 ? Math.log(x) : NaN),
  log: (x) => (x > 0 ? Math.log10(x) : NaN),
  abs: Math.abs,
}
const CHU_THAM = 'abcdkmn'
/** Lũy thừa theo SGK: số mũ không nguyên thì cơ số phải dương. */
const luyThua = (a: number, b: number): number => (a < 0 && !Number.isInteger(b) ? NaN : a ** b)

class LoiGo extends Error {}
const baoLoi = (s: string): never => {
  throw new LoiGo(s)
}

/** Cắt chuỗi thành các mảnh: số, tên hàm, biến, tham số, dấu. */
function catManh(goc: string, bien: Bien): Manh[] {
  const y = bien === 'x' ? 'y' : 'z'
  let s = goc.toLowerCase().trim().replace(bien === 'x' ? /^(y|f\s*\(\s*x\s*\))\s*=/ : /^(z|f\s*\(\s*x\s*[;,]\s*y\s*\))\s*=/, '')
  if (!s.trim()) baoLoi(`Gõ phương trình vào ô trên, ví dụ ${bien === 'x' ? 'x² − 2x.' : 'x² − y².'}`)
  if (s.includes('=')) baoLoi(`Chỉ gõ phần sau dấu "=", dạng ${y} = ...`)
  s = s
    .replace(/[⁰¹²³⁴-⁹]+/g, (m) => '^' + [...m].map((c) => MU_NHO.indexOf(c)).join(''))
    .replace(/[−–]/g, '-')
    .replace(/[×·∙]/g, '*')
    .replace(/[:÷]/g, '/')
    .replace(/π/g, ' pi ')
    .replace(/√/g, ' sqrt ')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/\*\*/g, '^')
    .replace(/[[{]/g, '(')
    .replace(/[\]}]/g, ')')
    .trimEnd()
  const d: Manh[] = []
  const re = /\s*(?:(\d+\.?\d*|\.\d+)|(sqrt|sin|cos|tan|cot|log|ln|abs|pi|tg)|([a-zà-ỹđ])|([-+*/^()|]))/uy
  while (re.lastIndex < s.length) {
    const truoc = re.lastIndex
    const m = re.exec(s) ?? baoLoi(`Không hiểu chỗ "${s.slice(truoc).trim().slice(0, 6)}".`)
    const c = m[3]
    if (m[1]) d.push({ loai: 'so', v: Number(m[1]), hang: false })
    else if (m[2]) d.push(m[2] === 'pi' ? { loai: 'so', v: Math.PI, hang: true } : { loai: 'ham', ten: m[2] === 'tg' ? 'tan' : m[2] })
    else if (m[4]) d.push({ loai: 'dau', ten: m[4] })
    else if (bien.includes(c)) d.push({ loai: 'bien', ten: c })
    else if (c === 'e') d.push({ loai: 'so', v: Math.E, hang: true })
    else if (CHU_THAM.includes(c)) d.push({ loai: 'ts', ten: c })
    else baoLoi(c === 'y' ? 'Vế phải chỉ có x, không có y.' : c === 'z' ? 'Vế phải không có z.' : `Không hiểu chữ "${c}". Dùng ${[...bien].join(', ')} và các chữ a, b, c, d, k, m, n.`)
  }
  return d
}

/** Ghép các mảnh thành hàm, theo thứ tự ưu tiên: cộng trừ, nhân chia, dấu trừ, lũy thừa. */
function ghepHam(d: readonly Manh[]): { f: Ham3; ts: string[] } {
  let i = 0
  let vach = 0 // đang ở trong bao nhiêu cặp vạch | |
  const co = new Set<string>()
  const la = (c: string) => {
    const t = d.at(i)
    return i < d.length && t?.loai === 'dau' && t.ten === c
  }
  /** Mảnh tiếp theo có thể đứng liền sau để thành phép nhân ngầm: 2x, x(x+1), 2|x|. */
  const nhanNgam = () => i < d.length && (d[i].loai !== 'dau' || la('(') || (la('|') && !vach))

  const tong = (): Ham3 => {
    let a = tich()
    while (la('+') || la('-')) {
      const cong = la('+')
      i++
      const l = a
      const r = tich()
      a = cong ? (x, y, p) => l(x, y, p) + r(x, y, p) : (x, y, p) => l(x, y, p) - r(x, y, p)
    }
    return a
  }
  const tich = (): Ham3 => {
    let a = dauTru(mu)
    for (;;) {
      const l = a
      if (la('*') || la('/')) {
        const nhan = la('*')
        i++
        const r = dauTru(mu)
        a = nhan ? (x, y, p) => l(x, y, p) * r(x, y, p) : (x, y, p) => l(x, y, p) / r(x, y, p)
      } else if (nhanNgam()) {
        const [t, s] = [d[i - 1], d[i]]
        if (s.loai === 'so' && !s.hang && t.loai === 'so' && !t.hang) baoLoi('Giữa hai số còn thiếu dấu.')
        const r = mu()
        a = (x, y, p) => l(x, y, p) * r(x, y, p)
      } else return a
    }
  }
  const dauTru = (sau: () => Ham3): Ham3 => {
    if (la('+')) {
      i++
      return dauTru(sau)
    }
    if (!la('-')) return sau()
    i++
    const a = dauTru(sau)
    return (x, y, p) => -a(x, y, p)
  }
  const mu = (): Ham3 => {
    const a = goc()
    if (!la('^')) return a
    i++
    const b = dauTru(mu)
    return (x, y, p) => luyThua(a(x, y, p), b(x, y, p))
  }
  /** Đối số viết không ngoặc: sin 2x là sin(2x), còn √2x là (√2)·x. */
  const doiSo = (ten: string): Ham3 => {
    if (la('(')) return goc()
    if (!d[i]) baoLoi(`Thiếu phần sau "${ten === 'sqrt' ? '√' : ten}".`)
    if (la('-')) return dauTru(mu)
    let a = mu()
    while (ten !== 'sqrt' && d[i] && d[i].loai !== 'dau' && d[i].loai !== 'ham') {
      const l = a
      const r = mu()
      a = (x, y, p) => l(x, y, p) * r(x, y, p)
    }
    return a
  }
  const goc = (): Ham3 => {
    const t = d[i] ?? baoLoi('Phương trình còn viết dở.')
    i++
    if (t.loai === 'so') return () => t.v
    if (t.loai === 'bien') return t.ten === 'x' ? (x) => x : (_x, y) => y
    if (t.loai === 'ts') {
      co.add(t.ten)
      return (_x, _y, p) => p[t.ten]
    }
    if (t.loai === 'ham') {
      let luy: Ham3 | null = null
      if (la('^')) {
        i++ // sin²x
        luy = goc()
      }
      const f = HAM[t.ten]
      const a = doiSo(t.ten)
      const soMu = luy
      return soMu ? (x, y, p) => luyThua(f(a(x, y, p)), soMu(x, y, p)) : (x, y, p) => f(a(x, y, p))
    }
    if (t.ten === '(') {
      const ngoai = vach
      vach = 0
      const a = tong()
      if (!la(')')) baoLoi('Thiếu dấu đóng ngoặc ")".')
      i++
      vach = ngoai
      return a
    }
    if (t.ten === '|') {
      vach++
      const a = tong()
      if (!la('|')) baoLoi('Thiếu một vạch "|" của giá trị tuyệt đối.')
      i++
      vach--
      return (x, y, p) => Math.abs(a(x, y, p))
    }
    return baoLoi(t.ten === ')' ? 'Thừa dấu ")" hoặc trong ngoặc còn trống.' : `Trước hoặc sau dấu "${t.ten.replace('-', '−')}" còn thiếu.`)
  }
  const f = tong()
  if (i < d.length) baoLoi(la(')') ? 'Thừa dấu ")".' : 'Có chỗ chưa đúng, xem lại phương trình.')
  return { f, ts: [...co].sort() }
}

/** Viết lại cho đẹp: x^2 thành x², sqrt thành √, dấu trừ thật. */
const chuGon = (s: string, bien: Bien): string =>
  (bien === 'x' ? 'y = ' : 'z = ') +
  s
    .trim()
    .replace(/^\s*(y|z|f\s*\([^)]*\))\s*=\s*/i, '')
    .replace(/\^(\d+)/g, (_, m: string) => [...m].map((c) => MU_NHO[Number(c)]).join(''))
    .replace(/sqrt\s*/gi, '√')
    .replace(/\bpi\b/gi, 'π')
    .replace(/\s*\*\s*/g, '·')
    .replace(/\s*[-−]\s*/g, (_, vt: number) => (vt ? ' − ' : '−'))
    .replace(/\(\s*−\s*/g, '(−')
    .replace(/\s*\+\s*/g, ' + ')
    .replace(/(\d)\.(\d)/g, '$1,$2')

/** Đọc phương trình. `bien` là 'x' (hình phẳng, y = ...) hoặc 'xy' (không gian, z = ...). Sai thì trả lời báo. */
export function docCongThuc(goc: string, bien: Bien = 'x'): DocDuoc | { loi: string } {
  try {
    return { ...ghepHam(catManh(goc, bien)), chu: chuGon(goc, bien) }
  } catch (e) {
    if (e instanceof LoiGo) return { loi: e.message }
    throw e
  }
}
/** Đọc một số trong ô nhập, nhận cả biểu thức không có biến như π/2 hay √3. */
export function docHang(s: string): number {
  const x = docSo(s)
  if (Number.isFinite(x)) return x
  const r = docCongThuc(s.replace(/x/gi, '#'))
  const v = 'loi' in r || r.ts.length ? NaN : r.f(0, 0, {})
  return Math.abs(v) <= 1000 ? v : NaN
}

/* ---- Tìm điểm đặc biệt bằng số ---- */
const huuHan = Number.isFinite
/** Chỗ đồ thị đứt trong đoạn [a, b]: tiệm cận đứng hoặc bước nhảy. */
export function choDut(f: HamSo, a: number, b: number, N = 900): number[] {
  const ra: number[] = []
  const h = (b - a) / N
  let u = a
  let fu = f(a)
  for (let i = 1; i <= N; i++) {
    const v = a + i * h
    const fv = f(v)
    if (huuHan(fu) && huuHan(fv) && Math.abs(fv - fu) > 4 * h) {
      // Thu hẹp vào nửa có bước nhảy lớn hơn: chỗ dốc thật thì bước nhảy teo dần, chỗ đứt thì không.
      let [p, q, fp, fq] = [u, v, fu, fv]
      for (let j = 0; j < 40; j++) {
        const m = (p + q) / 2
        const fm = f(m)
        if (!huuHan(fm)) {
          ;[p, q, fp, fq] = [m, m, -1e9, 1e9]
          break
        }
        if (Math.abs(fm - fp) > Math.abs(fq - fm)) [q, fq] = [m, fm]
        else [p, fp] = [m, fm]
      }
      if (Math.abs(fq - fp) > 0.2 * Math.abs(fv - fu)) ra.push((p + q) / 2)
    } else if (!huuHan(fv) && i < N && huuHan(fu) && huuHan(f(v + h)) && Math.abs(fu) > 1 / h / 50) ra.push(v)
    u = v
    fu = fv
  }
  return ra
}
/** Mép của tập xác định trong [a, b], để nét vẽ chạm đúng điểm đầu. */
export function mepTap(f: HamSo, a: number, b: number, N = 600): number[] {
  const ra: number[] = []
  const h = (b - a) / N
  let co = huuHan(f(a))
  for (let i = 1; i <= N; i++) {
    const c = huuHan(f(a + i * h))
    if (c !== co) {
      let p = a + (i - 1) * h
      let q = a + i * h
      for (let j = 0; j < 45; j++) {
        const m = (p + q) / 2
        if (huuHan(f(m)) === co) p = m
        else q = m
      }
      ra.push(co ? p : q)
    }
    co = c
  }
  return ra
}

const TAM = 10
/** Nghiệm, cực đại, cực tiểu của f trên [−10, 10]. */
function phanTich(f: HamSo): { ng: number[]; cd: number[]; ct: number[] } {
  const N = 4000
  const h = (2 * TAM) / N
  const dut = choDut(f, -TAM, TAM, 2000)
  const ganDut = (x: number) => dut.some((c) => Math.abs(c - x) < 2 * h)
  const ng: number[] = []
  const cd: number[] = []
  const ct: number[] = []
  const them = (ds: number[], v: number) => {
    const x = lamTron(v)
    if (!ds.some((q) => Math.abs(q - x) < 1e-3)) ds.push(x)
  }
  let phang = 0
  for (let i = 0; i < N; i++) {
    const x = Number((-TAM + i * h).toFixed(6))
    const [a, b, c] = [f(x), f(x + h), f(x + 2 * h)]
    if (Math.abs(a) < 1e-12) them(ng, x)
    if (!huuHan(a) || !huuHan(b)) continue
    if (a === b) phang++
    if (Math.abs(a) >= 1e-12 && a * b < 0 && !ganDut(x)) them(ng, chiaDoi(f, x, x + h))
    if (!huuHan(c) || ganDut(x + h)) continue
    const lon = b >= a && b >= c && (b > a || b > c)
    const nho = b <= a && b <= c && (b < a || b < c)
    if (!lon && !nho) continue
    let l = x
    let r = x + 2 * h
    const s = lon ? 1 : -1
    for (let j = 0; j < 90; j++) {
      const u = l + (r - l) / 3
      const v = r - (r - l) / 3
      if (s * f(u) > s * f(v)) r = v
      else l = u
    }
    const m = (l + r) / 2
    if (m - x < 1e-7 || x + 2 * h - m < 1e-7) continue
    them(lon ? cd : ct, m)
    if (Math.abs(f(m)) < 1e-9) them(ng, m)
  }
  // Mép tập xác định cũng có thể là nghiệm, như √(2 − x²).
  for (const x of mepTap(f, -TAM, TAM, 2000)) if (Math.abs(f(x)) < 1e-5) them(ng, x)
  if (phang > N / 3) return { ng: ng.length > 50 ? [] : ng, cd: [], ct: [] }
  return { ng: ng.sort((a, b) => a - b), cd, ct }
}

/** Liệt kê tối đa hai điểm gần gốc O nhất, còn lại đếm số. */
function kePhang(ds: readonly DiemTen[]): string {
  if (!ds.length) return 'không có'
  const gan = [...ds].sort((a, b) => Math.abs(a.x) - Math.abs(b.x)).slice(0, 2).sort((a, b) => a.x - b.x)
  return gan.map((q) => td(q.x, q.y)).join(', ') + (ds.length > 2 ? ` và ${ds.length - 2} điểm nữa` : '')
}
const khuon = (goc: string, r: DocDuoc) => ({ id: 'go', ten: 'Tự gõ', nhom: '', ct: [], go: goc, ts: r.ts.map((k) => thamSo(k, 1)), viet: () => r.chu, nghia: {} })

/** Dựng phương trình y = f(x) từ chữ người dùng gõ, cùng khuôn với các mục có sẵn. */
export function goPhang(goc: string): PTPhang | { loi: string } {
  const r = docCongThuc(goc, 'x')
  if ('loi' in r) return r
  return {
    ...khuon(goc, r),
    tinh: (p) => {
      const ham = (x: number) => r.f(x, 0, p)
      const t = phanTich(ham)
      const cham = (ds: number[], ten: string) => ds.map((x) => ({ x, y: lamTron(ham(x)), ten }))
      const cd = cham(t.cd, 'Cực đại')
      const ct = cham(t.ct, 'Cực tiểu')
      const y0 = ham(0)
      return {
        ham, cuc: (a, b) => choDut(ham, a, b), mep: (a, b) => mepTap(ham, a, b), diem: [...cd, ...ct, ...catOx(t.ng)],
        dong: [['Cắt Ox', t.ng.length ? kePhang(catOx(t.ng)) : 'không cắt'], ['Cắt Oy', huuHan(y0) ? td(0, y0) : 'không cắt'], ['Cực đại', kePhang(cd)], ['Cực tiểu', kePhang(ct)], ['Khoảng đã xét', '−10 ≤ x ≤ 10']],
      }
    },
  }
}
/** Dựng mặt z = f(x, y) từ chữ người dùng gõ. */
export function goKhoi(goc: string): PTKhoi | { loi: string } {
  const r = docCongThuc(goc, 'xy')
  if ('loi' in r) return r
  return {
    ...khuon(goc, r),
    tinh: (p) => {
      const z0 = r.f(0, 0, p)
      return { mat: matNen((x, y) => r.f(x, y, p)), an: (x, y, z) => z - r.f(x, y, p), dong: [['Tại (0; 0)', huuHan(z0) ? 'z = ' + so(z0) : 'không xác định']] }
    },
  }
}
