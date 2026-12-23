// Model: phản ứng của oxide với nước, acid, base, oxide khác, dung dịch muối và các chất khử H₂, C, CO.
import { chiSoDuoi } from './congThuc.ts'
import { layChat, type Chat } from './chat.ts'
import { phucHydroxo } from './chat.ts'
import { anionCua } from './dungDich.ts'
import { congThucIon, mucTan, type Cation } from './ion.ts'
import { CHUA_BIET_TIEP } from './kimLoai.ts'
import { canDun, chua, co, khong, pu, type KetQua, type PhanUng } from './phanUng.ts'

const DUA = 'Tính chất hóa học của oxide (KHTN 8, Bài 10)'
const TAN_NUOC: Record<string, Cation> = { Li2O: 'Li', Na2O: 'Na', K2O: 'K', BaO: 'Ba', CaO: 'Ca' }
const ION_OXIDE: Record<string, Cation> = { ...TAN_NUOC, MgO: 'Mg', FeO: 'Fe2', Fe2O3: 'Fe3', NiO: 'Ni', PbO: 'Pb', CuO: 'Cu', HgO: 'Hg', Ag2O: 'Ag', Al2O3: 'Al', ZnO: 'Zn' }
/** Gốc acid ứng với oxide acid. */
const GOC = { CO2: 'CO3', SO2: 'SO3', SO3: 'SO4', N2O5: 'NO3', P2O5: 'PO4', SiO2: 'SiO3' } as const
const CROM = 'Dãy kim loại chuyển tiếp thứ nhất (Hóa học 12)', DOC_CROM = 'Hợp chất chromium(VI) rất độc, có thể gây ung thư. Đeo găng tay khi làm.'
const hoa = (s: string) => s[0].toUpperCase() + s.slice(1)

export function oxideNuoc(o: Chat): KetQua {
  const c = TAN_NUOC[o.id]
  if (c) return co(pu([o.id, 'H2O'], [congThucIon(c, 'OH')], `${hoa(o.ten)} là oxide base tan được, kết hợp với nước tạo base kiềm.${o.id === 'CaO' ? ' Đây là phản ứng tôi vôi.' : ''}`, { dua: DUA, hienTuong: o.id === 'CaO' ? 'Cục vôi nở ra, nứt vỡ thành bột trắng, nước sôi lên và bốc hơi vì tỏa rất nhiều nhiệt.' : 'Chất rắn trắng tan hết, ống nghiệm nóng lên. Dung dịch làm quỳ tím hóa xanh.', luuY: o.id === 'CaO' ? 'Hố vôi đang tôi rất nóng, có thể gây bỏng nặng.' : undefined }))
  switch (o.id) {
    case 'SO3': return co(pu(['SO3', 'H2O'], ['H2SO4'], 'Sulfur trioxide là oxide acid, hút nước rất mạnh tạo sulfuric acid.', { dua: DUA, hienTuong: 'Tỏa nhiệt mạnh, có khói trắng. Dung dịch làm quỳ tím hóa đỏ.', luuY: 'Phản ứng tỏa nhiệt dữ dội, dễ bắn acid.' }))
    case 'P2O5': return co(pu(['P2O5', 'H2O'], ['H3PO4'], 'Diphosphorus pentoxide là oxide acid, tan trong nước tạo phosphoric acid.', { dua: DUA, hienTuong: 'Bột trắng tan hết, dung dịch không màu, làm quỳ tím hóa đỏ.' }))
    case 'N2O5': return co(pu(['N2O5', 'H2O'], ['HNO3'], 'Dinitrogen pentoxide là oxide acid ứng với nitric acid.', { dua: DUA, hienTuong: 'Chất rắn trắng tan hết, dung dịch làm quỳ tím hóa đỏ.' }))
    case 'NO2': return co(pu(['NO2', 'H2O'], ['HNO3', 'NO'], 'Một phần NO₂ bị oxi hóa thành nitric acid, phần còn lại bị khử thành NO. Có thêm oxygen thì toàn bộ thành HNO₃: đó là một nguyên nhân gây mưa acid.', { kieu: 'oxi-hoa-khu', dua: 'Hợp chất của nitrogen (Hóa học 11)', hienTuong: 'Màu nâu đỏ của khí nhạt dần, dung dịch làm quỳ tím hóa đỏ.', luuY: 'NO₂ rất độc.' }))
    case 'CO2': return co(pu(['CO2', 'H2O'], ['H2CO3'], 'Một phần nhỏ CO₂ tan kết hợp với nước tạo carbonic acid, acid này yếu và dễ phân hủy trở lại.', { dua: DUA, thuanNghich: true, hienTuong: 'Không thấy gì bằng mắt thường. Quỳ tím ẩm chuyển sang đỏ nhạt, đun nóng thì trở lại màu tím.' }))
    case 'SO2': return co(pu(['SO2', 'H2O'], ['H2SO3'], 'SO₂ tan nhiều trong nước, một phần kết hợp tạo sulfurous acid.', { dua: DUA, thuanNghich: true, hienTuong: 'Khí tan nhiều vào nước, dung dịch làm quỳ tím hóa đỏ.', luuY: 'SO₂ độc, mùi hắc.' }))
    case 'CrO3': return co(pu(['CrO3', 'H2O'], ['H2CrO4'], 'Chromium(VI) oxide là oxide acid, tan nhiều trong nước. Khi đặc còn tạo H₂Cr₂O₇ màu da cam.', { dua: CROM, hienTuong: 'Tinh thể đỏ thẫm tan nhanh, dung dịch có màu vàng, đặc hơn thì ngả da cam.', luuY: DOC_CROM }))
    case 'CO': case 'NO': return khong(`${o.ten[0].toUpperCase()}${o.ten.slice(1)} không phải oxide acid cũng không phải oxide base, rất ít tan và không tác dụng với nước ở nhiệt độ thường.`)
    case 'MgO': return khong('Magnesium oxide gần như không tan và phản ứng rất chậm với nước, nên coi như không thấy phản ứng.')
    default: return khong(`${chiSoDuoi(o.ct)} không tan và không tác dụng với nước.${o.id === 'SiO2' ? ' Vì vậy cát nằm yên dưới đáy biển.' : ' Trong các oxide kim loại, chỉ Li₂O, Na₂O, K₂O, CaO, BaO tác dụng dễ dàng với nước.'}`)
  }
}

