import type { SimMeta } from '../../../../engine/models/types.ts'
import { THAM_SO_XOAY } from '../../../../engine/models/xoay.ts'

export const meta: SimMeta = {
  id: 'tin12-pivot',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '12', dinhHuong: 'ungdung', chuyenDe: 3 },
  hinh: 'pivot',
  chuaDuyet: true,
  title: 'Bảng tổng hợp: đổ cả trăm dòng vào vài ô',
  chuDe: 'Chuyên đề: phân tích dữ liệu bằng bảng tính',
  tomTat: 'Mỗi lượt bán rơi vào đúng ô theo mặt hàng và buổi, chồng lên thành cột. Đổi hàng, đổi cột, đổi hàm là có ngay câu trả lời khác.',
  params: [
    { key: 'bang', label: 'Hàng và cột', min: 0, max: 2, step: 1, default: 1, luaChon: ['Mặt hàng, buổi', 'Mặt hàng, tổ', 'Tổ, buổi'] },
    { key: 'ham', label: 'Hàm tổng hợp', min: 0, max: 2, step: 1, default: 1, luaChon: ['Count (đếm)', 'Sum (tổng)', 'Average (trung bình)'] },
    THAM_SO_XOAY,
  ],
  cacBuoc: [
    { ten: 'Rơi vào ô', hoi: 'Một lượt bán vở buổi sáng rơi vào ô nào?', thamSo: ['goc'] },
    { ten: 'Đổi hàng, đổi cột', hoi: 'Muốn biết tổ nào bán khá nhất thì đặt gì vào hàng, gì vào cột?', thamSo: ['bang', 'goc'] },
    { ten: 'Chọn hàm', hoi: 'Đếm, tính tổng hay lấy trung bình thì đúng câu hỏi?', thamSo: ['ham', 'bang', 'goc'] },
  ],
  cauHoiGoiY: ['Hai người lập bảng tổng hợp khác nhau từ cùng dữ liệu, tổng cuối cùng có khác không?', 'Cột nào trong bảng gốc không thể tính tổng được?'],
}
