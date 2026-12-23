import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-an-toan-mang',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '9–11' },
  hinh: 'an-toan-mang',
  chuaDuyet: true,
  title: 'An toàn trong không gian mạng',
  chuDe: 'Đạo đức, pháp luật và văn hoá trong môi trường số',
  tomTat: 'Virus, sâu máy tính, trojan: ba kẻ xấu, ba cách vào nhà. Rồi thử xem mật khẩu của bạn trụ được bao lâu.',
  params: [
    { key: 'loai', label: 'Phần mềm độc hại', min: 0, max: 2, step: 1, default: 1, luaChon: ['Virus', 'Sâu máy tính (worm)', 'Trojan'] },
    { key: 'va', label: 'Số máy đã cập nhật', min: 0, max: 12, step: 1, default: 0 },
    { key: 'dai', label: 'Độ dài mật khẩu', min: 4, max: 16, step: 1, default: 6, nhap: { min: 1, max: 40, digits: 0 } },
    { key: 'bo', label: 'Dùng những kí tự', min: 0, max: 3, step: 1, default: 0, luaChon: ['Chỉ chữ số (10)', 'Chữ thường (26)', 'Chữ hoa, thường, số (62)', 'Thêm kí tự đặc biệt (94)'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Lây lan', hoi: 'Loại nào tự bò sang máy khác mà không cần ai bấm gì?', thamSo: ['loai', 'va'] },
    { ten: 'Mật khẩu', hoi: 'Thêm một kí tự hay thêm loại kí tự thì có lợi hơn?', thamSo: ['dai', 'bo'] },
    { ten: 'Bản quyền', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
  ],
  cauHoiGoiY: ['Vì sao phải cập nhật hệ điều hành thường xuyên?', 'Bị bắt nạt trên mạng thì nên giữ lại những gì?'],
}
