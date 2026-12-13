import { useCallback } from 'react'
import { PREF_AUTOPLAY } from '../models/preferences.ts'
import { usePersistentState } from './usePersistentState.ts'

/** Tự chạy khi mở bài: bật thì mô phỏng chạy ngay, tắt thì mở ra ở trạng thái dừng. Áp dụng từ bài mở sau đó. */
export function useAutoPlay() {
  const [autoPlay, setAutoPlay] = usePersistentState(PREF_AUTOPLAY)
  const toggleAutoPlay = useCallback(() => setAutoPlay((prev) => !prev), [setAutoPlay])
  return { autoPlay, toggleAutoPlay }
}
