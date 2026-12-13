import { PREF_THEME, type Theme } from '../models/preferences.ts'
import { usePersistentState } from './usePersistentState.ts'

export function useTheme() {
  const [theme, setTheme] = usePersistentState<Theme>(PREF_THEME)
  return { theme, setTheme }
}
