// Meta: file nhẹ, chỉ chứa thông tin mô tả bài. Không import model hay view.
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'vl10-chuyen-dong-thang-bien-doi-deu',
  title: 'Chuyển động thẳng biến đổi đều',
  mon: 'vatly',
  lop: 10,
  sgk: { bai: '9' },
  chuDe: 'Động học',
  tomTat: 'Xe buýt rời trạm, phanh nhường đàn vịt qua đường. Nhìn giọt sơn trên đường để thấy xe nhanh dần hay chậm dần.',
  hinh: 'xe-bien-doi-deu',
  chuaDuyet: true,
  params: [
    { key: 'x0', label: 'Tọa độ ban đầu x₀', unit: 'm', min: -20, max: 20, step: 1, default: 0, nhap: { min: -500, max: 500 } },
    { key: 'v0', label: 'Vận tốc ban đầu v₀', unit: 'm/s', min: -10, max: 10, step: 0.5, default: 6, nhap: { min: -50, max: 50 } },
    { key: 'a', label: 'Gia tốc a', unit: 'm/s²', min: -4, max: 4, step: 0.1, default: -1.5, nhap: { min: -20, max: 20 } },
    { key: 'tMax', label: 'Thời gian chạy', unit: 's', min: 2, max: 12, step: 1, default: 10, nhap: { min: 1, max: 60 } },
  ],
  cacBuoc: [
    { ten: 'Rời trạm', hoi: 'Mỗi giây xe nhỏ một giọt sơn. Các giọt sơn cách đều nhau, hay càng lúc càng thưa?', thamSo: ['a'], dat: { v0: 0, a: 1, tMax: 7 } },
    { ten: 'Phanh lại', hoi: 'Chỉnh gia tốc a để xe dừng sát vạch nhất mà không lố vạch. Bạn tính trước được không?', thamSo: ['v0', 'a'], dat: { v0: 8, a: -2.5, tMax: 12 } },
    { ten: 'Hai mũi tên', hoi: 'Khi nào mũi tên v và a cùng chiều, khi nào ngược chiều? Xe chạy ra sao trong mỗi trường hợp?', thamSo: ['v0', 'a'], dat: { v0: 6, a: -1.5, tMax: 9 } },
    { ten: 'Đủ số liệu', hoi: 'Xe dừng ở giây thứ mấy? Tính bằng công thức rồi bấm Chạy để kiểm tra.', thamSo: ['x0', 'v0', 'a', 'tMax'], soLieu: true },
  ],
  cauHoiGoiY: [
    'Mũi tên v và a cùng chiều thì xe nhanh dần hay chậm dần? Còn ngược chiều thì sao?',
    'Các giọt sơn cách nhau 1 giây. Khi xe nhanh dần, khoảng cách giữa các giọt thay đổi thế nào?',
    'Với v₀ = 6 m/s và a = −1,5 m/s², xe dừng lúc nào? Sau đó xe đứng yên hay chạy lùi?',
  ],
}
