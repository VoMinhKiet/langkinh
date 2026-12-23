// Model: phản ứng của kim loại, dựa trên dãy hoạt động hóa học
// "K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au" (KHTN 9 Kết nối tri thức, Bài 19; đọc qua VietJack 23/12/2026).
// Li, Ba, Mn, Cr, Ni, Sn, Hg, Pt không có trong dãy của sách lớp 9, xếp theo thế điện cực chuẩn ở Hóa học 12.
import type { Chat } from './chat.ts'
import { layChat } from './chat.ts'
import { ANION, CATION, congThucIon, mucTan, type Anion, type Cation } from './ion.ts'
import { canDun, chua, co, khong, pu, type KetQua, type PhanUng } from './phanUng.ts'

const DAY = ['Li', 'K', 'Ba', 'Ca', 'Na', 'Mg', 'Al', 'Mn', 'Zn', 'Cr', 'Fe', 'Ni', 'Sn', 'Pb', 'H', 'Cu', 'Hg', 'Ag', 'Pt', 'Au']
export const viTri = (kl: string): number => DAY.indexOf(kl)
const DUA_DAY = 'Dãy hoạt động hóa học của kim loại (KHTN 9, Bài 19)'
export const MANH = ['Li', 'K', 'Ba', 'Ca', 'Na']
/** Ion kim loại tạo ra khi tác dụng với acid thường, muối, sulfur, iodine. */
const ION: Record<string, Cation> = { Fe: 'Fe2', Cr: 'Cr2' }
export const ionThap = (kl: string): Cation => ION[kl] ?? (kl as Cation)
const ionCao = (kl: string): Cation => (kl === 'Fe' ? 'Fe3' : kl === 'Cr' ? 'Cr3' : (kl as Cation))
export const kimLoaiCua = (c: Cation): string => (c === 'Fe2' || c === 'Fe3' ? 'Fe' : c === 'Cr2' || c === 'Cr3' ? 'Cr' : c)
const ten = (id: string) => layChat(id).ten
const LUA: Record<string, PhanUng['lua']> = { Na: 'vang', K: 'tim', Li: 'do', Ca: 'do', Ba: 'luc', Mg: 'sang', Al: 'sang', Zn: 'sang', Fe: 'sang' }

const NUOC: Record<string, [hienTuong: string, luuY: string]> = {
  Li: ['Mẩu lithium nổi trên mặt nước, sủi bọt khí và tan dần, êm hơn sodium. Nhỏ phenolphthalein vào thì nước hóa hồng.', 'Khí hydrogen thoát ra dễ cháy, dung dịch tạo thành ăn da. Chỉ dùng mẩu bằng hạt đậu xanh.'],
  Na: ['Mẩu sodium nóng chảy thành giọt tròn, chạy trên mặt nước và tan dần, có khí thoát ra. Nhỏ phenolphthalein vào thì nước hóa hồng.', 'Mẩu lớn có thể nổ. Chỉ dùng mẩu bằng hạt đậu xanh.'],
  K: ['Mẩu potassium chạy nhanh trên mặt nước rồi tan hết, khí thoát ra bốc cháy với ngọn lửa tím. Nhỏ phenolphthalein vào thì nước hóa hồng.', 'Phản ứng rất mạnh, mẩu lớn sẽ nổ. Chỉ giáo viên làm với mẩu bằng hạt đậu xanh.'],
  Ca: ['Mẩu calcium chìm xuống rồi sủi bọt khí, nước nóng lên và vẩn đục trắng vì Ca(OH)₂ ít tan. Nhỏ phenolphthalein vào thì hóa hồng.', 'Khí hydrogen thoát ra dễ cháy, dung dịch tạo thành ăn da.'],
  Ba: ['Mẩu barium chìm xuống, sủi bọt khí mạnh và tan dần. Nhỏ phenolphthalein vào thì nước hóa hồng.', 'Khí hydrogen thoát ra dễ cháy. Hợp chất tan của barium rất độc.'],
}
const hoa = (s: string) => s[0].toUpperCase() + s.slice(1)
/** Câu thêm khi chưa biết base sinh ra có tác dụng tiếp với muối hay không. */
export const CHUA_BIET_TIEP = ' App chưa có dữ liệu chắc chắn về việc base sinh ra có tác dụng tiếp với muối này hay không.'

