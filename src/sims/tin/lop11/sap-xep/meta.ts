import { THAM_SO_XOAY } from '../../../../engine/models/xoay.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

const cao = (i: number, macDinh: number) => ({ key: `h${i}`, label: `Chiều cao bạn thứ ${i}`, unit: 'cm', min: 100, max: 190, step: 1, default: macDinh, nhap: { min: 0, max: 250, digits: 0 } })

export const meta: SimMeta = {
  id: 'tin11-sap-xep',
  title: 'Ba thuật toán sắp xếp đơn giản',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '21, 22', dinhHuong: 'khmt' },
  chuDe: 'Kĩ thuật lập trình (Khoa học máy tính)',
  tomTat: 'Các bạn khối 3D xếp hàng từ thấp đến cao theo ba cách: nổi bọt, chọn, chèn. Chương trình chạy từng dòng bên cạnh.',
  hinh: 'sap-xep-11',
  chuaDuyet: true,
  params: [
    { key: 'kieu', label: 'Thuật toán', min: 0, max: 2, step: 1, default: 0, luaChon: ['Nổi bọt', 'Chọn', 'Chèn'] },
    { key: 'n', label: 'Số bạn', min: 2, max: 7, step: 1, default: 4 },
    cao(1, 150),
    cao(2, 140),
    cao(3, 120),
    cao(4, 130),
    cao(5, 165),
    cao(6, 110),
    cao(7, 155),
    THAM_SO_XOAY,
  ],
  cacBuoc: [
    { ten: 'Nổi bọt', hoi: 'Sau lượt đầu tiên, bạn nào chắc chắn đã đứng đúng chỗ?', thamSo: ['goc'], dat: { kieu: 0, n: 4 } },
    { ten: 'Chọn', hoi: 'Vì sao phải nhìn hết hàng rồi mới đổi chỗ đúng một lần?', thamSo: ['goc'], dat: { kieu: 1, n: 5, h1: 150, h2: 160, h3: 130, h4: 120, h5: 140 } },
    { ten: 'Chèn', hoi: 'Bạn đứng trên ghế đang chờ điều gì để được bước xuống?', thamSo: ['goc'], dat: { kieu: 2, n: 5, h1: 160, h2: 110, h3: 150, h4: 130, h5: 140 } },
    { ten: 'Tự thử', hoi: 'Thử hàng đã đứng đúng sẵn: thuật toán nào ít việc nhất?', thamSo: ['kieu', 'n', 'goc', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7'], soLieu: true, dat: { n: 6 } },
  ],
  cauHoiGoiY: [
    'Muốn xếp từ cao xuống thấp thì sửa dấu so sánh nào?',
    'Hai bạn cao bằng nhau có bị đổi chỗ không?',
    'Hàng đứng ngược hoàn toàn thì phải đổi chỗ bao nhiêu lần?',
  ],
}
