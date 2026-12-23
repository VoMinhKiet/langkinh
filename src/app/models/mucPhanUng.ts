// Model: khi nào hiện lối vào phòng thí nghiệm hóa học ở trang chủ. Để riêng, không kéo bảng hóa chất vào gói tải đầu tiên.
import type { MonHoc } from '../../engine/models/types.ts'
import type { Codec } from './storage.ts'

const khongDau = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().trim()
const TU_KHOA = 'phan ung hoa hoc phuong trinh thi nghiem hoa tron chat ong nghiem acid base muoi oxide kim loai ket tua can bang'

/** Sổ khám phá lưu trên máy: mỗi dòng là "chất|chất|đun", cách nhau bằng dấu chấm phẩy. Chất có thật hay không thì khamPha.ts kiểm khi mở sổ. */
export const soKhamPhaCodec: Codec<string[]> = {
  parse: (raw) => [...new Set((raw ?? '').split(';').filter((k) => /^[^|;]+\|[^|;]*\|[01]$/.test(k)))].slice(0, 1000),
  serialize: (so) => so.join(';'),
}

/** Dành cho mọi lớp: hiện ở màn chọn lớp, trong mỗi lớp (khi chưa lọc hoặc đang lọc môn Hóa), và khi tìm từ liên quan. */
export function hienPhongThiNghiem(o: { mon: MonHoc | null; tuKhoa: string }): boolean {
  const q = khongDau(o.tuKhoa)
  if (q) return q.length > 1 && (TU_KHOA.includes(q) || q.split(/\s+/).every((t) => t.length > 1 && TU_KHOA.includes(t)))
  return o.mon === null || o.mon === 'hoahoc'
}
