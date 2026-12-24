import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react'

interface Keo {
  tu: number
  den: number
  /** Đã kéo bao xa so với chỗ cũ (px). */
  d: number
  /** Khoảng cách giữa hai hàng (px). */
  buoc: number
}

/**
 * Kéo một hàng lên xuống để đổi thứ tự, bằng chuột, ngón tay hoặc phím mũi tên. Trong lúc kéo chỉ dời hình, thả ra mới gọi `xep`.
 * `doi(i)` là khoảng dời (px) của hàng thứ i, `thu(i)` là số thứ tự; `nam(i)` gắn vào tay nắm của hàng đó (thẻ <li> phải là tổ tiên của tay nắm).
 */
export function useKeoXep(so: number, xep: (tu: number, den: number) => void) {
  const [keo, setKeo] = useState<Keo | null>(null)
  const go = useRef<(() => void) | null>(null)
  useEffect(() => () => go.current?.(), [])

  const nam = useCallback(
    (i: number) => ({
      onPointerDown: (e: ReactPointerEvent<HTMLElement>) => {
        const li = e.currentTarget.closest('li')
        if (!li || e.button !== 0) return
        const ke = (li.nextElementSibling ?? li.previousElementSibling) as HTMLElement | null
        const buoc = ke ? Math.abs(ke.offsetTop - li.offsetTop) : li.offsetHeight
        const y0 = e.clientY
        let dang: Keo = { tu: i, den: i, d: 0, buoc }
        const di = (v: PointerEvent) => {
          const d = Math.max(-i * buoc, Math.min((so - 1 - i) * buoc, v.clientY - y0))
          dang = { ...dang, d, den: i + Math.round(d / buoc) }
          setKeo(dang)
        }
        const tha = (v: PointerEvent) => {
          go.current?.()
          if (v.type === 'pointerup' && dang.den !== i) xep(i, dang.den)
        }
        go.current = () => {
          window.removeEventListener('pointermove', di)
          window.removeEventListener('pointerup', tha)
          window.removeEventListener('pointercancel', tha)
          go.current = null
          setKeo(null)
        }
        window.addEventListener('pointermove', di)
        window.addEventListener('pointerup', tha)
        window.addEventListener('pointercancel', tha)
      },
      onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
        const den = e.key === 'ArrowUp' ? i - 1 : e.key === 'ArrowDown' ? i + 1 : -1
        if (den < 0 || den >= so) return
        e.preventDefault()
        xep(i, den)
      },
    }),
    [so, xep],
  )
  const doi = (i: number): number => {
    if (!keo) return 0
    if (i === keo.tu) return keo.d
    if (i > keo.tu && i <= keo.den) return -keo.buoc
    return i < keo.tu && i >= keo.den ? keo.buoc : 0
  }
  /** Số thứ tự của hàng i, tính luôn chỗ sắp thả. */
  const thu = (i: number): number => (!keo ? i : i === keo.tu ? keo.den : i + Math.sign(doi(i))) + 1
  return { nam, doi, thu, dangKeo: keo?.tu ?? null }
}
