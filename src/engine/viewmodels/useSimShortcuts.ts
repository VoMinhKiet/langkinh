import { useEffect } from 'react'
import type { SimRunner } from './SimRunner.ts'

/** Phím tắt điều khiển mô phỏng, dùng chung để ControlBar hiện nhãn đúng với phím thật. */
export const PHIM_CHAY_DUNG = ' '
export const PHIM_TUNG_BUOC = 'ArrowRight'
export const PHIM_LUI = 'ArrowLeft'
export const PHIM_DAT_LAI = 'r'

/**
 * Đang đứng trên một điều khiển có cách dùng phím riêng (ô nhập, thanh trượt, nút, ô chọn, tiêu đề thẻ gập/mở, liên kết...):
 * để phím đó làm việc của nó (Space bấm nút, → chỉnh thanh trượt, gõ chữ vào ô nhập), không bắt làm phím tắt.
 */
function dangDungTrenDieuKhien(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  return target.closest('input, textarea, select, button, summary, a[href], [role="slider"], [role="button"]') !== null
}

/** Space chạy/dừng, → từng bước, ← lùi một bước, R đặt lại. Chỉ nhận khi không có Ctrl/Alt/Meta và không đứng trên điều khiển. */
export function useSimShortcuts(runner: SimRunner): void {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented) return
      if (dangDungTrenDieuKhien(e.target)) return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === PHIM_CHAY_DUNG) {
        if (e.repeat) return
        e.preventDefault() // Space không cuộn trang
        runner.setRunning(!runner.ui.running)
      } else if (key === PHIM_TUNG_BUOC) {
        e.preventDefault()
        runner.stepOnce() // giữ phím → thì tiến liên tục từng nhịp
      } else if (key === PHIM_LUI) {
        e.preventDefault()
        runner.stepBack()
      } else if (key === PHIM_DAT_LAI) {
        if (e.repeat) return
        runner.reset()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [runner])
}
