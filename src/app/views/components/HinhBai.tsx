import type { SimMeta } from '../../models/registry.ts'
import { MonIcon } from './MonIcon.tsx'

/**
 * Hình minh họa lớn trên thẻ bài ở trang chủ. `meta.hinh` chọn hình vẽ riêng của bài (SVG, trang trí);
 * không có hoặc chưa vẽ thì dùng biểu tượng của môn. Màu lấy từ biến CSS nên đổi theo giao diện.
 */
export function HinhBai({ meta }: { meta: SimMeta }) {
  return (
    <span className="the-bai-hinh" aria-hidden="true">
      {meta.hinh === 'roi-tu-do' ? <HinhRoiTuDo /> : <MonIcon mon={meta.mon} size={56} />}
    </span>
  )
}

/** Quả bóng đang rơi: vạch độ cao ban đầu, vệt chuyển động, mũi tên g, bóng đổ trên sàn. */
function HinhRoiTuDo() {
  return (
    <svg className="hinh-svg" viewBox="0 0 160 96" preserveAspectRatio="xMidYMid meet" focusable="false">
      <rect x="0" y="78" width="160" height="18" fill="var(--ground)" />
      <line x1="0" y1="78" x2="160" y2="78" stroke="var(--ink)" strokeWidth="2.5" />
      <line x1="14" y1="10" x2="14" y2="78" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="14" y1="14" x2="146" y2="14" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="5 4" />
      <ellipse cx="80" cy="80" rx="13" ry="3" fill="var(--ink)" opacity="0.3" />
      <g stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round">
        <line x1="72" y1="20" x2="72" y2="28" />
        <line x1="80" y1="17" x2="80" y2="27" />
        <line x1="88" y1="20" x2="88" y2="28" />
      </g>
      <circle cx="80" cy="44" r="12" fill="var(--c-red)" stroke="var(--ink)" strokeWidth="2.5" />
      <ellipse cx="75.5" cy="39.5" rx="3.2" ry="2.2" transform="rotate(-35 75.5 39.5)" fill="var(--surface)" opacity="0.75" />
      <g stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1="118" y1="36" x2="118" y2="64" />
        <path d="M111 57 L118 65 L125 57" />
      </g>
      <text x="126" y="52" fontSize="13" fontWeight="700" fill="var(--ink)">
        g
      </text>
    </svg>
  )
}
