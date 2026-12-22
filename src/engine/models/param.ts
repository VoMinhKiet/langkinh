// Quy tắc nhận giá trị tham số: khoảng của thanh trượt, khoảng được gõ tay, làm tròn và số chữ số hiển thị. Thuần TS.
import { decimalsOf, formatDecimal } from './decimal.ts'
import type { ParamDef } from './types.ts'

const DIGITS_NHAP = 2

/** Khoảng được phép gõ tay: `nhap` nếu bài cho gõ rộng hơn thanh trượt, không thì đúng bằng khoảng của thanh trượt. */
export const khoangNhap = (pd: ParamDef): { min: number; max: number } => pd.nhap ?? pd

/**
 * Đưa một giá trị bất kỳ về giá trị dùng được: kẹp vào khoảng cho phép rồi làm tròn.
 * Tham số gõ tự do thì giữ tới `nhap.digits` chữ số thập phân; tham số thường thì làm tròn về bước gần nhất (tính từ min),
 * để số trong ô nhập và vị trí thanh trượt luôn khớp nhau.
 */
export function chuanHoa(pd: ParamDef, value: number): number {
  const { min, max } = khoangNhap(pd)
  const kep = Math.min(max, Math.max(min, value))
  if (pd.nhap) return Number(kep.toFixed(pd.nhap.digits ?? DIGITS_NHAP))
  const tron = pd.step > 0 ? min + Math.round((kep - min) / pd.step) * pd.step : kep
  return Number(Math.min(max, Math.max(min, tron)).toFixed(6))
}

/** Số chữ số thập phân cần để viết đủ `value`, ít nhất bằng số chữ số của bước (bước 0,5: 3 → "3,0", 3,25 → "3,25"). */
export function chuSoHienThi(pd: ParamDef, value: number): number {
  const it = decimalsOf(pd.step)
  if (!pd.nhap) return it
  return Math.max(it, decimalsOf(Number(value.toFixed(pd.nhap.digits ?? DIGITS_NHAP))))
}

/** Lời nhắc khoảng gõ tay, chỉ khi khoảng đó rộng hơn thanh trượt. */
export function goiYNhap(pd: ParamDef): string {
  if (!pd.nhap || (pd.nhap.min >= pd.min && pd.nhap.max <= pd.max)) return ''
  const viet = (v: number) => formatDecimal(v).replace('-', '−')
  return `Gõ được từ ${viet(pd.nhap.min)} đến ${viet(pd.nhap.max)}`
}
