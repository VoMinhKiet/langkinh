// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'vl11-giao-thoa-song',
  title: 'Giao thoa sóng trên mặt hồ',
  mon: 'vatly',
  lop: 11,
  sgk: { bai: '12' },
  chuDe: 'Sóng',
  tomTat: 'Hai chú vịt cùng đạp nước. Kéo chiếc phao đi khắp hồ để tìm chỗ phao nhảy cao nhất và chỗ phao đứng yên.',
  hinh: 'giao-thoa-song',
  chuaDuyet: true,
  params: [
    { key: 'buocSong', label: 'Bước sóng λ', unit: 'cm', min: 4, max: 12, step: 0.5, default: 8, live: true, nhap: { min: 3, max: 20 } },
    { key: 'kc', label: 'Hai chú vịt cách nhau', unit: 'cm', min: 4, max: 24, step: 1, default: 12, live: true, nhap: { min: 2, max: 32, digits: 1 } },
    { key: 'xP', label: 'Phao lệch ngang', unit: 'cm', min: -18, max: 18, step: 0.5, default: 0, live: true, nhap: { min: -18, max: 18, digits: 1 } },
    { key: 'yP', label: 'Phao ra xa bờ', unit: 'cm', min: 0, max: 17, step: 0.5, default: 11, live: true, nhap: { min: 0, max: 17, digits: 1 } },
    { key: 'duong', label: 'Đường cực đại, cực tiểu', min: 0, max: 1, step: 1, default: 0, live: true, luaChon: ['Ẩn', 'Hiện'] },
  ],
  cacBuoc: [
    { ten: 'Một chú vịt', hoi: 'Chú vịt đạp nước tại chỗ. Sóng đi theo hướng nào?', thamSo: [] },
    { ten: 'Hai chú vịt', hoi: 'Vì sao ở chỗ hai đỉnh sóng gặp nhau, nước lại nhô cao gấp đôi?', thamSo: [] },
    { ten: 'Thả phao', hoi: 'Kéo phao sang bên thật chậm. Bạn tìm được chỗ nào phao ngủ gật?', thamSo: ['xP', 'yP'] },
    {
      ten: 'Vì sao?',
      hoi: 'So hai đường đi d₁ và d₂. Chúng hơn kém nhau mấy lần bước sóng thì phao đứng yên?',
      thamSo: ['buocSong', 'kc', 'xP', 'yP', 'duong'],
      dat: { xP: -6, yP: 16 },
      soLieu: true,
    },
  ],
  cauHoiGoiY: [
    'Kéo phao sang trái hoặc sang phải thật chậm. Bạn tìm được mấy chỗ phao đứng yên?',
    'Ở chỗ phao đứng yên, cả hai sóng vẫn đi qua đó. Vậy vì sao phao không nhảy?',
    'Tăng bước sóng thì các chỗ đứng yên xích lại gần nhau hay giãn ra?',
  ],
}
