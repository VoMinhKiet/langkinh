import { useCallback } from 'react'
import { PREF_EFFECTS } from '../models/preferences.ts'
import { usePersistentState } from './usePersistentState.ts'

/** Bật/tắt hiệu ứng chuyển động (trong bảng Cài đặt). Lựa chọn được nhớ lại. */
export function useEffectsMode() {
  const [effects, setEffects] = usePersistentState(PREF_EFFECTS)
  const toggleEffects = useCallback(() => setEffects((prev) => !prev), [setEffects])
  return { effects, toggleEffects }
}
