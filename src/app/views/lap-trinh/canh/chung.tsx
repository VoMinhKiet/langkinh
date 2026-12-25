import type { CSSProperties, ReactNode } from 'react'
import type { CanhLuc } from '../../../models/lap-trinh/chieu.ts'
import { INK } from './nho.ts'

export interface CanhProps {
  c: CanhLuc
  /** Giá trị đang chọn trên các nút chỉnh, theo thứ tự. */
  nut: readonly string[]
}

export function Khung({ nhan, children }: { nhan: string; children: ReactNode }) {
  return <svg className="lt-canh" viewBox="0 0 360 200" role="img" aria-label={nhan}>{children}</svg>
}
/** Chữ trong cảnh. */
export function T({ x, y, co = 14, giua = true, dam = true, mau = INK, children }: { x: number; y: number; co?: number; giua?: boolean; dam?: boolean; mau?: string; children: ReactNode }) {
  return <text x={x} y={y} fontSize={co} fontWeight={dam ? 800 : 600} textAnchor={giua ? 'middle' : 'start'} fill={mau}>{children}</text>
}
export function Mat({ x, y, r = 10, vui = true, ngac, mau = INK }: { x: number; y: number; r?: number; vui?: boolean; ngac?: boolean; mau?: string }) {
  const d = r * 0.42
  return (
    <g stroke={mau} strokeWidth={Math.max(1.3, r * 0.14)} strokeLinecap="round" fill="none">
      <path d={`M${x - d} ${y - r * 0.12}v.01M${x + d} ${y - r * 0.12}v.01`} strokeWidth={r * 0.28} />
      {ngac ? <circle cx={x} cy={y + r * 0.4} r={r * 0.16} /> : <path d={vui ? `M${x - d * 0.8} ${y + r * 0.26}q${d * 0.8} ${r * 0.4} ${d * 1.6} 0` : `M${x - d * 0.8} ${y + r * 0.5}q${d * 0.8} ${-r * 0.36} ${d * 1.6} 0`} />}
    </g>
  )
}
/** Người đứng, `y` là gót chân, `cao` là chiều cao. */
export function Nguoi({ x, y, cao = 60, ao = 'var(--c-blue)', vui, ngac, toc = 0, style }: { x: number; y: number; cao?: number; ao?: string; vui?: boolean; ngac?: boolean; toc?: number; style?: CSSProperties }) {
  const r = cao * 0.2
  const dau = y - cao + r
  return (
    <g stroke={INK} strokeWidth="2" strokeLinejoin="round" style={style}>
      <path d={`M${x - r * 0.45} ${y - cao * 0.22}V${y}M${x + r * 0.45} ${y - cao * 0.22}V${y}`} strokeWidth="4" strokeLinecap="round" />
      <path d={`M${x - r * 0.95} ${y - cao * 0.18}q0 ${-cao * 0.42} ${r * 0.95} ${-cao * 0.42}t${r * 0.95} ${cao * 0.42}z`} fill={ao} />
      <circle cx={x} cy={dau} r={r} fill="var(--da-nguoi)" />
      <path d={toc % 2 ? `M${x - r} ${dau + r * 0.7}q${-r * 0.35} ${-r * 1.9} ${r} ${-r * 1.75}t${r} ${r * 1.75}q${-r * 0.1} ${-r} ${-r * 0.6} ${-r * 1.15}q${-r * 0.5} ${r * 0.25} ${-r * 0.9} ${r * 0.1}q${-r * 0.4} ${r * 0.2} ${-r * 0.5} ${r * 1.05}z` : `M${x - r} ${dau - r * 0.1}q${r * 0.05} ${-r} ${r} ${-r * 0.95}t${r} ${r * 0.95}q${-r * 0.7} ${-r * 0.1} ${-r} ${-r * 0.45}q${-r * 0.4} ${r * 0.4} ${-r} ${r * 0.45}z`} fill={INK} stroke="none" />
      <Mat x={x} y={dau + r * 0.18} r={r * 0.92} vui={vui ?? true} ngac={ngac} />
    </g>
  )
}
/** Bong bóng thoại, đuôi chỉ xuống trái hoặc phải. */
export function Noi({ x, y, w, h, duoi = 'trai', children }: { x: number; y: number; w: number; h: number; duoi?: 'trai' | 'phai'; children: ReactNode }) {
  const dx = duoi === 'trai' ? x + 16 : x + w - 16
  return (
    <g>
      <path d={`M${x + 10} ${y}h${w - 20}a10 10 0 0 1 10 10v${h - 20}a10 10 0 0 1-10 10H${duoi === 'trai' ? dx + 14 : dx + 4}L${duoi === 'trai' ? dx - 6 : dx + 8} ${y + h + 12}L${duoi === 'trai' ? dx : dx - 12} ${y + h}H${x + 10}a10 10 0 0 1-10-10v${20 - h}a10 10 0 0 1 10-10z`} fill="var(--surface)" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {children}
    </g>
  )
}
export const Dat = ({ y = 172, mau = 'var(--ground)' }: { y?: number; mau?: string }) => <><rect y={y} width="360" height={200 - y} fill={mau} /><path d={`M0 ${y}H360`} stroke={INK} strokeWidth="2" /></>
