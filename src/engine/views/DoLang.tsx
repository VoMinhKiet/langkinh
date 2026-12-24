/** Hình từng món đồ của Lăng, vẽ sẵn đúng chỗ trên người Lăng trong khung 100 × 100. */
const HINH = {
  nonLa: (
    <g stroke="var(--ink)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M50 1 L83 31 Q50 42 17 31 Z" fill="var(--do-la)" strokeWidth="3" />
      <path d="M39.5 11 Q50 14.5 60.5 11 M31 19 Q50 25.5 69 19 M23.5 26 Q50 35 76.5 26" fill="none" strokeWidth="1.3" opacity="0.55" />
    </g>
  ),
  cuNhan: (
    <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M34 16 L34 29 Q50 37 66 29 L66 16 Z" fill="var(--c-purple)" />
      <path d="M50 1 L87 13 L50 25 L13 13 Z" fill="var(--c-purple)" />
      <path d="M50 13 L79 18 L79 30" fill="none" stroke="var(--c-yellow)" strokeWidth="3" />
      <circle cx="79" cy="32" r="3.2" fill="var(--c-yellow)" strokeWidth="2" />
    </g>
  ),
  taiNghe: (
    <g stroke="var(--ink)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M27 50 C22 -12 78 -12 73 50" fill="none" strokeWidth="7" />
      <path d="M27 50 C22 -12 78 -12 73 50" fill="none" stroke="var(--c-green)" strokeWidth="3" />
      <rect x="20.5" y="43" width="11" height="18" rx="5" fill="var(--c-green)" strokeWidth="2.5" />
      <rect x="68.5" y="43" width="11" height="18" rx="5" fill="var(--c-green)" strokeWidth="2.5" />
    </g>
  ),
  kinh: (
    <g fill="none" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round">
      <circle cx="39.5" cy="52" r="9" />
      <circle cx="60.5" cy="52" r="9" />
      <path d="M48.5 50.5 Q50 49 51.5 50.5" />
    </g>
  ),
  khan: (
    <g fill="var(--c-red)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M50 84 L39 98 L49 96 Z M50 84 L61 98 L51 96 Z" />
      <path d="M21 73 Q50 85 79 73 L83 81 Q50 94 17 81 Z" />
      <rect x="45.5" y="79.5" width="9" height="9" rx="3" />
    </g>
  ),
}
type Mon = keyof typeof HINH

/** Phần khung 100 × 100 vừa khít từng món, để vẽ riêng món đó trên kệ tủ. */
const KHUNG: Record<Mon, string> = { nonLa: '12 -4 76 46', cuNhan: '8 -4 84 44', taiNghe: '14 -6 72 72', kinh: '26 37 48 30', khan: '12 66 76 36' }

/** Món đồ trên người Lăng: chỉ hiện khi <html> có data-do-lang tương ứng (xem dienmao.css). */
export function DoLang({ mon }: { mon: Mon }) {
  return <g className={`mascot-do mascot-${mon}`}>{HINH[mon]}</g>
}

/** Món đồ đặt trên kệ: luôn hiện. */
export function DoTrenKe({ mon }: { mon: Mon }) {
  return (
    <svg className="do-tren-ke" viewBox={KHUNG[mon]} aria-hidden="true" focusable="false">
      {HINH[mon]}
    </svg>
  )
}
