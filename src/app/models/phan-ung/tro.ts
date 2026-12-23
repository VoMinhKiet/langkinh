// Model: những cặp chắc chắn không phản ứng dù không có quy tắc riêng, kèm lý do. Chỉ dùng khi các quy tắc khác chưa kết luận được.
import { chiSoDuoi } from './congThuc.ts'
import type { Chat } from './chat.ts'
import { khong, type KetQua } from './phanUng.ts'

const OXIDE_TRO = ['MgO', 'FeO', 'Fe2O3', 'Fe3O4', 'NiO', 'CuO', 'Al2O3', 'ZnO', 'SiO2', 'MnO2', 'Cr2O3', 'SnO2']
const KIM_LOAI_MANH = ['Li', 'K', 'Ba', 'Ca', 'Na']
const BEN = ['Na', 'K', 'Ca', 'Ba']
const OXIDE_ACID = ['CO2', 'SO2', 'SO3', 'NO2', 'N2O5', 'P2O5', 'SiO2']
const ten = (c: Chat) => c.ten[0].toUpperCase() + c.ten.slice(1)

/** Chất rắn không tan và cũng không tác dụng với nước. */
const ranTro = (c: Chat): boolean => c.the === 'r' && ((c.loai === 'kim-loai' && !KIM_LOAI_MANH.includes(c.id)) || ['C', 'Si', 'P', 'S'].includes(c.id) || OXIDE_TRO.includes(c.id) || ['PbO', 'HgO', 'Ag2O', 'FeS2'].includes(c.id) || (c.cation !== undefined && c.id !== 'CaSO4'))
const muoiBen = (c: Chat, goc: string[]): boolean => c.loai === 'muoi' && c.the === 'dd' && BEN.includes(c.cation ?? '') && goc.includes(c.anion ?? '')

function mot(a: Chat, b: Chat, dun: boolean): KetQua | undefined {
  if ((a.id === 'Au' || a.id === 'Pt') && !['F2', 'Cl2', 'Br2', 'O3', 'P', 'Si', 'S', 'H2O2'].includes(b.id) && (!dun || b.the === 'dd')) return khong(`${ten(a)} là kim loại rất kém hoạt động, không tác dụng với chất này.`)
  if ((OXIDE_TRO.includes(a.id) || a.id === 'FeS2') && muoiBen(b, ['Cl', 'Br', 'NO3', 'SO4'])) return khong(`${chiSoDuoi(a.ct)} không tan trong nước và không tác dụng với dung dịch ${chiSoDuoi(b.ct)}.`)
  if ((a.id === 'CO' || a.id === 'NO') && b.loai === 'muoi' && b.the === 'dd' && [...BEN, 'Mg', 'Zn', 'Al', 'NH4'].includes(b.cation ?? '') && b.anion !== 'S' && b.anion !== 'SO3') return khong(`${chiSoDuoi(a.ct)} rất ít tan, không có tính acid hay base nên không tác dụng với dung dịch muối này.`)
  if (['H2O2', 'KMnO4', 'KClO3', 'NaClO', 'K2Cr2O7', 'K2CrO4'].includes(a.id) && muoiBen(b, ['Cl', 'NO3', 'SO4']) && !(a.id === 'K2CrO4' && ['Ba', 'Ca'].includes(b.cation!)) && !(a.id === 'K2Cr2O7' && ['Ba', 'Ca'].includes(b.cation!)) && !(a.id === 'H2O2' && dun)) return khong(`Các ion trong ${chiSoDuoi(b.ct)} không bị ${chiSoDuoi(a.ct)} oxi hóa trong dung dịch trung tính, và cũng không tạo kết tủa.`)
  if (!dun && OXIDE_ACID.includes(a.id) && OXIDE_ACID.includes(b.id) && ![a.id, b.id].some((i) => i === 'SO2' || i === 'SO3')) return khong('Hai oxide acid có tính chất giống nhau nên không tác dụng với nhau.')
  if (a.id === 'CO2' && (OXIDE_TRO.includes(b.id) && b.id !== 'MgO') && !dun) return khong('CO₂ là oxide acid yếu, ở nhiệt độ thường chỉ kết hợp với oxide của kim loại mạnh như CaO, Na₂O.')
  if (a.loai === 'kim-loai' && ['Cu', 'Hg', 'Ag'].includes(a.id) && b.cation === 'NH4' && b.anion !== 'NO3' && !(a.id === 'Cu' && ['CO3', 'HCO3'].includes(b.anion ?? ''))) return khong(`${ten(a)} đứng sau H trong dãy hoạt động nên không tác dụng với dung dịch muối ammonium.`)
  if ((a.id === 'N2' || a.id === 'H2') && !dun && b.id !== 'O3' && !(a.id === 'H2' && ['KMnO4', 'Ag2O', 'HgO'].includes(b.id)) && !(a.id === 'H2' && b.anion !== undefined && b.the === 'dd' && b.cation === 'Ag')) return khong(`Khí ${a.ten} ${a.id === 'N2' ? 'gần như trơ' : 'không tác dụng với chất này'} ở nhiệt độ thường.`)
  if (!dun && ranTro(a) && ranTro(b) && !(a.loai === 'kim-loai' && (b.cation === 'Ag' || b.id === 'Ag2O'))) return khong('Cả hai đều là chất rắn không tan trong nước. Ở nhiệt độ thường, các hạt chỉ chạm nhau ở bề mặt nên không thấy phản ứng.')
  return undefined
}
export const xetTro = (a: Chat, b: Chat, dun: boolean): KetQua | undefined => mot(a, b, dun) ?? mot(b, a, dun)
