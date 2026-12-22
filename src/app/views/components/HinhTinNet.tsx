// Nét vẽ chung cho hình thẻ bài Tin học: nền, biểu tượng, khung, chữ. Hình hiện rất nhỏ nên nét dày, vật to.
import type { CSSProperties, ReactNode } from 'react'
import { BIEU_TUONG, type NetVe, type TenBieuTuong } from '../../../engine/views/bieuTuong.ts'

export type Mau = 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'surface' | 'grid' | 'ink' | 'sky' | 'none'
const MAU: Record<Mau, string> = { red: 'var(--c-red)', blue: 'var(--c-blue)', green: 'var(--c-green)', yellow: 'var(--c-yellow)', purple: 'var(--c-purple)', surface: 'var(--surface)', grid: 'var(--grid)', ink: 'var(--ink)', sky: 'var(--sky)', none: 'none' }
const mauBieuTuong = (m: NetVe[0]): string => (m === '' ? 'none' : m === 'accent' || m === 'particle2' ? MAU.purple : MAU[m])
const NET: CSSProperties = { stroke: 'var(--ink)', strokeLinejoin: 'round', strokeLinecap: 'round' }

/** Nền màu nhạt có quầng sáng phía sau vật chính. */
export function N({ m, children }: { m: Mau; children: ReactNode }) {
  return (
    <svg className="hinh-svg" viewBox="0 0 160 96" preserveAspectRatio="xMidYMid slice" focusable={false}>
      <rect width="160" height="96" fill={MAU.surface} />
      <rect width="160" height="96" fill={MAU[m]} opacity="0.32" />
      <circle cx="80" cy="52" r="46" fill={MAU.surface} opacity="0.75" />
      {children}
    </svg>
  )
}
/** Biểu tượng tâm (x, y), cạnh s. */
export function B({ t, x, y, s, q = 0 }: { t: TenBieuTuong; x: number; y: number; s: number; q?: number }) {
  const k = s / 24
  return (
    <g transform={`translate(${x} ${y}) rotate(${q}) scale(${k}) translate(-12 -12)`} style={NET} strokeWidth={Math.min(2, 3.2 / k)}>
      {(BIEU_TUONG[t] as readonly NetVe[]).map(([m, d], i) => <path key={i} d={d} fill={mauBieuTuong(m)} stroke={m === 'ink' ? 'none' : undefined} />)}
    </g>
  )
}
/** Hình chữ nhật bo góc, tính từ góc trên trái. */
export function R({ x, y, w, h, m = 'surface', r = 5, n = 3.4, q = 0 }: { x: number; y: number; w: number; h: number; m?: Mau; r?: number; n?: number; q?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={MAU[m]} style={NET} strokeWidth={n} stroke={n ? undefined : 'none'} transform={q ? `rotate(${q} ${x + w / 2} ${y + h / 2})` : undefined} strokeOpacity={n ? 1 : 0} />
}
/** Hình tròn. */
export function C({ x, y, r, m = 'surface', n = 3.4 }: { x: number; y: number; r: number; m?: Mau; n?: number }) {
  return <circle cx={x} cy={y} r={r} fill={MAU[m]} style={NET} strokeWidth={n} strokeOpacity={n ? 1 : 0} />
}
/** Đường nét; `m` là màu tô, `c` là màu nét. */
export function P({ d, m = 'none', c = 'ink', n = 3.6, dut }: { d: string; m?: Mau; c?: Mau; n?: number; dut?: string }) {
  return <path d={d} fill={MAU[m]} style={{ ...NET, stroke: MAU[c] }} strokeWidth={n} strokeDasharray={dut} />
}
/** Chữ căn giữa quanh (x, y). */
export function T({ x, y, s, m = 'ink', ma, children }: { x: number; y: number; s: number; m?: Mau; ma?: boolean; children: string }) {
  return <text x={x} y={y} fontSize={s} fontWeight={800} textAnchor="middle" dominantBaseline="central" fill={MAU[m]} fontFamily={ma ? 'Consolas, monospace' : undefined}>{children}</text>
}
/** Mặt cười, không có vòng đầu. */
export function M({ x, y, r = 12 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x - r * 0.42} cy={y - r * 0.1} r={r * 0.15} fill={MAU.ink} />
      <circle cx={x + r * 0.42} cy={y - r * 0.1} r={r * 0.15} fill={MAU.ink} />
      <path d={`M${x - r * 0.32} ${y + r * 0.28}q${r * 0.32} ${r * 0.36} ${r * 0.64} 0`} style={NET} fill="none" strokeWidth={r * 0.17} />
    </g>
  )
}
/** Cái đầu có tóc. */
export function D({ x, y, r, m = 'yellow' }: { x: number; y: number; r: number; m?: Mau }) {
  return (
    <g>
      <C x={x} y={y} r={r} m={m} n={3} />
      <path d={`M${x - r} ${y - r * 0.1}A${r} ${r} 0 0 1 ${x + r} ${y - r * 0.1}Q${x} ${y - r * 0.75} ${x - r} ${y - r * 0.1}z`} fill={MAU.ink} />
      <M x={x} y={y + r * 0.25} r={r * 0.85} />
    </g>
  )
}
/** Cửa sổ trình duyệt. */
export function W({ x, y, w, h, m = 'blue' }: { x: number; y: number; w: number; h: number; m?: Mau }) {
  return (
    <g>
      <R x={x} y={y} w={w} h={h} r={7} />
      <path d={`M${x} ${y + 15}V${y + 7}a7 7 0 0 1 7-7H${x + w - 7}a7 7 0 0 1 7 7V${y + 15}z`} fill={MAU[m]} style={NET} strokeWidth={3.4} />
      {[0, 1, 2].map((i) => <circle key={i} cx={x + 10 + i * 9} cy={y + 7.8} r="2.6" fill={MAU.surface} />)}
    </g>
  )
}
/** Khối trụ cơ sở dữ liệu tâm x, đỉnh y. */
export function V({ x, y, w, h, m }: { x: number; y: number; w: number; h: number; m: Mau }) {
  const e = w * 0.17
  return (
    <g style={NET} strokeWidth={3.4}>
      <path d={`M${x - w / 2} ${y + e}V${y + h - e}a${w / 2} ${e} 0 0 0 ${w} 0V${y + e}z`} fill={MAU[m]} />
      <ellipse cx={x} cy={y + e} rx={w / 2} ry={e} fill={MAU.surface} />
    </g>
  )
}
