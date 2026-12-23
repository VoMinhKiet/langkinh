import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin7-tim-kiem-tuan-tu',
  title: 'Thuật toán tìm kiếm tuần tự',
  mon: 'tin',
  lop: 7,
  sgk: { bai: '14' },
  chuDe: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
  tomTat: 'Bạn giao hàng gõ cửa từng nhà, từ nhà đầu tiên, cho tới khi gặp đúng người cần tìm.',
  hinh: 'tim-tuan-tu',
  chuaDuyet: true,
  params: [
    { key: 'can', label: 'Tìm nhà bạn', min: 0, max: 8, step: 1, default: 2, luaChon: ['Hoa', 'Dũng', 'Trúc', 'An', 'Khôi', 'Lan', 'Bình', 'Giang', 'Minh (không ở phố này)'] },
    { key: 'n', label: 'Số nhà trên phố', min: 1, max: 8, step: 1, default: 5 },
  ],
  cacBuoc: [
    { ten: 'Gõ từng cửa', hoi: 'Không biết Trúc ở nhà nào, bạn sẽ bắt đầu gõ cửa từ đâu?', thamSo: [] },
    { ten: 'Tìm không ra', hoi: 'Khi nào thì mới dám nói chắc là "không tìm thấy"?', thamSo: [], dat: { can: 8 } },
    { ten: 'Viết thành bước', hoi: 'Bước nào được làm đi làm lại nhiều lần nhất?', thamSo: [], dat: { can: 3 } },
    { ten: 'Tự thử', hoi: 'Tìm ai thì nhanh nhất? Tìm ai thì lâu nhất?', thamSo: ['can', 'n'], dat: { can: 4, n: 8 } },
  ],
  cauHoiGoiY: [
    'Phố có 100 nhà thì nhiều nhất phải gõ bao nhiêu cửa?',
    'Nếu hai bạn cùng tên thì cách này tìm được bạn nào?',
  ],
}
