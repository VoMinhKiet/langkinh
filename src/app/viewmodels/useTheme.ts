import { useCallback, useState } from 'react'
import { applyTheme, loadTheme, saveTheme, type Theme } from '../models/preferences.ts'

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(loadTheme)

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t)
    applyTheme(t)
    saveTheme(t)
  }, [])

  return { theme, setTheme }
}
