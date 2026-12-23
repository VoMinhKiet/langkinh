import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin7-tim-kiem-nhi-phan',
  title: 'Thuật toán tìm kiếm nhị phân',
  mon: 'tin',
  lop: 7,
  sgk: { bai: '15' },
  chuDe: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
  tomTat: 'Lật lá bài ở giữa, so với số cần tìm rồi bỏ hẳn một nửa. Vài lần lật là ra.',
  hinh: 'tim-nhi-phan',
  chuaDuyet: true,
  params: [
    { key: 'can', label: 'Số cần tìm', min: 1, max: 20, step: 1, default: 15, nhap: { min: -99, max: 999, digits: 0 } },
    { key: 'n', label: 'Số lá bài', min: 1, max: 10, step: 1, default: 10 },
    { key: 'lon', label: 'Số phần tử của danh sách', min: 1, max: 1000, step: 1, default: 100, nhap: { min: 1, max: 1000000, digits: 0 } },
  ],
  cacBuoc: [
    { ten: 'Lật lá giữa', hoi: 'Lá giữa là 8, cần tìm 15. Có cần lật các lá bên trái không?', thamSo: [] },
    { ten: 'Không có', hoi: 'Dấu hiệu nào cho biết số 7 không có trong các lá bài?', thamSo: [], dat: { can: 7 } },
    { ten: 'Thuật toán', hoi: 'Vì sao nửa trước và nửa sau không tính lá ở giữa?', thamSo: [], dat: { can: 6 } },
    { ten: 'Tự thử', hoi: 'Số nào chỉ cần lật đúng một lần? Số nào phải lật nhiều nhất?', thamSo: ['can', 'n'], dat: { can: 18 } },
    { ten: 'Nhanh cỡ nào', hoi: 'Danh sách dài gấp đôi thì tìm nhị phân tốn thêm mấy lần so sánh?', thamSo: ['lon'], soLieu: true },
  ],
  cauHoiGoiY: [
    'Các lá bài chưa xếp theo thứ tự thì cách này còn đúng không?',
    'Tra từ điển giấy, bạn có đang tìm kiếm nhị phân không?',
  ],
}
