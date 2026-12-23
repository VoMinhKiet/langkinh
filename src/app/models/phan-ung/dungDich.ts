// Model: phản ứng giữa acid, base, muối trong dung dịch. Kết quả suy ra từ ion và bảng tính tan:
// phản ứng trao đổi chỉ xảy ra khi tạo chất kết tủa, chất khí hoặc chất điện li yếu (KHTN 8, Hóa học 11).
import { layChat, phucHydroxo, type Chat } from './chat.ts'
import { chiSoDuoi } from './congThuc.ts'
import { ANION, CATION, congThucIon, mucTan, type Anion, type Cation } from './ion.ts'
import { canDun, chua, co, khong, pu, type KetQua, type PhanUng } from './phanUng.ts'

const DUA = 'Điều kiện của phản ứng trao đổi và bảng tính tan (KHTN 8, Bài 11)'
const ANION_ACID: Record<string, Anion> = { HCl: 'Cl', HBr: 'Br', HI: 'I', HF: 'F', H2S: 'S', H3PO4: 'PO4', H2SO4: 'SO4', 'H2SO4-dac': 'SO4', HNO3: 'NO3', 'HNO3-dac': 'NO3' }
/** Kết tủa này đổi sang kết tủa khác khó tan hơn. */
const DOI_KET_TUA = 'Kết tủa này có thể chuyển chậm thành một kết tủa khác khó tan hơn. Chương trình phổ thông không xét nên app chưa kết luận.'
export const anionCua = (acid: Chat): Anion => ANION_ACID[acid.id]
const ACID_MANH = ['HCl', 'HBr', 'HI', 'H2SO4', 'H2SO4-dac', 'HNO3', 'HNO3-dac']
const KIEM = (b: Chat) => b.the === 'dd'
const LUONG_TINH = ['Al', 'Zn', 'Cr3', 'Sn']

type Loai = 'tan' | 'it-tan' | 'ket-tua' | 'khi' | 'yeu' | 'chua'
interface SanPham { ds: string[]; loai: Loai }
/** Hai ion gặp nhau thì thành gì. */
function gap(c: Cation | 'H', a: Anion): SanPham {
  if (c === 'H') {
    if (a === 'OH') return { ds: ['H2O'], loai: 'yeu' }
    if (a === 'CO3' || a === 'HCO3') return { ds: ['CO2', 'H2O'], loai: 'khi' }
    if (a === 'SO3') return { ds: ['SO2', 'H2O'], loai: 'khi' }
    if (a === 'S') return { ds: ['H2S'], loai: 'khi' }
    if (a === 'SiO3') return { ds: ['H2SiO3'], loai: 'ket-tua' }
    if (a === 'PO4') return { ds: ['H3PO4'], loai: 'yeu' }
    if (a === 'F') return { ds: ['HF'], loai: 'yeu' }
    return { ds: [a === 'SO4' ? 'H2SO4' : `H${a}`], loai: 'tan' }
  }
  if (a === 'OH' && c === 'NH4') return { ds: ['NH3', 'H2O'], loai: 'khi' }
  if (a === 'OH' && c === 'Ag') return { ds: ['Ag2O', 'H2O'], loai: 'ket-tua' }
  const m = mucTan(c, a)
  if (m === 'R' || m === '?') return { ds: [], loai: a === 'S' && (c === 'Ca' || c === 'Ba') ? 'tan' : 'chua' }
  return { ds: [congThucIon(c, a)], loai: m === 'T' ? 'tan' : m === 'I' ? 'it-tan' : 'ket-tua' }
}
const gop = (...a: string[][]) => [...new Set(a.flat())]
const ra = (s: SanPham) => (s.loai === 'ket-tua' || s.loai === 'it-tan' ? 'ket-tua' : s.loai)
const goi = (s: SanPham) => {
  const c = layChat(s.ds[0])
  return s.loai === 'khi' ? `khí ${c.ct}` : s.loai === 'yeu' ? (c.id === 'H2O' ? 'nước' : `acid yếu ${c.ct}`) : `${c.ct} ${s.loai === 'it-tan' ? 'ít tan' : 'không tan'}`
}
const VI_SAO_KHONG = 'Trộn hai dung dịch này không tạo ra chất kết tủa, chất khí hay nước, nên các ion chỉ nằm lẫn với nhau trong dung dịch.'

