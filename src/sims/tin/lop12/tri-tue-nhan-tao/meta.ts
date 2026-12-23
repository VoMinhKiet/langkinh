import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-tri-tue-nhan-tao',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '1, 2' },
  hinh: 'tri-tue-nhan-tao',
  chuaDuyet: true,
  title: 'Trí tuệ nhân tạo: máy biết nghĩ?',
  chuDe: 'Máy tính và xã hội tri thức',
  tomTat: 'Vẽ một chữ số cho máy nhận ra. Trả lời máy vài câu để nó tìm lỗi chiếc đèn. Rồi phân biệt AI với máy chỉ biết làm theo quy tắc.',
  params: [
    { key: 'net', label: 'Nét vẽ có sẵn', min: 0, max: 3, step: 1, default: 0, live: true, luaChon: ['Số 4 viết vội', 'Số 7 có gạch', 'Số 3 thiếu nét', 'Bảng trắng'] },
    { key: 'lat', label: 'Ô đã sửa', min: 0, max: 134217727, step: 1, default: 0, live: true },
    { key: 'xom', label: 'Nhà hàng xóm', min: 0, max: 1, step: 1, default: 0, luaChon: ['Có điện', 'Cũng mất điện'] },
    { key: 'cam', label: 'Phích cắm', min: 0, max: 1, step: 1, default: 0, luaChon: ['Đã cắm', 'Bị tuột'] },
    { key: 'bong', label: 'Lắp bóng khác', min: 0, max: 1, step: 1, default: 0, luaChon: ['Đèn sáng', 'Vẫn tối'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'AI là gì', hoi: 'Khả năng nào của AI giống con người nhất?', thamSo: [] },
    { ten: 'Nhìn chữ', hoi: 'Bấm vào các ô để vẽ. Sửa mấy ô thì máy nhận nhầm?', thamSo: ['net'] },
    { ten: 'Suy luận', hoi: 'Máy dùng luật nào để tìm ra lỗi của đèn?', thamSo: ['xom', 'cam', 'bong'] },
    { ten: 'Có AI?', hoi: 'Máy này có AI hay chỉ làm theo quy tắc cố định?', thamSo: [] },
    { ten: 'Lợi, lo', hoi: 'Đây là lợi ích hay điều đáng lo của AI?', thamSo: [] },
  ],
  cauHoiGoiY: ['Hôm nay bạn đã dùng AI ở những chỗ nào?', 'Bài làm nhờ AI viết hộ có phải là bài của bạn không?'],
}
