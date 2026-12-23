import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin7-mang-xa-hoi',
  mon: 'tin',
  lop: 7,
  sgk: { bai: '4, 5' },
  hinh: 'mang-xa-hoi',
  chuaDuyet: true,
  title: 'Mạng xã hội và ứng xử trên mạng',
  chuDe: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
  tomTat: 'Xem một bài đăng lan đi nhanh tới mức nào, và học cách cư xử để không ai bị tổn thương.',
  params: [
    { key: 'chia', label: 'Mỗi người đọc xong thì', min: 0, max: 1, step: 1, default: 1, luaChon: ['Chỉ đọc, không chia sẻ', 'Chia sẻ cho bạn mình'] },
    { key: 'gio', label: 'Số giờ lên mạng mỗi ngày', unit: 'giờ', min: 0, max: 10, step: 1, default: 1 },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Lan truyền', hoi: 'An xóa bài gốc rồi thì các bản đã chia sẻ có mất không?', thamSo: ['chia'] },
    { ten: 'Chọn kênh', hoi: 'Việc này nên dùng kênh nào?', thamSo: [] },
    { ten: 'Ứng xử', hoi: 'Cư xử thế này nên hay không nên?', thamSo: [] },
    { ten: 'Một ngày', hoi: 'Lên mạng nhiều giờ thì phần nào của ngày bị lấy mất trước?', thamSo: ['gio'] },
  ],
  cauHoiGoiY: ['Trước khi đăng một bài, bạn nên tự hỏi điều gì?', 'Dấu hiệu nào cho thấy một người đang nghiện Internet?'],
}
