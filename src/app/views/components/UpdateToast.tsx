import { useEffect } from 'react'
import { usePwaStatus } from '../../viewmodels/usePwaStatus.ts'

/** Thông báo nhỏ ở góc dưới: "Đã sẵn sàng dùng khi mất mạng" và "Có bản mới – tải lại". */
export function UpdateToast() {
  const { sanSangOffline, coBanMoi, anSanSangOffline, anBanMoi, taiLai } = usePwaStatus()

  // Thông báo offline tự tắt sau vài giây; thông báo bản mới chờ người dùng chọn.
  useEffect(() => {
    if (!sanSangOffline) return
    const id = window.setTimeout(anSanSangOffline, 8000)
    return () => window.clearTimeout(id)
  }, [sanSangOffline, anSanSangOffline])

  if (coBanMoi) {
    return (
      <div className="toast" role="status">
        <span className="toast-chu">✨ Có bản mới – tải lại để dùng.</span>
        <button type="button" className="nut nut-nho" onClick={taiLai} aria-label="Tải lại để dùng bản mới">
          Tải lại
        </button>
        <button type="button" className="nut nut-nho" onClick={anBanMoi} aria-label="Để sau, đóng thông báo bản mới">
          Để sau
        </button>
      </div>
    )
  }
  if (sanSangOffline) {
    return (
      <div className="toast" role="status">
        <span className="toast-chu">✅ Đã sẵn sàng dùng khi mất mạng.</span>
        <button type="button" className="nut nut-nho" onClick={anSanSangOffline} aria-label="Đóng thông báo">
          Đóng
        </button>
      </div>
    )
  }
  return null
}
