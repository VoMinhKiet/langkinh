// Model: danh sách chất trong chương trình KHTN 8–9 và Hóa học 10–12. File này ghi các chất vô cơ; chất hữu cơ ở chatHuuCo.ts. Tên theo danh pháp mới, `tenCu` để tìm theo tên quen dùng.
// Màu và thể theo SGK và tài liệu nhận biết chất.
import { CHAT_HUU_CO } from './chatHuuCo.ts'
import { ANION, CATION, congThucIon, mucTan, type Anion, type Cation } from './ion.ts'
import type { Mau } from './mau.ts'

export type The = 'r' | 'l' | 'k' | 'dd'
export type Loai = 'kim-loai' | 'phi-kim' | 'oxide-base' | 'oxide-acid' | 'oxide-luong-tinh' | 'oxide-khac' | 'acid' | 'base' | 'muoi' | 'huu-co' | 'khac'
export type NhomHC = 'hidrocacbon' | 'dan-xuat' | 'ancol' | 'andehit' | 'axit' | 'este' | 'muoi' | 'gluxit' | 'amin'
export interface Chat {
  id: string
  ct: string
  ten: string
  tenCu: string
  loai: Loai
  the: The
  /** Màu ở thể ghi trong `the`. */
  mau: Mau
  /** Màu khi là chất rắn khô, nếu bình thường dùng ở dạng dung dịch. */
  mauRan: Mau
  /** Vài chữ tả thêm, hiện cạnh thể và màu. */
  ta?: string
  cation?: Cation
  anion?: Anion
  /** Riêng cho chất hữu cơ: nhóm chất và công thức cấu tạo thu gọn. */
  nhom?: NhomHC
  cauTao?: string
  /** Có trong tủ hóa chất để người dùng chọn không, hay chỉ xuất hiện làm sản phẩm. */
  chon: boolean
}

export const TEN_THE: Record<The, string> = { r: 'chất rắn', l: 'chất lỏng', k: 'chất khí', dd: 'dung dịch' }
export const TEN_LOAI: Record<Loai, string> = {
  'kim-loai': 'Kim loại', 'phi-kim': 'Phi kim', 'oxide-base': 'Oxide base', 'oxide-acid': 'Oxide acid', 'oxide-luong-tinh': 'Oxide lưỡng tính',
  'oxide-khac': 'Oxide khác', acid: 'Acid', base: 'Base', muoi: 'Muối', 'huu-co': 'Chất hữu cơ', khac: 'Nước và chất khác',
}

const ds: Chat[] = []
type Dong = [ct: string, ten: string, tenCu: string, the: The, mau: Mau, ta?: string]
const them = (loai: Loai, chon: boolean, dong: Dong[]) => {
  for (const [ct, ten, tenCu, the, mau, ta] of dong) ds.push({ id: ct, ct, ten, tenCu, loai, the, mau, mauRan: the === 'dd' ? 'trang' : mau, ta, chon })
}

