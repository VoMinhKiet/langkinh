import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin8-chinh-sua-anh',
  mon: 'tin',
  lop: 8,
  sgk: { bai: '8b–11b' },
  hinh: 'chinh-sua-anh',
  chuaDuyet: true,
  title: 'Chỉnh sửa ảnh số',
  chuDe: 'Ứng dụng tin học',
  tomTat: 'Ghép ảnh từ nhiều lớp, cắt, xoay, chỉnh sáng: mỗi thao tác đều là phép tính trên từng điểm ảnh.',
  params: [
    { key: 'lop', label: 'Thứ tự các lớp (trên cùng trước)', min: 0, max: 2, step: 1, default: 0, luaChon: ['Chữ, mèo, nền', 'Mèo, chữ, nền', 'Nền, mèo, chữ'] },
    { key: 'an', label: 'Lớp mèo', min: 0, max: 1, step: 1, default: 1, luaChon: ['Đang ẩn', 'Đang hiện'] },
    { key: 'trai', label: 'Cắt bên trái', unit: 'pixel', min: 0, max: 6, step: 1, default: 0 },
    { key: 'phai', label: 'Cắt bên phải', unit: 'pixel', min: 0, max: 6, step: 1, default: 0 },
    { key: 'xoay', label: 'Xoay', min: 0, max: 3, step: 1, default: 0, luaChon: ['Không xoay', '90° cùng chiều kim đồng hồ', '180°', '90° ngược chiều kim đồng hồ'] },
    { key: 'sang', label: 'Độ sáng', min: -100, max: 100, step: 10, default: 0 },
    { key: 'tuong', label: 'Độ tương phản', min: 0, max: 2, step: 0.25, default: 1 },
  ],
  cacBuoc: [
    { ten: 'Lớp ảnh', hoi: 'Đưa lớp nền lên trên cùng thì nhìn thấy gì?', thamSo: ['lop', 'an'] },
    { ten: 'Cắt và xoay', hoi: 'Xoay 90° thì chiều rộng và chiều cao đổi cho nhau. Vì sao?', thamSo: ['trai', 'phai', 'xoay'] },
    { ten: 'Sáng, tương phản', hoi: 'Tăng sáng mãi thì con số trong các ô dừng ở bao nhiêu?', thamSo: ['sang', 'tuong'] },
  ],
  cauHoiGoiY: ['Vì sao nên giữ tệp ảnh gốc trước khi chỉnh sửa?', 'Phóng to một ảnh ít điểm ảnh thì có rõ hơn không?'],
}
