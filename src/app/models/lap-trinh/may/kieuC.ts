// Model: các kiểu dữ liệu của C++ và Java: giá trị lúc chạy, cách viết ra màn hình, cách hiện trong ô nhớ. Thuần TS.
import type { Kieu } from './cay.ts'
import { CHUA_CO, coDinh, coDinhJava, kieuG, type GiaTriXem, type GT, type HopXem, type O } from './coSo.ts'

/** Mảng, vector, ArrayList. */
export class Day {
  o: O[]
  readonly id: number
  readonly con: Kieu
  constructor(o: O[], id: number, con: Kieu) {
    this.o = o
    this.id = id
    this.con = con
  }
}
/** Một biến struct (C++) hoặc một đối tượng (Java). */
export class BanGhi {
  readonly ten: string
  readonly o: O[]
  readonly id: number
  constructor(ten: string, o: O[], id: number) {
    this.ten = ten
    this.o = o
    this.id = id
  }
}
/** Con trỏ. Trỏ vào phần tử mảng thì nhớ cả mảng và vị trí, để cộng trừ được. */
export class Tro {
  readonly o: O | undefined
  readonly day?: Day
  readonly i: number
  constructor(o: O | undefined, day?: Day, i = 0) {
    this.o = o
    this.day = day
    this.i = i
  }
}

export type NguC = 'cpp' | 'java'
export const T = {
  int: { k: 'int' },
  long: { k: 'long' },
  float: { k: 'float' },
  double: { k: 'double' },
  char: { k: 'char' },
  bool: { k: 'bool' },
  string: { k: 'string' },
  void: { k: 'void' },
  rong: { k: 'rong' },
  auto: { k: 'auto' },
} as const satisfies Record<string, Kieu>

export const laSo = (t: Kieu): boolean => t.k === 'int' || t.k === 'long' || t.k === 'float' || t.k === 'double' || t.k === 'char'
export const laNguyen = (t: Kieu): boolean => t.k === 'int' || t.k === 'long' || t.k === 'char'
export const laThuc = (t: Kieu): boolean => t.k === 'float' || t.k === 'double'

export function cungKieu(a: Kieu, b: Kieu): boolean {
  if (a.k !== b.k) return false
  if ('con' in a && 'con' in b) return a.con.k === 'auto' || b.con.k === 'auto' || cungKieu(a.con, b.con)
  return a.k !== 'bg' || a.ten === (b as { ten: string }).ten
}

export function tenKieu(t: Kieu, ngu: NguC): string {
  switch (t.k) {
    case 'long':
      return ngu === 'cpp' ? 'long long' : 'long'
    case 'bool':
      return ngu === 'cpp' ? 'bool' : 'boolean'
    case 'string':
      return ngu === 'cpp' ? 'string' : 'String'
    case 'rong':
      return ngu === 'cpp' ? 'nullptr' : 'null'
    case 'may-quet':
      return 'Scanner'
    case 'mang':
      return tenKieu(t.con, ngu) + '[]'
    case 'vec':
      return ngu === 'cpp' ? `vector<${tenKieu(t.con, ngu)}>` : `ArrayList<${({ int: 'Integer', char: 'Character', bool: 'Boolean', long: 'Long', double: 'Double', float: 'Float' } as Record<string, string>)[t.con.k] ?? tenKieu(t.con, ngu)}>`
    case 'tro':
      return tenKieu(t.con, ngu) + '*'
    case 'bg':
      return t.ten
    default:
      return t.k
  }
}

/** Số thực trong Java: luôn có phần thập phân, rất lớn hoặc rất nhỏ thì viết dạng 1.0E7. */
export function javaThuc(x: number, float = false): string {
  if (Number.isNaN(x)) return 'NaN'
  if (!Number.isFinite(x)) return x > 0 ? 'Infinity' : '-Infinity'
  if (x === 0) return Object.is(x, -0) ? '-0.0' : '0.0'
  let v = x
  if (float)
    for (let n = 1; n <= 9; n++) {
      v = Number(x.toPrecision(n))
      if (Math.fround(v) === x) break
    }
  const a = Math.abs(v)
  if (a >= 1e-3 && a < 1e7) {
    const s = String(v)
    return s.includes('.') ? s : s + '.0'
  }
  const [so, mu] = v.toExponential().split('e')
  return (so.includes('.') ? so : so + '.0') + 'E' + Number(mu)
}

