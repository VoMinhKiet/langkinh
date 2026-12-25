import { useRegisterSW } from 'virtual:pwa-register/react'

export interface PwaStatus {
  /** Đã lưu xong tài nguyên: từ giờ mở được khi mất mạng. */
  sanSangOffline: boolean
  /** Server có bản mới, đang chờ người dùng tải lại. */
  coBanMoi: boolean
  /** Tắt thông báo "sẵn sàng offline". */
  anSanSangOffline: () => void
  /** Để sau: ẩn thông báo bản mới (bản mới vẫn tự dùng ở lần mở kế tiếp). */
  anBanMoi: () => void
  /** Chuyển sang bản mới và tải lại trang. */
  taiLai: () => void
}

/** Người dùng đã chạm vào app từ lúc mở chưa. */
let daCham = false
if (typeof window !== 'undefined')
  for (const loai of ['pointerdown', 'keydown', 'wheel'] as const) window.addEventListener(loai, () => (daCham = true), { once: true, capture: true, passive: true })

/**
 * Vừa mở app, chưa chạm gì mà thấy có bản mới thì chuyển sang bản mới luôn, để máy nào cũng dùng bản mới nhất mà không phải để ý dòng thông báo.
 * Đang ở trang bài thì không: lớp có thể đang nhìn lên hình. Mỗi lần mở app chỉ tự chuyển một lần (nhớ trong history.state, còn nguyên khi tải lại),
 * để có trục trặc cũng không tải lại mãi.
 */
function nenChuyenLuon(): boolean {
  const { history, location } = window
  if (daCham || location.hash.startsWith('#/bai/') || history.state?.daChuyen) return false
  history.replaceState({ ...history.state, daChuyen: true }, '')
  return true
}

/** Trạng thái service worker (PWA) cho View hiển thị thông báo. Không chứa JSX. */
export function usePwaStatus(): PwaStatus {
  const {
    offlineReady: [sanSangOffline, setSanSangOffline],
    needRefresh: [coBanMoi, setCoBanMoi],
    updateServiceWorker,
  } = useRegisterSW({
    onNeedRefresh() {
      if (nenChuyenLuon()) void updateServiceWorker(true)
    },
    onRegisterError(error) {
      console.warn('Không đăng ký được service worker, ứng dụng vẫn chạy nhưng không dùng offline được.', error)
    },
  })
  return {
    sanSangOffline,
    coBanMoi,
    anSanSangOffline: () => setSanSangOffline(false),
    anBanMoi: () => setCoBanMoi(false),
    taiLai: () => void updateServiceWorker(true),
  }
}
