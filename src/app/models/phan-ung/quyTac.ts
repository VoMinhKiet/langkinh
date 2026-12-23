// Model: tra kết quả khi trộn hai chất bất kì. Thứ tự: cặp đặc biệt, rồi quy tắc theo loại chất.
// Không có quy tắc chắc chắn thì trả về "chưa có dữ liệu", không suy đoán.
import { chiSoDuoi } from './congThuc.ts'
import { CHAT, layChat, type Chat } from './chat.ts'
import { traDacBiet } from './dacBiet.ts'
import { acidBase, acidMuoi, baseMuoi, muoiMuoi, tanDuoc, tanTrongKiem } from './dungDich.ts'
import { CATION, mucTan } from './ion.ts'
import { voiAcid, voiBase, voiMuoi, voiNuoc, voiOxide, voiPhiKim } from './kimLoai.ts'
import { dunMot } from './nhietPhan.ts'
import { traHuuCo } from './huuCo.ts'
import { khuOxide, oxideAcid, oxideBase, oxideMuoi, oxideNuoc, oxideOxide } from './oxide.ts'
import { CHUA_CO, chua, co, khong, type KetQua } from './phanUng.ts'
import { xetTro } from './tro.ts'
import { phiKimAcid, phiKimBase, phiKimMuoi, phiKimNuoc, phiKimOxide, phiKimPhiKim } from './phiKim.ts'

type Nhom = 'KL' | 'PK' | 'OX' | 'AX' | 'BZ' | 'MU' | 'NU' | 'KH'
const nhomCua = (c: Chat): Nhom => (c.id === 'H2O' ? 'NU' : c.loai === 'kim-loai' ? 'KL' : c.loai === 'phi-kim' ? 'PK' : c.loai.startsWith('oxide') ? 'OX' : c.loai === 'acid' ? 'AX' : c.loai === 'base' ? 'BZ' : c.loai === 'muoi' ? 'MU' : 'KH')
const THU_TU: Nhom[] = ['KL', 'PK', 'OX', 'AX', 'BZ', 'MU', 'NU', 'KH']

/** Thứ tự cố định để đổi chỗ hai chất vẫn ra cùng một phương trình. */
const SO_THU_TU = new Map([...CHAT.keys()].map((id, i) => [id, i]))

const CO_ACID = ['NH4', 'Al', 'Fe3', 'Cr3', 'Zn', 'Cu', 'Sn'], CO_BASE = ['CO3', 'S', 'PO4', 'SO3', 'SiO3']
function tanTrongNuoc(c: Chat, dun: boolean): KetQua {
  const t = chiSoDuoi(c.ct)
  if (c.id === 'NH3') return khong('Ammonia tan rất nhiều trong nước. Một phần nhỏ nhận H⁺ của nước tạo NH₄⁺ và OH⁻ nên dung dịch có tính base yếu, làm quỳ tím hóa xanh.')
  if (c.id === 'H2SO4-dac') return khong('Acid tan vô hạn trong nước và tỏa rất nhiều nhiệt. Phải rót từ từ acid vào nước và khuấy đều, không bao giờ làm ngược lại vì nước sôi lên bắn acid ra ngoài.')
  if (c.loai === 'acid') return khong(c.the === 'k' ? `${t} tan một ít trong nước tạo dung dịch acid yếu, không tạo chất mới.` : `Nước chỉ pha loãng ${c.ten}. Acid phân li ra ion H⁺, không tạo chất mới.`)
  if (c.id === 'CaOCl2') return khong('Clorua vôi tan một phần trong nước, dung dịch có mùi hắc và tẩy được màu. Phần không tan lắng xuống đáy.')
  if (dun && (c.id === 'PbI2' || c.id === 'PbCl2')) return khong(`${t} tan nhiều hơn hẳn trong nước nóng. Để nguội thì muối kết tinh trở lại${c.id === 'PbI2' ? ' thành những vảy vàng óng ánh' : ''}. Đây là sự hòa tan, không tạo chất mới.`)
  if (c.id === 'Fe(OH)2' || c.id === 'Mn(OH)2') return khong(`${t} không tan trong nước, chìm xuống đáy. Để ngoài không khí thì nó hóa nâu dần vì bị oxygen oxi hóa.`)
  if (c.the === 'r' && c.cation && c.anion && mucTan(c.cation, c.anion) === 'I') return khong(`${t} chỉ tan một ít trong nước, phần còn lại lắng xuống đáy. Đây là sự hòa tan, không tạo chất mới.`)
  if (c.the === 'r') return khong(`${t} không tan trong nước, chìm xuống đáy và giữ nguyên.`)
  if (dun && c.cation === 'Fe3') return chua('Đun sôi thì một phần ion Fe³⁺ tác dụng với nước, tạo hạt Fe(OH)₃ rất nhỏ làm dung dịch có màu nâu đỏ. Phản ứng không hết nên app chưa có phương trình chắc chắn.')
  if (c.anion === 'S') return khong(`${t} tan trong nước. Ion S²⁻ nhận H⁺ của nước nên dung dịch có tính base, làm quỳ tím hóa xanh.`)
  const them = CO_ACID.includes(c.cation ?? '') && !CO_BASE.includes(c.anion ?? '') && c.anion !== 'HCO3' ? ` Một phần rất nhỏ ion ${c.cation === 'NH4' ? 'NH₄⁺' : `${CATION[c.cation!].kh}${['', '⁺', '²⁺', '³⁺'][CATION[c.cation!].dt]}`} tác dụng với nước nên dung dịch có tính acid yếu.` : CO_BASE.includes(c.anion ?? '') && c.cation !== 'NH4' ? ' Một phần gốc acid nhận H⁺ của nước nên dung dịch có tính base.' : ''
  return khong(`${t} tan trong nước và phân li thành các ion.${them || ' Đây là sự hòa tan, không tạo chất mới.'}`)
}

