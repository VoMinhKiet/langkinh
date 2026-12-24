import { KHUNG_CHU, NET_CHU } from './netChuLogo.ts'

/** Tên app vẽ bằng SVG, mỗi chữ cái một màu của tia sáng. Chỉ là hình: nơi dùng tự ghi aria-label. */
export function ChuLogo() {
  return (
    <svg className="chu-logo" viewBox={KHUNG_CHU} aria-hidden="true" focusable="false">
      <path className="chu-logo-vien" d={NET_CHU.join('')} />
      {NET_CHU.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  )
}
