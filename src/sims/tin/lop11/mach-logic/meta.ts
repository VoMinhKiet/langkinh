import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-mach-logic',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '4, 5' },
  hinh: 'mach-logic',
  chuaDuyet: true,
  coSan: true,
  title: 'Bên trong máy tính: mạch lôgic',
  chuDe: 'Máy tính và xã hội tri thức',
  tomTat: 'Bật công tắc, xem đèn sáng. Ghép vài cổng lôgic lại là máy tính biết làm phép cộng.',
  params: [
    { key: 'cong', label: 'Cổng', min: 0, max: 3, step: 1, default: 0, luaChon: ['AND', 'OR', 'NOT', 'XOR'] },
    { key: 'a', label: 'Công tắc A', min: 0, max: 1, step: 1, default: 1, luaChon: ['0 (tắt)', '1 (bật)'] },
    { key: 'b', label: 'Công tắc B', min: 0, max: 1, step: 1, default: 0, luaChon: ['0 (tắt)', '1 (bật)'] },
    { key: 'x', label: 'Số thứ nhất', min: 0, max: 15, step: 1, default: 11, nhap: { min: 0, max: 15, digits: 0 } },
    { key: 'y', label: 'Số thứ hai', min: 0, max: 15, step: 1, default: 6, nhap: { min: 0, max: 15, digits: 0 } },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Bộ phận', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
    { ten: 'Cổng', hoi: 'Bấm vào công tắc. Khi nào đèn sáng?', thamSo: ['cong', 'a', 'b'] },
    { ten: 'Cộng 1 bit', hoi: 'Cổng nào cho chữ số tổng, cổng nào cho số nhớ?', thamSo: ['a', 'b'] },
    { ten: 'Cộng 4 bit', hoi: 'Cột nào có số nhớ chuyển sang cột bên trái?', thamSo: ['x', 'y'] },
    { ten: 'Cắm dây', hoi: 'Bấm vào nhóm phù hợp.', thamSo: [] },
  ],
  cauHoiGoiY: ['Vì sao RAM lớn thì máy mở được nhiều việc cùng lúc?', 'XOR khác OR ở trường hợp nào?'],
}