export function voiNuoc(m: Chat, dun: boolean): KetQua {
  const k = m.id
  if (MANH.includes(k)) return co(pu([k, 'H2O'], [congThucIon(k as Cation, 'OH'), 'H2'], `${ten(k)} đứng đầu dãy hoạt động nên đẩy được hydrogen ra khỏi nước ngay ở nhiệt độ thường.`, {
    kieu: 'the', dua: DUA_DAY, lua: k === 'K' ? 'tim' : undefined, hienTuong: NUOC[k][0], luuY: NUOC[k][1],
  }))
  if (k === 'Mg') return canDun(dun, pu(['Mg', 'H2O:k'], ['MgO', 'H2'], 'Magnesium hầu như không tác dụng với nước lạnh, nhưng khử được hơi nước ở nhiệt độ cao.', { kieu: 'the', dieuKien: ['hơi nước, t°'], dua: DUA_DAY, lua: 'sang' }), 'Magnesium hầu như không tác dụng với nước lạnh. Chọn Đun nóng để cho nó tác dụng với hơi nước.')
  if (k === 'Zn' || k === 'Fe') return canDun(dun, pu([k, 'H2O:k'], [k === 'Zn' ? 'ZnO' : 'Fe3O4', 'H2'], `${ten(k)} không tác dụng với nước lạnh, nhưng khử được hơi nước ở nhiệt độ cao.`, { kieu: 'the', dieuKien: ['hơi nước, t° cao'], dua: DUA_DAY }), `${ten(k)} không tác dụng với nước ở nhiệt độ thường. Chọn Đun nóng để cho nó tác dụng với hơi nước.`)
  if (dun && ['Cr', 'Ni', 'Sn', 'Pb'].includes(k)) return chua('Ở nhiệt độ rất cao, một số kim loại đứng gần H cũng khử được một phần hơi nước. App chưa có dữ liệu chắc chắn cho kim loại này.')
  if (k === 'Cr') return khong('Trên mặt chromium luôn có lớp oxide Cr₂O₃ mỏng, rất bền, nước và không khí không thấm qua được. Vì vậy người ta mạ crom lên đồ sắt cho sáng và khỏi gỉ.')
  if (k === 'Mn') return chua()
  if (k === 'Al') return khong('Trên mặt aluminium luôn có lớp oxide Al₂O₃ rất mỏng và bền, nước không thấm qua được. Vì vậy nồi nhôm đựng nước không bị tan.')
  if (viTri(k) > viTri('H')) return khong(`${ten(k)} đứng sau H trong dãy hoạt động nên không đẩy được hydrogen ra khỏi nước, kể cả khi đun nóng.`)
  return khong(`${ten(k)} hoạt động không đủ mạnh để đẩy hydrogen ra khỏi nước.`)
}

export function voiAcid(m: Chat, a: Chat, dun: boolean): KetQua {
  const k = m.id
  if (a.id === 'HNO3' || a.id === 'HNO3-dac') return voiNitric(k, a.id === 'HNO3-dac', dun)
  if (a.id === 'H2SO4-dac') return voiSulfuricDac(k, dun)
  if (['HF', 'H2S', 'H3PO4'].includes(a.id)) return viTri(k) > viTri('H') && a.id === 'H3PO4' ? khong(`${ten(k)} đứng sau H trong dãy hoạt động nên không đẩy được hydrogen ra khỏi acid.`) : chua()
  const an = (a.id === 'H2SO4' ? 'SO4' : a.id.slice(1)) as Anion
  if (viTri(k) > viTri('H')) return an === 'I' && k !== 'Pt' && k !== 'Au' ? chua('Ion iodide tạo hợp chất rất bền với kim loại này nên kết quả có thể khác quy tắc chung của dãy hoạt động. App chưa có dữ liệu chắc chắn.') : khong(`${ten(k)} đứng sau H trong dãy hoạt động nên không đẩy được hydrogen ra khỏi dung dịch ${a.ten}.`)
  if (k === 'Pb') return khong(`Lead đứng trước H, nhưng muối ${congThucIon('Pb', an)} tạo ra ít tan, bám kín bề mặt làm phản ứng dừng gần như ngay lập tức.`)
  if (mucTan(ionThap(k), an) === '?') return chua()
  const muoi = congThucIon(ionThap(k), an)
  if (k === 'Cr') return canDun(dun, pu(['Cr', a.id], [muoi, 'H2'], 'Đun nóng thì lớp oxide bảo vệ tan ra, chromium đứng trước H nên đẩy được hydrogen. Khi không có không khí, chromium chỉ lên hóa trị II.', { kieu: 'the', dieuKien: ['t°, không có không khí'], dua: 'Dãy kim loại chuyển tiếp thứ nhất (Hóa học 12)' }), 'Lớp oxide Cr₂O₃ bám chặt trên mặt nên acid loãng, nguội chưa ăn mòn được chromium. Cần đun nóng.')
  return co(pu([k, a.id], [muoi, 'H2'], `${ten(k)} đứng trước H trong dãy hoạt động nên đẩy được hydrogen ra khỏi dung dịch acid.${k === 'Fe' ? ' Iron chỉ lên hóa trị II với các acid này.' : k === 'Sn' || k === 'Ni' ? ` ${hoa(ten(k))} đứng gần H nên phản ứng chậm, đun nhẹ thì thấy rõ hơn.` : ''}`, {
    kieu: 'the', dua: DUA_DAY, luuY: MANH.includes(k) ? `Phản ứng của ${ten(k)} với acid rất mãnh liệt, dễ nổ. Không làm thí nghiệm này ở trường.` : undefined,
  }))
}