export function oxideAcid(o: Chat, a: Chat, dun: boolean): KetQua {
  const c = ION_OXIDE[o.id], an = anionCua(a), oxi = ['HNO3', 'HNO3-dac', 'H2SO4-dac'].includes(a.id)
  if (o.id === 'SiO2') return a.id === 'HF' ? co(pu(['SiO2', 'HF'], ['SiF4', 'H2O'], 'HF là acid duy nhất hòa tan được SiO₂, thành phần chính của thủy tinh. Vì vậy dùng nó để khắc chữ lên thủy tinh và không đựng nó trong lọ thủy tinh.', { kieu: 'trao-doi', dua: 'Hydrohalic acid (Hóa học 10)', luuY: 'HF cực kì độc, ngấm qua da. Không làm thí nghiệm này ở trường.' })) : khong('SiO₂ là oxide acid nên không tác dụng với acid. Chỉ có HF hòa tan được nó.')
  if (o.id === 'Cr2O3') return ['HCl', 'H2SO4-dac'].includes(a.id) ? canDun(dun, pu(['Cr2O3', a.id], [congThucIon('Cr3', an), 'H2O'], 'Cr₂O₃ lưỡng tính nhưng rất bền, chỉ tan trong acid đặc khi đun nóng.', { kieu: 'trao-doi', dieuKien: [a.id === 'HCl' ? 'HCl đặc, t°' : 't°'], dua: CROM }), 'Cr₂O₃ không tan trong acid loãng, nguội. Cần acid đặc và đun nóng.') : a.id === 'HNO3-dac' ? chua() : khong('Cr₂O₃ rất bền, không tan trong acid loãng.')
  if (o.id === 'SnO2') return a.id === 'H2SO4-dac' ? chua() : khong('SnO₂ rất bền, không tan trong dung dịch acid ở điều kiện phổ thông.')
  if (o.id === 'CrO3') return chua()
  if (o.id === 'Fe3O4' || (o.id === 'FeO' && oxi)) {
    if (oxi) {
      const s = a.id === 'H2SO4-dac', dac = a.id === 'HNO3-dac'
      const p = pu([o.id, a.id], [s ? 'Fe2(SO4)3' : 'Fe(NO3)3', s ? 'SO2' : dac ? 'NO2' : 'NO', 'H2O'], `${chiSoDuoi(o.ct)} còn chứa iron hóa trị II nên bị acid có tính oxi hóa mạnh đưa hết lên hóa trị III, đồng thời có khí thoát ra.`, { kieu: 'oxi-hoa-khu', dua: 'Tính oxi hóa của HNO₃ và H₂SO₄ đặc (Hóa học 11)', dieuKien: ['t°'], luuY: 'Khí thoát ra độc, làm trong tủ hút.' })
      return canDun(dun, p, 'Phản ứng chậm ở nhiệt độ thường. Đun nóng để thấy rõ.')
    }
    if (a.id !== 'HCl' && a.id !== 'H2SO4') return chua()
    return co(pu(['Fe3O4', a.id], a.id === 'HCl' ? ['FeCl2', 'FeCl3', 'H2O'] : ['FeSO4', 'Fe2(SO4)3', 'H2O'], 'Fe₃O₄ coi như gồm FeO và Fe₂O₃, nên tạo cả hai muối iron(II) và iron(III).', { kieu: 'trao-doi', dua: DUA, hienTuong: 'Chất rắn đen tan dần khi khuấy hoặc đun nhẹ, dung dịch chuyển sang màu vàng nâu.' }))
  }
  if (o.id === 'MnO2') return a.id === 'HCl' ? canDun(dun, pu(['MnO2', 'HCl'], ['MnCl2', 'Cl2', 'H2O'], 'MnO₂ oxi hóa ion chloride thành khí chlorine. Đây là cách điều chế chlorine trong phòng thí nghiệm.', { kieu: 'oxi-hoa-khu', dua: 'Nhóm halogen (Hóa học 10)', dieuKien: ['HCl đặc, t°'], luuY: 'Cl₂ độc. Làm trong tủ hút, hấp thụ khí thừa bằng dung dịch NaOH.' }), 'MnO₂ chỉ oxi hóa được HCl đặc khi đun nóng.') : chua()
  if (!c) {
    if (['CO', 'NO'].includes(o.id)) return oxi ? chua() : khong(`${chiSoDuoi(o.ct)} không có tính base nên không tác dụng với acid này.`)
    if (o.id === 'CO2') return khong('CO₂ là oxide acid nên không tác dụng với acid.')
    return oxi || ['HI', 'HBr', 'H2S', 'HF'].includes(a.id) || a.the !== 'dd' || (a.id === 'HCl' && ['NO2', 'N2O5'].includes(o.id)) ? chua()
      : o.id === 'SO2' ? khong('SO₂ là oxide acid nên không tác dụng với acid này. Nó chỉ tan vào nước có trong dung dịch.')
      : co(...(oxideNuoc(o) as { cac: PhanUng[] }).cac.map((p) => ({ ...p, viSao: `${chiSoDuoi(o.ct)} là oxide acid nên không tác dụng với acid. Nó tác dụng với nước có trong dung dịch.` })))
  }
  if (['H2S', 'HF'].includes(a.id) || (a.id === 'H3PO4' && !TAN_NUOC[o.id])) return chua()
  if (an === 'I' && ['Fe3', 'Cu', 'Ag', 'Hg'].includes(c)) return chua('Ngoài phản ứng trao đổi, ion iodide còn khử được hoặc tạo phức với ion kim loại này. Chương trình phổ thông ít xét cặp này.')
  const tan = mucTan(c, an)
  if (tan === '?' || tan === 'R') return chua()
  const muoi = congThucIon(c, an), phu = tan === 'K' || tan === 'I'
  return co(pu([o.id, a.id], [muoi, 'H2O'], `${hoa(o.ten)} ${c === 'Al' || c === 'Zn' ? 'có tính lưỡng tính, ở đây thể hiện tính base' : 'là oxide base'}: tác dụng với acid tạo muối và nước.${phu ? ` Muối ${chiSoDuoi(muoi)} ${tan === 'I' ? 'ít tan' : 'không tan'} có thể bám lên oxide làm phản ứng chậm lại.` : ''}`, {
    kieu: 'trao-doi', dua: DUA, luuY: a.id.endsWith('-dac') ? 'Acid đặc gây bỏng nặng, phản ứng tỏa nhiều nhiệt.' : undefined,
    hienTuong: o.id === 'CuO' && !phu ? 'Bột đen tan dần (nhanh hơn khi đun nhẹ), dung dịch chuyển sang màu xanh.' : o.id === 'Fe2O3' ? 'Bột đỏ nâu tan dần (nhanh hơn khi đun nhẹ), dung dịch chuyển sang màu vàng nâu.' : undefined,
  }))
}