export function acidBase(a: Chat, b: Chat): KetQua {
  const an = anionCua(a), dua = 'Phản ứng trung hòa (KHTN 8, Bài 9)'
  if (b.id === 'NH3') {
    if (a.id === 'H3PO4') return chua('Ammonia và H₃PO₄ tạo các muối (NH₄)₂HPO₄, NH₄H₂PO₄ tùy tỉ lệ, dùng làm phân bón ammophos. App chưa có hai chất này trong dữ liệu.')
    if (a.id === 'H2S' || a.id === 'HF') return chua()
    return co(pu(['NH3', a.id], [congThucIon('NH4', an)], 'Ammonia là base yếu, nhận H⁺ của acid tạo ion ammonium NH₄⁺.', { kieu: 'acid-base', dua, hienTuong: a.id === 'HCl' ? 'Đưa hai đũa thủy tinh tẩm NH₃ đặc và HCl đặc lại gần nhau thì có khói trắng, đó là hạt NH₄Cl rất nhỏ.' : undefined }))
  }
  const c = b.cation!
  if (!KIEM(b)) {
    if (!ACID_MANH.includes(a.id)) return chua()
    if (c === 'Sn' && ['HNO3', 'HNO3-dac', 'H2SO4-dac'].includes(a.id)) return chua('Acid này còn oxi hóa tin(II) lên tin(IV). Chương trình phổ thông không xét.')
    if (an === 'I' && ['Fe3', 'Cu'].includes(c)) return chua('Ngoài phản ứng acid – base, ion iodide còn khử được ion kim loại này. Chương trình phổ thông ít xét cặp này.')
  } else if (a.id === 'HF' && c !== 'Na' && c !== 'K') return chua()
  if (c === 'Fe2' && ['HNO3', 'HNO3-dac', 'H2SO4-dac'].includes(a.id)) {
    const dac = a.id !== 'HNO3', s = a.id === 'H2SO4-dac'
    return co(pu(['Fe(OH)2', a.id], [s ? 'Fe2(SO4)3' : 'Fe(NO3)3', s ? 'SO2' : dac ? 'NO2' : 'NO', 'H2O'], 'Iron trong Fe(OH)₂ mới ở hóa trị II nên còn bị acid có tính oxi hóa mạnh đưa lên hóa trị III.', { kieu: 'oxi-hoa-khu', dua: 'Tính oxi hóa của HNO₃ và H₂SO₄ đặc (Hóa học 11)', dieuKien: s ? ['t°'] : [], luuY: 'Khí thoát ra độc, làm trong tủ hút.' }))
  }
  const muoi = a.id === 'H2S' && (c === 'Ca' || c === 'Ba') ? null : gap(c, an)
  if (!muoi || muoi.loai === 'chua') return chua()
  const nhieuNac = a.id === 'H2S' || a.id === 'H3PO4'
  return co(pu([b.id, a.id], gop(muoi.ds, ['H2O']), KIEM(b) ? `Ion H⁺ của acid kết hợp với ion OH⁻ của base tạo thành nước.${muoi.loai !== 'tan' ? ` Đồng thời tạo ${goi(muoi)}.` : ''}${nhieuNac ? ' Phương trình viết cho trường hợp base dư; nếu thiếu base thì tạo muối acid.' : ''}` : `${b.ct} không tan trong nước nhưng vẫn là base nên bị acid hòa tan, tạo muối và nước.`, {
    kieu: 'trung-hoa', dua,
    hienTuong: KIEM(b) && muoi.loai === 'tan' ? 'Không nhìn thấy dấu hiệu gì bằng mắt thường, chỉ thấy ống nghiệm ấm lên. Nhỏ sẵn phenolphthalein vào base thì thấy màu hồng nhạt dần rồi mất.' : undefined,
    luuY: a.id.endsWith('-dac') ? 'Acid đặc gặp base tỏa nhiệt rất mạnh, dễ bắn. Luôn pha loãng trước.' : undefined,
  }))
}

