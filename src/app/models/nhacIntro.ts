// Model: nhạc nhẹ của phần giới thiệu, viết thành danh sách nốt theo giây của phim. Chỉ phát khi người dùng đã bật âm thanh.
// Dùng năm nốt Đô, Rê, Mi, Sol, La: nốt nào ngân chồng lên nhau cũng êm.
import { BONG_CACH, LOI, MOC, TIENG_CACH } from './intro.ts'
import type { Not } from './sound.ts'

/** Tần số (Hz) của nốt cách Đô giữa `n` nửa cung. */
export const nua = (n: number): number => 261.63 * 2 ** (n / 12)
/** Bậc thứ `b` của thang năm nốt, 0 là Đô giữa, âm thì xuống quãng dưới. */
export const bac = (b: number): number => nua([0, 2, 4, 7, 9][((b % 5) + 5) % 5] + 12 * Math.floor(b / 5))

const soTieng = (s: string) => s.split(' ').length
const go = (luc: number, b: number, to: number, dai = 1.1): [number, Not] => [luc, { giong: 'go', hz: bac(b), to, dai }]
const dem = (luc: number, b: number, to: number, dai: number): [number, Not] => [luc, { giong: 'dem', hz: bac(b), to, dai }]
const gio = (luc: number, hz: number, toi: number, to: number, dai: number): [number, Not] => [luc, { giong: 'gio', hz, toi, to, dai }]

/** [giây, nốt], xếp theo thời gian. */
export const NHAC_INTRO: readonly (readonly [number, Not])[] = [
  // đêm: hai nốt nền trầm, câu hỏi lửng lơ, mỗi chữ hiện ra là một tiếng gảy rất khẽ
  dem(0.1, -5, 0.03, 4.4), dem(0.1, -2, 0.02, 4.4),
  go(MOC.nghi, 2, 0.07), go(MOC.nghi + 0.18, 4, 0.06, 1.6),
  ...Array.from({ length: soTieng(LOI.nghi.join(' ')) }, (_, i) => go(MOC.nghi + 0.35 + i * TIENG_CACH, [0, 1, 0, 2, 1, 0, 1, 2, 3, 4][i % 10], 0.02, 0.35)),
  // sao băng lướt xuống, Lăng đáp nhẹ
  gio(MOC.saoBang - 0.1, 2600, 500, 0.05, 1.1),
  ...[14, 12, 11, 9, 7].map((b, i) => go(MOC.saoBang + 0.12 + i * 0.15, b, 0.022 + i * 0.004, 0.9)),
  go(MOC.dap, 0, 0.09, 1.5), go(MOC.dap + 0.02, 3, 0.05, 1.3),
  // Lăng nói: mỗi chữ một nốt, lên giọng ở cuối câu
  ...Array.from({ length: soTieng(LOI.lang) }, (_, i) => go(MOC.noi + 0.2 + i * TIENG_CACH, [5, 6, 5, 7, 6, 8][i % 6], 0.042, i === 5 ? 1.2 : 0.4)),
  // bình minh: hợp âm nở dần, tia nắng, năm màu là năm nốt rải lên
  dem(MOC.binhMinh, -5, 0.042, 4.2), dem(MOC.binhMinh + 0.1, 0, 0.034, 4.2), dem(MOC.binhMinh + 0.2, 2, 0.028, 4.2), dem(MOC.binhMinh + 0.3, 3, 0.026, 4.2),
  go(MOC.tia, 8, 0.05, 1.4),
  ...[3, 5, 6, 7, 8].map((b, i) => go(MOC.xoe + i * 0.085, b, 0.06, 1.5)),
  // bay ra ngoài trời, năm bong bóng, rồi một hợp âm khép lại
  gio(MOC.bay, 420, 1900, 0.055, 1.35),
  ...[5, 6, 7, 8, 10].map((b, i) => go(MOC.bong + i * BONG_CACH, b, 0.055, 1.3)),
  ...[0, 3, 5, 7].map((b, i) => go(MOC.het - 0.5 + i * 0.05, b, 0.06, 2.4)),
].sort((a, b) => a[0] - b[0])
