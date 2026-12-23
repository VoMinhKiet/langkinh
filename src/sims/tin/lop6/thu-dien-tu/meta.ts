import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin6-thu-dien-tu',
  mon: 'tin',
  lop: 6,
  sgk: { bai: '8, 9' },
  hinh: 'thu-dien-tu',
  chuaDuyet: true,
  title: 'Thư điện tử và an toàn trên Internet',
  chuDe: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin',
  tomTat: 'Theo một bức thư đi từ máy của An tới máy của Bình, rồi học cách nhận ra thư đáng ngờ.',
  params: [
    { key: 'may', label: 'Máy của Bình lúc An gửi thư', min: 0, max: 1, step: 1, default: 0, luaChon: ['Đang tắt', 'Đang mở'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Địa chỉ thư', hoi: 'Hai người dùng chung một nhà cung cấp thì phần nào của địa chỉ giống nhau?', thamSo: [] },
    { ten: 'Đường đi', hoi: 'Bình tắt máy thì bức thư nằm chờ ở đâu?', thamSo: ['may'] },
    { ten: 'Thư đáng ngờ', hoi: 'Bấm vào nhóm phù hợp cho mỗi bức thư.', thamSo: [] },
    { ten: 'Năm quy tắc', hoi: 'Tình huống này nhắc bạn nhớ quy tắc nào?', thamSo: [] },
  ],
  cauHoiGoiY: ['Thư điện tử hơn thư giấy ở điểm nào, kém ở điểm nào?', 'Vì sao dùng máy chung xong phải đăng xuất?'],
}
