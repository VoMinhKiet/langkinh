// Model: các kiểu giá trị của Python lúc chạy, cách viết ra (str, repr), định dạng, và cách hiện trong ô nhớ. Thuần TS.
import type { HamPy } from './cay.ts'
import { coDinh, kieuG, loiChay, muE, type GiaTriXem, type GT, type HopXem, type Khung, type O } from './coSo.ts'

/** float. Bọc lại để phân biệt 2.0 với 2. */
export class Thuc {
  readonly v: number
  constructor(v: number) {
    this.v = v
  }
}
export class List {
  o: O[]
  readonly id: number
  constructor(o: O[], id: number) {
    this.o = o
    this.id = id
  }
}
export class Bo {
  readonly o: O[]
  readonly id: number
  constructor(o: O[], id: number) {
    this.o = o
    this.id = id
  }
}
export class TuDien {
  m = new Map<string, { k: GT; o: O }>()
  readonly id: number
  constructor(id: number) {
    this.id = id
  }
}
export class Tap {
  m = new Map<string, GT>()
  readonly id: number
  constructor(id: number) {
    this.id = id
  }
}
export class Khoang {
  readonly tu: number
  readonly den: number
  readonly buoc: number
  constructor(tu: number, den: number, buoc: number) {
    this.tu = tu
    this.den = den
    this.buoc = buoc
  }
  get dai(): number {
    return Math.max(0, Math.ceil((this.den - this.tu) / this.buoc))
  }
}
export interface KhungPy extends Khung {
  cha?: KhungPy
}
export class HamGT {
  readonly h: HamPy
  readonly ten: string
  soO = 0
  than: () => number = () => 0
  md: GT[] = []
  readonly cha: KhungPy | undefined
  constructor(h: HamPy, cha: KhungPy | undefined) {
    this.h = h
    this.ten = h.ten
    this.cha = cha
  }
}
export class HamSan {
  readonly ten: string
  readonly goi: (ds: GT[], kw: Map<string, GT>, dong: number) => GT
  constructor(ten: string, goi: (ds: GT[], kw: Map<string, GT>, dong: number) => GT) {
    this.ten = ten
    this.goi = goi
  }
}
export class Lop {
  readonly ten: string
  readonly m = new Map<string, GT>()
  readonly cha: Lop | undefined
  /** Các trường của @dataclass. */
  truong: { ten: string; md?: () => GT }[] | null = null
  constructor(ten: string, cha: Lop | undefined) {
    this.ten = ten
    this.cha = cha
  }
  tim(ten: string): GT {
    return this.m.has(ten) ? this.m.get(ten) : this.cha?.tim(ten)
  }
}
export class DoiTuong {
  readonly lop: Lop
  readonly m = new Map<string, O>()
  readonly id: number
  constructor(lop: Lop, id: number) {
    this.lop = lop
    this.id = id
  }
}
export class MoDun {
  readonly ten: string
  readonly m: Record<string, GT>
  constructor(ten: string, m: Record<string, GT>) {
    this.ten = ten
    this.m = m
  }
}

export const laInt = (v: GT): v is number | bigint => typeof v === 'number' || typeof v === 'bigint'
export const laSoPy = (v: GT): boolean => laInt(v) || v instanceof Thuc || typeof v === 'boolean'
export const veSo = (v: GT): number => (v instanceof Thuc ? v.v : Number(v))

export function tenKieuPy(v: GT): string {
  if (v === null || v === undefined) return 'NoneType'
  if (laInt(v)) return 'int'
  if (typeof v === 'string') return 'str'
  if (typeof v === 'boolean') return 'bool'
  if (v instanceof Thuc) return 'float'
  if (v instanceof List) return 'list'
  if (v instanceof Bo) return 'tuple'
  if (v instanceof TuDien) return 'dict'
  if (v instanceof Tap) return 'set'
  if (v instanceof Khoang) return 'range'
  if (v instanceof DoiTuong) return v.lop.ten
  if (v instanceof Lop) return 'type'
  if (v instanceof MoDun) return 'module'
  return 'function'
}