function voiNitric(k: string, dac: boolean, dun: boolean): KetQua {
  const dua = 'Nitric acid có tính oxi hóa mạnh (Hóa học 11)'
  if (k === 'Au' || k === 'Pt') return khong(`${ten(k)} không bị nitric acid oxi hóa. Phải dùng nước cường toan (HNO₃ đặc trộn HCl đặc) mới hòa tan được.`)
  if (MANH.includes(k)) return chua('Kim loại rất mạnh gặp nitric acid có thể nổ và tạo nhiều sản phẩm khác nhau, chương trình phổ thông không xét.')
  if (dac && (k === 'Pb' || k === 'Ni')) return chua()
  if (!dac && k === 'Cr') return chua('Chromium bị nitric acid làm thụ động, kể cả acid loãng và nguội. App chưa có dữ liệu chắc chắn khi đun nóng.')
  if (!dac && k === 'Sn') return chua('Tin gặp HNO₃ loãng có thể tạo NO hoặc NH₄NO₃ tùy nồng độ. App chưa có phương trình chắc chắn.')
  if (!dac && k === 'Hg') return chua('Mercury gặp HNO₃ loãng có thể tạo muối mercury(I) hoặc mercury(II) tùy tỉ lệ. App chưa có phương trình chắc chắn.')
  if (dac && k === 'Sn') return chua('Tin gặp HNO₃ đặc tạo chất rắn trắng là hợp chất của tin(IV) chứ không tạo muối nitrate. Chương trình phổ thông không xét.')
  const an = congThucIon(ionCao(k), 'NO3'), acid = dac ? 'HNO3-dac' : 'HNO3', khi = dac ? 'NO2' : 'NO'
  const manh = ['Mg', 'Al', 'Zn'].includes(k)
  const p = pu([k, acid], [an, khi, 'H2O'], `Ion nitrate trong môi trường acid oxi hóa mạnh, nên hòa tan được ${viTri(k) > viTri('H') ? `cả ${ten(k)} đứng sau H` : ten(k)} và không giải phóng H₂.${k === 'Fe' ? ' Iron bị oxi hóa lên hóa trị III.' : ''}${manh && !dac ? ' Với kim loại mạnh như Mg, Al, Zn, acid rất loãng còn có thể tạo N₂O, N₂ hoặc NH₄NO₃; ở đây viết trường hợp tạo NO.' : ''}`, {
    kieu: 'oxi-hoa-khu', dua, dieuKien: dac && (k === 'Al' || k === 'Fe' || k === 'Cr') ? ['t°'] : [],
    luuY: dac ? 'NO₂ rất độc. Phải làm trong tủ hút, đậy miệng ống bằng bông tẩm dung dịch NaOH.' : 'NO độc và hóa thành NO₂ màu nâu đỏ khi gặp không khí. Phải làm trong tủ hút.',
    tiep: k === 'Fe' ? { nut: 'Cho thêm Fe tới dư', pu: pu(['Fe', 'Fe(NO3)3'], ['Fe(NO3)2'], 'Iron dư khử ion Fe³⁺ về Fe²⁺.', { kieu: 'oxi-hoa-khu', dua: DUA_DAY }) } : undefined,
  })
  if (dac && (k === 'Al' || k === 'Fe' || k === 'Cr')) return canDun(dun, p, `${ten(k)} bị thụ động trong HNO₃ đặc, nguội: acid tạo một lớp oxide bền phủ kín mặt kim loại. Đun nóng thì phản ứng mới xảy ra.`)
  return co(p)
}

function voiSulfuricDac(k: string, dun: boolean): KetQua {
  const dua = 'Sulfuric acid đặc có tính oxi hóa mạnh (Hóa học 11)'
  if (k === 'Au' || k === 'Pt') return khong(`${ten(k)} không bị sulfuric acid đặc oxi hóa, kể cả khi đun nóng.`)
  if (MANH.includes(k) || k === 'Pb' || k === 'Ni' || k === 'Sn') return chua()
  const p = pu([k, 'H2SO4-dac'], [congThucIon(ionCao(k), 'SO4'), 'SO2', 'H2O'], `Sulfuric acid đặc, nóng oxi hóa được ${ten(k)}${viTri(k) > viTri('H') ? ' dù kim loại này đứng sau H' : ''}. Sulfur trong acid giảm từ +6 xuống +4, tạo SO₂ chứ không tạo H₂.${['Mg', 'Zn', 'Al'].includes(k) ? ' Kim loại mạnh còn có thể khử tới S hoặc H₂S; ở đây viết trường hợp tạo SO₂.' : ''}`, {
    kieu: 'oxi-hoa-khu', dua, dieuKien: ['t°'], luuY: 'SO₂ độc và acid đặc nóng gây bỏng nặng. Phải làm trong tủ hút.',
  })
  return canDun(dun, p, k === 'Al' || k === 'Fe' || k === 'Cr' ? `${ten(k)} bị thụ động trong H₂SO₄ đặc, nguội: mặt kim loại phủ một lớp oxide bền.${k === 'Fe' ? ' Vì vậy có thể chở acid này bằng bồn thép.' : ''} Đun nóng thì phản ứng mới xảy ra.` : `${ten(k)} chỉ tác dụng rõ với H₂SO₄ đặc khi đun nóng.`)
}

