import { useCallback, useEffect, useRef, useState } from 'react'

/** Chép chữ vào bộ nhớ tạm của máy. `da` là vừa chép xong, hai giây sau thì thôi. */
export function useChep() {
  const [luc, dat] = useState<'chua' | 'da' | 'hong'>('chua')
  const hen = useRef(0)
  useEffect(() => () => window.clearTimeout(hen.current), [])
  const chep = useCallback(async (chu: string) => {
    let ok = true
    try {
      await navigator.clipboard.writeText(chu)
    } catch {
      ok = false
    }
    dat(ok ? 'da' : 'hong')
    window.clearTimeout(hen.current)
    hen.current = window.setTimeout(() => dat('chua'), 2000)
  }, [])
  return { luc, chep }
}
