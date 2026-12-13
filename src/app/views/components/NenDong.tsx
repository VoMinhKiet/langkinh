import type { CSSProperties } from 'react'

interface Hat {
  x: string
  s: string
  dur: string
  delay: string
  bc: string
}

// Vị trí cố định (không ngẫu nhiên) để hiển thị ổn định giữa các lần vẽ. Delay âm để bắt đầu ở giữa hành trình.
const BONG: readonly Hat[] = [
  { x: '5%', s: '2.4rem', dur: '26s', delay: '-4s', bc: 'var(--c-blue)' },
  { x: '16%', s: '1.4rem', dur: '20s', delay: '-12s', bc: 'var(--c-red)' },
  { x: '30%', s: '2rem', dur: '30s', delay: '-18s', bc: 'var(--c-green)' },
  { x: '47%', s: '1.2rem', dur: '22s', delay: '-8s', bc: 'var(--c-yellow)' },
  { x: '62%', s: '2.6rem', dur: '32s', delay: '-22s', bc: 'var(--c-purple)' },
  { x: '75%', s: '1.6rem', dur: '24s', delay: '-2s', bc: 'var(--c-blue)' },
  { x: '88%', s: '2.2rem', dur: '28s', delay: '-15s', bc: 'var(--c-red)' },
  { x: '94%', s: '1.3rem', dur: '21s', delay: '-9s', bc: 'var(--c-green)' },
]

const SAO: readonly Hat[] = [
  { x: '11%', s: '1.1rem', dur: '34s', delay: '-6s', bc: 'var(--c-yellow)' },
  { x: '38%', s: '0.9rem', dur: '29s', delay: '-20s', bc: 'var(--c-purple)' },
  { x: '69%', s: '1.2rem', dur: '36s', delay: '-11s', bc: 'var(--c-yellow)' },
  { x: '83%', s: '0.9rem', dur: '27s', delay: '-25s', bc: 'var(--c-red)' },
]

const vars = (h: Hat) =>
  ({ '--x': h.x, '--s': h.s, '--dur': h.dur, '--delay': h.delay, '--bc': h.bc }) as CSSProperties

/**
 * Lớp nền động phía sau trang chủ: bong bóng và ngôi sao trôi chậm lên trên.
 * Chỉ hiện ở giao diện Sinh động khi bật hiệu ứng và không ở chế độ máy chiếu (xem fx.css).
 */
export function NenDong() {
  return (
    <div className="nen-dong" aria-hidden="true">
      {BONG.map((h, i) => (
        <span key={`b${i}`} className="bong" style={vars(h)} />
      ))}
      {SAO.map((h, i) => (
        <svg key={`s${i}`} className="sao-nen" viewBox="0 0 24 24" style={vars(h)}>
          <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" />
        </svg>
      ))}
    </div>
  )
}
