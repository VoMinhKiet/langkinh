// Model: chữ đang tìm ở trang chủ có hợp với công cụ đồ thị không. Để riêng, không kéo phần tính toán vào gói tải đầu tiên.
import { chuanHoaTimKiem } from './catalogGroup.ts'

const TU_KHOA = 'do thi ham so ve hinh phuong trinh truc toa do parabol bac hai ba bon phan thuc sin cos tan luong giac mu logarit duong thang tron elip hypebol mat phang cau khong gian oxyz tiep tuyen tich phan dien tich 2d 3d toan hoc'

/** Tìm từ liên quan thì kết quả có thêm lối vào đồ thị. */
export function hienDoThi(tuKhoa: string): boolean {
  const q = chuanHoaTimKiem(tuKhoa)
  return q.length > 2 && q.split(/\s+/).every((t) => t.length > 1 && TU_KHOA.includes(t))
}
