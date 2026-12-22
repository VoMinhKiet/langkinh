import type { ReactNode } from 'react'
import type { SimMeta } from '../../models/registry.ts'
import { HinhTin } from './HinhTin.tsx'
import { MonIcon } from './MonIcon.tsx'

/** Hình vẽ riêng của từng bài, khóa là `meta.hinh`. */
const HINH: Record<string, () => ReactNode> = {
  'roi-tu-do': HinhRoiTuDo,
  'xe-bien-doi-deu': HinhXe,
  'va-cham-hat': HinhVaCham,
  'mang-te-bao': HinhMang,
  parabol: HinhParabol,
  'day-bit': HinhDayBit,
  'giao-thoa-song': HinhGiaoThoa,
  'chuan-do': HinhChuanDo,
  'quang-hop': HinhQuangHop,
  'dao-ham': HinhDaoHam,
  'ong-tiem': HinhOngTiem,
  'pin-dien-hoa': HinhPin,
  mendel: HinhMendel,
  'tich-phan': HinhTichPhan,
}

/**
 * Hình minh họa lớn trên thẻ bài ở trang chủ. `meta.hinh` chọn hình vẽ riêng của bài (SVG, trang trí);
 * không có hoặc chưa vẽ thì dùng biểu tượng của môn. Màu lấy từ biến CSS nên đổi theo giao diện.
 */
