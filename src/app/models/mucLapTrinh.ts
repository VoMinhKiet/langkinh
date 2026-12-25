// Model: chữ đang tìm ở trang chủ có hợp với Góc lập trình không. Để riêng, không kéo phần bài học vào gói tải đầu tiên.
import { chuanHoaTimKiem } from './catalogGroup.ts'

const TU_KHOA = 'goc lap trinh code viet python c++ cpp java if else switch case while for vong lap ham de quy mang con tro struct bien kieu du lieu toan tu hang so bieu thuc nhap xuat tin hoc'

/** Tìm từ liên quan thì kết quả có thêm lối vào Góc lập trình. */
export function hienLapTrinh(tuKhoa: string): boolean {
  const q = chuanHoaTimKiem(tuKhoa)
  const cac = TU_KHOA.split(' ')
  return q.length > 1 && q.split(/\s+/).every((t) => t.length > 1 && cac.some((k) => k.startsWith(t)))
}
