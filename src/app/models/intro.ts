// Model: trạng thái "đang chiếu phần giới thiệu hay không". Thuần TS, không React (dùng với useSyncExternalStore).
// Tự hiện một lần khi lần đầu vào trang chủ; "đã xem" được nhớ trong localStorage (an toàn khi bị chặn).
import { PREF_INTRO_SEEN } from './preferences.ts'
import { loadPref, savePref } from './storage.ts'

/**
 * Thời lượng ba cảnh đầu (ms); cảnh thứ tư (màn hình cuối) không tự hết giờ mà đợi người dùng bấm để vào app.
 * Cảnh: (0) đêm, trang sách khô khan; (1) lăng kính chen vào giữa người học và sách;
 * (2) bình minh, nắng xuyên lăng kính thành cầu vồng; (3) màn hình mới: mỗi bong bóng là một thí nghiệm của một môn. Ba cảnh đầu dài 6,8 giây.
 */
export const INTRO_SCENES_MS = [2000, 1500, 3300] as const

/** Đang ở trang chủ (đường dẫn băm rỗng hoặc "#/"): chỉ tự chiếu intro ở đó, mở thẳng link bài thì vào bài luôn. */
function dangODauTrang(): boolean {
  const h = window.location.hash
  return h === '' || h === '#' || h === '#/'
}

let open: boolean | null = null
const listeners = new Set<() => void>()

function set(value: boolean): void {
  open = value
  for (const fn of listeners) fn()
}

export const introStore = {
  subscribe(fn: () => void): () => void {
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
    }
  },
  getSnapshot(): boolean {
    open ??= dangODauTrang() && !loadPref(PREF_INTRO_SEEN)
    return open
  },
  /** Chiếu lại (nút "Xem lại giới thiệu" trong Cài đặt). */
  show(): void {
    set(true)
  },
  /** Kết thúc hoặc bỏ qua: ghi nhớ đã xem rồi đóng. */
  finish(): void {
    savePref(PREF_INTRO_SEEN, true)
    set(false)
  },
}

/** Chỉ dùng trong test: đưa store về trạng thái chưa khởi tạo. */
export function resetIntroStoreForTest(): void {
  open = null
  listeners.clear()
}
