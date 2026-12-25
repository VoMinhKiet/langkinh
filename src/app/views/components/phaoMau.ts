import { itChuyenDong } from '../../../engine/viewmodels/chuyenDong.ts'

const MAU = ['c-red', 'mon-sinhhoc', 'c-yellow', 'c-green', 'c-blue', 'c-purple', 'mon-tin']
const SO_HAT = 22

/** Chùm hạt bảy màu bung ra quanh nút vừa bấm rồi rơi xuống. Giao diện đứng yên thì thôi. */
export function phaoMau(nut: HTMLElement): void {
  if (itChuyenDong() || document.documentElement.dataset.theme === 'codien') return
  const r = nut.getBoundingClientRect()
  if (!r.width) return // nút vừa bấm đã biến mất cùng bảng của nó
  for (let i = 0; i < SO_HAT; i++) {
    const hat = document.createElement('span')
    hat.className = 'hat-phao'
    hat.setAttribute('aria-hidden', 'true')
    Object.assign(hat.style, { left: `${r.x + r.width / 2}px`, top: `${r.y + r.height / 2}px`, background: `var(--${MAU[i % MAU.length]})` })
    document.body.append(hat)
    const goc = (i / SO_HAT) * Math.PI * 2
    const xa = 90 + (i % 4) * 28
    const [x, y] = [Math.cos(goc) * xa, Math.sin(goc) * xa]
    hat.animate(
      [
        { transform: 'scale(0.4)' },
        { transform: `translate(${x * 1.5}px, ${y}px) scale(1.3)`, opacity: 1, offset: 0.6 },
        { transform: `translate(${x * 1.8}px, ${y + 60}px) scale(0)`, opacity: 0 },
      ],
      { duration: 900, easing: 'cubic-bezier(0.15, 0.8, 0.4, 1)' },
    ).onfinish = () => hat.remove()
  }
}