export function acidMuoi(a: Chat, s: Chat): KetQua {
  if (!s.cation || !s.anion) return chua()
  const an = anionCua(a), c = s.cation, x = s.anion, oxiHoa = ['HNO3', 'HNO3-dac', 'H2SO4-dac'].includes(a.id)
  if (a.id === 'H2S' && (s.id === 'Na2S' || s.id === 'K2S')) return co(pu([s.id, 'H2S'], [`${c}HS`], 'H₂S nhường một H⁺ cho ion S²⁻, chuyển muối sulfide thành hydrogensulfide.', { kieu: 'acid-base', dua: DUA, hienTuong: 'Khí bị hấp thụ, không thấy dấu hiệu gì bằng mắt thường.', luuY: 'H₂S rất độc, mùi trứng thối.' }))
  if (a.id === 'H3PO4' && s.id === 'Ca3(PO4)2') return co(pu([s.id, 'H3PO4'], ['Ca(H2PO4)2'], 'H₃PO₄ nhường H⁺ cho ion PO₄³⁻, chuyển muối không tan thành muối acid tan được. Đây là cách làm phân superphosphate kép.', { kieu: 'acid-base', dua: 'Phân bón hóa học (Hóa học 11)' }))
  if (an === x && (a.id === 'H3PO4' || (x === 'SO4' && (a.id === 'H2SO4-dac' || ['Na', 'K', 'NH4'].includes(c))))) return chua(`Hai chất cùng gốc acid, nhưng ${chiSoDuoi(a.ct)} có nhiều nấc nên có thể nhường H⁺ cho muối này, tạo muối acid. App chưa có dữ liệu chắc chắn.`)
  if (s.the === 'r' && c === 'Pb' && !['CO3', 'S'].includes(x)) return chua('Muối chì này rất ít tan nhưng có thể tan thêm một phần trong acid đặc hoặc khi tạo phức. App chưa có dữ liệu chắc chắn.')
  if (a.id === 'HNO3-dac' && (x === 'Cl' || x === 'Br')) return chua('HNO₃ đặc còn oxi hóa được ion halide. App chưa có dữ liệu chắc chắn.')
  if (an === x && !(oxiHoa && c === 'Fe2')) return khong('Hai chất có cùng gốc acid nên không có gì để trao đổi.')
  if (a.id === 'HF') return chua()
  if (oxiHoa && (c === 'Fe2' || c === 'Sn' || ['I', 'S', 'SO3'].includes(x) || (x === 'Br' && a.id !== 'HNO3'))) return chua('Ngoài phản ứng trao đổi, acid này còn oxi hóa được muối, sản phẩm phụ thuộc nồng độ và nhiệt độ. App chưa có dữ liệu chắc chắn.')
  if (s.id === 'Fe(NO3)2') return chua('Trong môi trường acid, ion NO₃⁻ oxi hóa được Fe²⁺ của chính muối này. Chương trình phổ thông chỉ xét ở bài nâng cao.')
  if (an === 'I' && ['Fe3', 'Cu'].includes(c)) return chua('Ion iodide khử được ion kim loại này. Chương trình phổ thông ít xét cặp này.')
  if (an === 'I' && x === 'NO3' && c !== 'Ag' && c !== 'Pb') return chua('Có mặt H⁺, ion NO₃⁻ có thể oxi hóa chậm ion iodide. App chưa có dữ liệu chắc chắn.')
  if (a.id === 'H3PO4') return ['Pb', 'Fe3'].includes(c) || ['CO3', 'HCO3', 'S', 'SO3', 'SiO3', 'PO4'].includes(x) ? chua() : khong(`Muối phosphate của kim loại có thể không tan trong nước nhưng tan trong acid, nên cho H₃PO₄ vào dung dịch này không thấy kết tủa.`)
  if (a.id === 'H2S') {
    if (['Cu', 'Ag', 'Pb', 'Sn'].includes(c) && s.the === 'dd') { const kt = gap(c, 'S'); return co(pu(['H2S', s.id], gop(kt.ds, gap('H', x).ds), `Tạo ${goi(kt)}, chất này không tan cả trong acid nên H₂S yếu vẫn đẩy được acid mạnh ra khỏi muối.`, { kieu: 'trao-doi', dua: DUA, luuY: 'H₂S rất độc, mùi trứng thối.' })) }
    if (['CO3', 'HCO3', 'SO3', 'S', 'SiO3', 'PO4'].includes(x) || ['Ag', 'Pb', 'Fe3'].includes(c)) return chua()
    if (c === 'Zn') return chua('ZnS tan được trong acid mạnh sinh ra, nên chỉ có thể kết tủa một phần, tùy nồng độ. App chưa có dữ liệu chắc chắn.')
    return khong(['Fe2', 'Mn', 'Ni'].includes(c) ? `Muối sulfide ${congThucIon(c, 'S')} tan được trong acid sinh ra, nên không tạo thành kết tủa.` : VI_SAO_KHONG)
  }
  const yeu = gap('H', x), muoi = gap(c, an)
  // muối của acid yếu hơn: đẩy acid yếu ra
  if (yeu.loai !== 'tan') {
    if (x === 'S' && s.the === 'r' && an === 'I' && ['Cu', 'Pb', 'Ag'].includes(c)) return chua('Muối iodide của kim loại này rất khó tan nên HI có thể ăn mòn được cả muối sulfide. App chưa có dữ liệu chắc chắn.')
    if (x === 'S' && s.the === 'r' && ['Cu', 'Pb', 'Ag'].includes(c)) return khong(`${s.ct} rất khó tan, không tan cả trong acid loãng, nên acid không đẩy được H₂S ra.`)
    if (muoi.loai === 'chua') return chua()
    const phu = s.the === 'r' && (muoi.loai === 'ket-tua' || muoi.loai === 'it-tan')
    return co(pu([s.id, a.id], gop(muoi.ds, yeu.ds), `${a.ten[0].toUpperCase()}${a.ten.slice(1)} mạnh hơn nên đẩy acid yếu ra khỏi muối, tạo ${goi(yeu)}.${muoi.loai !== 'tan' ? ` Đồng thời có ${goi(muoi)}.` : ''}${phu ? ` Vì ${muoi.ds[0].replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[+d])} bám trên mặt chất rắn nên phản ứng chậm dần rồi có thể dừng lại.` : ''}`, {
      kieu: 'trao-doi', dua: DUA, luuY: x === 'S' ? 'H₂S rất độc, mùi trứng thối. Làm trong tủ hút.' : x === 'SO3' ? 'SO₂ độc, mùi hắc. Làm trong tủ hút.' : a.id.endsWith('-dac') ? 'Acid đặc phản ứng rất mạnh, dễ bắn.' : undefined,
    }))
  }
  if (s.the === 'r' && a.id === 'H2SO4-dac') return chua()
  if (s.the === 'r') return (c === 'Ag' && ((an === 'Br' && x === 'Cl') || an === 'I')) || (c === 'Pb' && (an === 'SO4' || an === 'I')) ? chua(DOI_KET_TUA) : khong(s.id === 'CaSO4' ? 'CaSO₄ ít tan trong nước. Acid này không tạo được chất mới với nó.' : `${s.ct} không tan trong nước và cũng không bị acid này hòa tan.`)
  if (muoi.loai === 'chua') return chua()
  if (ra(muoi) === 'ket-tua') return co(pu([a.id, s.id], gop(muoi.ds, yeu.ds), `Ion ${CATION[c].ten} gặp ion ${ANION[an].ten} tạo ${goi(muoi)}.${muoi.loai === 'it-tan' ? ' Chất ít tan chỉ kết tủa khi dung dịch đủ đặc.' : ''}`, { kieu: 'trao-doi', dua: DUA }))
  if (a.id === 'H2SO4-dac') return chua()
  return khong(VI_SAO_KHONG)
}

