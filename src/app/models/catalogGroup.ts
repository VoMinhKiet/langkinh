// Model: nhóm và lọc danh mục bài cho trang chủ. Hàm thuần, chỉ dùng meta (không nạp bài), không React, dễ kiểm thử.
import type { MonHoc, SimMeta } from '../../engine/models/types.ts'
import { TEN_MON, THU_TU_MON } from './mon.ts'

/** Các bài cùng chủ đề trong một lớp. */
export interface NhomChuDe {
  chuDe: string
  sims: SimMeta[]
}

export interface NhomLop {
  lop: number
  /** Mọi bài của lớp, theo thứ tự danh mục. */
  sims: SimMeta[]
  /** Cùng các bài đó, nhóm theo chủ đề (chủ đề xếp theo bài xuất hiện đầu tiên). */
  chuDes: NhomChuDe[]
}

export interface NhomMon {
  mon: MonHoc
  ten: string
  lops: NhomLop[]
}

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

function nhomTheoChuDe(sims: readonly SimMeta[]): NhomChuDe[] {
  return [...new Set(sims.map((s) => s.chuDe))].map((chuDe) => ({
    chuDe,
    sims: sims.filter((s) => s.chuDe === chuDe),
  }))
}

/** Nhóm bài theo môn (đúng thứ tự THU_TU_MON) rồi theo lớp tăng dần rồi theo chủ đề; giữ nguyên thứ tự bài. Môn không có bài thì bỏ qua. */
export function nhomTheoMonLop(metas: readonly SimMeta[]): NhomMon[] {
  const ketQua: NhomMon[] = []
  for (const mon of THU_TU_MON) {
    const cuaMon = metas.filter((m) => m.mon === mon)
    if (cuaMon.length === 0) continue
    const lops = [...new Set(cuaMon.map((m) => m.lop))]
      .sort((a, b) => a - b)
      .map((lop) => {
        const sims = cuaMon.filter((m) => m.lop === lop)
        return { lop, sims, chuDes: nhomTheoChuDe(sims) }
      })
    ketQua.push({ mon, ten: TEN_MON[mon], lops })
  }
  return ketQua
}

/** Các lớp có bài (tăng dần), trong một môn hoặc trong mọi môn nếu `mon` là null. */
export function cacLopCo(metas: readonly SimMeta[], mon: MonHoc | null): number[] {
  const lops = metas.filter((m) => mon === null || m.mon === mon).map((m) => m.lop)
  return [...new Set(lops)].sort((a, b) => a - b)
}

/** Lọc theo môn, lớp và từ khóa. Từ khóa gồm nhiều từ: bài phải chứa đủ các từ (trong tên, chủ đề hoặc tóm tắt), không phân biệt dấu. */
export function locBai(metas: readonly SimMeta[], loc: BoLoc): SimMeta[] {
  const tuKhoa = chuanHoaTimKiem(loc.tuKhoa).split(/\s+/).filter(Boolean)
  return metas.filter((m) => {
    if (loc.mon !== null && m.mon !== loc.mon) return false
    if (loc.lop !== null && m.lop !== loc.lop) return false
    if (tuKhoa.length === 0) return true
    const hay = chuanHoaTimKiem(`${m.title} ${m.chuDe} ${m.tomTat ?? ''}`)
    return tuKhoa.every((t) => hay.includes(t))
  })
}
