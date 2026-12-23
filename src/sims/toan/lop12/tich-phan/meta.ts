// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'toan12-tich-phan',
  title: 'Tích phân: lát gạch dưới mái cong',
  mon: 'toan',
  lop: 12,
  sgk: { bai: '12' },
  chuDe: 'Nguyên hàm và tích phân',
  tomTat: 'Đếm ô, lát gạch rồi quét sơn một bức tường mái cong để thấy tích phân từ a đến b là gì.',
  hinh: 'tich-phan',
  chuaDuyet: true,
  params: [
    { key: 'mai', label: 'Mái nhà', min: 0, max: 3, step: 1, default: 0, live: true, luaChon: ['Mái vòm', 'Mái dốc thẳng', 'Mái võng', 'Mái lượn sóng'] },
    { key: 'n', label: 'Số cột gạch', unit: 'cột', min: 1, max: 60, step: 1, default: 3, live: true, nhap: { min: 1, max: 500, digits: 0 } },
    { key: 'x', label: 'Sơn tới x', min: 0, max: 8, step: 0.1, default: 3, live: true },
    { key: 'a', label: 'Cận dưới a', min: 0, max: 8, step: 0.1, default: 1, live: true },
    { key: 'b', label: 'Cận trên b', min: 0, max: 8, step: 0.1, default: 7, live: true },
  ],
  cacBuoc: [
    { ten: 'Đếm ô', hoi: 'Bức tường có ba cạnh thẳng, một cạnh cong. Đếm ô thì biết diện tích nằm giữa hai số nào?', thamSo: ['a', 'b'] },
    { ten: 'Lát gạch', hoi: 'Tăng dần số cột gạch. Chỗ hở dưới mái còn nhiều không?', thamSo: ['mai', 'n'] },
    { ten: 'Quét sơn', hoi: 'Kéo cây lăn sang phải. Chỗ nào thì diện tích đã sơn tăng nhanh nhất?', thamSo: ['mai', 'x'] },
    { ten: 'Tích phân', hoi: 'Chọn mái dốc thẳng rồi tính lại bằng công thức hình thang. Hai số có khớp không?', thamSo: ['mai', 'a', 'b'], soLieu: true },
  ],
  cauHoiGoiY: [
    'Vì sao chia càng nhiều cột thì tổng diện tích gạch càng sát diện tích tường?',
    'Cận dưới bằng cận trên thì tích phân bằng bao nhiêu?',
    'Đồ thị vận tốc theo thời gian: diện tích bên dưới cho biết điều gì?',
  ],
}
