import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-khoa-hoc-du-lieu',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '26–28', dinhHuong: 'khmt' },
  hinh: 'khoa-hoc-du-lieu',
  chuaDuyet: true,
  title: 'Khoa học dữ liệu: số liệu biết nói',
  chuDe: 'Giới thiệu trí tuệ nhân tạo và khoa học dữ liệu',
  tomTat: 'Từ cuốn sổ ghi lộn xộn của căng tin tới một quyết định đúng. Chia việc cho nhiều máy và lập bảng tổng hợp từng dòng.',
  params: [
    { key: 'mai', label: 'Ngày mai trời', min: 0, max: 1, step: 1, default: 1, luaChon: ['Nắng', 'Mưa'] },
    { key: 'may', label: 'Số máy tính', min: 1, max: 12, step: 1, default: 3 },
    { key: 'theo', label: 'Phân nhóm theo', min: 0, max: 1, step: 1, default: 0, luaChon: ['Thu nhập', 'Tuổi'] },
    { key: 'tn', label: 'Mốc thu nhập cao', unit: 'triệu', min: 6, max: 24, step: 1, default: 12, nhap: { min: 0, max: 99, digits: 1 } },
    { key: 'tuoi', label: 'Mốc tuổi', min: 20, max: 60, step: 1, default: 35 },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Quy trình', hoi: 'Bỏ qua khâu làm sạch thì kết quả sai ở đâu?', thamSo: ['mai'] },
    { ten: 'Nhiều máy', hoi: 'Tăng gấp đôi số máy thì thời gian có giảm một nửa không?', thamSo: ['may'] },
    { ten: 'Tổng hợp', hoi: 'Phân nhóm theo thu nhập hay theo tuổi thì thấy khác biệt rõ hơn?', thamSo: ['theo', 'tn', 'tuoi'] },
    { ten: 'Đố vui', hoi: 'Việc này cần kiến thức của ngành nào?', thamSo: [] },
  ],
  cauHoiGoiY: ['Trường mình có dữ liệu nào đang bị bỏ phí?', 'Dữ liệu nhiều nhưng sai thì có ích không?'],
}
