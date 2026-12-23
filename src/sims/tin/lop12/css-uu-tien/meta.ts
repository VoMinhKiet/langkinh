import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-css-uu-tien',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '17, 18' },
  hinh: 'css-uu-tien',
  chuaDuyet: true,
  title: 'CSS: chọn đúng, ai ưu tiên?',
  chuDe: 'Tạo trang web',
  tomTat: 'Năm mẫu cùng muốn tô màu một dòng chữ. Trình duyệt tính điểm rồi chọn một. Bạn đoán ai thắng?',
  params: [
    { key: 'to', label: 'Bộ chọn', min: 0, max: 3, step: 1, default: 0, luaChon: ['div p (con cháu)', 'div > p (con trực tiếp)', 'h2 + p (liền kề)', 'h2 ~ p (em phía sau)'] },
    { key: 'chuot', label: 'Con chuột ở', min: 0, max: 3, step: 1, default: 0, luaChon: ['Ngoài bảng chọn', 'Trang chủ', 'Tin tức', 'Liên hệ'] },
  ],
  cacBuoc: [
    { ten: 'Lớp và id', hoi: 'Chỉ muốn tô vài đoạn văn thì làm sao?', thamSo: [] },
    { ten: 'Quan hệ', hoi: 'Đoạn C nằm sâu trong danh sách. Bộ chọn nào trúng nó?', thamSo: ['to'] },
    { ten: 'Lớp giả', hoi: 'Đưa chuột vào mục nào thì mục đó đổi màu. Bấm thử nhé.', thamSo: ['chuot'] },
    { ten: 'Ưu tiên', hoi: 'Nhiều mẫu cùng tranh một phần tử thì ai thắng?', thamSo: [] },
  ],
  cauHoiGoiY: ['Vì sao không nên lạm dụng !important?', 'Một phần tử có thể thuộc hai lớp cùng lúc không?'],
}
