import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-mo-phong',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '29, 30', dinhHuong: 'khmt' },
  hinh: 'mo-phong',
  chuaDuyet: true,
  title: 'Mô phỏng: thử trên máy trước',
  chuDe: 'Mô phỏng trong giải quyết vấn đề',
  tomTat: 'Mở mấy quầy thì hết xếp hàng? Bệnh cúm lan trong lớp thế nào? Thử hàng chục lần trên máy mà không tốn đồng nào.',
  params: [
    { key: 'quay', label: 'Số quầy', min: 1, max: 4, step: 1, default: 2 },
    { key: 'dong', label: 'Giờ ra chơi', min: 0, max: 2, step: 1, default: 1, luaChon: ['Vắng', 'Vừa', 'Đông'] },
    { key: 'lay', label: 'Khả năng lây mỗi ngày', unit: '%', min: 5, max: 60, step: 5, default: 30, nhap: { min: 0, max: 100, digits: 0 } },
    { key: 'nghi', label: 'Bạn bị ốm', min: 0, max: 1, step: 1, default: 0, luaChon: ['Vẫn đi học', 'Nghỉ ở nhà'] },
    { key: 'n', label: 'Số lần gieo', min: 6, max: 3000, step: 6, default: 600, nhap: { min: 1, max: 50000, digits: 0 } },
    { key: 'hat', label: 'Lượt thử', min: 1, max: 9, step: 1, default: 1 },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Căng tin', hoi: 'Mở thêm quầy thứ ba có đáng không?', thamSo: ['quay', 'dong', 'hat'] },
    { ten: 'Lan bệnh', hoi: 'Bạn ốm nghỉ ở nhà thì cả lớp có bao nhiêu người ốm?', thamSo: ['lay', 'nghi', 'hat'] },
    { ten: 'Xúc xắc', hoi: 'Gieo 6 lần và gieo 3000 lần, lần nào các cột đều hơn?', thamSo: ['n', 'hat'] },
    { ten: 'Đố vui', hoi: 'Nên mô phỏng trước hay làm thật luôn?', thamSo: [] },
  ],
  cauHoiGoiY: ['Vì sao phi công phải tập trong buồng lái giả trước?', 'Mô phỏng có thể sai so với đời thật ở chỗ nào?'],
}
