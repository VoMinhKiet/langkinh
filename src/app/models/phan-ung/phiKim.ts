// Model: phản ứng giữa hai phi kim, và phi kim với nước, acid, base, muối, oxide.
import { chiSoDuoi } from './congThuc.ts'
import type { Chat } from './chat.ts'
import { ANION, congThucIon } from './ion.ts'
import { canDun, chua, co, khong, pu, type KetQua } from './phanUng.ts'

const HAL = ['F2', 'Cl2', 'Br2', 'I2']
const DUA_HAL = 'Nhóm halogen (Hóa học 10)'
const khoa = (a: string, b: string) => [a, b].sort().join('|')

export function phiKimPhiKim(a: Chat, b: Chat, dun: boolean): KetQua {
  switch (khoa(a.id, b.id)) {
    case 'H2|O2': return canDun(dun, pu(['H2', 'O2'], ['H2O:k'], 'Hydrogen cháy trong oxygen tạo nước và tỏa rất nhiều nhiệt.', { dieuKien: ['t°'], lua: 'xanh', hienTuong: 'Hydrogen cháy với ngọn lửa xanh nhạt, thành ống mờ đi vì có hơi nước. Nếu trộn sẵn hai khí rồi đốt thì nổ mạnh.', luuY: 'Hỗn hợp H₂ và O₂ theo tỉ lệ thể tích 2 : 1 nổ mạnh nhất. Phải thử độ tinh khiết của H₂ trước khi đốt.' }), 'Hai khí trộn lẫn yên lành ở nhiệt độ thường. Chỉ cần một tia lửa là phản ứng nổ xảy ra.')
    case 'H2|S': return canDun(dun, pu(['H2', 'S'], ['H2S'], 'Sulfur nhận electron của hydrogen, tạo hydrogen sulfide.', { dieuKien: ['t°'], luuY: 'H₂S rất độc, mùi trứng thối.' }))
    case 'H2|N2': return canDun(dun, pu(['N2', 'H2'], ['NH3'], 'Đây là phản ứng tổng hợp ammonia (quá trình Haber). Liên kết ba của N₂ rất bền nên cần nhiệt độ, áp suất cao và xúc tác, phản ứng vẫn không hết.', { thuanNghich: true, dieuKien: ['t°, p, Fe'], dua: 'Ammonia (Hóa học 11)', hienTuong: 'Không thấy bằng mắt thường. Khí thoát ra có mùi khai, làm quỳ tím ẩm hóa xanh.' }), 'Cần nhiệt độ cao (380–450 °C), áp suất cao và xúc tác iron.')
    case 'F2|H2': return co(pu(['H2', 'F2'], ['HF:k'], 'Fluorine là phi kim mạnh nhất, nổ với hydrogen ngay cả trong bóng tối.', { dua: DUA_HAL, hienTuong: 'Nổ mạnh ngay khi trộn.', luuY: 'Cực kì nguy hiểm, không làm ở trường.' }))
    case 'Cl2|H2': return co(pu(['H2', 'Cl2'], ['HCl:k'], 'Chlorine oxi hóa hydrogen khi được chiếu sáng hoặc đốt nóng. Trong bóng tối phản ứng gần như không xảy ra.', { dieuKien: ['ánh sáng'], dua: DUA_HAL, hienTuong: 'Chiếu sáng thì hỗn hợp nổ, màu vàng lục biến mất. Khí tạo thành bốc khói trong không khí ẩm.', luuY: 'Hỗn hợp nổ khi gặp ánh sáng mạnh.' }))
    case 'Br2|H2': return canDun(dun, pu(['H2', 'Br2:k'], ['HBr:k'], 'Bromine kém hoạt động hơn chlorine nên phải đun nóng.', { dieuKien: ['t°'], dua: DUA_HAL, hienTuong: 'Hơi màu nâu đỏ nhạt dần.' }))
    case 'H2|I2': return canDun(dun, pu(['H2', 'I2:k'], ['HI:k'], 'Iodine kém hoạt động nhất trong bốn halogen này nên phản ứng thuận nghịch, cần nhiệt độ cao.', { thuanNghich: true, dieuKien: ['t° cao'], dua: DUA_HAL, hienTuong: 'Hơi màu tím nhạt đi nhưng không mất hẳn.' }))
    case 'C|O2': return canDun(dun, pu(['C', 'O2'], ['CO2'], 'Carbon cháy trong oxygen dư tạo CO₂. Nếu thiếu oxygen thì tạo CO rất độc.', { dieuKien: ['t°'], lua: 'do', hienTuong: 'Mẩu than nóng đỏ cháy sáng hơn trong oxygen, không có khói. Khí tạo thành làm đục nước vôi trong.', luuY: 'Không đốt than trong phòng kín.' }))
    case 'O2|S': return canDun(dun, pu(['S', 'O2'], ['SO2'], 'Sulfur cháy trong oxygen tạo khí SO₂ mùi hắc.', { dieuKien: ['t°'], lua: 'xanh', hienTuong: 'Sulfur nóng chảy rồi cháy với ngọn lửa xanh, sáng hơn khi ở trong oxygen, có khí mùi hắc.', luuY: 'SO₂ độc.' }))
    case 'O2|P': return canDun(dun, pu(['P', 'O2'], ['P2O5'], 'Phosphorus cháy mạnh trong oxygen tạo P₂O₅.', { dieuKien: ['t°'], lua: 'sang', hienTuong: 'Phosphorus cháy sáng chói, tạo khói trắng dày đặc rồi bám vào thành bình thành bột trắng.' }))
    case 'N2|O2': return canDun(dun, pu(['N2', 'O2'], ['NO'], 'Liên kết ba của N₂ chỉ đứt ở nhiệt độ rất cao hoặc khi có tia sét. Nhờ vậy nước mưa giông mang đạm xuống đất.', { thuanNghich: true, dieuKien: ['3000 °C hoặc tia lửa điện'], dua: 'Nitrogen (Hóa học 11)', hienTuong: 'Khí NO không màu, ra ngoài không khí hóa nâu đỏ thành NO₂.' }), 'N₂ và O₂ là hai khí chính của không khí, ở nhiệt độ thường chúng không tác dụng với nhau. Cần khoảng 3000 °C hoặc tia sét.')
    case 'O2|Si': return canDun(dun, pu(['Si', 'O2'], ['SiO2'], 'Silicon cháy trong oxygen ở nhiệt độ cao.', { dieuKien: ['t° cao'], lua: 'sang' }))
    case 'Cl2|P': return canDun(dun, pu(['P', 'Cl2'], ['PCl5'], 'Phosphorus cháy trong chlorine dư tạo PCl₅. Nếu thiếu chlorine thì tạo PCl₃.', { dieuKien: ['t°'], luuY: 'Cl₂ độc.' }))
    case 'C|S': return canDun(dun, pu(['C', 'S'], ['CS2'], 'Carbon tác dụng với hơi sulfur ở nhiệt độ cao.', { dieuKien: ['t° cao'] }))
    case 'C|Si': return canDun(dun, pu(['Si', 'C'], ['SiC'], 'Ở nhiệt độ rất cao, hai chất kết hợp thành silicon carbide, rất cứng, dùng làm đá mài.', { dieuKien: ['t° rất cao'] }))
    case 'F2|S': return co(pu(['S', 'F2'], ['SF6'], 'Fluorine oxi hóa sulfur lên số oxi hóa cao nhất là +6.', { dua: DUA_HAL, luuY: 'Fluorine cực kì độc.' }))
    case 'F2|Si': return co(pu(['Si', 'F2'], ['SiF4'], 'Fluorine oxi hóa được silicon ngay ở nhiệt độ thường.', { dua: DUA_HAL, luuY: 'Fluorine cực kì độc.' }))
  }
  const co1 = (ds: string[]) => ds.includes(a.id) || ds.includes(b.id)
  if (co1(['O2']) && co1(HAL)) return khong('Halogen không tác dụng trực tiếp với oxygen.')
  if (co1(['O2']) && co1(['O3'])) return khong('Oxygen và ozone là hai dạng thù hình của cùng một nguyên tố, trộn vào nhau không tạo chất mới.')
  if (co1(['N2']) && co1(['Si']) && dun) return chua()
  if (co1(['N2'])) return khong('Nitrogen có liên kết ba rất bền nên gần như trơ ở nhiệt độ thường, không tác dụng với phi kim này.')
  if (co1(['C']) && co1(['Cl2', 'Br2', 'I2'])) return khong(`Carbon không tác dụng trực tiếp với ${co1(['Cl2']) ? 'chlorine' : co1(['Br2']) ? 'bromine' : 'iodine'}.`)
  return chua()
}

