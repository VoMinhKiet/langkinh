import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

/** Các lớp đang mở, lớp sau cùng nằm trên. Chỉ lớp trên cùng nhận Esc. */
const dangMo: HTMLElement[] = []

/** Lớp phủ kín màn hình (mô phỏng từng bước, xưởng code trên điện thoại). Esc để đóng, đóng xong thì con trỏ về chỗ cũ. */
export function LopPhu({ nhan, dong, children, className = '' }: { nhan: string; dong: () => void; children: ReactNode; className?: string }) {
  const goc = useRef<HTMLDivElement>(null)
  const goi = useRef(dong)
  useEffect(() => {
    goi.current = dong
  })
  useEffect(() => {
    const lop = goc.current!
    const truoc = document.activeElement
    const trang = document.querySelector<HTMLElement>('.trang')
    if (!lop.contains(truoc)) lop.focus({ preventScroll: true })
    dangMo[dangMo.length - 1]?.setAttribute('inert', '')
    dangMo.push(lop)
    trang?.setAttribute('inert', '')
    document.documentElement.classList.add('lt-khoa')
    const phim = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && dangMo[dangMo.length - 1] === lop && !(e.target instanceof HTMLTextAreaElement)) {
        e.stopImmediatePropagation()
        goi.current()
      }
    }
    document.addEventListener('keydown', phim)
    return () => {
      document.removeEventListener('keydown', phim)
      dangMo.splice(dangMo.indexOf(lop), 1)
      dangMo[dangMo.length - 1]?.removeAttribute('inert')
      if (!dangMo.length) {
        trang?.removeAttribute('inert')
        document.documentElement.classList.remove('lt-khoa')
      }
      if (truoc instanceof HTMLElement) truoc.focus({ preventScroll: true })
    }
  }, [])
  return createPortal(
    <div ref={goc} className={`lap-trinh lt-phu-kin ${className}`} role="dialog" aria-modal="true" aria-label={nhan} tabIndex={-1}>{children}</div>,
    document.body,
  )
}
