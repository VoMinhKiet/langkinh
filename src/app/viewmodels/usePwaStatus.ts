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

/** Trạng thái service worker (PWA) cho View hiển thị thông báo. Không chứa JSX. */
export function usePwaStatus(): PwaStatus {
  const {
    offlineReady: [sanSangOffline, setSanSangOffline],
    needRefresh: [coBanMoi, setCoBanMoi],
    updateServiceWorker,
  } = useRegisterSW({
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
