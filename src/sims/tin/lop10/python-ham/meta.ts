import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-python-ham',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '26–28' },
  hinh: 'python-ham',
  chuaDuyet: true,
  coSan: true,
  title: 'Python: hàm và biến riêng',
  chuDe: 'Lập trình Python',
  tomTat: 'Hàm là cỗ máy: đưa đối số vào, nhận giá trị trả về. Biến bên trong hàm sống trong căn phòng riêng.',
  params: [
    { key: 'n', label: 'Số n', min: 1, max: 12, step: 1, default: 7 },
    { key: 'b', label: 'Mốc b', min: -5, max: 8, step: 1, default: 3 },
    { key: 'tc', label: 'Trong hàm', min: 0, max: 1, step: 1, default: 0, luaChon: ['t là biến riêng', 'global t'] },
  ],
  cacBuoc: [
    { ten: 'Gọi hàm', hoi: 'Máy có chạy thân hàm ngay khi gặp def không?', thamSo: [] },
    { ten: 'Trả về', hoi: 'n nguyên tố khi C bằng mấy?', thamSo: ['n'] },
    { ten: 'Tham số', hoi: 'Một hàm gọi hai lần, kết quả khác nhau nhờ đâu?', thamSo: ['b'] },
    { ten: 'Biến riêng', hoi: 'Hàm đổi t rồi, vì sao t bên ngoài vẫn là 10?', thamSo: ['tc'] },
  ],
  cauHoiGoiY: ['Tham số và đối số khác nhau thế nào?', 'Viết chương trình thành nhiều hàm có lợi gì?'],
}
