import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin9-phap-li-internet',
  mon: 'tin',
  lop: 9,
  sgk: { bai: '4' },
  hinh: 'phap-li-internet',
  chuaDuyet: true,
  title: 'Dùng Internet đúng luật',
  chuDe: 'Đạo đức, pháp luật và văn hoá trong môi trường số',
  tomTat: 'Thức khuya với điện thoại thì mất gì, và ba câu hỏi nên tự hỏi trước khi bấm nút đăng.',
  params: [
    { key: 'gio', label: 'Chơi điện thoại thêm sau 21 giờ', unit: 'giờ', min: 0, max: 6, step: 0.5, default: 3 },
    { key: 'th', label: 'Minh định', min: 0, max: 3, step: 1, default: 0, luaChon: ['Đăng ảnh xấu của bạn', 'Chia sẻ tin đồn', 'Đăng phim chép lậu', 'Đăng thơ mình viết'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Mặt trái', hoi: 'Chơi thêm mấy giờ thì Minh không còn ngủ đủ 8 tiếng?', thamSo: ['gio'] },
    { ten: 'Trước khi đăng', hoi: 'Câu hỏi nào khiến Minh phải dừng lại?', thamSo: ['th'] },
    { ten: 'Xếp thẻ', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
  ],
  cauHoiGoiY: ['Đã xóa bài đăng thì nó có biến mất hẳn không?', 'Một người bạn mới quen trên mạng gửi liên kết lạ, bạn làm gì?'],
}
