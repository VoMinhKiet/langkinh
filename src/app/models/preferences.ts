// Model: các tùy chọn giao diện (theme, màu, đồ của Lăng, máy chiếu, con trỏ, hiệu ứng, tự chạy, tốc độ, âm thanh). Thuần TS + localStorage, không React.
// Mỗi tùy chọn là một `Pref` (khóa lưu + cách mã hóa + hàm áp lên trang); cách lưu an toàn nằm ở storage.ts.

import { CON_TRO, type ConTro } from '../../engine/models/giang.ts'
import { boBaiCodec } from './boBai.ts'
import { MAU_TIA, tuDoCodec, type MauTia, type MonDo } from './dienMao.ts'
import { baiNhapCodec, KIEU_PHIM, tienDoCodec, type BaiNhap, type KieuPhim, type TienDo } from './lap-trinh/tienDo.ts'
import { soKhamPhaCodec } from './mucPhanUng.ts'
import { boKhoa, boolCodec, enumCodec, loadPref, type Pref } from './storage.ts'
import { daXongCodec, lopCodec, vuaXemCodec, type LopChon } from './trangChu.ts'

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

export function applyMauTia(mau: MauTia): void {
  document.documentElement.dataset.mauTia = mau
}

export function applyTuDo(mac: readonly MonDo[]): void {
  document.documentElement.dataset.doLang = mac.join(' ')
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

/** Tốc độ lúc vừa mở bài, là một trong các nút tốc độ dưới hình. */
export const TOC_DO_MO_BAI = ['0.5', '1', '2'] as const
export type TocDoMoBai = (typeof TOC_DO_MO_BAI)[number]
export const PREF_TOC_DO: Pref<TocDoMoBai> = { key: 'langkinh.tocDo', codec: enumCodec(TOC_DO_MO_BAI, '1') }

/** Kiểu con trỏ chuột khi đưa lên hình. */
export const PREF_CON_TRO: Pref<ConTro> = { key: 'langkinh.conTro', codec: enumCodec(CON_TRO.map((c) => c.id), 'thuong') }

/** Màu nhấn của app; 'goc' là màu sẵn có của giao diện đang chọn. */
export const PREF_MAU_TIA: Pref<MauTia> = { key: 'langkinh.mauTia', codec: enumCodec(MAU_TIA.map((m) => m.id), 'goc'), apply: applyMauTia }

/** Các món Lăng đang mặc. */
export const PREF_TU_DO: Pref<MonDo[]> = { key: 'langkinh.tuDo', codec: tuDoCodec, apply: applyTuDo }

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

/** Mã các bài đã tự đóng dấu "Đã xong", để đánh dấu ở trang chủ. */
export const PREF_DA_XONG: Pref<string[]> = { key: 'langkinh.daXong', codec: daXongCodec }

/** Bộ bài của tôi: mã các bài đã ghim, theo thứ tự sẽ dạy. */
export const PREF_BO_BAI: Pref<string[]> = { key: 'langkinh.boBai', codec: boBaiCodec }

/** Sổ khám phá: các phản ứng đã tự trộn ra ở trang Phản ứng hóa học. */
export const PREF_SO_KHAM_PHA: Pref<string[]> = { key: 'langkinh.soKhamPha', codec: soKhamPhaCodec }

/** Góc lập trình: những câu đã làm đúng, bài viết tự do còn dở, và kiểu bàn phím trên điện thoại. */
export const PREF_LT_TIEN_DO: Pref<TienDo> = { key: 'langkinh.lapTrinh', codec: tienDoCodec }
export const PREF_LT_NHAP: Pref<BaiNhap> = { key: 'langkinh.lapTrinhNhap', codec: baiNhapCodec }
export const PREF_LT_PHIM: Pref<KieuPhim> = { key: 'langkinh.lapTrinhPhim', codec: enumCodec(KIEU_PHIM, 'lang') }

/** Áp mọi tùy chọn đã lưu lên trang lúc khởi động (trước khi vẽ React, để không bị nháy giao diện). */
export function applyPreferences(): void {
  boKhoa('langkinh.daXem') // bản trước tự đánh dấu mọi bài vừa mở ra: bỏ hẳn, không đổi thành dấu "Đã xong"
  applyTheme(loadPref(PREF_THEME))
  applyProjector(loadPref(PREF_PROJECTOR))
  applyEffects(loadPref(PREF_EFFECTS))
  applySound(loadPref(PREF_SOUND))
  applyMauTia(loadPref(PREF_MAU_TIA))
  applyTuDo(loadPref(PREF_TU_DO))
}
