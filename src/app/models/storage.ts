// Model: đọc/ghi một tùy chọn vào localStorage một cách an toàn. Thuần TS, không React.
// localStorage có thể ném lỗi (chế độ riêng tư, bị chặn, hết dung lượng): khi đó đọc trả về giá trị mặc định,
// ghi bỏ qua (chỉ là không nhớ được lựa chọn), app vẫn chạy bình thường.

/** Cách đổi giá trị <-> chuỗi lưu. `parse` nhận null khi chưa lưu hoặc đọc lỗi, và phải trả về giá trị mặc định. */
export interface Codec<T> {
  parse: (raw: string | null) => T
  serialize: (value: T) => string
}

/** Một tùy chọn được nhớ: khóa lưu, cách mã hóa, và việc cần làm khi giá trị đổi (vd gắn class lên <html>). */
export interface Pref<T> {
  key: string
  codec: Codec<T>
  apply?: (value: T) => void
}

/** Giá trị đúng/sai, lưu '1'/'0'. Chuỗi lạ hoặc chưa lưu thì dùng `macDinh`. */
export function boolCodec(macDinh: boolean): Codec<boolean> {
  return {
    parse: (raw) => (raw === '1' ? true : raw === '0' ? false : macDinh),
    serialize: (value) => (value ? '1' : '0'),
  }
}

/** Một trong các giá trị cho trước. Chuỗi lạ hoặc chưa lưu thì dùng `macDinh`. */
export function enumCodec<T extends string>(cacGiaTri: readonly T[], macDinh: T): Codec<T> {
  return {
    parse: (raw) => cacGiaTri.find((v) => v === raw) ?? macDinh,
    serialize: (value) => value,
  }
}

export function loadPref<T>(pref: Pref<T>): T {
  let raw: string | null
  try {
    raw = localStorage.getItem(pref.key)
  } catch {
    raw = null
  }
  return pref.codec.parse(raw)
}

/** Xóa một khóa mà app không dùng nữa. */
export function boKhoa(khoa: string): void {
  try {
    localStorage.removeItem(khoa)
  } catch {
    // Không xóa được thì khóa cũ nằm yên đó, không ai đọc.
  }
}

export function savePref<T>(pref: Pref<T>, value: T): void {
  try {
    localStorage.setItem(pref.key, pref.codec.serialize(value))
  } catch {
    // Không ghi được thì thôi, lựa chọn vẫn có hiệu lực trong phiên này.
  }
}
