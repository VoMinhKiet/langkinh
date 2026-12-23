import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-tim-kiem',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '19, 20', dinhHuong: 'khmt' },
  hinh: 'tim-kiem',
  chuaDuyet: true,
  title: 'Tìm kiếm tuần tự và nhị phân',
  chuDe: 'Kĩ thuật lập trình',
  tomTat: 'Mười một tấm thẻ úp mặt. Lật từng tấm, hay lật tấm giữa rồi bỏ hẳn một nửa?',
  params: [
    { key: 'K', label: 'Số cần tìm', min: 0, max: 100, step: 1, default: 47, nhap: { min: 0, max: 999, digits: 0 } },
    { key: 'N', label: 'Số thẻ', min: 0, max: 3, step: 1, default: 3, luaChon: ['11 thẻ', '100 thẻ', '1000 thẻ', '1 triệu thẻ'] },
  ],
  cacBuoc: [
    { ten: 'Tuần tự', hoi: 'Tìm số nào thì phải lật nhiều thẻ nhất?', thamSo: ['K'] },
    { ten: 'Nhị phân', hoi: 'Lật một thẻ mà loại được bao nhiêu thẻ?', thamSo: ['K'] },
    { ten: 'Chia đôi mãi', hoi: 'Một triệu thẻ thì cần lật nhiều nhất mấy lần?', thamSo: ['N'] },
  ],
  cauHoiGoiY: ['Dãy chưa sắp xếp có tìm nhị phân được không?', 'Tra từ điển giấy, bạn làm giống cách nào?'],
}
