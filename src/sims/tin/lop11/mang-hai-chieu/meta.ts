import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-mang-hai-chieu',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '17, 18', dinhHuong: 'khmt' },
  hinh: 'mang-hai-chieu',
  chuaDuyet: true,
  coSan: true,
  title: 'Mảng hai chiều: danh sách của danh sách',
  chuDe: 'Kĩ thuật lập trình',
  tomTat: 'Bảng điểm của ba bạn là ba hàng ghép lại. Muốn tới một ô thì nói số hàng trước, số cột sau.',
  params: [
    { key: 'r', label: 'Hàng', min: 0, max: 2, step: 1, default: 1 },
    { key: 'c', label: 'Cột', min: 0, max: 2, step: 1, default: 2 },
    { key: 'x', label: 'Điểm mới', min: 0, max: 10, step: 1, default: 10 },
    { key: 'n', label: 'Bậc n', min: 1, max: 5, step: 1, default: 3 },
  ],
  cacBuoc: [
    { ten: 'Một ô', hoi: 'A[1] là gì? A[1][2] là gì?', thamSo: ['r', 'c', 'x'] },
    { ten: 'Đi hết', hoi: 'Biến nào chạy nhanh hơn, i hay j?', thamSo: [] },
    { ten: 'Từng hàng', hoi: 'Không dùng chỉ số thì duyệt thế nào?', thamSo: [] },
    { ten: 'Đường chéo', hoi: 'Số 1 nằm ở những ô có i và j thế nào với nhau?', thamSo: ['n'] },
  ],
  cauHoiGoiY: ['Vì sao không nên tạo bảng bằng [[0] * 3] * 3?', 'Muốn duyệt theo cột thì đổi hai vòng lặp thế nào?'],
}
