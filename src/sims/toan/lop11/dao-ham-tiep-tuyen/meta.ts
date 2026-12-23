// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'toan11-dao-ham-tiep-tuyen',
  title: 'Đạo hàm: độ dốc của ngọn đồi',
  mon: 'toan',
  lop: 11,
  sgk: { bai: '31' },
  chuDe: 'Đạo hàm',
  tomTat: 'Trượt ván trên đồi, đo độ dốc bằng bậc thang rồi kéo hai điểm lại gần nhau để thấy đạo hàm là gì.',
  hinh: 'dao-ham',
  chuaDuyet: true,
  params: [
    { key: 'doi', label: 'Ngọn đồi', min: 0, max: 2, step: 1, default: 0, live: true, luaChon: ['Đồi tròn', 'Thung lũng', 'Đồi rồi thung lũng'] },
    { key: 'x0', label: 'Điểm P ở x₀', min: 0, max: 8, step: 0.1, default: 2, live: true, nhap: { min: 0, max: 8 } },
    { key: 'x', label: 'Điểm Q ở x', min: 0, max: 8, step: 0.1, default: 5, live: true, nhap: { min: 0, max: 8, digits: 3 } },
  ],
  cacBuoc: [
    { ten: 'Trượt ván', hoi: 'Kéo bạn nhỏ đi khắp ngọn đồi. Chỗ nào tấm ván nằm ngang?', thamSo: ['x0'], dat: { x0: 1 } },
    { ten: 'Đo độ dốc', hoi: 'Đếm ô: đi ngang mấy ô, lên cao mấy ô? Lấy lên cao chia đi ngang.', thamSo: ['x0', 'x'], dat: { x0: 2, x: 4 } },
    { ten: 'Kéo Q về P', hoi: 'Kéo Q lại thật gần P. Độ dốc tiến dần tới số nào?', thamSo: ['x0', 'x'], dat: { x0: 2, x: 6 } },
    { ten: 'Đạo hàm', hoi: 'Chỗ nào f′ dương, chỗ nào f′ âm, chỗ nào f′ bằng 0?', thamSo: ['doi', 'x0'], soLieu: true },
  ],
  cauHoiGoiY: [
    'Tấm ván nằm ngang ở những chỗ nào? Ở đó đạo hàm bằng bao nhiêu?',
    'Độ dốc âm nghĩa là đồi đang đi lên hay đi xuống?',
    'Phóng thật to một đoạn đồi quanh điểm P, đoạn cong trông giống hình gì?',
  ],
}
