import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-bao-mat-csdl',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '15, 16' },
  hinh: 'bao-mat-csdl',
  chuaDuyet: true,
  title: 'Bảo mật và an toàn cơ sở dữ liệu',
  chuDe: 'Giới thiệu các hệ cơ sở dữ liệu',
  tomTat: 'Ai được xem, ai được sửa? Và nếu ổ đĩa hỏng vào thứ Sáu thì còn lại gì?',
  params: [
    { key: 'vai', label: 'Người dùng', min: 0, max: 3, step: 1, default: 0, luaChon: ['Khách', 'Người nhập liệu', 'Người biên tập', 'Quản trị'] },
    { key: 'viec', label: 'Muốn làm', min: 0, max: 4, step: 1, default: 1, luaChon: ['Xem', 'Thêm dòng', 'Sửa dòng', 'Xóa dòng', 'Tạo, xóa bảng'] },
    { key: 'k', label: 'Sao lưu mỗi', unit: 'ngày', min: 1, max: 7, step: 1, default: 3 },
    { key: 'd', label: 'Hỏng vào ngày', min: 1, max: 14, step: 1, default: 12 },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Phân quyền', hoi: 'Vì sao không cho mọi người toàn quyền?', thamSo: ['vai', 'viec'] },
    { ten: 'Cấp, thu', hoi: 'Câu lệnh nào cấp quyền, câu nào lấy lại?', thamSo: [] },
    { ten: 'Sao lưu', hoi: 'Sao lưu mấy ngày một lần thì mất ít nhất?', thamSo: ['k', 'd'] },
    { ten: 'Sự cố', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
  ],
  cauHoiGoiY: ['Bản sao lưu nên để cùng chỗ với máy chủ không?', 'Nhà quản trị CSDL cần những phẩm chất gì?'],
}