export function thucPy(x: number): string {
  if (!Number.isFinite(x)) return coDinh(x, 0)
  const a = Math.abs(x)
  if (a !== 0 && (a >= 1e16 || a < 1e-4)) return x.toExponential().replace(/e([+-])(\d)$/, 'e$10$2')
  const s = Object.is(x, -0) ? '-0' : String(x)
  return s.includes('.') ? s : s + '.0'
}

const thoat = (s: string): string => {
  const nhay = s.includes("'") && !s.includes('"') ? '"' : "'"
  return nhay + s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t').split(nhay).join('\\' + nhay) + nhay
}
/** Gọi __str__ của đối tượng, bộ chạy gán vào. */
export type GoiStr = (v: DoiTuong, ten: '__str__' | '__repr__') => string | null

export function reprPy(v: GT, goi: GoiStr, sau = 0): string {
  if (sau > 6) return '...'
  const con = (x: GT) => reprPy(x, goi, sau + 1)
  if (v === null || v === undefined) return 'None'
  if (typeof v === 'string') return thoat(v)
  if (typeof v === 'boolean') return v ? 'True' : 'False'
  if (laInt(v)) return String(v)
  if (v instanceof Thuc) return thucPy(v.v)
  if (v instanceof List) return '[' + v.o.map((o) => con(o.v)).join(', ') + ']'
  if (v instanceof Bo) return '(' + v.o.map((o) => con(o.v)).join(', ') + (v.o.length === 1 ? ',)' : ')')
  if (v instanceof TuDien) return '{' + [...v.m.values()].map((e) => `${con(e.k)}: ${con(e.o.v)}`).join(', ') + '}'
  if (v instanceof Tap) return v.m.size ? '{' + [...v.m.values()].map(con).join(', ') + '}' : 'set()'
  if (v instanceof Khoang) return `range(${v.tu}, ${v.den}${v.buoc === 1 ? '' : `, ${v.buoc}`})`
  if (v instanceof DoiTuong) {
    const s = goi(v, '__repr__')
    if (s !== null) return s
    if (v.lop.truong) return `${v.lop.ten}(${v.lop.truong.map((t) => `${t.ten}=${con(v.m.get(t.ten)?.v)}`).join(', ')})`
    return `<__main__.${v.lop.ten} object at ${diaChiPy(v.id)}>`
  }
  if (v instanceof Lop) return `<class '${['int', 'str', 'float'].includes(v.ten) ? '' : '__main__.'}${v.ten}'>`
  if (v instanceof HamGT) return `<function ${v.ten} at ${diaChiPy(1)}>`
  if (v instanceof HamSan) return `<class '${v.ten}'>`
  return `<module '${v.ten}'>`
}
export const diaChiPy = (id: number): string => '0x' + (0x1f3c0a10 + id * 32).toString(16).padStart(12, '0')
export function strPy(v: GT, goi: GoiStr): string {
  if (typeof v === 'string') return v
  if (v instanceof DoiTuong) return goi(v, '__str__') ?? reprPy(v, goi)
  return reprPy(v, goi)
}

/** Giá trị viết như trong code; dài quá thì thôi. */
export function trongCodePy(v: GT): string | null {
  if (v === undefined || v instanceof DoiTuong || v instanceof HamGT || v instanceof HamSan || v instanceof MoDun || v instanceof Lop) return null
  if (typeof v === 'string') return v.length > 24 ? null : `"${v.replace(/\n/g, '\\n')}"`
  const s = reprPy(v, () => null)
  return s.length > 32 ? null : s
}

