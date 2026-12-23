import { useCallback, useEffect, useRef, useState } from 'react'
import { loadPref, savePref, type Pref } from '../models/storage.ts'

/** Những nơi đang dùng cùng một tùy chọn (vd nút Máy chiếu và bảng Cài đặt): đổi ở một nơi thì các nơi kia đổi theo. */
const dangDung = new Map<string, Set<(v: unknown) => void>>()

/**
 * State React gắn với một tùy chọn được nhớ trong localStorage (đọc an toàn, lỗi thì trả giá trị mặc định).
 * `setValue` cập nhật state, lưu lại và gọi `pref.apply` (vd gắn class lên <html>). Nhận giá trị mới hoặc hàm `(prev) => next`.
 * Việc lưu và áp dụng làm ngoài hàm cập nhật state để không bị chạy hai lần trong StrictMode.
 */
export function usePersistentState<T>(pref: Pref<T>): [T, (next: T | ((prev: T) => T)) => void] {
  const [value, setState] = useState<T>(() => loadPref(pref))
  const latest = useRef<T>(value)

  useEffect(() => {
    const nhan = (v: unknown) => {
      latest.current = v as T
      setState(v as T)
    }
    const nhom = dangDung.get(pref.key) ?? new Set()
    dangDung.set(pref.key, nhom.add(nhan))
    return () => {
      nhom.delete(nhan)
    }
  }, [pref.key])

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const v = typeof next === 'function' ? (next as (prev: T) => T)(latest.current) : next
      latest.current = v
      setState(v)
      savePref(pref, v)
      pref.apply?.(v)
      dangDung.get(pref.key)?.forEach((nhan) => nhan(v))
    },
    [pref],
  )

  return [value, setValue]
}
