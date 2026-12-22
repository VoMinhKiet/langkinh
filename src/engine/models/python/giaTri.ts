// Giá trị trong Python và các phép tính trên chúng, đúng theo Python 3. Thuần TS.
// Số nguyên dùng bigint nên không bao giờ tràn, giống Python. Chỉ có các kiểu cần cho SGK: int, float, str, bool, NoneType, list, tuple, range, hàm.

export type GiaTri =
  | { k: 'int'; v: bigint }
  | { k: 'float'; v: number }
  | { k: 'str'; v: string }
  | { k: 'bool'; v: boolean }
  | { k: 'none' }
  | { k: 'list'; v: GiaTri[] }
  | { k: 'tuple'; v: GiaTri[] }
  | { k: 'range'; tu: bigint; den: bigint; buoc: bigint }
  | { k: 'ham'; ten: string; coSan: boolean }
  | { k: 'module'; ten: string }
  | { k: 'kieu'; ten: string }

/** Lỗi khi chạy (hoặc khi đọc) chương trình: tên và lời báo giống Python, kèm lời giải thích tiếng Việt. */
export class LoiPython extends Error {
  readonly ten: string
  readonly giai: string
  dong: number
  constructor(ten: string, thongBao: string, giai: string, dong = 0) {
    super(thongBao)
    this.ten = ten
    this.giai = giai
    this.dong = dong
  }
}

export const NONE: GiaTri = { k: 'none' }
export const nguyen = (v: number | bigint): GiaTri => ({ k: 'int', v: BigInt(v) })
export const thuc = (v: number): GiaTri => ({ k: 'float', v })
export const xau = (v: string): GiaTri => ({ k: 'str', v })
export const lgic = (v: boolean): GiaTri => ({ k: 'bool', v })
export const danhSach = (v: GiaTri[]): GiaTri => ({ k: 'list', v })

const TEN_KIEU: Record<GiaTri['k'], string> = { int: 'int', float: 'float', str: 'str', bool: 'bool', none: 'NoneType', list: 'list', tuple: 'tuple', range: 'range', ham: 'function', module: 'module', kieu: 'type' }
export const tenKieu = (g: GiaTri): string => (g.k === 'ham' && g.coSan ? 'builtin_function_or_method' : TEN_KIEU[g.k])

/** Tên kiểu dữ liệu bằng tiếng Việt, đúng cách gọi của SGK. */
export const KIEU_VIET: Partial<Record<string, string>> = { int: 'số nguyên', float: 'số thực', str: 'xâu kí tự', bool: 'lôgic', list: 'danh sách', NoneType: 'không có gì', tuple: 'bộ giá trị', range: 'vùng giá trị' }

/** Viết số thực như Python: 0.5, 2.0, 1e+16, 1e-05. */
export function vietThuc(v: number): string {
  if (Number.isNaN(v)) return 'nan'
  if (!Number.isFinite(v)) return v > 0 ? 'inf' : '-inf'
  if (v === 0) return Object.is(v, -0) ? '-0.0' : '0.0'
  const [so, mu] = v.toExponential().split('e')
  const e = Number(mu)
  if (e < -4 || e >= 16) return `${so}e${e < 0 ? '-' : '+'}${String(Math.abs(e)).padStart(2, '0')}`
  const s = String(v) // trong khoảng này JS không bao giờ viết dạng mũ
  return s.includes('.') ? s : s + '.0'
}

function vietXau(s: string): string {
  const nhay = s.includes("'") && !s.includes('"') ? '"' : "'"
  let kq = ''
  for (const c of s) {
    if (c === '\\') kq += '\\\\'
    else if (c === '\n') kq += '\\n'
    else if (c === '\t') kq += '\\t'
    else if (c === nhay) kq += '\\' + c
    else kq += c
  }
  return nhay + kq + nhay
}

/** Cách Python viết giá trị trong chương trình (hàm repr). */
export function vietMa(g: GiaTri): string {
  switch (g.k) {
    case 'int': return g.v.toString()
    case 'float': return vietThuc(g.v)
    case 'str': return vietXau(g.v)
    case 'bool': return g.v ? 'True' : 'False'
    case 'none': return 'None'
    case 'list': return `[${g.v.map(vietMa).join(', ')}]`
    case 'tuple': return g.v.length === 1 ? `(${vietMa(g.v[0])},)` : `(${g.v.map(vietMa).join(', ')})`
    case 'range': return g.buoc === 1n ? `range(${g.tu}, ${g.den})` : `range(${g.tu}, ${g.den}, ${g.buoc})`
    case 'ham': return g.coSan ? `<built-in function ${g.ten}>` : `<function ${g.ten}>`
    case 'module': return `<module '${g.ten}'>`
    case 'kieu': return `<class '${g.ten}'>`
  }
}

/** Cách lệnh print hiện giá trị (hàm str): xâu thì không có dấu nháy. */
export const vietIn = (g: GiaTri): string => (g.k === 'str' ? g.v : vietMa(g))