const TOI_DA_O = 40
export function chupPy(v: GT, daQua: number[] = []): GiaTriXem {
  const hop = (o: O, ten: string, qua: number[]): HopXem => ({ id: o.id, ten, kieu: tenKieuPy(o.v), gt: chupPy(o.v, qua) })
  if (v instanceof List || v instanceof Bo) {
    if (daQua.includes(v.id)) return { k: 'tro', den: v.id, t: '...' }
    return { k: 'mang', id: v.id, ten: v instanceof Bo ? 'tuple' : 'list', o: v.o.slice(0, TOI_DA_O).map((o, i) => hop(o, String(i), [...daQua, v.id])) }
  }
  if (v instanceof DoiTuong) {
    if (daQua.includes(v.id)) return { k: 'tro', den: v.id, t: v.lop.ten }
    return { k: 'ban-ghi', id: v.id, ten: v.lop.ten, o: [...v.m].map(([ten, o]) => hop(o, ten, [...daQua, v.id])) }
  }
  if (v instanceof TuDien) return { k: 'ban-ghi', id: v.id, ten: 'dict', o: [...v.m.values()].slice(0, TOI_DA_O).map((e) => hop(e.o, typeof e.k === 'string' ? e.k : reprPy(e.k, () => null), daQua)) }
  if (v === null) return { k: 'don', t: 'None', loai: 'rong' }
  const t = typeof v === 'string' ? `"${v}"` : reprPy(v, () => null)
  return { k: 'don', t, loai: typeof v === 'string' ? 'chu' : typeof v === 'boolean' ? 'dung' : laSoPy(v) ? 'so' : 'khac' }
}

/** format(v, "08.2f") */
export function dangPy(v: GT, dang: string, goi: GoiStr, dong: number): string {
  if (!dang) return strPy(v, goi)
  const m = /^(?:(.)?([<>^=]))?([+ -])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([a-zA-Z%])?$/u.exec(dang)
  if (!m) throw loiChay(`Không hiểu cách định dạng ":${dang}".`, dong, 'Hay dùng: :.2f (hai chữ số thập phân), :5d (rộng 5 ô), :>10 (đẩy sang phải).')
  const [, lap, canh, dau, , khong, rong, ngan, le, loai] = m
  let s: string
  const so = laSoPy(v)
  const nganCach = (x: string) => (ngan ? x.replace(/^(-?\d+)/, (n) => n.replace(/\B(?=(\d{3})+$)/g, ngan)) : x)
  if (loai && 'fFeEgG%'.includes(loai)) {
    if (!so) throw loiChay(`":${dang}" dành cho số, nhưng giá trị là ${tenKieuPy(v)}.`, dong)
    const x = veSo(v)
    const n = le === undefined ? 6 : Number(le)
    s = loai === '%' ? coDinh(x * 100, n) + '%' : 'fF'.includes(loai) ? coDinh(x, n) : 'eE'.includes(loai) ? muE(x, n) : kieuG(x, n)
    s = nganCach(s)
  } else if (loai && 'dxXbo'.includes(loai)) {
    if (!laInt(v) && typeof v !== 'boolean') throw loiChay(`":${dang}" dành cho số nguyên, nhưng giá trị là ${tenKieuPy(v)}.`, dong, v instanceof Thuc ? 'Số thực thì dùng f, vd :.2f.' : undefined)
    s = loai === 'd' ? nganCach(String(Number(v) === v ? v : v)) : BigInt(v).toString({ x: 16, X: 16, b: 2, o: 8 }[loai as 'x'])
    if (loai === 'X') s = s.toUpperCase()
  } else {
    if (loai && loai !== 's') throw loiChay(`Không hiểu cách định dạng ":${dang}".`, dong)
    if (v instanceof Thuc && le !== undefined) s = kieuG(v.v, Number(le))
    else {
      s = strPy(v, goi)
      if (le !== undefined) s = s.slice(0, Number(le))
      if (so) s = nganCach(s)
    }
  }
  if (so && dau && dau !== '-' && !s.startsWith('-')) s = dau + s
  const w = Number(rong ?? 0)
  const chu = lap ?? (khong ? '0' : ' ')
  const c = canh ?? (khong && so ? '=' : so ? '>' : '<')
  const thieu = w - s.length
  if (thieu <= 0) return s
  if (c === '<') return s + chu.repeat(thieu)
  if (c === '>') return chu.repeat(thieu) + s
  if (c === '^') return chu.repeat(Math.floor(thieu / 2)) + s + chu.repeat(Math.ceil(thieu / 2))
  const am = /^[+-]/.test(s) ? s[0] : ''
  return am + chu.repeat(thieu) + s.slice(am.length)
}