export function oxideBase(o: Chat, b: Chat, dun: boolean): KetQua {
  const kiem = b.the === 'dd', K = b.cation, id = o.id
  if (b.id === 'NH3') {
    if (id === 'CO2') return co(pu(['NH3:dd', 'CO2', 'H2O'], ['(NH4)2CO3'], 'CO₂ là oxide acid, tác dụng với dung dịch ammonia có tính base.', { kieu: 'acid-base', dua: 'Ammonia và muối ammonium (Hóa học 11)', hienTuong: 'Khí tan vào dung dịch, mùi khai giảm dần, không có kết tủa.', tiep: { nut: 'Sục thêm CO₂ tới dư', pu: pu(['(NH4)2CO3', 'CO2', 'H2O'], ['NH4HCO3'], 'CO₂ dư chuyển muối carbonate thành hydrogencarbonate.', { kieu: 'acid-base', hienTuong: 'Không thấy gì bằng mắt thường.' }) } }))
    if (id === 'SO3') return co(pu(['NH3:dd', 'SO3', 'H2O'], ['(NH4)2SO4'], 'SO₃ là oxide acid mạnh, tác dụng với dung dịch ammonia tạo muối ammonium sulfate.', { kieu: 'acid-base', luuY: 'Phản ứng tỏa nhiệt mạnh.' }))
    if (id === 'CuO') return canDun(dun, pu(['NH3', 'CuO'], ['Cu', 'N2', 'H2O:k'], 'Ammonia có tính khử, lấy oxygen của CuO nung nóng.', { kieu: 'oxi-hoa-khu', dieuKien: ['t°'], dua: 'Tính khử của ammonia (Hóa học 11)', hienTuong: 'Bột CuO màu đen chuyển dần sang màu đỏ của đồng, có hơi nước ngưng tụ.' }))
    if (id === 'CrO3') return co(pu(['CrO3', 'NH3'], ['Cr2O3', 'N2', 'H2O:k'], 'CrO₃ oxi hóa mạnh tới mức ammonia bốc cháy ngay khi chạm vào nó.', { kieu: 'oxi-hoa-khu', lua: 'vang', dua: CROM, hienTuong: 'Tinh thể đỏ thẫm bùng cháy, chuyển thành bột màu lục.', luuY: DOC_CROM }))
    return chua()
  }
  const goc = GOC[id as keyof typeof GOC]
  if (!kiem && ((['Ag2O', 'HgO', 'MnO2'].includes(id) && ['Fe2', 'Mn', 'Sn'].includes(K!)) || (TAN_NUOC[id] && ['Al', 'Zn', 'Cr3', 'Sn'].includes(K!)))) return chua()
  if (!kiem) return o.loai === 'oxide-acid' ? chua() : khong(o.loai === 'oxide-base' ? 'Cả hai đều có tính base nên không tác dụng với nhau.' : `${chiSoDuoi(id)} không có tính acid rõ rệt, còn base này không tan, nên chúng không tác dụng với nhau.`)
  if (id === 'Cr2O3') return K === 'Na' || K === 'K' ? canDun(dun, pu(['Cr2O3', b.id, 'H2O'], [phucHydroxo('Cr3', K)], 'Cr₂O₃ lưỡng tính nhưng rất bền, chỉ tan trong kiềm đặc khi đun nóng.', { kieu: 'tao-phuc', dieuKien: ['kiềm đặc, t°'], dua: CROM }), 'Cr₂O₃ không tan trong kiềm loãng. Cần kiềm đặc và đun nóng.') : khong('Cr₂O₃ rất bền, không tan trong kiềm loãng.')
  if (id === 'SnO2') return chua()
  if (id === 'CrO3') return K === 'Na' || K === 'K' ? co(pu(['CrO3', b.id], [`${K}2CrO4`, 'H2O'], 'CrO₃ là oxide acid nên tác dụng với kiềm tạo muối chromate và nước.', { kieu: 'acid-base', dua: CROM, hienTuong: 'Tinh thể đỏ thẫm tan nhanh, dung dịch có màu vàng.', luuY: DOC_CROM })) : chua()
  if (id === 'ZnO' && K !== 'Na' && K !== 'K') return chua()
  if (id === 'Al2O3' || id === 'ZnO') {
    const al = id === 'Al2O3', m1 = K === 'Na' || K === 'K'
    return co(pu([id, b.id, 'H2O'], [al ? (m1 ? `${K}[Al(OH)4]` : `${K}[Al(OH)4]2`) : m1 ? `${K}2[Zn(OH)4]` : `${K}[Zn(OH)4]`], `${hoa(o.ten)} là oxide lưỡng tính nên tan cả trong acid lẫn trong kiềm.${al ? ' Phản ứng này dùng để tinh chế quặng bauxite khi sản xuất nhôm.' : ''}`, { kieu: 'tao-phuc', dua: 'Oxide lưỡng tính (KHTN 8, Hóa học 12)', hienTuong: 'Bột trắng tan dần khi khuấy và đun nhẹ, thành dung dịch không màu.' }))
  }
  if (id === 'NO2') return K === 'Na' || K === 'K' ? co(pu(['NO2', b.id], [`${K}NO3`, `${K}NO2`, 'H2O'], 'NO₂ vừa bị oxi hóa vừa bị khử, tạo hai muối nitrate và nitrite. Người ta dùng dung dịch kiềm để hấp thụ khí độc NO₂.', { kieu: 'oxi-hoa-khu', dua: 'Hợp chất của nitrogen (Hóa học 11)', hienTuong: 'Màu nâu đỏ của khí nhạt dần rồi mất.' })) : chua()
  if (id === 'CO' || id === 'NO') return khong(`${chiSoDuoi(id)} không phải oxide acid nên không tác dụng với dung dịch kiềm ở điều kiện thường.`)
  if (id === 'SiO2') return K === 'Na' || K === 'K' ? canDun(dun, pu(['SiO2', b.id], [`${K}2SiO3`, 'H2O'], 'SiO₂ là oxide acid, tan chậm trong kiềm đặc nóng. Vì vậy không đựng dung dịch kiềm trong lọ có nút thủy tinh nhám.', { kieu: 'acid-base', dua: DUA, dieuKien: ['kiềm đặc, t°'], hienTuong: 'Bột cát tan dần khi đun nóng lâu.' }), 'SiO₂ chỉ tan rõ trong kiềm đặc, đun nóng.') : chua()
  if (goc) {
    const muoi = congThucIon(K!, goc), kt = mucTan(K!, goc) !== 'T', c2 = id === 'CO2' || id === 'SO2'
    let tiep: PhanUng['tiep']
    if (c2) {
      const acid = id === 'CO2' ? congThucIon(K!, 'HCO3') : K === 'Na' || K === 'K' ? `${K}HSO3` : `${K}(HSO3)2`
      tiep = { nut: `Sục thêm ${chiSoDuoi(id)} tới dư`, pu: pu([muoi, id, 'H2O'], [acid], `${chiSoDuoi(id)} dư chuyển muối trung hòa thành muối acid${kt ? ' tan được, nên kết tủa biến mất' : ''}.`, { kieu: 'acid-base', dua: DUA, hienTuong: kt ? 'Kết tủa trắng tan dần, dung dịch trong trở lại.' : 'Không thấy gì bằng mắt thường.' }) }
    }
    return co(pu([id, b.id], [muoi, 'H2O'], `${hoa(o.ten)} là oxide acid nên tác dụng với base tạo muối và nước.${id === 'CO2' && b.id === 'Ca(OH)2' ? ' Phản ứng làm đục nước vôi trong được dùng để nhận biết khí CO₂.' : id === 'P2O5' ? ' Phương trình viết cho trường hợp base dư; nếu thiếu base thì tạo muối acid.' : ''}`, {
      kieu: 'acid-base', dua: DUA, tiep, hienTuong: kt ? (id === 'CO2' ? `${b.id === 'Ca(OH)2' ? 'Nước vôi trong' : 'Dung dịch'} vẩn đục do có kết tủa trắng.` : 'Xuất hiện kết tủa trắng.') : id === 'CO2' || id === 'SO2' ? 'Khí bị hấp thụ hết nhưng dung dịch vẫn trong, không thấy gì bằng mắt thường.' : 'Oxide tan nhanh, dung dịch nóng lên và vẫn trong suốt.', luuY: id === 'SO2' ? 'SO₂ độc, mùi hắc.' : undefined,
    }))
  }
  if (TAN_NUOC[id]) return co(...(oxideNuoc(o) as { cac: PhanUng[] }).cac.map((p) => ({ ...p, viSao: `${chiSoDuoi(id)} và kiềm đều có tính base nên không tác dụng với nhau. Oxide tác dụng với nước có trong dung dịch.` })))
  return id === 'MnO2' || id === 'PbO' ? chua() : khong(`${chiSoDuoi(o.ct)} là oxide base nên không tác dụng với base.`)
}

