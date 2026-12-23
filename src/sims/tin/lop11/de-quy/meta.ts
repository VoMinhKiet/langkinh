import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-de-quy',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '1–5', dinhHuong: 'khmt', chuyenDe: 1 },
  hinh: 'de-quy',
  chuaDuyet: true,
  title: 'Đệ quy: hàm gọi lại chính mình',
  chuDe: 'Chuyên đề: kĩ thuật thiết kế thuật toán',
  tomTat: 'Chồng lời gọi cao dần rồi gỡ dần. Cùng dời Tháp Hà Nội và xếp bốn quân hậu sao cho không ai ăn được ai.',
  params: [
    { key: 'n', label: 'Số n', min: 0, max: 5, step: 1, default: 4 },
    { key: 'd', label: 'Số đĩa', min: 1, max: 4, step: 1, default: 3 },
    { key: 'mu', label: 'Số mũ', min: 0, max: 20, step: 1, default: 13 },
  ],
  cacBuoc: [
    { ten: 'Giai thừa', hoi: 'Lời gọi nào có kết quả đầu tiên?', thamSo: ['n'] },
    { ten: 'Tháp Hà Nội', hoi: 'Thêm một đĩa thì số lần chuyển thay đổi thế nào?', thamSo: ['d'] },
    { ten: 'Chia để trị', hoi: 'Tính 2 mũ 13 mà chỉ cần mấy lời gọi?', thamSo: ['mu'] },
    { ten: 'Xếp hậu', hoi: 'Bí đường thì máy làm gì?', thamSo: [] },
  ],
  cauHoiGoiY: ['Quên phần cơ sở thì chuyện gì xảy ra?', 'Bài toán nào quanh bạn có thể chia thành bài nhỏ hơn cùng loại?'],
}
