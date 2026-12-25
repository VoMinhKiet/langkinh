// Model: đọc công thức hóa học và cân bằng phương trình bằng cách giải hệ bảo toàn nguyên tố. Thuần số, không DOM.

/** Đếm số nguyên tử trong công thức, hiểu ngoặc tròn, ngoặc vuông và hệ số trong ngoặc: "Ca(HCO3)2", "Na[Al(OH)4]". Polymer "(C2H4)n" tính cho một mắt xích. */
export function demNguyenTu(ct: string): Record<string, number> {
  if (ct.endsWith(')n')) ct = ct.slice(0, -1)
  const chong: Record<string, number>[] = [{}]
  const re = /([A-Z][a-z]?)(\d*)|([([])|([)\]])(\d*)/g
  let m: RegExpExecArray | null
  let toi = 0
  while ((m = re.exec(ct))) {
    if (m.index !== toi) throw new Error(`Công thức lạ: ${ct}`)
    toi = re.lastIndex
    const dinh = chong[chong.length - 1]
    if (m[1]) dinh[m[1]] = (dinh[m[1]] ?? 0) + (m[2] ? +m[2] : 1)
    else if (m[3]) chong.push({})
    else {
      const trong = chong.pop()!, k = m[5] ? +m[5] : 1, ngoai = chong[chong.length - 1]
      for (const n in trong) ngoai[n] = (ngoai[n] ?? 0) + trong[n] * k
    }
  }
  if (toi !== ct.length || chong.length !== 1) throw new Error(`Công thức lạ: ${ct}`)
  return chong[0]
}

const ucln = (a: number, b: number): number => (b ? ucln(b, a % b) : Math.abs(a))

/**
 * Hệ số nguyên nhỏ nhất của phương trình (vế trái trước, vế phải sau).
 * Trả về null nếu không cân bằng được, hoặc có nhiều hơn một cách cân bằng (khi đó phải cho sẵn hệ số).
 */
export function canBang(trai: readonly string[], phai: readonly string[]): number[] | null {
  const cot = [...trai.map((c) => demNguyenTu(c)), ...phai.map((c) => demNguyenTu(c))], n = cot.length
  const nguyenTo = [...new Set(cot.flatMap((c) => Object.keys(c)))]
  const A = nguyenTo.map((e) => cot.map((c, j) => (c[e] ?? 0) * (j < trai.length ? 1 : -1)))
  // khử Gauss trên số nguyên để không có sai số
  const tru: number[] = []
  let hang = 0
  for (let j = 0; j < n && hang < A.length; j++) {
    const i = A.findIndex((r, k) => k >= hang && r[j] !== 0)
    if (i < 0) continue
    ;[A[hang], A[i]] = [A[i], A[hang]]
    for (let k = 0; k < A.length; k++) {
      if (k === hang || A[k][j] === 0) continue
      const a = A[hang][j], b = A[k][j]
      A[k] = A[k].map((x, c) => x * a - A[hang][c] * b)
      const g = A[k].reduce((s, x) => ucln(s, x), 0) || 1
      A[k] = A[k].map((x) => x / g)
    }
    tru.push(j)
    hang++
  }
  if (tru.length !== n - 1) return null
  const tuDo = Array.from({ length: n }, (_, j) => j).find((j) => !tru.includes(j))!
  const mau = tru.reduce((s, j, i) => (s * A[i][j]) / ucln(s, A[i][j]), 1)
  const x = Array<number>(n).fill(0)
  x[tuDo] = Math.abs(mau)
  tru.forEach((j, i) => (x[j] = (-A[i][tuDo] * x[tuDo]) / A[i][j]))
  const g = x.reduce((s, v) => ucln(s, v), 0)
  const kq = x.map((v) => v / g)
  return kq.every((v) => v > 0 && Number.isInteger(v)) ? kq : null
}

/** Hai vế có cùng số nguyên tử mỗi nguyên tố không. */
export function daCanBang(trai: readonly [number, string][], phai: readonly [number, string][]): boolean {
  const tong = (ve: readonly [number, string][]) => {
    const t: Record<string, number> = {}
    for (const [k, c] of ve) for (const [e, s] of Object.entries(demNguyenTu(c))) t[e] = (t[e] ?? 0) + k * s
    return t
  }
  const a = tong(trai), b = tong(phai)
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].every((e) => a[e] === b[e])
}

const DUOI = '₀₁₂₃₄₅₆₇₈₉'
/** "Ca(HCO3)2" thành "Ca(HCO₃)₂". */
export const chiSoDuoi = (ct: string): string => ct.replace(/\d/g, (d) => DUOI[+d]).replace(/\)n(?!\p{L})/gu, ')ₙ')
/** Câu văn có công thức: viết hoa đầu câu, chữ số đứng sau kí hiệu nguyên tố hoặc ngoặc thành chỉ số dưới. */
export const chuDep = (cau: string): string => cau.replace(/([A-Za-z)\]])(\d+)/g, (_, truoc: string, so: string) => truoc + chiSoDuoi(so)).replace(/\)n(?!\p{L})/gu, ')ₙ').replace(/^[a-zà-ỹđ]/, (c) => c.toUpperCase())
