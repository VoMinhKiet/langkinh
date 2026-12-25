import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

/** Máy chiếu từng bước: đứng ở bước nào, đang tự chạy hay không. `nhip` là số ms mỗi bước. */
export function useChieu(soBuoc: number, nhip: number, tuChay = false, dau = 0) {
  const cuoi = Math.max(0, soBuoc - 1)
  const [i, dat] = useState(dau)
  const [chay, datChay] = useState(tuChay)
  const dangO = Math.min(i, cuoi)

  useEffect(() => {
    if (!chay || dangO >= cuoi) return
    const t = window.setTimeout(() => {
      dat(dangO + 1)
      if (dangO + 1 >= cuoi) datChay(false)
    }, nhip)
    return () => window.clearTimeout(t)
  }, [chay, dangO, cuoi, nhip])

  const toi = useCallback((x: number) => { datChay(false); dat(Math.max(0, x)) }, [])
  const doiChay = useCallback(() => {
    if (dangO >= cuoi) { dat(0); datChay(true) } else datChay((c) => !c)
  }, [dangO, cuoi])
  const lamLai = useCallback(() => { dat(0); datChay(true) }, [])
  return useMemo(() => ({ i: dangO, cuoi, chay: chay && dangO < cuoi, toi, doiChay, lamLai }), [dangO, cuoi, chay, toi, doiChay, lamLai])
}
export type Chieu = ReturnType<typeof useChieu>

/** Trả về giá trị cũ cho tới khi `x` đứng yên `ms`, để kéo thanh trượt không chạy lại chương trình liên tục. */
export function useDungYen<T>(x: T, ms: number): T {
  const [y, dat] = useState(x)
  const dau = useRef(true)
  useEffect(() => {
    if (dau.current) { dau.current = false; return }
    const t = window.setTimeout(() => dat(x), ms)
    return () => window.clearTimeout(t)
  }, [x, ms])
  return y
}
