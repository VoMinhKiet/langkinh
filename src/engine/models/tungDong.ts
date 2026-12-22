// Trạng thái chung của bài chạy từng dòng: đang ở bước thứ mấy của một "vết" có sẵn. Thuần TS.
// Quy ước cho hình: ở đầu nhịp i, hình đã hiện đủ kết quả của bước i (để bấm Tiến, Lùi khi đang dừng vẫn đúng).
// Muốn vật chuyển động thì cho nó đi trong phần cuối nhịp i để tới chỗ của bước i + 1 (xem `sangBuocSau`).

export interface TungDong {
  t: number
  /** Bước đang xem, từ 0. */
  i: number
  /** Tổng số bước của vết. */
  tong: number
}

export const batDau = (tong: number): TungDong => ({ t: 0, i: 0, tong })

export function tienThoiGian(s: TungDong, dt: number, nhip: number): void {
  s.t += dt
  s.i = Math.max(0, Math.min(s.tong - 1, Math.floor(s.t / nhip + 1e-6)))
}

export const hetVet = (s: TungDong): boolean => s.i >= s.tong - 1

/** Mức chuyển sang bước sau: 0 trong phần đầu nhịp, tăng mượt từ 0 tới 1 trong `phan` cuối nhịp. Bước cuối luôn là 0. */
export function sangBuocSau(s: TungDong, nhip: number, phan = 0.45): number {
  if (hetVet(s)) return 0
  const u = (s.t / nhip - s.i - (1 - phan)) / phan
  return u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u)
}
