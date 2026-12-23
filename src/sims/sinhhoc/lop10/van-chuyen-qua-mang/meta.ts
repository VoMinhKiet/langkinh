// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'sh10-van-chuyen-qua-mang',
  title: 'Vận chuyển các chất qua màng tế bào',
  mon: 'sinhhoc',
  lop: 10,
  sgk: { bai: '10' },
  chuDe: 'Trao đổi chất qua màng tế bào',
  tomTat: 'Tế bào như một ngôi nhà: có chất chui thẳng qua tường, có chất phải đi cửa, có chất phải nhờ máy bơm chạy bằng ATP.',
  hinh: 'mang-te-bao',
  chuaDuyet: true,
  params: [
    {
      key: 'kieu',
      label: 'Kiểu vận chuyển',
      min: 0,
      max: 2,
      step: 1,
      default: 0,
      luaChon: ['Khuếch tán đơn giản', 'Khuếch tán tăng cường', 'Vận chuyển chủ động'],
    },
    { key: 'nNgoai', label: 'Số phân tử bên ngoài', min: 0, max: 40, step: 1, default: 24, nhap: { min: 0, max: 200, digits: 0 } },
    { key: 'nTrong', label: 'Số phân tử bên trong', min: 0, max: 40, step: 1, default: 6, nhap: { min: 0, max: 200, digits: 0 } },
    { key: 'soProtein', label: 'Số cửa hoặc bơm protein', min: 0, max: 3, step: 1, default: 2 },
    { key: 'hetATP', label: 'Nguồn ATP', min: 0, max: 1, step: 1, default: 0, live: true, luaChon: ['Còn ATP', 'Hết ATP'] },
  ],
  cacBuoc: [
    { ten: 'Qua tường', hoi: 'O₂ có cần cửa để vào nhà không? Khi hai bên bằng nhau, chúng có đứng yên không?', thamSo: ['nNgoai', 'nTrong'], dat: { kieu: 0, nNgoai: 18, nTrong: 2 } },
    { ten: 'Qua cửa', hoi: 'Glucose phải đi qua cửa. Khóa hết cửa thì sao? Mở thêm cửa thì sao?', thamSo: ['soProtein'], dat: { kieu: 1, nNgoai: 18, nTrong: 2 } },
    { ten: 'Máy bơm', hoi: 'Trong nhà đã đông hơn mà ion vẫn được đưa vào. Nhờ đâu? Thử cho hết ATP xem.', thamSo: ['soProtein', 'hetATP'], dat: { kieu: 2, nNgoai: 12, nTrong: 16 } },
    { ten: 'So cả ba', hoi: 'Đổi kiểu vận chuyển và so ba đồ thị. Kiểu nào làm hai bên bằng nhau, kiểu nào không?', thamSo: ['kieu', 'nNgoai', 'nTrong', 'soProtein', 'hetATP'], soLieu: true },
  ],
  cauHoiGoiY: [
    'Khi số phân tử hai bên đã xấp xỉ nhau, các phân tử có ngừng đi qua màng không?',
    'Ở khuếch tán tăng cường, tăng số cửa protein thì đồ thị thay đổi thế nào?',
    'Kiểu nào đưa được chất từ nơi nồng độ thấp sang nơi nồng độ cao? Tế bào phải trả giá bằng gì?',
  ],
}