export function phiKimNuoc(p: Chat, dun: boolean): KetQua {
  switch (p.id) {
    case 'F2': return co(pu(['F2', 'H2O'], ['HF', 'O2'], 'Fluorine oxi hóa mạnh tới mức lấy được electron của oxygen trong nước, nước như bốc cháy.', { kieu: 'oxi-hoa-khu', dua: DUA_HAL, luuY: 'Cực kì nguy hiểm.' }))
    case 'Cl2': return co(pu(['Cl2', 'H2O'], ['HCl', 'HClO'], 'Chlorine tự oxi hóa, tự khử trong nước. HClO có tính oxi hóa mạnh nên nước chlorine diệt khuẩn và tẩy màu.', { kieu: 'oxi-hoa-khu', thuanNghich: true, dua: DUA_HAL, hienTuong: 'Khí tan một phần, dung dịch màu vàng lục nhạt. Nhúng quỳ tím vào thì hóa đỏ rồi mất màu ngay.', luuY: 'Cl₂ độc.' }))
    case 'Br2': return co(pu(['Br2', 'H2O'], ['HBr', 'HBrO'], 'Bromine phản ứng với nước giống chlorine nhưng chậm và ít hơn nhiều.', { kieu: 'oxi-hoa-khu', thuanNghich: true, dua: DUA_HAL, hienTuong: 'Bromine tan một phần, tạo nước bromine màu vàng nâu.', luuY: 'Bromine gây bỏng nặng và độc.' }))
    case 'I2': return khong('Iodine tan rất ít trong nước và hầu như không phản ứng.')
    case 'C': return canDun(dun, pu(['C', 'H2O:k'], ['CO', 'H2'], 'Than nóng đỏ khử hơi nước, tạo hỗn hợp khí than ướt dùng làm nhiên liệu.', { kieu: 'oxi-hoa-khu', thuanNghich: true, dieuKien: ['t° cao'], luuY: 'CO rất độc.' }), 'Than không tan và không tác dụng với nước ở nhiệt độ thường. Cho hơi nước qua than nóng đỏ mới có phản ứng.')
    case 'H2': case 'O2': case 'N2': case 'O3': return khong(`Khí ${p.ten} chỉ tan rất ít trong nước, không tạo ra chất mới.${p.id === 'O2' ? ' Lượng oxygen ít ỏi tan được đủ cho cá thở.' : ''}`)
    default: return dun ? chua() : khong(`${p.ten[0].toUpperCase()}${p.ten.slice(1)} không tan và không tác dụng với nước.`)
  }
}

