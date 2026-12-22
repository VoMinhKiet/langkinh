// Bảng dữ liệu để hiện lên hình, và cơ sở dữ liệu âm nhạc dùng chung cho các bài Tin 11 (theo ví dụ của SGK, Bài 13). Thuần TS.
import type { BangSql, Csdl } from './sql.ts'

export interface BangDuLieuVe {
  ten: string
  cot: readonly string[]
  hang: readonly (readonly (string | number)[])[]
  /** Dòng đang xét. */
  dang?: number
  giu?: readonly (boolean | undefined)[]
  /** Các ô tô nổi, viết "dòng,cột". */
  moi?: readonly string[]
  /** Cột nào là khóa chính, khóa ngoài. */
  khoaChinh?: string
  khoaNgoai?: string
  loi?: boolean
}

/** Dựng bảng để vẽ từ bảng của bộ chạy SQL. */
export const bangVe = (b: BangSql, them: Partial<BangDuLieuVe> = {}): BangDuLieuVe => ({ ten: b.ten, cot: b.cot, hang: b.hang, khoaChinh: b.khoa, ...them })

/** Nhạc sĩ, ca khúc là tên thật; mã số tự đặt cho bài học. */
export const AM_NHAC: Csdl = {
  nhacsi: { ten: 'nhacsi', cot: ['Aid', 'TenNS'], khoa: 'Aid', hang: [[1, 'Đỗ Nhuận'], [2, 'Văn Cao'], [3, 'Hoàng Việt'], [4, 'Nguyễn Tài Tuệ']] },
  bannhac: { ten: 'bannhac', cot: ['Mid', 'TenBN', 'Aid'], khoa: 'Mid', hang: [[1, 'Du kích sông Thao', 1], [2, 'Trường ca sông Lô', 2], [3, 'Tình ca', 3], [4, 'Xa khơi', 4], [5, 'Việt Nam quê hương tôi', 1]] },
}
