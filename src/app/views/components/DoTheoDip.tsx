import type { CSSProperties, ReactNode } from 'react'
import type { Dip } from '../../models/lang.ts'

const TAY = <path d="M20 74Q12 76 8 68" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />

/** Đồ mặc của dịp, vẽ trong khung 100 × 100 của Lăng. Chỗ này đang có món khác thì không vẽ. */
const MAC: Partial<Record<Dip, ReactNode>> = {
  // Khăn đóng
  tet: (
    <g stroke="var(--ink)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M21 28C21 17 34 12.5 50 12.5S79 17 79 28 66 42 50 42 21 39 21 28Z" fill="var(--c-red)" strokeWidth="3" />
      <ellipse cx="50" cy="20" rx="17" ry="5" fill="var(--ink)" strokeWidth="2" />
      <path d="M50 6L56.5 21.5Q50 24 43.5 21.5Z" fill="var(--sky)" strokeWidth="2.6" />
      <path d="M24 24Q27 33 50 33T76 24M27 34Q35 39.5 50 39.5" fill="none" stroke="var(--c-yellow)" strokeWidth="2.6" />
      <path d="M50 28l5 5.5-5 5.5-5-5.5z" fill="var(--c-yellow)" strokeWidth="1.8" />
    </g>
  ),
  // Khăn quàng đỏ, hạ thấp hơn miệng một chút vì vẽ sau mặt
  khaiGiang: (
    <g fill="var(--c-red)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M50 86L39 100L49 98ZM50 86L61 100L51 98Z" />
      <path d="M20 77Q50 88 80 77L84 85Q50 97 16 85Z" />
      <rect x="45.5" y="82.5" width="9" height="9" rx="3" />
    </g>
  ),
  // Mũ ông già Noel
  giangSinh: (
    <g stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round">
      <path d="M27 32Q32 4 56 0Q80 1 88 27Q78 17 68 18Q71 25 72 32Z" fill="var(--c-red)" />
      <rect x="21" y="27" width="58" height="12" rx="6" fill="var(--sang)" />
      <circle cx="88" cy="30" r="6.5" fill="var(--sang)" />
    </g>
  ),
}

/** Đồ cầm tay của dịp, không vướng món nào trong tủ. */
const CAM: Partial<Record<Dip, ReactNode>> = {
  // Bao lì xì
  tet: (
    <>
      {TAY}
      <g transform="rotate(-14 5 56)" stroke="var(--ink)">
        <rect x="-4" y="43" width="18" height="26" rx="2.5" fill="var(--c-red)" strokeWidth="2.5" />
        <path d="M-4 50Q5 57 14 50" fill="none" strokeWidth="1.8" />
        <circle cx="5" cy="59" r="4" fill="var(--c-yellow)" strokeWidth="1.5" />
      </g>
    </>
  ),
  // Bó hoa tặng thầy cô
  nhaGiao: (
    <>
      {TAY}
      <g stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M-6 52H18L9 80H3Z" fill="var(--surface)" />
        <path d="M-3 57H15" stroke="var(--c-green)" strokeWidth="3" />
        <circle cx="-4" cy="47" r="7" fill="var(--c-red)" />
        <circle cx="16" cy="47" r="7" fill="var(--c-yellow)" />
        <circle cx="6" cy="41" r="8" fill="var(--hong)" />
        <path d="M2 69H10" stroke="var(--c-red)" strokeWidth="4" strokeLinecap="round" />
        <path d="M3 41q3-4 6 0M-7 47q3-3 5 0M13 47q3-3 5 0" fill="none" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </>
  ),
}

export function DoTheoDip({ dip, mac }: { dip: Dip; mac: boolean }) {
  return (
    <>
      {mac && MAC[dip]}
      {CAM[dip]}
    </>
  )
}

const GOC_CANH = [0, 72, 144, 216, 288]
const MAU_BONG = ['red', 'yellow', 'blue', 'green']
/** Hình rơi trong lời chào: hoa mai và hoa đào, cánh hoa hồng, bông tuyết; khai giảng thì bóng bay lên. */
function HinhRoi({ dip, i }: { dip: Dip; i: number }) {
  if (dip === 'tet')
    return (
      <g stroke="var(--border)" strokeWidth="1.4">
        {GOC_CANH.map((g) => (
          <ellipse key={g} cx="12" cy="6" rx="4" ry="5" fill={i % 2 ? 'var(--c-yellow)' : 'var(--hong)'} transform={`rotate(${g} 12 12)`} />
        ))}
        <circle cx="12" cy="12" r="2.6" fill={i % 2 ? 'var(--c-red)' : 'var(--c-yellow)'} />
      </g>
    )
  if (dip === 'khaiGiang')
    return (
      <g stroke="var(--border)">
        <path d="M12 27Q9 34 13 42" fill="none" strokeWidth="1.3" />
        <path d="M10 27l2-3 2 3z" fill="var(--border)" />
        <ellipse cx="12" cy="12.5" rx="10" ry="12" fill={`var(--c-${MAU_BONG[i % 4]})`} strokeWidth="1.6" />
        <path d="M7 8q1.5-3.5 4-4" fill="none" stroke="var(--sang)" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      </g>
    )
  if (dip === 'nhaGiao')
    return (
      <>
        <path d="M12 3C20 6 21 15 12 21C3 15 4 6 12 3Z" fill="var(--c-red)" stroke="var(--border)" strokeWidth="1.4" />
        <path d="M12 6V17" stroke="var(--sang)" strokeWidth="1.3" opacity="0.6" />
      </>
    )
  return (
    <g fill="none" strokeLinecap="round">
      <path d="M12 2V22M3.3 7L20.7 17M20.7 7L3.3 17" stroke="var(--sang)" strokeWidth="5" />
      <path d="M12 2V22M3.3 7L20.7 17M20.7 7L3.3 17M9.5 4L12 6.5 14.5 4M9.5 20L12 17.5 14.5 20" stroke="var(--c-blue)" strokeWidth="2" />
    </g>
  )
}

/** Chỗ của từng hình: x (%), y (%, chỉ dùng khi đứng yên), cỡ (rem), thời gian rơi và độ lệch (s). Chừa phần giữa cho chữ. */
const CHO_ROI = [3, 9, 15, 21, 27, 73, 79, 85, 91, 96].map((x, i) => ({
  '--x': `${x}%`,
  '--y': `${[18, 58, 30, 74, 12, 14, 66, 30, 76, 40][i]}%`,
  '--s': `${(1 + ((i * 7) % 5) * 0.14).toFixed(2)}rem`,
  '--t': `${7 + ((i * 3) % 4)}s`,
  '--d': `-${((i * 2.7) % 9).toFixed(1)}s`,
})) as CSSProperties[]

export function RoiTheoDip({ dip }: { dip: Dip }) {
  return (
    <span className={dip === 'khaiGiang' ? 'roi-dip bay-len' : 'roi-dip'} aria-hidden="true">
      {CHO_ROI.map((style, i) => (
        <svg key={i} viewBox={`0 0 24 ${dip === 'khaiGiang' ? 43 : 24}`} style={style} focusable="false">
          <HinhRoi dip={dip} i={i} />
        </svg>
      ))}
    </span>
  )
}