export function laDung(g: GiaTri): boolean {
  switch (g.k) {
    case 'int': return g.v !== 0n
    case 'float': return g.v !== 0
    case 'str': return g.v !== ''
    case 'bool': return g.v
    case 'none': return false
    case 'list':
    case 'tuple': return g.v.length > 0
    case 'range': return doDaiRange(g) > 0
    default: return true
  }
}

export function doDaiRange(g: { tu: bigint; den: bigint; buoc: bigint }): number {
  const n = g.buoc > 0n ? (g.den - g.tu + g.buoc - 1n) / g.buoc : (g.tu - g.den - g.buoc - 1n) / -g.buoc
  return n > 0n ? Number(n) : 0
}

/** Các phần tử để duyệt bằng for, hoặc null nếu kiểu này không duyệt được. */
export function phanTu(g: GiaTri): GiaTri[] | null {
  if (g.k === 'list' || g.k === 'tuple') return g.v
  if (g.k === 'str') return [...g.v].map(xau)
  if (g.k === 'range') return Array.from({ length: doDaiRange(g) }, (_, i) => nguyen(g.tu + BigInt(i) * g.buoc))
  return null
}

type So = { k: 'int'; v: bigint } | { k: 'float'; v: number }
/** Số để tính toán: bool được coi là 0 hoặc 1 như Python. */
export function so(g: GiaTri): So | null {
  if (g.k === 'int' || g.k === 'float') return g
  if (g.k === 'bool') return { k: 'int', v: g.v ? 1n : 0n }
  return null
}

export function bangNhau(a: GiaTri, b: GiaTri): boolean {
  const x = so(a)
  const y = so(b)
  if (x && y) return x.k === 'int' && y.k === 'int' ? x.v === y.v : Number(x.v) === Number(y.v)
  if (a.k === 'str' && b.k === 'str') return a.v === b.v
  if (a.k === 'none' && b.k === 'none') return true
  if ((a.k === 'list' && b.k === 'list') || (a.k === 'tuple' && b.k === 'tuple')) return a.v.length === b.v.length && a.v.every((p, i) => bangNhau(p, b.v[i]))
  // type(x) == int: tên kiểu vừa là một kiểu, vừa là lệnh đổi kiểu.
  if ((a.k === 'kieu' || a.k === 'ham') && (b.k === 'kieu' || b.k === 'ham') && (a.k === 'kieu' || b.k === 'kieu')) return a.ten === b.ten
  return a === b
}

/** So sánh thứ tự: âm, 0, dương. Xâu so theo mã Unicode từng kí tự. */
export function soThuTu(a: GiaTri, b: GiaTri, dau: string): number {
  const x = so(a)
  const y = so(b)
  if (x && y) return x.v < y.v ? -1 : x.v > y.v ? 1 : 0
  if (a.k === 'str' && b.k === 'str') {
    const u = [...a.v]
    const v = [...b.v]
    for (let i = 0; i < Math.min(u.length, v.length); i++) if (u[i] !== v[i]) return u[i].codePointAt(0)! - v[i].codePointAt(0)!
    return u.length - v.length
  }
  if ((a.k === 'list' && b.k === 'list') || (a.k === 'tuple' && b.k === 'tuple')) {
    for (let i = 0; i < Math.min(a.v.length, b.v.length); i++) if (!bangNhau(a.v[i], b.v[i])) return soThuTu(a.v[i], b.v[i], dau)
    return a.v.length - b.v.length
  }
  throw new LoiPython('TypeError', `'${dau}' not supported between instances of '${tenKieu(a)}' and '${tenKieu(b)}'`, `Không so sánh được ${moTaKieu(a)} với ${moTaKieu(b)}.`)
}

export const moTaKieu = (g: GiaTri): string => KIEU_VIET[tenKieu(g)] ?? tenKieu(g)

/** Chia lấy phần nguyên làm tròn xuống (về phía âm vô cực) và số dư cùng dấu với số chia, như Python. */
export function chiaNguyen(a: bigint, b: bigint): [bigint, bigint] {
  let q = a / b
  let r = a % b
  if (r !== 0n && r < 0n !== b < 0n) {
    r += b
    q -= 1n
  }
  return [q, r]
}

function duThuc(a: number, b: number): number {
  const r = a % b
  if (r === 0) return b < 0 ? -0 : 0
  return r < 0 !== b < 0 ? r + b : r
}

const chiaKhong = (thongBao: string) => new LoiPython('ZeroDivisionError', thongBao, 'Không chia được cho số 0.')

