// Trạng thái chung của bài chạy từng dòng: đang ở bước thứ mấy của một "vết" có sẵn. Thuần TS.
//
// MỘT QUY ƯỚC CHO MỌI BÀI: ở bước i, dòng đang tô, lời kể và hình đều nói về cùng bước i.
// Vừa sang bước i thì dòng i sáng lên và lời kể đổi ngay, hình đi từ kết quả của bước i − 1 tới kết quả của bước i
// trong phần đầu nhịp (`vaoBuoc` tăng từ 0 tới 1), phần còn lại của nhịp hình đứng yên cho người học đọc.
// Bấm Tiến lúc đang dừng thì engine cho chạy nốt đoạn chuyển động này rồi dừng lại (xem `dangVao`).

export interface TungDong {
  t: number
  /** Bước đang xem, từ 0. */
  i: number
  /** Tổng số bước của vết. */
  tong: number
  /** Đã vào bước i tới đâu, tăng đều từ 0 tới 1. Bước mở đầu không có gì trước nó nên luôn là 1. */
  u: number
}

/** Đoạn chuyển động đầu mỗi bước dài chừng này phần của nhịp, và không quá ngần này giây. */
const PHAN_VAO = 0.5
const GIAY_VAO = 1.1

export const batDau = (tong: number): TungDong => ({ t: 0, i: 0, tong, u: 1 })

export function tienThoiGian(s: TungDong, dt: number, nhip: number): void {
  s.t += dt
  s.i = Math.max(0, Math.min(s.tong - 1, Math.floor(s.t / nhip + 1e-6)))
  const u = (s.t - s.i * nhip) / Math.min(nhip * PHAN_VAO, GIAY_VAO)
  s.u = s.i === 0 || u > 1 - 1e-6 ? 1 : Math.max(0, u)
}

/** Hình đang chuyển từ bước trước sang bước này, chưa tới nơi. */
export const dangVao = (s: TungDong): boolean => s.u < 1

export const hetVet = (s: TungDong): boolean => s.i >= s.tong - 1 && !dangVao(s)

/** Bước liền trước, là nơi hình xuất phát. */
export const buocCu = (s: TungDong): number => Math.max(0, s.i - 1)

/** Mức đã đi từ bước trước tới bước này: tăng mượt từ 0 tới 1. `phan`: đi xong sớm hơn, trong ngần này phần của đoạn chuyển động. */
export function vaoBuoc(s: TungDong, phan = 1): number {
  const u = Math.min(1, s.u / phan)
  return u * u * (3 - 2 * u)
}

/** Bước đang xem của một bài kể theo nhịp, kể cả khi bước đang mở là trò chơi (trạng thái nằm trong `the`). -1: bài không thuộc loại này. */
export function chiSoNhip(s: unknown): number {
  const { i, the } = (s ?? {}) as { i?: unknown; the?: { i?: unknown } | null }
  const v = the ? the.i : i
  return typeof v === 'number' ? v : -1
}
