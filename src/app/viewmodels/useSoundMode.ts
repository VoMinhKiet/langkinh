import { useCallback } from 'react'
import { PREF_SOUND } from '../models/preferences.ts'
import { usePersistentState } from './usePersistentState.ts'

/** Bật/tắt âm thanh hiệu ứng khi bấm nút. Bật lên thì chính cú bấm đó kêu một tiếng (usePressSound), nên người dùng biết ngay là đã bật. */
export function useSoundMode() {
  const [sound, setSound] = usePersistentState(PREF_SOUND)
  const toggleSound = useCallback(() => setSound((prev) => !prev), [setSound])
  return { sound, toggleSound }
}
