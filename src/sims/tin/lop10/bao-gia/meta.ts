import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-bao-gia',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '3–6', dinhHuong: 'ungdung', chuyenDe: 2 },
  hinh: 'bao-gia',
  chuaDuyet: true,
  title: 'Báo giá chuyến đi: hàm tự đi tìm giá',
  chuDe: 'Chuyên đề: phần mềm bảng tính',
  tomTat: 'Gõ mã dịch vụ, hàm VLOOKUP tự mở đúng ngăn tủ lấy giá ra. Đoàn càng đông thì càng được leo lên bậc giảm giá cao.',
  params: [
    { key: 'ma', label: 'Mã cần tra', min: 0, max: 5, step: 1, default: 2, luaChon: ['XE', 'PHONG', 'AN', 'VE', 'HDV', 'ANN (gõ nhầm)'] },
    { key: 'cot', label: 'Lấy cột thứ mấy', min: 2, max: 3, step: 1, default: 3 },
    { key: 'khach', label: 'Số khách', unit: 'người', min: 1, max: 60, step: 1, default: 25 },
    { key: 'mo', label: 'Khách mở báo giá sau', unit: 'ngày', min: 0, max: 14, step: 1, default: 3 },
  ],
  cacBuoc: [
    { ten: 'Tra đúng mã', hoi: 'Hàm dò cột nào, rồi lấy giá ở cột nào?', thamSo: ['ma', 'cot'] },
    { ten: 'Tra theo bậc', hoi: 'Đoàn 25 người không có trong bảng, vậy được giảm mấy phần trăm?', thamSo: ['khach'] },
    { ten: 'Lập báo giá', hoi: 'Khách mở báo giá sau mấy ngày thì hết hạn?', thamSo: ['khach', 'mo'] },
  ],
  cauHoiGoiY: ['Đổi giá phòng trong bảng giá thì những báo giá nào đổi theo?', 'Vì sao bảng giảm giá phải xếp từ nhỏ tới lớn?'],
}
