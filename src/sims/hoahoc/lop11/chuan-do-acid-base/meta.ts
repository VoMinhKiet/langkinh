// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'hh11-chuan-do-acid-base',
  title: 'Chuẩn độ: tìm giọt cuối cùng',
  mon: 'hoahoc',
  lop: 11,
  sgk: { bai: '2' },
  chuDe: 'Cân bằng hóa học',
  tomTat: 'Nhỏ từng giọt NaOH vào bình HCl và đóng khóa đúng lúc dung dịch vừa hồng nhạt, rồi tính nồng độ NaOH.',
  hinh: 'chuan-do',
  chuaDuyet: true,
  params: [
    { key: 'khoa', label: 'Khóa burette', min: 0, max: 2, step: 1, default: 0, live: true, luaChon: ['Đóng', 'Từng giọt', 'Chảy nhanh'] },
    { key: 'vA', label: 'Thể tích HCl', unit: 'mL', min: 5, max: 20, step: 1, default: 10, nhap: { min: 1, max: 25, digits: 1 } },
    { key: 'cA', label: 'Nồng độ HCl', unit: 'mol/L', min: 0.05, max: 0.2, step: 0.01, default: 0.1, nhap: { min: 0.01, max: 1, digits: 3 } },
    { key: 'cB', label: 'Nồng độ NaOH (cần tìm)', unit: 'mol/L', min: 0.05, max: 0.2, step: 0.01, default: 0.1, nhap: { min: 0.01, max: 1, digits: 3 } },
  ],
  cacBuoc: [
    { ten: 'Nhỏ giọt', hoi: 'Giọt NaOH chạm vào dung dịch thì hồng lên. Vì sao màu hồng lại mất ngay?', thamSo: ['khoa'], dat: { khoa: 1 } },
    { ten: 'Đóng khóa', hoi: 'Bấm vào khóa để nhỏ giọt. Bạn đóng khóa kịp khi vừa hồng nhạt không?', thamSo: ['khoa'] },
    { ten: 'Thước pH', hoi: 'pH tăng đều đều, hay có lúc nhảy vọt? Lúc đó acid còn hay hết?', thamSo: ['khoa'], dat: { khoa: 2 } },
    {
      ten: 'Tính toán',
      hoi: 'Đọc thể tích NaOH ở điểm cuối, tính nồng độ NaOH rồi so với bảng tham số.',
      thamSo: ['khoa', 'vA', 'cA', 'cB'],
      dat: { cB: 0.08 },
      soLieu: true,
    },
  ],
  cauHoiGoiY: [
    'Vì sao phải nhỏ từng giọt khi gần tới điểm cuối mà không mở khóa cho chảy nhanh?',
    'Dung dịch hồng đậm thì kết quả tính ra lớn hơn hay nhỏ hơn thực tế?',
    'Dùng NaOH đặc gấp đôi thì thể tích NaOH cần dùng thay đổi thế nào?',
  ],
}
