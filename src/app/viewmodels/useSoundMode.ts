import { useCallback } from 'react'
import { PREF_SOUND } from '../models/preferences.ts'
import { playTick } from '../models/sound.ts'
import { usePersistentState } from './usePersistentState.ts'

/** Bật/tắt âm thanh hiệu ứng khi bấm nút. Bật lên thì phát thử một tiếng để người dùng biết. */
export function useSoundMode() {
  const [sound, setSound] = usePersistentState(PREF_SOUND)
  const toggleSound = useCallback(() => setSound((prev) => !prev), [setSound])
  const testSound = useCallback(() => playTick(880), [])
  return { sound, toggleSound, testSound }
}
