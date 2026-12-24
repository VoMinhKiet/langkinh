/** Bản build rút gọn #ffffff thành #fff; trả về đủ sáu chữ số để code vẽ tách kênh màu hay ghép độ trong không bị sai. */
export const duSauSo = (mau: string): string => (/^#[\da-f]{3}$/i.test(mau) ? mau.replace(/[\da-f]/gi, '$&$&') : mau)

/**
 * Đọc giá trị một biến CSS của giao diện hiện tại, để code vẽ canvas lấy màu mà không ghi mã màu cứng.
 * `name` có thể viết "vector-v" hoặc "--vector-v". Biến chưa khai báo thì trả về chuỗi rỗng.
 * Giá trị đã được trình duyệt thay `var(...)`, nên các biến alias (vd --fg = var(--text)) cũng trả về màu thật.
 * `el` là phần tử để đọc (mặc định `<html>`): một canvas có thể khai báo lại vài biến cho riêng nó,
 * vd cảnh sáng đặt trên nền bảng tối.
 */
export function readThemeColor(name: string, el: Element = document.documentElement): string {
  const prop = name.startsWith('--') ? name : `--${name}`
  return duSauSo(getComputedStyle(el).getPropertyValue(prop).trim())
}
