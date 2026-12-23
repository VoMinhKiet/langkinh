// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-python-bien',
  title: 'Python: print, biến và lệnh gán',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '16–18' },
  chuDe: 'Lập trình Python',
  tomTat: 'Chạy chương trình từng dòng: lệnh print hiện gì ra màn hình, phép gán cất gì vào hộp biến.',
  hinh: 'python-bien',
  chuaDuyet: true,
  params: [
    { key: 'a', label: 'Số thứ nhất gõ vào', min: -20, max: 50, step: 1, default: 17, nhap: { min: -9999, max: 9999, digits: 0 } },
    { key: 'b', label: 'Số thứ hai gõ vào', min: -20, max: 50, step: 1, default: 5, nhap: { min: -9999, max: 9999, digits: 0 } },
  ],
  cacBuoc: [
    { ten: 'Lệnh print', hoi: "Vì sao print('2 + 3') và print(2 + 3) hiện ra khác nhau?", thamSo: [] },
    { ten: 'Hộp biến', hoi: 'Ở dòng 4, máy tính vế nào của dấu = trước?', thamSo: [] },
    { ten: 'Kiểu dữ liệu', hoi: 'Dấu nháy đổi 10 thành thứ gì? Nhìn dòng chữ nhỏ dưới mỗi hộp.', thamSo: [] },
    { ten: 'Lệnh input', hoi: 'Bỏ int() đi thì hộp n chứa số hay chứa xâu?', thamSo: ['a'] },
    { ten: 'Tính toán', hoi: 'Đổi hai số rồi đoán trước: thương nguyên và số dư là bao nhiêu?', thamSo: ['a', 'b'], soLieu: true },
  ],
  cauHoiGoiY: [
    'Dấu = trong Python khác dấu = trong toán ở chỗ nào?',
    'Vì sao gán a = a + 1 lại hợp lệ?',
    'Số âm chia lấy phần nguyên thì làm tròn về phía nào?',
  ],
}
