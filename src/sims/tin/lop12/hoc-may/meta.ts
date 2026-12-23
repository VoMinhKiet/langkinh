import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-hoc-may',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '25', dinhHuong: 'khmt' },
  hinh: 'hoc-may',
  chuaDuyet: true,
  title: 'Học máy: máy tự học từ dữ liệu',
  chuDe: 'Giới thiệu trí tuệ nhân tạo và khoa học dữ liệu',
  tomTat: 'Không ai viết luật cho máy. Cho máy xem nhiều ví dụ, nó tự nhận ra mèo hay thỏ, thư rác hay thư thường.',
  params: [
    { key: 'tai', label: 'Tai dài', unit: 'cm', min: 3, max: 14, step: 0.1, default: 7.7, live: true, nhap: { min: 3, max: 14, digits: 1 } },
    { key: 'nang', label: 'Cân nặng', unit: 'kg', min: 1, max: 6.5, step: 0.1, default: 3.5, live: true, nhap: { min: 1, max: 6.5, digits: 1 } },
    { key: 'k', label: 'Hỏi mấy con gần nhất', min: 0, max: 2, step: 1, default: 1, live: true, luaChon: ['1 con', '3 con', '5 con'] },
    { key: 'thu', label: 'Thư mới', min: 0, max: 3, step: 1, default: 0, luaChon: ['Trúng thưởng, bấm ngay', 'Bài tập của lớp', 'Lớp được vé miễn phí', 'Cả lớp trúng vé miễn phí'] },
    { key: 'nhom', label: 'Số nhóm', min: 2, max: 4, step: 1, default: 3 },
    { key: 'dat', label: 'Kiểu đặt tâm ban đầu', min: 1, max: 6, step: 1, default: 1 },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Có nhãn', hoi: 'Kéo con vật lạ đi chỗ khác. Lúc nào máy đổi ý?', thamSo: ['tai', 'nang', 'k'] },
    { ten: 'Lọc thư', hoi: 'Có bức thư nào máy đoán sai không? Vì sao?', thamSo: ['thu'] },
    { ten: 'Không nhãn', hoi: 'Đổi chỗ đặt tâm ban đầu thì các nhóm có đổi không?', thamSo: ['nhom', 'dat'] },
    { ten: 'Đố vui', hoi: 'Dữ liệu có sẵn đáp án hay không?', thamSo: [] },
  ],
  cauHoiGoiY: ['Máy học từ dữ liệu sai thì sẽ đoán thế nào?', 'Điện thoại nhận ra khuôn mặt chủ máy bằng cách nào?'],
}
