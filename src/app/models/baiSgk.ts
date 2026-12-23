// Model: số bài SGK của một mô phỏng, cách ghi và cách xếp thứ tự. Hàm thuần, chỉ dùng meta.
import type { SimMeta } from '../../engine/models/types.ts'

const TEN_DINH_HUONG = { khmt: 'KHMT', ungdung: 'Ứng dụng' } as const

/** Nhãn ngắn: "Bài 4, 5", "Bài 21, 22 · KHMT", "Chuyên đề · Bài 1–5". Bài không gắn với SGK thì trả chuỗi rỗng. */
export function nhanSgk({ sgk }: Pick<SimMeta, 'sgk'>): string {
  if (!sgk) return ''
  if (sgk.chuyenDe) return `Chuyên đề · Bài ${sgk.bai}`
  return `Bài ${sgk.bai}${sgk.dinhHuong ? ` · ${TEN_DINH_HUONG[sgk.dinhHuong]}` : ''}`
}

/** Vị trí trong sách: phần học chung, Khoa học máy tính, Tin học ứng dụng, rồi tới các sách chuyên đề theo cùng thứ tự đó. */
function viTri({ sgk }: SimMeta): readonly number[] {
  if (!sgk) return [Infinity]
  const [, so, chu] = /^(\d+)([a-z]?)/.exec(sgk.bai) ?? []
  const phan = sgk.dinhHuong === 'khmt' ? 1 : sgk.dinhHuong === 'ungdung' ? 2 : 0
  return [sgk.chuyenDe ? 1 : 0, phan, sgk.chuyenDe ?? 0, Number(so), chu ? chu.charCodeAt(0) : 0]
}

/** So hai bài cùng môn, cùng lớp theo thứ tự trong SGK. Bài không có số đứng cuối. */
export function soThuTuSgk(a: SimMeta, b: SimMeta): number {
  const [x, y] = [viTri(a), viTri(b)]
  for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1
  return 0
}
