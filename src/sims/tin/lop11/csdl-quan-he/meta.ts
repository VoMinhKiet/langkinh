import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin11-csdl-quan-he',
  mon: 'tin',
  lop: 11,
  sgk: { bai: '10–13' },
  hinh: 'csdl-quan-he',
  chuaDuyet: true,
  title: 'Cơ sở dữ liệu quan hệ',
  chuDe: 'Giới thiệu các hệ cơ sở dữ liệu',
  tomTat: 'Kho nhạc chép vào một bảng to thì sửa sót. Tách thành nhiều bảng, nối bằng khóa, thế là gọn và đúng.',
  params: [
    { key: 'cach', label: 'Cách lưu', min: 0, max: 1, step: 1, default: 0, luaChon: ['Một bảng to', 'Tách hai bảng'] },
    { key: 'ma', label: 'Mã của nhạc sĩ mới', min: 1, max: 9, step: 1, default: 2, nhap: { min: 1, max: 999, digits: 0 } },
    { key: 'bn', label: 'Bản nhạc số', min: 1, max: 5, step: 1, default: 5 },
    { key: 'kieu', label: 'Hệ CSDL', min: 0, max: 1, step: 1, default: 0, luaChon: ['Tập trung', 'Phân tán'] },
  ],
  cacBuoc: [
    { ten: 'Tách bảng', hoi: 'Sửa tên một nhạc sĩ thì phải sửa mấy chỗ?', thamSo: ['cach'] },
    { ten: 'Khóa chính', hoi: 'Mã nào thì được nhận, mã nào bị từ chối?', thamSo: ['ma'] },
    { ten: 'Khóa ngoài', hoi: 'Bảng bản nhạc chỉ có mã. Tên nhạc sĩ tìm ở đâu?', thamSo: ['bn'] },
    { ten: 'Hệ CSDL', hoi: 'Một máy chủ hỏng thì ai bị ảnh hưởng?', thamSo: ['kieu'] },
  ],
  cauHoiGoiY: ['Tên người có làm khóa chính được không?', 'Có nên lưu cột điểm trung bình khi đã có các điểm thành phần?'],
}