/** Hydroxide lưỡng tính tan trong kiềm dư. */
export const tanDuoc = (kl: Cation, b: Chat): boolean => LUONG_TINH.includes(kl) && b.the === 'dd' && ((kl === 'Al' && b.cation !== 'Li') || b.cation === 'Na' || b.cation === 'K')
/** `con` là kết tủa khác có sẵn trong ống, không tan theo. */
export function tanTrongKiem(kl: Cation, b: Chat, con?: string): PhanUng {
  return pu([congThucIon(kl, 'OH'), b.id], [phucHydroxo(kl, b.cation!)], `${congThucIon(kl, 'OH')} lưỡng tính: tan được cả trong acid lẫn trong kiềm.`, { kieu: 'tao-phuc', dua: 'Hydroxide lưỡng tính (Hóa học 11, 12)', hienTuong: con ? `Phần kết tủa ${kl === 'Cr3' ? 'lục' : 'keo trắng'} tan dần, còn lại kết tủa ${con}.` : kl === 'Cr3' ? 'Kết tủa lục tan dần, thành dung dịch màu xanh lục.' : 'Kết tủa keo trắng tan dần, dung dịch trở lại trong suốt.' })
}
const MN_HOA_NAU = (): PhanUng => pu(['Mn(OH)2', 'O2'], ['MnO(OH)', 'H2O'], 'Oxygen trong không khí oxi hóa manganese từ hóa trị II lên III.', { kieu: 'oxi-hoa-khu', dua: 'Hợp chất của manganese', hienTuong: 'Kết tủa trắng chuyển nhanh sang màu nâu đen, bắt đầu từ phần tiếp xúc với không khí.' })
const HOA_NAU = (): PhanUng => pu(['Fe(OH)2', 'O2', 'H2O'], ['Fe(OH)3'], 'Oxygen trong không khí oxi hóa iron từ hóa trị II lên III.', { kieu: 'oxi-hoa-khu', dua: 'Tính chất của hợp chất iron(II)', hienTuong: 'Kết tủa trắng hơi xanh chuyển dần sang màu nâu đỏ, bắt đầu từ phần tiếp xúc với không khí.' })

