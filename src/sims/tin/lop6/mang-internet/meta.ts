import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin6-mang-internet',
  title: 'Mạng máy tính và Internet',
  mon: 'tin',
  lop: 6,
  sgk: { bai: '4, 5' },
  chuDe: 'Mạng máy tính và Internet',
  tomTat: 'Các máy cô đơn được nối lại, cùng dùng một máy in, rồi gửi lời chào sang tận nước ngoài.',
  hinh: 'mang-internet',
  chuaDuyet: true,
  coSan: true,
  params: [{ key: 'gui', label: 'Máy gửi bài đi in', min: 0, max: 2, step: 1, default: 0, luaChon: ['Máy tính của An', 'Máy tính của Bình', 'Điện thoại của Chi'] }, ...THAM_SO_THE],
  cacBuoc: [
    { ten: 'Nối mạng', hoi: 'Bấm vào máy khác để in bài. Có cần mua thêm máy in không?', thamSo: ['gui'] },
    { ten: 'Internet', hoi: 'Lời chào đi qua những chặng nào?', thamSo: [] },
    { ten: 'Đặc điểm', hoi: 'Đặc điểm nào giúp bạn học được bài giảng của thầy cô ở nơi rất xa?', thamSo: [] },
    { ten: 'Xếp thẻ', hoi: 'Bấm vào nhóm hợp với tấm thẻ.', thamSo: [] },
  ],
  cauHoiGoiY: ['Một chiếc máy tính không nối với máy nào có phải là mạng máy tính không?', 'Nếu nhà cung cấp dịch vụ Internet gặp sự cố thì điều gì xảy ra?'],
}