/** Phép toán hai ngôi trên hai giá trị. */
export function tinhHaiNgoi(op: string, a: GiaTri, b: GiaTri): GiaTri {
  const x = so(a)
  const y = so(b)
  if (x && y) return tinhSo(op, x, y)
  if (op === '+' && a.k === 'str' && b.k === 'str') return xau(a.v + b.v)
  if (op === '+' && a.k === 'list' && b.k === 'list') return danhSach([...a.v, ...b.v])
  if (op === '+' && a.k === 'tuple' && b.k === 'tuple') return { k: 'tuple', v: [...a.v, ...b.v] }
  if (op === '*') {
    const [day, lan] = y?.k === 'int' ? [a, y] : [b, x]
    if (lan?.k === 'int' && (day.k === 'str' || day.k === 'list' || day.k === 'tuple')) {
      const n = lan.v > 0n ? Number(lan.v) : 0
      if (day.k === 'str') return xau(day.v.repeat(n))
      return { k: day.k, v: Array.from({ length: n }, () => day.v).flat() }
    }
  }
  if (op === '+' && (a.k === 'str' || b.k === 'str')) {
    if (a.k === 'str') throw new LoiPython('TypeError', `can only concatenate str (not "${tenKieu(b)}") to str`, `Không nối được xâu kí tự với ${moTaKieu(b)}. Dùng str() để đổi sang xâu trước.`)
    throw new LoiPython('TypeError', `unsupported operand type(s) for +: '${tenKieu(a)}' and 'str'`, `Không cộng được ${moTaKieu(a)} với xâu kí tự.`)
  }
  throw new LoiPython('TypeError', `unsupported operand type(s) for ${op === '**' ? '** or pow()' : op}: '${tenKieu(a)}' and '${tenKieu(b)}'`, `Phép ${op} không dùng được cho ${moTaKieu(a)} và ${moTaKieu(b)}.`)
}

function tinhSo(op: string, x: So, y: So): GiaTri {
  if (op === '/') {
    if (Number(y.v) === 0) throw chiaKhong(x.k === 'int' && y.k === 'int' ? 'division by zero' : 'float division by zero')
    return thuc(Number(x.v) / Number(y.v))
  }
  if (x.k === 'int' && y.k === 'int') {
    switch (op) {
      case '+': return nguyen(x.v + y.v)
      case '-': return nguyen(x.v - y.v)
      case '*': return nguyen(x.v * y.v)
      case '//':
        if (y.v === 0n) throw chiaKhong('integer division or modulo by zero')
        return nguyen(chiaNguyen(x.v, y.v)[0])
      case '%':
        if (y.v === 0n) throw chiaKhong('integer division or modulo by zero')
        return nguyen(chiaNguyen(x.v, y.v)[1])
      case '**':
        if (y.v >= 0n) {
          if (y.v > 5000n) throw new LoiPython('ChuaHoTro', 'lũy thừa quá lớn', 'Số mũ quá lớn, bộ chạy trong bài không tính.')
          return nguyen(x.v ** y.v)
        }
        if (x.v === 0n) throw chiaKhong('0.0 cannot be raised to a negative power')
        return thuc(Number(x.v) ** Number(y.v))
    }
  }
  const a = Number(x.v)
  const b = Number(y.v)
  switch (op) {
    case '+': return thuc(a + b)
    case '-': return thuc(a - b)
    case '*': return thuc(a * b)
    case '//':
      if (b === 0) throw chiaKhong('float floor division by zero')
      return thuc(Math.floor((a - duThuc(a, b)) / b + 0.5))
    case '%':
      if (b === 0) throw chiaKhong('float modulo')
      return thuc(duThuc(a, b))
    case '**': {
      if (a < 0 && !Number.isInteger(b)) throw new LoiPython('ChuaHoTro', 'số phức', 'Lũy thừa này cho số phức, bộ chạy trong bài không tính.')
      if (a === 0 && b < 0) throw chiaKhong('0.0 cannot be raised to a negative power')
      return thuc(a ** b)
    }
  }
  throw new LoiPython('ChuaHoTro', op, `Bộ chạy trong bài chưa có phép ${op}.`)
}

/** round(x, n) như Python: làm tròn theo giá trị nhị phân thật, gặp đúng chính giữa thì về số chẵn. */
export function lamTron(v: number, n = 0): number {
  if (!Number.isFinite(v)) return v
  if (n < 0) {
    const m = 10 ** -n
    const q = v / m
    const f = Math.floor(q)
    return (q - f === 0.5 ? (f % 2 === 0 ? f : f + 1) : Math.round(q)) * m
  }
  const du = Math.abs(v).toFixed(Math.min(100, n + 60)) // đủ dài để thấy có đúng chính giữa không
  const cham = du.indexOf('.')
  const sau = du.slice(cham + 1 + n)
  if (/^50*$/.test(sau)) {
    const giu = (n === 0 ? du.slice(0, cham) : du.slice(0, cham + 1 + n)).replace('.', '')
    const cu = BigInt(giu)
    const chan = cu % 2n === 0n ? cu : cu + 1n
    const chuoi = chan.toString().padStart(n + 1, '0')
    const kq = Number(n === 0 ? chuoi : `${chuoi.slice(0, -n)}.${chuoi.slice(-n)}`)
    return v < 0 ? -kq : kq
  }
  return Number(v.toFixed(Math.min(100, n)))
}
