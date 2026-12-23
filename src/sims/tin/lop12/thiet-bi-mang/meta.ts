import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-thiet-bi-mang',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '3' },
  hinh: 'thiet-bi-mang',
  chuaDuyet: true,
  title: 'Thiết bị mạng: dữ liệu đi qua những đâu?',
  chuDe: 'Mạng máy tính và Internet',
  tomTat: 'Gửi một lá thư qua Hub rồi qua Switch xem ai nhận được. Chọn đường truyền hợp với từng việc, làm đứt một sợi dây và dựng mạng cho cả trường.',
  params: [
    { key: 'thiet', label: 'Thiết bị ở giữa', min: 0, max: 1, step: 1, default: 0, luaChon: ['Hub', 'Switch'] },
    { key: 'toi', label: 'A gửi cho', min: 0, max: 2, step: 1, default: 0, luaChon: ['Máy B', 'Máy C', 'Máy D'] },
    { key: 'ra', label: 'Nhà bạn dùng', min: 0, max: 2, step: 1, default: 0, luaChon: ['Cáp quang', 'Cáp đồng (ADSL)', 'Mạng di động'] },
    { key: 'viec', label: 'Việc cần nối', min: 0, max: 6, step: 1, default: 0, luaChon: ['Chạm điện thoại trả tiền', 'Tai nghe không dây', 'Cả nhà xem phim', 'Hai phòng máy cách 80 m', 'Hai chi nhánh cách 30 km', 'Điện thoại trên ô tô', 'Tàu ngoài khơi xa'] },
    { key: 'kieu', label: 'Kiểu nối', min: 0, max: 2, step: 1, default: 0, luaChon: ['Tuyến (bus)', 'Vòng', 'Sao'] },
    { key: 'dut', label: 'Chỗ hỏng', min: 0, max: 5, step: 1, default: 2, live: true, luaChon: ['Không hỏng', 'Dây 1', 'Dây 2', 'Dây 3', 'Dây 4', 'Thiết bị ở giữa'] },
    { key: 'phong', label: 'Số phòng máy', min: 1, max: 4, step: 1, default: 3 },
    { key: 'may', label: 'Số máy mỗi phòng', min: 10, max: 40, step: 5, default: 25 },
  ],
  cacBuoc: [
    { ten: 'Hub, Switch', hoi: 'Gửi cho một máy, vì sao Hub làm cả phòng cùng nhận?', thamSo: ['thiet', 'toi'] },
    { ten: 'Ra mạng', hoi: 'Từ laptop ra Internet phải qua những thiết bị nào?', thamSo: ['ra'] },
    { ten: 'Đường truyền', hoi: 'Vì sao không dùng một loại đường truyền cho mọi việc?', thamSo: ['viec'] },
    { ten: 'Kiểu nối', hoi: 'Kiểu nối nào chịu được đứt dây tốt nhất?', thamSo: ['kieu', 'dut'] },
    { ten: 'Thiết kế', hoi: 'Trường có thêm phòng máy thì phải mua thêm gì?', thamSo: ['phong', 'may'] },
  ],
  cauHoiGoiY: ['Hộp Wi-Fi ở nhà bạn có những cổng nào ở phía sau?', 'Vì sao tai nghe dùng Bluetooth mà không dùng Wi-Fi?'],
}
