// Bảng tính nhỏ cho các bài Tin 7, 8, 9: tính công thức thật (địa chỉ tương đối, tuyệt đối, hàm), sao chép công thức. Thuần TS.
// Phạm vi: + - * / ^ %, so sánh, nối xâu &, địa chỉ ô, khối ô, các hàm SUM, AVERAGE, MAX, MIN, COUNT, COUNTIF, SUMIF, IF, AND, OR, NOT, ROUND.
// Khác Excel: dấu ngăn cách tham số luôn là dấu phẩy và số trong công thức viết bằng dấu chấm (như cài đặt tiếng Anh trong SGK).

export type GiaTriO = number | string | boolean | null
export class LoiO {
  readonly ma: string
  constructor(ma: string) {
    this.ma = ma
  }
}
export type KetQuaO = GiaTriO | LoiO
/** Nội dung các ô như người dùng gõ: số, chữ, hoặc công thức bắt đầu bằng dấu bằng. */
export type Bang = Readonly<Record<string, string | number>>

export interface DiaChi {
  cot: number
  hang: number
  /** Có dấu $ trước cột, trước hàng. */
  khoaCot: boolean
  khoaHang: boolean
}

export function tenCot(cot: number): string {
  let s = ''
  for (let c = cot; c >= 0; c = Math.floor(c / 26) - 1) s = String.fromCharCode(65 + (c % 26)) + s
  return s
}
export const tenO = (cot: number, hang: number): string => `${tenCot(cot)}${hang + 1}`
export const vietDiaChi = (d: DiaChi): string => `${d.khoaCot ? '$' : ''}${tenCot(d.cot)}${d.khoaHang ? '$' : ''}${d.hang + 1}`

export function docDiaChi(s: string): DiaChi | null {
  const m = /^(\$?)([A-Za-z]{1,2})(\$?)([1-9]\d*)$/.exec(s)
  if (!m) return null
  const cot = [...m[2].toUpperCase()].reduce((t, k) => t * 26 + k.charCodeAt(0) - 64, 0) - 1
  return { cot, hang: Number(m[4]) - 1, khoaCot: m[1] === '$', khoaHang: m[3] === '$' }
}

