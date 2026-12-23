import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin8-may-tinh-co-hoc',
  mon: 'tin',
  lop: 8,
  sgk: { bai: '1' },
  hinh: 'may-tinh-co-hoc',
  chuaDuyet: true,
  title: 'Từ bánh răng tới bộ vi xử lí',
  chuDe: 'Máy tính và cộng đồng',
  tomTat: 'Quay bánh xe để cộng hai số như chiếc máy của Pascal, rồi đi qua năm thế hệ máy tính điện tử.',
  params: [
    { key: 'a', label: 'Số thứ nhất', min: 0, max: 999, step: 1, default: 178, nhap: { min: 0, max: 9999, digits: 0 } },
    { key: 'b', label: 'Số cộng thêm', min: 0, max: 999, step: 1, default: 45, nhap: { min: 0, max: 9999, digits: 0 } },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Máy cộng', hoi: 'Bánh xe đang ở số 9 mà quay thêm một nấc thì bánh bên trái ra sao?', thamSo: ['a', 'b'] },
    { ten: 'Babbage', hoi: 'Bộ phận nào giống bộ xử lí, bộ phận nào giống bộ nhớ ngày nay?', thamSo: [] },
    { ten: 'Năm thế hệ', hoi: 'Linh kiện nhỏ đi thì chiếc máy thay đổi thế nào?', thamSo: [] },
    { ten: 'Xếp thẻ', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
  ],
  cauHoiGoiY: ['Đất nước thống nhất năm 1975. Khi đó thế giới đã có những thế hệ máy tính nào?', 'Điều gì khiến máy tính ngày càng nhỏ mà lại càng mạnh?'],
}
