// Model: các chất hữu cơ trong chương trình KHTN 9 và Hóa học 11, 12. Tên theo danh pháp mới, `tenCu` để tìm theo tên quen dùng.
// Thể và màu ở điều kiện thường theo SGK.
import type { Chat, NhomHC, The } from './chat.ts'
import { CATION, type Cation } from './ion.ts'
import type { Mau } from './mau.ts'

export const TEN_NHOM_HC: Record<NhomHC, string> = {
  hidrocacbon: 'Hydrocarbon', 'dan-xuat': 'Dẫn xuất halogen', ancol: 'Alcohol và phenol', andehit: 'Aldehyde và ketone', axit: 'Carboxylic acid',
  este: 'Ester và chất béo', muoi: 'Muối và xà phòng', gluxit: 'Carbohydrate', amin: 'Amine, amino acid, protein',
}
type Dong = [id: string, ct: string, ten: string, tenCu: string, the: The, mau: Mau, ta?: string, cauTao?: string]
const ds: Chat[] = []
const them = (nhom: NhomHC, chon: boolean, dong: Dong[]) => {
  for (const [id, ct, ten, tenCu, the, mau, ta, cauTao] of dong) ds.push({ id, ct: ct || id, ten, tenCu, loai: 'huu-co', nhom, the, mau, mauRan: the === 'dd' ? 'trang' : mau, ta, cauTao, chon })
}