export function oxideOxide(a: Chat, b: Chat, dun: boolean): KetQua {
  const [bz, ax] = TAN_NUOC[a.id] || a.id === 'MgO' ? [a, b] : [b, a], c = ION_OXIDE[bz.id], goc = GOC[ax.id as keyof typeof GOC]
  if (goc && c && (TAN_NUOC[bz.id] || (bz.id === 'MgO' && ax.id === 'SO3'))) {
    if (ax.id === 'SiO2' && bz.id !== 'CaO' && bz.id !== 'Na2O') return chua()
    if (ax.id === 'N2O5' || (c === 'Li' && ax.id !== 'CO2')) return chua()
    const p = pu([bz.id, ax.id], [`${congThucIon(c, goc)}:r`], `Oxide base kết hợp với oxide acid tạo muối.${bz.id === 'CaO' && ax.id === 'CO2' ? ' Vì phản ứng này mà vôi sống để lâu ngoài không khí bị hóa đá.' : bz.id === 'CaO' && ax.id === 'SiO2' ? ' Phản ứng này tạo xỉ trong lò luyện gang.' : ''}`, { dua: DUA, dieuKien: ax.id === 'SiO2' ? ['t° cao'] : ax.id === 'P2O5' ? ['t°'] : [], hienTuong: 'Tạo thành chất rắn màu trắng.' })
    return ax.id === 'SiO2' || ax.id === 'P2O5' ? canDun(dun, p) : co(p)
  }
  const nhom = [a.loai, b.loai]
  if (nhom.every((n) => n === 'oxide-base')) return dun && [a.id, b.id].some((i) => ['FeO', 'Fe3O4', 'Ag2O', 'HgO', 'CuO', 'PbO'].includes(i)) ? chua() : khong('Hai oxide base không tác dụng với nhau.')
  return chua()
}

