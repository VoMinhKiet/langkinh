import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin8-dia-chi-o-tinh',
  title: 'Địa chỉ tương đối và địa chỉ tuyệt đối',
  mon: 'tin',
  lop: 8,
  sgk: { bai: '5' },
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Chép công thức xuống hàng dưới: địa chỉ thường thì trôi theo, địa chỉ có dấu $ thì đứng yên.',
  hinh: 'dia-chi-o',
  chuaDuyet: true,
  params: [
    { key: 'kieu', label: 'Địa chỉ ô thuế suất', min: 0, max: 1, step: 1, default: 1, luaChon: ['E2 (tương đối)', '$E$2 (tuyệt đối)'] },
    { key: 'thue', label: 'Thuế suất ở ô E2', unit: '%', min: 0, max: 50, step: 1, default: 10 },
    { key: 'gia', label: 'Ô B5: giá bán (nghìn đồng)', min: 0, max: 200, step: 5, default: 60, nhap: { min: 0, max: 9999, digits: 0 } },
    { key: 'ban', label: 'Ô C5: số bản bán được', min: 0, max: 50, step: 1, default: 20, nhap: { min: 0, max: 9999, digits: 0 } },
  ],
  cacBuoc: [
    { ten: 'Tương đối', hoi: 'Chép từ ô D4 xuống ô D7 thì B4 biến thành địa chỉ nào?', thamSo: [] },
    { ten: 'Chép bị sai', hoi: 'Vì sao ô E5 lại báo lỗi, dù công thức ở ô E4 vẫn đúng?', thamSo: [] },
    { ten: 'Tuyệt đối', hoi: 'Hai dấu $ đang giữ chặt điều gì?', thamSo: [] },
    { ten: 'Tự thử', hoi: 'Đổi thuế suất một lần, có bao nhiêu ô tự tính lại?', thamSo: ['kieu', 'thue', 'gia', 'ban'] },
  ],
  cauHoiGoiY: [
    'Khi nào thì nên dùng địa chỉ tuyệt đối?',
    'Sao không gõ thẳng =D4*10% cho nhanh?',
  ],
}
