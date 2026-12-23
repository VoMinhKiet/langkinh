export type Mood = 'vui' | 'nghi' | 'ngac'

/**
 * Nhân vật "Lăng": một lăng kính biết nói. Chỉ để trang trí, nên ẩn với trình đọc màn hình.
 * Màu lấy từ biến CSS nên đổi theo giao diện. Mắt chớp và tia sáng nhấp nháy bằng CSS (xem fx.css).
 * Đồ mặc vẽ sẵn cả tủ, món nào hiện ra thì tùy thuộc tính data-do-lang trên <html> (xem giang.css).
 */
export function Mascot({ mood = 'vui', size = 96 }: { mood?: Mood; size?: number }) {
  const mouth =
    mood === 'ngac'
      ? 'M44 68 a6 7 0 1 0 12 0 a6 7 0 1 0 -12 0'
      : mood === 'nghi'
        ? 'M42 70 q8 -2 16 0'
        : 'M40 66 q10 12 20 0'
  return (
    <svg
      className="mascot"
      style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      {/* Tia sáng phát ra */}
      <path className="mascot-tia" style={{ '--d': '0s' } as React.CSSProperties} d="M78 40 L98 30" stroke="var(--c-red)" strokeWidth="5" strokeLinecap="round" />
      <path className="mascot-tia" style={{ '--d': '0.4s' } as React.CSSProperties} d="M80 50 L99 50" stroke="var(--c-yellow)" strokeWidth="5" strokeLinecap="round" />
      <path className="mascot-tia" style={{ '--d': '0.8s' } as React.CSSProperties} d="M78 60 L98 71" stroke="var(--c-blue)" strokeWidth="5" strokeLinecap="round" />
      {/* Thân lăng kính */}
      <path
        d="M50 8 L84 84 L16 84 Z"
        fill="var(--sky)"
        stroke="var(--ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M50 8 L58 84 L16 84 Z" fill="var(--surface)" opacity="0.55" />
      {/* Khăn quàng nằm dưới miệng, vẽ trước mặt để không che */}
      <g className="mascot-do mascot-khan" fill="var(--c-red)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M50 84 L39 98 L49 96 Z M50 84 L61 98 L51 96 Z" />
        <path d="M21 73 Q50 85 79 73 L83 81 Q50 94 17 81 Z" />
        <rect x="45.5" y="79.5" width="9" height="9" rx="3" />
      </g>
      {/* Mắt (chớp) */}
      <g className="mascot-mat">
        <circle cx="40" cy="52" r="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="60" cy="52" r="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx={mood === 'nghi' ? 42 : 40} cy={mood === 'nghi' ? 50 : 52} r="2.6" fill="var(--ink)" />
        <circle cx={mood === 'nghi' ? 62 : 60} cy={mood === 'nghi' ? 50 : 52} r="2.6" fill="var(--ink)" />
      </g>
      <g className="mascot-do mascot-kinh" fill="none" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round">
        <circle cx="39.5" cy="52" r="9" />
        <circle cx="60.5" cy="52" r="9" />
        <path d="M48.5 50.5 Q50 49 51.5 50.5" />
      </g>
      <g className="mascot-do mascot-nonLa" stroke="var(--ink)" strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 1 L83 31 Q50 42 17 31 Z" fill="var(--do-la)" strokeWidth="3" />
        <path d="M39.5 11 Q50 14.5 60.5 11 M31 19 Q50 25.5 69 19 M23.5 26 Q50 35 76.5 26" fill="none" strokeWidth="1.3" opacity="0.55" />
      </g>
      <g className="mascot-do mascot-cuNhan" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M34 16 L34 29 Q50 37 66 29 L66 16 Z" fill="var(--c-purple)" />
        <path d="M50 1 L87 13 L50 25 L13 13 Z" fill="var(--c-purple)" />
        <path d="M50 13 L79 18 L79 30" fill="none" stroke="var(--c-yellow)" strokeWidth="3" />
        <circle cx="79" cy="32" r="3.2" fill="var(--c-yellow)" strokeWidth="2" />
      </g>
      <g className="mascot-do mascot-taiNghe" stroke="var(--ink)" strokeLinejoin="round" strokeLinecap="round">
        <path d="M27 50 C22 -12 78 -12 73 50" fill="none" strokeWidth="7" />
        <path d="M27 50 C22 -12 78 -12 73 50" fill="none" stroke="var(--c-green)" strokeWidth="3" />
        <rect x="20.5" y="43" width="11" height="18" rx="5" fill="var(--c-green)" strokeWidth="2.5" />
        <rect x="68.5" y="43" width="11" height="18" rx="5" fill="var(--c-green)" strokeWidth="2.5" />
      </g>
      {/* Tay cầm viên phấn: chỉ hiện ở giao diện Cổ điển (xem codien.css) */}
      <g className="mascot-phan">
        <path d="M20 74 Q10 70 6 58" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
        <rect x="-1" y="44" width="7" height="17" rx="2" transform="rotate(-16 2 52)" fill="var(--c-yellow)" stroke="var(--ink)" strokeWidth="2" />
      </g>
      {/* Miệng */}
      <path d={mouth} fill={mood === 'ngac' ? 'var(--ink)' : 'none'} stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
