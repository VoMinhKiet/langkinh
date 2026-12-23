import type { SimMeta } from '../../../../engine/models/types.ts'

const tien = (key: string, label: string, macDinh: number) => ({ key, label, unit: 'nghìn đồng', min: 0, max: 20000, step: 500, default: macDinh, nhap: { min: 0, max: 999999, digits: 0 } })

export const meta: SimMeta = {
  id: 'tin9-ham-bang-tinh',
  title: 'Hàm COUNTIF, SUMIF và IF: quản lí chi tiêu',
  mon: 'tin',
  lop: 9,
  sgk: { bai: '9a–13a' },
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Sổ chi tiêu của một gia đình: máy dò từng hàng để đếm, cộng dồn, rồi nhận xét có chi quá tay không.',
  hinh: 'ham-bang-tinh',
  chuaDuyet: true,
  params: [
    { key: 'khoan', label: 'Khoản chi cần tổng hợp', min: 0, max: 3, step: 1, default: 0, luaChon: ['Ăn uống', 'Học tập', 'Đi lại', 'Giải trí'] },
    tien('thu', 'Thu nhập một tháng', 20000),
    tien('c1', 'Đã chi: thiết yếu', 9000),
    tien('c2', 'Đã chi: mong muốn', 7500),
    tien('c3', 'Để dành', 3500),
  ],
  cacBuoc: [
    { ten: 'Chọn từ danh sách', hoi: 'Vì sao nên cho chọn thay vì để mỗi người tự gõ?', thamSo: [] },
    { ten: 'COUNTIF', hoi: 'Máy dò tới hàng nào thì số đếm tăng thêm 1?', thamSo: ['khoan'] },
    { ten: 'SUMIF', hoi: 'Hàng không khớp thì tổng có đổi không?', thamSo: ['khoan'] },
    { ten: 'IF', hoi: 'Phải bớt khoản mong muốn xuống bao nhiêu thì nhận xét đổi?', thamSo: ['thu', 'c1', 'c2', 'c3'] },
  ],
  cauHoiGoiY: [
    'COUNTIF và SUMIF khác nhau ở chỗ nào?',
    'Nếu gõ thiếu dấu "An uong" thì COUNTIF có đếm hàng đó không?',
  ],
}
