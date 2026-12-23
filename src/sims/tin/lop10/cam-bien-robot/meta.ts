import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-cam-bien-robot',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '1–3', dinhHuong: 'khmt', chuyenDe: 1 },
  hinh: 'cam-bien-robot',
  chuaDuyet: true,
  title: 'Cảm biến: robot nhìn bằng gì?',
  chuDe: 'Chuyên đề: robot giáo dục',
  tomTat: 'Robot đo thùng hàng cách bao xa bằng một tiếng "tích", nhận ra vạch đen nhờ ánh sáng, rồi quay đầu tìm lối thoáng nhất.',
  params: [
    { key: 'kc', label: 'Thùng hàng cách robot', unit: 'cm', min: 20, max: 200, step: 5, default: 85 },
    { key: 'lech', label: 'Xe lệch khỏi vạch (âm là lệch trái)', unit: 'cm', min: -3, max: 3, step: 0.5, default: 1.5 },
    { key: 'trai', label: 'Lối bên trái thoáng', unit: 'cm', min: 10, max: 150, step: 5, default: 60 },
    { key: 'giua', label: 'Lối phía trước thoáng', unit: 'cm', min: 10, max: 150, step: 5, default: 25 },
    { key: 'phai', label: 'Lối bên phải thoáng', unit: 'cm', min: 10, max: 150, step: 5, default: 120 },
  ],
  cacBuoc: [
    { ten: 'Ba phần của robot', hoi: 'Bỏ bảng mạch ra thì cảm biến và động cơ còn làm việc với nhau được không?', thamSo: [] },
    { ten: 'Đo bằng siêu âm', hoi: 'Vì sao phải chia đôi quãng đường?', thamSo: ['kc'] },
    { ten: 'Dò vạch đen', hoi: 'Hai mắt đều thấy trắng thì chắc chắn xe đang đi đúng vạch chưa?', thamSo: ['lech'] },
    { ten: 'Quay đầu tìm lối', hoi: 'Nếu cả ba phía đều dưới 30 cm thì robot nên làm gì?', thamSo: ['trai', 'giua', 'phai'] },
  ],
  cauHoiGoiY: ['Con dơi bay trong đêm có giống cảm biến siêu âm không?', 'Dán vạch đen trên sàn gỗ sẫm màu thì robot có dò được không?'],
}
