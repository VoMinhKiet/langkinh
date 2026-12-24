// Model: hai lựa chọn làm Lăng Kính ra dáng riêng của từng người: đồ Lăng đang mặc và màu tách ra từ lăng kính. Thuần TS.
// Cả hai chỉ gắn một thuộc tính lên <html>; hình và màu nằm trong Mascot.tsx và themes.css.
import type { Codec } from './storage.ts'

export type MonDo = 'nonLa' | 'cuNhan' | 'taiNghe' | 'kinh' | 'khan'
/** Chỗ mặc: mỗi chỗ chỉ mang được một món. */
type Cho = 'dau' | 'mat' | 'co'
export const TU_DO: readonly { id: MonDo; ten: string; cho: Cho }[] = [
  { id: 'nonLa', ten: 'Nón lá', cho: 'dau' },
  { id: 'cuNhan', ten: 'Mũ cử nhân', cho: 'dau' },
  { id: 'taiNghe', ten: 'Tai nghe', cho: 'dau' },
  { id: 'kinh', ten: 'Kính tròn', cho: 'mat' },
  { id: 'khan', ten: 'Khăn quàng đỏ', cho: 'co' },
]

/** Hai tầng kệ của tủ: đồ đội đầu ở trên, đồ còn lại ở dưới. */
export const KE_TU: readonly (typeof TU_DO)[] = [TU_DO.filter((m) => m.cho === 'dau'), TU_DO.filter((m) => m.cho !== 'dau')]

/** Bấm vào một món: đang mặc thì cởi ra, chưa mặc thì mặc vào và cất món cũ ở cùng chỗ. Luôn xếp theo thứ tự trong tủ. */
export function thayDo(dang: readonly MonDo[], mon: MonDo): MonDo[] {
  const cho = TU_DO.find((m) => m.id === mon)!.cho
  const mac = dang.includes(mon) ? dang.filter((m) => m !== mon) : [...dang.filter((m) => TU_DO.find((x) => x.id === m)!.cho !== cho), mon]
  return TU_DO.filter((m) => mac.includes(m.id)).map((m) => m.id)
}

/** Chuỗi lưu là các mã cách nhau bằng dấu cách. Mã lạ, hoặc hai món cùng chỗ, thì bỏ bớt. */
export const tuDoCodec: Codec<MonDo[]> = {
  parse: (raw) =>
    (raw ?? '').split(' ').reduce<MonDo[]>((mac, s) => {
      const mon = TU_DO.find((m) => m.id === s)?.id
      return mon && !mac.includes(mon) ? thayDo(mac, mon) : mac
    }, []),
  serialize: (v) => v.join(' '),
}

export type MauTia = 'goc' | 'do' | 'cam' | 'vang' | 'luc' | 'lam' | 'cham' | 'tim'
/** Thứ tự màu như khi ánh sáng trắng đi qua lăng kính. */
export const MAU_TIA: readonly { id: MauTia; ten: string }[] = [
  { id: 'goc', ten: 'Theo giao diện' },
  { id: 'do', ten: 'Đỏ' },
  { id: 'cam', ten: 'Cam' },
  { id: 'vang', ten: 'Vàng' },
  { id: 'luc', ten: 'Lục' },
  { id: 'lam', ten: 'Lam' },
  { id: 'cham', ten: 'Chàm' },
  { id: 'tim', ten: 'Tím' },
]
