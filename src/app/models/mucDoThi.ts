// Model: khi nào hiện lối vào công cụ đồ thị ở trang chủ. Để riêng, không kéo phần tính toán vào gói tải đầu tiên.
import type { MonHoc } from '../../engine/models/types.ts'
import { chuanHoaTimKiem } from './catalogGroup.ts'

const TU_KHOA = 'do thi ham so ve hinh phuong trinh truc toa do parabol bac hai ba bon phan thuc sin cos tan luong giac mu logarit duong thang tron elip hypebol mat phang cau khong gian oxyz tiep tuyen tich phan dien tich 2d 3d toan hoc'

/** Dành cho mọi lớp: hiện ở màn chọn lớp, khi lọc môn Toán, và khi tìm từ liên quan. */
export function hienDoThi(o: { mon: MonHoc | null; tuKhoa: string }): boolean {
  const q = chuanHoaTimKiem(o.tuKhoa)
  if (q) return q.length > 2 && q.split(/\s+/).every((t) => t.length > 1 && TU_KHOA.includes(t))
  return o.mon === null || o.mon === 'toan'
}
