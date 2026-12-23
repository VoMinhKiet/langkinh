import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin6-web-tim-kiem',
  title: 'Mạng thông tin toàn cầu và tìm kiếm',
  mon: 'tin',
  lop: 6,
  sgk: { bai: '6, 7' },
  chuDe: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
  tomTat: 'Bấm liên kết để đi từ trang này sang trang khác, rồi nhờ máy tìm kiếm lục hàng nghìn trang trong nháy mắt.',
  hinh: 'web-tim-kiem',
  chuaDuyet: true,
  params: [
    { key: 'trang', label: 'Trang đang mở', min: 0, max: 4, step: 1, default: 0, luaChon: ['Trang chủ', 'Động vật', 'Cây cối', 'Con mèo', 'Cây tre'] },
    { key: 'khoa', label: 'Từ khóa', min: 0, max: 3, step: 1, default: 0, luaChon: ['ozon', 'tầng ozon', '"tầng ozon"', '"vai trò của tầng ozon"'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Trang web', hoi: 'Từ trang chủ, bấm mấy lần thì tới trang Con mèo?', thamSo: ['trang'] },
    { ten: 'Máy tìm kiếm', hoi: 'Từ khóa nào cho đúng bài bạn cần?', thamSo: ['khoa'] },
    { ten: 'Xếp thẻ', hoi: 'Bấm vào nhóm hợp với tấm thẻ.', thamSo: [] },
  ],
  cauHoiGoiY: ['Website và trang web khác nhau thế nào?', 'Kết quả đứng đầu có chắc là kết quả đúng nhất không?'],
}