them('kim-loai', true, [
  ['Li', 'lithium', 'liti', 'r', 'trang-bac', 'mềm, giữ trong dầu'], ['K', 'potassium', 'kali', 'r', 'trang-bac', 'mềm, giữ trong dầu'],
  ['Ba', 'barium', 'bari', 'r', 'trang-bac', 'giữ trong dầu'], ['Ca', 'calcium', 'canxi', 'r', 'trang-bac'], ['Na', 'sodium', 'natri', 'r', 'trang-bac', 'mềm, giữ trong dầu'],
  ['Mg', 'magnesium', 'magie', 'r', 'trang-bac'], ['Al', 'aluminium', 'nhôm', 'r', 'trang-bac'], ['Zn', 'zinc', 'kẽm', 'r', 'xam'], ['Fe', 'iron', 'sắt', 'r', 'xam'],
  ['Ni', 'nickel', 'niken', 'r', 'trang-bac'], ['Pb', 'lead', 'chì', 'r', 'xam', 'mềm, nặng, độc'], ['Cu', 'copper', 'đồng', 'r', 'do-dong'],
  ['Mn', 'manganese', 'mangan', 'r', 'xam', 'cứng, giòn'], ['Cr', 'chromium', 'crom', 'r', 'trang-bac', 'cứng nhất trong các kim loại'], ['Sn', 'tin', 'thiếc', 'r', 'trang-bac', 'mềm, dễ nóng chảy'],
  ['Hg', 'mercury', 'thủy ngân', 'l', 'trang-bac', 'kim loại lỏng, hơi rất độc'], ['Ag', 'silver', 'bạc', 'r', 'trang-bac'], ['Pt', 'platinum', 'bạch kim, platin', 'r', 'trang-bac'], ['Au', 'gold', 'vàng', 'r', 'vang-kim'],
])
them('phi-kim', true, [
  ['H2', 'hydrogen', 'hiđro', 'k', 'khong-mau', 'nhẹ nhất'], ['C', 'carbon', 'cacbon, than', 'r', 'den', 'than'], ['Si', 'silicon', 'silic', 'r', 'xam'],
  ['N2', 'nitrogen', 'nitơ', 'k', 'khong-mau'], ['P', 'phosphorus', 'photpho', 'r', 'do-nau', 'phosphorus đỏ'], ['O2', 'oxygen', 'oxi', 'k', 'khong-mau'], ['O3', 'ozone', 'ozon', 'k', 'xanh-nhat', 'mùi đặc trưng'],
  ['S', 'sulfur', 'lưu huỳnh', 'r', 'vang'], ['F2', 'fluorine', 'flo', 'k', 'vang-luc', 'rất độc'], ['Cl2', 'chlorine', 'clo', 'k', 'vang-luc', 'mùi xốc, độc'],
  ['Br2', 'bromine', 'brom', 'l', 'nau-do', 'dễ bay hơi, độc'], ['I2', 'iodine', 'iot', 'r', 'tim-den', 'thăng hoa thành hơi tím'],
])
them('oxide-base', true, [
  ['Li2O', 'lithium oxide', 'liti oxit', 'r', 'trang'], ['Na2O', 'sodium oxide', 'natri oxit', 'r', 'trang'], ['K2O', 'potassium oxide', 'kali oxit', 'r', 'trang'], ['BaO', 'barium oxide', 'bari oxit', 'r', 'trang'],
  ['CaO', 'calcium oxide', 'canxi oxit, vôi sống', 'r', 'trang', 'vôi sống'], ['MgO', 'magnesium oxide', 'magie oxit', 'r', 'trang'],
  ['FeO', 'iron(II) oxide', 'sắt(II) oxit', 'r', 'den'], ['Fe2O3', 'iron(III) oxide', 'sắt(III) oxit', 'r', 'do-nau'], ['Fe3O4', 'iron(II, III) oxide', 'oxit sắt từ', 'r', 'den', 'bị nam châm hút'],
  ['NiO', 'nickel(II) oxide', 'niken oxit', 'r', 'luc'], ['PbO', 'lead(II) oxide', 'chì(II) oxit', 'r', 'vang'], ['CuO', 'copper(II) oxide', 'đồng(II) oxit', 'r', 'den'],
  ['HgO', 'mercury(II) oxide', 'thủy ngân(II) oxit', 'r', 'do-cam', 'độc'], ['Ag2O', 'silver oxide', 'bạc oxit', 'r', 'nau-den'],
])
them('oxide-luong-tinh', true, [['Al2O3', 'aluminium oxide', 'nhôm oxit', 'r', 'trang'], ['ZnO', 'zinc oxide', 'kẽm oxit', 'r', 'trang'], ['Cr2O3', 'chromium(III) oxide', 'crom(III) oxit', 'r', 'luc', 'rất bền, dùng làm bột màu'], ['SnO2', 'tin(IV) oxide', 'thiếc(IV) oxit, quặng thiếc', 'r', 'trang', 'có trong quặng thiếc']])
them('oxide-acid', true, [
  ['CO2', 'carbon dioxide', 'cacbon đioxit, khí cacbonic', 'k', 'khong-mau'], ['SO2', 'sulfur dioxide', 'lưu huỳnh đioxit, khí sunfurơ', 'k', 'khong-mau', 'mùi hắc, độc'],
  ['SO3', 'sulfur trioxide', 'lưu huỳnh trioxit', 'l', 'khong-mau', 'hút nước rất mạnh'], ['NO2', 'nitrogen dioxide', 'nitơ đioxit', 'k', 'nau-do', 'mùi hắc, độc'],
  ['N2O5', 'dinitrogen pentoxide', 'đinitơ pentaoxit', 'r', 'trang'], ['P2O5', 'diphosphorus pentoxide', 'điphotpho pentaoxit', 'r', 'trang', 'hút nước mạnh'], ['SiO2', 'silicon dioxide', 'silic đioxit, cát, thạch anh', 'r', 'trang', 'cát, thạch anh'], ['CrO3', 'chromium(VI) oxide', 'crom(VI) oxit', 'r', 'do-tham', 'oxi hóa rất mạnh, độc'],
])
them('oxide-khac', true, [
  ['CO', 'carbon monoxide', 'cacbon oxit', 'k', 'khong-mau', 'không mùi, rất độc'], ['NO', 'nitrogen monoxide', 'nitơ oxit', 'k', 'khong-mau', 'độc'], ['MnO2', 'manganese dioxide', 'mangan đioxit', 'r', 'nau-den'],
])
them('khac', true, [['H2O', 'nước', 'nước, water', 'l', 'khong-mau'], ['H2O2', 'hydrogen peroxide', 'oxi già, hiđro peoxit', 'dd', 'khong-mau', 'nước oxy già']])
them('acid', true, [
  ['HCl', 'hydrochloric acid', 'axit clohiđric', 'dd', 'khong-mau'], ['HBr', 'hydrobromic acid', 'axit bromhiđric', 'dd', 'khong-mau'], ['HI', 'hydroiodic acid', 'axit iothiđric', 'dd', 'khong-mau'],
  ['HF', 'hydrofluoric acid', 'axit flohiđric', 'dd', 'khong-mau', 'ăn mòn thủy tinh, rất độc'], ['H2S', 'hydrogen sulfide', 'hiđro sunfua, axit sunfuhiđric', 'k', 'khong-mau', 'mùi trứng thối, rất độc'],
  ['H3PO4', 'phosphoric acid', 'axit photphoric', 'dd', 'khong-mau'],
])
const acidHai = (ct: string, ten: string, tenCu: string) => {
  ds.push({ id: ct, ct, ten: `${ten} loãng`, tenCu: `${tenCu} loãng`, loai: 'acid', the: 'dd', mau: 'khong-mau', mauRan: 'trang', chon: true })
  ds.push({ id: `${ct}-dac`, ct, ten: `${ten} đặc`, tenCu: `${tenCu} đặc`, loai: 'acid', the: 'dd', mau: 'khong-mau', mauRan: 'trang', ta: 'đặc, gây bỏng nặng', chon: true })
}
acidHai('H2SO4', 'sulfuric acid', 'axit sunfuric')
acidHai('HNO3', 'nitric acid', 'axit nitric')
them('base', true, [['NH3', 'ammonia', 'amoniac', 'k', 'khong-mau', 'mùi khai, tan rất nhiều trong nước']])

