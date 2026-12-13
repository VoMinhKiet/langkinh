import { useCallback, useState } from 'react'
import { applySound, loadSound, saveSound } from '../models/preferences.ts'
import { playTick } from '../models/sound.ts'

/** Bật/tắt âm thanh hiệu ứng khi bấm nút. Bật lên thì phát thử một tiếng để người dùng biết. */
export function useSoundMode() {
  const [sound, setSoundState] = useState<boolean>(loadSound)

  const toggleSound = useCallback(() => {
    setSoundState((prev) => {
      const next = !prev
      applySound(next)
      saveSound(next)
      return next
    })
  }, [])

  const testSound = useCallback(() => playTick(880), [])

  return { sound, toggleSound, testSound }
}