export const diaChi = (id: number): string => '0x' + (0x7ffe00 + id * 4).toString(16)

/** Viết giá trị ra màn hình như cout << và System.out.print. */
export function inRa(v: GT, t: Kieu, ngu: NguC): string {
  switch (t.k) {
    case 'char':
      return String.fromCharCode(v)
    case 'bool':
      return ngu === 'cpp' ? (v ? '1' : '0') : String(v)
    case 'double':
    case 'float':
      return ngu === 'cpp' ? kieuG(v, 6) : javaThuc(v, t.k === 'float')
    case 'string':
      return v === null ? 'null' : v
    case 'tro':
      return v === null ? '0' : v.o ? diaChi(v.o.id) : '0'
    case 'vec':
      return v === null ? 'null' : '[' + (v as Day).o.map((o) => inRa(o.v, t.con, ngu)).join(', ') + ']'
    case 'mang':
      return v === null ? 'null' : `${({ int: '[I', double: '[D', char: '[C', bool: '[Z', long: '[J', float: '[F' } as Record<string, string>)[t.con.k] ?? '[L' + tenKieu(t.con, ngu) + ';'}@${(0x1b6d3500 + v.id).toString(16)}`
    case 'bg':
      return v === null ? 'null' : `${v.ten}@${(0x1b6d3500 + v.id).toString(16)}`
    default:
      return v === null ? 'null' : String(v)
  }
}

/** Viết giá trị như viết trong code, để thay vào biểu thức. */
export function trongCode(v: GT, t: Kieu, ngu: NguC): string | null {
  if (v === undefined) return '?'
  switch (t.k) {
    case 'string':
      return v === null ? 'null' : v.length > 24 ? null : `"${String(v).replace(/\n/g, '\\n')}"`
    case 'char':
      return v === 10 ? "'\\n'" : v === 32 ? "' '" : `'${String.fromCharCode(v)}'`
    case 'bool':
      return String(v)
    case 'double':
    case 'float': {
      const s = ngu === 'java' ? javaThuc(v, t.k === 'float') : kieuG(v, 10)
      return ngu === 'cpp' && /^-?\d+$/.test(s) ? s + '.0' : s
    }
    case 'int':
    case 'long':
      return String(v)
    case 'tro':
      return v === null ? 'nullptr' : v.o ? diaChi(v.o.id) : null
    default:
      return v === null ? 'null' : null
  }
}

const TOI_DA_O = 40

/** Ảnh chụp giá trị để vẽ trong ô nhớ. */
export function chupGT(v: GT, t: Kieu, ngu: NguC, lop: (ten: string) => { truong: { ten: string; kieu: Kieu }[] }, daQua: number[] = []): GiaTriXem {
  if (v === undefined) return CHUA_CO
  if (v === null) return t.k === 'tro' ? { k: 'tro', den: null, t: 'nullptr' } : { k: 'don', t: 'null', loai: 'rong' }
  const con = (o: O, ten: string, kieu: Kieu, qua: number[]): HopXem => ({ id: o.id, ten, kieu: tenKieu(kieu, ngu), gt: chupGT(o.v, kieu, ngu, lop, qua) })
  if (v instanceof Day) return { k: 'mang', id: v.id, ten: tenKieu(t, ngu), o: v.o.slice(0, TOI_DA_O).map((o, i) => con(o, String(i), v.con.k === 'auto' && 'con' in t ? t.con : v.con, daQua)) }
  if (v instanceof BanGhi) {
    if (daQua.includes(v.id)) return { k: 'tro', den: v.id, t: v.ten }
    const l = lop(v.ten)
    return { k: 'ban-ghi', id: v.id, ten: v.ten, o: v.o.map((o, i) => con(o, l.truong[i].ten, l.truong[i].kieu, [...daQua, v.id])) }
  }
  if (v instanceof Tro) return { k: 'tro', den: v.o ? (v.o.v instanceof BanGhi ? v.o.v.id : v.o.id) : null, t: v.o ? diaChi(v.o.id) : 'ngoài mảng' }
  const s = trongCode(v, t, ngu) ?? `"${v}"`
  return { k: 'don', t: s, loai: t.k === 'string' || t.k === 'char' ? 'chu' : t.k === 'bool' ? 'dung' : 'so' }
}