export function oxideMuoi(o: Chat, s: Chat, dun: boolean, baseMuoi: (b: Chat, s: Chat) => KetQua, acidMuoi: (a: Chat, s: Chat) => KetQua): KetQua {
  if (!s.cation || !s.anion) return chua()
  const c = TAN_NUOC[o.id], id = o.id
  if (c) {
    if (s.the !== 'dd') return khong(`${chiSoDuoi(s.ct)} không tan nên không tác dụng với ${chiSoDuoi(id)}.`)
    const nuoc = (oxideNuoc(o) as { cac: PhanUng[] }).cac[0], sau = c === 'Li' ? chua() : baseMuoi(layChat(congThucIon(c, 'OH')), s)
    return co({ ...nuoc, viSao: `${chiSoDuoi(id)} tác dụng với nước trong dung dịch trước, tạo thành base.${sau.loai === 'chua' ? CHUA_BIET_TIEP : ''}` }, ...(sau.loai === 'co' ? sau.cac : []))
  }
  const acid = { SO3: 'H2SO4', N2O5: 'HNO3', P2O5: 'H3PO4' }[id]
  if (acid && s.the === 'dd') {
    const sau = acidMuoi(layChat(acid), s)
    if (sau.loai === 'chua') return sau
    return co({ ...(oxideNuoc(o) as { cac: PhanUng[] }).cac[0], viSao: `${chiSoDuoi(id)} tác dụng với nước trong dung dịch trước, tạo thành ${chiSoDuoi(acid)}.${sau.loai === 'khong' ? ` Acid này không tác dụng tiếp với ${chiSoDuoi(s.ct)}.` : ''}` }, ...(sau.loai === 'co' ? sau.cac : []))
  }
  if (id === 'SiO2' && (s.id === 'Na2CO3' || s.id === 'K2CO3')) return canDun(dun, pu(['SiO2', `${s.id}:r`], [`${s.cation}2SiO3:r`, 'CO2'], 'Khi nóng chảy, SiO₂ đẩy CO₂ ra khỏi muối carbonate. Phản ứng này xảy ra khi nấu thủy tinh.', { kieu: 'trao-doi', dieuKien: ['nóng chảy'], dua: 'Silicon và hợp chất' }), 'Cần nung nóng chảy, đây là phản ứng khi nấu thủy tinh.')
  if (id === 'CO2' || id === 'SO2') {
    const x = s.anion, goc = GOC[id]
    if (id === 'CO2' && x === 'CO3' && ['Na', 'K', 'NH4', 'Ca', 'Ba'].includes(s.cation) || id === 'SO2' && x === 'SO3') {
      const acid = id === 'CO2' ? congThucIon(s.cation, 'HCO3') : s.cation === 'Na' || s.cation === 'K' ? `${s.cation}HSO3` : `${s.cation}(HSO3)2`
      return co(pu([s.id, id, 'H2O'], [acid], `Có mặt nước, ${chiSoDuoi(id)} chuyển muối ${id === 'CO2' ? 'carbonate thành hydrogencarbonate' : 'sulfite thành hydrogensulfite'}.${s.id === 'CaCO3' ? ' Phản ứng này làm đá vôi bị bào mòn, tạo hang động. Chiều ngược lại tạo thạch nhũ.' : ''}`, { kieu: 'acid-base', dua: 'Tính chất của muối carbonate', hienTuong: s.the === 'r' ? 'Chất rắn trắng tan dần trong nước có sục khí.' : 'Khí bị hấp thụ, không thấy dấu hiệu bằng mắt thường.' }))
    }
    if (id === 'CO2' && x === 'SiO3') return co(pu([s.id, 'CO2', 'H2O'], ['H2SiO3', congThucIon(s.cation, 'CO3')], 'Carbonic acid tuy yếu nhưng vẫn mạnh hơn silicic acid nên đẩy được nó ra.', { kieu: 'trao-doi', dua: 'Silicon và hợp chất', hienTuong: 'Xuất hiện kết tủa keo trắng.' }))
    if (['Cl', 'Br', 'NO3', 'SO4', 'I'].includes(x) && s.the === 'dd' && (id === 'CO2' || (x !== 'NO3' && !['Fe3', 'Cu', 'Sn'].includes(s.cation)))) return khong(`Acid ứng với ${chiSoDuoi(id)} yếu hơn acid của muối này nên không đẩy được nó ra. Sục ${chiSoDuoi(id)} vào không thấy kết tủa.`)
    if (x === goc && id === 'CO2') return chua()
    return chua()
  }
  return s.the === 'dd' && ['MgO', 'NiO', 'CuO', 'Al2O3', 'Fe2O3', 'Fe3O4', 'SiO2', 'MnO2'].includes(id) && ['Na', 'K', 'Ca', 'Ba'].includes(s.cation) && ['Cl', 'NO3', 'SO4'].includes(s.anion) ? khong(`${chiSoDuoi(o.ct)} không tan trong nước và không tác dụng với muối này.`) : chua()
}