export function HinhBai({ meta }: { meta: SimMeta }) {
  const Hinh = meta.hinh ? HINH[meta.hinh] : undefined
  return (
    <span className="the-bai-hinh" aria-hidden="true">
      {Hinh ? <Hinh /> : meta.mon === 'tin' && meta.hinh ? <HinhTin ten={meta.hinh} /> : <MonIcon mon={meta.mon} size={56} />}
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

const SVG = { className: 'hinh-svg', viewBox: '0 0 160 96', preserveAspectRatio: 'xMidYMid meet', focusable: false as const }

/** Xe chạy nhanh dần: các chấm vị trí thưa dần, mũi tên vận tốc. */
function HinhXe() {
  return (
    <svg {...SVG}>
      <rect x="0" y="66" width="160" height="30" fill="var(--ground)" />
      <rect x="0" y="66" width="160" height="10" fill="var(--grid)" stroke="var(--ink)" strokeWidth="2" />
      {[10, 18, 34, 58, 90].map((x) => (
        <circle key={x} cx={x} cy="71" r="2.8" fill="var(--accent)" />
      ))}
      <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M88 62 V50 L98 48 L104 37 H122 L130 48 L142 51 V62 Z" fill="var(--c-yellow)" />
        <path d="M102 48 L107 41 H120 L125 48 Z" fill="var(--sky)" />
        <circle cx="101" cy="62" r="6" fill="var(--surface)" />
        <circle cx="129" cy="62" r="6" fill="var(--surface)" />
      </g>
      <g stroke="var(--vector-v)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M96 24 H146 M138 17 L146 24 L138 31" />
      </g>
      <text x="80" y="29" fontSize="14" fontWeight="700" fill="var(--vector-v)">v</text>
    </svg>
  )
}

/** Hạt A (tròn) và B (vuông) va chạm tạo thành C (dính nhau). */
function HinhVaCham() {
  return (
    <svg {...SVG}>
      <g stroke="var(--ink)" strokeWidth="2.5">
        <circle cx="28" cy="26" r="9" fill="var(--c-blue)" />
        <circle cx="50" cy="72" r="9" fill="var(--c-blue)" />
        <rect x="68" y="16" width="16" height="16" fill="var(--c-red)" />
        <rect x="14" y="56" width="16" height="16" fill="var(--c-red)" />
        <circle cx="112" cy="50" r="10" fill="var(--c-blue)" />
        <rect x="119" y="41" width="18" height="18" fill="var(--c-red)" />
      </g>
      <g stroke="var(--accent)" strokeWidth="3" strokeLinecap="round">
        <path d="M118 28 V20 M140 32 L146 26 M96 32 L90 26 M118 72 V80 M140 68 L146 74 M96 68 L90 74" />
      </g>
    </svg>
  )
}

/** Lớp kép phospholipid có một kênh protein, phân tử đang đi qua. */
function HinhMang() {
  const x = [8, 22, 36, 50, 110, 124, 138, 152]
  return (
    <svg {...SVG}>
      <g stroke="var(--text-muted)" strokeWidth="2">
        {x.map((v) => (
          <path key={v} d={`M${v - 2} 40 V48 M${v + 2} 40 V48 M${v - 2} 50 V58 M${v + 2} 50 V58`} />
        ))}
      </g>
      <g stroke="var(--ink)" strokeWidth="2">
        {x.map((v) => (
          <g key={v} fill="var(--c-green)">
            <circle cx={v} cy="35" r="5.5" />
            <circle cx={v} cy="63" r="5.5" />
          </g>
        ))}
        <rect x="62" y="25" width="11" height="48" rx="4" fill="var(--c-blue)" />
        <rect x="87" y="25" width="11" height="48" rx="4" fill="var(--c-blue)" />
        <g fill="var(--c-red)">
          <circle cx="80" cy="49" r="5" />
          <circle cx="80" cy="14" r="5" />
          <circle cx="40" cy="12" r="5" />
          <circle cx="118" cy="16" r="5" />
          <circle cx="58" cy="85" r="5" />
        </g>
      </g>
    </svg>
  )
}

/** Parabol với trục đối xứng nét đứt, đỉnh (vuông) và hai nghiệm (tròn). */
function HinhParabol() {
  return (
    <svg {...SVG}>
      <g stroke="var(--text-muted)" strokeWidth="2">
        <path d="M14 58 H146 M56 6 V92" />
      </g>
      <path d="M80 6 V92" stroke="var(--c-green)" strokeWidth="2" strokeDasharray="5 4" />
      <path d="M40 6 Q80 160 120 6" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
      <g stroke="var(--ink)" strokeWidth="2">
        <circle cx="57.6" cy="58" r="4.5" fill="var(--c-red)" />
        <circle cx="102.4" cy="58" r="4.5" fill="var(--c-red)" />
        <rect x="75.5" y="78.5" width="9" height="9" fill="var(--c-green)" />
      </g>
    </svg>
  )
}

/** Dãy đèn biểu diễn số nhị phân 11001 = 25. */
function HinhDayBit() {
  return (
    <svg {...SVG}>
      {[1, 1, 0, 0, 1].map((b, i) => (
        <g key={i}>
          <text x={24 + i * 28} y="22" fontSize="12" fontWeight="700" textAnchor="middle" fill="var(--text-muted)">
            {2 ** (4 - i)}
          </text>
          <circle cx={24 + i * 28} cy="46" r="11.5" fill={b ? 'var(--c-yellow)' : 'var(--surface)'} stroke="var(--ink)" strokeWidth="2.5" />
          <text x={24 + i * 28} y="51" fontSize="14" fontWeight="700" textAnchor="middle" fill={b ? 'var(--ink)' : 'var(--text-muted)'}>
            {b}
          </text>
        </g>
      ))}
      <text x="80" y="84" fontSize="16" fontWeight="700" textAnchor="middle" fill="var(--text-h)">
        = 25
      </text>
    </svg>
  )
}

/** Hai chú vịt tạo hai chùm vòng sóng, phao cười ở giữa. */
function HinhGiaoThoa() {
  return (
    <svg {...SVG}>
      <rect x="-80" y="0" width="320" height="96" fill="var(--sky)" />
      <g fill="none" stroke="var(--c-blue)" strokeWidth="3" opacity="0.7">
        {[18, 32, 46].map((r) => (
          <g key={r}>
            <circle cx="38" cy="30" r={r} />
            <circle cx="122" cy="30" r={r} />
          </g>
        ))}
      </g>
      {[38, 122].map((x, i) => (
        <g key={x} transform={`translate(${x} 30) scale(${i === 0 ? 1 : -1} 1)`} stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M-15 -3 Q-13 9 0 9 Q12 9 11 -2 Q0 -3 -6 0 Q-11 0 -15 -3 Z" fill="var(--c-yellow)" />
          <ellipse cx="15" cy="-8" rx="4.5" ry="2.2" fill="var(--c-red)" />
          <circle cx="6" cy="-9" r="7" fill="var(--c-yellow)" />
          <circle cx="8" cy="-10" r="1.3" fill="var(--ink)" stroke="none" />
        </g>
      ))}
      <g stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round">
        <line x1="80" y1="54" x2="80" y2="46" />
        <circle cx="80" cy="67" r="13" fill="var(--surface)" />
        <path d="M67.5 63 A13 13 0 0 1 92.5 63 Z" fill="var(--c-red)" />
        <path d="M75 70 q5 6 10 0" fill="none" />
        <circle cx="75" cy="67" r="0.6" />
        <circle cx="85" cy="67" r="0.6" />
      </g>
    </svg>
  )
}

/** Mặt cười nhỏ dùng chung cho các hình có nhân vật. */
function MatCuoi({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" fill="none">
      <circle cx={x - r * 0.45} cy={y - r * 0.1} r="0.9" fill="var(--ink)" />
      <circle cx={x + r * 0.45} cy={y - r * 0.1} r="0.9" fill="var(--ink)" />
      <path d={`M${x - r * 0.35} ${y + r * 0.3} q${r * 0.35} ${r * 0.4} ${r * 0.7} 0`} />
    </g>
  )
}

/** Buret nhỏ giọt xuống bình tam giác đang chuyển hồng. */
function HinhChuanDo() {
  return (
    <svg {...SVG}>
      <rect x="-80" y="0" width="320" height="96" fill="var(--sky)" />
      <rect x="-80" y="84" width="320" height="12" fill="var(--ground)" />
      <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M-80 84 H240 M118 84 V8 M118 18 H88" fill="none" />
        <rect x="74" y="-6" width="12" height="38" fill="var(--surface)" />
        <rect x="74" y="8" width="12" height="24" fill="var(--c-blue)" />
        <path d="M77 32 H83 L81.5 41 H78.5 Z" fill="var(--surface)" />
        <path d="M69 32 H91" strokeWidth="4" />
        <path d="M71 48 H89 V56 L106 82 Q106 84 103 84 H57 Q54 84 54 82 L71 56 Z" fill="var(--surface)" />
        <path d="M64.5 66 H95.5 L106 82 Q106 84 103 84 H57 Q54 84 54 82 Z" fill="var(--c-red)" fillOpacity="0.45" />
      </g>
      <path d="M80 44 q3.4 5 0 7 q-3.4 -2 0 -7 Z" fill="var(--c-blue)" stroke="var(--ink)" strokeWidth="1.5" />
      <MatCuoi x={80} y={75} r={9} />
    </svg>
  )
}

/** Chậu cây cười dưới nắng, nhả bọt O₂. */
function HinhQuangHop() {
  return (
    <svg {...SVG}>
      <rect x="-80" y="0" width="320" height="96" fill="var(--sky)" />
      <rect x="-80" y="84" width="320" height="12" fill="var(--ground)" />
      <g stroke="var(--c-yellow)" strokeWidth="5" strokeLinecap="round" opacity="0.5">
        <path d="M30 26 L76 22 M30 26 L70 46" />
      </g>
      <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M-80 84 H240" />
        <circle cx="28" cy="25" r="12" fill="var(--c-yellow)" />
        <path d="M88 62 V24" strokeWidth="4" />
        <path d="M88 30 Q78 12 88 5 Q98 12 88 30 Z M88 44 Q70 46 62 32 Q80 26 88 44 Z M88 44 Q106 46 114 32 Q96 26 88 44 Z M88 56 Q74 60 66 48 Q82 42 88 56 Z M88 56 Q102 60 110 48 Q94 42 88 56 Z" fill="var(--c-green)" />
        <path d="M75 63 H101 L98 84 H78 Z" fill="var(--c-red)" />
        <path d="M72 60 H104 V66 H72 Z" fill="var(--c-red)" />
        <circle cx="128" cy="22" r="8.5" fill="var(--surface)" strokeWidth="2" />
        <circle cx="140" cy="44" r="8.5" fill="var(--surface)" strokeWidth="2" />
      </g>
      <g fontSize="8" fontWeight="700" textAnchor="middle" fill="var(--ink)">
        <text x="128" y="25">O₂</text>
        <text x="140" y="47">O₂</text>
      </g>
      <MatCuoi x={28} y={25} r={9} />
      <MatCuoi x={88} y={74} r={8} />
    </svg>
  )
}

/** Tấm ván chạm vào ngọn đồi: tiếp tuyến tại một điểm. */
function HinhDaoHam() {
  return (
    <svg {...SVG}>
      <rect x="-80" y="0" width="320" height="96" fill="var(--sky)" />
      <path d="M-80 92 C20 92 58 34 92 34 C124 34 140 92 240 92 V100 H-80 Z" fill="var(--ground)" stroke="var(--ink)" strokeWidth="2.5" />
      <path d="M22 90 L92 20" stroke="var(--accent)" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="57" cy="55" r="5" fill="var(--c-yellow)" stroke="var(--ink)" strokeWidth="2.5" />
      <text x="104" y="22" fontSize="14" fontWeight="700" fill="var(--ink)">
        f′ &gt; 0
      </text>
    </svg>
  )
}

/** Ống tiêm bịt đầu, pit-tông đang nén các hạt khí. */
function HinhOngTiem() {
  return (
    <svg {...SVG}>
      <rect x="-80" y="0" width="320" height="96" fill="var(--sky)" />
      <rect x="-80" y="78" width="320" height="18" fill="var(--ground)" />
      <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <rect x="18" y="42" width="10" height="12" rx="3" fill="var(--c-red)" />
        <rect x="28" y="28" width="82" height="40" rx="6" fill="var(--surface)" />
        <rect x="84" y="43" width="58" height="10" fill="var(--c-yellow)" />
        <rect x="76" y="30" width="12" height="36" rx="3" fill="var(--ink)" />
        <rect x="138" y="30" width="8" height="36" rx="4" fill="var(--c-yellow)" />
        <path d="M40 28 V36 M52 28 V34 M64 28 V36" fill="none" />
      </g>
      <g fill="var(--c-blue)" stroke="var(--ink)" strokeWidth="1.5">
        <circle cx="38" cy="58" r="5" />
        <circle cx="52" cy="44" r="5" />
        <circle cx="66" cy="57" r="5" />
      </g>
    </svg>
  )
}

/** Pin điện hóa: hai cốc nối bằng cầu muối, dây dẫn thắp sáng bóng đèn. */
function HinhPin() {
  return (
    <svg {...SVG}>
      <rect x="-80" y="0" width="320" height="96" fill="var(--sky)" />
      <rect x="-80" y="84" width="320" height="12" fill="var(--ground)" />
      <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M42 44 V16 H118 V44" fill="none" />
        <circle cx="80" cy="16" r="11" fill="var(--c-yellow)" />
        <rect x="22" y="60" width="44" height="24" fill="var(--c-blue)" opacity="0.45" stroke="none" />
        <rect x="94" y="60" width="44" height="24" fill="var(--c-blue)" opacity="0.8" stroke="none" />
        <path d="M22 46 V84 H66 V46 M94 46 V84 H138 V46" fill="none" />
        <rect x="37" y="38" width="10" height="38" fill="var(--surface)" />
        <rect x="113" y="38" width="10" height="38" fill="var(--c-red)" />
        <path d="M58 74 V50 Q58 42 66 42 H94 Q102 42 102 50 V74" fill="none" stroke="var(--ink)" strokeWidth="9" />
        <path d="M58 74 V50 Q58 42 66 42 H94 Q102 42 102 50 V74" fill="none" stroke="var(--surface)" strokeWidth="4.5" />
      </g>
      <MatCuoi x={80} y={16} r={8} />
    </svg>
  )
}

/** Bốn kiểu hạt đậu ở đời F₂: vàng trơn, vàng nhăn, xanh trơn, xanh nhăn. */
function HinhMendel() {
  const nhan = 'q4 -5 9 -2 q7 -1 7 6 q5 5 0 10 q0 8 -8 7 q-5 5 -10 0 q-8 0 -7 -8 q-4 -6 1 -10 q0 -5 8 -3 Z'
  return (
    <svg {...SVG}>
      <rect x="-80" y="0" width="320" height="96" fill="var(--sky)" />
      <rect x="-80" y="70" width="320" height="26" fill="var(--ground)" />
      <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
        <circle cx="32" cy="50" r="22" fill="var(--c-yellow)" />
        <path d={`M72 45 ${nhan}`} fill="var(--c-yellow)" />
        <circle cx="112" cy="54" r="13" fill="var(--c-green)" />
        <path d={`M138 58 q3 -4 7 -1 q5 0 4 5 q3 4 -1 7 q-1 5 -6 4 q-5 2 -7 -3 q-4 -2 -2 -7 q0 -4 5 -5 Z`} fill="var(--c-green)" />
      </g>
      <MatCuoi x={32} y={50} r={14} />
      <text x="80" y="22" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink)">
        9 : 3 : 3 : 1
      </text>
    </svg>
  )
}

/** Bức tường mái cong đang lát gạch, còn hở dưới mái. */
function HinhTichPhan() {
  return (
    <svg {...SVG}>
      <rect x="-80" y="0" width="320" height="96" fill="var(--sky)" />
      <rect x="-80" y="82" width="320" height="14" fill="var(--ground)" />
      <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M26 82 V46 Q80 -4 134 46 V82 Z" fill="var(--surface)" />
        <g fill="var(--c-yellow)" strokeWidth="2">
          <rect x="26" y="46" width="27" height="36" />
          <rect x="53" y="28" width="27" height="54" />
          <rect x="80" y="28" width="27" height="54" />
          <rect x="107" y="46" width="27" height="36" />
        </g>
        <path d="M26 82 V46 Q80 -4 134 46 V82" fill="none" />
      </g>
      <MatCuoi x={66.5} y={44} r={9} />
      <MatCuoi x={93.5} y={44} r={9} />
    </svg>
  )
}
