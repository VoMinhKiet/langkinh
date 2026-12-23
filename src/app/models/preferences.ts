// Model: các tùy chọn giao diện (theme, máy chiếu, hiệu ứng, tự chạy, âm thanh). Thuần TS + localStorage, không React.
// Mỗi tùy chọn là một `Pref` (khóa lưu + cách mã hóa + hàm áp lên trang); cách lưu an toàn nằm ở storage.ts.

import { boolCodec, enumCodec, loadPref, type Pref } from './storage.ts'
import { daXemCodec, lopCodec, vuaXemCodec, type LopChon } from './trangChu.ts'

export type Theme = 'sinhdong' | 'codien'

export const THEMES: { id: Theme; ten: string }[] = [
  { id: 'sinhdong', ten: 'Sinh động' },
  { id: 'codien', ten: 'Cổ điển' },
]

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
}

export function applyProjector(on: boolean): void {
  document.documentElement.classList.toggle('projector', on)
}

export function applyEffects(on: boolean): void {
  document.documentElement.classList.toggle('no-fx', !on)
}

export function applySound(on: boolean): void {
  document.documentElement.dataset.sound = on ? 'on' : 'off'
}

export const PREF_THEME: Pref<Theme> = {
  key: 'langkinh.theme',
  codec: enumCodec(THEMES.map((t) => t.id), 'sinhdong'),
  apply: applyTheme,
}

export const PREF_PROJECTOR: Pref<boolean> = {
  key: 'langkinh.projector',
  codec: boolCodec(false),
  apply: applyProjector,
}

/** Hiệu ứng chuyển động: mặc định bật, chỉ tắt khi người dùng đã chọn tắt. */
export const PREF_EFFECTS: Pref<boolean> = {
  key: 'langkinh.effects',
  codec: boolCodec(true),
  apply: applyEffects,
}

/** Tự chạy khi mở bài: mặc định bật. */
export const PREF_AUTOPLAY: Pref<boolean> = {
  key: 'langkinh.autoplay',
  codec: boolCodec(true),
}

/** Âm thanh hiệu ứng khi bấm nút: mặc định TẮT (phòng học, phòng máy). */
export const PREF_SOUND: Pref<boolean> = {
  key: 'langkinh.sound',
  codec: boolCodec(false),
  apply: applySound,
}

/** Đã xem phần giới thiệu (intro) chưa: mặc định chưa, xem hoặc bỏ qua xong thì nhớ. */
export const PREF_INTRO_SEEN: Pref<boolean> = {
  key: 'langkinh.introSeen',
  codec: boolCodec(false),
}

/** Đã đóng thông báo "app nhớ gì trên máy" chưa: mặc định chưa. */
export const PREF_NOTICE_SEEN: Pref<boolean> = {
  key: 'langkinh.noticeSeen',
  codec: boolCodec(false),
}

/** Lớp đang chọn ở trang chủ: mặc định chưa chọn, trang chủ sẽ hỏi. */
export const PREF_LOP: Pref<LopChon> = { key: 'langkinh.lop', codec: lopCodec }

/** Mã các bài vừa mở, mới nhất đứng đầu, để trang chủ hiện lối vào lại. */
export const PREF_VUA_XEM: Pref<string[]> = { key: 'langkinh.vuaXem', codec: vuaXemCodec }

/** Mã các bài đã mở trên máy này, để đánh dấu trên lộ trình ở trang chủ. */
export const PREF_DA_XEM: Pref<string[]> = { key: 'langkinh.daXem', codec: daXemCodec }

/** Áp mọi tùy chọn đã lưu lên trang lúc khởi động (trước khi vẽ React, để không bị nháy giao diện). */
export function applyPreferences(): void {
  applyTheme(loadPref(PREF_THEME))
  applyProjector(loadPref(PREF_PROJECTOR))
  applyEffects(loadPref(PREF_EFFECTS))
  applySound(loadPref(PREF_SOUND))
}
