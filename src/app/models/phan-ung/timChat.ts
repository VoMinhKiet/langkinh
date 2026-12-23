// Model: tìm chất khi người dùng gõ công thức, tên mới, tên cũ (có dấu hoặc không) hoặc một ion như "OH".
import { TEN_LOAI, TU_HOA_CHAT, type Chat } from './chat.ts'
import { ANION, CATION, type Anion, type Cation } from './ion.ts'
import { kiHieuIon } from './ionRutGon.ts'

const DUOI = '₀₁₂₃₄₅₆₇₈₉', TREN = '⁰¹²³⁴⁵⁶⁷⁸⁹'
/** Bỏ dấu, viết thường, đổi chữ số trên/dưới dòng thành số thường. */
export const boDau = (s: string): string => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').replace(/[₀-₉]/g, (d) => String(DUOI.indexOf(d))).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (d) => String(TREN.indexOf(d))).toLowerCase().trim()

export interface KetQuaTim { ds: Chat[]; ghiChu?: string }
const DON_CHAT: Record<string, [ten: string, id: string]> = { h: ['hydrogen', 'H₂'], o: ['oxygen', 'O₂'], n: ['nitrogen', 'N₂'], f: ['fluorine', 'F₂'], cl: ['chlorine', 'Cl₂'], br: ['bromine', 'Br₂'], i: ['iodine', 'I₂'] }
const kho = TU_HOA_CHAT.map((c) => ({ c, ct: boDau(c.ct), ten: boDau(c.ten), cu: c.tenCu.split(', ').map(boDau), ta: boDau(c.ta ?? '') }))

function ghiChuIon(q: string): { chu: string; co: (c: Chat) => boolean; ion: boolean } | null {
  const tran = q.replace(/\s/g, '').replace(/(\d?[+-]|[⁺⁻])$/, '').replace(/^\((.*)\)$/, '$1'), coDau = /[+-]$/.test(q)
  if (tran === 'oh') return { ion: true, chu: `${kiHieuIon('OH', -1)} là ion hydroxide. Nó không đứng riêng thành một chất nên không có dạng rắn, lỏng hay khí của riêng nó. Nó nằm trong các base dưới đây. Base tan như NaOH dùng ở dạng dung dịch, base không tan như Cu(OH)₂ là chất rắn.`, co: (c) => c.anion === 'OH' }
  if (tran === 'h' && coDau) return { ion: true, chu: `${kiHieuIon('H', 1)} là ion hydrogen, có trong dung dịch acid. Hãy chọn một acid.`, co: (c) => c.loai === 'acid' }
  for (const k of Object.keys(ANION) as Anion[]) {
    if (boDau(ANION[k].kh) !== tran || (DON_CHAT[tran] && !coDau) || (tran === 's' && !coDau) || (tran === 'so3' && !coDau)) continue
    return { ion: true, chu: `${kiHieuIon(ANION[k].kh, -ANION[k].dt)} là ion ${ANION[k].ten}, không đứng riêng thành một chất. Nó nằm trong các chất dưới đây.`, co: (c) => c.anion === k || (k === 'SO4' && c.id.startsWith('H2SO4')) || (k === 'NO3' && c.id.startsWith('HNO3')) || c.id === `H${k}` || c.id === `H2${k}` || c.id === `H3${k}` }
  }
  for (const k of Object.keys(CATION) as Cation[]) {
    if (boDau(CATION[k].kh) !== tran || (!coDau && k !== 'NH4')) continue
    const dt = q.match(/(\d)\+$/)
    if (dt && +dt[1] !== CATION[k].dt) continue
    return { ion: true, chu: `${kiHieuIon(CATION[k].kh, CATION[k].dt)} là ion ${CATION[k].ten}, không đứng riêng thành một chất. Nó nằm trong các chất dưới đây.`, co: (c) => c.cation === k }
  }
  return null
}

/** Gõ tên loại chất thì ra cả nhóm: "muối", "kim loại", "axit", "bazơ", "oxit". */
const LOAI_CU: Record<string, string> = { axit: 'acid', bazo: 'base', oxit: 'oxide', kiem: 'base' }
function theoLoai(q: string): Chat[] {
  const loai = LOAI_CU[q] ?? q
  return q.length < 4 ? [] : TU_HOA_CHAT.filter((c) => c.loai !== 'khac' && (boDau(TEN_LOAI[c.loai]) === loai || (loai === 'oxide' && c.loai.startsWith('oxide'))))
}

export function timChat(cau: string, toiDa = 40): KetQuaTim {
  const q = boDau(cau)
  if (!q) return { ds: [...TU_HOA_CHAT] }
  const ion = ghiChuIon(q)
  if (ion) return { ds: TU_HOA_CHAT.filter(ion.co).sort((a, b) => +(a.the === 'r') - +(b.the === 'r')).slice(0, toiDa), ghiChu: ion.chu }
  const nhom = theoLoai(q)
  if (nhom.length) return { ds: nhom }
  const gon = q.replace(/\s/g, ''), diem: [number, number, Chat][] = []
  kho.forEach(({ c, ct, ten, cu, ta }, i) => {
    let d = 0
    // gõ đúng chữ hoa, chữ thường thì ưu tiên: "CO" khác "Co", "Cu" trước "CuO"
    if (c.ct === cau.trim()) d = 100
    else if (ct === gon) d = 95
    else if (ten === q || cu.includes(q)) d = 92
    else if (c.id === 'NH3' && q === 'nh4oh') d = 90
    else if (ct.startsWith(gon)) d = c.ct.startsWith(cau.trim()) ? 80 : 60
    else if (ten.startsWith(q) || cu.some((t) => t.startsWith(q))) d = 70
    else if ([ten, ta, ...cu].some((t) => t.split(/[\s(]+/).some((w) => w.startsWith(q)))) d = 50
    else if (q.length > 2 && [ten, ta, ...cu].some((t) => t.includes(q))) d = 40
    else if (gon.length > 1 && ct.includes(gon)) d = 30
    if (d) diem.push([d, i, c])
  })
  const ds = diem.sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, toiDa).map((x) => x[2])
  const don = DON_CHAT[gon]
  if (don) {
    const dau = ds.findIndex((c) => c.ten === don[0])
    if (dau > 0) ds.unshift(...ds.splice(dau, 1))
    return { ds, ghiChu: `Nguyên tố ${don[0]} ở dạng đơn chất là ${don[1]}.` }
  }
  return ds.length ? { ds } : { ds, ghiChu: 'Tủ hóa chất chưa có chất này. Hiện app có các chất thường gặp trong chương trình THCS và THPT.' }
}
