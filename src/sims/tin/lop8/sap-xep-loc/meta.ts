import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin8-sap-xep-loc',
  title: 'Sắp xếp và lọc dữ liệu',
  mon: 'tin',
  lop: 8,
  sgk: { bai: '6' },
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Phiếu khảo sát của lớp 8A: xếp lại theo tên, theo tổ, rồi chỉ giữ những hàng cần xem.',
  hinh: 'sap-xep-loc',
  chuaDuyet: true,
  params: [
    { key: 'theo', label: 'Sắp xếp theo', min: 0, max: 3, step: 1, default: 1, luaChon: ['Giữ nguyên', 'Tên', 'Tổ', 'Số giờ tự học'] },
    { key: 'chieu', label: 'Thứ tự', min: 0, max: 1, step: 1, default: 0, luaChon: ['Tăng dần (A đến Z)', 'Giảm dần (Z đến A)'] },
    { key: 'to', label: 'Lọc theo tổ', min: 0, max: 3, step: 1, default: 0, luaChon: ['Tất cả các tổ', 'Tổ 1', 'Tổ 2', 'Tổ 3'] },
    { key: 'gio', label: 'Lọc số giờ tự học từ', unit: 'giờ', min: 0, max: 12, step: 1, default: 0 },
  ],
  cacBuoc: [
    { ten: 'Sắp xếp', hoi: 'Một bạn đổi hàng thì tổ và số giờ của bạn ấy có đi theo không?', thamSo: ['theo', 'chieu'] },
    { ten: 'Hai tiêu chí', hoi: 'Các bạn cùng tổ thì ai đứng trước?', thamSo: [] },
    { ten: 'Lọc', hoi: 'Các hàng bị ẩn có mất khỏi bảng không? Nhìn số hàng bên trái.', thamSo: ['to', 'gio'], dat: { theo: 0, to: 2 } },
    { ten: 'Kết hợp', hoi: 'Tìm bạn ở tổ 1 tự học nhiều giờ nhất mà không cần dò bằng mắt.', thamSo: ['theo', 'chieu', 'to', 'gio'], dat: { theo: 3, chieu: 1, to: 1 } },
  ],
  cauHoiGoiY: [
    'Sắp xếp và lọc khác nhau ở chỗ nào?',
    'Vì sao danh sách lớp thường tách riêng cột họ đệm và cột tên?',
  ],
}