them('hidrocacbon', true, [
  ['CH4', '', 'methane', 'metan, khí thiên nhiên, khí bùn ao, biogas', 'k', 'khong-mau', 'khí thiên nhiên, dễ cháy'],
  ['C2H6', '', 'ethane', 'etan', 'k', 'khong-mau', 'dễ cháy', 'CH3–CH3'], ['C3H8', '', 'propane', 'propan, khí gas', 'k', 'khong-mau', 'có trong bình gas, dễ cháy', 'CH3–CH2–CH3'], ['C4H10', '', 'butane', 'butan, khí gas', 'k', 'khong-mau', 'có trong bình gas và bật lửa, dễ cháy', 'CH3–CH2–CH2–CH3'],
  ['C2H4', '', 'ethylene', 'etilen, ethene, eten', 'k', 'khong-mau', 'làm trái cây mau chín, dễ cháy', 'CH2=CH2'], ['C3H6', '', 'propylene', 'propilen, propene, propen', 'k', 'khong-mau', 'dễ cháy', 'CH2=CH–CH3'], ['C2H2', '', 'acetylene', 'axetilen, ethyne, etin', 'k', 'khong-mau', 'dùng trong đèn xì, rất dễ cháy', 'CH≡CH'],
  ['C6H6', '', 'benzene', 'benzen', 'l', 'khong-mau', 'mùi đặc trưng, rất độc, dễ cháy'], ['C6H5CH3', '', 'toluene', 'toluen, methylbenzene', 'l', 'khong-mau', 'mùi đặc trưng, độc, dễ cháy'], ['C8H8', '', 'styrene', 'stiren, vinylbenzene', 'l', 'khong-mau', 'độc, dễ cháy', 'C6H5–CH=CH2'],
])
them('dan-xuat', true, [['C2H5Br', '', 'bromoethane', 'etyl bromua, ethyl bromide', 'l', 'khong-mau', 'nặng hơn nước, độc']])
them('ancol', true, [
  ['CH3OH', '', 'methanol', 'metanol, rượu metylic, cồn công nghiệp', 'l', 'khong-mau', 'rất độc, uống vào có thể mù hoặc chết'], ['C2H5OH', '', 'ethanol', 'etanol, rượu etylic, cồn', 'l', 'khong-mau', 'cồn, dễ cháy'],
  ['C2H4(OH)2', '', 'ethylene glycol', 'etylen glicol', 'l', 'khong-mau', 'sánh, độc', 'HOCH2–CH2OH'], ['C3H5(OH)3', '', 'glycerol', 'glixerol, glixerin', 'l', 'khong-mau', 'sánh, vị ngọt'],
  ['C6H5OH', '', 'phenol', 'phenol', 'r', 'trang', 'độc, gây bỏng da'],
])
them('andehit', true, [
  ['HCHO', '', 'formaldehyde', 'fomanđehit, anđehit fomic, methanal, fomon', 'k', 'khong-mau', 'mùi xốc, độc'], ['CH3CHO', '', 'acetaldehyde', 'anđehit axetic, ethanal', 'l', 'khong-mau', 'mùi xốc, dễ bay hơi'], ['CH3COCH3', '', 'acetone', 'axeton, propanone', 'l', 'khong-mau', 'có trong nước rửa móng tay, dễ cháy'],
])
them('axit', true, [
  ['HCOOH', '', 'formic acid', 'axit fomic, acid kiến', 'dd', 'khong-mau', 'có trong nọc kiến, mùi xốc'], ['CH3COOH', '', 'acetic acid', 'axit axetic, giấm', 'dd', 'khong-mau', 'giấm ăn là dung dịch loãng 2 đến 5%'], ['C17H35COOH', '', 'stearic acid', 'axit stearic', 'r', 'trang', 'chất sáp, không tan trong nước'],
])
them('este', true, [
  ['CH3COOC2H5', '', 'ethyl acetate', 'etyl axetat', 'l', 'khong-mau', 'mùi thơm, nhẹ hơn nước'], ['CH3COOCH3', '', 'methyl acetate', 'metyl axetat', 'l', 'khong-mau', 'mùi thơm'],
  ['(C17H35COO)3C3H5', '', 'tristearin', 'chất béo rắn, mỡ động vật', 'r', 'trang', 'có nhiều trong mỡ động vật'], ['(C17H33COO)3C3H5', '', 'triolein', 'chất béo lỏng, dầu ăn, dầu thực vật', 'l', 'vang-nhat', 'có nhiều trong dầu thực vật'],
])
them('gluxit', true, [
  ['glucose', 'C6H12O6', 'glucose', 'đường nho, glucozơ', 'dd', 'khong-mau', 'vị ngọt, có trong quả chín'], ['fructose', 'C6H12O6', 'fructose', 'đường mật ong, fructozơ', 'dd', 'khong-mau', 'ngọt nhất, có trong mật ong'],
  ['saccharose', 'C12H22O11', 'saccharose', 'đường mía, đường kính, saccarozơ, sucrose', 'dd', 'khong-mau', 'đường ăn hằng ngày'], ['maltose', 'C12H22O11', 'maltose', 'đường mạch nha, mantozơ', 'dd', 'khong-mau', 'có trong mạch nha'],
  ['tinh-bot', '(C6H10O5)n', 'tinh bột', 'tinh bột, starch, bột gạo, bột mì', 'r', 'trang', 'có trong gạo, ngô, khoai'], ['cellulose', '(C6H10O5)n', 'cellulose', 'xenlulozơ, bông, giấy, gỗ', 'r', 'trang', 'bông, giấy, gỗ'],
])
them('amin', true, [
  ['CH3NH2', '', 'methylamine', 'metylamin', 'k', 'khong-mau', 'mùi khai, tan nhiều trong nước'], ['C2H5NH2', '', 'ethylamine', 'etylamin', 'k', 'khong-mau', 'mùi khai, tan nhiều trong nước'], ['C6H5NH2', '', 'aniline', 'anilin', 'l', 'khong-mau', 'ít tan trong nước, rất độc'],
  ['glycine', 'H2NCH2COOH', 'glycine', 'glyxin, axit aminoaxetic', 'dd', 'khong-mau', 'vị hơi ngọt'], ['alanine', 'CH3CH(NH2)COOH', 'alanine', 'alanin', 'dd', 'khong-mau'], ['(NH2)2CO', '', 'urea', 'urê, đạm urê, phân đạm', 'dd', 'khong-mau', 'phân đạm'],
  ['protein', 'Protein', 'lòng trắng trứng', 'lòng trắng trứng, albumin, chất đạm', 'dd', 'trang-duc', 'dung dịch keo'],
])

