import { useEffect } from 'react'

/** Phần tử có hiệu ứng gợn sóng khi bấm. */
const SELECTOR = '.nut, .the-mon, .the-bai'

/**
 * Gợn sóng loang ra từ điểm bấm trên nút và thẻ. Một bộ nghe duy nhất ở cấp tài liệu
 * nên không cần gắn vào từng nút. Bỏ qua khi người dùng tắt hiệu ứng hoặc máy bật "giảm chuyển động".
 */
export function useRipple(): void {
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      if (document.documentElement.classList.contains('no-fx')) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const target = e.target
      if (!(target instanceof Element)) return
      const el = target.closest<HTMLElement>(SELECTOR)
      if (!el || (el instanceof HTMLButtonElement && el.disabled)) return

      const rect = el.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height) * 2
      const wave = document.createElement('span')
      wave.className = 'gon-song'
      wave.setAttribute('aria-hidden', 'true')
      wave.style.width = wave.style.height = `${size}px`
      wave.style.left = `${e.clientX - rect.left - size / 2}px`
      wave.style.top = `${e.clientY - rect.top - size / 2}px`
      el.append(wave)
      wave.addEventListener('animationend', () => wave.remove(), { once: true })
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])
}
