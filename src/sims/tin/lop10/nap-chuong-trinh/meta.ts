import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-nap-chuong-trinh',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '5–8', dinhHuong: 'khmt', chuyenDe: 2 },
  hinh: 'nap-chuong-trinh',
  chuaDuyet: true,
  title: 'Nạp chương trình: từ máy tính sang robot',
  chuDe: 'Chuyên đề: robot giáo dục',
  tomTat: 'Khối lệnh trên máy tính biến thành dãy số, chui qua dây cáp rồi nằm lại trong bộ nhớ robot. Quên nạp lại thì robot vẫn chạy bản cũ.',
  params: [
    { key: 'cach', label: 'Kết nối bằng', min: 0, max: 2, step: 1, default: 0, luaChon: ['Cáp USB', 'Bluetooth', 'Wifi'] },
    { key: 'nap', label: 'Sửa xong đã nạp lại chưa', min: 0, max: 1, step: 1, default: 0, luaChon: ['Chưa nạp', 'Đã nạp'] },
    { key: 'hong', label: 'Chỗ bị trục trặc', min: 0, max: 4, step: 1, default: 1, luaChon: ['Không chỗ nào', 'Pin hết điện', 'Cáp chưa cắm', 'Chọn nhầm cổng', 'Chưa nạp chương trình'] },
  ],
  cacBuoc: [
    { ten: 'Dịch', hoi: 'Vì sao không gửi thẳng khối lệnh sang robot?', thamSo: [] },
    { ten: 'Nạp', hoi: 'Rút dây ra rồi, chương trình còn trong robot không?', thamSo: ['cach'] },
    { ten: 'Sửa rồi quên nạp', hoi: 'Đã sửa thành rẽ phải, sao robot vẫn đi thẳng?', thamSo: ['nap'] },
    { ten: 'Robot không chạy', hoi: 'Nên kiểm chỗ nào trước cho đỡ mất công?', thamSo: ['hong'] },
  ],
  cauHoiGoiY: ['Máy tính tắt rồi thì robot có chạy tiếp được không?', 'Điều khiển robot bằng điện thoại khác nạp chương trình ở chỗ nào?'],
}
