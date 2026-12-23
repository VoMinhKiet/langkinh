// Model: chất trông ra sao khi đứng trên kệ (đựng trong gì, dạng gì) và có gì nguy hiểm. View chỉ việc vẽ theo.
// Cảnh báo theo nhóm nguy hại quen thuộc trên nhãn hóa chất (cháy, độc, ăn mòn, oxi hóa), chỉ ghi mức chính.
import type { Chat, The } from './chat.ts'
import type { Mau } from './mau.ts'

/** chai: chất lỏng, dung dịch. lo-bot, lo-tinh-the, lo-dau: lọ miệng rộng. binh-khi: bình kín. Còn lại: để trần trên khay. */
export type DangVat = 'chai' | 'lo-bot' | 'lo-tinh-the' | 'lo-dau' | 'binh-khi' | 'thoi' | 'day' | 'bang' | 'la' | 'dinh' | 'vien' | 'cuc'
export const TEN_DANG: Record<DangVat, string> = {
  chai: 'đựng trong chai', 'lo-bot': 'bột, đựng trong lọ', 'lo-tinh-the': 'tinh thể, đựng trong lọ', 'lo-dau': 'miếng nhỏ ngâm trong dầu', 'binh-khi': 'chứa trong bình kín',
  thoi: 'thỏi kim loại', day: 'cuộn dây', bang: 'dải băng mỏng cuộn lại', la: 'lá kim loại mỏng', dinh: 'đinh', vien: 'viên nhỏ', cuc: 'cục',
}
const DANG: Record<string, DangVat> = {
  Li: 'lo-dau', Na: 'lo-dau', K: 'lo-dau', Ba: 'lo-dau', Ca: 'cuc', Mg: 'bang', Al: 'la', Zn: 'vien', Fe: 'dinh', Ni: 'thoi', Pb: 'thoi', Cu: 'day', Mn: 'cuc', Cr: 'cuc', Sn: 'vien', Ag: 'thoi', Pt: 'day', Au: 'thoi',
  C: 'cuc', Si: 'cuc', S: 'lo-bot', I2: 'lo-tinh-the', CaO: 'cuc', CaCO3: 'cuc', FeS2: 'cuc', CaC2: 'cuc', CrO3: 'lo-tinh-the', C6H5OH: 'lo-tinh-the', C17H35COOH: 'cuc', '(C17H35COO)3C3H5': 'cuc',
}
export const dangVat = (c: Chat, the: The = c.the): DangVat => (the !== c.the ? undefined : DANG[c.id]) ?? (the === 'k' ? 'binh-khi' : the === 'r' ? 'lo-bot' : 'chai')

export type NguyHai = 'de-chay' | 'doc' | 'an-mon' | 'oxi-hoa'
export const TEN_NGUY_HAI: Record<NguyHai, string> = { 'de-chay': 'Dễ cháy', doc: 'Độc', 'an-mon': 'Ăn mòn', 'oxi-hoa': 'Oxi hóa mạnh' }
const tach = (s: string) => new Set(s.split(' '))
const NGUY: [NguyHai, Set<string>][] = [
  ['doc', tach('F2 Cl2 Br2 O3 CO NO NO2 SO2 H2S HF NH3 Hg HgO Pb PbO Pb(NO3)2 PbCl2 PbI2 PbSO4 PbCO3 PbS Ba(OH)2 BaCl2 Ba(NO3)2 BaCO3 NiO NiCl2 NiSO4 Ni(NO3)2 CrO3 K2Cr2O7 K2CrO4 (NH4)2Cr2O7 CH3OH C2H4(OH)2 C6H6 C6H5CH3 C8H8 C2H5Br C6H5OH HCHO C6H5NH2')],
  ['an-mon', tach('HCl HBr HI HF H2SO4 H2SO4-dac HNO3 HNO3-dac H3PO4 NaOH KOH Ca(OH)2 Ba(OH)2 CaO Li2O Na2O K2O BaO SO3 P2O5 N2O5 F2 Cl2 Br2 NH3 CrO3 H2O2 NaClO AgNO3 C6H5OH HCOOH Li Na K')],
  ['de-chay', tach('H2 CO H2S S P Li Na K Ba Ca Mg CaC2 Al4C3 CH4 C2H6 C3H8 C4H10 C2H4 C3H6 C2H2 C6H6 C6H5CH3 C8H8 CH3OH C2H5OH HCHO CH3CHO CH3COCH3 CH3COOC2H5 CH3COOCH3 CH3NH2 C2H5NH2')],
  ['oxi-hoa', tach('O2 O3 F2 Cl2 Br2 KMnO4 KClO3 KNO3 NaNO3 NH4NO3 Ba(NO3)2 Ca(NO3)2 AgNO3 HNO3 HNO3-dac H2O2 CrO3 K2Cr2O7 (NH4)2Cr2O7 N2O5 NaClO CaOCl2')],
]
export const nguyHai = (c: Chat): NguyHai[] => NGUY.filter(([, ds]) => ds.has(c.id)).map(([n]) => n)

/** Màu của phần chất nhìn thấy trong đồ đựng. */
export const mauVat = (c: Chat, the: The = c.the): Mau => (the === 'r' ? c.mauRan : c.mau)