// ---- Hợp chất ion: công thức, tên và thể suy ra từ ion và bảng tính tan ----
/** Màu của chất rắn hoặc kết tủa; không ghi thì là màu trắng. */
const MAU_RAN: Record<string, Mau> = {
  'Fe(OH)2': 'trang-xanh', 'Fe(OH)3': 'nau-do', 'Cu(OH)2': 'xanh-lam', 'Ni(OH)2': 'luc', AgBr: 'vang-nhat', AgI: 'vang', PbI2: 'vang', Ag3PO4: 'vang', Ag2S: 'den', CuS: 'den', PbS: 'den', FeS: 'den', NiS: 'den', HgS: 'den', HgI2: 'do-cam',
  FeCl2: 'luc-nhat', FeSO4: 'luc-nhat', 'Fe(NO3)2': 'luc-nhat', FeCl3: 'nau-den', FeBr3: 'nau-den', 'Fe(NO3)3': 'vang-nau', 'Fe2(SO4)3': 'vang-nau', FeBr2: 'vang-nau', FeI2: 'nau-den', FeCO3: 'vang-nhat',
  'Cr(OH)3': 'luc', CrCl3: 'tim', 'Cr2(SO4)3': 'tim', 'Cr(NO3)3': 'tim', CrPO4: 'luc', MnS: 'hong', MnCO3: 'hong', MnCl2: 'hong', MnSO4: 'hong', 'Mn(NO3)2': 'hong', SnS: 'nau-den',
  CuCl2: 'vang-nau', CuBr2: 'den', 'Cu(NO3)2': 'xanh-lam', CuSO4: 'xanh-lam', NiCl2: 'luc', NiSO4: 'luc', 'Ni(NO3)2': 'luc', NiCO3: 'luc', FePO4: 'vang-nhat', 'Cu3(PO4)2': 'xanh-lam', 'Fe3(PO4)2': 'trang-xanh', 'Ni3(PO4)2': 'luc', Ag2CO3: 'vang-nhat',
}
const TA_ION: Record<string, [ta: string, tenThem?: string]> = {
  NaOH: ['xút ăn da', 'xút, sút'], 'Ca(OH)2': ['nước vôi trong', 'nước vôi trong, vôi tôi'], NaCl: ['muối ăn', 'muối ăn'], NaHCO3: ['baking soda', 'thuốc muối, bột nở'], Na2CO3: ['soda', 'soda, xô đa'],
  CaCO3: ['đá vôi', 'đá vôi, đá phấn, vỏ trứng'], CaSO4: ['thạch cao', 'thạch cao'], NH4Cl: ['', 'đạm clorua'], NH4NO3: ['', 'phân đạm'], KNO3: ['', 'diêm tiêu'], BaSO4: ['không tan cả trong acid'], 'Ca3(PO4)2': ['quặng phosphorite', 'photphorit'],
}
const MUOI_CHON: Partial<Record<Cation, string>> = {
  Na: 'OH Cl Br I NO3 SO4 CO3 HCO3 SO3 S PO4 SiO3', K: 'OH Cl Br I NO3 SO4 CO3 HCO3 SO3 S PO4', NH4: 'Cl NO3 SO4 CO3 HCO3', Mg: 'OH Cl NO3 SO4 CO3', Ca: 'OH Cl NO3 SO4 CO3 HCO3 SO3 PO4', Ba: 'OH Cl NO3 SO4 CO3 HCO3 SO3',
  Mn: 'OH Cl NO3 SO4', Cr3: 'OH Cl NO3 SO4', Sn: 'OH Cl',
  Al: 'OH Cl NO3 SO4', Zn: 'OH Cl NO3 SO4 CO3 S', Fe2: 'OH Cl NO3 SO4 CO3 S', Fe3: 'OH Cl NO3 SO4', Ni: 'OH Cl NO3 SO4', Cu: 'OH Cl NO3 SO4 S', Pb: 'NO3 Cl I SO4 S CO3', Ag: 'NO3 Cl Br I PO4 CO3 S',
}
for (const c of Object.keys(CATION) as Cation[]) for (const a of Object.keys(ANION) as Anion[]) {
  const tan = mucTan(c, a), ct = congThucIon(c, a), chon = (MUOI_CHON[c] ?? '').split(' ').includes(a)
  // hợp chất không bền trong nước vẫn có ở dạng rắn khi điều chế khô (Al2S3, CaS, MgS...)
  const khoDuoc = tan === 'R' && ['S', 'I'].includes(a) && !['Cu', 'Fe3'].includes(c)
  if (!chon && (tan === '?' || (tan === 'R' && !khoDuoc)) && a !== 'F' && !(c === 'Ca' && a === 'SiO3')) continue
  const the: The = tan === 'T' || (tan === 'I' && a === 'OH') || (chon && tan === 'R') ? 'dd' : 'r', mauRan = MAU_RAN[ct] ?? 'trang'
  const ta = TA_ION[ct]
  ds.push({
    id: ct, ct, ten: `${CATION[c].ten} ${ANION[a].ten}`, tenCu: `${CATION[c].tenCu} ${ANION[a].tenCu}${ta?.[1] ? `, ${ta[1]}` : ''}`, loai: a === 'OH' ? 'base' : 'muoi',
    the, mau: the === 'dd' ? ((CATION[c] as { mau?: Mau }).mau ?? 'khong-mau') : mauRan, mauRan, ta: ta?.[0] || undefined, cation: c, anion: a, chon,
  })
}
them('muoi', true, [
  ['FeS2', 'iron(II) disulfide', 'quặng pirit sắt', 'r', 'vang', 'quặng pyrite'], ['KMnO4', 'potassium permanganate', 'kali pemanganat, thuốc tím', 'dd', 'tim', 'thuốc tím'],
  ['K2Cr2O7', 'potassium dichromate', 'kali đicromat', 'dd', 'cam', 'oxi hóa mạnh, độc'], ['K2CrO4', 'potassium chromate', 'kali cromat', 'dd', 'vang', 'độc'], ['(NH4)2Cr2O7', 'ammonium dichromate', 'amoni đicromat', 'dd', 'cam', 'độc'],
  ['CaOCl2', 'clorua vôi', 'clorua vôi', 'r', 'trang', 'chất tẩy trắng, khử trùng'],
  ['KClO3', 'potassium chlorate', 'kali clorat', 'dd', 'khong-mau'], ['NaClO', 'sodium hypochlorite', 'natri hipoclorit, nước tẩy, javen', 'dd', 'khong-mau', 'có trong nước tẩy Javel'],
])
for (const [id, mau] of [['KMnO4', 'tim-den'], ['K2Cr2O7', 'cam'], ['K2CrO4', 'vang'], ['(NH4)2Cr2O7', 'cam']] as const) ds.find((c) => c.id === id)!.mauRan = mau
// Đất đèn và nhôm carbide: gặp nước cho khí acetylene và methane
them('khac', true, [['CaC2', 'calcium carbide', 'canxi cacbua, đất đèn', 'r', 'xam', 'đất đèn'], ['Al4C3', 'aluminium carbide', 'nhôm cacbua', 'r', 'vang']])

