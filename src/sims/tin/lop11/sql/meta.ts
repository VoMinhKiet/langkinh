import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-sql',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '14' },
  hinh: 'sql',
  chuaDuyet: true,
  coSan: true,
  title: 'SQL: hỏi dữ liệu bằng câu lệnh',
  chuDe: 'Giới thiệu các hệ cơ sở dữ liệu',
  tomTat: 'Viết một câu SELECT, rồi xem máy đi qua từng dòng của bảng: dòng nào giữ, dòng nào bỏ, và kết quả hiện ra.',
  params: [
    { key: 'aid', label: 'Aid cần tìm', min: 1, max: 6, step: 1, default: 1, nhap: { min: 0, max: 999, digits: 0 } },
    { key: 'cot', label: 'Xếp theo', min: 0, max: 1, step: 1, default: 0, luaChon: ['TenBN', 'Aid'] },
    { key: 'chieu', label: 'Chiều', min: 0, max: 1, step: 1, default: 0, luaChon: ['Tăng (ASC)', 'Giảm (DESC)'] },
    { key: 'loc', label: 'Điều kiện thêm', min: 0, max: 1, step: 1, default: 0, luaChon: ['Không', 'Chỉ của Đỗ Nhuận'] },
    { key: 'lenh', label: 'Câu lệnh', min: 0, max: 2, step: 1, default: 0, luaChon: ['INSERT (thêm)', 'UPDATE (sửa)', 'DELETE (xóa)'] },
  ],
  cacBuoc: [
    { ten: 'Tạo bảng', hoi: 'Mỗi dòng lệnh làm bảng thay đổi thế nào?', thamSo: [] },
    { ten: 'Lọc', hoi: 'Tìm Aid = 6 thì kết quả là gì?', thamSo: ['aid'] },
    { ten: 'Sắp xếp', hoi: 'ORDER BY có làm mất dòng nào không?', thamSo: ['cot', 'chieu'] },
    { ten: 'Nối bảng', hoi: 'Hai dòng được ghép với nhau dựa vào điều gì?', thamSo: ['loc'] },
    { ten: 'Cập nhật', hoi: 'Quên WHERE trong câu DELETE thì sao?', thamSo: ['lenh'] },
  ],
  cauHoiGoiY: ['Máy chạy FROM trước hay SELECT trước?', 'Vì sao khi nối bảng phải ghi rõ tên bảng trước tên cột?'],
}
