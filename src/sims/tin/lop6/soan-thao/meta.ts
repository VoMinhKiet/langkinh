import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin6-soan-thao',
  mon: 'tin',
  lop: 6,
  sgk: { bai: '11–14' },
  hinh: 'soan-thao',
  chuaDuyet: true,
  title: 'Soạn thảo văn bản',
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Căn lề, đặt trang, kẻ bảng, rồi để máy tìm và thay từng chỗ trong bài viết.',
  params: [
    { key: 'can', label: 'Căn lề đoạn văn', min: 0, max: 3, step: 1, default: 0, luaChon: ['Thẳng lề trái', 'Giữa', 'Thẳng lề phải', 'Thẳng hai lề'] },
    { key: 'gian', label: 'Khoảng cách dòng', min: 1, max: 2, step: 0.5, default: 1 },
    { key: 'huong', label: 'Hướng trang', min: 0, max: 1, step: 1, default: 0, luaChon: ['Trang đứng', 'Trang nằm ngang'] },
    { key: 'le', label: 'Lề trái và lề phải', unit: 'cm', min: 1, max: 5, step: 0.5, default: 3 },
    { key: 'leTren', label: 'Lề trên và lề dưới', unit: 'cm', min: 1, max: 5, step: 0.5, default: 2 },
    { key: 'hang', label: 'Số hàng', min: 1, max: 5, step: 1, default: 4 },
    { key: 'cot', label: 'Số cột', min: 1, max: 4, step: 1, default: 3 },
    { key: 'cach', label: 'Cách làm', min: 0, max: 2, step: 1, default: 1, luaChon: ['Chỉ tìm', 'Thay từng chỗ', 'Thay tất cả'] },
    { key: 'tu', label: 'Từ cần tìm', min: 0, max: 2, step: 1, default: 0, luaChon: ['Tết → tết', 'con mèo → chú mèo', 'bà → bà ngoại'] },
  ],
  cacBuoc: [
    { ten: 'Căn đoạn', hoi: 'Tiêu đề bài thơ thường căn kiểu nào? Báo in thường căn kiểu nào?', thamSo: ['can', 'gian'] },
    { ten: 'Đặt trang', hoi: 'Tăng lề lên thì phần viết được rộng ra hay hẹp lại?', thamSo: ['huong', 'le', 'leTren'] },
    { ten: 'Kẻ bảng', hoi: 'Muốn biết số cuốn sách của Bình, bạn nhìn hàng nào, cột nào?', thamSo: ['hang', 'cot'] },
    { ten: 'Tìm và thay', hoi: 'Khi nào thì không nên bấm "Thay tất cả"?', thamSo: ['tu', 'cach'] },
  ],
  cauHoiGoiY: ['Định dạng có làm đổi nội dung bài viết không?', 'Vì sao nên xem trước khi in?'],
}
