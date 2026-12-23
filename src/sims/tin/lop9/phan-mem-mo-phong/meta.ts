import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin9-phan-mem-mo-phong',
  mon: 'tin',
  lop: 9,
  sgk: { bai: '5, 6' },
  hinh: 'phan-mem-mo-phong',
  chuaDuyet: true,
  title: 'Phần mềm mô phỏng',
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Pha màu không tốn mực, làm cháy bóng đèn không sao cả, đo ngôi sao năm cánh bằng thước ảo.',
  params: [
    { key: 'c', label: 'Mực xanh lơ', unit: '%', min: 0, max: 100, step: 5, default: 0 },
    { key: 'm', label: 'Mực hồng sẫm', unit: '%', min: 0, max: 100, step: 5, default: 100 },
    { key: 'y', label: 'Mực vàng', unit: '%', min: 0, max: 100, step: 5, default: 100 },
    { key: 'pin', label: 'Số pin 1,5 V', min: 1, max: 8, step: 1, default: 2 },
    { key: 'dt', label: 'Điện trở của đèn', unit: 'Ω', min: 5, max: 50, step: 1, default: 10, nhap: { min: 1, max: 1000, digits: 1 } },
    { key: 'co', label: 'Cỡ ngôi sao', unit: '%', min: 40, max: 100, step: 5, default: 100 },
    { key: 'keo', label: 'Kéo lệch đỉnh trên', unit: '%', min: -40, max: 40, step: 5, default: 0 },
  ],
  cacBuoc: [
    { ten: 'Pha màu', hoi: 'Muốn có màu xanh lá thì trộn hai loại mực nào?', thamSo: ['c', 'm', 'y'] },
    { ten: 'Mạch điện', hoi: 'Lắp thêm pin tới khi nào thì đèn cháy?', thamSo: ['pin', 'dt'] },
    { ten: 'Ngôi sao', hoi: 'Phóng to ngôi sao thì tỉ số hai đoạn có đổi không?', thamSo: ['co', 'keo'] },
  ],
  cauHoiGoiY: ['Bài bạn đang mở có phải là phần mềm mô phỏng không?', 'Kết quả mô phỏng luôn đúng như ngoài đời không?'],
}