interface Tu {
  loai: 'so' | 'chuoi' | 'dau' | 'o' | 'ten'
  chu: string
  dau: number
}
/** Tách công thức thành từng mảnh. Kí tự lạ thì trả về null. */
export function tachTu(ct: string): Tu[] | null {
  const kq: Tu[] = []
  let i = 0
  while (i < ct.length) {
    const con = ct.slice(i)
    const m = /^\s+/.exec(con)
    if (m) {
      i += m[0].length
      continue
    }
    const thu: readonly (readonly [Tu['loai'], RegExp])[] = [
      ['chuoi', /^"[^"]*"/],
      ['o', /^\$?[A-Za-z]{1,2}\$?[1-9]\d*(?![A-Za-z0-9(])/],
      ['ten', /^[A-Za-z_]+/],
      ['so', /^(\d+(\.\d+)?|\.\d+)/],
      ['dau', /^(<=|>=|<>|[-+*/^&%=<>(),:])/],
    ]
    const g = thu.map(([loai, re]) => [loai, re.exec(con)] as const).find(([, x]) => x)
    if (!g) return null
    kq.push({ loai: g[0], chu: g[1]![0], dau: i })
    i += g[1]![0].length
  }
  return kq
}

/** Khối ô mà công thức dùng tới, để tô màu trên trang tính. */
export function vungDung(ct: string): { dau: DiaChi; cuoi: DiaChi }[] {
  const tu = ct.startsWith('=') ? tachTu(ct.slice(1)) : null
  const kq: { dau: DiaChi; cuoi: DiaChi }[] = []
  if (!tu) return kq
  for (let i = 0; i < tu.length; i++) {
    if (tu[i].loai !== 'o') continue
    const dau = docDiaChi(tu[i].chu)!
    if (tu[i + 1]?.chu === ':' && tu[i + 2]?.loai === 'o') {
      kq.push({ dau, cuoi: docDiaChi(tu[i + 2].chu)! })
      i += 2
    } else kq.push({ dau, cuoi: dau })
  }
  return kq
}

/** Sao chép công thức sang ô lệch `dCot` cột, `dHang` hàng: địa chỉ tương đối đổi theo, địa chỉ có $ giữ nguyên. */
export function saoChep(ct: string, dCot: number, dHang: number): string {
  if (!ct.startsWith('=')) return ct
  const than = ct.slice(1)
  const tu = tachTu(than)
  if (!tu) return ct
  let kq = '='
  let cu = 0
  for (const t of tu) {
    kq += than.slice(cu, t.dau)
    cu = t.dau + t.chu.length
    if (t.loai !== 'o') {
      kq += t.chu
      continue
    }
    const d = docDiaChi(t.chu)!
    const moi = { ...d, cot: d.khoaCot ? d.cot : d.cot + dCot, hang: d.khoaHang ? d.hang : d.hang + dHang }
    kq += moi.cot < 0 || moi.hang < 0 ? '#REF!' : vietDiaChi(moi)
  }
  return kq + than.slice(cu)
}

class Hong extends Error {
  readonly loi: LoiO
  constructor(ma: string) {
    super(ma)
    this.loi = new LoiO(ma)
  }
}

type Vung = { vung: KetQuaO[] }
const laVung = (v: KetQuaO | Vung): v is Vung => typeof v === 'object' && v !== null && 'vung' in v

const laSo = (v: KetQuaO): number => {
  if (v instanceof LoiO) throw new Hong(v.ma)
  if (typeof v === 'number') return v
  if (v === null) return 0
  if (typeof v === 'boolean') return v ? 1 : 0
  const s = v.trim()
  if (s !== '' && Number.isFinite(Number(s))) return Number(s)
  throw new Hong('#VALUE!')
}
const chuoi = (v: KetQuaO): string => {
  if (v instanceof LoiO) throw new Hong(v.ma)
  return v === null ? '' : typeof v === 'boolean' ? (v ? 'TRUE' : 'FALSE') : String(v)
}
const dungSai = (v: KetQuaO): boolean => {
  if (v instanceof LoiO) throw new Hong(v.ma)
  if (typeof v === 'string') throw new Hong('#VALUE!')
  return v === null ? false : typeof v === 'boolean' ? v : v !== 0
}
/** So sánh như Excel: số nhỏ hơn chữ, chữ không phân biệt hoa thường. */
function soSanh(a: KetQuaO, b: KetQuaO): number {
  if (a instanceof LoiO) throw new Hong(a.ma)
  if (b instanceof LoiO) throw new Hong(b.ma)
  const [x, y] = [a ?? (typeof b === 'string' ? '' : 0), b ?? (typeof a === 'string' ? '' : 0)]
  const hang = (v: GiaTriO) => (typeof v === 'number' ? 0 : typeof v === 'string' ? 1 : 2)
  if (hang(x) !== hang(y)) return hang(x) - hang(y)
  if (typeof x === 'string' && typeof y === 'string') return x.toLocaleLowerCase('vi').localeCompare(y.toLocaleLowerCase('vi'), 'vi')
  return Number(x) - Number(y)
}

/** Điều kiện của COUNTIF, SUMIF: một giá trị, hoặc xâu dạng ">=10", "<>An". */
export function khopDieuKien(v: KetQuaO, dk: KetQuaO): boolean {
  if (v instanceof LoiO || dk instanceof LoiO) return false
  if (typeof dk !== 'string') return v === dk
  const m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(dk)!
  const [dau, ve] = [m[1] ?? '=', m[2]]
  const so = ve.trim() !== '' && Number.isFinite(Number(ve)) ? Number(ve) : null
  if (so !== null) {
    if (typeof v !== 'number') return dau === '<>'
    const d = v - so
    return dau === '=' ? d === 0 : dau === '<>' ? d !== 0 : dau === '<' ? d < 0 : dau === '>' ? d > 0 : dau === '<=' ? d <= 0 : d >= 0
  }
  const bang = chuoi(v).toLocaleLowerCase('vi') === ve.toLocaleLowerCase('vi')
  if (dau === '=') return bang
  if (dau === '<>') return !bang
  if (typeof v !== 'string') return false
  const d = soSanh(v, ve)
  return dau === '<' ? d < 0 : dau === '>' ? d > 0 : dau === '<=' ? d <= 0 : d >= 0
}

export class TrangTinh {
  private readonly nho = new Map<string, KetQuaO>()
  private readonly dangTinh = new Set<string>()
  readonly bang: Bang
  constructor(bang: Bang) {
    this.bang = bang
  }

  giaTri(o: string): KetQuaO {
    const cu = this.nho.get(o)
    if (cu !== undefined) return cu
    const nd = this.bang[o]
    if (nd === undefined || nd === '') return null
    if (typeof nd === 'number') return nd
    if (!nd.startsWith('=')) return nd.trim() !== '' && Number.isFinite(Number(nd)) ? Number(nd) : nd
    if (this.dangTinh.has(o)) return new LoiO('#CIRC!')
    this.dangTinh.add(o)
    const kq = this.tinh(nd)
    this.dangTinh.delete(o)
    this.nho.set(o, kq)
    return kq
  }

  tinh(ct: string): KetQuaO {
    const tu = tachTu(ct.slice(1))
    if (!tu) return new LoiO(ct.includes('#REF!') ? '#REF!' : '#NAME?')
    let i = 0
    const xem = () => tu[i]?.chu
    const an = (chu: string) => {
      if (xem() !== chu) throw new Hong('#NAME?')
      i++
    }
    const giaTriVung = (a: DiaChi, b: DiaChi): KetQuaO[] => {
      const kq: KetQuaO[] = []
      for (let h = Math.min(a.hang, b.hang); h <= Math.max(a.hang, b.hang); h++) for (let c = Math.min(a.cot, b.cot); c <= Math.max(a.cot, b.cot); c++) kq.push(this.giaTri(tenO(c, h)))
      return kq
    }
    const don = (v: KetQuaO | Vung): KetQuaO => {
      if (laVung(v)) throw new Hong('#VALUE!')
      return v
    }
    const nguyenTo = (): KetQuaO | Vung => {
      const t = tu[i++]
      if (!t) throw new Hong('#NAME?')
      if (t.loai === 'so') return Number(t.chu)
      if (t.loai === 'chuoi') return t.chu.slice(1, -1)
      if (t.loai === 'o') {
        const a = docDiaChi(t.chu)!
        if (xem() !== ':') return this.giaTri(tenO(a.cot, a.hang))
        i++
        const b = tu[i]?.loai === 'o' ? docDiaChi(tu[i++].chu)! : null
        if (!b) throw new Hong('#NAME?')
        return { vung: giaTriVung(a, b) }
      }
      if (t.chu === '(') {
        const v = bieuThuc()
        an(')')
        return v
      }
      if (t.loai === 'ten') {
        const ten = t.chu.toUpperCase()
        if (xem() !== '(') {
          if (ten === 'TRUE' || ten === 'FALSE') return ten === 'TRUE'
          throw new Hong('#NAME?')
        }
        i++
        const ts: (KetQuaO | Vung)[] = []
        if (xem() !== ')') {
          for (;;) {
            // Lỗi trong tham số không dùng tới của IF thì không làm hỏng cả công thức.
            ts.push(bieuThuc())
            if (xem() !== ',') break
            i++
          }
        }
        an(')')
        return this.goiHam(ten, ts)
      }
      throw new Hong('#NAME?')
    }
    const phanTram = (): KetQuaO | Vung => {
      let v = nguyenTo()
      while (xem() === '%') {
        i++
        v = laSo(don(v)) / 100
      }
      return v
    }
    const am = (): KetQuaO | Vung => {
      if (xem() === '-') {
        i++
        return -laSo(don(am()))
      }
      if (xem() === '+') {
        i++
        return am()
      }
      return phanTram()
    }
    const tang = (con: () => KetQuaO | Vung, dau: readonly string[], lam: (d: string, a: KetQuaO, b: KetQuaO) => KetQuaO) => (): KetQuaO | Vung => {
      let v = con()
      while (dau.includes(xem())) {
        const d = tu[i++].chu
        v = lam(d, don(v), don(con()))
      }
      return v
    }
    const mu = tang(am, ['^'], (_, a, b) => laSo(a) ** laSo(b))
    const nhan = tang(mu, ['*', '/'], (d, a, b) => {
      const [x, y] = [laSo(a), laSo(b)]
      if (d === '/' && y === 0) throw new Hong('#DIV/0!')
      return d === '*' ? x * y : x / y
    })
    const cong = tang(nhan, ['+', '-'], (d, a, b) => (d === '+' ? laSo(a) + laSo(b) : laSo(a) - laSo(b)))
    const noi = tang(cong, ['&'], (_, a, b) => chuoi(a) + chuoi(b))
    const bieuThuc = tang(noi, ['=', '<>', '<', '>', '<=', '>='], (d, a, b) => {
      const k = soSanh(a, b)
      return d === '=' ? k === 0 : d === '<>' ? k !== 0 : d === '<' ? k < 0 : d === '>' ? k > 0 : d === '<=' ? k <= 0 : k >= 0
    })
    try {
      const v = don(bieuThuc())
      if (i < tu.length) throw new Hong('#NAME?')
      return v ?? 0
    } catch (e) {
      if (e instanceof Hong) return e.loi
      throw e
    }
  }

  private goiHam(ten: string, ts: readonly (KetQuaO | Vung)[]): KetQuaO {
    const thieu = (it: number, nhieu: number) => {
      if (ts.length < it || ts.length > nhieu) throw new Hong('#NAME?')
    }
    const o = (k: number): KetQuaO => {
      const v = ts[k]
      if (v === undefined) return null
      if (laVung(v)) throw new Hong('#VALUE!')
      return v
    }
    /** Các số trong tham số: trong khối ô thì bỏ qua chữ và ô trống, gõ thẳng thì phải là số. */
    const cacSo = (): number[] =>
      ts.flatMap((v) => {
        if (!laVung(v)) return [laSo(v)]
        return v.vung.flatMap((x) => {
          if (x instanceof LoiO) throw new Hong(x.ma)
          return typeof x === 'number' ? [x] : []
        })
      })
    const vung = (k: number): KetQuaO[] => {
      const v = ts[k]
      return v !== undefined && laVung(v) ? v.vung : [v ?? null]
    }
    switch (ten) {
      case 'SUM': return cacSo().reduce((a, b) => a + b, 0)
      case 'AVERAGE': {
        const s = cacSo()
        if (s.length === 0) throw new Hong('#DIV/0!')
        return s.reduce((a, b) => a + b, 0) / s.length
      }
      case 'MAX': return Math.max(...(cacSo().length ? cacSo() : [0]))
      case 'MIN': return Math.min(...(cacSo().length ? cacSo() : [0]))
      case 'COUNT': return ts.reduce<number>((t, v) => t + (laVung(v) ? v.vung.filter((x) => typeof x === 'number').length : typeof v === 'number' ? 1 : 0), 0)
      case 'COUNTIF': {
        thieu(2, 2)
        const dk = o(1)
        return vung(0).filter((v) => khopDieuKien(v, dk)).length
      }
      case 'SUMIF': {
        thieu(2, 3)
        const dk = o(1)
        const cong = ts.length === 3 ? vung(2) : vung(0)
        return vung(0).reduce<number>((t, v, k) => (khopDieuKien(v, dk) && typeof cong[k] === 'number' ? t + (cong[k] as number) : t), 0)
      }
      case 'IF': {
        thieu(2, 3)
        return dungSai(o(0)) ? o(1) : ts.length === 3 ? o(2) : false
      }
      case 'AND': return ts.flatMap((v) => (laVung(v) ? v.vung : [v])).every(dungSai)
      case 'OR': return ts.flatMap((v) => (laVung(v) ? v.vung : [v])).some(dungSai)
      case 'NOT':
        thieu(1, 1)
        return !dungSai(o(0))
      case 'ROUND': {
        thieu(2, 2)
        const [x, k] = [laSo(o(0)), 10 ** laSo(o(1))]
        return (Math.sign(x) * Math.round(Math.abs(x) * k + 1e-9)) / k
      }
      default: throw new Hong('#NAME?')
    }
  }
}

/** Viết giá trị thành chữ trong lời văn: số dùng dấu phẩy thập phân, tối đa hai chữ số lẻ, nhóm ba chữ số khi `nhom`. */
export function vietO(v: KetQuaO, nhom = false): string {
  return viet(v, nhom ? ' ' : '', ',')
}
/** Viết giá trị như phần mềm bảng tính trong SGK: dấu chấm thập phân, dấu phẩy ngăn hàng nghìn. */
export function vietTrongO(v: KetQuaO, nhom = false): string {
  return viet(v, nhom ? ',' : '', '.')
}
function viet(v: KetQuaO, ngan: string, thapPhan: string): string {
  if (v === null) return ''
  if (v instanceof LoiO) return v.ma
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE'
  if (typeof v === 'string') return v
  const s = String(Math.round((v + Math.sign(v) * 1e-9) * 100) / 100)
  const [a, b] = s.split('.')
  return a.replace(/\B(?=(\d{3})+$)/g, ngan) + (b ? thapPhan + b : '')
}

/** Vị trí của một ô so với ô khác, tính theo bước lên xuống trái phải (để đi con trỏ). */
export function trongKhoi(cot: number, hang: number, v: { dau: DiaChi; cuoi: DiaChi }): boolean {
  return cot >= Math.min(v.dau.cot, v.cuoi.cot) && cot <= Math.max(v.dau.cot, v.cuoi.cot) && hang >= Math.min(v.dau.hang, v.cuoi.hang) && hang <= Math.max(v.dau.hang, v.cuoi.hang)
}
