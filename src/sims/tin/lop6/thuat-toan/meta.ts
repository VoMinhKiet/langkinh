import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin6-thuat-toan',
  mon: 'tin',
  lop: 6,
  sgk: { bai: '15, 16' },
  hinh: 'thuat-toan',
  chuaDuyet: true,
  title: 'Thuật toán và sơ đồ khối',
  chuDe: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
  tomTat: 'Chỉ đường cho robot tới lá cờ: làm tuần tự, rẽ nhánh khi có điều kiện, lặp lại cho tới khi xong.',
  params: [
    { key: 'thuTu', label: 'Thứ tự các bước', min: 0, max: 1, step: 1, default: 0, luaChon: ['Đúng thứ tự', 'Đổi chỗ bước 2 và bước 3'] },
    { key: 'troi', label: 'Thời tiết', min: 0, max: 1, step: 1, default: 0, luaChon: ['Trời mưa', 'Trời nắng'] },
    { key: 'xa', label: 'Số ô trống trước bức tường', min: 0, max: 5, step: 1, default: 3 },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Tuần tự', hoi: 'Đổi chỗ hai bước thì robot có tới được lá cờ không?', thamSo: ['thuTu'] },
    { ten: 'Sơ đồ khối', hoi: 'Hình bình hành ghi gì? Hình chữ nhật ghi gì?', thamSo: [] },
    { ten: 'Rẽ nhánh', hoi: 'Một lần đi qua hình thoi thì đi được mấy nhánh?', thamSo: ['troi'] },
    { ten: 'Lặp', hoi: 'Robot đứng sát tường ngay từ đầu thì sao? Đặt số ô trống bằng 0 để xem.', thamSo: ['xa'] },
    { ten: 'Xếp thẻ', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
  ],
  cauHoiGoiY: ['Công thức nấu ăn có phải là thuật toán không?', 'Vì sao máy tính cần các bước thật rõ ràng?'],
}
