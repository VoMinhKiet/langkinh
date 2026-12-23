import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-html-lien-ket',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '10–12' },
  hinh: 'html-lien-ket',
  chuaDuyet: true,
  title: 'Liên kết, ảnh và biểu mẫu',
  chuDe: 'Tạo trang web',
  tomTat: 'Bấm một chữ là sang trang khác. Viết sai đường dẫn thì ảnh biến mất. Và biểu mẫu gửi đi những gì?',
  params: [
    { key: 'dich', label: 'Liên kết tới', min: 0, max: 3, step: 1, default: 0, luaChon: ['Trang cùng thư mục', 'Trang trong thư mục con', 'Trang web khác', 'Chỗ khác cùng trang'] },
    { key: 'duong', label: 'Đường dẫn ảnh', min: 0, max: 1, step: 1, default: 0, luaChon: ['Đúng: anh/bong.png', 'Sai: bong.png'] },
    { key: 'rong', label: 'width của ảnh', unit: 'px', min: 40, max: 240, step: 20, default: 120, nhap: { min: 20, max: 400, digits: 0 } },
  ],
  cacBuoc: [
    { ten: 'Liên kết', hoi: 'Đường dẫn nào cần có https:// ở đầu?', thamSo: ['dich'] },
    { ten: 'Ảnh', hoi: 'Đường dẫn sai thì người xem thấy gì?', thamSo: ['duong', 'rong'] },
    { ten: 'Âm thanh, phim', hoi: 'Thiếu controls thì bấm phát ở đâu?', thamSo: [] },
    { ten: 'Biểu mẫu', hoi: 'Máy chủ nhận được những gì khi bạn bấm Gửi?', thamSo: [] },
  ],
  cauHoiGoiY: ['Đem cả thư mục trang web sang máy khác, liên kết tương đối còn chạy không?', 'Ô mật khẩu che chữ thì có an toàn tuyệt đối không?'],
}
