// Model: tùy chọn giao diện (theme, chế độ máy chiếu). Thuần TS + localStorage, không React.

export type Theme = 'hoathinh' | 'codien'

export const THEMES: { id: Theme; ten: string }[] = [
  { id: 'hoathinh', ten: 'Hoạt hình' },
  { id: 'codien', ten: 'Cổ điển' },
]

const KEY_THEME = 'langkinh.theme'
const KEY_PROJECTOR = 'langkinh.projector'

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Trình duyệt chặn localStorage (chế độ riêng tư...): bỏ qua, chỉ không nhớ được lựa chọn.
  }
}

export function loadTheme(): Theme {
  const v = readStorage(KEY_THEME)
  return v === 'codien' ? 'codien' : 'hoathinh'
}

export function saveTheme(theme: Theme): void {
  writeStorage(KEY_THEME, theme)
}

export function loadProjector(): boolean {
  return readStorage(KEY_PROJECTOR) === '1'
}

export function saveProjector(on: boolean): void {
  writeStorage(KEY_PROJECTOR, on ? '1' : '0')
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
}

export function applyProjector(on: boolean): void {
  document.documentElement.classList.toggle('projector', on)
}

export function applyPreferences(): void {
  applyTheme(loadTheme())
  applyProjector(loadProjector())
}
