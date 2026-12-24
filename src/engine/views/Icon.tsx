import type { CSSProperties } from 'react'
import { layIcon, type TenIcon } from '../models/icon.ts'

/**
 * Một icon trong bộ tự vẽ (models/icon.ts). Chỉ là hình, nên ẩn với trình đọc màn hình: nút chỉ có icon phải tự ghi aria-label.
 * Cỡ theo cỡ chữ xung quanh, viền theo màu chữ, màu tô xem styles/icon.css.
 */
export function Icon({ ten, className = '', style }: { ten: TenIcon; className?: string; style?: CSSProperties }) {
  const { net, lat } = layIcon(ten)
  return (
    <svg className={`ic ${className}`} style={style} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g transform={lat ? 'matrix(-1 0 0 1 24 0)' : undefined}>
        {net.map((n, i) => (
          <path key={i} className={`ic-${n.kieu} ${n.mau ? `ic-${n.mau}` : ''}`} d={n.d} style={n.day ? { strokeWidth: n.day } : undefined} />
        ))}
      </g>
    </svg>
  )
}
