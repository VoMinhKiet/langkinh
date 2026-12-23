import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-huong-nghiep',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '19–21' },
  hinh: 'huong-nghiep',
  chuaDuyet: true,
  title: 'Nghề tin học: thử một ngày làm việc',
  chuDe: 'Hướng nghiệp với tin học',
  tomTat: 'Làm thợ sửa máy đi tìm nguyên nhân hỏng, xếp việc cho đúng người, rồi xem người làm tin học có mặt ở những ngành nào.',
  params: [
    { key: 'benh', label: 'Khách báo', min: 0, max: 3, step: 1, default: 0, luaChon: ['Máy chạy rất chậm', 'Màn hình tối đen', 'Không vào được mạng', 'Quảng cáo lạ tự hiện'] },
    { key: 'lv', label: 'Lĩnh vực', min: 0, max: 3, step: 1, default: 0, luaChon: ['Y tế', 'Giáo dục', 'Tài chính', 'Truyền thông, giải trí'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Bắt bệnh máy', hoi: 'Vì sao thợ thử cách dễ trước rồi mới tháo máy?', thamSo: ['benh'] },
    { ten: 'Sửa máy', hoi: 'Việc này thuộc phần cứng, phần mềm hay hỗ trợ người dùng?', thamSo: [] },
    { ten: 'Quản trị', hoi: 'Gặp chuyện này thì ai xử lí?', thamSo: [] },
    { ten: 'Khắp nơi', hoi: 'Ngành này cần người làm tin học để làm gì?', thamSo: ['lv'] },
  ],
  cauHoiGoiY: ['Nghề nào ở quanh nhà bạn mà không cần dùng tới máy tính?', 'Bạn thích tháo lắp máy, viết chương trình hay giúp đỡ người dùng?'],
}
