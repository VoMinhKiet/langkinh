import type { ReactNode } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import { THEMES, type Theme } from '../../models/preferences.ts'

interface Props {
  theme: Theme
  onChange: (t: Theme) => void
}

/** Tranh nhỏ của từng giao diện. Màu cố định theo giao diện được vẽ, không theo giao diện đang dùng (xem .tranh-gd trong dienmao.css). */
const TRANH: Record<Theme, ReactNode> = {
  sinhdong: (
    <>
      <path d="M0 0H160V66H0Z" fill="var(--t-nen)" />
      <circle cx="146" cy="60" r="24" fill="var(--t-tim)" opacity="0.16" />
      <path d="M0 0H160V11H0Z" fill="var(--t-giay)" />
      <g strokeWidth="2">
        <path d="M0 11H40" stroke="var(--t-do)" />
        <path d="M40 11H80" stroke="var(--t-vang)" />
        <path d="M80 11H120" stroke="var(--t-luc)" />
        <path d="M120 11H160" stroke="var(--t-lam)" />
      </g>
      <path d="M17 6H38" stroke="var(--t-tim)" strokeWidth="3" strokeLinecap="round" />
      <g stroke="var(--t-muc)" strokeWidth="1.5">
        <path d="M9 2L13 9H5Z" fill="var(--t-troi)" strokeWidth="1" />
        <rect x="10" y="16" width="140" height="16" rx="4" fill="var(--t-cam)" />
        <rect x="52" y="20.5" width="56" height="7" rx="3.5" fill="var(--t-giay)" strokeWidth="1" />
        {['do', 'vang', 'luc'].map((m, i) => (
          <g key={m}>
            <rect x={10 + i * 49} y="38" width="42" height="34" rx="4" fill="var(--t-troi)" />
            <circle cx={31 + i * 49} cy="51" r="7" fill={`var(--t-${m})`} strokeWidth="1.2" />
          </g>
        ))}
      </g>
    </>
  ),
  codien: (
    <>
      <path d="M0 0H160V66H0Z" fill="var(--t-go)" />
      <path d="M4 4H156V66H4Z" fill="var(--t-nen)" />
      <path d="M4 4H156V13H4Z" fill="var(--t-dau)" />
      <g fill="none" stroke="var(--t-phan)" strokeWidth="1.4" strokeLinecap="round">
        <path d="M12 6L15 11H9Z" strokeWidth="1" />
        <path d="M19 9H40" strokeWidth="2.2" />
        <path d="M12 18Q80 16 148 18Q150 27 148 33Q80 35 12 33Q10 26 12 18Z" />
        <path d="M13 41H51V72M13 41V72M61 41H99V72M61 41V72M109 41H147V72M109 41V72" />
        <path d="M56 25.5H104" stroke="var(--t-vang)" strokeWidth="2" />
        <circle cx="32" cy="53" r="6.5" stroke="var(--t-luc)" />
        <path d="M80 46L88 60H72Z" stroke="var(--t-lam)" />
        <path d="M120 58Q124 44 128 53T137 50" stroke="var(--t-do)" />
      </g>
    </>
  ),
}

/** Chọn giao diện bằng hai tranh nhỏ, nhìn là biết trước giao diện ra sao. */
export function ThemeToggle({ theme, onChange }: Props) {
  return (
    <>
      <h3 id="nhan-giao-dien" className="muc-dien-mao">
        Giao diện
      </h3>
      <div className="chon-gd" role="group" aria-labelledby="nhan-giao-dien">
        {THEMES.map((t) => (
          <button key={t.id} type="button" aria-pressed={theme === t.id} onClick={() => onChange(t.id)}>
            <svg className={`tranh-gd tranh-${t.id}`} viewBox="0 0 160 62" aria-hidden="true" focusable="false">
              {TRANH[t.id]}
            </svg>
            <span>{t.ten}</span>
            <Icon ten="dung" className="dau-chon" />
          </button>
        ))}
      </div>
    </>
  )
}
