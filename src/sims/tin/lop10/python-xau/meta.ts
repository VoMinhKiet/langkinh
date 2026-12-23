import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-python-xau',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '24, 25' },
  hinh: 'python-xau',
  chuaDuyet: true,
  title: 'Python: xâu kí tự',
  chuDe: 'Lập trình Python',
  tomTat: 'Xâu là chuỗi hạt, mỗi hạt một kí tự. Lấy hạt, cắt đoạn, đếm, tìm, rồi tách và nối tên người.',
  params: [
    { key: 'xau', label: 'Xâu s', min: 0, max: 2, step: 1, default: 0, luaChon: ['TIN HỌC', 'PYTHON', 'hoa sen'] },
    { key: 'a', label: 'Vị trí đầu a', min: 0, max: 7, step: 1, default: 4 },
    { key: 'b', label: 'Vị trí cuối b', min: 0, max: 7, step: 1, default: 7 },
    { key: 'cau', label: 'Câu', min: 0, max: 2, step: 1, default: 0, luaChon: ['hoa sen', 'con meo', 'trang'] },
    { key: 'tim', label: 'Tìm', min: 0, max: 2, step: 1, default: 0, luaChon: ['ng', 'trời', 'x'] },
    { key: 'ten', label: 'Tên gõ lộn xộn', min: 0, max: 1, step: 1, default: 0, luaChon: ['Trần  An', ' Lê   Bình '] },
  ],
  cacBuoc: [
    { ten: 'Kí tự', hoi: 'Đoạn s[a:b] có lấy kí tự ở vị trí b không?', thamSo: ['xau', 'a', 'b'] },
    { ten: 'Đếm', hoi: 'Biến ch nhận những giá trị nào?', thamSo: ['cau'] },
    { ten: 'Tìm', hoi: 'find trả về số mấy khi không tìm thấy?', thamSo: ['tim'] },
    { ten: 'Tách, nối', hoi: 'Các dấu cách thừa biến đi ở dòng nào?', thamSo: ['ten'] },
  ],
  cauHoiGoiY: ['Vì sao không gán được s[0] = "B"?', 'split và join làm hai việc ngược nhau thế nào?'],
}