export function baseMuoi(b: Chat, s: Chat): KetQua {
  if (!s.cation || !s.anion) return chua()
  const c = s.cation, x = s.anion
  if (b.id === 'NH3') return ammoniaMuoi(s)
  const bc = b.cation!
  if (!KIEM(b)) {
    if (s.the !== 'r' && (!['Na', 'K', 'Ca', 'Ba', 'Mg'].includes(c) || ['HCO3', 'S', 'PO4', 'SiO3', 'SO3'].includes(x))) return chua('Base này không tan nên theo quy tắc chung thì không phản ứng, nhưng nó có thể chuyển chậm thành một chất khó tan hơn. App chưa có dữ liệu chắc chắn.')
    return khong(`${b.ct} không tan trong nước. Muốn base tác dụng với muối thì cả hai phải tan.`)
  }
  if (s.the === 'r' && (s.id === 'CaSO4' || (bc === 'Ba' && c === 'Ca'))) return chua(DOI_KET_TUA)
  if (bc === 'Li' && ['CO3', 'HCO3', 'SO3', 'SiO3'].includes(x)) return chua()
  if (s.the === 'r') return ['Mg', 'Pb', 'Zn', 'Ag', 'Fe2'].includes(c) && x !== 'S' ? (x === 'Cl' || x === 'Br' || x === 'I') && c === 'Ag' ? khong(`${s.ct} không tan trong nước nên không tác dụng với dung dịch kiềm.`) : chua() : khong(`${s.ct} không tan trong nước. Muốn base tác dụng với muối thì cả hai phải tan.`)
  if (x === 'HCO3') {
    const muoiMoi = c === 'NH4' ? [congThucIon(bc, 'CO3'), 'NH3', 'H2O'] : gop([congThucIon(bc, 'CO3')], [congThucIon(c, 'CO3')], ['H2O'])
    const kt = [bc, c].some((i) => i === 'Ca' || i === 'Ba')
    return co(pu([s.id, b.id], muoiMoi, `Ion OH⁻ lấy H⁺ của ion HCO₃⁻, tạo ion CO₃²⁻ và nước.${kt ? ' Ion CO₃²⁻ gặp Ca²⁺ hoặc Ba²⁺ thì kết tủa.' : ''}${c === 'NH4' ? ' Ion NH₄⁺ cũng nhường H⁺, tạo khí ammonia.' : ''}`, { kieu: 'acid-base', dua: 'Tính chất của muối hydrogencarbonate' }))
  }
  if (bc === 'Ca' && x === 'SO4' && ['Na', 'K', 'NH4'].includes(c) && c !== 'NH4') return chua('CaSO₄ và Ca(OH)₂ đều ít tan nên phản ứng xảy ra không rõ, chương trình phổ thông không xét.')
  if (x === 'SiO3' && (bc === 'Ca' || bc === 'Ba')) return chua()
  const h = gap(c, 'OH'), m = gap(bc, x)
  if (h.loai === 'chua' || m.loai === 'chua') return chua()
  const kt = [h, m].filter((q) => q.loai !== 'tan' && !(q === h && c === 'Ca'))
  if (kt.length === 0 || bc === c) return khong(c === 'Ca' ? 'Ca(OH)₂ ít tan nhưng vẫn tan được một phần, nên trong dung dịch loãng không thấy kết tủa.' : VI_SAO_KHONG)
  const tiep: PhanUng['tiep'] = tanDuoc(c, b) ? { nut: `Cho thêm ${b.ct} tới dư`, pu: tanTrongKiem(c, b, ra(m) === 'ket-tua' ? `${m.ds[0]} màu trắng` : undefined) } : c === 'Fe2' ? { nut: 'Để ngoài không khí', pu: HOA_NAU() } : c === 'Mn' ? { nut: 'Để ngoài không khí', pu: MN_HOA_NAU() } : undefined
  return co(pu([s.id, b.id], gop(h.ds, m.ds), `Trao đổi ion tạo ra ${kt.map(goi).join(' và ')}.`, {
    kieu: 'trao-doi', dua: DUA, tiep,
    dieuKien: c === 'NH4' ? ['t°'] : [], hienTuong: c === 'NH4' ? `Đun nhẹ thấy khí mùi khai thoát ra, làm quỳ tím ẩm hóa xanh.${m.loai !== 'tan' ? ' Đồng thời có kết tủa trắng.' : ''}` : c === 'Al' ? `Xuất hiện kết tủa keo trắng.` : undefined,
  }))
}

function ammoniaMuoi(s: Chat): KetQua {
  const c = s.cation!, x = s.anion!
  if (s.id === 'AgCl') return co(pu(['AgCl', 'NH3:dd'], ['[Ag(NH3)2]Cl'], 'Ion Ag⁺ tạo phức bền với ammonia nên AgCl tan ra.', { kieu: 'tao-phuc', dua: 'Phức chất (Hóa học 12)', hienTuong: 'Kết tủa trắng tan dần, dung dịch trong suốt.' }))
  if (s.the === 'r') return chua()
  if (['Na', 'K', 'Ca', 'Ba', 'NH4'].includes(c)) return x === 'HCO3' || x === 'SiO3' ? chua() : khong('Ammonia là base yếu. Trộn với muối này không tạo ra kết tủa hay khí.')
  if (['Ni', 'Mn', 'Sn'].includes(c)) return chua()
  if (c === 'Pb') return chua('Ammonia làm muối chì kết tủa thành muối base có thành phần thay đổi, không phải Pb(OH)₂ tinh khiết. App chưa có phương trình chắc chắn.')
  const muoi = congThucIon('NH4', x)
  if (c === 'Ag') return co(pu(['AgNO3', 'NH3:dd', 'H2O'], ['Ag2O', 'NH4NO3'], 'Ammonia làm dung dịch có OH⁻, nhưng AgOH không bền nên phân hủy ngay thành Ag₂O.', { kieu: 'acid-base', dua: 'Phức chất, thuốc thử Tollens (Hóa học 12)', tiep: { nut: 'Cho thêm NH₃ tới dư', pu: pu(['Ag2O', 'NH3:dd', 'H2O'], ['[Ag(NH3)2]OH'], 'Ion Ag⁺ tạo phức tan với ammonia. Dung dịch này là thuốc thử Tollens.', { kieu: 'tao-phuc', dua: 'Phức chất (Hóa học 12)', hienTuong: 'Kết tủa nâu đen tan hết, dung dịch trong suốt.' }) } }))
  const tiep: PhanUng['tiep'] = c === 'Cu' ? { nut: 'Cho thêm NH₃ tới dư', pu: pu(['Cu(OH)2', 'NH3:dd'], ['[Cu(NH3)4](OH)2'], 'Ion Cu²⁺ tạo phức tan với ammonia.', { kieu: 'tao-phuc', dua: 'Phức chất (Hóa học 12)', hienTuong: 'Kết tủa xanh lam tan, thành dung dịch màu xanh thẫm rất đẹp.' }) } : c === 'Fe2' ? { nut: 'Để ngoài không khí', pu: HOA_NAU() } : undefined
  return co(pu([s.id, 'NH3:dd', 'H2O'], [congThucIon(c, 'OH'), muoi], `Dung dịch ammonia có tính base nên làm kết tủa ${congThucIon(c, 'OH').replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[+d])}.${c === 'Al' ? ' Al(OH)₃ không tan trong ammonia dư, khác với khi dùng NaOH.' : c === 'Zn' ? ' Nếu cho dư ammonia thì kết tủa tan ra vì tạo phức.' : c === 'Mg' ? ' Ammonia là base yếu nên kết tủa không hết.' : ''}`, { kieu: 'acid-base', dua: 'Tính base của ammonia (Hóa học 11)', tiep, hienTuong: c === 'Al' ? 'Xuất hiện kết tủa keo trắng, không tan khi cho dư ammonia.' : undefined }))
}

