import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-python-danh-sach',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '22, 23' },
  hinh: 'python-danh-sach',
  chuaDuyet: true,
  title: 'Python: danh sách',
  chuDe: 'Lập trình Python',
  tomTat: 'Danh sách là một đoàn tàu, các toa đánh số từ 0. Thêm, chèn, xóa và duyệt, nhìn từng toa dịch chỗ.',
  params: [
    { key: 'x', label: 'Giá trị x', min: -9, max: 20, step: 1, default: 7, nhap: { min: -999, max: 999, digits: 0 } },
    { key: 'vt', label: 'Vị trí', min: 0, max: 3, step: 1, default: 1 },
    { key: 'day', label: 'Danh sách A', min: 0, max: 2, step: 1, default: 0, luaChon: ['3, −1, −4, 5', '2, 6, 8', '−2, −3, −7'] },
  ],
  cacBuoc: [
    { ten: 'Chỉ số', hoi: 'Danh sách có 4 phần tử. Phần tử cuối mang chỉ số mấy?', thamSo: ['x', 'vt'] },
    { ten: 'Duyệt', hoi: 'Biến i đi từ đâu tới đâu?', thamSo: ['x'] },
    { ten: 'Thêm, xóa', hoi: 'Chèn vào giữa thì các toa phía sau đi đâu?', thamSo: ['x', 'vt'] },
    { ten: 'Xóa số âm', hoi: 'Vì sao khi xóa rồi thì không tăng i?', thamSo: ['day'] },
  ],
  cauHoiGoiY: ['append và insert khác nhau thế nào?', 'A.remove(5) và del A[5] khác nhau thế nào?'],
}