/** Kim loại với dung dịch muối. `baseMuoi` là hàm tra base với muối, truyền vào để kim loại mạnh đi tiếp sau khi tác dụng với nước. */
export function voiMuoi(m: Chat, s: Chat, baseMuoi: (base: Chat, muoi: Chat) => KetQua): KetQua {
  const k = m.id
  if (!s.cation || !s.anion) return chua()
  if (s.the !== 'dd') {
    if (MANH.includes(k)) return khong(`${s.ct} không tan nên ${ten(k)} không tác dụng với nó ở nhiệt độ thường. Nếu có nước thì ${ten(k)} chỉ tác dụng với nước.`)
    // muối ít tan của bạc và chì vẫn bị kim loại mạnh hơn khử chậm, nên không kết luận là "không"
    if (viTri(k) < viTri(kimLoaiCua(s.cation)) && ['Ag', 'Pb', 'Cu'].includes(s.cation)) return chua('Muối này rất ít tan nên phản ứng nếu có thì xảy ra chậm. Muốn thấy rõ kim loại bị đẩy ra thì dùng dung dịch muối tan như CuSO4, AgNO3.')
    return khong(`${s.ct} ${mucTan(s.cation, s.anion) === 'I' ? 'ít tan' : 'không tan'} trong nước nên không có đủ ion để ${ten(k)} tác dụng. Phản ứng này cần dung dịch muối.`)
  }
  if (MANH.includes(k)) {
    const nuoc = (voiNuoc(m, false) as { cac: PhanUng[] }).cac[0], base = layChat(congThucIon(k as Cation, 'OH')), sau = baseMuoi(base, s)
    nuoc.viSao = `${hoa(ten(k))} mạnh tới mức tác dụng với nước trong dung dịch trước, không đẩy trực tiếp kim loại ra khỏi muối.${sau.loai === 'chua' ? CHUA_BIET_TIEP : ''}`
    return co(nuoc, ...(sau.loai === 'co' ? sau.cac : []))
  }
  const n = kimLoaiCua(s.cation), dua = DUA_DAY
  if (k === 'Cr' && viTri(k) < viTri(n)) return chua('Chromium có lớp oxide rất bền che kín mặt nên hầu như không đẩy được kim loại khác ra khỏi muối, dù nó đứng trước trong dãy hoạt động.')
  if (['Cr3', 'Mn'].includes(s.cation) && viTri(k) < viTri(n)) return chua('Dãy hoạt động cho phép phản ứng này, nhưng trong dung dịch nước nó xảy ra không rõ và tạo nhiều sản phẩm. Chương trình phổ thông không xét.')
  if (s.cation === 'NH4') return chua()
  if ((['CO3', 'HCO3', 'PO4', 'SO3', 'SiO3', 'S'].includes(s.anion) && ['Mg', 'Al', 'Zn', 'Sn', 'Pb'].includes(k)) || (s.anion === 'S' && ['Cu', 'Ag', 'Hg'].includes(k))) return chua('Dung dịch muối này có tính kiềm hoặc tạo hợp chất rất bền với kim loại, nên có thể ăn mòn dần kim loại. App chưa có dữ liệu chắc chắn.')
  if (s.cation === 'Fe3') {
    if (k === 'Pb' || (k === 'Sn' && s.anion === 'NO3')) return chua()
    if (k === 'Ag' || k === 'Hg') return chua('Tính oxi hóa của Fe³⁺ gần bằng của Ag⁺, nên kết quả tùy vào muối và nồng độ. App chưa có dữ liệu chắc chắn.')
    if (viTri(k) > viTri('Cu')) return khong(`${ten(k)} khử quá yếu, không khử được ion Fe³⁺.`)
    const fe2 = congThucIon('Fe2', s.anion), sp = k === 'Fe' ? [fe2] : [congThucIon(ionThap(k), s.anion), fe2]
    const tiep = ['Mg', 'Al', 'Zn'].includes(k) ? { nut: `Cho thêm ${k} tới dư`, pu: pu([k, fe2], [congThucIon(ionThap(k), s.anion), 'Fe'], `Hết Fe³⁺, ${ten(k)} dư đẩy tiếp Fe ra khỏi muối iron(II).`, { kieu: 'the', dua }) } : undefined
    return co(pu([k, s.id], sp, `Ion Fe³⁺ oxi hóa được ${ten(k)} và chỉ giảm xuống Fe²⁺.${k === 'Cu' ? ' Người ta dùng phản ứng này để ăn mòn đồng khi làm mạch in. Đồng tan ra chứ không đẩy được Fe.' : ''}`, { kieu: 'oxi-hoa-khu', dua, tiep }))
  }
  if (s.id === 'CuCl2' && ['Cu', 'Ag', 'Hg'].includes(k)) return chua('Có nhiều ion Cl⁻ thì ion Cu²⁺ có thể ăn mòn chậm kim loại này và tạo muối chloride không tan. Dãy hoạt động không xét trường hợp đó nên app chưa kết luận.')
  if (k === n) return khong(`Hai bên cùng là kim loại ${ten(k)} nên không có gì để đẩy.`)
  if (viTri(k) > viTri(n)) return khong(`${ten(k)} đứng sau ${ten(n)} trong dãy hoạt động nên không đẩy được ${n} ra khỏi muối.`)
  if (k === 'Pb' && s.anion !== 'NO3') return chua()
  if (k === 'Mg' && n === 'Al') return chua('Dãy hoạt động cho phép, nhưng trong dung dịch nước magnesium khử H⁺ của nước dễ hơn khử Al³⁺ nên không thu được nhôm kim loại. App chưa có phương trình chắc chắn.')
  if (k === 'Mn' && !['Cu', 'Ag', 'Pb'].includes(n)) return chua()
  if (['Ni', 'Sn'].includes(k) && ['Sn', 'Pb'].includes(n)) return chua('Hai kim loại này đứng sát nhau trong dãy hoạt động nên phản ứng nếu có thì rất chậm và không hết. App chưa có dữ liệu chắc chắn.')
  if (k === 'Hg') return chua('Mercury và bạc có tính khử gần bằng nhau, lại tạo hỗn hống với nhau. App chưa có phương trình chắc chắn.')
  if (!['Cl', 'Br', 'NO3', 'SO4'].includes(s.anion)) return chua()
  const muoi = congThucIon(ionThap(k), s.anion)
  if (mucTan(ionThap(k), s.anion) !== 'T') return chua()
  const tiep = k === 'Fe' && s.cation === 'Ag' ? { nut: 'Cho thêm AgNO₃ tới dư', pu: pu(['Fe(NO3)2', 'AgNO3'], ['Fe(NO3)3', 'Ag'], 'AgNO₃ dư oxi hóa tiếp Fe²⁺ lên Fe³⁺.', { kieu: 'oxi-hoa-khu', dua }) } : undefined
  return co(pu([k, s.id], [muoi, n], `${ten(k)} đứng trước ${ten(n)} trong dãy hoạt động nên đẩy được ${n} ra khỏi dung dịch muối.${k === 'Al' ? ' Phải đánh sạch lớp oxide trên mặt nhôm thì phản ứng mới dễ xảy ra.' : ''}`, { kieu: 'the', dua, tiep }))
}

