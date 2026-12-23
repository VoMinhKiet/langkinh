// Model: đun nóng một chất đứng một mình.
import { chiSoDuoi } from './congThuc.ts'
import type { Chat } from './chat.ts'
import { congThucIon } from './ion.ts'
import { chua, co, khong, pu, type KetQua, type TuyChon } from './phanUng.ts'

const OXIDE: Record<string, string> = { Mg: 'MgO', Ca: 'CaO', Ba: 'BaO', Zn: 'ZnO', Fe2: 'FeO', Fe3: 'Fe2O3', Ni: 'NiO', Pb: 'PbO', Cu: 'CuO', Al: 'Al2O3', Cr3: 'Cr2O3' }
const T = ['t°']

const CHUA_RIENG = 'App chưa có dữ liệu chắc chắn về việc đun riêng chất này.'
export function dunMot(s: Chat): KetQua {
  const c = s.cation, x = s.anion, r = s.the === 'k' ? s.id : `${s.id}:r`
  const p = (phai: string[], viSao: string, o: TuyChon = {}) => co(pu([r], phai, viSao, { kieu: 'phan-huy', dieuKien: T, ...o }))
  switch (s.id) {
    case 'KMnO4': return p(['K2MnO4', 'MnO2', 'O2'], 'Thuốc tím giàu oxygen, kém bền với nhiệt. Đây là cách điều chế oxygen trong phòng thí nghiệm.', { hienTuong: 'Tinh thể tím đen nổ lách tách, chuyển thành bột màu đen lục, khí thoát ra làm tàn đóm đỏ bùng cháy.' })
    case 'KClO3': return p(['KCl', 'O2'], 'Potassium chlorate giàu oxygen, kém bền với nhiệt. MnO₂ làm phản ứng nhanh hơn nhiều.', { dieuKien: ['MnO₂, t°'], hienTuong: 'Chất rắn nóng chảy và sủi bọt, khí thoát ra làm tàn đóm đỏ bùng cháy.' })
    case 'HgO': return p(['Hg', 'O2'], 'Mercury hoạt động yếu nên oxide của nó dễ phân hủy.', { hienTuong: 'Bột đỏ cam sẫm màu dần, trên thành ống có những giọt thủy ngân sáng như gương.', luuY: 'Hơi thủy ngân rất độc, không làm ở trường.' })
    case 'Ag2O': return p(['Ag', 'O2'], 'Silver hoạt động yếu nên oxide của nó dễ phân hủy.')
    case 'H2O2': return co(pu(['H2O2'], ['H2O', 'O2'], 'Hydrogen peroxide kém bền, đun nóng hoặc có MnO₂ thì phân hủy nhanh.', { kieu: 'phan-huy', dieuKien: T, dua: 'Tốc độ phản ứng, chất xúc tác (Hóa học 10)' }))
    case 'O3': return p(['O2'], 'Ozone kém bền, đun nóng thì trở lại thành oxygen.', { hienTuong: 'Không thấy gì bằng mắt thường.' })
    case 'N2O5': return p(['NO2', 'O2'], 'Dinitrogen pentoxide kém bền với nhiệt.', { luuY: 'NO₂ rất độc.' })
    case 'HNO3-dac': return co(pu(['HNO3-dac'], ['NO2', 'O2', 'H2O'], 'Nitric acid đặc kém bền, gặp ánh sáng hoặc nhiệt thì phân hủy dần. Vì vậy phải đựng trong lọ sẫm màu.', { kieu: 'phan-huy', dieuKien: ['t° hoặc ánh sáng'], dua: 'Nitric acid (Hóa học 11)', hienTuong: 'Dung dịch vàng dần, có khí màu nâu đỏ.', luuY: 'NO₂ rất độc.' }))
    case 'AgCl': case 'AgBr': return khong(`${s.ct} không bị phân hủy khi đun bằng đèn cồn, nó chỉ nóng chảy. Thứ phân hủy được nó là ánh sáng: để ngoài sáng, chất rắn sẫm dần rồi hóa xám đen vì có bạc. Tính chất này từng được dùng làm phim ảnh.`)
    case 'NH4Cl': return p(['NH3', 'HCl:k'], 'Muối ammonium kém bền với nhiệt. Lên phần ống nguội, hai khí lại kết hợp thành NH₄Cl.', { dua: 'Muối ammonium (Hóa học 11)', hienTuong: 'Chất rắn trắng ở đáy ống biến mất dần, rồi có lớp bột trắng bám ở phần ống nguội phía trên.' })
    case 'NH4NO3': return p(['N2O', 'H2O:k'], 'Gốc nitrate có tính oxi hóa nên oxi hóa luôn ion ammonium.', { kieu: 'oxi-hoa-khu', dua: 'Muối ammonium (Hóa học 11)', luuY: 'NH₄NO₃ có thể nổ khi đun mạnh. Không tự làm thí nghiệm này.' })
    case '(NH4)2CO3': return p(['NH3', 'CO2', 'H2O:k'], 'Muối ammonium của acid kém bền phân hủy dễ dàng.', { dua: 'Muối ammonium (Hóa học 11)', hienTuong: 'Chất rắn trắng biến mất dần, có mùi khai.' })
    case 'NH4HCO3': return p(['NH3', 'CO2', 'H2O:k'], 'Muối này phân hủy ngay cả khi đun nhẹ, giải phóng nhiều khí nên được dùng làm bột nở (bột khai).', { dua: 'Muối ammonium (Hóa học 11)', hienTuong: 'Chất rắn trắng biến mất dần, có mùi khai.' })
    case '(NH4)2Cr2O7': return p(['Cr2O3', 'N2', 'H2O:k'], 'Ion dichromate oxi hóa luôn ion ammonium trong cùng một muối, phản ứng tỏa nhiệt nên tự lan ra.', { kieu: 'oxi-hoa-khu', lua: 'vang', dua: 'Dãy kim loại chuyển tiếp thứ nhất (Hóa học 12)', hienTuong: 'Tinh thể da cam bắn tia lửa, phun ra bột màu lục xốp như núi lửa nhỏ.', luuY: 'Hợp chất chromium(VI) rất độc. Bụi bay lên không được hít.' })
    case 'Mn(NO3)2': return p(['MnO2', 'NO2'], 'Khi nung, manganese(II) bị gốc nitrate oxi hóa lên MnO₂.', { kieu: 'oxi-hoa-khu', dua: 'Nhiệt phân muối nitrate (Hóa học 11)', luuY: 'NO₂ rất độc.' })
    case 'Mn(OH)2': case 'Sn(OH)2': return chua(CHUA_RIENG)
    case 'H2O': return khong('Nước chỉ sôi thành hơi, vẫn là H₂O. Muốn tách thành H₂ và O₂ phải điện phân.')
    case 'NaClO': case 'FeS2': case 'H2S': case 'HI': case 'HNO3': case 'SO3': return chua(CHUA_RIENG)
  }
  if (x === 'HCO3') {
    if (c === 'Ca' || c === 'Ba') return co(pu([s.id], [congThucIon(c, 'CO3'), 'CO2', 'H2O'], `Ion HCO₃⁻ kém bền, đun sôi dung dịch là phân hủy.${c === 'Ca' ? ' Đây là nguyên nhân đóng cặn trong ấm nước, và cũng là cách làm mềm nước cứng tạm thời.' : ''}`, { kieu: 'phan-huy', dieuKien: T, dua: 'Tính chất của muối hydrogencarbonate' }))
    return p([congThucIon(c!, 'CO3'), 'CO2', 'H2O:k'], `Muối hydrogencarbonate kém bền với nhiệt.${c === 'Na' ? ' Vì vậy baking soda làm bánh nở xốp.' : ''}`, { dua: 'Tính chất của muối hydrogencarbonate', hienTuong: 'Chất rắn vẫn màu trắng nhưng có hơi nước đọng ở miệng ống, khí thoát ra làm đục nước vôi trong.' })
  }
  if (x === 'CO3') {
    if (c === 'Na' || c === 'K') return khong(`${chiSoDuoi(s.ct)} bền với nhiệt, nóng chảy mà không phân hủy.`)
    if (c === 'Ag') return p(['Ag', 'CO2', 'O2'], 'Muối carbonate của bạc phân hủy tới tận kim loại vì Ag₂O cũng kém bền.')
    if (OXIDE[c!]) return p([OXIDE[c!], 'CO2'], `Muối carbonate không tan bị nhiệt phân hủy thành oxide và CO₂.${c === 'Ca' ? ' Đây là phản ứng nung vôi.' : c === 'Fe2' ? ' Nếu nung trong không khí thì FeO bị oxi hóa tiếp thành Fe₂O₃.' : ''}`, { dieuKien: [c === 'Ca' || c === 'Ba' ? 't° cao' : c === 'Fe2' ? 't°, không có không khí' : 't°'], dua: 'Tính chất của muối carbonate' })
  }
  if (x === 'OH') {
    if (c === 'Na' || c === 'K') return khong(`${chiSoDuoi(s.ct)} bền với nhiệt, nóng chảy mà không phân hủy.`)
    if (OXIDE[c!]) return p([OXIDE[c!], 'H2O:k'], `Base ${c === 'Ca' || c === 'Ba' ? 'này' : 'không tan'} bị nhiệt phân hủy thành oxide và nước.${c === 'Fe2' ? ' Phải nung khi không có không khí; có không khí thì tạo Fe₂O₃.' : ''}`, { dieuKien: [c === 'Ca' || c === 'Ba' ? 't° cao' : c === 'Fe2' ? 't°, không có không khí' : 't°'], dua: 'Tính chất của base không tan' })
  }
  if (x === 'NO3') {
    const dua = 'Nhiệt phân muối nitrate (Hóa học 11)'
    if (c === 'Na' || c === 'K') return p([`${c}NO2`, 'O2'], 'Muối nitrate của kim loại kiềm chỉ mất một phần oxygen, tạo muối nitrite.', { kieu: 'oxi-hoa-khu', dua, hienTuong: 'Chất rắn nóng chảy và sủi bọt, khí thoát ra làm tàn đóm đỏ bùng cháy.' })
    if (c === 'Ag') return p(['Ag', 'NO2', 'O2'], 'Muối nitrate của kim loại yếu phân hủy tới tận kim loại.', { kieu: 'oxi-hoa-khu', dua, luuY: 'NO₂ rất độc.' })
    const ox = c === 'Fe2' ? 'Fe2O3' : OXIDE[c!]
    if (ox) return p([ox, 'NO2', 'O2'], `Muối nitrate này phân hủy thành oxide, khí NO₂ và O₂.${c === 'Fe2' ? ' Iron(II) đồng thời bị oxi hóa lên iron(III).' : c === 'Ca' || c === 'Ba' ? ' Đun ở nhiệt độ thấp hơn thì chỉ dừng ở muối nitrite và O₂.' : ''}`, { kieu: 'oxi-hoa-khu', dua: c === 'Ca' || c === 'Ba' ? `${dua}` : dua, dieuKien: [c === 'Ca' || c === 'Ba' ? 't° cao' : 't°'], luuY: 'NO₂ rất độc. Làm trong tủ hút.' })
  }
  if (s.loai === 'kim-loai' || s.loai === 'phi-kim') return khong(`${s.ten[0].toUpperCase()}${s.ten.slice(1)} là đơn chất nên không thể phân hủy thành chất đơn giản hơn. Đun nóng chỉ làm nó ${s.the === 'k' ? 'nở ra' : s.id === 'I2' ? 'thăng hoa thành hơi màu tím' : 'nóng lên, nóng chảy hoặc bay hơi'}. Muốn đốt cháy thì chọn thêm O₂.`)
  if (['Al2O3', 'MgO', 'CaO', 'BaO', 'SiO2', 'ZnO', 'Cr2O3', 'SnO2', 'CO2', 'P2O5', 'Na2O', 'K2O', 'Li2O'].includes(s.id)) return khong(`${chiSoDuoi(s.ct)} rất bền với nhiệt, không bị phân hủy.`)
  if (['Na', 'K', 'Ca', 'Ba'].includes(c ?? '') && ['Cl', 'Br', 'SO4', 'PO4'].includes(x ?? '')) return khong(`${chiSoDuoi(s.ct)} bền với nhiệt${s.the === 'dd' ? '. Đun dung dịch thì nước bay hơi, còn lại muối ở dạng rắn.' : s.id === 'CaSO4' ? ', không phân hủy khi đun bằng đèn cồn. Riêng thạch cao sống CaSO₄·2H₂O thì mất bớt nước, thành thạch cao nung dùng để đúc tượng.' : ', không bị phân hủy khi đun bằng đèn cồn.'}`)
  return chua(CHUA_RIENG)
}
