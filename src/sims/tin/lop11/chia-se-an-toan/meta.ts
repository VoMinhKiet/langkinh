import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-chia-se-an-toan',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '6–9' },
  hinh: 'chia-se-an-toan',
  chuaDuyet: true,
  title: 'Chia sẻ tệp và giao tiếp an toàn',
  chuDe: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
  tomTat: 'Cho bạn xem hay cho bạn sửa? Thư nào vào nhãn nào? Và khi có tin nhắn vay tiền lúc nửa đêm thì làm gì?',
  params: [
    { key: 'quyen', label: 'Quyền của Bình', min: 0, max: 2, step: 1, default: 0, luaChon: ['Người xem', 'Người nhận xét', 'Người chỉnh sửa'] },
    { key: 'loc', label: 'Lọc thư có', min: 0, max: 2, step: 1, default: 0, luaChon: ['từ: truonghoc.vn', 'chủ đề có "bài tập"', 'có tệp đính kèm'] },
    { key: 'lam', label: 'Bạn sẽ', min: 0, max: 1, step: 1, default: 1, luaChon: ['Chuyển tiền ngay', 'Dừng lại, kiểm tra'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Chia sẻ', hoi: 'Muốn bạn góp ý mà không sửa bài thì chọn quyền nào?', thamSo: ['quyen'] },
    { ten: 'Lọc thư', hoi: 'Máy dựa vào đâu để dán nhãn?', thamSo: ['loc'] },
    { ten: 'Đáng ngờ?', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
    { ten: 'Tin vay tiền', hoi: 'Vì sao kẻ lừa đảo luôn giục thật nhanh?', thamSo: ['lam'] },
  ],
  cauHoiGoiY: ['Để tệp trên mạng có lợi gì, có rủi ro gì?', 'Nên hỏi lại bạn bằng cách nào để chắc đúng là bạn?'],
}