// Thuốc thử và men dùng cho phần hữu cơ
them('khac', true, [
  ['[Ag(NH3)2]OH', 'thuốc thử Tollens', 'thuốc thử Tollens, AgNO3 trong NH3, bạc amoniac', 'dd', 'khong-mau', 'silver nitrate pha trong ammonia'],
  ['men-ruou', 'men rượu', 'men rượu, nấm men', 'r', 'trang-duc', 'chứa enzyme lên men đường'], ['men-giam', 'men giấm', 'men giấm, con giấm', 'r', 'trang-duc', 'chứa vi khuẩn lên men giấm'],
])
ds.find((c) => c.id === 'men-ruou')!.ct = 'Men rượu'
ds.find((c) => c.id === 'men-giam')!.ct = 'Men giấm'
ds.push(...CHAT_HUU_CO)

// ---- Chất chỉ gặp ở phía sản phẩm ----
them('muoi', false, [
  ['KClO', 'potassium hypochlorite', 'kali hipoclorit', 'dd', 'khong-mau'], ['NaClO3', 'sodium chlorate', 'natri clorat', 'dd', 'khong-mau'], ['NaBrO', 'sodium hypobromite', 'natri hipobromit', 'dd', 'khong-mau'], ['KBrO', 'potassium hypobromite', 'kali hipobromit', 'dd', 'khong-mau'],
  ['Na2CrO4', 'sodium chromate', 'natri cromat', 'dd', 'vang'], ['BaCrO4', 'barium chromate', 'bari cromat', 'r', 'vang'], ['PbCrO4', 'lead(II) chromate', 'chì(II) cromat', 'r', 'vang'], ['Ag2CrO4', 'silver chromate', 'bạc cromat', 'r', 'do-gach'], ['Cr2S3', 'chromium(III) sulfide', 'crom(III) sunfua', 'r', 'nau-den'],
  ['NaNO2', 'sodium nitrite', 'natri nitrit', 'dd', 'khong-mau'], ['KNO2', 'potassium nitrite', 'kali nitrit', 'dd', 'khong-mau'],
  ['NaHSO4', 'sodium hydrogensulfate', 'natri hiđrosunfat', 'dd', 'khong-mau'], ['NaHSO3', 'sodium hydrogensulfite', 'natri hiđrosunfit', 'dd', 'khong-mau'], ['KHSO3', 'potassium hydrogensulfite', 'kali hiđrosunfit', 'dd', 'khong-mau'], ['Ca(HSO3)2', 'calcium hydrogensulfite', 'canxi hiđrosunfit', 'dd', 'khong-mau'], ['Ba(HSO3)2', 'barium hydrogensulfite', 'bari hiđrosunfit', 'dd', 'khong-mau'],
  ['NaHS', 'sodium hydrogensulfide', 'natri hiđrosunfua', 'dd', 'khong-mau'], ['KHS', 'potassium hydrogensulfide', 'kali hiđrosunfua', 'dd', 'khong-mau'], ['K2MnO4', 'potassium manganate', 'kali manganat', 'r', 'luc'],
  ['Cu2(OH)2CO3', 'copper(II) hydroxide carbonate', 'đồng cacbonat bazơ', 'r', 'luc'], ['CuI', 'copper(I) iodide', 'đồng(I) iotua', 'r', 'trang'],
  ['Cu2S', 'copper(I) sulfide', 'đồng(I) sunfua', 'r', 'den'], ['Ca(H2PO4)2', 'calcium dihydrogenphosphate', 'canxi đihiđrophotphat, supephotphat kép', 'dd', 'khong-mau'],
  ['HgSO4', 'mercury(II) sulfate', 'thủy ngân(II) sunfat', 'r', 'trang'],
  ['[Cu(NH3)4](OH)2', 'phức đồng – ammonia', 'phức đồng amoniac', 'dd', 'xanh-tham'], ['[Ag(NH3)2]Cl', 'phức bạc – ammonia', 'phức bạc amoniac', 'dd', 'khong-mau'],
])
/** Phức hydroxo của hydroxide lưỡng tính, cho mọi kiềm. Ion có điện tích −1 (Al, Cr) hoặc −2 (Zn, Sn). */
export const phucHydroxo = (kl: string, kiem: Cation): string => {
  const [M, am] = kl === 'Cr3' ? ['Cr', 1] : kl === 'Al' ? ['Al', 1] : [kl, 2], duong = CATION[kiem].dt, i = `[${M}(OH)4]`
  return duong === am ? kiem + i : duong < am ? `${kiem}2${i}` : `${kiem}${i}2`
}
for (const [kl, goc, cu, mau] of [['Al', 'aluminate', 'aluminat', 'khong-mau'], ['Zn', 'zincate', 'zincat', 'khong-mau'], ['Cr3', 'chromate(III)', 'cromit', 'luc'], ['Sn', 'stannate(II)', 'stanit', 'khong-mau']] as const)
  for (const k of ['Li', 'Na', 'K', 'Ba', 'Ca'] as const) them('muoi', false, [[phucHydroxo(kl, k), `${CATION[k].ten} tetrahydroxo${goc}`, `${CATION[k].tenCu} ${cu}`, 'dd', mau]])
