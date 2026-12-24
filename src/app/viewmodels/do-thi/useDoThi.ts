import { useEffect, useState, useSyncExternalStore } from 'react'
import { DoThi } from './DoThi.ts'

/** Các hình đang vẽ, giữ trong lúc app mở để sang trang khác rồi quay lại vẫn còn. */
let nho: DoThi | null = null

/** Trạng thái của trang Đồ thị, kèm Ctrl+Z để hoàn tác (đang gõ trong ô thì để trình duyệt tự hoàn tác chữ). */
export function useDoThi(): DoThi {
  const [dt] = useState(() => (nho ??= new DoThi()))
  useSyncExternalStore(dt.subscribe, dt.getSnapshot)
  useEffect(() => {
    dt.vao()
    const phim = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.key.toLowerCase() !== 'z') return
      if (e.target instanceof HTMLInputElement && e.target.type !== 'range') return
      e.preventDefault()
      dt.hoanTac()
    }
    document.addEventListener('keydown', phim)
    return () => {
      document.removeEventListener('keydown', phim)
      dt.roi()
    }
  }, [dt])
  return dt
}