/** H₂, C, CO khử oxide kim loại. */
export function khuOxide(k: Chat, o: Chat, dun: boolean): KetQua {
  const dua = 'Tách kim loại bằng phương pháp nhiệt luyện (KHTN 9, Bài 20)', kl: Record<string, string> = { ZnO: 'Zn', SnO2: 'Sn', FeO: 'Fe', Fe2O3: 'Fe', Fe3O4: 'Fe', NiO: 'Ni', PbO: 'Pb', CuO: 'Cu', HgO: 'Hg', Ag2O: 'Ag' }
  const n = kl[o.id]
  if (k.id === 'H2' && o.id === 'ZnO') return chua('Zinc oxide rất khó khử bằng hydrogen, phản ứng không hết. Trong công nghiệp người ta dùng carbon.')
  if (n) return canDun(dun, pu([k.id, o.id], [n, k.id === 'H2' ? 'H2O:k' : k.id === 'CO' ? 'CO2' : o.id === 'ZnO' || o.id === 'SnO2' ? 'CO' : 'CO2'], `${hoa(k.ten)} khử được oxide của các kim loại từ Zn trở về sau trong dãy hoạt động, lấy oxygen và để lại kim loại.${k.id === 'C' ? ' Khi nhiều carbon còn có thể tạo CO.' : ''}`, {
    kieu: 'oxi-hoa-khu', dieuKien: ['t°'], dua, hienTuong: o.id === 'CuO' ? `Bột CuO màu đen chuyển dần sang màu đỏ của đồng${k.id === 'H2' ? ', có những giọt nước bám ở thành ống' : k.id === 'C' ? ', khí thoát ra làm đục nước vôi trong' : ''}.` : undefined, luuY: k.id === 'CO' ? 'CO không màu, không mùi, rất độc. Làm trong tủ hút.' : k.id === 'H2' ? 'Phải đuổi hết không khí trong ống trước khi đun, vì H₂ lẫn O₂ sẽ nổ.' : undefined,
  }))
  if (k.id === 'C') {
    if (o.id === 'CO2') return canDun(dun, pu(['C', 'CO2'], ['CO'], 'Than nóng đỏ khử CO₂ thành CO. Vì vậy đốt than thiếu không khí rất nguy hiểm.', { kieu: 'oxi-hoa-khu', thuanNghich: true, dieuKien: ['t° cao'], luuY: 'CO rất độc. Không đốt than trong phòng kín.' }))
    if (o.id === 'SiO2') return canDun(dun, pu(['SiO2', 'C'], ['Si', 'CO'], 'Ở nhiệt độ rất cao, carbon khử SiO₂ thành silicon. Đây là cách sản xuất silicon trong lò điện.', { kieu: 'oxi-hoa-khu', dieuKien: ['lò điện, t° rất cao'], luuY: 'CO rất độc.' }))
    if (o.id === 'CaO') return canDun(dun, pu(['CaO', 'C'], ['CaC2', 'CO'], 'Trong lò điện, carbon tác dụng với vôi sống tạo đất đèn.', { kieu: 'oxi-hoa-khu', dieuKien: ['lò điện, 2000 °C'], luuY: 'CO rất độc.' }))
  }
  if (['Li2O', 'Na2O', 'K2O', 'BaO', 'CaO', 'MgO', 'Al2O3'].includes(o.id)) return k.id === 'C' ? chua('Nhiệt luyện thường không khử được oxide này. Ở nhiệt độ rất cao carbon có thể tạo carbide, chương trình phổ thông không xét.') : khong(`${chiSoDuoi(o.ct)} là oxide của kim loại mạnh, rất bền, nên ${chiSoDuoi(k.ct)} không khử được. Các kim loại này được điều chế bằng điện phân nóng chảy.`)
  return chua()
}
