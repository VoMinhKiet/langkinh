import { DoLang } from './DoLang.tsx'
import { MatLang } from './MatLang.tsx'

export type Mood = 'vui' | 'nghi' | 'ngac' | 'cuoi' | 'giat' | 'chong'

/**
 * Nhân vật "Lăng": một lăng kính biết nói. Chỉ để trang trí, nên ẩn với trình đọc màn hình.
 * Màu lấy từ biến CSS nên đổi theo giao diện. Mắt chớp và tia sáng nhấp nháy bằng CSS (xem fx.css).
 * `children` là hình vẽ thêm lên người Lăng trong cùng khung 100 × 100, ví dụ đồ theo dịp.
 * Đồ mặc vẽ sẵn cả tủ, món nào hiện ra thì tùy thuộc tính data-do-lang trên <html> (xem dienmao.css).
 */
export function Mascot({ mood = 'vui', size = 96, children }: { mood?: Mood; size?: number; children?: React.ReactNode }) {
  /** Ba nét mặt này đổi cả mắt lẫn miệng (xem MatLang.tsx). */
  const matRieng = mood === 'cuoi' || mood === 'giat' || mood === 'chong'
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
      <DoLang mon="khan" />
      {/* Mắt (chớp) */}
      {matRieng ? <MatLang mood={mood} /> : <g className="mascot-mat">
        <circle cx="40" cy="52" r="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="60" cy="52" r="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx={mood === 'nghi' ? 42 : 40} cy={mood === 'nghi' ? 50 : 52} r="2.6" fill="var(--ink)" />
        <circle cx={mood === 'nghi' ? 62 : 60} cy={mood === 'nghi' ? 50 : 52} r="2.6" fill="var(--ink)" />
      </g>}
      <DoLang mon="kinh" />
      <DoLang mon="nonLa" />
      <DoLang mon="cuNhan" />
      <DoLang mon="taiNghe" />
      {/* Tay cầm viên phấn: chỉ hiện ở giao diện Cổ điển (xem codien.css) */}
      <g className="mascot-phan">
        <path d="M20 74 Q10 70 6 58" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
        <rect x="-1" y="44" width="7" height="17" rx="2" transform="rotate(-16 2 52)" fill="var(--c-yellow)" stroke="var(--ink)" strokeWidth="2" />
      </g>
      {/* Miệng */}
      {!matRieng && <path d={mouth} fill={mood === 'ngac' ? 'var(--ink)' : 'none'} stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />}
      {children}
    </svg>
  )
}