export function phiKimAcid(p: Chat, a: Chat, dun: boolean): KetQua {
  const k = p.id, tu = 'Tính oxi hóa của HNO₃ và H₂SO₄ đặc (Hóa học 11)'
  if (a.id === 'HNO3-dac' || a.id === 'H2SO4-dac') {
    const n = a.id === 'HNO3-dac', sp: Record<string, string[]> = { C: ['CO2', n ? 'NO2' : 'SO2', 'H2O'], S: n ? ['H2SO4', 'NO2', 'H2O'] : ['SO2', 'H2O'], P: ['H3PO4', n ? 'NO2' : 'SO2', 'H2O'] }
    if (sp[k]) return canDun(dun, pu([k, a.id], sp[k], `${a.ten[0].toUpperCase()}${a.ten.slice(1)} có tính oxi hóa mạnh, oxi hóa được ${p.ten} khi đun nóng.`, { kieu: 'oxi-hoa-khu', dieuKien: ['t°'], dua: tu, luuY: 'Khí thoát ra độc. Làm trong tủ hút.' }))
    return ['N2', 'O2'].includes(k) ? khong(`${chiSoDuoi(k)} không tác dụng với acid này.`) : chua()
  }
  const halA: Record<string, [string, number]> = { HF: ['F2', 0], HCl: ['Cl2', 1], HBr: ['Br2', 2], HI: ['I2', 3] }, h = halA[a.id]
  if (HAL.includes(k) && h) {
    if (k === 'F2') return a.id === 'HF' ? khong('Hai chất cùng chứa fluorine nên không có gì để đẩy.') : chua('Fluorine tác dụng mãnh liệt với nước trong dung dịch trước. Chương trình phổ thông không xét cặp này.')
    if (HAL.indexOf(k) === h[1]) return khong(`Hai chất cùng chứa ${p.ten} nên không có gì để đẩy.`)
    if (HAL.indexOf(k) < h[1]) return co(pu([k, a.id], [k === 'Cl2' ? 'HCl' : 'HBr', h[0]], `Tính oxi hóa giảm dần từ F₂ tới I₂, nên ${p.ten} đẩy được ${h[0] === 'I2' ? 'iodine' : 'bromine'} ra khỏi dung dịch.`, { kieu: 'the', dua: DUA_HAL, hienTuong: h[0] === 'I2' ? 'Dung dịch không màu chuyển sang nâu do có iodine. Nhỏ hồ tinh bột thì hóa xanh tím.' : 'Dung dịch không màu chuyển sang vàng nâu do có bromine.' }))
    return khong(`${p.ten[0].toUpperCase()}${p.ten.slice(1)} oxi hóa không đủ mạnh để đẩy halogen trong ${a.ten} ra.`)
  }
  if (a.id === 'H2S') {
    if (k === 'O2') return canDun(dun, pu(['H2S', 'O2'], ['SO2', 'H2O:k'], 'Trong oxygen dư, H₂S cháy tạo SO₂. Nếu thiếu oxygen hoặc ở nhiệt độ thấp thì tạo sulfur màu vàng.', { kieu: 'oxi-hoa-khu', dieuKien: ['t°'], lua: 'xanh', hienTuong: 'H₂S cháy với ngọn lửa xanh nhạt, có khí mùi hắc.', luuY: 'H₂S và SO₂ đều độc.' }), 'Hai khí trộn lẫn ở nhiệt độ thường thì chưa cháy, cần mồi lửa. Riêng dung dịch H₂S để lâu ngoài không khí thì vẩn đục dần vì tạo sulfur.')
    if (k === 'Cl2' || k === 'Br2') return co(pu(['H2S', k, 'H2O'], ['H2SO4', k === 'Cl2' ? 'HCl' : 'HBr'], `Nước ${p.ten} oxi hóa mạnh, đưa sulfur từ −2 lên +6.`, { kieu: 'oxi-hoa-khu', dua: DUA_HAL, hienTuong: `Màu ${k === 'Cl2' ? 'vàng lục' : 'nâu đỏ'} của nước ${p.ten} nhạt dần rồi mất.`, luuY: 'H₂S rất độc.' }))
    if (k === 'I2') return co(pu(['H2S', 'I2'], ['HI', 'S'], 'Iodine oxi hóa yếu hơn nên chỉ đưa sulfur từ −2 lên 0.', { kieu: 'oxi-hoa-khu', dua: DUA_HAL, hienTuong: 'Màu nâu của iodine mất dần, dung dịch vẩn đục vàng do có sulfur.' }))
    return chua()
  }
  if ((dun && k !== 'N2' && k !== 'H2') || a.id === 'HNO3' || HAL.includes(k) || k === 'O3' || (k === 'O2' && ['HBr', 'HI'].includes(a.id)) || (k === 'Si' && a.id === 'HF')) return chua()
  return khong(`${p.ten[0].toUpperCase()}${p.ten.slice(1)} là phi kim, không tác dụng với acid không có tính oxi hóa mạnh như ${chiSoDuoi(a.ct)}${a.id === 'H2SO4' ? ' loãng' : ''}.`)
}

