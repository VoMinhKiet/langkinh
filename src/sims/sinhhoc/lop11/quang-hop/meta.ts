// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'sh11-quang-hop',
  title: 'Quang hợp: bữa ăn của cái cây',
  mon: 'sinhhoc',
  lop: 11,
  sgk: { bai: '4' },
  chuDe: 'Trao đổi chất và chuyển hóa năng lượng ở sinh vật',
  tomTat: 'Kéo mặt trời lên xuống, thêm bớt CO₂ và đổi nhiệt độ để xem cái cây nhả bọt O₂ nhanh hay chậm.',
  hinh: 'quang-hop',
  chuaDuyet: true,
  params: [
    { key: 'nang', label: 'Độ nắng', unit: '%', min: 0, max: 100, step: 1, default: 80, live: true },
    { key: 'co2', label: 'Nồng độ CO₂', unit: '%', min: 0, max: 0.2, step: 0.01, default: 0.04, live: true, nhap: { min: 0, max: 0.3, digits: 3 } },
    { key: 'nhietDo', label: 'Nhiệt độ', unit: '°C', min: 0, max: 50, step: 1, default: 28, live: true },
  ],
  cacBuoc: [
    { ten: 'Cây ăn gì?', hoi: 'Cây không có miệng. Vậy nó lấy những thứ gì để tự làm ra thức ăn?', thamSo: [] },
    { ten: 'Độ nắng', hoi: 'Kéo mặt trời lên cao dần. Có lúc nào thêm nắng mà bọt O₂ không nhiều hơn không?', thamSo: ['nang'], dat: { nang: 30 } },
    { ten: 'Khí CO₂', hoi: 'Nắng đang rất to. Thêm CO₂ thì cây quang hợp nhanh mãi được không?', thamSo: ['co2'], dat: { nang: 90, co2: 0.02 } },
    {
      ten: 'Nhiệt độ',
      hoi: 'Tìm nhiệt độ cây thích nhất. Sau đó đổi cả ba thứ để cây quang hợp mạnh nhất.',
      thamSo: ['nhietDo', 'nang', 'co2'],
      dat: { nang: 90, nhietDo: 15 },
      soLieu: true,
    },
  ],
  cauHoiGoiY: [
    'Ban đêm cây có nhả O₂ không? Vì sao không nên để nhiều cây trong phòng ngủ đóng kín?',
    'Trong nhà kính, người ta bơm thêm CO₂ để làm gì?',
    'Nắng to mà cây thiếu nước thì quang hợp có mạnh không?',
  ],
}
