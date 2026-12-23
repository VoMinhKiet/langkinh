import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-html',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '7–9' },
  hinh: 'html',
  chuaDuyet: true,
  coSan: true,
  title: 'HTML: viết trang web đầu tiên',
  chuDe: 'Tạo trang web',
  tomTat: 'Gõ một dòng, trang hiện thêm một phần. Xem từng thẻ HTML biến thành tiêu đề, danh sách và bảng.',
  params: [
    { key: 'kieu', label: 'Kiểu danh sách', min: 0, max: 6, step: 1, default: 2, luaChon: ['ul, chấm tròn', 'ul, ô vuông', 'ol, 1 2 3', 'ol, A B C', 'ol, a b c', 'ol, I II III', 'ol, i ii iii'] },
    { key: 'dau', label: 'Đánh số từ (start)', min: 1, max: 30, step: 1, default: 1, nhap: { min: 1, max: 999, digits: 0 } },
    { key: 'gop', label: 'Gộp ô', min: 0, max: 2, step: 1, default: 1, luaChon: ['Không gộp', 'Gộp hàng (rowspan)', 'Gộp cột (colspan)'] },
  ],
  cacBuoc: [
    { ten: 'Khung trang', hoi: 'Phần nào hiện trên trang, phần nào không?', thamSo: [] },
    { ten: 'Chữ', hoi: 'Muốn viết H₂O thì dùng thẻ gì?', thamSo: [] },
    { ten: 'Danh sách', hoi: 'Đổi kiểu đánh số thì phải sửa mấy dòng?', thamSo: ['kieu', 'dau'] },
    { ten: 'Bảng', hoi: 'Gộp hai ô thì hàng sau viết thiếu một ô. Vì sao?', thamSo: ['gop'] },
  ],
  cauHoiGoiY: ['Quên thẻ đóng </h1> thì trang sẽ thế nào?', 'Vì sao xuống dòng bằng phím Enter mà trang vẫn viết liền?'],
}
