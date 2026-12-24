import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import { docHang } from '../../models/do-thi/go.ts'

interface Props {
  /** Chữ của giá trị đang dùng, hiện khi không gõ. */
  chu: string
  nhan: string
  /** Nhận số vừa đọc được. */
  dat: (x: number) => void
  hopLe?: (x: number) => boolean
  dang?: boolean
  onFocus?: () => void
  /** Mũi tên lên, xuống. */
  nhich?: (dau: 1 | -1) => void
}

/** Ô nhập số nhận 1,5 · 1/2 · π/2. Đang gõ dở thì giữ nguyên chữ, rời ô thì trở về giá trị đang dùng. */
export function ONhapSo({ chu, nhan, dat, hopLe, dang, onFocus, nhich }: Props) {
  const [nhap, setNhap] = useState<string | null>(null)
  const hien = nhap ?? chu
  const doc = (s: string): number => {
    const x = docHang(s)
    return hopLe && !hopLe(x) ? NaN : x
  }
  const phim = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') e.currentTarget.blur()
    if (!nhich || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return
    e.preventDefault()
    setNhap(null)
    nhich(e.key === 'ArrowUp' ? 1 : -1)
  }
  const sai = nhap !== null && !Number.isFinite(doc(nhap))
  return (
    <input
      type="text"
      inputMode="text"
      autoComplete="off"
      aria-label={nhan}
      aria-invalid={sai || undefined}
      data-dang={dang || undefined}
      style={{ '--n': Math.max(2, hien.length) } as CSSProperties}
      value={hien}
      onFocus={(e) => {
        onFocus?.()
        e.currentTarget.select()
      }}
      onChange={(e) => {
        const s = e.target.value
        setNhap(s)
        const x = doc(s)
        if (Number.isFinite(x)) dat(x)
      }}
      onBlur={() => setNhap(null)}
      onKeyDown={phim}
    />
  )
}
