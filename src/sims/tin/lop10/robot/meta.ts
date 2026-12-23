import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-robot',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '9–11', dinhHuong: 'khmt', chuyenDe: 3 },
  hinh: 'robot',
  chuaDuyet: true,
  coSan: true,
  title: 'Robot tự tìm đường',
  chuDe: 'Chuyên đề: robot giáo dục',
  tomTat: 'Hai bánh xe, một cảm biến khoảng cách và hai con mắt nhìn xuống đất. Vậy là đủ để tránh vật cản và chạy theo vạch.',
  params: [
    { key: 'vT', label: 'Bánh trái', unit: 'cm/s', min: -20, max: 20, step: 2, default: 14, live: true, nhap: { min: -20, max: 20, digits: 0 } },
    { key: 'vP', label: 'Bánh phải', unit: 'cm/s', min: -20, max: 20, step: 2, default: 8, live: true, nhap: { min: -20, max: 20, digits: 0 } },
    { key: 'nguong', label: 'Tránh khi gần hơn', unit: 'cm', min: 4, max: 40, step: 2, default: 12, live: true, nhap: { min: 3, max: 60, digits: 0 } },
    { key: 'toc', label: 'Tốc độ xe', unit: 'cm/s', min: 6, max: 60, step: 2, default: 16, live: true, nhap: { min: 4, max: 80, digits: 0 } },
    { key: 'doc', label: 'Đọc cảm biến mỗi giây', unit: 'lần', min: 2, max: 40, step: 2, default: 20, live: true, nhap: { min: 1, max: 60, digits: 0 } },
  ],
  cacBuoc: [
    { ten: 'Hai bánh xe', hoi: 'Robot không có vô lăng. Vậy nó rẽ bằng cách nào?', thamSo: ['vT', 'vP'] },
    { ten: 'Tránh vật cản', hoi: 'Đặt ngưỡng quá lớn thì robot có đi được đâu không?', thamSo: ['nguong'] },
    { ten: 'Dò vạch', hoi: 'Tăng tốc độ tới bao nhiêu thì robot lạc khỏi vạch?', thamSo: ['toc', 'doc'] },
  ],
  cauHoiGoiY: ['Hai bánh quay ngược chiều thì xe đi đâu?', 'Muốn chạy nhanh mà vẫn bám vạch thì phải đổi thứ gì?'],
}
