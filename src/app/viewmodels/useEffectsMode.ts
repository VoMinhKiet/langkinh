import { useCallback, useState } from 'react'
import { applyEffects, loadEffects, saveEffects } from '../models/preferences.ts'

/** Bật/tắt hiệu ứng chuyển động (nút trong Header). Lựa chọn được nhớ lại. */
export function useEffectsMode() {
  const [effects, setEffectsState] = useState<boolean>(loadEffects)

  const toggleEffects = useCallback(() => {
    setEffectsState((prev) => {
      const next = !prev
      applyEffects(next)
      saveEffects(next)
      return next
    })
  }, [])

  return { effects, toggleEffects }
}
