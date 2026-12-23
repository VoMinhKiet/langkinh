import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-ngan-xep-hang-doi',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '1–5', dinhHuong: 'khmt', chuyenDe: 1 },
  hinh: 'ngan-xep-hang-doi',
  chuaDuyet: true,
  title: 'Ngăn xếp và hàng đợi',
  chuDe: 'Chuyên đề: kiểu dữ liệu tuyến tính',
  tomTat: 'Chồng đĩa thì lấy từ trên xuống, xếp hàng thì ai tới trước được trước. Hai cách cất dữ liệu chỉ khác nhau một chỗ lấy ra.',
  params: [
    { key: 'vao', label: 'Số lần đưa vào', min: 1, max: 5, step: 1, default: 3 },
    { key: 'ra', label: 'Số lần lấy ra', min: 0, max: 6, step: 1, default: 2 },
    { key: 'kieu', label: 'Dùng', min: 0, max: 1, step: 1, default: 0, luaChon: ['Ngăn xếp', 'Hàng đợi'] },
    { key: 'bt', label: 'Biểu thức', min: 0, max: 4, step: 1, default: 0, luaChon: ['(()())', '((())', '())(', '()()', ')('] },
  ],
  cacBuoc: [
    { ten: 'Ngăn xếp', hoi: 'Đĩa đặt vào sau cùng được lấy ra thứ mấy?', thamSo: ['vao', 'ra'] },
    { ten: 'Hàng đợi', hoi: 'Lấy ra nhiều hơn số người đang xếp hàng thì sao?', thamSo: ['vao', 'ra'] },
    { ten: 'Đảo dãy', hoi: 'Đổi ngăn xếp thành hàng đợi thì dãy in ra thế nào?', thamSo: ['kieu'] },
    { ten: 'Cặp ngoặc', hoi: 'Vì sao đếm số ngoặc mở và đóng thôi thì chưa đủ?', thamSo: ['bt'] },
  ],
  cauHoiGoiY: ['Nút Hoàn tác (Ctrl + Z) dùng ngăn xếp hay hàng đợi?', 'Máy in chung của lớp nên dùng ngăn xếp hay hàng đợi?'],
}
