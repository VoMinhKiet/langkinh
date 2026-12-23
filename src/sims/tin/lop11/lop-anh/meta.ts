import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-lop-anh',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '11', dinhHuong: 'ungdung', chuyenDe: 3 },
  hinh: 'lop-anh',
  chuaDuyet: true,
  title: 'Lớp ảnh và mặt nạ: thay phông nền',
  chuDe: 'Chuyên đề: phần mềm chỉnh sửa ảnh',
  tomTat: 'Bức ảnh ghép là một chồng tấm kính. Đổi thứ tự các tấm, tô trắng đen lên mặt nạ, rồi đưa bạn nhỏ từ lớp học ra bãi biển.',
  params: [
    { key: 'thuTu', label: 'Thứ tự các lớp', min: 0, max: 2, step: 1, default: 0, luaChon: ['Phong cảnh dưới cùng', 'Phong cảnh trên cùng', 'Chữ sau lưng bạn nhỏ'] },
    { key: 'trang', label: 'Độ trắng của mặt nạ', unit: '%', min: 0, max: 100, step: 5, default: 60 },
    { key: 'phong', label: 'Phông mới', min: 0, max: 2, step: 1, default: 0, luaChon: ['Bãi biển', 'Núi', 'Thành phố'] },
    { key: 'lem', label: 'Mặt nạ tô', min: 0, max: 1, step: 1, default: 0, luaChon: ['Vừa khít', 'Lem ra ngoài'] },
  ],
  cacBuoc: [
    { ten: 'Chồng các lớp', hoi: 'Đưa lớp phong cảnh lên trên cùng thì còn thấy gì?', thamSo: ['thuTu'] },
    { ten: 'Mặt nạ trắng, đen, xám', hoi: 'Tô mặt nạ màu xám thì lớp ảnh hiện ra thế nào?', thamSo: ['trang'] },
    { ten: 'Đổi phông', hoi: 'Bạn nhỏ chụp trong lớp, làm sao đưa ra bãi biển?', thamSo: ['phong', 'lem'] },
  ],
  cauHoiGoiY: ['Tô nhầm lên mặt nạ thì có mất ảnh gốc không?', 'Vì sao mép tóc thường được tô xám chứ không tô trắng hẳn?'],
}
