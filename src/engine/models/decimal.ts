// Số thập phân theo quy ước SGK Việt Nam: dấu phẩy ("9,8"). Thuần TS.

/** Số chữ số thập phân của một bước (step): 0.05 -> 2, 0.5 -> 1, 1 -> 0. */
export function decimalsOf(step: number): number {
  const s = String(step)
  const i = s.indexOf('.')
  return i < 0 ? 0 : s.length - i - 1
}

/**
 * Viết số với dấu phẩy, không có dấu phân cách hàng nghìn.
 * `fixed` = false: tối đa `digits` chữ số thập phân, bỏ số 0 thừa (2,5). `fixed` = true: luôn đủ `digits` chữ số (2,50), dùng cho ô nhập để 10 m hiện "10,0" khi bước là 0,5.
 */
export function formatDecimal(v: number, digits = 2, fixed = false): string {
  const rounded = Number(v.toFixed(digits))
  const s = fixed ? (rounded === 0 ? 0 : rounded).toFixed(digits) : String(rounded === 0 ? 0 : rounded)
  return s.replace('.', ',')
}

/** Đọc số người dùng gõ: nhận cả dấu phẩy lẫn dấu chấm ("9,8", "9.8", "-0,5", ",5"). Không hợp lệ (kể cả rỗng) thì trả NaN. */
export function parseDecimal(text: string): number {
  const t = text.trim().replace(/^[−–]/, '-') // nhận cả dấu trừ toán học (−) khi người dùng dán số từ công thức
  if (!/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(t)) return Number.NaN
  return Number(t.replace(',', '.'))
}
