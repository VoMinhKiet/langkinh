import type { CSSProperties } from 'react'

/** Vị trí một ngôi sao nhỏ: x, y là toạ độ CSS (%, rem...), s là kích thước, d là độ trễ nhấp nháy. */
export interface Sao {
  x: string
  y: string
  s?: string
  d?: string
}

/** Vài ngôi sao lấp lánh đặt quanh một phần tử (cha phải có position: relative). Chỉ trang trí. */
export function LapLanh({ sao }: { sao: readonly Sao[] }) {
  return (
    <span className="lap-lanh" aria-hidden="true">
      {sao.map((v, i) => (
        <svg
          key={i}
          className="sao"
          viewBox="0 0 24 24"
          style={{ '--x': v.x, '--y': v.y, '--s': v.s, '--d': v.d } as CSSProperties}
        >
          <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" />
        </svg>
      ))}
    </span>
  )
}
