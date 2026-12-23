import { useCallback } from 'react'
import { PREF_PROJECTOR } from '../models/preferences.ts'
import { usePersistentState } from './usePersistentState.ts'
import { usePhimTat } from './usePhimTat.ts'

/** Chế độ máy chiếu, phím P bật/tắt. Nhiều nơi cùng dùng hook này (thanh đầu trang, bảng Cài đặt) nhưng mỗi lần bấm chỉ đổi một lần. */
export function useProjectorMode() {
  const [projector, setProjector] = usePersistentState(PREF_PROJECTOR)
  const toggleProjector = useCallback(() => setProjector((prev) => !prev), [setProjector])
  usePhimTat('p', toggleProjector)
  return { projector, toggleProjector }
}
