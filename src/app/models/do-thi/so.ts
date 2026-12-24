// Model: số học dùng chung của công cụ đồ thị: viết số kiểu SGK, giải đa thức, chia đôi khoảng.
import type { Dong, DiemTen, HamSo } from './kieu.ts'

/** Sai số máy tính quanh 0 thì coi là 0. */
export const lam = (x: number): number => (Math.abs(x) < 1e-9 ? 0 : x)
/** Kết quả dò bằng số: rất sát một số tròn ba chữ số lẻ thì lấy số tròn đó. */
export const lamTron = (x: number): number => {
  const t = Number(x.toFixed(6))
  const g = Number(x.toFixed(3))
  return lam(Math.abs(t - g) < 2e-6 ? g : t)
}
/** Số kiểu SGK: phẩy thập phân, dấu trừ thật, tối đa `le` chữ số lẻ. */
export const so = (x: number, le = 2): string => String(lam(Number(x.toFixed(le)))).replace('-', '−').replace('.', ',')
/** Như `so`, thêm dấu ≈ khi phải làm tròn. */
export const xap = (x: number): string => (Math.abs(x - Number(x.toFixed(2))) > 1e-7 ? '≈\u00a0' : '') + so(x)
export const td = (x: number, y: number): string => `(${so(x)}; ${so(y)})`
export const td3 = (q: readonly number[]): string => `(${q.map((v) => so(v)).join('; ')})`

/** Đọc số người dùng gõ: nhận 1,5 · 1.5 · 1/2 · −3. Không phải số thì trả NaN. */
export function docSo(s: string): number {
  const p = s.trim().replace(/−/g, '-').replace(/,/g, '.').split('/')
  if (p.length > 2 || p.some((v) => !/^[-+]?(\d+\.?\d*|\.\d+)$/.test(v.trim()))) return NaN
  const v = p.length === 2 ? Number(p[0]) / Number(p[1]) : Number(p[0])
  return Math.abs(v) <= 1000 ? v : NaN
}

/** Viết tổng các hạng tử: [[1,'x²'],[-2,'x'],[-3,'']] thành "x² − 2x − 3". */
export function tong(ds: readonly (readonly [number, string])[]): string {
  let s = ''
  for (const [h, c] of ds) {
    if (lam(h) === 0) continue
    const a = Math.abs(h)
    const chu = c && a === 1 ? c : so(a) + c
    s += s === '' ? (h < 0 ? '−' : '') + chu : (h < 0 ? ' − ' : ' + ') + chu
  }
  return s || '0'
}
/** Viết "(x − 2)", hoặc chỉ "x" khi a = 0. */
export const lech = (v: string, a: number): string => (lam(a) === 0 ? v : `(${v} ${a > 0 ? '−' : '+'} ${so(Math.abs(a))})`)

/** Lời cho tham số cộng thêm ở cuối: nó dời hình lên hay xuống bao nhiêu. */
export const doiCao = (ten: string, hinh: string, v: number): string => (lam(v) === 0 ? `${ten} = 0: ${hinh} chưa bị dời lên hay xuống.` : `${ten} dời ${hinh} ${v > 0 ? 'lên' : 'xuống'} ${so(Math.abs(v))} đơn vị.`)

/** Viết số theo π khi là bội của π/12, để đọc đồ thị lượng giác như trong sách. */
export function vietPi(x: number): string {
  const n = Math.round((x * 12) / Math.PI)
  if (Math.abs((n * Math.PI) / 12 - x) > 1e-9) return so(x)
  if (!n) return '0'
  const uoc = (a: number, b: number): number => (b ? uoc(b, a % b) : a)
  const g = uoc(Math.abs(n), 12)
  const t = Math.abs(n) / g
  const m = 12 / g
  return (n < 0 ? '−' : '') + (t === 1 ? '' : t) + 'π' + (m === 1 ? '' : '/' + m)
}

/** Nấc đẹp gần `tho` nhất: 1, 2, 5, 10, 20, 50... */
export function buocDep(tho: number): number {
  const m = 10 ** Math.floor(Math.log10(tho))
  const t = tho / m
  return (t < 1.5 ? 1 : t < 3.5 ? 2 : t < 7.5 ? 5 : 10) * m
}

export const daThuc = (h: readonly number[], x: number): number => h.reduce((s, c) => s * x + c, 0)
/** Chia đôi khoảng [a, b] có g đổi dấu để tìm nghiệm của g. */
export function chiaDoi(g: HamSo, a: number, b: number): number {
  let ga = g(a)
  for (let j = 0; j < 70; j++) {
    const m = (a + b) / 2
    const gm = g(m)
    if (ga * gm <= 0) b = m
    else {
      a = m
      ga = gm
    }
  }
  return (a + b) / 2
}
/** Nghiệm thực của đa thức (hệ số từ bậc cao xuống): chặn giữa các điểm cực trị rồi chia đôi. */
export function nghiem(heSo: readonly number[]): number[] {
  let h = heSo
  while (h.length > 1 && lam(h[0]) === 0) h = h.slice(1)
  const n = h.length - 1
  if (n < 1) return []
  if (n === 1) return [lam(-h[1] / h[0])]
  if (n === 2) {
    const D = h[1] * h[1] - 4 * h[0] * h[2]
    if (Math.abs(D) < 1e-10) return [lam(-h[1] / (2 * h[0]))]
    if (D < 0) return []
    return [(-h[1] - Math.sqrt(D)) / (2 * h[0]), (-h[1] + Math.sqrt(D)) / (2 * h[0])].sort((a, b) => a - b).map(lam)
  }
  const cuc = nghiem(h.slice(0, -1).map((c, i) => c * (n - i)))
  const M = 1 + Math.max(...h.slice(1).map((c) => Math.abs(c / h[0])))
  const moc = [-M, ...cuc, M]
  const la0 = (x: number) => Math.abs(daThuc(h, x)) < 1e-9 * (1 + Math.abs(x) ** n)
  const ra = cuc.filter(la0)
  for (let i = 0; i + 1 < moc.length; i++) {
    const [a, b] = [moc[i], moc[i + 1]]
    if (la0(a) || la0(b) || daThuc(h, a) * daThuc(h, b) > 0) continue
    ra.push(chiaDoi((x) => daThuc(h, x), a, b))
  }
  return [...new Set(ra.map((x) => lam(Number(x.toFixed(9)))))].sort((a, b) => a - b)
}

export const catOx = (ds: readonly number[]): DiemTen[] => ds.map((x) => ({ x, y: 0, ten: '' }))
export const dongCatOx = (ds: readonly number[]): Dong => ['Cắt Ox', ds.length ? ds.map((x) => td(x, 0)).join(', ') : 'không cắt']
