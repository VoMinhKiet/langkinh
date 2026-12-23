import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin9-nghe-nghiep',
  mon: 'tin',
  lop: 9,
  sgk: { bai: '17' },
  hinh: 'nghe-nghiep',
  chuaDuyet: true,
  title: 'Tin học và nghề nghiệp',
  chuDe: 'Hướng nghiệp với tin học',
  tomTat: 'Theo chân một nhóm làm phần mềm từ lúc gặp khách tới lúc bảo trì, rồi tìm đúng người khi máy gặp sự cố.',
  params: [
    { key: 'ng', label: 'Nghề', min: 0, max: 5, step: 1, default: 0, luaChon: ['Bác sĩ', 'Nông dân', 'Kiến trúc sư', 'Giáo viên', 'Nhạc sĩ', 'Người bán hàng'] },
    { key: 'nu', label: 'Nhân vật', min: 0, max: 2, step: 1, default: 0, luaChon: ['Ada Lovelace', 'Grace Hopper', 'Bạn'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Làm phần mềm', hoi: 'Viết mã là việc thứ mấy trong quy trình?', thamSo: [] },
    { ten: 'Mọi nghề', hoi: 'Bấm vào một nghề xem nghề đó dùng tin học để làm gì.', thamSo: ['ng'] },
    { ten: 'Gọi ai đây?', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
    { ten: 'Nam hay nữ', hoi: 'Người viết chương trình máy tính đầu tiên là nam hay nữ?', thamSo: ['nu'] },
  ],
  cauHoiGoiY: ['Bạn thích vẽ, thích giải đố hay thích giúp người khác? Nghề tin học nào hợp với bạn?', 'Nghề nào sau này vẫn cần con người dù máy tính rất giỏi?'],
}
