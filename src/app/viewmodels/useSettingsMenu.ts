import { useCallback, useEffect, useRef, useState, type FocusEvent, type RefObject } from 'react'
import { useLocation } from 'react-router'

/**
 * Trạng thái của bảng thả xuống ở đầu trang (Cài đặt, Góp ý): mở/đóng, đóng khi bấm ra ngoài, nhấn Esc (trả focus về nút),
 * khi focus bàn phím rời khỏi cả nút lẫn bảng, hoặc khi sang trang khác (kể cả bấm nút quay lại của trình duyệt).
 */
export function useSettingsMenu(): {
  open: boolean
  toggle: () => void
  wrapRef: RefObject<HTMLDivElement | null>
  triggerRef: RefObject<HTMLButtonElement | null>
  onBlur: (e: FocusEvent<HTMLElement>) => void
} {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [trangMo, setTrangMo] = useState(pathname)
  if (trangMo !== pathname) {
    setTrangMo(pathname)
    setOpen(false)
  }
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const toggle = useCallback(() => setOpen((o) => !o), [])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (e.target instanceof Node && !wrapRef.current?.contains(e.target)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const onBlur = useCallback((e: FocusEvent<HTMLElement>) => {
    const next = e.relatedTarget
    if (next instanceof Node && !e.currentTarget.contains(next)) setOpen(false)
  }, [])

  return { open, toggle, wrapRef, triggerRef, onBlur }
}