function tra(a: Chat, b: Chat, dun: boolean): KetQua {
  const n = nhomCua(a) + nhomCua(b)
  switch (n) {
    case 'KLKL': return khong(a.id === 'Hg' || b.id === 'Hg' ? 'Mercury hòa tan được nhiều kim loại tạo hỗn hống. Đây là một dạng hợp kim, không phải phản ứng hóa học.' : 'Hai kim loại không tác dụng với nhau. Nung chảy rồi trộn lại thì được hợp kim.')
    case 'KLPK': return voiPhiKim(a, b, dun)
    case 'KLOX': return voiOxide(a, b, dun)
    case 'KLAX': return voiAcid(a, b, dun)
    case 'KLBZ': return voiBase(a, b)
    case 'KLMU': return voiMuoi(a, b, baseMuoi)
    case 'KLNU': return voiNuoc(a, dun)
    case 'PKPK': return phiKimPhiKim(a, b, dun)
    case 'PKOX': return ['H2', 'C'].includes(a.id) && (b.loai === 'oxide-base' || b.loai === 'oxide-luong-tinh' || (a.id === 'C' && ['CO2', 'SiO2'].includes(b.id))) ? khuOxide(a, b, dun) : phiKimOxide(a, b, dun)
    case 'PKAX': return phiKimAcid(a, b, dun)
    case 'PKBZ': return phiKimBase(a, b, dun)
    case 'PKMU': return phiKimMuoi(a, b, dun)
    case 'PKNU': return phiKimNuoc(a, dun)
    case 'OXOX': {
      const k = a.id === 'CO' ? a : b.id === 'CO' ? b : null
      if (k) { const o = k === a ? b : a; return o.loai === 'oxide-base' || o.loai === 'oxide-luong-tinh' ? khuOxide(k, o, dun) : chua() }
      return oxideOxide(a, b, dun)
    }
    case 'OXAX': return oxideAcid(a, b, dun)
    case 'OXBZ': return oxideBase(a, b, dun)
    case 'OXMU': return oxideMuoi(a, b, dun, baseMuoi, acidMuoi)
    case 'OXNU': return oxideNuoc(a)
    case 'AXAX': return [a.id, b.id].some((i) => ['HNO3', 'HNO3-dac', 'H2SO4-dac'].includes(i)) && [a.id, b.id].some((i) => ['HI', 'HBr', 'H2S', 'HCl'].includes(i)) || (a.id.endsWith('-dac') && b.id.endsWith('-dac')) ? chua() : khong('Hai acid cùng nhường H⁺ nên không tác dụng với nhau.')
    case 'AXBZ': return acidBase(a, b)
    case 'AXMU': return acidMuoi(a, b)
    case 'BZBZ': {
      const k = [a, b].find((c) => c.the === 'dd'), l = [a, b].find((c) => ['Al(OH)3', 'Zn(OH)2', 'Cr(OH)3', 'Sn(OH)2'].includes(c.id))
      if (k && l) return tanDuoc(l.cation!, k) ? co(tanTrongKiem(l.cation!, k)) : chua()
      return a.id === 'NH3' || b.id === 'NH3' ? ([a, b].some((c) => ['Cu(OH)2', 'Zn(OH)2', 'Ni(OH)2', 'Cr(OH)3'].includes(c.id)) ? chua('Hydroxide này tan được trong ammonia đặc vì tạo phức. Muốn xem phức của đồng, hãy trộn CuSO₄ với NH₃ rồi cho thêm NH₃ tới dư.') : khong('Hai base không tác dụng với nhau.')) : khong('Hai base không tác dụng với nhau.')
    }
    case 'BZMU': return baseMuoi(a, b)
    case 'MUMU': return muoiMuoi(a, b, dun)
    case 'AXNU': case 'BZNU': case 'MUNU': return a.id === 'FeS2' ? khong('Quặng pyrite không tan trong nước.') : tanTrongNuoc(a, dun)
    default: return chua()
  }
}

