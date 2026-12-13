import type { MonHoc } from '../../models/registry.ts'

/** Biểu tượng đơn giản cho từng môn (SVG, trang trí). Màu lấy từ biến CSS. */
export function MonIcon({ mon, size = 40 }: { mon: MonHoc; size?: number }) {
  const common = {
    // Kích thước tính bằng rem (size/16) để icon phóng theo chữ khi bật chế độ máy chiếu.
    style: { width: `${size / 16}rem`, height: `${size / 16}rem` },
    viewBox: '0 0 48 48',
    'aria-hidden': true,
    focusable: false as const,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 3,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  switch (mon) {
    case 'vatly': // nguyên tử / quỹ đạo
      return (
        <svg {...common}>
          <ellipse cx="24" cy="24" rx="19" ry="8" />
          <ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(120 24 24)" />
          <circle cx="24" cy="24" r="3" fill="currentColor" />
        </svg>
      )
    case 'hoahoc': // bình tam giác
      return (
        <svg {...common}>
          <path d="M19 6h10M21 6v12L8 40a3 3 0 0 0 3 4h26a3 3 0 0 0 3-4L27 18V6" />
          <path d="M14 32h20" />
        </svg>
      )
    case 'sinhhoc': // chiếc lá
      return (
        <svg {...common}>
          <path d="M10 38C8 20 20 8 40 8c0 20-10 32-28 30z" />
          <path d="M10 38C18 28 26 22 34 16" />
        </svg>
      )
    case 'toan': // thước + dấu cộng
      return (
        <svg {...common}>
          <path d="M24 8v20M14 18h20" />
          <path d="M14 36h20" />
        </svg>
      )
    case 'tin': // máy tính
      return (
        <svg {...common}>
          <rect x="6" y="9" width="36" height="24" rx="3" />
          <path d="M16 41h16M24 33v8" />
          <path d="M16 20l-4 4 4 4M32 20l4 4-4 4" />
        </svg>
      )
  }
}
