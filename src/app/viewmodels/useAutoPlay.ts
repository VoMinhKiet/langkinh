import { useCallback, useState } from 'react'
import { loadAutoPlay, saveAutoPlay } from '../models/preferences.ts'

/** Tự chạy khi mở bài: bật thì mô phỏng chạy ngay, tắt thì mở ra ở trạng thái dừng. Áp dụng từ bài mở sau đó. */
export function useAutoPlay() {
  const [autoPlay, setAutoPlayState] = useState<boolean>(loadAutoPlay)

  const toggleAutoPlay = useCallback(() => {
    setAutoPlayState((prev) => {
      const next = !prev
      saveAutoPlay(next)
      return next
    })
  }, [])

  return { autoPlay, toggleAutoPlay }
}
