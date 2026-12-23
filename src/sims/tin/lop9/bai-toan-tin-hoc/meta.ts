import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin9-bai-toan-tin-hoc',
  mon: 'tin',
  lop: 9,
  sgk: { bai: '14–16' },
  hinh: 'bai-toan-tin-hoc',
  chuaDuyet: true,
  title: 'Từ vấn đề tới chương trình',
  chuDe: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
  tomTat: 'Robot bám tường thoát mê cung, máy tính lương làm thêm giờ, và cách xét một số có phải số nguyên tố.',
  params: [
    { key: 'tay', label: 'Robot bám tường bên', min: 0, max: 1, step: 1, default: 0, luaChon: ['Phải', 'Trái'] },
    { key: 'gio', label: 'Số giờ làm trong tuần', unit: 'giờ', min: -5, max: 80, step: 1, default: 45, nhap: { min: -100, max: 1000, digits: 1 } },
    { key: 'n', label: 'Số n cần xét', min: 2, max: 60, step: 1, default: 35, nhap: { min: 2, max: 2000, digits: 0 } },
  ],
  cacBuoc: [
    { ten: 'Mê cung', hoi: 'Robot không nhìn thấy cả mê cung. Nó dựa vào quy tắc nào để thoát ra?', thamSo: ['tay'] },
    { ten: 'Tính lương', hoi: 'Gõ số giờ âm thì chương trình nên làm gì?', thamSo: ['gio'] },
    { ten: 'Số nguyên tố', hoi: 'Vì sao chỉ cần thử tới khi i × i vượt quá n?', thamSo: ['n'] },
  ],
  cauHoiGoiY: ['Vấn đề nào của bạn có thể giao cho máy tính giải quyết?', 'Vì sao phải thử chương trình với cả dữ liệu vô lí?'],
}
