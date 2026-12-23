// Model: ion và bảng tính tan. Bảng tan theo Wikipedia tiếng Việt "Bảng tính tan" (đọc 23/12/2026), so với phụ lục KHTN 8.
// Muối sulfite không có trong bảng đó nên chỉ dùng những muối quen thuộc trong SGK (Na, K, Ca, Ba). Hàng Ni²⁺, Mn²⁺, Sn²⁺, Cr²⁺, Cr³⁺ theo quy tắc chung.
import type { Mau } from './mau.ts'

export interface Ion {
  kh: string
  dt: number
  ten: string
  tenCu: string
  /** Màu của ion trong dung dịch. */
  mau?: Mau
}

export const CATION = {
  Li: { kh: 'Li', dt: 1, ten: 'lithium', tenCu: 'liti' },
  Na: { kh: 'Na', dt: 1, ten: 'sodium', tenCu: 'natri' },
  K: { kh: 'K', dt: 1, ten: 'potassium', tenCu: 'kali' },
  NH4: { kh: 'NH4', dt: 1, ten: 'ammonium', tenCu: 'amoni' },
  Ag: { kh: 'Ag', dt: 1, ten: 'silver', tenCu: 'bạc' },
  Mg: { kh: 'Mg', dt: 2, ten: 'magnesium', tenCu: 'magie' },
  Ca: { kh: 'Ca', dt: 2, ten: 'calcium', tenCu: 'canxi' },
  Ba: { kh: 'Ba', dt: 2, ten: 'barium', tenCu: 'bari' },
  Mn: { kh: 'Mn', dt: 2, ten: 'manganese(II)', tenCu: 'mangan(II)' },
  Cr2: { kh: 'Cr', dt: 2, ten: 'chromium(II)', tenCu: 'crom(II)', mau: 'xanh-lam' },
  Sn: { kh: 'Sn', dt: 2, ten: 'tin(II)', tenCu: 'thiếc(II)' },
  Zn: { kh: 'Zn', dt: 2, ten: 'zinc', tenCu: 'kẽm' },
  Fe2: { kh: 'Fe', dt: 2, ten: 'iron(II)', tenCu: 'sắt(II)', mau: 'luc-nhat' },
  Ni: { kh: 'Ni', dt: 2, ten: 'nickel(II)', tenCu: 'niken(II)', mau: 'luc' },
  Pb: { kh: 'Pb', dt: 2, ten: 'lead(II)', tenCu: 'chì(II)' },
  Cu: { kh: 'Cu', dt: 2, ten: 'copper(II)', tenCu: 'đồng(II)', mau: 'xanh-lam' },
  Hg: { kh: 'Hg', dt: 2, ten: 'mercury(II)', tenCu: 'thủy ngân(II)' },
  Al: { kh: 'Al', dt: 3, ten: 'aluminium', tenCu: 'nhôm' },
  Cr3: { kh: 'Cr', dt: 3, ten: 'chromium(III)', tenCu: 'crom(III)', mau: 'luc' },
  Fe3: { kh: 'Fe', dt: 3, ten: 'iron(III)', tenCu: 'sắt(III)', mau: 'vang-nau' },
} as const satisfies Record<string, Ion>
export type Cation = keyof typeof CATION

export const ANION = {
  OH: { kh: 'OH', dt: 1, ten: 'hydroxide', tenCu: 'hiđroxit' },
  F: { kh: 'F', dt: 1, ten: 'fluoride', tenCu: 'florua' },
  Cl: { kh: 'Cl', dt: 1, ten: 'chloride', tenCu: 'clorua' },
  Br: { kh: 'Br', dt: 1, ten: 'bromide', tenCu: 'bromua' },
  I: { kh: 'I', dt: 1, ten: 'iodide', tenCu: 'iotua' },
  NO3: { kh: 'NO3', dt: 1, ten: 'nitrate', tenCu: 'nitrat' },
  HCO3: { kh: 'HCO3', dt: 1, ten: 'hydrogencarbonate', tenCu: 'hiđrocacbonat' },
  SO4: { kh: 'SO4', dt: 2, ten: 'sulfate', tenCu: 'sunfat' },
  SO3: { kh: 'SO3', dt: 2, ten: 'sulfite', tenCu: 'sunfit' },
  CO3: { kh: 'CO3', dt: 2, ten: 'carbonate', tenCu: 'cacbonat' },
  SiO3: { kh: 'SiO3', dt: 2, ten: 'silicate', tenCu: 'silicat' },
  S: { kh: 'S', dt: 2, ten: 'sulfide', tenCu: 'sunfua' },
  PO4: { kh: 'PO4', dt: 3, ten: 'phosphate', tenCu: 'photphat' },
} as const satisfies Record<string, Ion>
export type Anion = keyof typeof ANION

/** T tan, I ít tan, K không tan, R tác dụng với nước hoặc không tồn tại trong dung dịch, ? chưa có nguồn. */
export type MucTan = 'T' | 'I' | 'K' | 'R' | '?'
const COT: readonly Anion[] = ['OH', 'Cl', 'Br', 'I', 'NO3', 'HCO3', 'SO4', 'CO3', 'SO3', 'S', 'PO4']
const HANG: Record<Cation, string> = {
  //    OH Cl Br I NO3 HCO3 SO4 CO3 SO3 S PO4
  Li: 'TTTTTTTI?TK',
  Na: 'TTTTTTTTTTT',
  K: 'TTTTTTTTTTT',
  NH4: 'RTTTTTTTTTT',
  Ag: 'RKKKT?IK?KK',
  Mg: 'KTTTT?TK?RK',
  Ca: 'ITTTTTIKKRK',
  Ba: 'TTTTTTKKKRK',
  Mn: 'KTTTT?TK?KK',
  Cr2: '?TT???T????',
  Sn: 'KTT?T?T??K?',
  Zn: 'KTTTT?TK?KK',
  Fe2: 'KTTTT?TK?KK',
  Ni: 'KTTTT?TK?KK',
  Pb: 'KIIKT?KK?KK',
  Cu: 'KTTRT?TR?KK',
  Hg: 'RT?KT?R??K?',
  Al: 'KTTTTRTR?RK',
  Cr3: 'KT??TRTR?RK',
  Fe3: 'KTTRTRTR?RK',
}
export function mucTan(c: Cation, a: Anion): MucTan {
  if (a === 'F') return ['Na', 'K', 'NH4', 'Ag'].includes(c) ? 'T' : '?'
  if (a === 'SiO3') return c === 'Na' || c === 'K' ? 'T' : '?'
  return HANG[c][COT.indexOf(a)] as MucTan
}

/** Công thức của hợp chất ion: số ion chọn theo điện tích để tổng bằng 0. */
export function congThucIon(c: Cation, a: Anion): string {
  const C = CATION[c], A = ANION[a], g = C.dt === A.dt ? C.dt : 1, nC = A.dt / g, nA = C.dt / g
  const nhom = (kh: string, n: number) => (n === 1 ? kh : /[A-Z].*[A-Z]/.test(kh) ? `(${kh})${n}` : `${kh}${n}`)
  const co2 = C.dt === 2 && A.dt === 2 ? 1 : 0
  return co2 ? C.kh + A.kh : nhom(C.kh, nC) + nhom(A.kh, nA)
}
