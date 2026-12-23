import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin8-van-ban-trang-chieu',
  mon: 'tin',
  lop: 8,
  sgk: { bai: '8a–11a' },
  hinh: 'van-ban-trang-chieu',
  chuaDuyet: true,
  title: 'Văn bản và trang chiếu nâng cao',
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Danh sách tự đánh số lại, ảnh nằm giữa dòng chữ, số trang tự chạy: để phần mềm làm giúp việc lặp lại.',
  params: [
    { key: 'kieu', label: 'Kiểu danh sách', min: 0, max: 2, step: 1, default: 1, luaChon: ['Dấu đầu dòng', 'Đánh số 1, 2, 3', 'Đánh chữ a, b, c'] },
    { key: 'muc', label: 'Mục "Vẽ áp phích"', min: 0, max: 1, step: 1, default: 1, luaChon: ['Đã xóa', 'Đang có'] },
    { key: 'bao', label: 'Cách đặt ảnh', min: 0, max: 3, step: 1, default: 0, luaChon: ['Cùng dòng với chữ', 'Chữ bao quanh ảnh', 'Ảnh nằm dưới chữ', 'Ảnh che lên chữ'] },
    { key: 'ghi', label: 'Đầu trang ghi', min: 0, max: 2, step: 1, default: 0, luaChon: ['Tài liệu dự án', 'CLB Tin học', 'Lớp 8A'] },
    { key: 'so', label: 'Số trang đặt ở', min: 0, max: 2, step: 1, default: 1, luaChon: ['Không đánh số', 'Giữa chân trang', 'Bên phải chân trang'] },
    { key: 'mau', label: 'Áp dụng', min: 0, max: 2, step: 1, default: 0, luaChon: ['Trang trắng', 'Mẫu định dạng', 'Bản mẫu'] },
  ],
  cacBuoc: [
    { ten: 'Danh sách', hoi: 'Xóa một mục ở giữa thì các số phía sau có tự đổi không?', thamSo: ['kieu', 'muc'] },
    { ten: 'Ảnh và chữ', hoi: 'Cách đặt ảnh nào làm mất chữ?', thamSo: ['bao'] },
    { ten: 'Đầu, chân trang', hoi: 'Gõ đầu trang một lần thì mấy trang thay đổi?', thamSo: ['ghi', 'so'] },
    { ten: 'Bản mẫu', hoi: 'Bản mẫu cho bạn thêm gì so với mẫu định dạng?', thamSo: ['mau'] },
  ],
  cauHoiGoiY: ['Khi nào dùng dấu đầu dòng, khi nào dùng số thứ tự?', 'Số trang gõ tay thì gặp rắc rối gì khi chèn thêm một trang?'],
}
