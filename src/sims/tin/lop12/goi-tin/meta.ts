import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-mang-goi-tin',
  title: 'Lá thư đi qua Internet: gói tin và giao thức',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '4, 5' },
  chuDe: 'Mạng máy tính và Internet',
  tomTat: 'Lá thư bị cắt thành nhiều gói, đi qua các trạm bằng nhiều đường, tới nơi lại ghép thành thư.',
  hinh: 'goi-tin',
  chuaDuyet: true,
  params: [
    { key: 'giaoThuc', label: 'Giao thức', min: 0, max: 1, step: 1, default: 0, luaChon: ['TCP (có gửi lại)', 'UDP (không gửi lại)'] },
    { key: 'co', label: 'Số kí tự mỗi gói', min: 3, max: 9, step: 1, default: 5 },
    { key: 'mat', label: 'Gói bị rơi giữa đường (0: không rơi)', min: 0, max: 6, step: 1, default: 0 },
  ],
  cacBuoc: [
    { ten: 'Địa chỉ', hoi: 'Vì sao máy cần địa chỉ bằng số, còn người thì thích nhớ tên?', thamSo: [] },
    { ten: 'Chia gói', hoi: 'Không ghi số thứ tự lên gói thì chuyện gì xảy ra ở nơi nhận?', thamSo: [] },
    { ten: 'Đường đi', hoi: 'Gói nào tới trước? Có đúng thứ tự gửi đi không?', thamSo: [] },
    { ten: 'Rơi gói', hoi: 'Nơi nhận biết mình thiếu gói nào nhờ điều gì?', thamSo: [], dat: { mat: 3 } },
    { ten: 'Tự thử', hoi: 'Đổi TCP thành UDP rồi cho rơi một gói: lá thư nhận được ra sao?', thamSo: ['giaoThuc', 'co', 'mat'], soLieu: true, dat: { mat: 2 } },
  ],
  cauHoiGoiY: [
    'Gọi video thì nên dùng TCP hay UDP? Vì sao?',
    'Một trạm giữa đường bị hỏng thì thư có tới được không?',
  ],
}