export function voiBase(m: Chat, b: Chat): KetQua {
  const k = m.id
  if (b.id === 'NH3') return MANH.includes(k) || ['Zn', 'Cu', 'Ag', 'Ni', 'Mn', 'Sn'].includes(k) ? chua() : khong(`${ten(k)} không tác dụng với dung dịch ammonia loãng.`)
  const kiem = b.the === 'dd'
  if (MANH.includes(k)) return kiem ? co({ ...(voiNuoc(m, false) as { cac: PhanUng[] }).cac[0], viSao: `${hoa(ten(k))} không tác dụng với base, nó tác dụng với nước có trong dung dịch.` }) : chua()
  if (kiem && k === 'Al') return co(pu(['Al', b.id, 'H2O'], [b.id === 'NaOH' || b.id === 'KOH' ? `${b.id[0] === 'N' ? 'Na' : 'K'}[Al(OH)4]` : `${b.cation}[Al(OH)4]2`, 'H2'], 'Kiềm hòa tan lớp oxide bảo vệ trên mặt nhôm, sau đó nhôm tan được và giải phóng hydrogen. Vì vậy không đựng vôi, xút trong đồ nhôm.', { kieu: 'oxi-hoa-khu', dua: 'Tính chất của aluminium (KHTN 9, Hóa học 12)' }))
  if (k === 'Sn' || (kiem && k === 'Pb') || (k === 'Zn' && ['Ca', 'Ba'].includes(b.cation!))) return chua()
  if (kiem && k === 'Zn') return co(pu(['Zn', b.id, 'H2O'], [b.id === 'NaOH' || b.id === 'KOH' ? `${b.id[0] === 'N' ? 'Na' : 'K'}2[Zn(OH)4]` : `${b.cation}[Zn(OH)4]`, 'H2'], 'Zinc tan được trong dung dịch kiềm mạnh vì oxide và hydroxide của nó có tính lưỡng tính.', { kieu: 'oxi-hoa-khu', dua: 'Tính lưỡng tính của hợp chất zinc' }))
  return khong(kiem ? `${ten(k)} không tác dụng với dung dịch kiềm. Trong các kim loại quen thuộc, nhôm và kẽm tan được trong kiềm.` : `${b.ct} không tan và là base yếu, không tác dụng với ${ten(k)}.`)
}