/** Độ khó tan của muối sulfide, số nhỏ là khó tan hơn. Muối khó tan hơn có thể lấy S²⁻ của muối dễ tan hơn. */
const BAC_S: Partial<Record<Cation, number>> = { Ag: 0, Cu: 1, Pb: 2, Sn: 3, Zn: 4, Ni: 4, Fe2: 5 }
/** Chất rắn không tan `c x` để trong dung dịch muối `k y`: có thể chuyển chậm thành chất khác không. */
function coTheChuyen(c: Cation, x: Anion, k: Cation, y: Anion): boolean {
  const kiem = ['Na', 'K', 'NH4'].includes(k)
  if (c === k) return false
  if (x === 'PO4') return !kiem
  if (x === 'S') return k === 'Fe3' || (BAC_S[k] ?? 9) <= (BAC_S[c] ?? 0)
  if (x === 'CO3' || x === 'SO3') { if ((['Ca', 'Ba'].includes(k) && ['Mg', 'Ca', 'Ba', 'Ag'].includes(c)) || (c === 'Ag' && !kiem)) return true }
  if (x === 'SO4' && ((c === 'Pb' && k === 'Ba') || (c === 'Ca' && ['Pb', 'Ag'].includes(k)))) return true
  if (c === 'Pb' && (['SO3', 'SiO3'].includes(y) || (x === 'Cl' && y === 'Br') || (['Cl', 'I'].includes(x) && k === 'Ag') || (x === 'I' && ['Cu', 'Fe3'].includes(k)))) return true
  return c === 'Ag' && k === 'Sn'
}

