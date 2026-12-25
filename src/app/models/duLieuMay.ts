// Model: những gì app lưu trong localStorage của máy, và việc xóa chúng. Thuần TS, không React.
// Bảng KHOA_LUU cũng là nội dung hiện trên trang "Cookie và dữ liệu trên máy", nên thêm tùy chọn mới thì thêm vào đây.
import {
  applyPreferences,
  PREF_AUTOPLAY,
  PREF_BO_BAI,
  PREF_CON_TRO,
  PREF_DA_XONG,
  PREF_EFFECTS,
  PREF_INTRO_SEEN,
  PREF_LOP,
  PREF_LT_NHAP,
  PREF_LT_PHIM,
  PREF_LT_TIEN_DO,
  PREF_MAU_TIA,
  PREF_NOTICE_SEEN,
  PREF_PROJECTOR,
  PREF_SO_KHAM_PHA,
  PREF_SOUND,
  PREF_THEME,
  PREF_TOC_DO,
  PREF_TU_DO,
  PREF_VUA_XEM,
} from './preferences.ts'

/** Mọi khóa của app bắt đầu bằng tiền tố này. Trang khác dùng chung tên miền có khóa riêng, app không đụng tới. */
export const TIEN_TO_KHOA = 'langkinh.'

export interface KhoaLuu {
  khoa: string
  /** App nhớ điều gì, viết cho người dùng đọc. */
  noiDung: string
}

export const KHOA_LUU: readonly KhoaLuu[] = [
  { khoa: PREF_THEME.key, noiDung: 'Giao diện đang chọn: Sinh động hay Cổ điển' },
  { khoa: PREF_MAU_TIA.key, noiDung: 'Màu của tia sáng (màu nhấn của app)' },
  { khoa: PREF_TU_DO.key, noiDung: 'Lăng đang mặc món đồ nào' },
  { khoa: PREF_PROJECTOR.key, noiDung: 'Chế độ máy chiếu đang bật hay tắt' },
  { khoa: PREF_EFFECTS.key, noiDung: 'Hiệu ứng chuyển động đang bật hay tắt' },
  { khoa: PREF_AUTOPLAY.key, noiDung: 'Có tự chạy mô phỏng khi mở bài không' },
  { khoa: PREF_TOC_DO.key, noiDung: 'Tốc độ mô phỏng khi mở bài' },
  { khoa: PREF_CON_TRO.key, noiDung: 'Kiểu con trỏ trên hình khi giảng' },
  { khoa: PREF_SOUND.key, noiDung: 'Âm thanh hiệu ứng đang bật hay tắt' },
  { khoa: PREF_INTRO_SEEN.key, noiDung: 'Đã xem phần giới thiệu chưa' },
  { khoa: PREF_LOP.key, noiDung: 'Lớp đang chọn ở trang chủ' },
  { khoa: PREF_VUA_XEM.key, noiDung: 'Ba bài mở gần đây nhất' },
  { khoa: PREF_DA_XONG.key, noiDung: 'Những bài bạn đã đóng dấu "Đã xong"' },
  { khoa: PREF_BO_BAI.key, noiDung: 'Các bài đã ghim vào Bộ bài của tôi' },
  { khoa: PREF_SO_KHAM_PHA.key, noiDung: 'Các phản ứng đã trộn ra, để ghi vào Sổ khám phá' },
  { khoa: PREF_LT_TIEN_DO.key, noiDung: 'Góc lập trình: những câu bài tập bạn đã làm đúng' },
  { khoa: PREF_LT_NHAP.key, noiDung: 'Góc lập trình: đoạn code bạn đang viết dở' },
  { khoa: PREF_LT_PHIM.key, noiDung: 'Góc lập trình: dùng bàn phím code của app hay bàn phím của máy' },
  { khoa: PREF_NOTICE_SEEN.key, noiDung: 'Đã đóng thông báo về dữ liệu trên máy chưa' },
]

/** Các khóa của app đang có trên máy. Trình duyệt chặn localStorage thì ném lỗi, nơi gọi tự xử lý. */
function khoaDangCo(): string[] {
  const kq: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k?.startsWith(TIEN_TO_KHOA)) kq.push(k)
  }
  return kq
}

/** Kết quả xóa: số mục đã xóa, hoặc không xóa được vì trình duyệt chặn. */
export type KetQuaXoa = { ok: true; soMuc: number } | { ok: false }

let soLanXoa = 0
const nguoiNghe = new Set<() => void>()

/** Báo cho giao diện biết dữ liệu vừa bị xóa để đọc lại các tùy chọn (dùng với useSyncExternalStore). */
export const duLieuStore = {
  subscribe(fn: () => void): () => void {
    nguoiNghe.add(fn)
    return () => {
      nguoiNghe.delete(fn)
    }
  },
  getSnapshot: (): number => soLanXoa,
}

/** Xóa mọi khóa của app rồi đưa giao diện về mặc định. Không đụng khóa của trang khác trên cùng tên miền. */
export function xoaDuLieuTrenMay(): KetQuaXoa {
  let soMuc: number
  try {
    const cac = khoaDangCo()
    for (const k of cac) localStorage.removeItem(k)
    soMuc = cac.length
  } catch {
    return { ok: false }
  }
  applyPreferences()
  soLanXoa++
  for (const fn of nguoiNghe) fn()
  return { ok: true, soMuc }
}

/** Câu báo kết quả cho người dùng. */
export function loiBaoXoa(kq: KetQuaXoa): string {
  if (!kq.ok) return 'Trình duyệt đang chặn việc lưu trữ nên không xóa được từ đây. Bạn có thể xóa trong phần cài đặt của trình duyệt.'
  if (kq.soMuc === 0) return 'Máy này không có lựa chọn nào của Lăng Kính được lưu.'
  return `Đã xóa ${kq.soMuc} mục. Giao diện đã về mặc định, lần mở sau phần giới thiệu sẽ hiện lại.`
}