const OXIDE: Record<string, string> = { Li: 'Li2O', K: 'K2O', Ba: 'BaO', Ca: 'CaO', Na: 'Na2O', Mg: 'MgO', Al: 'Al2O3', Zn: 'ZnO', Mn: 'MnO2', Cr: 'Cr2O3', Fe: 'Fe3O4', Ni: 'NiO', Sn: 'SnO2', Pb: 'PbO', Cu: 'CuO', Hg: 'HgO' }
/** Kim loại rất mạnh gặp oxygen: để nguội thì mặt chỉ xỉn đi, đốt thì cháy và sản phẩm có thể khác. */
function manhVoiOxi(k: string, dun: boolean): KetQua {
  const dua = 'Tính chất của kim loại nhóm IA, IIA (Hóa học 12)'
  if (dun) {
    const sp = k === 'Na' ? 'Na2O2' : k === 'K' ? 'KO2' : OXIDE[k]
    return co(pu([k, 'O2'], [sp], `${hoa(ten(k))} cháy trong oxygen.${k === 'Na' ? ' Sản phẩm chính là sodium peroxide Na2O2, có lẫn một ít Na2O.' : k === 'K' ? ' Sản phẩm chính là potassium superoxide KO2.' : k === 'Ba' ? ' Trong oxygen dư còn tạo một phần BaO2.' : ''}`, {
      kieu: 'hoa-hop', dieuKien: ['t°'], dua, lua: LUA[k], luuY: 'Phản ứng rất mạnh, tỏa nhiều nhiệt. Sản phẩm ăn da.',
    }))
  }
  if (k === 'Li') return canDun(false, pu(['Li', 'O2'], ['Li2O'], 'Lithium cháy trong oxygen.', { dieuKien: ['t°'], dua, lua: 'do' }), 'Ở nhiệt độ thường, trong oxygen khô, lithium chỉ xỉn rất chậm. Đốt nóng thì nó cháy sáng.')
  return co(pu([k, 'O2'], [k === 'K' ? 'KO2' : OXIDE[k]], `${hoa(ten(k))} rất dễ nhường electron nên mặt cắt mới bị oxygen oxi hóa ngay ở nhiệt độ thường. Vì vậy phải giữ nó trong dầu hoặc lọ kín.${k === 'Na' ? ' Khi đốt cháy thì sản phẩm chính lại là Na2O2.' : k === 'K' ? ' Lớp phủ trên mặt gồm chủ yếu KO2, lẫn K2O và K2O2.' : ''}`, {
    kieu: 'hoa-hop', dua, hienTuong: 'Mặt cắt sáng bóng xỉn đi nhanh, phủ một lớp chất rắn. Không có ngọn lửa.',
  }))
}
export function voiPhiKim(m: Chat, p: Chat, dun: boolean): KetQua {
  const k = m.id, dua = 'Kim loại tác dụng với phi kim (KHTN 9, Hóa học 12)'
  if (p.id === 'O2') {
    if (k === 'Mn') return chua('Manganese cháy tạo nhiều oxide khác nhau tùy nhiệt độ. App chưa có phương trình chắc chắn.')
    if (MANH.includes(k)) return manhVoiOxi(k, dun)
    if (!OXIDE[k]) return khong(`${ten(k)} không bị oxygen oxi hóa, kể cả khi đun nóng. Vì vậy nó luôn sáng và được dùng làm trang sức.`)
    const r = pu([k, 'O2'], [OXIDE[k]], `${ten(k)} nhường electron cho oxygen, tạo oxide.${k === 'Fe' ? ' Iron cháy trong oxygen tạo oxide sắt từ Fe₃O₄.' : ''}`, {
      dieuKien: ['t°'], dua, lua: LUA[k],
      hienTuong: k === 'Fe' ? 'Dây iron nung đỏ cháy sáng chói trong oxygen, bắn tia lửa, tạo hạt màu đen.' : k === 'Mg' ? 'Magnesium cháy với ngọn lửa trắng chói mắt, tạo bột màu trắng.' : k === 'Cu' ? 'Mặt đồng đỏ chuyển dần sang màu đen.' : undefined,
      luuY: k === 'Mg' ? 'Không nhìn thẳng vào ngọn lửa magnesium.' : k === 'Hg' ? 'Hơi thủy ngân rất độc, không làm thí nghiệm này.' : undefined,
    })
    return canDun(dun, r, k === 'Al' ? 'Ở nhiệt độ thường, nhôm chỉ phủ một lớp oxide rất mỏng rồi dừng. Đốt nóng bột nhôm thì nó cháy sáng.' : k === 'Fe' ? 'Trong oxygen khô, ở nhiệt độ thường iron không cháy. Khi có thêm hơi nước thì nó gỉ dần. Cần nung nóng đỏ.' : `Ở nhiệt độ thường ${ten(k)} chỉ xỉn rất chậm. Cần đốt nóng.`)
  }
  if (['Cl2', 'Br2', 'I2', 'F2'].includes(p.id)) {
    const X = p.id.slice(0, -1) as Anion
    if (k === 'Pt' || k === 'Au') return chua()
    if (X === 'F' && !['Na', 'K', 'Li', 'Ca'].includes(k)) return chua()
    if (X === 'Br' && !['Li', 'Na', 'K', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Cu'].includes(k)) return chua()
    if (X === 'I' && !['Li', 'Na', 'K', 'Mg', 'Al', 'Zn', 'Fe', 'Hg'].includes(k)) return chua()
    if (k === 'Sn') return canDun(dun, pu(['Sn', 'Cl2'], ['SnCl4'], 'Chlorine oxi hóa mạnh, đưa tin lên hóa trị IV.', { dieuKien: ['t°'], dua: 'Kim loại tác dụng với phi kim', luuY: 'Cl₂ độc, SnCl₄ bốc khói ăn mòn.' }))
    const c = X === 'I' ? ionThap(k) : ionCao(k)
    const lanh = X === 'F' || (X === 'Br' && ['Al', 'K'].includes(k)) || (X === 'I' && ['Al', 'Hg'].includes(k))
    const r = pu([k, `${p.id}`], [`${congThucIon(c, X)}:r`], `${p.ten} oxi hóa ${ten(k)}, tạo muối ${ANION[X].ten}.${k === 'Fe' && X !== 'I' ? ` ${p.ten} là chất oxi hóa mạnh nên đưa iron lên hóa trị III.` : k === 'Fe' ? ' Iodine oxi hóa yếu hơn nên iron chỉ lên hóa trị II.' : ''}`, {
      dieuKien: lanh ? (X === 'I' && k === 'Al' ? ['xúc tác: nước'] : []) : ['t°'], dua, lua: ['Na', 'K', 'Mg', 'Fe', 'Al'].includes(k) ? LUA[k] : undefined,
      hienTuong: k === 'Fe' && X === 'Cl' ? 'Dây iron nung đỏ cháy sáng trong khí chlorine màu vàng lục, tạo khói màu nâu đỏ.' : k === 'Na' && X === 'Cl' ? 'Sodium nóng chảy cháy với ngọn lửa vàng chói trong khí chlorine, tạo khói trắng là muối ăn.' : k === 'Al' && X === 'I' ? 'Nhỏ một giọt nước vào hỗn hợp bột, phản ứng bùng lên, tỏa nhiều hơi iodine màu tím.' : k === 'Hg' ? 'Nghiền hai chất với nhau thì hỗn hợp chuyển dần thành bột màu đỏ cam.' : undefined,
      luuY: X === 'Cl' || X === 'Br' || X === 'F' ? `${p.ten} độc, phải làm trong tủ hút.` : undefined,
    })
    return lanh ? co(r) : canDun(dun, r)
  }
  if (p.id === 'S') {
    if (k === 'Au' || k === 'Pt') return khong(`${ten(k)} không tác dụng với sulfur.`)
    if (k === 'Cr') return canDun(dun, pu(['Cr', 'S'], ['Cr2S3'], 'Chromium nhường electron cho sulfur, tạo muối sulfide hóa trị III.', { dieuKien: ['t°'], dua: 'Dãy kim loại chuyển tiếp thứ nhất (Hóa học 12)' }))
    if (k === 'Cu') return canDun(dun, pu(['Cu', 'S'], ['Cu2S'], 'Copper nhường electron cho sulfur, tạo muối sulfide. Ở nhiệt độ cao CuS kém bền nên sản phẩm chính là copper(I) sulfide Cu2S. Nhiều sách viết gọn là Cu + S → CuS.', { dieuKien: ['t°'], dua, hienTuong: 'Đồng đỏ nóng sáng lên trong hơi sulfur rồi chuyển thành chất rắn giòn màu đen.' }))
    const r = pu([k, 'S'], [`${congThucIon(ionThap(k), 'S')}:r`], `${ten(k)} nhường electron cho sulfur, tạo muối sulfide.${k === 'Hg' ? ' Phản ứng xảy ra ngay ở nhiệt độ thường nên người ta rắc bột sulfur để gom thủy ngân rơi vãi.' : ''}`, { dieuKien: k === 'Hg' ? [] : ['t°'], dua, hienTuong: k === 'Fe' ? 'Hỗn hợp bột xám và vàng nóng đỏ lên, sau phản ứng thành chất rắn màu đen, không còn bị nam châm hút.' : undefined })
    return k === 'Hg' ? co(r) : canDun(dun, r, MANH.includes(k) ? 'Đặt cạnh nhau thì chưa thấy phản ứng, nhưng đun nóng hoặc nghiền chung thì phản ứng rất mạnh, có thể nổ.' : undefined)
  }
  if (p.id === 'H2') {
    if (!MANH.includes(k)) return khong(`${ten(k)} không tạo hợp chất với hydrogen ở điều kiện phổ thông.`)
    return canDun(dun, pu([k, 'H2'], [CATION[k as Cation].dt === 2 ? `${k}H2` : `${k}H`], `Kim loại rất mạnh như ${ten(k)} nhường electron cho cả hydrogen, tạo hydride.`, { dieuKien: ['t°'], dua: 'Tính chất của kim loại nhóm IA, IIA (Hóa học 12)' }))
  }
  const RIENG: Record<string, [string, boolean]> = { 'Li|N2': ['Li3N', false], 'Mg|N2': ['Mg3N2', true], 'Ca|N2': ['Ca3N2', true], 'Al|N2': ['AlN', true], 'Al|C': ['Al4C3', true], 'Ca|C': ['CaC2', true], 'Ca|P': ['Ca3P2', true], 'Zn|P': ['Zn3P2', true], 'Mg|Si': ['Mg2Si', true] }
  const x = RIENG[`${k}|${p.id}`]
  if (x) { const r = pu([k, p.id], [x[0]], `${ten(k)} khử được ${p.ten} ${x[1] ? 'ở nhiệt độ cao' : 'ngay ở nhiệt độ thường'}.`, { dieuKien: x[1] ? ['t° cao'] : [], dua }); return x[1] ? canDun(dun, r) : co(r) }
  if (k === 'Ag' && p.id === 'O3') return co(pu(['Ag', 'O3'], ['Ag2O', 'O2'], 'Ozone oxi hóa mạnh hơn oxygen, oxi hóa được cả bạc ngay ở nhiệt độ thường.', { kieu: 'oxi-hoa-khu', he: [2, 1, 1, 1], dua: 'Tính chất của ozone', hienTuong: 'Mặt bạc sáng chuyển sang màu nâu đen.' }))
  if (p.id === 'N2' && viTri(k) >= viTri('Zn')) return khong('Nitrogen có liên kết ba rất bền nên hầu như trơ, chỉ vài kim loại mạnh tác dụng được với nó.')
  return chua()
}

const KHU_DUOC = ['FeO', 'Fe2O3', 'Fe3O4', 'NiO', 'PbO', 'CuO', 'HgO', 'Ag2O', 'Cr2O3', 'SnO2', 'MnO2']
export const kimLoaiTrongOxide = (id: string): string => id.replace(/O\d*$/, '').replace(/\d+$/, '')
export function voiOxide(m: Chat, o: Chat, dun: boolean): KetQua {
  const k = m.id
  if (k === 'Mg' && o.id === 'CO2') return canDun(dun, pu(['Mg', 'CO2'], ['MgO', 'C'], 'Magnesium khử mạnh tới mức lấy được oxygen của CO₂. Vì vậy không dập đám cháy magnesium bằng bình CO₂.', { kieu: 'the', dieuKien: ['t°'], lua: 'sang', hienTuong: 'Magnesium đang cháy vẫn tiếp tục cháy sáng trong khí CO₂, tạo bột trắng lẫn muội đen.' }))
  if (k === 'Mg' && (o.id === 'SiO2' || o.id === 'SO2')) return canDun(dun, pu(['Mg', o.id], ['MgO', o.id === 'SiO2' ? 'Si' : 'S'], 'Magnesium là chất khử mạnh, lấy oxygen của oxide phi kim.', { kieu: 'the', dieuKien: ['t°'] }))
  if ((k === 'Al' || k === 'Mg') && KHU_DUOC.includes(o.id)) return canDun(dun, pu([k, o.id], [OXIDE[k], kimLoaiTrongOxide(o.id)], `${ten(k)} hoạt động mạnh hơn nên lấy oxygen của ${o.ct}.${k === 'Al' && o.id === 'Fe2O3' ? ' Hỗn hợp này là "tecmit", dùng để hàn đường ray vì tỏa nhiệt rất lớn.' : k === 'Al' && (o.id === 'Cr2O3' || o.id === 'MnO2') ? ' Phản ứng nhiệt nhôm này là cách điều chế kim loại.' : ''}`, {
    kieu: 'the', dieuKien: ['t°'], lua: 'sang', dua: 'Phản ứng nhiệt nhôm và dãy hoạt động hóa học', hienTuong: k === 'Al' && o.id === 'Fe2O3' ? 'Hỗn hợp cháy sáng chói, bắn tia lửa, tỏa nhiệt rất lớn, thu được iron nóng chảy và xỉ Al₂O₃.' : undefined, luuY: 'Phản ứng tỏa nhiệt rất lớn, chỉ giáo viên làm với lượng nhỏ.',
  }))
  if (o.cation || ['CO2', 'SO2', 'NO2', 'SO3', 'N2O5', 'P2O5', 'SiO2', 'CO', 'NO', 'MnO2', 'CrO3'].includes(o.id) || MANH.includes(k)) return chua()
  const n = kimLoaiTrongOxide(o.id)
  if (['Al', 'Mg', 'Zn'].includes(k) && (MANH.includes(n) || n === 'Mg')) return chua('Ở điều kiện phổ thông không thấy phản ứng. Ở nhiệt độ rất cao và trong chân không, công nghiệp vẫn khử được một số oxide loại này. App chưa kết luận.')
  if (viTri(k) > viTri(n) && viTri(n) >= 0) return khong(`${ten(k)} hoạt động yếu hơn ${ten(n)} nên không lấy được oxygen của ${o.ct}.`)
  return chua()
}
