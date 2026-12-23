// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'vl12-dinh-luat-boyle',
  title: 'Định luật Boyle: ống tiêm bịt đầu',
  mon: 'vatly',
  lop: 12,
  sgk: { bai: '9' },
  chuDe: 'Khí lí tưởng',
  tomTat: 'Kéo pit-tông của ống tiêm bịt đầu, nhìn hạt khí đập vào thành và tự tìm ra quy luật giữa áp suất và thể tích.',
  hinh: 'ong-tiem',
  chuaDuyet: true,
  params: [
    { key: 'V', label: 'Thể tích khí V', unit: 'cm³', min: 10, max: 60, step: 1, default: 40, live: true, nhap: { min: 10, max: 60, digits: 1 } },
    { key: 'nhietDo', label: 'Nhiệt độ', unit: '°C', min: 0, max: 100, step: 1, default: 27, live: true },
  ],
  cacBuoc: [
    { ten: 'Nén khí', hoi: 'Đầu ống bị bịt kín. Kéo pit-tông vào rồi kéo ra, kim đồng hồ chạy thế nào?', thamSo: ['V'] },
    { ten: 'Hạt khí', hoi: 'Kéo pit-tông vào. Hạt khí có bay nhanh hơn không, hay chỉ đập nhiều lần hơn?', thamSo: ['V'] },
    { ten: 'Ghi số đo', hoi: 'Kéo tới ba chỗ khác nhau, mỗi chỗ giữ yên một giây. Dòng cuối của bảng có gì lạ?', thamSo: ['V'] },
    { ten: 'Nhiệt độ', hoi: 'Đun nóng thì p × V còn bằng 40 không? Vậy định luật Boyle cần điều kiện gì?', thamSo: ['V', 'nhietDo'], soLieu: true },
  ],
  cauHoiGoiY: [
    'Thể tích giảm còn một nửa thì áp suất thay đổi thế nào?',
    'Vì sao bọt khí từ đáy hồ nổi lên lại to dần?',
    'Khi bơm xe, vì sao càng về cuối tay càng thấy nặng?',
  ],
}
