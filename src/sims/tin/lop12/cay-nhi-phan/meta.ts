import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-cay-nhi-phan',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '6–10', dinhHuong: 'khmt', chuyenDe: 2 },
  hinh: 'cay-nhi-phan',
  chuaDuyet: true,
  title: 'Cây nhị phân và cây tìm kiếm',
  chuDe: 'Chuyên đề: cây tìm kiếm nhị phân',
  tomTat: 'Dữ liệu mọc thành cây lộn ngược: gốc ở trên, lá ở dưới. Duyệt cây theo ba cách, chèn và tìm khóa từng dòng một.',
  params: [
    { key: 'n', label: 'Số nút', min: 1, max: 10, step: 1, default: 7 },
    { key: 'i', label: 'Chỉ số nút i', min: 0, max: 9, step: 1, default: 1 },
    { key: 'kieu', label: 'Cách duyệt', min: 0, max: 2, step: 1, default: 0, luaChon: ['Duyệt trước', 'Duyệt giữa', 'Duyệt sau'] },
    { key: 'day', label: 'Thứ tự chèn', min: 0, max: 3, step: 1, default: 0, luaChon: ['11, 4, 20, 7, 15', '3, 1, 6, 5, 0', '1, 2, 3, 4, 5', '10, 1, 2, 11, 8'] },
    { key: 'v', label: 'Khóa cần tìm', min: 0, max: 30, step: 1, default: 18, nhap: { min: -99, max: 999, digits: 0 } },
  ],
  cacBuoc: [
    { ten: 'Cha con', hoi: 'Bấm vào một nút. Cha của nó có chỉ số bao nhiêu?', thamSo: ['i', 'n'] },
    { ten: 'Duyệt', hoi: 'Chỉ đổi chỗ một dòng lệnh, dãy in ra đổi thế nào?', thamSo: ['kieu'] },
    { ten: 'Chèn', hoi: 'Chèn dãy đã xếp tăng dần thì cây có hình gì?', thamSo: ['day'] },
    { ten: 'Tìm', hoi: 'Mỗi lần so sánh thì bỏ được bao nhiêu nút?', thamSo: ['v'] },
  ],
  cauHoiGoiY: ['Cây gia phả nhà bạn có phải cây nhị phân không?', 'Cây cao và gầy thì tìm nhanh hay chậm?'],
}
