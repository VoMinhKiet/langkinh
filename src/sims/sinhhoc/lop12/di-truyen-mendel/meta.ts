// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'sh12-di-truyen-mendel',
  title: 'Mendel: tung đồng xu chọn allele',
  mon: 'sinhhoc',
  lop: 12,
  sgk: { bai: '8' },
  chuDe: 'Di truyền học',
  tomTat: 'Lai cây đậu hoa tím với hoa trắng, tung đồng xu chia allele cho đời con và chờ tỉ lệ 3 : 1, 9 : 3 : 3 : 1 hiện ra.',
  hinh: 'mendel',
  chuaDuyet: true,
  params: [
    { key: 'toc', label: 'Tốc độ gieo', min: 0, max: 1, step: 1, default: 0, live: true, luaChon: ['Từng cây một', 'Thật nhanh'] },
    { key: 'soHat', label: 'Số hạt gieo', unit: 'hạt', min: 16, max: 1600, step: 1, default: 556, nhap: { min: 1, max: 5000, digits: 0 } },
    { key: 'lan', label: 'Lần gieo thứ', min: 1, max: 20, step: 1, default: 1 },
  ],
  cacBuoc: [
    { ten: 'Đời F₁', hoi: 'Bố mẹ một bên hoa tím, một bên hoa trắng. Màu trắng đi đâu mất ở đời con?', thamSo: [] },
    { ten: 'Đời F₂', hoi: 'Cho hai cây F₁ lai với nhau. Khi nào thì hoa trắng quay lại?', thamSo: ['toc', 'lan'] },
    { ten: 'Hai cặp', hoi: 'Giờ theo dõi hai đặc điểm: màu hạt và vỏ hạt. Có kiểu hạt nào mà bố mẹ không có?', thamSo: ['toc', 'lan'] },
    { ten: 'Gieo nhiều', hoi: 'Gieo 16 hạt rồi gieo 1600 hạt. Lần nào sát tỉ lệ 9 : 3 : 3 : 1 hơn?', thamSo: ['soHat', 'lan'], soLieu: true },
  ],
  cauHoiGoiY: [
    'Hai cây hoa tím có thể sinh ra cây hoa trắng không? Khi nào?',
    'Nhìn một cây hoa tím, làm sao biết nó là AA hay Aa?',
    'Vì sao anh chị em cùng bố mẹ mà vẫn khác nhau?',
  ],
}