export function phiKimBase(p: Chat, b: Chat, dun: boolean): KetQua {
  const k = p.id, K = b.cation, m1 = K === 'Na' || K === 'K'
  if (b.id === 'NH3') {
    if (k === 'O2') return canDun(dun, pu(['NH3', 'O2'], ['N2', 'H2O:k'], 'Ammonia có tính khử, cháy được trong oxygen. Nếu có xúc tác Pt ở 800–900 °C thì tạo NO, là bước đầu để sản xuất nitric acid.', { kieu: 'oxi-hoa-khu', dieuKien: ['t°'], lua: 'vang', dua: 'Ammonia (Hóa học 11)', hienTuong: 'Ammonia cháy trong oxygen với ngọn lửa màu vàng.' }))
    if (k === 'Cl2') return co(pu(['NH3', 'Cl2'], ['N2', 'HCl:k'], 'Chlorine oxi hóa ammonia thành nitrogen. HCl sinh ra gặp ammonia dư tạo khói trắng NH₄Cl.', { kieu: 'oxi-hoa-khu', dua: 'Ammonia (Hóa học 11)', hienTuong: 'Ammonia tự bốc cháy trong khí chlorine, có khói trắng là NH₄Cl.', luuY: 'Cl₂ độc. Không trộn nước tẩy Javel với chất tẩy có ammonia.' }))
    return ['H2', 'N2', 'C'].includes(k) ? khong('Hai chất này không tác dụng với nhau.') : chua()
  }
  if (b.id === 'Fe(OH)2' && k === 'O2') return co(pu(['Fe(OH)2', 'O2', 'H2O'], ['Fe(OH)3'], 'Oxygen trong không khí ẩm oxi hóa iron từ hóa trị II lên III.', { kieu: 'oxi-hoa-khu', dua: 'Hợp chất của iron', hienTuong: 'Kết tủa trắng hơi xanh chuyển dần sang màu nâu đỏ.' }))
  if (b.id === 'Mn(OH)2' && k === 'O2') return co(pu(['Mn(OH)2', 'O2'], ['MnO(OH)', 'H2O'], 'Oxygen trong không khí oxi hóa manganese từ hóa trị II lên III.', { kieu: 'oxi-hoa-khu', dua: 'Hợp chất của manganese', hienTuong: 'Kết tủa trắng chuyển nhanh sang màu nâu đen.' }))
  if (['H2', 'N2', 'O2'].includes(k)) return ['Fe(OH)2', 'Ni(OH)2', 'Sn(OH)2'].includes(b.id) && k === 'O2' ? chua() : dun && k === 'H2' ? chua() : khong(`Khí ${p.ten} không tác dụng với base này.`)
  if (b.the !== 'dd') return chua()
  if (k === 'Cl2') {
    if (b.id === 'Ca(OH)2') return dun ? chua() : co(pu(['Cl2', 'Ca(OH)2:r'], ['CaOCl2', 'H2O'], 'Chlorine tác dụng với vôi tôi ẩm hoặc vôi sữa tạo clorua vôi, dùng để tẩy trắng và khử trùng.', { kieu: 'oxi-hoa-khu', dua: DUA_HAL, dieuKien: ['vôi tôi ẩm, 30 °C'], luuY: 'Cl₂ độc.' }))
    if (!m1) return chua()
    return co(dun
      ? pu(['Cl2', b.id], [`${K}Cl`, `${K}ClO3`, 'H2O'], 'Khi đun nóng (trên 70 °C), chlorine tạo muối chlorate thay vì hypochlorite.', { kieu: 'oxi-hoa-khu', dieuKien: ['t°'], dua: DUA_HAL, hienTuong: 'Màu vàng lục của khí mất dần khi sục vào dung dịch.', luuY: 'Cl₂ độc.' })
      : pu(['Cl2', b.id], [`${K}Cl`, `${K}ClO`, 'H2O'], `Chlorine vừa bị oxi hóa vừa bị khử trong kiềm nguội.${K === 'Na' ? ' Dung dịch thu được là nước tẩy Javel.' : ''}`, { kieu: 'oxi-hoa-khu', dua: DUA_HAL, hienTuong: 'Màu vàng lục của khí mất dần, dung dịch thu được làm mất màu quỳ tím.', luuY: 'Cl₂ độc.' }))
  }
  if (k === 'Br2') return m1 && !dun ? co(pu(['Br2', b.id], [`${K}Br`, `${K}BrO`, 'H2O'], 'Bromine phản ứng với kiềm nguội giống chlorine.', { kieu: 'oxi-hoa-khu', dua: DUA_HAL, hienTuong: 'Màu nâu đỏ của bromine mất dần.', luuY: 'Bromine gây bỏng và độc.' })) : chua()
  if (k === 'Si') return m1 ? co(pu(['Si', b.id, 'H2O'], [`${K}2SiO3`, 'H2'], 'Silicon tan trong dung dịch kiềm, giải phóng hydrogen.', { kieu: 'oxi-hoa-khu', dua: 'Silicon' })) : chua()
  if (k === 'S') return m1 ? canDun(dun, pu(['S', b.id], [`${K}2S`, `${K}2SO3`, 'H2O'], 'Sulfur tự oxi hóa, tự khử trong kiềm đặc nóng.', { kieu: 'oxi-hoa-khu', dieuKien: ['kiềm đặc, t°'], dua: 'Sulfur', hienTuong: 'Bột vàng tan dần khi đun nóng.' })) : chua()
  if (k === 'C') return khong('Carbon không tác dụng với dung dịch kiềm.')
  return chua()
}

