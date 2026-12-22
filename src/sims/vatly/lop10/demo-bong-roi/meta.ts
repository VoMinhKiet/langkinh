// Meta của bài demo: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'demo',
  title: 'Demo: quả bóng rơi',
  mon: 'vatly',
  lop: 10,
  chuDe: 'Rơi tự do',
  tomTat: 'Rơi tự do có nảy lại. Dùng để thử khung mô phỏng.',
  hinh: 'roi-tu-do',
  chuaDuyet: true,
  an: true,
  params: [
    { key: 'h0', label: 'Độ cao ban đầu', unit: 'm', min: 1, max: 20, step: 0.5, default: 10 },
    { key: 'g', label: 'Gia tốc rơi tự do g', unit: 'm/s²', min: 1, max: 25, step: 0.1, default: 9.8, live: true },
    { key: 'e', label: 'Hệ số nảy', min: 0, max: 0.95, step: 0.05, default: 0.6, live: true },
  ],
  cauHoiGoiY: [
    'Thả bóng từ trên cao: bóng rơi nhanh dần hay chậm dần? Mũi tên xanh (vận tốc) cho biết điều gì?',
    'Tăng gia tốc g lên thì bóng chạm sàn sớm hơn hay muộn hơn? Dự đoán trước rồi thử nhé.',
    'Đặt hệ số nảy bằng 0: bóng còn nảy lại không? Vì sao?',
  ],
}
