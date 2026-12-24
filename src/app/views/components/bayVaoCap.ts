/** Hình nhỏ của thẻ bài bay một vòng cung vào cặp sách. Giao diện đứng yên thì thôi. */
export function bayVaoCap(nutGhim: HTMLElement): void {
  const goc = document.documentElement
  if (goc.classList.contains('no-fx') || goc.dataset.theme === 'codien' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const hinh = nutGhim.closest('li')?.querySelector<HTMLElement>('.the-bai-hinh')
  if (!hinh) return
  // Bài đầu tiên của bộ: chờ một khung hình cho cặp sách hiện ra.
  requestAnimationFrame(() => {
    const cap = document.querySelector<HTMLElement>('.cap-nut')
    if (!cap) return
    const a = hinh.getBoundingClientRect()
    const b = cap.getBoundingClientRect()
    const x = b.left + b.width / 2 - a.left - a.width / 2
    const y = b.top + b.height * 0.35 - a.top - a.height / 2
    const ban = hinh.cloneNode(true) as HTMLElement
    ban.classList.add('hinh-bay')
    Object.assign(ban.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` })
    document.body.append(ban)
    ban.animate(
      [
        { transform: 'none' },
        { transform: `translate(${x * 0.45}px, ${y * 0.45 - 90}px) scale(1.1) rotate(-8deg)`, offset: 0.45 },
        { transform: `translate(${x}px, ${y}px) scale(0.35)`, opacity: 0.6 },
      ],
      { duration: 560, easing: 'ease-in-out' },
    ).onfinish = () => {
      ban.remove()
      cap.animate([{ transform: 'none' }, { transform: 'scale(1.18, 0.82) translateY(6%)', offset: 0.3 }, { transform: 'scale(0.94, 1.1)', offset: 0.6 }, { transform: 'none' }], { duration: 450, easing: 'ease-out' })
    }
  })
}