export function phiKimMuoi(p: Chat, s: Chat, dun: boolean): KetQua {
  const k = p.id, c = s.cation, x = s.anion
  if (k === 'O2' && (x === 'S' && s.the === 'r')) {
    const sp: Partial<Record<string, string>> = { Zn: 'ZnO', Fe2: 'Fe2O3', Cu: 'CuO', Pb: 'PbO', Ag: 'Ag' }
    if (sp[c!]) return canDun(dun, pu([s.id, 'O2'], [sp[c!]!, 'SO2'], 'Đốt quặng sulfide trong không khí là bước đầu khi luyện kim loại từ quặng.', { kieu: 'oxi-hoa-khu', dieuKien: ['t° cao'], dua: 'Tách kim loại từ quặng (Hóa học 12)', luuY: 'SO₂ độc, gây mưa acid.' }))
  }
  if (!c || !x) return chua()
  if (HAL.includes(k)) {
    const i = HAL.indexOf(k), j = HAL.indexOf(`${ANION[x].kh}2`)
    if (k === 'F2') return chua('Fluorine tác dụng mãnh liệt với nước trước nên không dùng để đẩy halogen khác ra khỏi dung dịch muối.')
    if (k === 'Cl2' && s.id === 'FeCl2') return co(pu(['Cl2', 'FeCl2'], ['FeCl3'], 'Chlorine oxi hóa Fe²⁺ lên Fe³⁺.', { kieu: 'oxi-hoa-khu', dua: 'Hợp chất của iron', hienTuong: 'Dung dịch lục nhạt chuyển sang màu vàng nâu.', luuY: 'Cl₂ độc.' }))
    if (c === 'Fe2' || c === 'Sn') return chua()
    if (c === 'NH4' && k !== 'I2') return chua('Ngoài gốc acid, halogen này còn oxi hóa được ion NH₄⁺ và có thể tạo chất dễ nổ, nên app không mô phỏng.')
    if (x === 'SO3' && ['Na', 'K'].includes(c) && k !== 'I2') return co(pu([k, s.id, 'H2O'], [congThucIon(c, 'SO4'), k === 'Cl2' ? 'HCl' : 'HBr'], `${p.ten[0].toUpperCase()}${p.ten.slice(1)} oxi hóa ion sulfite thành sulfate.`, { kieu: 'oxi-hoa-khu', dua: DUA_HAL, hienTuong: `Màu của nước ${p.ten} nhạt dần rồi mất.` }))
    if (j < 0) return ['NO3', 'SO4'].includes(x) && ['Na', 'K', 'Ca', 'Ba', 'Mg', 'Zn', 'Al'].includes(c) ? khong(`Muối ${ANION[x].ten} không bị ${p.ten} oxi hóa.`) : chua()
    if (s.the === 'r' || c === 'Ag') return chua()
    if (j === i) return khong(k === 'I2' ? 'Hai chất cùng chứa iodine nên không có gì để đẩy. Iodine chỉ tan nhiều hơn khi có ion I⁻.' : 'Hai chất cùng chứa một halogen nên không có gì để đẩy.')
    if (j < i) return khong(`Tính oxi hóa giảm dần từ F₂ tới I₂, ${p.ten} yếu hơn nên không đẩy được ${ANION[x].ten} ra khỏi muối.`)
    return co(pu([k, s.id], [congThucIon(c, k === 'Cl2' ? 'Cl' : 'Br'), `${ANION[x].kh}2`], `Tính oxi hóa giảm dần từ F₂ tới I₂, nên ${p.ten} đẩy được ${x === 'I' ? 'iodine' : 'bromine'} ra khỏi dung dịch muối.`, { kieu: 'the', dua: DUA_HAL, hienTuong: x === 'I' ? 'Dung dịch không màu chuyển sang nâu do có iodine. Nhỏ hồ tinh bột vào thì hóa xanh tím.' : 'Dung dịch không màu chuyển sang vàng nâu do có bromine.', luuY: `${p.ten[0].toUpperCase()}${p.ten.slice(1)} độc.` }))
  }
  if (k === 'O2') {
    if (x === 'SO3' && (c === 'Na' || c === 'K')) return co(pu([s.id, 'O2'], [congThucIon(c, 'SO4')], 'Ion sulfite dễ bị oxygen trong không khí oxi hóa chậm thành sulfate.', { kieu: 'oxi-hoa-khu', dua: 'Hợp chất của sulfur', hienTuong: 'Không thấy gì bằng mắt thường, phản ứng chậm.' }))
    if (c === 'Fe2' || c === 'Sn' || x === 'S' || x === 'I') return chua()
  }
  if (k === 'O3' && s.id === 'KI') return co(pu(['O3', 'KI', 'H2O'], ['I2', 'KOH', 'O2'], 'Ozone oxi hóa được ion iodide còn oxygen thì không. Phản ứng này dùng để phân biệt hai khí.', { kieu: 'oxi-hoa-khu', he: [1, 2, 1, 1, 2, 1], dua: 'Ozone', hienTuong: 'Dung dịch chuyển sang màu nâu. Nếu có sẵn hồ tinh bột thì hóa xanh tím.' }))
  if (k === 'H2' && c === 'Ag') return chua()
  if (k === 'Si' && ['CO3', 'PO4', 'SiO3', 'S', 'SO3'].includes(x)) return chua()
  if (['H2', 'N2', 'O2'].includes(k) && !dun) return khong(`Ở nhiệt độ thường, khí ${p.ten} không tác dụng với muối này.`)
  if (['C', 'S', 'P', 'Si'].includes(k) && !dun && ['Na', 'K', 'Ca', 'Ba', 'Mg', 'NH4'].includes(c) && x !== 'S' && x !== 'SO3') return khong(`${p.ten[0].toUpperCase()}${p.ten.slice(1)} không tan trong nước và không tác dụng với muối này ở nhiệt độ thường.`)
  return chua()
}

