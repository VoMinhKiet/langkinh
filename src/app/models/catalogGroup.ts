// Model: lọc danh mục bài cho trang chủ. Hàm thuần, chỉ dùng meta (không nạp bài), không React, dễ kiểm thử.
import type { MonHoc, SimMeta } from '../../engine/models/types.ts'
import { nhanSgk } from './baiSgk.ts'

/** Bộ lọc ở trang chủ: null nghĩa là không lọc theo tiêu chí đó. */
export interface BoLoc {
  mon: MonHoc | null
  lop: number | null
  tuKhoa: string
}

/** Bỏ dấu, đổi đ -> d, viết thường: để tìm "roi tu do" ra "Rơi tự do". */
export function chuanHoaTimKiem(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .trim()
}

/** Lọc theo môn, lớp và từ khóa. Từ khóa gồm nhiều từ: bài phải chứa đủ các từ (trong tên, chủ đề, tóm tắt hoặc số bài SGK), không phân biệt dấu. */
export function locBai(metas: readonly SimMeta[], loc: BoLoc): SimMeta[] {
  const tuKhoa = chuanHoaTimKiem(loc.tuKhoa).split(/\s+/).filter(Boolean)
  return metas.filter((m) => {
    if (loc.mon !== null && m.mon !== loc.mon) return false
    if (loc.lop !== null && m.lop !== loc.lop) return false
    if (tuKhoa.length === 0) return true
    const hay = chuanHoaTimKiem(`${m.title} ${m.chuDe} ${m.tomTat ?? ''} ${nhanSgk(m)}`)
    return tuKhoa.every((t) => hay.includes(t))
  })
}
