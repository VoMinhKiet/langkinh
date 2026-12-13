// Model: tùy chọn giao diện (theme, máy chiếu, hiệu ứng, tự chạy, âm thanh). Thuần TS + localStorage, không React.

export type Theme = 'sinhdong' | 'codien'

export const THEMES: { id: Theme; ten: string }[] = [
  { id: 'sinhdong', ten: 'Sinh động' },
  { id: 'codien', ten: 'Cổ điển' },
]

const KEY_THEME = 'langkinh.theme'
const KEY_PROJECTOR = 'langkinh.projector'
const KEY_EFFECTS = 'langkinh.effects'
const KEY_AUTOPLAY = 'langkinh.autoplay'
const KEY_SOUND = 'langkinh.sound'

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
  return v === 'codien' ? 'codien' : 'sinhdong'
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

/** Hiệu ứng chuyển động: mặc định bật, chỉ tắt khi người dùng đã chọn tắt. */
export function loadEffects(): boolean {
  return readStorage(KEY_EFFECTS) !== '0'
}

export function saveEffects(on: boolean): void {
  writeStorage(KEY_EFFECTS, on ? '1' : '0')
}

export function applyEffects(on: boolean): void {
  document.documentElement.classList.toggle('no-fx', !on)
}

/** Tự chạy khi mở bài: mặc định bật. */
export function loadAutoPlay(): boolean {
  return readStorage(KEY_AUTOPLAY) !== '0'
}

export function saveAutoPlay(on: boolean): void {
  writeStorage(KEY_AUTOPLAY, on ? '1' : '0')
}

/** Âm thanh hiệu ứng khi bấm nút: mặc định TẮT (phòng học, phòng máy). */
export function loadSound(): boolean {
  return readStorage(KEY_SOUND) === '1'
}

export function saveSound(on: boolean): void {
  writeStorage(KEY_SOUND, on ? '1' : '0')
}

export function applySound(on: boolean): void {
  document.documentElement.dataset.sound = on ? 'on' : 'off'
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
  applyEffects(loadEffects())
  applySound(loadSound())
}
