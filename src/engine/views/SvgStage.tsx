import type { ReactNode } from 'react'

/**
 * Vùng vẽ SVG cho bài tĩnh (nguyên tử, bảng tuần hoàn, ...): viewBox cố định nên hình luôn đúng tỉ lệ,
 * co giãn theo bề rộng khung chứa (chiều cao tự tính theo tỉ lệ). Màu chỉ dùng biến CSS (var(--...)).
 */
export function SvgStage({
  width,
  height,
  label,
  children,
}: {
  /** Kích thước hệ toạ độ của hình (đơn vị tuỳ ý), quyết định tỉ lệ khung. */
  width: number
  height: number
  /** Mô tả ngắn cho trình đọc màn hình. */
  label: string
  children: ReactNode
}) {
  return (
    <svg
      className="svg-sim"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  )
}
