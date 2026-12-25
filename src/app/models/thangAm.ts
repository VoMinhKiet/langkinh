// Model: bấm nút liên tục thì tiếng kalimba đi lên Đô Rê Mi Pha Son La Si, tới Đô cao có một chuỗi nốt thưởng rồi quay về Đô. Thuần TS.
import type { Not } from './sound.ts'

/** Bảy nốt Đô Rê Mi Pha Son La Si, tính bằng nửa cung từ Đô. */
const NUA_CUNG = [0, 2, 4, 5, 7, 9, 11]
/** Đô của tiếng bấm nút (Hz). */
const DO = 523.25
/** Nghỉ tay lâu hơn ngần này ms thì lần bấm sau lại bắt đầu từ Đô. */
export const NGHI_TAY = 1100
/** Một vòng: từ Đô tới Đô cao. */
export const SO_NOT = 8

/** Tần số của bậc thứ `bac` trên thang Đô trưởng, 0 là Đô, 7 là Đô cao. */
export const tanSo = (bac: number): number => DO * 2 ** ((12 * Math.floor(bac / 7) + NUA_CUNG[bac % 7]) / 12)

/** Tai nghe nốt cao to hơn, nên lên cao thì gảy nhẹ tay lại. */
const gay = (bac: number, to: number, dai: number): Not => ({ giong: 'go', hz: tanSo(bac), to: to * (DO / tanSo(bac)) ** 0.3, dai })

/** Chuỗi nốt thưởng ở Đô cao: [trễ bao nhiêu ms, nốt]. */
export const NOT_THUONG: readonly (readonly [number, Not])[] = [9, 11, 14, 16, 18, 21].map((bac, i) => [90 + i * 62, gay(bac, 0.045, 0.9)])

/** Nhớ đang ở nốt nào của thang âm. */
export class ThangAm {
  private bac = -1
  private luc = -Infinity
  /** Một lần bấm ở thời điểm `luc` (ms). `thuong`: vừa lên tới Đô cao. */
  bam(luc: number): { not: Not; thuong: boolean } {
    this.bac = luc - this.luc > NGHI_TAY ? 0 : (this.bac + 1) % SO_NOT
    this.luc = luc
    return { not: gay(this.bac, 0.06, 0.35 + this.bac * 0.02), thuong: this.bac === SO_NOT - 1 }
  }
}
