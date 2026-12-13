import { useCallback, useRef, useState } from 'react'
import { loadPref, savePref, type Pref } from '../models/storage.ts'

/**
 * State React gắn với một tùy chọn được nhớ trong localStorage (đọc an toàn, lỗi thì trả giá trị mặc định).
 * `setValue` cập nhật state, lưu lại và gọi `pref.apply` (vd gắn class lên <html>). Nhận giá trị mới hoặc hàm `(prev) => next`.
 * Việc lưu và áp dụng làm ngoài hàm cập nhật state để không bị chạy hai lần trong StrictMode.
 */
export function usePersistentState<T>(pref: Pref<T>): [T, (next: T | ((prev: T) => T)) => void] {
  const [value, setState] = useState<T>(() => loadPref(pref))
  const latest = useRef<T>(value)

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const v = typeof next === 'function' ? (next as (prev: T) => T)(latest.current) : next
      latest.current = v
      setState(v)
      savePref(pref, v)
      pref.apply?.(v)
    },
    [pref],
  )

  return [value, setValue]
}
