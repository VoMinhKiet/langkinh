import { THEMES, type Theme } from '../../models/preferences.ts'

interface Props {
  theme: Theme
  onChange: (t: Theme) => void
}

export function ThemeToggle({ theme, onChange }: Props) {
  return (
    <div className="nhom-nut" role="group" aria-label="Giao diện">
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          className="nut nut-nho"
          aria-pressed={theme === t.id}
          onClick={() => onChange(t.id)}
        >
          {t.ten}
        </button>
      ))}
    </div>
  )
}