/** printf, String.format. */
export function dinhDang(mau: string, ds: { v: GT; t: Kieu }[], ngu: NguC, bao: (loi: string, goiY?: string) => never): string {
  let i = 0
  const kq = mau.replace(/%(?:(%|n)|([-+0, ]*)(\d*)(?:\.(\d+))?(l{0,2}|L|z)([a-zA-Z]))/g, (_m, dac: string | undefined, co: string, rong: string, le: string | undefined, _l: string, k: string) => {
    if (dac) return dac === '%' ? '%' : ngu === 'java' ? '\n' : bao('%n chỉ có trong Java. C++ xuống dòng bằng \\n.')
    const d = ds[i++]
    if (!d) return bao(`Chuỗi định dạng cần ${i} giá trị nhưng chỉ được đưa ${ds.length}.`)
    const { v, t } = d
    let s: string
    switch (k) {
      case 'd':
      case 'i':
      case 'u':
        if (!laNguyen(t) && !(t.k === 'bool' && ngu === 'cpp')) return bao(`%d dành cho số nguyên, nhưng giá trị đưa vào là ${tenKieu(t, ngu)}.`, laThuc(t) ? 'Số thực thì dùng %f, vd %.2f.' : t.k === 'string' ? 'Chuỗi thì dùng %s.' : undefined)
        s = String(Number.isInteger(v) || typeof v === 'bigint' ? v : Number(v))
        if (co.includes(',')) s = s.replace(/\B(?=(\d{3})+$)/g, ',')
        break
      case 'f':
      case 'e':
        if (!laThuc(t)) return bao(`%${k} dành cho số thực, nhưng giá trị đưa vào là ${tenKieu(t, ngu)}.`, laNguyen(t) ? 'Số nguyên thì dùng %d.' : undefined)
        s = k === 'f' ? (ngu === 'cpp' ? coDinh : coDinhJava)(v, le === undefined ? 6 : Number(le)) : Number(v).toExponential(le === undefined ? 6 : Number(le)).replace(/e([+-])(\d)$/, 'e$10$2')
        if (co.includes(',')) s = s.replace(/^(-?\d+)/, (n) => n.replace(/\B(?=(\d{3})+$)/g, ','))
        break
      case 'g':
        s = kieuG(Number(v), le === undefined ? 6 : Number(le))
        break
      case 'c':
        s = String.fromCharCode(v)
        break
      case 's':
        if (ngu === 'cpp' && t.k !== 'string') return bao(`%s dành cho chuỗi, nhưng giá trị đưa vào là ${tenKieu(t, ngu)}.`)
        s = inRa(v, t, ngu)
        if (le !== undefined) s = s.slice(0, Number(le))
        break
      case 'b':
        s = String(v)
        break
      case 'x':
        s = Number(v).toString(16)
        break
      default:
        return bao(`Không hiểu %${k} trong chuỗi định dạng.`)
    }
    if (co.includes('+') && /^\d/.test(s)) s = '+' + s
    const r = Number(rong || 0)
    if (co.includes('-')) return s.padEnd(r)
    if (co.includes('0') && k !== 's') return /^[+-]/.test(s) ? s[0] + s.slice(1).padStart(r - 1, '0') : s.padStart(r, '0')
    return s.padStart(r)
  })
  return kq
}