// ---- Muối của carboxylic acid ----
const GOC: Record<string, [ten: string, cu: string]> = { CH3COO: ['acetate', 'axetat'], HCOO: ['formate', 'fomat'], C17H35COO: ['stearate', 'stearat'], C17H33COO: ['oleate', 'oleat'] }
export const muoiHuuCo = (goc: string, c: Cation): string => (CATION[c].dt === 1 ? goc + CATION[c].kh : `(${goc})${CATION[c].dt}${CATION[c].kh}`)
const MUOI: [goc: string, cation: Cation[], the: The][] = [
  ['CH3COO', ['Na', 'K', 'Li', 'NH4', 'Ca', 'Ba', 'Mg', 'Zn', 'Fe2', 'Cu', 'Mn', 'Al'], 'dd'], ['HCOO', ['Na', 'K', 'Li', 'NH4', 'Ca', 'Ba', 'Mg', 'Zn', 'Fe2', 'Cu', 'Mn', 'Al'], 'dd'],
  ['C17H35COO', ['Na', 'K'], 'dd'], ['C17H35COO', ['Ca', 'Mg', 'Ba'], 'r'], ['C17H33COO', ['Na', 'K'], 'dd'],
]
for (const [goc, cs, the] of MUOI) for (const c of cs) {
  const id = muoiHuuCo(goc, c), xaPhong = id === 'C17H35COONa'
  them('muoi', id === 'CH3COONa' || xaPhong, [[id, '', `${CATION[c].ten} ${GOC[goc][0]}`, `${CATION[c].tenCu} ${GOC[goc][1]}${xaPhong ? ', xà phòng' : ''}`, the, (CATION[c] as { mau?: Mau }).mau ?? (the === 'r' ? 'trang' : 'khong-mau'), xaPhong ? 'thành phần chính của xà phòng' : the === 'r' ? 'cặn xà phòng' : undefined]])
}
them('muoi', true, [['C6H5ONa', '', 'sodium phenolate', 'natri phenolat, sodium phenoxide', 'dd', 'khong-mau', 'tan tốt trong nước']])

