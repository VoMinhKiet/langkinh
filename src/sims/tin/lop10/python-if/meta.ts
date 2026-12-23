import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-python-if',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '19' },
  hinh: 'python-if',
  chuaDuyet: true,
  title: 'Python: rẽ nhánh với if',
  chuDe: 'Lập trình Python',
  tomTat: 'Chương trình tới ngã rẽ, tính điều kiện ra True hoặc False rồi chọn đúng một ngả để đi.',
  params: [
    { key: 'n', label: 'Số n gõ vào', min: -10, max: 30, step: 1, default: 14, nhap: { min: -9999, max: 9999, digits: 0 } },
    { key: 'k', label: 'Số điện dùng', unit: 'kWh', min: 0, max: 200, step: 5, default: 120, nhap: { min: 0, max: 5000, digits: 0 } },
    { key: 'diem', label: 'Điểm', min: 0, max: 10, step: 1, default: 4 },
    { key: 'lui', label: 'Dòng print thứ hai', min: 0, max: 1, step: 1, default: 0, luaChon: ['Không lùi vào', 'Lùi vào trong if'] },
  ],
  cacBuoc: [
    { ten: 'True, False', hoi: 'and cần mấy vế đúng? or cần mấy vế đúng?', thamSo: ['n'] },
    { ten: 'if, else', hoi: 'Đổi n thành số lẻ. Dòng nào không được chạy?', thamSo: ['n'] },
    { ten: 'if, elif, else', hoi: 'Dùng đúng 50 kWh thì rơi vào nhánh nào?', thamSo: ['k'] },
    { ten: 'Lùi vào', hoi: 'Bạn được 4 điểm mà vẫn được chúc mừng. Sai ở đâu?', thamSo: ['diem', 'lui'] },
  ],
  cauHoiGoiY: ['Dấu = khác dấu == ở chỗ nào?', 'Vì sao Python bắt buộc phải lùi vào?'],
}
