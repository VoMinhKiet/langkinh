import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-do-thi',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '11–17', dinhHuong: 'khmt', chuyenDe: 3 },
  hinh: 'do-thi',
  chuaDuyet: true,
  coSan: true,
  title: 'Đồ thị: đi hết bản đồ',
  chuDe: 'Chuyên đề: kĩ thuật duyệt đồ thị',
  tomTat: 'Các điểm nối với nhau bằng đường đi. Cùng một bản đồ, đi sâu tới cùng hay toả dần ra xung quanh?',
  params: [
    { key: 'u', label: 'Đỉnh đang xem', min: 0, max: 5, step: 1, default: 2 },
    { key: 'bd', label: 'Cách lưu', min: 0, max: 1, step: 1, default: 0, luaChon: ['Danh sách kề', 'Ma trận kề'] },
    { key: 'huong', label: 'Loại đồ thị', min: 0, max: 1, step: 1, default: 0, luaChon: ['Vô hướng', 'Có hướng'] },
    { key: 's', label: 'Đỉnh xuất phát', min: 0, max: 5, step: 1, default: 0 },
    { key: 'dt', label: 'Bản đồ', min: 0, max: 1, step: 1, default: 0, luaChon: ['Liền một khối', 'Tách hai khối'] },
  ],
  cacBuoc: [
    { ten: 'Đỉnh, cạnh', hoi: 'Bấm vào từng đỉnh. Đỉnh nào có nhiều đỉnh kề nhất?', thamSo: ['u'] },
    { ten: 'Lưu đồ thị', hoi: 'Đổi sang có hướng thì bớt đi dòng lệnh nào?', thamSo: ['bd', 'huong'] },
    { ten: 'Theo sâu', hoi: 'Hết đường thì bạn nhỏ quay về đỉnh nào?', thamSo: ['s', 'dt'] },
    { ten: 'Theo rộng', hoi: 'Đỉnh ở xa nhất cách đỉnh xuất phát mấy cạnh?', thamSo: ['s', 'dt'] },
  ],
  cauHoiGoiY: ['Mạng bạn bè trên mạng xã hội là đồ thị có hướng hay vô hướng?', 'Vì sao phải nhớ những đỉnh đã thăm?'],
}
