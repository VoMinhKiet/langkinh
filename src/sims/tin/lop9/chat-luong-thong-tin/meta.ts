import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin9-chat-luong-thong-tin',
  mon: 'tin',
  lop: 9,
  sgk: { bai: '2, 3, 7, 8' },
  hinh: 'chat-luong-thong-tin',
  chuaDuyet: true,
  title: 'Chất lượng thông tin',
  chuDe: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
  tomTat: 'An chọn trường cấp ba. Tin cũ, tin thiếu hay tin sai đều dẫn tới một quyết định dở khóc dở cười.',
  params: [
    { key: 'tin', label: 'Tin An có', min: 0, max: 4, step: 1, default: 0, luaChon: ['Đủ bốn tính chất', 'Tin sai', 'Tin cũ', 'Tin thiếu', 'Tin khó dùng'] },
    { key: 'ng', label: 'Nguồn tin', min: 0, max: 2, step: 1, default: 0, luaChon: ['Trang web của trường', 'Bài đăng của người lạ', 'Tờ rơi năm ngoái'] },
    { key: 'dk', label: 'Dữ liệu đính kèm', min: 0, max: 3, step: 1, default: 0, luaChon: ['Hình ảnh', 'Tệp văn bản', 'Liên kết', 'Ghi chú'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Chọn trường', hoi: 'Đổi loại tin xem An gặp chuyện gì.', thamSo: ['tin'] },
    { ten: 'Đánh giá', hoi: 'Nguồn tin nào đáng dựa vào nhất?', thamSo: ['ng'] },
    { ten: 'Trình bày', hoi: 'Bấm vào một nhánh để mở dữ liệu đính kèm.', thamSo: ['dk'] },
    { ten: 'Xếp thẻ', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
  ],
  cauHoiGoiY: ['Người nổi tiếng khuyên dùng một món hàng thì đó có phải là tin chính xác không?', 'Tin đúng hôm qua có còn đúng hôm nay không?'],
}
