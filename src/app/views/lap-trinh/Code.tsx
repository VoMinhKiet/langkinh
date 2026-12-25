import { Fragment, useEffect, useMemo, useRef } from 'react'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'
import { toMau, type Manh } from '../../models/lap-trinh/toMau.ts'

/** Chữ thường có xen code: phần nằm giữa hai dấu ` hiện như code. */
export function Chu({ children }: { children: string }) {
  return <>{children.split('`').map((p, i) => (i % 2 ? <code key={i} className="lt-c">{p}</code> : <Fragment key={i}>{p}</Fragment>))}</>
}

export function DongCode({ manh }: { manh: readonly Manh[] }) {
  return <>{manh.map((m, i) => (m.k === 'cach' || m.k === 'ten' ? m.t : <span key={i} className={`m-${m.k}`}>{m.t}</span>))}</>
}
/** Dòng dài quá thì xuống dòng, phần rớt xuống thụt sâu hơn đầu dòng một chút. */
const le = (manh: readonly Manh[]) => ({ '--le': `${manh[0]?.k === 'cach' ? manh[0].t.length : 0}ch` }) as React.CSSProperties

interface Props {
  code: string
  ngu: Ngu
  /** Dòng đang chạy, đếm từ 1. */
  dang?: number
  /** Dòng có lỗi. */
  loi?: number
  /** Có thì mỗi dòng là một nút bấm. */
  bam?: (dong: number) => void
  daBam?: Readonly<Record<number, 'dung' | 'sai'>>
  soDong?: boolean
  nhan?: string
}

/** Khối code chỉ để đọc, có tô màu. */
export function Code({ code, ngu, dang, loi, bam, daBam, soDong = true, nhan }: Props) {
  const dong = useMemo(() => toMau(code, ngu), [code, ngu])
  const khung = useRef<HTMLPreElement>(null)

  // Đưa dòng đang chạy vào tầm nhìn, chỉ cuộn trong khung code, không kéo cả trang.
  useEffect(() => {
    const k = khung.current
    const d = dang ? k?.querySelector<HTMLElement>(`[data-n="${dang}"]`) : null
    if (!k || !d || k.scrollHeight <= k.clientHeight) return
    const tren = d.offsetTop - k.clientHeight * 0.38
    k.scrollTop = Math.max(0, tren)
  }, [dang])

  return (
    <pre ref={khung} className="lt-code" data-so={soDong || undefined} aria-label={nhan} tabIndex={0}>
      {dong.map((m, i) => {
        const n = i + 1
        const chung = { 'data-n': n, 'data-dang': dang === n || undefined, 'data-loi': loi === n || undefined, 'data-cham': daBam?.[n], className: 'lt-dong', style: le(m) }
        const ruot = <DongCode manh={m} />
        return bam ? (
          <button key={i} type="button" {...chung} onClick={() => bam(n)} aria-label={`Dòng ${n}: ${m.map((x) => x.t).join('').trim()}`}>{ruot}</button>
        ) : (
          <span key={i} {...chung}>{ruot}{m.length ? null : ' '}</span>
        )
      })}
    </pre>
  )
}
