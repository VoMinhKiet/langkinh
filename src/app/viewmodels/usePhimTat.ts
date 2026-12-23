import { useEffect, useRef } from 'react'

/** Đang gõ chữ/số vào ô nhập thì không bắt phím tắt. Thanh trượt, ô chọn, nút bấm thì vẫn nhận. */
function dangGoVan(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  if (target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) return true
  if (target instanceof HTMLInputElement) {
    return !['range', 'checkbox', 'radio', 'button', 'submit', 'reset'].includes(target.type)
  }
  return false
}

/**
 * Nghe một phím tắt trên cả trang. Bỏ qua khi giữ phím, có Ctrl/Alt/Meta (vd Ctrl+P là in) hoặc đang gõ vào ô nhập.
 * Nhiều nơi cùng nghe một phím thì chỉ nơi đăng ký trước được làm.
 */
export function usePhimTat(phim: string, viec: () => void): void {
  const goi = useRef(viec)
  useEffect(() => {
    goi.current = viec
  })
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== phim) return
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented) return
      if (dangGoVan(e.target)) return
      e.preventDefault()
      goi.current()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [phim])
}
