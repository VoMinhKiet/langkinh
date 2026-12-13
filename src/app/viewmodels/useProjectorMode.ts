import { useCallback, useEffect, useState } from 'react'
import { applyProjector, loadProjector, saveProjector } from '../models/preferences.ts'

/** Phím tắt bật/tắt chế độ máy chiếu. */
export const PHIM_TAT_MAY_CHIEU = 'p'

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

export function useProjectorMode() {
  const [projector, setProjectorState] = useState<boolean>(loadProjector)

  const toggleProjector = useCallback(() => {
    setProjectorState((prev) => {
      const next = !prev
      applyProjector(next)
      saveProjector(next)
      return next
    })
  }, [])

  // Phím P bật/tắt. Bỏ qua khi giữ phím, có Ctrl/Alt/Meta (vd Ctrl+P là in) hoặc đang gõ vào ô nhập.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== PHIM_TAT_MAY_CHIEU) return
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented) return
      if (dangGoVan(e.target)) return
      toggleProjector()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [toggleProjector])

  return { projector, toggleProjector }
}
