// Số ngẫu nhiên có hạt giống (mulberry32): cùng hạt giống cho cùng dãy số. Thuần TS.
// Bài có yếu tố ngẫu nhiên phải dùng cái này (không dùng Math.random) và giữ `Rng` trong trạng thái,
// để nút "Lùi" (tính lại từ đầu) ra đúng diễn biến cũ và để viết được test.

export interface Rng {
  seed: number
}

/** Số ngẫu nhiên đều trong [0, 1). Sửa thẳng `r.seed`. */
export function ngauNhien(r: Rng): number {
  r.seed = (r.seed + 0x6d2b79f5) | 0
  let t = r.seed
  t = Math.imul(t ^ (t >>> 15), t | 1)
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

/** Số ngẫu nhiên phân bố chuẩn (trung bình 0, độ lệch chuẩn 1), theo Box–Muller. */
export function ngauNhienChuan(r: Rng): number {
  const u = 1 - ngauNhien(r) // (0, 1] để không lấy log của 0
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * ngauNhien(r))
}
