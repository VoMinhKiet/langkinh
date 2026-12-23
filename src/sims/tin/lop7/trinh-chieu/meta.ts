import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin7-trinh-chieu',
  mon: 'tin',
  lop: 7,
  sgk: { bai: '11–13' },
  hinh: 'trinh-chieu',
  chuaDuyet: true,
  title: 'Bài trình chiếu',
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Xếp ý theo cấp, chọn cỡ chữ và màu cho người ngồi cuối lớp cũng đọc được, rồi thêm hiệu ứng.',
  params: [
    { key: 'cap', label: 'Cấp của các dòng', min: 0, max: 80, step: 1, default: 0 },
    { key: 'co', label: 'Cỡ chữ nội dung', min: 10, max: 40, step: 2, default: 12 },
    { key: 'mau', label: 'Màu chữ và nền', min: 0, max: 3, step: 1, default: 1, luaChon: ['Chữ tối, nền sáng', 'Chữ vàng, nền trắng', 'Chữ trắng, nền tối', 'Chữ xanh, nền tối'] },
    { key: 'y', label: 'Số ý trên trang', min: 1, max: 8, step: 1, default: 8 },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Phân cấp', hoi: 'Bấm vào một dòng để đẩy nó vào trong, như khi nhấn phím Tab.', thamSo: [] },
    { ten: 'Dễ đọc', hoi: 'Sửa trang chiếu sao cho bạn ngồi cuối lớp cũng đọc được.', thamSo: ['co', 'mau', 'y'] },
    { ten: 'Chọn lựa', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
    { ten: 'Hiệu ứng', hoi: 'Mỗi lần nháy chuột thì điều gì hiện ra?', thamSo: [] },
  ],
  cauHoiGoiY: ['Vì sao không nên chép cả đoạn văn dài lên trang chiếu?', 'Hiệu ứng nhiều quá thì người xem chú ý vào đâu?'],
}
