import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-he-dieu-hanh',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '1–3' },
  hinh: 'he-dieu-hanh',
  chuaDuyet: true,
  title: 'Hệ điều hành và phần mềm nguồn mở',
  chuDe: 'Máy tính và xã hội tri thức',
  tomTat: 'Hệ điều hành như người quản đốc: nhận lời nhờ của ứng dụng, giao việc cho thiết bị, chia lượt cho từng chương trình.',
  params: [
    { key: 'viec', label: 'Bạn muốn', min: 0, max: 2, step: 1, default: 0, luaChon: ['In bài văn', 'Nghe nhạc', 'Lưu ảnh'] },
    { key: 'n', label: 'Số chương trình mở', min: 1, max: 4, step: 1, default: 3 },
    { key: 'dong', label: 'Bình phát hành bản sửa', min: 0, max: 1, step: 1, default: 0, luaChon: ['Vẫn mở mã nguồn', 'Giấu mã nguồn'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Quản đốc', hoi: 'Phần mềm soạn thảo có tự điều khiển máy in không?', thamSo: ['viec'] },
    { ten: 'Đa nhiệm', hoi: 'Một CPU mà mấy chương trình cùng chạy, nhờ đâu?', thamSo: ['n'] },
    { ten: 'Các loại', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
    { ten: 'Giấy phép', hoi: 'Sửa phần mềm nguồn mở rồi giấu mã đi có được không?', thamSo: ['dong'] },
  ],
  cauHoiGoiY: ['Nồi cơm điện có cần hệ điều hành không?', 'Phần mềm nguồn mở có luôn miễn phí không?'],
}
