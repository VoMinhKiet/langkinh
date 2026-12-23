import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin6-xu-li-thong-tin',
  title: 'Thông tin, dữ liệu và xử lí thông tin',
  mon: 'tin',
  lop: 6,
  sgk: { bai: '1, 2' },
  chuDe: 'Máy tính và cộng đồng',
  tomTat: 'Một bạn nhỏ qua đường: mắt nhìn đèn, đầu suy nghĩ, chân bước đi. Máy tính cũng làm bốn việc y như vậy.',
  hinh: 'xu-li-thong-tin',
  chuaDuyet: true,
  params: [{ key: 'den', label: 'Đèn cho người đi bộ', min: 0, max: 1, step: 1, default: 0, luaChon: ['Đèn đỏ', 'Đèn xanh'] }, ...THAM_SO_THE],
  cacBuoc: [
    { ten: 'Dữ liệu, thông tin', hoi: 'Bấm vào cột đèn để đổi màu. Bạn nhỏ hiểu ra điều gì?', thamSo: ['den'] },
    { ten: 'Bốn hoạt động', hoi: 'Bốn việc này diễn ra theo thứ tự nào?', thamSo: [] },
    { ten: 'Máy tính', hoi: 'Bộ phận nào của máy tính giống đôi mắt, bộ phận nào giống bộ não?', thamSo: [] },
    { ten: 'Xếp thẻ', hoi: 'Bấm vào nhóm hợp với tấm thẻ.', thamSo: [] },
  ],
  cauHoiGoiY: [
    'Cùng một biển báo, người biết đọc và người không biết đọc nhận được thông tin giống nhau không?',
    'Máy tính hơn con người ở việc nào, kém con người ở việc nào?',
  ],
}
