// Model: lọ bí ẩn (rút sẵn một cặp chất đáng thử) và sổ khám phá (những phản ứng đã tự trộn ra). Thuần TS, không React.
import { TU_HOA_CHAT } from './chat.ts'
import { TEN_KIEU, type PhanUng } from './phanUng.ts'
import { traCuu } from './quyTac.ts'

/** Những gì đặt lên bàn: hai chất (hoặc một chất để đun riêng) và có đun nóng không. */
export interface Cap { a: string; b: string | null; dun: boolean }
const cap = (a: string, b: string | null, dun = false): Cap => ({ a, b, dun })

/** Các cặp của lọ bí ẩn: đủ kiểu hiện tượng, có cả một cặp không phản ứng để người học không đoán mò "có". */
export const BI_AN: readonly Cap[] = [
  cap('KI', 'Pb(NO3)2'), cap('CuSO4', 'NaOH'), cap('Fe', 'CuSO4'), cap('Cu', 'HNO3-dac'), cap('Na', 'H2O'), cap('Cu', 'AgNO3'),
  cap('CaCO3', 'HCl'), cap('CO2', 'Ca(OH)2'), cap('FeCl3', 'NaOH'), cap('NiCl2', 'NaOH'), cap('BaCl2', 'H2SO4'), cap('Cu', 'NaOH'),
  cap('Fe', 'O2', true), cap('Mg', 'O2', true), cap('KMnO4', null, true),
  cap('tinh-bot', 'I2'), cap('glucose', '[Ag(NH3)2]OH', true), cap('C2H4', 'Br2'), cap('C3H5(OH)3', 'Cu(OH)2'), cap('C2H5OH', 'CrO3'), cap('C6H5OH', 'Br2'), cap('CH3COOH', 'CaCO3'),
]
export const LOI_BI_AN = 'Lọ bí ẩn đưa ra cặp này. Trộn vào thì sao nhỉ?'

/** Khóa của một cặp trong sổ. Đổi chỗ hai chất vẫn là một phản ứng. */
export const khoaCap = (c: Cap): string => `${(c.b === null ? [c.a, ''] : [c.a, c.b].sort()).join('|')}|${c.dun ? 1 : 0}`

/** Rút một cặp khác cặp đang bày, ưu tiên cặp chưa có trong sổ. `ngau` là số ngẫu nhiên từ 0 tới dưới 1. */
export function rutBiAn(dangBay: Cap | null, so: readonly string[], ngau: number): Cap {
  const khac = BI_AN.filter((c) => !dangBay || khoaCap(c) !== khoaCap(dangBay))
  const moi = khac.filter((c) => !so.includes(khoaCap(c)))
  const ds = moi.length ? moi : khac
  return ds[Math.floor(ngau * ds.length)]
}

/** Ghi một cặp vào sổ nếu nó có phản ứng và chưa được ghi. Không đổi gì thì trả về null. */
export function ghiSo(so: readonly string[], c: Cap): string[] | null {
  const k = khoaCap(c)
  return so.includes(k) || traCuu(c.a, c.b, c.dun).loai !== 'co' ? null : [...so, k]
}

export interface TrangSo { ten: string; ds: { khoa: string; cap: Cap; pu: PhanUng }[] }
/** Mở sổ: các phản ứng đã ghi, xếp theo loại phản ứng. Dòng hỏng hoặc chất không còn trong tủ thì bỏ qua. */
export function moSo(so: readonly string[]): TrangSo[] {
  const trang = new Map<string, TrangSo>()
  for (const khoa of so) {
    const [a, b, dun] = khoa.split('|')
    if (![a, b].every((id, i) => (i === 1 && id === '') || TU_HOA_CHAT.some((c) => c.id === id))) continue
    const c = cap(a, b || null, dun === '1'), k = traCuu(c.a, c.b, c.dun)
    if (k.loai !== 'co') continue
    const pu = k.cac[0], ten = TEN_KIEU[pu.kieu], t = trang.get(ten) ?? { ten, ds: [] }
    t.ds.push({ khoa, cap: c, pu })
    trang.set(ten, t)
  }
  return [...trang.values()]
}
export const loiMoSo = (n: number): string => (n ? `Đã tự trộn ra ${n} phản ứng. Bấm một phản ứng để đặt lại lên bàn.` : 'Sổ còn trống. Trộn ra phản ứng đầu tiên thì nó nằm ở đây.')