export function muoiMuoi(a: Chat, b: Chat, dun = false): KetQua {
  if (!a.cation || !b.cation) return chua()
  const [c1, x1, c2, x2] = [a.cation, a.anion!, b.cation, b.anion!]
  for (const [r, d] of [[a, b], [b, a]]) {
    if (r.the !== 'r' || d.the !== 'dd') continue
    const c = r.cation!, x = r.anion!, k = d.cation!, y = d.anion!
    if (r.id === 'CaSO4' && ((y === 'CO3' && ['Na', 'K'].includes(k)) || k === 'Ba') && y !== 'HCO3') return traoDoi(r, d)
    if (r.id === 'CaSO4' && ['CO3', 'PO4', 'SO3', 'SiO3'].includes(y)) return chua(DOI_KET_TUA)
    if (['Ag', 'Pb'].includes(c) && c !== k && x !== y && (y === 'S' || y === 'I' || y === 'PO4' || y === 'CO3' || (c === 'Ag' ? (y === 'Br' && x !== 'I') || (y === 'Cl' && ['CO3', 'PO4'].includes(x)) : y === 'SO4'))) return chua(DOI_KET_TUA)
    if (coTheChuyen(c, x, k, y)) return chua(DOI_KET_TUA)
    if (x === 'I' && y === 'I' && ['Na', 'K'].includes(k)) return chua('Muối iodide không tan này tan được một phần khi dung dịch iodide đặc, vì tạo ion phức. App chưa có phương trình chắc chắn.')
    if (c === 'Ag' && y === 'SO3') return chua()
    if (c === 'Ba' && ((y === 'SO4' && x !== 'SO4') || (x === 'SO4' && y === 'CO3'))) return chua(DOI_KET_TUA)
    if (!['S', 'SO4'].includes(x) && !['Ag', 'Pb'].includes(c) && x !== y && ['CO3', 'PO4', 'SO3', 'SiO3', 'S'].includes(y)) return chua(DOI_KET_TUA)
    if (['CO3', 'SO3'].includes(x) && c !== k && ['Fe3', 'Al', 'Cr3', 'Sn', 'Cu', 'Ag', 'Pb', 'Zn', 'Ni', 'Fe2', 'Mn', 'NH4'].includes(k)) return chua('Dung dịch muối này có tính acid hoặc tạo kết tủa khó tan hơn nên có thể tác dụng chậm với chất rắn. Chương trình phổ thông không xét nên app chưa kết luận.')
  }
  if (a.the === 'r' || b.the === 'r') return khong(`${a.the === 'r' ? a.ct : b.ct} không tan trong nước. Hai muối chỉ tác dụng với nhau khi cả hai đều tan.`)
  if ([c1, c2].includes('Sn') && [c1, c2].some((c) => ['Fe3', 'Cu', 'Ag'].includes(c))) return chua('Ion tin(II) có tính khử, còn khử được ion kim loại kia. Chương trình phổ thông ít xét cặp này.')
  for (const [p, q] of [[a, b], [b, a]]) {
    const c = p.cation!, x = q.anion!, m = p.anion!, k = q.cation!
    // gốc acid yếu có tính base: nhận H⁺ của NH₄⁺ hoặc HCO₃⁻
    if ((c === 'NH4' || (m === 'HCO3' && ['Na', 'K'].includes(c))) && ['Na', 'K'].includes(k) && x !== m && (['S', 'PO4', 'SiO3'].includes(x) || (c === 'NH4' && ['CO3', 'SO3'].includes(x)))) return chua(`Ion ${c === 'NH4' ? 'NH₄⁺' : 'HCO₃⁻'} nhường được một phần H⁺ cho gốc ${ANION[x].ten}${c === 'NH4' ? ', vì vậy có thể ngửi thấy mùi khai của NH₃' : ''}. Phản ứng không hết nên app chưa có phương trình chắc chắn.`)
    if (c === 'Ag' && k === 'Fe2' && x === 'SO4') return chua('Ngoài việc tạo Ag₂SO₄ ít tan, ion Ag⁺ còn oxi hóa được ion Fe²⁺. App chưa có phương trình chắc chắn cho hỗn hợp này.')
    if (x === 'HCO3' && c === 'NH4' && ['Na', 'K'].includes(k) && ['Cl', 'NO3', 'SO4'].includes(m)) return canDun(dun, pu([p.id, q.id], [congThucIon(k, m), 'NH3', 'CO2', 'H2O'], 'Đun nóng thì ion NH₄⁺ nhường H⁺ cho ion HCO₃⁻, cả hai cùng biến thành chất khí bay ra.', { kieu: 'acid-base', dieuKien: ['t°'], dua: 'Muối ammonium (Hóa học 11)', hienTuong: 'Có bọt khí mùi khai, làm quỳ tím ẩm hóa xanh.' }), 'Ở nhiệt độ thường hai muối chỉ tan lẫn vào nhau. Đun nóng mới có khí thoát ra.')
    if (x === 'HCO3' && ['Ca', 'Ba'].includes(c) && ['Cl', 'NO3'].includes(m) && ['Na', 'K', 'NH4'].includes(k)) return canDun(dun, pu([p.id, q.id], [congThucIon(c, 'CO3'), congThucIon(k, m), 'CO2', 'H2O'], `Đun sôi thì ion HCO₃⁻ phân hủy thành CO₃²⁻, ion này kết tủa với ion ${CATION[c].ten}.`, { kieu: 'trao-doi', dieuKien: ['t°'], dua: 'Tính chất của muối hydrogencarbonate' }), `Muối hydrogencarbonate của ${CATION[c].ten} tan được nên ở nhiệt độ thường không có kết tủa. Đun sôi thì ion HCO₃⁻ phân hủy và mới có kết tủa carbonate.`)
    if (x === 'HCO3' || m === 'HCO3') {
      if (x === 'HCO3' && (c === 'Al' || c === 'Fe3' || c === 'Cr3') && ['Na', 'K', 'NH4'].includes(k)) return co(pu([p.id, q.id], [congThucIon(c, 'OH'), 'CO2', congThucIon(k, m)], `Dung dịch muối ${CATION[c].ten} có tính acid nên phản ứng với ion HCO₃⁻, tạo hydroxide kết tủa và khí CO₂.${c === 'Al' ? ' Đây là phản ứng trong bình chữa cháy bọt.' : ''}`, { kieu: 'acid-base', dua: 'Sự thủy phân của muối (Hóa học 11)' }))
      continue
    }
    if (x === 'CO3' && (c === 'Al' || c === 'Fe3' || c === 'Cr3')) return co(pu([p.id, q.id, 'H2O'], [congThucIon(c, 'OH'), 'CO2', congThucIon(k, m)], `Muối carbonate của ${CATION[c].ten} không tồn tại trong nước, nó phân hủy ngay thành hydroxide và khí CO₂.`, { kieu: 'trao-doi', dua: 'Sự thủy phân của muối (Hóa học 11)' }))
    if (x === 'CO3' && c === 'Cu') return co(pu([p.id, q.id, 'H2O'], ['Cu2(OH)2CO3', 'CO2', congThucIon(k, m)], 'Không thu được CuCO₃ tinh khiết mà được muối carbonate có lẫn hydroxide.', { kieu: 'trao-doi', dua: 'Bảng tính tan, sự thủy phân của muối', hienTuong: 'Xuất hiện kết tủa màu xanh lục, có bọt khí không màu.' }))
    if (x === 'S' && (c === 'Al' || c === 'Cr3')) return co(pu([p.id, q.id, 'H2O'], [congThucIon(c, 'OH'), 'H2S', congThucIon(k, m)], c === 'Al' ? 'Al₂S₃ không tồn tại trong nước, nó phân hủy ngay thành hydroxide và khí H₂S.' : 'Cr₂S₃ không tồn tại trong nước, nó phân hủy ngay thành hydroxide và khí H₂S.', { kieu: 'trao-doi', dua: 'Sự thủy phân của muối (Hóa học 11)', luuY: 'H₂S rất độc, mùi trứng thối.' }))
    if (x === 'S' && c === 'Fe3') return co(pu([p.id, q.id], ['FeS', 'S', congThucIon(k, m)], 'Ion Fe³⁺ oxi hóa ion S²⁻ thành sulfur, rồi Fe²⁺ tạo kết tủa FeS.', { kieu: 'oxi-hoa-khu', dua: 'Tính oxi hóa của Fe³⁺', hienTuong: 'Xuất hiện kết tủa đen của FeS lẫn sulfur màu vàng.' }))
    if (x === 'I' && c === 'Fe3') return co(pu([p.id, q.id], [congThucIon('Fe2', m), 'I2', congThucIon(k, m)], 'Ion Fe³⁺ oxi hóa ion iodide thành iodine.', { kieu: 'oxi-hoa-khu', dua: 'Tính oxi hóa của Fe³⁺', hienTuong: 'Dung dịch vàng nâu chuyển sang nâu sẫm do có iodine. Nhỏ hồ tinh bột vào thì hóa xanh tím.' }))
    if (x === 'I' && c === 'Cu') return co(pu([p.id, q.id], ['CuI', 'I2', congThucIon(k, m)], 'Ion Cu²⁺ oxi hóa ion iodide thành iodine, còn nó giảm xuống Cu⁺ và kết tủa.', { kieu: 'oxi-hoa-khu', dua: 'Tính oxi hóa của Cu²⁺', hienTuong: 'Màu xanh mất dần, có kết tủa trắng trong dung dịch màu nâu của iodine.' }))
    if (c === 'Ag' && k === 'Fe2' && x === 'NO3') return co(pu([p.id, q.id], ['Fe(NO3)3', 'Ag'], 'Ion Ag⁺ oxi hóa ion Fe²⁺ lên Fe³⁺, còn nó thành bạc kim loại.', { kieu: 'oxi-hoa-khu', dua: 'Dãy điện hóa (Hóa học 12)' }))
    if (c === 'Ag' && k === 'Fe2' && x === 'Cl') return co(pu([p.id, q.id], ['AgCl', 'Fe(NO3)2'], 'Ion Ag⁺ gặp ion chloride tạo AgCl không tan.', { kieu: 'trao-doi', dua: DUA, tiep: { nut: 'Cho thêm AgNO₃ tới dư', pu: pu(['Fe(NO3)2', 'AgNO3'], ['Fe(NO3)3', 'Ag'], 'AgNO₃ dư oxi hóa tiếp Fe²⁺ lên Fe³⁺.', { kieu: 'oxi-hoa-khu', dua: 'Dãy điện hóa (Hóa học 12)' }) } }))
  }
  if (x1 === 'HCO3' || x2 === 'HCO3') {
    const kia = x1 === 'HCO3' ? c2 : c1
    return x1 === x2 || ['Na', 'K', 'NH4'].includes(kia) && !(['CO3', 'PO4', 'SO3', 'S', 'SiO3'].includes(x1 === 'HCO3' ? x2 : x1) && [c1, c2].some((c) => c === 'Ca' || c === 'Ba')) && !([c1, c2].includes('Ba') && [x1, x2].includes('SO4')) ? khong(VI_SAO_KHONG)
      : [x1, x2].includes('SO4') && [c1, c2].includes('Ba') || (['CO3', 'PO4', 'SO3'].some((x) => x === x1 || x === x2) && [c1, c2].some((c) => c === 'Ca' || c === 'Ba') && ['Na', 'K', 'NH4'].includes(kia)) ? traoDoi(a, b)
      : ['Ca', 'Ba'].includes(kia) ? khong('Muối hydrogencarbonate của calcium và barium tan được, nên ở nhiệt độ thường không có kết tủa. Đun sôi thì ion HCO₃⁻ phân hủy và mới có kết tủa carbonate.') : chua()
  }
  if (c1 === c2 || x1 === x2) return khong('Hai muối có chung một loại ion nên không tạo ra chất nào mới.')
  if ([x1, x2].includes('SiO3')) return ['Na', 'K'].includes(c1) && ['Na', 'K'].includes(c2) ? khong(VI_SAO_KHONG) : chua()
  return traoDoi(a, b)
}
function traoDoi(a: Chat, b: Chat): KetQua {
  const p = gap(a.cation!, b.anion!), q = gap(b.cation!, a.anion!)
  if (p.loai === 'chua' || q.loai === 'chua') return chua()
  const kt = [p, q].filter((s) => s.loai !== 'tan')
  if (kt.length === 0) return khong(VI_SAO_KHONG)
  return co(pu([a.id, b.id], gop(p.ds, q.ds), `Trao đổi ion tạo ra ${kt.map(goi).join(' và ')}.${kt.some((s) => s.loai === 'it-tan') ? ' Chất ít tan chỉ kết tủa khi dung dịch đủ đặc.' : ''}${kt.some((s) => /^(Mg|Zn|Ni|Pb|Mn)CO3$/.test(s.ds[0])) ? ' Đây là cách viết đơn giản: thực tế kết tủa có lẫn một phần muối carbonate base.' : ''}`, { kieu: 'trao-doi', dua: DUA }))
}
