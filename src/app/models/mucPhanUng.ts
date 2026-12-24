// Model: chữ đang tìm ở trang chủ có hợp với phòng thí nghiệm hóa học không. Để riêng, không kéo bảng hóa chất vào gói tải đầu tiên.
import type { Codec } from './storage.ts'

const khongDau = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().trim()
const TU_KHOA = 'phan ung hoa hoc phuong trinh thi nghiem hoa tron chat ong nghiem acid base muoi oxide kim loai ket tua can bang'

/** Sổ khám phá lưu trên máy: mỗi dòng là "chất|chất|đun", cách nhau bằng dấu chấm phẩy. Chất có thật hay không thì khamPha.ts kiểm khi mở sổ. */
export const soKhamPhaCodec: Codec<string[]> = {
  parse: (raw) => [...new Set((raw ?? '').split(';').filter((k) => /^[^|;]+\|[^|;]*\|[01]$/.test(k)))].slice(0, 1000),
  serialize: (so) => so.join(';'),
}

/** Tìm từ liên quan thì kết quả có thêm lối vào phòng thí nghiệm. */
export function hienPhongThiNghiem(tuKhoa: string): boolean {
  const q = khongDau(tuKhoa)
  return q.length > 1 && (TU_KHOA.includes(q) || q.split(/\s+/).every((t) => t.length > 1 && TU_KHOA.includes(t)))
}
