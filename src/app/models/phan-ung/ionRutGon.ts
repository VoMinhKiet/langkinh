// Model: phương trình ion rút gọn. Chỉ viết cho phản ứng trong dung dịch; chất tan phân li mạnh tách thành ion, ion có ở cả hai vế thì bỏ.
import { chiSoDuoi } from './congThuc.ts'
import type { Chat } from './chat.ts'
import { ANION, CATION } from './ion.ts'
import type { PhanUng } from './phanUng.ts'

export interface MucIon { he: number; kh: string; dt: number }
const TREN = '⁰¹²³⁴⁵⁶⁷⁸⁹'
export const kiHieuIon = (kh: string, dt: number): string => chiSoDuoi(kh) + (dt === 0 ? '' : (Math.abs(dt) > 1 ? TREN[Math.abs(dt)] : '') + (dt > 0 ? '⁺' : '⁻'))

type Ion = [kh: string, dt: number, so: number]
const N: Ion = ['Na', 1, 1], K: Ion = ['K', 1, 1], CR2O7: Ion = ['Cr2O7', -2, 1], CRO4: Ion = ['CrO4', -2, 1]
const RIENG: Record<string, Ion[]> = {
  HCl: [['H', 1, 1], ['Cl', -1, 1]], HBr: [['H', 1, 1], ['Br', -1, 1]], HI: [['H', 1, 1], ['I', -1, 1]], HNO3: [['H', 1, 1], ['NO3', -1, 1]], 'HNO3-dac': [['H', 1, 1], ['NO3', -1, 1]], H2SO4: [['H', 1, 2], ['SO4', -2, 1]],
  KMnO4: [K, ['MnO4', -1, 1]], KClO3: [K, ['ClO3', -1, 1]], NaClO: [N, ['ClO', -1, 1]], KClO: [K, ['ClO', -1, 1]], NaClO3: [N, ['ClO3', -1, 1]], NaBrO: [N, ['BrO', -1, 1]], KBrO: [K, ['BrO', -1, 1]], NaNO2: [N, ['NO2', -1, 1]], KNO2: [K, ['NO2', -1, 1]],
  NaHSO3: [N, ['HSO3', -1, 1]], KHSO3: [K, ['HSO3', -1, 1]], 'Ca(HSO3)2': [['Ca', 2, 1], ['HSO3', -1, 2]], 'Ba(HSO3)2': [['Ba', 2, 1], ['HSO3', -1, 2]], NaHS: [N, ['HS', -1, 1]], KHS: [K, ['HS', -1, 1]],
  C6H5ONa: [N, ['C6H5O', -1, 1]], C6H5OK: [K, ['C6H5O', -1, 1]],
  K2Cr2O7: [['K', 1, 2], CR2O7], K2CrO4: [['K', 1, 2], CRO4], Na2CrO4: [['Na', 1, 2], CRO4], '(NH4)2Cr2O7': [['NH4', 1, 2], CR2O7],
  '[Cu(NH3)4](OH)2': [['[Cu(NH3)4]', 2, 1], ['OH', -1, 2]], '[Ag(NH3)2]Cl': [['[Ag(NH3)2]', 1, 1], ['Cl', -1, 1]], '[Ag(NH3)2]OH': [['[Ag(NH3)2]', 1, 1], ['OH', -1, 1]],
}
/** Ion của một chất tan phân li mạnh; null nếu để nguyên phân tử (chất điện li yếu, chất rắn, chất khí). */
export function tachIon(c: Chat): Ion[] | null {
  if (RIENG[c.id]) return RIENG[c.id]
  const ph = /^(Li|Na|K|Ba|Ca)(2?)(\[(Al|Zn|Cr|Sn)\(OH\)4\])(2?)$/.exec(c.id)
  if (ph) return [[ph[1], CATION[ph[1] as 'Na'].dt, ph[2] ? 2 : 1], [ph[3], ph[4] === 'Zn' || ph[4] === 'Sn' ? -2 : -1, ph[5] ? 2 : 1]]
  const hc = /^\(?(CH3COO|HCOO|C17H35COO|C17H33COO)\)?(\d?)(Li|Na|K|NH4|Ca|Ba|Mg|Zn|Fe|Cu|Mn|Al)$/.exec(c.id)
  if (hc) return [[hc[3], +(hc[2] || 1), 1], [hc[1], -1, +(hc[2] || 1)]]
  const am = /^\(?(CH3NH3|C2H5NH3|C6H5NH3)\)?(2?)(Cl|Br|NO3|SO4)$/.exec(c.id)
  if (am) return [[am[1], 1, am[2] ? 2 : 1], [am[3], am[3] === 'SO4' ? -2 : -1, 1]]
  if (!c.cation || !c.anion) return null
  const C = CATION[c.cation], A = ANION[c.anion], g = C.dt === A.dt ? C.dt : 1
  return [[C.kh, C.dt, A.dt / g], [A.kh, -A.dt, C.dt / g]]
}
const ucln = (a: number, b: number): number => (b ? ucln(b, a % b) : a)

export function ionRutGon(p: PhanUng): { trai: MucIon[]; phai: MucIon[] } | null {
  if (p.trai.length === 1 || p.soDo) return null
  // muối hữu cơ chưa có bảng tách ion thì không viết, tránh ghi sai
  if ([...p.trai, ...p.phai].some((m) => m.the === 'dd' && m.chat.loai === 'huu-co' && !tachIon(m.chat) && /Na|K(?![a-z])|NH4|Cu|Cl/.test(m.chat.ct))) return null
  if (![...p.trai, ...p.phai].some((m) => m.the === 'dd' && tachIon(m.chat)) || p.trai.some((m) => m.chat.id === 'H2SO4-dac')) return null
  const gom = (ve: PhanUng['trai']) => {
    const g = new Map<string, MucIon>()
    for (const m of ve) for (const [kh, dt, so] of (m.the === 'dd' && tachIon(m.chat)) || [[m.chat.ct, 0, 1] as Ion]) {
      const k = `${kh}|${dt}`, cu = g.get(k)
      if (cu) cu.he += m.he * so
      else g.set(k, { he: m.he * so, kh, dt })
    }
    return g
  }
  const t = gom(p.trai), f = gom(p.phai)
  for (const [k, x] of t) {
    const y = f.get(k)
    if (!y) continue
    const b = Math.min(x.he, y.he)
    x.he -= b
    y.he -= b
  }
  const loc = (g: Map<string, MucIon>) => [...g.values()].filter((m) => m.he > 0)
  const trai = loc(t), phai = loc(f)
  if (!trai.length || !phai.length || ![...trai, ...phai].some((m) => m.dt !== 0)) return null
  const g = [...trai, ...phai].reduce((s, m) => ucln(s, m.he), 0)
  for (const m of [...trai, ...phai]) m.he /= g
  return { trai, phai }
}