// ---- Chất chỉ gặp ở phía sản phẩm ----
them('dan-xuat', false, [
  ['CH3Cl', '', 'chloromethane', 'metyl clorua', 'k', 'khong-mau'], ['CH3Br', '', 'bromomethane', 'metyl bromua', 'k', 'khong-mau'], ['C2H5Cl', '', 'chloroethane', 'etyl clorua', 'k', 'khong-mau'], ['C3H7Cl', '', '2-chloropropane', 'isopropyl clorua', 'l', 'khong-mau'], ['C3H7Br', '', '2-bromopropane', 'isopropyl bromua', 'l', 'khong-mau'],
  ['C4H9Cl', '', '2-chlorobutane', 'sec-butyl clorua', 'l', 'khong-mau'], ['C4H9Br', '', '2-bromobutane', 'sec-butyl bromua', 'l', 'khong-mau'], ['C2H4Br2', '', '1,2-dibromoethane', 'etylen bromua', 'l', 'khong-mau', undefined, 'CH2Br–CH2Br'], ['C2H4Cl2', '', '1,2-dichloroethane', 'etylen clorua', 'l', 'khong-mau', undefined, 'CH2Cl–CH2Cl'],
  ['C3H6Br2', '', '1,2-dibromopropane', 'propylen bromua', 'l', 'khong-mau'], ['C3H6Cl2', '', '1,2-dichloropropane', 'propylen clorua', 'l', 'khong-mau'], ['C2H2Br4', '', '1,1,2,2-tetrabromoethane', 'tetrabrometan', 'l', 'khong-mau', undefined, 'CHBr2–CHBr2'], ['C2H3Cl', '', 'vinyl chloride', 'vinyl clorua', 'k', 'khong-mau', 'độc', 'CH2=CHCl'],
  ['C8H8Br2', '', '(1,2-dibromoethyl)benzene', 'styren đibromua', 'r', 'trang'], ['C6H5Cl', '', 'chlorobenzene', 'clobenzen', 'l', 'khong-mau'], ['C6H5Br', '', 'bromobenzene', 'brombenzen', 'l', 'khong-mau'], ['C6H4BrCH3', '', 'bromotoluene', 'bromtoluen', 'l', 'khong-mau', 'hỗn hợp đồng phân ortho và para'],
  ['C6H5NO2', '', 'nitrobenzene', 'nitrobenzen', 'l', 'vang-nhat', 'sánh, mùi hạnh nhân, độc'],
])
them('hidrocacbon', false, [
  ['C6H12', '', 'cyclohexane', 'xiclohexan', 'l', 'khong-mau'], ['C6H5C2H5', '', 'ethylbenzene', 'etylbenzen', 'l', 'khong-mau'], ['C2Ag2', '', 'silver acetylide', 'bạc axetilua', 'r', 'vang-nhat', undefined, 'AgC≡CAg'],
  ['(C2H4)n', '', 'polyethylene (PE)', 'polietilen, nhựa PE', 'r', 'trang', 'nhựa làm túi, chai'], ['(C3H6)n', '', 'polypropylene (PP)', 'polipropilen, nhựa PP', 'r', 'trang', 'nhựa làm hộp, dây'], ['(C8H8)n', '', 'polystyrene (PS)', 'polistiren, nhựa PS', 'r', 'trang', 'nhựa làm hộp xốp'],
])
them('ancol', false, [
  ['C3H6(OH)2', '', 'propane-1,2-diol', 'propilen glicol', 'dd', 'khong-mau'], ['(CH3)2CHOH', '', 'propan-2-ol', 'rượu isopropylic', 'l', 'khong-mau'], ['C6H14O6', '', 'sorbitol', 'sobitol', 'dd', 'khong-mau', 'vị ngọt'],
  ['CH3ONa', '', 'sodium methoxide', 'natri metylat', 'dd', 'khong-mau'], ['CH3OK', '', 'potassium methoxide', 'kali metylat', 'dd', 'khong-mau'], ['C2H5ONa', '', 'sodium ethoxide', 'natri etylat', 'dd', 'khong-mau'], ['C2H5OK', '', 'potassium ethoxide', 'kali etylat', 'dd', 'khong-mau'],
  ['C2H4(ONa)2', '', 'disodium ethylene glycolate', 'natri glicolat', 'r', 'trang'], ['C2H4(OK)2', '', 'dipotassium ethylene glycolate', 'kali glicolat', 'r', 'trang'], ['C3H5(ONa)3', '', 'sodium glycerolate', 'natri glixerat', 'r', 'trang'], ['C3H5(OK)3', '', 'potassium glycerolate', 'kali glixerat', 'r', 'trang'],
  ['C6H5OK', '', 'potassium phenolate', 'kali phenolat', 'dd', 'khong-mau'], ['C6H2Br3OH', '', '2,4,6-tribromophenol', '2,4,6-tribromphenol', 'r', 'trang'],
  ['[C3H5(OH)2O]2Cu', '', 'phức đồng – glycerol', 'đồng(II) glixerat', 'dd', 'xanh-tham'], ['[C2H4(OH)O]2Cu', '', 'phức đồng – ethylene glycol', 'đồng(II) glicolat', 'dd', 'xanh-tham'],
])
them('axit', false, [['C6H5COOK', '', 'potassium benzoate', 'kali benzoat', 'dd', 'khong-mau']])
them('gluxit', false, [
  ['(C6H11O6)2Cu', '', 'phức đồng – glucose', 'đồng(II) glucozat', 'dd', 'xanh-tham'], ['phuc-fructose', '(C6H11O6)2Cu', 'phức đồng – fructose', 'đồng(II) fructozat', 'dd', 'xanh-tham'], ['(C12H21O11)2Cu', '', 'phức đồng – saccharose', 'đồng(II) saccarat', 'dd', 'xanh-tham'], ['phuc-maltose', '(C12H21O11)2Cu', 'phức đồng – maltose', 'đồng(II) mantozat', 'dd', 'xanh-tham'],
  ['C6H11O7NH4', '', 'ammonium gluconate', 'amoni gluconat', 'dd', 'khong-mau'], ['C6H11O7Na', '', 'sodium gluconate', 'natri gluconat', 'dd', 'khong-mau'], ['C6H12O7', '', 'gluconic acid', 'axit gluconic', 'dd', 'khong-mau'],
  ['mau-tinh-bot', 'Hợp chất màu xanh tím', 'tinh bột giữ iodine trong vòng xoắn', '', 'r', 'xanh-tham'], ['oxh-maltose', 'Sản phẩm oxi hóa của maltose', 'muối của một acid hữu cơ', '', 'dd', 'khong-mau'],
])
them('amin', false, [
  ...([['CH3NH3', 'methylammonium', 'metylamoni'], ['C2H5NH3', 'ethylammonium', 'etylamoni']] as const).flatMap(([g, t, cu]): Dong[] => [[`${g}Cl`, '', `${t} chloride`, `${cu} clorua`, 'dd', 'khong-mau'], [`${g}Br`, '', `${t} bromide`, `${cu} bromua`, 'dd', 'khong-mau'], [`${g}NO3`, '', `${t} nitrate`, `${cu} nitrat`, 'dd', 'khong-mau'], [`(${g})2SO4`, '', `${t} sulfate`, `${cu} sunfat`, 'dd', 'khong-mau']]),
  ['C6H5NH3Cl', '', 'anilinium chloride', 'phenylamoni clorua', 'dd', 'khong-mau'], ['C6H2Br3NH2', '', '2,4,6-tribromoaniline', '2,4,6-tribromanilin', 'r', 'trang'],
  ['ClH3NCH2COOH', '', 'glycine hydrochloride', 'muối của glyxin với HCl', 'dd', 'khong-mau'], ['CH3CH(NH3Cl)COOH', '', 'alanine hydrochloride', 'muối của alanin với HCl', 'dd', 'khong-mau'],
  ['H2NCH2COONa', '', 'sodium glycinate', 'natri glyxinat', 'dd', 'khong-mau'], ['H2NCH2COOK', '', 'potassium glycinate', 'kali glyxinat', 'dd', 'khong-mau'], ['CH3CH(NH2)COONa', '', 'sodium alaninate', 'natri alaninat', 'dd', 'khong-mau'], ['CH3CH(NH2)COOK', '', 'potassium alaninate', 'kali alaninat', 'dd', 'khong-mau'],
  ['mau-biuret', 'Hợp chất màu tím', 'phức của protein với ion đồng(II)', '', 'dd', 'tim'], ['protein-vang', 'Protein màu vàng', 'protein đã gắn nhóm –NO₂', '', 'r', 'vang'], ['protein-dong', 'Protein đông tụ', 'lòng trắng trứng đã đông lại', '', 'r', 'trang'],
])
export const CHAT_HUU_CO: readonly Chat[] = ds
/** Chất không có công thức phân tử xác định, chỉ viết tên. */
export const KHONG_CONG_THUC = ['protein', 'mau-tinh-bot', 'oxh-maltose', 'mau-biuret', 'protein-vang', 'protein-dong', 'men-ruou', 'men-giam', 'phuc-phenol']
