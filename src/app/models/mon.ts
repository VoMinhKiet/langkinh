// Model: danh sách môn học và thứ tự hiển thị. Thuần TS.
import type { MonHoc } from '../../engine/models/types.ts'

/** Thứ tự các môn ở trang chủ. */
export const THU_TU_MON: readonly MonHoc[] = ['vatly', 'hoahoc', 'sinhhoc', 'toan', 'tin']

export const TEN_MON: Record<MonHoc, string> = {
  vatly: 'Vật lý',
  hoahoc: 'Hóa học',
  sinhhoc: 'Sinh học',
  toan: 'Toán',
  tin: 'Tin học',
}

/** Tên gọi tắt, dùng ở nhãn hẹp trên thẻ bài. */
export const TEN_MON_NGAN: Record<MonHoc, string> = { vatly: 'Lý', hoahoc: 'Hóa', sinhhoc: 'Sinh', toan: 'Toán', tin: 'Tin' }
