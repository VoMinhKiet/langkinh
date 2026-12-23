import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-python-go-loi',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '29–32' },
  hinh: 'python-go-loi',
  chuaDuyet: true,
  title: 'Python: tìm và sửa lỗi',
  chuDe: 'Lập trình Python',
  tomTat: 'Máy báo lỗi gì, ở dòng nào? Có khi máy không báo mà kết quả vẫn sai. Cùng làm thám tử.',
  params: [
    { key: 'loi', label: 'Chương trình có lỗi', min: 0, max: 5, step: 1, default: 0, luaChon: ['Thiếu ngoặc', 'Gõ nhầm tên', 'Chia cho 0', 'Số cộng chữ', 'Quá chỉ số', 'Đổi chữ ra số'] },
    { key: 'sua', label: 'Dòng tính tb', min: 0, max: 1, step: 1, default: 0, luaChon: ['a + b + c / 3', '(a + b + c) / 3'] },
    { key: 'a', label: 'Số a', min: 1, max: 40, step: 1, default: 18 },
    { key: 'b', label: 'Số b', min: 1, max: 40, step: 1, default: 12 },
    { key: 'bo', label: 'Bộ dữ liệu thử', min: 0, max: 2, step: 1, default: 0, luaChon: ['3, 9, 4', '−5, −2, −7', '0, 0'] },
    { key: 'dau', label: 'Giá trị đầu của m', min: 0, max: 1, step: 1, default: 0, luaChon: ['m = 0', 'm = A[0]'] },
  ],
  cacBuoc: [
    { ten: 'Đọc lỗi', hoi: 'Lỗi xuất hiện trước khi chạy hay giữa chừng?', thamSo: ['loi'] },
    { ten: 'Sai âm thầm', hoi: 'Máy không báo gì, sao bạn biết là sai?', thamSo: ['sua'] },
    { ten: 'In để soi', hoi: 'Nhìn các dòng in ra, a và b thay đổi theo quy luật nào?', thamSo: ['a', 'b'] },
    { ten: 'Kiểm thử', hoi: 'Bộ dữ liệu nào làm lộ ra lỗi?', thamSo: ['bo', 'dau'] },
  ],
  cauHoiGoiY: ['Chạy đúng một lần thì đã chắc chương trình đúng chưa?', 'Nên thử với những bộ dữ liệu đặc biệt nào?'],
}
