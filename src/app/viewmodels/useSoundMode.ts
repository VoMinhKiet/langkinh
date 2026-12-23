import { useCallback } from 'react'
import { PREF_SOUND } from '../models/preferences.ts'
import { phatNot, TIENG_THE_BAI } from '../models/sound.ts'
import { usePersistentState } from './usePersistentState.ts'

/** Bật/tắt âm thanh hiệu ứng khi bấm nút. Bật lên thì phát thử một tiếng để người dùng biết. */
export function useSoundMode() {
  const [sound, setSound] = usePersistentState(PREF_SOUND)
  const toggleSound = useCallback(() => setSound((prev) => !prev), [setSound])
  const testSound = useCallback(() => phatNot(TIENG_THE_BAI), [])
  return { sound, toggleSound, testSound }
}
