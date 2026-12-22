// Model: thiết bị có gắn bộ xử lí, khả năng tính toán của máy tính, tác động của công nghệ thông tin. Thuần TS, không React/DOM.
// Nguồn: Tin học 9, Kết nối tri thức, Bài 1 "Thế giới kĩ thuật số" (trang 5–8). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// GIẢ ĐỊNH của bài (ghi trong content.md): người tính tay 5 giây một phép; máy tính một tỉ phép mỗi giây. Đây là con số tròn để so sánh, không phải số đo.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const GIAY_NGUOI = 5
export const PHEP_MAY = 1e9
export interface ThietBi {
  ten: string
  hinh: 'denGiaoThong' | 'mayGiat' | 'oto' | 'mayQuet' | 'robot'
  do: string
  xuLi: string
  lam: string
}
export const THIET_BI: readonly ThietBi[] = [
  { ten: 'Đèn giao thông', hinh: 'denGiaoThong', do: 'Đếm số xe đang chờ', xuLi: 'Tính đèn xanh bao lâu', lam: 'Đổi màu đèn' },
  { ten: 'Máy giặt', hinh: 'mayGiat', do: 'Đo khối lượng quần áo', xuLi: 'Tính lượng nước', lam: 'Mở van, quay lồng' },
  { ten: 'Ô tô lái tự động', hinh: 'oto', do: 'Máy ảnh nhìn đường', xuLi: 'Nhận ra người qua đường', lam: 'Phanh lại' },
  { ten: 'Máy chụp cắt lớp', hinh: 'mayQuet', do: 'Chụp tia X nhiều góc', xuLi: 'Ghép thành ảnh lát cắt', lam: 'Hiện ảnh cho bác sĩ' },
  { ten: 'Robot lắp ráp', hinh: 'robot', do: 'Đo vị trí linh kiện', xuLi: 'Tính đường đi cánh tay', lam: 'Gắp và lắp vào' },
]
export const CHU = { o: ['Nhận dữ liệu', 'Bộ xử lí', 'Hành động'], nguoi: 'Tính tay', may: 'Máy tính' }
export interface Canh extends LoiKe {
  loai: 'pho' | 'tinh'
  tb: number
  /** Số ô đã hiện của chuỗi nhận, xử lí, hành động. */
  muc: number
  tg?: [string, string]
}
/** Đổi giây ra đơn vị dễ hình dung. */
export function doiThoiGian(s: number): string {
  if (s < 1e-3) return `${formatDecimal(s * 1e6, 1)} phần triệu giây`
  if (s < 1) return `${formatDecimal(s * 1e3, 1)} phần nghìn giây`
  for (const [ten, d] of [['năm', 365 * 86400], ['ngày', 86400], ['giờ', 3600], ['phút', 60]] as const) if (s >= d) return `${formatDecimal(s / d, 1)} ${ten}`
  return `${formatDecimal(s, 1)} giây`
}
export const BO_THE: BoThe = {
  hoi: 'Đây là tác động tích cực hay tiêu cực của công nghệ thông tin?',
  gio: ['Tích cực', 'Tiêu cực'],
  the: [
    { ten: 'Học với thầy cô ở xa', hinh: 'baiHoc', gio: 0, vi: 'học trực tuyến giúp ai cũng có cơ hội học.', goi: 'Học sinh vùng xa được lợi hay thiệt?' },
    { ten: 'Lộ thông tin cá nhân', hinh: 'matKhau', gio: 1, vi: 'dữ liệu trên mạng có thể bị lấy cắp và lợi dụng.', goi: 'Bạn có muốn điều này xảy ra không?' },
    { ten: 'Dán mắt vào điện thoại', hinh: 'camUng', gio: 1, vi: 'ít vận động, ít trò chuyện, hại mắt và giấc ngủ.', goi: 'Nghĩ tới đôi mắt và giấc ngủ của bạn.' },
    { ten: 'Bác sĩ khám từ xa', hinh: 'bacSi', gio: 0, vi: 'người bệnh ở xa vẫn được bác sĩ giỏi tư vấn.', goi: 'Người bệnh ở xa được lợi hay thiệt?' },
    { ten: 'Tin giả lan rất nhanh', hinh: 'canhBao', gio: 1, vi: 'nhiều người bị lừa, hoang mang vì tin sai.', goi: 'Tin sai thì có lợi cho xã hội không?' },
    { ten: 'Nộp hồ sơ tại nhà', hinh: 'vanBan', gio: 0, vi: 'dịch vụ công trực tuyến đỡ tốn công đi lại.', goi: 'Người dân đỡ tốn công hay thêm việc?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 2) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === 1) {
    const n = p.n * 1000
    const [a, b] = [doiThoiGian(n * GIAY_NGUOI), doiThoiGian(n / PHEP_MAY)]
    const c = { loai: 'tinh' as const, tb: 0 }
    return moKe<Canh>([
      { ...c, muc: 1, nhan: 'Tính tay', chu: `${formatDecimal(n, 0)} phép, mỗi phép ${GIAY_NGUOI} giây: mất ${a}, không ăn, không ngủ.`, tg: [a, ''] },
      { ...c, muc: 2, nhan: 'Máy tính', chu: `Máy làm một tỉ phép mỗi giây: chỉ mất ${b}, và không biết mệt.`, tg: [a, b] },
    ])
  }
  const t = THIET_BI[p.tb]
  const c = { loai: 'pho' as const, tb: p.tb }
  return moKe<Canh>([
    { ...c, muc: 0, nhan: 'Mở nắp', chu: 'Nhìn ngoài là đồ vật quen thuộc. Bên trong có một bộ xử lí. Bấm Tiến để xem nó làm gì.' },
    { ...c, muc: 1, nhan: 'Nhận dữ liệu', chu: `${t.do}. Đây là dữ liệu đưa vào bộ xử lí.` },
    { ...c, muc: 2, nhan: 'Bộ xử lí', chu: `${t.xuLi}. Việc này diễn ra trong chớp mắt.` },
    { ...c, muc: 3, nhan: 'Hành động', chu: `${t.lam}. Thiết bị có gắn bộ xử lí như thế gọi là thiết bị số.` },
  ])
}