export function phiKimOxide(p: Chat, o: Chat, dun: boolean): KetQua {
  const k = p.id, id = o.id
  if (k === 'O2') {
    if (id === 'CO') return canDun(dun, pu(['CO', 'O2'], ['CO2'], 'CO cháy được, tỏa nhiều nhiệt nên có trong khí nhiên liệu.', { kieu: 'oxi-hoa-khu', dieuKien: ['t°'], lua: 'xanh', hienTuong: 'CO cháy với ngọn lửa màu lam nhạt.', luuY: 'CO rất độc.' }))
    if (id === 'NO') return co(pu(['NO', 'O2'], ['NO2'], 'NO bị oxygen oxi hóa ngay ở nhiệt độ thường.', { kieu: 'oxi-hoa-khu', dua: 'Hợp chất của nitrogen (Hóa học 11)', hienTuong: 'Khí không màu hóa nâu đỏ ngay khi gặp nhau.', luuY: 'NO₂ rất độc.' }))
    if (id === 'SO2') return canDun(dun, pu(['SO2', 'O2'], ['SO3:k'], 'Đây là giai đoạn quan trọng khi sản xuất sulfuric acid. Phản ứng thuận nghịch, cần xúc tác.', { kieu: 'oxi-hoa-khu', thuanNghich: true, dieuKien: ['V₂O₅, 450 °C'], dua: 'Sulfuric acid (Hóa học 11)', hienTuong: 'Không thấy bằng mắt thường. Làm lạnh thì SO₃ ngưng tụ, gặp hơi ẩm bốc khói trắng.', luuY: 'SO₂ và SO₃ độc.' }), 'SO₂ hầu như không tác dụng với oxygen nếu thiếu xúc tác V₂O₅ và nhiệt độ khoảng 450 °C.')
    if (id === 'FeO' || id === 'Fe3O4') return canDun(dun, pu([id, 'O2'], ['Fe2O3'], 'Iron trong oxide này còn ở hóa trị II nên bị oxi hóa tiếp lên III.', { kieu: 'oxi-hoa-khu', dieuKien: ['t°'] }))
    if (['CO2', 'SO3', 'P2O5', 'N2O5', 'SiO2', 'Al2O3', 'MgO', 'ZnO', 'CuO', 'Fe2O3', 'Li2O', 'CaO', 'Cr2O3', 'SnO2', 'CrO3', 'MnO2'].includes(id)) return khong(`Nguyên tố trong ${chiSoDuoi(id)} đã ở mức oxi hóa cao nhất thường gặp nên không cháy thêm được.${id === 'CO2' ? ' Vì vậy CO₂ dùng để dập lửa.' : ''}`)
    return chua()
  }
  if (['Cl2', 'Br2', 'I2'].includes(k) && id === 'SO2') return co(pu(['SO2', k, 'H2O'], ['H2SO4', k === 'Cl2' ? 'HCl' : k === 'Br2' ? 'HBr' : 'HI'], `SO₂ có tính khử, làm mất màu nước ${p.ten}. Phản ứng này dùng để nhận biết SO₂ và phân biệt nó với CO₂.`, { kieu: 'oxi-hoa-khu', dua: 'Sulfur dioxide (Hóa học 11)', hienTuong: `Màu ${k === 'Cl2' ? 'vàng lục' : k === 'Br2' ? 'nâu đỏ' : 'nâu'} của nước ${p.ten} nhạt dần rồi mất hẳn.`, luuY: 'SO₂ độc.' }))
  if (k === 'N2') return khong('Nitrogen gần như trơ, không tác dụng với oxide này.')
  if (HAL.slice(1).includes(k) && id === 'CO2') return khong('Hai chất này không tác dụng với nhau.')
  return chua()
}