/** Chất phân hủy được ngay khi đun sôi dung dịch hoặc đun nhẹ. */
const DE_PHAN_HUY = (c: Chat): boolean => c.anion === 'HCO3' || ['(NH4)2CO3', 'Cu(OH)2', 'H2O2', 'HNO3-dac'].includes(c.id)
/** Hai chất không tác dụng với nhau, nhưng đang đun: có khi một chất tự phân hủy, hoặc hai chất rắn nung chung thì không chắc nữa. */
function khiDun(a: Chat, b: Chat, kq: KetQua): KetQua {
  if (kq.loai !== 'khong') return kq
  const hai = [a, b], kl = hai.filter((c) => c.loai === 'kim-loai')
  if (kl.length === 2 || hai.some((c) => c.id === 'Pt' || c.id === 'Au')) return kq
  if (hai.every((c) => c.the === 'r')) return kl.length && hai.some((c) => c.loai.startsWith('oxide')) ? kq : chua('Khi nung, hai chất rắn này có thể tự phân hủy hoặc phản ứng với nhau. Chương trình phổ thông không xét nên app chưa kết luận.')
  for (const [x, y] of [[a, b], [b, a]]) {
    const p = x.loai === 'kim-loai' ? undefined : dunMot(x)
    if (p?.loai !== 'co') continue
    if (x.the === 'r' && y.the === 'k') return ['N2', 'O2'].includes(y.id) ? co(...p.cac.map((q) => ({ ...q, viSao: `Khí ${y.ten} không tham gia, chỉ có ${chiSoDuoi(x.ct)} bị nhiệt phân. ${q.viSao}` }))) : chua()
    if (DE_PHAN_HUY(x)) return khong(`${kq.lyDo} Riêng ${chiSoDuoi(x.ct)} thì tự phân hủy khi đun: muốn xem, hãy đun một mình nó.`)
  }
  return kl[0]?.id === 'Mg' && hai.some((c) => c.the === 'dd') ? khong(`${kq.lyDo} Nước nóng trong dung dịch thì có tác dụng chậm với Mg, tạo Mg(OH)₂ và khí H₂.`) : kq
}

/** Trộn hai chất; `b` để trống nghĩa là chỉ đun riêng `a`. Đổi chỗ hai chất cho cùng một kết quả. */
export function traCuu(aId: string, bId: string | null, dun: boolean): KetQua {
  const a = layChat(aId)
  if (bId === null) return dun ? (traHuuCo(a, null, true) ?? dunMot(a)) : khong('Mới có một chất trong ống nghiệm. Chọn thêm chất thứ hai, hoặc chọn Đun nóng để xem nó có bị phân hủy không.')
  const b = layChat(bId)
  if (a.id === b.id) return khong('Hai bên là cùng một chất nên trộn vào nhau không có gì thay đổi.')
  if (a.ct === b.ct && a.loai === 'acid') return khong('Đây là cùng một acid, chỉ khác nồng độ. Trộn vào nhau chỉ làm nồng độ thay đổi.')
  const hc = traHuuCo(a, b, dun)
  if (hc) return hc
  const rieng = traDacBiet(aId, bId, dun)
  if (rieng) return rieng
  const [x, y] = [a, b].sort((p, q) => THU_TU.indexOf(nhomCua(p)) - THU_TU.indexOf(nhomCua(q)) || SO_THU_TU.get(p.id)! - SO_THU_TU.get(q.id)!)
  const kq = tra(x, y, dun)
  // chỉ thay câu "chưa có dữ liệu" chung chung; câu có lý do riêng thì giữ
  const cuoi = kq.loai === 'chua' && kq.lyDo === CHUA_CO ? (xetTro(x, y, dun) ?? kq) : kq
  return dun ? khiDun(x, y, cuoi) : cuoi
}
