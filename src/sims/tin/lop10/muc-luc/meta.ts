import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-muc-luc',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '1, 4', dinhHuong: 'ungdung', chuyenDe: 1 },
  hinh: 'muc-luc',
  chuaDuyet: true,
  title: 'Cẩm nang du lịch: mục lục tự làm lấy',
  chuDe: 'Chuyên đề: làm việc với tệp văn bản',
  tomTat: 'Đánh dấu đâu là đề mục, cả cuốn cẩm nang tự đẹp đều. Chèn thêm vài trang ảnh thì số trang trong mục lục chạy theo.',
  params: [
    { key: 'mau', label: 'Màu mới của đề mục', min: 0, max: 2, step: 1, default: 0, luaChon: ['Đỏ', 'Xanh lá', 'Tím'] },
    { key: 'cach', label: 'Cách sửa', min: 0, max: 1, step: 1, default: 0, luaChon: ['Sửa tay từng chỗ', 'Sửa mẫu định dạng'] },
    { key: 'them', label: 'Chèn thêm trang ảnh', unit: 'trang', min: 0, max: 4, step: 1, default: 2 },
    { key: 'capNhat', label: 'Mục lục', min: 0, max: 1, step: 1, default: 0, luaChon: ['Chưa cập nhật', 'Đã cập nhật'] },
  ],
  cacBuoc: [
    { ten: 'Lập dàn ý', hoi: 'Nhìn bảy dòng chữ giống hệt nhau, đâu là đề mục lớn?', thamSo: [] },
    { ten: 'Mẫu định dạng', hoi: 'Cuốn sách có 50 đề mục thì mỗi cách phải sửa mấy lần?', thamSo: ['cach', 'mau'] },
    { ten: 'Mục lục tự động', hoi: 'Chèn hai trang ảnh vào giữa, những dòng nào trong mục lục bị sai?', thamSo: ['them', 'capNhat'] },
  ],
  cauHoiGoiY: ['Vì sao phần mềm biết dòng nào là đề mục mà đưa vào mục lục?', 'Trước khi in cẩm nang, việc cuối cùng nên làm với mục lục là gì?'],
}
