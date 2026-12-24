/** Mắt cuộn tròn khi chóng mặt. */
function MatXoan({ x }: { x: number }) {
  return (
    <g className="mat-xoay">
      <circle cx={x} cy="52" r="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <path d={`M${x} 52c0-2 3-2 3 .5s-5.5 3-5.5-1 6-6 7.5-1`} fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" />
    </g>
  )
}

/** Nét mặt lúc Lăng cười to, giật mình, chóng mặt: thay cả mắt lẫn miệng. */
export function MatLang({ mood }: { mood: 'cuoi' | 'giat' | 'chong' }) {
  if (mood === 'cuoi')
    return (
      <g fill="none" stroke="var(--ink)" strokeLinecap="round" strokeLinejoin="round">
        <g fill="var(--c-red)" stroke="none" opacity="0.45">
          <ellipse cx="33" cy="62" rx="5" ry="3.2" />
          <ellipse cx="67" cy="62" rx="5" ry="3.2" />
        </g>
        <path d="M33.5 54Q39.5 44 45.5 54M54.5 54Q60.5 44 66.5 54" strokeWidth="3.6" />
        <path d="M39 63Q50 66 61 63Q60 79 50 79Q40 79 39 63Z" fill="var(--ink)" strokeWidth="2.5" />
        <path d="M43.5 75Q50 69 56.5 75Q50 80 43.5 75Z" fill="var(--c-red)" stroke="none" />
      </g>
    )
  if (mood === 'giat')
    return (
      <g stroke="var(--ink)" strokeWidth="2.2">
        <circle cx="39" cy="50" r="9" fill="var(--surface)" />
        <circle cx="61" cy="50" r="9" fill="var(--surface)" />
        <circle cx="39" cy="50" r="2.2" fill="var(--ink)" />
        <circle cx="61" cy="50" r="2.2" fill="var(--ink)" />
        <ellipse cx="50" cy="71" rx="5" ry="7" fill="var(--ink)" />
      </g>
    )
  return (
    <>
      <MatXoan x={39} />
      <MatXoan x={61} />
      <path d="M39 71q3.5-5 7 0t7 0 7 0" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
    </>
  )
}
