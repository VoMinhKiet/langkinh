import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-do-phuc-tap',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '23–25', dinhHuong: 'khmt' },
  hinh: 'do-phuc-tap',
  chuaDuyet: true,
  title: 'Độ phức tạp: chương trình nhanh hay chậm?',
  chuDe: 'Kĩ thuật lập trình',
  tomTat: 'Mỗi lần lệnh chạy, một chấm hiện ra. Dữ liệu tăng gấp đôi thì số chấm tăng gấp mấy?',
  params: [
    { key: 'n', label: 'Số n', min: 1, max: 6, step: 1, default: 4 },
    { key: 'kieu', label: 'Chương trình', min: 0, max: 1, step: 1, default: 1, luaChon: ['Một vòng lặp', 'Hai vòng lồng nhau'] },
    { key: 'm', label: 'Số n', min: 0, max: 4, step: 1, default: 2, luaChon: ['10', '100', '1000', '10 000', '100 000'] },
    { key: 'sua', label: 'Dòng for', min: 0, max: 1, step: 1, default: 0, luaChon: ['range(n)', 'range(n + 1)'] },
  ],
  cacBuoc: [
    { ten: 'Đúng chưa?', hoi: 'Chạy không báo lỗi thì đã đúng chưa?', thamSo: ['sua', 'n'] },
    { ten: 'Đếm lệnh', hoi: 'Đổi từ một vòng sang hai vòng lồng nhau, số chấm đổi thế nào?', thamSo: ['kieu', 'n'] },
    { ten: 'Tăng gấp đôi', hoi: 'n gấp đôi thì n × n gấp mấy?', thamSo: [] },
    { ten: 'Thời gian', hoi: 'Với n = 100 000, chương trình nào chạy cả đời không xong?', thamSo: ['m'] },
  ],
  cauHoiGoiY: ['Máy nhanh gấp 10 lần có cứu được thuật toán O(n³) không?', 'Vì sao bỏ qua hằng số khi viết O lớn?'],
}