them('acid', false, [['H2CrO4', 'chromic acid', 'axit cromic', 'dd', 'vang', 'kém bền'], ['HClO', 'hypochlorous acid', 'axit hipoclorơ', 'dd', 'khong-mau', 'tẩy màu, diệt khuẩn'], ['HBrO', 'hypobromous acid', 'axit hipobromơ', 'dd', 'khong-mau'], ['H2CO3', 'carbonic acid', 'axit cacbonic', 'dd', 'khong-mau', 'kém bền'], ['H2SO3', 'sulfurous acid', 'axit sunfurơ', 'dd', 'khong-mau', 'kém bền'], ['H2SiO3', 'silicic acid', 'axit silixic', 'r', 'trang', 'dạng keo']])
them('oxide-base', false, [['Cu2O', 'copper(I) oxide', 'đồng(I) oxit', 'r', 'do-gach']])
them('khac', false, [
  ['phuc-phenol', 'phức của phenol với ion sắt(III)', '', 'dd', 'tim'],
  ['Na2O2', 'sodium peroxide', 'natri peoxit', 'r', 'vang-nhat'], ['KO2', 'potassium superoxide', 'kali supeoxit', 'r', 'vang'],
  ['MnO', 'manganese(II) oxide', 'mangan(II) oxit', 'r', 'luc'], ['MnO(OH)', 'manganese(III) oxide hydroxide', 'mangan(III) hiđroxit', 'r', 'nau-den'], ['SnCl4', 'tin(IV) chloride', 'thiếc(IV) clorua', 'l', 'khong-mau', 'bốc khói trong không khí ẩm'],
  ['N2O', 'dinitrogen monoxide', 'đinitơ oxit, khí cười', 'k', 'khong-mau'], ['SiF4', 'silicon tetrafluoride', 'silic tetraflorua', 'k', 'khong-mau'], ['PCl5', 'phosphorus pentachloride', 'photpho pentaclorua', 'r', 'vang-nhat'], ['SF6', 'sulfur hexafluoride', 'lưu huỳnh hexaflorua', 'k', 'khong-mau'], ['CS2', 'carbon disulfide', 'cacbon đisunfua', 'l', 'khong-mau'], ['SiC', 'silicon carbide', 'silic cacbua', 'r', 'den'],
  ['LiH', 'lithium hydride', 'liti hiđrua', 'r', 'trang'], ['NaH', 'sodium hydride', 'natri hiđrua', 'r', 'trang'], ['KH', 'potassium hydride', 'kali hiđrua', 'r', 'trang'], ['CaH2', 'calcium hydride', 'canxi hiđrua', 'r', 'trang'], ['BaH2', 'barium hydride', 'bari hiđrua', 'r', 'trang'],
  ['Li3N', 'lithium nitride', 'liti nitrua', 'r', 'do-nau'], ['Mg3N2', 'magnesium nitride', 'magie nitrua', 'r', 'vang-luc'], ['Ca3N2', 'calcium nitride', 'canxi nitrua', 'r', 'do-nau'], ['AlN', 'aluminium nitride', 'nhôm nitrua', 'r', 'trang'],
  ['Ca3P2', 'calcium phosphide', 'canxi photphua', 'r', 'do-nau'], ['Zn3P2', 'zinc phosphide', 'kẽm photphua, thuốc chuột', 'r', 'xam'], ['Mg2Si', 'magnesium silicide', 'magie silixua', 'r', 'xam'],
])

ds.find((c) => c.id === 'phuc-phenol')!.ct = 'Phức màu tím'

export const CHAT: ReadonlyMap<string, Chat> = new Map(ds.map((c) => [c.id, c]))
/** Các chất trong tủ hóa chất. */
export const TU_HOA_CHAT: readonly Chat[] = ds.filter((c) => c.chon)
export function layChat(id: string): Chat {
  const c = CHAT.get(id)
  if (!c) throw new Error(`Chưa có chất ${id}`)
  return c
}
