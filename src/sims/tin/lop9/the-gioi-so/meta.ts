import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin9-the-gioi-so',
  mon: 'tin',
  lop: 9,
  sgk: { bai: '1' },
  hinh: 'the-gioi-so',
  chuaDuyet: true,
  title: 'Thế giới kĩ thuật số',
  chuDe: 'Máy tính và cộng đồng',
  tomTat: 'Mở nắp những đồ vật quanh bạn để thấy bộ xử lí nhỏ xíu bên trong đang đo, tính và ra lệnh.',
  params: [
    { key: 'tb', label: 'Đồ vật', min: 0, max: 4, step: 1, default: 0, luaChon: ['Đèn giao thông', 'Máy giặt', 'Ô tô lái tự động', 'Máy chụp cắt lớp', 'Robot lắp ráp'] },
    { key: 'n', label: 'Số phép tính (nghìn)', min: 1, max: 1000, step: 1, default: 100, nhap: { min: 1, max: 1000000, digits: 0 } },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Bên trong đồ vật', hoi: 'Bấm vào một đồ vật. Bộ xử lí của nó nhận gì và làm gì?', thamSo: ['tb'] },
    { ten: 'Máy tính nhanh', hoi: 'Một trăm nghìn phép tính, bạn làm bao lâu mới xong?', thamSo: ['n'] },
    { ten: 'Hai mặt', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
  ],
  cauHoiGoiY: ['Trong nhà bạn có bao nhiêu thiết bị chứa bộ xử lí?', 'Nếu một ngày không có mạng, việc gì của bạn bị ảnh hưởng nhiều nhất?'],
}
