// Model: trạng thái "đang chiếu phần giới thiệu hay không". Thuần TS, không React (dùng với useSyncExternalStore).
// Tự hiện một lần khi lần đầu vào trang chủ; "đã xem" được nhớ trong localStorage (an toàn khi bị chặn).
import { PREF_INTRO_SEEN } from './preferences.ts'
import { loadPref, savePref } from './storage.ts'

/** Mốc thời gian của đoạn phim giới thiệu (giây). Sau `het` phim không tự đóng mà đợi người dùng bấm để vào app. */
export const MOC = {
  nghi: 0.75, // bong bóng suy nghĩ của bạn học sinh hiện ra
  saoBang: 4.05, // sao băng bay vào cửa sổ
  dap: 5, // hóa thành Lăng, đáp xuống trang sách, bạn học sinh giật mình
  noi: 5.5, // Lăng nói
  binhMinh: 8, // Lăng nói xong, trời bắt đầu sáng
  tia: 8.95, // nắng chiếu tới Lăng
  xoe: 9.35, // tách thành năm màu
  bay: 10.05, // máy quay bay ra ngoài cửa sổ
  ten: 11.2, // tên app rơi xuống
  toi: 11.35, // ra hẳn ngoài trời
  bong: 11.45, // năm thí nghiệm lần lượt nảy ra, cách nhau `BONG_CACH`
  het: 13,
} as const
export const BONG_CACH = 0.17

/** Lời trong phim. Mỗi phần tử là một dòng; trên điện thoại lời của Lăng ngắt thành hai dòng. */
export const LOI = {
  nghi: ['Bài này có nghĩa là sao?', 'Làm sao hình dung được?'],
  lang: 'Để mình cho bạn thấy nhé!',
  langHep: ['Để mình cho', 'bạn thấy nhé!'],
} as const
/** Chữ hiện dần theo từng tiếng, cách nhau chừng này giây. */
export const TIENG_CACH = 0.13
/** Số tiếng đã hiện sau `giay` giây. */
export function soTiengHien(giay: number): number {
  return giay < 0 ? 0 : Math.floor(giay / TIENG_CACH) + 1
}
/** Khi tắt hiệu ứng thì hiện luôn hình cuối, đứng yên. Máy vẽ quá chậm cũng nhảy tới đây. */
export const HINH_CUOI = 14.5

/** Cảnh đang chiếu: 0 đêm, bí bài, 1 Lăng tới và nói, 2 nắng tách màu, 3 màn hình cuối. */
export function canhLuc(t: number): 0 | 1 | 2 | 3 {
  return t < MOC.dap ? 0 : t < MOC.binhMinh ? 1 : t < MOC.ten ? 2 : 3
}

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
