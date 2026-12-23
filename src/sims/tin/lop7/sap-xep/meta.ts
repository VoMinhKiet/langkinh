import { THAM_SO_XOAY } from '../../../../engine/models/xoay.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

const so = (i: number, macDinh: number) => ({ key: `v${i}`, label: `Số thứ ${i}`, min: 0, max: 20, step: 1, default: macDinh, nhap: { min: -99, max: 999, digits: 0 } })

export const meta: SimMeta = {
  id: 'tin7-sap-xep',
  title: 'Thuật toán sắp xếp: nổi bọt và chọn',
  mon: 'tin',
  lop: 7,
  sgk: { bai: '16' },
  chuDe: 'Giải quyết vấn đề với sự trợ giúp của máy tính',
  tomTat: 'Khối 3D mang số nhỏ nổi dần lên mặt nước, khối gỗ nhỏ nhất được đưa về đầu hàng.',
  hinh: 'sap-xep-7',
  chuaDuyet: true,
  params: [
    { key: 'kieu', label: 'Thuật toán', min: 0, max: 1, step: 1, default: 0, luaChon: ['Sắp xếp nổi bọt', 'Sắp xếp chọn'] },
    { key: 'n', label: 'Có bao nhiêu số', min: 2, max: 6, step: 1, default: 4 },
    so(1, 6),
    so(2, 9),
    so(3, 5),
    so(4, 2),
    so(5, 7),
    so(6, 3),
    THAM_SO_XOAY,
  ],
  cacBuoc: [
    { ten: 'Nổi bọt', hoi: 'Sau vòng lặp đầu tiên, số nào đã lên tới mặt nước?', thamSo: ['goc'], dat: { kieu: 0 } },
    { ten: 'Chọn', hoi: 'Vị trí 1 lần lượt giữ những số nào trước khi xong?', thamSo: ['goc'], dat: { kieu: 1 } },
    { ten: 'Tự thử', hoi: 'Hai thuật toán so sánh bao nhiêu lần? Đổi chỗ bao nhiêu lần?', thamSo: ['kieu', 'n', 'goc', 'v1', 'v2', 'v3', 'v4', 'v5', 'v6'], soLieu: true, dat: { n: 5 } },
  ],
  cauHoiGoiY: [
    'Vì sao vị trí cuối cùng không cần xét?',
    'Muốn xếp từ lớn đến nhỏ thì sửa câu nào trong thuật toán?',
  ],
}
