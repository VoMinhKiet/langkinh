import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { Icon } from '../../../engine/views/Icon.tsx'
import { usePwaStatus } from '../../viewmodels/usePwaStatus.ts'

/**
 * Thông báo nhỏ ở góc dưới: "Đã sẵn sàng dùng khi mất mạng" và "Có bản mới – tải lại".
 * Đang ở trang bài thì giữ lại, về trang khác mới hiện: hai tin này không gấp, mà đáy trang bài là hàng nút điều khiển.
 */
export function UpdateToast() {
  const { sanSangOffline, coBanMoi, anSanSangOffline, anBanMoi, taiLai } = usePwaStatus()

  const dangHoc = useLocation().pathname.startsWith('/bai/')

  // Thông báo offline tự tắt sau vài giây; thông báo bản mới chờ người dùng chọn.
  useEffect(() => {
    if (!sanSangOffline || dangHoc) return
    const id = window.setTimeout(anSanSangOffline, 6000)
    return () => window.clearTimeout(id)
  }, [sanSangOffline, anSanSangOffline, dangHoc])

  if (dangHoc) return null

  if (coBanMoi) {
    return (
      <div className="toast" role="status">
        <span className="toast-chu"><Icon ten="banMoi" /> Có bản mới – tải lại để dùng.</span>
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
        <span className="toast-chu"><Icon ten="sanSang" /> Đã sẵn sàng dùng khi mất mạng.</span>
        <button type="button" className="nut nut-nho" onClick={anSanSangOffline} aria-label="Đóng thông báo">
          Đóng
        </button>
      </div>
    )
  }
  return null
}
